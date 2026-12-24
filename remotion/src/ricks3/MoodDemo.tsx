/* Motion test of the reacting faces (not a video): a taunt, a thing that changes, a reaction. The same people, bodies, cameras and times are drawn twice, once with the older
   five faces only (moods: false) and once with the reacting faces. Render: npx remotion render src/ricks3/entry.tsx RicksMoodDemo out/x.mp4 --gl=angle --props='{"moods":true}' */
import React from "react";
import * as THREE from "three";
import { RicksScene, type SceneDef } from "./Scene.tsx";
import { V, dolly, type Cam } from "./core.ts";
import { makeCast, type Beat } from "./act.ts";
import { kf1 } from "./rig.ts";
import { ROLE_SAMPLES } from "./roles.ts";
import { Made, lathe, rbox, tube, type MadeMat, type MadeParts } from "./made.tsx";
import { House, PHGround } from "./stage.tsx";

export const MOOD_DEMO_SECONDS = 7.8;
const PEEK = 2.45, BLOOM = 4.1, POT_AT: [number, number, number] = [0, 0.5, 0.8], TOP: [number, number, number] = [0, 0.95, 0.8];
const who = (role: string) => ROLE_SAMPLES.find(([r]) => r === role)![1];
// the bodies and the looks: the same in both versions
const TAUNTER: Beat[] = [
  { t: 0, attend: "expert" }, { t: 0, stance: "hip", hand: "r" }, { t: 0.5, talk: [[0.5, 0.75, "mana"], [0.75, 1.05, "bisa"], [1.05, 1.5, "tumbuh"]], accents: [1.2] }, { t: 0.55, point: TOP, dur: 1.1, hand: "l", lean: 8 },
  { t: 2.5, attend: TOP }, { t: 2.9, lean: -4 }, { t: 4.75, lean: 5 }, { t: 4.75, stance: "chest" }, { t: 6.05, attend: "expert" }, { t: 6.1, lean: 0 },
];
const EXPERT: Beat[] = [{ t: 0, attend: "taunter" }, { t: 0, stance: "chest" }, { t: 1.8, attend: TOP }, { t: 5.9, attend: "taunter" }, { t: 6.2, stance: "hip" }];
const OLD: [Beat[], Beat[]] = [[{ t: 1.5, face: "laugh", dur: 0.5 }, { t: 4.75, face: "surprise", dur: 1.3 }], []];
const NEW: [Beat[], Beat[]] = [
  [{ t: 0.1, face: "smug", dur: 1.4 }, { t: 1.5, face: "laugh", dur: 0.5 }, { t: 2.9, face: "doubt", dur: 1.85 }, { t: 4.75, face: "surprise", dur: 1.55 }, { t: 6.3, face: "sheepish", dur: 2 }],
  [{ t: 6.15, face: "proud", dur: 2 }],
];
const cast = ([a, b]: [Beat[], Beat[]]) => makeCast([{ name: "taunter", person: who("pegawai"), at: [0.75, 0], tempo: 0.85, seed: 3 }, { name: "expert", person: who("penjual"), at: [-0.75, 0], tempo: 1.15, seed: 8 }], { taunter: [...a, ...TAUNTER], expert: [...b, ...EXPERT] });

const cam = (x: number, y: number, z: number, lx: number, ly: number, lz: number): Cam => ({ pos: V(x, y, z), look: V(lx, ly, lz) });
const two = cam(0.35, 1.25, 5.5, 0, 0.95, 0), face = cam(0.45, 1.2, 2.3, 0.7, 1.08, 0), pot = cam(0.15, 1.75, 2.0, 0, 0.72, 0.8);
const shots = [
  { from: 0, target: "the taunt", a: two, b: dolly(two, 0.05) }, { from: 2.2, target: "the soil", a: pot, b: dolly(pot, 0.1) }, { from: 3.0, target: "the taunter doubts", a: face, b: dolly(face, 0.03) },
  { from: 3.9, target: "the flower", a: cam(0.12, 0.95, 2.55, 0, 0.85, 0.8), b: cam(0, 0.85, 2.55, 0, 0.98, 0.8) }, { from: 4.8, target: "the taunter is stunned", a: face, b: dolly(face, 0.03) },
  { from: 6.0, target: "who lost, who won", a: cam(0.6, 1.2, 5.4, 0.08, 0.95, 0), b: cam(-0.4, 1.2, 5.4, -0.06, 0.95, 0), ease: "io" as const },
];

