// Style test: one busy frame of a town with an absurd rule, "every Thursday everyone must wear a caping".
// Low-poly set (no outlines), cartoon cast. The frame is filled edge to edge: a crowded plaza in front, a street of shophouses,
// the town hall at its end and a hillside packed with houses behind, so no empty ground shows (ian 2026-12-09).
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ACCESSORIES, Avatar15 } from "./blocky/r15.ts";
import { Burst, DustCloud, ImpactFrame, Shockwave, SpeedLines, Streaks, Trail, Twinkle } from "./ricks3/hyper.tsx";
import { box, canvasTex, hash, lp, m, TONE } from "./blocky/lowpoly.ts";
import type { CharacterDef } from "./blocky/types.ts";
import { blend, caping, face, gable, hut, label, M, mix3, motorbike, parasol, person as kitPerson, PS, rod, seg, shrinkAt, shrunkFrame, STAND, stripes, tree, walk, WALLS, type V3 } from "./blocky/kit.ts";
/** in this town everyone wears a caping unless told otherwise */
const person = (k: number, f: string, extra: Partial<CharacterDef> = {}) => kitPerson(k, f, { accessories: [caping(k)], ...extra });

const W = 1080, H = 1920;
/** the parts of the set that move: bunting flags (they swing on the beat) and pigeons (they scatter) */
const ANIM = { flags: [] as THREE.Mesh[], pigeons: [] as THREE.Group[], near: new THREE.Group() };
const P = TONE;

// ---- buildings
const SHOPS = ["TOKO CAPING", "WARUNG", "APOTEK", "BENGKEL", "FOTOKOPI", "BAKSO", "SALON", "KELONTONG", "KOPI", "PULSA", "JAHIT", "ES TEH"];
const FH = 6.5; // one storey, in studs (a person is ~5.6)
/** a shophouse, front at +Z: open shop with goods, striped awning, sign, windows (some with a balcony), flat roof with a water tank or a gable */
const shophouse = (w: number, d: number, floors: number, i: number) => {
  const g = new THREE.Group(), Hh = floors * FH, wall = WALLS[i % WALLS.length], trim = "#f4f1ea", z = d / 2;
  box(g, [w, Hh, d], [0, Hh / 2, 0], M(wall));
  box(g, [w + 0.2, 0.4, d + 0.2], [0, FH, 0], M(trim));
  box(g, [w * 0.74, 4.4, 0.3], [0, 2.2, z], M("#2b2f3a"));                       // shop opening
  for (let k = 0; k < 5; k++) box(g, [0.9, 0.7 + hash(i, k, 1) * 1.2, 0.5], [-w * 0.3 + k * w * 0.15, 0.8, z + 0.1], M(WALLS[(i + k * 3) % WALLS.length])); // goods
  box(g, [w * 0.86, 0.25, 2.6], [0, 4.9, z + 1.2], stripes(["#e8532a", "#1d78d8", "#26a944", "#f2c230"][i % 4], "#ffffff"), [0.35, 0, 0]); // awning
  const sign = label(SHOPS[i % SHOPS.length], ["#1d78d8", "#e8532a", "#ffffff", "#26a944"][(i + 1) % 4], i % 4 === 1 ? "#1d78d8" : "#ffffff");
  box(g, [w * 0.8, 1.5, 0.3], [0, 6.0 + 0.4, z + 0.2], [M(trim), M(trim), M(trim), M(trim), sign, M(trim)]);
  for (let f = 1; f < floors; f++) {
    const n = Math.max(2, Math.floor(w / 3.4));
    for (let k = 0; k < n; k++) {
      const x = -w / 2 + (w / n) * (k + 0.5), y = f * FH + 3.2;
      box(g, [2.1, 2.8, 0.2], [x, y, z + 0.05], M(trim)); box(g, [1.7, 2.4, 0.25], [x, y, z + 0.07], M(hash(i, f, k) > 0.7 ? "#ffe9a8" : "#2c4a63"));
      if (hash(k, i, f) > 0.75) box(g, [1.1, 0.8, 0.7], [x + 1.4, y - 1.1, z + 0.4], M("#e8e8e8")); // AC unit
    }
    if ((i + f) % 3 === 0) {                                                        // balcony with plants and a railing
      box(g, [w * 0.7, 0.3, 1.6], [0, f * FH + 0.6, z + 0.8], M(trim));
      for (let k = 0; k < 8; k++) rod(g, [-w * 0.35 + k * w * 0.1, f * FH + 0.6, z + 1.5], [-w * 0.35 + k * w * 0.1, f * FH + 1.9, z + 1.5], 0.06, "#4a4f5a");
      rod(g, [-w * 0.35, f * FH + 1.9, z + 1.5], [w * 0.35, f * FH + 1.9, z + 1.5], 0.08, "#4a4f5a");
      for (let k = 0; k < 3; k++) lp(g, new THREE.IcosahedronGeometry(0.6, 0), "#26a944", [-w * 0.25 + k * w * 0.25, f * FH + 1.3, z + 0.8], 0.2);
    }
  }
  if (i % 3 === 2) { const r = new THREE.Mesh(gable(w + 0.8, d + 1, 3.2), M(["#e8532a", "#b4502e", "#3a6fa8"][i % 3])); r.position.y = Hh; r.castShadow = true; g.add(r); }
  else {
    box(g, [w, 0.8, d], [0, Hh + 0.4, 0], M(trim));
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1.8, 8), M(i % 2 ? "#1d78d8" : "#f2c230")); tank.position.set(w * 0.25, Hh + 1.7, -d * 0.2); g.add(tank);
    rod(g, [-w * 0.3, Hh + 0.8, 0], [-w * 0.3, Hh + 4.5, 0], 0.06, "#8a8f98"); rod(g, [-w * 0.3 - 1, Hh + 4, 0], [-w * 0.3 + 1, Hh + 4, 0], 0.05, "#8a8f98");
  }
  return g;
};

