/* Tukang bambu yang merendam bambunya: this video's own world. A village yard on a sunny day: on the left Pak Narto's walled fish pond (cream plaster walls, a
   teal-tiled coping, a blue-green floor), its water clear at first and murky, bubbling and sour from the first month on; on its floor a bundle of soaked green poles
   under river stones, a pile of stones on the coping, his new pole going in at the front; on the right Mas Ipul's open shed (four posts, a corrugated tin roof, a
   plank back wall) with a rack of pale dry poles, yellow powder gathering under them and tiny holes in them; his bamboo sample chair in front, which snaps under the
   warung owner; banana plants, the two houses behind, the new warung with its sign at the back, a concrete lane in front, houses all round (B100).
   Every prop is MADE in code (B112, made.tsx) or SCULPTED (B113, sdf.ts); nothing is loaded (B105). Every moving thing (the poles, the stone, the water, the
   bubbles, the powder, the holes, the chair, the order slip) is a pure function of the voice's seconds `t` (cast.ts). Written new for this topic (B89). */
import React, { useMemo } from "react";
import * as THREE from "three";
import { Dust, LightPool, Steam, Sway } from "../../src/ricks3/alive.tsx";
import { House, PHGround } from "../../src/ricks3/stage.tsx";
import { Made, ext, lathe, rbox, tube, type MadeMat, type MadeParts } from "../../src/ricks3/made.tsx";
import { SU, ell, sculpt, sph, type Sdf } from "../../src/ricks3/sdf.ts";
import { Burst, DustCloud } from "../../src/ricks3/hyper.tsx";
import { painted, rnd } from "../../src/ricks3/core.ts";
import type { Pt } from "../../src/ricks3/act.ts";
import {
  BANANAS, CHAIR, FLOOR_Y, IPOLE1, IPOLE2, IPOLE2_L, IP_STACK, POLE_L, POLE_R, POLE_X, POND, POND_IN, SHED, SLIP, STONE, STONE_REST, T, WALL_Y, WARUNG, WATER_Y,
  chairBreak, cutawayAt, dripping, holes, ipole2Shown, murk, P0, powder, slipShown,
} from "./cast.ts";

type P3 = [number, number, number];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mixC = (a: string, b: string, u: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), clamp(u)).getHexString();

// ---------- bamboo ---------------------------------------------------------------------------------------------------------------------------------------------
/** a bamboo pole lying along x, centred on its middle: the culm (a turned tube, closed at both cut ends), a raised node band every 0.38 m, the pale cut faces */
const bamboo = (L: number, r = POLE_R) => (): MadeParts => {
  const n = Math.floor(L / 0.38), along = (g: THREE.BufferGeometry) => g.rotateZ(-Math.PI / 2).translate(-L / 2, 0, 0);
  return {
    culm: along(lathe([[0, 0], [r * 0.92, 0], [r, 0.012], [r, L - 0.012], [r * 0.92, L], [0, L]], 22)),
    nodes: Array.from({ length: n }, (_, i) => { const y = (i + 0.5) * (L / n); return along(lathe([[r * 0.99, y - 0.014], [r * 1.09, y - 0.003], [r * 1.09, y + 0.003], [r * 0.99, y + 0.014]], 22)); }),
    ends: [along(lathe([[0, -0.001], [r * 0.9, -0.001], [r * 0.9, 0.0005], [0, 0.0005]], 22)), along(lathe([[0, L - 0.0005], [r * 0.9, L - 0.0005], [r * 0.9, L + 0.001], [0, L + 0.001]], 22))],
  };
};
const GREEN: Record<string, MadeMat> = { culm: { color: "#5fb33a", fin: "paint", clear: 0.7, rep: [6, 6] }, nodes: { color: "#3c7d28", fin: "paint", clear: 0.5 }, ends: { color: "#efe6b4", ph: "wood", rep: [20, 20] } };
const SOAKED: Record<string, MadeMat> = { culm: { color: "#7d9f45", fin: "paint", clear: 0.8, rep: [6, 6] }, nodes: { color: "#4f6f2c", fin: "paint", clear: 0.6 }, ends: { color: "#e3dba8", ph: "wood", rep: [20, 20] } };
const DRY: Record<string, MadeMat> = { culm: { color: "#e8c96d", fin: "paint", clear: 0.35, rep: [6, 6] }, nodes: { color: "#b48d3a", fin: "paint", clear: 0.3 }, ends: { color: "#f6ebc6", ph: "wood", rep: [20, 20] } };
const Pole: React.FC<{ id: string; L: number; at: Pt; mat: Record<string, MadeMat>; yaw?: number }> = ({ id, L, at, mat, yaw = 0 }) => (
  <group position={at} rotation={[0, yaw, 0]}><Made id={id} parts={bamboo(L)} mat={mat} stands={false} /></group>
);

