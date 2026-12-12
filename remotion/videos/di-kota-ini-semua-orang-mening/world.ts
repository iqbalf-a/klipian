/* The set of "Di kota ini setiap langkah ninggalin jejak kaki yang menyala": a kampung lane at night, built for this video in code (B105) on the blocky
   kit, in world studs (a person 3.4 tall, B137). Logical (B136): the lane runs out of the frame both ways and every house faces it; the field opens off
   its south side. North a row of houses (Neng Ayu's pink one at x 30) with low fences, south more houses, the pos ronda with its kentongan, the field
   (Dadang's scorched path) with banana plants; the electricity pole and its transformer, wires along the lane, street lamps. Behind: dark hills, stars,
   the moon. The windows, the lamp heads and the moon are returned so index.tsx can put them out on "padam". Nothing here is from the last 10 videos (B42):
   no market, square, bank, clock tower, street of shop-houses or water tower; a night set is new to the channel. */
import * as THREE from "three";
import { box, hash, lp } from "../../src/blocky/lowpoly.ts";
import { gable, label, M, rod, tree, type V3 } from "../../src/blocky/kit.ts";
import { AYU, FIELD, LAMPS, POLE, POS } from "./cast.ts";

/** the shared lit materials: index.tsx dims them when the power goes */
export const WINDOW = new THREE.MeshStandardMaterial({ color: "#3a3220", emissive: "#ffcf6a", emissiveIntensity: 1.2, roughness: 0.6 });
export const LAMP_HEAD = new THREE.MeshStandardMaterial({ color: "#fff2c0", emissive: "#ffe38a", emissiveIntensity: 2, roughness: 0.4 });
const NIGHT_WALLS = ["#e9e2cf", "#9fd3c7", "#f2b39b", "#bcd98f", "#c9b6f2", "#8fc3ea", "#f4d58a", "#d8d2c4"];
const ROOFS = ["#c8402f", "#b4502e", "#3a6fa8", "#8a4a2e", "#2f7a5a"];

/** a kampung house facing the lane: walls, a gable roof, a door, two lit windows, a terrace step, a low fence with a gap at the door */
const house = (g: THREE.Group, x: number, north: boolean, i: number, wall?: string) => {
  const h = new THREE.Group(); h.position.set(x, 0, north ? -11 : 11); h.rotation.y = north ? 0 : Math.PI; g.add(h);   // the front (+z local) faces the lane
  const w = 7 + (i % 3) * 0.6;
  box(h, [w, 4.4, 7], [0, 2.2, 0], M(wall ?? NIGHT_WALLS[(i * 5 + 2) % NIGHT_WALLS.length]));
  const r = new THREE.Mesh(gable(w + 0.8, 8.2, 2.6 + (i % 2) * 0.6), M(ROOFS[i % ROOFS.length])); r.position.y = 4.4; r.castShadow = true; h.add(r);
  box(h, [1.5, 2.8, 0.15], [-w / 4, 1.4, 3.52], M("#6b4a2b"));
  box(h, [1.7, 1.3, 0.12], [w / 4, 2.4, 3.53], WINDOW); box(h, [1.9, 0.18, 0.2], [w / 4, 1.7, 3.56], M("#f4f1ea"));
  box(h, [w, 0.3, 1.4], [0, 0.15, 4.2], M("#b9b3a6"));
  const fence = M(i % 2 ? "#e9e4d6" : "#7aa55a"), a0 = -w / 2, d0 = -w / 4 - 0.9, d1 = -w / 4 + 0.9, a1 = w / 2;   // a gap at the door
  box(h, [d0 - a0, 0.9, 0.2], [(a0 + d0) / 2, 0.45, 5.6], fence); box(h, [a1 - d1, 0.9, 0.2], [(d1 + a1) / 2, 0.45, 5.6], fence);
  return h;
};

