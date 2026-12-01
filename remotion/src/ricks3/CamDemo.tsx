/* B86 camera demo (not a video): one person, a table with contents, a group of three and the set, shot with frame() / orbit() / tiltTo() / dolly().
   Used by scripts/ricks3CamDemo.mjs to render a contact sheet (one frame per shot): out/ricks3/camera-demo.png. */
import React from "react";
import { RicksScene, type SceneDef } from "./Scene.tsx";
import { V, dolly, frame, orbit, tiltTo, type Shot } from "./core.ts";
import { makeCast, type Member } from "./act.ts";
import { DRIVER, KID, MECH } from "./bengkelScene.ts";

const members: Member[] = [
  { name: "solo", person: DRIVER, at: [-1.1, 1.0], seed: 2 },
  { name: "g1", person: MECH, at: [1.5, 1.0], seed: 3 }, { name: "g2", person: KID, at: [2.0, 1.25], W: 0.44, seed: 5 }, { name: "g3", person: DRIVER, at: [2.5, 1.0], seed: 7 },
];
const TABLE = { pos: V(0.3, 0, 0.9), h: 0.9 }, TOP = { pos: V(0.3, 0.8, 0.9), h: 0.3 }, SOLO = V(-1.1, 0, 1.0), GROUP = V(2.0, 0, 1.1);
const solo = frame(SOLO, "medium", "eye"), group = frame(GROUP, "medium", "eye"), view = frame(TABLE, "medium", "threeq");
export const DEMO_SECONDS = 12.6;
export const demoShots: Shot[] = [
  { from: 0, target: "aerial", a: frame({ pos: V(0.5, 0, 1), h: 2.2 }, "aerial", "high"), b: dolly(frame({ pos: V(0.5, 0, 1), h: 2.2 }, "aerial", "high"), 0.04) },
  { from: 1.4, target: "wide", a: frame({ pos: V(0.4, 0, 1), h: 2.3 }, "wide", "eye"), b: dolly(frame({ pos: V(0.4, 0, 1), h: 2.3 }, "wide", "eye"), 0.08) },
  { from: 2.8, target: "solo", a: solo, b: dolly(solo, 0.12) },
  { from: 4.2, target: "solo close", a: frame(SOLO, "close", "eye"), b: dolly(frame(SOLO, "close", "eye"), 0.08) },
  { from: 5.6, target: "table top", a: frame(TOP, "insert", "top", { w: 1.0 }), b: dolly(frame(TOP, "insert", "top", { w: 1.0 }), 0.06) },
  { from: 7.0, target: "group low", a: frame(GROUP, "medium", "low"), b: dolly(frame(GROUP, "medium", "low"), 0.1) },
  { from: 8.4, target: "face to table", a: solo, b: tiltTo(solo, V(-0.3, 0.95, 0.9)) },
  { from: 9.8, target: "table orbit", a: view, b: orbit(view, 20) },
  { from: 11.2, target: "pull back", a: group, b: dolly(group, -0.3) },
];
export const demoCenters = demoShots.map((s) => s.from + 0.9);

const Table: React.FC = () => (
  <group position={[0.3, 0, 0.9]}>
    <mesh position={[0, 0.78, 0]} castShadow><boxGeometry args={[1.0, 0.06, 0.6]} /><meshStandardMaterial color="#a8703c" roughness={0.8} /></mesh>
    {[[-0.45, -0.25], [0.45, -0.25], [-0.45, 0.25], [0.45, 0.25]].map(([x, z], i) => <mesh key={i} position={[x, 0.39, z]} castShadow><cylinderGeometry args={[0.035, 0.035, 0.78, 8]} /><meshStandardMaterial color="#7a4c26" roughness={0.8} /></mesh>)}
    {[-0.3, 0, 0.3].flatMap((x, i) => [-0.12, 0.14].map((z, j) => <mesh key={`${i}${j}`} position={[x, 0.9, z]} rotation={[0, 0.2 * (i + j), 0]} castShadow><boxGeometry args={[0.2, 0.18, 0.2]} /><meshStandardMaterial color={["#bfe3f5", "#e0f0fa", "#9fd0ea"][(i + j) % 3]} roughness={0.35} /></mesh>))}
    <mesh position={[0.38, 0.9, 0.16]} castShadow><cylinderGeometry args={[0.08, 0.07, 0.18, 14]} /><meshStandardMaterial color="#e0392b" roughness={0.5} /></mesh>
  </group>
);
export const camDemo: SceneDef = {
  seconds: DEMO_SECONDS, cast: makeCast(members, {}), shots: demoShots,
  parts: [{ part: "sky" }, { part: "ground" }, { part: "shed" }, { part: "clutter", bikeX: 10 }, { part: "far" }],
  extras: () => <Table />,
};
export const RicksCamDemo: React.FC = () => <RicksScene def={camDemo} />;
