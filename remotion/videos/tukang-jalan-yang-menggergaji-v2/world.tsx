/* The city street of this video, all made in code from pieces (B184, B188), a pure function of `t`. The kit gives the shop-houses, towers, poles, minibuses and kerbs;
   everything of the story is made here: the two slabs with their grooves and cracks, the concrete saw with its water, the mixer truck and its chute, the wet
   concrete and the long float, the red carpet that unrolls and folds back, the torch, the plan roll, the project board, cones, sacks, rebar, the snack cart. */
import React, { useMemo } from "react";
import * as THREE from "three";
import { Craft, bar, block, craft, round, type Kind, type Piece } from "../../src/ricks3/craft.tsx";
import { Angkot, Barrier, Curb, Letters, Ruko, TiangListrik, Tower } from "../../src/ricks3/places.tsx";
import { PaintedGround, PaintedSky } from "../../src/ricks3/yard.tsx";
import { Bike } from "../../src/ricks3/Set.tsx";
import { Beam, Bevel, Blob, Lathe, Tube } from "../../src/ricks3/shapes.tsx";
import { Dust, Glow, LightPool, Steam, Sway } from "../../src/ricks3/alive.tsx";
import { mod, rnd } from "../../src/ricks3/core.ts";
import { BEAM_TO, BOARD, CARPET, DAY3, FLOAT, FLOAT_ON, GROOVE_H, GROOVE_W, GROOVE_Z, HANDLE, LANE, LUG0, MOVERS, PLAN, ROLL0, ROLL1, RUKO_L, RUKO_R, SAW_Z, SIGN, SLAB_H, T, TORCH_AT, TRUCK, carpetOn, cast, crackAt, cutTo, foldBy, foldUp, lugAt, rollZ, sawCuts, sawOn, sawX, sm, span, torchOn } from "./cast.ts";

type P3 = [number, number, number];
const UP = Math.PI / 2;
const box = (w: number, h: number, d: number, at: P3, color: string, kind: Kind = "paint", rot: P3 = [0, 0, 0], o: Partial<Piece> & { r?: number; n?: P3 } = {}): Piece => { const { r, n, ...q } = o; return { geo: block(w, h, d, r, n ?? [6, 5, 4]), color, kind, at, rot, ...q }; };
const drum = (r1: number, r0: number, h: number, at: P3, color: string, rot: P3 = [0, 0, 0], kind: Kind = "paint"): Piece => ({ geo: round(r1, r0, h, 36), color, kind, at, rot });
const CONCRETE = "#6b686a";   // B190 d: under the stepped light a pale slab comes out white and empty; each sawn block has its own tint

// ================= the two slabs =================
const slabPiece = (x: [number, number], y: [number, number], z: [number, number], color: string): Piece => box(x[1] - x[0], y[1] - y[0], z[1] - z[0], [(x[0] + x[1]) / 2, (y[0] + y[1]) / 2, (z[0] + z[1]) / 2], color, "plaster", [0, 0, 0], { r: 0.006, n: [14, 3, Math.max(3, Math.round((z[1] - z[0]) * 5))], vary: 0, wear: 0.04 });
const EDGES = [LANE.z[1], ...GROOVE_Z.flatMap((z) => [z + GROOVE_W / 2, z - GROOVE_W / 2]), LANE.z[0]];
/** Dirga's slab: a whole lower two thirds, the upper third in blocks between the grooves; a groove not cut yet is filled flush */
const DirgaSlab: React.FC<{ t: number }> = ({ t }) => <>
  <Craft id="slab-d-low" kind="plaster" parts={() => craft([slabPiece(LANE.d, [-SLAB_H, -GROOVE_H], LANE.z, CONCRETE)], 2)} />
  <Craft id="slab-d-top" kind="plaster" parts={() => craft(Array.from({ length: 12 }, (_, i) => slabPiece(LANE.d, [-GROOVE_H, 0], [EDGES[2 * i + 1], EDGES[2 * i]], [CONCRETE, "#757274", "#615e61"][(i * 2) % 3])), 3)} />
  {GROOVE_Z.map((z, i) => { const k = cutTo(i, t), x0 = LANE.d[0] + (LANE.d[1] - LANE.d[0]) * k, w = LANE.d[1] - x0;
    return <group key={z}>
      {w > 0.01 && <mesh position={[x0 + w / 2, -GROOVE_H / 2 - 0.0015, z]} receiveShadow><boxGeometry args={[w, GROOVE_H, GROOVE_W + 0.004]} /><meshStandardMaterial color="#6b686a" roughness={0.9} /></mesh>}
      {k > 0.02 && <mesh position={[(LANE.d[0] + x0) / 2, -GROOVE_H + 0.002, z]} rotation={[-UP, 0, 0]}><planeGeometry args={[x0 - LANE.d[0], GROOVE_W]} /><meshStandardMaterial color={torchOn(t) && i === 1 ? "#6a5e4e" : "#2a2521"} roughness={1} /></mesh>}
      {/* the stain on both lips, so a cut reads from afar */}
      {k > 0.02 && [-1, 1].map((s) => <mesh key={s} position={[(LANE.d[0] + x0) / 2, 0.005, z + s * (GROOVE_W / 2 + 0.022)]} rotation={[-UP, 0, 0]}><planeGeometry args={[x0 - LANE.d[0], 0.044]} /><meshStandardMaterial color="#4b4753" roughness={1} transparent opacity={0.75} /></mesh>)}
      {/* the cut's two walls, dark but for the one the torch looks into */}
      {k > 0.02 && [-1, 1].map((s) => <mesh key={`w${s}`} position={[(LANE.d[0] + x0) / 2, -GROOVE_H / 2 - 0.001, z + s * (GROOVE_W / 2 - 0.0015)]}><boxGeometry args={[x0 - LANE.d[0] - 0.004, GROOVE_H - 0.004, 0.002]} /><meshStandardMaterial color={torchOn(t) && i === 1 ? "#6d6254" : "#3d3731"} roughness={1} /></mesh>)}
      {/* the slurry the water leaves along a fresh cut */}
      {t < DAY3 && k > 0.02 && <mesh position={[(LANE.d[0] + x0) / 2, 0.004, z + 0.1]} rotation={[-UP, 0, 0]}><planeGeometry args={[x0 - LANE.d[0], 0.12]} /><meshStandardMaterial color="#9a958a" roughness={0.25} transparent opacity={0.6} /></mesh>}
      {i > 0 && t < DAY3 && k > 0.02 && k < 0.99 && <Steam p={[x0, 0.02, z]} t={t * 2} n={5} h={0.5} w={0.3} color="#eef6fa" />}
    </group>; })}
