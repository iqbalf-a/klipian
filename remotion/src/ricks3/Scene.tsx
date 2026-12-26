/* ricks3 kit, the scene: ONE component that a video's index.tsx renders. It builds the set from parts, puts the cast on it, runs the camera from the shot list and shows the captions.
   Everything is a pure function of the Remotion frame.

     <RicksScene def={{ seconds: 8, cast, shots, parts: [{ part: "sky" }, { part: "ground" }, { part: "shed" }, { part: "clutter" }, { part: "far" }, { part: "bike", at: [-0.3, 0.1] }], words }} />

   Set parts (painted cartoon textures, plain three.js): sky, far (hills, trees, a building), ground, shed, clutter, stall (= ground + shed + clutter), and loose objects: bike, tyre, barrel, crate,
   plant (B85: a foreground object is a prop at a fixed world position, never placed from the camera). `extras(t, cam)` draws anything else (a pump, a sign) as three.js children. */
import React, { useLayoutEffect, useMemo } from "react";
import { AbsoluteFill, getInputProps, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Billboard } from "./Billboard.tsx";
import { underfootBatches, type Batch, type Underfoot } from "./underfoot.ts";
import { Captions, type CapWord } from "./Captions.tsx";
import { Post } from "./Post.tsx";
import { DEFAULT_LOOK, Inkify, Toonify, type Look } from "./toon.tsx";
import { DeepCtx, LookCtx, RichEnv, Richify } from "./pbr.tsx";
import { Barrel, Bike, Clutter, Crate, FarLayer, Ground, NightSky, Plant, SUN, Shed, Sky, Stall, Tyre, useTextures, type Tx } from "./Set.tsx";
import { V, camAt, type Cam, type Shot } from "./core.ts";
import type { Cast } from "./act.ts";
import { HitsCtx, type Hit } from "./hits.ts";
import { heldTime, shakeCam, type Hold, type Shake } from "./hyperMath.ts";

export const RicksCamera: React.FC<{ cam: Cam }> = ({ cam }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => { camera.position.copy(cam.pos); camera.lookAt(cam.look); camera.fov = cam.fov ?? 40; camera.updateProjectionMatrix(); }, [camera, cam]);
  return null;
};

type P2 = [number, number];
export type SetPart =
  | { part: "sky" | "far" | "ground" | "shed" | "stall" }
  | { part: "clutter"; bikeX?: number | ((t: number) => number) }
  | { part: "bike"; at: P2; rot?: number; col?: string }
  | { part: "tyre"; at: [number, number, number]; s?: number; flat?: boolean; rot?: number; col?: string; wall?: string }
  | { part: "barrel"; at: P2; col: string; h?: number }
  | { part: "crate"; at: P2; s?: number; rot?: number }
  | { part: "plant"; at: P2 };
export type SceneDef = {
  /** B191: the scene's time at its first frame (default 0); negative = the seconds before the hook, so the video ends one frame before it begins */
  start?: number;
  seconds: number; cast: Cast; shots: Shot[]; parts: SetPart[]; words?: CapWord[];
  extras?: (t: number, cam: Cam) => React.ReactNode;
  /** ambient occlusion strength of Post (default 0.15) and the billboard resolution (px per head width, default 190) */
  ao?: number; px?: number;
  /** the set look (toon.tsx): default "rich" (B99, real-looking materials made in code, B105); "ink" = rich with a thin dark line and stepped light (B190, every new video); "toon-line" = the B87 cartoon set (alasan-ilmiah); "v1" = the pre-B87 realistic set (es balok, telur); also read from the render's input props `look` (look tests) */
  look?: Look;
  /** B210, every new video: "deep" = a strong blue sky and haze, broad brush patches on walls and stone, shop-houses that lean a little under a tiled eave, a dark contact shadow at the soles, a softer street behind a `size: "close"` shot; the video picks its own dark ground and walls. Without it a scene renders as before */
  tone?: "deep";
  /** B114: the video's sounds (`sfx(story)`): the living set (alive.tsx) and any prop that calls useHits() answer them */
  hits?: readonly Hit[];
  /** B115: camera shakes for a hyperbole beat (an impact, a launch): `{ t, amp?, dur? }`, amp as a share of the camera's distance to its target (default 0.012, at most 12 cm), `punch` a jab toward the target */
  shake?: Shake[];
  /** B115 hit-stop: the picture (camera, cast, set) holds on a hit for `dur` s; the shake, the sounds and the captions go on */
  hold?: Hold[];
  /** B119: small things on the ground round the people's feet (underfoot.tsx): "grass" | "gravel" | "soil" | "rubble" | "leaves", or patches per person and at points */
  underfoot?: Underfoot;
  /** B126: the time of day the narration says: "night" (malam, dini hari, subuh before the light) = a navy sky with stars and a moon, a dim cool moonlight,
      dark fog, the cards warm and dimmer; the set's own lamps, fires and headlights (point lights in the video's world) light it. Default "day" */
  time?: "day" | "night";
};
export const sceneFrames = (d: SceneDef, fps = 30) => Math.round(d.seconds * fps);

