// The blocky look's kit (DESIGN-blocky.md section 14): set helpers in studs, the people scale PS, the cast maker and the pose helpers.
// Worked examples: src/BlockyTown.tsx ("caping") and src/BlockyGorengan.tsx ("gorengan terakhir"). Everything is made in code (B105).
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Avatar15 } from "./r15.ts";
import { box, canvasTex, hash, lp, m, TONE } from "./lowpoly.ts";
import type { CharacterDef } from "./types.ts";

const P = TONE;
export type V3 = [number, number, number];
/** people scale. The cast, and everything they hold, sit on or stand beside, is built for a 5.6-stud person; the buildings and streets for a person PS
    times that (~3.4 studs: 1.7 m beside a 3.2 m storey and a 2.2 m door). So the cast plays inside a frame shrunk by PS about a point C of the set
    (ian 2026-12-09: the people looked too big for the roads and houses). */
export const PS = 0.6;
export const shrinkAt = (C: V3) => (p: V3): V3 => [C[0] + (p[0] - C[0]) * PS, p[1] * PS, C[2] + (p[2] - C[2]) * PS];
export const shrunkFrame = (C: V3) => { const g = new THREE.Group(); g.position.set(C[0] * (1 - PS), 0, C[2] * (1 - PS)); g.scale.setScalar(PS); return g; };

const matCache = new Map<string, THREE.Material>();
export const M = (c: string) => { let x = matCache.get(c); if (!x) { x = m({ color: c, flatShading: true }); matCache.set(c, x); } return x; };
/** a thin rod between two points (poles, wires, rails) */
export const rod = (g: THREE.Group, a: V3, b: V3, r: number, c: string) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 5), M(c));
  mesh.position.copy(A).add(B).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  mesh.castShadow = true; g.add(mesh); return mesh;
};
export const label = (text: string, bg: string, fg: string, w = 512, h = 128) => m({ map: canvasTex(w, h, (c) => {
  c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.textAlign = "center"; c.textBaseline = "middle";
  c.font = `bold ${h * 0.55}px sans-serif`; c.fillText(text, w / 2, h / 2 + 4, w * 0.92);
}) });
export const stripes = (a: string, b: string) => m({ map: canvasTex(128, 32, (c) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? b : a; c.fillRect(i * 16, 0, 16, 32); } }) });
/** a gable roof whose ridge runs along x: a triangle (depth d, rise h) extruded over width w */
export const gable = (w: number, d: number, h: number) => {
  const s = new THREE.Shape(); s.moveTo(-d / 2, 0); s.lineTo(d / 2, 0); s.lineTo(0, h); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }); geo.rotateY(Math.PI / 2); geo.translate(-w / 2, 0, 0);
  return geo;
};

export const WALLS = ["#ffe08a", "#8fd6c8", "#ff9f80", "#b9e27a", "#ffffff", "#c9b6f2", "#7fc4f5", "#ffc4d6", "#f6b04f", "#a7e0f0"];

/** small hillside house: walls and a pyramid or gable roof */
export const hut = (g: THREE.Group, p: V3, i: number, window?: THREE.Material) => {
  const w = 4.5 + hash(i, 1, 2) * 2.5, h = 3.5 + hash(i, 3, 1) * 2, d = 4.5 + hash(2, i, 5) * 2;
  const h0 = new THREE.Group(); h0.position.set(...p); h0.rotation.y = (hash(i, 9, 9) - 0.5) * 0.5; g.add(h0);
  box(h0, [w, h + 3, d], [0, (h - 3) / 2, 0], M(WALLS[(i * 7) % WALLS.length]));
  box(h0, [1.2, 1.2, 0.2], [-w * 0.2, h - 1.6, d / 2], window ?? M("#2c4a63"));
  const roof = i % 2 ? new THREE.Mesh(gable(w + 0.8, d + 0.8, 2.4), M(["#e8532a", "#b4502e", "#c8402f", "#3a6fa8"][i % 4]))
    : new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.75, 2.8, 4), M(["#e8532a", "#b4502e", "#c8402f"][i % 3]));
  if (!(i % 2)) { roof.rotation.y = Math.PI / 4; roof.position.y = h + 1.4; } else roof.position.y = h;
  roof.castShadow = true; h0.add(roof);
};
export const tree = (g: THREE.Group, p: V3, s: number, i: number) => {
  lp(g, new THREE.CylinderGeometry(0.3 * s, 0.45 * s, 3 * s, 5), P.trunk, [p[0], p[1] + 1.5 * s, p[2]], 0.1 * s);
  lp(g, new THREE.IcosahedronGeometry(2.2 * s, 1), P.crown[Math.abs(i) % 3], [p[0], p[1] + 4.2 * s, p[2]], 0.6 * s);
};

