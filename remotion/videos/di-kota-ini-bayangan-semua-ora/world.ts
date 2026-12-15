/* The set of "Di kota ini, bayangan semua orang bisa ngomong": an alun-alun (a grass field with paved paths) under a tall steel lamp mast and its giant
   bulb, the contest stage, two banyans, the ring road round it and the town facing it, built for this video in code (B105) on the blocky kit, in world
   studs (a person 3.4 tall, B137). Logical (B136): every building faces the ring road: south, Pak Harjo's bakery with his cart on the sidewalk, a
   warung behind the parking row, the ojek base on the corner; east, Pak RT's house behind its yard (an open window) and the electricity poles on the
   sidewalk; north, the hero's house with its porch and the school with its steps and flag; west, the market hall. Busy in three depths (B134): the
   stones, the stalls and the parked scooters in front; the field and the roads; the buildings, then the town rising in terraces (B164) with windows that
   light at night. Nothing here is from the last 10 videos (B42): no tower with a stair, dome, plaza ring, traffic light, gable houses or the kit's motorbike
   (the scooters here are drawn for this video). */
import * as THREE from "three";
import { box, hash, lp, TONE } from "../../src/blocky/lowpoly.ts";
import { label, M, rod, townAround, WALLS, type V3 } from "../../src/blocky/kit.ts";
import { BIKES, CART, FIELD, MARKET_X, MAST, OJEK, PARK_Z, PL, POLES, PORCH, RT_WIN, ROAD, SCHOOL, STAGE, STOOL, SW, WALK, YARD_C } from "./cast.ts";

const P = TONE;
/** the lit windows of the whole town: one material, its glow set per frame in index.tsx (off by day, on at night, out in the dark) */
export const WIN = new THREE.MeshStandardMaterial({ color: "#8ec9e8", emissive: "#ffcf6a", emissiveIntensity: 0, roughness: 0.4, flatShading: true });
const S_EDGE = 22.4;
/** the two streets that leave the ring (x0, x1, z0, z1): north between the hero's house and the school, south between the bakery and the warung */
const STREETS: [number, number, number, number][] = [[-4.5, 1.5, -400, -(FIELD.z + ROAD)], [-8, -2, FIELD.z + ROAD, 400]];                                         // the south sidewalk is wider (z 19..22.4): the cart and the shop fronts

