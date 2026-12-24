/* B184 study, not a video: one well, crate, bucket and tree, made as the kit makes them today (craft: false) and from bent, tinted pieces (craft.tsx). The same sizes, light, camera and man.
   npx remotion still src/ricks3/entry.tsx RicksCraftStudy out/x.png --gl=angle --props='{"craft":true}' --frame=0 (0 wide, 1 the well close, 2 the crate, 3 the tree) */
import React from "react";
import * as THREE from "three";
import { RicksScene, type SceneDef } from "./Scene.tsx";
import { V, lens, rnd, type Cam } from "./core.ts";
import { makeCast } from "./act.ts";
import { ROLE_SAMPLES } from "./roles.ts";
import { House, PHGround } from "./stage.tsx";
import { Made, lathe, rbox, tube, type MadeMat, type MadeParts } from "./made.tsx";
import { blobGeometry } from "./shapegeo.ts";
import { Craft, block, craft, noise3, warp, type Piece } from "./craft.tsx";

type P3 = [number, number, number];
const WELL: P3 = [-0.35, 0, 0], CRATE: P3 = [0.95, 0, 0.95], TREE: P3 = [1.9, 0, -2.6], R = 0.62, TAU = Math.PI * 2;
const j = (k: number, a: number) => (rnd(k) - 0.5) * 2 * a;   // a seeded +-a

// ---- as the kit makes them today: turned and rounded shapes with a material picture ----
const OLD_WELL = (): MadeParts => ({
  stone: lathe([[R - 0.17, 0], [R, 0], [R, 0.7], [R + 0.05, 0.71], [R + 0.05, 0.82], [R - 0.2, 0.82], [R - 0.2, 0.7], [R - 0.17, 0.7], [R - 0.17, 0]]),
  wood: [...[-1, 1].map((s) => rbox(0.1, 1.95, 0.1, 0.01).translate(s * (R + 0.02), 0.975, 0)), new THREE.CylinderGeometry(0.045, 0.045, 1.4, 32).rotateZ(Math.PI / 2).translate(0, 1.6, 0)],
  roof: [-1, 1].map((s) => rbox(1.75, 0.05, 0.78, 0.01).rotateX(s * 0.62).translate(0, 2.08, s * 0.31)), rope: tube([[0, 1.6, 0.04], [0, 1.4, 0.04], [0, 1.27, 0.04]], 0.014),
});
const OLD_BUCKET = (): MadeParts => ({ wood: lathe([[0, 0], [0.12, 0], [0.155, 0.28], [0.135, 0.28], [0.11, 0.03], [0, 0.03]]), iron: [0.06, 0.21].map((y) => new THREE.TorusGeometry(0.125 + y * 0.115, 0.009, 16, 64).rotateX(Math.PI / 2).translate(0, y, 0)) });
const OLD_CRATE = (): MadeParts => ({ wood: [0, 1, 2].flatMap((i) => [-1, 1].flatMap((s) => [rbox(0.7, 0.15, 0.03, 0.006).translate(0, 0.09 + i * 0.18, s * 0.26), rbox(0.03, 0.15, 0.5, 0.006).translate(s * 0.34, 0.09 + i * 0.18, 0)])).concat([-1, 1].flatMap((x) => [-1, 1].map((z) => rbox(0.06, 0.54, 0.06, 0.008).translate(x * 0.32, 0.27, z * 0.24)))) });
const OLD_TREE = (): MadeParts => ({ bark: lathe([[0, 0], [0.42, 0], [0.32, 0.2], [0.28, 1], [0.24, 2.4], [0, 2.4]]), leaf: [[0, 3, 0, 1.2], [-0.8, 2.7, 0.2, 0.85], [0.8, 2.7, 0.1, 0.9]].map(([x, y, z, s]) => blobGeometry([s * 2, s * 1.7, s * 2], 0.16, x * 3 + 5).translate(x, y, z)) });
const OLD_MAT: Record<string, MadeMat> = {
  stone: { color: "#d8d2c4", ph: "concrete", rep: [1.5, 1.5] }, wood: { color: "#ffffff", ph: "wood", rep: [2, 2] }, roof: { color: "#ffffff", ph: "roof", rep: [1.2, 1.2] }, rope: { color: "#d9b36c", rough: 0.9 },
  iron: { color: "#59606c", metal: 0.8, fin: "paint" }, bark: { color: "#e0c8a8", ph: "wood", rep: [1, 1] }, leaf: { color: "#5db53c", rough: 0.75 },
};

