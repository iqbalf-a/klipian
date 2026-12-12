/* The set of "Semua orang di kota ini punya kekuatan super": Blok Town's main street, built new for this video in code (B105) on the blocky kit, in world studs
   (a person 3.4 tall beside a 4.2 shop floor and a 2.4 door, B137). Logical (B136): the main street runs out of the frame toward the camera and meets the
   cross street at the market; every shop-house faces the street. Busy in three depths (B134): the planters, poles, parked bikes and the stall in front;
   the street; the shop-houses, the market hall, the houses on the hills, the hills and clouds behind. */
import * as THREE from "three";
import { box, hash, lp, TONE } from "../../src/blocky/lowpoly.ts";
import { gable, hut, label, M, motorbike, parasol, PS, rod, tree, WALLS, type V3 } from "../../src/blocky/kit.ts";
import { STALL, SW } from "./cast.ts";

const P = TONE;
const SIGNS = ["TOKO SAKTI", "LES TERBANG", "SERVIS JUBAH", "APOTEK", "BAKSO PETIR", "FOTOKOPI", "LAUNDRY", "TOKO BESI", "PANGKAS", "PULSA", "MIE GERHANA", "SEPATU"];
const SIGN_COLS: [string, string][] = [["#1d78d8", "#ffffff"], ["#f2c230", "#1d1a1c"], ["#e8322a", "#ffffff"], ["#26a944", "#ffffff"], ["#ffffff", "#c8402f"], ["#7a5cc8", "#ffffff"]];
const signMat = new Map<string, THREE.Material>();
const sign = (text: string, k: number) => { const key = text + k; let mt = signMat.get(key); if (!mt) { const [bg, fg] = SIGN_COLS[k % SIGN_COLS.length]; mt = label(text, bg, fg, 512, 112); signMat.set(key, mt); } return mt; };

/** a two-storey shop-house, front (+z local) to the street: an open shop with goods on shelves, a sign, upstairs windows and a balcony rail, a parapet band */
const ruko = (g: THREE.Group, p: V3, rotY: number, i: number) => {
  const h = new THREE.Group(); h.position.set(...p); h.rotation.y = rotY; g.add(h);
  const w = 7.6, d = 10, f1 = 4.2, f2 = 3.6, wall = WALLS[(i * 5 + 2) % WALLS.length];
  box(h, [w, f1 + f2, d], [0, (f1 + f2) / 2, 0], M(wall));
  box(h, [w + 0.3, 1.1, d + 0.3], [0, f1 + f2 + 0.55, 0], M(["#e8532a", "#1d78d8", "#26a944", "#c8402f"][i % 4]));        // parapet band
  box(h, [w - 1.2, f1 - 1.3, 0.3], [0, (f1 - 1.3) / 2 + 0.1, d / 2 - 0.1], M("#3b3530"));                                   // the open shop, dark inside
  for (let k = 0; k < 3; k++) box(h, [w - 1.6, 0.12, 0.6], [0, 0.6 + k * 0.9, d / 2 - 0.2], M("#b9895a"));                   // shelves
  for (let k = 0; k < 8; k++) box(h, [0.5, 0.5, 0.4], [-w / 2 + 1.2 + (k % 4) * 1.6, 0.95 + Math.floor(k / 4) * 0.9, d / 2 - 0.1], M(["#f2c230", "#e8322a", "#1d78d8", "#26a944", "#ff8fb1"][(i + k) % 5]));
  box(h, [w - 0.8, 0.12, 0.6], [0, f1 - 1.15, d / 2 - 0.1], M("#c9c4bb"));                                                    // the rolled-up shutter
  box(h, [w - 0.6, 1.1, 0.2], [0, f1 - 0.4, d / 2 + 0.12], sign(SIGNS[i % SIGNS.length], i));
  for (const x of [-w * 0.25, w * 0.25]) { box(h, [1.8, 1.7, 0.15], [x, f1 + f2 / 2, d / 2 + 0.05], M("#f4f1ea")); box(h, [1.4, 1.3, 0.2], [x, f1 + f2 / 2, d / 2 + 0.08], M(hash(i, x, 1) > 0.55 ? "#ffe9a8" : "#2c4a63")); }
  box(h, [w, 0.15, 1.2], [0, f1 + 0.05, d / 2 + 0.6], M("#d9d4c7"));                                                          // balcony slab
  for (let x = -w / 2 + 0.2; x <= w / 2; x += 0.55) rod(h, [x, f1 + 0.1, d / 2 + 1.15], [x, f1 + 1.0, d / 2 + 1.15], 0.04, "#3a3a40");
  rod(h, [-w / 2, f1 + 1.0, d / 2 + 1.15], [w / 2, f1 + 1.0, d / 2 + 1.15], 0.06, "#3a3a40");
  if (i % 3 === 0) for (let k = 0; k < 3; k++) box(h, [0.9, 0.9 + hash(i, k, 2) * 0.4, 0.06], [-w / 2 + 1.2 + k * 1.3, f1 + 1.6, d / 2 + 1.1], M(["#e8322a", "#ffffff", "#f2c230"][(i + k) % 3]));   // washing on the rail
};

