/* Di kota ini setiap langkah ninggalin jejak kaki yang menyala, warnanya ikut perasaanmu; punyaku bening (look blocky, B146; the channel's calmer pace,
   profiles/blok-town.md rule 11). A kampung lane at night: every step leaves a glowing print in the walker's feeling (pink hearts in love, red and smoking
   when angry, blue in a straight line when calm), the hero's are clear. The power goes, only the prints glow; "Maling!": the panic turns every new print
   purple and thousands pile up on the lane; only the hero leaves nothing, so he slips up behind the thief; for the first time he is annoyed and his whole
   trail bursts into every colour, bright as the sun; the thief, dazzled, trips and the hansip catches him; the hero walks home, clear again.
   The anime hyperbole is a new set for the channel (DESIGN.md 14 c): floating hearts, an anger mark, sweat drops and breath puffs, question marks over the
   lost kids, gloom lines over the stunned teaser, a cel aura in every colour, rays of light, colour rings sweeping the lane, the transformer's burst, a dust
   cloud on the trip, an impact frame and focus lines; two hit-stops. Its own sound (sfx.ts, B147); the outro is the first shot again (the loop). */
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Avatar15 } from "../../src/blocky/r15.ts";
import { box, canvasTex } from "../../src/blocky/lowpoly.ts";
import type { CharacterDef } from "../../src/blocky/types.ts";
import { blend, face, label, M, PS, seg, STAND, walk } from "../../src/blocky/kit.ts";
import { person } from "../../src/blocky/kit.ts";
import { BASE } from "../../src/BlockyBase.tsx";
import { Burst, DustCloud, ImpactFrame, SpeedLines, Trail } from "../../src/ricks3/hyper.tsx";
import type { CapWord } from "../../src/ricks3/captionLogic.ts";
import { BlockCaptions, BlockTag, BlockTitle } from "../../src/blocky/BlockText.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { buildKampung, LAMP_HEAD, WINDOW, type Kampung } from "./world.ts";
import {
  AYU, CALM, COL, HERO_STOP, LAMPS, LOOP_AT, PEOPLE, POLE, POS, PRINTS, SCORCH, T, THIEF_STOP, WAVES, camAt, cl, ez, glare, held, heroShow, lampOn, moonOn, placeOf,
  type Print, type V3, type Who,
} from "./cast.ts";

export const story = storyJson as unknown as StoryT;
const FPS = 30, W = 1080, H = 1920;
/** the subtitles: the voice's words, a split "apa -apa" joined */
const READ = (WORDS as CapWord[]).reduce<CapWord[]>((acc, w) => {
  if (w.w.startsWith("-") && acc.length) { const p = acc[acc.length - 1]; acc[acc.length - 1] = { ...p, w: p.w + w.w, b: w.b }; return acc; }
  acc.push({ ...w }); return acc;
}, []);

// ---------- the cast (drawn for this video; the hero is the channel's mascot, the only "two block" hair, section 14 a) ----------
const HERO_DEF: Partial<CharacterDef> = { ...BASE, hair: { style: "two block", color: BASE.hair.color } };
type Folk = Exclude<Who, "hero" | "cat">;
const DEFS: Record<Folk, [number, string, Partial<CharacterDef>]> = {
  // Bang Jefri in love: a cream shirt with pink stripes, a neat side part
  jefri: [31, "happy", { skin: "#e8b48c", hair: { style: "belah tengah", color: "#2a1a10" }, outfit: { torso: { kind: "stripes", color: "#fff4e0", color2: "#ff8fb1", bands: 4 }, sleeves: { color: "#fff4e0", length: 0.35 }, legs: { color: "#2b3a67", shoes: "#f2f0ee" } } }],
  // Mang Dadang the grumbler: a peci, a brown sleeveless vest over a white singlet
  dadang: [33, "angry", { skin: "#a86f4c", hair: { style: "cepak", color: "#3a3a40" }, accessories: [{ kind: "peci", color: "#3a2a1a" }], outfit: { torso: { kind: "coat", color: "#8a5a30", trim: "#f2c230" }, sleeves: { color: "#ffffff", length: 0.2 }, legs: { color: "#3a3a40", shoes: "#6b4a2b" } } }],
  // Pak Kosim the hansip: the olive uniform, its cap
  kosim: [35, "sleepy", { skin: "#c98f68", hair: { style: "cepak", color: "#9a9aa0" }, accessories: [{ kind: "topi", color: "#4a5a2a" }], outfit: { torso: { kind: "coat", color: "#5b6b32", trim: "#e8c84a" }, sleeves: { color: "#5b6b32" }, legs: { color: "#4a5a2a", shoes: "#1d1a1c" } } }],
  // Bang Rendi the teaser: a lime tee, a bowl cut
  rendi: [37, "laugh", { skin: "#d9a07a", hair: { style: "mangkok", color: "#1d1a1c" }, outfit: { torso: { kind: "plain", color: "#9be03a" }, sleeves: { color: "#9be03a", length: 0.35 }, legs: { color: "#5b5f68", shoes: "#e8322a" } } }],
  // the thief: the striped jumper, a black beanie
  maling: [39, "grimace", { skin: "#b9805a", hair: { style: "runcing", color: "#1d1a1c" }, accessories: [{ kind: "kupluk", color: "#1d1a1c" }], outfit: { torso: { kind: "stripes", color: "#1d1a1c", color2: "#f2f0ee", bands: 6 }, sleeves: { color: "#1d1a1c" }, legs: { color: "#1d1a1c", shoes: "#3a3a40" } } }],
  k1: [41, "happy", { outfit: { torso: { kind: "plain", color: "#f6a623" }, sleeves: { color: "#f6a623", length: 0.3 }, legs: { color: "#1d78d8", shoes: "#ffffff" } } }],
  k2: [43, "laugh", { hair: { style: "mangkok", color: "#5a321c" }, outfit: { torso: { kind: "plain", color: "#2bb5a8" }, sleeves: { color: "#2bb5a8", length: 0.3 }, legs: { color: "#e8322a", shoes: "#ffffff" } } }],
  k3: [45, "smile", { hair: { style: "runcing", color: "#1d1a1c" }, outfit: { torso: { kind: "stripes", color: "#f2c230", color2: "#1d78d8", bands: 3 }, sleeves: { color: "#f2c230", length: 0.3 }, legs: { color: "#3a3a40", shoes: "#ffffff" } } }],
  c1: [47, "smile", { outfit: { torso: { kind: "plain", color: "#7a5cc8" }, sleeves: { color: "#7a5cc8" }, legs: { color: "#c8b08a", shoes: "#2c2c31" } } }],
  c2: [49, "happy", { accessories: [{ kind: "caping", color: "#d9b46a" }], outfit: { torso: { kind: "plaid", color: "#1d78d8", color2: "#ffffff" }, sleeves: { color: "#1d78d8", length: 0.35 }, legs: { color: "#3a3a40", shoes: "#2c2c31" } } }],
  c3: [51, "smile", { accessories: [{ kind: "kacamata", color: "#c84a2a" }], outfit: { torso: { kind: "plain", color: "#ffffff" }, sleeves: { color: "#ffffff", length: 0.35 }, legs: { color: "#6b4a2b", shoes: "#2c2c31" } } }],
  c4: [53, "happy", { hair: { style: "gondrong", color: "#3a2a1a" }, outfit: { torso: { kind: "stripes", color: "#e8322a", color2: "#ffffff", bands: 2 }, sleeves: { color: "#e8322a" }, legs: { color: "#2f6b4f", shoes: "#2c2c31" } } }],
};
const KIDS: Who[] = ["k1", "k2", "k3"];
const AYU_DEF: Partial<CharacterDef> = { skin: "#f0c8a0", hair: { style: "gondrong", color: "#1d1a1c" }, outfit: { torso: { kind: "plain", color: "#ff5fb8" }, sleeves: { color: "#ff5fb8" }, legs: { color: "#7a5cc8", shoes: "#ffffff" } } };

