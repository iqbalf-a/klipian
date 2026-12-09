/* Style test: a second 10 s blocky video, "Gorengan Terakhir": the seller rings the bell, one fritter left; a sleepy grandpa wakes, flares up
   and dashes like an anime hero, takes it from under the young man's nose, and the young man turns to stone.
   Hyperbole here is a different set from the town video (no impact frame, no comic star): a crash zoom with ink focus lines, a glint on the glasses, a flame
   AURA, the DASH with after-images, a smear, motion lines and a dust trail, a skid, chickens and feathers flying, a crumb burst on the bite, and the anime
   "turned to stone" gag with chips falling off. Beat sync only where the scene needs it: the dash lands on a beat (the bed cuts) and the bite on the next
   downbeat (the bed comes back); everything else keeps its own time. scripts/blockyGorenganAudio.mjs places the sounds on the same times. */
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Avatar15 } from "./blocky/r15.ts";
import { DustCloud, SpeedLines, Streaks, Trail, Twinkle } from "./ricks3/hyper.tsx";
import { box, hash, lp, m, TONE } from "./blocky/lowpoly.ts";
import type { CharacterDef } from "./blocky/types.ts";
import { blend, caping, ease, face, gable, label, M, mix3, motorbike, parasol, person, PS, rod, seg, shrinkAt, shrunkFrame, STAND, tree, walk, WALLS, type V3 } from "./blocky/kit.ts";

const W = 1080, H = 1920, P = TONE;

// ---- the timeline (seconds). The bed is 96 BPM: a beat every 0.625 s. DASH (3.75) is on a beat, BITE (5.0) the downbeat of bar 3.
const BELL = 1.4, ZOOM1 = 2.25, GLINT = 2.55, AURA = 2.65, DASH = 3.75, ARRIVE = DASH + 0.3, BITE = 5.0, ZOOM2 = 5.15, STONE = 5.9, CHIPS = 6.8;
const K0: V3 = [-8.2, 0, 2], KC: V3 = [-1, 0, 9], K1: V3 = [6.4, 0, 7];          // the grandpa's dash: from the bench to the cart, bowing past the young man
const H0: V3 = [0, 0, 23], H1: V3 = [0.5, 0, 12.5], CART: V3 = [9.8, 0, 6], SELLER: V3 = [10.6, 0, 10.4];   // bench and cart on the two shoulders
const GC: V3 = [0, 0, 7], gsh = shrinkAt(GC);   // the cast (and the cart, bench, stools) play in a frame shrunk by PS about the middle of the action
const rotTo = (dx: number, dz: number) => Math.atan2(dx, dz);   // rotation.y that faces (dx, dz); 0 faces the camera (+z)
const bez = (u: number): V3 => { const a = (1 - u) ** 2, b = 2 * u * (1 - u), c = u * u; return [a * K0[0] + b * KC[0] + c * K1[0], 0, a * K0[2] + b * KC[2] + c * K1[2]]; };
/** where the grandpa is at time t during the dash (fast off the mark, skidding into the stop) */
const dashU = (t: number) => { const u = Math.min(1, Math.max(0, (t - DASH) / (ARRIVE - DASH))); return 1 - (1 - u) ** 2.2; };
const dashAt = (t: number) => bez(dashU(t));
const easeOut = (u: number) => 1 - (1 - Math.min(1, Math.max(0, u))) ** 3;

