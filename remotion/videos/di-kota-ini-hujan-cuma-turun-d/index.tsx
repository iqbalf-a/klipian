/* Di kota ini, hujan cuma turun di atas orang yang bohong (look blocky, B146; the channel's calm pace and its world-rule story, profiles/blok-town.md
   rules 11 and 16): a lie brings a small rain cloud over the liar; the hero has never been rained on. Ninety dry days empty the reservoir, a lie on
   purpose gives one drop a head; twelve years of saved rain come down at once when the hero tells his first lie on top of the water tower, and fill the
   reservoir. Now every dry season the town stares at him, and his savings are spent. Fiction, no facts (B148).
   The clouds, their rain, the single drops and the puddles are drawn for this video (one instanced mesh each); the people keep their real shadows (no
   drawn shadows here). A shot about every 1.5 s, cut on the words (cast.ts); the hook and the tags on bricks (BlockTitle, BlockTag), the subtitles plain
   text (BlockCaptions); its own sound in sfx.ts (B147). The outro is the first shot again (the loop). */
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Avatar15 } from "../../src/blocky/r15.ts";
import { box, canvasTex, TONE } from "../../src/blocky/lowpoly.ts";
import type { CharacterDef } from "../../src/blocky/types.ts";
import { face, M, person, PS, STAND, walk, type V3 } from "../../src/blocky/kit.ts";
import { BASE } from "../../src/BlockyBase.tsx";
import type { CapWord } from "../../src/ricks3/captionLogic.ts";
import { Lightning, ScreenFlash, Sweat } from "../../src/ricks3/hyper.tsx";
import { BlockCaptions, BlockTag, BlockTitle } from "../../src/blocky/BlockText.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { buildTown } from "./world.ts";
import {
  LOOP_AT, PEOPLE, T, TANK, TOTAL, TOWER, WADUK, boardNum, BOARD, camAt, cloudsAt, dropOf, fishAt, FISH, level, phase, placeOf, stormDark,
  type Pose, type Who,
} from "./cast.ts";

export const story = storyJson as unknown as StoryT;
const FPS = 30, W = 1080, H = 1920, P = TONE;
const READ = WORDS as CapWord[];

