/* The set of "Di kota ini semuanya abu-abu": a round plaza with a tall white tower (a spiral stair outside, a clock, a platform with a little dome and
   the town's one flower), built for this video in code (B105) on the blocky kit, in world studs (a person 3.4 tall, B137). Everything is built in its
   real colours: index.tsx greys the whole picture in the shader and lets the colour back in from the flower (the wave). Logical (B136): a ring road round
   the plaza meets the east street and, through a short link, the south street; the east street meets the avenue, the avenue crosses the south street at
   the traffic light; every building faces a road: the balai kota (north, its wide stair), the market hall (west, its yard and Mang Karta's banana cart),
   two rows of shop-houses on the diagonals, houses along the south street (the hero's, the wedding house with its tent) and between the streets.
   Busy in three depths (B134): planters, bollards, the cart in front; the plaza and the roads; the buildings, then the town rising in terraces (B164),
   hills and clouds behind. Nothing here is from the last 10 videos (B42): no square plaza, clock block, stall tarps, benches, lamp posts or volcano. */
import * as THREE from "three";
import { box, hash, lp, TONE } from "../../src/blocky/lowpoly.ts";
import { gable, label, M, rod, townAround, tree, WALLS, type V3 } from "../../src/blocky/kit.ts";
import { CART, CHAIR, HOME, LIGHT, PL, PLAQUE, PLAZA_R, RING, STAIR, STOPX, SW, TAP, TOWER, WALK_R, WED } from "./cast.ts";

const P = TONE;
const flat = (geo: THREE.BufferGeometry, mat: THREE.Material, y: number, g: THREE.Group, x = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; g.add(m); return m; };

/** the tower: a plinth, a white shaft with brick bands, the spiral stair (two turns from the north side) with its rail, the clock, the plaque, the platform,
    its railing and the little dome (the bell and the flower are animated in index.tsx) */
const tower = (g: THREE.Group) => {
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.2, 0.6, 24), M("#b9a48a")); plinth.position.y = 0.3; plinth.receiveShadow = true; g.add(plinth);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(TOWER.r * 0.92, TOWER.r, TOWER.top, 24), M("#f4efe4")); shaft.position.y = TOWER.top / 2; shaft.castShadow = true; shaft.receiveShadow = true; g.add(shaft);
  for (let y = 3; y < TOWER.top; y += 4.5) { const b = new THREE.Mesh(new THREE.CylinderGeometry(TOWER.r + 0.05, TOWER.r + 0.05, 0.35, 24), M("#c0573a")); b.position.y = y; g.add(b); }
  const N = 84;
  const steps = new THREE.Group(); g.add(steps);
  for (let k = 0; k < N; k++) {
    const s = (k + 0.5) / N, th = Math.PI + s * TOWER.turns * 2 * Math.PI, y = PL + s * TOWER.top;
    const st = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.22, 2.3), M(k % 2 ? "#d9cdb6" : "#e6dcc8"));
    st.position.set(TOWER.stairR * Math.sin(th), y, TOWER.stairR * Math.cos(th)); st.rotation.y = th; st.castShadow = true; st.receiveShadow = true; steps.add(st);
    if (k % 3 === 0) rod(steps, [4.35 * Math.sin(th), y, 4.35 * Math.cos(th)], [4.35 * Math.sin(th), y + 1.1, 4.35 * Math.cos(th)], 0.05, "#2f5d8a");
  }
  const rail = new THREE.CatmullRomCurve3(Array.from({ length: 96 }, (_, i) => { const s = i / 95, th = Math.PI + s * TOWER.turns * 2 * Math.PI; return new THREE.Vector3(4.35 * Math.sin(th), PL + s * TOWER.top + 1.1, 4.35 * Math.cos(th)); }));
  const rm = new THREE.Mesh(new THREE.TubeGeometry(rail, 300, 0.07, 6), M("#2f5d8a")); rm.castShadow = true; g.add(rm);
  // the clock on the south face (its hands are in index.tsx), and the plaque under it
  const cf = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.2, 32), M("#fffbea")); cf.rotation.x = Math.PI / 2; cf.position.set(0, TOWER.clockY, TOWER.r + 0.05); g.add(cf);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.14, 6, 32), M("#2f5d8a")); ring.position.set(0, TOWER.clockY, TOWER.r + 0.16); g.add(ring);
  for (let h = 0; h < 12; h++) { const a = (h / 12) * Math.PI * 2; box(g, [0.12, h % 3 ? 0.22 : 0.4, 0.04], [Math.sin(a) * 1.3, TOWER.clockY + Math.cos(a) * 1.3, TOWER.r + 0.18], M("#1d1a1c")).rotation.z = -a; }
  box(g, [3.0, 0.9, 0.12], PLAQUE, label("DILARANG SENTUH BUNGA", "#2f5d8a", "#ffffff", 1024, 300));
  // the platform at the top, its railing, the little dome on four posts
  const plat = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 4.2, 0.4, 32), M("#d9cdb6")); plat.position.y = TOWER.top; plat.castShadow = true; plat.receiveShadow = true; g.add(plat);
  const rr = new THREE.Mesh(new THREE.TorusGeometry(4.3, 0.08, 6, 48), M("#2f5d8a")); rr.rotation.x = Math.PI / 2; rr.position.y = TOWER.top + 1.25; g.add(rr);
  for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2; if (Math.abs(Math.sin(a + Math.PI / 2)) < 0.2 && Math.cos(a + Math.PI / 2) < 0) continue; rod(g, [4.3 * Math.cos(a), TOWER.top, 4.3 * Math.sin(a)], [4.3 * Math.cos(a), TOWER.top + 1.25, 4.3 * Math.sin(a)], 0.05, "#2f5d8a"); }
  for (const a of [0.785, 2.356, 3.927, 5.498]) rod(g, [2.7 * Math.cos(a), TOWER.top + 0.2, 2.7 * Math.sin(a)], [2.7 * Math.cos(a), TOWER.top + 4.4, 2.7 * Math.sin(a)], 0.14, "#f4efe4");
  const dome = new THREE.Mesh(new THREE.SphereGeometry(3.1, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), M("#2f8a6a")); dome.position.y = TOWER.top + 4.4; dome.castShadow = true; g.add(dome);
  const lip = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 0.3, 24), M("#f4efe4")); lip.position.y = TOWER.top + 4.4; g.add(lip);
  rod(g, [0, TOWER.top + 7.4, 0], [0, TOWER.top + 8.8, 0], 0.08, "#f2c230");
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), M("#f2c230")); ball.position.y = TOWER.top + 8.9; g.add(ball);
};