</>;
const KoharSlab: React.FC<{ t: number }> = ({ t }) => {
  const wet = 1 - sm(span(t, T.mulus - 2.5, T.mulus - 0.6));
  return <>
    <Craft id="slab-k" kind="plaster" parts={() => craft([slabPiece(LANE.k, [-SLAB_H, 0], LANE.z, "#716e71")], 4)} />
    {/* the skin: a smooth sheen while it is new, dull after two days */}
    {t < DAY3 && <mesh position={[1.7, 0.003, -5.2]} rotation={[-UP, 0, 0]} receiveShadow><planeGeometry args={[2.66, 17.5]} /><meshStandardMaterial color="#848285" roughness={0.16} metalness={0.05} transparent opacity={0.55} /></mesh>}
    {wet > 0.02 && t < T.mulus - 0.2 && <group>
      <mesh position={[1.86, 0.008, 1.95]} rotation={[-UP, 0, 0]} receiveShadow><planeGeometry args={[2.3, 3.1]} /><meshStandardMaterial color="#5e5b5f" roughness={0.22} transparent opacity={0.95 * wet} /></mesh>
      {t < 10.4 && <><Blob size={[1.0, 0.34, 0.8]} lumpy={0.16} seed={3} pos={[2.66, 0.07, 1.5]} color="#86847f" rough={0.35} /><Blob size={[0.5, 0.2, 0.46]} lumpy={0.2} seed={8} pos={[2.25, 0.05, 1.75]} color="#8d8b86" rough={0.35} /></>}
    </group>}
    <Cracks u={crackAt(t)} />
  </>;
};

// ================= the cracks =================
type Pt2 = [number, number];
const wander = (from: Pt2, to: Pt2, n: number, amp: number, seed: number): Pt2[] => Array.from({ length: n + 1 }, (_, i) => { const u = i / n, e = Math.min(1, 4 * u, 4 * (1 - u) + 0.25), a = (rnd(seed + i * 3.1) - 0.5) * amp * e, b = (Math.sin(u * 7 + seed) * 1.5 + 0.5 * Math.sin(u * 19 + seed * 3)) * amp * e; const dx = to[0] - from[0], dz = to[1] - from[1], l = Math.hypot(dx, dz); return [from[0] + dx * u - (dz / l) * (a + b), from[1] + dz * u + (dx / l) * (a + b)]; });
/** [points, when it starts, when it ends, width] of the growth 0..1 */
const MAIN = wander([0.36, 1.72], [2.1, 0.95], 26, 0.1, 5), CRACKS: [Pt2[], number, number, number][] = [
  [MAIN, 0, 0.42, 0.026], [wander(MAIN[26], [1.55, -0.5], 20, 0.11, 21), 0.4, 0.72, 0.022], [wander(MAIN[17], [2.98, 2.1], 20, 0.1, 33), 0.3, 0.68, 0.018], [wander(MAIN[11], [0.75, -0.55], 18, 0.12, 47), 0.45, 0.85, 0.018],
  [wander([1.55, -0.5], [2.95, -1.25], 18, 0.1, 58), 0.7, 1, 0.018], [wander(MAIN[8], [1.25, 3.5], 16, 0.1, 91), 0.5, 0.95, 0.02], [wander([2.45, 1.72], [2.15, 3.55], 18, 0.06, 71), 0.62, 0.95, 0.012], [wander(MAIN[22], [2.96, 0.35], 14, 0.07, 88), 0.6, 0.98, 0.013],
];
const ribbon = (pts: Pt2[], w: number, y = 0.012) => {
  const pos: number[] = [], idx: number[] = [];
  pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, h = (w / 2) * (0.7 + 0.6 * rnd(i * 5.3)) * (i === pts.length - 1 ? 0.2 : 1); pos.push(p[0] - (dz / l) * h, y, p[1] + (dx / l) * h, p[0] + (dz / l) * h, y, p[1] - (dx / l) * h); if (i) { const k = 2 * i; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); } });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
};
/** a crack: a dark ribbon grown to its share k of its length */
const Crack: React.FC<{ pts: Pt2[]; w: number; k: number; y?: number }> = ({ pts, w, k, y }) => {
  const n = Math.max(1, Math.min(pts.length - 1, k * (pts.length - 1))), g = useMemo(() => { const i = Math.floor(n), f = n - i, q = pts.slice(0, i + 1); if (f > 0.01 && pts[i + 1]) q.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]); return ribbon(q, w, y); }, [n, w, y]);
  return k <= 0 ? null : <mesh geometry={g}><meshBasicMaterial color="#2c2622" side={THREE.DoubleSide} /></mesh>;
};
const Cracks: React.FC<{ u: number }> = ({ u }) => u <= 0 ? null : <>{CRACKS.map(([p, a, b, w], i) => <Crack key={i} pts={p} w={w} k={span(u, a, b)} />)}</>;
/** the hidden crack on the floor of each groove, and down the slab's edge under it */
const HIDDEN = GROOVE_Z.map((_, i) => wander([LANE.d[0] + 0.05, 0], [LANE.d[1], 0], 60, 0.006, 11 + i));
const EDGE_CRACK = wander([0, 0], [SLAB_H - GROOVE_H, 0], 12, 0.007, 4);
const HiddenCracks: React.FC<{ t: number }> = ({ t }) => t < DAY3 ? null : <>{GROOVE_Z.slice(0, 3).map((z, i) => <group key={z}>
  <group position={[0, -GROOVE_H - 0.004, z]}><Crack pts={HIDDEN[i]} w={0.009} k={1} /></group>
  <group position={[LANE.d[1] + 0.001, -GROOVE_H, z]} rotation={[0, 0, -UP]}><Crack pts={EDGE_CRACK} w={0.011} k={1} /></group>
</group>)}</>;

