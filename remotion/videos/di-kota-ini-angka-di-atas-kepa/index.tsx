/* Di kota ini, angka di atas kepala nunjukin seberapa jujur kamu (look blocky, B146; the channel's calmer pace and its world-rule story, profiles/blok-town.md
   rules 11 and 16): a number over every head says how honest you are (Pak Darto the greengrocer 100, Bang Tigor 3, the bank opens only from 90); the
   hero's spins. The limit: nobody touches a number, or the whole town gets swapped. The guard cannot decide; late for school his number spins faster and
   his hair stands up; Kakek laughs: "yang penting yang di dalam". Mas Joni (99) announces from the kelurahan steps that spinning numbers leave on the five
   o'clock angkot; the clock says four. He runs round the square, his number becomes a rotor, he flies; every number blows off and lands on the wrong head
   (Tigor 100, Darto 3, a goat 99 and the RT treasurer, Joni the scoreboard's 0); the clock loses its numerals, so no five o'clock, the angkot never
   leaves; the rotor dies, BRUKKK in front of the kelurahan; now everyone has to talk first; Kakek pats his head; Joni begs for a spin; his number spins
   again. Fiction, no facts (B148). A shot about every 2 s, cut on the words (cast.ts); the hook and the tags on bricks (BlockTitle, BlockTag), the
   subtitles plain text (BlockCaptions); its own sound in sfx.ts (B147). The outro is the first shot again (the loop). */
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Avatar15 } from "../../src/blocky/r15.ts";
import { box, TONE } from "../../src/blocky/lowpoly.ts";
import type { CharacterDef } from "../../src/blocky/types.ts";
import { blend, face, label, M, PS, rod, seg, STAND, walk, type V3 } from "../../src/blocky/kit.ts";
import { person } from "../../src/blocky/kit.ts";
import { BASE } from "../../src/BlockyBase.tsx";
import { DustCloud, ImpactFrame, Shockwave, SpeedLines, Streaks, Twinkle } from "../../src/ricks3/hyper.tsx";
import type { CapWord } from "../../src/ricks3/captionLogic.ts";
import { BlockCaptions, BlockTag, BlockTitle } from "../../src/blocky/BlockText.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { buildSquare } from "./world.ts";
import {
  BOARD, BONK_AT, BUMP_AT, BUS, CLOCK, DOOR, FLIGHTS, HOUSE, LAND, LOOP_AT, PEOPLE, SANDAL, SIGN, SIT, STALL, STEPS, SW, T, TOTAL, camAt, clockHands, clockNumeral,
  doorOpen, flightAt, hairUp, held, heroAt, heroNumber, placeOf, rotorFlat, rotorOn, spinAngle, spinRate, tagOf, tremble, type Who,
} from "./cast.ts";

export const story = storyJson as unknown as StoryT;
const FPS = 30, W = 1080, H = 1920, P = TONE;
/** the subtitles: the voice's words, a split "baling -baling" joined */
const READ = (WORDS as CapWord[]).reduce<CapWord[]>((acc, w) => {
  if (w.w.startsWith("-") && acc.length) { const p = acc[acc.length - 1]; acc[acc.length - 1] = { ...p, w: p.w + w.w, b: w.b }; return acc; }
  acc.push({ ...w }); return acc;
}, []);

// ---------- the cast (all drawn for this video; the hero is the channel's mascot, the only one with the "two block" hair, section 14 a) ----------
const HERO_DEF: Partial<CharacterDef> = { ...BASE, hair: { style: "two block", color: BASE.hair.color } };
const DEFS: Record<Exclude<Who, "goat">, [number, string, Partial<CharacterDef>]> = {
  // Pak Darto the greengrocer: a peci, a green apron over a cream shirt
  darto: [3, "smile", { skin: "#b9805a", hair: { style: "cepak", color: "#3a3a40" }, accessories: [{ kind: "peci", color: "#1d1a1c" }],
    outfit: { torso: { kind: "coat", color: "#2f9e5a", trim: "#f4ead2" }, sleeves: { color: "#f4ead2", length: 0.35 }, legs: { color: "#6b4a2b", shoes: "#2c2c31" } } }],
  // Bang Tigor: a maroon leather jacket, a backwards cap, a sly grin
  tigor: [5, "wink", { skin: "#d9a07a", hair: { style: "gondrong", color: "#1d1a1c" }, accessories: [{ kind: "topi", color: "#1d1a1c" }],
    outfit: { torso: { kind: "varsity", color: "#7a1f2b", strip: "#1d1a1c", trim: "#f2c230" }, sleeves: { color: "#7a1f2b" }, legs: { color: "#2b3a67", shoes: "#f2f0ee" } } }],
  // Pak Engkos the bank guard: a navy uniform coat, a cap
  engkos: [7, "smile", { skin: "#c98f68", hair: { style: "cepak", color: "#1d1a1c" }, accessories: [{ kind: "topi", color: "#1a2a4a" }],
    outfit: { torso: { kind: "coat", color: "#1a2a4a", trim: "#f2c230" }, sleeves: { color: "#1a2a4a" }, legs: { color: "#1a2a4a", shoes: "#1d1a1c" } } }],
  // Mas Joni: a white shirt, a teal tie-like stripe, glasses, a quiff
  joni: [12, "laugh", { skin: "#f0c8a0", hair: { style: "jambul", color: "#5a321c" }, accessories: [{ kind: "kacamata", color: "#1d1a1c" }],
    outfit: { torso: { kind: "stripes", color: "#ffffff", color2: "#2bb5a8", bands: 2 }, sleeves: { color: "#ffffff" }, legs: { color: "#5b5f68", shoes: "#6b4a2b" } } }],
  // Kakek: white hair, a brown batik-like coat over a cream shirt, grey trousers
  kakek: [31, "laugh", { skin: "#c48a62", hair: { style: "belah tengah", color: "#eeeae2" },
    outfit: { torso: { kind: "coat", color: "#7a4a24", trim: "#f2c230" }, sleeves: { color: "#f4ead2" }, legs: { color: "#7d7f86", shoes: "#6b4a2b" } } }],
  c1: [16, "happy", { outfit: { torso: { kind: "plaid", color: "#e8322a", color2: "#1d1a1c" }, sleeves: { color: "#e8322a", length: 0.35 }, legs: { color: "#3a3a40", shoes: "#2c2c31" } } }],
  c2: [17, "smile", { accessories: [{ kind: "kupluk", color: "#f6a623" }] }],
  c3: [22, "happy", { accessories: [{ kind: "caping", color: "#e6cf8f" }] }],
  w1: [23, "smile", { outfit: { torso: { kind: "plain", color: "#ff8fb1" }, sleeves: { color: "#ff8fb1" }, legs: { color: "#c8b08a", shoes: "#2c2c31" } } }],
  w2: [25, "smile", { accessories: [{ kind: "kacamata", color: "#7a5cc8" }] }],
  b1: [26, "happy", { outfit: { torso: { kind: "plain", color: "#ffffff" }, sleeves: { color: "#ffffff" }, legs: { color: "#1d1a1c", shoes: "#1d1a1c" } } }],
  b2: [28, "happy", { outfit: { torso: { kind: "stripes", color: "#7fc4f5", color2: "#ffffff", bands: 5 }, sleeves: { color: "#7fc4f5", length: 0.35 }, legs: { color: "#2f6b4f", shoes: "#f2f0ee" } } }],
};