/** a hip-roofed house: walls, a four-sided roof, a door and two windows on its front (+z local) */
const house = (g: THREE.Group, p: V3, ry: number, i: number, w = 8, d = 7, h = 4.6) => {
  const o = new THREE.Group(); o.position.set(...p); o.rotation.y = ry; g.add(o);
  box(o, [w, h, d], [0, h / 2, 0], M(WALLS[(i * 7 + 3) % WALLS.length]));
  const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.hypot(w, d) / 2 + 0.6, 2.6, 4), M(["#a4402a", "#5a6f8a", "#8a5a30", "#3f7a52", "#b0602c"][i % 5]));
  roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, d / w); roof.position.y = h + 1.3; roof.castShadow = true; o.add(roof);
  box(o, [1.3, 2.4, 0.15], [-w * 0.22, 1.2, d / 2 + 0.05], M("#6b4026"));
  box(o, [1.6, 1.2, 0.15], [w * 0.2, 2.5, d / 2 + 0.05], WIN);
  return o;
};
/** a two-storey shop: a flat roof with a parapet, an awning over the open front, a sign, windows upstairs */
const shop = (g: THREE.Group, p: V3, ry: number, i: number, name: string, w = 9) => {
  const o = new THREE.Group(); o.position.set(...p); o.rotation.y = ry; g.add(o);
  const col = WALLS[(i * 3 + 1) % WALLS.length];
  box(o, [w, 7.4, 7], [0, 3.7, -3.5], M(col)); box(o, [w + 0.3, 0.6, 7.3], [0, 7.7, -3.5], M("#f4efe4"));
  box(o, [w - 1.2, 2.8, 0.2], [0, 1.5, 0.02], M("#3a3328"));                                                  // the open front, dark inside
  const aw = new THREE.Mesh(new THREE.BoxGeometry(w, 0.12, 2.2), M(["#e8322a", "#1d78d8", "#26a944", "#f2c230", "#7a5cc8"][i % 5])); aw.position.set(0, 3.4, 1.0); aw.rotation.x = 0.22; aw.castShadow = true; o.add(aw);
  box(o, [w - 1.6, 1.0, 0.2], [0, 4.6, 0.06], label(name, "#fbf6ea", "#2b2b30", 768, 128));
  for (const x of [-w * 0.27, w * 0.27]) box(o, [1.8, 1.3, 0.15], [x, 6.0, 0.06], WIN);
  return o;
};
/** a scooter, drawn for this video: a step-through body with a front shield, a seat, two small wheels, a handlebar (its nose to +z local) */
export const scooter = (g: THREE.Group, p: V3, ry: number, color: string, s = 0.6) => {
  const b = new THREE.Group(); b.position.set(...p); b.rotation.y = ry; b.scale.setScalar(s); g.add(b);
  for (const z of [-1.1, 1.2]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.35, 12), M("#26262b")); w.rotation.z = Math.PI / 2; w.position.set(0, 0.5, z); w.castShadow = true; b.add(w); }
  box(b, [0.8, 0.3, 1.6], [0, 0.75, 0.1], M("#3a3a40"));                       // the floorboard
  box(b, [0.9, 0.9, 1.2], [0, 1.2, -0.75], M(color));                          // the rear body
  box(b, [0.75, 0.22, 1.1], [0, 1.75, -0.7], M("#2a2a2e"));                    // the seat
  box(b, [0.9, 1.6, 0.35], [0, 1.4, 1.05], M(color));                          // the front shield
  box(b, [0.4, 0.3, 0.2], [0, 1.6, 1.25], M("#fff6c8"));                       // the headlamp
  rod(b, [-0.65, 2.35, 1.0], [0.65, 2.35, 1.0], 0.07, "#333");
  return b;
};
/** a banyan, drawn for this video: a thick trunk, flat wide crowns in layers, roots hanging from the boughs */
const banyan = (g: THREE.Group, p: V3, i: number) => {
  lp(g, new THREE.CylinderGeometry(0.9, 1.4, 6, 7), P.trunk, [p[0], p[1] + 3, p[2]], 0.15);
  for (let k = 0; k < 4; k++) { const a = k * 1.57 + i; rod(g, [p[0], p[1] + 5, p[2]], [p[0] + Math.cos(a) * 3.6, p[1] + 6.4, p[2] + Math.sin(a) * 3.6], 0.35, "#7a5a3a"); }
  for (let k = 0; k < 7; k++) { const a = k * 0.9 + i, r = k ? 3.4 : 0; const c = lp(g, new THREE.IcosahedronGeometry(2.6, 1), P.crown[(k + i) % 3], [p[0] + Math.cos(a) * r, p[1] + 7.6 + (k % 2) * 0.8, p[2] + Math.sin(a) * r], 0.4); c.scale.set(1.3, 0.62, 1.3); }
  for (let k = 0; k < 9; k++) { const a = k * 0.7 + i, r = 2.6 + (k % 3) * 0.9; rod(g, [p[0] + Math.cos(a) * r, p[1] + 6.6, p[2] + Math.sin(a) * r], [p[0] + Math.cos(a) * r, p[1] + 2.0 + (k % 4) * 0.6, p[2] + Math.sin(a) * r], 0.06, "#6b4a2b"); }
};
/** the lamp mast: four steel legs tapering up, cross braces, a ladder, a platform and the cage that holds the giant bulb (the bulb is in index.tsx) */
const mast = (g: THREE.Group) => {
  const base = box(g, [4.6, 0.6, 4.6], [0, 0.3, 0], M("#b9b2a4")); base.receiveShadow = true;
  const leg = (y: number) => 1.8 - (y / MAST.top) * 1.1, steel = "#5b6470";
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) rod(g, [sx * leg(0), 0.6, sz * leg(0)], [sx * leg(MAST.top), MAST.top, sz * leg(MAST.top)], 0.14, steel);
  for (let y = 0.6, k = 0; y < MAST.top - 1; y += 2.6, k++) {
    const a = leg(y), b = leg(y + 2.6);
    for (const [x0, z0, x1, z1] of [[1, 1, -1, 1], [-1, 1, -1, -1], [-1, -1, 1, -1], [1, -1, 1, 1]]) {
      rod(g, [x0 * a, y, z0 * a], [x1 * a, y, z1 * a], 0.06, steel);
      rod(g, [x0 * a, y, z0 * a], [x1 * b, y + 2.6, z1 * b], 0.05, steel);
    }
  }
  for (let y = 1.2; y < MAST.top; y += 0.7) rod(g, [-0.35, y, leg(y) + 0.05], [0.35, y, leg(y) + 0.05], 0.035, "#8a929c");   // the ladder's rungs on the south face
  const plat = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.3, 16), M("#4a525c")); plat.position.y = MAST.top + 0.15; plat.castShadow = true; g.add(plat);
  const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 1.0, 1.0, 12), M("#3a3f48")); holder.position.y = MAST.top + 0.8; g.add(holder);
  // the cage round the bulb: six bars and two rings
  const R = MAST.bulbR + 0.35;
  for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; rod(g, [Math.cos(a) * R, MAST.top + 0.3, Math.sin(a) * R], [Math.cos(a) * R * 0.5, MAST.bulbY + R + 0.4, Math.sin(a) * R * 0.5], 0.06, "#3a3f48"); }
  for (const y of [MAST.bulbY - 0.6, MAST.bulbY + 0.9]) { const r = new THREE.Mesh(new THREE.TorusGeometry(R * (y > MAST.bulbY ? 0.86 : 0.97), 0.06, 6, 32), M("#3a3f48")); r.rotation.x = Math.PI / 2; r.position.y = y; g.add(r); }
};
/** the contest stage: a wooden deck with steps, a striped skirt, two loudspeakers, the banner on two poles behind it */
const stage = (g: THREE.Group) => {
  const cz = (STAGE.z0 + STAGE.z1) / 2, d = STAGE.z1 - STAGE.z0;
  box(g, [STAGE.w, STAGE.h, d], [0, STAGE.h / 2, cz], M("#a8743e"));
  for (let k = 0; k < 10; k++) box(g, [STAGE.w / 10, STAGE.h - 0.1, 0.05], [-STAGE.w / 2 + (k + 0.5) * STAGE.w / 10, (STAGE.h - 0.1) / 2, STAGE.z1 + 0.03], M(k % 2 ? "#e8322a" : "#fbf6ea"));
  for (let k = 0; k < 3; k++) box(g, [2, (STAGE.h / 3) * (k + 1), 0.6], [STAGE.w / 2 - 1.4, (STAGE.h / 6) * (k + 1), STAGE.z1 + 0.3 + (2 - k) * 0.6], M("#8a5a30"));
  for (const x of [-STAGE.w / 2 + 0.3, STAGE.w / 2 - 0.3]) rod(g, [x, STAGE.h, STAGE.z0 + 0.2], [x, STAGE.h + 4.6, STAGE.z0 + 0.2], 0.1, "#3a3f48");
  box(g, [STAGE.w - 0.4, 1.5, 0.1], [0, STAGE.h + 3.7, STAGE.z0 + 0.2], label("LOMBA TERIAK BAYANGAN", "#1d1a3a", "#ffd23a", 1024, 160));
  for (const s of [-1, 1]) { const sp = box(g, [1.1, 1.8, 1.0], [s * (STAGE.w / 2 + 0.8), 0.9, STAGE.z1 - 0.8], M("#26262b")); sp.castShadow = true; for (const y of [0.55, 1.3]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 14), M("#5b5f68")); c.rotation.x = Math.PI / 2; c.position.set(s * (STAGE.w / 2 + 0.8), y, STAGE.z1 - 0.28); g.add(c); } }
  rod(g, [0.4, STAGE.h, STAGE.z1 - 0.9], [0.4, STAGE.h + 2.6, STAGE.z1 - 0.9], 0.04, "#2a2a2e");     // the microphone stand
  const mic = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), M("#2a2a2e")); mic.position.set(0.4, STAGE.h + 2.7, STAGE.z1 - 0.9); g.add(mic);
};
/** Pak Harjo's bread cart: a glass case on a wooden box, two bicycle wheels, the push bar, its sign, loaves inside */
const cart = (g: THREE.Group) => {
  const o = new THREE.Group(); o.position.set(...CART); o.rotation.y = Math.PI; g.add(o);   // its front (+z local) faces the field (-z)
  box(o, [2.6, 1.0, 1.3], [0, 1.3, 0], M("#c8803a"));
  box(o, [2.5, 1.0, 1.2], [0, 2.3, 0], new THREE.MeshStandardMaterial({ color: "#d8f0ff", transparent: true, opacity: 0.35, roughness: 0.1 }));
  box(o, [2.7, 0.12, 1.4], [0, 2.85, 0], M("#fbf6ea"));
  box(o, [2.4, 0.6, 0.08], [0, 3.3, 0], label("ROTI", "#e8322a", "#fbf6ea", 512, 150));
  for (let k = 0; k < 6; k++) { const l = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.5, 3, 8), M(k % 2 ? "#d99a4a" : "#c07a30")); l.rotation.z = Math.PI / 2; l.position.set(-0.8 + (k % 3) * 0.8, 2.0 + Math.floor(k / 3) * 0.3, (k % 2) * 0.3 - 0.15); o.add(l); }
  for (const z of [-0.72, 0.72]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.07, 6, 16), M("#26262b")); w.position.set(0, 0.6, z); o.add(w); }
  rod(o, [-1.3, 1.6, -0.7], [-2.2, 1.9, -0.7], 0.05, "#5a3a22"); rod(o, [-1.3, 1.6, 0.7], [-2.2, 1.9, 0.7], 0.05, "#5a3a22");
  // the stool beside it
  const st = new THREE.Group(); st.position.set(...STOOL); g.add(st);
  box(st, [0.9, 0.12, 0.9], [0, 1.0, 0], M("#3a7a9a")); for (const x of [-0.35, 0.35]) for (const z of [-0.35, 0.35]) box(st, [0.1, 1.0, 0.1], [x, 0.5, z], M("#2a5a72"));
};
/** a stool where the meeting sits */
const stool = (g: THREE.Group, p: V3, c: string) => { box(g, [0.8, 0.12, 0.8], [p[0], p[1] + 1.0, p[2]], M(c)); for (const x of [-0.3, 0.3]) for (const z of [-0.3, 0.3]) box(g, [0.1, 1.0, 0.1], [p[0] + x, p[1] + 0.5, p[2] + z], M("#5a3a22")); };
/** Pak RT's house: the front wall at x RT_WIN[0] facing -x with a wide open window (he stands behind it), a dark room, the rest solid; a low fence and a sign */
const rtHouse = (g: THREE.Group) => {
  const x = RT_WIN[0], z = RT_WIN[2], c = M("#ffe08a");
  box(g, [0.3, 1.6, 10], [x + 0.15, SW + 0.8, z], c);                                   // under the window
  box(g, [0.3, 1.4, 10], [x + 0.15, SW + 4.0, z], c);                                   // over it
  box(g, [0.3, 1.8, 3.4], [x + 0.15, SW + 2.5, z - 3.3], c); box(g, [0.3, 1.8, 3.4], [x + 0.15, SW + 2.5, z + 3.3], c);
  box(g, [0.35, 0.2, 3.4], [x + 0.1, SW + 1.62, z], M("#8a5a30"));                       // the sill
  box(g, [3, 4.7, 0.3], [x + 1.5, SW + 2.35, z - 4.85], c); box(g, [3, 4.7, 0.3], [x + 1.5, SW + 2.35, z + 4.85], c);
  box(g, [0.3, 4.7, 10], [x + 3.0, SW + 2.35, z], M("#e8d2a8"));                        // the room's back wall
  box(g, [3, 0.1, 10], [x + 1.5, SW + 0.05, z], M("#6b4a3a"));
  box(g, [8, 4.7, 10], [x + 7.15, SW + 2.35, z], c);                                     // the rest of the house
  const roof = new THREE.Mesh(new THREE.ConeGeometry(8.6, 2.8, 4), M("#3f7a52")); roof.rotation.y = Math.PI / 4; roof.scale.set(1.25, 1, 1.12); roof.position.set(x + 5.5, SW + 4.7 + 1.4, z); roof.castShadow = true; g.add(roof);
  box(g, [0.15, 0.9, 2.6], [x - 0.1, SW + 5.0, z + 2.6], label("RUMAH PAK RT", "#2f5d8a", "#ffffff", 768, 160)).rotation.y = 0;
  // the low fence along the sidewalk with a gate gap, the meeting's stools
  for (let k = -5; k <= 5; k++) if (Math.abs(k) > 1) box(g, [0.12, 1.0, 0.12], [26.2, SW + 0.5, z + k * 1.0], M("#f4efe4"));
  for (const s of [-1, 1]) box(g, [0.08, 0.12, 3.9], [26.2, SW + 0.8, z + s * 3.45], M("#f4efe4"));
  [0.4, 2.5, 4.4].forEach((a, i) => stool(g, [YARD_C[0] + Math.cos(a) * 2.3, SW, YARD_C[2] + Math.sin(a) * 2.3], ["#e8822a", "#2bb5a8", "#c0392b"][i]));
};
/** the electricity poles: concrete posts with a cross-arm and insulators, wires slack between them and on past the set */
const poles = (g: THREE.Group) => {
  const top = 8.2, ends: V3[] = [[POLES[0][0], 0, POLES[0][2] - 14], ...POLES, [POLES[2][0], 0, POLES[2][2] + 14]];
  for (const p of POLES) {
    rod(g, [p[0], SW, p[2]], [p[0], top, p[2]], 0.16, "#c8c2b4");
    rod(g, [p[0] - 1.3, top - 0.6, p[2]], [p[0] + 1.3, top - 0.6, p[2]], 0.08, "#5b5f68");
    for (const dx of [-1.1, 0, 1.1]) { const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.25, 6), M("#e6e1d6")); ins.position.set(p[0] + dx, top - 0.4, p[2]); g.add(ins); }
  }
  for (let k = 0; k < ends.length - 1; k++) for (const dx of [-1.1, 1.1]) {
    const a = ends[k], b = ends[k + 1], pts = Array.from({ length: 9 }, (_, i) => { const u = i / 8; return new THREE.Vector3(a[0] + dx, top - 0.3 - Math.sin(Math.PI * u) * 0.7, a[2] + (b[2] - a[2]) * u); });
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.03, 4), M("#26262b")));
  }
};
/** the school: a long one-storey building with a deep roof, its three steps, its name, a flag pole */
const school = (g: THREE.Group) => {
  const x = SCHOOL.x, f = SCHOOL.front;
  box(g, [18, 5.2, 9], [x, SW + 2.6, f - 4.5], M("#fbf6ea"));
  const roof = new THREE.Mesh(new THREE.ConeGeometry(11.6, 3, 4), M("#c0392b")); roof.rotation.y = Math.PI / 4; roof.scale.set(1.12, 1, 0.62); roof.position.set(x, SW + 5.2 + 1.5, f - 4.5); roof.castShadow = true; g.add(roof);
  box(g, [8, 1.2, 0.2], [x, SW + 4.3, f + 0.06], label("SD NEGERI 1", "#26a944", "#ffffff", 768, 128));
  for (const dx of [-6.5, -3.5, 3.5, 6.5]) box(g, [2, 1.6, 0.15], [x + dx, SW + 2.6, f + 0.06], WIN);
  box(g, [2.2, 3, 0.15], [x, SW + 1.5 + 1.2, f + 0.06], M("#6b4026"));
  SCHOOL.steps.forEach((z, k) => box(g, [10, SCHOOL.rise * (k + 1), 1.0], [x, SW + (SCHOOL.rise * (k + 1)) / 2, z], M(["#d8d0c0", "#cfc6b4", "#c6bca8"][k])));
  box(g, [10, SCHOOL.rise * 3, 1.0], [x, SW + SCHOOL.rise * 1.5, f + 0.5], M("#c6bca8"));
  rod(g, [x - 8, SW, f + 3], [x - 8, SW + 9, f + 3], 0.07, "#d8d8d8");
  box(g, [1.6, 0.5, 0.04], [x - 7.15, SW + 8.5, f + 3], M("#e8322a")); box(g, [1.6, 0.5, 0.04], [x - 7.15, SW + 8.0, f + 3], M("#fbf6ea"));
};
/** the hero's house: a hip-roofed house set back behind a raised porch with a bench and a lamp; a pot of flowers */
const heroHouse = (g: THREE.Group) => {
  const [x, y, z] = PORCH;
  house(g, [x, SW, -28.2], 0, 9, 10, 7.2, 4.8);
  box(g, [10, 0.3, 4.2], [x, SW + 0.15, -22.7], M("#c9a98a"));
  box(g, [10.4, 0.15, 4.6], [x, SW + 4.2, -22.9], M("#8a5a30")); for (const dx of [-4.8, 4.8]) rod(g, [x + dx, y, -21.0], [x + dx, SW + 4.2, -21.0], 0.1, "#6b4a2b");
  const bench = new THREE.Group(); bench.position.set(x - 0.8, y, z - 0.15); g.add(bench);
  box(bench, [3.4, 0.14, 0.9], [0, 1.0, 0], M("#7a4a26")); box(bench, [3.4, 0.9, 0.12], [0, 1.6, -0.45], M("#7a4a26"));
  for (const dx of [-1.5, 1.5]) for (const dz of [-0.35, 0.35]) box(bench, [0.12, 1.0, 0.12], [dx, 0.5, dz], M("#5a3a22"));
  for (const dx of [-4, 3.6]) { box(g, [0.7, 0.6, 0.7], [x + dx, y + 0.3, -21.4], M("#c0573a")); lp(g, new THREE.IcosahedronGeometry(0.45, 0), P.crown[1], [x + dx, y + 0.9, -21.4], 0.1); }   // two planters by the steps
};
/** the market hall: a long roof on posts open to the field, stalls with heaps of produce under it, its sign */
const market = (g: THREE.Group) => {
  const x0 = MARKET_X, depth = 12, len = 26;
  box(g, [depth, 0.2, len], [x0 - depth / 2, SW + 0.1, 0], M("#cfc6b4"));
  for (let z = -len / 2; z <= len / 2; z += 4.33) for (const dx of [-0.3, -depth + 0.3]) rod(g, [x0 + dx, SW, z], [x0 + dx, SW + 5.4, z], 0.16, "#7a5a3a");
  const roof = new THREE.Mesh(new THREE.ConeGeometry(depth * 0.75, 3.2, 4, 1), M("#5a6f8a")); roof.rotation.y = Math.PI / 4; roof.scale.set(1.0, 1, len / depth); roof.position.set(x0 - depth / 2, SW + 5.4 + 1.6, 0); roof.castShadow = true; g.add(roof);
  box(g, [0.2, 1.3, 7], [x0 + 0.1, SW + 6.2, 0], label("PASAR", "#e8822a", "#ffffff", 768, 140));
  const heaps = ["#e8322a", "#f2c230", "#26a944", "#e8822a", "#7a3a8a", "#c8803a"];
  for (let k = 0; k < 6; k++) {
    const z = -10 + k * 4, t = box(g, [2.2, 1.0, 3.2], [x0 - 1.8, SW + 0.5, z], M("#8a5a30"));
    t.castShadow = true;
    for (let n = 0; n < 5; n++) lp(g, new THREE.IcosahedronGeometry(0.3, 0), heaps[(k + n) % 6], [x0 - 1.4 - (n % 2) * 0.7, SW + 1.2, z - 1.0 + n * 0.5], 0.05);
  }
};
/** the ojek base: a tin roof on four posts, a long bench, its sign; two scooters parked beside it */
const ojek = (g: THREE.Group) => {
  const [x, y, z] = OJEK;
  for (const dx of [-2.6, 2.6]) for (const dz of [-1.4, 1.4]) rod(g, [x + dx, y, z + dz], [x + dx, y + 3.6, z + dz], 0.08, "#3a3f48");
  box(g, [6, 0.12, 3.4], [x, y + 3.65, z], M("#2bb5a8")).rotation.x = -0.08;
  box(g, [4.6, 0.14, 0.8], [x, y + 1.0, z + 0.4], M("#8a5a30")); for (const dx of [-2, 2]) box(g, [0.14, 1.0, 0.7], [x + dx, y + 0.5, z + 0.4], M("#5a3a22"));
  box(g, [4.0, 0.7, 0.1], [x, y + 4.15, z - 1.5], label("PANGKALAN OJEK", "#1d1a1c", "#f2c230", 768, 128));
  scooter(g, [x - 4.4, y, z - 0.6], Math.PI * 0.9, "#26a944"); scooter(g, [x + 4.2, y, z - 0.4], -Math.PI * 0.9, "#26a944");
};