/** a planter with a small tree, for the sidewalks */
const planter = (g: THREE.Group, p: V3, i: number) => {
  box(g, [1.4, 0.7, 1.4], [p[0], p[1] + 0.35, p[2]], M("#c9b6a0"));
  lp(g, new THREE.CylinderGeometry(0.12, 0.16, 2.2, 5), P.trunk, [p[0], p[1] + 1.6, p[2]], 0.04);
  lp(g, new THREE.IcosahedronGeometry(1.2, 1), P.crown[i % 3], [p[0], p[1] + 3.2, p[2]], 0.35);
};

/** Mang Ocid's fried-rice stall on the left sidewalk: a blue tarp on four poles, a long table, the two-burner stove with a wok, plates, a sign */
const stall = (g: THREE.Group) => {
  const s = new THREE.Group(); s.position.set(STALL.x, SW, STALL.z); g.add(s);
  for (const [x, z] of [[-2.4, -2.2], [1.6, -2.2], [-2.4, 2.2], [1.6, 2.2]]) rod(s, [x, 0, z], [x, 4.4, z], 0.08, "#9aa0a8");
  const tarp = new THREE.Mesh(gable(4.8, 4.8, 0.9), M("#2b6fd1")); tarp.rotation.y = Math.PI / 2; tarp.position.set(-0.4, 4.4, 0); tarp.castShadow = true; s.add(tarp);
  box(s, [1.4, 0.12, 3.6], [0.4, 1.55, 0], M("#c98a4a"));                                     // table top
  for (const [x, z] of [[-0.2, -1.6], [1.0, -1.6], [-0.2, 1.6], [1.0, 1.6]]) box(s, [0.12, 1.5, 0.12], [x, 0.75, z], M("#8a5a30"));
  box(s, [1.3, 0.6, 3.5], [0.4, 0.8, 0], M("#e8e2d4"));                                       // the cloth skirt
  box(s, [1.1, 0.28, 2.2], [0.4, 1.75, 0.45], M("#b9bcc2")); box(s, [1.05, 0.04, 2.15], [0.4, 1.9, 0.45], M("#1f1f24"));   // the stove
  for (const z of [-0.05, 0.95]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.05, 6, 14), M("#3a3a40")); r.rotation.x = Math.PI / 2; r.position.set(0.4, 1.94, z); s.add(r); }
  for (const z of [-0.35, 1.25]) box(s, [0.1, 0.14, 0.14], [1.0, 1.75, z], M("#e8322a"));     // knobs
  const wok = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 5, 0, 6.29, Math.PI / 2, Math.PI / 2), M("#2a2a2a")); wok.position.set(0.4, 2.42, 0.95); wok.castShadow = true; s.add(wok);
  rod(s, [0.4, 2.3, 1.45], [0.5, 2.35, 2.2], 0.05, "#6b4a2b");                                // wok handle
  for (let k = 0; k < 4; k++) { const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.26, 0.06, 12), M("#ffffff")); pl.position.set(0.3, 1.64 + k * 0.07, -1.3); s.add(pl); }
  box(s, [3.6, 0.9, 0.15], [-0.4, 3.85, 2.3], [M("#fff"), M("#fff"), M("#fff"), M("#fff"), label("NASGOR NAGA", "#e8322a", "#ffffff", 512, 128), M("#fff")]);   // the sign at the street end, toward the passers-by
};

