// A living city round a Soft 3D set (DESIGN-blocky.md 14 p): blocks of simple buildings on a street grid out to the skyline, with pavements, crossings, street lamps, trees,
// parked and moving vehicles, food carts and passers-by. All instanced, so hundreds of things are a few dozen draw calls. The set itself keeps its own ground inside `clear`.
// `lifeLayout` is pure (tested in tests/blockyCityLife.test.ts); `createCityLife` draws it. Every position comes from t, so any frame can be rendered alone.
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { createCity } from "./city.ts";
import { hash } from "./lowpoly.ts";
import { studUv } from "./outdoor.tsx";

export type Rect = [x0: number, x1: number, z0: number, z1: number];
export type LifeOpts = {
  /** the ground the city fills, in studs */ area: Rect;
  /** the set's own ground: no building, vehicle, pavement or passer-by comes in */ clear?: Rect[];
  /** a street crossing the grid is laid from, so its streets run on from the set's */ origin?: [number, number];
  seed?: number;
};
/** a block of 4 buildings by 2 rows, the street round it, and the pavement in front of the doors */
export const GRID = { x: 66, z: 42, road: 16, walk: 3.4 } as const;
const LOT = { w: 10.5, d: 8 };
export type Lot = { x: number; z: number; ry: number; proto: number };
export type Ride = { along: "x" | "z"; at: number; from: number; to: number; dir: 1 | -1; speed: number; kind: number; phase: number };
export const PROTOS = [{ floors: 3, seed: 3 }, { floors: 4, seed: 7 }, { floors: 3, seed: 10 }, { floors: 5, seed: 12 }, { floors: 3, seed: 5 }, { floors: 4, seed: 4 }, { floors: 8, seed: 1 }, { floors: 10, seed: 6 }] as const;

const hits = (a: Rect, b: Rect) => a[0] < b[1] && a[1] > b[0] && a[2] < b[3] && a[3] > b[2];
export function lifeLayout({ area, clear = [], origin = [0, 0], seed = 1 }: LifeOpts) {
  const free = (r: Rect) => r[0] >= area[0] && r[1] <= area[1] && r[2] >= area[2] && r[3] <= area[3] && !clear.some((c) => hits(r, c));
  const lots: Lot[] = [], blocks: Rect[] = [], roads: Rect[] = [], lamps: [number, number, number][] = [], trees: [number, number][] = [], parked: { x: number; z: number; ry: number; kind: number }[] = [], rides: Ride[] = [];
  const i0 = Math.floor((area[0] - origin[0]) / GRID.x), i1 = Math.ceil((area[1] - origin[0]) / GRID.x), j0 = Math.floor((area[2] - origin[1]) / GRID.z), j1 = Math.ceil((area[3] - origin[1]) / GRID.z), R = GRID.road / 2;
  for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
    const x = origin[0] + i * GRID.x, z = origin[1] + j * GRID.z, b: Rect = [x + R, x + GRID.x - R, z + R, z + GRID.z - R], mx = (b[0] + b[1]) / 2;
    if (free(b)) blocks.push(b);
    for (const r of [[x - R, x + R, z - R, z + R], [x + R, x + GRID.x - R, z - R, z + R], [x - R, x + R, z + R, z + GRID.z - R]] as Rect[]) if (free(r)) roads.push(r);
    for (let k = 0; k < 4; k++) for (const s of [-1, 1] as const) {
      const lx = mx + (k - 1.5) * LOT.w, lz = s > 0 ? b[3] - GRID.walk - LOT.d / 2 : b[2] + GRID.walk + LOT.d / 2, h = hash(i * 8 + k, j * 2 + s, seed);
      if (!free([lx - LOT.w / 2, lx + LOT.w / 2, lz - LOT.d / 2 - (s < 0 ? GRID.walk : 0), lz + LOT.d / 2 + (s > 0 ? GRID.walk : 0)])) continue;
      lots.push({ x: lx, z: lz, ry: s > 0 ? 0 : Math.PI, proto: h < 0.16 ? 6 + (((h * 100) | 0) % 2) : ((h * 997) | 0) % 6 });
    }
    for (const s of [-1, 1] as const) {
      const kz = s > 0 ? b[3] : b[2];
      for (let k = 0; k < 4; k++) { const lx = b[0] + 6 + k * 13; if (!free([lx - 1, lx + 1, kz - 1.4, kz + 1.4])) continue; if (k % 2) trees.push([lx, kz - s * 0.55]); else lamps.push([lx, kz - s * 0.5, s > 0 ? 0 : Math.PI]); }
      for (let k = 0; k < 5; k++) { const lx = b[0] + 4 + k * 10, h = hash(i * 5 + k, j * 2 + s, seed + 3); if (h < 0.45 && free([lx - 3.4, lx + 3.4, kz - 1, kz + 2.6 * s + 1])) parked.push({ x: lx, z: kz + s * 1.8, ry: s > 0 ? Math.PI / 2 : -Math.PI / 2, kind: h < 0.2 ? 0 : h < 0.36 ? 1 : 2 }); }
    }
  }
  // moving traffic keeps left (Indonesia: whoever drives to +x is on the -z side) on whole streets that stay clear of the set from end to end
  const lane = (along: "x" | "z", at: number, dir: 1 | -1, k: number) => {
    const [from, to] = along === "x" ? [area[0], area[1]] : [area[2], area[3]], r: Rect = along === "x" ? [from, to, at - 1.6, at + 1.6] : [at - 1.6, at + 1.6, from, to];
    if (!free(r)) return;
    const speed = 11 + 5 * hash(k, 4, seed), n = Math.max(1, Math.round((to - from) / 55));                  // one speed a lane: nobody drives through the one ahead
    for (let c = 0; c < n; c++) rides.push({ along, at, from, to, dir, speed, kind: hash(k, c, seed + 5) < 0.55 ? 0 : 1, phase: (c + 0.4 * hash(k, c, seed + 6)) / n });
  };
  for (let j = j0; j <= j1; j++) for (const s of [-1, 1] as const) lane("x", origin[1] + j * GRID.z + s * 2.1, s > 0 ? -1 : 1, j * 2 + s);
  return { lots, blocks, roads, lamps, trees, parked, rides };
}
/** where a passer-by is on the pavement round a block, and which way he faces */
export function strollAt(b: Rect, u: number): [x: number, z: number, ry: number] {
  const m = 1.7, w = b[1] - b[0] - 2 * m, d = b[3] - b[2] - 2 * m, L = 2 * (w + d); let s = ((u % L) + L) % L;
  if (s < w) return [b[0] + m + s, b[3] - m, Math.PI / 2]; s -= w; if (s < d) return [b[1] - m, b[3] - m - s, Math.PI]; s -= d;
  if (s < w) return [b[1] - m - s, b[2] + m, -Math.PI / 2]; return [b[0] + m, b[2] + m + s - w, 0];
}

