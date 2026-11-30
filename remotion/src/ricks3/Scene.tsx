/* ricks3 kit, the scene: ONE component that a video's index.tsx renders. It builds the set from parts, puts the cast on it, runs the camera from the shot list and shows the captions.
   Everything is a pure function of the Remotion frame.

     <RicksScene def={{ seconds: 8, cast, shots, parts: [{ part: "sky" }, { part: "ground" }, { part: "shed" }, { part: "clutter" }, { part: "far" }, { part: "bike", at: [-0.3, 0.1] }], words }} />

   Set parts (painted cartoon textures, plain three.js): sky, far (hills, trees, a building), ground, shed, clutter, stall (= ground + shed + clutter), and loose objects: bike, tyre, barrel, crate,
   plant, edges (small objects cut by the two bottom corners of the frame, placed from the camera). `extras(t, cam)` draws anything else (a pump, a sign) as three.js children. */
import React, { useLayoutEffect } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Billboard } from "./Billboard.tsx";
import { Captions, type CapWord } from "./Captions.tsx";
import { Post } from "./Post.tsx";
import { Barrel, Bike, Clutter, Crate, FarLayer, Ground, Plant, SUN, Shed, Sky, Stall, Tyre, useTextures, type Tx } from "./Set.tsx";
import { V, camAt, type Cam, type Shot } from "./core.ts";
import type { Cast } from "./act.ts";

export const RicksCamera: React.FC<{ cam: Cam }> = ({ cam }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => { camera.position.copy(cam.pos); camera.lookAt(cam.look); camera.updateProjectionMatrix(); }, [camera, cam]);
  return null;
};

type P2 = [number, number];
export type SetPart =
  | { part: "sky" | "far" | "ground" | "shed" | "stall" | "edges" }
  | { part: "clutter"; bikeX?: number | ((t: number) => number) }
  | { part: "bike"; at: P2; rot?: number; col?: string }
  | { part: "tyre"; at: [number, number, number]; s?: number; flat?: boolean; rot?: number; col?: string; wall?: string }
  | { part: "barrel"; at: P2; col: string; h?: number }
  | { part: "crate"; at: P2; s?: number; rot?: number }
  | { part: "plant"; at: P2 };
export type SceneDef = {
  seconds: number; cast: Cast; shots: Shot[]; parts: SetPart[]; words?: CapWord[];
  extras?: (t: number, cam: Cam) => React.ReactNode;
  /** ambient occlusion strength of Post (default 0.15) and the billboard resolution (px per head width, default 190) */
  ao?: number; px?: number;
};
export const sceneFrames = (d: SceneDef, fps = 30) => Math.round(d.seconds * fps);

/** small objects cut by the two bottom corners of the frame, relative to the camera, so they never hide the acting */
const Corner: React.FC<{ cam: Cam; tx: Tx }> = ({ cam, tx }) => {
  const f = cam.look.clone().sub(cam.pos).setY(0).normalize(), r = new THREE.Vector3().crossVectors(f, V(0, 1, 0)).normalize(), at = (d: number, s: number) => cam.pos.clone().addScaledVector(f, d).addScaledVector(r, s), L = at(3.1, -0.86), R = at(3.3, 0.9);
  return <><Barrel p={[L.x, 0, L.z]} col="#2aa8b8" h={0.55} /><Crate p={[R.x, 0, R.z]} rot={0.4 + Math.atan2(f.x, f.z)} s={0.42} tx={tx} /></>;
};
const PartView: React.FC<{ p: SetPart; tx: Tx; cam: Cam; t: number }> = ({ p, tx, cam, t }) => {
  switch (p.part) {
    case "sky": return <Sky tx={tx} />;
    case "far": return <FarLayer tx={tx} />;
    case "ground": return <Ground tx={tx} />;
    case "shed": return <Shed tx={tx} />;
    case "clutter": return <Clutter tx={tx} bikeX={typeof p.bikeX === "function" ? p.bikeX(t) : p.bikeX ?? 10 - 3 * t} />;
    case "stall": return <Stall tx={tx} bikeX={10 - 3 * t} />;
    case "edges": return <Corner cam={cam} tx={tx} />;
    case "bike": return <Bike p={[p.at[0], 0, p.at[1]]} rot={p.rot ?? 0} col={p.col} />;
    case "tyre": return <Tyre p={p.at} s={p.s} flat={p.flat} rot={p.rot} col={p.col} wall={p.wall} />;
    case "barrel": return <Barrel p={[p.at[0], 0, p.at[1]]} col={p.col} h={p.h} />;
    case "crate": return <Crate p={[p.at[0], 0, p.at[1]]} s={p.s} rot={p.rot} tx={tx} />;
    case "plant": return <Plant p={[p.at[0], 0, p.at[1]]} />;
  }
};

export const RicksScene: React.FC<{ def: SceneDef }> = ({ def }) => {
  const frame = useCurrentFrame(), { fps } = useVideoConfig(), t = frame / fps, tx = useTextures(), cam = camAt(def.shots, t, def.seconds), list = def.cast.actors(t);
  return (
    <AbsoluteFill style={{ background: "#d4ebfb" }}>
      <ThreeCanvas shadows width={1080} height={1920} camera={{ fov: 40, near: 0.05, far: 220, position: cam.pos.toArray() as [number, number, number] }}>
        <fog attach="fog" args={["#d4ebfb", 35, 150]} />
        <hemisphereLight args={["#8fc8ff", "#f0d49a", 1.15]} />
        <directionalLight position={SUN.clone().multiplyScalar(14).toArray()} intensity={2.8} color="#ffe6b0" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={9} shadow-camera-bottom={-9} shadow-camera-near={1} shadow-camera-far={40} shadow-bias={-0.0004} shadow-normalBias={0.03} />
        <RicksCamera cam={cam} />
        <Post cam={cam} ao={def.ao ?? 0.15} />
        {def.parts.map((p, i) => <PartView key={i} p={p} tx={tx} cam={cam} t={t} />)}
        {def.extras?.(t, cam)}
        {list.map((a) => <Billboard key={a.key} pos={V(a.x, a.y - a.drop * a.W, a.z)} person={a.person} face={a.face} pose={a.pose} cam={cam} sun={SUN} W={a.W} px={def.px ?? 190} />)}
      </ThreeCanvas>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 62%, rgba(20,20,60,.22) 100%)", pointerEvents: "none" }} />
      {def.words && <Captions words={def.words} t={t} />}
    </AbsoluteFill>
  );
};