/** the cat: an orange block body, a head with ears, a tail up */
const cat = () => {
  const g = new THREE.Group();
  box(g, [0.5, 0.45, 1.0], [0, 0.55, 0], M("#f28a1c")); box(g, [0.5, 0.45, 0.45], [0, 0.85, 0.6], M("#f28a1c"));
  for (const s of [-1, 1]) box(g, [0.12, 0.18, 0.1], [s * 0.15, 1.15, 0.6], M("#c86a10"));
  for (const [x, z] of [[-0.16, -0.35], [0.16, -0.35], [-0.16, 0.35], [0.16, 0.35]]) box(g, [0.12, 0.35, 0.12], [x, 0.17, z], M("#f6a623"));
  const tail = new THREE.Group(); tail.position.set(0, 0.7, -0.5); g.add(tail); box(tail, [0.1, 0.8, 0.1], [0, 0.4, 0], M("#c86a10")); g.userData.tail = tail;
  return g;
};

const castKampung = () => {
  const g = new THREE.Group();
  const add = (a: Avatar15, s = PS) => { a.root.scale.setScalar(s); a.root.rotation.order = "YXZ"; g.add(a.root); return a; };
  const hero = add(person(2, "smile", HERO_DEF));
  const folk = Object.fromEntries(PEOPLE.map((w) => [w, add(person(DEFS[w as Folk][0], DEFS[w as Folk][1], DEFS[w as Folk][2]), KIDS.includes(w) ? PS * 0.66 : PS)])) as Record<Folk, Avatar15>;
  const sack = new THREE.Group(); box(sack, [1.7, 2.0, 1.3], [0, 4.1, -1.2], M("#b08a5a")); folk.maling.root.add(sack);
  const ayu = add(person(55, "happy", AYU_DEF)); ayu.root.position.set(AYU[0] - 2.4, 0.3, AYU[2] + 0.6);
  const kitty = cat(); g.add(kitty);
  return { g, hero, folk, ayu, kitty };
};
type Cast = ReturnType<typeof castKampung>;

