/* The screen of look mini (DESIGN-mini.md): the lit 3D world through a real lens, the small tag that names the problem (yellow) or the solution (green), and the spoken caption. */
import React, { useLayoutEffect, useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as T from "three";
import { OutdoorLens } from "../blocky/outdoor.tsx";
import { CaptionLayer } from "../components/Captions.tsx";
import { useFonts } from "../FunFact.tsx";
import type { World } from "./alat.ts";

export type Lens = { blur: number; maxblur: number; ao: number; exposure: number; bloom?: [number, number, number] };
type SetProps = { make: (gl: T.WebGLRenderer) => World; dressing?: React.ComponentType<React.PropsWithChildren> };
type ViewProps = SetProps & { t: number; lens: Lens };
export const Stage: React.FC<ViewProps> = ({ t, make, lens, dressing: Dressing = React.Fragment }) => {
  const { gl, scene, camera } = useThree(), world = useMemo(() => make(gl), [gl, make]);
  useLayoutEffect(() => { gl.localClippingEnabled = true; scene.environment = world.env; scene.environmentIntensity = world.envPower; scene.fog = world.fog; }, [gl, scene, world]);
  useLayoutEffect(() => world.update(t, camera as T.PerspectiveCamera), [t, camera, world]);
  return <><Dressing><primitive object={world.root} /></Dressing><OutdoorLens focus={() => world.focus(t, camera)} hide={world.hide} {...lens} /></>;
};
/** The world is built only when the fonts are there: a plate painted earlier keeps the wrong letters for good, and the tabs of one render then disagree frame by frame (16 e). */
export const View: React.FC<ViewProps> = (p) => (!useFonts() ? null : (
  <ThreeCanvas width={1080} height={1920} shadows camera={{ fov: 40, near: 0.1, far: 160 }} gl={{ antialias: false }} style={{ position: "absolute", inset: 0 }}><Stage {...p} /></ThreeCanvas>
));

/** second it appears, words, green (a solution) or not */
export type Tag = [number, string, boolean?];
const SHOW = 1.3, YELLOW = "#ffc91f", GREEN = "#5fd06a";
const pop = (age: number) => (age > 1 ? 1 : 1 - Math.exp(-9 * age) * Math.cos(20 * age));
/** the plate of the tag, for a count or a place name that a video writes itself */
export const Plate: React.FC<{ color?: string; opacity?: number; transform?: string; children: React.ReactNode }> = ({ color = YELLOW, opacity = 1, transform, children }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 176, display: "flex", justifyContent: "center", whiteSpace: "nowrap", fontFamily: "Outfit, sans-serif", fontWeight: 700, opacity }}>
    <div style={{ fontSize: 60, lineHeight: 1, color: "#1d1b18", background: color, border: "5px solid #1d1b18", borderRadius: 14, padding: "14px 26px 18px", boxShadow: "0 8px 14px rgba(0,0,0,.28)", transform }}>{children}</div>
  </div>
);
/** a small tag that leaves again after 1.3 s; the first one stands from frame 0 and the last one stays, so the loop joins */
export const TagLayer: React.FC<{ tags: Tag[]; t: number }> = ({ tags, t }) => {
  let i = tags.length - 1; while (i > 0 && t < tags[i][0]) i--;
  const [at, text, good] = tags[i], last = i === tags.length - 1, left = (i === 0 ? 1.9 - t : SHOW + at - t) / 0.18, out = last ? 1 : Math.min(1, left), p = pop(i === 0 ? 9 : t - at);
  return out <= 0 ? null : <Plate color={good ? GREEN : YELLOW} opacity={out} transform={`translateY(${(1 - out) * -30}px) rotate(${(1 - p) * -8}deg) scale(${0.8 + 0.2 * p})`}>{text}</Plate>;
};
/** a whole mini video: the world, what a video lays over it (`children`), one tag at a time (`tag` false hides it) and the words of the voice */
export const Mini: React.FC<SetProps & { lens?: Partial<Lens>; words: { w: string; a: number; b: number }[]; tags: Tag[]; total: number; filter?: string; tag?: boolean; children?: React.ReactNode }> = ({ make, dressing, lens, words, tags, total, filter, tag = true, children }) => {
  const t = Math.min(useCurrentFrame() / 30, total - 1 / 30);      // the app may time the video a little longer than the clock: hold the last frame, never start the first one twice
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ filter }}><View t={t} make={make} dressing={dressing} lens={{ blur: 1.6, ao: 0.55, exposure: 0.92, maxblur: 0.011, ...lens }} /></AbsoluteFill>
      {children}
      {tag && <TagLayer tags={tags} t={t} />}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><CaptionLayer beat={{ narration: "", dur: total, words }} t={t} steady /></svg>
    </AbsoluteFill>
  );
};