// ---- the village
/** coconut palm: a leaning trunk in segments, fronds that droop, coconuts */
const palm = (g: THREE.Group, p: V3, h: number, i: number) => {
  const lean = (hash(i, 1, 4) - 0.5) * 0.5, dir = hash(i, 2, 5) * 6.28, n = 6; let prev: V3 = p;
  for (let k = 1; k <= n; k++) { const u = k / n, pt: V3 = [p[0] + Math.cos(dir) * lean * h * u * u, p[1] + h * u, p[2] + Math.sin(dir) * lean * h * u * u]; rod(g, prev, pt, 0.42 - 0.12 * u, k % 2 ? "#8a6a44" : "#7a5c3a"); prev = pt; }
  for (let f = 0; f < 8; f++) {
    const a = (f / 8) * 6.28 + i, fr = new THREE.Mesh(new THREE.ConeGeometry(0.7, 6, 4), M(f % 2 ? "#2fa84a" : "#249a40"));
    fr.geometry.translate(0, 3, 0); fr.scale.set(1, 1, 0.25); fr.position.set(...prev); fr.rotation.set(0, a, 0); fr.rotateX(1.95 + hash(i, f, 3) * 0.35); fr.castShadow = true; g.add(fr);
  }
  for (let c = 0; c < 3; c++) lp(g, new THREE.IcosahedronGeometry(0.42, 0), "#6b4a2b", [prev[0] + Math.cos(c * 2.1) * 0.5, prev[1] - 0.5, prev[2] + Math.sin(c * 2.1) * 0.5], 0.05);
};
/** a kampung house, front toward -x (the road): walls, gable roof, door, windows, a porch with posts, a bamboo fence, pot plants, sometimes a clothesline */
const house = (g: THREE.Group, p: V3, i: number) => {
  const h = new THREE.Group(); h.position.set(...p); h.rotation.y = -Math.PI / 2; g.add(h);
  const w = 9 + hash(i, 1, 1) * 3, d = 7, hh = 5.4, wall = WALLS[(i * 3 + 1) % WALLS.length];
  box(h, [w, 0.6, d + 3], [0, 0.3, 1.5], M("#b9a58c"));                                   // plinth and porch floor
  box(h, [w, hh, d], [0, 0.6 + hh / 2, 0], M(wall));
  const roof = new THREE.Mesh(gable(w + 1.4, d + 4.2, 3.2), M(["#e8532a", "#b4502e", "#c8402f", "#3a6fa8"][i % 4])); roof.position.set(0, 0.6 + hh, 1.1); roof.castShadow = true; h.add(roof);
  box(h, [1.7, 4.0, 0.2], [w * 0.18, 2.6, d / 2 + 0.05], M(P.door));   // a 2 m door for a 1.7 m person
  for (const x of [-w * 0.28, w * 0.42]) { box(h, [2, 1.8, 0.2], [x, 3.6, d / 2 + 0.05], M("#f4f1ea")); box(h, [1.6, 1.4, 0.25], [x, 3.6, d / 2 + 0.08], M(hash(i, x, 2) > 0.6 ? "#ffe9a8" : "#2c4a63")); }
  for (const x of [-w / 2 + 0.4, w / 2 - 0.4]) rod(h, [x, 0.6, d / 2 + 2.8], [x, 0.6 + hh, d / 2 + 2.8], 0.18, "#f4f1ea");
  for (let k = 0; k < 3; k++) { lp(h, new THREE.CylinderGeometry(0.45, 0.35, 0.8, 6), "#c9765a", [-w / 2 + 1.5 + k * 1.3, 1, d / 2 + 2], 0.02); lp(h, new THREE.IcosahedronGeometry(0.7, 0), P.bush, [-w / 2 + 1.5 + k * 1.3, 1.9, d / 2 + 2], 0.2); }
  const fz = d / 2 + 5.2;                                                                    // bamboo fence with a gap for the path
  for (let x = -w / 2; x <= w / 2 + 0.01; x += 0.7) if (Math.abs(x - w * 0.18) > 1.2) rod(h, [x, 0, fz], [x, 1.8, fz], 0.09, P.bamboo);
  for (const y of [0.6, 1.4]) { rod(h, [-w / 2, y, fz], [w * 0.18 - 1.2, y, fz], 0.07, "#b8913f"); rod(h, [w * 0.18 + 1.2, y, fz], [w / 2, y, fz], 0.07, "#b8913f"); }
  if (i % 2 === 0) {                                                                         // clothesline beside the house
    rod(h, [w / 2 + 1, 0, 0], [w / 2 + 1, 3.6, 0], 0.08, "#6b4a2b"); rod(h, [w / 2 + 1, 0, 4.5], [w / 2 + 1, 3.6, 4.5], 0.08, "#6b4a2b"); rod(h, [w / 2 + 1, 3.5, 0], [w / 2 + 1, 3.5, 4.5], 0.03, "#444");
    for (let k = 0; k < 4; k++) box(h, [0.08, 1.2 + hash(i, k, 7) * 0.6, 0.9], [w / 2 + 1, 2.8, 0.6 + k * 1.05], M(["#e8322a", "#1d78d8", "#f2c230", "#ffffff", "#ff8fb1"][(i + k) % 5]));
  }
};
const cloud = (g: THREE.Group, p: V3, s: number, i: number) => { for (let k = 0; k < 5; k++) lp(g, new THREE.IcosahedronGeometry(s * (0.6 + hash(i, k, 1) * 0.5), 0), P.cloud, [p[0] + (k - 2) * s * 0.8, p[1] + hash(k, i, 2) * s * 0.4, p[2] + hash(i, 2, k) * s * 0.5], 0.1 * s, false); };
const kite = (g: THREE.Group, p: V3, a: string, b: string) => {
  const k = new THREE.Group(); k.position.set(...p); g.add(k);
  const s = new THREE.Shape(); s.moveTo(0, 2.2); s.lineTo(1.5, 0); s.lineTo(0, -2.2); s.lineTo(-1.5, 0); s.closePath();
  k.add(new THREE.Mesh(new THREE.ShapeGeometry(s), m({ color: a, side: THREE.DoubleSide }))); const c = new THREE.Mesh(new THREE.CircleGeometry(0.6, 6), m({ color: b, side: THREE.DoubleSide })); c.position.z = 0.02; k.add(c);
  rod(g, [p[0], p[1] - 2.2, p[2]], [p[0] + 10, 0, p[2] + 30], 0.02, "#f4f1ea"); return k;
};

const ANIM = { kites: [] as THREE.Group[], plate: null as THREE.Object3D | null, near: new THREE.Group() };

