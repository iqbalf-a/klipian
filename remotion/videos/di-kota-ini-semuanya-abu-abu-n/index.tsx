/* Di kota ini semuanya abu-abu (look blocky, B146; the channel's calmer pace and its world-rule story, profiles/blok-town.md rules 11 and 16): the whole
   town is grey and nobody knows another colour exists; whatever the hero touches turns a strange faint grey, which the town calls dirt. The one rule:
   never touch the flower on the tower. Pak Lurah Gito calls the strange grey a disease and orders the town washed at noon; the trucks aim their hoses at
   his house, the clock counts down; he climbs the spiral stair and touches the flower: it bursts into colour, and the colour runs down the tower, over the
   roofs, the market, Mang Karta's bananas and the traffic light until the whole town has it; Pak Lurah drops his hose, the water runs in colour; Nenek's
   line comes back; the cat stays grey, because it is grey. Fiction, no facts (B148).
   The grey is one shader step added to every material of the set and the cast (greyify): the picture is built in its real colours, and each fragment
   keeps its colour only inside the wave's radius round the flower (WAVE_C, waveR in cast.ts) or where a touched thing has its own faint share (FAINT).
   A shot about every 2 s, cut on the words (cast.ts); the hook and the tags on bricks (BlockTitle, BlockTag), the subtitles plain text (BlockCaptions);
   its own sound in sfx.ts (B147). The outro is the first shot again with the colour draining back (the loop). */
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Avatar15 } from "../../src/blocky/r15.ts";
import { box, TONE } from "../../src/blocky/lowpoly.ts";
import type { CharacterDef } from "../../src/blocky/types.ts";
import { blend, face, label, M, motorbike, person, PS, rod, seg, STAND, walk, type V3 } from "../../src/blocky/kit.ts";
import { BASE } from "../../src/BlockyBase.tsx";
import { CubeDebris } from "../../src/ricks3/hyper.tsx";
import type { CapWord } from "../../src/ricks3/captionLogic.ts";
import { BlockCaptions, BlockTag, BlockTitle } from "../../src/blocky/BlockText.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { buildTown, LAMP_POS } from "./world.ts";
import {
  CARD_AT, CARD_F, CARD_ON, CART, FAINT, FLOWER, LEAF, LOOP_AT, PEOPLE, PL, RIDERS, T, TOTAL, TOWER, TRUCKS, TRUCK_HOSE, WAVE_C, bloom, camAt, catAt, clockMin, drain, ez,
  heroAt, hoseDrop, lampOf, placeOf, touched, waveR, type Who,
} from "./cast.ts";

export const story = storyJson as unknown as StoryT;
const FPS = 30, W = 1080, H = 1920, P = TONE;
const READ = WORDS as CapWord[];

// ---------- the grey: one step in every material's fragment shader (B105: all in code) ----------
const U = { uC: { value: new THREE.Vector3(...WAVE_C) }, uR: { value: 0 }, uSoft: { value: 3.0 }, uDrain: { value: 0 } };
const done = new WeakSet<THREE.Material>();
/** grey the material outside the wave; `self` is the material's own share of colour (a touched thing's faint grey), 0 for the rest */
const greyify = (mat: THREE.Material, self: { value: number } = { value: 0 }) => {
  if (done.has(mat)) return; done.add(mat);
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U, { uSelf: self });
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vGW;")
      .replace("#include <project_vertex>", "#include <project_vertex>\nvGW = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vGW;\nuniform vec3 uC; uniform float uR; uniform float uSoft; uniform float uDrain; uniform float uSelf;")
      .replace("#include <tonemapping_fragment>", `float gk = uR > 0.001 ? 1.0 - smoothstep(uR - uSoft, uR, distance(vGW, uC)) : 0.0;
gk = max(gk, uSelf) * (1.0 - uDrain);
float gy = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
gl_FragColor.rgb = mix(vec3(gy) * vec3(0.985, 0.99, 1.0), gl_FragColor.rgb, gk);
#include <tonemapping_fragment>`);
  };
  mat.needsUpdate = true;
};
const greyAll = (root: THREE.Object3D) => root.traverse((o) => { const m = (o as THREE.Mesh).material; if (m) (Array.isArray(m) ? m : [m]).forEach((x) => greyify(x)); });
/** a material of its own with its own share of colour (for the things his hands make faint) */
const own = (color: string, extra: THREE.MeshStandardMaterialParameters = {}) => { const s = { value: 0 }, m = new THREE.MeshStandardMaterial({ color, roughness: 0.6, flatShading: true, ...extra }); greyify(m, s); return { m, s }; };

