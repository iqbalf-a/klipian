/* The set of "Di kota ini, hujan cuma turun di atas orang yang bohong": a paved square (alun-alun) in front of the town's reservoir (waduk) and its water
   tower, the roads round them and the town facing them, built for this video in code (B105) on the blocky kit, in world studs (a person 3.4 tall,
   B137). Logical (B136): every building faces a road or the square: south, a row of two-storey shop-houses with Kakek's house and yard, the umbrella shop
   and the rented room (kos) between them; east, the guard post at the housing estate's lane, its houses along the lane; west, the district office
   facing the square; north, the reservoir with palms on its banks. Busy in three depths (B134): the flags, the crate and the board in front; the square
   and the roads; the buildings, then the town rising in terraces (B164). Nothing here is from the last 10 videos (B42): no hip-roofed house, awning
   shop, scooter, banyan, lamp mast, stage, cart, stool, school, market hall, ojek base or electricity poles; the buildings here are drawn new (a ruko
   with a balcony and a raised rolling door, a front-gabled kampung house with a veranda, a flat-roofed office with columns). */
import * as THREE from "three";
import { box, canvasTex, hash, lp, TONE } from "../../src/blocky/lowpoly.ts";
import { label, M, rod, townAround, WALLS, type V3 } from "../../src/blocky/kit.ts";
import { BOARD, CRATE, CRATE_H, GUARD, LADDER_Z, LANE, PL, POST, ROOM, SHOP, SQ, SW, TANK, TOWER, WADUK, YARD } from "./cast.ts";

const P = TONE;
const ROAD = 6, WALK = 2;
const S_EDGE = SQ.z + ROAD + 3;     // the south row's fronts (z 19)