// ---- from pieces ----
const lean = (g: THREE.BufferGeometry) => warp(g, (x, y, z) => [x + 0.05 * y * y * 0.5, y, z]);
const wellStone = () => {
  const out: Piece[] = [], tones = ["#a8977a", "#8d8478", "#b59d72", "#7f7a78", "#9c8662"]; let y = 0;
  [0.17, 0.14, 0.16, 0.13].forEach((h, c) => { const n = 12; let a = c * 0.29; for (let i = 0; i < n; i++) { const k = c * 20 + i, da = (TAU / n) * (1 + j(k, 0.22)), m = a + da / 2, rr = R - 0.09 + j(k + 0.5, 0.018);
    out.push({ geo: block(rr * da * 1.08, h * 0.97, 0.2, 0.035, [8, 7, 7]), color: tones[Math.floor(rnd(k + 9) * 5)], kind: "stone", at: [Math.sin(m) * rr, y + h / 2, Math.cos(m) * rr], rot: [j(k + 2, 0.05), m, j(k + 3, 0.05)] }); a += (TAU / n + da) / 2; } y += h; });
  for (let i = 0; i < 9; i++) { const m = (i / 9) * TAU + 0.2, w = ((R * TAU) / 9) * (0.99 + j(i + 70, 0.05)); out.push({ geo: block(w, 0.14 + j(i + 80, 0.014), 0.3, 0.04, [12, 7, 8]), color: tones[(i * 2) % 5], kind: "stone", at: [Math.sin(m) * R * 0.92, y + 0.065, Math.cos(m) * R * 0.92], rot: [j(i + 90, 0.05), m, j(i + 95, 0.06)] }); }
  return craft(out, 3);
};
const board = (len: number, w: number, t: number, at: P3, rot: P3, color: string): Piece => ({ geo: block(len, w, t, Math.min(w, t) * 0.24, [22, 9, 5]), color, kind: "wood", at, rot, vary: 0.2 });
const WOOD = ["#b9783f", "#a4652f", "#c98a4c", "#935a2c"];
const wellWood = () => lean(craft([
  board(2.0, 0.14, 0.12, [-R - 0.02, 0.98, 0], [0, 0, Math.PI / 2 + 0.035], WOOD[1]), board(1.95, 0.13, 0.13, [R + 0.02, 0.97, 0], [0, 0, Math.PI / 2 - 0.05], WOOD[3]), board(1.62, 0.1, 0.1, [0, 1.6, 0], [0, 0, 0.02], WOOD[0]),
  board(0.62, 0.08, 0.07, [-0.38, 1.78, 0], [0, 0, 0.75], WOOD[2]), board(0.62, 0.08, 0.07, [0.4, 1.77, 0], [0, 0, -0.72], WOOD[2]),
], 5));
const wellRoof = () => {
  const out: Piece[] = [], tones = ["#d9623a", "#c04f2e", "#e67a48", "#a84428", "#d05a3c"];
  for (const s of [-1, 1]) for (let r = 0; r < 5; r++) for (let i = 0; i < 9; i++) { const k = (s + 2) * 100 + r * 10 + i, d = 0.09 + r * 0.155, x = -0.84 + i * 0.21 + (r % 2) * 0.1 + j(k, 0.012);
    out.push({ geo: block(0.24, 0.2 * (1 + j(k + 1, 0.12)), 0.035, 0.012, [7, 8, 4]), color: tones[Math.floor(rnd(k + 4) * 5)], kind: "wood", vary: 0.16, at: [x, 2.33 - d * 0.6 + 0.008 * (r % 2), s * d * 0.82], rot: [-s * (0.88 + j(k + 2, 0.05)), 0, j(k + 3, 0.07)] }); }
  for (let i = 0; i < 6; i++) out.push({ geo: block(0.34, 0.1, 0.13, 0.03, [9, 6, 6]), color: tones[(i * 2) % 5], kind: "wood", at: [-0.8 + i * 0.33, 2.36, 0], rot: [j(i, 0.1), 0, j(i + 5, 0.06)] });
  return lean(warp(craft(out, 7), (x, y, z) => [x, y + 0.075 * x * x - 0.04, z]));   // the ridge sags, the ends lift
};
const bucketWood = () => craft(Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * TAU; return { ...board(0.29 + j(i, 0.012), 0.082, 0.024, [Math.sin(a) * 0.133, 0.145, Math.cos(a) * 0.133], [0, 0, 0], WOOD[i % 4]), a }; }).map(({ a, ...p }) => {
  const e = new THREE.Euler().setFromRotationMatrix(new THREE.Matrix4().makeRotationY(a).multiply(new THREE.Matrix4().makeRotationX(0.12)).multiply(new THREE.Matrix4().makeRotationZ(Math.PI / 2))); return { ...p, rot: [e.x, e.y, e.z] as P3 }; }), 11);
