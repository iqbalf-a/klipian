/* Semua orang di kota ini punya kekuatan super, kekuatanku cuma bikin orang kesandung (look blocky, B146; remade at 100 s with the channel's calmer pace,
   profiles/blok-town.md rule 11): in this town everyone has a power (Kang Asep flies, Pak Bewok is made of steel, Geng Kilat outrun a motorbike, the giant
   walks over the roofs); the hero's only power makes people trip, and Geng Kilat laugh at him. One flick sets off a chain across the town: Bang Jaka trips
   into his cilok cart, a cilok hits Kang Asep's face in the sky, he falls through the roof of Pak Bewok's steel shop, the roof falls on Bewok, a beam
   bounces him over the town like a rubber ball; a stray cilok topples the domino contest (each domino can topple one about 1.5 times bigger, Whitehead
   1983, Smithsonian); Bewok drops into the water tower, it falls and floods the town, Geng Kilat slip; the giant comes to help and slips too: BOOM. Now
   nobody laughs, and the whole town holds on when he walks by. A shot about every 2 s, cut on the words (cast.ts); the hook and the tags on bricks
   (BlockTitle, BlockTag: the combo counter and "1,5 KALI"), the subtitles plain text (BlockCaptions); its own sound in sfx.ts (B147). The outro is the
   first shot again (the loop). */
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Avatar15 } from "../../src/blocky/r15.ts";
import { box, hash, TONE } from "../../src/blocky/lowpoly.ts";
import type { CharacterDef } from "../../src/blocky/types.ts";
import { blend, face, label, M, motorbike, person, PS, rod, seg, STAND, walk, type V3 } from "../../src/blocky/kit.ts";
import { BASE } from "../../src/BlockyBase.tsx";
import { Burst, DustCloud, ImpactFrame, Shockwave, SpeedLines, Streaks, Trail, Twinkle } from "../../src/ricks3/hyper.tsx";
import type { CapWord } from "../../src/ricks3/captionLogic.ts";
import { BlockCaptions, BlockTag, BlockTitle } from "../../src/blocky/BlockText.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { buildTown } from "./world.ts";
import {
  ASEP_HIT, BEWOK, BOUNCE, BOUNCE_AT, CART_X, COMBO, DOM, DOMINOES, GANG_SIT, GIANT_S, GONE_AT, GONE_P, HERO, KIOS, LANES, LOOP_AT, POT, ROOF, SPLASH, SPLASH_AT, SW, T, TANK_H,
  TANK_HIT, TOTAL, TOWER, TOWER_DIR, asepAt, bewokAt, camAt, cartZ, cilokAt, domAngle, flooded, floodFront, gangZ, giantFall, giantWalking, giantX, held, jakaZ, later,
  RACE, rollX, slipAt, strollZ, towerFall, tripB,
} from "./cast.ts";

export const story = storyJson as unknown as StoryT;
const FPS = 30, W = 1080, H = 1920, P = TONE;
/** the subtitles: the voice's words, a split "guling -guling" joined, two words spelled as the story spells them */
const READ = (WORDS as CapWord[]).reduce<CapWord[]>((acc, w) => {
  if (w.w.startsWith("-") && acc.length) { const p = acc[acc.length - 1]; acc[acc.length - 1] = { ...p, w: p.w + w.w, b: w.b }; return acc; }
  acc.push({ ...w, w: ({ "ngerobokan": "ngerobohkan", "BOOM!": "BUMMM!" } as Record<string, string>)[w.w] ?? w.w }); return acc;
}, []);
const rotTo = (dx: number, dz: number) => Math.atan2(dx, dz);   // rotation.y that faces (dx, dz); 0 faces +z
const FACE_CAM = rotTo(-0.75, 1), FACE_ROAD = rotTo(-1, 0.2);

// ---------- the cast (all drawn for this video; the hero is the channel's mascot, the only one with the "two block" hair, section 14 a) ----------
const HERO_DEF: Partial<CharacterDef> = { ...BASE, hair: { style: "two block", color: BASE.hair.color } };
const JAKA: Partial<CharacterDef> = { skin: "#c98f68", hair: { style: "belah tengah", color: "#1d1a1c" }, accessories: [{ kind: "topi", color: "#ff8fb1" }],
  outfit: { torso: { kind: "stripes", color: "#f6a623", color2: "#ffffff", bands: 4 }, sleeves: { color: "#f6a623", length: 0.35 }, legs: { color: "#2f6b4f", shoes: "#2c2c31" } } };
const ASEP: Partial<CharacterDef> = { skin: "#e8b48c", hair: { style: "jambul", color: "#1d1a1c" }, accessories: [{ kind: "kacamata", color: "#1d1a1c" }],
  outfit: { torso: { kind: "plain", color: "#7a5cc8" }, sleeves: { color: "#7a5cc8" }, legs: { color: "#c8b08a", shoes: "#2c2c31" } } };
const BEWOK_DEF: Partial<CharacterDef> = { skin: "#aab3bf", hair: { style: "cepak", color: "#2c2c31" }, accessories: [],          // the man of steel: steel-grey skin, a white singlet
  outfit: { torso: { kind: "plain", color: "#ffffff" }, sleeves: { color: "#aab3bf", length: 0 }, legs: { color: "#3a3a40", shoes: "#2c2c31" } } };
const KILAT = (hair: string, skin: string, acc: CharacterDef["accessories"]): Partial<CharacterDef> => ({ skin, hair: { style: hair, color: "#1d1a1c" }, accessories: acc, pantsStripe: "#f2c230",
  outfit: { torso: { kind: "stripes", color: "#1d1a1c", color2: "#f2c230", bands: 3 }, sleeves: { color: "#1d1a1c" }, legs: { color: "#1d1a1c", shoes: "#f2c230" } } });
const GANG_DEFS = [KILAT("runcing", "#e8b48c", []), KILAT("gondrong", "#a86f4c", [{ kind: "kacamata", color: "#1d1a1c" }]), KILAT("mangkok", "#d9a07a", [{ kind: "topi", color: "#f2c230" }])];
const GIANT: Partial<CharacterDef> = { skin: "#d9a07a", hair: { style: "gondrong", color: "#5a321c" }, accessories: [{ kind: "caping", color: "#e6cf8f" }],
  outfit: { torso: { kind: "stripes", color: "#26a944", color2: "#f2c230", bands: 5 }, sleeves: { color: "#26a944", length: 0.35 }, legs: { color: "#2b3a67", length: 0.45, shoes: "#6b4a2b" } } };