// ---------- the cast (all drawn for this video; the hero is the channel's mascot, the only one with the "two block" hair, section 14 a; no woman, B124) ----------
const HERO_DEF: Partial<CharacterDef> = { ...BASE, hair: { style: "two block", color: BASE.hair.color } };
const DEFS: Record<Exclude<Who, "hero">, [number, string, Partial<CharacterDef>]> = {
  // Kakek: grey hair, a black peci, round glasses, a white koko shirt, a checked sarong
  kakek: [101, "smile", { skin: "#c48a62", hair: { style: "cepak", color: "#d8d8d8" }, accessories: [{ kind: "peci", color: "#1d1a1c" }, { kind: "kacamata", color: "#6b4a2b" }],
    outfit: { torso: { kind: "coat", color: "#fbfbf6", trim: "#c9a24a" }, sleeves: { color: "#fbfbf6" }, legs: { color: "#5a6f8a", shoes: "#6b4a2b" } } }],
  // Bang Dodi: long hair, a yellow-and-black striped tee, shorts
  dodi: [102, "laugh", { skin: "#b9805a", hair: { style: "gondrong", color: "#2a1a12" },
    outfit: { torso: { kind: "stripes", color: "#f2c230", color2: "#1d1a1c", bands: 4 }, sleeves: { color: "#f2c230", length: 0.35 }, legs: { color: "#2f6b4f", length: 0.45, shoes: "#f2f0ee" } } }],
  // Pak Camat: a khaki civil-service coat with gold trim, a centre parting, glasses
  camat: [103, "laugh", { skin: "#d9a07a", hair: { style: "belah tengah", color: "#1d1a1c" }, accessories: [{ kind: "kacamata", color: "#1d1a1c" }],
    outfit: { torso: { kind: "coat", color: "#b8a070", trim: "#f2c230" }, sleeves: { color: "#b8a070" }, legs: { color: "#6b5a3a", shoes: "#1d1a1c" } } }],
  // the guard: a navy uniform coat, a navy cap
  satpam: [104, "sleepy", { skin: "#a86f4c", hair: { style: "cepak", color: "#1d1a1c" }, accessories: [{ kind: "topi", color: "#1f2a4a" }],
    outfit: { torso: { kind: "coat", color: "#2b3a67", trim: "#c9c9d6" }, sleeves: { color: "#2b3a67" }, legs: { color: "#1f2a4a", shoes: "#1d1a1c" } } }],
  // the umbrella seller: a teal apron-coloured tee, a straw caping
  seller: [105, "laugh", { skin: "#c98f68", accessories: [{ kind: "caping", color: "#e6cf8f" }], outfit: { torso: { kind: "plain", color: "#2bb5a8" }, sleeves: { color: "#2bb5a8", length: 0.35 }, legs: { color: "#3a3a40", shoes: "#6b4a2b" } } }],
  k1: [106, "laugh", { hair: { style: "jambul", color: "#2a1a12" }, outfit: { torso: { kind: "plain", color: "#ff8fb1" }, sleeves: { color: "#ff8fb1", length: 0.35 }, legs: { color: "#2b3a67", length: 0.45, shoes: "#ffffff" } } }],
  k2: [107, "laugh", { hair: { style: "mangkok", color: "#1d1a1c" }, accessories: [{ kind: "topi", color: "#e8322a" }], outfit: { torso: { kind: "stripes", color: "#1d78d8", color2: "#ffffff", bands: 3 }, sleeves: { color: "#1d78d8", length: 0.35 }, legs: { color: "#c8b08a", length: 0.45, shoes: "#2c2c31" } } }],
  n1: [108, "wink", { hair: { style: "runcing", color: "#1d1a1c" }, outfit: { torso: { kind: "plaid", color: "#7a5cc8", color2: "#f4ead2" }, sleeves: { color: "#7a5cc8" }, legs: { color: "#3a3a40", shoes: "#2c2c31" } } }],
  n2: [109, "sad", { accessories: [{ kind: "kupluk", color: "#26a944" }], outfit: { torso: { kind: "plain", color: "#e8822a" }, sleeves: { color: "#e8822a", length: 0.35 }, legs: { color: "#2b3a67", shoes: "#6b4a2b" } } }],
  n3: [110, "smile", { hair: { style: "jambul", color: "#4a4a4a" }, accessories: [{ kind: "kacamata", color: "#c0392b" }], outfit: { torso: { kind: "varsity", color: "#c0392b", strip: "#ffffff", trim: "#1d1a1c" }, sleeves: { color: "#ffffff" }, legs: { color: "#5b5f68", shoes: "#1d1a1c" } } }],
  n4: [111, "smile", { hair: { style: "mangkok", color: "#6b4a2b" }, outfit: { torso: { kind: "stripes", color: "#ffffff", color2: "#26a944", bands: 5 }, sleeves: { color: "#ffffff" }, legs: { color: "#6b4a2b", shoes: "#2c2c31" } } }],
  n5: [112, "happy", { hair: { style: "runcing", color: "#2a1a12" }, accessories: [{ kind: "topi", color: "#2bb5a8" }], outfit: { torso: { kind: "plain", color: "#a7e0f0" }, sleeves: { color: "#a7e0f0", length: 0.35 }, legs: { color: "#c8b08a", shoes: "#f2f0ee" } } }],
  n6: [113, "smile", { hair: { style: "belah tengah", color: "#3a2416" }, outfit: { torso: { kind: "plaid", color: "#26a944", color2: "#1d1a1c" }, sleeves: { color: "#26a944", length: 0.35 }, legs: { color: "#2b3a67", shoes: "#6b4a2b" } } }],
  n7: [114, "smile", { accessories: [{ kind: "kupluk", color: "#e8322a" }], outfit: { torso: { kind: "varsity", color: "#1d1a1c", strip: "#f2c230", trim: "#f2c230" }, sleeves: { color: "#1d1a1c" }, legs: { color: "#5b5f68", shoes: "#ffffff" } } }],
  n8: [115, "smile", { hair: { style: "gondrong", color: "#4a2a1a" }, accessories: [{ kind: "kacamata", color: "#1d1a1c" }], outfit: { torso: { kind: "plain", color: "#c9b6f2" }, sleeves: { color: "#c9b6f2" }, legs: { color: "#2f6b4f", shoes: "#2c2c31" } } }],
  n9: [116, "smile", { hair: { style: "cepak", color: "#2a1a12" }, accessories: [{ kind: "caping", color: "#c79c4e" }], outfit: { torso: { kind: "stripes", color: "#ff9f80", color2: "#fbf6ea", bands: 3 }, sleeves: { color: "#ff9f80", length: 0.35 }, legs: { color: "#3a3a40", shoes: "#6b4a2b" } } }],
};