/** the goat: a white block body, four legs, a head with horns, ears and a beard; `tag` marks where its number floats */
const goat = () => {
  const g = new THREE.Group();
  box(g, [1.1, 1.0, 2.0], [0, 1.4, 0], M("#f4f1ea"));
  for (const [x, z] of [[-0.35, -0.7], [0.35, -0.7], [-0.35, 0.7], [0.35, 0.7]]) box(g, [0.25, 0.9, 0.25], [x, 0.45, z], M("#e9e4d6"));
  const head = new THREE.Group(); head.position.set(0, 2.1, 1.15); g.add(head);
  box(head, [0.7, 0.75, 0.9], [0, 0, 0.1], M("#f4f1ea"));
  box(head, [0.12, 0.12, 0.05], [-0.18, 0.12, 0.56], M("#1d1a1c")); box(head, [0.12, 0.12, 0.05], [0.18, 0.12, 0.56], M("#1d1a1c"));
  for (const s of [-1, 1]) { rod(head, [s * 0.2, 0.35, -0.1], [s * 0.35, 0.8, -0.45], 0.07, "#8a7a6a"); box(head, [0.5, 0.15, 0.25], [s * 0.5, 0.15, -0.05], M("#e9d8c8")); }
  box(head, [0.18, 0.4, 0.15], [0, -0.5, 0.4], M("#d8cdb8"));
  box(g, [0.15, 0.4, 0.15], [0, 1.9, -1.05], M("#f4f1ea"));
  const tag = new THREE.Object3D(); tag.position.set(0, 3.0, 1.1); g.add(tag); g.userData.tag = tag; g.userData.head = head;
  return g;
};

/** an angkot: a small green minibus with its route number, windows, wheels */
const angkot = (route: string) => {
  const g = new THREE.Group();
  box(g, [2.4, 2.4, 5.4], [0, 1.6, 0], M("#2fae5a")); box(g, [2.42, 0.5, 5.42], [0, 0.65, 0], M("#1d1a1c"));
  box(g, [2.44, 0.9, 3.6], [0, 2.3, -0.4], M("#8ec9e8")); box(g, [2.2, 0.9, 0.1], [0, 2.3, 2.71], M("#8ec9e8"));
  box(g, [1.4, 0.5, 0.12], [0, 3.05, 2.72], label(route, "#f2c230", "#1d1a1c", 256, 112));
  for (const x of [-1.15, 1.15]) for (const z of [-1.8, 1.8]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 10), M("#2c2c31")); w.rotation.z = Math.PI / 2; w.position.set(x, 0.5, z); g.add(w); }
  return g;
};

const castSquare = () => {
  const g = new THREE.Group();
  const add = (a: Avatar15) => { a.root.scale.setScalar(PS); a.root.rotation.order = "YXZ"; const m = new THREE.Object3D(); m.position.set(0, 6.9, 0); a.root.add(m); a.root.userData.tag = m; g.add(a.root); return a; };
  const hero = add(person(2, "smile", HERO_DEF));
  const folk = Object.fromEntries(PEOPLE.map((w) => [w, add(person(DEFS[w][0], DEFS[w][1], DEFS[w][2]))])) as Record<Exclude<Who, "goat">, Avatar15>;
  const gt = goat(); g.add(gt);
  const bus = angkot("JAM 5"); g.add(bus);
  const hair = (hero as unknown as { head: THREE.Group }).head.children[1];   // the hero's hair: it stands up when he runs late
  return { g, hero, folk, goat: gt, bus, hair };
};
type Cast = ReturnType<typeof castSquare>;