/** Jaka's cilok cart: a wooden box on two wheels, a glass case, the steaming pot, the handles back toward him, its sign; pivots on its front bottom edge */
const cart = () => {
  const pivot = new THREE.Group(), g = new THREE.Group(); g.position.z = -1.2; pivot.add(g);
  box(g, [1.6, 1.0, 2.4], [0, 0.95, 0], M("#c98a4a")); box(g, [1.7, 0.12, 2.5], [0, 1.5, 0], M("#8a5a30"));
  box(g, [1.3, 0.7, 1.0], [0, 1.9, -0.5], M("#cfe8f5"));
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.8, 12), M("#b9bcc2")); pot.position.set(0, 1.95, 0.6); g.add(pot);
  for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.15, 14), M("#2c2c31")); w.rotation.z = Math.PI / 2; w.position.set(s * 0.9, 0.45, 0.3); g.add(w); }
  for (const s of [-1, 1]) rod(g, [s * 0.6, 1.2, -1.2], [s * 0.6, 1.5, -2.4], 0.05, "#6b4a2b");
  box(g, [0.15, 0.45, 0.15], [0, 0.22, -1.0], M("#6b4a2b"));
  box(g, [0.05, 0.5, 2.0], [0.83, 0.95, 0], label("CILOK JAKA", "#e8322a", "#ffffff", 512, 128)); box(g, [0.05, 0.5, 2.0], [-0.83, 0.95, 0], label("CILOK JAKA", "#e8322a", "#ffffff", 512, 128));
  return pivot;
};

const castTown = () => {
  const g = new THREE.Group();
  const add = (a: Avatar15, s = PS) => { a.root.scale.setScalar(s); a.root.rotation.order = "YXZ"; g.add(a.root); return a; };
  const hero = add(person(2, "smile", HERO_DEF)), jaka = add(person(8, "happy", JAKA)), asep = add(person(13, "laugh", ASEP)), bewok = add(person(19, "smile", BEWOK_DEF));
  const gang = GANG_DEFS.map((d, i) => add(person(20 + i, "angry", d)));
  const giant = add(person(30, "happy", GIANT), GIANT_S);
  const tripper = add(person(9, "happy", { accessories: [{ kind: "topi", color: "#1d78d8" }] }));
  const lifter = add(person(11, "laugh", { outfit: { torso: { kind: "plain", color: "#26a944" }, sleeves: { color: "#26a944", length: 0.35 }, legs: { color: "#3a3a40", shoes: "#2c2c31" } } }));
  const floater = add(person(4, "happy", { accessories: [{ kind: "kupluk", color: "#ff8fb1" }] }), PS * 0.8);
  const walkers = [add(person(14, "smile")), add(person(15, "smile"))];
  const lifted = new THREE.Group(); motorbike(lifted, [0, 0, 0], 0, "#2bb5a8", PS); g.add(lifted);
  const wagon = cart(); g.add(wagon);
  return { g, hero, jaka, asep, bewok, gang, giant, tripper, lifter, floater, walkers, lifted, wagon };
};
type Cast = ReturnType<typeof castTown>;

const sprint = (ph: number, k = 1) => {
  const s = Math.sin(ph), c = Math.cos(ph);
  return { torsoPitch: 22 * k, headPitch: -14 * k, "L.shoulderPitch": 75 * s * k, "R.shoulderPitch": -75 * s * k, "L.elbow": 95, "R.elbow": 95,
    "L.hipPitch": -60 * s * k + 10, "R.hipPitch": 60 * s * k + 10, "L.knee": 15 + Math.max(0, -c) * 90 * k, "R.knee": 15 + Math.max(0, c) * 90 * k, rootY: Math.abs(c) * 0.35 * k };
};
const FLY = { "R.shoulderPitch": 170, "R.elbow": 5, "L.shoulderPitch": 10, "L.elbow": 20, "L.hipPitch": 5, "R.hipPitch": -5, "R.knee": 25 };
const FLAIL = (t: number, i = 0) => ({ "L.shoulderPitch": 150 + 30 * Math.sin(t * 13 + i), "R.shoulderPitch": 120 - 30 * Math.sin(t * 11 + i), "L.elbow": 30, "R.elbow": 30,
  "L.hipPitch": 40 * Math.sin(t * 9 + i), "R.hipPitch": -40 * Math.sin(t * 9 + i), "L.knee": 40, "R.knee": 60 });
const SIT = { "L.hipPitch": 85, "R.hipPitch": 85, "L.knee": 95, "R.knee": 95, "L.shoulderPitch": 35, "R.shoulderPitch": 35, "L.elbow": 45, "R.elbow": 45 };
const SHRUG = { "L.shoulderRoll": 45, "R.shoulderRoll": 45, "L.elbow": 90, "R.elbow": 90, headRoll: 12 };
const LIE = (t: number, i = 0) => ({ "L.shoulderRoll": 80, "R.shoulderRoll": 80, "L.hipPitch": -8, "R.hipPitch": 8, "L.knee": 10 + 15 * Math.max(0, Math.sin(t * 9 + i)), headRoll: 10 * Math.sin(t * 3 + i) });
/** "satu kota langsung pegangan": arms round a pole, knees bent, shaking */
const CLING = (t: number, i: number) => ({ "L.shoulderPitch": 85, "R.shoulderPitch": 85, "L.elbow": 80, "R.elbow": 80, "L.shoulderRoll": -28, "R.shoulderRoll": -28,
  "L.hipPitch": 18, "R.hipPitch": 18, "L.knee": 28, "R.knee": 28, rootY: -0.15 + 0.04 * Math.sin(t * 47 + i), headYaw: 25 * Math.sin(i) });
/** Geng Kilat laughing: bent over, a hand on the belly, the other pointing; rolling on the ground from "guling" */
const LAUGH = (t: number, i: number) => ({ torsoPitch: 20 + 8 * Math.sin(t * 14 + i), "L.shoulderPitch": 30, "L.elbow": 100, "L.shoulderRoll": 20, "R.shoulderPitch": 85, "R.elbow": 5,
  headPitch: -10, rootY: 0.05 * Math.abs(Math.sin(t * 14 + i)) });
