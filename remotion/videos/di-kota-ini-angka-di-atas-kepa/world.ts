/* The set of "Di kota ini angka di atas kepala menentukan kejujuran": the town square (alun-alun), built for this video in code (B105) on the blocky kit, in
   world studs (a person 3.4 tall, B137). Logical (B136): a ring road runs round the square and out of the frame on all four sides; every building faces it.
   North the bank (its sliding door moves, so it is drawn in index.tsx), west the kelurahan office with its flagpole, east the hero's house among houses
   (its number plate flips, index.tsx), south across the road the football field and its scoreboard. On the square: the clock tower at the centre (its
   numerals fly, index.tsx), paved cross paths, benches, trees, lamp posts, Pak Darto's vegetable stall and the sandal stall (their price boards flip,
   index.tsx), the RT post. Busy in three depths (B134): benches, lamp posts and the stalls in front; the square and the road; the buildings, then rows of
   houses, rice terraces and a volcano behind (a backdrop new to the channel). Nothing here is from the last 10 videos (B42). */
import * as THREE from "three";
import { box, hash, lp, TONE } from "../../src/blocky/lowpoly.ts";
import { gable, hut, label, M, rod, townAround, tree, WALLS, type V3 } from "../../src/blocky/kit.ts";
import { BOARD, CLOCK, POS_RT, PL, SANDAL, STALL, STOP, SW } from "./cast.ts";

const P = TONE;

/** the bank: a white hall with four columns, a pediment, its name and the "MIN. 90" plate by the door; the door opening is left for index.tsx */
const bank = (g: THREE.Group) => {
  const b = new THREE.Group(); b.position.set(0, SW, -42); g.add(b);
  box(b, [26, 11, 16], [0, 5.5, 0], M("#f4f1ea"));
  box(b, [27, 0.8, 17], [0, 11.4, 0], M("#d9d4c7"));
  const ped = new THREE.Mesh(gable(27, 6, 3.2), M("#d9d4c7")); ped.rotation.y = 0; ped.position.set(0, 11.8, 5.2); b.add(ped);
  box(b, [12, 1.6, 0.3], [0, 9.2, 8.1], label("BANK KOTA", "#1a5fb4", "#ffffff", 1024, 140));
  for (const x of [-9, -5, 5, 9]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.7, 8.6, 8), M("#ffffff")); c.position.set(x, 4.3, 8.6); c.castShadow = true; b.add(c); }
  box(b, [5.2, 4.6, 0.2], [0, 2.3, 8.02], M("#2c4a63"));                                          // the dark opening behind the glass door
  box(b, [5.8, 0.5, 0.4], [0, 4.85, 8.2], M("#8a8f98"));                                          // the door's head rail
  box(b, [2.4, 1.0, 0.15], [4.2, 2.6, 8.12], label("MIN. 90", "#e8322a", "#ffffff", 256, 112));
  for (const x of [-7, 7]) { box(b, [3.4, 3.2, 0.2], [x, 3.4, 8.02], M("#8ec9e8")); box(b, [3.8, 0.3, 0.4], [x, 1.7, 8.2], M("#d9d4c7")); }
  for (const x of [-12, 12]) box(b, [1.6, 1.4, 1.6], [x, 0.7, 9.4], M("#c9b6a0"));
};