// ---------- poses ----------
const sprint = (ph: number, k = 1) => {
  const s = Math.sin(ph), c = Math.cos(ph);
  return { torsoPitch: 20 * k, headPitch: -10 * k, "L.shoulderPitch": 70 * s * k, "R.shoulderPitch": -70 * s * k, "L.elbow": 95, "R.elbow": 95,
    "L.hipPitch": -55 * s * k + 10, "R.hipPitch": 55 * s * k + 10, "L.knee": 15 + Math.max(0, -c) * 85 * k, "R.knee": 15 + Math.max(0, c) * 85 * k, rootY: Math.abs(c) * 0.3 * k };
};
/** panic: running with both arms up, flailing */
const PANIC = (ph: number) => ({ ...sprint(ph, 0.9), "L.shoulderPitch": 160 + 20 * Math.sin(ph * 1.3), "R.shoulderPitch": 150 - 20 * Math.sin(ph * 1.1), "L.elbow": 20, "R.elbow": 20, torsoPitch: 6 });
/** the cartoon sneak: tiptoe, knees bent high, hands up like paws */
const SNEAK = (ph: number) => { const s = Math.sin(ph); return { torsoPitch: 18, headPitch: -12, "L.shoulderPitch": 70, "R.shoulderPitch": 70, "L.elbow": 100, "R.elbow": 100, "L.hipPitch": 45 + 30 * s, "R.hipPitch": 45 - 30 * s, "L.knee": 60 + 30 * Math.max(0, s), "R.knee": 60 + 30 * Math.max(0, -s), rootY: -0.5 + 0.15 * Math.abs(s) }; };
/** a kid bent over the ground, looking for prints */
const SEEK = (ph: number) => ({ ...walk(ph, 0.6), torsoPitch: 45, headPitch: 20, "L.shoulderPitch": 20, "R.shoulderPitch": 20, "L.elbow": 40, "R.elbow": 40 });
const LAUGH = (t: number, i: number) => ({ torsoPitch: 20 + 8 * Math.sin(t * 14 + i), "L.shoulderPitch": 30, "L.elbow": 100, "L.shoulderRoll": 20, "R.shoulderPitch": 85, "R.elbow": 5, headPitch: -10, rootY: 0.05 * Math.abs(Math.sin(t * 14 + i)) });
const TALK = (t: number, i: number) => ({ ...STAND, "R.shoulderPitch": 45 + 20 * Math.sin(t * 5 + i), "R.elbow": 70, "L.shoulderPitch": 15 + 10 * Math.sin(t * 4 + i), "L.elbow": 40, headYaw: 8 * Math.sin(t * 3 + i) });
const RANT = (t: number) => ({ "L.shoulderPitch": 120 + 30 * Math.sin(t * 9), "R.shoulderPitch": 60 - 30 * Math.sin(t * 9), "L.elbow": 80, "R.elbow": 80, headPitch: -6 });
const SHRUG = { "L.shoulderRoll": 45, "R.shoulderRoll": 45, "L.elbow": 90, "R.elbow": 90, headRoll: 12, headPitch: 22 };
const SIT = (t: number) => ({ "L.hipPitch": 88, "R.hipPitch": 88, "L.knee": 85, "R.knee": 85, rootY: -0.75, "R.shoulderPitch": 50 + 10 * Math.sin(t * 0.8), "R.elbow": 110, "L.shoulderPitch": 15, headPitch: 6 });
const POINT = { ...STAND, "R.shoulderPitch": 85, "R.elbow": 0, "R.shoulderRoll": -10 };
const LOOKUP = (t: number, i: number) => ({ ...STAND, headPitch: -18, headYaw: 25 * Math.sin(t * 0.9 + i) });
const POWER = (t: number) => ({ "L.shoulderPitch": -20, "R.shoulderPitch": -20, "L.shoulderRoll": 25, "R.shoulderRoll": 25, "L.elbow": 30, "R.elbow": 30, "L.hipPitch": -12, "R.hipPitch": 12, "L.knee": 18, "R.knee": 18, rootY: -0.25 + 0.03 * Math.sin(t * 40), headPitch: 8 });
const BLAST = { "L.shoulderPitch": 150, "R.shoulderPitch": 150, "L.shoulderRoll": 45, "R.shoulderRoll": 45, "L.elbow": 10, "R.elbow": 10, "L.hipPitch": -16, "R.hipPitch": 16, headPitch: -16 };
const SHIELD = (i: number) => ({ ...STAND, "R.shoulderPitch": 130, "R.elbow": 120, "L.shoulderPitch": 30, torsoPitch: -10 - 4 * Math.sin(i), headPitch: 14 });
const SILAU = (t: number) => ({ ...SHIELD(0), "L.shoulderPitch": 140, "L.elbow": 125, rootY: 0.05 * Math.sin(t * 20) });
const GRAB = { torsoPitch: 30, "L.shoulderPitch": 80, "R.shoulderPitch": 80, "L.elbow": 20, "R.elbow": 20, "L.hipPitch": 20, "R.hipPitch": 20, "L.knee": 30, "R.knee": 30 };
const MELONGO = { ...STAND, "L.shoulderRoll": 4, "R.shoulderRoll": 4, headPitch: -6, torsoPitch: -4, "L.knee": 8, "R.knee": 8 };
const FLAT = { "L.shoulderPitch": 170, "R.shoulderPitch": 170, "L.elbow": 5, "R.elbow": 5, headPitch: -20 };