const townHall = () => {
  const g = new THREE.Group();
  box(g, [34, 15, 10], [0, 7.5, 0], M("#ffffff"));
  box(g, [36, 1, 12], [0, 15.4, 0], M("#e8532a"));
  for (let k = 0; k < 6; k++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.8, 11, 8), M("#f4f1ea")); c.position.set(-10 + k * 4, 5.5, 6); g.add(c); }
  box(g, [24, 1, 3], [0, 11.5, 6], M("#f4f1ea"));
  box(g, [16, 2.2, 0.4], [0, 13.4, 7.6], [M("#fff"), M("#fff"), M("#fff"), M("#fff"), label("BALAI KOTA", "#1d78d8", "#ffffff"), M("#fff")]);
  const pedi = new THREE.Mesh(gable(24, 6, 3.5), M("#f4f1ea")); pedi.rotation.y = Math.PI / 2; pedi.position.set(0, 16, 4); g.add(pedi);
  box(g, [7, 30, 7], [0, 15, -2], M("#fff4d8"));                                   // clock tower
  const face = m({ map: canvasTex(256, 256, (c) => {
    c.fillStyle = "#fff4d8"; c.fillRect(0, 0, 256, 256); c.fillStyle = "#ffffff"; c.beginPath(); c.arc(128, 128, 110, 0, 7); c.fill();
    c.strokeStyle = "#24303c"; c.lineWidth = 10; c.stroke(); c.lineCap = "round"; c.beginPath(); c.moveTo(128, 128); c.lineTo(128, 52); c.moveTo(128, 128); c.lineTo(180, 150); c.stroke();
  }) });
  box(g, [5, 5, 0.3], [0, 25, 1.6], [M("#fff"), M("#fff"), M("#fff"), M("#fff"), face, M("#fff")]);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 6, 4), M("#e8532a")); roof.rotation.y = Math.PI / 4; roof.position.set(0, 33, -2); g.add(roof);
  rod(g, [12, 15.5, 2], [12, 25, 2], 0.12, "#d8d8d8");
  box(g, [3, 1, 0.1], [13.5, 24.4, 2], M("#e8322a")); box(g, [3, 1, 0.1], [13.5, 23.4, 2], M("#ffffff"));
  return g;
};

const becak = (g: THREE.Group, p: V3, rotY: number) => {
  const b = new THREE.Group(); b.position.set(...p); b.rotation.y = rotY; b.scale.setScalar(PS); g.add(b);
  for (const [x, z] of [[-1.3, 1.2], [1.3, 1.2], [0, -2.4]] as const) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.15, 6, 12), M("#2a2a2a")); w.position.set(x, 0.95, z); w.rotation.y = Math.PI / 2; b.add(w); }
  box(b, [3, 1.6, 2], [0, 2.2, 1.2], M("#1d78d8")); box(b, [3, 2.2, 0.4], [0, 3.6, 0.3], M("#e8532a"));
  const hood = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 3.1, 8, 1, true, 0, Math.PI), M("#f2c230")); hood.rotation.z = Math.PI / 2; hood.position.set(0, 4, 1); b.add(hood);
  rod(b, [0, 1.6, 0.2], [0, 1.6, -2.4], 0.12, "#555"); box(b, [0.6, 0.25, 0.9], [0, 3.2, -1.6], M("#2a2a2a"));
};
const bunting = (g: THREE.Group, z: number, y: number, x0: number, x1: number) => {
  const n = 18, cols = ["#e8322a", "#ffffff", "#f2c230", "#1d78d8", "#26a944"], tri = new THREE.BufferGeometry();
  tri.setAttribute("position", new THREE.Float32BufferAttribute([-0.45, 0, 0, 0.45, 0, 0, 0, -1, 0], 3)); tri.computeVertexNormals();
  let prev: V3 | null = null;
  for (let k = 0; k <= n; k++) {
    const t = k / n, x = x0 + (x1 - x0) * t, yy = y - 1.6 * Math.sin(Math.PI * t), pt: V3 = [x, yy, z];
    if (prev) rod(g, prev, pt, 0.03, "#444");
    if (k < n) { const f = new THREE.Mesh(tri, m({ color: cols[k % cols.length], side: THREE.DoubleSide })); f.position.set(x + (x1 - x0) / n / 2, yy - 0.05, z); g.add(f); ANIM.flags.push(f); }
    prev = pt;
  }
};