export function createCityLife(city: ReturnType<typeof createCity>, o: LifeOpts & { people?: number }) {
  const L = lifeLayout(o), seed = o.seed ?? 1, root = new T.Group(), trash: { dispose(): void }[] = [], M = new T.Matrix4(), P = new T.Vector3(), Q = new T.Quaternion(), E = new T.Euler(), S = new T.Vector3(1, 1, 1), C = new T.Color();
  const at = (x: number, y: number, z: number, ry = 0, rx = 0) => new T.Matrix4().compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, 0, "YXZ")), S);
  const many = (geo: T.BufferGeometry, m: T.Material, n: number, shadow = true) => { const x = new T.InstancedMesh(geo, m, Math.max(1, n)); x.count = n; x.castShadow = shadow; x.receiveShadow = true; x.frustumCulled = false; root.add(x); trash.push(x); return x; };
  const own = <G extends T.BufferGeometry>(g: G) => { trash.push(g); return g; }, std = (p: T.MeshStandardMaterialParameters) => { const m = new T.MeshStandardMaterial(p); trash.push(m); return m; };
  const boxes = (list: [number, number, number, number, number, number, number?][]) => own(mergeGeometries(list.map(([w, h, d, x, y, z, r = 0.12]) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 3, h / 3, d / 3)).translate(x, y, z)))!);
  // the blocks: every building of one kind is one instanced mesh per material
  /** repeats a group's meshes (plain or instanced, as a tree's leaves) at each matrix */
  const repeat = (proto: T.Group, where: T.Matrix4[]) => {
    proto.updateMatrixWorld(true);
    proto.traverse((x) => {
      if (!(x instanceof T.Mesh)) return; const inner = x instanceof T.InstancedMesh ? x : null, n = inner?.count ?? 1, im = many(x.geometry, x.material as T.Material, where.length * n), K = new T.Matrix4();
      where.forEach((w, i) => { for (let k = 0; k < n; k++) { K.copy(w).multiply(x.matrixWorld); if (inner) { inner.getMatrixAt(k, M); K.multiply(M); if (inner.instanceColor) { inner.getColorAt(k, C); im.setColorAt(i * n + k, C); } } im.setMatrixAt(i * n + k, K); } });
    });
  };
  PROTOS.forEach((p, k) => { const w = L.lots.filter((l) => l.proto === k); if (w.length) repeat(city.building([0, 0, 0], 0, p.seed, { w: LOT.w - 0.5, d: LOT.d, floors: p.floors }), w.map((l) => at(l.x, 0.16, l.z, l.ry))); });
  repeat(city.tree([0, 0, 0], 1.05, seed + 2), L.trees.map(([x, z], i) => at(x, 0.1, z, i * 1.7)));
  // the ground: pavements with a kerb, asphalt, lane dashes
  const flat = (rects: Rect[], y: number, h: number, m: T.Material, uv: number) => { if (!rects.length) return; const x = new T.Mesh(own(mergeGeometries(rects.map(([a, b, c, d]) => { const g = new T.BoxGeometry(b - a, h, d - c), w = g.translate((a + b) / 2, y - h / 2, (c + d) / 2); return studUv(w, uv); }))!), m); x.receiveShadow = true; root.add(x); };
  flat(L.roads, 0.02, 0.1, city.solid("concrete", "#62656b"), 9); flat(L.blocks, 0.16, 0.3, city.solid("concrete", "#b7ab98"), 5);
  flat(L.roads.filter((r) => r[1] - r[0] > GRID.road + 1).flatMap(([a, b, c, d]) => Array.from({ length: Math.floor((b - a) / 6) }, (_, i): Rect => [a + 1.6 + i * 6, a + 4.4 + i * 6, (c + d) / 2 - 0.13, (c + d) / 2 + 0.13])), 0.05, 0.02, std({ color: "#e9e5d8", roughness: 0.85 }), 4);
  // street lamps, and the pool of light under each at night
  const post = own(mergeGeometries([new T.CylinderGeometry(0.1, 0.15, 7.6, 10).translate(0, 3.8, 0), new T.BoxGeometry(0.14, 0.14, 2.2).translate(0, 7.55, 1)])!), bulbM = std({ color: "#fff3d6", emissive: "#ffc56e", emissiveIntensity: 0 }), poolM = new T.MeshBasicMaterial({ color: "#ffb65c", transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, fog: false });
  poolM.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("void main() {", "varying vec2 q;\nvoid main() {\nq = position.xz;"); s.fragmentShader = s.fragmentShader.replace("void main() {", "varying vec2 q;\nvoid main() {").replace("#include <opaque_fragment>", "diffuseColor.a *= pow(1. - min(1., length(q)), 2.);\n#include <opaque_fragment>"); };
  trash.push(poolM); const posts = many(post, city.plain("#2f3a40", 0.5, 0.5), L.lamps.length), heads = many(own(new RoundedBoxGeometry(0.42, 0.16, 0.9, 2, 0.06)), bulbM, L.lamps.length, false), pools = many(own(new T.CircleGeometry(1, 28).rotateX(-Math.PI / 2)), poolM, L.lamps.length, false);
  L.lamps.forEach(([x, z, ry], i) => { const m = at(x, 0.16, z, ry); posts.setMatrixAt(i, m); heads.setMatrixAt(i, M.copy(m).multiply(at(0, 7.44, 1.9))); pools.setMatrixAt(i, M.copy(m).multiply(at(0, 0.06, 2)).scale(P.set(6.5, 1, 6.5))); });
  // vehicles, nose toward +z: 0 a minibus (angkot), 1 a motorbike with its rider, 2 a food cart; painted by instance colour, the rest dark or glass
  const wheel = (r: number, w: number, x: number, z: number) => new T.CylinderGeometry(r, r, w, 18).rotateZ(Math.PI / 2).translate(x, r, z), dark = city.plain("#1f2125", 0.6), pane = city.plain("#26343d", 0.12, 0.3), wood = city.plain("#9a7046", 0.85), paint = std({ roughness: 0.38 }), skin = std({ color: "#c98f68", roughness: 0.6 }), front = std({ color: "#fff6df", emissive: "#ffe2a0", emissiveIntensity: 0 });
  const KINDS: { parts: [T.BufferGeometry, T.Material][]; paints: string[] }[] = [
    { paints: ["#3f7fa8", "#3f8f6a", "#c8483a", "#d9b04a", "#e4e1d6"], parts: [[boxes([[3.4, 1.5, 7.4, 0, 1.5, 0, 0.3], [3.2, 1.5, 5.6, 0, 2.9, -0.6, 0.4]]), paint], [boxes([[3.26, 0.95, 4.7, 0, 2.95, -0.7, 0.05], [2.7, 0.95, 5.7, 0, 2.95, -0.6, 0.05]]), pane], [own(mergeGeometries([wheel(0.72, 0.5, 1.5, 2.3), wheel(0.72, 0.5, -1.5, 2.3), wheel(0.72, 0.5, 1.5, -2.3), wheel(0.72, 0.5, -1.5, -2.3)])!), dark], [boxes([[0.6, 0.36, 0.1, 1.2, 1.6, 3.7], [0.6, 0.36, 0.1, -1.2, 1.6, 3.7]]), front]] },
    { paints: ["#b9282a", "#2f5f9a", "#e07a24", "#3a3d44"], parts: [[boxes([[0.5, 0.7, 2.2, 0, 1.25, -0.2, 0.2], [0.56, 1.1, 0.3, 0, 1.5, 0.95, 0.12], [1.05, 1.2, 0.7, 0, 2.6, -0.45, 0.2], [0.34, 0.9, 0.36, 0.7, 2.6, -0.3], [0.34, 0.9, 0.36, -0.7, 2.6, -0.3]]), paint], [own(mergeGeometries([wheel(0.6, 0.26, 0, 1.35), wheel(0.6, 0.26, 0, -1.3)])!), dark], [boxes([[0.86, 0.82, 0.86, 0, 3.7, -0.4, 0.3], [0.4, 0.42, 1.2, 0.36, 1.75, 0.1], [0.4, 0.42, 1.2, -0.36, 1.75, 0.1]]), dark], [boxes([[0.6, 0.4, 0.1, 0, 3.6, 0.02], [0.3, 0.3, 0.9, 0.7, 2.25, 0.35], [0.3, 0.3, 0.9, -0.7, 2.25, 0.35]]), skin], [boxes([[0.36, 0.3, 0.1, 0, 2.05, 1.12]]), front]] },
    { paints: ["#c8483a", "#3f7f9a", "#d9a03a"], parts: [[boxes([[2, 0.16, 3.4, 0, 4.3, 0, 0.05], [2, 0.5, 0.08, 0, 4.05, 1.68, 0.03], [2, 0.5, 0.08, 0, 4.05, -1.68, 0.03]]), paint], [boxes([[1.7, 1.2, 3, 0, 1.6, 0], [0.1, 2.1, 0.1, 0.78, 3.2, 1.4], [0.1, 2.1, 0.1, -0.78, 3.2, 1.4], [0.1, 2.1, 0.1, 0.78, 3.2, -1.4], [0.1, 2.1, 0.1, -0.78, 3.2, -1.4]]), wood], [boxes([[1.3, 0.8, 1.9, 0, 2.6, 0.2, 0.05]]), pane], [own(mergeGeometries([wheel(0.6, 0.18, 0.95, 0), wheel(0.6, 0.18, -0.95, 0)])!), dark]] },
  ];
  const fleet = KINDS.map((k, kind) => { const park = L.parked.filter((p) => p.kind === kind), go = L.rides.filter((r) => r.kind === kind), ms = k.parts.map(([g, m]) => many(g, m, park.length + go.length)); park.forEach((p, i) => ms.forEach((x) => x.setMatrixAt(i, at(p.x, 0.02, p.z, p.ry)))); for (let i = 0; i < park.length + go.length; i++) ms[0].setColorAt(i, C.set(k.paints[(i * 2 + kind + ((hash(i, kind, seed) * 2) | 0)) % k.paints.length])); return { ms, park: park.length, go }; });
  // passers-by: the avatar's proportions in seven parts, for the middle and the far distance only (a named or near person is an Avatar15 with ink)
  const n = L.blocks.length ? o.people ?? L.blocks.length * 5 : 0, cloth = std({ roughness: 0.7 }), hairM = std({ roughness: 0.6 }), limb = own(new RoundedBoxGeometry(0.46, 1.25, 0.5, 2, 0.14).translate(0, -0.6, 0)), arm = own(new RoundedBoxGeometry(0.4, 1.15, 0.44, 2, 0.14).translate(0, -0.5, 0)), skins = std({ roughness: 0.6 });
  const body = { torso: many(own(new RoundedBoxGeometry(1.08, 1.2, 0.62, 2, 0.16)), cloth, n), leg: many(limb, cloth, n * 2), arm: many(arm, cloth, n * 2), head: many(own(new RoundedBoxGeometry(0.86, 0.86, 0.82, 3, 0.26)), skins, n), hair: many(own(new RoundedBoxGeometry(0.94, 0.42, 0.92, 3, 0.18)), hairM, n) };
  for (let i = 0; i < n; i++) {
    const pick = (l: string[], k: number) => C.set(l[(hash(i, k, seed) * l.length) | 0]); body.torso.setColorAt(i, pick(["#c8553d", "#3f7f9a", "#d9b04a", "#5f8f6c", "#e6dfd0", "#8a5f9a", "#3b4252"], 1)); for (const s of [0, 1]) body.arm.setColorAt(i * 2 + s, C);
    for (const s of [0, 1]) body.leg.setColorAt(i * 2 + s, pick(["#2b3040", "#5a4632", "#4a5a6a", "#8a7a5c"], 2)); body.head.setColorAt(i, pick(["#d9a07a", "#b9805a", "#e8b48c", "#a86f4c"], 3)); body.hair.setColorAt(i, pick(["#1d1a1c", "#2a1a12", "#4a2a1a", "#b8b3aa"], 4));
  }
  return {
    root,
    /** glows for the lens's `hide` */ soft: [pools] as T.Object3D[],
    /** `night` 0 to 1 lights the lamps and headlights; `awake` false empties the pavements and the roads (everybody asleep), parked vehicles stay */
    update(t: number, { night = 0, awake = true }: { night?: number; awake?: boolean } = {}) {
      bulbM.emissiveIntensity = 2.6 * night; poolM.opacity = 0.32 * night; pools.visible = night > 0; front.emissiveIntensity = awake ? 2.2 * night : 0;
      for (const f of fleet) { for (const x of f.ms) x.count = f.park + (awake ? f.go.length : 0); if (awake) f.go.forEach((r, i) => { const len = r.to - r.from, u = (((r.phase * len + r.speed * t) % len) + len) % len, s = r.dir > 0 ? r.from + u : r.to - u, m = r.along === "x" ? at(s, 0.02, r.at, (r.dir * Math.PI) / 2) : at(r.at, 0.02, s, r.dir > 0 ? 0 : Math.PI); f.ms.forEach((x) => x.setMatrixAt(f.park + i, m)); }); f.ms.forEach((x) => (x.instanceMatrix.needsUpdate = true)); }
      for (const x of Object.values(body)) x.visible = awake;
      if (awake) for (let i = 0; i < n; i++) {
        const speed = 2 + 1.1 * hash(i, 6, seed), back = i % 2 ? -1 : 1, d = 190 * hash(i, 5, seed) + speed * t, [x, z, ry] = strollAt(L.blocks[i % L.blocks.length], d * back), swing = 0.55 * Math.sin((d / 2.3) * Math.PI * 2), base = at(x, 0.16 + 0.05 * Math.abs(Math.cos((d / 2.3) * Math.PI * 2)), z, back > 0 ? ry : ry + Math.PI);
        body.torso.setMatrixAt(i, M.copy(base).multiply(at(0, 1.8, 0))); body.head.setMatrixAt(i, M.copy(base).multiply(at(0, 2.86, 0))); body.hair.setMatrixAt(i, M.copy(base).multiply(at(0, 3.18, -0.03)));
        for (const s of [0, 1]) { const k = s ? 1 : -1; body.leg.setMatrixAt(i * 2 + s, M.copy(base).multiply(at(k * 0.27, 1.25, 0, 0, k * swing))); body.arm.setMatrixAt(i * 2 + s, M.copy(base).multiply(at(k * 0.74, 2.3, 0, 0, -k * swing))); }
      }
      if (awake) for (const x of Object.values(body)) x.instanceMatrix.needsUpdate = true;
    },
    dispose() { root.removeFromParent(); trash.forEach((x) => x.dispose()); },
  };
}
