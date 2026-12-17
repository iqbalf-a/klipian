/* Peternak bebek yang menaburi pakan bebeknya dengan kulit kerang: this video's own world. A village in the afternoon sun (B134): two duck pens side by
   side, each fenced with bamboo rails over a woven bamboo panel, a concrete pond at the back, a raised night hut on stilts with straw nests, a low wooden
   trough of rice bran along the front fence, the egg crate in rice husk on a bench at the gate; upright brown laying ducks eating, swimming, waddling;
   at the front left the salted-egg stall (a lean-to with a zinc roof, a rack of egg trays, brine jars, a grandfather coating eggs in grey paste), the
   collector's motorbike with two crates; at the right a young paddy with a herder and his flock; grass all round, young paddies in front, the road behind
   with motorbikes and pickups, houses in rows and coconut palms (B100, B140).
   Every prop is MADE in code (B112, made.tsx) or SCULPTED (B113, sdf.ts); nothing is loaded (B105). Every moving thing is a pure function of the voice's
   seconds `t` (cast.ts). Written new for this topic (B89). */
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Dust, LightPool, Sway } from "../../src/ricks3/alive.tsx";
import { House, PHGround } from "../../src/ricks3/stage.tsx";
import { Made, ext, lathe, rbox, tube, type MadeMat, type MadeParts } from "../../src/ricks3/made.tsx";
import { SU, cap, ell, paint, sculpt, sph, type Sdf } from "../../src/ricks3/sdf.ts";
import { Sawah } from "../../src/ricks3/fields.tsx";
import { painted, rnd } from "../../src/ricks3/core.ts";
import {
  BASIN, CRATE_D_AT, CRATE_K, BENCH_H, BUCKET, DUCKS_D, DUCKS_K, EGG_CRACK, FLOCK, GATE_X, GATE_Z, GRASS_PLOTS, HUT, HUT_FLOOR, KASIM_EGG, LANE_X, MOTOR_AT, MOVERS,
  PADDIES, PADDY, PEN, PENG_CRACK, PENG_EGGS, POND, POND_Y, ROAD, ROAD_A, SACK_AT, SIGN_STALL, STALL, TROUGH_H, TROUGH_X, TROUGH_Z, T, cracks, herder, scatterD, scatterK, slump,
  DANU_R, KASIM_L, type Duck,
} from "./cast.ts";

type P3 = [number, number, number];
/** a closed ball turned from a half circle (B162: it starts and ends on the axis) */
const ball = (r: number, seg = 32) => lathe(Array.from({ length: 13 }, (_, i) => { const a = -Math.PI / 2 + (i / 12) * Math.PI; return [Math.max(0, r * Math.cos(a)), r * Math.sin(a)] as [number, number]; }), seg);
const BAMBOO = (c = "#d8c27a"): MadeMat => ({ color: c, ph: "wood", rep: [1, 4] });
const WOOD = (c = "#a8774a", rep: [number, number] = [1, 2]): MadeMat => ({ color: c, ph: "wood", rep });
const STEEL: MadeMat = { color: "#9aa3ad", fin: "brushed", metal: 0.85, rough: 0.35, env: 2.6 };
const shape = (pts: [number, number][]) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
const blade = (h: number, w: number, tilt: number, yaw: number, x: number, z: number, y = 0) =>
  ext(shape([[-w / 2, 0], [w / 2, 0], [w * 0.3, h * 0.55], [0, h]]), 0.002).rotateX(tilt).rotateY(yaw).translate(x, y, z);

// ---------- the ducks: upright laying ducks (itik), facing +x, feet at y 0. Body: one sculpt (breast, belly, the tail tip), the folded wing painted darker;
// the neck and head on their own group (the neck turn point NECK_P), the flat dark bill, the eyes; two legs with webbed feet that swing at the hip. ------
const COATS = [
  { body: "#8a6a48", wing: "#5e4630", head: "#4a3826" }, { body: "#a8885e", wing: "#74593c", head: "#5a4630" }, { body: "#6e5440", wing: "#4a382a", head: "#3a2c20" },
];
const NECK_P: P3 = [0.07, 0.31, 0], HIP: P3 = [0, 0.14, 0];
const BODY_SDF: Sdf = SU(0.05, cap([-0.13, 0.17, 0], [0.07, 0.29, 0], 0.085, 0.1), cap([-0.14, 0.18, 0], [-0.23, 0.22, 0], 0.055, 0.02), ell([0.0, 0.2, 0], [0.13, 0.085, 0.1]));
const BODY_BOX: [P3, P3] = [[-0.28, 0.06, -0.13], [0.2, 0.4, 0.13]];
const DUCK_BODY = (): MadeParts => ({ body: sculpt(BODY_SDF, BODY_BOX, 48), wing: sculpt(paint(BODY_SDF, ell([-0.05, 0.23, 0], [0.12, 0.07, 0.12])), BODY_BOX, 48) });
const HEAD_SDF: Sdf = SU(0.03, cap([0, 0, 0], [0.02, 0.12, 0], 0.042, 0.034), sph([0.03, 0.15, 0], 0.05));
const DUCK_HEAD = (): MadeParts => ({
  head: sculpt(HEAD_SDF, [[-0.06, -0.05, -0.06], [0.1, 0.21, 0.06]], 40),
  bill: sculpt(ell([0.11, 0.135, 0], [0.055, 0.015, 0.028]), [[0.05, 0.11, -0.035], [0.17, 0.16, 0.035]], 24),
  eyes: [-1, 1].map((s) => ball(0.009, 16).translate(0.045, 0.165, s * 0.04)),
});
const DUCK_LEG = (): MadeParts => ({ leg: tube([[0, 0, 0], [0.01, -0.07, 0], [0.01, -0.14, 0]], 0.012, false, 12), foot: ext(shape([[0, -0.006], [0.065, -0.034], [0.07, 0], [0.065, 0.034], [0, 0.006]]), 0.004).rotateX(-Math.PI / 2).translate(0.005, -0.138, 0) });
const duckMat = (c: number): Record<string, MadeMat> => ({
  body: { color: COATS[c].body, rough: 0.8, sheen: "#fff2dc" }, wing: { color: COATS[c].wing, rough: 0.75, sheen: "#f0e0c8" }, head: { color: COATS[c].head, rough: 0.7, sheen: "#e8f0d0" },
  bill: { color: "#2a2c30", rough: 0.4, clear: 0.4 }, eyes: { color: "#0e0e10", rough: 0.1, clear: 1 }, leg: { color: "#3a3028", rough: 0.6 }, foot: { color: "#3a3028", rough: 0.6 },
});
const DuckM: React.FC<{ d: Duck; y?: number }> = ({ d, y = 0 }) => {
  const mat = duckMat(d.coat), walk = d.step >= 0 ? Math.sin(d.step * Math.PI * 2) : 0, tilt = -0.5 * d.peck;
  return (
    <group position={[d.x, d.swim ? y - 0.12 : y, d.z]} rotation={[0, d.yaw, 0]}>
      <group position={HIP} rotation={[0.08 * walk, 0, tilt]}>
        <group position={[-HIP[0], -HIP[1], 0]}>
          <Made id={`itik-body-${d.coat}`} parts={DUCK_BODY} mat={mat} stands={false} blob={!d.swim} />
          <group position={NECK_P} rotation={[0, 0, -1.4 * d.peck]}><Made id={`itik-head-${d.coat}`} parts={DUCK_HEAD} mat={mat} stands={false} blob={false} /></group>
        </group>
      </group>
      {!d.swim && [-1, 1].map((s) => <group key={s} position={[HIP[0], HIP[1], s * 0.045]} rotation={[0, 0, 0.4 * walk * s]}><Made id="itik-leg" parts={DUCK_LEG} mat={mat} stands={false} blob={false} /></group>)}
    </group>
  );
};