const PROW = (w: Who) => (PEOPLE as Who[]).indexOf(w);
const animate = (c: Cast, t: number) => {
  // the hero
  const h = c.hero, hp = placeOf("hero", t);
  h.root.position.set(...hp.p);
  const away = t >= T.aku ? seg(t, T.aku, T.aku + 0.5) : 0;
  h.root.rotation.set(0, t >= T.belakang && t < T.aku2 ? Math.PI / 2 + away * Math.PI : t >= T.bang1 && t < T.anak ? Math.atan2(1.5 - hp.p[0], 3.2 - hp.p[2]) : hp.ry, 0);
  let hf = "smile", hpose: Record<string, number> = STAND;
  if (hp.moving) hpose = hp.sneak ? SNEAK(t * 7) : walk(t * 8);
  else if (t >= T.nggak0 && t < T.bang) { hpose = blend(STAND, SHRUG, seg(t, T.nggak0, T.nggak0 + 0.3)); hf = "sad"; }
  else if (t >= T.bang1 && t < T.anak) { hpose = { ...STAND, headPitch: 10 }; hf = "sad"; }
  else if (t >= T.malam && t < T.cuma1) { hpose = LOOKUP(t, 0); hf = "confused"; }
  else if (t >= T.cuma1 && t < T.belakang) hf = "smile";
  else if (t >= T.belakang && t < T.kesel) { hpose = { ...STAND, headPitch: 6 }; hf = t >= T.danPertama ? "confused" : "smile"; }
  else if (t >= T.kesel && t < T.meledak) { hpose = blend(STAND, POWER(t), seg(t, T.kesel, T.kesel + 0.25)); hf = "angry"; }
  else if (t >= T.meledak && t < T.aku) { hpose = t < T.malingnya ? BLAST : blend(BLAST, STAND, seg(t, T.malingnya, T.malingnya + 0.6)); hf = t < T.malingnya ? "angry" : "smile"; }
  if (hp.moving && hp.sneak) hf = "wink";
  if (hp.moving && t >= T.aku2) hf = "smile";
  h.setPose(hpose); face(h, hf);

  // the townsfolk
  for (const w of PEOPLE as Folk[]) {
    const a = c.folk[w], pl = placeOf(w, t), i = PROW(w);
    const kid = KIDS.includes(w);
    a.root.visible = !(w === "maling" && t < T.maling - 0.2) && !(kid && (t < T.anak - 1 || t >= T.malam)) && !(w === "kosim" && t >= T.malam && t < T.sampai1);
    if (!a.root.visible) continue;
    let p: V3 = pl.p, ry = pl.ry, rx = 0, pose: Record<string, number> = { ...STAND, headYaw: 10 * Math.sin(t * 0.8 + i) }, f = DEFS[w][1];
    if (pl.moving) pose = pl.sneak ? SEEK(t * 6 + i) : t >= T.semua0 && t < CALM ? PANIC(t * 11 + i) : pl.run ? sprint(t * 10 + i) : walk(t * 8 + i);
    if (pl.moving && t >= T.semua0 && t < CALM) f = "shock";
    if (w === "kosim" && t < T.tiap - 0.1) { p = [POS.x, 0, POS.z - 0.4]; ry = Math.PI; pose = SIT(t); f = "sleepy"; }
    if (w === "jefri" && t < T.semua0) { f = "happy"; if (!pl.moving && t >= T.neng) { pose = { ...STAND, "R.shoulderPitch": 30, "R.elbow": 120, headRoll: 10 }; } }
    if (w === "dadang" && pl.moving && t < T.semua0) { pose = { ...sprint(t * 9, 0.5), ...RANT(t) }; f = "angry"; }
    if ((w === "c1" || w === "c2") && t >= T.satu0 && t < T.mang) { pose = { ...STAND, headYaw: -25, headPitch: 6 }; ry = Math.PI * 0.85; f = "laugh"; }
    if (w === "rendi" && t >= T.bang1 && t < T.anak) { pose = t >= T.kamu ? { ...LAUGH(t, i), ...POINT, torsoPitch: 14 } : LAUGH(t, i); ry = Math.atan2(5 - p[0], 0.6 - p[2]); f = "laugh"; }
    if (kid && !pl.moving && t >= T.nyasar - 0.2) { pose = { ...STAND, headYaw: 30 * Math.sin(t * 3 + i), headRoll: 14 }; f = "confused"; }
    if (kid && pl.moving && !pl.sneak) f = "confused";
    if (!pl.moving && t >= T.malam && t < T.semua0 && w !== "maling") { pose = t >= T.terus && (w === "c1") ? POINT : LOOKUP(t, i); f = t >= T.gelap ? "shock" : "confused"; if (w === "c1" && t >= T.terus) ry = Math.atan2(-6, -1); }
    if (w === "maling") {
      if (pl.moving) f = "grimace";
      else if (t < T.dia) { pose = { ...STAND, torsoPitch: 12, headYaw: 30 * Math.sin(t * 2), rootY: 0.04 * Math.sin(t * 9) }; f = "grimace"; }
      else if (t < T.kaget) { pose = { ...STAND, headYaw: -110 * seg(t, T.noleh - 0.3, T.noleh + 0.3), torsoPitch: 6 }; f = "grimace"; }
      else if (t < T.malingnya) { ry = ry + (Math.atan2(-1.4, 2.0) - ry) * seg(t, T.kaget, T.kaget + 0.15); /* he spins round, his shocked face to the crash zoom */ pose = { ...STAND, "L.shoulderRoll": 60, "R.shoulderRoll": 60, "L.elbow": 40, "R.elbow": 40, rootY: 0.3 * Math.exp(-(t - T.kaget) / 0.2) }; f = "shock"; }
      else if (t < T.kesandung + 0.25) { ry = ry + Math.PI; const u = seg(t, T.malingnya, T.kesandung + 0.2); p = [THIEF_STOP[0] + 2.4 * u, 0, THIEF_STOP[2] + 0.4 * u]; pose = walk(t * 10, 0.6); pose = { ...pose, ...SILAU(t) }; f = "grimace"; }
      else { ry = ry + Math.PI; p = [THIEF_STOP[0] + 2.4, 0.35, THIEF_STOP[2] + 0.4]; rx = Math.PI / 2 * seg(t, T.kesandung + 0.25, T.kesandung + 0.45); pose = FLAT; f = "sad"; }
    }
    if (t >= CALM && w !== "maling" && w !== "kosim" && !(w === "rendi" && pl.moving)) {
      // the burst stops everyone: arms up against the light, then they stare
      ry = Math.atan2(HERO_STOP[0] - p[0], HERO_STOP[2] - p[2]);
      pose = t < T.malingnya ? SHIELD(i) : { ...STAND, headPitch: -4 }; f = t < T.malingnya ? "grimace" : "shock";
    }
    if (w === "kosim" && t >= T.ketangkep) { pose = GRAB; f = "angry"; ry = Math.atan2(-1, -0.5); }
    if (w === "kosim" && t >= T.sampai1 && t < T.silau && !pl.moving) { pose = { ...STAND, "R.shoulderPitch": 150, "R.elbow": 130, headYaw: 20 * Math.sin(t * 2) }; f = "confused"; }
    if (w === "rendi" && t >= T.bang2) { ry = Math.atan2(HERO_STOP[0] - p[0], HERO_STOP[2] - p[2]); pose = t >= T.kamu2 ? TALK(t, i) : MELONGO; f = "shock"; }
    a.root.position.set(...p); a.root.rotation.set(rx, ry, 0);
    a.setPose(pose); face(a, f);
  }
  // Neng Ayu at her door, waving shyly when the trail reaches her; inside before the power cut
  c.ayu.root.visible = t >= T.lurus - 1 && t < T.mang; c.ayu.root.rotation.set(0, 0.3, 0);
  c.ayu.setPose(t >= T.neng + 0.4 ? { ...STAND, "R.shoulderPitch": 140 + 15 * Math.sin(t * 8), "R.elbow": 40, headRoll: -12 } : STAND); face(c.ayu, "happy");
  // the cat
  const cp = placeOf("cat", t); c.kitty.visible = t >= T.kucing - 0.3 && t < T.bang1; c.kitty.position.set(cp.p[0], 0.02 + 0.06 * Math.abs(Math.sin(t * 14)), cp.p[2]); c.kitty.rotation.y = cp.ry;
  (c.kitty.userData.tail as THREE.Group).rotation.x = -0.4 + 0.3 * Math.sin(t * 6);
};