export const buildKampung = () => {
  const g = new THREE.Group();
  // the ground: dark grass, the lane, its concrete gutters
  box(g, [400, 0.1, 400], [0, -0.05, 0], M("#2f5a2a"));
  box(g, [140, 0.12, 7], [0, 0.0, 0], M("#4a4e57"));
  for (const z of [-3.9, 3.9]) box(g, [140, 0.2, 0.8], [0, 0.05, z], M("#9aa0a8"));
  // the houses: north the whole row (Neng Ayu's pink one at x 30), south up to the field and after it
  let i = 0;
  for (let x = -52; x <= 52; x += 8.6) house(g, Math.abs(x - AYU[0]) < 4 ? AYU[0] : x, true, i++, Math.abs(x - AYU[0]) < 4 ? "#ffb3d1" : undefined);
  for (let x = -52; x <= 52; x += 8.6) if (x < -30 || x > FIELD.x1 + 3) house(g, x, false, i++);   // south of the middle stretch an open yard (the pos ronda's), so the cameras there stand in the open
  box(g, [2.8, 0.8, 0.2], [AYU[0] + 2.4, 4.0, AYU[2] + 0.04], label("Neng Ayu", "#ff5fb8", "#ffffff", 256, 96));
  // the pos ronda: an open hut on four posts, a bench, the kentongan, its name
  const pr = new THREE.Group(); pr.position.set(POS.x, 0, POS.z); g.add(pr);
  for (const [x, z] of [[-2.2, -1.6], [2.2, -1.6], [-2.2, 1.6], [2.2, 1.6]]) rod(pr, [x, 0, z], [x, 3.6, z], 0.18, "#8a5a30");
  const pr_roof = new THREE.Mesh(gable(5.6, 4.4, 1.6), M("#3a6fa8")); pr_roof.position.y = 3.6; pr_roof.castShadow = true; pr.add(pr_roof);
  box(pr, [4.2, 0.9, 2.6], [0, 0.45, 0.2], M("#b9895a")); box(pr, [4.4, 0.15, 2.8], [0, 0.95, 0.2], M("#8a5a30"));
  const ken = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.4, 8), M("#a0641f")); ken.position.set(2.0, 2.6, -1.7); pr.add(ken);
  rod(pr, [2.0, 3.4, -1.7], [2.0, 3.6, -1.7], 0.04, "#3a3a40");
  box(pr, [2.6, 0.6, 0.12], [0, 3.3, -1.75], label("POS RONDA", "#1d1a1c", "#f2c230", 512, 112));
  box(pr, [0.3, 0.35, 0.3], [-1.2, 1.2, -0.6], M("#ffffff"));                                      // the coffee cup
  // the electricity pole, the transformer, the wires along the lane to the next poles
  for (const x of [POLE[0] - 38, POLE[0], POLE[0] + 38]) {
    rod(g, [x, 0, POLE[2]], [x, 10, POLE[2]], 0.22, "#8a8f98"); box(g, [3.4, 0.2, 0.2], [x, 9.4, POLE[2]], M("#5b5f68"));
  }
  box(g, [1.4, 1.8, 1.2], [POLE[0] + 0.8, 7.6, POLE[2]], M("#7a8088")); for (const dx of [0.4, 0.8, 1.2]) rod(g, [POLE[0] + dx, 8.5, POLE[2]], [POLE[0] + dx, 9.0, POLE[2]], 0.06, "#e9e4d6");
  for (const dz of [-1.4, 0, 1.4]) { rod(g, [POLE[0] - 38, 9.5, POLE[2] + dz * 0.5], [POLE[0], 9.3, POLE[2] + dz * 0.5], 0.03, "#1d1a1c"); rod(g, [POLE[0], 9.3, POLE[2] + dz * 0.5], [POLE[0] + 38, 9.5, POLE[2] + dz * 0.5], 0.03, "#1d1a1c"); }
  // the street lamps: a post, an arm over the lane, a head (lit, LAMP_HEAD)
  for (const [x, , z] of LAMPS) { const s = z < 0 ? 1 : -1; rod(g, [x, 0, z], [x, 6.6, z], 0.14, "#5b5f68"); rod(g, [x, 6.6, z], [x, 6.8, z + s * 1.6], 0.08, "#5b5f68"); box(g, [0.8, 0.3, 0.6], [x, 6.65, z + s * 1.6], LAMP_HEAD); }
  // the field: a lighter grass, a low border, banana plants and a mango tree at its far edge
  box(g, [FIELD.x1 - FIELD.x0, 0.14, FIELD.z1 - FIELD.z0], [(FIELD.x0 + FIELD.x1) / 2, 0.02, (FIELD.z0 + FIELD.z1) / 2], M("#3f7a32"));
  for (let k = 0; k < 7; k++) { const x = FIELD.x0 + 2 + k * 4.2, z = FIELD.z1 + 1.5; rod(g, [x, 0, z], [x, 3.2, z], 0.25, "#6a8a3a"); for (let l = 0; l < 4; l++) { const a = l * 1.6 + k; rod(g, [x, 3.2, z], [x + 2.2 * Math.cos(a), 4.0, z + 2.2 * Math.sin(a)], 0.35, "#4fae3a"); } }
  tree(g, [FIELD.x1 + 4, 0, FIELD.z0 + 6], 1.4, 3); tree(g, [-22, 0, 13], 1.1, 4); tree(g, [2, 0, 15], 1.2, 6); tree(g, [-20, 0, -20], 1.2, 5); tree(g, [14, 0, -20], 1.3, 7); tree(g, [-36, 0, 20], 1.2, 2);
  // behind: dark hills, the stars, the moon
  for (let k = 0; k < 9; k++) { const a = -Math.PI * 0.9 + k * 0.22, r = 170 + 30 * hash(k, 1, 2); lp(g, new THREE.ConeGeometry(50 + 30 * hash(k, 2, 3), 40 + 30 * hash(k, 3, 4), 6), "#1c2b3a", [r * Math.sin(a), 15, -r * Math.cos(a) * 0.9], 4, false); }
  const starPos: number[] = []; for (let k = 0; k < 700; k++) { const a = hash(k, 7, 1) * Math.PI * 2, e = 0.12 + 0.85 * hash(k, 8, 2); starPos.push(320 * Math.cos(e) * Math.sin(a), 320 * Math.sin(e), -320 * Math.cos(e) * Math.cos(a)); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute(starPos, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: "#ffffff", size: 1.6, sizeAttenuation: true, fog: false })); g.add(stars);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(9, 16, 12), new THREE.MeshBasicMaterial({ color: "#fff6d8", fog: false })); moon.position.set(-40, 92, -210); g.add(moon);
  const cloud = new THREE.Group(); for (let k = 0; k < 6; k++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(10 + 4 * hash(k, 4, 4), 0), new THREE.MeshBasicMaterial({ color: "#3a4a6e", fog: false })); b.position.set(k * 9 - 22, 3 * Math.sin(k * 1.7), 0); cloud.add(b); } g.add(cloud);
  return { g, moon, cloud, stars };
};
export type Kampung = ReturnType<typeof buildKampung>;
export type { V3 };