const STAND = (): MadeParts => ({ wood: [rbox(0.62, 0.05, 0.5, 0.01).translate(0, 0.475, 0), ...[-1, 1].flatMap((x) => [-1, 1].map((z) => rbox(0.06, 0.45, 0.06, 0.008).translate(x * 0.25, 0.225, z * 0.19)))] });
const POT = (): MadeParts => ({ clay: lathe([[0, 0], [0.11, 0], [0.12, 0.012], [0.165, 0.2], [0.185, 0.2], [0.19, 0.21], [0.19, 0.25], [0.18, 0.26], [0.165, 0.255], [0.158, 0.2], [0, 0.2]]), soil: lathe([[0, 0.235], [0.08, 0.23], [0.158, 0.21], [0.158, 0.19], [0, 0.19]]) });
const PLANT = (): MadeParts => ({
  green: [tube([[0, 0, 0], [0.02, 0.15, 0], [-0.015, 0.32, 0], [0, 0.46, 0]], 0.014), ...[[1, 0.13], [-1, 0.22]].map(([s, y]) => new THREE.SphereGeometry(1, 32, 20).scale(0.085, 0.014, 0.04).rotateZ(s * 0.45).translate(s * 0.085, y + 0.035, 0))],
});
const HEAD = (): MadeParts => ({ petal: Array.from({ length: 9 }, (_, i) => new THREE.SphereGeometry(1, 32, 20).scale(0.034, 0.075, 0.014).translate(0, 0.085, 0).rotateZ((i * 2 * Math.PI) / 9)), core: new THREE.SphereGeometry(1, 32, 24).scale(0.052, 0.052, 0.028) });
const MAT: Record<string, MadeMat> = { wood: { color: "#c98d52", ph: "wood", rep: [2, 2] }, clay: { color: "#d4693c", rough: 0.75 }, soil: { color: "#5a3a26", rough: 1 }, green: { color: "#4fae3e", rough: 0.55 }, petal: { color: "#ffc928", rough: 0.5 }, core: { color: "#7a4322", rough: 0.8 } };

const def = (faces: [Beat[], Beat[]]): SceneDef => ({
  seconds: MOOD_DEMO_SECONDS, cast: cast(faces), shots, parts: [{ part: "sky" }],
  words: [{ w: "Mana", a: 0.5, b: 0.75 }, { w: "bisa", a: 0.75, b: 1.05 }, { w: "tumbuh!", a: 1.05, b: 1.5 }],
  extras: (t) => {
    const grow = kf1([[PEEK, 0.001], [PEEK + 0.25, 0.22, "back"], [BLOOM, 0.22], [BLOOM + 0.3, 1, "back"]], t), open = kf1([[BLOOM + 0.2, 0.001], [BLOOM + 0.5, 1, "back"]], t);
    return (
      <>
        <PHGround ph="grass" color="#9be070" />
        <House p={[-3.6, 0, -6]} size={[6, 3.2, 3.6]} kind="kampung" /><House p={[4.2, 0, -7]} size={[6.4, 3.2, 4]} kind="minimalis" wall="#dfeaf0" />
        <group position={[0, 0, POT_AT[2]]}><Made id="mood-stand" parts={STAND} mat={MAT} /></group>
        <group position={POT_AT}><Made id="mood-pot" parts={POT} mat={MAT} blob={false} />
          <group position={[0, 0.22, 0]} scale={grow}><Made id="mood-plant" parts={PLANT} mat={MAT} blob={false} /><group position={[0, 0.47, 0.02]} scale={open}><Made id="mood-head" parts={HEAD} mat={MAT} blob={false} /></group></group>
        </group>
      </>
    );
  },
});
const DEFS = { old: def(OLD), new: def(NEW) };
export const RicksMoodDemo: React.FC<{ moods?: boolean }> = ({ moods = true }) => <RicksScene def={moods ? DEFS.new : DEFS.old} />;