// ---------- the footprints: glowing decals (unlit, DESIGN.md 14 l) with a soft halo; the hero's are glass until the burst ----------
const shapeGeo = (kind: Print["shape"]) => {
  const ss: THREE.Shape[] = [];
  const ell = (cx: number, cy: number, rx: number, ry: number) => { const s = new THREE.Shape(); s.absellipse(cx, cy, rx, ry, 0, Math.PI * 2, false, 0); return s; };
  if (kind === "heart") { const s = new THREE.Shape(); s.moveTo(0, -0.32); s.bezierCurveTo(-0.5, 0.02, -0.34, 0.42, 0, 0.18); s.bezierCurveTo(0.34, 0.42, 0.5, 0.02, 0, -0.32); ss.push(s); }
  else if (kind === "paw") { ss.push(ell(0, -0.05, 0.15, 0.13)); for (const [x, y] of [[-0.14, 0.13], [-0.05, 0.2], [0.05, 0.2], [0.14, 0.13]]) ss.push(ell(x, y, 0.045, 0.06)); }
  else { ss.push(ell(0, 0.16, 0.17, 0.27)); ss.push(ell(0, -0.3, 0.13, 0.14)); }
  const g = new THREE.ShapeGeometry(ss); g.rotateX(-Math.PI / 2); g.rotateY(Math.PI); return g;     // flat on the ground, the toe toward +z
};
const HALO_TEX = canvasTex(128, 128, (c) => { const gr = c.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,0.9)"); gr.addColorStop(0.4, "rgba(255,255,255,0.35)"); gr.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = gr; c.fillRect(0, 0, 128, 128); });
const haloGeo = () => { const g = new THREE.PlaneGeometry(1.5, 1.5); g.rotateX(-Math.PI / 2); return g; };
const mk = (geo: THREE.BufferGeometry, n: number, mat: THREE.Material) => { const m = new THREE.InstancedMesh(geo, mat, Math.max(1, n)); m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); return m; };
const pop = (t: number, at: number) => { const u = (t - at) / 0.18; return u < 0 ? 0 : u < 1 ? 1.35 - 0.35 * u : 1; };
const rainbow = (i: number) => new THREE.Color().setHSL((i * 0.083) % 1, 1, 0.6);

const Prints: React.FC<{ t: number; hero: V3 }> = ({ t, hero }) => {
  const g = useMemo(() => {
    const root = new THREE.Group();
    const others = PRINTS.filter((p) => p.who !== "hero"), mine = PRINTS.filter((p) => p.who === "hero");
    const groups = (["sole", "heart", "paw", "kid"] as const).map((k) => {
      const list = others.filter((p) => p.shape === k), m = mk(shapeGeo(k === "kid" ? "sole" : k), list.length, new THREE.MeshBasicMaterial({ toneMapped: false }));
      list.forEach((p, i) => m.setColorAt(i, new THREE.Color(p.col))); root.add(m); return { list, m };
    });
    const haloMat = new THREE.MeshBasicMaterial({ map: HALO_TEX, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, opacity: 0.55 });
    const halo = mk(haloGeo(), others.length, haloMat); others.forEach((p, i) => halo.setColorAt(i, new THREE.Color(p.col))); root.add(halo);
    const heroMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.16, toneMapped: false, depthWrite: false });
    const heroM = mk(shapeGeo("sole"), mine.length, heroMat); root.add(heroM);
    const heroHaloMat = new THREE.MeshBasicMaterial({ map: HALO_TEX, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, opacity: 0 });
    const heroHalo = mk(haloGeo(), mine.length, heroHaloMat); root.add(heroHalo);
    // Dadang's scorched grass and the smoke over his red prints
    const scorch = mk(new THREE.CircleGeometry(0.75, 7).rotateX(-Math.PI / 2), SCORCH.length, new THREE.MeshStandardMaterial({ color: "#24170e", roughness: 1 })); root.add(scorch);
    const reds = PRINTS.filter((p) => p.who === "dadang" && p.col === COL.red);
    const smoke = mk(new THREE.IcosahedronGeometry(0.28, 0), reds.length * 2, new THREE.MeshStandardMaterial({ color: "#8a8f98", transparent: true, opacity: 0.6, flatShading: true })); root.add(smoke);
    return { root, others, mine, groups, halo, heroM, heroHalo, heroMat, heroHaloMat, scorch, reds, smoke };
  }, []);
  const o = new THREE.Object3D();
  const place = (m: THREE.InstancedMesh, i: number, p: Print, s: number, y = 0.09) => { o.position.set(p.x, y + (i % 7) * 0.002, p.z); o.rotation.set(0, p.ry, 0); o.scale.setScalar(s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); };
  // the burst's red ring turns the sea of purple into every colour as it passes (and the town's trails stay in colour to the end: frame 0 again)
  const ringR = t >= T.cMerah ? 2 + 70 * ez((t - T.cMerah) / 1.8) : -1, PURPLE = new THREE.Color(COL.purple);
  const tint = (p: Print, i: number) => (p.col === COL.purple && Math.hypot(p.x - HERO_STOP[0], p.z - HERO_STOP[2]) < ringR ? rainbow(i) : p.col === COL.purple ? PURPLE : null);
  for (const { list, m } of g.groups) { list.forEach((p, i) => { place(m, i, p, p.s * pop(t, p.t)); const c = tint(p, i); if (c) m.setColorAt(i, c); }); m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  g.others.forEach((p, i) => { const c = tint(p, i); if (c) g.halo.setColorAt(i, c); }); if (g.halo.instanceColor) g.halo.instanceColor.needsUpdate = true;
  g.others.forEach((p, i) => place(g.halo, i, p, p.s * pop(t, p.t) * (1 + 0.06 * Math.sin(t * 3 + i)), 0.07)); g.halo.instanceMatrix.needsUpdate = true;
  // the hero's: a faint glass shine, then on "meledak" each lights in its own colour as the burst reaches it (by distance), clear again at the end
  const show = heroShow(t), burstR = t >= T.meledak ? (t - T.meledak) * 40 : -1;
  g.mine.forEach((p, i) => {
    const lit = show > 0 && Math.hypot(p.x - hero[0], p.z - hero[2]) < burstR;
    g.heroM.setColorAt(i, lit ? rainbow(i) : new THREE.Color("#ffffff"));
    g.heroHalo.setColorAt(i, rainbow(i));
    place(g.heroM, i, p, pop(t, p.t) * (lit ? 1.15 : 1)); place(g.heroHalo, i, p, lit ? 1.6 : 0, 0.07);
  });
  g.heroMat.opacity = 0.16 + 0.84 * show; g.heroHaloMat.opacity = 0.7 * show;
  g.heroM.instanceMatrix.needsUpdate = true; g.heroHalo.instanceMatrix.needsUpdate = true;
  if (g.heroM.instanceColor) g.heroM.instanceColor.needsUpdate = true; if (g.heroHalo.instanceColor) g.heroHalo.instanceColor.needsUpdate = true;
  SCORCH.forEach((p, i) => place(g.scorch, i, p, t >= p.t + 0.3 ? Math.min(1, (t - p.t - 0.3) / 0.4) * 1.2 : 0, 0.06)); g.scorch.instanceMatrix.needsUpdate = true;
  g.reds.forEach((p, i) => { for (let k = 0; k < 2; k++) { const u = ((t - p.t) / 1.6 + k * 0.5) % 1, on = t >= p.t && t < T.padam; o.position.set(p.x + 0.2 * Math.sin(u * 6 + i), 0.2 + u * 1.8, p.z); o.rotation.set(u * 3, u * 2, 0); o.scale.setScalar(on ? 0.5 + 1.2 * u * (1 - u) * 2 : 0); o.updateMatrix(); g.smoke.setMatrixAt(i * 2 + k, o.matrix); } });
  g.smoke.instanceMatrix.needsUpdate = true;
  return <primitive object={g.root} />;
};