const FLEX = { "L.shoulderRoll": 80, "R.shoulderRoll": 80, "L.elbow": 120, "R.elbow": 120, "L.shoulderPitch": 10, "R.shoulderPitch": 10, torsoPitch: -4, headPitch: -4 };
const THUMB = { "R.shoulderPitch": 80, "R.elbow": 85, "R.shoulderRoll": -10, "L.shoulderRoll": 30, "L.elbow": 100, headPitch: 6 };
const v3 = new THREE.Vector3();
const handAt = (a: Avatar15, s: "L" | "R"): V3 => { a.handAnchor(s).getWorldPosition(v3); return [v3.x, v3.y, v3.z]; };
/** where each one holds on at the end, when the hero walks by (a pole, a tree, each other) */
const HOLD_ON = { jaka: [9.0, 0, rotTo(1, 0)], asep: [10.2, 0, rotTo(-1, 0)], bewok: [9.4, -9, rotTo(1, 0)], gang: [[8.6, -5, rotTo(1, 0)], [9.4, -4.4, rotTo(-0.3, -1)], [9.4, -5.6, rotTo(-0.3, 1)]] } as const;
const holdOn = (a: Avatar15, at: readonly number[], t: number, i: number) => {
  a.root.visible = true; a.root.position.set(at[0], SW, at[1]); a.root.rotation.set(0, at[2], 0);
  a.setPose(t < T.satu3 ? { ...STAND, headYaw: -30, "L.shoulderPitch": 20, "R.shoulderPitch": 20 } : blend(STAND, CLING(t, i), seg(t, T.satu3, T.satu3 + 0.15)));
  face(a, t < T.satu3 ? "grimace" : "shock");
};

