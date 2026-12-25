/* Samples A and B of the "Rakit Berirama" style test: a lit 3D set with a real lens (OutdoorLens), and each look's own lettering over it. */
import React, { useLayoutEffect, useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as T from "three";
import { OutdoorLens } from "../blocky/outdoor.tsx";
import { useFonts } from "../FunFact.tsx";
import { CATCH, DONE, FPS, GUST, HANDLE, POLE, RIBS, STUCK, TOTAL } from "./beats.ts";
import { LABELS, createB, shotB } from "./belah.ts";
import { createA } from "./nyata.ts";

export type World = { root: T.Object3D; hide: T.Object3D[]; update: (t: number, c: T.PerspectiveCamera) => void; env: T.Texture; envPower: number; fog: T.FogExp2; focus: (t: number, c: T.Camera) => number };
type Lens = { blur: number; maxblur: number; ao: number; exposure: number; bloom?: [number, number, number] };
export const Stage: React.FC<{ t: number; make: (gl: T.WebGLRenderer) => World; lens: Lens }> = ({ t, make, lens }) => {
  const { gl, scene, camera } = useThree(), world = useMemo(() => make(gl), [gl, make]);
  useLayoutEffect(() => { gl.localClippingEnabled = true; scene.environment = world.env; scene.environmentIntensity = world.envPower; scene.fog = world.fog; }, [gl, scene, world]);
  useLayoutEffect(() => world.update(t, camera as T.PerspectiveCamera), [t, camera, world]);
  return <><primitive object={world.root} /><OutdoorLens focus={() => world.focus(t, camera)} hide={world.hide} {...lens} /></>;
};
export const View: React.FC<{ make: (gl: T.WebGLRenderer) => World; lens: Lens; t: number }> = (p) => (
  <ThreeCanvas width={1080} height={1920} shadows camera={{ fov: 40, near: 0.1, far: 160 }} gl={{ antialias: false }} style={{ position: "absolute", inset: 0 }}><Stage {...p} /></ThreeCanvas>
);

const LENS_A: Lens = { blur: 2.2, maxblur: 0.011, ao: 0.6, exposure: 1.25, bloom: [0.3, 0.5, 1.05] };
const TEXT_A: [number, number, string, boolean?][] = [[0, POLE - 0.1, "CUMA ADA KAIN"], [POLE, 3, "+ TONGKAT", true], [3, RIBS - 0.03, "MASIH BASAH"], [RIBS, STUCK - 0.2, "+ JARI-JARI", true], [STUCK - 0.2, HANDLE - 0.28, "TAPI GOYANG"], [HANDLE, DONE - 0.03, "+ GAGANG", true], [DONE, GUST - 0.1, "JADI PAYUNG"], [GUST, 11.1, "SAMPAI ANGIN DATANG"], [CATCH, TOTAL + 1, "CUMA ADA KAIN"]];
/** neon lettering: a hot white core, the colour in the glow; it stutters on like a real tube */
export const SampleA: React.FC = () => {
  useFonts(); const t = useCurrentFrame() / FPS, w = TEXT_A.find((x) => t >= x[0] && t < x[1]), age = w ? t - w[0] : 0, on = !w ? 0 : w[0] === 0 ? 1 : age < 0.034 ? 0.7 : age < 0.1 ? 0.15 : age < 0.17 ? 0.9 : age < 0.2 ? 0.4 : 1, c = w?.[3] ? "#ff7a1f" : "#ff2f5f", lines = w ? (w[2].length > 14 ? ["SAMPAI ANGIN", "DATANG"] : [w[2]]) : [], fs = w ? Math.min(138, 1270 / Math.max(...lines.map((l) => l.length))) : 0;
  return (
    <AbsoluteFill style={{ background: "#0a1122" }}>
      <View t={t} make={createA} lens={LENS_A} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 75% at 50% 52%, rgba(0,0,0,0) 55%, rgba(2,4,14,0.62) 100%), linear-gradient(180deg, rgba(3,6,18,0.55) 0%, rgba(3,6,18,0) 27%)" }} />
      {w && <div style={{ position: "absolute", left: 0, right: 0, top: 232, textAlign: "center", fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: fs, lineHeight: 1.12, letterSpacing: 3, color: "#fff6ef", opacity: 0.25 + 0.75 * on, textShadow: `0 0 ${10 * on}px ${c}, 0 0 ${26 * on}px ${c}, 0 0 ${70 * on}px ${c}, 0 0 ${130 * on}px ${c}, 0 3px 0 rgba(30,4,14,0.75)` }}>{lines.map((l) => <div key={l}>{l}</div>)}</div>}
    </AbsoluteFill>
  );
};