// ---------- the pond -----------------------------------------------------------------------------------------------------------------------------------------
const PX = (POND.x[0] + POND.x[1]) / 2, PW = POND.x[1] - POND.x[0], PZ = (POND.z[0] + POND.z[1]) / 2, PD = POND.z[1] - POND.z[0];
const IX = (POND_IN.x[0] + POND_IN.x[1]) / 2, IW = POND_IN.x[1] - POND_IN.x[0], IZ = (POND_IN.z[0] + POND_IN.z[1]) / 2, ID = POND_IN.z[1] - POND_IN.z[0];
const FRONT = POND.z[1] - POND_IN.z[1];
// four plastered walls (the front one wide enough to stand a stone on), a tiled coping on top, a painted floor
const POND_PARTS = (): MadeParts => ({
  walls: [
    rbox(PW, WALL_Y, POND_IN.z[0] - POND.z[0], 0.015).translate(PX, WALL_Y / 2, (POND.z[0] + POND_IN.z[0]) / 2),
    rbox(PW, WALL_Y, FRONT, 0.015).translate(PX, WALL_Y / 2, POND_IN.z[1] + FRONT / 2),
    rbox(POND_IN.x[0] - POND.x[0], WALL_Y, PD, 0.015).translate((POND.x[0] + POND_IN.x[0]) / 2, WALL_Y / 2, PZ),
    rbox(POND.x[1] - POND_IN.x[1], WALL_Y, PD, 0.015).translate((POND.x[1] + POND_IN.x[1]) / 2, WALL_Y / 2, PZ),
  ],
  coping: [
    rbox(PW + 0.06, 0.035, FRONT + 0.04, 0.008).translate(PX, WALL_Y + 0.0175, POND_IN.z[1] + FRONT / 2),
    rbox(PW + 0.06, 0.035, POND_IN.z[0] - POND.z[0] + 0.04, 0.008).translate(PX, WALL_Y + 0.0175, (POND.z[0] + POND_IN.z[0]) / 2),
    rbox(POND_IN.x[0] - POND.x[0] + 0.04, 0.035, PD + 0.06, 0.008).translate((POND.x[0] + POND_IN.x[0]) / 2, WALL_Y + 0.0175, PZ),
    rbox(POND.x[1] - POND_IN.x[1] + 0.04, 0.035, PD + 0.06, 0.008).translate((POND.x[1] + POND_IN.x[1]) / 2, WALL_Y + 0.0175, PZ),
  ],
  floor: rbox(IW, FLOOR_Y, ID, 0.005).translate(IX, FLOOR_Y / 2, IZ),
  drain: lathe([[0, 0], [0.06, 0], [0.06, 0.012], [0, 0.012]], 24).translate(POND_IN.x[0] + 0.3, FLOOR_Y, POND_IN.z[0] + 0.3),
});
const POND_MAT: Record<string, MadeMat> = { walls: { color: "#f4e7c9", ph: "plaster", rep: [2, 1] }, coping: { color: "#56b8ae", ph: "tiles", rep: [5, 5] }, floor: { color: "#3e8f9c", ph: "plaster", rep: [2, 2] }, drain: { color: "#9aa1aa", metal: 0.8, fin: "brushed" } };
/** the soaked bundle on the pond floor at the back: seven green poles in two layers */
const BUNDLE_Z = [-1.2, -1.1, -1.0, -0.9], BUNDLE_Z2 = [-1.15, -1.05, -0.95];
const BUNDLE_PARTS = (): MadeParts => {
  const b = bamboo(POLE_L)(), at = (g: THREE.BufferGeometry, y: number, z: number) => g.clone().translate(0, y, z);
  const rows: [number, number][] = [...BUNDLE_Z.map((z) => [FLOOR_Y + POLE_R, z] as [number, number]), ...BUNDLE_Z2.map((z) => [FLOOR_Y + POLE_R * 2.7, z] as [number, number])];
  return { culm: rows.map(([y, z]) => at(b.culm as THREE.BufferGeometry, y, z)), nodes: rows.flatMap(([y, z]) => (b.nodes as THREE.BufferGeometry[]).map((g) => at(g, y, z))), ends: rows.flatMap(([y, z]) => (b.ends as THREE.BufferGeometry[]).map((g) => at(g, y, z))) };
};
/** a river stone: a flattened egg melted with two lumps */
const STONE_SDF: Sdf = SU(0.03, ell([0, 0.055, 0], [0.11, 0.055, 0.08]), sph([0.04, 0.07, 0.02], 0.045), sph([-0.05, 0.06, -0.02], 0.04));
const STONE_PARTS = (): MadeParts => ({ stone: sculpt(STONE_SDF, [[-0.14, -0.01, -0.11], [0.14, 0.13, 0.11]], 40) });
const STONE_MAT = (c: string): Record<string, MadeMat> => ({ stone: { color: c, ph: "concrete", rep: [8, 8], rough: 0.7 } });
const BUNDLE_STONES: [Pt, number, string][] = [[[-3.9, FLOOR_Y + POLE_R * 3.7, -1.05], 1.1, "#8c8f96"], [[-2.8, FLOOR_Y + POLE_R * 3.7, -1.0], 1.25, "#a19d93"], [[-1.7, FLOOR_Y + POLE_R * 3.7, -1.08], 1.0, "#7f8a8c"]];
const PILE: [Pt, number, number, string][] = [[[STONE_REST[0] + 0.3, WALL_Y + 0.035, 0.53], 0.9, 0.6, "#949aa1"], [[STONE_REST[0] + 0.55, WALL_Y + 0.035, 0.57], 1.0, 2.1, "#a8a296"], [[STONE_REST[0] + 0.42, WALL_Y + 0.12, 0.55], 0.8, 1.2, "#868c8f"]];