// ---------- poses ----------
const sprint = (ph: number, k = 1) => {
  const s = Math.sin(ph), c = Math.cos(ph);
  return { torsoPitch: 20 * k, headPitch: -10 * k, "L.shoulderPitch": 70 * s * k, "R.shoulderPitch": -70 * s * k, "L.elbow": 95, "R.elbow": 95,
    "L.hipPitch": -55 * s * k + 10, "R.hipPitch": 55 * s * k + 10, "L.knee": 15 + Math.max(0, -c) * 85 * k, "R.knee": 15 + Math.max(0, c) * 85 * k, rootY: Math.abs(c) * 0.3 * k };
};
const LOOKUP = (t: number, i: number) => ({ ...STAND, headPitch: -32 + 4 * Math.sin(t * 1.3 + i), headYaw: 20 * Math.sin(t * 0.7 + i) });
const FLAIL = (t: number, i = 0) => ({ "L.shoulderPitch": 150 + 30 * Math.sin(t * 13 + i), "R.shoulderPitch": 120 - 30 * Math.sin(t * 11 + i), "L.elbow": 30, "R.elbow": 30,
  "L.hipPitch": 40 * Math.sin(t * 9 + i), "R.hipPitch": -40 * Math.sin(t * 9 + i), "L.knee": 40, "R.knee": 60 });
const HANG = (t: number) => ({ "L.shoulderRoll": 70, "R.shoulderRoll": 70, "L.elbow": 10, "R.elbow": 10, "L.hipPitch": 10, "R.hipPitch": -5, "L.knee": 20, "R.knee": 30, headPitch: 30, rootY: 0.03 * Math.sin(t * 30) });
const PLANE = (t: number) => ({ "L.shoulderRoll": 85, "R.shoulderRoll": 85, "L.elbow": 5, "R.elbow": 5, "L.hipPitch": -8 + 6 * Math.sin(t * 3), "R.hipPitch": 6 * Math.sin(t * 3 + 1), "L.knee": 25, "R.knee": 15, headPitch: -6 });
const LIE = (t: number) => ({ "L.shoulderRoll": 80, "R.shoulderRoll": 80, "L.hipPitch": -6, "R.hipPitch": 6, "L.knee": 8 + 6 * Math.max(0, Math.sin(t * 2)), headRoll: 8 * Math.sin(t * 1.6) });
const SITUP = { "L.hipPitch": 88, "R.hipPitch": 88, "L.knee": 10, "R.knee": 25, "L.shoulderPitch": 20, "R.shoulderPitch": 20, "L.elbow": 30, "R.elbow": 30, headYaw: 15 };
const LAUGH = (t: number, i: number) => ({ torsoPitch: 20 + 8 * Math.sin(t * 14 + i), "L.shoulderPitch": 30, "L.elbow": 100, "L.shoulderRoll": 20, "R.shoulderPitch": 85, "R.elbow": 5,
  headPitch: -10, rootY: 0.05 * Math.abs(Math.sin(t * 14 + i)) });
const BEG = (t: number) => ({ "L.hipPitch": 0, "R.hipPitch": 0, "L.knee": 95, "R.knee": 95, rootY: -1.05, "L.shoulderPitch": 75 + 10 * Math.sin(t * 8), "R.shoulderPitch": 75 + 10 * Math.sin(t * 8),
  "L.elbow": 70, "R.elbow": 70, "L.shoulderRoll": -25, "R.shoulderRoll": -25, headPitch: -12, torsoPitch: 8 });
const TALK = (t: number, i: number) => ({ ...STAND, "R.shoulderPitch": 45 + 20 * Math.sin(t * 5 + i), "R.elbow": 70, "L.shoulderPitch": 15 + 10 * Math.sin(t * 4 + i), "L.elbow": 40, headYaw: 8 * Math.sin(t * 3 + i) });
const CLUTCH = { "L.shoulderPitch": 55, "R.shoulderPitch": 55, "L.elbow": 100, "R.elbow": 100, "L.shoulderRoll": -22, "R.shoulderRoll": -22, torsoPitch: 4, headPitch: 4 };
const SERVE = (t: number) => ({ ...STAND, "R.shoulderPitch": 70 + 12 * Math.sin(t * 4), "R.elbow": 30, "L.shoulderPitch": 40, "L.elbow": 60 });
const SHRUG = { "L.shoulderRoll": 45, "R.shoulderRoll": 45, "L.elbow": 90, "R.elbow": 90, headRoll: 12 };
const POINT_IN = { ...STAND, "R.shoulderPitch": 75, "R.elbow": 5, "R.shoulderRoll": -35 }, POINT_OUT = { ...STAND, "L.shoulderPitch": 75, "L.elbow": 5, "L.shoulderRoll": -35 };
const BOW = { ...STAND, torsoPitch: 38, "R.shoulderPitch": 40, "R.elbow": 60, "L.shoulderRoll": 15, headPitch: 10 };
const FLEX = { "L.shoulderRoll": 80, "R.shoulderRoll": 80, "L.elbow": 120, "R.elbow": 120, "L.shoulderPitch": 10, "R.shoulderPitch": 10, torsoPitch: -4, headPitch: -4 };
const SITDOWN = { "L.hipPitch": 85, "R.hipPitch": 85, "L.knee": 10, "R.knee": 15, rootY: -1.6, "L.shoulderPitch": 30, "R.shoulderPitch": 30, "L.elbow": 20, "R.elbow": 20, headRoll: 14 };