/** the balai kota: a two-storey white hall with a portico, a red roof, its name, two flags; the wide stair (six steps) and the landing in front */
const balaiKota = (g: THREE.Group) => {
  const b = new THREE.Group(); b.position.set(0, 0, -44); g.add(b);
  box(b, [30, 10, 18], [0, 5, 0], M("#fbf6ea"));
  const roof = new THREE.Mesh(gable(32, 20, 5), M("#c0392b")); roof.position.y = 10; roof.castShadow = true; b.add(roof);
  box(b, [14, 1.6, 0.3], [0, 8.2, 9.1], label("BALAI KOTA", "#2f5d8a", "#ffffff", 1024, 140));
  for (const x of [-11, -7, 7, 11]) for (const y of [3.4, 7.0]) box(b, [2.2, 2.0, 0.2], [x, y, 9.05], M("#7fc4f5"));
  box(b, [3, 4.2, 0.2], [0, 4.7, 9.05], M("#8a4a24"));
  for (const x of [-5, -2.4, 2.4, 5]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 7, 10), M("#ffffff")); c.position.set(x, 2.6 + 3.5, 9.6); c.castShadow = true; b.add(c); }
  box(b, [12, 0.6, 2.2], [0, 9.8, 9.8], M("#f4efe4"));
  // the stair and the landing (world z: STAIR.z0 the bottom step's front, STAIR.z1 the top's)
  const n = 6, rise = STAIR.top / n;
  for (let k = 0; k < n; k++) box(g, [12, SW + rise * (k + 1), 1], [0, (SW + rise * (k + 1)) / 2, STAIR.z0 - 0.5 - k], M(k % 2 ? "#d8d2c6" : "#e6e0d4"));
  box(g, [16, SW + STAIR.top, 1.6], [0, (SW + STAIR.top) / 2, STAIR.z1 - 0.8], M("#e6e0d4"));
  for (const x of [-6.6, 6.6]) box(g, [0.6, 1.0 + STAIR.top, 7.4], [x, (1 + STAIR.top) / 2, (STAIR.z0 + STAIR.z1) / 2 - 0.6], M("#cfc7b8"));
  for (const x of [-12, 12]) { rod(g, [x, 0, -33], [x, 13, -33], 0.12, "#e9e4d6"); box(g, [0.05, 1.2, 2.4], [x, 12.2, -31.7], M("#e8322a")); box(g, [0.05, 1.2, 2.4], [x, 11.0, -31.7], M("#ffffff")); }
};

