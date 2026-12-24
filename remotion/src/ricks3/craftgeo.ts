/* B184 hand-made objects, the geometry (the painted material and <Craft> are in craft.tsx): a thing is put together from PIECES (a stone, a board, a shingle, a stave), each
   its own bent, chipped shape with its own tint, light worn edges and dark gaps, instead of one perfect box with a picture of stones on it. All in code (B105).
     craft([{ geo: block(0.3, 0.2, 0.2), color: "#b9b4a6", kind: "stone", at: [x, y, z], rot: [..] }, ...]) -> one geometry; <Craft id parts={() => craft([...])} /> draws it.
   The fine strokes are painted by the shader in each piece's own space, so no seam repeats and a board's grain runs along the board. */
import * as THREE from "three";
import { mergeGeometries, mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { rnd } from "./rig.ts";

type P3 = [number, number, number];
const hash = (x: number, y: number, z: number) => { const h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return h - Math.floor(h); };
/** smooth value noise in space, 0..1 */
export const noise3 = (x: number, y: number, z: number) => {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), s = (v: number) => v * v * (3 - 2 * v), u = s(x - i), v = s(y - j), w = s(z - k), l = (a: number, b: number, t: number) => a + (b - a) * t;
  const c = (a: number, b: number, d: number) => hash(i + a, j + b, k + d);
  return l(l(l(c(0, 0, 0), c(1, 0, 0), u), l(c(0, 1, 0), c(1, 1, 0), u), v), l(l(c(0, 0, 1), c(1, 0, 1), u), l(c(0, 1, 1), c(1, 1, 1), u), v), w);
};
export type Kind = "stone" | "wood" | "bark" | "metal" | "leaf" | "clay" | "plaster" | "paint";
export type Piece = { geo: THREE.BufferGeometry; color: string; kind: Kind; at?: P3; rot?: P3; /** how much this piece's tint may stray (default 0.12) */ vary?: number; /** how lumpy and chipped it is (default 1); a big straight thing (a tower, a hull) takes about 0.05 */ wear?: number };
const STYLE: Record<Kind, { lump: number; freq: number; grain: P3; edge: number }> = {
  stone: { lump: 0.09, freq: 1.7, grain: [14, 14, 14], edge: 0.24 }, wood: { lump: 0.05, freq: 2.2, grain: [3.2, 46, 46], edge: 0.3 },
  bark: { lump: 0.03, freq: 2, grain: [34, 3.5, 34], edge: 0.34 }, metal: { lump: 0.012, freq: 2, grain: [10, 10, 10], edge: 0.2 }, leaf: { lump: 0, freq: 1, grain: [9, 9, 9], edge: 0 },
  clay: { lump: 0.1, freq: 1.6, grain: [22, 14, 7], edge: 0.26 }, plaster: { lump: 0.1, freq: 3, grain: [2.2, 3.4, 2.2], edge: 0.1 }, paint: { lump: 0.015, freq: 1.5, grain: [3, 5, 3], edge: 0.34 },
};
/** a rounded block with enough vertices to bend and chip; x is its long side (a board's grain runs along x); the `edge` attribute is 1 on its rounded edges */
export function block(w: number, h: number, d: number, r = 0.14 * Math.min(w, h, d), n: P3 = [12, 8, 8]): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(w, h, d, ...n); g.deleteAttribute("uv"); g.deleteAttribute("normal"); const m = mergeVertices(g, 1e-5), p = m.getAttribute("position"), e = new Float32Array(p.count), H = [w / 2, h / 2, d / 2];
  for (let i = 0; i < p.count; i++) {
    const q = [p.getX(i), p.getY(i), p.getZ(i)].map((v, a) => { const s = v / H[a]; return Math.sign(s) * (1 - Math.max(0, 1 - Math.abs(s)) ** 1.5) * H[a]; });   // the grid is finer near the edges
    const c = q.map((v, a) => Math.max(-(H[a] - r), Math.min(H[a] - r, v))), o = q.map((v, a) => v - c[a]), l = Math.hypot(...o) || 1, big = Math.max(...o.map(Math.abs)) / l;
    p.setXYZ(i, c[0] + (o[0] / l) * r, c[1] + (o[1] / l) * r, c[2] + (o[2] / l) * r); e[i] = Math.hypot(...o) > 1e-6 ? Math.min(1, (1 - big) / 0.25) : 0;
  }
  m.setAttribute("edge", new THREE.BufferAttribute(e, 1)); return m;
}
/** pieces -> one geometry: each lumped and chipped in its own way, tinted (its own shade, worn edges, a darker foot), placed */
export function craft(pieces: Piece[], seed = 1): THREE.BufferGeometry {
  return mergeGeometries(pieces.map(({ geo, color, kind, at = [0, 0, 0], rot = [0, 0, 0], vary = 0.12, wear = 1 }, k) => {
    const S = STYLE[kind], id = seed * 97 + k, g = geo.index ? geo.clone() : mergeVertices(geo); g.computeBoundingBox(); if (!g.getAttribute("normal")) g.computeVertexNormals();
    const p = g.getAttribute("position"), n = g.getAttribute("normal"), size = g.boundingBox!.getSize(new THREE.Vector3()), s = Math.min(size.x, size.y, size.z), mid = Math.cbrt(size.x * size.y * size.z);
    const own = g.getAttribute("edge"), dark = g.getAttribute("dark"), col = new Float32Array(p.count * 3), aP = new Float32Array(p.count * 3);
    const base = new THREE.Color(color), hsl = base.getHSL({ h: 0, s: 0, l: 0 }); base.setHSL(hsl.h + (rnd(id) - 0.5) * vary * 0.08, hsl.s * (1 + (rnd(id + 0.3) - 0.5) * vary * 1.2), Math.min(0.95, hsl.l * (1 + (rnd(id + 0.6) - 0.5) * vary * 3)));
    const light = base.clone().lerp(new THREE.Color("#fff2d6"), 0.55), deep = base.clone().multiplyScalar(0.34).lerp(new THREE.Color("#2a2140"), 0.25), o = rnd(id + 0.9) * 80, c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = S.freq / mid, a = noise3(x * f + o, y * f, z * f), b = noise3(x * f * 3 + o, y * f * 3, z * f * 3), e = own ? own.getX(i) : 0;
      const chip = e * Math.max(0, b - 0.55) * 0.22 * s, d = ((a - 0.5) * 2 + (b - 0.5) * 0.6) * S.lump * s * wear - chip * wear;
      const gs = wear < 0.2 ? 0.25 : 1;   // a huge smooth thing has broad strokes, not a knitted skin
      aP.set([x * S.grain[0] * gs + o, y * S.grain[1] * gs + o, z * S.grain[2] * gs], 3 * i);
      const foot = (y - g.boundingBox!.min.y) / (size.y || 1), dk = dark ? dark.getX(i) : 0;
      c.copy(base).lerp(light, Math.min(1, e * S.edge * (0.5 + b) * 1.5)).multiplyScalar(0.86 + 0.2 * foot + 0.16 * (a - 0.5)).lerp(deep, dk); col.set([c.r, c.g, c.b], 3 * i);
      p.setXYZ(i, x + n.getX(i) * d, y + n.getY(i) * d, z + n.getZ(i) * d);
    }
    for (const q of Object.keys(g.attributes)) if (q !== "position") g.deleteAttribute(q);
    g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setAttribute("aP", new THREE.BufferAttribute(aP, 3)); g.computeVertexNormals();
    return g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new THREE.Vector3(1, 1, 1)));
  }))!;
}
/** moves every vertex: a lean, a sag, a taper of the WHOLE thing, so its pieces stay together */
export function warp(g: THREE.BufferGeometry, f: (x: number, y: number, z: number) => P3) { const p = g.getAttribute("position"); for (let i = 0; i < p.count; i++) p.setXYZ(i, ...f(p.getX(i), p.getY(i), p.getZ(i))); g.computeVertexNormals(); return g; }
const bare = (g: THREE.BufferGeometry) => { g.deleteAttribute("uv"); return g; };
/** a round piece, upright: radius at the top and at the foot */
export const round = (top: number, foot: number, h: number, seg = 24) => bare(new THREE.CylinderGeometry(top, foot, h, seg, 3));
/** a straight bar from a to b, t thick: a beam, a pipe rail, a crane's lattice */
export function bar(a: P3, b: P3, t: number, color: string, kind: Kind = "paint", w = t): Piece {
  const d = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)), l = d.length(), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), d.normalize()));
  return { geo: block(l, t, w, Math.min(t, w) * 0.2, [4, 3, 3]), color, kind, at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], rot: [e.x, e.y, e.z] };
}