const buildTown = () => {
  ANIM.flags = []; ANIM.pigeons = [];
  const g = new THREE.Group();
  // plaza paving (two tones, checkered), street, sidewalks with kerbs, lane marks
  const pave = new THREE.PlaneGeometry(80, 40, 40, 20).toNonIndexed(); pave.rotateX(-Math.PI / 2);
  const pc: number[] = [], c1 = new THREE.Color("#e9d9bf"), c2 = new THREE.Color("#d9c3a3"), c3 = new THREE.Color("#c9765a");
  for (let t = 0; t < pave.attributes.position.count / 3; t++) { const q = Math.floor(t / 2), c = (q % 40 + Math.floor(q / 40)) % 2 ? c1 : (q % 7 === 0 ? c3 : c2); for (let k = 0; k < 3; k++) pc.push(c.r, c.g, c.b); }
  pave.setAttribute("color", new THREE.Float32BufferAttribute(pc, 3));
  const plaza = new THREE.Mesh(pave, m({ vertexColors: true, flatShading: true })); plaza.position.set(0, 0, 22); plaza.receiveShadow = true; g.add(plaza);
  // a road network that makes sense (B136): the main street runs from a cross road along the plaza (z 1..-9) to a T junction at the town hall (z -74..-84),
  // both cross roads running on out of the frame, kerbs and sidewalks on every edge, zebra crossings from the plaza
  box(g, [16, 0.1, 65], [0, 0, -41.5], M("#5b5f68"));
  for (let k = 0; k < 8; k++) box(g, [0.4, 0.12, 3], [0, 0.03, -14 - k * 8], M("#f4f1ea"));
  for (const sx of [-1, 1]) { box(g, [3, 0.4, 62], [sx * 9.5, 0.2, -43], M("#cfc7b8")); box(g, [0.3, 0.45, 62], [sx * 8, 0.22, -43], M("#e8e2d6")); }
  const crossRoad = (z: number, zebra: boolean, streetSide: 1 | -1) => {
    box(g, [260, 0.1, 10], [0, 0, z], M("#5b5f68"));
    for (let x = -126; x < 130; x += 8) if (Math.abs(x) > 9) box(g, [3, 0.12, 0.4], [x, 0.03, z], M("#f4f1ea"));
    for (const sx of [-1, 1]) {                                                       // sidewalks on the street side, broken where the street joins
      box(g, [120, 0.4, 3], [sx * 69.5, 0.2, z - 6.5], M("#cfc7b8")); box(g, [120, 0.45, 0.3], [sx * 69.5, 0.22, z - 5.15], M("#e8e2d6"));
      box(g, [120, 0.4, 3], [sx * 69.5, 0.2, z + 6.5], M("#cfc7b8")); box(g, [120, 0.45, 0.3], [sx * 69.5, 0.22, z + 5.15], M("#e8e2d6"));
    }
    box(g, [19, 0.4, 3], [0, 0.2, z - streetSide * 6.5], M("#cfc7b8")); box(g, [19, 0.45, 0.3], [0, 0.22, z - streetSide * 5.15], M("#e8e2d6"));   // the side the street does not join
    if (zebra) for (const cx of [-12.5, 12.5]) for (let k = 0; k < 6; k++) box(g, [3.2, 0.12, 0.9], [cx, 0.04, z + 4 - k * 1.6], M("#f4f1ea"));
  };
  crossRoad(-4, true, -1); crossRoad(-79, false, 1);
  box(g, [260, 0.1, 18], [0, -0.02, -93], M("#d9c3a3"));                              // the town hall's forecourt and the ground behind the junction

  // shophouses down both sides of the street, packed wall to wall
  let i = 0;
  for (const side of [-1, 1]) {
    let z = -12;
    for (;;) {
      const w = 9 + hash(z, side, 3) * 4, floors = 2 + Math.floor(hash(side, z, 7) * 2.2);
      if (z - w < -73) break;                                                          // the last block stops at the junction's sidewalk
      const s = shophouse(w, 11, floors, i++);
      s.position.set(side * 16.5, 0, z - w / 2); s.rotation.y = -side * Math.PI / 2; g.add(s);
      z -= w;
    }
  }
  // corner blocks facing the plaza, so the plaza edges are built up too
  for (const side of [-1, 1]) for (let k = 0; k < 3; k++) {
    const s = shophouse(11, 10, 2 + ((k + (side > 0 ? 1 : 0)) % 2), i++); s.position.set(side * (16 + k * 11.5), 0, 10); g.add(s);
  }
  const hall = townHall(); hall.position.set(-30, 0, -97); hall.rotation.y = 0.35; g.add(hall);   // on the corner of the junction, facing the street, so the street runs on past it
  for (const x of [-54, 16, 24, 32]) tree(g, [x, 0, -92], 1.6, Math.abs(x));

  // hillside behind, packed with houses and trees up to the skyline
  const hill = new THREE.PlaneGeometry(260, 130, 52, 26); hill.rotateX(-Math.PI / 2);
  const hp = hill.attributes.position, hy = (x: number, z: number) => Math.max(0, (-z - 122) * 0.6) + (Math.sin(x * 0.05) * 3 + (hash(x, z, 4) - 0.5) * 1.5 + 1.5) * Math.min(1, Math.max(0, (-z - 102) / 14));
  const hr = (z: number) => Math.max(0, (-z - 122) * 0.6) + 1.5 * Math.min(1, Math.max(0, (-z - 102) / 14));   // the road's line up the hill (no bumps)
  for (let k = 0; k < hp.count; k++) { const x = hp.getX(k), z = hp.getZ(k) - 167; hp.setY(k, Math.abs(x) <= 10 ? hr(z) - 0.3 : hy(x, z)); }
  const hillM = new THREE.Mesh(hill.toNonIndexed(), M(P.grass[1])); hillM.geometry.computeVertexNormals(); hillM.position.z = -167; hillM.receiveShadow = true; g.add(hillM);
  // the main street goes on through the junction and climbs the hill between the houses: a strip that follows the ground, with its centre dashes
  const up = new THREE.PlaneGeometry(16, 150, 1, 75); up.rotateX(-Math.PI / 2);
  const upP = up.attributes.position;
  for (let k = 0; k < upP.count; k++) { const z = upP.getZ(k) - 159; upP.setY(k, hr(z) + 0.15); }
  up.computeVertexNormals(); const upM = new THREE.Mesh(up, M("#5b5f68")); upM.position.z = -159; upM.receiveShadow = true; g.add(upM);
  for (let z = -90; z > -230; z -= 8) { const a = hr(z) + 0.25, b = hr(z - 3) + 0.25; rod(g, [0, a, z], [0, b, z - 3], 0.2, "#f4f1ea"); }
  let n = 0;
  for (let z = -110; z > -220; z -= 6.5) for (let x = -95; x < 95; x += 7) {
    let jx = x + (hash(x, z, 1) - 0.5) * 3; if (Math.abs(jx) < 12 && Math.abs(jx) > 5) jx = Math.sign(jx) * 12;   // houses line the road up the hill
    const jz = z + (hash(z, x, 2) - 0.5) * 3, y = hy(jx, jz);
    if (Math.abs(jx) < 11 || (Math.abs(jx + 30) < 22 && z > -118)) continue;            // the road up the hill, the town hall
    if (hash(jx, jz, 8) < 0.22) tree(g, [jx, y, jz], 1.2 + hash(x, z, 5) * 0.6, n); else hut(g, [jx, y, jz], n);
    n++;
  }
  // a mosque dome and a minaret, a water tower and a phone mast among the houses, for a skyline
  const mz = -140, mx = -34, my = hy(mx, mz);
  box(g, [14, 7, 12], [mx, my + 3.5, mz], M("#ffffff"));
  lp(g, new THREE.SphereGeometry(5, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), "#26a99a", [mx, my + 7, mz], 0.05);
  box(g, [2.4, 20, 2.4], [mx + 10, my + 10, mz], M("#ffffff"));
  const cap = new THREE.Mesh(new THREE.ConeGeometry(1.8, 3, 8), M("#26a99a")); cap.position.set(mx + 10, my + 21.5, mz); g.add(cap);
  const wx = 40, wz = -120, wy = hy(wx, wz);
  for (const [a, b] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) rod(g, [wx + a, wy, wz + b], [wx + a * 0.6, wy + 12, wz + b * 0.6], 0.18, "#7a7f88");
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 4, 8), M("#1d78d8")); tank.position.set(wx, wy + 14, wz); g.add(tank);
  for (let k = 0; k < 4; k++) rod(g, [64 + (k % 2) * 1.6 - 0.8, hy(64, -150), -150 + (k > 1 ? 1.6 : -1.6) * 0.5], [64, hy(64, -150) + 26, -150], 0.15, "#c8402f");

  // street life: power poles and wires, bunting, trees in planters, parked motorbikes, a becak, a meatball cart
  const poles: V3[][] = [[], []];
  for (let z = 4; z > -66; z -= 14) for (const [si, sx] of [[0, -1], [1, 1]] as const) {
    const x = sx * 10.3; rod(g, [x, 0, z], [x, 15, z], 0.22, "#8a8f98"); rod(g, [x - 1.6, 13.8, z], [x + 1.6, 13.8, z], 0.12, "#8a8f98");
    poles[si].push([x, 14.6, z]);
  }
  for (const row of poles) for (let k = 1; k < row.length; k++) for (const dx of [-1.3, 0, 1.3]) {
    const a = row[k - 1], b = row[k]; rod(g, [a[0] + dx, a[1] - 0.8, a[2]], [b[0] + dx, b[1] - 1.4, (a[2] + b[2]) / 2], 0.03, "#2a2a2a"); rod(g, [b[0] + dx, b[1] - 1.4, (a[2] + b[2]) / 2], [b[0] + dx, b[1] - 0.8, b[2]], 0.03, "#2a2a2a");
  }
  for (const z of [-3, -17, -31, -45, -59]) bunting(g, z, 13, -10, 10);
  for (let z = -17; z > -70; z -= 14) for (const sx of [-1, 1]) { box(g, [1.6, 1, 1.6], [sx * 9.4, 0.9, z], M("#b4502e")); tree(g, [sx * 9.4, 1.2, z], 0.9, Math.round(z)); }
  const bikes = ["#e8322a", "#1d78d8", "#222222", "#f2c230", "#ffffff", "#26a944"];
  for (let k = 0; k < 12; k++) { const sx = k % 2 ? 1 : -1; motorbike(g, [sx * 6.6, 0, -13 - k * 5], sx * 0.5 + Math.PI / 2, bikes[k % bikes.length], PS); }
  becak(g, [-2.5, 0, -14], 0.25);
  becak(g, [24, 0, -81], Math.PI / 2); motorbike(g, [-20, 0, -77], -Math.PI / 2, "#e8322a", PS); motorbike(g, [9, 0, -2], Math.PI / 2, "#1d78d8", PS);   // traffic on the cross roads
  const cart = new THREE.Group(); cart.position.set(4.6, 0, -18); cart.scale.setScalar(PS); g.add(cart);
  box(cart, [4, 2.6, 2], [0, 2.3, 0], M("#ffffff")); box(cart, [4.2, 0.3, 2.2], [0, 5.2, 0], M("#e8322a"));
  for (const x of [-1.8, 1.8]) rod(cart, [x, 3.6, 0.9], [x, 5.2, 0.9], 0.08, "#999");
  box(cart, [3.2, 0.9, 0.12], [0, 2.6, 1.05], [M("#fff"), M("#fff"), M("#fff"), M("#fff"), label("BAKSO", "#e8322a", "#ffffff"), M("#fff")]);
  for (const x of [-1.4, 1.4]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.15, 6, 10), M("#333")); w.position.set(x, 0.75, 1.1); cart.add(w); }

  // foreground: a caping stall (left) and a fruit stall (right) under parasols
  const near = ANIM.near = new THREE.Group();   // people-scale things beside the cast: they live in the cast's shrunk frame (PS)
  const stall = (x: number, z: number) => { box(near, [6, 0.4, 3.4], [x, 2.6, z], M("#a0683c")); for (const [a, b] of [[-2.7, -1.4], [2.7, -1.4], [-2.7, 1.4], [2.7, 1.4]]) box(near, [0.3, 2.6, 0.3], [x + a, 1.3, z + b], M("#7a4a26")); };
  stall(-6.4, 17); parasol(near, [-6.4, 0, 16.5], "#e8532a", "#ffffff");
  for (let k = 0; k < 9; k++) lp(near, new THREE.ConeGeometry(1.2, 0.7, 10), k % 3 ? "#d9b46a" : "#e6cf8f", [-8.4 + (k % 3) * 2, 3.2 + Math.floor(k / 3) * 0.4, 16.2 + (k % 2) * 0.8], 0.08);
  box(near, [4.6, 1.2, 0.2], [-5.6, 1.6, 18.8], [M("#fff"), M("#fff"), M("#fff"), M("#fff"), label("CAPING 10RB", "#f2c230", "#c8402f"), M("#fff")]);
  stall(7.5, 17); parasol(near, [7.5, 0, 16.5], "#1d78d8", "#ffffff");
  const fruit = ["#f6a623", "#e8322a", "#f2d230", "#7cc242"];
  for (let k = 0; k < 4; k++) { box(near, [1.5, 0.8, 1.4], [5.6 + k * 1.3, 3.2, 17], M("#c89a5c")); for (let j = 0; j < 5; j++) lp(near, new THREE.IcosahedronGeometry(0.33, 0), fruit[k], [5.2 + k * 1.3 + (j % 3) * 0.4, 3.75 + Math.floor(j / 3) * 0.25, 16.7 + (j % 2) * 0.5], 0.05); }
  // pigeons pecking on the paving (they scatter when the caping lands)
  for (let k = 0; k < 7; k++) {
    const b = new THREE.Group(); b.position.set(-2.5 + hash(k, 1, 1) * 6, 0, 16 + hash(k, 2, 2) * 6); b.rotation.y = hash(k, 3, 3) * 6.28; near.add(b); ANIM.pigeons.push(b);
    const peck = k % 3 === 0;
    lp(b, new THREE.SphereGeometry(0.42, 6, 4).scale(0.8, 0.75, 1.25), "#8f97a6", [0, 0.45, 0], 0.04);
    lp(b, new THREE.SphereGeometry(0.22, 5, 4), "#5f6878", [0, peck ? 0.35 : 0.82, peck ? 0.62 : 0.42], 0.02);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.2, 4), M("#f2a03a")); beak.rotation.x = Math.PI / 2; beak.position.set(0, peck ? 0.32 : 0.8, peck ? 0.85 : 0.65); b.add(beak);
    box(b, [0.36, 0.08, 0.45], [0, 0.5, -0.6], M("#5f6878"), [0.3, 0, 0]);
  }

  // the rule board in the plaza
  const board = new THREE.Group(); board.position.set(-4.5, 0, 6.5); board.rotation.y = 0.35; g.add(board);
  for (const x of [-3.6, 3.6]) rod(board, [x, 0, 0], [x, 13, 0], 0.22, "#5a5f68");
  const rule = m({ map: canvasTex(768, 512, (c) => {
    c.fillStyle = "#1d78d8"; c.fillRect(0, 0, 768, 512); c.fillStyle = "#ffffff"; c.fillRect(18, 18, 732, 476);
    c.fillStyle = "#1d78d8"; c.fillRect(18, 18, 732, 110); c.fillStyle = "#fff"; c.textAlign = "center"; c.font = "bold 64px sans-serif"; c.fillText("PERATURAN KOTA", 384, 98);
    c.fillStyle = "#c8402f"; c.font = "bold 72px sans-serif"; c.fillText("SETIAP KAMIS", 384, 222);
    c.fillStyle = "#24303c"; c.font = "bold 60px sans-serif"; c.fillText("WAJIB PAKAI", 384, 302);
    c.fillStyle = "#d9b46a"; c.beginPath(); c.moveTo(250, 450); c.lineTo(384, 340); c.lineTo(518, 450); c.closePath(); c.fill(); c.strokeStyle = "#24303c"; c.lineWidth = 8; c.stroke();
    c.fillStyle = "#24303c"; c.font = "bold 52px sans-serif"; c.fillText("CAPING!", 384, 488);
  }) });
  box(board, [8.4, 5.6, 0.35], [0, 10, 0.25], [M("#ffffff"), M("#ffffff"), M("#ffffff"), M("#ffffff"), rule, M("#ffffff")]);
  return g;
};