/** the market hall: an open front of columns, a sawtooth of three gable roofs, its sign, and inside three rows of stalls: fruit, cloth and plastic ware */
const market = (g: THREE.Group) => {
  const x0 = -30, x1 = -46, zc = 0, len = 32;
  box(g, [16, SW, len], [(x0 + x1) / 2, SW / 2 + 0.01, zc], M("#d8cfc0"));
  box(g, [0.4, 6.4, len], [x1 + 0.2, 3.2, zc], M("#f0e2c8"));
  for (const z of [-16, 16]) box(g, [16, 6.4, 0.4], [(x0 + x1) / 2, 3.2, z], M("#f0e2c8"));
  for (let z = -16; z <= 16; z += 4) { rod(g, [x0 + 0.3, 0, z], [x0 + 0.3, 6.4, z], 0.22, "#5a7d9a"); rod(g, [-38, 0, z], [-38, 6.4, z], 0.18, "#5a7d9a"); }
  for (const z of [-10.67, 0, 10.67]) { const r = new THREE.Mesh(gable(17, 11.2, 3.2), M("#3a7d6a")); r.rotation.y = Math.PI / 2; r.position.set((x0 + x1) / 2, 6.4, z); r.rotation.y = 0; r.castShadow = true; g.add(r); }
  box(g, [0.3, 1.4, 9], [x0 + 0.1, 7.2, 0], label("PASAR KOTA", "#e8822a", "#ffffff", 1024, 160)).rotation.y = Math.PI / 2;
  // stalls (tables), each with its own goods
  const table = (x: number, z: number, w: number) => { box(g, [2.4, 0.15, w], [x, 1.25, z], M("#b9895a")); for (const dz of [-w / 2 + 0.3, w / 2 - 0.3]) for (const dx of [-1, 1]) box(g, [0.15, 1.2, 0.15], [x + dx, 0.6 + SW, z + dz], M("#8a5a30")); };
  // fruit: oranges, watermelons, mangoes
  table(-34, -9, 6); table(-34, 9, 6);
  for (let k = 0; k < 18; k++) lp(g, new THREE.IcosahedronGeometry(0.24, 0), "#f28a1c", [-34.6 + (k % 3) * 0.55, 1.5 + Math.floor(k / 9) * 0.2, -11.4 + (k % 9) * 0.55], 0.04);
  for (let k = 0; k < 4; k++) lp(g, new THREE.IcosahedronGeometry(0.5, 1), "#2f8a3a", [-33.4, 1.75, -8.6 + k * 1.1], 0.06);
  for (let k = 0; k < 12; k++) lp(g, new THREE.IcosahedronGeometry(0.26, 0), k % 2 ? "#e6c23a" : "#9ac23a", [-34.4 + (k % 3) * 0.5, 1.5, 7 + Math.floor(k / 3) * 0.9], 0.05);
  // cloth: rolls of bright fabric lying on the table, bolts standing behind
  table(-38.6, -6, 7); table(-38.6, 6, 7);
  const cloth = ["#e8322a", "#1d78d8", "#f2c230", "#2bb5a8", "#7a5cc8", "#ff8fb1", "#26a944", "#f6a623"];
  for (let k = 0; k < 8; k++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 2.0, 10), M(cloth[k])); c.rotation.x = Math.PI / 2; c.rotation.z = Math.PI / 2; c.position.set(-38.6, 1.6, -8.6 + k * 0.62); c.castShadow = true; g.add(c); }
  for (let k = 0; k < 8; k++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 2.4, 10), M(cloth[(k + 3) % 8])); c.position.set(-39.6, 2.6, 3.2 + k * 0.7); c.castShadow = true; g.add(c); }
  // plastic ware: stacks of buckets and basins
  table(-43, 0, 10);
  const plast = ["#1d78d8", "#e8322a", "#26a944", "#f2c230", "#ff8fb1"];
  for (let k = 0; k < 10; k++) for (let h = 0; h < 3; h++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.32, 0.5, 12), M(plast[(k + h) % 5])); b.position.set(-43 + (k % 2 ? 0.5 : -0.5), 1.6 + h * 0.28, -4.4 + k * 0.95); g.add(b); }
};

