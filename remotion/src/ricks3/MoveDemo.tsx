/* B185 motion test, not a video: the same two people, beats, faces and camera, once as the kit moves them today (lively: false) and once with the body acting the face (gesture.ts).
   npx remotion render src/ricks3/entry.tsx RicksMoveDemo out/x.mp4 --gl=angle --props=<a json file with {"lively":true}> */
import React from "react";
import { RicksScene, type SceneDef } from "./Scene.tsx";
import { V, dolly, type Cam } from "./core.ts";
import { makeCast, type Beat } from "./act.ts";
import { bump } from "./rig.ts";
import { ROLE_SAMPLES } from "./roles.ts";
import { House, PHGround } from "./stage.tsx";
import { CraftSet } from "./CraftStudy.tsx";

export const MOVE_DEMO_SECONDS = 11;
const POP = 3, BUCKET: [number, number, number] = [1.05, 0.8, 0.05];
const A: Beat[] = [
  { t: 0, attend: "b" }, { t: 0.3, talk: [[0.3, 0.6, "sumur"], [0.6, 0.9, "ini"], [0.9, 1.25, "paling"], [1.25, 1.7, "aman"]], accents: [0.45, 1.4] }, { t: 1.75, face: "smug", dur: 1.25 },
  { t: 3.05, attend: BUCKET }, { t: 3.1, face: "surprise", dur: 1.2 }, { t: 4.4, attend: "b" }, { t: 4.4, face: "laugh", dur: 1.7 }, { t: 6.6, face: "sheepish", dur: 1.9 }, { t: 8.7, face: "regret", dur: 2 },
];
const B: Beat[] = [
  { t: 0, attend: "a" }, { t: 1.2, face: "doubt", dur: 1.75 }, { t: 3.1, attend: BUCKET }, { t: 3.2, face: "panic", dur: 1.9 }, { t: 5, attend: "a" }, { t: 5.1, face: "angry", dur: 1.8 }, { t: 7.1, face: "worried", dur: 1.4 }, { t: 8.9, face: "proud", dur: 2 },
];
const who = (role: string) => ROLE_SAMPLES.find(([r]) => r === role)![1];
const view: Cam = { pos: V(0.05, 1.15, 6.3), look: V(0.0, 0.98, 0.9) };
const def = (lively: boolean): SceneDef => ({
  seconds: MOVE_DEMO_SECONDS, parts: [{ part: "sky" }], shots: [{ from: 0, a: view, b: dolly(view, 0.06) }],
  cast: makeCast([{ name: "a", person: { ...who("penjual"), detail: true }, at: [-0.52, 0.95], seed: 4, lively }, { name: "b", person: { ...who("warga"), detail: true }, at: [0.58, 0.95], seed: 9, lively }], { a: A, b: B }),
  extras: (t) => <>
    <PHGround ph="grass" color="#9be070" /><House p={[-3.6, 0, -7]} size={[6, 3.2, 3.6]} kind="kampung" /><House p={[5, 0, -9]} size={[6.4, 3.2, 4]} kind="minimalis" wall="#dfeaf0" />
    <group position={[0.1, 0, -0.9]}><CraftSet jump={0.5 * bump(t, POP + 0.22, 0.22, 0.28) + 0.1 * bump(t, POP + 0.62, 0.1, 0.12)} /></group>
  </>,
});
const DEFS = { a: def(false), b: def(true) };
export const RicksMoveDemo: React.FC<{ lively?: boolean }> = ({ lively = true }) => <RicksScene def={lively ? DEFS.b : DEFS.a} />;