const LENS_B: Lens = { blur: 1.3, maxblur: 0.009, ao: 0, exposure: 0.95 };
const TEXT_B: [number, number, string, boolean?][] = [[0, POLE - 0.05, "KAIN SAJA TEMBUS"], [POLE, 3, "+ TONGKAT", true], [3, RIBS - 0.03, "KAINNYA KUNCUP"], [RIBS, 5.87, "+ JARI-JARI", true], [5.9, HANDLE - 0.05, "LICIN DIPEGANG"], [HANDLE, DONE - 0.03, "+ GAGANG", true], [DONE, GUST - 0.15, "JADI PAYUNG"], [GUST - 0.12, GUST + 0.16, "LALU ANGIN..."], [GUST + 0.16, 10.9, "KREK!"], [CATCH, TOTAL + 1, "KAIN SAJA TEMBUS"]];
/** museum plates: the name of the step on a painted board, leader lines from every part to its label */
export const SampleB: React.FC = () => {
  useFonts(); const t = useCurrentFrame() / FPS, w = TEXT_B.find((x) => t >= x[0] && t < x[1]), age = w ? t - w[0] : 0, still = w?.[0] === 0 || w?.[0] === CATCH, slide = still ? 1 : 1 - (1 - Math.min(1, age / 0.16)) ** 3, fs = w ? Math.min(124, 1250 / w[2].length) : 0, part = !!w?.[3] || w?.[2] === "KREK!";
  const cam = useMemo(() => new T.PerspectiveCamera(40, 1080 / 1920, 0.1, 160), []), s = shotB(t); cam.fov = s.fov; cam.position.set(...s.eye); cam.lookAt(...s.at); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  return (
    <AbsoluteFill style={{ background: "#9fc4dc" }}>
      <View t={t} make={createB} lens={LENS_B} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {LABELS.filter((l) => t >= l.a && t < l.b).map((l) => { const p = new T.Vector3(...l.at(t)).project(cam), x = (p.x + 1) * 540, y = (1 - p.y) * 960, u = Math.min(1, (t - l.a) / 0.2), e = 1 - (1 - u) ** 3, [lx, ly] = l.xy, wide = l.text.length * 23 + 44, out = Math.min(1, (l.b - t) / 0.1);
          return <g key={l.text} opacity={out}><path d={`M${x},${y} L${x + (lx - x) * e},${y + (ly - y) * e}`} stroke="#fff" strokeWidth={5} /><circle cx={x} cy={y} r={11} fill="#d3202b" stroke="#fff" strokeWidth={5} />
            <g opacity={e} transform={`translate(${lx},${ly})`}><rect x={-wide / 2} y={-34} width={wide} height={68} fill="#fff" /><rect x={-wide / 2} y={-34} width={10} height={68} fill="#d3202b" /><text x={5} y={13} textAnchor="middle" fontFamily="DM Mono, monospace" fontSize={37} fill="#16232e">{l.text}</text></g></g>; })}
      </svg>
      {w && <div style={{ position: "absolute", left: 0, right: 0, top: 215, display: "flex", justifyContent: "center" }}><div style={{ clipPath: `inset(-30px ${100 - 100 * slide}% -30px 0)` }}><div style={{ background: part ? "#d3202b" : "#16232e", color: "#fff", fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: fs, lineHeight: 1, padding: "26px 44px 30px", whiteSpace: "nowrap", borderBottom: `12px solid ${part ? "#8e1119" : "#f3ae17"}` }}>{w[2]}</div></div></div>}
    </AbsoluteFill>
  );
};