/** Mang Karta's banana cart: a wooden body on two wheels, a little roof on four posts, bunches lying and hanging, the two boards ABU TUA and ABU MUDA */
const BANANA = (c: string) => M(c);
export const bunch = (g: THREE.Group, p: V3, color: string, s = 1, hang = false) => {
  const b = new THREE.Group(); b.position.set(...p); b.scale.setScalar(s); g.add(b);
  rod(b, [0, hang ? 0.5 : 0, 0], [0, hang ? -0.2 : 0.25, 0], 0.06, "#6b5a2a");
  for (let k = 0; k < 9; k++) {
    const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.42, 3, 6), BANANA(color)); const a = (k - 4) * 0.22;
    f.position.set(Math.sin(a) * 0.22, hang ? -0.25 - Math.floor(k / 3) * 0.14 : 0.08 + 0.06 * Math.floor(k / 3), Math.cos(a) * 0.22 - 0.1);
    f.rotation.set(hang ? -0.4 : 1.25, a, 0.2 * (k % 2 ? 1 : -1)); f.castShadow = true; b.add(f);
  }
  return b;
};
const cart = (g: THREE.Group) => {
  const c = new THREE.Group(); c.position.set(...CART); c.rotation.y = Math.PI / 2; g.add(c);   // its front (+z local) faces +x, the plaza
  box(c, [3.2, 0.7, 1.6], [0, 1.15, 0], M("#c98a4a")); box(c, [3.3, 0.12, 1.7], [0, 1.55, 0], M("#8a5a30"));
  for (const x of [-1.75, 1.75]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.1, 6, 14), M("#3a3a40")); w.rotation.y = Math.PI / 2; w.position.set(x, 0.62, -0.1); c.add(w); }
  rod(c, [-1.2, 1.1, -0.8], [-1.6, 0.9, -2.2], 0.05, "#8a5a30"); rod(c, [1.2, 1.1, -0.8], [1.6, 0.9, -2.2], 0.05, "#8a5a30");
  for (const x of [-1.5, 1.5]) for (const z of [-0.7, 0.7]) rod(c, [x, 1.55, z], [x, 3.4, z], 0.05, "#6b4a2b");
  box(c, [3.6, 0.1, 2.0], [0, 3.45, 0], M("#e8822a"));
  rod(c, [-1.5, 3.2, 0.7], [1.5, 3.2, 0.7], 0.04, "#6b4a2b");
  bunch(c, [-0.8, 1.62, 0.1], "#5a9a2a"); bunch(c, [-0.2, 1.62, -0.2], "#5a9a2a", 0.9);
  bunch(c, [0.6, 1.62, 0.1], "#f2cf2a"); bunch(c, [1.15, 1.62, -0.2], "#f2cf2a", 0.9);
  bunch(c, [-1.0, 3.2, 0.7], "#5a9a2a", 1, true); bunch(c, [1.0, 3.2, 0.7], "#f2cf2a", 1, true);
  const sign = (x: number, t: string, bg: string) => { rod(c, [x, 1.55, 0.75], [x, 2.6, 0.75], 0.03, "#6b4a2b"); box(c, [1.1, 0.45, 0.05], [x, 2.6, 0.78], label(t, bg, "#1d1a1c", 512, 200)); };
  sign(-0.7, "ABU TUA", "#9ac25a"); sign(0.9, "ABU MUDA", "#fff2a8");
};

/** the traffic light: a pole on the left kerb with an arm, the head of three lamps (their light is in index.tsx), the stop line */
const trafficLight = (g: THREE.Group) => {
  rod(g, LIGHT, [LIGHT[0], 7.6, LIGHT[2]], 0.14, "#3a3a40"); rod(g, [LIGHT[0], 7.3, LIGHT[2]], [LIGHT[0], 7.3, LIGHT[2] - 3.4], 0.1, "#3a3a40");
  box(g, [0.6, 2.4, 0.9], [LIGHT[0] + 0.05, 5.6, LIGHT[2] - 0.4], M("#2c2c31"));
  box(g, [0.25, 0.15, 6], [STOPX, 0.1, 31], M("#ffffff"));
  for (let k = 0; k < 5; k++) box(g, [3.2, 0.06, 0.6], [54.8, 0.06, 28.8 + k * 1.15], M("#ffffff"));                   // the zebra crossing west of the avenue
};
/** the three lamps (a disc each, their material set per frame in index.tsx); returned so index.tsx can light one */
export const LAMP_POS: V3[] = [6.3, 5.6, 4.9].map((y) => [LIGHT[0] - 0.27, y, LIGHT[2] - 0.4] as V3);   // on the face toward the oncoming riders (-x)