const buildVillage = () => {
  const g = new THREE.Group(); ANIM.kites = []; const near = ANIM.near = new THREE.Group();   // people-scale things the cast uses: they live in its shrunk frame
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), M(P.grass[1])); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.03; ground.receiveShadow = true; g.add(ground);
  box(g, [10, 0.08, 300], [0, 0.02, -110], M("#7c7f86"));   // two lanes, 5 m (a person is 1.7 m, B137)
  for (const x of [-4.7, 4.7]) box(g, [0.2, 0.1, 300], [x, 0.03, -110], M("#e9e4d6"));                                      // the village road, dirt shoulders, a faded centre line
  for (const x of [-5.9, 5.9]) box(g, [1.8, 0.06, 300], [x, 0.01, -110], M(P.dirt));
  for (let z = 38; z > -250; z -= 6) box(g, [0.25, 0.1, 2.6], [0, 0.03, z], M("#e9e4d6"));
  // the paddies on the left: terraces climbing away, dikes, water, rows of rice (instanced), some fields golden
  const tuft = new THREE.ConeGeometry(0.28, 1.1, 4); tuft.translate(0, 0.55, 0);
  const greens = new THREE.InstancedMesh(tuft, m({ color: "#5fd14a", flatShading: true }), 16000), golds = new THREE.InstancedMesh(tuft, m({ color: "#e0c24a", flatShading: true }), 6000);
  let ng = 0, nd = 0; const mt = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
  for (let ix = 0; ix < 8; ix++) for (let iz = 0; iz < 26; iz++) {
    const x0 = -8 - ix * 12, z0 = 34 - iz * 10, y = Math.max(0, ix - 2) * 0.9 + Math.max(0, iz - 6) * 0.25, gold = hash(ix, iz, 3) > 0.72;
    box(g, [12, y + 0.5, 10], [x0 - 6, (y + 0.5) / 2 - 0.25, z0 - 5], M("#8a6a3c"));                // the dike block
    box(g, [11, 0.08, 9], [x0 - 6, y + 0.27, z0 - 5], M(gold ? "#b9a35a" : "#7fc4d0"));              // water or dry field
    const inst = gold ? golds : greens;
    for (let a = 0; a < 8; a++) for (let b = 0; b < 7; b++) {
      const n = gold ? nd : ng; if (n >= inst.count) continue;
      sc.setScalar(0.8 + hash(a, b, ix + iz) * 0.5);
      mt.compose(new THREE.Vector3(x0 - 1 - a * 1.35, y + 0.25, z0 - 0.9 - b * 1.25), q, sc); inst.setMatrixAt(n, mt); if (gold) nd++; else ng++;
    }
  }
  greens.count = ng; golds.count = nd; greens.castShadow = golds.castShadow = true; g.add(greens, golds);
  // a stilt hut in the fields, a scarecrow with a caping, palms on the verge, the grandpa's bench under a shade tree
  const hutG = new THREE.Group(); hutG.position.set(-24, 0.6, -6); g.add(hutG);
  for (const [x, z] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) rod(hutG, [x, 0, z], [x, 4, z], 0.15, "#7a5c3a");
  box(hutG, [5, 0.3, 5], [0, 2, 0], M(P.bamboo)); const hr = new THREE.Mesh(gable(6.2, 6.4, 2.6), M("#c9a45c")); hr.position.y = 4; hr.castShadow = true; hutG.add(hr);
  rod(g, [-14, 0, 12], [-14, 4.6, 12], 0.1, "#6b4a2b"); rod(g, [-15.6, 3.6, 12], [-12.4, 3.6, 12], 0.08, "#6b4a2b");
  box(g, [1.6, 1.8, 0.6], [-14, 3.2, 12], M("#1d78d8")); lp(g, new THREE.ConeGeometry(1.2, 0.6, 10), "#d9b46a", [-14, 5, 12], 0.02);
  for (let k = 0; k < 9; k++) palm(g, [-7.5 - hash(k, 1, 1) * 2, 0, 30 - k * 19], 11 + hash(k, 2, 2) * 5, k);
  for (let k = 0; k < 7; k++) palm(g, [19 + hash(k, 3, 3) * 8, 0, 24 - k * 23], 12 + hash(k, 4, 4) * 5, k + 20);
  tree(g, [-7, 0, -13], 1.7, 1);   // off the grandpa's close-up axis
  for (const [x, z] of [[-10.2, 0], [-8.2, 0], [-10.2, 2.4], [-8.2, 2.4]]) rod(near, [x, 0, z - 0.4], [x, 1.5, z - 0.4], 0.1, "#9c7a3f");
  box(near, [2.6, 0.2, 3], [-9.2, 1.6, 0.8], M(P.bamboo));
  // houses on the right, a second row behind, a mosque on the far rise
  for (let k = 0; k < 9; k++) house(g, [17, 0, 26 - k * 15], k);
  for (let k = 0; k < 7; k++) house(g, [35, 0, 14 - k * 19], k + 4);
  const mosque = new THREE.Group(); mosque.position.set(52, 0, -110); g.add(mosque);
  box(mosque, [16, 8, 16], [0, 4, 0], M("#ffffff")); const dome = new THREE.Mesh(new THREE.SphereGeometry(6, 10, 6, 0, 6.29, 0, Math.PI / 2), M("#26a944")); dome.position.y = 8; mosque.add(dome);
  box(mosque, [2.4, 22, 2.4], [10, 11, 6], M("#ffffff")); const tip = new THREE.Mesh(new THREE.ConeGeometry(1.8, 4, 8), M("#26a944")); tip.position.set(10, 24, 6); mosque.add(tip);
  // power poles along the right verge with wires
  let prev: V3 | null = null;
  for (let z = 30; z > -200; z -= 20) { rod(g, [7.2, 0, z], [7.2, 16, z], 0.2, "#8a8f98"); rod(g, [6, 15.2, z], [8.4, 15.2, z], 0.1, "#8a8f98"); if (prev) { rod(g, [6.2, 15.2, prev[2]], [6.2, 15.0, z], 0.03, "#333"); rod(g, [8.2, 15.2, prev[2]], [8.2, 15.0, z], 0.03, "#333"); } prev = [7.2, 16, z]; }
  // mountains, hills with far houses, clouds, kites
  for (let k = 0; k < 9; k++) lp(g, new THREE.ConeGeometry(55 + hash(k, 1, 9) * 40, 70 + hash(k, 2, 9) * 50, 7), k % 2 ? P.pine[0] : P.hills[k % 3], [-200 + k * 52, 30, -300 - hash(k, 3, 9) * 60], 6);
  for (let k = 0; k < 14; k++) lp(g, new THREE.IcosahedronGeometry(22 + hash(k, 5, 5) * 10, 1), P.hills[k % 3], [-160 + k * 26, -8, -200 - hash(k, 6, 6) * 30], 3);
  for (let k = 0; k < 7; k++) cloud(g, [-120 + k * 42, 70 + hash(k, 7, 7) * 25, -180 - hash(k, 8, 8) * 60], 7 + hash(k, 9, 1) * 5, k);
  ANIM.kites.push(kite(g, [-34, 46, -50], "#e8322a", "#ffffff"), kite(g, [24, 54, -80], "#f2c230", "#1d78d8"));
  // the fritter cart: teal body, sign, glass case with the LAST fritter on a plate, wok on a stove, wheels, a striped parasol, two plastic stools
  const cart = new THREE.Group(); cart.position.set(...CART); near.add(cart);
  box(cart, [2.6, 2.2, 5], [0, 1.6, 0], M("#2bb5a8"));
  box(cart, [0.2, 1.2, 4.4], [-1.32, 1.7, 0], [M("#2bb5a8"), label("GORENGAN 1RB", "#f2c230", "#c8402f", 512, 128), M("#2bb5a8"), M("#2bb5a8"), M("#2bb5a8"), M("#2bb5a8")]);
  box(cart, [2.2, 1.5, 4.4], [0.1, 3.45, 0], m({ color: "#d8f3ff", transparent: true, opacity: 0.35 }));
  for (const z of [-1.6, 1.6]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.18, 6, 12), M("#2a2a2a")); w.position.set(0.6, 0.7, z * 1.6); w.castShadow = true; cart.add(w); }
  box(cart, [1.6, 1.5, 1.6], [0.3, 0.75, -3.4], M("#4a4f5a")); const wok = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 5, 0, 6.29, Math.PI / 2, Math.PI / 2), M("#2a2a2a")); wok.position.set(0.3, 2.2, -3.4); cart.add(wok);
  rod(cart, [0.3, 2.7, 1.6], [0.3, 5.6, 1.6], 0.05, "#444"); box(cart, [0.15, 1.1, 2.6], [0.3, 6.1, 1.6], [M("#fff"), label("TINGGAL 1!", "#e8322a", "#ffffff", 512, 128), M("#fff"), M("#fff"), M("#fff"), M("#fff")]);
  const plate = new THREE.Group(); plate.position.set(-0.4, 4.25, 0); cart.add(plate);
  const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.55, 0.1, 12), M("#ffffff")); plate.add(pl);
  lp(plate, new THREE.IcosahedronGeometry(0.42, 0), "#d99a3a", [0, 0.3, 0], 0.08); ANIM.plate = plate.children[1];
  parasol(near, [CART[0] + 1.4, 0, CART[2]], "#e8322a", "#ffffff");
  for (const [x, z, c] of [[8.2, 3.2, "#e8322a"], [8.4, 9.6, "#1d78d8"]] as [number, number, string][]) { lp(near, new THREE.CylinderGeometry(0.6, 0.75, 1.5, 8), c, [x, 0.75, z], 0.02); }
  motorbike(g, [7.7, 0, -6], 0.4, "#e8322a", PS); motorbike(g, [7.8, 0, 19], -0.3, "#1d78d8", PS);
  return g;
};