// ================= the concrete saw =================
/** a push saw, nose to +x, its blade on the +z side over the groove: a frame on four wheels, an engine with fins, a water tank, a belt cover, a blade guard, two handles */
const Saw: React.FC<{ t: number }> = ({ t }) => {
  const x = sawX(t), on = sawOn(t), cut = sawCuts(t), hum = on ? 0.004 * Math.sin(t * 91) : 0, bz = GROOVE_Z[0] - SAW_Z, spin = on ? -t * 23 : 0;
  return <group position={[x, hum, SAW_Z]}>
    <Craft id="saw-paint" kind="paint" parts={() => craft([
      box(0.78, 0.07, 0.34, [-0.16, 0.2, -0.03], "#e8641c", "paint", [0, 0, 0.02]), box(0.34, 0.05, 0.4, [-0.2, 0.25, -0.03], "#c44d12"),
      box(0.32, 0.2, 0.26, [-0.14, 0.37, -0.03], "#f0ede4", "paint", [0, 0, 0], { r: 0.04 }), box(0.2, 0.08, 0.2, [-0.14, 0.51, -0.03], "#d8342c", "paint", [0, 0, 0.03], { r: 0.03 }), ...Array.from({ length: 6 }, (_, i) => box(0.012, 0.13, 0.28, [-0.24 + i * 0.04, 0.38, -0.03], "#8d949c")),
      drum(0.09, 0.09, 0.05, [0.05, 0.38, -0.03], "#3a3d45", [0, 0, UP]), drum(0.05, 0.05, 0.06, [0.07, 0.38, -0.03], "#e8b52a", [0, 0, UP]),
      box(0.3, 0.26, 0.22, [-0.42, 0.42, -0.03], "#2f8fd8", "paint", [0, 0, 0.05], { r: 0.05 }), drum(0.035, 0.035, 0.03, [-0.42, 0.57, -0.03], "#f4f1e8"),
      box(0.36, 0.11, 0.05, [-0.06, 0.24, 0.13], "#e8b52a", "paint", [0, 0, 0.1], { r: 0.02 }),
      bar([-0.44, 0.22, -0.15], [HANDLE, 0.72, -0.17], 0.032, "#34363e"), bar([-0.44, 0.22, 0.09], [HANDLE, 0.72, 0.13], 0.032, "#34363e"), bar([-0.6, 0.48, -0.16], [-0.6, 0.48, 0.12], 0.026, "#34363e"), bar([HANDLE - 0.1, 0.74, -0.17], [HANDLE + 0.02, 0.72, -0.17], 0.045, "#1f2026"), bar([HANDLE - 0.1, 0.74, 0.13], [HANDLE + 0.02, 0.72, 0.13], 0.045, "#1f2026"),
      ...[-0.42, 0.14].flatMap((wx) => [-0.17, 0.1].map((wz) => drum(0.075, 0.075, 0.05, [wx, 0.077, wz], "#2a2b32", [UP, 0, 0]))), ...[-0.42, 0.14].flatMap((wx) => [-0.17, 0.1].map((wz) => drum(0.035, 0.035, 0.06, [wx, 0.077, wz], "#d9dce0", [UP, 0, 0]))),
      bar([0.2, 0.2, 0.1], [0.42, 0.1, 0.16], 0.018, "#34363e"), drum(0.03, 0.03, 0.02, [0.43, 0.08, 0.16], "#e8b52a", [UP, 0, 0]),
    ], 6)} />
    {/* the blade: a steel disc with teeth, a third of the slab deep */}
    <group position={[0, 0.115, bz]} rotation={[0, 0, spin]}><Craft id="saw-blade" kind="metal" parts={() => craft([drum(0.195, 0.195, 0.018, [0, 0, 0], "#c9ced6", [UP, 0, 0], "metal"), drum(0.06, 0.06, 0.03, [0, 0, 0], "#6b7078", [UP, 0, 0], "metal"), ...Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return box(0.035, 0.018, 0.022, [Math.cos(a) * 0.194, Math.sin(a) * 0.194, 0], "#e0b84a", "metal", [0, 0, a + UP]); }), ...Array.from({ length: 5 }, (_, i) => { const a = (i / 5) * Math.PI * 2; return drum(0.018, 0.018, 0.021, [Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0], "#4a4e56", [UP, 0, 0], "metal"); })], 7)} /></group>
    <Craft id="saw-guard" kind="paint" parts={() => { const s = new THREE.Shape(); s.absarc(0, 0, 0.222, 0.42, Math.PI - 0.1, false); s.absarc(0, 0, 0.12, Math.PI - 0.1, 0.42, true); const g = new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 2, curveSegments: 36 }); g.deleteAttribute("uv"); return craft([{ geo: g, color: "#e8641c", kind: "paint", at: [0, 0.125, bz + 0.02] }], 9); }} />
    <Tube pts={[[-0.36, 0.5, 0.05], [-0.26, 0.6, 0.12], [-0.08, 0.5, 0.19], [0.02, 0.36, bz + 0.05]]} r={0.013} color="#2fae6a" rough={0.4} />
    {/* the cooling water: a fan of drops thrown back from the blade's foot, and a mist */}
    {cut && <>{Array.from({ length: 90 }, (_, i) => { const u = mod(t * (2.1 + 0.9 * rnd(i)) + rnd(i + 40), 1), v = 0.5 + 0.8 * rnd(i + 80), px = -0.1 - u * v * 0.75, py = 0.02 + u * (0.55 + 0.5 * rnd(i + 3)) - u * u * 0.75, pz = bz + 0.05 + (rnd(i + 120) - 0.3) * 0.34 * u; return py < 0 ? null : <mesh key={i} userData={{ noLine: true }} position={[px, py, pz]} scale={[1.9, 1, 1]} rotation={[0, 0, 0.8 - 2.2 * u]}><sphereGeometry args={[0.004 + 0.005 * rnd(i + 9), 32, 16]} /><meshStandardMaterial color="#dff3ff" roughness={0.08} emissive="#9fd0ea" emissiveIntensity={0.35} /></mesh>; })}
      <Steam p={[-0.12, 0.02, bz + 0.06]} t={t * 2.2} n={8} h={0.45} w={0.35} color="#f2fafd" /></>}
    {on && <Steam p={[-0.02, 0.5, -0.08]} t={t * 1.4 + 3} n={5} h={0.7} w={0.16} color="#c9cdd2" />}
  </group>;
};