/** the pond's water: a sheet at the water line, clear teal at first, murky olive from the first month (murk), with rings where things go in */
const Water: React.FC<{ t: number }> = ({ t }) => {
  const m = murk(t), col = mixC("#5fc4d4", "#8a8a3a", m);
  const rings: [number, number, number][] = [[POLE_X - 0.4, 0.33, T.bambunya0], [POLE_X + 0.6, 0.33, T.bambunya0 + 0.15], [POLE_X + 0.4, 0.33, T.batu - 0.1], [POLE_X, 0.33, T.mengangkat], [-2.45, 0.33, T.kolamE - 0.1]];
  return (
    <group>
      <mesh position={[IX, WATER_Y, IZ]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[IW, ID]} /><meshStandardMaterial color={col} transparent opacity={0.42 + 0.46 * m} roughness={0.06} metalness={0.1} depthWrite={false} /></mesh>
      {rings.flatMap(([x, z, at], j) => [0, 1, 2].map((i) => { const u = (t - at - i * 0.18) / 1.1; return u < 0 || u > 1 ? null : <mesh key={`${j}-${i}`} position={[x, WATER_Y + 0.004, z]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.06 + 0.5 * u, 0.08 + 0.5 * u, 40]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.65 * (1 - u)} depthWrite={false} /></mesh>; }))}
      <LightPool p={[IX, WATER_Y + 0.006, IZ - 0.2]} r={1.1} color="#ffffff" strength={0.1 * (1 - 0.7 * m) + 0.03 * Math.sin(t * 2.1)} t={t} />
    </group>
  );
};
const BUBBLES = Array.from({ length: 16 }, (_, i) => ({ x: POND_IN.x[0] + 0.2 + (IW - 0.4) * rnd(i + 3), z: POND_IN.z[0] + 0.15 + (ID - 0.3) * rnd(i + 9), o: rnd(i + 21), sp: 0.35 + 0.3 * rnd(i + 33), r: 0.012 + 0.012 * rnd(i + 41) }));
/** bubbles from the rotting starch: they rise from the floor and pop at the top while the pond is murky */
const Bubbles: React.FC<{ t: number }> = ({ t }) => {
  const m = murk(t); if (m < 0.05) return null;
  return <>{BUBBLES.map((b, i) => { const u = (b.o + t * b.sp) % 1, y = FLOOR_Y + 0.05 + (WATER_Y - FLOOR_Y - 0.03) * u; return <mesh key={i} position={[b.x + 0.02 * Math.sin(t * 3 + i), y, b.z]} scale={b.r * (0.7 + 0.5 * u) * m}><icosahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#f3f7d8" transparent opacity={0.75} roughness={0.05} /></mesh>; })}</>;
};
const DROPS = Array.from({ length: 22 }, (_, i) => ({ s: rnd(i + 5) - 0.5, o: rnd(i + 11), vx: (rnd(i + 17) - 0.5) * 1.6, vz: (rnd(i + 23) - 0.5) * 1.2, vy: 1.4 + 1.2 * rnd(i + 29), r: 0.012 + 0.01 * rnd(i + 31) }));
/** a splash where a pole hits the water: drops thrown up and out */
const Splash: React.FC<{ t: number; at: number; p: Pt; w: number }> = ({ t, at, p, w }) => {
  const u = t - at; if (u < 0 || u > 0.8) return null;
  return <>{DROPS.map((d, i) => { const y = p[1] + d.vy * u - 4.9 * u * u; return y < WATER_Y - 0.02 ? null : <mesh key={i} position={[p[0] + d.s * w + d.vx * u, y, p[2] + d.vz * u]} scale={d.r}><icosahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#e8f8ff" transparent opacity={0.85} roughness={0.05} /></mesh>; })}</>;
};
/** drips off the lifted pole, along its length, back into the pond */
const Drips: React.FC<{ t: number }> = ({ t }) => {
  const k = dripping(t); if (k <= 0) return null;
  const p = P0(t);
  return <>{DROPS.map((d, i) => { const u = (d.o + t * 1.3) % 1, y = p[1] - POLE_R - (p[1] - WATER_Y) * u * u; return <mesh key={i} position={[p[0] + d.s * POLE_L * 0.9, y, p[2] + 0.01]} scale={0.01 * k}><icosahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#d8f2ff" transparent opacity={0.85} roughness={0.05} /></mesh>; })}</>;
};

// ---------- Ipul's shed -----------------------------------------------------------------------------------------------------------------------------------------
const SX = (SHED.x[0] + SHED.x[1]) / 2, SW = SHED.x[1] - SHED.x[0], SLOPE = 0.118, ROOF_D = 2.62;
/** a corrugated tin sheet: a wave 2 cm deep every 7.6 cm, 6 mm thick, extruded front to back */
const tin = (w: number) => {
  const s = new THREE.Shape(), n = Math.round(w / 0.019), y = (x: number) => 0.012 * Math.sin((x / 0.076) * Math.PI * 2);
  for (let i = 0; i <= n; i++) { const x = -w / 2 + (i / n) * w; (i ? s.lineTo : s.moveTo).call(s, x, y(x)); }
  for (let i = n; i >= 0; i--) { const x = -w / 2 + (i / n) * w; s.lineTo(x, y(x) - 0.006); }
  s.closePath(); return s;
};
const SHED_PARTS = (): MadeParts => ({
  posts: [[SHED.x[0], SHED.z[1], 2.3], [SHED.x[1], SHED.z[1], 2.3], [SHED.x[0], SHED.z[0], 2.02], [SHED.x[1], SHED.z[0], 2.02]].map(([x, z, h]) => rbox(0.1, h, 0.1, 0.01).translate(x, h / 2, z)),
  beams: [rbox(SW + 0.2, 0.09, 0.08, 0.01).translate(SX, 2.26, SHED.z[1]), rbox(SW + 0.2, 0.09, 0.08, 0.01).translate(SX, 1.98, SHED.z[0])],
  roof: ext(tin(SW + 0.5), ROOF_D).rotateX(-SLOPE).translate(SX, 2.04, SHED.z[0] - 0.13),
  back: rbox(SW, 1.95, 0.05, 0.01).translate(SX, 0.975, SHED.z[0]),
  rack: [1.65, 4.35].flatMap((x) => [rbox(0.06, 0.9, 0.06, 0.01).translate(x, 0.45, -1.27), rbox(0.06, 0.9, 0.06, 0.01).translate(x, 0.45, -0.83), rbox(0.06, 0.06, 0.56, 0.01).translate(x, 0.45, -1.05), rbox(0.06, 0.06, 0.56, 0.01).translate(x, 0.85, -1.05)]),
});
const SHED_MAT: Record<string, MadeMat> = {
  posts: { color: "#b47a48", ph: "wood", rep: [1, 4] }, beams: { color: "#a86e3e", ph: "wood", rep: [4, 1] }, roof: { color: "#a9bccd", metal: 0.55, fin: "paint", clear: 0.5, env: 2.2 },
  back: { color: "#d99a5e", ph: "planks", rep: [2, 1] }, rack: { color: "#8a5a34", ph: "wood", rep: [1, 3] },
};
/** Ipul's dry stack on the rack: four poles below, three above (his new one is its own) */
const STACK_L = 3.0, STACK_Y1 = 0.48 + POLE_R, STACK_Y2 = STACK_Y1 + POLE_R * 1.75;
const STACK_ROWS: [number, number][] = [...[-1.17, -1.08, -0.99, -0.9].map((z) => [STACK_Y1, z] as [number, number]), ...[-1.125, -1.035, -0.945].map((z) => [STACK_Y2, z] as [number, number])];
const STACK_PARTS = (): MadeParts => {
  const b = bamboo(STACK_L)(), at = (g: THREE.BufferGeometry, y: number, z: number) => g.clone().translate(0, y, z);
  return { culm: STACK_ROWS.map(([y, z]) => at(b.culm as THREE.BufferGeometry, y, z)), nodes: STACK_ROWS.flatMap(([y, z]) => (b.nodes as THREE.BufferGeometry[]).map((g) => at(g, y, z))), ends: STACK_ROWS.flatMap(([y, z]) => (b.ends as THREE.BufferGeometry[]).map((g) => at(g, y, z))) };
};
/** the beetles' holes: tiny dark pits on the tops and fronts of the dry poles (and the chair's legs), in world metres */
const HOLE_AT: P3[] = Array.from({ length: 46 }, (_, i) => {
  const [y, z] = STACK_ROWS[3 + (i % 4)] ?? STACK_ROWS[3], a = i % 4 === 0 ? 0.0 : 0.9 * (rnd(i + 2) - 0.2);
  return [IP_STACK[0] - STACK_L / 2 + 0.1 + (STACK_L - 0.2) * rnd(i + 7), y + POLE_R * Math.cos(a), z + POLE_R * Math.sin(a)];
});
const HOLES_PARTS = (): MadeParts => ({ pits: HOLE_AT.map((p, i) => lathe([[0, 0], [0.009 + 0.004 * rnd(i), 0], [0.009 + 0.004 * rnd(i), 0.002], [0, 0.002]], 12).translate(p[0], p[1], p[2])) });
/** a heap of fine yellow powder (the beetles' frass) */
const HEAP_PARTS = (): MadeParts => ({ heap: lathe([[0, 0], [0.13, 0], [0.11, 0.012], [0.07, 0.03], [0.03, 0.042], [0, 0.046]], 28) });
const HEAP_MAT: Record<string, MadeMat> = { heap: { color: "#ffe07a", ph: "concrete", rep: [20, 20], rough: 1, emissive: "#6b5514" } };
const HEAPS: [number, number, number][] = [[1.95, -1.05, 0.9], [2.55, -1.0, 1.1], [3.2, -1.08, 1.0], [3.8, -1.02, 1.15], [4.25, -1.06, 0.85]];
const SPECKS = Array.from({ length: 26 }, (_, i) => ({ x: HEAPS[i % 5][0] + (rnd(i + 3) - 0.5) * 0.2, z: HEAPS[i % 5][1] + (rnd(i + 8) - 0.5) * 0.12, o: rnd(i + 13), sp: 0.5 + 0.4 * rnd(i + 19) }));
const Specks: React.FC<{ t: number; from: number; to: number; at?: [number, number][] }> = ({ t, from, to, at }) => {
  if (t < from || t > to) return null;
  return <>{SPECKS.map((s, i) => { const u = (s.o + t * s.sp) % 1, [x, z] = at ? at[i % at.length] : [s.x, s.z], y = (at ? 0.24 : STACK_Y1 - POLE_R) * (1 - u); return <mesh key={i} position={[x + (at ? (rnd(i) - 0.5) * 0.05 : 0), Math.max(0.005, y), z]} scale={0.006 + 0.004 * rnd(i + 2)}><icosahedronGeometry args={[1, 0]} /><meshStandardMaterial color="#f2d36b" roughness={1} /></mesh>; })}</>;
};

// ---------- the sample chair --------------------------------------------------------------------------------------------------------------------------------
// a bamboo chair: four legs (the front-left one its own two pieces, it snaps), seat rails, six seat slats, a back of two uprights and two rails, low stretchers
const CW = 0.24, CD = 0.2, SEAT = 0.45;
const leg = (x: number, z: number, y0: number, y1: number) => tube([[x, y0, z], [x, y1, z]], 0.024, false, 12);
const CHAIR_PARTS = (): MadeParts => ({
  legs: [leg(CW, CD, 0, SEAT), leg(-CW, -CD, 0, 0.95), leg(CW, -CD, 0, 0.95)],
  rails: [tube([[-CW, SEAT, CD], [CW, SEAT, CD]], 0.02, false, 10), tube([[-CW, SEAT, -CD], [CW, SEAT, -CD]], 0.02, false, 10), tube([[-CW, SEAT, -CD], [-CW, SEAT, CD]], 0.02, false, 10), tube([[CW, SEAT, -CD], [CW, SEAT, CD]], 0.02, false, 10),
    tube([[-CW, 0.15, -CD], [CW, 0.15, -CD]], 0.016, false, 10), tube([[CW, 0.15, -CD], [CW, 0.15, CD]], 0.016, false, 10)],
  slats: Array.from({ length: 6 }, (_, i) => tube([[-CW + 0.01, SEAT + 0.028, -CD + 0.03 + i * 0.068], [CW - 0.01, SEAT + 0.028, -CD + 0.03 + i * 0.068]], 0.014, false, 8)),
  back: [tube([[-CW, 0.7, -CD], [CW, 0.7, -CD]], 0.018, false, 10), tube([[-CW, 0.88, -CD], [CW, 0.88, -CD]], 0.018, false, 10)],
  nodes: [[CW, CD], [-CW, -CD], [CW, -CD]].flatMap(([x, z]) => [0.22, 0.62].map((y) => lathe([[0.023, y - 0.01], [0.029, y], [0.023, y + 0.01]], 16).translate(x, 0, z))),
});
const LEG_TOP_PARTS = (): MadeParts => ({ leg: leg(-CW, CD, 0.21, SEAT), node: lathe([[0.023, 0.21], [0.029, 0.22], [0.023, 0.235]], 16).translate(-CW, 0, CD) });
const LEG_BOT_PARTS = (): MadeParts => ({ leg: leg(0, 0, 0, 0.21) });
const CHAIR_MAT: Record<string, MadeMat> = { legs: DRY.culm, rails: DRY.culm, slats: { color: "#efd27a", fin: "paint", clear: 0.35 }, back: DRY.culm, nodes: DRY.nodes, leg: DRY.culm, node: DRY.nodes };
const CHAIR_HOLES = (): MadeParts => ({ pits: Array.from({ length: 12 }, (_, i) => lathe([[0, 0], [0.004, 0], [0.004, 0.0015], [0, 0.0015]], 10).rotateX(Math.PI / 2).translate(-CW + 0.02 * (rnd(i) - 0.5), 0.05 + 0.4 * rnd(i + 4), CD + 0.024)) });
const Chair: React.FC<{ t: number }> = ({ t }) => {
  const b = chairBreak(t), bot = clamp((t - T.patah) / 0.35);
  return (
    <group position={[CHAIR[0], 0, CHAIR[1]]}>
      <group position={[0, -0.05 * b, 0]} rotation={[0.3 * b, 0, 0.32 * b]}>
        <Made id="bambu-chair" parts={CHAIR_PARTS} mat={CHAIR_MAT} />
        <Made id="bambu-chair-legtop" parts={LEG_TOP_PARTS} mat={CHAIR_MAT} stands={false} />
        <Made id="bambu-chair-holes" parts={CHAIR_HOLES} mat={{ pits: { color: "#2a1c10", rough: 1, opacity: holes(t) } }} stands={false} />
      </group>
      {/* the snapped foot: it kicks out and falls flat */}
      <group position={[-CW - 0.12 * bot, 0.012 * bot, CD + 0.08 * bot]} rotation={[0, 0, (Math.PI / 2 - 0.1) * bot * bot]}><Made id="bambu-chair-legbot" parts={LEG_BOT_PARTS} mat={CHAIR_MAT} stands={false} /></group>
      {b > 0 && <Made id="bambu-heap" parts={HEAP_PARTS} mat={HEAP_MAT} pos={[-CW, 0, CD + 0.05]} scale={0.8 * clamp((t - T.patah) / 1.2)} />}
    </group>
  );
};

// ---------- the order slip, the warung, banana plants, the lane ---------------------------------------------------------------------------------------------------
const SLIP_PARTS = (): MadeParts => ({ paper: rbox(0.15, 0.2, 0.004, 0.002), lines: [0.05, 0.0, -0.05].map((y) => rbox(0.1, 0.008, 0.005, 0.001).translate(0, y, 0.001)) });
const SLIP_MAT: Record<string, MadeMat> = { paper: { color: "#fffdf2", fin: "paint" }, lines: { color: "#2f6fd8", fin: "paint" } };
const SIGN_PARTS = (): MadeParts => ({ board: rbox(2.6, 0.62, 0.06, 0.015), posts: [-1.15, 1.15].map((x) => rbox(0.07, 0.7, 0.07, 0.01).translate(x, -0.55, -0.03)) });
const SignFace: React.FC = () => {
  const tex = useMemo(() => painted(1024, 240, (c) => {
    c.fillStyle = "#d6303a"; c.fillRect(0, 0, 1024, 240); c.strokeStyle = "#ffd447"; c.lineWidth = 14; c.strokeRect(10, 10, 1004, 220);
    c.fillStyle = "#ffffff"; c.font = "900 128px Arial Black, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("WARUNG", 330, 124); c.fillStyle = "#ffd447"; c.fillText("BARU", 790, 124);
  }), []);
  return <mesh position={[0, 2.62, 2.07]}><planeGeometry args={[2.5, 0.56]} /><meshStandardMaterial map={tex} roughness={0.6} /></mesh>;
};
// an awning over the warung's front: a striped canvas sheet on two poles
const AWNING_PARTS = (): MadeParts => ({ canvas: rbox(3.2, 0.03, 1.1, 0.01).rotateX(0.32), poles: [-1.5, 1.5].map((x) => tube([[x, -2.1, 0.5], [x, 0.17, 0.5]], 0.025, false, 8)) });
// a banana plant: a tapering green stem, six long leaves fanned out and arching, a purple flower bud hanging under a small hand of green fruit
const leafShape = () => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.45, 0.22, 1.35, 0.05); s.lineTo(1.4, 0); s.lineTo(1.35, -0.05); s.quadraticCurveTo(0.45, -0.22, 0, 0); return s; };
const BANANA_PARTS = (): MadeParts => ({
  stem: lathe([[0, 0], [0.15, 0], [0.13, 0.5], [0.1, 1.5], [0.075, 2.15], [0, 2.2]], 24),
  leaves: Array.from({ length: 6 }, (_, i) => ext(leafShape(), 0.008).rotateX(-Math.PI / 2).rotateZ(0.42 - 0.12 * (i % 2)).rotateY((i / 6) * Math.PI * 2 + 0.3).translate(0, 2.1, 0)),
  ribs: Array.from({ length: 6 }, (_, i) => tube([[0, 0, 0], [0.7, 0.24, 0], [1.38, 0.5, 0]], 0.012, false, 6).rotateZ(0.0 - 0.12 * (i % 2)).rotateY((i / 6) * Math.PI * 2 + 0.3).translate(0, 2.1, 0)),
  bud: [tube([[0.05, 2.05, 0.04], [0.25, 1.75, 0.1], [0.3, 1.45, 0.12]], 0.016, false, 8), lathe([[0, 0], [0.06, 0.06], [0.05, 0.16], [0, 0.22]], 16).rotateZ(Math.PI).translate(0.3, 1.5, 0.12)],
});
const BANANA_MAT: Record<string, MadeMat> = { stem: { color: "#7fa848", ph: "fabric", rep: [2, 6] }, leaves: { color: "#4fae3b", rough: 0.75, sheen: "#cfeea0" }, ribs: { color: "#9cc85a", rough: 0.8 }, bud: { color: "#8a2e5a", fin: "paint", clear: 0.5 } };
const LANE_PARTS = (): MadeParts => ({ lane: rbox(70, 0.04, 2.3, 0.01), kerb: [-1.2, 1.2].map((z) => rbox(70, 0.08, 0.12, 0.01).translate(0, 0.02, z)) });

export const World: React.FC<{ t: number }> = ({ t }) => {
  const p0 = P0(t), m = murk(t), pw = powder(t), cut = t >= cutawayAt[0] && t < cutawayAt[1];
  const p0Mat = t > T.mengangkat ? SOAKED : GREEN;
  return (
    <>
      <PHGround ph="grass" color="#a6dd78" tile={3} />
      {/* Narto's pond: the walls, the water, the soaked bundle under its stones, his pole and stone, the stone pile */}
      <Made id="bambu-pond" parts={POND_PARTS} mat={POND_MAT} blob={false} />
      <Made id="bambu-bundle" parts={BUNDLE_PARTS} mat={SOAKED} stands={false} pos={[POLE_X, 0, 0]} />
      {BUNDLE_STONES.map(([p, s, c], i) => <Made key={i} id="bambu-stone" parts={STONE_PARTS} mat={STONE_MAT(c)} pos={p} scale={s} rot={[0, i * 1.7, 0]} stands={false} />)}
      {PILE.map(([p, s, r, c], i) => <Made key={`p${i}`} id="bambu-stone" parts={STONE_PARTS} mat={STONE_MAT(c)} pos={p} scale={s} rot={[0, r, 0]} stands={false} />)}
      <Made id="bambu-stone" parts={STONE_PARTS} mat={STONE_MAT("#9a958a")} pos={[STONE(t)[0], STONE(t)[1] - 0.06, STONE(t)[2]]} scale={1.1} rot={[0, 0.9, 0]} stands={false} />
      <Pole id="bambu-3.2" L={POLE_L} at={p0} mat={p0Mat} />
      <Water t={t} />
      <Bubbles t={t} />
      <Splash t={t} at={T.bambunya0} p={[POLE_X, WATER_Y, 0.33]} w={2.4} />
      <Splash t={t} at={T.kolamE - 0.1} p={[-2.45, WATER_Y, 0.33]} w={2.0} />
      <Drips t={t} />
      {m > 0.3 && t < T.sementara && [-4.1, -2.9, -1.7].map((x, i) => <Steam key={i} p={[x, WATER_Y + 0.05, -0.5 + 0.3 * i]} t={t + i * 0.8} n={5} h={0.8} w={0.22} color="#c7dc6a" on={["steam-hiss"]} />)}
      {/* Ipul's shed: the roof, the rack and the dry stack, his new pole, the powder and the holes */}
      <Made id="bambu-shed" parts={SHED_PARTS} mat={SHED_MAT} blob={false} />
      <Made id="bambu-stack" parts={STACK_PARTS} mat={DRY} stands={false} pos={[IP_STACK[0], 0, 0]} />
      <Pole id="bambu-3.0" L={STACK_L} at={IPOLE1(t)} mat={DRY} />
      <Made id="bambu-holes" parts={HOLES_PARTS} mat={{ pits: { color: "#2a1c10", rough: 1, opacity: holes(t) } }} stands={false} />
      {pw > 0 && HEAPS.map(([x, z, s], i) => <Made key={i} id="bambu-heap" parts={HEAP_PARTS} mat={HEAP_MAT} pos={[x, 0, z]} scale={s * pw} />)}
      <Specks t={t} from={T.sementara - 0.4} to={T.bulan3} />
      <Dust box={[[SHED.x[0] + 0.2, 0.3, SHED.z[0] + 0.2], [SHED.x[1] - 0.2, 2.0, SHED.z[1]]]} t={t} n={26} color="#fff3c8" />
      {/* the sample chair, and what happens to it */}
      <Chair t={t} />
      <Specks t={t} from={T.patah} to={cutawayAt[0]} at={[[CHAIR[0] - 0.24, CHAIR[1] + 0.25]]} />
      <Burst p={[CHAIR[0] - 0.25, 0.35, CHAIR[1] + 0.25]} t={t} at={T.patah} size={1.2} />
      <DustCloud p={[CHAIR[0] - 0.2, 0.08, CHAIR[1] + 0.2]} t={t} at={T.patah} size={0.42} n={10} spread={1.2} color="#f6dc7a" shade="#d9b44a" />
      {/* the order slip, and Ipul's pole for the pond at the end */}
      {slipShown(t) && !cut && <group position={SLIP(t)} rotation={[-0.25, 0.3, 0]}><Made id="bambu-slip" parts={SLIP_PARTS} mat={SLIP_MAT} stands={false} /></group>}
      {ipole2Shown(t) && <Pole id="bambu-2.7" L={IPOLE2_L} at={IPOLE2(t)} mat={DRY} />}
      {/* the new warung at the back */}
      <group position={WARUNG} rotation={[0, Math.PI / 2, 0]}>
        <House p={[0, 0, 0]} size={[5, 3, 4]} wall="#ffe2a8" roof="#d8553a" />
        <Made id="bambu-warung-sign" parts={SIGN_PARTS} mat={{ board: { color: "#d6303a", fin: "paint", clear: 0.6 }, posts: { color: "#8a5a34", ph: "wood" } }} stands={false} pos={[0, 2.62, 2.03]} />
        <SignFace />
        <Made id="bambu-awning" parts={AWNING_PARTS} mat={{ canvas: { color: "#2f9b6a", ph: "fabric", rep: [6, 6] }, poles: { color: "#c9ced6", metal: 0.8, fin: "brushed" } }} stands={false} pos={[0, 2.15, 2.3]} />
      </group>
      {/* banana plants, the houses, the lane */}
      {BANANAS.map(([x, z], i) => <Sway key={i} t={t} amp={2.5} period={3.4 + 0.5 * i} phase={i * 1.1} p={[x, 0, z]}><Made id="bambu-banana" parts={BANANA_PARTS} mat={BANANA_MAT} scale={0.95 + 0.1 * (i % 2)} rot={[0, i * 1.3, 0]} /></Sway>)}
      <House p={[-3.2, 0, -5.2]} size={[6.5, 3.1, 4.5]} wall="#cfe8f2" roof="#c94a32" />
      <House p={[3.6, 0, -5.6]} size={[6.5, 3.3, 5]} wall="#f6d0b8" roof="#e0613a" />
      <House p={[-11, 0, -8.5]} size={[6, 3.1, 7]} wall="#e9f0c8" roof="#b8452f" rot={Math.PI / 2} />
      <House p={[11, 0, -1]} size={[6, 3.2, 7]} wall="#f3c9d2" roof="#d8553a" rot={-Math.PI / 2} />
      <House p={[-6.8, 0, -11]} size={[6, 3, 5]} wall="#d9ecd0" roof="#c94a32" />
      <House p={[7.6, 0, -11]} size={[6, 3.2, 5]} wall="#e4d4f2" roof="#e0613a" />
      <House p={[-5, 0, 18]} size={[7, 3.1, 5]} wall="#ffe0a8" roof="#c94a32" rot={Math.PI} />
      <House p={[5, 0, 18]} size={[7, 3.3, 5]} wall="#d6e6f7" roof="#d8553a" rot={Math.PI} />
      <Made id="bambu-lane" parts={LANE_PARTS} mat={{ lane: { color: "#d9d3c6", ph: "concrete", rep: [1, 1] }, kerb: { color: "#f0ece2", ph: "concrete", rep: [2, 2] } }} blob={false} pos={[0, -0.02, 4.6]} />
    </>
  );
};