/** the market across the cross street: a long hall with a stepped roof and its sign, striped stall parasols on the plaza with heaps of fruit */
const market = (g: THREE.Group) => {
  box(g, [70, 0.12, 18], [0, 0.06, -65], M("#d8cdb8"));                                       // the plaza
  const hall = new THREE.Group(); hall.position.set(0, 0, -86); g.add(hall);
  box(hall, [64, 8, 22], [0, 4, 0], M("#fff4d8"));
  const r1 = new THREE.Mesh(gable(68, 26, 6), M("#e8532a")); r1.position.y = 8; r1.castShadow = true; hall.add(r1);
  const r2 = new THREE.Mesh(gable(30, 12, 3.4), M("#c8402f")); r2.position.y = 12.4; hall.add(r2);
  box(hall, [26, 3.4, 0.4], [0, 6.4, 11.2], label("PASAR BLOK", "#1d78d8", "#ffffff", 1024, 140));
  for (let k = 0; k < 8; k++) box(hall, [5, 5.4, 0.3], [-28 + k * 8, 2.7, 11.05], M(k % 2 ? "#3b3530" : "#4a423b"));
  const fruit = ["#f2a623", "#e8322a", "#26a944", "#f2c230", "#7a5cc8"];
  for (let k = 0; k < 8; k++) {
    const x = -26 + k * 7.4 + (k > 3 ? 4 : -4), z = -62 - hash(k, 2, 2) * 4;
    parasol(g, [x, 0, z], ["#e8322a", "#1d78d8", "#26a944", "#f2c230"][k % 4], "#ffffff");
    box(g, [3.6, 1.5, 2.2], [x, 0.75, z], M("#b9895a"));
    for (let n = 0; n < 6; n++) lp(g, new THREE.IcosahedronGeometry(0.45, 0), fruit[(k + n) % 5], [x - 1.2 + (n % 3) * 1.2, 1.75 + Math.floor(n / 3) * 0.35, z - 0.4 + Math.floor(n / 3) * 0.6], 0.06);
  }
  for (let k = 0; k < 14; k++) rod(g, [-32 + k * 4.6, 9.4, -74.6], [-30 + k * 4.6, 9.0, -74.6], 0.02, "#333");   // bunting string
  for (let k = 0; k < 28; k++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.9, 3), M(["#e8322a", "#ffffff", "#f2c230", "#1d78d8"][k % 4])); f.rotation.x = Math.PI; f.position.set(-31 + k * 2.3, 8.7, -74.6); g.add(f); }
};

export const BUNTING_AT = (k: number): V3 => [-31 + k * 2.3, 8.7, -74.6];