const animate = (c: Cast, t: number) => {
  // the hero: the shrug, the point; looks around at the town's powers; teased: the shrug, the flick, flat; the cross morning, the flick; he watches the chain;
  // the ground shakes; the smug shrug; later he strolls by
  const h = c.hero;
  if (later(t)) {
    const go = t >= T.sekarang;
    h.root.position.set(7.4, SW, strollZ(t)); h.root.rotation.set(0, 0, 0);
    h.setPose(go ? { ...walk(2 * Math.PI * 1.0 * (t - T.sekarang), 0.6), "L.shoulderPitch": -20, "R.shoulderPitch": -20, "L.elbow": 20, "R.elbow": 20, headYaw: 15 * Math.sin(t * 2) } : { ...STAND, headYaw: -20 });
    face(h, t < T.satu3 ? "happy" : "wink");
  } else {
    h.root.position.set(...HERO);
    const atTripper = t >= T.aku0 && t < T.udah, atRoad = t >= T.pagi && t < T.kena;
    h.root.rotation.set(0, atTripper ? rotTo(0.3, 1) : atRoad ? FACE_ROAD : FACE_CAM, 0);
    const rub = 8 * Math.sin(t * 18), up = t >= T.terakhir && t < T.bum + 0.9, flickAt = t < T.pagi ? T.jentik0 : T.jentik;
    const FLICK = { ...STAND, "R.shoulderPitch": 85, "R.elbow": 10, "R.shoulderRoll": -10, headPitch: -4 };
    h.setPose(t < T.kekuatanku ? { ...STAND, headYaw: 10 * Math.sin(t * 1.3) }
      : t < T.cuma ? blend(STAND, SHRUG, seg(t, T.kekuatanku, T.kekuatanku + 0.2))
      : t < T.kes1 + 0.3 ? { ...STAND, "R.shoulderPitch": 80, "R.shoulderRoll": -20, "R.elbow": 10, headYaw: -15 }
      : t < T.kalau ? { ...STAND, headYaw: 30 * Math.sin(t * 0.8), headPitch: t >= T.hah && t < T.pak ? -25 : 0 }
      : t < T.aku0 ? blend(STAND, SHRUG, seg(t, T.kalau, T.kalau + 0.2))
      : t < T.jentik0 ? { ...STAND, "R.shoulderPitch": 60, "R.elbow": 40 }
      : t < T.udah ? FLICK
      : t < T.geng1 ? blend(STAND, SHRUG, seg(t, T.udah, T.udah + 0.2))
      : t < T.pagi ? { ...STAND, "L.shoulderRoll": 10, "R.shoulderRoll": 10, headYaw: -35, headPitch: 4 }
      : t < T.jentik ? { "L.shoulderPitch": 45 + rub, "R.shoulderPitch": 45 - rub, "L.elbow": 100, "R.elbow": 100, "L.shoulderRoll": -15, "R.shoulderRoll": -15, torsoPitch: 8, headPitch: 6 }
      : t < T.jentik + 0.6 ? FLICK
      : up ? { "L.shoulderRoll": 55, "R.shoulderRoll": 55, "L.elbow": 20, "R.elbow": 20, headPitch: -32, rootY: 0.05 * Math.sin(t * 40), "L.knee": 15, "R.knee": 15 }
      : t >= T.bum + 0.9 ? blend(STAND, SHRUG, seg(t, T.bum + 0.9, T.bum + 1.1))
      : { "L.shoulderPitch": 35, "R.shoulderPitch": 40, "L.elbow": 115, "R.elbow": 110, "L.shoulderRoll": 12, "R.shoulderRoll": 12, headPitch: -6, headYaw: -15 });
    face(h, t < T.kekuatanku ? "smile" : t < T.cuma ? "confused" : t < T.kes1 + 0.3 ? "wink" : t < T.kalau ? "happy" : t < T.aku0 ? "confused"
      : t < T.udah ? (t >= flickAt ? "wink" : "smile") : t < T.geng1 ? "confused" : t < T.pagi ? "angry" : t < T.jentik + 0.6 ? "wink"
      : t < T.kena ? "laugh" : t < T.terakhir ? "grimace" : up ? "shock" : "wink");
  }

  // the passer-by: walks away up the sidewalk and trips flat on the first "kesandung"; comes back toward the hero and trips on the second
  const tr = c.tripper;
  if (t < T.hah) {
    const fall = seg(t, T.kes1, T.kes1 + 0.35);
    tr.root.visible = true; tr.root.position.set(9.2, SW, 20 - 2.7 * Math.min(t, T.kes1) - 1.6 * fall); tr.root.rotation.set(fall * Math.PI / 2, Math.PI, 0);
    tr.setPose(t < T.kes1 ? walk(2 * Math.PI * 1.1 * t + Math.PI / 2) : blend({ "L.shoulderPitch": 120, "R.shoulderPitch": 120, "L.hipPitch": -20 }, { "L.shoulderPitch": 170, "R.shoulderPitch": 170 }, fall));
    face(tr, t < T.kes1 ? "happy" : "shock");
  } else if (t >= T.aku0 - 0.6 && t < T.pagi) {
    const fall = seg(t, T.kesB, T.kesB + 0.35);
    tr.root.visible = true; tr.root.position.set(8.2, SW, tripB(t) - 1.6 * fall); tr.root.rotation.set(fall * Math.PI / 2, Math.PI, 0);
    tr.setPose(t < T.kesB ? walk(2 * Math.PI * 1.1 * t) : t < T.kesB + 1 ? blend({ "L.shoulderPitch": 120, "R.shoulderPitch": 120, "L.hipPitch": -20 }, { "L.shoulderPitch": 170, "R.shoulderPitch": 170 }, fall) : LIE(t, 5));
    face(tr, t < T.kesB ? "happy" : "shock");
  } else tr.root.visible = false;

  // Bang Jaka: from "Pagi" pushes his cart, trips on "kesandung", slides into it on "nabrak", lies there; later he hugs a pole
  const j = c.jaka;
  if (later(t)) holdOn(j, HOLD_ON.jaka, t, 0);
  else {
    j.root.visible = t >= T.pagi - 0.1;
    const trip = seg(t, T.kes2, T.kes2 + 0.3);
    j.root.position.set(CART_X, 0.35 * trip, jakaZ(t)); j.root.rotation.set(trip * Math.PI / 2, 0, 0);
    j.setPose(t < T.kes2 ? { ...walk(2 * Math.PI * 1.0 * t), "L.shoulderPitch": 70, "R.shoulderPitch": 70, "L.elbow": 20, "R.elbow": 20, torsoPitch: 10 }
      : t < T.nabrak + 0.3 ? { "L.shoulderPitch": 165, "R.shoulderPitch": 165, "L.elbow": 10, "R.elbow": 10, "L.hipPitch": -25, "R.hipPitch": 10, "R.knee": 40 } : LIE(t));
    face(j, t < T.jentik ? "happy" : t < T.kes2 ? "confused" : t < T.nabrak + 0.3 ? "shock" : "sleepy");
  }
  // the cart: with him, a jolt on "nabrak", it tips onto its front; later it is gone
  const w = c.wagon; w.visible = t >= T.pagi - 0.1 && !later(t);
  w.position.set(CART_X, 0, cartZ(t) + 1.2); w.rotation.set((Math.PI / 2) * 0.86 * seg(t, T.nabrak, T.nabrak + 0.4), 0, 0);

  // Kang Asep: circles over the town, is hit, spins in the air shouting, falls through the roof; later he hugs the far pole
  const a = c.asep, ap = asepAt(t);
  if (later(t)) holdOn(a, HOLD_ON.asep, t, 1);
  else {
    a.root.visible = t < T.menjebol + 0.35;
    a.root.position.set(...ap.p);
    if (t < T.satu0) { const fa = t * 0.75; a.root.rotation.set(1.3, rotTo(-Math.sin(fa), Math.cos(fa)), -0.3); a.setPose(FLY); face(a, "laugh"); }
    else if (t < T.kena) { a.root.rotation.set(1.3, rotTo(1, -0.6), 0); a.setPose(FLY); face(a, "happy"); }
    else if (t < T.lalu0) { a.root.rotation.set(0.5 + 0.3 * Math.sin(t * 5), ap.spin, 0.3 * Math.sin(t * 7)); a.setPose(FLAIL(t)); face(a, t >= T.dia0 ? "angry" : "shock"); }
    else { a.root.rotation.set(1.0 + ap.spin * 0.4, ap.spin, 0.6 * Math.sin(ap.spin)); a.setPose(FLAIL(t)); face(a, "shock"); }
  }

  // Pak Bewok: flexes for "badannya sekeras baja", stands proud under the awning (the pieces bounce off him), a beam drops on him and he bounces over the
  // town and away, drops out of the sky into the tower, lies at its foot; later he hugs a tree
  const b = c.bewok;
  if (later(t)) holdOn(b, HOLD_ON.bewok, t, 2);
  else {
    const bp = bewokAt(t), down = t >= T.air1 + 0.5, flying = !!bp && t >= T.mental && !down;
    b.root.visible = !!bp;
    if (bp) b.root.position.set(...bp);
    b.root.rotation.set(flying ? (t - T.mental) * 9 : down ? -Math.PI / 2 : 0, flying || down ? rotTo(TOWER[0] - BEWOK[0], TOWER[2] - BEWOK[2]) : rotTo(-1, 0.35), 0);
    b.setPose(flying ? FLAIL(t, 2) : down ? LIE(t, 2)
      : t >= T.pak && t < T.geng ? blend(STAND, FLEX, seg(t, T.pak, T.pak + 0.3))
      : t >= T.menimpa ? { "L.shoulderRoll": 40, "R.shoulderRoll": 40, "L.elbow": 95, "R.elbow": 95, "L.shoulderPitch": -15, "R.shoulderPitch": -15, torsoPitch: -6, headPitch: -6 }
      : { ...STAND, "R.shoulderPitch": 25 + 10 * Math.sin(t * 3), "R.elbow": 70 });
    face(b, flying ? "shock" : down ? "sleepy" : t >= T.tapi ? "confused" : t >= T.menimpa ? "smile" : t >= T.pak && t < T.geng ? "wink" : "happy");
  }

  // Geng Kilat: race up the dry street (the town's powers); laugh at him and roll on the sidewalk; sprint up the flooded street, slip, slide; later they hug a tree
  c.gang.forEach((g, i) => {
    if (later(t)) { holdOn(g, HOLD_ON.gang[i], t, 3 + i); return; }
    if (t >= T.geng - 0.2 && t < T.dan + 0.3) {
      const z = RACE(i, t); g.root.visible = true; g.root.position.set(LANES[i], SW, z); g.root.rotation.set(0, 0, 0); g.setPose(sprint(z * 0.9 + i * 1.7, 1.2)); face(g, "laugh"); return;
    }
    if (t >= T.geng1 - 0.4 && t < T.pagi) {
      const [x, z] = GANG_SIT[i], roll = t >= T.guling + i * 0.12 && t < T.kekuatan - 0.1;   // they roll, then get up to point at him
      g.root.visible = true; g.root.position.set(x, SW + (roll ? 0.45 : 0), z);
      g.root.rotation.set(roll ? -Math.PI / 2 : 0, roll ? 0 : rotTo(1, 0.2), roll ? 0.35 * Math.sin(t * 9 + i) : 0);
      g.setPose(roll ? { ...LIE(t, i), "L.knee": 70, "R.knee": 70, "L.hipPitch": 60, "R.hipPitch": 60 } : LAUGH(t, i)); face(g, "laugh"); return;
    }
    g.root.visible = t >= T.geng2 - 0.2;
    if (!g.root.visible) return;
    const s = slipAt(i), z = gangZ(i, t);
    if (t < s) { g.root.position.set(LANES[i], 0.75, z); g.root.rotation.set(0, 0, 0); g.setPose(sprint(z * 0.9 + i * 1.7)); face(g, "laugh"); return; }
    const u = seg(t, s, s + 0.25), slide = Math.min(t - s, 1.9);
    g.root.position.set(LANES[i] + 0.4 * Math.sin(slide * 3 + i), 0.75 + 1.2 * Math.sin(Math.PI * Math.min(1, (t - s) / 0.35)) * (t - s < 0.35 ? 1 : 0), z);
    g.root.rotation.set(-u * Math.PI / 2, slide * (4 - slide * 1.6) * (i % 2 ? -1 : 1), 0);
    g.setPose(t - s < 0.6 ? { ...FLAIL(t, i), "L.hipPitch": 70, "R.hipPitch": 55 } : LIE(t, i)); face(g, t - s < 1.9 ? "shock" : "sleepy");
  });

  // the giant: strolls along the cross street behind the shop-houses (the town's powers); at the end walks in, stops, thumb up ("tenang, serahkan padaku"),
  // two big steps into the flooded junction, slips, falls flat: BOOM
  const gi = c.giant, fallA = giantFall(t), hookPart = t < T.kalau;
  gi.root.visible = (t >= T.dan - 0.3 && t < T.kalau) || (t >= T.terakhir - 0.1 && !later(t));
  gi.root.position.set(giantX(t), 0, -51); gi.root.rotation.set(hookPart ? 0 : fallA, Math.PI / 2, 0);
  gi.setPose(t >= T.bum ? { ...LIE(t * 0.3, 1), "L.shoulderPitch": 160, "R.shoulderPitch": 160 }
    : t >= T.ikut ? { ...FLAIL(t * 0.5, 1), "R.hipPitch": -70, "R.knee": 5, "L.knee": 30 }
    : giantWalking(t) ? { ...walk(giantX(t) * 0.3), rootY: 0 }
    : t >= T.dia1 && t < T.step1 ? blend(STAND, THUMB, seg(t, T.dia1, T.dia1 + 0.3)) : STAND);
  face(gi, t >= T.bum ? "sleepy" : t >= T.ikut ? "shock" : t >= T.dia1 && t < T.step1 ? "wink" : "happy");

  // the town's other powers (the hook): a man holds a motorbike over his head, a kid floats cross-legged over the street
  const lf = c.lifter, bob = 0.15 * Math.sin(t * 3.1), shake = later(t) && t >= T.satu3;
  lf.root.position.set(-7.6, SW, 3); lf.root.rotation.y = rotTo(0.6, 1);
  lf.setPose({ "L.shoulderPitch": 172, "R.shoulderPitch": 172, "L.elbow": 12, "R.elbow": 12, "L.knee": shake ? 30 : 12, "R.knee": shake ? 30 : 12, rootY: bob * 0.4 + (shake ? 0.05 * Math.sin(t * 47) : 0) });
  c.lifted.position.set(-7.6, 4.25 + bob * 0.4, 3); c.lifted.rotation.set(0, Math.PI / 2 + 0.6, 0.1 * Math.sin(t * 2));
  face(lf, shake ? "shock" : t >= T.banjir && !later(t) ? "shock" : "laugh");
  const fl = c.floater; fl.root.visible = !later(t);
  fl.root.position.set(-2.5, 6 + 0.3 * Math.sin(t * 1.7), -16); fl.root.rotation.y = rotTo(0.3, 1); fl.setPose({ ...SIT, headYaw: 15 * Math.sin(t * 0.9) }); face(fl, t >= T.banjir ? "shock" : "happy");
  // two walkers on the sidewalks, up and down the street (a 60-stud loop); later they hold on to each other
  c.walkers.forEach((wk, i) => {
    if (later(t)) {
      wk.root.position.set(6.0, SW, -12 - i * 1.1); wk.root.rotation.set(0, i ? Math.PI : 0, 0);
      wk.setPose(t < T.satu3 ? { ...STAND, headYaw: -40 } : blend(STAND, CLING(t, 7 + i), seg(t, T.satu3, T.satu3 + 0.15))); face(wk, t < T.satu3 ? "grimace" : "shock"); return;
    }
    const d = (t * (i ? 1.8 : 2.2)) % 60, z = i ? -30 + d : 30 - d;
    wk.root.position.set(i ? -9.2 : 8.2, SW, z); wk.root.rotation.set(0, i ? 0 : Math.PI, 0); wk.setPose(walk(2 * Math.PI * (0.9 + i * 0.05) * t + i)); face(wk, "smile");
  });
};