// ---- the cast
const KAKEK: Partial<CharacterDef> = { skin: "#c98f68", hair: { style: "cepak", color: "#e6e6e6" }, accessories: [{ kind: "peci", color: "#1d1a1c" }, { kind: "kacamata", color: "#2a2a2a" }],
  outfit: { torso: { kind: "plain", color: "#f4f1ea" }, sleeves: { color: "#f4f1ea" }, legs: { color: "#3a6a5a", shoes: "#6b4a2b" } } };
const HERO: Partial<CharacterDef> = { skin: "#e8b48c", hair: { style: "belah tengah", color: "#1d1a1c" }, accessories: [],
  outfit: { torso: { kind: "stripes", color: "#f2c230", color2: "#ffffff", bands: 4 }, sleeves: { color: "#f2c230", length: 0.35 }, legs: { color: "#2f6b4f", length: 0.45, shoes: "#2c2c31" } } };
const SELLER_DEF: Partial<CharacterDef> = { skin: "#a86f4c", hair: { style: "cepak", color: "#1d1a1c" }, accessories: [{ kind: "topi", color: "#e8322a" }],
  outfit: { torso: { kind: "plain", color: "#f6a623" }, sleeves: { color: "#f6a623", length: 0.35 }, legs: { color: "#3a3a40", shoes: "#2c2c31" } } };
const GHOSTS = 4;

/** a see-through copy of an avatar for the after-images: its own materials, faded and never writing depth */
const ghostOf = (def: Partial<CharacterDef>, opacity: number) => {
  const a = person(0, "angry", def);
  a.root.traverse((o) => {
    const mesh = o as THREE.Mesh; if (!mesh.isMesh) return;
    if ((mesh.material as THREE.Material).side === THREE.BackSide) { mesh.visible = false; return; }   // no ink on an after-image
    mesh.material = new THREE.MeshBasicMaterial({ color: "#8fd3ff", transparent: true, opacity, depthWrite: false }); mesh.castShadow = false;
  });
  return a;
};
/** the anime "turned to stone" look: every coloured material of the avatar goes flat grey (outlines stay ink); u 0..1 */
const stoneOf = (a: Avatar15) => {
  const mats: { mt: THREE.MeshToonMaterial; c: THREE.Color }[] = [];
  a.root.traverse((o) => {
    const mesh = o as THREE.Mesh; if (!mesh.isMesh) return;
    for (const mt of ([] as THREE.Material[]).concat(mesh.material) as THREE.MeshToonMaterial[]) if (mt.side !== THREE.BackSide && mt.color && mt.emissive && !mats.some((x) => x.mt === mt)) mats.push({ mt, c: mt.color.clone() });
  });
  const grey = new THREE.Color("#a8a59f"), dim = new THREE.Color("#5a5a5a");
  return (u: number) => { for (const { mt, c } of mats) { mt.color.copy(c).lerp(dim, u); mt.emissive.copy(grey).multiplyScalar(u * 0.6); } };
};