const animate = (c: Cast, t: number) => {
  // the hero
  const h = c.hero, hp = heroAt(t), up = t >= SIT ? seg(t, SIT, SIT + 0.4) : 0;
  h.root.position.set(...hp.p);
  h.root.rotation.set(hp.state === "lie" ? -Math.PI / 2 * (1 - up) : hp.state === "fly" ? 0.5 : hp.state === "fall" ? -0.3 : 0, hp.ry, 0);
  if (hp.state === "lie") h.root.position.y += 0.5 * (1 - up);
  const reach = t >= T.disentuh && t < T.kalau ? seg(t, T.disentuh, T.disentuh + 0.4) * (1 - seg(t, T.kata + 0.1, T.kata + 0.4)) : 0;
  h.setPose(hp.state === "run" ? sprint(t * 11, 1) : hp.state === "walk" ? walk(t * 9) : hp.state === "lift" ? { ...FLAIL(t * 0.4), "L.knee": 35, "R.knee": 45 }
    : hp.state === "fly" ? PLANE(t) : hp.state === "hang" ? HANG(t) : hp.state === "fall" ? FLAIL(t * 1.5)
    : hp.state === "lie" ? blend(LIE(t), SITUP, up)
    : hp.state === "door" ? (t >= BONK_AT && t < BONK_AT + 1.2 ? { ...STAND, headPitch: -10, "R.shoulderPitch": 120, "R.elbow": 110 } : { ...STAND, headYaw: 10 * Math.sin(t * 1.7) })
    : hp.state === "porch" ? { ...STAND, torsoPitch: t < T.angkaK ? 14 : 0, headPitch: t >= T.yang0 ? 8 * Math.sin(t * 5) : -6 }
    : reach > 0 ? blend(STAND, { ...STAND, "R.shoulderPitch": 165, "R.elbow": 20, headPitch: -28 }, reach)
    : t >= T.punya && t < T.nggak ? blend(STAND, SHRUG, seg(t, T.punya, T.punya + 0.2)) : { ...STAND, headPitch: -18, headYaw: 15 * Math.sin(t * 1.2) });
  face(h, hp.state === "hang" ? "grimace" : hp.state === "fall" ? "shock" : hp.state === "lie" ? (t >= T.nepuk ? "happy" : t >= SIT ? "confused" : "sleepy") : hp.state === "lift" ? "shock"
    : hp.state === "fly" ? (t >= T.lalu ? "confused" : "laugh") : hp.state === "run" ? (t < T.terus ? "shock" : "angry") : hp.state === "door" ? (t >= BONK_AT && t < BONK_AT + 1.2 ? "grimace" : "confused")
    : hp.state === "porch" ? (t >= T.yang0 ? "smile" : "sad") : t >= T.akuMau ? "sad" : t >= T.satuKota ? "shock" : t >= T.terus ? "confused"
    : reach > 0 ? "happy" : t >= T.kata && t < T.kalau ? "grimace" : t >= T.punya ? "confused" : "smile");
  const hu = hairUp(t); c.hair.scale.set(1 - 0.15 * hu, 1 + 1.1 * hu, 1 - 0.15 * hu); c.hair.position.y = 0.25 * hu;

  // the townsfolk
  for (const w of PEOPLE) {
    const a = c.folk[w], pl = placeOf(w, t);
    a.root.visible = pl.visible; if (!pl.visible) continue;
    a.root.position.set(...pl.p); a.root.rotation.set(0, pl.ry, 0);
    const i = PEOPLE.indexOf(w), end = t >= T.satu, flight = t >= T.makin && !end, hear = t >= T.terus && t < T.makin;
    let pose: Record<string, number> = { ...STAND, headYaw: 10 * Math.sin(t * 0.8 + i) }, f = DEFS[w][1];
    if (pl.walk !== undefined) pose = ["c1", "c2", "c3"].includes(w) && t >= T.kabur ? sprint(pl.walk) : walk(pl.walk);
    else if (end) {
      if (w === "joni") { pose = t >= T.tolong ? BEG(t) : sprint(t * 10); f = t >= T.tolong ? "sad" : "shock"; }
      else if (w === "kakek" && t >= T.nepuk) { pose = t < T.kan + 1.4 ? { ...STAND, "R.shoulderPitch": 112, "R.elbow": 30, headPitch: 22, "R.shoulderRoll": -8 - 6 * Math.sin(t * 9) } : TALK(t, i); f = "happy"; }
      else if (t >= T.sekarang1 + 0.3) { pose = TALK(t, i); f = i % 2 ? "happy" : "smile"; }
      else { pose = { ...STAND, headPitch: 14, "L.shoulderRoll": 15, "R.shoulderRoll": 15 }; f = "shock"; }
    } else if (flight) {
      pose = LOOKUP(t, i); f = t >= T.copot ? "shock" : "confused";
      if (w === "tigor" && t >= T.kejatuhan + 0.2) { pose = blend(STAND, FLEX, seg(t, T.kejatuhan + 0.2, T.kejatuhan + 0.5)); f = "laugh"; }
      if (w === "engkos" && t >= T.pintu && t < T.pak2) { pose = blend(STAND, BOW, seg(t, T.pintu, T.pintu + 0.3)); f = "happy"; }
      if (w === "darto" && t >= T.kejatuhan1 + 0.2) { pose = { ...STAND, "L.shoulderRoll": 40, "R.shoulderRoll": 40, "L.elbow": 100, "R.elbow": 100, headPitch: 10 }; f = "sad"; }
      if (w === "joni" && t >= T.copot) { pose = { ...LOOKUP(t, i), "R.shoulderPitch": 150, "R.elbow": 30 }; f = t >= T.nol ? "shock" : "angry"; }
    } else if (hear) {
      // Joni on the kelurahan steps, the crowd below; on "Satu kota ngelirik aku" they turn to the hero
      if (w === "joni") { pose = t >= T.mulai0 ? { ...STAND, "R.shoulderPitch": 165 + 8 * Math.sin(t * 6), "R.elbow": 10, "L.shoulderPitch": 30, "L.elbow": 80, headPitch: -8, rootY: 0.04 * Math.abs(Math.sin(t * 6)) } : STAND; f = t >= T.mulai0 ? "angry" : "smile"; }
      else { pose = { ...STAND, headPitch: t >= T.satuKota ? 4 : -14, headYaw: 6 * Math.sin(t * 0.9 + i) }; f = t >= T.satuKota ? (w === "kakek" ? "sad" : "grimace") : "confused"; }
    } else {
      // the town before the announcement
      if (w === "darto") { pose = t >= T.dagangannya && t < T.bang ? SERVE(t) : { ...STAND, "L.shoulderPitch": 30, "R.shoulderPitch": 30, "L.elbow": 50, "R.elbow": 50 }; f = t >= T.seratus ? "happy" : "smile"; }
      if (["c1", "c2", "c3"].includes(w)) { pose = t >= T.dagangannya && t < T.bang ? { ...STAND, "R.shoulderPitch": 60 + 10 * Math.sin(t * 5 + i), "R.elbow": 20 } : { ...STAND, headYaw: 15 * Math.sin(t + i) }; }
      if (w === "tigor") { pose = t >= T.baru && t < T.satpam ? TALK(t, 2) : { ...STAND, "R.shoulderPitch": 20, "R.elbow": 90 }; f = "wink"; }
      if (w === "w1" || w === "w2") { pose = t >= T.tutup && t < T.dompet + 0.1 ? CLUTCH : { ...STAND, "R.shoulderPitch": 40, "R.elbow": 70 }; f = t >= T.tutup ? "grimace" : "smile"; }
      if (w === "engkos") {
        if (t >= T.bukain && t < T.bukain + 0.9) pose = POINT_IN;
        else if (t >= BUMP_AT - 0.3 && t < T.cuma) { pose = { ...STAND, "L.shoulderPitch": 85, "L.elbow": 0, "L.shoulderRoll": 10 }; f = "angry"; }
        else if (t >= T.masuk && t < T.tiap) { pose = t < T.jangan ? POINT_IN : t < T.masuk2 ? POINT_OUT : POINT_IN; f = "confused"; }
        else if (t >= T.pak1 && t < T.masuk) { pose = { ...STAND, "R.shoulderPitch": 30, "R.elbow": 100, headPitch: -12, headYaw: 25 * Math.sin(t * 9) }; f = "confused"; }
      }
      if (w === "kakek") {
        if (t < T.tiap) { if (t >= T.kata && t < T.satuKota0) { pose = { ...STAND, "R.shoulderPitch": 105, "R.elbow": 75, "R.shoulderRoll": -10 + 14 * Math.sin(t * 12) }; f = "angry"; } else f = "smile"; }
        else if (t >= T.kakek) { pose = t < T.angkaK ? LAUGH(t, i) : t < T.yang0 ? TALK(t, i) : { ...STAND, "R.shoulderPitch": 80, "R.elbow": 15, "R.shoulderRoll": -12 }; f = t < T.angkaK ? "laugh" : "smile"; }
      }
      if (w === "b2" && t >= BUMP_AT) { pose = t < BUMP_AT + 1.4 ? SITDOWN : { ...STAND, "R.shoulderPitch": 120, "R.elbow": 130 }; f = t < BUMP_AT + 1.4 ? "grimace" : "sad"; }
    }
    a.setPose(pose); face(a, f);
  }
  // the goat: grazes by its tree, looks up at the flight; later sits at the RT post
  const gt = c.goat, gp = placeOf("goat", t);
  gt.position.set(...gp.p); gt.rotation.y = gp.ry;
  const head = gt.userData.head as THREE.Group; head.rotation.x = t >= T.aku && t < T.sekarang ? -0.5 : 0.35 + 0.15 * Math.sin(t * 2.1);
  // the angkot waits at the halte for five o'clock; it never leaves
  c.bus.position.set(...BUS); c.bus.rotation.y = Math.PI / 2;
};