// ---------- the cast (all drawn for this video; the hero is the channel's mascot, the only one with the "two block" hair, section 14 a) ----------
const HERO_DEF: Partial<CharacterDef> = { ...BASE, hair: { style: "two block", color: BASE.hair.color } };
const DEFS: Record<Who, [number, string, Partial<CharacterDef>]> = {
  // Nenek: white hair long, glasses, a long plum coat over a cream blouse (the one woman, B124: the story needs her)
  nenek: [41, "smile", { skin: "#d9a07a", hair: { style: "gondrong", color: "#f2efe8" }, accessories: [{ kind: "kacamata", color: "#6b4a2b" }],
    outfit: { torso: { kind: "coat", color: "#7a3a6a", trim: "#f4ead2" }, sleeves: { color: "#f4ead2" }, legs: { color: "#5a3a52", shoes: "#3a2a22" } } }],
  // Pak Lurah Gito: a khaki official's coat with gold buttons, a black peci, a moustache-less round face
  lurah: [43, "angry", { skin: "#c98f68", hair: { style: "cepak", color: "#1d1a1c" }, accessories: [{ kind: "peci", color: "#1d1a1c" }],
    outfit: { torso: { kind: "coat", color: "#b99a5a", trim: "#f2c230" }, sleeves: { color: "#b99a5a" }, legs: { color: "#8a7444", shoes: "#1d1a1c" } } }],
  // Mang Karta the banana seller: a straw hat, a green-and-white striped shirt, rolled sleeves
  karta: [44, "laugh", { skin: "#a86f4c", hair: { style: "runcing", color: "#1d1a1c" }, accessories: [{ kind: "caping", color: "#d8bc78" }],
    outfit: { torso: { kind: "stripes", color: "#2f9e5a", color2: "#f4f1ea", bands: 3 }, sleeves: { color: "#2f9e5a", length: 0.35 }, legs: { color: "#3a3a40", shoes: "#6b4a2b" } } }],
  b1: [45, "smile", { outfit: { torso: { kind: "plaid", color: "#1d78d8", color2: "#f4f1ea" }, sleeves: { color: "#1d78d8" }, legs: { color: "#c8b08a", shoes: "#2c2c31" } } }],
  n1: [46, "smile", { hair: { style: "mangkok", color: "#5a321c" }, outfit: { torso: { kind: "plain", color: "#f6a623" }, sleeves: { color: "#f6a623", length: 0.35 }, legs: { color: "#2b3a67", shoes: "#f2f0ee" } } }],
  n2: [47, "happy", { accessories: [{ kind: "kupluk", color: "#e8322a" }], outfit: { torso: { kind: "varsity", color: "#2bb5a8", strip: "#ffffff", trim: "#1d1a1c" }, sleeves: { color: "#2bb5a8" }, legs: { color: "#3a3a40", shoes: "#2c2c31" } } }],
  n3: [49, "smile", { hair: { style: "belah tengah", color: "#1d1a1c" }, outfit: { torso: { kind: "plain", color: "#ff8fb1" }, sleeves: { color: "#ff8fb1" }, legs: { color: "#5b5f68", shoes: "#6b4a2b" } } }],
  c1: [50, "smile", { outfit: { torso: { kind: "stripes", color: "#7a5cc8", color2: "#f2c230", bands: 5 }, sleeves: { color: "#7a5cc8", length: 0.35 }, legs: { color: "#2f6b4f", shoes: "#f2f0ee" } } }],
  c2: [51, "happy", { accessories: [{ kind: "topi", color: "#f2c230" }], outfit: { torso: { kind: "plain", color: "#26a944" }, sleeves: { color: "#26a944" }, legs: { color: "#6b4a2b", shoes: "#2c2c31" } } }],
  c3: [52, "smile", { hair: { style: "jambul", color: "#1d1a1c" }, outfit: { torso: { kind: "plaid", color: "#e8322a", color2: "#f2c230" }, sleeves: { color: "#e8322a" }, legs: { color: "#2b3a67", shoes: "#f2f0ee" } } }],
  c4: [53, "smile", { accessories: [{ kind: "kacamata", color: "#1d1a1c" }], outfit: { torso: { kind: "plain", color: "#8a8f98" }, sleeves: { color: "#8a8f98", length: 0.35 }, legs: { color: "#1d1a1c", shoes: "#6b4a2b" } } }],
  r1: [54, "smile", { accessories: [{ kind: "topi", color: "#1d78d8" }], outfit: { torso: { kind: "plain", color: "#ffffff" }, sleeves: { color: "#ffffff" }, legs: { color: "#2b3a67", shoes: "#2c2c31" } } }],
  r2: [55, "confused", { outfit: { torso: { kind: "varsity", color: "#f2c230", strip: "#1d1a1c", trim: "#ffffff" }, sleeves: { color: "#f2c230" }, legs: { color: "#3a3a40", shoes: "#2c2c31" } } }],
  r3: [57, "smile", { accessories: [{ kind: "kupluk", color: "#26a944" }], outfit: { torso: { kind: "stripes", color: "#e8822a", color2: "#1d1a1c", bands: 2 }, sleeves: { color: "#e8822a" }, legs: { color: "#5b5f68", shoes: "#f2f0ee" } } }],
  // the two water-truck men: blue work coats, caps
  w1: [58, "angry", { accessories: [{ kind: "topi", color: "#1a2a4a" }], outfit: { torso: { kind: "coat", color: "#2a5aa8", trim: "#f2c230" }, sleeves: { color: "#2a5aa8" }, legs: { color: "#1a2a4a", shoes: "#1d1a1c" } } }],
  w2: [59, "angry", { accessories: [{ kind: "topi", color: "#1a2a4a" }], outfit: { torso: { kind: "coat", color: "#2a5aa8", trim: "#f2c230" }, sleeves: { color: "#2a5aa8" }, legs: { color: "#1a2a4a", shoes: "#1d1a1c" } } }],
};
const BIKES = ["#e8322a", "#1d78d8", "#2fae5a"];