// ---------- the eggs: a duck egg (6.6 cm, pale blue-green) turned from its profile, lying along x; a crack is a dark zigzag over its top ---------------
const EGG_L = 0.066, EGG_R = 0.024;
const eggR = (u: number) => EGG_R * Math.sqrt(Math.max(0, 1 - u * u)) * (1 + 0.1 * u);   // u -1 (blunt end) .. 1 (pointed end) along the length
const EGG_GEO = () => lathe(Array.from({ length: 17 }, (_, i) => { const u = -1 + (2 * i) / 16; return [eggR(-u), (u * EGG_L) / 2] as [number, number]; }), 32).rotateZ(Math.PI / 2);
const crackGeo = (seed: number) => {
  const pts: P3[] = Array.from({ length: 7 }, (_, i) => { const x = -0.022 + 0.044 * (i / 6), z = 0.007 * (i % 2 ? 1 : -1) * (0.6 + 0.6 * rnd(seed + i)), u = (2 * x) / EGG_L; const r = eggR(u); return [x, Math.sqrt(Math.max(0, r * r - z * z)) + 0.0009, z]; });
  const br: P3[] = [pts[3], [pts[3][0] + 0.006, pts[3][1] - 0.004, pts[3][2] + 0.012], [pts[3][0] + 0.004, pts[3][1] - 0.01, pts[3][2] + 0.018]];
  return [tube(pts, 0.0017, false, 12), tube(br, 0.0015, false, 12)];
};
const EGG_MAT: MadeMat = { color: "#a9d8c8", rough: 0.35, clear: 0.3, sheen: "#ffffff" };
const CRACK_MAT: MadeMat = { color: "#3a2a1c", rough: 0.8 };
const Egg: React.FC<{ p: P3; yaw?: number; crack?: number; seed?: number }> = ({ p, yaw = 0, crack = 0, seed = 0 }) => (
  <group position={p} rotation={[0, yaw, 0]}>
    <Made id="itik-egg" parts={() => ({ egg: EGG_GEO() })} mat={{ egg: EGG_MAT }} stands={false} blob={false} />
    {crack > 0 && <group scale={[1, 1, 1]}><Made id={`itik-crack-${seed % 5}`} parts={() => ({ crack: crackGeo(seed % 5 * 13 + 1) })} mat={{ crack: CRACK_MAT }} stands={false} blob={false} /></group>}
  </group>
);
/** the eggs' places in a crate, on the husk (local to the crate's middle) */
const CRATE_EGGS: [number, number, number][] = [[0, 0, 0.3], ...Array.from({ length: 6 }, (_, i) => [0.085 * Math.cos(i * 1.05 + 0.3), 0.085 * Math.sin(i * 1.05 + 0.3), i * 0.9] as [number, number, number]), ...Array.from({ length: 8 }, (_, i) => [0.17 * Math.cos(i * 0.785), 0.17 * Math.sin(i * 0.785), 1 + i * 0.7] as [number, number, number])];
const SOFT = 5;   // the soft egg with no shell in Kasim's crate
/** the egg crate: a red plastic crate with slatted sides (rbox bottom, slats, corner posts, rim), rice husk on top that the eggs sit in */
const CW = 0.56, CD = 0.44, CH = 0.2;
const CRATE_PARTS = (): MadeParts => ({
  crate: [rbox(CW, 0.015, CD, 0.005).translate(0, 0.0075, 0),
    ...[0.035, 0.095, 0.155].flatMap((y) => [rbox(CW, 0.035, 0.012, 0.004).translate(0, y, CD / 2), rbox(CW, 0.035, 0.012, 0.004).translate(0, y, -CD / 2), rbox(0.012, 0.035, CD, 0.004).translate(CW / 2, y, 0), rbox(0.012, 0.035, CD, 0.004).translate(-CW / 2, y, 0)]),
    ...[[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([sx, sz]) => rbox(0.03, CH, 0.03, 0.008).translate((sx * CW) / 2, CH / 2, (sz * CD) / 2)),
    rbox(CW + 0.02, 0.02, 0.02, 0.006).translate(0, CH, CD / 2), rbox(CW + 0.02, 0.02, 0.02, 0.006).translate(0, CH, -CD / 2), rbox(0.02, 0.02, CD, 0.006).translate(CW / 2, CH, 0), rbox(0.02, 0.02, CD, 0.006).translate(-CW / 2, CH, 0)],
  husk: rbox(CW - 0.03, 0.02, CD - 0.03, 0.008).translate(0, 0.172, 0),
});
const CRATE_MAT: Record<string, MadeMat> = { crate: { color: "#d8342a", fin: "plastic", clear: 0.5 }, husk: { color: "#c8a46a", ph: "fabric", rep: [14, 14] } };
const BENCH_PARTS = (): MadeParts => ({ top: rbox(0.6, 0.04, 0.42, 0.012).translate(0, BENCH_H - 0.02, 0), legs: [[-0.25, -0.17], [0.25, -0.17], [0.25, 0.17], [-0.25, 0.17]].map(([x, z]) => rbox(0.05, BENCH_H - 0.04, 0.05, 0.01).translate(x, (BENCH_H - 0.04) / 2, z)) });
const Crate: React.FC<{ p: P3; t: number; kasim?: boolean }> = ({ p, t, kasim = false }) => {
  const c = kasim ? cracks(t) : 0, soft = kasim && t >= T.minggu ? slump(t) : -1;
  return (
    <group position={p}>
      <Made id="itik-crate" parts={CRATE_PARTS} mat={CRATE_MAT} stands={false} />
      {CRATE_EGGS.map(([x, z, yaw], i) => i === SOFT && soft >= 0
        ? <group key={i} position={[x, 0.185, z]} scale={[1.05 + 0.3 * soft, 1 - 0.5 * soft, 1.05 + 0.3 * soft]}><Made id="itik-soft" parts={() => ({ soft: sculpt(ell([0, 0, 0], [0.034, 0.024, 0.026]), [[-0.04, -0.03, -0.03], [0.04, 0.03, 0.03]], 28) })} mat={{ soft: { color: "#efe2b8", rough: 0.15, clear: 1, opacity: 0.85 } }} stands={false} blob={false} /></group>
        : <Egg key={i} p={[x, 0.188, z]} yaw={yaw} crack={c > (i / CRATE_EGGS.length) * 0.85 + 0.05 ? 1 : 0} seed={i} />)}
      {kasim && c > 0.3 && [[0.1, 0.06], [-0.12, -0.1]].map(([x, z], i) => <mesh key={i} position={[x, 0.183, z]} rotation={[-Math.PI / 2, 0, 0]} scale={[Math.min(1, (c - 0.3) * 2), Math.min(1, (c - 0.3) * 2), 1]}><circleGeometry args={[0.035, 24]} /><meshPhysicalMaterial color="#f2b632" roughness={0.15} clearcoat={1} /></mesh>)}
    </group>
  );
};

// ---------- the crushed shell: chips of green mussel and white clam (a flat ragged flake each), in Danu's bucket, falling, lying on his trough's bran -----
const chip = (i: number) => ext(shape(Array.from({ length: 5 }, (_, k) => { const a = (k / 5) * Math.PI * 2 + rnd(i + k) * 0.6, r = 0.008 + 0.008 * rnd(i * 3 + k); return [r * Math.cos(a), r * Math.sin(a)] as [number, number]; })), 0.002).rotateX(-Math.PI / 2 + 0.5 * rnd(i + 40)).rotateY(rnd(i + 50) * 6);
const CHIP_MAT: Record<string, MadeMat> = { white: { color: "#f2efe8", rough: 0.35, clear: 0.6, sheen: "#ffffff" }, grey: { color: "#c8c2b8", rough: 0.4, clear: 0.4 }, dark: { color: "#2f3d34", rough: 0.3, clear: 0.7 } };
const CHIPS_ON = (n: number, w: number, d: number, seed: number) => (): MadeParts => {
  const at = (i: number) => chip(seed + i).translate(w * (rnd(seed + i * 7) - 0.5), 0.002 * rnd(i), d * (rnd(seed + i * 11) - 0.5));
  return { white: Array.from({ length: n }, (_, i) => at(i * 3)), grey: Array.from({ length: n >> 1 }, (_, i) => at(i * 3 + 1)), dark: Array.from({ length: n >> 1 }, (_, i) => at(i * 3 + 2)) };
};
/** the bucket: a blue plastic pail with a wire handle, crushed shell in it; its handle at the origin (in the hand), tipped toward -x by `tip` */
const BUCKET_PARTS = (): MadeParts => ({
  pail: lathe([[0, -0.36], [0.1, -0.36], [0.125, -0.15], [0.13, -0.14], [0.123, -0.14], [0.094, -0.35], [0, -0.35]], 48),
  handle: tube(Array.from({ length: 17 }, (_, k) => { const a = (k / 16) * Math.PI; return [0, -0.15 + 0.13 * Math.sin(a), 0.128 * Math.cos(a)] as P3; }), 0.004, false, 12),
});
const BUCKET_MAT: Record<string, MadeMat> = { pail: { color: "#2f7fd8", fin: "plastic", clear: 0.6 }, handle: STEEL };
const TIP = 1.25;
/** where a chip leaves the tipped bucket (its lip on the -x side) */
const lipOf = (h: P3, tip: number): P3 => { const a = TIP * tip, lx = -0.13, ly = -0.15; return [h[0] + lx * Math.cos(a) - ly * Math.sin(a), h[1] + lx * Math.sin(a) + ly * Math.cos(a), h[2]]; };
const FALLERS = 16;
const Fallers: React.FC<{ from: P3; to: P3; spread: number; t: number; s: number; mat: Record<string, MadeMat>; id: string }> = ({ from, to, spread, t, s, mat, id }) => s < 0.5 ? null : <>
  {Array.from({ length: FALLERS }, (_, i) => {
    const u = ((t / 0.42 + i / FALLERS) % 1 + 1) % 1, k = u * u, ox = spread * (rnd(i + 5) - 0.5), oz = 0.06 * (rnd(i + 9) - 0.5);
    const p: P3 = [from[0] + (to[0] + ox - from[0]) * u, from[1] + (to[1] - from[1]) * k, from[2] + (to[2] + oz - from[2]) * u];
    return <group key={i} position={p} rotation={[t * 7 + i, i, 0]}><Made id={`${id}-${i % 3}`} parts={() => ({ [Object.keys(mat)[i % 3]]: [chip(i * 17)] })} mat={mat} stands={false} blob={false} /></group>;
  })}
</>;
/** Kasim's basin: a green plastic basin of rice bran, held by its rim at the origin, tipped toward +x */
const BASIN_PARTS = (): MadeParts => ({ basin: lathe([[0, -0.1], [0.14, -0.1], [0.2, 0.0], [0.215, 0.012], [0.2, 0.012], [0.135, -0.09], [0, -0.09]], 48).translate(-0.2, 0, 0), bran: lathe([[0, -0.03], [0.17, -0.02], [0, 0.0]], 40).translate(-0.2, 0, 0) });
const BASIN_MAT: Record<string, MadeMat> = { basin: { color: "#3aa86a", fin: "plastic", clear: 0.6 }, bran: { color: "#b8915a", ph: "fabric", rep: [10, 10] } };
const BRAN_MAT: Record<string, MadeMat> = { a: { color: "#b8915a", rough: 0.9 }, b: { color: "#a8804a", rough: 0.9 }, c: { color: "#c8a46a", rough: 0.9 } };
/** the sack of shell: a woven white plastic sack, open at the top, mussel shells showing */
const SACK_PARTS = (): MadeParts => ({
  sack: sculpt(SU(0.06, ell([0, 0.2, 0], [0.17, 0.2, 0.14]), cap([0, 0.3, 0], [0, 0.46, 0], 0.12, 0.09)), [[-0.2, 0, -0.17], [0.2, 0.52, 0.17]], 40),
  shells: Array.from({ length: 9 }, (_, i) => sculpt(ell([0, 0, 0], [0.04, 0.01, 0.022]), [[-0.045, -0.015, -0.026], [0.045, 0.015, 0.026]], 16).rotateZ(0.4 * rnd(i)).rotateY(rnd(i + 3) * 6).translate(0.06 * Math.cos(i * 2.2), 0.5 + 0.015 * (i % 3), 0.05 * Math.sin(i * 2.2))),
  tie: tube(Array.from({ length: 25 }, (_, k) => { const a = (k / 24) * Math.PI * 2; return [0.095 * Math.cos(a), 0.44, 0.075 * Math.sin(a)] as P3; }), 0.008, true, 12),
});
const SACK_MAT: Record<string, MadeMat> = { sack: { color: "#eeece4", ph: "fabric", rep: [12, 8] }, shells: { color: "#2f3d34", rough: 0.25, clear: 0.8 }, tie: { color: "#d8342a", rough: 0.7 } };

// ---------- the pens (built for Danu's, -x; Kasim's is the same mirrored): bamboo posts and rails over a woven panel, the trough, the pond, the night hut --
const fenceRun = (x0: number, z0: number, x1: number, z1: number) => {
  const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 1.0)), out = { posts: [] as THREE.BufferGeometry[], rails: [] as THREE.BufferGeometry[], panels: [] as THREE.BufferGeometry[] };
  for (let i = 0; i <= n; i++) { const u = i / n; out.posts.push(tube([[x0 + (x1 - x0) * u, 0, z0 + (z1 - z0) * u], [x0 + (x1 - x0) * u, 0.55, z0 + (z1 - z0) * u]], 0.032, false, 12)); }
  for (const y of [0.3, 0.5]) out.rails.push(tube([[x0, y, z0], [x1, y, z1]], 0.018, false, 12));
  out.panels.push(rbox(x0 === x1 ? 0.025 : L, 0.26, x0 === x1 ? L : 0.025, 0.006).translate((x0 + x1) / 2, 0.14, (z0 + z1) / 2));
  return out;
};
const PEN_PARTS = (sg: number) => (): MadeParts => {
  const runs = [fenceRun(-PEN.x[1], PEN.z[0], -PEN.x[1], PEN.z[1]), fenceRun(-PEN.x[1], PEN.z[0], -LANE_X, PEN.z[0]), fenceRun(-LANE_X, PEN.z[0], -LANE_X, GATE_Z), fenceRun(-PEN.x[1], PEN.z[1], -GATE_X, PEN.z[1])];
  const [px0, px1] = POND.x, [pz0, pz1] = POND.z, pw = px1 - px0, pd = pz1 - pz0;
  const parts: MadeParts = {
    posts: runs.flatMap((r) => r.posts), rails: runs.flatMap((r) => r.rails), panels: runs.flatMap((r) => r.panels),
    trough: ext(shape([[-0.13, 0], [0.13, 0], [0.13, TROUGH_H], [0.105, TROUGH_H], [0.105, 0.03], [-0.105, 0.03], [-0.105, TROUGH_H], [-0.13, TROUGH_H]]), TROUGH_X[1] - TROUGH_X[0], 0.006).rotateY(Math.PI / 2).translate(TROUGH_X[0], 0, TROUGH_Z),
    bran: rbox(TROUGH_X[1] - TROUGH_X[0] - 0.06, 0.05, 0.2, 0.02).translate((TROUGH_X[0] + TROUGH_X[1]) / 2, TROUGH_H - 0.045, TROUGH_Z),
    rim: [rbox(pw, 0.3, 0.1, 0.02).translate(px0 + pw / 2, 0.15, pz0), rbox(pw, 0.3, 0.1, 0.02).translate(px0 + pw / 2, 0.15, pz1), rbox(0.1, 0.3, pd, 0.02).translate(px0, 0.15, pz0 + pd / 2), rbox(0.1, 0.3, pd, 0.02).translate(px1, 0.15, pz0 + pd / 2)],
    stilts: [[HUT.x[0] + 0.08, HUT.z[0] + 0.08], [HUT.x[1] - 0.08, HUT.z[0] + 0.08], [HUT.x[1] - 0.08, HUT.z[1] - 0.08], [HUT.x[0] + 0.08, HUT.z[1] - 0.08]].map(([x, z]) => tube([[x, 0, z], [x, 1.45, z]], 0.04, false, 12)),
    floor: rbox(HUT.x[1] - HUT.x[0], 0.05, HUT.z[1] - HUT.z[0], 0.01).translate((HUT.x[0] + HUT.x[1]) / 2, HUT_FLOOR - 0.025, (HUT.z[0] + HUT.z[1]) / 2),
    walls: [rbox(HUT.x[1] - HUT.x[0], 0.85, 0.03, 0.008).translate((HUT.x[0] + HUT.x[1]) / 2, HUT_FLOOR + 0.42, HUT.z[0]), rbox(0.03, 0.85, HUT.z[1] - HUT.z[0], 0.008).translate(HUT.x[0], HUT_FLOOR + 0.42, (HUT.z[0] + HUT.z[1]) / 2),
      rbox(HUT.x[1] - HUT.x[0], 0.14, 0.03, 0.008).translate((HUT.x[0] + HUT.x[1]) / 2, HUT_FLOOR + 0.07, HUT.z[1])],
    ramp: rbox(0.36, 0.03, 0.95, 0.01).rotateX(-0.42).translate(HUT.x[1] - 0.3, HUT_FLOOR / 2, HUT.z[1] + 0.42),
    roof: rbox(HUT.x[1] - HUT.x[0] + 0.4, 0.04, HUT.z[1] - HUT.z[0] + 0.5, 0.01).rotateX(0.16).translate((HUT.x[0] + HUT.x[1]) / 2, 1.5, (HUT.z[0] + HUT.z[1]) / 2),
    nests: [0, 1, 2].map((i) => lathe([[0.0, 0.0], [0.14, 0.0], [0.17, 0.05], [0.15, 0.07], [0.1, 0.04], [0, 0.03]], 32).translate(HUT.x[0] + 0.35 + i * 0.48, HUT_FLOOR, HUT.z[1] - 0.45)),
  };
  return sg > 0 ? parts : Object.fromEntries(Object.entries(parts).map(([k, v]) => [k, (Array.isArray(v) ? v : [v]).map(mirrorX)])) as MadeParts;
};
/** a geometry mirrored across x = 0 with its faces turned back the right way out (B162: a mirrored part keeps its outside) */
const mirrorX = (g: THREE.BufferGeometry) => {
  const m = g.clone().scale(-1, 1, 1), idx = m.getIndex();
  if (idx) { const a = idx.array as Uint16Array | Uint32Array; for (let i = 0; i < a.length; i += 3) { const k = a[i + 1]; a[i + 1] = a[i + 2]; a[i + 2] = k; } idx.needsUpdate = true; }
  else { const n = m.getAttribute("position").count; for (const name of Object.keys(m.attributes)) { const at = m.getAttribute(name) as THREE.BufferAttribute, w = at.itemSize; for (let i = 0; i < n; i += 3) for (let c = 0; c < w; c++) { const v = at.array[(i + 1) * w + c]; (at.array as Float32Array)[(i + 1) * w + c] = at.array[(i + 2) * w + c]; (at.array as Float32Array)[(i + 2) * w + c] = v; } at.needsUpdate = true; } }
  m.computeVertexNormals(); return m;
};
const PEN_MAT = (roof: string): Record<string, MadeMat> => ({
  posts: BAMBOO(), rails: BAMBOO("#cbb46a"), panels: { color: "#d8c48a", ph: "fabric", rep: [20, 4] }, trough: WOOD("#9a6a3e", [4, 1]), bran: { color: "#b8915a", ph: "fabric", rep: [10, 2] },
  rim: { color: "#cfcac0", ph: "concrete", rep: [2, 1] }, stilts: BAMBOO("#c8ac64"), floor: { color: "#a8774a", ph: "planks", rep: [2, 2] }, walls: { color: "#d8c48a", ph: "fabric", rep: [14, 6] },
  ramp: { color: "#a8774a", ph: "planks", rep: [1, 3] }, roof: { color: roof, metal: 0.5, rough: 0.35, clear: 0.4, env: 2.2 }, nests: { color: "#d8b860", ph: "fabric", rep: [12, 4] },
});
/** the eggs in a hut's nests (Kasim's ducks lay the most: his nests are full) */
const nestEggs = (n: number, seed: number) => Array.from({ length: 3 * n }, (_, i): [P3, number] => { const k = Math.floor(i / n), j = i % n, a = j * 2.4 + seed; return [[HUT.x[0] + 0.35 + k * 0.48 + 0.06 * Math.cos(a) * (j ? 1 : 0), HUT_FLOOR + 0.05, HUT.z[1] - 0.45 + 0.05 * Math.sin(a) * (j ? 1 : 0)], a]; });
const WATER = (x: [number, number], z: [number, number], y: number, color: string) => <mesh position={[(x[0] + x[1]) / 2, y, (z[0] + z[1]) / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[x[1] - x[0], z[1] - z[0]]} /><meshPhysicalMaterial color={color} roughness={0.06} metalness={0.1} clearcoat={1} clearcoatRoughness={0.04} envMapIntensity={1.6} /></mesh>;

// ---------- the salted-egg stall: bamboo posts, a sloping zinc roof, a back rack of three shelves with egg trays, brine jars, the paste basin -----------
const SX = STALL[0], SZ = STALL[2];
const trayEggs = (x: number, y: number, z: number) => Array.from({ length: 16 }, (_, i) => EGG_GEO().rotateZ(-Math.PI / 2).translate(x - 0.12 + 0.08 * (i % 4), y + 0.04, z - 0.12 + 0.08 * Math.floor(i / 4)));
const STALL_PARTS = (): MadeParts => ({
  posts: [[-1.25, -1.0], [1.25, -1.0], [1.25, 1.0], [-1.25, 1.0]].map(([x, z]) => tube([[SX + x, 0, SZ + z], [SX + x, z > 0 ? 2.35 : 2.05, SZ + z]], 0.04, false, 12)),
  roof: rbox(2.9, 0.04, 2.5, 0.01).rotateX(-0.12).translate(SX, 2.24, SZ),
  rack: [0.35, 0.8, 1.25].map((y) => rbox(2.2, 0.04, 0.36, 0.01).translate(SX, y, SZ - 0.88)),
  rackLegs: [-1.05, 1.05].flatMap((x) => [tube([[SX + x, 0, SZ - 1.04], [SX + x, 1.3, SZ - 1.04]], 0.025, false, 12), tube([[SX + x, 0, SZ - 0.72], [SX + x, 1.3, SZ - 0.72]], 0.025, false, 12)]),
  trays: [0.35, 0.8, 1.25].flatMap((y) => [-0.75, -0.25, 0.25, 0.75].map((x) => rbox(0.34, 0.035, 0.34, 0.01).translate(SX + x, y + 0.035, SZ - 0.88))),
  eggs: [0.35, 0.8, 1.25].flatMap((y) => [-0.75, -0.25, 0.25, 0.75].flatMap((x) => trayEggs(SX + x, y + 0.035, SZ - 0.88))),
  jars: [1.0, 0.45].map((x) => lathe([[0, 0], [0.18, 0], [0.26, 0.2], [0.24, 0.48], [0.16, 0.58], [0.17, 0.62], [0, 0.62]], 40).translate(SX + x, 0, SZ - 0.45)),
  lids: [1.0, 0.45].map((x) => lathe([[0, 0], [0.2, 0], [0.19, 0.03], [0, 0.05]], 40).translate(SX + x, 0.62, SZ - 0.45)),
  stool: [rbox(0.34, 0.04, 0.26, 0.01).translate(-6.0, 0.34, 3.55), ...[[-0.13, -0.09], [0.13, -0.09], [0.13, 0.09], [-0.13, 0.09]].map(([x, z]) => rbox(0.04, 0.32, 0.04, 0.008).translate(-6.0 + x, 0.16, 3.55 + z))],
  pasteBasin: lathe([[0, 0], [0.2, 0], [0.26, 0.12], [0.24, 0.12], [0.19, 0.01], [0, 0.01]], 40).translate(-6.05, 0, 4.05),
  paste: lathe([[0, 0.07], [0.23, 0.09], [0, 0.11]], 40).translate(-6.05, 0, 4.05),
  coated: Array.from({ length: 9 }, (_, i) => ball(0.036, 16).scale(1.25, 0.9, 1).rotateY(i).translate(-5.55 + 0.08 * (i % 3), 0.035 + 0.05 * Math.floor(i / 6), 4.0 + 0.08 * Math.floor((i % 6) / 3))),
});
const STALL_MAT: Record<string, MadeMat> = {
  posts: BAMBOO(), roof: { color: "#b8c4cc", metal: 0.55, rough: 0.35, clear: 0.4, env: 2.4 }, rack: { color: "#a8774a", ph: "planks", rep: [3, 1] }, rackLegs: BAMBOO("#c8ac64"),
  trays: { color: "#bdb6a8", ph: "fabric", rep: [6, 6] }, eggs: EGG_MAT, jars: { color: "#b8603a", ph: "terracotta", rep: [3, 2] }, lids: WOOD("#8a5a32"), stool: WOOD("#9a6a3e"),
  pasteBasin: { color: "#d8342a", fin: "plastic", clear: 0.5 }, paste: { color: "#8a7a6a", rough: 1, nrm: 1.4 }, coated: { color: "#7a6a5c", rough: 1, nrm: 1.6 },
};
const Sign: React.FC<{ p: P3; w: number; h: number; lines: [string, number, string][]; bg: string }> = ({ p, w, h, lines, bg }) => {
  const tex = useMemo(() => painted(Math.round(220 * w), Math.round(220 * h), (c) => {
    const W = Math.round(220 * w), H = Math.round(220 * h);
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.fillStyle = "#ffd447"; c.fillRect(0, 0, W, 8); c.fillRect(0, H - 8, W, 8);
    c.textAlign = "center"; c.textBaseline = "middle";
    lines.forEach(([s, size, col], i) => { let fs = size; c.font = `900 ${fs}px Arial Black, sans-serif`; while (c.measureText(s).width > W * 0.88 && fs > 8) { fs -= 1; c.font = `900 ${fs}px Arial Black, sans-serif`; } c.fillStyle = col; c.fillText(s, W / 2, (H * (i + 1)) / (lines.length + 1) + 2); });
  }), [w, h, bg]);
  return <group position={p}><mesh><planeGeometry args={[w, h]} /><meshStandardMaterial map={tex} roughness={0.8} side={THREE.DoubleSide} /></mesh></group>;
};

// ---------- the road and its traffic, the collector's parked motorbike with two crates ------------------------------------------------------------------
const wheel = (x: number, z: number, r: number) => tube(Array.from({ length: 33 }, (_, k) => { const a = (k / 32) * Math.PI * 2; return [r * Math.cos(a), r * Math.sin(a), 0] as P3; }), r * 0.3, true, 12).translate(x, r, z);
const MOTOR_PARTS = (rider: boolean, crates: boolean) => (): MadeParts => ({
  wheels: [wheel(0.62, 0, 0.27), wheel(-0.62, 0, 0.27)], body: rbox(0.9, 0.3, 0.26, 0.1).translate(0.05, 0.62, 0), seat: rbox(0.55, 0.08, 0.24, 0.04).translate(-0.2, 0.8, 0),
  bars: tube([[0.5, 0.75, 0], [0.62, 1.0, 0], [0.6, 1.02, -0.3], [0.6, 1.02, 0.3]], 0.016, false, 12),
  ...(rider ? { rider: rbox(0.32, 0.55, 0.34, 0.12).translate(-0.1, 1.15, 0), helmet: ball(0.15, 24).translate(-0.08, 1.55, 0) } : {}),
  ...(crates ? { crates: [-1, 1].map((s) => rbox(0.46, 0.34, 0.24, 0.03).translate(-0.6, 0.62, s * 0.34)), rack: rbox(0.5, 0.03, 0.4, 0.01).translate(-0.55, 0.84, 0) } : {}),
});
const MOTOR_MAT = (c: string): Record<string, MadeMat> => ({ wheels: { color: "#22242b", fin: "rubber" }, body: { color: c, fin: "paint", clear: 0.9 }, seat: { color: "#1e1e22", fin: "rubber" }, bars: STEEL,
  rider: { color: "#3f6a8a", ph: "fabric", rep: [1, 1] }, helmet: { color: "#e8e6e0", fin: "paint", clear: 0.9 }, crates: { color: "#2f7fd8", fin: "plastic", clear: 0.5 }, rack: STEEL });
const PIKAP_PARTS = (): MadeParts => ({
  cab: rbox(1.1, 0.95, 1.5, 0.16).translate(1.25, 1.05, 0), hood: rbox(0.7, 0.5, 1.46, 0.12).translate(2.05, 0.8, 0), glass: rbox(0.05, 0.42, 1.3, 0.02).rotateZ(0.25).translate(1.76, 1.3, 0),
  tray: rbox(2.4, 0.08, 1.6, 0.02).translate(-0.6, 0.62, 0), sides: [[-0.6, 0.8, 2.4, 0.06], [-0.6, -0.8, 2.4, 0.06], [-1.8, 0, 0.06, 1.6]].map(([x, z, w, d]) => rbox(w, 0.5, d, 0.02).translate(x, 0.9, z)),
  sacks: Array.from({ length: 6 }, (_, i) => sculpt(ell([0, 0, 0], [0.32, 0.16, 0.24]), [[-0.36, -0.18, -0.28], [0.36, 0.18, 0.28]], 24).translate(-1.3 + 0.7 * (i % 3), 0.82 + 0.2 * Math.floor(i / 3), -0.35 + 0.7 * ((i + Math.floor(i / 3)) % 2))),
  wheels: [wheel(1.6, 0.72, 0.34), wheel(1.6, -0.72, 0.34), wheel(-1.2, 0.72, 0.34), wheel(-1.2, -0.72, 0.34)],
});
const PIKAP_MAT: Record<string, MadeMat> = { cab: { color: "#2f6fd8", fin: "paint", clear: 0.9 }, hood: { color: "#2f6fd8", fin: "paint", clear: 0.9 }, glass: { color: "#2a3a4a", rough: 0.05, clear: 1 },
  tray: { color: "#8a6a42", ph: "planks", rep: [3, 2] }, sides: { color: "#d8d4ca", fin: "paint", clear: 0.6 }, sacks: { color: "#eeece4", ph: "fabric", rep: [6, 4] }, wheels: { color: "#22242b", fin: "rubber" } };
const Traffic: React.FC<{ t: number }> = ({ t }) => <>{MOVERS.map((m) => { const [x, z] = m.at(t), fwd = z === ROAD_A;
  return <group key={m.id} position={[x, 0, z]} rotation={[0, fwd ? 0 : Math.PI, 0]}>
    {m.kind === "motor" ? <Made id="itik-motor-ride" parts={MOTOR_PARTS(true, false)} mat={MOTOR_MAT("#d8342a")} /> : <Made id="itik-pikap" parts={PIKAP_PARTS} mat={PIKAP_MAT} />}
  </group>; })}</>;

// ---------- the herder's bamboo pole with a white plastic flag ---------------------------------------------------------------------------------------------
const POLE_PARTS = (): MadeParts => ({ pole: tube([[0, 0, 0], [0, 2.1, 0]], 0.018, false, 12), flag: ext(shape([[0, 0], [0.34, -0.04], [0.32, -0.2], [0, -0.24]]), 0.003).translate(0.0, 2.08, 0) });
const POLE_MAT: Record<string, MadeMat> = { pole: BAMBOO(), flag: { color: "#f6f4ee", ph: "fabric", rep: [2, 2] } };

// ---------- grass round the village (instanced clumps), coconut palms ---------------------------------------------------------------------------------
const GrassField: React.FC<{ area: { x: [number, number]; z: [number, number] }; seed: number }> = ({ area, seed }) => {
  const { geo, mats } = useMemo(() => {
    const g = mergeGeometries(Array.from({ length: 9 }, (_, i) => blade(0.9 + 0.5 * rnd(seed + i), 0.08, 0.25 + 0.4 * rnd(seed + i + 9), (i / 9) * 6.3, 0.08 * Math.cos(i * 2.4), 0.08 * Math.sin(i * 2.4))));
    const out: THREE.Matrix4[] = []; const step = 0.8;
    for (let x = area.x[0] + 0.3; x < area.x[1]; x += step) for (let z = area.z[0] + 0.3; z < area.z[1]; z += step) {
      const k = out.length + seed; out.push(new THREE.Matrix4().compose(new THREE.Vector3(x + 0.3 * (rnd(k) - 0.5), 0, z + 0.3 * (rnd(k + 1) - 0.5)), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rnd(k + 2) * 6.3, 0)), new THREE.Vector3(1, 0.8 + 0.4 * rnd(k + 3), 1)));
    }
    return { geo: g, mats: out };
  }, [area, seed]);
  return <instancedMesh args={[geo, undefined, mats.length]} ref={(m) => { if (m) { mats.forEach((x, i) => m.setMatrixAt(i, x)); m.instanceMatrix.needsUpdate = true; } }} castShadow receiveShadow>
    <meshStandardMaterial color="#6aa640" roughness={0.65} side={THREE.DoubleSide} />
  </instancedMesh>;
};
const PALM_PARTS = (lean: number) => (): MadeParts => {
  const top: P3 = [lean * 1.4, 8.2, 0];
  return {
    trunk: tube([[0, 0, 0], [lean * 0.4, 3, 0], [lean * 1.0, 6, 0], top], 0.17, false, 16),
    fronds: Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2; const s = new THREE.Shape(); s.moveTo(0, -0.04); s.quadraticCurveTo(1.4, 0.35, 2.6, -0.5); s.quadraticCurveTo(1.4, 0.1, 0, 0.04); s.closePath();
      return ext(s, 0.01).rotateX(Math.PI / 2).rotateZ(-0.25).rotateY(a).translate(top[0], top[1], top[2]); }),
    nuts: [0, 1, 2].map((i) => ball(0.13).translate(top[0] + 0.15 * Math.cos(i * 2.1), top[1] - 0.25, 0.15 * Math.sin(i * 2.1))),
  };
};
const PALM_MAT: Record<string, MadeMat> = { trunk: { color: "#9a8468", ph: "wood", rep: [1, 12] }, fronds: { color: "#4f8f3a", rough: 0.6 }, nuts: { color: "#6a8a2a", rough: 0.5 } };
const PALMS: [number, number, number][] = [[-20, -15.5, 0.3], [-11, -16, -0.25], [-3, -15.2, 0.2], [9.5, -15.8, -0.3], [18, -15.5, 0.25], [-16, -23, 0.2], [3, -23.5, -0.2], [14, -23, 0.3]];