// ---------- the anime marks over heads ----------
const markTex = (text: string, col: string) => label(text, "rgba(0,0,0,0)", col, 128, 128);
const Marks: React.FC<{ t: number; c: Cast }> = ({ t, c }) => {
  const { camera } = useThree();
  const g = useMemo(() => {
    const root = new THREE.Group();
    const vein = () => { const v = new THREE.Group(); for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.5, 0.06), new THREE.MeshBasicMaterial({ color: "#e8322a", toneMapped: false })); b.rotation.z = k * Math.PI / 2 + Math.PI / 4; b.position.set(0.22 * Math.cos(k * Math.PI / 2), 0.22 * Math.sin(k * Math.PI / 2), 0); v.add(b); } root.add(v); return v; };
    const heartG = shapeGeo("heart").rotateY(Math.PI).rotateX(Math.PI / 2);
    const hearts = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(heartG, new THREE.MeshBasicMaterial({ color: "#ff5fb8", toneMapped: false, side: THREE.DoubleSide })); root.add(m); return m; });
    const qs = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ map: (markTex("?", "#ffe24a") as THREE.MeshStandardMaterial).map, transparent: true, toneMapped: false })); root.add(m); return m; });
    const sweat = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), new THREE.MeshBasicMaterial({ color: "#7fd4ff", toneMapped: false })); m.scale.set(1, 1.5, 1); root.add(m); return m; });
    const breath = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 0), new THREE.MeshBasicMaterial({ color: "#e6f0ff", transparent: true, opacity: 0.7 })); root.add(m); return m; });
    const gloom = new THREE.Group(); for (let k = 0; k < 6; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.2, 0.02), new THREE.MeshBasicMaterial({ color: "#2b3a8a", toneMapped: false })); b.position.set(-0.6 + k * 0.24, 0, 0); gloom.add(b); } root.add(gloom);
    return { root, veinA: vein(), veinB: vein(), hearts, qs, sweat, breath, gloom };
  }, []);
  const q = camera.quaternion, head = (w: Who, dy = 3.9): V3 => { const p = placeOf(w, t).p; return [p[0], p[1] + dy, p[2]]; };
  const bill = (m: THREE.Object3D, p: V3, vis: boolean, s = 1) => { m.visible = vis; if (!vis) return; m.position.set(...p); m.quaternion.copy(q); m.scale.setScalar(s); };
  const twos = Math.floor(t * 12) / 12;                     // anime marks are drawn on twos
  const throb = 1 + 0.25 * Math.abs(Math.sin(twos * 10));
  bill(g.veinA, [placeOf("dadang", t).p[0] + 0.5, 4.0, placeOf("dadang", t).p[2]], t >= T.mang && t < T.pak, throb);
  bill(g.veinB, [HERO_STOP[0] - 0.4, 4.0, HERO_STOP[2] + 0.4], t >= T.kesel && t < T.malingnya, throb * 1.2);
  const jp = placeOf("jefri", t).p;
  g.hearts.forEach((m, k) => { const u = ((t * 0.5 + k / 6) % 1); bill(m, [jp[0] + 0.9 * Math.sin(k * 2 + t * 2), 3.8 + u * 2.4, jp[2] + 0.6 * Math.cos(k * 2 + t * 2)], t >= T.bang - 0.3 && t < T.mang, (0.6 + 0.4 * Math.sin(twos * 8 + k)) * (1 - u * 0.5)); });
  (["k1", "k2", "k3"] as Who[]).forEach((w, k) => bill(g.qs[k], head(w, 3.1 + 0.15 * Math.sin(twos * 9 + k)), t >= T.dan1 + 0.3 && t < T.malam, 1));
  g.sweat.forEach((m, k) => { const u = ((t * 1.2 + k / 3) % 1); bill(m, [THIEF_STOP[0] + 0.3 + 0.25 * k, 3.6 - u * 1.2, THIEF_STOP[2] + 0.5], t >= T.ngikutin1 && t < T.danPertama, 1 - u * 0.4); });
  g.breath.forEach((m, k) => { const u = ((t * 1.6 + k / 4) % 1); bill(m, [THIEF_STOP[0] + 0.7 + u * 1.2, 2.9 + u * 0.3, THIEF_STOP[2] + 0.1], t >= T.ngikutin1 && t < T.dia, 0.5 + u); (m.material as THREE.MeshBasicMaterial).opacity = 0.7 * (1 - u); });
  const rp = placeOf("rendi", t).p; bill(g.gloom, [rp[0], 4.4, rp[2]], t >= T.melongo - 0.4 && t < T.kamu2, 0.55); g.gloom.children.forEach((b, k) => { b.position.y = -0.2 * ((twos * 3 + k * 0.3) % 1); });
  return <primitive object={g.root} />;
};