/** B119: the scene's underfoot, one instanced mesh per shape (blades, pebbles, clods, chunks, leaves); the card shade (B118) skips them by userData.underfoot */
const UnderfootView: React.FC<{ u: Underfoot; cast: Cast; seconds: number }> = ({ u, cast, seconds }) => {
  const batches = useMemo(() => underfootBatches(u, cast, seconds), [u, cast, seconds]);
  return <>{batches.map((b, i) => (b.mats.length ? <Batched key={i} b={b} /> : null))}</>;
};
const Batched: React.FC<{ b: Batch }> = ({ b }) => (
  <instancedMesh args={[b.geo, undefined, b.mats.length]} castShadow={b.shadow} receiveShadow userData={{ underfoot: true }}
    ref={(im) => { if (!im) return; b.mats.forEach((mm, i) => { im.setMatrixAt(i, mm); im.setColorAt(i, b.cols[i]); }); im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; im.computeBoundingSphere(); }}>
    <meshStandardMaterial vertexColors flatShading={b.flat} side={THREE.DoubleSide} roughness={b.rough} />
  </instancedMesh>
);

const PartView: React.FC<{ p: SetPart; tx: Tx; cam: Cam; t: number; night?: boolean }> = ({ p, tx, cam, t, night }) => {
  switch (p.part) {
    case "sky": return night ? <NightSky /> : <Sky tx={tx} />;
    case "far": return <FarLayer tx={tx} />;
    case "ground": return <Ground tx={tx} />;
    case "shed": return <Shed tx={tx} />;
    case "clutter": return <Clutter tx={tx} bikeX={typeof p.bikeX === "function" ? p.bikeX(t) : p.bikeX ?? 10 - 3 * t} />;
    case "stall": return <Stall tx={tx} bikeX={10 - 3 * t} />;
    case "bike": return <Bike p={[p.at[0], 0, p.at[1]]} rot={p.rot ?? 0} col={p.col} />;
    case "tyre": return <Tyre p={p.at} s={p.s} flat={p.flat} rot={p.rot} col={p.col} wall={p.wall} />;
    case "barrel": return <Barrel p={[p.at[0], 0, p.at[1]]} col={p.col} h={p.h} />;
    case "crate": return <Crate p={[p.at[0], 0, p.at[1]]} s={p.s} rot={p.rot} tx={tx} />;
    case "plant": return <Plant p={[p.at[0], 0, p.at[1]]} />;
  }
};