const castVillage = () => {
  const g = new THREE.Group();
  const add = (a: Avatar15, p: V3, rotY: number, scale = 1) => { a.root.position.set(...p); a.root.rotation.y = rotY; a.root.scale.setScalar(scale); g.add(a.root); return a; };
  const kakek = add(person(0, "sleepy", KAKEK), K0, 0.5);
  const ghosts = Array.from({ length: GHOSTS }, (_, k) => add(ghostOf(KAKEK, 0.45 - k * 0.09), K0, 0.5));
  const hero = add(person(1, "happy", HERO), H0, Math.PI);
  const seller = add(person(2, "happy", SELLER_DEF), SELLER, rotTo(-1, 0.7));
  const cane = rod(g, [0, 0, 0], [0, 1, 0], 0.09, "#6b4a2b"), bell = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.6, 8), M("#f2c230")), fritter = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 0), M("#d99a3a"));
  g.add(bell, fritter);
  // villagers: two men on a porch, two kids on the verge, four farmers bent in the paddies, a rider leaving
  const folk = ([
    [[18.3, 1, 13.6], -2.2, "smile", 1, "kupluk"], [[19.3, 1, 16.6], -2.6, "laugh", 1, ""], [[-10.4, 0, 18.5], 2.2, "happy", 0.78, ""], [[-9.4, 0, 20.2], 2.6, "smile", 0.78, "topi"],
  ] as [V3, number, string, number, string][]).map(([p, r, f, s, acc], k) => ({ a: add(person(k + 5, f, { accessories: acc ? [{ kind: acc, color: ["#1d78d8", "#e8322a", "#26a944"][k % 3] }] : [] }), p, r, s), f0: f, k }));
  const farmers = ([[-20, 0.25, 8], [-31, 1.15, -4], [-16, 0.25, -14], [-40, 2.05, 16]] as V3[]).map((p, k) => add(person(k + 9, "smile", { accessories: [caping(k)] }), p, 0.6 + k * 1.3));
  const rider = add(person(13, "smile", { accessories: [{ kind: "topi", color: "#26a944" }] }), [-4, 0, -4], Math.PI);   // keeping left
  const bike = new THREE.Group(); motorbike(bike, [0, 0, 0], 0, "#7a5cc8"); bike.rotation.y = Math.PI; g.add(bike);
  // chickens pecking on the road near the dash
  const chickens = ([[-3.4, 0, 5.6], [-2, 0, 7.2], [-0.6, 0, 5.2], [-3, 0, 8.6], [0.4, 0, 7.6]] as V3[]).map((p, k) => {
    const c = new THREE.Group(); c.position.set(...p); c.rotation.y = hash(k, 1, 6) * 6.28; g.add(c);
    box(c, [0.7, 0.6, 0.9], [0, 0.7, 0], M(k % 2 ? "#ffffff" : "#c98a4a")); box(c, [0.2, 0.5, 0.2], [0.1, 0.25, 0], M("#f2c230")); box(c, [0.2, 0.5, 0.2], [-0.1, 0.25, 0], M("#f2c230"));
    const head = new THREE.Group(); head.position.set(0, 1.15, 0.45); c.add(head);
    box(head, [0.4, 0.45, 0.4], [0, 0, 0], M(k % 2 ? "#ffffff" : "#c98a4a")); box(head, [0.1, 0.25, 0.3], [0, 0.3, 0], M("#e8322a")); box(head, [0.16, 0.12, 0.2], [0, 0, 0.28], M("#f2a623"));
    return { c, p, head, away: Math.atan2(p[0] - (-1.6), p[2] - 6.3) };
  });
  const far = new THREE.Group();   // the farmers stand on the set's terraces, so they stay in the set's frame, at people scale
  for (const a of farmers) { far.add(a.root); a.root.scale.multiplyScalar(PS); }
  return { g, far, kakek, ghosts, hero, seller, cane, bell, fritter, folk, farmers, rider, bike, chickens, stone: stoneOf(hero) };
};
type Cast = ReturnType<typeof castVillage>;

const RUN = { torsoPitch: 30, "L.shoulderPitch": -70, "R.shoulderPitch": -70, "L.elbow": 10, "R.elbow": 10, "L.hipPitch": 55, "L.knee": 70, "R.hipPitch": -35, "R.knee": 20 };
const v3 = new THREE.Vector3();
const handAt = (a: Avatar15, s: "L" | "R"): V3 => { a.handAnchor(s).getWorldPosition(v3); a.root.parent!.worldToLocal(v3); return [v3.x, v3.y, v3.z]; };

