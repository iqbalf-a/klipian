/* B119 (ian 2026-12-06: "Ya, kerjakan poin 4"): people stand AMONG things, the RicksClips3000 way: tall grass round the shins, gravel, soil clods by a hole,
   broken chunks on cracked asphalt, dry leaves under a tree. A scene's `underfoot` grows small things on the ground where its people stand (held 1 s or more:
   the full patch) and pass (a walk: a sparse one), in a ring round the feet, so from any camera some of it is in front of the feet and some behind (the cards
   are drawn after the world with its depth, so a blade or a stone nearer the camera covers a foot). Everything is made in code (B105): instanced blades,
   pebbles, clods, chunks and leaves, lit by the scene's sun. The card shade (B118) ignores them.

     underfoot: "grass"                                           every person's spots get tall grass (a person's spots: where they stand and walk)
     underfoot: [{ kind: "soil", who: ["ani"], at: [[0.5, -4.9]] }, { kind: "gravel" }]   per person (`who`; default everyone, none when only `at` is given) and at extra points (a hole, a chair) */
import * as THREE from "three";
import { V, rnd } from "./core.ts";
import type { Cast } from "./act.ts";

export type FootKind = "grass" | "gravel" | "soil" | "rubble" | "leaves";
export type FootPatch = { kind: FootKind; who?: string[]; at?: [number, number][] };
export type Underfoot = FootKind | FootPatch[];