const bucketIron = () => craft([...[0.055, 0.215].map((y, i): Piece => ({ geo: mergeable(new THREE.TorusGeometry(0.137 + y * 0.12, 0.013, 12, 64).scale(1, 1, 1.7).rotateX(Math.PI / 2 + j(i, 0.06))), color: "#626a78", kind: "metal", at: [0, y, 0] })),
  { geo: mergeable(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.165, 0.25, 0], [-0.13, 0.4, 0.01], [0.01, 0.475, 0], [0.14, 0.39, -0.01], [0.165, 0.25, 0]].map((p) => new THREE.Vector3(...p))), 48, 0.01, 10)), color: "#565d6a", kind: "metal" }], 12);
function mergeable(g: THREE.BufferGeometry) { g.deleteAttribute("uv"); return g; }
const crateWood = () => craft([
  ...[0, 1, 2].flatMap((i) => [-1, 1].flatMap((s) => { const k = i * 4 + s + 30; return [board(0.74 + j(k, 0.03), 0.155 + j(k + 1, 0.02), 0.034, [j(k + 2, 0.012), 0.095 + i * 0.18, s * 0.265], [j(k, 0.05), 0, j(k + 3, 0.035)], WOOD[(i + s + 1) % 4]), board(0.52, 0.155 + j(k + 5, 0.02), 0.034, [s * 0.345, 0.095 + i * 0.18, 0], [0, Math.PI / 2, j(k + 6, 0.035)], WOOD[(i + s + 2) % 4])]; })),
  ...[-1, 1].flatMap((x) => [-1, 1].map((z) => board(0.6 + j(x + z * 3, 0.03), 0.085, 0.075, [x * 0.33, 0.29, z * 0.25], [0, 0, Math.PI / 2 + j(x * 2 + z, 0.03)], WOOD[3]))), board(0.78, 0.085, 0.03, [0, 0.29, 0.3], [0, 0, 0.62], WOOD[2]),
], 21);
const crateNails = () => craft([-1, 1].flatMap((x) => [0, 1, 2].map((i): Piece => ({ geo: mergeable(new THREE.SphereGeometry(0.015, 16, 12).scale(1, 1, 0.6)), color: "#6d7482", kind: "metal", at: [x * 0.33 + j(i + x, 0.012), 0.095 + i * 0.18, 0.292] }))), 23);
/** a trunk whose bark is carved: warped ridges that run up it, dark in the furrows, wide at the roots, leaning */
const trunk = () => {
  const A = 260, B = 130, H = 2.7, pos: number[] = [], dark: number[] = [], edge: number[] = [], idx: number[] = [];
  for (let b = 0; b <= B; b++) for (let a = 0; a < A; a++) {
    const v = b / B, y = v * H, th = (a / A) * TAU, cx = Math.cos(th), cz = Math.sin(th), w = 0.35 * (noise3(cx * 2, y * 1.3, cz * 2 + 9) - 0.5), t2 = th + w, f = noise3(Math.cos(t2) * 7.5 + 20, y * 0.75, Math.sin(t2) * 7.5 + 20), rid = Math.min(1, Math.abs(f - 0.5) * 7), fur = 1 - rid * rid * (3 - 2 * rid);
    const root = 0.34 * Math.exp(-y * 3.4) * (0.55 + 0.75 * Math.max(0, Math.sin(th * 5 + 0.7))), r = 0.3 - 0.07 * v + root + 0.12 * Math.max(0, v - 0.75) + 0.05 * (noise3(cx * 1.4 + 3, y * 1.1, cz * 1.4) - 0.5) - 0.04 * fur;
    pos.push(cx * r + 0.12 * y + 0.07 * Math.sin(y * 1.9), y, cz * r); dark.push(0.9 * fur); edge.push(rid > 0.8 ? 0.7 : 0);
  }
  for (let b = 0; b < B; b++) for (let a = 0; a < A; a++) { const p = b * A + a, q = b * A + ((a + 1) % A); idx.push(p, p + A, q, q, p + A, q + A); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("dark", new THREE.Float32BufferAttribute(dark, 1)); g.setAttribute("edge", new THREE.Float32BufferAttribute(edge, 1)); g.setIndex(idx);
  const out = craft([{ geo: g, color: "#a06c3e", kind: "bark" }], 31); return out;
};
/** a crown of thick leaves over four lumps: light on top, dark underneath and between */
const crown = () => {
  const lumps = [[0.35, 3.25, 0, 1.0], [-0.55, 2.85, 0.35, 0.72], [1.25, 2.95, 0.2, 0.78], [0.4, 2.75, 0.75, 0.62]], out: Piece[] = [], tones = ["#4f9e33", "#66b53c", "#3d8a34", "#86c645"];
  lumps.forEach(([x, y, z, s], l) => { out.push({ geo: mergeable(new THREE.SphereGeometry(s * 0.86, 24, 18)), color: "#2c6a2c", kind: "leaf", at: [x, y, z] });
    const N = Math.round(420 * s * s); for (let i = 0; i < N; i++) { const k = l * 1000 + i, u = 1 - (2 * (i + 0.5)) / N, ph = i * 2.39996, q = Math.sqrt(1 - u * u), d = new THREE.Vector3(q * Math.cos(ph), u, q * Math.sin(ph)), rr = s * (0.93 + j(k, 0.09));
      const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.clone().add(new THREE.Vector3(j(k + 1, 0.4), 0.45 + j(k + 2, 0.3), j(k + 3, 0.4))).normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), rnd(k + 4) * TAU)));
      out.push({ geo: LEAF, color: tones[u > 0.35 ? (rnd(k + 5) > 0.5 ? 3 : 1) : u > -0.2 ? (rnd(k + 5) > 0.5 ? 1 : 0) : 2], kind: "leaf", at: [x + d.x * rr, y + d.y * rr, z + d.z * rr], rot: [e.x, e.y, e.z] }); } });
  return craft(out, 41);
};
const LEAF = mergeable(new THREE.SphereGeometry(1, 10, 7).scale(0.1, 0.17, 0.022));