// ================= Kohar's side =================
const Truck: React.FC<{ t: number }> = ({ t }) => <group position={TRUCK}>
  <Craft id="molen-body" kind="paint" parts={() => craft([
    box(0.9, 0.22, 5.0, [0, 0.62, 0], "#3a3d46"), box(1.75, 1.35, 1.25, [0, 1.35, -2.0], "#f2b52c", "paint", [0, 0, 0], { r: 0.14, n: [10, 9, 8] }), box(1.78, 0.2, 1.28, [0, 0.82, -2.0], "#e86a1f"), box(1.5, 0.5, 0.05, [0, 1.68, -1.36], "#2b3f52"), ...[-1, 1].map((s) => box(0.05, 0.5, 0.75, [s * 0.88, 1.62, -2.0], "#2b3f52")),
    ...[-1.9, 0.75, 1.75].flatMap((z) => [-1, 1].flatMap((s) => [drum(0.42, 0.42, 0.3, [s * 0.74, 0.42, z], "#2b2c33", [0, 0, UP]), drum(0.22, 0.22, 0.33, [s * 0.74, 0.42, z], "#e6e2d6", [0, 0, UP]), drum(0.07, 0.07, 0.36, [s * 0.74, 0.42, z], "#8a8f96", [0, 0, UP])])),
    bar([-0.5, 0.7, 1.9], [-0.5, 2.35, 1.75], 0.09, "#e86a1f"), bar([0.5, 0.7, 1.9], [0.5, 2.35, 1.75], 0.09, "#e86a1f"), bar([-0.5, 2.3, 1.75], [0.5, 2.3, 1.75], 0.09, "#e86a1f"), box(1.0, 0.1, 0.3, [0, 0.75, 2.4], "#e8483a"),
  ], 12)} />
  <group position={[0, 1.72, 0.45]} rotation={[-0.2, 0, 0]}><group rotation={[0, 0, t * 1.5]}><Craft id="molen-drum" kind="paint" parts={() => { const g = new THREE.LatheGeometry(([[0.02, -1.55], [0.55, -1.5], [0.86, -0.9], [0.98, -0.2], [0.9, 0.5], [0.6, 1.25], [0.44, 1.55], [0.4, 1.55]] as [number, number][]).map(([r, y]) => new THREE.Vector2(r, y)), 48); g.deleteAttribute("uv"); return craft([{ geo: g, color: "#f4efe2", kind: "paint", rot: [UP, 0, 0], wear: 0.2 }, drum(0.38, 0.38, 0.04, [0, 0, 1.5], "#3a3d46", [UP, 0, 0]), ...Array.from({ length: 34 }, (_, i): Piece => { const u = i / 33, z = -0.95 + 1.9 * u, r = z < -0.2 ? 0.86 + (z + 0.9) * 0.17 : z < 0.5 ? 0.98 - (z + 0.2) * 0.114 : 0.9 - (z - 0.5) * 0.4, a = u * Math.PI * 3.2; return box(0.22, 0.03, 0.16, [Math.cos(a) * (r + 0.0), Math.sin(a) * (r + 0.005), z], "#2f8fd8", "paint", [0, 0, a + UP]); })], 13); }} /></group></group>
  {/* the chute and the concrete sliding down it */}
  <Craft id="molen-chute" kind="paint" parts={() => craft([...Array.from({ length: 5 }, (_, i): Piece => bar([-0.1 - 0.02 * i, 1.72 - 0.0 * i, 2.55 + (i - 2) * 0.09], [-1.85, 0.72, 3.95 + (i - 2) * 0.075], 0.035, i === 0 || i === 4 ? "#e86a1f" : "#a9aeb4", "paint", 0.1)), bar([-0.9, 0.0, 3.2], [-0.95, 1.12, 3.25], 0.05, "#3a3d46")], 14)} />
  {t < 9.8 && <><Tube pts={[[-0.2, 1.78, 2.6], [-1.0, 1.32, 3.24], [-1.85, 0.82, 3.94], [-2.02, 0.55, 4.05], [-2.08, 0.18, 4.1]]} r={0.085 + 0.008 * Math.sin(t * 13)} color="#83817c" rough={0.35} />{Array.from({ length: 9 }, (_, i) => { const u = mod(t * 1.5 + i / 9, 1); return <Blob key={i} size={[0.13, 0.1, 0.12]} lumpy={0.25} seed={i + 2} seg={32} pos={[-1.8 - 0.28 * u, 0.86 - 0.66 * u * u, 3.94 + 0.16 * u + 0.05 * (rnd(i) - 0.5)]} color="#8f8d88" rough={0.4} />; })}</>}
</group>;
const LongFloat: React.FC<{ t: number }> = ({ t }) => {
  if (t > T.q1 + 1) return null;
  const b: P3 = FLOAT_ON(t) ? FLOAT(t) : FLOAT(T.rapi + 1.75), h: P3 = [1.74, 0.8, 0.3], up = sm(span(t, T.rapi + 1.75, T.rapi + 2.3)), tip: P3 = [h[0] + (2.0 - h[0]) * up, h[1] * (1 - up) + 0.05, h[2] + (0.62 - h[2]) * up];
  return <group><mesh position={[b[0], 0.024, b[2]]} castShadow><boxGeometry args={[0.92, 0.03, 0.17]} /><meshStandardMaterial color="#d9a55c" roughness={0.6} /></mesh><Tube pts={[[b[0], 0.04, b[2]], [(b[0] + tip[0]) / 2, tip[1] / 2 + 0.03, (b[2] + tip[2]) / 2], tip, [tip[0] - 0.08, tip[1] + 0.12 * (1 - up), tip[2] - 0.18]]} r={0.016} color="#e9e2cc" rough={0.4} /><Bevel size={[0.12, 0.05, 0.08]} r={0.015} pos={[b[0], 0.06, b[2]]} color="#4a4e56" /></group>;
};