export const buildTown = () => {
  const g = new THREE.Group();
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1000, 1000), M(P.grass[1])); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.03; ground.receiveShadow = true; g.add(ground);
  // the main street (two lanes, 5 m) out of the frame toward the camera, the cross street along x at the market
  box(g, [10, 0.08, 150], [0, 0.02, 24], M("#6f737b"));
  for (let z = 96; z > -46; z -= 6) box(g, [0.25, 0.1, 2.6], [0, 0.03, z], M("#e9e4d6"));
  for (let k = 0; k < 7; k++) box(g, [0.9, 0.1, 3.4], [-3.9 + k * 1.3, 0.03, -42], M("#f4f1ea"));          // a zebra crossing before the junction
  box(g, [600, 0.08, 10], [0, 0.02, -51], M("#6f737b"));
  for (let x = -290; x < 290; x += 6) if (Math.abs(x) > 6) box(g, [2.6, 0.1, 0.25], [x, 0.03, -51], M("#e9e4d6"));
  for (const sx of [-1, 1]) {
    box(g, [5, SW, 145], [sx * 7.5, SW / 2, 26.5], M("#cfc8bb"));                                          // sidewalks and their curbs
    box(g, [0.3, SW + 0.06, 145], [sx * 5.1, (SW + 0.06) / 2, 26.5], M("#e9e4d6"));
  }
  for (const sx of [-1, 1]) box(g, [290, SW, 4], [sx * 150, SW / 2, -44], M("#cfc8bb"));
  // shop-houses both sides, facing the street, from the camera end to the junction
  let i = 0;
  for (let z = 92; z > -42; z -= 8.4) { ruko(g, [15, 0, z], -Math.PI / 2, i++); ruko(g, [-15, 0, z], Math.PI / 2, i++); }
  // sidewalk life: planters on the left, power poles and wires on the right, parked motorbikes at the curbs
  for (let z = 86; z > -40; z -= 15) if (Math.abs(z - STALL.z) > 5) planter(g, [-9.0, SW, z], Math.round(z));
  let prev: V3 | null = null;
  for (let z = 90; z > -46; z -= 18) { rod(g, [9.6, SW, z], [9.6, 15, z], 0.18, "#8a8f98"); rod(g, [8.6, 14.2, z], [10.6, 14.2, z], 0.09, "#8a8f98"); if (prev) { rod(g, [8.4, 14.2, prev[2]], [8.4, 13.9, z], 0.03, "#333"); rod(g, [10, 14.2, prev[2]], [10, 13.9, z], 0.03, "#333"); } prev = [9.6, 15, z]; }
  ([[4.2, 30, 0.1, "#e8322a"], [-4.2, 18, Math.PI - 0.1, "#26a944"], [4.2, -22, 0.05, "#ff8fb1"], [-4.2, 40, Math.PI, "#f2c230"], [-4.3, -32, Math.PI + 0.1, "#1d78d8"]] as [number, number, number, string][])
    .forEach(([x, z, r, c]) => motorbike(g, [x, 0, z], r, c, PS));
  stall(g);
  market(g);
  // the town behind: rows of houses on the rising ground, trees, hills, clouds
  for (let k = 0; k < 34; k++) { const x = (k % 2 ? 1 : -1) * (26 + hash(k, 1, 3) * 18), z = 80 - Math.floor(k / 2) * 9; if (k % 5 === 4) tree(g, [x, 0, z], 1.6, k); else hut(g, [x, 0, z], k + 7); }
  for (let k = 0; k < 26; k++) { const x = -120 + k * 10; if (k % 3) hut(g, [x, 1 + hash(k, 3, 3) * 3, -112 - hash(k, 4, 4) * 10], k + 50); else tree(g, [x, 1, -108], 1.8, k); }
  for (let k = 0; k < 11; k++) lp(g, new THREE.ConeGeometry(45 + hash(k, 5, 5) * 30, 50 + hash(k, 6, 6) * 40, 7), k % 2 ? P.pine[0] : P.hills[k % 3], [-240 + k * 48, 20, -230 - hash(k, 7, 7) * 50], 5);
  for (let k = 0; k < 7; k++) { const c: V3 = [-130 + k * 44, 58 + hash(k, 8, 8) * 20, -170 - hash(k, 9, 9) * 40]; for (let n = 0; n < 5; n++) lp(g, new THREE.IcosahedronGeometry(6 * (0.6 + hash(k, n, 1) * 0.5), 0), P.cloud, [c[0] + (n - 2) * 5, c[1] + hash(n, k, 2) * 3, c[2]], 0.6, false); }
  return g;
};