// ---------- the ground: the yard's packed earth, the lane, the pens' earth, the road (B162: edge to edge, all under 2.5 cm) ------------------------------
const PEN_W = PEN.x[1] - PEN.x[0], PEN_D = PEN.z[1] - PEN.z[0], PEN_MID = (PEN.z[0] + PEN.z[1]) / 2;
const GROUND_PARTS = (): MadeParts => ({
  yard: rbox(12.8, 0.02, 2.4, 0.01).translate(-1.2, 0, 4.8),
  lane: rbox(2 * LANE_X, 0.02, 11.0, 0.01).translate(0, 0.008, -1.4),
  floors: [-1, 1].map((s) => rbox(PEN_W, 0.02, PEN_D, 0.01).translate(s * (PEN.x[0] + PEN_W / 2), 0.004, PEN_MID)),
  stall: rbox(2.8, 0.02, 2.3, 0.01).translate(STALL[0], 0.006, STALL[2]),
});
const GROUND_MAT: Record<string, MadeMat> = { yard: { color: "#c9b088", rough: 1, nrm: 1.3 }, lane: { color: "#c8ad80", rough: 1, nrm: 1.2 }, floors: { color: "#ae9268", rough: 1, nrm: 1.4 }, stall: { color: "#cfcac0", ph: "concrete", rep: [2, 2] } };
const ROAD_PARTS = (): MadeParts => ({
  asphalt: rbox(160, 0.02, ROAD[1] - ROAD[0], 0.01).translate(0, 0.002, (ROAD[0] + ROAD[1]) / 2),
  dash: Array.from({ length: 40 }, (_, i) => rbox(1.4, 0.01, 0.1, 0.004).translate(-78 + i * 4, 0.014, (ROAD[0] + ROAD[1]) / 2)),
  verges: [rbox(160, 0.02, 0.5, 0.01).translate(0, 0.004, ROAD[1] + 0.25), rbox(160, 0.02, 0.5, 0.01).translate(0, 0.004, ROAD[0] - 0.25)],
});
const ROAD_MAT: Record<string, MadeMat> = { asphalt: { color: "#5d6066", rough: 0.9, ph: "concrete", rep: [80, 2] }, dash: { color: "#fbfbf3", rough: 0.6 }, verges: { color: "#b8b0a0", ph: "concrete", rep: [80, 1] } };
const PADDY_CLEAR: [number, number, number][] = Array.from({ length: 10 }, (_, i) => [6.0 + i * 1.0, -0.6, 1.0]);