const animate = (c: Cast, t: number) => {
  // the grandpa: dozing on his cane, the bell wakes him, a glint, the aura flares, a crouch, the DASH, the skid, the fritter up high, the bite
  const k = c.kakek, dashing = t >= DASH && t < ARRIVE + 0.05;
  if (t < DASH) {
    k.root.position.set(...K0); k.root.rotation.y = 0.5 + 0.25 * seg(t, GLINT, GLINT + 0.2);
    k.setPose(t < GLINT ? { ...STAND, "R.shoulderPitch": 25, "R.elbow": 30, headPitch: 10 + 6 * Math.sin(t * 2.2), headRoll: 4 * Math.sin(t * 1.1) }
      : t < DASH - 0.4 ? { ...STAND, "R.shoulderPitch": 25, "R.elbow": 30, "L.shoulderRoll": 25, "L.elbow": 80, headPitch: -6, rootY: 0.05 * Math.sin(t * 50) * seg(t, AURA, AURA + 0.4) }
      : blend(STAND, { torsoPitch: 28, "L.hipPitch": 45, "R.hipPitch": 45, "L.knee": 85, "R.knee": 85, rootY: -0.75, "L.shoulderPitch": -50, "R.shoulderPitch": -50, headPitch: -18 }, seg(t, DASH - 0.4, DASH - 0.1)));
  } else {
    const p = dashAt(t), p2 = dashAt(t + 0.02), turn = seg(t, ARRIVE + 0.1, ARRIVE + 0.35);
    k.root.position.set(...p); k.root.rotation.y = dashing ? rotTo(p2[0] - p[0] + 1e-4, p2[2] - p[2]) : Math.PI / 2 + (0.35 - Math.PI / 2) * turn;
    const raise = seg(t, ARRIVE + 0.15, ARRIVE + 0.35), bite = t >= BITE ? Math.exp(-(t - BITE) / 0.25) : 0, chew = t > BITE + 0.4 ? Math.max(0, Math.sin((t - BITE) * 14)) : 0;
    k.setPose(dashing ? RUN : t < BITE - 0.2 ? blend(RUN, { "L.shoulderPitch": 170, "L.elbow": 10, "R.shoulderPitch": 25, "R.elbow": 30, headPitch: -12 }, raise)
      : { "L.shoulderPitch": 120 - 40 * bite + 10 * chew, "L.elbow": 100, "R.shoulderPitch": 25, "R.elbow": 30, headPitch: 6 * chew, headYaw: 15 });
  }
  // the smear: stretched along his run at full speed, squashed back on the skid
  const sp = dashing ? Math.sin(Math.PI * Math.min(1, (t - DASH) / (ARRIVE - DASH))) : 0, skid = t >= ARRIVE && t < ARRIVE + 0.3 ? Math.sin(Math.PI * (t - ARRIVE) / 0.3) : 0;
  k.root.scale.set(1 + 0.25 * skid, 1 - 0.1 * sp - 0.2 * skid, 1 + 0.6 * sp);
  face(k, t < GLINT - 0.05 ? "sleepy" : t < ARRIVE + 0.15 ? "angry" : t < BITE ? "happy" : "laugh");
  c.ghosts.forEach((gh, i) => {
    const tg = t - (i + 1) * 0.045, on = t >= DASH && tg >= DASH - 0.02 && tg < ARRIVE;
    gh.root.visible = on; if (!on) return;
    const p = dashAt(tg), p2 = dashAt(tg + 0.02); gh.root.position.set(...p); gh.root.rotation.y = rotTo(p2[0] - p[0] + 1e-4, p2[2] - p[2]); gh.setPose(RUN);
  });
  // the young man: walks in happy, is spun round by the wind of the dash, ends facing us: shocked, then stone
  const walkU = Math.min(1, t / 3.6), hp = mix3(H0, H1, walkU), walkRot = rotTo(H1[0] - H0[0], H1[2] - H0[2]);
  const hero = c.hero; hero.root.position.set(...hp);
  const spin = easeOut((t - DASH - 0.1) / 0.8);
  hero.root.rotation.y = t < DASH + 0.1 ? walkRot + (rotTo(CART[0] - H1[0], CART[2] - H1[2]) - walkRot) * seg(t, 3.4, 3.7) : rotTo(CART[0] - H1[0], CART[2] - H1[2]) + (-0.25 - 4 * Math.PI - rotTo(CART[0] - H1[0], CART[2] - H1[2])) * spin;
  const st = Math.min(1, Math.max(0, (t - STONE) / 0.15));
  hero.setPose(t < 3.6 ? walk(2 * Math.PI * 1.0 * t + Math.PI / 2) : t < DASH + 0.1 ? STAND
    : t < STONE ? { "L.shoulderRoll": 50 - 20 * spin, "R.shoulderRoll": 50 - 20 * spin, "L.elbow": 30, "R.elbow": 30, headRoll: 12 * Math.sin(t * 9) * (1 - seg(t, BITE, BITE + 0.4)), headPitch: t > BITE ? -6 : 0 }
    : { "L.shoulderRoll": 30, "R.shoulderRoll": 30, "L.elbow": 30, "R.elbow": 30, headPitch: -6 });
  face(hero, t < DASH + 0.1 ? "happy" : t < BITE ? "confused" : "shock");
  c.stone(st);
  // the seller: rings the bell, gapes at the dash, laughs
  const ring = t > BELL && t < BELL + 0.9;
  c.seller.setPose(ring ? { "R.shoulderPitch": 160, "R.elbow": 20 + 25 * Math.abs(Math.sin((t - BELL) * 22)), "L.shoulderRoll": 10, headPitch: -8 } : t > ARRIVE && t < BITE + 0.3 ? { "L.shoulderRoll": 45, "R.shoulderRoll": 45, "L.elbow": 60, "R.elbow": 60, rootY: 0.2 * Math.exp(-(t - ARRIVE) / 0.2) } : STAND);
  face(c.seller, t < ARRIVE ? "happy" : t < BITE + 0.4 ? "shock" : "laugh");
  // props in hands: the cane, the bell, the fritter (from the plate to the grandpa's hand on arrival)
  c.g.updateMatrixWorld(true);
  const hr = handAt(k, "R"), len = Math.max(0.5, hr[1] + 0.1);
  c.cane.position.set(hr[0], hr[1] - len / 2 + 0.1, hr[2]); c.cane.scale.set(1, len, 1); c.cane.rotation.set(dashing ? 1.2 : 0, 0, dashing ? 0.3 : 0.06);
  const hs = handAt(c.seller, "R"); c.bell.position.set(hs[0], hs[1] + 0.35, hs[2]); c.bell.visible = ring;
  const taken = t >= ARRIVE + 0.05; if (ANIM.plate) ANIM.plate.visible = !taken;
  const hl = handAt(k, "L"); c.fritter.visible = taken; c.fritter.position.set(hl[0], hl[1] + 0.35, hl[2]); c.fritter.scale.setScalar(t >= BITE ? 0.6 : 1);
  // villagers: chatting, heads snap to the dash, laughing; farmers bent at the rice, one stands up to look
  c.folk.forEach(({ a, f0, k: i }) => {
    const look = t > DASH ? rotTo(K1[0] - a.root.position.x, K1[2] - a.root.position.z) - a.root.rotation.y : 0, l = Math.max(-1.2, Math.min(1.2, Math.atan2(Math.sin(look), Math.cos(look))));
    const laugh = t > BITE + 0.2 + i * 0.13 ? Math.abs(Math.sin((t - BITE) * (8 + i * 1.7))) * Math.exp(-(t - BITE) / 2.2) : 0;
    a.setPose({ ...STAND, headYaw: (t > DASH ? l * 57 : 15 * Math.sin(t * (1.2 + i * 0.3) + i)) * seg(t, DASH, DASH + 0.15) + (t <= DASH ? 15 * Math.sin(t * (1.2 + i * 0.3) + i) : 0), torsoPitch: 8 * laugh, headPitch: -8 * laugh, "L.elbow": 30 + 40 * laugh, "R.elbow": 30 + 40 * laugh });
    face(a, t < DASH ? f0 : t < BITE + 0.2 ? "shock" : "laugh");
  });
  c.farmers.forEach((a, i) => { const up = i === 0 ? seg(t, ARRIVE + 0.2, ARRIVE + 0.7) : 0, pl = Math.sin(t * (2.2 + i * 0.4) + i);
    a.setPose(blend({ torsoPitch: 55, "L.shoulderPitch": 60 + 15 * pl, "R.shoulderPitch": 60 - 15 * pl, "L.knee": 18, "R.knee": 18, headPitch: 15 }, { ...STAND, headYaw: 40 }, up)); face(a, up > 0.5 ? "shock" : "smile"); });
  // the rider leaving down the road
  const rz = -4 - 14 * t; c.bike.position.set(-4, 0, rz); c.rider.root.position.set(-4, 0.75, rz + 0.3); c.rider.setPose({ "L.hipPitch": 75, "R.hipPitch": 75, "L.knee": 75, "R.knee": 75, "L.shoulderPitch": 60, "R.shoulderPitch": 60, "L.elbow": 20, "R.elbow": 20 });
  // chickens peck, then scatter from the dash, flapping
  c.chickens.forEach(({ c: ch, p, head, away }, i) => {
    const u = t - DASH - 0.03 - i * 0.03;
    if (u < 0) { ch.position.set(...p); head.rotation.x = (i + Math.floor(t * 3 + i)) % 3 ? 0 : 0.9; return; }
    const d = 9 * (1 - Math.exp(-u * 2.5)); ch.position.set(p[0] + Math.sin(away) * d, Math.abs(Math.sin(u * 14)) * 1.4 * Math.exp(-u * 1.2), p[2] + Math.cos(away) * d);
    ch.rotation.y = away; ch.rotation.z = 0.35 * Math.sin(u * 40) * Math.exp(-u); head.rotation.x = -0.3;
  });
  ANIM.kites.forEach((kt, i) => { kt.rotation.z = 0.25 * Math.sin(t * (1.3 + i * 0.4) + i); kt.position.y += 0; });
};

