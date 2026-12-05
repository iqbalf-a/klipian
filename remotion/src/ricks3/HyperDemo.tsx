/* B114 + B115 demo (not a video): a lane with a hanging sign, a lamp and a steaming pot that answer the sounds (a pan clang at 0.5 s), then a man shot into the
   sky (fly beat), the anime way: impact frame, hit-stop, camera punch, a comic burst, cel dust, a shockwave, a cel smoke trail, ink motion lines, focus lines
   and a twinkle where he vanishes. Render a contact sheet:
   node scripts/ricks3HyperDemo.mjs -> out/ricks3/hyper-demo.png */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { RicksScene, type SceneDef } from "./Scene.tsx";
import { V, frame } from "./core.ts";
import { makeCast } from "./act.ts";
import { DRIVER } from "./bengkelScene.ts";
import { Made, rbox } from "./made.tsx";
import { POT, POT_MAT } from "./madeExample.tsx";
import { House, PHGround } from "./stage.tsx";
import { Glow, LightPool, Steam, Sway } from "./alive.tsx";
import { Burst, DustCloud, ImpactFrame, Shockwave, SpeedLines, Streaks, Trail, Twinkle, flight } from "./hyper.tsx";
import type { Hit } from "./hits.ts";

export const HYPER_DEMO_SECONDS = 3;
const UP = 1.3, ME: [number, number, number] = [0, 0, 1];
const HITS: Hit[] = [
  { t: 0.5, name: "pan-clang", vol: 0.6 }, { t: UP, name: "slide-whistle-up", vol: 0.5 }, { t: UP, name: "thump", vol: 0.6 },
  { t: 2.25, name: "magic-twinkle", vol: 0.4 }, { t: 2.6, name: "whoosh", vol: 0.3 },
];
const path = flight([ME[0], 0.4, ME[2]], 9, UP, 0.8);
const shot = frame({ pos: V(0.4, 0, 1), h: 2.6 }, "wide", "low");
const def: SceneDef = {
  seconds: HYPER_DEMO_SECONDS, hits: HITS, shake: [{ t: UP, amp: 0.015, punch: 0.12, dur: 0.5 }], hold: [{ t: UP, dur: 0.13 }],
  cast: makeCast([{ name: "a", person: DRIVER, at: [ME[0], ME[2]], seed: 2 }], { a: [{ t: 0.55, face: "surprise", dur: 0.5 }, { t: UP, fly: 9, dur: 0.8 }] }),
  shots: [{ from: 0, target: "the man", a: shot }],
  parts: [{ part: "sky" }],
  extras: (t) => (
    <>
      <PHGround ph="concrete" color="#efe3cf" />
      <House p={[0, 0, -3.5]} size={[7, 3.2, 3]} />
      <Sway t={t} amp={2} period={3} p={[-1.4, 2.2, -1.9]}><mesh position={[0, -0.35, 0]}><boxGeometry args={[0.8, 0.5, 0.04]} /><meshStandardMaterial color="#d8402f" /></mesh></Sway>
      <Glow p={[1.6, 2.1, -1.9]} r={0.35} t={t} /><LightPool p={[1.6, 0.01, -1.2]} r={0.9} t={t} />
      <Made id="pot" parts={POT} mat={POT_MAT} pos={[1.4, 0, 0.2]} scale={0.6} />
      <Steam p={[1.4, 0.35, 0.2]} t={t} />
      <Made id="hyper-step" parts={() => ({ slab: rbox(0.8, 0.06, 0.8, 0.01).translate(0, 0.03, 0) })} mat={{ slab: { color: "#bdb7ad", ph: "concrete" } }} pos={[ME[0], 0, ME[2]]} />
      <Burst p={[ME[0], 0.45, ME[2] + 0.2]} t={t} at={UP} size={1.7} />
      <DustCloud p={[ME[0], 0, ME[2]]} t={t} at={UP} size={0.32} />
      <Shockwave p={[ME[0], 0.02, ME[2]]} t={t} at={UP} r={2.6} />
      <Trail path={path} t={t} from={UP + 0.13} to={UP + 0.9} />
      <Streaks path={(u) => { const q = path(u); return [q[0], q[1] + 0.9, q[2]]; }} t={t} from={UP + 0.13} to={UP + 0.9} />
      <Twinkle p={[ME[0], 5.2, ME[2]]} t={t} at={2.25} size={1.2} />
    </>
  ),
};
export const RicksHyperDemo: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return <AbsoluteFill><ImpactFrame t={t} at={[UP]}><RicksScene def={def} /></ImpactFrame><SpeedLines t={t} from={UP + 0.1} to={UP + 0.7} cx={0.5} cy={0.42} /></AbsoluteFill>;
};