// ---------- the moving set pieces ----------
/** Pak Bewok's steel shop: a one-storey shop with a gable roof (Asep breaks through on "menjebol", its 6 slabs cave in on "Atapnya"), an awning over the
    sidewalk (3 pieces that fall on him on "menimpa"; the middle one bounces off his steel head), and a roof beam that drops on him on "Tapi" and bounces him off */
const Kios: React.FC<{ t: number }> = ({ t }) => {
  const k = useMemo(() => {
    const root = new THREE.Group(), shop = new THREE.Group(); shop.position.set(KIOS.x, 0, KIOS.z); shop.rotation.y = -Math.PI / 2; root.add(shop);
    box(shop, [8, 5, 0.3], [0, 2.5, -4.35], M("#8fd6c8")); for (const s of [-1, 1]) box(shop, [0.3, 5, 9], [s * 3.85, 2.5, 0], M("#8fd6c8"));
    box(shop, [8, 0.1, 9], [0, 0.05, 0], M("#5b5f68"));
    for (const s of [-1, 1]) box(shop, [0.5, 5, 0.5], [s * 3.7, 2.5, 4.3], M("#5b5f68"));
    box(shop, [8, 1, 0.3], [0, 4.5, 4.4], label("BESI BEWOK", "#3a3a40", "#ffd23f", 512, 112));
    for (let n = 0; n < 3; n++) box(shop, [6.4, 0.12, 0.8], [0, 0.8 + n * 1.1, -3.7], M("#8a5a30"));
    for (let n = 0; n < 12; n++) rod(shop, [-3 + n * 0.5, 0.95 + (n % 3) * 1.1, -3.6], [-3 + n * 0.5, 1.6 + (n % 3) * 1.1, -3.6], 0.08, "#b9bcc2");
    box(shop, [1.4, 0.6, 0.7], [1.5, 1.2, 0], M("#3a3a40")); box(shop, [0.6, 0.9, 0.5], [1.5, 0.45, 0], M("#3a3a40"));          // the anvil
    const slabs: THREE.Mesh[] = [], ang = Math.atan2(2.6, 4.8), len = Math.hypot(2.6, 4.8);
    for (const side of [-1, 1]) for (let n = 0; n < 3; n++) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(2.86, 0.25, len), M(n % 2 ? "#c8402f" : "#e8532a")); s.castShadow = true;
      s.position.set(-2.87 + n * 2.87, 5 + 1.3, side * 2.4); s.rotation.x = side * ang; s.userData.home = s.position.clone(); s.userData.rot = s.rotation.x; s.userData.k = slabs.length; shop.add(s); slabs.push(s);
    }
    const awning = [-2.67, 0, 2.67].map((dz, n) => { const p = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.2, 2.6), M(n % 2 ? "#ffffff" : "#26a944")); p.castShadow = true; p.userData.dz = dz; root.add(p); return p; });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 5.5), M("#6b4a2b")); beam.castShadow = true; root.add(beam);
    return { root, slabs, awning, beam };
  }, []);
  const g = 20, rest = 0.6;
  k.slabs.forEach((s) => {
    const t0 = T.atapnya + s.userData.k * 0.04, u = t - t0, home = s.userData.home as THREE.Vector3;
    if (u < 0) { s.position.copy(home); s.rotation.set(s.userData.rot, 0, 0); return; }
    s.position.set(home.x + (hash(s.userData.k, 1, 1) - 0.5) * 1.5 * Math.min(u, 0.4), Math.max(rest + 0.25 * (s.userData.k % 3), home.y - 0.5 * g * u * u), home.z * (1 - 0.5 * Math.min(1, u / 0.5)));
    s.rotation.set(s.userData.rot * (1 - Math.min(1, u / 0.5)) + 0.3 * (hash(s.userData.k, 2, 2) - 0.5), 0, 0.4 * (hash(s.userData.k, 3, 3) - 0.5) * Math.min(1, u / 0.5));
  });
  k.awning.forEach((p, n) => {
    const u = t - T.menimpa, z = KIOS.z + p.userData.dz, x = 9.05;
    if (u < 0) { p.position.set(x, 4.2, z); p.rotation.set(0, 0, 0); return; }
    if (n !== 1) { const y = Math.max(SW + 0.1, 4.2 - 0.5 * g * u * u); p.position.set(x, y, z); p.rotation.set(0, 0, (n ? -1 : 1) * 0.25 * Math.min(1, u / 0.6)); return; }
    const hit = 0.18, s = u - hit;                                                                // the middle piece hits his head and bounces off toward the street
    if (s < 0) { p.position.set(x, 4.2 - 0.5 * g * u * u, z); p.rotation.set(0, 0, 0); return; }
    p.position.set(x - 4 * Math.min(s, 1.1), Math.max(SW + 0.1, 3.85 + 7 * s - 0.5 * g * s * s), z); p.rotation.set(0, 0, Math.min(s, 1.1) * 6);
  });
  const bu = t - (T.tapi + 0.05), hitAt = T.mental - (T.tapi + 0.05), beam = k.beam;
  beam.visible = bu >= 0 && !later(t);
  if (bu < hitAt) beam.position.set(BEWOK[0], 9.5 - (9.5 - 3.9) * Math.max(0, bu / hitAt) ** 2, BEWOK[2]);
  else { const s = bu - hitAt; beam.position.set(BEWOK[0] - 1.6 * Math.min(s, 0.5), Math.max(0.45, 3.9 + 4 * s - 0.5 * g * s * s), BEWOK[2]); beam.rotation.set(0, 0, Math.min(s, 0.6) * 4); }
  return <primitive object={k.root} />;
};
/** the cilok: out of the tipped cart's pot on "Cilok", one to Asep's face (and stuck there until he lands), the rest up and back down; the pot lid flies off */
const Cilok: React.FC<{ t: number }> = ({ t }) => {
  const g = useMemo(() => {
    const root = new THREE.Group();
    for (let k = 0; k < 18; k++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 1), M(k % 4 ? "#e9dcc0" : "#d8c49e")); b.castShadow = true; root.add(b); }
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 12), M("#b9bcc2")); lid.userData.lid = true; root.add(lid);
    return root;
  }, []);
  g.children.forEach((b, k) => {
    if (b.userData.lid) { const s = t - T.cilok; b.visible = s >= 0 && s < 1.6; b.position.set(POT[0] + 1.5 * s, POT[1] + 0.4 + 11 * s - 6 * s * s, POT[2] + 0.8 * s); b.rotation.set(s * 9, 0, s * 5); return; }
    if (k === 0 && t >= T.kena) { const p = asepAt(t).p; b.visible = t < T.menjebol; b.position.set(p[0], p[1] + 0.3, p[2] + 0.6); return; }
    const p = cilokAt(k, t, (a, c) => hash(a, c, 7)); b.visible = !!p && t < T.satu0 + 2; if (p) b.position.set(...p); b.rotation.set(t * 7 + k, t * 5, 0);
  });
  return <primitive object={g} />;
};
/** the domino contest on the plaza: ten dominoes, each 1.5 times the one before, toppled from the smallest by a stray rolling cilok; a sign behind */
const Dominoes: React.FC<{ t: number }> = ({ t }) => {
  const g = useMemo(() => {
    const root = new THREE.Group(), pivots: THREE.Group[] = [];
    DOMINOES.forEach((d) => {
      const pv = new THREE.Group(); pv.position.set(d.x + d.th / 2, 0.12, DOM.z); root.add(pv); pivots.push(pv);
      const w = 0.5 * d.h, body = new THREE.Mesh(new THREE.BoxGeometry(d.th, d.h, w), M("#f4f1ea")); body.position.set(-d.th / 2, d.h / 2, 0); body.castShadow = true; pv.add(body);
      box(pv, [d.th * 1.04, d.h * 0.03, w * 0.9], [-d.th / 2, d.h / 2, 0], M("#1a1410"));
      for (const [py, pz] of [[0.25, -0.15], [0.25, 0.15], [0.75, 0], [0.62, -0.15], [0.88, 0.15]]) box(pv, [d.th * 1.06, d.h * 0.07, d.h * 0.07], [-d.th / 2, d.h * py, w * pz * 1.6], M("#1a1410"));
    });
    for (const x of [DOM.x0 + 3, DOM.x0 + 13]) rod(root, [x, 0, DOM.z - 4], [x, 6.5, DOM.z - 4], 0.15, "#8a8f98");
    box(root, [10.5, 1.8, 0.2], [DOM.x0 + 8, 5.6, DOM.z - 4], label("LOMBA DOMINO", "#7a5cc8", "#ffffff", 1024, 160));
    const ball = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16, 1), M("#e9dcc0")); ball.userData.ball = true; root.add(ball);
    return { root, pivots, ball };
  }, []);
  g.root.visible = t >= T.di - 0.5 && !later(t);
  g.pivots.forEach((pv, k) => { pv.rotation.z = -domAngle(k, t); });
  const x = rollX(t);
  g.ball.position.set(x, 0.28, DOM.z); g.ball.rotation.z = -x * 6;
  return <primitive object={g.root} />;
};
/** the water tower: four legs, braces, a tank with its sign; it leans on "miring" and tips over on its leg toward the junction on "lalu roboh", landing in a splash */
const Tower: React.FC<{ t: number }> = ({ t }) => {
  const g = useMemo(() => {
    const root = new THREE.Group(); root.position.set(TOWER[0], 0, TOWER[2]); root.rotation.y = Math.atan2(-TOWER_DIR[1], TOWER_DIR[0]);
    const tilt = new THREE.Group(); tilt.position.x = 2.6; root.add(tilt);
    const t0 = new THREE.Group(); t0.position.x = -2.6; tilt.add(t0);
    for (const [x, z] of [[-2.6, -2.6], [2.6, -2.6], [-2.6, 2.6], [2.6, 2.6]]) rod(t0, [x, 0, z], [x * 0.78, 16, z * 0.78], 0.22, "#8a8f98");
    for (let y = 4; y < 16; y += 4) { const r = 2.6 - (y / 16) * 0.57; for (const [a, b] of [[[-r, -r], [r, -r]], [[r, -r], [r, r]], [[r, r], [-r, r]], [[-r, r], [-r, -r]]]) rod(t0, [a[0], y, a[1]], [b[0], y, b[1]], 0.1, "#8a8f98"); }
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, 5, 16), M("#e8e2d4")); tank.position.y = TANK_H; tank.castShadow = true; t0.add(tank);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(3.65, 3.65, 1.1, 16), M("#1d78d8")); band.position.y = TANK_H - 0.4; t0.add(band);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(3.9, 1.8, 16), M("#c8402f")); cap.position.y = TANK_H + 3.4; t0.add(cap);
    box(t0, [0.2, 1.6, 4.4], [-3.75, TANK_H + 0.9, 0], label("AIR KOTA", "#ffffff", "#1d78d8", 512, 160));
    for (let y = 0.6; y < 16; y += 0.8) box(t0, [0.08, 0.08, 1.0], [2.25, y, 0], M("#3a3a40"));
    return { root, tilt };
  }, []);
  g.tilt.rotation.z = -towerFall(t);
  return <primitive object={g.root} />;
};
/** the flood: the junction and the plaza fill from the splash; on "Banjir" the wave runs down the main street toward the camera, foam on its front */
const Flood: React.FC<{ t: number }> = ({ t }) => {
  const g = useMemo(() => {
    const water = new THREE.MeshStandardMaterial({ color: "#3c9be0", roughness: 0.25, metalness: 0.05, transparent: true, opacity: 0.86 });
    const root = new THREE.Group(), unit = new THREE.BoxGeometry(1, 1, 1);
    const pool = new THREE.Mesh(unit, water); pool.userData.pool = true; root.add(pool);
    const street = new THREE.Mesh(unit, water); street.userData.street = true; root.add(street);
    const wave = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 20, 10, 1, false, 0, Math.PI), water); wave.rotation.z = Math.PI / 2; wave.userData.wave = true; root.add(wave);
    const foam = new THREE.Mesh(new THREE.BoxGeometry(20.4, 0.35, 1.2), M("#e8f6ff")); foam.userData.foam = true; root.add(foam);
    return root;
  }, []);
  g.visible = flooded(t);
  const rise = Math.min(1, (t - SPLASH_AT) / 0.5), lvl = 0.75 * rise, front = Math.min(95, floodFront(t));
  g.children.forEach((c) => {
    if (c.userData.pool) { c.scale.set(150, lvl, 32); c.position.set(-15, lvl / 2, -60); }
    if (c.userData.street) { const len = Math.max(0.01, front + 44); c.visible = front > -44; c.scale.set(20, 0.75, len); c.position.set(0, 0.375, -44 + len / 2); }
    if (c.userData.wave || c.userData.foam) { c.visible = t >= T.banjir && front < 95; c.position.set(0, c.userData.foam ? 1.6 : 0.7, front + (c.userData.foam ? 0.1 : 0)); }
  });
  return <primitive object={g} />;
};