// ---- the cast: everyone in a caping except one man, a guard points at him

// ---- the 10 s timeline (seconds). The bed runs at 120 BPM: a beat every 0.5 s, a bar every 2 s. Only the kick (5.0, the bed cuts) and the landing (6.0, a
//      downbeat, the bed slams back) sit on beats; scripts/blockyTownAudio.mjs places every sound where the picture does it.
const KICK = 5.0, LAND = 6.0, HOLDS = [{ t: KICK, dur: 0.134 }, { t: LAND, dur: 0.1 }];
const HERO_FROM: V3 = [3.6, 0, 2.5], HERO_AT: V3 = [2.2, 0, 11], CAP_FROM: V3 = [-0.6, 0.45, 10.0], CAP_TO: V3 = [2.2, 5.35, 11.0];
const GUARD_FROM: V3 = [-2.6, 0, 8.6], GUARD_KICK: V3 = [-2.1, 0, 9.2];
const held = (t: number) => { for (const h of HOLDS) if (t >= h.t && t < h.t + h.dur) return h.t; return t; };
/** beat sync only where the scene needs it: the kick lands on a beat (the bed cuts there) and the caping lands on the next downbeat (the bed slams back).
    Everything else (walks, idles, the crowd, the camera) keeps its own rhythm, never the bed's. */