// ---------- the burst: the cel aura in every colour, the rays, the colour rings ----------
const AURA_COLS = ["#ff3b2f", "#ffd84a", "#4dff88", "#3b8bff", "#ff5fb8", "#b45cff"];
const Burst3D: React.FC<{ t: number }> = ({ t }) => {
  const g = useMemo(() => {
    const root = new THREE.Group(); root.position.set(HERO_STOP[0], 0, HERO_STOP[2]);
    const aura = Array.from({ length: 12 }, (_, k) => { const m = new THREE.Mesh(new THREE.ConeGeometry(0.55, 3.2, 4, 1, true), new THREE.MeshBasicMaterial({ color: AURA_COLS[k % 6], transparent: true, opacity: 0.7, side: THREE.DoubleSide, toneMapped: false, depthWrite: false })); root.add(m); return m; });
    const rays = Array.from({ length: 16 }, (_, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 60), new THREE.MeshBasicMaterial({ color: AURA_COLS[k % 6], transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false, toneMapped: false })); m.geometry.translate(0, 30, 0); root.add(m); return m; });
    const rings = WAVES.map((w) => { const m = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: w.col, transparent: true, side: THREE.DoubleSide, toneMapped: false, depthWrite: false })); root.add(m); return m; });
    const sun = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshBasicMaterial({ color: "#fffbe0", transparent: true, toneMapped: false })); sun.position.y = 2.2; root.add(sun);
    return { root, aura, rays, rings, sun };
  }, []);
  const twos = Math.floor(t * 12) / 12, on = t >= T.kesel && t < T.ketangkep, k0 = t < T.meledak ? 0.6 : 1;
  g.aura.forEach((m, k) => { const a = (k / 12) * Math.PI * 2; m.visible = on; m.position.set(0.85 * Math.cos(a), 1.6 + 0.2 * Math.sin(twos * 17 + k), 0.85 * Math.sin(a)); m.scale.set(1, (0.8 + 0.5 * Math.abs(Math.sin(twos * 13 + k * 1.7))) * k0, 1);
    (m.material as THREE.MeshBasicMaterial).color.set(t < T.meledak ? (k % 2 ? "#ff3b2f" : "#ff9a2e") : AURA_COLS[(k + Math.floor(twos * 6)) % 6]); });
  const rayOn = t >= T.meledak && t < T.malingnya + 1.5, rk = t < T.malingnya ? 1 : 1 - ez((t - T.malingnya) / 1.5);
  g.rays.forEach((m, k) => { m.visible = rayOn; m.position.y = 2.2; m.rotation.set(0, 0, (k / 16) * Math.PI * 2 + t * 0.4); m.rotateX(0.3 * Math.sin(k)); (m.material as THREE.MeshBasicMaterial).opacity = 0.35 * rk; });
  g.rings.forEach((m, k) => { const u = (t - WAVES[k].t) / 1.8; m.visible = u > 0 && u < 1; m.scale.setScalar(2 + 70 * ez(u)); (m.material as THREE.MeshBasicMaterial).opacity = 1 - u; });
  const sunU = t >= T.terangnya ? Math.min(1, (t - T.terangnya) / 0.5) * (1 - ez((t - T.malingnya - 0.4) / 1.2)) : 0; g.sun.visible = sunU > 0.01; g.sun.scale.setScalar(0.5 + 3.5 * sunU); (g.sun.material as THREE.MeshBasicMaterial).opacity = sunU;
  return <primitive object={g.root} />;
};