/** the cat: a grey body of blocks, darker stripes, a head with ears and green eyes, a tail */
const cat = () => {
  const g = new THREE.Group(), fur = "#8f9298", dark = "#6c6f76";
  box(g, [0.55, 0.5, 0.95], [0, 0.45, 0], M(fur)); for (const z of [-0.2, 0.05, 0.3]) box(g, [0.57, 0.08, 0.1], [0, 0.66, z], M(dark));
  for (const [x, z] of [[-0.18, 0.35], [0.18, 0.35], [-0.18, -0.35], [0.18, -0.35]]) box(g, [0.14, 0.3, 0.14], [x, 0.15, z], M(fur));
  const head = new THREE.Group(); head.position.set(0, 0.85, 0.5); g.add(head);
  box(head, [0.5, 0.42, 0.42], [0, 0, 0], M(fur));
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.2, 4), M(fur)); e.position.set(s * 0.15, 0.28, 0); e.rotation.y = Math.PI / 4; head.add(e); }
  box(head, [0.3, 0.16, 0.06], [0, -0.08, 0.2], M("#d6d8dc"));                                       // a pale muzzle
  const eyes = [-1, 1].map((s) => box(head, [0.13, 0.13, 0.04], [s * 0.12, 0.07, 0.22], M("#d8ec3a")));
  for (const s of [-1, 1]) box(head, [0.04, 0.1, 0.045], [s * 0.12, 0.07, 0.225], M("#1d1a1c"));
  box(head, [0.08, 0.06, 0.04], [0, -0.02, 0.24], M("#e88aa0"));
  const tail = new THREE.Group(); tail.position.set(0, 0.6, -0.45); g.add(tail); box(tail, [0.1, 0.1, 0.6], [0, 0.15, -0.25], M(fur)).rotation.x = -0.6;
  g.userData = { head, eyes, tail }; return g;
};
/** a water truck: an orange cab, a white tank with a blue band and AIR, six wheels, a hose reel at the rear */
const truck = () => {
  const g = new THREE.Group();
  box(g, [2.4, 2.2, 2.0], [0, 1.6, 2.6], M("#e8822a")); box(g, [2.3, 0.9, 0.1], [0, 2.2, 3.62], M("#8ec9e8"));
  box(g, [2.4, 0.5, 6.4], [0, 0.85, -0.6], M("#3a3a40"));
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 4.4, 16), M("#f4f1ea")); tank.rotation.x = Math.PI / 2; tank.position.set(0, 2.2, -1.0); tank.castShadow = true; g.add(tank);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(1.17, 1.17, 0.9, 16), M("#1d78d8")); band.rotation.x = Math.PI / 2; band.position.set(0, 2.2, -1.0); g.add(band);
  for (const s of [-1, 1]) box(g, [0.05, 0.55, 1.4], [s * 1.2, 2.2, -1.0], label("AIR", "#1d78d8", "#ffffff", 256, 100));
  for (const z of [2.4, -1.6, -2.9]) for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.35, 12), M("#2c2c31")); w.rotation.z = Math.PI / 2; w.position.set(s * 1.15, 0.55, z); g.add(w); }
  const reel = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.4, 12), M("#e8322a")); reel.rotation.z = Math.PI / 2; reel.position.set(0, 1.5, -3.6); g.add(reel);
  return g;
};
/** a pigeon: a grey body, a head, two wings (they flap when it flies) */
const pigeon = () => {
  const g = new THREE.Group();
  box(g, [0.22, 0.22, 0.38], [0, 0.22, 0], M("#9aa0a8")); box(g, [0.16, 0.16, 0.16], [0, 0.4, 0.18], M("#5e7a8a"));
  const wings = [-1, 1].map((s) => { const w = new THREE.Group(); w.position.set(s * 0.11, 0.28, 0); g.add(w); box(w, [0.3, 0.04, 0.26], [s * 0.15, 0, 0], M("#8a9098")); return w; });
  g.userData.wings = wings; return g;
};
/** the flower: a pot, a stem, two leaves, a head of eight petals round a yellow middle */
const flower = () => {
  const g = new THREE.Group(); g.position.set(0, TOWER.top + 0.2, 0);
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.4, 0.8, 12), M("#c0573a")); pot.position.y = 0.4; pot.castShadow = true; g.add(pot);
  const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.05, 12), M("#5a3a22")); soil.position.y = 0.79; g.add(soil);
  const stem = new THREE.Group(); stem.position.y = 0.8; g.add(stem);
  rod(stem, [0, 0, 0], [0, 0.55, 0], 0.05, "#3a9a3a"); const top = new THREE.Group(); top.position.y = 0.55; stem.add(top);
  rod(top, [0, 0, 0], [0, 0.4, 0], 0.045, "#3a9a3a");
  for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), M("#3ca83a")); l.scale.set(1.6, 0.3, 0.7); l.position.set(s * 0.2, 0.25, 0); l.rotation.z = s * 0.4; stem.add(l); }
  const head = new THREE.Group(); head.position.y = 0.42; top.add(head);
  const mid = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), M("#f2c230")); mid.scale.y = 0.6; head.add(mid);
  const petals = Array.from({ length: 8 }, (_, k) => { const p = new THREE.Group(); p.rotation.y = (k / 8) * Math.PI * 2; head.add(p);
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 6), M(k % 2 ? "#e8358a" : "#ff5aa8")); m.scale.set(0.7, 0.18, 1.6); m.position.z = 0.28; p.add(m); return p; });
  g.userData = { top, head, petals, stem }; return g;
};

