/* B187 study, not a video: the same yard with the kit's lawn, sky and houses (yard: false) and with the painted ones (yard.tsx, House craft). Same light, cameras, objects and people.
   npx remotion still src/ricks3/entry.tsx RicksYardStudy out/x.png --gl=angle --props='{"yard":true}' --frame=0 (0 wide, 1 a house, 2 low over the grass, 3 the other house, 4 from above, 5 to 64 a moving camera) */
import React from "react";
import { RicksScene, type SceneDef } from "./Scene.tsx";
import { V, lens, type Cam } from "./core.ts";
import { makeCast } from "./act.ts";
import { ROLE_SAMPLES } from "./roles.ts";
import { House, PHGround } from "./stage.tsx";
import { CraftSet } from "./CraftStudy.tsx";
import { Lawn, PaintedSky } from "./yard.tsx";

const cam = (x: number, y: number, z: number, lx: number, ly: number, lz: number): Cam => ({ pos: V(x, y, z), look: V(lx, ly, lz) });
const SHOTS = [lens(cam(0.1, 1.5, 6.2, -0.1, 1.5, 0), 56), lens(cam(-1.6, 1.7, 0.6, -3.7, 1.9, -7), 50), cam(-1.6, 0.32, 3.6, -0.4, 0.75, 0), lens(cam(5.6, 1.7, -2.4, 5.0, 2.0, -9), 56), lens(cam(-1, 7, 8, -0.3, 0, -2.5), 50)];
const GLIDE = lens(cam(-1.4, 1.2, 6.0, 0, 1.3, 0), 52), GLIDE_TO: Cam = { ...GLIDE, pos: V(0.4, 1.5, 5.4) };
const who = (r: string) => ({ ...ROLE_SAMPLES.find(([k]) => k === r)![1], detail: true });
export const YARD_STUDY_FRAMES = SHOTS.length + 60;
const def = (yard: boolean): SceneDef => ({
  seconds: YARD_STUDY_FRAMES / 30, shots: [...SHOTS.map((a, i) => ({ from: i / 30, a })), { from: SHOTS.length / 30, a: GLIDE, b: GLIDE_TO }], parts: yard ? [] : [{ part: "sky" }],
  cast: makeCast([{ name: "a", person: who("penjual"), at: [-1.15, 0.9], seed: 4, lively: true }, { name: "b", person: who("warga"), at: [0.42, 1.0], seed: 9, lively: true }], { a: [{ t: 0, attend: "b" }, { t: 0, face: "proud", dur: 9 }], b: [{ t: 0, attend: "a" }, { t: 0, face: "laugh", dur: 9 }] }),
  extras: (t) => <>
    {yard ? <><PaintedSky t={t} /><Lawn at={[-0.2, -1]} r={10} clear={[[-0.35, 0, 0.66], [0.95, 0.95, 0.4], [1.9, -2.6, 0.5]]} /></> : <PHGround ph="grass" color="#9be070" />}
    <House craft={yard} p={[-3.8, 0, -7]} size={[6, 3.2, 3.8]} kind="kampung" /><House craft={yard} p={[5, 0, -9]} size={[6.4, 3.2, 4]} kind="minimalis" wall="#dfeaf0" roof={yard ? "#7d5a86" : undefined} />
    <CraftSet />
  </>,
});
const DEFS = { a: def(false), b: def(true) };
export const RicksYardStudy: React.FC<{ yard?: boolean }> = ({ yard = true }) => <RicksScene def={yard ? DEFS.b : DEFS.a} />;