const cam = (x: number, y: number, z: number, lx: number, ly: number, lz: number): Cam => ({ pos: V(x, y, z), look: V(lx, ly, lz) });
const SHOTS = [lens(cam(0.1, 1.0, 5.0, -0.02, 1.25, 0), 56), cam(-0.05, 1.45, 2.7, -0.3, 0.95, 0), cam(1.35, 0.75, 2.55, 0.95, 0.3, 0.95), cam(1.0, 1.1, 3.4, 2.1, 2.0, -2.6)];
/** the approved objects as one set; `jump` lifts the bucket off the crate (m) */
export const CraftSet: React.FC<{ jump?: number }> = ({ jump = 0 }) => <>
      <Craft id="w-stone" kind="stone" parts={wellStone} pos={WELL} /><Craft id="w-wood" kind="wood" parts={wellWood} pos={WELL} /><Craft id="w-roof" kind="wood" parts={wellRoof} pos={WELL} />
      <mesh position={[WELL[0], 0.3, WELL[2]]}><cylinderGeometry args={[R - 0.12, R - 0.12, 0.6, 48]} /><meshStandardMaterial color="#2a2436" roughness={1} /></mesh>
      <Craft id="b-wood" kind="wood" parts={bucketWood} pos={[CRATE[0], 0.553 + jump, CRATE[2]]} rot={[jump * 1.2, 0.4, jump]} /><Craft id="b-iron" kind="metal" parts={bucketIron} pos={[CRATE[0], 0.553 + jump, CRATE[2]]} rot={[jump * 1.2, 0.4, jump]} />
      <Craft id="c-wood" kind="wood" parts={crateWood} pos={CRATE} rot={[0, -0.28, 0]} /><Craft id="c-nail" kind="metal" parts={crateNails} pos={CRATE} rot={[0, -0.28, 0]} />
      <Craft id="t-bark" kind="bark" parts={trunk} pos={TREE} /><Craft id="t-leaf" kind="leaf" parts={crown} pos={TREE} />