const fx = (p: V3): V3 => [p[0] / 2, p[1] / 2, p[2] / 2];   // the hyperbole kit is in metres; a metre is 2 studs here (a person 1.7 m, 3.4 studs)
const SPRAY = { color: "#e8f6ff", shade: "#5aa8e0" }, DUST = { color: "#f4e6cc", shade: "#c9a27a" };

const Stage: React.FC<{ t: number }> = ({ t }) => {
  const { camera, scene } = useThree();
  const world = useMemo(() => { const g = new THREE.Group(), cast = castTown(); g.add(buildTown(), cast.g); return { g, cast }; }, []);
  animate(world.cast, t);
  world.g.updateMatrixWorld(true);
  const hand = handAt(world.cast.hero, "R");
  const kick = (at: number, k: number, d = 0.15) => (t >= at && t < at + 0.6 ? k * Math.exp(-(t - at) / d) : 0);
  const steps = giantWalking(t) && t >= T.si ? 0.08 * Math.abs(Math.sin((t - T.si) * 6)) : 0;
  const shake = steps + kick(T.menjebol, 0.15) + kick(T.air1, 0.2) + kick(SPLASH_AT, 0.3) + kick(T.bum, 0.7, 0.2) + kick(T.nabrak, 0.08) + kick(T.step1 + 0.45, 0.25) + kick(T.step2 + 0.45, 0.3);
  const cam = camAt(t);
  camera.position.set(cam.pos[0] + shake * Math.sin(t * 83), cam.pos[1] + shake * Math.sin(t * 101), cam.pos[2]); camera.lookAt(...cam.look);
  (camera as THREE.PerspectiveCamera).fov = cam.fov ?? 44; camera.updateProjectionMatrix();
  useLayoutEffect(() => { scene.fog = new THREE.Fog(P.fog, 140, 460); }, [scene]);
  const bodyAt = giantX(T.bum) + 11, kesZ = jakaZ(T.kes2), trail = (s: number) => fx(bewokAt(s) ?? GONE_P);
  return (
    <>
      <color attach="background" args={[P.sky]} />
      <hemisphereLight args={[P.hemiSky, P.hemiGround, P.hemi]} />
      <directionalLight position={[-40, 60, 50]} color={P.sun} intensity={P.sunI} castShadow shadow-mapSize={[4096, 4096]} shadow-bias={-0.0005}
        shadow-camera-left={-70} shadow-camera-right={70} shadow-camera-top={70} shadow-camera-bottom={-70} shadow-camera-far={280} />
      <primitive object={world.g} />
      <Kios t={t} />
      <Cilok t={t} />
      <Dominoes t={t} />
      <Tower t={t} />
      <Flood t={t} />
      <group scale={2}>
        <DustCloud p={fx([9.2, 0.6, 20 - 2.7 * T.kes1 - 2.4])} t={t} at={T.kes1 + 0.33} size={0.3} spread={0.8} />
        <Twinkle p={fx([BEWOK[0] - 0.4, 3.3, BEWOK[2] + 0.3])} t={t} at={T.baja} size={0.5} />
        <Twinkle p={fx(hand)} t={t} at={T.jentik0} size={0.6} />
        <DustCloud p={fx([8.2, 0.6, tripB(T.kesB) - 2.4])} t={t} at={T.kesB + 0.33} size={0.3} spread={0.8} />
        <Twinkle p={fx(hand)} t={t} at={T.jentik} size={0.6} />
        <Burst p={fx([CART_X, 0.6, kesZ + 0.3])} t={t} at={T.kes2} size={0.4} />
        <Burst p={fx([CART_X, 1.5, cartZ(T.nabrak)])} t={t} at={T.nabrak} size={0.8} />
        <DustCloud p={fx([CART_X, 0.6, cartZ(T.nabrak) + 1.5])} t={t} at={T.nabrak + 0.38} size={0.25} spread={0.8} {...DUST} />
        <Burst p={fx(POT)} t={t} at={T.cilok} size={0.7} />
        <Burst p={fx(ASEP_HIT)} t={t} at={T.kena} size={0.7} />
        <Burst p={fx(ROOF)} t={t} at={T.menjebol} size={1.0} />
        <DustCloud p={fx([KIOS.x, 3, KIOS.z])} t={t} at={T.atapnya + 0.2} size={0.6} n={8} spread={2} {...DUST} life={1.2} />
        <Burst p={fx([BEWOK[0], 3.8, BEWOK[2]])} t={t} at={T.menimpa + 0.18} size={0.5} />
        <Twinkle p={fx([BEWOK[0] - 0.4, 3.3, BEWOK[2] + 0.3])} t={t} at={T.badannya + 0.3} size={0.5} />
        <Burst p={fx([BEWOK[0], 3.9, BEWOK[2]])} t={t} at={T.mental} size={0.7} />
        <Burst p={fx(BOUNCE)} t={t} at={BOUNCE_AT} size={0.6} />
        <Trail path={trail} t={t} from={T.mental} to={GONE_AT - 0.05} size={0.4} />
        <Streaks path={trail} t={t} from={T.mental} to={GONE_AT - 0.05} len={2.2} r={0.8} />
        <Burst p={fx([DOMINOES[0].x - 0.3, 0.5, DOM.z])} t={t} at={DOMINOES[0].s} size={0.25} />
        <DustCloud p={fx([DOMINOES[9].x + 8, 0.4, DOM.z])} t={t} at={DOMINOES[9].s + DOMINOES[9].d} size={0.6} spread={3} {...DUST} />
        <Trail path={trail} t={t} from={T.lalu1} to={T.air1} size={0.4} />
        <Burst p={fx(TANK_HIT)} t={t} at={T.air1} size={1.4} />
        <Burst p={fx(SPLASH)} t={t} at={SPLASH_AT} size={2.2} />
        <Shockwave p={fx([SPLASH[0], 0.8, SPLASH[2]])} t={t} at={SPLASH_AT} r={6} shards={14} color={SPRAY.color} shard={SPRAY.shade} />
        <DustCloud p={fx(SPLASH)} t={t} at={SPLASH_AT + 0.05} size={2} n={14} spread={6} {...SPRAY} life={1.4} />
        {[0, 1, 2].map((i) => <DustCloud key={i} p={fx([LANES[i], 0.9, gangZ(i, slipAt(i))])} t={t} at={slipAt(i)} size={0.5} spread={1.2} {...SPRAY} />)}
        {[T.step1, T.step2].map((s, i) => <DustCloud key={`s${i}`} p={fx([giantX(s + 0.5) + 2, 0.9, -51])} t={t} at={s + 0.45} size={1.0} spread={3} {...SPRAY} />)}
        <DustCloud p={fx([giantX(T.ikut) + 2, 0.9, -51])} t={t} at={T.ikut} size={1.2} spread={3} {...SPRAY} />
        <Burst p={fx([bodyAt, 2, -51])} t={t} at={T.bum} size={3} />
        <Shockwave p={fx([bodyAt, 0.8, -51])} t={t} at={T.bum} r={16} shards={22} color={SPRAY.color} shard={SPRAY.shade} />
        <DustCloud p={fx([bodyAt, 2, -51])} t={t} at={T.bum + 0.05} size={1.6} n={12} spread={8} {...SPRAY} life={1.8} />
      </group>
    </>
  );
};

