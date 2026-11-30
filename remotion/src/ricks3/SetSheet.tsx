/* The set-sheet test shots (a, b, c, d) of the ricks3 set: the framing numbers and the first look. Used by scripts/ricks3Set*.mjs and ricks3Frame.mjs only; the kit does not depend on it. */
import React from "react";
import { AbsoluteFill } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Billboard } from "./Billboard.tsx";
import { RicksCamera } from "./Scene.tsx";
import { Post } from "./Post.tsx";
import { V, type Cam } from "./core.ts";
import { FACES, POSES, type Face, type Person, type Pose } from "./draw.ts";
import { Edges, FarLayer, SUN, Sky, Stall, useTextures } from "./Set.tsx";
const HAZE = "#d4ebfb";
const smooth = (u: number) => u * u * (3 - 2 * u);
// ---------- people -----------------------------------------------------------------------------------------------------------
const SK = "#fdebd5", SK2 = "#f2d1b0";
export const CAST_P: Record<string, Person> = {
  mekanik: { skin: SK2, hair: "short", hairColor: "#2a1c1c", hat: "cap", hatColor: "#c93b2a", shirt: "#2b919f", shirt2: "#1d6670", garment: "buttons", pants: "#333", shoe: "#222", build: "round", mustache: true, patch: "JAYA" },
  pelanggan: { skin: "#ffffff", hair: "fringe", hairColor: "#3a2616", shirt: "#c9473a", shirt2: "#f2c230", garment: "jacket", pants: "#333", shoe: "#222", build: "normal" },
  bapak: { skin: SK, hair: "short", hairColor: "#e8e8e8", hat: "bowler", hatColor: "#2b2b30", hatColor2: "#111", shirt: "#e8d9a8", shirt2: "#b59a5a", garment: "vest", pants: "#333", shoe: "#222", build: "slim", glasses: true },
};
type Who = { who: string; at: [number, number, number]; pose?: string; face?: string; extra?: Partial<Face>; ownPose?: Pose };
const faceOf = (w: Who): Face => { const d = w.pose ? POSES[w.pose] : undefined; return { ...FACES[w.face ?? d?.face ?? "deadpan"], ...(d?.head ?? {}), ...(w.extra ?? {}) }; };
const idle: Pose = { lArm: [0.15, 0.45, 0.1, 0.85], rArm: [0.15, 0.45, 0.1, 0.85], legs: "stand" };
const poseOf = (w: Who): Pose => w.ownPose ?? (w.pose ? POSES[w.pose].pose : idle);

const GROUP: Who[] = [
  { who: "mekanik", at: [-0.75, 0, 1.0], pose: "hip" },
  { who: "pelanggan", at: [0, 0, 0.7], pose: "point", extra: { turn: 0.7 } },
  { who: "bapak", at: [0.75, 0, 1.1], face: "shocked", extra: { turn: -0.4, tilt: 4 }, ownPose: { ...idle, lean: -7, turn: -0.2, lArm: [0.4, 0.4, 0.3, 0.2], rArm: [0.4, 0.4, 0.3, 0.2] } },
];
const WIDE: Who[] = [
  { who: "mekanik", at: [-1.7, 0, 1.3], pose: "hip" },
  { who: "pelanggan", at: [0.1, 0, 0.9], pose: "point", extra: { turn: 0.7 } },
  { who: "bapak", at: [1.5, 0, 1.4], face: "shocked", extra: { turn: -0.4 }, ownPose: { ...idle, lean: -7, lArm: [0.4, 0.4, 0.3, 0.2], rArm: [0.4, 0.4, 0.3, 0.2] } },
];

// ---------- shots ------------------------------------------------------------------------------------------------------------
export type ShotId = "a" | "b" | "c" | "d";
export const SET_SECONDS = 2;
// framing in numbers (1080 x 1920, fov 40 => the frame is 0.409 d wide and 0.728 d high at distance d): the close-up head 0.5 m at 3.5 m = 36 % of the width, the medium group
// (head 0.5 m, people 0.75 m apart) at 5.2 m = 23 %, the wide shot has the people 1.5 m tall at 10.7 m = 19 % of the height. scripts/ricks3Frame.mjs measures it on the pixels.
export function shotCam(shot: ShotId, t: number): { cam: Cam; fov: number; px: number; people: Who[]; bikeX: number } {
  if (shot === "a") return { cam: { pos: V(0, 1.3, 6.2), look: V(-0.05, 1.4, 0) }, fov: 40, px: 190, people: GROUP, bikeX: 1.1 };
  if (shot === "b") return { cam: { pos: V(6.4, 1.7, 9.4), look: V(0.2, 1.6, 0.2) }, fov: 40, px: 150, people: WIDE, bikeX: -0.2 };
  if (shot === "c") return { cam: { pos: V(-0.1, 1.5, 3.5), look: V(-0.15, 1.4, 0) }, fov: 40, px: 330, people: [{ who: "pelanggan", at: [-0.1, 0, 0], face: "skeptical", extra: { turn: 0.35, tilt: -5, look: { x: 0.8, y: 0 } } }], bikeX: 0.2 };
  const u = smooth(Math.min(1, t / SET_SECONDS)), ang = -0.5 + u * 0.9, rad = 9.5 - u * 4.3;   // a slow push-in with an orbit
  return { cam: { pos: V(Math.sin(ang) * rad, 1.3 + u * 0.05, 1 + Math.cos(ang) * rad), look: V(0.1, 1.2, 0.8) }, fov: 40, px: 170, people: GROUP, bikeX: 6 - t * 6 };
}

export const RicksSet: React.FC<{ shot?: ShotId; t?: number; mask?: boolean; only?: number }> = ({ shot = "a", t = 0, mask = false, only }) => {
  const tx = useTextures(), { cam, fov, px, people, bikeX } = shotCam(shot, t);
  return (
    <AbsoluteFill style={{ background: mask ? "#ff00ff" : HAZE }}>
      <ThreeCanvas shadows width={1080} height={1920} camera={{ fov, near: 0.05, far: 220, position: cam.pos.toArray() as [number, number, number] }}>
        <fog attach="fog" args={[HAZE, 35, 150]} />
        <hemisphereLight args={["#8fc8ff", "#f0d49a", 1.15]} />
        <directionalLight position={SUN.clone().multiplyScalar(14).toArray()} intensity={2.8} color="#ffe6b0" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={9} shadow-camera-bottom={-9} shadow-camera-near={1} shadow-camera-far={40} shadow-bias={-0.0004} shadow-normalBias={0.03} />
        <RicksCamera cam={cam} />
        <Post cam={cam} ao={0.15} />
        {!mask && <><Sky tx={tx} /><Stall tx={tx} bikeX={bikeX} /><FarLayer tx={tx} />{shot !== "c" && <Edges cam={cam} tx={tx} />}</>}
        {people.map((w, i) => only !== undefined && i !== only ? null : <Billboard key={i} pos={V(...w.at)} person={CAST_P[w.who]} face={faceOf(w)} pose={poseOf(w)} cam={cam} sun={SUN} px={px} />)}
      </ThreeCanvas>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 62%, rgba(20,20,60,.22) 100%)", pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