/** the kelurahan office: a long one-storey building with a porch, its name board, a red-and-white flag */
const kelurahan = (g: THREE.Group) => {
  const k = new THREE.Group(); k.position.set(-42, SW, 0); k.rotation.y = Math.PI / 2; g.add(k);   // its front (+z local) faces +x, the square
  box(k, [22, 6, 14], [0, 3, 0], M("#fff4d8"));
  const r = new THREE.Mesh(gable(24, 16, 4), M("#b4502e")); r.position.y = 6; r.castShadow = true; k.add(r);
  box(k, [12, 0.4, 4], [0, 4.8, 8.8], M("#b4502e"));
  for (const x of [-5.5, 5.5]) rod(k, [x, 0, 10.6], [x, 4.8, 10.6], 0.25, "#f4f1ea");
  box(k, [11, 1.3, 0.3], [0, 5.6, 7.2], label("KANTOR KELURAHAN", "#26a944", "#ffffff", 1024, 128));
  box(k, [2.2, 3.4, 0.2], [0, 1.7, 7.05], M("#a0441f"));
  // three steps up to the door (STEPS in cast.ts: from x -35 to -32 in the world, 0.9 high), where Joni makes his announcement
  box(k, [5, 0.3, 3], [0, 0.15, 8.5], M("#d9cfbd")); box(k, [5, 0.3, 2], [0, 0.45, 8.0], M("#e4dbca")); box(k, [5, 0.3, 1], [0, 0.75, 7.5], M("#d9cfbd"));
  for (const x of [-7.5, -4.4, 4.4, 7.5]) box(k, [2, 1.8, 0.2], [x, 3, 7.05], M("#8ec9e8"));
  rod(g, [-31.5, SW, 9], [-31.5, 12, 9], 0.12, "#e9e4d6");
  box(g, [0.05, 1.0, 2.6], [-31.5, 11.2, 10.4], M("#e8322a")); box(g, [0.05, 1.0, 2.6], [-31.5, 10.2, 10.4], M("#ffffff"));
};

/** the clock tower at the square's centre: a brick shaft, four faces (their numerals are separate, index.tsx), a pyramid roof */
const clockTower = (g: THREE.Group) => {
  box(g, [5, 1, 5], [0, 0.5, 0], M("#c9b6a0"));
  box(g, [3.6, CLOCK.h + 2, 3.6], [0, (CLOCK.h + 2) / 2, 0], M("#c8604a"));
  for (let y = 2; y < CLOCK.h; y += 2.4) box(g, [3.7, 0.18, 3.7], [0, y, 0], M("#b4502e"));
  for (const [x, z, ry] of [[0, 1.85, 0], [1.85, 0, Math.PI / 2], [0, -1.85, Math.PI], [-1.85, 0, -Math.PI / 2]] as [number, number, number][]) {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 0.3, 24), M("#fffbea")); f.rotation.set(Math.PI / 2, 0, 0); const hold = new THREE.Group(); hold.position.set(x, CLOCK.h, z); hold.rotation.y = ry; hold.add(f); g.add(hold);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.16, 6, 24), M("#1d1a1c")); rim.position.z = 0.16; hold.add(rim);
  }
  const roof = new THREE.Mesh(new THREE.ConeGeometry(3.4, 4.4, 4), M("#1a5fb4")); roof.rotation.y = Math.PI / 4; roof.position.y = CLOCK.h + 2 + 2.2; roof.castShadow = true; g.add(roof);
  rod(g, [0, CLOCK.top - 1.6, 0], [0, CLOCK.top + 0.6, 0], 0.06, "#f2c230");
};

/** a vegetable stall: a wooden counter with crates of chillies, cabbages, carrots and tomatoes, a blue tarp roof on poles (the board is in index.tsx) */
const stall = (g: THREE.Group, p: V3, veg: boolean) => {
  const s = new THREE.Group(); s.position.set(...p); s.rotation.y = Math.PI; g.add(s);      // faces -z, the square
  box(s, [6, 1.4, 1.6], [0, 0.7, 0], M("#b9895a")); box(s, [6.2, 0.15, 1.8], [0, 1.45, 0], M("#8a5a30"));
  for (const x of [-2.9, 2.9]) for (const z of [-0.9, 2.6]) rod(s, [x, 0, z], [x, 6.2, z], 0.1, "#6b4a2b");   // tall: the numbers over the sellers float under the tarp
  const tarp = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.12, 4.4), M(veg ? "#1d78d8" : "#f6a623")); tarp.position.set(0, 6.3, 0.85); tarp.rotation.x = -0.12; tarp.castShadow = true; s.add(tarp);
  if (veg) {
    const crops: [string, number][] = [["#e8322a", 0.18], ["#7ccf4a", 0.42], ["#f28a1c", 0.2], ["#d8382e", 0.3]];
    crops.forEach(([c, r], k) => {
      const x = -2.2 + k * 1.45; box(s, [1.3, 0.35, 1.1], [x, 1.7, 0], M("#c98a4a"));
      for (let n = 0; n < 6; n++) lp(s, new THREE.IcosahedronGeometry(r, 0), c, [x - 0.4 + (n % 3) * 0.4, 1.95 + Math.floor(n / 3) * 0.15, -0.25 + Math.floor(n / 3) * 0.45], 0.03);
    });
  } else {
    for (let k = 0; k < 10; k++) { const x = -2.5 + (k % 5) * 1.25, z = k < 5 ? -0.3 : 0.3; box(s, [0.5, 0.12, 1.0], [x - 0.15, 1.6, z], M(["#e8322a", "#1d78d8", "#26a944", "#f2c230", "#ff8fb1"][k % 5])); box(s, [0.5, 0.12, 1.0], [x + 0.35, 1.6, z], M(["#e8322a", "#1d78d8", "#26a944", "#f2c230", "#ff8fb1"][k % 5])); }
  }
};