const TROUGH_CHIPS = CHIPS_ON(22, TROUGH_X[1] - TROUGH_X[0] - 0.1, 0.16, 300);
const BUCKET_CHIPS = CHIPS_ON(10, 0.16, 0.16, 600);
const KASIM_CRATE_P: P3 = [CRATE_K[0], BENCH_H, CRATE_K[2]];

export const World: React.FC<{ t: number }> = ({ t }) => {
  const bucket = BUCKET(t), basin = BASIN(t), sD = scatterD(t), sK = scatterK(t), kEgg = KASIM_EGG(t), pEggs = PENG_EGGS(t), h = herder(t), crateD = CRATE_D_AT(t);
  const sackHeld = t >= T.danu4 - 0.1, sackP: P3 = !sackHeld ? SACK_AT : t < T.sekarung + 0.65 ? DANU_R(t) : KASIM_L(t);
  return (
    <>
      <PHGround ph="grass" color="#9cc96a" tile={4} />
      <Made id="itik-ground" parts={GROUND_PARTS} mat={GROUND_MAT} blob={false} stands={false} />
      <Made id="itik-road" parts={ROAD_PARTS} mat={ROAD_MAT} blob={false} stands={false} />
      {PADDIES.map((p, i) => <Sawah key={i} area={p} seed={i + 21} stage="hijau" plot={[6, 5]} />)}
      <Sawah area={PADDY} seed={33} stage="muda" plot={[3, 3]} clear={PADDY_CLEAR} />
      {GRASS_PLOTS.map((p, i) => <GrassField key={i} area={p} seed={i * 29 + 5} />)}
      {/* the two pens: Danu's built on -x, Kasim's mirrored (scale x -1 keeps it whole) */}
      <Made id="itik-pen-d" parts={PEN_PARTS(1)} mat={PEN_MAT("#9fb3c0")} />
      <Made id="itik-pen-k" parts={PEN_PARTS(-1)} mat={PEN_MAT("#c0503a")} />
      {WATER([POND.x[0] + 0.05, POND.x[1] - 0.05], [POND.z[0] + 0.05, POND.z[1] - 0.05], POND_Y, "#6f9e94")}
      {WATER([-POND.x[1] + 0.05, -POND.x[0] - 0.05], [POND.z[0] + 0.05, POND.z[1] - 0.05], POND_Y, "#6f9e94")}
      {nestEggs(2, 1).map(([p, a], i) => <Egg key={`nd${i}`} p={p} yaw={a} />)}
      {nestEggs(4, 2).map(([p, a], i) => <Egg key={`nk${i}`} p={[-p[0], p[1], p[2]]} yaw={a} />)}
      {/* the shell on Danu's trough, the ducks */}
      <Made id="itik-trough-chips" parts={TROUGH_CHIPS} mat={CHIP_MAT} pos={[(TROUGH_X[0] + TROUGH_X[1]) / 2, TROUGH_H + 0.003, TROUGH_Z]} stands={false} blob={false} />
      {DUCKS_D.map((d, i) => { const k = d(t); return <DuckM key={`d${i}`} d={k} y={k.swim ? POND_Y : 0} />; })}
      {DUCKS_K.map((d, i) => { const k = d(t); return <DuckM key={`k${i}`} d={k} y={k.swim ? POND_Y : 0} />; })}
      {FLOCK.map((d, i) => <DuckM key={`f${i}`} d={d(t)} y={-0.04} />)}
      {/* Danu's bucket (in his hand, tipped; or set down), the chips falling from its lip */}
      {bucket && <group position={[bucket.p[0], bucket.p[1] < 0.1 ? 0.36 : bucket.p[1], bucket.p[2]]} rotation={[0, 0, TIP * bucket.tip]}>
        <Made id="itik-bucket" parts={BUCKET_PARTS} mat={BUCKET_MAT} stands={false} blob={false} /><Made id="itik-bucket-chips" parts={BUCKET_CHIPS} mat={CHIP_MAT} pos={[0, -0.18, 0]} stands={false} blob={false} />
      </group>}
      {bucket && <Fallers from={lipOf(bucket.p, bucket.tip)} to={[OVER_X(t), TROUGH_H + 0.01, TROUGH_Z]} spread={0.14} t={t} s={sD} mat={CHIP_MAT} id="itik-fall" />}
      {/* Kasim's basin of bran (tipped over his trough), the bran falling */}
      {basin && <group position={basin.p} rotation={[0, 0, -1.1 * basin.tip]}><Made id="itik-basin" parts={BASIN_PARTS} mat={BASIN_MAT} stands={false} blob={false} /></group>}
      {basin && <Fallers from={[basin.p[0] + 0.21, basin.p[1] - 0.05, basin.p[2]]} to={[basin.p[0] + 0.25, TROUGH_H + 0.01, TROUGH_Z]} spread={0.18} t={t + 0.2} s={sK} mat={BRAN_MAT} id="itik-bran" />}
      {/* the sack of shell: at Danu's feet, then held out, then Kasim's */}
      <group position={sackHeld ? [sackP[0], sackP[1] - 0.5, sackP[2]] : sackP}><Made id="itik-sack" parts={SACK_PARTS} mat={SACK_MAT} stands={!sackHeld} blob={!sackHeld} /></group>
      {/* the egg crates on their benches; Kasim's egg in his hand, the collector's two eggs */}
      {[-1, 1].map((s) => <Made key={s} id="itik-bench" parts={BENCH_PARTS} mat={{ top: WOOD("#a8774a", [2, 1]), legs: WOOD("#8a5a32") }} pos={[s * CRATE_K[0], 0, CRATE_K[2]]} />)}
      <Crate p={crateD} t={t} />
      <Crate p={KASIM_CRATE_P} t={t} kasim />
      {kEgg && <Egg p={kEgg} yaw={0.4} crack={t >= EGG_CRACK ? 1 : 0} seed={7} />}
      {pEggs.map((p, i) => <Egg key={i} p={p} yaw={0.3 + i} crack={i === 0 && t >= PENG_CRACK ? 1 : 0} seed={3 + i} />)}
      {/* the salted-egg stall, its sign, the collector's motorbike */}
      <Made id="itik-stall" parts={STALL_PARTS} mat={STALL_MAT} />
      <Sway t={t} amp={1.0} period={3.0} axis="x" p={SIGN_STALL.p}>
        <Sign p={[0, 0, 0]} w={SIGN_STALL.w} h={SIGN_STALL.h} bg="#2a4a8a" lines={[["TELUR ASIN", 64, "#ffffff"]]} />
      </Sway>
      <Made id="itik-motor-parked" parts={MOTOR_PARTS(false, true)} mat={MOTOR_MAT("#2fa05a")} pos={MOTOR_AT} />
      {/* the herder's pole and flag */}
      <Sway t={t} amp={2.2} period={1.6} axis="z" p={[h.x + 0.28, 0, -0.75]}><Made id="itik-pole" parts={POLE_PARTS} mat={POLE_MAT} stands={false} blob={false} /></Sway>
      {/* the road and its traffic, the village and its palms */}
      <Traffic t={t} />
      <House p={[-16, 0, -12.5]} size={[7, 3.5, 5]} wall="#f2e6cc" roof="#c4523a" tile={0.45} windows={3} porch seed={12} />
      <House p={[-8, 0, -12]} size={[6.5, 3.4, 5]} wall="#e8f0d8" roof="#b8452f" tile={0.45} windows={3} roofStyle="pelana" seed={16} />
      <House p={[0.5, 0, -12.5]} size={[7, 3.6, 5]} wall="#f6e4d0" roof="#d8553a" tile={0.45} windows={3} seed={13} />
      <House p={[8.5, 0, -12]} size={[6.5, 3.3, 5]} wall="#dcecf4" roof="#c94a32" tile={0.45} windows={3} porch seed={19} />
      <House p={[16.5, 0, -12.5]} size={[7, 3.6, 5]} wall="#f4e0e6" roof="#b8452f" tile={0.45} windows={3} roofStyle="pelana" seed={14} />
      <House p={[24, 0, -12]} size={[6.5, 3.4, 5]} wall="#f2e6cc" roof="#d8553a" tile={0.45} windows={3} seed={15} />
      <House p={[-12, 0, -19.5]} size={[8, 5.2, 5]} wall="#dcecf4" roof="#c94a32" tile={0.45} windows={3} storeys={2} seed={17} />
      <House p={[-2, 0, -19]} size={[7, 4.3, 5]} wall="#e8f0d8" roof="#b8452f" tile={0.45} windows={3} seed={18} />
      <House p={[8, 0, -19.5]} size={[8, 5.5, 5]} wall="#f6e4d0" roof="#d8553a" tile={0.45} windows={3} roofStyle="pelana" seed={20} />
      <House p={[18, 0, -19]} size={[7, 4.4, 5]} wall="#f2e6cc" roof="#c4523a" tile={0.45} windows={3} seed={22} />
      <House p={[-12, 0, 26]} size={[8, 3.5, 5]} wall="#e8f0d8" roof="#c94a32" rot={Math.PI} tile={0.45} windows={3} seed={23} />
      <House p={[0, 0, 26.5]} size={[8, 3.4, 5]} wall="#dcecf4" roof="#b8452f" rot={Math.PI} tile={0.45} windows={3} roofStyle="pelana" seed={24} />
      <House p={[12, 0, 26]} size={[8, 3.6, 5]} wall="#f4e0e6" roof="#d8553a" rot={Math.PI} tile={0.45} windows={3} seed={25} />
      {PALMS.map(([x, z, l], i) => <Sway key={i} t={t} amp={1.6} period={3.4 + 0.3 * i} phase={i} axis="z" p={[x, 0, z]}><Made id={`itik-palm-${l > 0 ? "r" : "l"}`} parts={PALM_PARTS(l > 0 ? 1 : -1)} mat={PALM_MAT} /></Sway>)}
      {/* the afternoon sun on the yard and the troughs, light on the ponds, dust over the pens */}
      <LightPool p={[-2.3, 0.03, 3.0]} r={1.8} color="#fff1b8" strength={0.12} t={t} stretch={1.6} />
      <LightPool p={[2.3, 0.03, 3.0]} r={1.8} color="#fff1b8" strength={0.1} t={t} stretch={1.6} />
      {[-1, 1].map((s) => <LightPool key={s} p={[s * 2.8, POND_Y + 0.01, -2.9]} r={1.0} color="#fff8d8" strength={0.1} t={t} stretch={1.4} />)}
      <Dust box={[[-4.4, 0.2, -4.2], [4.4, 1.8, 3.4]]} t={t} n={36} color="#fff6d8" />
    </>
  );
};
/** the spot on Danu's trough the chips land on (under the bucket's sway) */
const OVER_X = (t: number) => -2.0 - 0.12 * Math.sin(t * 2.1) - 0.05;