/** a prism roof with its gable to the front (+z local): w wide, d deep, h high */
const gableRoof = (o: THREE.Group, w: number, d: number, h: number, y: number, color: string, z = 0) => {
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); geo.translate(0, 0, -d / 2);
  const m = new THREE.Mesh(geo, M(color)); m.position.set(0, y, z); m.castShadow = true; o.add(m); return m;
};
/** a two-storey shop-house (ruko): a raised rolling door, a sign band, a balcony with a rail upstairs, a parapet; its front at +z local */
const ruko = (g: THREE.Group, p: V3, ry: number, i: number, name: string, w = 8) => {
  const o = new THREE.Group(); o.position.set(...p); o.rotation.y = ry; g.add(o);
  const col = WALLS[(i * 5 + 2) % WALLS.length];
  box(o, [w, 8.2, 9], [0, 4.1, -4.5], M(col));
  box(o, [w - 1.0, 3.0, 0.2], [0, 1.5, 0.02], M("#2e2a26"));                                   // the open ground floor, dark inside
  box(o, [w - 1.0, 0.5, 0.3], [0, 3.15, 0.1], M("#9aa0a8"));                                   // the rolling door, rolled up
  box(o, [w - 0.6, 1.0, 0.18], [0, 3.95, 0.1], label(name, ["#1d78d8", "#c0392b", "#26a944", "#7a5cc8", "#e8822a"][i % 5], "#ffffff", 768, 128));
  box(o, [w, 0.2, 1.4], [0, 4.6, 0.7], M("#d8d0c0"));                                          // the balcony
  for (let x = -w / 2 + 0.3; x <= w / 2 - 0.2; x += 0.5) rod(o, [x, 4.7, 1.35], [x, 5.6, 1.35], 0.04, "#3a3f48");
  rod(o, [-w / 2, 5.6, 1.35], [w / 2, 5.6, 1.35], 0.05, "#3a3f48");
  box(o, [w * 0.55, 2.0, 0.15], [0, 6.0, 0.06], M("#8ec9e8"));                                 // the glass door upstairs
  box(o, [w + 0.2, 0.5, 9.2], [0, 8.45, -4.5], M("#f4efe4"));
  return o;
};
/** a front-gabled kampung house with a veranda on two posts; its front at +z local */
const kampungHouse = (g: THREE.Group, p: V3, ry: number, i: number, w = 7, d = 8) => {
  const o = new THREE.Group(); o.position.set(...p); o.rotation.y = ry; g.add(o);
  box(o, [w, 3.8, d], [0, 1.9, -d / 2], M(WALLS[(i * 3 + 7) % WALLS.length]));
  gableRoof(o, w + 1.0, d + 2.2, 2.6, 3.8, ["#b0502c", "#2f6b8a", "#8a3a3a", "#3f7a52"][i % 4], -d / 2 + 1.1);
  box(o, [1.2, 2.3, 0.15], [-w * 0.2, 1.15, 0.05], M("#7a4a26"));
  box(o, [1.5, 1.1, 0.15], [w * 0.22, 2.0, 0.05], M("#a7d8ee"));
  for (const x of [-w / 2 + 0.3, w / 2 - 0.3]) rod(o, [x, 0, 2.0], [x, 3.8, 2.0], 0.1, "#f4efe4");
  return o;
};
/** an open umbrella standing on the sidewalk: a striped canopy of 8 panels on a pole */
const umbrellaStand = (g: THREE.Group, p: V3, a: string, b: string, tilt = 0) => {
  const o = new THREE.Group(); o.position.set(...p); o.rotation.z = tilt; g.add(o);
  rod(o, [0, 0, 0], [0, 2.4, 0], 0.04, "#5a3a22");
  for (let k = 0; k < 8; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(1.1, 0.5, 2, 1, true, (k / 8) * Math.PI * 2, Math.PI / 4), M(k % 2 ? a : b)); c.position.y = 2.45; c.material.side = THREE.DoubleSide; o.add(c); }
};
/** the umbrella shop: a ruko with umbrellas hung under its sign and a row of open ones on the sidewalk */
const umbrellaShop = (g: THREE.Group) => {
  ruko(g, [SHOP[0], SW, S_EDGE + 0.2], Math.PI, 1, "TOKO PAYUNG", 9);
  box(g, [5, 1.0, 0.8], [SHOP[0] + 1.2, SW + 0.5, S_EDGE + 2.0], M("#8a5a30"));                // the counter
  box(g, [7.6, 2.8, 0.04], [SHOP[0], SW + 1.45, S_EDGE + 0.05], M("#e2c08a"));                   // the lit shop wall behind the open door, not a black hole
  ["#e8322a", "#1d78d8", "#26a944", "#f2c230", "#7a5cc8", "#e8822a", "#1d78d8"].forEach((c, k) => box(g, [0.34, 1.5, 0.1], [SHOP[0] - 3 + k, SW + 1.9, S_EDGE - 0.02], M(c)));   // closed umbrellas hanging in a row
  const cols: [string, string][] = [["#e8322a", "#fbf6ea"], ["#1d78d8", "#f2c230"], ["#26a944", "#ffffff"], ["#7a5cc8", "#ffc4d6"], ["#e8822a", "#1d1a1c"]];
  cols.forEach(([a, b], k) => umbrellaStand(g, [[-5.0, -3.7, 2.4, 3.7, 5.0][k] + SHOP[0], SW, S_EDGE - 0.9], a, b, (k - 2) * 0.06));   // either side of the door, so the door stays clear
};
/** Bang Dodi's rented room: open to the street (the door rolled up), a bed with a blanket and a pillow, a poster; the kos sign over it */
const kosRoom = (g: THREE.Group) => {
  const { x0, x1, z0, z1, h } = ROOM, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, wall = M("#e8d2a8");
  box(g, [x1 - x0, 0.1, z1 - z0], [cx, SW + 0.05, cz], M("#b8a88a"));
  box(g, [x1 - x0, h, 0.3], [cx, SW + h / 2, z1], wall);
  for (const x of [x0, x1]) box(g, [0.3, h, z1 - z0], [x, SW + h / 2, cz], M("#f2c230"));
  box(g, [x1 - x0 + 0.3, 0.3, z1 - z0 + 0.3], [cx, SW + h, cz], M("#f4efe4"));                // the ceiling
  box(g, [x1 - x0, 0.6, 0.4], [cx, SW + h - 0.3, z0], M("#9aa0a8"));                          // the rolled-up door
  box(g, [x1 - x0 + 0.4, 5, 9], [cx, SW + h + 2.5, z1 - 3.4], M("#f2c230"));                   // the floor upstairs
  box(g, [x1 - x0 - 1, 0.9, 0.16], [cx, SW + h + 0.6, z0 + 0.1], label("KOS PUTRA", "#1d1a1c", "#f2c230", 768, 128));
  // the bed: a frame, a mattress, a pillow, the blanket over the legs
  box(g, [4.2, 0.6, 2.2], [17, SW + 0.3, 23.2], M("#7a4a26"));
  box(g, [4.0, 0.35, 2.0], [17, SW + 0.78, 23.2], M("#fbf6ea"));
  box(g, [1.2, 0.3, 0.7], [15.6, SW + 1.05, 23.8], M("#9fd0f0"));
  box(g, [2.0, 0.3, 1.9], [17.0, SW + 1.05, 22.7], M("#e85a8a"));
  box(g, [2.0, 1.4, 0.06], [20, SW + 2.6, z1 - 0.18], label("TIDUR = HOBI", "#26a944", "#ffffff", 512, 360));   // the poster
  box(g, [0.6, 0.6, 0.6], [20.6, SW + 0.3, 23.6], M("#3a3f48"));                              // a speaker box by the bed
};
/** Kakek's yard: the kampung house set back, a low bamboo fence, the bale-bale (a bamboo platform), a mango tree */
const kakekYard = (g: THREE.Group) => {
  kampungHouse(g, [YARD[0], SW, 26.6], Math.PI, 2, 9, 9);
  // bale-bale: a slatted bamboo platform on four legs
  for (let k = 0; k < 9; k++) rod(g, [YARD[0] - 2.2, SW + 1.0, YARD[2] + 0.6 - k * 0.15], [YARD[0] + 2.2, SW + 1.0, YARD[2] + 0.6 - k * 0.15], 0.07, k % 2 ? "#d9b46a" : "#c8a058");
  for (const x of [-2.0, 2.0]) for (const z of [-0.5, 0.5]) rod(g, [YARD[0] + x, SW, YARD[2] + z], [YARD[0] + x, SW + 1.0, YARD[2] + z], 0.08, "#b08a48");
  for (let x = -35; x <= -23; x += 0.6) if (Math.abs(x - YARD[0]) > 1.4) rod(g, [x, SW, S_EDGE + 0.4], [x, SW + 1.1, S_EDGE + 0.4], 0.05, "#c8a058");
  for (const y of [0.4, 0.9]) rod(g, [-35, SW + y, S_EDGE + 0.4], [-23, SW + y, S_EDGE + 0.4], 0.04, "#b08a48");
  mango(g, [YARD[0] + 4.6, SW, YARD[2] + 2.2], 0);
};
/** a mango tree: a crooked trunk, three dark round crowns, yellow-orange fruit hanging */
const mango = (g: THREE.Group, p: V3, i: number) => {
  rod(g, p, [p[0] + 0.4, p[1] + 3.6, p[2]], 0.35, "#6b4a2b"); rod(g, [p[0] + 0.4, p[1] + 3.6, p[2]], [p[0] - 0.6, p[1] + 5.2, p[2] + 0.4], 0.22, "#6b4a2b");
  for (const [dx, dy, dz, r] of [[0, 6.2, 0, 2.4], [-1.6, 5.6, 0.6, 1.8], [1.5, 5.4, -0.4, 1.9]]) lp(g, new THREE.IcosahedronGeometry(r, 1), "#2f7a3a", [p[0] + dx, p[1] + dy, p[2] + dz], 0.25);
  for (let k = 0; k < 7; k++) { const a = k * 0.9 + i; lp(g, new THREE.SphereGeometry(0.2, 6, 5), k % 2 ? "#f2a630" : "#e8c23a", [p[0] + Math.cos(a) * 1.9, p[1] + 4.4 + (k % 3) * 0.3, p[2] + Math.sin(a) * 1.9], 0); }
};
/** a coconut palm: a leaning trunk in rings, fronds as long tilted leaves */
const palm = (g: THREE.Group, p: V3, i: number) => {
  const lean = 0.18 + hash(i, 2, 3) * 0.2, top: V3 = [p[0] + lean * 4, p[1] + 8, p[2] - lean * 2];
  for (let k = 0; k < 8; k++) rod(g, lerp3(p, top, k / 8), lerp3(p, top, (k + 1) / 8), 0.24 - k * 0.012, k % 2 ? "#8a6a48" : "#7a5a3a");
  for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2 + i, f = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 3.4), M(k % 2 ? "#3f9a3a" : "#2f8a34")); f.position.set(top[0] + Math.cos(a) * 1.5, top[1] - 0.3, top[2] + Math.sin(a) * 1.5); f.rotation.set(0.45, -a + Math.PI / 2, 0, "YXZ"); f.castShadow = true; g.add(f); }
};
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** the water tower: four straight legs with braces, a ladder on the south face, a walkway with a rail round the tank, the tank and its cone roof, its name */
const waterTower = (g: THREE.Group) => {
  const [x, y, z] = TOWER, L = 1.8, steel = "#5b6470";
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) rod(g, [x + sx * L, y, z + sz * L], [x + sx * L, TANK.y0, z + sz * L], 0.18, steel);
  for (let h = 2; h < TANK.y0; h += 3.5) for (const [a, b, c, d] of [[1, 1, -1, 1], [-1, 1, -1, -1], [-1, -1, 1, -1], [1, -1, 1, 1]]) {
    rod(g, [x + a * L, y + h, z + b * L], [x + c * L, y + h, z + d * L], 0.07, steel); rod(g, [x + a * L, y + h, z + b * L], [x + c * L, y + h + 3.5, z + d * L], 0.05, steel);
  }
  for (const dx of [-0.42, 0.42]) rod(g, [x + dx, y, LADDER_Z], [x + dx, TANK.y0 + 1.2, LADDER_Z], 0.05, "#3a3f48");
  for (let h = 0.5; h < TANK.y0; h += 0.6) rod(g, [x - 0.42, y + h, LADDER_Z], [x + 0.42, y + h, LADDER_Z], 0.035, "#8a929c");
  const walk = new THREE.Mesh(new THREE.RingGeometry(TANK.r - 0.1, TANK.r + 1.2, 32), M("#4a525c")); walk.rotation.x = -Math.PI / 2; walk.position.set(x, TANK.y0, z); walk.material.side = THREE.DoubleSide; walk.castShadow = true; g.add(walk);
  const deck = new THREE.Mesh(new THREE.CylinderGeometry(TANK.r + 1.2, TANK.r + 1.2, 0.2, 32), M("#4a525c")); deck.position.set(x, TANK.y0 - 0.1, z); deck.castShadow = true; g.add(deck);
  for (let k = 0; k < 28; k++) { const a = (k / 28) * Math.PI * 2, r = TANK.r + 1.1; rod(g, [x + Math.cos(a) * r, TANK.y0, z + Math.sin(a) * r], [x + Math.cos(a) * r, TANK.y0 + 1.1, z + Math.sin(a) * r], 0.035, "#3a3f48"); }
  const rail = new THREE.Mesh(new THREE.TorusGeometry(TANK.r + 1.1, 0.05, 6, 48), M("#3a3f48")); rail.rotation.x = Math.PI / 2; rail.position.set(x, TANK.y0 + 1.1, z); g.add(rail);
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(TANK.r, TANK.r, TANK.y1 - TANK.y0, 28), M("#7fc4f5")); tank.position.set(x, (TANK.y0 + TANK.y1) / 2, z); tank.castShadow = true; g.add(tank);
  for (const h of [0.3, 2.1, 3.9]) { const b = new THREE.Mesh(new THREE.TorusGeometry(TANK.r + 0.02, 0.07, 5, 32), M("#ffffff")); b.rotation.x = Math.PI / 2; b.position.set(x, TANK.y0 + h, z); g.add(b); }
  const roof = new THREE.Mesh(new THREE.ConeGeometry(TANK.r + 0.3, 2.4, 28), M("#e8322a")); roof.position.set(x, TANK.y1 + 1.2, z); roof.castShadow = true; g.add(roof);
  const sign = new THREE.Mesh(new THREE.CylinderGeometry(TANK.r + 0.04, TANK.r + 0.04, 1.3, 28, 1, true, -0.7, 1.4), label("AIR KOTA", "#ffffff", "#1d5aa8", 1024, 160)); sign.position.set(x, TANK.y0 + 1.2 + 1.3, z); g.add(sign);
};
/** the reservoir: concrete walls down to the floor, the cracked mud floor, a low parapet with a rail on the square's side, steps down at one corner */
const reservoir = (g: THREE.Group) => {
  const { x0, x1, z0, z1, floor } = WADUK, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, wall = M("#b9b2a4"), depth = -floor + PL;
  const mud = canvasTex(512, 512, (c) => {
    c.fillStyle = "#a77a4e"; c.fillRect(0, 0, 512, 512);
    for (let k = 0; k < 220; k++) { c.fillStyle = k % 2 ? "#9a6e44" : "#b28758"; c.fillRect(hash(k, 1, 2) * 512, hash(k, 3, 4) * 512, 30, 30); }
    c.strokeStyle = "#4a3020"; c.lineWidth = 3;
    for (let k = 0; k < 60; k++) { let x = hash(k, 5, 6) * 512, y = hash(k, 7, 8) * 512; c.beginPath(); c.moveTo(x, y); for (let s = 0; s < 6; s++) { x += (hash(k, s, 9) - 0.5) * 90; y += (hash(s, k, 9) - 0.5) * 90; c.lineTo(x, y); } c.stroke(); }
  });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), new THREE.MeshStandardMaterial({ map: mud, roughness: 0.95 })); fl.rotation.x = -Math.PI / 2; fl.position.set(cx, floor, cz); fl.receiveShadow = true; g.add(fl);
  box(g, [x1 - x0 + 1, depth, 0.5], [cx, floor + depth / 2, z1 + 0.25], wall); box(g, [x1 - x0 + 1, depth, 0.5], [cx, floor + depth / 2, z0 - 0.25], wall);
  box(g, [0.5, depth, z1 - z0], [x0 - 0.25, floor + depth / 2, cz], wall); box(g, [0.5, depth, z1 - z0], [x1 + 0.25, floor + depth / 2, cz], wall);
  for (let k = 1; k < 6; k++) box(g, [x1 - x0, 0.06, 0.05], [cx, floor + k * (depth / 6), z1 - 0.02], M("#9a948a"));   // the water marks on the south wall
  box(g, [x1 - x0 + 1, 0.6, 0.5], [cx, PL + 0.3, z1 + 0.25], M("#d8d0c0"));                     // the parapet on the promenade
  for (let x = x0; x <= x1; x += 1.3) rod(g, [x, PL + 0.6, z1 + 0.25], [x, PL + 1.3, z1 + 0.25], 0.04, "#3a5f8a");
  rod(g, [x0, PL + 1.3, z1 + 0.25], [x1, PL + 1.3, z1 + 0.25], 0.05, "#3a5f8a");
  // the banks: grass west, east (the tower's), north
  box(g, [WADUK.x0 + SQ.x, PL, z1 - z0 + 4], [(-SQ.x + WADUK.x0) / 2, PL / 2, cz], M("#7fbf4f"));
  box(g, [SQ.x - x1, PL, z1 - z0 + 4], [(SQ.x + x1) / 2, PL / 2, cz], M("#7fbf4f"));
  box(g, [2 * SQ.x, PL, 8], [0, PL / 2, z0 - 4], M("#7fbf4f"));
  [[-15, -16], [-15, -26], [-15.2, -34], [-6, -38], [4, -38.4]].forEach(([x, z], i) => palm(g, [x, PL, z], i));
};
/** the district office: a flat-roofed block with four white columns, steps, its name, a flag */
const office = (g: THREE.Group) => {
  const fx = -SQ.x - ROAD - WALK - 0.6;                     // its front (x -24.6), facing the square (+x)
  box(g, [12, 6.4, 16], [fx - 6, SW + 3.2, 0], M("#f4efe4"));
  box(g, [13, 0.6, 17], [fx - 6, SW + 6.7, 0], M("#c9a24a"));
  for (const z of [-5, -1.7, 1.7, 5]) rod(g, [fx + 1.2, SW + 0.6, z], [fx + 1.2, SW + 6.4, z], 0.32, "#ffffff");
  box(g, [2.2, 0.3, 14], [fx + 0.9, SW + 6.5, 0], M("#ffffff"));
  for (let k = 0; k < 3; k++) box(g, [1.0 + k * 0.6, 0.2 * (3 - k), 12], [fx + 0.9 - k * 0.3 + 0.9, SW + 0.1 * (3 - k), 0], M(["#cfc6b4", "#d8d0c0", "#e0d8c8"][k]));
  box(g, [0.2, 1.2, 9], [fx + 0.1, SW + 5.0, 0], label("KANTOR CAMAT", "#2f5d8a", "#ffffff", 1024, 140));
  for (const z of [-3.4, 3.4]) box(g, [0.15, 2.2, 1.8], [fx + 0.05, SW + 2.0, z], M("#8ec9e8"));
  box(g, [0.15, 3.0, 2.2], [fx + 0.05, SW + 1.5, 0], M("#6b4026"));
  rod(g, [fx + 3.0, SW, 7.4], [fx + 3.0, SW + 9, 7.4], 0.07, "#d8d8d8");
  box(g, [0.04, 0.6, 1.8], [fx + 3.0, SW + 8.5, 6.5], M("#e8322a")); box(g, [0.04, 0.6, 1.8], [fx + 3.0, SW + 7.9, 6.5], M("#fbf6ea"));
};
/** the guard post at the estate's lane: a booth with a window and a little roof, a chair, a striped boom gate, the estate's sign; the lane with houses and potholes */
const estate = (g: THREE.Group) => {
  const [x, y, z] = POST;
  box(g, [2.4, 2.8, 2.4], [x, y + 1.4, z], M("#fbf6ea"));
  box(g, [0.1, 1.0, 1.6], [x - 1.22, y + 1.9, z], M("#8ec9e8"));
  box(g, [3.0, 0.2, 3.0], [x, y + 2.95, z], M("#2b3a67"));
  box(g, [0.1, 0.5, 1.6], [x - 1.22, y + 2.55, z], label("POS", "#2b3a67", "#ffffff", 256, 128));
  // the chair beside it (a plastic one)
  box(g, [0.9, 0.12, 0.9], [GUARD[0], SW + 0.95, GUARD[2]], M("#e8322a")); box(g, [0.12, 0.9, 0.9], [GUARD[0] + 0.45, SW + 1.4, GUARD[2]], M("#e8322a"));
  for (const dx of [-0.38, 0.38]) for (const dz of [-0.38, 0.38]) box(g, [0.08, 0.95, 0.08], [GUARD[0] + dx, SW + 0.47, GUARD[2] + dz], M("#c0392b"));
  // the boom gate across the lane's entrance (raised a little), the arch sign
  box(g, [0.5, 1.2, 0.5], [24.6, SW + 0.6, LANE.z1 + 0.4], M("#3a3f48"));
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 6), new THREE.MeshStandardMaterial({ map: canvasTex(256, 32, (c) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#ffffff" : "#e8322a"; c.fillRect(i * 32, 0, 32, 32); } }) }));
  arm.position.set(24.6, SW + 1.4, LANE.z1 + 0.4 - 3); arm.rotation.x = -0.12; g.add(arm);
  for (const zz of [LANE.z0 - 0.4, LANE.z1 + 1.0]) rod(g, [26, SW, zz], [26, SW + 5.4, zz], 0.12, "#5b6470");
  box(g, [0.2, 1.0, LANE.z1 - LANE.z0 + 1.6], [26, SW + 5.2, (LANE.z0 + LANE.z1) / 2 + 0.3], label("PERUMAHAN MELATI", "#26a944", "#ffffff", 1024, 128));
  // the lane: asphalt with potholes, houses either side facing it
  box(g, [40, 0.06, LANE.z1 - LANE.z0], [44, SW + 0.02, (LANE.z0 + LANE.z1) / 2], M("#62666c"));
  for (let k = 0; k < 9; k++) { const h = new THREE.Mesh(new THREE.CircleGeometry(0.35 + hash(k, 1, 7) * 0.4, 9), M("#3a3a3e")); h.rotation.x = -Math.PI / 2; h.position.set(28.5 + k * 1.6 + hash(k, 2, 2), SW + 0.06, LANE.z0 + 0.8 + hash(k, 3, 3) * (LANE.z1 - LANE.z0 - 1.6)); h.scale.set(1, 0.7 + hash(k, 4, 4) * 0.5, 1); g.add(h); }
  for (let k = 0; k < 4; k++) { kampungHouse(g, [32 + k * 9, SW, LANE.z0 - 2.4], 0, 10 + k); kampungHouse(g, [36 + k * 9, SW, LANE.z1 + 2.4], Math.PI, 14 + k); }
  box(g, [40, SW, 4], [44, SW / 2, LANE.z0 - 2], M("#d8d0c0")); box(g, [40, SW, 4], [44, SW / 2, LANE.z1 + 2], M("#d8d0c0"));
};
/** the dry-days board on the square: two posts, a white face; the header painted on, the number set per frame (index.tsx) */
const board = (g: THREE.Group) => {
  const [x, y, z] = BOARD;
  for (const dx of [-1.5, 1.5]) rod(g, [x + dx, y, z], [x + dx, y + 6.2, z], 0.1, "#3a3f48");
  box(g, [3.4, 4.0, 0.2], [x, y + 4.1, z], M("#2b3a67"));
  box(g, [3.0, 1.2, 0.05], [x, y + 5.35, z + 0.12], label("HARI TANPA HUJAN", "#2b3a67", "#ffffff", 768, 300));
};
/** the flags along the west bank (umbul-umbul): tall bent poles with long cloth; returned so index.tsx can sway them */
const flagsAlong = (g: THREE.Group) => {
  const out: THREE.Group[] = [];
  for (let k = 0; k < 7; k++) {
    const x = WADUK.x0 - 1.4, z = WADUK.z1 - 1.6 - k * 3.4;   // along the west bank, out of the cameras that look across the square at the tower
    rod(g, [x, PL, z], [x, PL + 7.2, z], 0.06, "#d8c08a");
    const f = new THREE.Group(); f.position.set(x + 0.1, PL + 7.0, z); g.add(f);
    const cloth = new THREE.Mesh(new THREE.BoxGeometry(0.7, 3.4, 0.03), M(["#e8322a", "#f2c230", "#1d78d8", "#26a944", "#7a5cc8", "#e8822a", "#ffffff"][k])); cloth.position.set(0.4, -1.7, 0); f.add(cloth);
    out.push(f);
  }
  return out;
};

export const buildTown = () => {
  const g = new THREE.Group();
  const rx = SQ.x + ROAD, rz = SQ.z + ROAD;
  // the roads: south (z 10..16) right across, east and west (x 16..22, -22..-16) from the south road up past the reservoir
  box(g, [180, 0.08, ROAD], [0, 0, SQ.z + ROAD / 2], M("#5d6168"));
  for (const s of [-1, 1]) box(g, [ROAD, 0.08, 60], [s * (SQ.x + ROAD / 2), 0, rz - 30], M("#5d6168"));
  for (let x = -88; x < 88; x += 5) box(g, [2.4, 0.1, 0.22], [x, 0.01, SQ.z + ROAD / 2], M("#e9e4d6"));
  for (let z = rz - 58; z < SQ.z; z += 5) for (const s of [-1, 1]) box(g, [0.22, 0.1, 2.4], [s * (SQ.x + ROAD / 2), 0.01, z], M("#e9e4d6"));
  // the square: tiles in two tones, a ring in its middle, white stones on its edge; the promenade to the reservoir
  const tiles = canvasTex(256, 256, (c) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.fillStyle = (i + j) % 2 ? "#e2d6be" : "#d2c4a6"; c.fillRect(i * 32, j * 32, 32, 32); } }, [8, 6]);
  const sq = new THREE.Mesh(new THREE.BoxGeometry(2 * SQ.x, PL, 2 * SQ.z + 2), new THREE.MeshStandardMaterial({ map: tiles, roughness: 0.85 })); sq.position.set(0, PL / 2, -1); sq.receiveShadow = true; g.add(sq);
  const ring = new THREE.Mesh(new THREE.RingGeometry(3.4, 4.2, 40), M("#c0573a")); ring.rotation.x = -Math.PI / 2; ring.position.set(0, PL + 0.012, 1); g.add(ring);
  for (let x = -SQ.x + 1; x <= SQ.x - 1; x += 2.6) box(g, [0.5, 0.32, 0.5], [x, PL + 0.16, SQ.z - 0.4], M("#f4f1ea"));
  // the sidewalks and the lots
  const walk = M("#d8d0c0"), lot = M("#9cc46a");
  box(g, [180, SW, S_EDGE - rz], [0, SW / 2, (rz + S_EDGE) / 2], walk);
  for (const s of [-1, 1]) box(g, [WALK, SW, 60], [s * (rx + WALK / 2), SW / 2, rz - 30], walk);
  box(g, [180, SW - 0.02, 26], [0, SW / 2 - 0.01, S_EDGE + 13], lot);
  for (const s of [-1, 1]) box(g, [40, SW - 0.02, 60], [s * (rx + WALK + 20), SW / 2 - 0.01, rz - 30 - 0.5], lot);
  // the reservoir and its tower, the flags, the board, Pak Camat's crate
  reservoir(g); waterTower(g); board(g);
  const crate = box(g, [1.6, CRATE_H, 1.4], [CRATE[0], PL + CRATE_H / 2, CRATE[2]], M("#b8864a")); crate.castShadow = true;
  for (const y of [0.25, 0.75]) box(g, [1.64, 0.08, 1.44], [CRATE[0], PL + y, CRATE[2]], M("#8a5a30"));
  const flags = flagsAlong(g);
  // south: Kakek's yard, rukos, the umbrella shop, the kos
  kakekYard(g);
  ruko(g, [-15, SW, S_EDGE + 0.2], Math.PI, 0, "FOTOKOPI", 8); umbrellaShop(g); ruko(g, [9, SW, S_EDGE + 0.2], Math.PI, 3, "WARUNG BAKSO", 8);
  kosRoom(g); ruko(g, [28, SW, S_EDGE + 0.2], Math.PI, 4, "BENGKEL LAS", 8); ruko(g, [-41, SW, S_EDGE + 0.2], Math.PI, 2, "APOTEK", 9);
  // west: the office; east: the guard post and the estate, a ruko north of it
  office(g); estate(g);
  ruko(g, [rx + WALK + 0.2, SW, -22], -Math.PI / 2, 5, "TOKO BANGUNAN", 9);
  ruko(g, [-rx - WALK - 0.2, SW, -18], Math.PI / 2, 7, "PANGKAS RAMBUT", 8);
  mango(g, [-rx - WALK - 3, SW, 13], 3);
  // behind the town (B164): terraces of houses up to the hills
  const town = townAround({ set: [-50, -46, 50, 40], clear: [[-90, SQ.z, 90, rz], [-rx, -46, rx, SQ.z]], margin: 2, reach: 72, rise: 0.45, seed: 41 });
  // the town's ground is one plane over the set: sink it inside the reservoir, or it covers the water and the mud
  const gm = town.g.children[0] as THREE.Mesh, gp = gm.geometry.attributes.position;
  for (let k = 0; k < gp.count; k++) { const x = gp.getX(k) + gm.position.x, z = gp.getZ(k) + gm.position.z; if (x > WADUK.x0 && x < WADUK.x1 && z > WADUK.z0 && z < WADUK.z1) gp.setY(k, -6); }
  gp.needsUpdate = true; gm.geometry.computeVertexNormals();
  g.add(town.g);
  for (let k = 0; k < 7; k++) { const h = new THREE.Mesh(new THREE.ConeGeometry(70 + hash(k, 2, 3) * 40, 50 + hash(k, 5, 1) * 35, 7), M(P.hills[k % 3])); h.position.set(-300 + k * 100, 20, -260 - hash(k, 1, 1) * 60); g.add(h); }
  return { g, flags };
};