const castTown = () => {
  const g = new THREE.Group();
  const add = (a: Avatar15) => { a.root.scale.setScalar(PS); a.root.rotation.order = "YXZ"; g.add(a.root); return a; };
  const hero = add(person(2, "smile", HERO_DEF));
  const folk = Object.fromEntries(PEOPLE.map((w) => [w, add(person(DEFS[w][0], DEFS[w][1], DEFS[w][2]))])) as Record<Who, Avatar15>;
  const bikes = RIDERS.map((_, i) => { const b = new THREE.Group(); motorbike(b, [0, 0, 0], 0, BIKES[i], PS); g.add(b); return b; });
  const kitty = cat(); g.add(kitty);
  const trucks = TRUCKS.map((tr) => { const m = truck(); m.position.set(...tr.p); m.rotation.y = tr.ry; g.add(m); return m; });
  const birds = Array.from({ length: 9 }, () => { const b = pigeon(); g.add(b); return b; });
  const fl = flower(); g.add(fl);
  // the bell under the dome: a bronze lathe bell on a short rod
  const bell = new THREE.Group(); bell.position.set(0, TOWER.top + 4.2, 0); g.add(bell);
  const bpts = [[0, 0], [0.22, -0.05], [0.3, -0.35], [0.42, -0.7], [0.55, -0.82], [0.5, -0.86], [0, -0.86]].map(([x, y]) => new THREE.Vector2(x, y));
  const bm = new THREE.Mesh(new THREE.LatheGeometry(bpts, 16), M("#c8963a")); bm.position.y = -0.2; bell.add(bm); rod(bell, [0, 0.2, 0], [0, -0.2, 0], 0.05, "#3a3a40");
  // the clock's hands, the three lamps of the traffic light
  const hand = (len: number, w: number, z: number) => { const o = new THREE.Group(); o.position.set(0, TOWER.clockY, TOWER.r + z); g.add(o); box(o, [w, len, 0.05], [0, len / 2 - 0.1, 0], M("#1d1a1c")); return o; };
  const hour = hand(0.85, 0.16, 0.24), minute = hand(1.25, 0.1, 0.29);
  const lampCols = ["#ff2a1a", "#ffc21a", "#22d04a"];
  const lamps = LAMP_POS.map((p, i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.12, 14), new THREE.MeshStandardMaterial({ color: lampCols[i], emissive: lampCols[i], emissiveIntensity: 0 })); m.rotation.z = Math.PI / 2; m.position.set(...p); g.add(m); return m; });
  // the touched things: the ball, the sandal, a banana on the cart, a shrub in the planter (each its own faint share of colour)
  const ballM = own("#f0642a"), ball = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 10), ballM.m); ball.castShadow = true; g.add(ball);
  const sandM = own("#2a78e8"), sandal = new THREE.Group(); box(sandal, [0.42, 0.08, 1.0], [0, 0, 0], sandM.m); box(sandal, [0.34, 0.12, 0.1], [0, 0.08, 0.15], sandM.m); g.add(sandal);
  const banM = own("#f2cf2a"), banana = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.46, 3, 6), banM.m); banana.position.set(CART[0] + 0.95, 1.85, CART[2] + 0.55); banana.rotation.set(0, 0, Math.PI / 2 - 0.2); g.add(banana);
  // the wedding invitation n3 reads (both faces printed)
  const card = new THREE.Group(); card.position.set(...CARD_AT); card.rotation.y = Math.atan2(CARD_F[0], CARD_F[1]); g.add(card);
  box(card, [1.3, 0.95, 0.04], [0, 0, 0], M("#fbf6ea")); box(card, [1.2, 0.32, 0.05], [0, 0.22, 0], label("UNDANGAN", "#fbf6ea", "#b4502e", 512, 136)); box(card, [1.2, 0.3, 0.05], [0, -0.2, 0], label("DRESS CODE: ABU", "#fbf6ea", "#1d1a1c", 512, 128));
  const leafM = own("#3ec257"), leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 0), leafM.m); leaf.position.set(...LEAF); g.add(leaf);
  // the hoses: one from each truck's reel to a man's hands (a stretched cylinder set every frame), and the dropped hose's water
  const hoseMat = M("#2a2a2e"), hoses = (["w1", "w2", "lurah"] as Who[]).map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1, 6), hoseMat); g.add(m); return m; });
  const nozzles = hoses.map(() => { const n = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.5, 8), M("#c8963a")); g.add(n); return n; });
  const drops = Array.from({ length: 40 }, (_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 5), new THREE.MeshBasicMaterial({ color: new THREE.Color().setHSL((k * 0.11) % 1, 0.85, 0.55) })); g.add(m); return m; });
  const puddle = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshStandardMaterial({ color: "#3aa8e8", roughness: 0.1, transparent: true, opacity: 0.85 })); puddle.rotation.x = -Math.PI / 2; g.add(puddle);
  greyAll(g);
  return { g, card, hero, folk, bikes, kitty, trucks, birds, fl, bell, hour, minute, lamps, ball, sandal, banana, leaf, faint: { ball: ballM.s, sandal: sandM.s, banana: banM.s, leaf: leafM.s }, hoses, nozzles, drops, puddle };
};
type Cast = ReturnType<typeof castTown>;

// ---------- poses ----------
const sprint = (ph: number, k = 1) => {
  const s = Math.sin(ph), c = Math.cos(ph);
  return { torsoPitch: 18 * k, headPitch: -10 * k, "L.shoulderPitch": 70 * s * k, "R.shoulderPitch": -70 * s * k, "L.elbow": 95, "R.elbow": 95,
    "L.hipPitch": -55 * s * k + 10, "R.hipPitch": 55 * s * k + 10, "L.knee": 15 + Math.max(0, -c) * 85 * k, "R.knee": 15 + Math.max(0, c) * 85 * k, rootY: Math.abs(c) * 0.3 * k };
};
const HOLD = { ...STAND, "L.shoulderPitch": 50, "R.shoulderPitch": 50, "L.elbow": 70, "R.elbow": 70, "L.shoulderRoll": -12, "R.shoulderRoll": -12, headPitch: 18 };
const LIFT1 = { ...STAND, "R.shoulderPitch": 95, "R.elbow": 40, headPitch: 6 };
const TOUCH = { ...STAND, "R.shoulderPitch": 60, "R.elbow": 10, torsoPitch: 22, headPitch: 18 };
const REACH = (u: number) => blend({ ...STAND, headPitch: 14 }, { ...STAND, "R.shoulderPitch": 82, "R.elbow": 8, torsoPitch: 10, headPitch: 12 }, u);
const AMAZE = (t: number) => ({ ...STAND, "L.shoulderPitch": 140 + 8 * Math.sin(t * 6), "R.shoulderPitch": 140 - 8 * Math.sin(t * 6), "L.elbow": 20, "R.elbow": 20, headPitch: -10 });
const HANDS = { ...STAND, "L.shoulderPitch": 70, "R.shoulderPitch": 70, "L.elbow": 90, "R.elbow": 90, "L.shoulderRoll": -18, "R.shoulderRoll": -18, headPitch: 26 };
const HIDE = { ...STAND, "L.shoulderPitch": -40, "R.shoulderPitch": -40, "L.elbow": 60, "R.elbow": 60, headPitch: 8 };
const WASH = (t: number) => ({ ...STAND, torsoPitch: 22, "L.shoulderPitch": 62 + 8 * Math.sin(t * 16), "R.shoulderPitch": 62 - 8 * Math.sin(t * 16), "L.elbow": 60, "R.elbow": 60, "L.shoulderRoll": -24, "R.shoulderRoll": -24, headPitch: 20 });
const TALK = (t: number, i: number) => ({ ...STAND, "R.shoulderPitch": 45 + 20 * Math.sin(t * 5 + i), "R.elbow": 70, "L.shoulderPitch": 15 + 10 * Math.sin(t * 4 + i), "L.elbow": 40, headYaw: 8 * Math.sin(t * 3 + i) });
const POINT = (t: number, i: number) => ({ ...STAND, "R.shoulderPitch": 88 + 6 * Math.sin(t * 9 + i), "R.elbow": 4, "R.shoulderRoll": -10, headPitch: -4 });
const SHRUG = { ...STAND, "L.shoulderRoll": 45, "R.shoulderRoll": 45, "L.elbow": 90, "R.elbow": 90, headRoll: 12 };
const LOOKUP = (t: number, i: number) => ({ ...STAND, headPitch: -32 + 4 * Math.sin(t * 1.3 + i), headYaw: 14 * Math.sin(t * 0.7 + i) });
const SIT = { "L.hipPitch": 88, "R.hipPitch": 88, "L.knee": 88, "R.knee": 88, rootY: -1.05, "L.shoulderPitch": 30, "R.shoulderPitch": 30, "L.elbow": 50, "R.elbow": 50 };
const RIDE = { "L.hipPitch": 75, "R.hipPitch": 75, "L.knee": 75, "R.knee": 75, "L.shoulderPitch": 60, "R.shoulderPitch": 60, "L.elbow": 20, "R.elbow": 20 };
const AIM = (t: number) => ({ ...STAND, "L.shoulderPitch": 70, "R.shoulderPitch": 62, "L.elbow": 30, "R.elbow": 50, "L.shoulderRoll": -18, "R.shoulderRoll": -6, headPitch: 4 + 2 * Math.sin(t * 3) });
const SHOUT = (t: number) => ({ ...STAND, "R.shoulderPitch": 160 + 8 * Math.sin(t * 7), "R.elbow": 12, "L.shoulderPitch": 30, "L.elbow": 90, headPitch: -6, rootY: 0.04 * Math.abs(Math.sin(t * 7)) });
const CHEER = (t: number, i: number) => ({ ...STAND, "L.shoulderPitch": 150, "R.shoulderPitch": 150, "L.elbow": 15, "R.elbow": 15, "L.shoulderRoll": 10 + 15 * Math.sin(t * 6 + i), "R.shoulderRoll": 10 - 15 * Math.sin(t * 6 + i), rootY: 0.25 * Math.abs(Math.sin(t * 6 + i)) });
const HOLDHAND = (side: "L" | "R") => ({ ...STAND, [`${side}.shoulderPitch`]: 35, [`${side}.elbow`]: 10, [`${side}.shoulderRoll`]: -18 });