// ---------- the props ----------
const WATER = new THREE.MeshStandardMaterial({ color: "#3f8fd0", roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.88 });
const RAIN = new THREE.MeshBasicMaterial({ color: "#b8dcff", transparent: true, opacity: 0.75, depthWrite: false });
const DROP = new THREE.MeshStandardMaterial({ color: "#7cc4ff", roughness: 0.1, emissive: "#3a7ac0", emissiveIntensity: 0.3 });
const SPLASH = new THREE.MeshBasicMaterial({ color: "#d8eeff", transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide });
const PUDDLE = new THREE.MeshStandardMaterial({ color: "#5a86b8", roughness: 0.1, transparent: true, opacity: 0.8, polygonOffset: true, polygonOffsetFactor: -2 });
const CLOUD = new THREE.MeshStandardMaterial({ color: "#c8cfdc", roughness: 1, flatShading: true }), CLOUD_DARK = new THREE.MeshStandardMaterial({ color: "#3a3f4e", roughness: 1, flatShading: true });
const PUFFS: [number, number, number, number][] = [[0, 0, 0, 0.62], [-0.6, -0.08, 0.1, 0.48], [0.62, -0.1, -0.05, 0.5], [0.25, 0.28, 0.12, 0.45], [-0.3, 0.22, -0.2, 0.42], [0.05, -0.18, 0.45, 0.4], [0.0, -0.12, -0.45, 0.4]];
const cloudMesh = (mat: THREE.Material, puffs = PUFFS) => { const g = new THREE.Group(); puffs.forEach(([x, y, z, r]) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), mat); m.position.set(x, y, z); m.castShadow = false; g.add(m); }); return g; };
const STORM_PUFFS: [number, number, number, number][] = Array.from({ length: 26 }, (_, k) => { const a = k * 2.4, r = (k % 5) * 0.2; return [Math.cos(a) * r, ((k * 7) % 5) * 0.06 - 0.1, Math.sin(a) * r, 0.28 + ((k * 3) % 4) * 0.05]; });
const umbrellaHeld = (a: string, b: string) => {
  const g = new THREE.Group();
  for (let k = 0; k < 8; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(1.25, 0.55, 2, 1, true, (k / 8) * Math.PI * 2, Math.PI / 4), new THREE.MeshStandardMaterial({ color: k % 2 ? a : b, side: THREE.DoubleSide, flatShading: true })); c.position.y = 0.28; g.add(c); }
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 4), M("#2a2a2e")); tip.position.y = 0.58; g.add(tip);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 5), M("#3a3a40")); g.add(pole); g.userData.pole = pole;
  return g;
};
const bucketMesh = (c: string) => {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.46, 0.7, 14, 1, true), new THREE.MeshStandardMaterial({ color: c, side: THREE.DoubleSide })); b.position.y = 0.35; g.add(b);
  const bot = new THREE.Mesh(new THREE.CircleGeometry(0.46, 14), M(c)); bot.rotation.x = -Math.PI / 2; bot.position.y = 0.01; g.add(bot);
  const w = new THREE.Mesh(new THREE.CircleGeometry(0.54, 14), WATER); w.rotation.x = -Math.PI / 2; g.add(w); g.userData.water = w;
  return g;
};
const radio = () => { const g = new THREE.Group(); box(g, [0.18, 0.4, 0.1], [0, 0, 0], M("#26262b")); const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.3, 4), M("#26262b")); ant.position.set(0.05, 0.34, 0); g.add(ant); return g; };
const phone = () => { const g = new THREE.Group(); box(g, [0.14, 0.28, 0.04], [0, 0, 0], M("#1d1a1c")); return g; };
const kerupuk = () => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 12), new THREE.MeshStandardMaterial({ color: "#f6e7b8", flatShading: true, map: canvasTex(64, 64, (c) => { c.fillStyle = "#f6e7b8"; c.fillRect(0, 0, 64, 64); for (let k = 0; k < 30; k++) { c.fillStyle = k % 2 ? "#e8cf8a" : "#fff6d8"; c.beginPath(); c.arc((k * 37) % 64, (k * 23) % 64, 4, 0, 7); c.fill(); } }) })); m.rotation.x = Math.PI / 2; const g = new THREE.Group(); g.add(m); return g; };
const celengan = () => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 10), M("#c0573a")); b.scale.y = 0.9; g.add(b); box(g, [0.24, 0.04, 0.05], [0, 0.37, 0], M("#3a2018")); const n = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.14, 10), M("#c0573a")); n.position.y = 0.42; g.add(n); return g; };
const catfish = () => {
  const g = new THREE.Group(), skin = "#4a4f58";
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.9, 4, 10), M(skin)); body.rotation.x = Math.PI / 2; body.scale.set(1.15, 1, 0.8); g.add(body);
  box(g, [0.5, 0.2, 0.36], [0, -0.02, 0.6], M(skin));
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.36, 0.4), M("#3a3f48")); tail.position.set(0, 0, -0.75); g.add(tail);
  for (const s of [-1, 1]) {
    for (const k of [0, 1]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.6, 3), M("#2a2e34")); wh.position.set(s * (0.2 + k * 0.05), -0.04 - k * 0.06, 0.95); wh.rotation.set(Math.PI / 2 - 0.3 * k, 0, s * 0.7); g.add(wh); }
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 4), M("#ffffff")); eye.position.set(s * 0.18, 0.1, 0.68); g.add(eye);
    const fin = new THREE.Group(); fin.position.set(s * 0.24, -0.04, 0.35); g.add(fin); box(fin, [0.36, 0.03, 0.26], [s * 0.18, 0, 0], M("#3a3f48")); (g.userData.fins ??= []).push(fin);
  }
  return g;
};
const RAINBOW = ["#e8322a", "#f6a623", "#f2c230", "#26a944", "#1d78d8", "#3b3bb8", "#7a5cc8"];

