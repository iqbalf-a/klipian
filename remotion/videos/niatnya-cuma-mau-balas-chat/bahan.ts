/* The workshop of "balas chat": a thing is a list of small coloured parts, baked into one mesh, so every object can show how it is made. Drawn in code (B105). */
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, hash } from "../../src/blocky/lowpoly.ts";
import { TAU, V, std, type P3 } from "../../src/mini/alat.ts";

export type Part = [T.BufferGeometry, string | ((x: number, y: number, z: number) => string)];
const Q = new T.Quaternion(), E = new T.Euler(), UP = V(0, 1, 0);
const put = (g: T.BufferGeometry, at: P3, rot?: P3) => { if (rot) g.applyQuaternion(Q.setFromEuler(E.set(...rot))); return g.translate(...at); };
/** a box, its centre at `at`; `r` rounds the edges */
export const kotak = (w: number, h: number, d: number, at: P3, c: Part[1], rot?: P3, r = Math.min(0.012, w * 0.3, h * 0.3, d * 0.3)): Part => [put(r > 0.002 ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d), at, rot), c];
/** a rod between two points */
export const batang = (a: P3, b: P3, r: number, c: string, n = 10, r2 = r): Part => { const A = V(...a), d = V(...b).sub(A), l = d.length(), g = new T.CylinderGeometry(r2, r, l, n); g.applyQuaternion(Q.setFromUnitVectors(UP, d.divideScalar(l))); const m = A.lerp(V(...b), 0.5); return [g.translate(m.x, m.y, m.z), c]; };
/** a profile [radius, height] turned round */
export const putar = (p: number[][], at: P3, c: Part[1], rot?: P3, n = 28): Part => [put(new T.LatheGeometry(p.map(([x, y]) => new T.Vector2(x, y)), n), at, rot), c];
export const bola = (r: number, at: P3, c: Part[1], s: P3 = [1, 1, 1], n = 16): Part => [put(new T.SphereGeometry(r, n, Math.ceil(n * 0.7)).scale(...s), at), c];
export const cincin = (r: number, w: number, at: P3, c: string, rot: P3 = [0, 0, 0], arc = TAU): Part => [put(new T.TorusGeometry(r, w, 8, 28, arc), at, rot), c];
export const pipa = (ps: P3[], r: number, c: string): Part => [new T.TubeGeometry(new T.CatmullRomCurve3(ps.map((p) => V(...p))), ps.length * 6, r, 8), c];
/** a flat shape with a thickness */
export const potong = (pts: number[][], d: number, at: P3, c: Part[1], rot?: P3): Part => { const s = new T.Shape(pts.map(([x, y]) => new T.Vector2(x, y))); return [put(new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2), at, rot), c]; };

/** a facetted, uneven skin: leaves, stones */
export const kasar = (g: T.BufferGeometry, k: number, s = 1) => { const p = g.attributes.position, r = (v: number) => Math.round(v * 500); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), h = (a: number, b: number, c: number) => k * (hash(r(a), r(b), r(c) + s) - 0.5); p.setXYZ(i, x + h(x, y, z), y + h(y, z, x), z + h(z, x, y)); } g.computeVertexNormals(); return g; };
/** a hexagonal bolt on a washer that looks to +z, with the rust that ran down from it */
export const baut = (x: number, y: number, z: number, r = 0.011): Part[] => { const ps: Part[] = [baut0(x, y, z, r)].flat(); ps.forEach((p) => kecil.add(p)); return ps; };
/** small parts that get no ink contour */
export const kecil = new WeakSet<Part>();
const baut0 = (x: number, y: number, z: number, r: number): Part[] => [putar([[0, 0.3 * r], [1.75 * r, 0.3 * r], [1.9 * r, 0], [0, 0]], [x, y, z], "#c3cacd", [Math.PI / 2, 0, 0], 14), putar([[0, 1.15 * r], [0.8 * r, 1.15 * r], [r, 0.9 * r], [r, 0], [0, 0]], [x, y, z], "#7d878d", [Math.PI / 2, 0, 0], 6), kotak(1.1 * r, 3.4 * r, 0.0016, [x + 0.2 * r, y - 3.2 * r, z], "#c08258", undefined, 0)];