// ---------- the number tags ----------
const tagColor = (n: string): [string, string] => (n === "?" ? ["#7a5cc8", "#ffffff"] : n === "0" ? ["#5b5f68", "#ffffff"] : Number(n) >= 90 ? ["#26a944", "#ffffff"] : Number(n) >= 50 ? ["#f2c230", "#1d1a1c"] : ["#e8322a", "#ffffff"]);
const tagMats = new Map<string, THREE.Material>();
/** unlit, so a number reads in any light */
const tagMat = (n: string) => { let m = tagMats.get(n); if (!m) { const [bg, fg] = tagColor(n); m = new THREE.MeshBasicMaterial({ map: (label(n, bg, fg, 256, 128) as THREE.MeshStandardMaterial).map }); tagMats.set(n, m); } return m; };
const TAG_GEO = new THREE.BoxGeometry(1.25, 0.62, 0.1);
const plainMat = (c: string) => M(c);
const signMats = new Map<string, THREE.Material>();
const signMat = (text: string, bg: string, fg: string, w = 512) => { const k = text + bg + w; let m = signMats.get(k); if (!m) { m = label(text, bg, fg, w, w === 512 ? 128 : 256); signMats.set(k, m); } return m; };
/** a tag mesh: the number on the front, plain edges, its colour on the back */
const tagMesh = () => { const m = new THREE.Mesh(TAG_GEO, [plainMat("#1d1a1c"), plainMat("#1d1a1c"), plainMat("#1d1a1c"), plainMat("#1d1a1c"), tagMat("1"), tagMat("1")]); m.castShadow = true; return m; };
const setTag = (m: THREE.Mesh, n: string) => { const mats = m.material as THREE.Material[]; mats[4] = tagMat(n); mats[5] = tagMat(n); };