const castTown = () => {
  const g = new THREE.Group();
  const add = (a: Avatar15) => { a.root.scale.setScalar(PS); a.root.rotation.order = "YXZ"; g.add(a.root); return a; };
  const hero = add(person(2, "smile", HERO_DEF));
  const folk = Object.fromEntries(PEOPLE.map((w) => { const d = DEFS[w as Exclude<Who, "hero">]; return [w, add(person(d[0], d[1], d[2]))]; })) as Record<Who, Avatar15>;
  const umbs: Partial<Record<Who, THREE.Group>> = { n1: umbrellaHeld("#1d78d8", "#ffffff"), n3: umbrellaHeld("#e8322a", "#f2c230"), camat: umbrellaHeld("#26a944", "#fbf6ea") };
  const buckets: Partial<Record<Who, THREE.Group>> = { n2: bucketMesh("#e8322a"), dodi: bucketMesh("#1d78d8") };
  const held = { radio: radio(), phoneN1: phone(), phoneDodi: phone(), kerupuk: kerupuk(), celengan: celengan() };
  [...Object.values(umbs), ...Object.values(buckets), ...Object.values(held)].forEach((o) => g.add(o!));
  const clouds = Array.from({ length: 18 }, () => { const c = cloudMesh(CLOUD); c.visible = false; g.add(c); return c; });
  const storm = cloudMesh(CLOUD_DARK, STORM_PUFFS); storm.visible = false; g.add(storm);
  const rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.04, 0.6, 0.04), RAIN, 3200); rain.frustumCulled = false; g.add(rain);
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.13, 8, 6), DROP, 40); drops.frustumCulled = false; g.add(drops);
  const splashes = new THREE.InstancedMesh(new THREE.RingGeometry(0.15, 0.24, 14), SPLASH, 40); splashes.frustumCulled = false; g.add(splashes);
  const puddles = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 20), PUDDLE, 20); puddles.frustumCulled = false; puddles.receiveShadow = true; g.add(puddles);
  const drips = new THREE.InstancedMesh(new THREE.SphereGeometry(0.06, 5, 4), DROP, 200); drips.frustumCulled = false; g.add(drips);
  const water = new THREE.Mesh(new THREE.PlaneGeometry(WADUK.x1 - WADUK.x0, WADUK.z1 - WADUK.z0), WATER); water.rotation.x = -Math.PI / 2; water.position.set((WADUK.x0 + WADUK.x1) / 2, 0, (WADUK.z0 + WADUK.z1) / 2); g.add(water);
  const fish = FISH.map(() => { const f = catfish(); g.add(f); return f; });
  const spillCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(TOWER[0] - TANK.r - 0.1, TANK.y1 - 0.2, TOWER[2]), new THREE.Vector3(TOWER[0] - TANK.r - 0.9, TANK.y0 - 2, TOWER[2]), new THREE.Vector3(TOWER[0] - TANK.r - 1.6, WADUK.floor - 0.2, TOWER[2])]);
  const spill = new THREE.Mesh(new THREE.TubeGeometry(spillCurve, 32, 0.55, 10), new THREE.MeshStandardMaterial({ color: "#9fd4ff", transparent: true, opacity: 0.7, emissive: "#4a90d0", emissiveIntensity: 0.25 })); g.add(spill);
  const foam = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.35, 6, 20), M("#f4fbff")); foam.rotation.x = Math.PI / 2; g.add(foam);
  const numCache = new Map<number, THREE.Material>();
  const numMat = (n: number) => { let m = numCache.get(n); if (!m) { m = new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (c) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, 256, 256); c.fillStyle = n >= 30 ? "#e8322a" : "#2b3a67"; c.font = "bold 170px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(String(n), 128, 140); }) }); numCache.set(n, m); } return m; };
  const num = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), numMat(0)); num.position.set(BOARD[0], BOARD[1] + 3.35, BOARD[2] + 0.12); g.add(num);
  const bow = new THREE.Group(); RAINBOW.forEach((c, k) => { const m = new THREE.Mesh(new THREE.TorusGeometry(30 - k * 0.9, 0.46, 6, 64, Math.PI), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false, fog: false })); bow.add(m); }); bow.position.set(-2, -4, -70); g.add(bow);
  return { g, hero, folk, umbs, buckets, held, clouds, storm, rain, drops, splashes, puddles, drips, water, fish, spill, foam, num, numMat, bow };
};
type Cast = ReturnType<typeof castTown>;