const HERO_STRIDE = 0.9;   // strides a second; his steps fall at k / (2 * 0.9) s (the sound script places the sandal flaps there)
/** the caping's flight from the guard's foot to the man's head: an arc 9 studs high, spinning */
const capPath = (t: number): V3 => { const u = Math.min(1, Math.max(0, (t - KICK) / (LAND - KICK))), p = mix3(CAP_FROM, CAP_TO, u); return [p[0], p[1] + 36 * u * (1 - u), p[2]]; };
const TC: V3 = [0, 0, 10], tsh = shrinkAt(TC);   // the cast's frame is shrunk about the middle of the action
const CAM_RAW: { t: number; pos: V3; look: V3 }[] = [
  { t: 0, pos: [0, 17, 48], look: [0, 9, 0] },
  { t: 2.2, pos: [0.5, 13, 38], look: [1, 6.5, 7] },
  { t: 3.2, pos: [-0.5, 10, 31], look: [0, 5, 9.8] },
  { t: 4.6, pos: [-1.5, 8.5, 27.5], look: [-0.5, 3.8, 10] },
  { t: KICK, pos: [-1.5, 8.5, 27.5], look: [-0.5, 3.8, 10] },
  { t: LAND, pos: [1, 9.5, 27], look: [1.8, 5, 11] },
  { t: 7.8, pos: [1.5, 9.5, 26], look: [2, 5.2, 11] },
  { t: 9.8, pos: [0, 17, 48], look: [0, 9, 0] },
];
/** the shots on the cast follow it into its shrunk frame; the opening and closing wide stay on the town */
const CAM = CAM_RAW.map((k, i) => (i === 0 || i === CAM_RAW.length - 1 ? k : { ...k, pos: tsh(k.pos), look: tsh(k.look) }));
const camAt = (t: number) => {
  let i = 0; while (i < CAM.length - 2 && t > CAM[i + 1].t) i++;
  const a = CAM[i], b = CAM[i + 1], u = seg(t, a.t, b.t);
  return { pos: mix3(a.pos, b.pos, u), look: mix3(a.look, b.look, u) };
};