const Numbers: React.FC<{ c: Cast; t: number }> = ({ c, t }) => {
  const { camera } = useThree();
  const g = useMemo(() => {
    const root = new THREE.Group();
    const heads = Object.fromEntries([...PEOPLE, "goat"].map((w) => { const m = tagMesh(); root.add(m); return [w, m]; })) as unknown as Record<Who, THREE.Mesh>;
    const free = FLIGHTS.map(() => { const m = tagMesh(); root.add(m); return m; });
    const sign = new THREE.Group(); root.add(sign);
    const spinner = new THREE.Group(); sign.add(spinner);
    const face1 = tagMesh(); face1.scale.setScalar(1.15); spinner.add(face1);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.04, 32), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.3, depthWrite: false })); sign.add(disc);
    const clockNums = Array.from({ length: 12 }, (_, k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.08), signMat(String(k === 0 ? 12 : k), "#fffbea", "#1d1a1c")); root.add(m); return m; });
    const hand = (len: number, w: number, z: number) => { const o = new THREE.Group(); o.position.set(0, CLOCK.h, z); root.add(o); box(o, [w, len, 0.06], [0, len / 2 - 0.1, 0], M("#1d1a1c")); return o; };
    const hour = hand(1.0, 0.16, 2.05), minute = hand(1.45, 0.11, 2.1);
    const boardHome = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 0.2), signMat("3", "#1d1a1c", "#f2c230", 256)); boardHome.position.set(BOARD[0] + 2.4, 5.9, BOARD[2] - 0.3); root.add(boardHome);
    const boardAway = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 0.2), signMat("0", "#1d1a1c", "#f2c230", 256)); boardAway.position.set(BOARD[0] - 2.4, 5.9, BOARD[2] - 0.3); root.add(boardAway);
    // the price boards (two faces: before and after) and the house plate
    // a board on a yaw base: its pivot turns half a turn about the upright on the flip, showing the back face (never upside down)
    const flipper = (pos: V3, yaw: number, before: string, after: string, bg: string, w = 4.4) => { const o = new THREE.Group(); o.position.set(...pos); o.rotation.y = yaw; root.add(o);
      const p = new THREE.Group(); o.add(p);
      const a = new THREE.Mesh(new THREE.BoxGeometry(w, 1.1, 0.06), signMat(before, bg, "#1d1a1c")); a.position.z = 0.04; p.add(a);
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, 1.1, 0.06), signMat(after, "#fffbea", "#e8322a")); b.position.z = -0.04; b.rotation.y = Math.PI; p.add(b); return p; };
    flipper([STALL[0] - 4.4, 1.8, STALL[2] - 0.6], Math.PI, "CABAI Rp30.000/KG", "CABAI Rp1.000/KG", "#fffbea");
    flipper([SANDAL[0] - 4.4, 1.8, SANDAL[2] - 0.6], Math.PI, "SENDAL Rp15.000", "SENDAL Rp1.000.000", "#fffbea");
    flipper([HOUSE[0] - 0.05, 3.4, HOUSE[2] - 0.2], -Math.PI / 2, "RUMAH No. 12", "JURUSAN 05", "#7fc4f5", 2.6);
    // the board on the square: nobody touches a number; Joni's notice on the kelurahan's top step
    const board = (pos: V3, yaw: number, lines: [string, string, string][], w: number) => { const o = new THREE.Group(); o.position.set(...pos); o.rotation.y = yaw; root.add(o);
      for (const x of [-w / 2 + 0.3, w / 2 - 0.3]) box(o, [0.18, 2.2, 0.18], [x, 1.1, -0.05], M("#3a3a40"));
      lines.forEach(([text, bg, fg], k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.9, 0.08), signMat(text, bg, fg)); m.position.set(0, 2.9 - k * 0.95, 0.06); o.add(m); }); };
    board(SIGN, 0, [["DILARANG", "#e8322a", "#ffffff"], ["SENTUH ANGKA", "#fffbea", "#e8322a"]], 3.6);
    board([STEPS.x0 + 1.0, SW + STEPS.top, 3.6], Math.PI / 2, [["PENGUMUMAN", "#26a944", "#ffffff"], ["ANGKA MUTER:", "#fffbea", "#1d1a1c"], ["ANGKOT JAM 5", "#fffbea", "#e8322a"]], 3.8);
    // the bank's two sliding glass panels
    const doors = [-1, 1].map(() => { const d = new THREE.Mesh(new THREE.BoxGeometry(DOOR.w, 3.8, 0.12), new THREE.MeshStandardMaterial({ color: "#bfe6f7", transparent: true, opacity: 0.75, roughness: 0.15 })); root.add(d); return d; });
    return { root, heads, free, sign, spinner, face1, disc, clockNums, boardAway, hour, minute, doors };
  }, []);
  const q = camera.quaternion, v = new THREE.Vector3();
  // the heads: each wears its current number, turned to the camera, a little bob
  for (const w of [...PEOPLE, "goat"] as Who[]) {
    const m = g.heads[w], n = tagOf(w, t), owner = w === "goat" ? c.goat : c.folk[w as Exclude<Who, "goat">].root;
    m.visible = !!n && owner.visible; if (!m.visible) continue;
    setTag(m, n!);
    (owner.userData.tag as THREE.Object3D).getWorldPosition(v);
    const sh = tremble(t) * 0.09;   // "satu kota bakal ketuker semua": every number quivers
    m.position.set(v.x + sh * Math.sin(t * 47 + v.z), v.y + 0.08 * Math.sin(t * 2 + v.x) + sh * Math.sin(t * 53 + v.x), v.z); m.quaternion.copy(q);
    const land = FLIGHTS.find((f) => f.to === w && t >= f.land && t < f.land + 0.35);
    m.scale.setScalar(land ? 1 + 0.5 * Math.sin(((t - land.land) / 0.35) * Math.PI) : w === "goat" ? 0.8 : 1);
  }
  // the flying numbers
  g.free.forEach((m, k) => { const f = flightAt(k, t); m.visible = !!f; if (!f) return; setTag(m, FLIGHTS[k].n); m.position.set(...f.p); m.rotation.set(...f.spin); m.scale.setScalar(1.8); });
  // the hero's spinning sign over his head: a turning number, flat into a rotor, a blur disc when fast
  (c.hero.root.userData.tag as THREE.Object3D).getWorldPosition(v);
  const lie = heroAt(t).state === "lie";
  g.sign.position.set(v.x, v.y + (lie ? 0 : 0.2), v.z);
  g.spinner.rotation.set(-(Math.PI / 2) * rotorFlat(t), spinAngle(t), 0, "YXZ");
  setTag(g.face1, heroNumber(t));
  g.disc.visible = rotorOn(t) && rotorFlat(t) > 0.7 && spinRate(t) > 18; (g.disc.material as THREE.MeshBasicMaterial).opacity = 0.18 + 0.2 * Math.min(1, spinRate(t) / 75);
  // the clock's numerals (they fly off on "kehilangan"), the scoreboard's 0 (it flies on "kejatuhan", see FLIGHTS)
  g.clockNums.forEach((m, k) => { const n = clockNumeral(k, t); m.position.set(...n.p); m.rotation.set(n.spin, n.spin * 0.7, 0); m.visible = t < T.kehilangan + 3; });
  g.boardAway.visible = t < FLIGHTS[FLIGHTS.length - 1].pop;
  const ch = clockHands(t); g.hour.rotation.z = -ch.hour; g.minute.rotation.z = -ch.minute;
  // the bank door: two panels slide apart
  const o = doorOpen(t);
  g.doors.forEach((d, i) => d.position.set(DOOR.x + (i ? 1 : -1) * (DOOR.w / 2 + DOOR.w * 0.95 * Math.min(1, o)), 0.2 + 1.9, DOOR.z + 0.12));
  return <primitive object={g.root} />;
};