const v = new THREE.Vector3();
const setRod = (m: THREE.Mesh, a: V3, b: V3) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A); m.position.copy(A).add(B).multiplyScalar(0.5); m.scale.set(1, Math.max(0.01, d.length()), 1); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); };
const handAt = (a: Avatar15, s: "L" | "R"): V3 => { a.handAnchor(s).getWorldPosition(v); return [v.x, v.y, v.z]; };
const REEL = (k: number): V3 => { const tr = TRUCKS[k], c = Math.cos(tr.ry), s = Math.sin(tr.ry); return [tr.p[0] + -3.6 * s, 1.5, tr.p[2] + -3.6 * c]; };

const animate = (c: Cast, t: number) => {
  // the hero
  const h = c.hero, hp = heroAt(t);
  h.root.position.set(...hp.p); h.root.rotation.set(0, hp.ry, 0);
  let pose: Record<string, number> = { ...STAND, headYaw: 8 * Math.sin(t * 1.1) }, f = "smile";
  if (hp.state === "run") { pose = sprint(t * 12); f = "angry"; }
  else if (hp.state === "climb") { pose = { ...sprint(t * 16, 1.1), torsoPitch: 26 }; f = "angry"; }
  else if (hp.state === "wash") { pose = WASH(t); f = "sad"; }
  else if (hp.state === "top") {
    if (t < T.bunga2) { pose = { ...STAND, headPitch: 10 }; f = "confused"; }
    else if (t < T.tiga1) { pose = { ...STAND, headPitch: 22, torsoPitch: 6 }; f = t >= T.layu ? "sad" : "confused"; }
    else if (t < T.meledak) { pose = REACH(ez((t - T.tiga1) / (T.pegang - T.tiga1))); f = "grimace"; }
    else if (t < T.ternyata0) { pose = AMAZE(t); f = "shock"; }
    else if (t < T.warnanya) { pose = t >= T.tanganku2 ? HANDS : { ...STAND, headPitch: 10 }; f = t >= T.tanganku2 ? "laugh" : "happy"; }
    else { pose = CHEER(t, 0); f = "laugh"; }
  } else if (t < T.lampu0) { pose = t >= T.bikin0 ? blend(HOLD, { ...HOLD, headPitch: 28 }, seg(t, T.bikin0, T.bikin0 + 0.3)) : HOLD; f = t >= T.kotor0 ? "sad" : t >= T.bikin0 ? "confused" : "smile"; }
  else if (t >= T.aturan && t < T.masalah) { pose = t >= T.dan3 ? SHRUG : { ...STAND, headPitch: -30 }; f = "confused"; }
  else if (t >= T.masalah && t < T.pisang1 - 0.3) { pose = t < T.kupegang ? HANDS : t < T.bolaku ? TOUCH : t < T.sendalku ? HOLD : LIFT1; f = t < T.bolaku ? "confused" : "sad"; }
  else if (t >= T.pisang1 - 0.3 && t < T.akuCuci) { pose = t < T.semua1 ? TOUCH : { ...STAND, "L.shoulderRoll": 30, "R.shoulderRoll": 30, headPitch: 16 }; f = t < T.semua1 ? "happy" : "sad"; }
  else if (t >= T.akuCuci && t < T.suatu) { f = t >= T.yang0 ? "smile" : "sad"; }
  else if (t >= T.suatu && t < T.truk) { pose = t >= T.ngelihatin ? HIDE : { ...STAND, headPitch: -8 }; f = t >= T.semua2 ? "shock" : "confused"; }
  else if (t >= T.truk && t < T.akuLari) { pose = { ...STAND, headYaw: t >= T.selang0 ? 0 : 12 * Math.sin(t * 2) }; f = t >= T.lima ? "grimace" : "sad"; }
  else if (t >= T.nenek1) { pose = t < T.sekarang ? HOLDHAND("L") : t < T.kucing ? CHEER(t, 1) : t < T.emang ? { ...STAND, headPitch: 30 } : SHRUG; f = t >= T.emang ? "laugh" : t >= T.kucing ? "confused" : "happy"; }
  h.setPose(pose); face(h, f);

  // the townsfolk
  for (const w of PEOPLE) {
    const a = c.folk[w], pl = placeOf(w, t), i = PEOPLE.indexOf(w);
    a.root.visible = pl.visible; if (!pl.visible) continue;
    a.root.position.set(...pl.p); a.root.rotation.set(0, pl.ry, 0);
    let ps: Record<string, number> = { ...STAND, headYaw: 10 * Math.sin(t * 0.8 + i) }, fc = DEFS[w][1];
    if (RIDERS.includes(w)) { ps = RIDE; a.root.position.y += 0.45; fc = w === "r2" && t >= T.terserah ? "confused" : "smile"; if (w === "r2" && t >= T.terserah && t < T.mang) ps = { ...RIDE, "L.shoulderRoll": 40, "R.shoulderRoll": 40, headRoll: 12 }; }
    else if (pl.walk !== undefined) ps = walk(pl.walk);
    else if (t >= T.nenek1) {
      if (w === "nenek") { ps = t < T.sekarang ? HOLDHAND("R") : t < T.kucing ? TALK(t, i) : { ...STAND, headPitch: 28 }; fc = t >= T.kan && t < T.sekarang ? "laugh" : "happy"; }
      else { ps = t < T.kucing ? CHEER(t, i) : { ...STAND, headPitch: 20 }; fc = t >= T.kucing ? "confused" : "laugh"; }
    } else if (t >= T.truk) {
      if (w in TRUCK_HOSE) {
        ps = w === "lurah" && t >= T.jatuh ? { ...STAND, "L.shoulderRoll": 40, "R.shoulderRoll": 40, headPitch: -20 } : AIM(t);
        fc = t >= T.satuKota1 ? "shock" : t >= T.meledak ? "confused" : "angry";
        if (t >= T.dalam) { ps = w === "lurah" && t < T.jatuh ? AIM(t) : LOOKUP(t, i); fc = "laugh"; }
      } else if (w === "nenek") { ps = t < T.warnanya ? { ...STAND, "R.shoulderPitch": 30, "R.elbow": 90 } : CHEER(t, i); fc = t < T.meledak ? "sad" : "laugh"; }
      else if (w === "karta" || w === "b1") { ps = t >= T.pisang2 ? CHEER(t, i) : STAND; fc = t >= T.pisang2 ? "laugh" : "smile"; }
      else { ps = t >= T.dalam ? CHEER(t, i) : LOOKUP(t, i); fc = t >= T.satuKota1 ? "laugh" : t >= T.meledak ? "shock" : "confused"; }
    } else if (t >= T.suatu) {
      if (w === "lurah") { ps = t >= T.abuAneh ? (t >= T.jam0 && t < T.satuKota0 ? { ...STAND, "L.shoulderPitch": 140, "L.elbow": 0, "L.shoulderRoll": -30, headYaw: -20 } : SHOUT(t)) : STAND; fc = "angry"; }
      else { ps = t >= T.semua2 + 0.2 && w !== "nenek" ? POINT(t, i) : { ...STAND, headPitch: -18 }; fc = t >= T.satuKota0 ? "shock" : "confused"; if (w === "nenek") fc = t >= T.semua2 ? "sad" : "confused"; }
    } else {
      if (w === "nenek") { ps = SIT; fc = t >= T.yang0 && t < T.suatu ? "happy" : "smile"; if (t >= T.yang0 && t < T.suatu) ps = { ...SIT, "R.shoulderPitch": 60, "R.elbow": 40 }; }
      if (w === "karta") { ps = t >= T.abuTua && t < T.pembeli ? TALK(t, i) : t >= T.semua1 && t < T.akuCuci ? POINT(t, i) : { ...STAND, "L.shoulderPitch": 30, "R.shoulderPitch": 30, "L.elbow": 50, "R.elbow": 50 }; fc = t >= T.semua1 && t < T.akuCuci ? "angry" : "laugh"; }
      if (w === "b1" && t >= T.pembeli && t < T.undangan) { ps = { ...STAND, "R.shoulderPitch": 100, "R.elbow": 120, headPitch: 10, torsoPitch: 8 }; fc = "confused"; }
      if (w === "n1" && t >= T.bikin0 && t < T.lampu0) { ps = POINT(t, i); fc = "grimace"; }
      if (t >= T.aturan && t < T.masalah) { ps = t >= T.dan3 ? SHRUG : LOOKUP(t, i); fc = "confused"; }
      if (t >= T.semua1 && t < T.akuCuci && w !== "karta" && w !== "nenek") { ps = POINT(t, i); fc = "angry"; }
      if (w === "n2" && t >= T.undangan && t < T.aturan) { ps = { ...STAND, "R.shoulderPitch": 70, "R.elbow": 20 }; fc = "happy"; }
      if (w === "n3" && t >= T.undangan && t < T.aturan) { ps = { ...STAND, "L.shoulderPitch": 52, "R.shoulderPitch": 52, "L.elbow": 55, "R.elbow": 55, "L.shoulderRoll": -14, "R.shoulderRoll": -14, headPitch: 18 }; fc = t >= T.dress ? "laugh" : "smile"; }
    }
    a.setPose(ps); face(a, fc);
  }
  // the riders' bikes under them
  RIDERS.forEach((w, k) => { const pl = placeOf(w, t), b = c.bikes[k]; b.visible = pl.visible; b.position.set(...pl.p); b.rotation.y = pl.ry; });
  // the cat (blinks, swishes its tail), the pigeons (peck, then fly up when the town turns to colour)
  const ca = catAt(t), ud = c.kitty.userData as { head: THREE.Group; eyes: THREE.Mesh[]; tail: THREE.Group };
  c.kitty.position.set(...ca.p); c.kitty.rotation.y = ca.ry; ud.tail.rotation.y = 0.5 * Math.sin(t * 2.2); ud.head.rotation.y = t >= T.emang ? -0.5 : 0.15 * Math.sin(t * 0.9);
  const blink = (t % 3.1) < 0.12 || (t >= T.ternyata1 && t < T.ternyata1 + 0.14); ud.eyes.forEach((e) => (e.scale.y = blink ? 0.15 : 1));
  c.birds.forEach((b, k) => {
    const home: V3 = [-4 + (k % 3) * 1.4 + (k > 5 ? 9 : 0), PL, 13 + Math.floor(k / 3) * 1.1 - (k > 5 ? 6 : 0)], fly = Math.max(0, t - T.satuKota1 - k * 0.05);
    const wings = b.userData.wings as THREE.Group[];
    if (fly > 0 && t < T.nenek1) { b.position.set(home[0] + fly * 2 * Math.cos(k), PL + fly * 6, home[2] + fly * 2 * Math.sin(k)); wings.forEach((wg, s) => (wg.rotation.z = (s ? -1 : 1) * 0.9 * Math.sin(t * 28 + k))); b.visible = fly < 5; }
    else { b.visible = true; b.position.set(...home); b.rotation.y = k * 1.7; wings.forEach((wg) => (wg.rotation.z = 0)); b.rotation.x = 0.4 * Math.max(0, Math.sin(t * 3 + k * 1.3)); }
  });
  // the flower: wilted, lifts when touched, bursts open
  const bl = bloom(t), fu = c.fl.userData as { top: THREE.Group; head: THREE.Group; petals: THREE.Group[]; stem: THREE.Group };
  fu.top.rotation.x = 1.1 * (1 - bl); fu.head.scale.setScalar(1 + 1.3 * Math.max(0, (bl - 0.25) / 0.75));
  fu.petals.forEach((p, k) => { p.children[0].rotation.x = -0.9 * (1 - bl) + 0.25 * bl * Math.sin(t * 2 + k); });
  // the bell swings on "berdentang"; the clock's hands
  const sw = t - T.berdentang; c.bell.rotation.z = sw > 0 && sw < 3 ? 0.5 * Math.exp(-sw / 1.1) * Math.sin(sw * 7) : 0;
  const mn = clockMin(t); c.minute.rotation.z = -(mn / 60) * Math.PI * 2; c.hour.rotation.z = -((11 + mn / 60) / 12) * Math.PI * 2;
  // the traffic light: one lamp lit
  const lit = ["top", "mid", "bot"].indexOf(lampOf(t)); c.lamps.forEach((m, i) => { (m.material as THREE.MeshStandardMaterial).emissiveIntensity = i === lit ? 2.4 : 0.02; });
  // the touched things: where they are, how much colour their own share gives
  const holdBall = t < T.lampu0 || (t >= T.bolaku && t < T.sendalku);
  c.ball.visible = holdBall; if (holdBall) { const l = handAt(h, "L"), r = handAt(h, "R"); c.ball.position.set((l[0] + r[0]) / 2, (l[1] + r[1]) / 2 + 0.05, (l[2] + r[2]) / 2); }
  c.faint.ball.value = FAINT * ez((t - touched.ball) / 0.6);
  const holdSandal = t >= T.sendalku && t < T.pisang1 - 0.3; c.sandal.visible = holdSandal;
  if (holdSandal) { const r = handAt(h, "R"); c.sandal.position.set(r[0], r[1] + 0.1, r[2]); c.sandal.rotation.set(0.9, hp.ry, 0); }
  c.faint.sandal.value = FAINT * ez((t - touched.sandal - 0.2) / 0.5);
  c.faint.banana.value = FAINT * ez((t - touched.banana) / 0.5);
  c.faint.leaf.value = FAINT * ez((t - T.kupegang - 0.3) / 0.5);
  c.card.visible = CARD_ON(t);
  // the trucks only from "Truk"; the hoses run from their reels to the men's hands; Pak Lurah's drops on "jatuh" and its water runs out in colour
  const trucksOn = t >= T.truk && t < T.nenek1; c.trucks.forEach((m) => (m.visible = trucksOn));
  (["w1", "w2", "lurah"] as Who[]).forEach((w, k) => {
    const hose = c.hoses[k], nz = c.nozzles[k]; hose.visible = nz.visible = trucksOn; if (!trucksOn) return;
    const a = c.folk[w], hand = handAt(a, "R"), d = w === "lurah" ? hoseDrop(t) : 0, ground: V3 = [hand[0] + 0.4, 0.15, hand[2] + 1.6];
    const end: V3 = [hand[0] + (ground[0] - hand[0]) * d, hand[1] + (ground[1] - hand[1]) * d, hand[2] + (ground[2] - hand[2]) * d];
    setRod(hose, REEL([3, 0, 2][k]), end); nz.position.set(end[0], end[1], end[2] + 0.25); nz.rotation.set(Math.PI / 2 - 0.2 - d * 1.2, 0, 0);
  });
  const water = t >= T.jatuh + 0.2 && t < T.nenek1, lh = c.nozzles[2].position;
  c.drops.forEach((m, k) => { m.visible = water; if (!water) return; const u = ((t - T.jatuh) * 1.6 + k / 40) % 1; m.position.set(lh.x + 0.3 * Math.sin(k * 2.3) * u, lh.y + 1.6 * u - 2.4 * u * u, lh.z + 0.4 + 2.6 * u); });
  c.puddle.visible = water; c.puddle.position.set(lh.x, 0.05, lh.z + 2.4); c.puddle.scale.setScalar(0.4 + 2.2 * ez((t - T.jatuh - 0.2) / 2.5));
};