const castTown = () => {
  const g = new THREE.Group();
  const add = (a: Avatar15, p: V3, rotY: number, scale = 1) => { a.root.position.set(...p); a.root.rotation.y = rotY; a.root.scale.setScalar(scale); g.add(a.root); return a; };
  const heroDef: Partial<CharacterDef> = { hair: { style: "jambul", color: "#5a321c" }, outfit: { torso: { kind: "plain", color: "#e8322a" }, sleeves: { color: "#e8322a", length: 0.35 }, legs: { color: "#2b3a67", shoes: "#f2f0ee" } } };
  const hero = add(person(2, "smile", { ...heroDef, accessories: [] }), HERO_FROM, -0.16);
  const heroCapped = add(person(2, "shock", heroDef), HERO_AT, -0.5); heroCapped.root.visible = false;
  const guard = add(person(0, "smile", { hair: { style: "cepak", color: "#1d1a1c" }, outfit: { torso: { kind: "coat", color: "#27365e", trim: "#f2c230" }, sleeves: { color: "#27365e" }, legs: { color: "#1f2433", shoes: "#111111" } } }), GUARD_FROM, 0.5);
  // the caping on the ground, the same cartoon caping the people wear (head scale 1.25; the accessory sits 1.0 up on the head)
  const cap = new THREE.Group(), capInner = ACCESSORIES.caping.build("#d9b46a"); capInner.position.y = -1.0; cap.add(capInner); cap.scale.setScalar(1.25); g.add(cap);
  const watchers: { a: Avatar15; face0: string; walkK: number }[] = ([
    [[-6.2, 0, 13.5], 1.2, "happy", 1], [[5.8, 0, 13], -1.1, "smile", 1], [[-5, 0, 9], 0.6, "smile", 0.82], [[4.3, 0, 7.4], -0.7, "happy", 1],
    [[-5.2, 0, 3.2], 0.9, "happy", 1], [[0.8, 0, 3.5], -0.3, "smile", 0.82], [[-3.4, 0, 18.4], 0.4, "smile", 1], [[5.4, 0, 18.6], -0.5, "smile", 1],
  ] as [V3, number, string, number][]).map(([p, r, face, sc], k) => ({ a: add(person(k + 3, face), p, r, sc), face0: face, walkK: k }));
  const faces = ["smile", "happy", "laugh", "smile", "sleepy", "smile"];
  const walkers = Array.from({ length: 18 }, (_, k) => {
    const toward = hash(k, 7, 7) > 0.5, speed = (2.2 + hash(k, 8, 8) * 0.8) * 0.7, x = (hash(k, 5, 1) - 0.5) * 15;
    const z0 = toward ? -58 + hash(k, 3, 3) * 28 : -28 + hash(k, 3, 3) * 28;           // never past the plaza mouth (z 2) or the far end in 10 s
    return { a: add(person(k + 11, faces[k % faces.length]), [x, x * x > 49 ? 0.4 : 0, z0], toward ? 0 : Math.PI, hash(k, 4, 4) > 0.75 ? 0.8 : 1), x, z0, v: toward ? speed : -speed, ph: hash(k, 9, 9) * 6 };
  });
  const street = new THREE.Group();   // the walkers are on the town's street, so they stay in the set's frame, at people scale
  for (const w of walkers) { street.add(w.a.root); w.a.root.scale.multiplyScalar(PS); }
  return { g, street, hero, heroCapped, guard, cap, watchers, walkers };
};
type Cast = ReturnType<typeof castTown>;