/** a house facing the street: walls, a gable roof, a door, two windows, a low fence with a gate */
const house = (g: THREE.Group, p: V3, faceZ: 1 | -1, i: number) => {
  const h = new THREE.Group(); h.position.set(...p); h.rotation.y = faceZ > 0 ? 0 : Math.PI; g.add(h);   // its front (+z local) faces the street
  box(h, [8, 4.8, 7.5], [0, 2.4, 0], M(WALLS[(i * 3 + 2) % WALLS.length]));
  const r = new THREE.Mesh(gable(9, 8.6, 3), M(["#e8532a", "#c8402f", "#3a6fa8", "#b4502e", "#2f8a6a"][i % 5])); r.position.y = 4.8; r.castShadow = true; h.add(r);
  box(h, [1.4, 2.6, 0.2], [-1.8, 1.3, 3.8], M(P.door)); box(h, [1.8, 1.3, 0.2], [1.6, 2.6, 3.8], M("#8ec9e8"));
  for (const x of [-3.6, -2.2, 2.2, 3.6]) box(h, [x < 0 ? 2.2 : 2.2, 0.9, 0.2], [x < 0 ? -2.9 : 2.9, 0.45, 5.4], M("#f4f1ea"));
  return h;
};

export const buildTown = () => {
  const g = new THREE.Group();
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1200, 1200), M(P.grass[1])); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.03; ground.receiveShadow = true; g.add(ground);
  // the plaza: a paved disc with rings of mosaic, four planters of shrubs (no flowers: there is only one), bollards at the edge
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(PLAZA_R, PLAZA_R, PL, 64), M("#e2d6c2")); disc.position.y = PL / 2; disc.receiveShadow = true; g.add(disc);
  for (const [a, b, c] of [[5.0, 5.8, "#c0573a"], [9.5, 10.1, "#2f5d8a"], [14.6, 15.4, "#c0573a"]] as [number, number, string][]) flat(new THREE.RingGeometry(a, b, 64), M(c), PL + 0.01, g);
  for (const [x, z] of [[7.8, 7.8], [-7.8, 7.8], [-7.8, -7.8], [7.8, -7.8]]) {
    const pl = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.1, 0.7, 20), M("#b9a48a")); pl.position.set(x, 0.35, z); pl.castShadow = true; g.add(pl);
    flat(new THREE.CircleGeometry(1.8, 20), M("#6b4a2b"), 0.71, g, x, z);
    for (let k = 0; k < 5; k++) { const a = k * 1.26; lp(g, new THREE.IcosahedronGeometry(0.55, 0), P.crown[k % 3], [x + Math.cos(a) * 1.0, 1.05, z + Math.sin(a) * 1.0], 0.12); }
    tree(g, [x, 0.7, z], 0.85, Math.round(x + z));
  }
  for (let k = 0; k < 28; k++) { const a = (k / 28) * Math.PI * 2; if (Math.abs(Math.cos(a)) > 0.98 || Math.sin(a) > 0.985) continue; const b = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.9, 8), M("#5a5d63")); b.position.set(18.2 * Math.cos(a), 0.45, 18.2 * Math.sin(a)); g.add(b); }
  tower(g);
  // the ring road with its lane marks, its sidewalk (gaps where the east street and the south link leave it)
  flat(new THREE.RingGeometry(RING[0], RING[1], 96), M("#6f737b"), 0.02, g);
  for (let k = 0; k < 36; k++) { const a = (k / 36) * Math.PI * 2, r = (RING[0] + RING[1]) / 2; const d = box(g, [0.3, 0.06, 1.6], [r * Math.cos(a), 0.04, r * Math.sin(a)], M("#e9e4d6")); d.rotation.y = -a; }
  const arc = (a0: number, len: number) => { const m = new THREE.Mesh(new THREE.RingGeometry(RING[1], WALK_R, 64, 1, a0, len), M("#cfc8bb")); m.rotation.x = -Math.PI / 2; m.position.y = SW; m.receiveShadow = true; g.add(m);
    const curb = new THREE.Mesh(new THREE.CylinderGeometry(RING[1], RING[1], SW, 64, 1, true, Math.PI / 2 + a0, len), M("#b8b1a4")); curb.position.y = SW / 2; g.add(curb); };
  arc(0.16, (3 * Math.PI) / 2 - 0.32); arc((3 * Math.PI) / 2 + 0.16, Math.PI / 2 - 0.32);
  // the south link and the south street (asphalt z 28..34, sidewalks), the east street, the avenue
  box(g, [7, 0.06, 6], [0, 0.025, 26.4], M("#6f737b"));
  box(g, [600, 0.08, 6], [0, 0.02, 31], M("#6f737b"));
  for (let x = -120; x <= 120; x += 6) if (Math.abs(x - 62) > 6) box(g, [2.6, 0.1, 0.25], [x, 0.04, 31], M("#e9e4d6"));
  for (const [x0, x1] of [[-300, -3.5], [3.5, 58], [66, 300]] as [number, number][]) box(g, [x1 - x0, SW, 1.2], [(x0 + x1) / 2, SW / 2, 27.4], M("#cfc8bb"));
  for (const [x0, x1] of [[-300, 58], [66, 300]] as [number, number][]) box(g, [x1 - x0, SW, 1.5], [(x0 + x1) / 2, SW / 2, 34.75], M("#cfc8bb"));
  box(g, [37, 0.07, 7], [43.5, 0.025, 0], M("#6f737b"));
  for (const s of [-1, 1]) box(g, [31, SW, 1.5], [42.5, SW / 2, s * 4.25], M("#cfc8bb"));
  box(g, [8, 0.07, 400], [62, 0.025, 0], M("#6f737b"));
  const side = (x: number, z0: number, z1: number) => box(g, [1.5, SW, z1 - z0], [x, SW / 2, (z0 + z1) / 2], M("#cfc8bb"));
  side(57.25, -200, -3.5); side(57.25, 3.5, 28); side(57.25, 34, 200); side(66.75, -200, 28); side(66.75, 34, 200);
  trafficLight(g);
  balaiKota(g);
  // the market yard and hall, the banana cart
  box(g, [33, SW, 47], [-43.5, SW / 2, 3.5], M("#d6cdbd"));
  market(g); cart(g);
  // the shop-houses on the diagonals, facing the plaza
  const ruko = (c: V3, ry: number, i0: number) => {
    const dir: V3 = [Math.cos(ry), 0, -Math.sin(ry)];
    for (let k = -1; k <= 1; k++) {
      const h = new THREE.Group(); h.position.set(c[0] + dir[0] * k * 6.4, 0, c[2] + dir[2] * k * 6.4); h.rotation.y = ry; g.add(h); const i = i0 + k + 1;
      box(h, [6.2, 7.6, 8], [0, 3.8, -4], M(WALLS[(i * 4 + 1) % WALLS.length]));
      const r = new THREE.Mesh(gable(6.6, 8.8, 2.4), M(["#e8532a", "#c8402f", "#b4502e"][i % 3])); r.position.set(0, 7.6, -4); r.castShadow = true; h.add(r);
      box(h, [5.6, 0.12, 1.8], [0, 3.6, 0.8], M(["#e8322a", "#1d78d8", "#26a944", "#f2c230", "#7a5cc8", "#f6a623"][i % 6]));
      box(h, [4.6, 2.8, 0.2], [0, 1.6, 0.05], M("#2c4a63")); box(h, [4.4, 0.9, 0.2], [0, 5.0, 0.05], label(["TOKO", "WARUNG", "SALON", "FOTO", "BAKSO", "JAHIT"][i % 6], "#ffffff", "#1d1a1c", 512, 128));
      box(h, [1.6, 1.4, 0.2], [-1.6, 6.3, 0.05], M("#8ec9e8")); box(h, [1.6, 1.4, 0.2], [1.6, 6.3, 0.05], M("#8ec9e8"));
    }
  };
  ruko([24.6, 0, -24.6], -Math.PI / 4, 0); ruko([-24.6, 0, -24.6], Math.PI / 4, 3);
  // houses: between the east street and the south street (facing the south street), and along its south side; the hero's house and the wedding house
  [33, 43, 53].forEach((x, i) => house(g, [x, SW, 21], 1, i + 2));
  [-62, -50, -38, -26, -2, 24, 36, 48, 76, 88, 100].forEach((x, i) => house(g, [x, SW, 41], -1, i + 6));
  house(g, WED, -1, 1);
  const home = house(g, HOME, -1, 4);
  box(home, [8.6, 0.15, 3], [0, 3.2, 5.2], M("#8a5a30")); for (const x of [-3.9, 3.9]) rod(home, [x, 0, 6.5], [x, 3.2, 6.5], 0.1, "#6b4a2b");
  box(g, [8, 0.2, 2.4], [HOME[0], SW + 0.1, 36.6], M("#c9b6a0"));                                    // the porch floor
  // Nenek's chair, the tap and the basin, a water jar
  const ch = new THREE.Group(); ch.position.set(...CHAIR); ch.rotation.y = Math.PI; g.add(ch);
  box(ch, [1.4, 0.15, 1.3], [0, 1.0, 0], M("#8a5a30")); box(ch, [1.4, 1.3, 0.15], [0, 1.7, -0.6], M("#8a5a30")); for (const x of [-0.6, 0.6]) for (const z of [-0.55, 0.55]) box(ch, [0.12, 1.0, 0.12], [x, 0.5, z], M("#6b4a2b"));
  rod(g, [TAP[0] - 0.5, SW, TAP[2] + 0.9], [TAP[0] - 0.5, 2.0, TAP[2] + 0.9], 0.07, "#8f9aa3"); rod(g, [TAP[0] - 0.5, 2.0, TAP[2] + 0.9], [TAP[0] - 0.5, 2.0, TAP[2] + 0.45], 0.05, "#8f9aa3");
  const basin = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.5, 0.5, 14), M("#2bb5a8")); basin.position.set(TAP[0] - 0.5, SW + 0.75, TAP[2] + 0.4); g.add(basin);
  box(g, [0.8, 0.5, 0.8], [TAP[0] - 0.5, SW + 0.25, TAP[2] + 0.4], M("#8a8f98"));
  const jar = new THREE.Mesh(new THREE.SphereGeometry(0.7, 12, 8), M("#a0502e")); jar.position.set(TAP[0] - 1.9, SW + 0.7, TAP[2] + 0.9); jar.scale.y = 1.2; g.add(jar);
  // the wedding tent in front of the wedding house: four poles, a striped roof, chairs in rows
  const tent = new THREE.Group(); tent.position.set(WED[0], SW, 38.4); g.add(tent);
  for (const x of [-3.6, 3.6]) for (const z of [-1.2, 1.2]) rod(tent, [x, 0, z], [x, 4.2, z], 0.07, "#f4efe4");
  for (let k = 0; k < 6; k++) box(tent, [1.25, 0.12, 2.8], [-3.1 + k * 1.24, 4.25, 0], M(k % 2 ? "#ffffff" : "#e85a8a"));
  for (let k = 0; k < 6; k++) { box(tent, [0.6, 0.1, 0.6], [-2.6 + k * 1.05, 0.9, 0.4], M("#e85a8a")); box(tent, [0.6, 0.7, 0.1], [-2.6 + k * 1.05, 1.3, 0.1], M("#e85a8a")); }
  // behind the town (B164): terraces of houses up to the hills; the roads kept clear
  g.add(townAround({ set: [-70, -62, 106, 52], clear: [[-400, 26, 400, 36], [56, -400, 68, 400]], margin: 4, reach: 76, rise: 0.5, seed: 11 }).g);
  for (let k = 0; k < 7; k++) { const h = new THREE.Mesh(new THREE.ConeGeometry(70 + hash(k, 2, 3) * 40, 50 + hash(k, 5, 1) * 35, 7), M(P.hills[k % 3])); h.position.set(-300 + k * 100, 20, -260 - hash(k, 1, 1) * 60); g.add(h); }
  for (let k = 0; k < 6; k++) { const c: V3 = [-160 + k * 64, 70 + hash(k, 8, 8) * 18, -210 - hash(k, 9, 9) * 30]; for (let n = 0; n < 4; n++) lp(g, new THREE.IcosahedronGeometry(6 * (0.6 + hash(k, n, 1) * 0.5), 0), P.cloud, [c[0] + (n - 1.5) * 6, c[1] + hash(n, k, 2) * 3, c[2]], 0.6, false); }
  return g;
};