// ---- street things
export const motorbike = (g: THREE.Group, p: V3, rotY: number, color: string, s = 1) => {
  const b = new THREE.Group(); b.position.set(...p); b.rotation.y = rotY; b.scale.setScalar(s); g.add(b);
  for (const z of [-1.3, 1.3]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.22, 6, 10), M("#222")); w.position.set(0, 0.85, z); w.rotation.y = Math.PI / 2; w.castShadow = true; b.add(w); }
  box(b, [0.9, 1.1, 2.4], [0, 1.6, -0.1], M(color)); box(b, [0.9, 0.35, 1.3], [0, 2.3, -0.5], M("#2a2a2a"));
  box(b, [0.8, 1.4, 0.5], [0, 2.1, 1.3], M(color)); rod(b, [-0.9, 2.9, 1.4], [0.9, 2.9, 1.4], 0.08, "#333");
};

/** striped market parasol: a low cone, alternating colours per face */
export const parasol = (g: THREE.Group, p: V3, a: string, b: string) => {
  const geo = new THREE.ConeGeometry(4, 1.6, 8, 1, true).toNonIndexed(), cols: number[] = [], A = new THREE.Color(a), B = new THREE.Color(b);
  for (let t = 0; t < geo.attributes.position.count / 3; t++) { const c = Math.floor(t / 2) % 2 ? A : B; for (let k = 0; k < 3; k++) cols.push(c.r, c.g, c.b); }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3)); geo.computeVertexNormals();
  const top = new THREE.Mesh(geo, m({ vertexColors: true, flatShading: true, side: THREE.DoubleSide })); top.position.set(p[0], p[1] + 7, p[2]); top.castShadow = true; g.add(top);
  rod(g, p, [p[0], p[1] + 7.5, p[2]], 0.12, "#6a4428");
};

export const SKINS = ["#e8b48c", "#c98f68", "#b9805a", "#f0c8a0", "#a86f4c", "#d9a07a"];
export const TOPS = ["#e8322a", "#1d78d8", "#26a944", "#f2c230", "#ffffff", "#ff8fb1", "#7a5cc8", "#f6a623", "#2bb5a8", "#8a8f98"];
export const BOTTOMS = ["#2b3a67", "#3a3a40", "#6b4a2b", "#2f6b4f", "#5b5f68", "#c8b08a"];
export const HAIRS = ["runcing", "mangkok", "jambul", "cepak", "belah tengah", "gondrong"];   // "two block" is left out: adding it would change the cast of the saved videos
/** a walk cycle at phase ph (one stride a half turn); a foot lands when |sin| peaks, so ph = 2 pi t + pi/2 lands steps on t = 0, 0.5, 1 ... (the beats) */
export const walk = (ph: number, amp = 1) => {
  const s = Math.sin(ph), c = Math.cos(ph);
  return { "L.shoulderPitch": 28 * s * amp, "R.shoulderPitch": -28 * s * amp, "L.elbow": 20, "R.elbow": 20, "L.hipPitch": -26 * s * amp, "R.hipPitch": 26 * s * amp,
    "L.knee": 5 + Math.max(0, -c) * 35 * amp, "R.knee": 5 + Math.max(0, c) * 35 * amp, rootY: Math.abs(c) * 0.12 * amp };
};
/** a caping in one of three straw tones, for a cast that wears one */
export const caping = (k: number) => ({ kind: "caping", color: ["#d9b46a", "#e6cf8f", "#c79c4e"][k % 3] });
/** For the Soft 3D lead (hair 14 or 11) and matching NPC catalog, see createHero and createNpc in wardrobe.ts.
 * This generic cast member uses palettes by k and a face name from EXPRESSIONS. Extra overrides any part. */
export const person = (k: number, face: string, extra: Partial<CharacterDef> = {}) => {
  const def: CharacterDef = {
    skin: SKINS[k % SKINS.length], hair: { style: HAIRS[k % HAIRS.length], color: k % 4 ? "#1d1a1c" : "#5a321c" },
    outfit: { torso: k % 3 === 1 ? { kind: "stripes", color: TOPS[k % TOPS.length], color2: TOPS[(k + 4) % TOPS.length], bands: 4 } : { kind: "plain", color: TOPS[k % TOPS.length] },
      sleeves: { color: TOPS[k % TOPS.length], length: k % 2 ? 0.35 : 1 }, legs: { color: BOTTOMS[k % BOTTOMS.length], length: k % 5 === 2 ? 0.45 : 1, shoes: k % 2 ? "#2c2c31" : "#f2f0ee" } },
    accessories: [],
    ...extra,
  };
  return new Avatar15(def, face);
};

export const ease = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
export const seg = (t: number, a: number, b: number) => ease((t - a) / (b - a));
export const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
export const blend = (a: Record<string, number>, b: Record<string, number>, u: number) => {
  const o: Record<string, number> = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = (a[k] ?? 0) + ((b[k] ?? 0) - (a[k] ?? 0)) * u;
  return o;
};