/** poses, places and faces of everyone at time t (held through the hit-stops) */
const animate = (c: Cast, t: number) => {
  // the man: walks in at his own pace, hears the whistle, jumps, hands on his head; the caping lands, squash, a dizzy beat, then laughing
  const walking = t < 2.25, hp = walking ? mix3(HERO_FROM, HERO_AT, t / 2.25) : HERO_AT;
  const heroPose = walking ? { ...walk(2 * Math.PI * HERO_STRIDE * t + Math.PI / 2), headYaw: 20 * Math.sin(t * 2.4) }
    : t < 2.5 ? blend(walk(2 * Math.PI * HERO_STRIDE * 2.25 + Math.PI / 2), STAND, seg(t, 2.25, 2.45))
    : t < 3.5 ? blend({ "L.shoulderRoll": 60, "R.shoulderRoll": 60, "L.elbow": 40, "R.elbow": 40, rootY: 0.5 * Math.exp(-(t - 2.55) / 0.15) * (t > 2.55 ? 1 : 0), headYaw: -40 }, STAND, 0)
    : { "L.shoulderPitch": 150, "L.shoulderRoll": 30, "L.elbow": 95, "R.shoulderPitch": 150, "R.shoulderRoll": 30, "R.elbow": 95, headYaw: -35 + 5 * Math.sin(t * 40), "L.knee": 6 };
  c.hero.root.position.set(...hp); c.hero.root.rotation.y = walking ? -0.16 : -0.16 + (-0.5 + 0.16) * seg(t, 2.25, 2.6);
  c.hero.setPose(heroPose);
  face(c.hero, t < 2.5 ? "smile" : t < 3.5 ? "shock" : "grimace");
  const landed = t >= LAND;
  c.hero.root.visible = !landed; c.heroCapped.root.visible = landed;
  if (landed) {
    const u = t - LAND, squash = 0.3 * Math.exp(-u / 0.14) * Math.cos(u * 26);
    c.heroCapped.root.scale.set(1 + squash * 0.5, 1 - squash, 1 + squash * 0.5);
    const party = t > 7 ? 0.5 + 0.5 * Math.sin((t - 7) * 13) * Math.exp(-(t - 7) / 1.5) : 0;   // a few quick happy hops that die out, his own rhythm
    c.heroCapped.setPose(t < 7 ? { "L.shoulderRoll": 25, "R.shoulderRoll": 25, headRoll: 8 * Math.sin(u * 9), headYaw: 10 * Math.sin(u * 6) }
      : { "L.shoulderPitch": 160, "L.shoulderRoll": 20, "L.elbow": 20 + 30 * party, "R.shoulderPitch": 160, "R.shoulderRoll": 20, "R.elbow": 20 + 30 * party, rootY: 0.45 * party, headPitch: -6 * party });
    face(c.heroCapped, t < 6.4 ? "shock" : t < 7 ? "confused" : "laugh");
  }
  // the guard: idle, turns and blows the whistle (2.5), points (3.0), steps up to the caping (3.5-4.2), winds up (anticipation), KICKS (5.0, on a beat: the bed cuts there)
  const gp = mix3(GUARD_FROM, GUARD_KICK, seg(t, 3.5, 4.2)), rot = 0.5 + (1.1 - 0.5) * seg(t, 2.2, 2.5) + (1.23 - 1.1) * seg(t, 3.5, 4.2);
  c.guard.root.position.set(...gp); c.guard.root.rotation.y = rot;
  const windUp = { "R.hipPitch": -50, "R.knee": 75, "L.knee": 15, "L.shoulderPitch": 40, "R.shoulderPitch": -45, torsoPitch: -10, rootY: -0.2 };
  const kick = { "R.hipPitch": 100, "R.knee": 0, "L.knee": 10, "L.shoulderPitch": -50, "R.shoulderPitch": 60, "L.shoulderRoll": 30, "R.shoulderRoll": 30, torsoPitch: 14 };
  c.guard.setPose(t < 2.3 ? STAND
    : t < 3.0 ? blend(STAND, { "R.shoulderPitch": 140, "R.elbow": 125, "R.shoulderRoll": 10, "L.shoulderRoll": 8 }, seg(t, 2.3, 2.45))
    : t < 3.5 ? { "L.shoulderPitch": 85, "L.shoulderRoll": 5, "R.shoulderRoll": 10, "R.elbow": 20, torsoPitch: 4 }
    : t < 4.2 ? walk(2 * Math.PI * (t - 3.5) * 1.4 + Math.PI / 2, 0.8)
    : t < KICK ? blend(STAND, windUp, seg(t, 4.45, 4.95))
    : t < 5.45 ? kick
    : blend(kick, STAND, seg(t, 5.45, 5.9)));
  face(c.guard, t < 2.3 ? "smile" : t < LAND ? "angry" : t < 6.6 ? "shock" : "laugh");
  // the caping: on the ground, then flying and spinning, then on the man's head (the capped copy takes over)
  c.cap.visible = t < LAND;
  if (t < KICK) { c.cap.position.set(...CAP_FROM); c.cap.rotation.set(0.12, 0, 0.18); }
  else { const u = (t - KICK) / (LAND - KICK); c.cap.position.set(...capPath(t)); c.cap.rotation.set(0.5 * Math.sin(u * 20), u * 16, 0.3 * Math.cos(u * 14)); }
  // the watchers: standing and chatting, shocked at the whistle, laughing after the landing, each at their own rate and start (never in step)
  c.watchers.forEach(({ a, face0 }, k) => {
    const look = t > 2.5 ? (k % 2 ? 1 : -1) * 25 : 0, rate = 7 + hash(k, 2, 9) * 6, start = LAND + 0.15 + hash(k, 6, 1) * 0.5;
    const laugh = t > start ? Math.abs(Math.sin((t - start) * rate)) * Math.exp(-(t - start) / 2.5) : 0;
    a.setPose(t < LAND ? { ...STAND, headYaw: look + (t < 2.5 ? 12 * Math.sin(t * (1.3 + k * 0.17) + k) : 0) }
      : { "L.shoulderPitch": 20 + 25 * laugh, "R.shoulderPitch": 20 + 25 * laugh, "L.elbow": 90, "R.elbow": 90, headPitch: -10 * laugh, torsoPitch: 6 * laugh, headYaw: look });
    face(a, t < 2.5 ? face0 : t < LAND ? (k % 2 ? "shock" : "confused") : "laugh");
  });
  // the street: everyone walks, each with a stride that fits their speed and their own phase
  c.walkers.forEach(({ a, x, z0, v, ph }) => { a.root.position.set(x, x * x > 49 ? 0.4 : 0, z0 + v * t); a.setPose(walk(2 * Math.PI * (Math.abs(v) / (3.1 * PS)) * t + ph, 0.9)); });
  // the set: bunting stirs in the wind, pigeons peck, then scatter when the caping lands
  ANIM.flags.forEach((f, k) => { f.rotation.x = 0.25 * Math.sin(t * (1.6 + (k % 5) * 0.23) + k * 0.6); });
  ANIM.pigeons.forEach((b, k) => {
    const base = b.userData.base ?? (b.userData.base = b.position.clone());
    if (t < LAND) { b.position.copy(base); b.children[1].position.y = (k + Math.floor(t * 4)) % 3 ? 0.82 : 0.4; }
    else { const u = t - LAND, a = k * 2.4; b.position.set(base.x + Math.cos(a) * u * 7, base.y + u * u * 6 + u * 4, base.z + Math.sin(a) * u * 4); b.rotation.z = 0.4 * Math.sin(u * 30); }
  });
};