// ---- the camera: wide, a crash zoom on the grandpa, a pull back for the dash, a crash zoom on the young man, the wide again
type Key = { t: number; pos: V3; look: V3; fast?: boolean; world?: boolean };   // world: set in the village's own units (a wide that shows the scale)
const WIDE: Key = { t: 0, pos: [0.5, 14, 47], look: [0.5, 2.5, 6], world: true };
const kakekCU = (d: number): Pick<Key, "pos" | "look"> => { const r = 0.75; return { pos: [K0[0] + Math.sin(r) * d, 5.2 + d * 0.06, K0[2] + Math.cos(r) * d], look: [K0[0], 4.2 - d * 0.08, K0[2]] }; };
const heroCU = (d: number): Pick<Key, "pos" | "look"> => ({ pos: [H1[0] + Math.sin(-0.25) * d, 5.5, H1[2] + Math.cos(-0.25) * d], look: [H1[0], 4.6, H1[2]] });
const CAM = ([
  WIDE, { t: ZOOM1, pos: [0.3, 12.5, 41], look: [0.3, 2.5, 6.5], world: true },
  { t: ZOOM1 + 0.17, ...kakekCU(8.5), fast: true }, { t: AURA, ...kakekCU(8.2) }, { t: AURA + 0.3, ...kakekCU(11), fast: true }, { t: DASH - 0.45, ...kakekCU(10.5) },
  { t: DASH - 0.15, pos: [0.4, 18.5, 27], look: [0.6, 0.9, 7.2], fast: true, world: true }, { t: ZOOM2, pos: [0.4, 18.2, 26.6], look: [0.6, 1, 7.3], world: true },
  { t: ZOOM2 + 0.15, ...heroCU(6.5), fast: true }, { t: 7.3, ...heroCU(5.4) },
  { ...WIDE, t: 9.4 }, { ...WIDE, t: 10 },
] as Key[]).map((k) => (k.world ? k : { ...k, pos: gsh(k.pos), look: gsh(k.look) }));   // close shots follow the cast into its shrunk frame
const camAt = (t: number) => {
  let i = 0; while (i < CAM.length - 2 && t > CAM[i + 1].t) i++;
  const a = CAM[i], b = CAM[i + 1], u0 = Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t))), u = b.fast ? easeOut(u0) : ease(u0);
  return { pos: mix3(a.pos, b.pos, u), look: mix3(a.look, b.look, u) };
};

/** a flame aura round a person, the anime way: cel tongues (ink outline, orange, a yellow core) redrawn on twos, sparks rising; s = strength 0..1 */
const Aura: React.FC<{ at: V3; t: number; s: number }> = ({ at, t, s }) => {
  const g = useMemo(() => {
    const root = new THREE.Group(), cone = new THREE.ConeGeometry(0.6, 1, 5); cone.translate(0, 0.5, 0);
    const ink = new THREE.MeshBasicMaterial({ color: "#1a1410", side: THREE.BackSide }), outer = new THREE.MeshBasicMaterial({ color: "#ff8a1a" }), core = new THREE.MeshBasicMaterial({ color: "#fff07a" });
    for (let k = 0; k < 14; k++) { const t0 = new THREE.Group(); t0.add(new THREE.Mesh(cone, ink), new THREE.Mesh(cone, outer), new THREE.Mesh(cone, core)); t0.children[0].scale.setScalar(1.1); t0.children[2].scale.set(0.55, 0.7, 0.55); t0.children[2].position.z = 0.05; root.add(t0); }
    for (let k = 0; k < 10; k++) { const sp = new THREE.Mesh(new THREE.OctahedronGeometry(0.16), core); sp.userData.spark = true; root.add(sp); }
    return root;
  }, []);
  const d = Math.floor(t * 15);
  g.position.set(...at); g.visible = s > 0.01;
  g.children.forEach((c, k) => {
    if (c.userData.spark) { const u = (t * 1.6 + k / 10) % 1; c.position.set(Math.cos(k * 2.4) * 1.3, u * 7 * s, Math.sin(k * 2.4) * 1.3); c.scale.setScalar(s * (1 - u)); return; }
    const a = (k / 14) * Math.PI * 2, r = 1.25 + 0.25 * hash(k, d, 2);
    c.position.set(Math.cos(a) * r, 0.2 + hash(k, d, 5) * 1.6, Math.sin(a) * r); c.rotation.set(Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35);
    c.scale.set(s * (0.6 + 0.3 * hash(k, d, 7)), s * (1.6 + 2.4 * hash(k, d, 1)), s * (0.6 + 0.3 * hash(k, d, 7)));
  });
  return <primitive object={g} />;
};