const fx = (p: V3): V3 => [p[0] / 2, p[1] / 2, p[2] / 2];   // the hyperbole kit is in metres; a metre is 2 studs here (a person 1.7 m, 3.4 studs)
const RAINBOW = ["#ff3a3a", "#ff9a1a", "#ffd21a", "#3ad04a", "#1aa8ff", "#7a5cff", "#ff5ac8"];
const GREY_SKY = new THREE.Color("#c4c7cc"), SKY = new THREE.Color(P.sky), GREY_FOG = new THREE.Color("#d2d4d8"), FOG = new THREE.Color(P.fog);

/** petals of every colour thrown out of the flower when it bursts (drawn on twos), and the ring of colour on the ground at the wave's front */
const Petals: React.FC<{ t: number }> = ({ t }) => {
  const g = useMemo(() => { const root = new THREE.Group(); const ps = Array.from({ length: 46 }, (_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 4), new THREE.MeshBasicMaterial({ color: RAINBOW[k % 7] })); m.scale.set(1, 0.3, 1.8); root.add(m); return m; });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.985, 1, 160, 1), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }));   // thin: it is scaled by the wave radius
    const cols: number[] = []; const pos = ring.geometry.attributes.position; for (let i = 0; i < pos.count; i++) { const a = Math.atan2(pos.getY(i), pos.getX(i)), c = new THREE.Color().setHSL(((a / (Math.PI * 2)) * 3 + 1) % 1, 0.9, 0.55); cols.push(c.r, c.g, c.b); }
    ring.geometry.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3)); ring.rotation.x = -Math.PI / 2; root.add(ring); return { root, ps, ring }; }, []);
  const tt = Math.floor(t * 15) / 15, e = tt - T.meledak;
  g.ps.forEach((m, k) => { const on = e > 0 && e < 2.4; m.visible = on; if (!on) return; const a = k * 2.399, up = 0.3 + (k % 5) * 0.25, sp = 2.2 + (k % 7) * 0.5;
    m.position.set(FLOWER[0] + Math.cos(a) * sp * e, FLOWER[1] + up * 3 * e - 2.2 * e * e, FLOWER[2] + Math.sin(a) * sp * e); m.rotation.set(e * (3 + k % 4), e * 2 + k, 0); });
  const R = waveR(t), dy = WAVE_C[1], gr = R > dy ? Math.sqrt(R * R - dy * dy) : 0;
  g.ring.visible = gr > 2 && gr < 140 && t < LOOP_AT; g.ring.position.set(0, 0.12, 0); g.ring.scale.set(gr, gr, 1);
  return <primitive object={g.root} />;
};