/** B210: the street behind a close-up is softer; the change follows the glide */
const deepBlur = (shots: Shot[], t: number) => {
  let i = 0; shots.forEach((s, k) => { if (t >= s.from) i = k; });
  const of = (s: Shot) => (s.size === "close" ? 2.4 : 0.25), g = i ? shots[i].glide ?? 0 : 0, k = g ? Math.min(1, (t - shots[i].from) / g) : 1, to = of(shots[i]);
  return k < 1 ? of(shots[i - 1]) + (to - of(shots[i - 1])) * k : to;
};
export const RicksScene: React.FC<{ def: SceneDef }> = ({ def }) => {
  const frame = useCurrentFrame(), { fps } = useVideoConfig(), t = frame / fps + (def.start ?? 0), tS = heldTime(t, def.hold), look = def.look ?? (getInputProps().look as Look | undefined) ?? DEFAULT_LOOK, ink = look === "ink", deep = def.tone === "deep", rich = look === "rich" || ink, toon = look !== "v1" && !rich, tx = useTextures(toon), cam = shakeCam(camAt(def.shots, tS, def.seconds), def.shake, t), list = def.cast.actors(tS, cam), night = def.time === "night";
  return (
    <AbsoluteFill style={{ background: night ? "#0e1334" : "#d4ebfb" }}>
      <ThreeCanvas shadows width={1080} height={1920} camera={{ fov: 40, near: 0.05, far: 220, position: cam.pos.toArray() as [number, number, number] }}>
        <fog attach="fog" args={night ? ["#1a2250", 30, 130] : [deep ? "#8db9f2" : "#d4ebfb", 35, 150]} />
        <hemisphereLight args={night ? ["#5a6cb0", "#1c1a2a", (toon ? 1.5 : rich ? 0.75 : 1.15) * 0.3] : ["#8fc8ff", "#f0d49a", toon ? 1.5 : rich ? 0.75 : 1.15]} />
        {rich && <RichEnv intensity={night ? 0.08 : undefined} />}
        <directionalLight position={SUN.clone().multiplyScalar(14).toArray()} intensity={(toon ? 1.9 : rich ? 3.1 : 2.8) * (night ? 0.15 : 1)} color={night ? "#9db2ff" : "#ffe6b0"} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={9} shadow-camera-bottom={-9} shadow-camera-near={1} shadow-camera-far={40} shadow-bias={-0.0004} shadow-normalBias={0.03} />
        <RicksCamera cam={cam} />
        <Post cam={cam} {...(rich ? { exposure: night ? 1.0 : 1.12, sat: 1.22 } : {})} {...(ink ? { blur: deep ? deepBlur(def.shots, tS) : 0.25 } : {})} ao={toon || rich ? 0 : def.ao ?? 0.15} {...(toon ? { toon: true } : {})} />
        {(() => { const world = <>{def.parts.map((p, i) => <PartView key={i} p={p} tx={tx} cam={cam} t={tS} night={night} />)}{def.extras?.(tS, cam)}{def.underfoot && <UnderfootView u={def.underfoot} cast={def.cast} seconds={def.seconds} />}</>; return <HitsCtx.Provider value={{ hits: def.hits ?? [], t }}><LookCtx.Provider value={look}><DeepCtx.Provider value={deep}>{toon ? <Toonify look={look}>{world}</Toonify> : ink ? <Inkify><Richify>{world}</Richify></Inkify> : rich ? <Richify>{world}</Richify> : world}</DeepCtx.Provider></LookCtx.Provider></HitsCtx.Provider>; })()}
        {list.map((a) => <Billboard key={a.key} pos={V(a.x, a.y - a.drop * a.W, a.z)} person={a.person} face={a.face} pose={a.pose} cam={cam} sun={SUN} W={a.W} px={def.px ?? 190} near={a.near} sole={a.y} night={night} contact={deep && !night} shadow={night ? 0.2 : undefined} grade={toon ? [1.08, 1] : rich ? [1.22, 1.08] : [1.28, 1.08]} />)}
      </ThreeCanvas>
      {/* B98: the corners a little darker so the middle reads lit (soft on the cartoon set) */}
      <div style={{ position: "absolute", inset: 0, background: toon ? "radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 58%, rgba(40,24,70,.2) 100%)" : "radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 62%, rgba(20,20,60,.22) 100%)", pointerEvents: "none" }} />
      {def.words && <Captions words={def.words} t={t} />}
    </AbsoluteFill>
  );
};