/** stone chips falling off the young man after he turns to stone, blown a little by the wind */
const Chips: React.FC<{ t: number }> = ({ t }) => {
  const g = useMemo(() => { const r = new THREE.Group(); for (let k = 0; k < 9; k++) { const c = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18 + hash(k, 1, 1) * 0.15, 0), M("#a9a6a0")); c.castShadow = true; r.add(c); } return r; }, []);
  g.children.forEach((c, k) => {
    const t0 = CHIPS + k * 0.07, u = t - t0, p0: V3 = [H1[0] + (hash(k, 2, 2) - 0.5) * 1.6, 3.2 + hash(k, 3, 3) * 2.4, H1[2] + 0.3];
    c.visible = u > 0; if (u <= 0) return;
    c.position.set(p0[0] + u * 1.5, Math.max(0.15, p0[1] - 4.9 * u * u * 3), p0[2] + u * 0.6); c.rotation.set(u * 9, u * 7, 0);
  });
  return <primitive object={g} />;
};

const FX = 3;   // the effects kit is in metres (a person ~1.7); this set is in studs (a person ~5.6)
const fx = (p: V3): V3 => [p[0] / FX, p[1] / FX, p[2] / FX];

const Stage: React.FC<{ t: number }> = ({ t }) => {
  const { camera, scene } = useThree();
  const world = useMemo(() => { const g = new THREE.Group(), cast = castVillage(), frame = shrunkFrame(GC); g.add(buildVillage(), cast.far, frame); frame.add(cast.g, ANIM.near); return { g, cast }; }, []);
  animate(world.cast, t);
  const cam = camAt(t), rumble = t > AURA && t < DASH - 0.1 ? 0.06 * PS * seg(t, AURA, AURA + 0.3) : 0;
  camera.position.set(cam.pos[0] + rumble * Math.sin(t * 83), cam.pos[1] + rumble * Math.sin(t * 101), cam.pos[2]); camera.lookAt(...cam.look); camera.updateProjectionMatrix();
  useLayoutEffect(() => { scene.fog = new THREE.Fog(P.fog, 120, 380); }, [scene]);
  const auraS = seg(t, AURA, AURA + 0.25) * (1 - seg(t, DASH, DASH + 0.08)), r = 0.75;
  const glass: V3 = [K0[0] + Math.sin(r) * 0.75 + Math.cos(r) * 0.25, 5.05, K0[2] + Math.cos(r) * 0.75 - Math.sin(r) * 0.25];
  const kp = world.cast.kakek.root.position, mouth: V3 = [kp.x + 0.6, 5.0, kp.z + 0.6];
  return (
    <>
      <color attach="background" args={[P.sky]} />
      <hemisphereLight args={[P.hemiSky, P.hemiGround, P.hemi]} />
      <directionalLight position={[-30, 50, 40]} color={P.sun} intensity={P.sunI} castShadow shadow-mapSize={[4096, 4096]} shadow-bias={-0.0005}
        shadow-camera-left={-45} shadow-camera-right={45} shadow-camera-top={45} shadow-camera-bottom={-45} shadow-camera-far={200} />
      <primitive object={world.g} />
      <group position={[GC[0] * (1 - PS), 0, GC[2] * (1 - PS)]} scale={PS}>
      <Aura at={K0} t={t} s={auraS} />
      <Chips t={t} />
      {/* the ricks hyperbole kit (B115), scaled to studs */}
      <group scale={FX}>
        <Twinkle p={fx(glass)} t={t} at={GLINT} size={0.55} />
        <Streaks path={(s) => fx([dashAt(s)[0], 2.6, dashAt(s)[2]])} t={t} from={DASH} to={ARRIVE} len={2.2} r={0.6} />
        <Trail path={(s) => fx([dashAt(s)[0], 0.4, dashAt(s)[2]])} t={t} from={DASH} to={ARRIVE} size={0.3} color="#f4e6cc" shade="#c9a27a" />
        <DustCloud p={fx([K1[0] - 0.6, 0.3, K1[2]])} t={t} at={ARRIVE} size={0.45} spread={1.2} color="#f4e6cc" shade="#c9a27a" />
        <DustCloud p={fx([-1.6, 1.2, 6.6])} t={t} at={DASH + 0.1} size={0.22} n={9} spread={1.6} />
        <Twinkle p={fx([K1[0] + 0.3, 8.4, K1[2] + 0.4])} t={t} at={ARRIVE + 0.35} size={0.7} />
        <DustCloud p={fx(mouth)} t={t} at={BITE} size={0.12} n={8} spread={0.9} color="#f2c86a" shade="#c98a3a" life={0.6} />
        <DustCloud p={fx([H1[0], 0.3, H1[2]])} t={t} at={CHIPS + 0.3} size={0.25} spread={1} color="#d9d6d0" shade="#9a968f" />
      </group></group>
    </>
  );
};

export const BlockyGorengan: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill>
      <ThreeCanvas width={W} height={H} shadows camera={{ fov: 44, near: 0.1, far: 600 }} gl={{ antialias: true }}>
        <Stage t={t} />
      </ThreeCanvas>
      <SpeedLines t={t} from={ZOOM1} to={ZOOM1 + 0.6} cx={0.5} cy={0.42} />
      <SpeedLines t={t} from={DASH} to={ARRIVE + 0.1} cx={0.6} cy={0.45} />
      <SpeedLines t={t} from={ZOOM2} to={ZOOM2 + 0.6} cx={0.5} cy={0.42} />
    </AbsoluteFill>
  );
};