/** a bench and a lamp post for the square */
const bench = (g: THREE.Group, p: V3, ry: number) => {
  const b = new THREE.Group(); b.position.set(...p); b.rotation.y = ry; g.add(b);
  box(b, [3, 0.15, 0.8], [0, 0.9, 0], M("#8a5a30")); box(b, [3, 0.7, 0.12], [0, 1.4, -0.38], M("#8a5a30"));
  for (const x of [-1.3, 1.3]) box(b, [0.15, 0.9, 0.7], [x, 0.45, 0], M("#3a3a40"));
};
const lamp = (g: THREE.Group, p: V3) => { rod(g, p, [p[0], p[1] + 6, p[2]], 0.12, "#2c2c31"); const l = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45, 1), M("#fffbea")); l.position.set(p[0], p[1] + 6.3, p[2]); g.add(l); };

/** the RT post: a small open gazebo with a table and the BENDAHARA RT board (where the goat sits later) */
const posRT = (g: THREE.Group) => {
  const s = new THREE.Group(); s.position.set(...POS_RT); g.add(s);
  for (const [x, z] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) rod(s, [x, 0, z], [x, 3.8, z], 0.12, "#8a5a30");
  const roof = new THREE.Mesh(new THREE.ConeGeometry(3.6, 1.8, 4), M("#26a944")); roof.rotation.y = Math.PI / 4; roof.position.y = 4.6; roof.castShadow = true; s.add(roof);
  box(s, [2.8, 0.15, 1.2], [0, 1.25, 0.2], M("#c98a4a")); for (const x of [-1.2, 1.2]) box(s, [0.15, 1.2, 1.0], [x, 0.6, 0.2], M("#8a5a30"));
  box(s, [0.8, 0.5, 0.5], [0.5, 1.55, 0.2], M("#3a6fa8")); box(s, [0.3, 0.06, 0.06], [0.5, 1.82, 0.2], M("#1d1a1c"));   // the cash box
  box(s, [3, 0.7, 0.1], [0, 3.3, 2.05], label("BENDAHARA RT", "#f2c230", "#1d1a1c", 512, 112));
  box(s, [1.4, 0.06, 1.0], [-0.6, 1.36, 0.2], M("#ffffff"));                                     // the ledger
};

/** the football field south of the road: grass with lines, two goals, and the scoreboard (its digits are in index.tsx) */
const field = (g: THREE.Group) => {
  box(g, [60, 0.06, 44], [0, 0.03, 62], M("#3fb83a"));
  for (const z of [41, 83]) box(g, [58, 0.08, 0.3], [0, 0.07, z], M("#ffffff"));
  for (const x of [-29, 29]) box(g, [0.3, 0.08, 42], [x, 0.07, 62], M("#ffffff"));
  box(g, [58, 0.08, 0.3], [0, 0.07, 62], M("#ffffff"));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(6, 0.15, 4, 32), M("#ffffff")); ring.rotation.x = Math.PI / 2; ring.position.set(0, 0.08, 62); g.add(ring);
  for (const z of [42, 82]) { rod(g, [-4, 0, z], [-4, 3, z], 0.12, "#ffffff"); rod(g, [4, 0, z], [4, 3, z], 0.12, "#ffffff"); rod(g, [-4, 3, z], [4, 3, z], 0.12, "#ffffff"); }
  const s = new THREE.Group(); s.position.set(...BOARD); s.rotation.y = Math.PI; g.add(s);      // faces -z, the square
  for (const x of [-4, 4]) rod(s, [x, 0, 0], [x, 4.6, 0], 0.2, "#3a3a40");
  box(s, [10, 4.6, 0.5], [0, 6.8, 0], M("#1d1a1c"));
  box(s, [10, 1, 0.55], [0, 8.6, 0], label("SKOR", "#26a944", "#ffffff", 512, 112));
  box(s, [3.6, 0.7, 0.55], [-2.4, 7.6, 0], label("TUAN RUMAH", "#1d1a1c", "#f2c230", 512, 112)); box(s, [3.6, 0.7, 0.55], [2.4, 7.6, 0], label("TAMU", "#1d1a1c", "#f2c230", 512, 112));
};