/** a per-vertex shade in a "color" attribute (multiplied with the instance colour): darker at a blade's root, a stone's underside */
export const withShade = (g: THREE.BufferGeometry, shade: (x: number, y: number, z: number) => number) => {
  const p = g.attributes.position, c: number[] = [];
  for (let i = 0; i < p.count; i++) { const s = shade(p.getX(i), p.getY(i), p.getZ(i)); c.push(s, s, s); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); return g;
};
/** a grass blade 1 high: a tapered strip bent forward, normals up so it is lit like the ground it grows from (B117 b) */
export const BLADE = (() => {
  const seg = 4, pos: number[] = [], idx: number[] = [];
  for (let i = 0; i <= seg; i++) { const v = i / seg, w = 0.5 * (1 - v) ** 0.7, z = 0.35 * v * v; pos.push(-w, v, z, w, v, z); }
  for (let i = 0; i < seg; i++) { const a = 2 * i; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  g.setAttribute("normal", new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  return withShade(g, (_x, y) => 0.4 + 0.6 * y);
})();
const PEBBLE = withShade(new THREE.IcosahedronGeometry(1, 0), (_x, y) => 0.7 + 0.3 * y);
const CLOD = withShade(new THREE.DodecahedronGeometry(1, 0), (_x, y) => 0.65 + 0.35 * y);
/** a broken chunk: a box whose corners are pulled about (each corner by its own sign pattern, so the faces stay closed) */
const CHUNK = (() => {
  const g = new THREE.BoxGeometry(1, 1, 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = (p.getX(i) > 0 ? 1 : 0) + (p.getY(i) > 0 ? 2 : 0) + (p.getZ(i) > 0 ? 4 : 0); p.setXYZ(i, p.getX(i) * (0.7 + 0.6 * rnd(k * 3 + 1)), p.getY(i) * (0.6 + 0.7 * rnd(k * 3 + 2)), p.getZ(i) * (0.7 + 0.6 * rnd(k * 3 + 3))); }
  g.computeVertexNormals(); return withShade(g, (_x, y) => 0.72 + 0.28 * (y + 0.5));
})();
/** a patch of dug earth 1 m across: a flat, uneven blob, darker in the middle */
const DIRT = (() => { const s = new THREE.Shape(); for (let i = 0; i <= 16; i++) { const a = (i / 16) * 6.283, r = 0.5 * (0.75 + 0.25 * rnd(i % 16 + 40)); if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r); else s.moveTo(r, 0); } const g = new THREE.ShapeGeometry(s, 2); g.rotateX(-Math.PI / 2); return withShade(g, (x, _y, z) => 0.8 + 0.4 * Math.hypot(x, z)); })();
const LEAF = (() => { const s = new THREE.Shape(); s.moveTo(0, -0.5); s.quadraticCurveTo(0.42, -0.1, 0, 0.5); s.quadraticCurveTo(-0.42, -0.1, 0, -0.5); const g = new THREE.ShapeGeometry(s, 4); g.rotateX(-Math.PI / 2); return withShade(g, () => 1); })();

const cols = (hs: string[]) => hs.map((h) => new THREE.Color(h));
const GREENS = cols(["#86c23c", "#9bd14a", "#72b032", "#acd95e", "#679f2b", "#b8d86a"]);
const STONES = cols(["#a7a399", "#8d8a83", "#bdb6a8", "#77746e", "#9c9384", "#c8c2b5"]);
const EARTH = cols(["#6f4c33", "#5a3c27", "#8a6243", "#4a3221", "#7b5a3e"]);
const CONCRETE = cols(["#8e8f8c", "#6b6c69", "#a5a39b", "#3b3c3e", "#56575a"]);
const DRY = cols(["#b5652b", "#d18b3a", "#8c4a22", "#c9a13f", "#7a5a2a", "#a8742f"]);

export type Batch = { geo: THREE.BufferGeometry; mats: THREE.Matrix4[]; cols: THREE.Color[]; shadow: boolean; flat: boolean; rough: number };
export type Spot = { x: number; z: number; rest: boolean };

/** where the people stand (a cell of 0.35 m held 1 s or more: rest) or pass (a walk), the cast sampled every 0.25 s */
export function footSpots(cast: Cast, seconds: number, who?: string[]): Spot[] {
  const cells = new Map<string, { x: number; z: number; n: number }>();
  for (const m of cast.members) {
    if (who && !who.includes(m.name)) continue;
    for (let t = 0; t <= seconds + 1e-9; t += 0.25) {
      const [x, z] = cast.place(m.name, t), k = `${Math.round(x / 0.35)},${Math.round(z / 0.35)}`, c = cells.get(k);
      if (c) c.n++; else cells.set(k, { x, z, n: 1 });
    }
  }
  return [...cells.values()].map((c) => ({ x: c.x, z: c.z, rest: c.n >= 4 }));
}

/** the pieces of every patch round every spot: a ring from r0 to r1 m round the feet, denser near them; a passing spot gets about a third */
export function scatter(patches: { kind: FootKind; spots: Spot[] }[]): Batch[] {
  const B = new Map<string, Batch>(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const batch = (key: string, geo: THREE.BufferGeometry, shadow: boolean, flat: boolean, rough: number) => B.get(key) ?? (B.set(key, { geo, mats: [], cols: [], shadow, flat, rough }), B.get(key)!);
  let j = 7;
  // denser near the feet: a thing 2 to 6 cm tall covers a shoe only within about 0.2 m in front of it (the camera looks down over it)
  const ring = (r0: number, r1: number, x: number, z: number) => { const r = r0 + (r1 - r0) * rnd(j++) ** 1.3, a = rnd(j++) * 6.283; return [x + Math.cos(a) * r, z + Math.sin(a) * r]; };
  const pick = (cs: THREE.Color[]) => cs[Math.floor(rnd(j++) * cs.length)].clone().multiplyScalar(0.88 + 0.24 * rnd(j++));
  const put = (b: Batch, x: number, y: number, z: number, rx: number, ry: number, rz: number, s: THREE.Vector3, c: THREE.Color) => { q.setFromEuler(e.set(rx, ry, rz)); m.compose(V(x, y, z), q, s); b.mats.push(m.clone()); b.cols.push(c); };
  const tufts = (n: number, x0: number, z0: number, h: [number, number], blades: number, r: [number, number]) => {
    const b = batch("blade", BLADE, false, false, 0.85);
    for (let i = 0; i < n; i++) { const [cx, cz] = ring(r[0], r[1], x0, z0), tall = h[0] + (h[1] - h[0]) * rnd(j++);
      for (let k = 0; k < blades; k++) { const rr = 0.07 * Math.sqrt(rnd(j++)), a = rnd(j++) * 6.283, hh = tall * (1 - 0.45 * rr / 0.07) * (0.8 + 0.4 * rnd(j++)); put(b, cx + Math.cos(a) * rr, 0, cz + Math.sin(a) * rr, (rnd(j++) - 0.5) * 0.6, rnd(j++) * 6.283, (rnd(j++) - 0.5) * 0.6, V(0.013, hh, hh), pick(GREENS)); } }
  };
  for (const { kind, spots } of patches) for (const s of spots) {
    const k = s.rest ? 1 : 0.35, N = (n: number) => Math.round(n * k);
    if (kind === "grass") tufts(N(10), s.x, s.z, [0.2, 0.42], 14, [0.1, 0.6]);   // tall grass round the shins
    if (kind === "gravel") {
      const b = batch("pebble", PEBBLE, true, true, 0.9);
      for (let i = 0; i < N(70); i++) { const [x, z] = ring(0.05, 0.7, s.x, s.z), d = 0.012 + 0.024 * rnd(j++) ** 2, f = 0.5 + 0.3 * rnd(j++); put(b, x, d * f * 0.45, z, rnd(j++), rnd(j++) * 6.283, rnd(j++), V(d * (0.9 + 0.3 * rnd(j++)), d * f, d), pick(STONES)); }
      tufts(N(3), s.x, s.z, [0.08, 0.16], 7, [0.3, 0.7]);   // a few weeds through the gravel
    }
    if (kind === "soil") {
      if (s.rest) put(batch("dirt", DIRT, false, false, 1), s.x, 0.006, s.z, 0, rnd(j++) * 6.283, 0, V(0.42 + 0.2 * rnd(j++), 1, 0.36 + 0.16 * rnd(j++)), pick(EARTH));   // the dug earth under the clods
      const b = batch("clod", CLOD, true, true, 1);
      for (let i = 0; i < N(45); i++) { const [x, z] = ring(0.06, 0.65, s.x, s.z), d = 0.012 + 0.045 * rnd(j++) ** 2; put(b, x, d * 0.25, z, rnd(j++), rnd(j++) * 6.283, rnd(j++), V(d, d * 0.55, d * (0.8 + 0.4 * rnd(j++))), pick(EARTH)); }
      for (let i = 0; i < N(30); i++) { const [x, z] = ring(0.04, 0.5, s.x, s.z), d = 0.005 + 0.007 * rnd(j++); put(b, x, d * 0.3, z, 0, rnd(j++) * 6.283, 0, V(d, d * 0.6, d), pick(EARTH)); }
    }
    if (kind === "rubble") {
      const b = batch("chunk", CHUNK, true, true, 0.95), d2 = batch("pebble", PEBBLE, true, true, 0.9);
      for (let i = 0; i < N(22); i++) { const [x, z] = ring(0.15, 0.75, s.x, s.z), d = 0.025 + 0.1 * rnd(j++) ** 2.2; put(b, x, d * 0.3, z, (rnd(j++) - 0.5) * 0.8, rnd(j++) * 6.283, (rnd(j++) - 0.5) * 0.8, V(d * (1 + rnd(j++)), d * (0.4 + 0.4 * rnd(j++)), d * (0.8 + 0.6 * rnd(j++))), pick(CONCRETE)); }
      for (let i = 0; i < N(40); i++) { const [x, z] = ring(0.05, 0.7, s.x, s.z), d = 0.006 + 0.01 * rnd(j++); put(d2, x, d * 0.3, z, rnd(j++), rnd(j++) * 6.283, rnd(j++), V(d, d * 0.6, d), pick(CONCRETE)); }
    }
    if (kind === "leaves") {
      const b = batch("leaf", LEAF, false, false, 0.8);
      for (let i = 0; i < N(50); i++) { const [x, z] = ring(0.05, 0.8, s.x, s.z), d = 0.05 + 0.045 * rnd(j++); put(b, x, 0.004 + 0.012 * rnd(j++), z, (rnd(j++) - 0.5) * 0.6, rnd(j++) * 6.283, (rnd(j++) - 0.5) * 0.6, V(d * 0.75, 1, d), pick(DRY)); }
    }
  }
  return [...B.values()];
}

/** every piece of a scene's underfoot (SceneDef.underfoot), batched by shape: RicksScene draws each batch as one instanced mesh */
export function underfootBatches(u: Underfoot, cast: Cast, seconds: number): Batch[] {
  const ps = typeof u === "string" ? [{ kind: u } as FootPatch] : u;
  return scatter(ps.map((p) => ({ kind: p.kind, spots: [...(p.at && !p.who ? [] : footSpots(cast, seconds, p.who)), ...(p.at ?? []).map(([x, z]) => ({ x, z, rest: true }))] })));
}