const fx = (p: V3): V3 => [p[0] / 2, p[1] / 2, p[2] / 2];   // the hyperbole kit is in metres; a metre is 2 studs here
const NIGHT = new THREE.Color("#0b1430"), BLACKOUT = new THREE.Color("#05070f"), DAY = new THREE.Color("#a8dcff");
const Stage: React.FC<{ t: number }> = ({ t }) => {
  const { camera, scene } = useThree();
  const world = useMemo(() => { const g = new THREE.Group(), set: Kampung = buildKampung(), cast = castKampung(); g.add(set.g, cast.g);
    const lamps = LAMPS.map(([x, , z]) => { const l = new THREE.PointLight("#ffcf7a", 14, 20, 1.4); l.position.set(x, 6.3, z + (z < 0 ? 1.6 : -1.6)); g.add(l); return l; });
    const sunL = new THREE.PointLight("#fff6e0", 0, 140, 0.6); sunL.position.set(HERO_STOP[0], 3, HERO_STOP[2]); g.add(sunL);
    // the prints' own glow: low lights over the crowded stretches, so faces read from below in the dark
    const glow = [-24, -10, 2, 16].map((x) => { const l = new THREE.PointLight("#7fd4ff", 0, 18, 1.2); l.position.set(x, 1.0, 0); g.add(l); return l; });
    return { g, set, cast, lamps, sunL, glow }; }, []);
  animate(world.cast, t);
  world.g.updateMatrixWorld(true);
  // the night: lamps and windows on, then out one by one on "padam"; the moon behind a cloud; the burst floods it all
  const gl = glare(t), dark = t >= T.padam + 0.5 && t < T.ketangkep + 0.4;
  world.lamps.forEach((l, i) => { l.intensity = lampOn(i, t) ? 14 : 0; });
  LAMP_HEAD.emissiveIntensity = lampOn(3, t) ? 2 : 0.02; WINDOW.emissiveIntensity = lampOn(4, t) ? 1.2 : 0.02;
  world.set.cloud.position.set(-40 + 60 * (1 - ez((t - T.bulan + 1) / 1.6)) + 60 * ez((t - T.ketangkep) / 2), 92, -205);
  world.set.moon.visible = gl < 0.5; world.set.stars.visible = gl < 0.5;
  world.sunL.intensity = 70 * gl;
  const sea = t >= T.takut && t < T.cMerah;
  world.glow.forEach((l) => { l.intensity = t >= T.padam + 0.3 && t < T.meledak ? 26 : 6; l.color.set(sea ? "#b45cff" : "#7fd4ff"); });
  const bg = (dark ? BLACKOUT : NIGHT).clone().lerp(DAY, gl * 0.6);
  const cam = camAt(t);
  camera.position.set(...cam.pos); camera.lookAt(...cam.look);
  (camera as THREE.PerspectiveCamera).fov = cam.fov ?? 46; camera.updateProjectionMatrix();
  useLayoutEffect(() => { scene.fog = new THREE.Fog("#0b1430", 70, 300); }, [scene]);
  (scene.fog as THREE.Fog | null)?.color.copy(bg);
  const hemiI = (dark ? 0.55 : 0.85) + 0.8 * gl, moonI = (moonOn(t) ? 0.9 : 0.3) + 0.6 * gl;
  const thief: V3 = [THIEF_STOP[0] + 2.4, 0.3, THIEF_STOP[2] + 0.4];
  return (
    <>
      <color attach="background" args={[bg.getStyle()]} />
      <hemisphereLight args={["#5a6fb0", "#0b1020", hemiI]} />
      <directionalLight position={[-40, 70, -60]} color={gl > 0.3 ? "#fff6e0" : "#9fb8ff"} intensity={moonI} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0005}
        shadow-camera-left={-60} shadow-camera-right={60} shadow-camera-top={60} shadow-camera-bottom={-60} shadow-camera-far={260} />
      <primitive object={world.g} />
      <Prints t={t} hero={HERO_STOP} />
      <Marks t={t} c={world.cast} />
      <Burst3D t={t} />
      <group scale={2}>
        <Burst p={fx([POLE[0] + 0.8, 7.6, POLE[2] + 0.6])} t={t} at={T.padam} size={1.2} />
        <Trail path={(s) => { const p = placeOf("c1", s).p; return fx([p[0], 1.6, p[2]]); }} t={t} from={T.semua0} to={CALM} life={0.35} size={0.3} color="#d9b8ff" shade="#7a5cc8" />
        <Trail path={(s) => { const p = placeOf("c2", s).p; return fx([p[0], 1.6, p[2]]); }} t={t} from={T.semua0} to={CALM} life={0.35} size={0.3} color="#d9b8ff" shade="#7a5cc8" />
        <Burst p={fx([HERO_STOP[0], 2.2, HERO_STOP[2]])} t={t} at={T.meledak} size={2.4} />
        <DustCloud p={fx(thief)} t={t} at={T.kesandung + 0.3} size={0.28} n={6} spread={1.6} color="#e8e2f0" shade="#8a7aa8" />
      </group>
    </>
  );
};

// ---------- the words (B147): the hook claim on bricks at frame 0 (it leaves when said, back over the last 0.5 s: the loop), a few tags on bricks ----------
const HOOK: [string, boolean?][][] = [[["JEJAK"], ["KAKIKU"]], [["BENING", true]]];
const hookAlpha = (t: number) => (t < T.hookEnd - 0.3 ? 1 : t < T.hookEnd ? 1 - (t - (T.hookEnd - 0.3)) / 0.3 : t >= LOOP_AT + 0.2 ? Math.min(1, (t - (LOOP_AT + 0.2)) / 0.5) : 0);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / FPS, pt = t >= LOOP_AT ? t - LOOP_AT : held(t);
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b1430" }}>
      <ImpactFrame t={t} at={[T.meledak, T.kesandung + 0.25]}>
        <ThreeCanvas width={W} height={H} shadows camera={{ fov: 46, near: 0.1, far: 900 }} gl={{ antialias: true }}>
          <Stage t={pt} />
        </ThreeCanvas>
      </ImpactFrame>
      <SpeedLines t={t} from={T.kaget} to={T.kaget + 0.5} cx={0.5} cy={0.42} />
      <SpeedLines t={t} from={T.kesel} to={T.kesel + 0.7} cx={0.5} cy={0.5} ink={false} />
      <SpeedLines t={t} from={T.meledak} to={T.meledak + 0.6} cx={0.5} cy={0.55} ink={false} />
      <AbsoluteFill style={{ backgroundColor: "#ffffff", opacity: cl(1 - (t - T.meledak) / 0.35) * (t >= T.meledak ? 0.9 : 0) }} />
      <BlockTitle rows={HOOK} t={t} alpha={hookAlpha(t)} />
      <BlockTag text="MATI LAMPU" t={t} a={T.padam} b={T.lampu} top={430} size={96} />
      <BlockTag text="MALING!" t={t} a={T.maling} b={T.semua0} top={430} size={110} color="#e8322a" />
      <BlockTag text="KESEL!" t={t} a={T.kesel} b={T.jejakku1} top={430} size={110} color="#e8322a" />
      <BlockTag text="SEMUA WARNA" t={t} a={T.semua1} b={T.terangnya} top={430} size={92} />
      <BlockCaptions words={READ} t={t >= LOOP_AT ? t - LOOP_AT : t} />
    </AbsoluteFill>
  );
};