const FX = 3;   // the effects kit is in metres (a person ~1.7); the blocky set is in studs (a person ~5.6)
const fx = (p: V3): V3 => [p[0] / FX, p[1] / FX, p[2] / FX];

const Stage: React.FC<{ t: number; real: number }> = ({ t, real }) => {
  const { camera, scene } = useThree();
  const world = useMemo(() => { const g = new THREE.Group(), cast = castTown(), frame = shrunkFrame(TC); g.add(buildTown(), cast.street, frame); frame.add(cast.g, ANIM.near); return { g, cast }; }, []);
  animate(world.cast, t);
  // camera: the eased path and a shake on the landing
  const cam = camAt(t), sh = real >= LAND && real < LAND + 0.5 ? 0.5 * PS * (1 - (real - LAND) / 0.5) ** 2 : 0;
  camera.position.set(cam.pos[0] + sh * Math.sin(real * 90), cam.pos[1] + sh * 0.6 * Math.sin(real * 117), cam.pos[2]);
  camera.lookAt(...cam.look); camera.updateProjectionMatrix();
  useLayoutEffect(() => { scene.fog = new THREE.Fog(P.fog, 110, 340); }, [scene]);
  const head: V3 = [CAP_TO[0], CAP_TO[1] + 1.2, CAP_TO[2]];
  return (
    <>
      <color attach="background" args={[P.sky]} />
      <hemisphereLight args={[P.hemiSky, P.hemiGround, P.hemi]} />
      <directionalLight position={[-30, 50, 40]} color={P.sun} intensity={P.sunI} castShadow shadow-mapSize={[4096, 4096]} shadow-bias={-0.0005}
        shadow-camera-left={-45} shadow-camera-right={45} shadow-camera-top={45} shadow-camera-bottom={-45} shadow-camera-far={200} />
      <primitive object={world.g} />
      {/* hyperbole (B115 kit from the ricks look): the kick and the landing */}
      <group position={[TC[0] * (1 - PS), 0, TC[2] * (1 - PS)]} scale={PS}><group scale={FX}>
        <Burst p={fx([CAP_FROM[0], 1.6, CAP_FROM[2]])} t={t} at={KICK} size={1.6} />
        <Streaks path={(s) => fx(capPath(s))} t={t} from={KICK + 0.03} to={LAND - 0.05} len={1.6} r={0.4} />
        <Trail path={(s) => fx(capPath(s))} t={t} from={KICK + 0.03} to={LAND - 0.05} size={0.22} />
        <Burst p={fx(head)} t={t} at={LAND} size={1.9} />
        <DustCloud p={fx(HERO_AT)} t={t} at={LAND} size={0.5} spread={1.5} />
        <Shockwave p={fx([HERO_AT[0], 0.05, HERO_AT[2]])} t={t} at={LAND} r={2.4} />
        <Twinkle p={fx([CAP_TO[0] + 1.4, CAP_TO[1] + 1.6, CAP_TO[2] + 0.4])} t={t} at={7.0} size={0.9} />
      </group></group>
    </>
  );
};

export const BlockyTown: React.FC = () => {
  const real = useCurrentFrame() / 30, t = held(real);
  return (
    <AbsoluteFill>
      <ImpactFrame t={real} at={[KICK]}>
        <ThreeCanvas width={W} height={H} shadows camera={{ fov: 44, near: 0.1, far: 400 }} gl={{ antialias: true }}>
          <Stage t={t} real={real} />
        </ThreeCanvas>
      </ImpactFrame>
      <SpeedLines t={real} from={KICK} to={KICK + 0.55} cx={0.55} cy={0.52} />
    </AbsoluteFill>
  );
};