// ---------- poses ----------
const SIT = { "L.hipPitch": 88, "R.hipPitch": 88, "L.knee": 88, "R.knee": 88, rootY: -1.05, "L.shoulderPitch": 30, "R.shoulderPitch": 30, "L.elbow": 50, "R.elbow": 50 };
const poseOf = (p: Pose, t: number, i: number, walkPh?: number): Record<string, number> => {
  const sw = Math.sin(t * 1.3 + i);
  switch (p) {
    case "walk": return walk(walkPh ?? t * 7);
    case "stroll": return { ...walk(walkPh ?? t * 5, 0.75), headYaw: 14 * Math.sin(t * 0.9 + i), "L.shoulderRoll": 10, "R.shoulderRoll": 10 };
    case "sit": return { ...SIT, headYaw: 10 * sw };
    case "sleep": return { ...SIT, torsoPitch: 12, headPitch: 30 + 3 * Math.sin(t * 2), headRoll: 14, "L.shoulderPitch": 20, "R.shoulderPitch": 20, "L.elbow": 80, "R.elbow": 80 };
    case "sitphone": return { ...SIT, "R.shoulderPitch": 105, "R.elbow": 145, "R.shoulderRoll": -18, headRoll: 10 };
    case "phone": return { ...STAND, "R.shoulderPitch": 105, "R.elbow": 145, "R.shoulderRoll": -18, headRoll: 10, headYaw: 8 * sw };
    case "talk": return { ...STAND, "R.shoulderPitch": 45 + 20 * Math.sin(t * 5 + i), "R.elbow": 70, "L.shoulderPitch": 15 + 10 * Math.sin(t * 4 + i), "L.elbow": 40, headYaw: 8 * Math.sin(t * 3 + i) };
    case "shout": return { ...STAND, "R.shoulderPitch": 150 + 8 * Math.sin(t * 9 + i), "R.elbow": 10, "L.shoulderPitch": 30, "L.elbow": 60, headPitch: -12, torsoPitch: -4, rootY: 0.05 * Math.abs(Math.sin(t * 8 + i)) };
    case "point": return { ...STAND, "R.shoulderPitch": 88 + 6 * Math.sin(t * 9 + i), "R.elbow": 4, "R.shoulderRoll": -10, headPitch: -4 };
    case "laugh": return { ...STAND, torsoPitch: -10, headPitch: -16, "L.shoulderPitch": 30, "R.shoulderPitch": 30, "L.elbow": 95, "R.elbow": 95, "L.shoulderRoll": -26, "R.shoulderRoll": -26, rootY: 0.06 * Math.abs(Math.sin(t * 12 + i)) };
    case "cheer": return { ...STAND, "L.shoulderPitch": 150, "R.shoulderPitch": 150, "L.elbow": 15, "R.elbow": 15, "L.shoulderRoll": 10 + 15 * Math.sin(t * 6 + i), "R.shoulderRoll": 10 - 15 * Math.sin(t * 6 + i), rootY: 0.18 * Math.abs(Math.sin(t * 6 + i)) };
    case "lookup": return { ...STAND, headPitch: -30 + 4 * sw, headYaw: 10 * Math.sin(t * 0.7 + i) };
    case "umbrella": return { ...STAND, "R.shoulderPitch": 72, "R.elbow": 78, "R.shoulderRoll": -12, headYaw: 8 * sw };
    case "bucket": return { ...(walkPh !== undefined ? walk(walkPh, 0.6) : STAND), "L.shoulderPitch": 165, "R.shoulderPitch": 165, "L.elbow": 38, "R.elbow": 38, "L.shoulderRoll": 22, "R.shoulderRoll": 22 };
    case "fanning": return { ...STAND, "R.shoulderPitch": 80 + 18 * Math.sin(t * 14 + i), "R.elbow": 118, "R.shoulderRoll": -30, "L.shoulderRoll": 16, headPitch: -6, headRoll: 6 * sw };
    case "hold2": return { ...STAND, "L.shoulderPitch": 52, "R.shoulderPitch": 52, "L.elbow": 72, "R.elbow": 72, "L.shoulderRoll": -16, "R.shoulderRoll": -16, rootY: 0.03 * Math.sin(t * 8) };
    case "offer": return { ...STAND, "R.shoulderPitch": 82, "R.elbow": 12, "L.shoulderPitch": 20, "L.elbow": 90, "L.shoulderRoll": -20, torsoPitch: -6, headPitch: -8 };
    case "climb": { const s = Math.sin(t * 8); return { ...STAND, "L.shoulderPitch": 150 + 18 * s, "R.shoulderPitch": 150 - 18 * s, "L.elbow": 40, "R.elbow": 40, "L.hipPitch": 35 + 28 * s, "R.hipPitch": 35 - 28 * s, "L.knee": 45 + 30 * s, "R.knee": 45 - 30 * s, headPitch: -10 }; }
    case "tremble": { const j = Math.sin(t * 55); return { ...STAND, "L.shoulderPitch": 48, "R.shoulderPitch": 48, "L.elbow": 40, "R.elbow": 40, "L.knee": 18 + 6 * j, "R.knee": 18 - 6 * j, "L.hipPitch": 10, "R.hipPitch": 10, rootY: -0.08 + 0.02 * j, headPitch: 6, headRoll: 3 * j }; }
    case "dance": { const s = Math.sin(t * 7 + i); return { ...STAND, "L.shoulderPitch": 100 + 45 * s, "R.shoulderPitch": 100 - 45 * s, "L.elbow": 90, "R.elbow": 90, "L.shoulderRoll": 20, "R.shoulderRoll": 20, "L.knee": 20 + 15 * s, "R.knee": 20 - 15 * s, rootY: 0.1 * Math.abs(s), headRoll: 10 * s, headYaw: 12 * Math.sin(t * 3.5 + i) }; }
    case "wave": return { ...STAND, "R.shoulderPitch": 150, "R.elbow": 30, "R.shoulderRoll": 20 + 18 * Math.sin(t * 9 + i) };
    case "shrug": return { ...STAND, "L.shoulderRoll": 36, "R.shoulderRoll": 36, "L.elbow": 92, "R.elbow": 92, "L.shoulderPitch": 22, "R.shoulderPitch": 22, headRoll: 12 * Math.sin(t * 0.8 + i) };
    case "nervous": { const j = Math.sin(t * 24 + i); return { ...STAND, "L.shoulderPitch": 42, "R.shoulderPitch": 42, "L.elbow": 118 + 4 * j, "R.elbow": 118 - 4 * j, "L.shoulderRoll": -22, "R.shoulderRoll": -22, headPitch: 4, headYaw: 10 * Math.sin(t * 2 + i) }; }
    default: return { ...STAND, headYaw: 10 * sw };
  }
};
const v = new THREE.Vector3(), mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), FLAT = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
const handAt = (a: Avatar15, s: "L" | "R"): V3 => { a.handAnchor(s).getWorldPosition(v); return [v.x, v.y, v.z]; };
const rnd = (a: number, b: number) => { const h = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return h - Math.floor(h); };
const ALL: Who[] = ["hero", ...PEOPLE];
const avatar = (c: Cast, w: Who) => (w === "hero" ? c.hero : c.folk[w]);