const fx = (p: V3): V3 => [p[0] / 2, p[1] / 2, p[2] / 2];   // the hyperbole kit is in metres; a metre is 2 studs here (a person 1.7 m, 3.4 studs)
const DUST = { color: "#f4e6cc", shade: "#c9a27a" };

const Stage: React.FC<{ t: number }> = ({ t }) => {
  const { camera, scene } = useThree();
  const world = useMemo(() => { const g = new THREE.Group(), cast = castSquare(); g.add(buildSquare(), cast.g); return { g, cast }; }, []);
  animate(world.cast, t);
  world.g.updateMatrixWorld(true);
  // the landing's camera move: the whole view drops with the ground and springs back once (a damped bounce, no jitter), the lens punches in
  const s = t - T.bruk, dip = s >= 0 && s < 1.2 ? -0.9 * Math.exp(-s / 0.25) * Math.cos(s * 14) : 0, punch = s >= 0 && s < 0.5 ? 8 * Math.exp(-s / 0.12) : 0;
  const cam = camAt(t);
  camera.position.set(cam.pos[0], cam.pos[1] + dip, cam.pos[2]); camera.lookAt(cam.look[0], cam.look[1] + dip, cam.look[2]);
  (camera as THREE.PerspectiveCamera).fov = (cam.fov ?? 44) - punch; camera.updateProjectionMatrix();
  useLayoutEffect(() => { scene.fog = new THREE.Fog(P.fog, 160, 520); }, [scene]);
  // the wind of the rotor: the square's bunting and trees sway harder while he flies over it
  const windy = t >= T.aku && t < T.mati ? 1 : 0;
  world.g.traverse((o) => { if (o.userData.flag !== undefined) o.rotation.z = (0.15 + 0.6 * windy) * Math.sin(t * (3 + 6 * windy) + (o.userData.flag as number)); });
  const hero = heroAt(t).p, path = (s: number) => fx(heroAt(s).p);
  return (
    <>
      <color attach="background" args={[P.sky]} />
      <hemisphereLight args={[P.hemiSky, P.hemiGround, P.hemi]} />
      <directionalLight position={[-40, 60, 50]} color={P.sun} intensity={P.sunI} castShadow shadow-mapSize={[4096, 4096]} shadow-bias={-0.0005}
        shadow-camera-left={-70} shadow-camera-right={70} shadow-camera-top={70} shadow-camera-bottom={-70} shadow-camera-far={280} />
      <primitive object={world.g} />
      <Numbers c={world.cast} t={t} />
      <group scale={2}>
        <Twinkle p={fx([8, 7.6, 18.8])} t={t} at={T.seratus} size={0.6} />
        <Twinkle p={fx([0.5, 3.2, -33.2])} t={t} at={BUMP_AT} size={0.5} color="#ffe08a" />
        <Twinkle p={fx([0.4, 3.2, -32.8])} t={t} at={BONK_AT} size={0.5} color="#ffe08a" />
        <DustCloud p={fx([hero[0], 0.4, -24.6])} t={t} at={T.wuung2} size={0.5} n={9} spread={2.2} {...DUST} />
        <Shockwave p={fx([hero[0], 0.3, -24.6])} t={t} at={T.napak} r={4} shards={10} color="#ffffff" shard="#c9a27a" />
        <Streaks path={path} t={t} from={T.aku} to={T.aku + 1.8} len={2.4} r={0.7} color="#ffffff" />
        <Twinkle p={fx([8, 7.6, 18.8])} t={t} at={T.copot} size={0.7} />
        <Twinkle p={fx([3, 7.6, -30.2])} t={t} at={T.kejatuhan + 0.2} size={0.8} />
        <Twinkle p={fx([-12, 3.4, -8])} t={t} at={T.kambing} size={0.6} />
        <Shockwave p={fx([LAND[0], 0.3, LAND[2]])} t={t} at={T.bruk} r={9} shards={18} color="#ffffff" shard="#c9a27a" />
        <DustCloud p={fx([LAND[0], 1, LAND[2]])} t={t} at={T.bruk + 0.05} size={1.4} n={12} spread={5} {...DUST} life={1.6} />
      </group>
      {/* the dent he leaves in the road */}
      {t >= T.bruk ? <mesh position={[LAND[0], 0.06, LAND[2]]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[2.6, 12]} /><meshStandardMaterial color="#4f535a" /></mesh> : null}
    </>
  );
};