/** a house for the east row: walls, a gable roof, a door, two windows, its own number plate (the hero's is in index.tsx) */
const house = (g: THREE.Group, p: V3, i: number, plate = true) => {
  const h = new THREE.Group(); h.position.set(...p); h.rotation.y = -Math.PI / 2; g.add(h);   // faces -x, the square
  box(h, [7.6, 4.6, 7], [0, 2.3, 0], M(WALLS[(i * 3 + 1) % WALLS.length]));
  const r = new THREE.Mesh(gable(8.4, 8, 2.8), M(["#e8532a", "#c8402f", "#3a6fa8", "#b4502e"][i % 4])); r.position.y = 4.6; r.castShadow = true; h.add(r);
  box(h, [1.4, 2.6, 0.2], [-1.6, 1.3, 3.55], M(P.door));
  box(h, [1.6, 1.3, 0.2], [1.6, 2.6, 3.55], M("#8ec9e8"));
  if (plate) box(h, [1.0, 0.6, 0.1], [-0.2, 3.3, 3.6], label(`No. ${i * 2 + 4}`, "#1a5fb4", "#ffffff", 256, 128));
  box(h, [7.6, 0.8, 0.3], [0, 0.4, 6.4], M("#e9e4d6"));                                          // the low fence
};

export const buildSquare = () => {
  const g = new THREE.Group();
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1000, 1000), M(P.grass[1])); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.03; ground.receiveShadow = true; g.add(ground);
  // the square: grass quarters, paved cross paths and a paved ring, low hedges
  box(g, [44, PL, 44], [0, PL / 2, 0], M("#d8cdb8"));
  for (const [x, z] of [[-11.5, -11.5], [11.5, -11.5], [-11.5, 11.5], [11.5, 11.5]]) box(g, [17, 0.1, 17], [x, PL + 0.02, z], M(P.grass[2]));
  for (const [x, z, w, d] of [[0, -21.6, 44, 0.8], [0, 21.6, 44, 0.8], [-21.6, 0, 0.8, 44], [21.6, 0, 0.8, 44]]) box(g, [w, 0.7, d], [x, 0.35, z], M(P.bush));
  // the ring road and the streets that leave it, all with sidewalks
  for (const [x, z, w, d] of [[0, -26, 400, 8], [0, 26, 400, 8], [-26, 0, 8, 400], [26, 0, 8, 400]]) box(g, [w, 0.08, d], [x, 0.02, z], M("#6f737b"));
  for (let k = -60; k <= 60; k += 6) { if (Math.abs(k) > 30) { box(g, [2.6, 0.1, 0.25], [k, 0.03, -26], M("#e9e4d6")); box(g, [2.6, 0.1, 0.25], [k, 0.03, 26], M("#e9e4d6")); box(g, [0.25, 0.1, 2.6], [-26, 0.03, k], M("#e9e4d6")); box(g, [0.25, 0.1, 2.6], [26, 0.03, k], M("#e9e4d6")); } }
  for (let k = -20; k <= 20; k += 6) { box(g, [2.6, 0.1, 0.25], [k, 0.03, -26], M("#e9e4d6")); box(g, [2.6, 0.1, 0.25], [k, 0.03, 26], M("#e9e4d6")); box(g, [0.25, 0.1, 2.6], [-26, 0.03, k], M("#e9e4d6")); box(g, [0.25, 0.1, 2.6], [26, 0.03, k], M("#e9e4d6")); }
  for (const s of [-1, 1]) {
    box(g, [400, SW, 4], [0, SW / 2, s * 32], M("#cfc8bb")); box(g, [4, SW, 400], [s * 32, SW / 2, 0], M("#cfc8bb"));
  }
  // the angkot stop on the north road: a shelter with a bench
  const st = new THREE.Group(); st.position.set(STOP[0], SW, -31.6); g.add(st);
  for (const x of [-2, 2]) rod(st, [x, 0, 0], [x, 3.4, 0], 0.1, "#3a3a40");
  box(st, [4.8, 0.2, 2], [0, 3.5, 0.4], M("#26a944")); box(st, [3.4, 0.15, 0.7], [0, 0.9, 0], M("#8a5a30"));
  box(st, [1.6, 0.6, 0.1], [0, 2.6, -0.1], label("HALTE", "#26a944", "#ffffff", 256, 112));
  bank(g); kelurahan(g); clockTower(g); posRT(g); field(g);
  stall(g, STALL, true); stall(g, SANDAL, false);
  // the square's furniture: benches and lamp posts along the paths, trees in the quarters, a goat's tree
  for (const [x, z, r] of [[-6, 16, 0], [-14, 3, Math.PI / 2], [14, -3, -Math.PI / 2], [6, -16, Math.PI], [-6, -16, Math.PI]] as [number, number, number][]) bench(g, [x, PL, z], r);
  for (const [x, z] of [[-3, -3], [3, 3], [-3, 18], [3, -18], [-18, 3], [18, -3]]) lamp(g, [x * (Math.abs(x) > 10 ? 1 : 1.0) + (x > 0 ? 0 : 0), PL, z * 1] as V3);
  for (const [x, z, k] of [[-16, -16, 1], [16, -16, 2], [-16, 16, 3], [-8, -15, 4], [17, 10, 5]] as [number, number, number][]) tree(g, [x, PL, z], 0.9, k);
  tree(g, [-14, PL, -9.4], 0.7, 6);
  rod(g, [-13.6, 0.6, -9.2], [-12.2, 0.9, -8.3], 0.03, "#c9a27a");                                // the goat's rope
  // the bunting across the north side of the square, from lamp to lamp
  for (let k = 0; k < 18; k++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.8, 3), M(["#e8322a", "#ffffff"][k % 2])); f.rotation.x = Math.PI; f.userData.flag = k; f.position.set(-15 + k * 1.75, 5.3 - 0.4 * Math.sin((k / 17) * Math.PI), -19); g.add(f); }
  // the east row: houses (the hero's is No. 12 at HOUSE, its plate in index.tsx), the west and north backs: shops and houses
  [-34, -22, -10, 22, 34, 46].forEach((z, i) => house(g, [40, SW, z], i));
  house(g, [40, SW, 10], 4, false);
  for (const [x, z, k] of [[-42, -22, 1], [-42, 22, 2], [-24, -48, 3], [24, -48, 4], [-58, -10, 5], [-58, 14, 6], [56, -56, 7]] as [number, number, number][]) hut(g, [x, 0, z], k + 20);
  // behind the town (B164): the ground rises in terraces with houses row on row up to the hills, the football field kept open; a volcano with a wisp of smoke
  g.add(townAround({ set: [-62, -62, 62, 50], clear: [[-31, 39, 31, 86]], margin: 4, reach: 72, rise: 0.5, seed: 5 }).g);
  const v = new THREE.Mesh(new THREE.ConeGeometry(120, 110, 9), M("#5d7a52")); v.position.set(-40, 50, -290); g.add(v);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(18, 34, 22, 9), M("#7c6a5a")); cap.position.set(-40, 94, -290); g.add(cap);
  for (let n = 0; n < 4; n++) lp(g, new THREE.IcosahedronGeometry(9 + n * 2, 0), "#f4f1ea", [-40 + n * 9, 112 + n * 7, -290 - n * 4], 1, false);
  for (let k = 0; k < 6; k++) { const c: V3 = [-150 + k * 60, 70 + hash(k, 8, 8) * 18, -200 - hash(k, 9, 9) * 30]; for (let n = 0; n < 4; n++) lp(g, new THREE.IcosahedronGeometry(6 * (0.6 + hash(k, n, 1) * 0.5), 0), P.cloud, [c[0] + (n - 1.5) * 6, c[1] + hash(n, k, 2) * 3, c[2]], 0.6, false); }
  return g;
};