// ================= the red carpet =================
const STRIPE = 0.12;
/** the carpet lying from the back to the roll (or folded back from its front end): a strip along z with gold borders, a little wavy */
const carpetStrip = (z1: number, fold: number, lift: number) => {
  const [x0, x1] = CARPET.x, pos: number[] = [], col: number[] = [], idx: number[] = [], N = 90, len = z1 - CARPET.back, bend = z1 - fold, R = 0.02 + 0.2 * lift * Math.min(1, fold * 2);
  const at = (s: number): [number, number] => { const flat = len - fold; if (s <= flat) return [CARPET.back + s, 0.022 + 0.004 * Math.sin(s * 9)]; const q = s - flat, arc = Math.PI * R; if (q < arc) { const a = q / R; return [bend + R * Math.sin(a), 0.022 + R * (1 - Math.cos(a))]; } const e = q - arc; return [bend - e * 0.97, 0.022 + 2 * R + e * 0.32 * lift]; };
  const xs = [x0, x0 + STRIPE, x0 + STRIPE, x1 - STRIPE, x1 - STRIPE, x1], red = new THREE.Color("#d11f2a"), gold = new THREE.Color("#f0b83a");
  for (let i = 0; i <= N; i++) { const [z, y] = at((len * i) / N); xs.forEach((x, k) => { pos.push(x, y, z); const c = k < 2 || k > 3 ? gold : red; col.push(c.r, c.g, c.b); }); if (i) for (const k of [0, 2, 4]) { const a = 6 * (i - 1) + k, b = 6 * i + k; idx.push(a, b, a + 1, a + 1, b, b + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
};
const RollShape: React.FC<{ r: number; turn?: number }> = ({ r, turn = 0 }) => { const w = CARPET.x[1] - CARPET.x[0]; return <group rotation={[turn, 0, 0]}><mesh rotation={[0, 0, UP]} castShadow><cylinderGeometry args={[r, r, w - 2 * STRIPE, 48]} /><meshStandardMaterial color="#c21c27" roughness={0.95} /></mesh>{[-1, 1].map((s) => <group key={s} position={[s * (w / 2 - STRIPE / 2), 0, 0]}><mesh rotation={[0, 0, UP]} castShadow><cylinderGeometry args={[r * 1.004, r * 1.004, STRIPE, 48]} /><meshStandardMaterial color="#f0b83a" roughness={0.9} /></mesh><Tube pts={Array.from({ length: 40 }, (_, i): P3 => { const a = i * 0.42, q = r * 0.95 * (1 - i / 42); return [s * (STRIPE / 2 + 0.002), Math.cos(a) * q, Math.sin(a) * q]; })} r={0.006} color="#7d1219" rough={0.9} seg={160} /></group>)}</group>; };
const Carpet: React.FC<{ t: number }> = ({ t }) => {
  const z = rollZ(t), fold = foldBy(t), lift = foldUp(t), on = carpetOn(t), done = t >= ROLL1, rr = 0.05 + 0.17 * Math.sqrt(1 - span(t, ROLL0, ROLL1) * 0.95);
  const g = useMemo(() => on && z > CARPET.back + 0.03 ? carpetStrip(z, fold, lift) : null, [on, z, fold, lift]);
  if (!on) return t > LUG0 - 0.3 ? <group position={lugAt(t)} rotation={[0, 0.12, 0.05]} scale={[0.62, 1, 1]}><RollShape r={0.15} /></group> : null;
  return <>{g && <mesh geometry={g} castShadow receiveShadow><meshStandardMaterial vertexColors roughness={0.95} side={THREE.DoubleSide} /></mesh>}{!done && <group position={[(CARPET.x[0] + CARPET.x[1]) / 2, rr + 0.01, z]}><RollShape r={rr} turn={(z - CARPET.back) / rr} /></group>}</>;
};

// ================= hands: the torch, the plan roll, the phones, the clipboard =================
const along = (a: P3, b: P3) => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize());
const Torch: React.FC<{ t: number }> = ({ t }) => {
  if (!torchOn(t)) return null;
  const sway = 0.12 * Math.sin((t - T.senter) * 1.7), end: P3 = [BEAM_TO[0] + sway, BEAM_TO[1], BEAM_TO[2]], q = along(TORCH_AT, end), k = sm(span(t, T.senter - 0.1, T.senter + 0.15));
  return <><group position={TORCH_AT} quaternion={q}><Lathe profile={[[0, -0.13], [0.024, -0.13], [0.026, -0.1], [0.024, 0.05], [0.042, 0.09], [0.044, 0.13], [0.036, 0.13], [0, 0.11]]} color="#23262e" rough={0.35} metal={0.5} /><Lathe profile={[[0.0255, -0.03], [0.029, -0.025], [0.029, 0.01], [0.0255, 0.015]]} color="#f2b52c" rough={0.4} /><Lathe profile={[[0, 0.125], [0.035, 0.128], [0.035, 0.133], [0, 0.133]]} color="#fff6c8" rough={0.2} /></group>
    {k > 0 && <>{t < T.tuh - 0.08 && <Beam from={TORCH_AT} to={end} r0={0.035} r1={0.09} color="#fff0a8" strength={0.3 * k} />}<LightPool p={[end[0], 0.012, end[2]]} r={0.3} color="#ffe07a" strength={0.3 * k} stretch={0.6} /><LightPool p={[end[0], -GROOVE_H + 0.0045, end[2]]} r={0.34} color="#ffc94a" strength={0.95 * k} stretch={0.085} /><Glow p={[TORCH_AT[0] + 0.07, TORCH_AT[1] - 0.09, TORCH_AT[2]]} r={0.07} strength={0.45 * k} /></>}</>;
};
const PlanRoll: React.FC<{ t: number }> = ({ t }) => { const p = PLAN(t); return p && <group position={p} rotation={[0.1, 0.2, UP - 0.25]}><Lathe profile={[[0, -0.24], [0.04, -0.24], [0.043, -0.22], [0.042, 0.22], [0.04, 0.24], [0.02, 0.24], [0.02, 0.2], [0, 0.2]]} color="#f6f1e0" rough={0.7} /><Lathe profile={[[0.043, -0.03], [0.048, -0.03], [0.048, 0.03], [0.043, 0.03]]} color="#d8342c" rough={0.6} /></group>; };
const Phone: React.FC<{ p: P3; t: number; flash: number }> = ({ p, t, flash }) => <group position={p}><Bevel size={[0.2, 0.11, 0.018]} r={0.008} color="#23262e" /><Lathe profile={[[0, 0], [0.018, 0], [0.018, 0.006], [0, 0.008]]} pos={[0.06, 0.02, 0.01]} rot={[UP, 0, 0]} color="#6f8296" metal={0.6} rough={0.2} />{t > flash && t < flash + 0.16 && <Glow p={[0.06, 0.03, 0.05]} r={0.4} color="#ffffff" strength={1} />}</group>;
const Clipboard: React.FC<{ t: number }> = ({ t }) => t > T.pengawas - 0.5 ? null : <group position={[3.24, 0.78, 2.74]} rotation={[-0.45, 0, 0.05]}><Bevel size={[0.27, 0.36, 0.014]} r={0.006} color="#8a5a34" /><mesh position={[0, -0.012, 0.0095]}><planeGeometry args={[0.23, 0.29]} /><meshStandardMaterial color="#fbf8ee" /></mesh>{[0.07, 0.03, -0.01, -0.05, -0.09].map((y, i) => <mesh key={y} position={[-0.01 * (i % 2), y, 0.011]}><planeGeometry args={[0.17 - 0.03 * (i % 3), 0.01]} /><meshStandardMaterial color="#6b7890" /></mesh>)}<Bevel size={[0.1, 0.035, 0.022]} r={0.008} pos={[0, 0.165, 0.012]} color="#c9ced6" metal={0.7} rough={0.3} /></group>;

// ================= the street =================
const Cone: React.FC<{ p: P3; tip?: number }> = ({ p, tip = 0 }) => <group position={p} rotation={[0, 0, tip]}><Craft id="cone" kind="paint" parts={() => craft([box(0.36, 0.04, 0.36, [0, 0.02, 0], "#e8541c", "paint", [0, 0, 0], { r: 0.015 }), drum(0.1, 0.14, 0.18, [0, 0.13, 0], "#f0641f"), drum(0.075, 0.1, 0.12, [0, 0.28, 0], "#f7f3e8"), drum(0.035, 0.075, 0.2, [0, 0.44, 0], "#f0641f")], 21)} /></group>;
const Sacks: React.FC<{ p: P3; rot?: number }> = ({ p, rot = 0 }) => <group position={p} rotation={[0, rot, 0]}>{[[-0.28, 0.1, 0], [0.3, 0.1, 0.03], [0, 0.28, 0], [-0.26, 0.1, 0.42], [0.3, 0.1, 0.44]].map(([x, y, z], i) => <group key={i}><Blob size={[0.56, 0.2, 0.36]} lumpy={0.07} seed={i + 5} pos={[x, y, z]} rot={[0, 0.1 * (i - 2), 0]} color={i % 2 ? "#d8c9a4" : "#cdbc94"} rough={0.9} /><Bevel size={[0.26, 0.012, 0.2]} r={0.005} pos={[x, y + 0.093, z]} rot={[0, 0.1 * (i - 2), 0]} color="#c8372d" rough={0.8} /></group>)}</group>;
const Rebar: React.FC<{ p: P3; rot?: number }> = ({ p, rot = 0 }) => <group position={p} rotation={[0, rot, 0]}><Craft id="rebar" kind="metal" parts={() => craft([...Array.from({ length: 12 }, (_, i) => bar([-1, 0.12 + 0.035 * Math.floor(i / 5), -0.12 + (i % 5) * 0.055], [1 + 0.1 * rnd(i), 0.12 + 0.035 * Math.floor(i / 5), -0.12 + (i % 5) * 0.055 + 0.02 * (rnd(i + 5) - 0.5)], 0.024, i % 3 ? "#9a5a3a" : "#7c4a34", "metal")), box(0.1, 0.1, 0.5, [-0.7, 0.05, 0], "#a97842", "wood"), box(0.1, 0.1, 0.5, [0.7, 0.05, 0], "#a97842", "wood")], 23)} /></group>;
const Board: React.FC = () => <group position={BOARD}><Craft id="papan-proyek" kind="paint" parts={() => craft([bar([-0.48, 0, 0], [-0.48, 1.62, 0], 0.07, "#8a5a34", "wood"), bar([0.48, 0, 0], [0.48, 1.62, 0], 0.07, "#8a5a34", "wood"), box(SIGN.w + 0.08, SIGN.h + 0.08, 0.05, [0, SIGN.y, 0.01], "#1f4f7f"), bar([-0.48, 0.05, -0.02], [0.48, 0.6, -0.02], 0.045, "#a97842", "wood")], 25)} />
  <Letters text="PROYEK" size={[SIGN.w, SIGN.h * 0.42]} at={[0, SIGN.y + SIGN.h * 0.29, 0.042]} bg="#f2b52c" ink="#1d2a3a" /><Letters text="JALAN PASAR" size={[SIGN.w, SIGN.h * 0.56]} at={[0, SIGN.y - SIGN.h * 0.21, 0.042]} bg="#f7f3e8" ink="#1f4f7f" /></group>;
const Cart: React.FC<{ t: number }> = ({ t }) => <group position={[-4.28, 0, -1.36]}><Craft id="gerobak-cilok" kind="paint" parts={() => craft([box(0.62, 0.42, 0.46, [0, 0.52, 0], "#2fae8a", "paint", [0, 0, 0], { r: 0.03 }), box(0.68, 0.05, 0.52, [0, 0.75, 0], "#f7efd8"), box(0.5, 0.2, 0.02, [0, 0.54, 0.24], "#f4c53a"), ...[-0.29, 0.29].flatMap((x) => [-0.2, 0.2].map((z) => bar([x, 0.75, z], [x, 1.5, z], 0.028, "#8a5a34", "wood"))), ...Array.from({ length: 6 }, (_, i) => box(0.14, 0.03, 0.66, [-0.35 + i * 0.14, 1.53 - 0.012 * Math.abs(i - 2.5), 0], i % 2 ? "#f7efd8" : "#e2533a")), drum(0.17, 0.17, 0.05, [-0.22, 0.17, 0.25], "#2a2b32", [UP, 0, 0]), drum(0.17, 0.17, 0.05, [0.22, 0.17, 0.25], "#2a2b32", [UP, 0, 0])], 27)} /><Lathe profile={[[0, 0], [0.13, 0], [0.16, 0.05], [0.16, 0.16], [0.17, 0.17], [0.15, 0.17], [0.14, 0.06], [0, 0.05]]} pos={[0.1, 0.78, 0.02]} color="#c9ced6" metal={0.8} rough={0.25} />{[0, 1, 2, 3, 4].map((i) => <Blob key={i} size={[0.075, 0.07, 0.075]} lumpy={0.05} seg={32} seed={i} pos={[0.1 + 0.07 * Math.cos(i * 1.3), 0.94, 0.02 + 0.07 * Math.sin(i * 1.3)]} color="#efe2c4" />)}<Steam p={[0.1, 0.96, 0.02]} t={t} n={6} h={0.6} /></group>;
const Bench: React.FC = () => <Craft id="bangku-kakek" kind="wood" pos={[-4.25, 0, -6.42]} parts={() => craft([box(0.8, 0.05, 0.3, [0, 0.38, 0], "#b57a43", "wood"), ...[-0.32, 0.32].map((x) => box(0.07, 0.36, 0.26, [x, 0.18, 0], "#8a5a34", "wood"))], 29)} />;
/** a young street tree in a square of soil: a bent trunk and leaf clumps that sway */
const Tree: React.FC<{ p: P3; t: number; seed: number }> = ({ p, t, seed }) => <group position={p}><Craft id="pohon-batang" kind="bark" parts={() => craft([bar([0, 0, 0], [0.05, 1.0, 0.02], 0.13, "#8a6242", "bark"), bar([0.05, 0.95, 0.02], [-0.03, 1.9, 0], 0.1, "#8a6242", "bark"), bar([0.02, 1.5, 0], [0.4, 2.0, 0.12], 0.06, "#8a6242", "bark"), bar([0.02, 1.6, 0], [-0.4, 2.1, -0.1], 0.06, "#8a6242", "bark"), box(0.8, 0.12, 0.8, [0, 0.04, 0], "#b7a88e", "stone")], 31)} />
  <Sway t={t} amp={1.6} period={4.2} phase={seed}>{[[0, 2.45, 0, 1.25], [0.5, 2.15, 0.12, 0.85], [-0.52, 2.2, -0.08, 0.9], [0.12, 2.85, -0.1, 0.85], [-0.1, 2.15, 0.4, 0.8]].map(([x, y, z, s], i) => <Blob key={i} size={[s, s * 0.78, s]} lumpy={0.24} seed={seed * 7 + i} pos={[x, y, z]} color={["#4f9a48", "#66b356", "#3f8842", "#7cc262", "#58a44c"][i]} rough={0.85} />)}</Sway></group>;
const WALLS = ["#17647c", "#b9532f", "#1f7470", "#c98a35", "#25597c", "#96404f"];
const Line: React.FC<{ at: P3; size: [number, number]; color?: string }> = ({ at, size, color = "#f1ead8" }) => <mesh position={at} rotation={[-UP, 0, 0]} receiveShadow><planeGeometry args={size} /><meshStandardMaterial color={color} roughness={0.9} /></mesh>;
const City: React.FC<{ t: number }> = ({ t }) => <>
  <PaintedSky t={t} land={false} />
  <PaintedGround tones={["#8a5d44", "#9d6c4e", "#b07d5a"]} size={[220, 220]} at={[0, -SLAB_H - 0.005, 0]} fleck={0.15} />
  {/* the median: gravel, open as a trench in front of z 0.9 with a plank bridge */}
  <Craft id="median" kind="stone" parts={() => craft([box(0.68, 0.2, 14.6, [0, -0.12, -6.75], "#8f6f58", "stone", [0, 0, 0], { n: [5, 3, 60], wear: 0.25 }), ...Array.from({ length: 150 }, (_, i) => box(0.05 + 0.05 * rnd(i), 0.04, 0.05 + 0.04 * rnd(i + 5), [(rnd(i + 9) - 0.5) * 0.6, -0.012, -13.8 + 14.2 * rnd(i + 14)], ["#a58a74", "#7d6656", "#937662"][i % 3], "stone", [rnd(i) * 3, rnd(i + 2) * 3, 0], { n: [3, 3, 3] }))], 33)} />
  <Craft id="titian" kind="wood" parts={() => craft([0, 1, 2].map((i) => box(1.0, 0.024, 0.19, [0.01 * i, 0.004, 0.3 + i * 0.2], ["#c98f55", "#b57a43", "#d29c62"][i], "wood", [0, 0.02 * (i - 1), 0])), 34)} />
  {/* pavements and kerbs */}
  {[-1, 1].map((s) => <group key={s}><PaintedGround tones={["#b06f52", "#c07e5e", "#cf8f6c"]} size={[1.75, 20.6]} at={[s * 3.98, 0.0, -6.7]} fleck={0.1} /><mesh position={[s * 3.98, -0.13, -6.7]} receiveShadow><boxGeometry args={[1.75, 0.24, 20.6]} /><meshStandardMaterial color="#a99a86" roughness={0.95} /></mesh><Curb x={s * 3.16} z={[-16.8, 3.5]} /></group>)}
  {/* the cross street with its traffic, the block behind it, the towers */}
  <PaintedGround tones={["#5d6270", "#6d7280", "#7f8390"]} size={[90, 6.4]} at={[0, -0.1, -20.3]} fleck={0.4} />
  {Array.from({ length: 20 }, (_, i) => <Line key={i} at={[-38 + i * 4, -0.09, -20.3]} size={[2, 0.16]} />)}
  <mesh position={[0, -0.2, -20.3]}><boxGeometry args={[90, 0.18, 6.4]} /><meshStandardMaterial color="#5d6270" /></mesh>
  {MOVERS.map((m) => { const [x, z] = m.at(t), right = z < -20.5; return m.kind === "angkot" ? <Angkot key={m.id} p={[x, -0.1, z]} rot={right ? UP : -UP} color={["#2f86c9", "#3fa56a", "#e0543a"][m.look]} route={["07", "12", "21"][m.look]} /> : <group key={m.id}><Bike p={[x, -0.1, z]} rot={right ? Math.PI : 0} col={["#d8342c", "#2f6fb0", "#e2a52e"][m.look]} /></group>; })}
  {[-19.5, -14.9, -10.3, -5.7, -1.1, 3.5, 8.1, 12.7, 17.3].map((x, i) => <Ruko key={x} p={[x, -0.1, -27.6]} w={4.4} floors={2} sign={["SEPATU", "MARTABAK", "OPTIK", "BUKU", "JAMU", "HELM", "SATE", "KAIN", "TELUR"][i]} signBg={["#2f6fb0", "#c8372d", "#8a4a7a", "#2f9a5a", "#7a4a2c"][i % 5]} wall={WALLS[(i + 2) % 6]} awning={i % 2 ? ["#2f8f6a", "#f6efe0"] : ["#e2a52e", "#f6efe0"]} open={i % 3 !== 1} seed={31 + i} />)}
  {RUKO_L.map((z, i) => <Ruko key={z} p={[-7.75, 0, z]} rot={UP} w={4.2} floors={[3, 2, 2, 3][i]} sign={["WARUNG KOPI", "CUKUR", "ES CAMPUR", "SERVIS HP"][i]} signBg={["#7a4a2c", "#2f6fb0", "#c8372d", "#2f9a5a"][i]} wall={WALLS[i]} awning={i % 2 ? ["#e2a52e", "#f6efe0"] : ["#3f8f6a", "#f6efe0"]} open={i !== 1} seed={11 + i} />)}
  {RUKO_R.map((z, i) => <Ruko key={z} p={[7.75, 0, z]} rot={-UP} w={4.2} floors={2 + i} sign={["TOKO CAT", "ROTI"][i]} signBg={["#2f6fb0", "#8a4a7a"][i]} wall={WALLS[4 + i]} seed={21 + i} />)}
  <Tower p={[3.5, 0, -64]} size={[11, 17, 12]} glass="#5f8fc0" band="#8fb2d8" seed={1} /><Tower p={[-10, 0, -58]} size={[10, 21, 11]} glass="#5a88b8" band="#86a9d0" seed={2} /><Tower p={[17, 0, -62]} size={[12, 24, 12]} glass="#5f8fc0" band="#8fb2d8" seed={3} /><Tower p={[-3, 0, -92]} size={[11, 26, 12]} glass="#6f9ccc" band="#98b8dc" seed={4} />
  <TiangListrik p={[-3.35, 0, -4.4]} span={11} /><TiangListrik p={[-3.35, 0, -15.4]} span={11} /><Tree p={[3.7, 0, -14.4]} t={t} seed={3} /><Tree p={[-4.3, 0, -10.9]} t={t} seed={5} /><Tree p={[7.6, -0.2, -3.2]} t={t} seed={8} /><Tree p={[9.6, -0.2, -1.0]} t={t} seed={12} />
  {/* the right side's fence round the site, the yard in front with the materials */}
  {Array.from({ length: 9 }, (_, i) => <Craft key={i} id={`pagar-${i % 3}`} kind="metal" pos={[6.3, -0.2, 3.6 - i * 0.98]} rot={[0, UP, 0]} parts={() => craft([...Array.from({ length: 8 }, (_, k) => box(0.12, 1.5, 0.03, [-0.43 + k * 0.122, 0.78, (k % 2) * 0.03], ["#4f9ac0", "#5aa6cc", "#478fb4"][i % 3], "metal")), bar([-0.49, 0.4, -0.03], [0.49, 0.4, -0.03], 0.05, "#8a5a34", "wood"), bar([-0.49, 1.2, -0.03], [0.49, 1.2, -0.03], 0.05, "#8a5a34", "wood")], 41 + i)} />)}
  <Sacks p={[-4.4, -SLAB_H, 4.6]} rot={0.4} /><Rebar p={[4.6, -SLAB_H, 4.9]} rot={0.5} /><Barrier p={[-3.75, -SLAB_H, 4.2]} rot={0.25} w={1.3} /><Barrier p={[1.9, -SLAB_H, -15.4]} w={1.5} /><Barrier p={[-1.7, -SLAB_H, -15.4]} w={1.5} /><Cone p={[-3.3, 0, 3.15]} /><Cone p={[3.3, 0, 0.9]} /><Cone p={[0, -0.02, -1.6]} /><Cone p={[0, -0.02, -5.2]} /><Cone p={[0, -0.02, -9.4]} />
  <Bike p={[-4.2, 0, -3.35]} rot={0.35} col="#7a3fc0" /><Board /><Cart t={t} /><Bench />
  {/* pebbles in the trench and in front, a ruler against the sawn edge (a third of it red) */}
  <Craft id="kerikil" kind="stone" parts={() => craft(Array.from({ length: 120 }, (_, i) => { const front = i > 34; return box(0.05 + 0.07 * rnd(i), 0.045, 0.05 + 0.05 * rnd(i + 5), front ? [-5 + 10 * rnd(i + 9), -SLAB_H + 0.012, 4.0 + 3.6 * rnd(i + 14)] : [(rnd(i + 9) - 0.5) * 0.5, -SLAB_H + 0.012, 2.0 + 1.7 * rnd(i + 14)], ["#d8cbb0", "#8f8474", "#b3a48a"][i % 3], "stone", [rnd(i) * 3, rnd(i + 2) * 3, 0], { n: [4, 4, 4] }); }), 51)} />
  {t > T.dalam - 0.4 && t < T.mulus && <Craft id="mistar" kind="paint" pos={[-0.338, -SLAB_H, 1.08]} parts={() => craft([box(0.012, SLAB_H * 2 / 3, 0.07, [0, SLAB_H / 3, 0], "#f7f3e8"), box(0.012, SLAB_H / 3, 0.07, [0, SLAB_H * 5 / 6, 0], "#e8483a"), ...Array.from({ length: 13 }, (_, i) => box(0.005, 0.004, i % 4 ? 0.022 : 0.05, [0.008, (i / 12) * SLAB_H, 0.034 - (i % 4 ? 0.011 : 0.025)], "#22222a"))], 52)} />}
  <Dust box={[[-4, 0.2, -5], [4, 2.6, 1]]} t={t} n={34} />
</>;
const at = (name: string, t: number) => cast.place(name, t);
export const World: React.FC<{ t: number }> = ({ t }) => {
  const shoot = t > T.warga - 0.2 && t < T.dua, f1 = at("foto1", t), f2 = at("foto2", t);
  return <>
    <City t={t} /><DirgaSlab t={t} /><KoharSlab t={t} /><HiddenCracks t={t} /><Saw t={t} />
    {t < T.mulus && <><Truck t={t} /><LongFloat t={t} /></>}
    <Carpet t={t} /><Torch t={t} /><PlanRoll t={t} /><Clipboard t={t} />
    {shoot && <><Phone p={[f1[0] - 0.04, 1.0, f1[1] + 0.32]} t={t} flash={T.warga + 0.55} /><Phone p={[f2[0], 0.86, f2[1] + 0.32]} t={t} flash={T.warga + 0.95} /></>}
  </>;
};