// ---------- the words (B147): the hook claim on bricks at frame 0 (it leaves when said, back over the last 0.5 s: the loop), a few tags on bricks ----------
const HOOK: [string, boolean?][][] = [[["ANGKA"]], [["KEJUJURANKU"]], [["MUTER", true], ["TERUS", true]]];
const hookAlpha = (t: number) => (t < T.hookEnd - 0.3 ? 1 : t < T.hookEnd ? 1 - (t - (T.hookEnd - 0.3)) / 0.3 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.5) : 0);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / FPS, pt = t >= LOOP_AT ? t - LOOP_AT : held(t);
  return (
    <AbsoluteFill style={{ backgroundColor: P.sky }}>
      <ImpactFrame t={t} at={[T.bruk]}>
        <ThreeCanvas width={W} height={H} shadows camera={{ fov: 44, near: 0.1, far: 900 }} gl={{ antialias: true }}>
          <Stage t={pt} />
        </ThreeCanvas>
      </ImpactFrame>
      <SpeedLines t={t} from={T.punya} to={T.punya + 0.3} cx={0.5} cy={0.42} />
      <SpeedLines t={t} from={T.tiap} to={T.tiap + 0.4} cx={0.5} cy={0.45} />
      <SpeedLines t={t} from={T.rambut} to={T.rambut + 0.3} cx={0.5} cy={0.35} />
      <SpeedLines t={t} from={T.angkaku2} to={T.angkaku2 + 0.6} cx={0.5} cy={0.4} ink={false} />
      <SpeedLines t={t} from={T.bruk + 0.15} to={T.bruk + 0.8} cx={0.5} cy={0.5} />
      <BlockTitle rows={HOOK} t={t} alpha={hookAlpha(t)} />
      <BlockTag text="MINIMAL 90" t={t} a={T.sembilan} b={T.cuma - 0.2} top={430} size={96} />
      <BlockTag text="JANGAN DISENTUH" t={t} a={T.disentuh} b={T.kata} top={430} size={88} color="#e8322a" />
      <BlockTag text="ANGKOT JAM 5" t={t} a={T.diangkut} b={T.satuKota} top={430} size={96} />
      <BlockTag text="BENDAHARA RT" t={t} a={T.bendahara} b={T.mas2} top={430} size={88} />
      <BlockTag text="BRUKKK!" t={t} a={T.bruk} b={T.tepat} top={430} size={120} />
      <BlockCaptions words={READ} t={t >= LOOP_AT ? t - LOOP_AT : t} />
    </AbsoluteFill>
  );
};