</>;
const def = (crafted: boolean): SceneDef => ({
  seconds: SHOTS.length / 30, cast: makeCast([{ name: "a", person: { ...ROLE_SAMPLES.find(([r]) => r === "penjual")![1], detail: crafted }, at: [-0.75, 1.25], seed: 4, lively: crafted }], { a: [{ t: 0, attend: WELL }, { t: 0, stance: "listen" }, { t: 0, face: crafted ? "panic" : "surprise", dur: 9 }] }),
  shots: SHOTS.map((a, i) => ({ from: i / 30, a })), parts: [{ part: "sky" }],
  extras: () => <>
    <PHGround ph="grass" color="#9be070" /><House p={[-3.6, 0, -7]} size={[6, 3.2, 3.6]} kind="kampung" /><House p={[5, 0, -9]} size={[6.4, 3.2, 4]} kind="minimalis" wall="#dfeaf0" />
    {crafted ? <CraftSet /> : <>
      <Made id="o-well" parts={OLD_WELL} mat={OLD_MAT} pos={WELL} /><Made id="o-crate" parts={OLD_CRATE} mat={OLD_MAT} pos={CRATE} rot={[0, -0.28, 0]} /><Made id="o-bucket" parts={OLD_BUCKET} mat={OLD_MAT} blob={false} pos={[CRATE[0], 0.55, CRATE[2]]} /><Made id="o-tree" parts={OLD_TREE} mat={OLD_MAT} pos={TREE} />
    </>}
    <mesh position={[CRATE[0], 0.55, CRATE[2]]} rotation={[0, -0.28, 0]} castShadow receiveShadow><boxGeometry args={[0.62, 0.02, 0.46]} /><meshStandardMaterial color="#8a5a32" roughness={0.9} /></mesh>
  </>,
});
const DEFS = { a: def(false), b: def(true) };
export const CRAFT_STUDY_FRAMES = SHOTS.length;
export const RicksCraftStudy: React.FC<{ craft?: boolean }> = ({ craft: c = true }) => <RicksScene def={c ? DEFS.b : DEFS.a} />;