const Stage: React.FC<{ t: number }> = ({ t }) => {
  const { camera, scene } = useThree();
  const world = useMemo(() => { const g = new THREE.Group(), town = buildTown(), cast = castTown(); greyAll(town); g.add(town, cast.g); return { g, cast }; }, []);
  animate(world.cast, t);
  world.g.updateMatrixWorld(true);
  const R = waveR(t); U.uR.value = R; U.uDrain.value = drain(t);
  const skyK = ez((R - 60) / 110) * (1 - drain(t));
  const cam = camAt(t);
  camera.position.set(...cam.pos); camera.lookAt(...cam.look);
  (camera as THREE.PerspectiveCamera).fov = cam.fov ?? 46; camera.updateProjectionMatrix();
  useLayoutEffect(() => { scene.fog = new THREE.Fog(P.fog, 170, 560); }, [scene]);
  (scene.fog as THREE.Fog | null)?.color.copy(GREY_FOG).lerp(FOG, skyK);
  const bg = GREY_SKY.clone().lerp(SKY, skyK);
  return (
    <>
      <color attach="background" args={[bg.r, bg.g, bg.b]} />
      <hemisphereLight args={[P.hemiSky, P.hemiGround, P.hemi]} />
      <directionalLight position={[-40, 60, 50]} color={P.sun} intensity={P.sunI} castShadow shadow-mapSize={[4096, 4096]} shadow-bias={-0.0005}
        shadow-camera-left={-80} shadow-camera-right={80} shadow-camera-top={80} shadow-camera-bottom={-80} shadow-camera-far={300} />
      <primitive object={world.g} />
      <Petals t={t} />
      <group scale={2}>
        <CubeDebris p={fx(FLOWER)} t={t} at={T.meledak} n={22} size={0.14} speed={5.5} colors={RAINBOW} />
      </group>
    </>
  );
};