const animate = (c: Cast, t: number) => {
  // the people
  ALL.forEach((w, i) => {
    const a = avatar(c, w), pl = placeOf(w, t);
    a.root.visible = pl.visible; if (!pl.visible) return;
    a.root.position.set(...pl.p); a.root.rotation.set(0, pl.ry, 0);
    a.setPose(poseOf(pl.pose, t, i, pl.walk)); face(a, pl.face);
  });
  ALL.forEach((w) => avatar(c, w).root.updateMatrixWorld(true));
  // the umbrellas over the heads, their poles down to the right hand; the buckets on the heads, filling
  (Object.keys(c.umbs) as Who[]).forEach((w) => { const u = c.umbs[w]!, pl = placeOf(w, t); u.visible = pl.visible && !!pl.umb; if (!u.visible) return;
    u.position.set(pl.p[0], pl.p[1] + 4.1, pl.p[2]); const h = handAt(avatar(c, w), "R"), pole = u.userData.pole as THREE.Mesh, top = new THREE.Vector3(...u.position.toArray() as V3), hand = new THREE.Vector3(...h);
    const d = top.clone().sub(hand); pole.position.copy(hand.clone().add(top).multiplyScalar(0.5).sub(top)); pole.scale.set(1, d.length(), 1); pole.quaternion.setFromUnitVectors(UP, d.normalize()); });
  const cl = cloudsAt(t);
  (Object.keys(c.buckets) as Who[]).forEach((w) => { const b = c.buckets[w]!, pl = placeOf(w, t); b.visible = pl.visible && !!pl.bucket; if (!b.visible) return;
    const l = handAt(avatar(c, w), "L"), r = handAt(avatar(c, w), "R"); b.position.set((l[0] + r[0]) / 2, Math.max(l[1], r[1]) - 0.15, (l[2] + r[2]) / 2); b.rotation.y = pl.ry;
    const raining = cl.some((x) => x.id === w && x.rate > 0); (b.userData.water as THREE.Mesh).position.y = raining ? 0.25 + 0.42 * Math.min(1, ((t * 0.37) % 1.4)) : 0.2; });
  // the things in hands
  const place1 = (o: THREE.Object3D, w: Who, kind: string, side: "L" | "R" | "both", dy = 0) => { const pl = placeOf(w, t); const on = pl.visible && pl.held === kind; o.visible = on; if (!on) return;
    const a = avatar(c, w), h = side === "both" ? (() => { const l = handAt(a, "L"), r = handAt(a, "R"); return [(l[0] + r[0]) / 2, (l[1] + r[1]) / 2, (l[2] + r[2]) / 2] as V3; })() : handAt(a, side); o.position.set(h[0], h[1] + dy, h[2]); o.rotation.y = pl.ry; };
  place1(c.held.radio, "satpam", "radio", "R", 0.1); place1(c.held.phoneN1, "n1", "phone", "L", 0.1); place1(c.held.phoneDodi, "dodi", "phone", "R", 0.1);
  if (placeOf("n1", t).held === "phone") { const pl = placeOf("n1", t), a = c.folk.n1, h = handAt(a, "L"); c.held.phoneN1.visible = pl.visible; c.held.phoneN1.position.set(h[0], h[1] + 0.1, h[2]); }
  place1(c.held.kerupuk, "k1", "kerupuk", "R", 0.25); place1(c.held.celengan, "kakek", "celengan", "both", 0.15);
  if (c.held.celengan.visible && t >= T.dia && t < T.terus0) c.held.celengan.rotation.z = 0.25 * Math.sin(t * 22);
  // the clouds and their rain, the single drops and their splashes, the puddles
  let ci = 0, ri = 0, di = 0, pi = 0;
  c.clouds.forEach((m) => (m.visible = false)); c.storm.visible = false;
  for (const k of cl) {
    const big = k.id === "storm", m = big ? c.storm : c.clouds[ci++]; if (!m) continue;
    m.visible = true; m.position.set(...k.p); m.scale.set(k.r * k.grow * (big ? 1 : 1.25), k.r * k.grow * (big ? 0.5 : 0.9), k.r * k.grow * (big ? 1 : 1.25)); m.rotation.y = t * 0.15 + rnd(ci, 3);
    if (!big) m.position.y += 0.06 * Math.sin(t * 2 + ci);
    if (k.rate > 0) {
      const R = k.r * (big ? 0.62 : 0.8) * k.grow, top = k.p[1] - (big ? 2 : 0.3), Hh = Math.max(0.5, top - k.floor), n = Math.min(big ? 2600 : 140, Math.round(k.rate * Math.PI * R * R * 10));
      for (let s = 0; s < n && ri < 3200; s++) {
        const a = rnd(s, k.r * 13 + ci) * Math.PI * 2, rr = Math.sqrt(rnd(s + 7, ci + 3)) * R, y = top - ((t * (big ? 26 : 16) + rnd(s, 99) * Hh) % Hh);
        mtx.compose(v.set(k.p[0] + Math.cos(a) * rr, y, k.p[2] + Math.sin(a) * rr), q.identity(), sc.set(1, big ? 1.6 : 1, 1)); c.rain.setMatrixAt(ri++, mtx);
      }
      if (k.puddle && pi < 20) { const r = Math.min(k.r * 0.95, 0.5 + (t - k.t0) * 0.5) * k.grow; mtx.compose(v.set(k.p[0], k.floor + 0.03, k.p[2]), FLAT, sc.set(r, r, 1)); c.puddles.setMatrixAt(pi++, mtx); }
    } else {
      const d = dropOf(k, t);
      if (d && di < 40) { if (d.splash <= 0) { mtx.compose(v.set(...d.p), q.identity(), sc.set(1, 1.5, 1)); c.drops.setMatrixAt(di, mtx); mtx.compose(v.set(0, -99, 0), q.identity(), sc.set(0, 0, 0)); c.splashes.setMatrixAt(di++, mtx); }
        else { const s = 1 + d.splash * 3; mtx.compose(v.set(0, -99, 0), q.identity(), sc.set(0, 0, 0)); c.drops.setMatrixAt(di, mtx); mtx.compose(v.set(d.p[0], d.p[1] + 0.05, d.p[2]), FLAT, sc.set(s, s, 1)); c.splashes.setMatrixAt(di++, mtx); } }
    }
  }
  c.rain.count = ri; c.drops.count = di; c.splashes.count = di; c.puddles.count = pi;
  [c.rain, c.drops, c.splashes, c.puddles].forEach((x) => (x.instanceMatrix.needsUpdate = true));
  SPLASH.opacity = 0.8;
  // the wet ones drip
  let wi = 0;
  ALL.forEach((w, i) => { const pl = placeOf(w, t); if (!pl.visible || !pl.wet) return; for (let s = 0; s < 6 && wi < 200; s++) { const u = ((t * 1.6 + rnd(s, i)) % 1), a = rnd(s + 3, i) * 6.28, r = 0.35 + rnd(s, i + 9) * 0.3;
    mtx.compose(v.set(pl.p[0] + Math.cos(a) * r, pl.p[1] + 3.2 - u * 3.1, pl.p[2] + Math.sin(a) * r), q.identity(), sc.set(1, 1.6, 1)); c.drips.setMatrixAt(wi++, mtx); } });
  c.drips.count = wi; c.drips.instanceMatrix.needsUpdate = true;
  // the reservoir's water, the catfish, the spill from the tower
  const lv = level(t); c.water.visible = lv > WADUK.floor + 0.05; c.water.position.y = lv;
  c.fish.forEach((f, i) => { const s = fishAt(i, t); f.visible = s.visible; if (!s.visible) return; f.position.set(...s.p); f.rotation.set(s.tilt, s.ry, 0.15 * Math.sin(t * 3 + i));
    (f.userData.fins as THREE.Group[]).forEach((fin, k) => (fin.rotation.z = (k ? -1 : 1) * (0.2 + 0.7 * s.flap * (0.5 + 0.5 * Math.sin(t * 26 + i))))); });
  const spillOn = t >= T.tumpah - 0.3 && t < T.waduk3 + 1.2; c.spill.visible = c.foam.visible = spillOn;
  if (spillOn) { c.spill.scale.set(1 + 0.08 * Math.sin(t * 20), 1, 1 + 0.08 * Math.sin(t * 17)); c.foam.position.set(TOWER[0] - TANK.r - 1.6, lv + 0.1, TOWER[2]); c.foam.scale.setScalar(1 + 0.15 * Math.sin(t * 13)); }
  // the board's number, the rainbow
  c.num.material = c.numMat(boardNum(t));
  const bowA = t >= T.waduk3 && t < T.sekarang ? Math.min(1, (t - T.waduk3) / 1.2) * 0.75 : 0;
  c.bow.visible = bowA > 0; c.bow.children.forEach((m) => (((m as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = bowA));
};

// ---------- the light per phase (DESIGN.md 14 m, B154: a storm darkens the sky, not the people) ----------
const DAY_BG = new THREE.Color(P.sky), DRY_BG = new THREE.Color("#f2e2b0"), STORM_BG = new THREE.Color("#2c3242");
const Stage: React.FC<{ t: number }> = ({ t }) => {
  const { camera, scene } = useThree();
  const world = useMemo(() => { const g = new THREE.Group(), cast = castTown(), town = buildTown(); g.add(town.g, cast.g); return { g, cast, flags: town.flags }; }, []);
  animate(world.cast, t);
  world.flags.forEach((f, k) => { f.rotation.z = 0.08 * Math.sin(t * 2.2 + k); f.rotation.x = 0.12 * Math.sin(t * 1.7 + k * 1.3); });
  world.g.updateMatrixWorld(true);
  const cam = camAt(t);
  camera.position.set(...cam.pos); camera.lookAt(...cam.look);
  (camera as THREE.PerspectiveCamera).fov = cam.fov ?? 46; camera.updateProjectionMatrix();
  const ph = phase(t), sd = stormDark(t), flash = (t >= T.petir && t < T.petir + 0.25) || (t >= T.dua1 - 0.3 && t < T.dua1 - 0.1) ? 1 : 0;
  const bg = (ph === "dry" ? DRY_BG.clone() : DAY_BG.clone()).lerp(STORM_BG, sd);
  useLayoutEffect(() => { scene.fog = new THREE.Fog(P.fog, 170, 560); }, [scene]);
  const fog = scene.fog as THREE.Fog | null;
  if (fog) { fog.color.copy(ph === "dry" ? new THREE.Color("#f4e8c4") : new THREE.Color(P.fog)).lerp(STORM_BG, sd); fog.near = ph === "dry" ? 120 : 170; fog.far = ph === "dry" ? 420 : 560 - 200 * sd; }
  const hemi = (ph === "dry" ? P.hemi + 0.2 : P.hemi) * (1 - 0.55 * sd) + 0.5 * flash;   // B154: stays over 0.5 in the storm
  const sunCol = ph === "dry" ? "#fff0c0" : P.sun, sunI = (ph === "dry" ? P.sunI + 0.6 : P.sunI) * (1 - 0.8 * sd);
  return (
    <>
      <color attach="background" args={[bg.r, bg.g, bg.b]} />
      <hemisphereLight args={[ph === "dry" ? "#fff4d8" : P.hemiSky, P.hemiGround, hemi]} />
      <directionalLight position={[-55, 60, 25]} color={sunCol} intensity={sunI} castShadow shadow-mapSize={[4096, 4096]} shadow-bias={-0.0005}
        shadow-camera-left={-70} shadow-camera-right={70} shadow-camera-top={70} shadow-camera-bottom={-70} shadow-camera-far={300} />
      {sd > 0.3 && <pointLight position={[TOWER[0], 24, TOWER[2] + 6]} color="#b8d4ff" intensity={40 * sd} distance={30} decay={1.4} />}
      <pointLight position={[18, 4.2, 21.5]} color="#fff2d8" intensity={22} distance={9} decay={1.4} />
      {ph === "dry" && <pointLight position={[-1, 1.0, -18]} color="#ffe2a8" intensity={18} distance={16} decay={1.4} />}
      <primitive object={world.g} />
      <group scale={2}>
        {ALL.map((w) => { const pl = placeOf(w, t); return pl.visible && pl.sweat ? <Sweat key={w} p={[pl.p[0] / 2, (pl.p[1] + 3.3) / 2, pl.p[2] / 2]} t={t} from={0} to={TOTAL} n={3} size={0.11} /> : null; })}
        {FISH.map((_, i) => { const s = fishAt(i, t); return s.visible && phase(t) === "dry" && t >= T.lele0 ? <Sweat key={`f${i}`} p={[s.p[0] / 2, (s.p[1] + 0.5) / 2, s.p[2] / 2]} t={t} from={0} to={TOTAL} n={2} size={0.07} /> : null; })}
        <Lightning a={[9 / 2, 33 / 2, -28 / 2]} b={[4 / 2, (WADUK.floor + 0.1) / 2, -30 / 2]} t={t} from={T.petir} to={T.petir + 0.5} w={0.22} branches={4} />
        <Lightning a={[18 / 2, 33 / 2, -20 / 2]} b={[22 / 2, 0.1, -30 / 2]} t={t} from={T.dua1 - 0.3} to={T.dua1 + 0.1} w={0.18} branches={3} />
      </group>
    </>
  );
};

// ---------- the words (B147): the hook claim on bricks at frame 0 (it leaves when said, back over the last 0.5 s: the loop), a few tags on bricks ----------
const HOOK: [string, boolean?][][] = [[["HUJAN CUMA BUAT"]], [["PEMBOHONG", true]]];
const hookAlpha = (t: number) => (t < T.hookEnd - 0.3 ? 1 : t < T.hookEnd ? 1 - (t - (T.hookEnd - 0.3)) / 0.3 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.5) : 0);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / FPS, pt = t >= LOOP_AT ? Math.min(t, TOTAL) : t;
  return (
    <AbsoluteFill style={{ backgroundColor: "#3faeee" }}>
      <ThreeCanvas width={W} height={H} shadows camera={{ fov: 46, near: 0.1, far: 1200 }} gl={{ antialias: true }}>
        <Stage t={pt} />
      </ThreeCanvas>
      <ScreenFlash t={t} at={T.petir} dur={0.3} color="#eef4ff" peak={0.75} />
      <BlockTitle rows={HOOK} t={t} alpha={hookAlpha(t)} />
      <BlockTag text="GERIMIS" t={t} a={T.posnya} b={T.bang0} size={110} color="#1d78d8" />
      <BlockTag text="HUJAN DERAS" t={t} a={T.kamarnya} b={T.toko} size={96} color="#1d78d8" />
      <BlockTag text="KEMARAU" t={t} a={T.kemarau0} b={T.soalnya} size={120} color="#e8822a" />
      <BlockTag text="SI KERUPUK" t={t} a={T.anak + 0.4} b={T.bang1} size={104} />
      <BlockTag text="BOHONG BARENG!" t={t} a={T.ayo} b={T.semua} size={88} color="#e8322a" />
      <BlockTag text="SETETES DOANG" t={t} a={T.gerimis1} b={T.terus1} size={88} color="#1d78d8" />
      <BlockTag text="12 TAHUN JUJUR" t={t} a={T.dua0} b={T.berarti} size={88} />
      <BlockTag text="BOHONG PERTAMA" t={t} a={T.aku3} b={T.langit1 - 0.5} size={84} color="#e8322a" />
      <BlockTag text="BYURRR!" t={t} a={T.dua1} b={T.sekaligus} size={130} color="#1d78d8" />
      <BlockTag text="TABUNGAN HABIS" t={t} a={T.habis} b={LOOP_AT} top={1120} size={88} color="#e8322a" />
      <BlockCaptions words={READ} t={t >= LOOP_AT ? t - LOOP_AT : t} />
    </AbsoluteFill>
  );
};