const faceNow = new WeakMap<Avatar15, string>();
export const face = (a: Avatar15, f: string) => { if (faceNow.get(a) !== f) { a.setExpression(f); faceNow.set(a, f); } };
export const STAND = { "L.shoulderRoll": 8, "R.shoulderRoll": 8 };

// ---- the town around the set (B164, ian 2026-12-13: "buat agar 1 frame terlihat rame, karena narasinya kota ini. di vidio jejak kaki hanya terlihat
// rumah beberapa baris saja"): from a low camera only the first row of a flat town shows, so the ground rises in terraces away from the set and the houses
// stack row on row up to the skyline. The houses are merged into one mesh per material (hundreds of houses, a handful of draw calls).
export type TownOpts = {
  /** the set: an [x0, z0, x1, z1] rectangle kept flat (y 0) and free of houses */
  set: [number, number, number, number];
  /** more rectangles kept free of houses (the cameras' ground, a field) */
  clear?: [number, number, number, number][];
  /** the flat margin round the set before the ground starts to rise (studs) */
  margin?: number;
  /** how far the town reaches past the margin, and how steep it rises (studs up per stud out) */
  reach?: number; rise?: number; spacing?: number; seed?: number;
  /** the ground's colour, and a material for the windows (pass a lit one at night) */
  grass?: string; window?: THREE.Material;
};
export const townAround = (o: TownOpts) => {
  const [x0, z0, x1, z1] = o.set, margin = o.margin ?? 6, reach = o.reach ?? 70, rise = o.rise ?? 0.32, sp = o.spacing ?? 7.5, seed = o.seed ?? 1;
  const out = (x: number, z: number) => Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(z0 - z, 0, z - z1));   // distance outside the set
  const yAt = (x: number, z: number) => { const d = Math.max(0, out(x, z) - margin); return d * rise + (d > 0 ? Math.min(1, d / 10) * (Math.sin(x * 0.07 + seed) * 2 + Math.cos(z * 0.06) * 1.5) : 0); };
  const g = new THREE.Group();
  const W = x1 - x0 + 2 * (margin + reach + 20), D = z1 - z0 + 2 * (margin + reach + 20), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  const ground = new THREE.PlaneGeometry(W, D, Math.round(W / 3), Math.round(D / 3)); ground.rotateX(-Math.PI / 2);
  const gp = ground.attributes.position; for (let k = 0; k < gp.count; k++) gp.setY(k, yAt(gp.getX(k) + cx, gp.getZ(k) + cz) - 0.08);
  ground.computeVertexNormals(); const gm = new THREE.Mesh(ground, M(o.grass ?? P.grass[1])); gm.position.set(cx, 0, cz); gm.receiveShadow = true; g.add(gm);
  const free = (x: number, z: number) => out(x, z) > margin + 1 && !(o.clear ?? []).some(([a, b, c, d]) => x > a - 4 && x < c + 4 && z > b - 4 && z < d + 4);
  const tmp = new THREE.Group(); let n = 0;
  for (let z = z0 - margin - reach; z <= z1 + margin + reach; z += sp) for (let x = x0 - margin - reach; x <= x1 + margin + reach; x += sp) {
    const jx = x + (hash(x, z, seed) - 0.5) * sp * 0.4, jz = z + (hash(z, x, seed + 1) - 0.5) * sp * 0.4;
    if (!free(jx, jz) || out(jx, jz) > margin + reach) continue;
    const y = yAt(jx, jz);
    if (hash(jx, jz, seed + 8) < 0.2) tree(tmp, [jx, y, jz], 1.1 + hash(x, z, 5) * 0.6, n); else hut(tmp, [jx, y, jz], n + seed * 31, o.window);
    n++;
  }
  // merge everything by material so the town costs a few draw calls
  tmp.updateMatrixWorld(true);
  const byMat = new Map<THREE.Material, THREE.BufferGeometry[]>();
  tmp.traverse((ob) => {
    const me = ob as THREE.Mesh;
    if (!me.isMesh || Array.isArray(me.material)) return;
    let geo = me.geometry.clone().applyMatrix4(me.matrixWorld); if (geo.index) geo = geo.toNonIndexed();
    for (const k of Object.keys(geo.attributes)) if (k !== "position" && k !== "normal") geo.deleteAttribute(k);
    byMat.set(me.material, [...(byMat.get(me.material) ?? []), geo]);
  });
  for (const [mat, list] of byMat) { const mg = mergeGeometries(list); if (!mg) continue; const mesh = new THREE.Mesh(mg, mat); mesh.castShadow = true; mesh.receiveShadow = true; g.add(mesh); }
  return { g, yAt, houses: n };
};