// ---------- the words (B147): the hook claim on bricks at frame 0 (it leaves when said, back over the last 0.5 s: the loop), a few tags on bricks ----------
const HOOK: [string, boolean?][][] = [[["SEMUANYA"]], [["ABU-ABU", true]]];
const hookAlpha = (t: number) => (t < T.hookEnd - 0.3 ? 1 : t < T.hookEnd ? 1 - (t - (T.hookEnd - 0.3)) / 0.3 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.5) : 0);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / FPS, pt = t >= LOOP_AT ? Math.min(t, TOTAL) : t;
  return (
    <AbsoluteFill style={{ backgroundColor: "#c4c7cc" }}>
      <ThreeCanvas width={W} height={H} shadows camera={{ fov: 46, near: 0.1, far: 1000 }} gl={{ antialias: true }}>
        <Stage t={pt} />
      </ThreeCanvas>
      <BlockTitle rows={HOOK} t={t} alpha={hookAlpha(t)} />
      <BlockTag text="DRESS CODE: ABU" t={t} a={T.abuDress} b={T.aturan} size={84} />
      <BlockTag text="JANGAN DISENTUH!" t={t} a={T.sentuh} b={T.katanya} size={84} color="#e8322a" />
      <BlockTag text="KOTOR!" t={t} a={T.kotor1} b={T.akuCuci} size={110} color="#e8322a" />
      <BlockTag text="JAM 12 SIANG" t={t} a={T.jam0} b={T.satuKota0} size={96} />
      <BlockTag text="10 MENIT LAGI" t={t} a={T.sepuluh} b={T.selang0} size={96} />
      <BlockTag text="5 MENIT LAGI" t={t} a={T.lima} b={T.akuLari} size={96} color="#e8322a" />
      <BlockTag text="3..." t={t} a={T.tiga1} b={T.dua} size={130} />
      <BlockTag text="2..." t={t} a={T.dua} b={T.akuPegang} size={130} />
      <BlockCaptions words={READ} t={t >= LOOP_AT ? t - LOOP_AT : t} />
    </AbsoluteFill>
  );
};