// ---------- the words (B147): the hook claim on bricks at frame 0 (it leaves when said, back over the last 0.5 s: the loop), the chain's combo counter, the fact's number ----------
const HOOK: [string, boolean?][][] = [[["KEKUATANKU"]], [["CUMA"], ["BIKIN"]], [["KESANDUNG", true]]];
const hookAlpha = (t: number) => (t < T.hookEnd - 0.3 ? 1 : t < T.hookEnd ? 1 - (t - (T.hookEnd - 0.3)) / 0.3 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.5) : 0);
const Combo: React.FC<{ t: number }> = ({ t }) => {
  const n = COMBO.filter((c) => t >= c).length;
  return n && t < TOTAL - 0.5 ? <BlockTag text={`KOMBO ${n}`} t={t} a={COMBO[n - 1]} b={TOTAL} top={260} size={72} color="#e8322a" /> : null;
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / FPS, pt = t >= LOOP_AT ? t - LOOP_AT : held(t);
  return (
    <AbsoluteFill style={{ backgroundColor: P.sky }}>
      <ImpactFrame t={t} at={[T.nabrak, T.kena, T.menjebol, T.air1, T.bum]}>
        <ThreeCanvas width={W} height={H} shadows camera={{ fov: 44, near: 0.1, far: 900 }} gl={{ antialias: true }}>
          <Stage t={pt} />
        </ThreeCanvas>
      </ImpactFrame>
      <SpeedLines t={t} from={T.kekuatanku} to={T.kekuatanku + 0.3} cx={0.6} cy={0.45} />
      <SpeedLines t={t} from={T.jentik0} to={T.jentik0 + 0.45} cx={0.5} cy={0.45} />
      <SpeedLines t={t} from={T.geng} to={T.geng + 0.6} cx={0.5} cy={0.5} ink={false} />
      <SpeedLines t={t} from={T.jentik} to={T.jentik + 0.45} cx={0.45} cy={0.45} />
      <SpeedLines t={t} from={T.mental} to={T.mental + 0.5} cx={0.5} cy={0.45} />
      <SpeedLines t={t} from={T.geng2} to={T.geng2 + 0.5} cx={0.5} cy={0.5} ink={false} />
      <SpeedLines t={t} from={T.bum + 0.15} to={T.bum + 0.8} cx={0.5} cy={0.5} />
      <BlockTitle rows={HOOK} t={t} alpha={hookAlpha(t)} />
      <Combo t={t} />
      <BlockTag text="1,5 KALI" t={t} a={T.satu} b={T.lalu1} top={430} size={110} />
      <BlockCaptions words={READ} t={t >= LOOP_AT ? t - LOOP_AT : t} />
    </AbsoluteFill>
  );
};