/* What a surface is made of, painted once on one sheet of four fields: worn paint, wood, concrete, metal. Every part takes a piece of the field its colour belongs to, the grain along its length. */
const N = 1024, UNIT = [0.75, 0.5, 2.2, 0.8]; let sheet: T.Texture | undefined;
const bahanDari = (c: T.Color) => { const h = c.getHSL({ h: 0, s: 0, l: 0 }, T.SRGBColorSpace); return h.h > 0.035 && h.h < 0.125 && h.s > 0.25 && h.s < 0.72 && h.l > 0.2 && h.l < 0.72 ? 1 : h.s < 0.3 && h.l > 0.66 && h.h < 0.2 ? 2 : h.s < 0.22 && h.l > 0.3 ? 3 : 0; };
const lembaran = () => sheet ??= canvasTex(2 * N, 2 * N, (g) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 2 * N, 2 * N); const di = (k: number, f: (x: (u: number) => number) => void) => { g.save(); g.translate((k % 2) * N, k > 1 ? N : 0); g.beginPath(); g.rect(0, 0, N, N); g.clip(); f((u) => u * N); g.restore(); };
  const noda = (n: number, s: number, warna: string[], r0: number, r1: number) => { for (let i = 0; i < n; i++) { const x = hash(i, 1, s) * N, y = hash(i, 2, s) * N, r = r0 + (r1 - r0) * hash(i, 3, s) ** 3; g.fillStyle = warna[i % warna.length]; g.beginPath(); for (let k = 0; k < 7; k++) { const a = (k / 7) * TAU, q = r * (0.6 + 0.6 * hash(i, k, s + 1)); g.lineTo(x + q * 1.3 * Math.cos(a), y + q * Math.sin(a)); } g.fill(); } };
  const retak = (n: number, s: number, l: number, c: string) => { g.lineCap = "round"; for (let i = 0; i < n; i++) { let x = hash(i, 4, s) * N, y = hash(i, 5, s) * N, a = hash(i, 6, s) * TAU; for (let k = 0; k < l; k++) { a += 1.3 * (hash(i, k, s + 7) - 0.5); const x2 = x + 17 * Math.cos(a), y2 = y + 17 * Math.sin(a); g.strokeStyle = c; g.lineWidth = 3.4 * (1 - k / l) + 0.7; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); x = x2; y = y2; } } };
  di(0, () => { noda(150, 201, ["rgba(70,50,40,.07)", "rgba(255,255,255,.5)", "rgba(90,70,60,.06)"], 30, 190); for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(80,56,44,${0.05 + 0.1 * hash(i, 1, 202)})`; g.fillRect(0, hash(i, 2, 202) * N, N, 1 + 4 * hash(i, 3, 202)); } noda(110, 203, ["rgba(96,66,50,.42)", "rgba(120,92,76,.34)"], 1.5, 13); retak(9, 204, 7, "rgba(80,56,44,.4)"); });
  di(1, () => { for (let i = 0; i < 330; i++) { const y = hash(i, 1, 211) * N, a = 5 + 12 * hash(i, 2, 211); g.strokeStyle = i % 4 ? `rgba(66,34,14,${0.1 + 0.26 * hash(i, 3, 211)})` : "rgba(255,240,206,.5)"; g.lineWidth = 1 + 4.5 * hash(i, 4, 211) ** 2; g.beginPath(); for (let x = 0; x <= N; x += 32) g.lineTo(x, y + a * Math.sin(x * 0.006 + i * 0.03) + 3 * Math.sin(x * 0.021 + i)); g.stroke(); } for (let i = 0; i < 9; i++) { const x = hash(i, 5, 211) * N, y = hash(i, 6, 211) * N; for (let k = 5; k > 0; k--) { g.strokeStyle = "rgba(58,28,12,.5)"; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, k * 9, k * 4.4, 0, 0, TAU); g.stroke(); } g.fillStyle = "rgba(48,24,10,.75)"; g.beginPath(); g.ellipse(x, y, 9, 5, 0, 0, TAU); g.fill(); } for (let i = 0; i < 16; i++) { const x = hash(i, 7, 211) * N, y = hash(i, 8, 211) * N; g.strokeStyle = "rgba(44,20,8,.6)"; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 60 + 120 * hash(i, 9, 211), y + 5); g.stroke(); } });
  di(2, () => { noda(220, 221, ["rgba(96,84,70,.10)", "rgba(255,255,255,.55)", "rgba(110,96,80,.09)"], 24, 170); noda(620, 222, ["rgba(70,60,50,.34)", "rgba(90,78,66,.24)"], 1, 6); for (let i = 0; i < 34; i++) { const x = hash(i, 1, 223) * N, y = hash(i, 2, 223) * N, l = 70 + 190 * hash(i, 3, 223), d = g.createLinearGradient(0, y, 0, y + l); d.addColorStop(0, "rgba(104,84,62,.26)"); d.addColorStop(1, "rgba(104,84,62,0)"); g.fillStyle = d; g.fillRect(x, y, 5 + 17 * hash(i, 4, 223), l); } retak(17, 224, 13, "rgba(62,52,44,.62)"); });
  di(3, () => { for (let i = 0; i < 420; i++) { g.fillStyle = i % 2 ? "rgba(255,255,255,.4)" : "rgba(60,72,80,.13)"; g.fillRect(0, hash(i, 1, 231) * N, N, 1 + 2 * hash(i, 2, 231)); } noda(70, 232, ["rgba(150,78,34,.4)", "rgba(168,96,48,.28)"], 2, 26); for (let i = 0; i < 40; i++) { const x = hash(i, 3, 233) * N, y = hash(i, 4, 233) * N; g.strokeStyle = "rgba(40,48,54,.34)"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 70 * (hash(i, 5, 233) - 0.3), y + 24 * hash(i, 6, 233)); g.stroke(); } });
});
const kupas = (p: T.BufferAttribute | T.InterleavedBufferAttribute, kind: number, nth: number) => {
  const u = new Float32Array(p.count * 2), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < p.count; i++) for (let k = 0; k < 3; k++) { const v = p.getComponent(i, k); lo[k] = Math.min(lo[k], v); hi[k] = Math.max(hi[k], v); }
  const e = [0, 1, 2].map((k) => hi[k] - lo[k]), s = Math.min(1 / UNIT[kind], 0.94 / Math.max(...e, 1e-6)), ox = 0.03 + hash(nth, 1, 241) * (0.94 - s * Math.max(...e)), oy = 0.03 + hash(nth, 2, 241) * (0.94 - s * Math.max(...e)), A = V(0, 0, 0), B = V(0, 0, 0), C = V(0, 0, 0);
  for (let i = 0; i < p.count; i += 3) { A.fromBufferAttribute(p, i); B.fromBufferAttribute(p, i + 1).sub(A); C.fromBufferAttribute(p, i + 2).sub(A); B.cross(C); const n = [Math.abs(B.x), Math.abs(B.y), Math.abs(B.z)], d = n.indexOf(Math.max(...n)), [a, b] = [0, 1, 2].filter((k) => k !== d).sort((x, y) => (kind === 2 ? x - y : e[y] - e[x])); for (let j = i; j < i + 3; j++) { u[j * 2] = ((kind % 2) + ox + s * (p.getComponent(j, a) - lo[a])) / 2; u[j * 2 + 1] = 1 - ((kind > 1 ? 1 : 0) + oy + s * (hi[b] - p.getComponent(j, b))) / 2; } }
  return new T.BufferAttribute(u, 2);
};

export function bake(ps: Part[]) {
  const c = new T.Color();
  return mergeGeometries(ps.map(([g0, paint], nth) => { const g = g0.index ? g0.toNonIndexed() : g0, p = g.attributes.position, a = new Float32Array(p.count * 3); if (typeof paint === "string") c.set(paint); for (let i = 0; i < p.count; i++) { if (typeof paint !== "string") c.set(paint(p.getX(i), p.getY(i), p.getZ(i))); a.set([c.r, c.g, c.b], i * 3); } const o = new T.BufferGeometry(); o.setAttribute("position", p); o.setAttribute("normal", g.attributes.normal); o.setAttribute("color", new T.BufferAttribute(a, 3)); o.setAttribute("uv", kupas(p, typeof paint === "string" ? bahanDari(c) : 0, nth)); return o; }))!;
}
export const cat = (rough = 0.62, more: T.MeshPhysicalMaterialParameters = {}) => std("#ffffff", rough, { vertexColors: true, clearcoat: 0.12, clearcoatRoughness: 0.5, map: lembaran(), bumpMap: lembaran(), bumpScale: 0.6, ...more });

export type At = { p: P3; s?: number | P3; r?: number | P3; c?: string };
/** many copies of one thing that can be placed anew at any time; `set` shows only as many as it is given */
export function kawanan(geo: T.BufferGeometry, mat: T.Material, max: number, root: T.Object3D, shadow = true) {
  const m = new T.InstancedMesh(geo, mat, max), o = new T.Object3D(), c = new T.Color(); m.castShadow = shadow; m.receiveShadow = true; m.frustumCulled = false; m.setColorAt(0, c.set("#ffffff")); root.add(m);
  return { m, set(list: At[]) { m.count = Math.min(max, list.length); m.visible = m.count > 0; for (let i = 0; i < m.count; i++) { const a = list[i]; o.position.set(...a.p); if (typeof a.s === "object") o.scale.set(...a.s); else o.scale.setScalar(a.s ?? 1); if (typeof a.r === "object") o.rotation.set(...a.r); else o.rotation.set(0, a.r ?? 0, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.set(a.c ?? "#ffffff")); } m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; } };
}
export const sebar = (geo: T.BufferGeometry, mat: T.Material, list: At[], root: T.Object3D, shadow = true) => { const k = kawanan(geo, mat, Math.max(1, list.length), root, shadow); k.set(list); return k.m; };

/** painted ground: broad washes, grains, small stones; it tiles */
export const lukis = (w: number, h: number, base: string, dark: string, light: string, seed: number, rep?: [number, number], more?: (g: CanvasRenderingContext2D) => void) => canvasTex(w, h, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (const [n, a] of [[9, 0.2], [26, 0.13], [80, 0.07]]) { const l = document.createElement("canvas"); l.width = l.height = n + 2; const b = l.getContext("2d")!; for (let y = 0; y < n + 2; y++) for (let x = 0; x < n + 2; x++) { const v = hash(x % n, y % n, seed + n); b.fillStyle = v < 0.45 ? dark : v > 0.72 ? light : base; b.fillRect(x, y, 1, 1); } g.globalAlpha = a; g.drawImage(l, 1, 1, n, n, 0, 0, w, h); } g.globalAlpha = 1;
  for (let i = 0; i < (w * h) / 900; i++) { const r = 0.7 + hash(i, 5, seed) ** 4 * 4; g.globalAlpha = 0.22; g.fillStyle = i % 3 ? dark : light; g.beginPath(); g.ellipse(hash(i, 1, seed) * w, hash(i, 2, seed) * h, r, r * 0.7, i, 0, TAU); g.fill(); } g.globalAlpha = 1; more?.(g);
}, rep);