export const buildTown = () => {
  const g = new THREE.Group();
  const fx = FIELD.x, fz = FIELD.z, rx = fx + ROAD, rz = fz + ROAD;
  // the ring road (asphalt under everything), its dashes; the field on top, its paths and white stones
  box(g, [2 * rx, 0.08, 2 * rz], [0, 0, 0], M("#5d6168"));
  for (const [x0, x1, z0, z1] of STREETS) box(g, [x1 - x0, 0.08, z1 - z0], [(x0 + x1) / 2, 0, (z0 + z1) / 2], M("#5d6168"));
  for (let x = -rx + 2; x < rx; x += 5) for (const z of [-(fz + ROAD / 2), fz + ROAD / 2]) box(g, [2.4, 0.1, 0.22], [x, 0.01, z], M("#e9e4d6"));
  for (let z = -rz + 2; z < rz; z += 5) for (const x of [-(fx + ROAD / 2), fx + ROAD / 2]) box(g, [0.22, 0.1, 2.4], [x, 0.01, z], M("#e9e4d6"));
  box(g, [2 * fx, 0.1, 2 * fz], [0, 0, 0], M("#7fbf4f"));
  for (const [w, d] of [[2.4, 2 * fz], [2 * fx, 2.4]] as [number, number][]) box(g, [w, 0.12, d], [0, 0.005, 0], M("#d8cdb6"));
  const ring = new THREE.Mesh(new THREE.RingGeometry(3.2, 5.0, 32), M("#d8cdb6")); ring.rotation.x = -Math.PI / 2; ring.position.y = PL + 0.012; g.add(ring);
  for (let x = -fx + 1; x <= fx - 1; x += 2.5) for (const z of [-fz + 0.4, fz - 0.4]) if (Math.abs(x) > 2) box(g, [0.5, 0.32, 0.5], [x, PL + 0.16, z], M("#f4f1ea"));
  for (let z = -fz + 1; z <= fz - 1; z += 2.5) for (const x of [-fx + 0.4, fx - 0.4]) if (Math.abs(z) > 2) box(g, [0.5, 0.32, 0.5], [x, PL + 0.16, z], M("#f4f1ea"));
  // the sidewalks (south one wide) and the lots beyond them
  const walk = M("#d8d0c0"), lot = M("#9cc46a");
  const span = (x0: number, x1: number, d: number, z: number, m: THREE.Material, y = SW / 2) => box(g, [x1 - x0, SW, d], [(x0 + x1) / 2, y, z], m);
  span(-124, STREETS[1][0], S_EDGE - rz, (rz + S_EDGE) / 2, walk); span(STREETS[1][1], 124, S_EDGE - rz, (rz + S_EDGE) / 2, walk);
  span(-124, STREETS[0][0], WALK, -(rz + WALK / 2), walk); span(STREETS[0][1], 124, WALK, -(rz + WALK / 2), walk);
  box(g, [WALK, SW, 2 * rz], [-(rx + WALK / 2), SW / 2, 0], walk); box(g, [WALK, SW, 2 * rz], [rx + WALK / 2, SW / 2, 0], walk);
  span(-124, STREETS[1][0], 18, S_EDGE + 9, lot, SW / 2 - 0.01); span(STREETS[1][1], 124, 18, S_EDGE + 9, lot, SW / 2 - 0.01);
  span(-124, STREETS[0][0], 24, -(rz + WALK + 12), lot, SW / 2 - 0.01); span(STREETS[0][1], 124, 24, -(rz + WALK + 12), lot, SW / 2 - 0.01);
  for (const s of [-1, 1]) { box(g, [60, SW, 2 * rz], [s * (rx + WALK + 30), SW / 2 - 0.01, 0], lot); }
  // the field's things: the mast, the stage, the banyans
  mast(g); stage(g); banyan(g, [-10, PL, -7.5], 0); banyan(g, [10.5, PL, -8], 2);
  // south: the bakery and its cart, a warung behind the parking row, two more shops, the ojek base; the parked scooters
  const bak = shop(g, [-15, SW, S_EDGE + 0.2], Math.PI, 0, "TOKO ROTI HARJO", 9.4);
  box(bak, [3, 1.0, 0.12], [0, 1.0, 1.6], M("#c8803a"));
  cart(g);
  shop(g, [7.5, SW, S_EDGE + 0.2], Math.PI, 2, "WARUNG BU TINAH", 10); shop(g, [-27, SW, S_EDGE + 0.2], Math.PI, 3, "BENGKEL", 8.6);
  BIKES.slice(0, 4).forEach((x, i) => scooter(g, [x, 0.04, PARK_Z], Math.PI, ["#e8322a", "#1d78d8", "#f2c230", "#7a5cc8"][i]));
  box(g, [12, 0.04, 0.12], [7.6, 0.04, PARK_Z - 1.6], M("#f4f1ea"));
  ojek(g);
  // east: Pak RT's house and yard, houses on either side; the poles
  rtHouse(g);
  house(g, [31.5, SW, -16], -Math.PI / 2, 1); house(g, [31.5, SW, 10.5], -Math.PI / 2, 5); house(g, [42.5, SW, -16], -Math.PI / 2, 6, 8, 7, 6.4);
  poles(g);
  // north: the hero's house, the school, a warung kopi and two houses
  heroHouse(g); school(g);
  house(g, [-27, SW, -26], 0, 7); house(g, [28, SW, -26], 0, 8);
  // west: the market hall, houses either side of it
  market(g); house(g, [-31, SW, -18], Math.PI / 2, 2); house(g, [-31, SW, 16.5], Math.PI / 2, 3);
  // behind the town (B164): terraces of houses up to the hills, their windows the same lit material
  g.add(townAround({ set: [-50, -44, 50, 40], clear: [[-400, -rz, 400, rz], ...STREETS.map(([x0, x1, z0, z1]) => [x0, z0, x1, z1] as [number, number, number, number])], margin: 2, reach: 72, rise: 0.45, seed: 23, window: WIN }).g);
  for (let k = 0; k < 7; k++) { const h = new THREE.Mesh(new THREE.ConeGeometry(70 + hash(k, 2, 3) * 40, 50 + hash(k, 5, 1) * 35, 7), M(P.hills[k % 3])); h.position.set(-300 + k * 100, 20, -260 - hash(k, 1, 1) * 60); g.add(h); }
  return g;
};

/** the night sky's stars and the moon (shown at night) */
export const buildSky = () => {
  const g = new THREE.Group(), pts: number[] = [];
  for (let k = 0; k < 420; k++) { const a = hash(k, 1, 2) * Math.PI * 2, e = 0.12 + hash(k, 3, 4) * 1.2, r = 700; pts.push(Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  g.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: "#fff6d8", size: 2.2, sizeAttenuation: false, fog: false })));
  const moon = new THREE.Mesh(new THREE.SphereGeometry(18, 20, 14), new THREE.MeshBasicMaterial({ color: "#fff3c8", fog: false })); moon.position.set(-160, 230, -520); g.add(moon);
  return g;
};
