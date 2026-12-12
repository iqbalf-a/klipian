/* Semua orang di kota ini punya kekuatan super, kekuatanku cuma bikin orang kesandung (look blocky, B146, DESIGN.md section 14 g): Blok Town's main street, where
   everyone has a power: a man flies to the market, a stall keeper lights his stove with his breath, a kid floats, a man lifts a motorbike. Geng Kilat charges
   down the street as fast as a motorbike; the hero's aura blazes to the sky in an anime build-up and gives out one small pebble. The leader's foot finds it:
   running twice as fast, the three come down with four times the energy of motion (Ek = 1/2 m v^2, Wikipedia Energi kinetik) and leave a crater. Now they
   tiptoe past him. Every time comes from the voice (words.json via cast.ts); the hook lines and the one-word Captions are the ricks example's; the hyperbole
   (B115, section 14 c): the dash with streaks and a trail, a light-column aura (not the flame aura of the earlier test), the trip as an impact frame with a
   hit-stop, the slow-motion tumble, the crash as a burst, a shockwave, a dust cloud and a crater, dizzy stars; the outro is the first shot again (the loop). */
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Avatar15 } from "../../src/blocky/r15.ts";
import { box, hash, TONE } from "../../src/blocky/lowpoly.ts";
import type { CharacterDef } from "../../src/blocky/types.ts";
import { blend, face, M, motorbike, person, PS, seg, STAND, walk, type V3 } from "../../src/blocky/kit.ts";
import { BASE } from "../../src/BlockyBase.tsx";
import { Burst, DustCloud, ImpactFrame, Shockwave, SpeedLines, Streaks, Trail, Twinkle } from "../../src/ricks3/hyper.tsx";
import { Captions, type CapWord } from "../../src/ricks3/Captions.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { buildTown } from "./world.ts";
import { BURNER, CRATER, HERO, LAG, LANES, LAND_AT, LOOP_AT, MARKET_LAND, OCID, PEBBLE, RIDER_X, SW, T, TOTAL, camAt, darmaAt, darmaU, flightAt, held, leaderZ, riderZ, sneakAt, tripAt } from "./cast.ts";

export const story = storyJson as unknown as StoryT;
const FPS = 30, W = 1080, H = 1920, P = TONE;
const READ = WORDS as CapWord[];
const rotTo = (dx: number, dz: number) => Math.atan2(dx, dz);   // rotation.y that faces (dx, dz); 0 faces +z
const lerpA = (a: number, b: number, u: number) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * u;
const FACE_CAM = rotTo(-0.75, 1), FACE_GANG = rotTo(-0.6, -1);

// ---------- the cast (all drawn for this video; the hero is the Blok Town mascot, the only one with the "two block" hair, section 14 a) ----------
const HERO_DEF: Partial<CharacterDef> = { ...BASE, hair: { style: "two block", color: BASE.hair.color } };
const DARMA: Partial<CharacterDef> = { skin: "#c98f68", hair: { style: "jambul", color: "#1d1a1c" }, accessories: [],
  outfit: { torso: { kind: "plain", color: "#c8402f" }, sleeves: { color: "#c8402f" }, legs: { color: "#2b3a67", shoes: "#f2f0ee" } } };
const OCID_DEF: Partial<CharacterDef> = { skin: "#b9805a", hair: { style: "cepak", color: "#1d1a1c" }, accessories: [{ kind: "kupluk", color: "#26a944" }],
  outfit: { torso: { kind: "plain", color: "#ffffff" }, sleeves: { color: "#ffffff", length: 0.35 }, legs: { color: "#6b4a2b", shoes: "#2c2c31" } } };
const KILAT = (hair: string, skin: string, acc: CharacterDef["accessories"]): Partial<CharacterDef> => ({ skin, hair: { style: hair, color: "#1d1a1c" }, accessories: acc, pantsStripe: "#f2c230",
  outfit: { torso: { kind: "stripes", color: "#1d1a1c", color2: "#f2c230", bands: 3 }, sleeves: { color: "#1d1a1c" }, legs: { color: "#1d1a1c", shoes: "#f2c230" } } });
const GANG_DEFS = [KILAT("runcing", "#e8b48c", []), KILAT("gondrong", "#a86f4c", [{ kind: "kacamata", color: "#1d1a1c" }]), KILAT("mangkok", "#d9a07a", [{ kind: "topi", color: "#f2c230" }])];

const castTown = () => {
  const g = new THREE.Group();
  const add = (a: Avatar15, s = PS) => { a.root.scale.setScalar(s); a.root.rotation.order = "YXZ"; g.add(a.root); return a; };
  const hero = add(person(2, "smile", HERO_DEF)), darma = add(person(5, "happy", DARMA)), ocid = add(person(7, "happy", OCID_DEF));
  const gang = GANG_DEFS.map((d, i) => add(person(20 + i, "angry", d)));
  const tripper = add(person(9, "happy", { accessories: [{ kind: "topi", color: "#1d78d8" }] }));
  const lifter = add(person(11, "laugh", { outfit: { torso: { kind: "plain", color: "#26a944" }, sleeves: { color: "#26a944", length: 0.35 }, legs: { color: "#3a3a40", shoes: "#2c2c31" } } }));
  const floater = add(person(4, "happy", { accessories: [{ kind: "kupluk", color: "#ff8fb1" }] }), PS * 0.8);
  const flier = add(person(13, "laugh", { outfit: { torso: { kind: "plain", color: "#7a5cc8" }, sleeves: { color: "#7a5cc8" }, legs: { color: "#c8b08a", shoes: "#2c2c31" } } }));
  const rider = add(person(6, "smile", { accessories: [{ kind: "topi", color: "#f2c230" }] }));
  const walkers = [add(person(14, "smile")), add(person(15, "smile"))];
  const folk = [16, 17, 18].map((k) => add(person(k, "smile")));
  const lifted = new THREE.Group(); motorbike(lifted, [0, 0, 0], 0, "#2bb5a8", PS); g.add(lifted);
  const bike = new THREE.Group(); motorbike(bike, [0, 0, 0], 0, "#e8322a", PS); g.add(bike);
  return { g, hero, darma, ocid, gang, tripper, lifter, floater, flier, rider, walkers, folk, lifted, bike };
};
type Cast = ReturnType<typeof castTown>;

const sprint = (ph: number, k = 1) => {
  const s = Math.sin(ph), c = Math.cos(ph);
  return { torsoPitch: 22 * k, headPitch: -14 * k, "L.shoulderPitch": 75 * s * k, "R.shoulderPitch": -75 * s * k, "L.elbow": 95, "R.elbow": 95,
    "L.hipPitch": -60 * s * k + 10, "R.hipPitch": 60 * s * k + 10, "L.knee": 15 + Math.max(0, -c) * 90 * k, "R.knee": 15 + Math.max(0, c) * 90 * k, rootY: Math.abs(c) * 0.35 * k };
};
const FLY = { "R.shoulderPitch": 170, "R.elbow": 5, "L.shoulderPitch": 10, "L.elbow": 20, "L.hipPitch": 5, "R.hipPitch": -5, "R.knee": 25 };
const SIT = { "L.hipPitch": 85, "R.hipPitch": 85, "L.knee": 95, "R.knee": 95, "L.shoulderPitch": 35, "R.shoulderPitch": 35, "L.elbow": 45, "R.elbow": 45 };
const RIDE = { "L.hipPitch": 75, "R.hipPitch": 75, "L.knee": 75, "R.knee": 75, "L.shoulderPitch": 60, "R.shoulderPitch": 60, "L.elbow": 20, "R.elbow": 20 };
const v3 = new THREE.Vector3();
const handAt = (a: Avatar15, s: "L" | "R"): V3 => { a.handAnchor(s).getWorldPosition(v3); return [v3.x, v3.y, v3.z]; };
const panic = (t: number) => t >= T.menyerbu && t < T.tapi, cheer = (t: number) => t >= T.tenaga && t < T.sekarang;

const animate = (c: Cast, t: number) => {
  // the hero: smiling; "Kekuatanku" he points, the passer-by trips, he shrugs; he braces at the shout, powers up, thrusts his hand, a pebble; shock; the laugh; arms folded
  const h = c.hero; h.root.position.set(...HERO);
  h.root.rotation.y = lerpA(FACE_CAM, FACE_GANG, seg(t, T.teriak - 0.3, T.teriak) * (1 - seg(t, T.hehe - 0.25, T.hehe)));
  const rumble = t >= T.auraku && t < T.keluar ? 0.05 * Math.sin(t * 70) : 0;
  const POWER = { "L.hipPitch": 30, "R.hipPitch": 30, "L.knee": 55, "R.knee": 55, rootY: -0.45 + rumble, torsoPitch: 10, "L.shoulderPitch": -25, "R.shoulderPitch": -25, "L.elbow": 100, "R.elbow": 100, "L.shoulderRoll": 20, "R.shoulderRoll": 20, headPitch: -8 };
  const SHRUG = { "L.shoulderRoll": 45, "R.shoulderRoll": 45, "L.elbow": 90, "R.elbow": 90, headRoll: 12 };
  h.setPose(t < T.kekuatanku ? { ...STAND, headYaw: 10 * Math.sin(t * 1.3) }
    : t < T.kesandung + 0.2 ? { ...STAND, "R.shoulderPitch": 80, "R.shoulderRoll": -20, "R.elbow": 10, headYaw: -15 }
    : t < T.teriak - 0.3 ? blend(STAND, SHRUG, seg(t, T.kesandung + 0.2, T.kesandung + 0.45))
    : t < T.auraku ? { "L.shoulderRoll": 30, "R.shoulderRoll": 30, "L.elbow": 40, "R.elbow": 40, rootY: -0.1 }
    : t < T.keluar ? blend(STAND, POWER, seg(t, T.auraku, T.auraku + 0.4))
    : t < T.satu ? { ...POWER, "R.shoulderPitch": 90, "R.elbow": 0, "R.shoulderRoll": 0, rootY: -0.3 }
    : t < T.tapi ? blend({ ...POWER, "R.shoulderPitch": 90, "R.elbow": 0, "R.shoulderRoll": 0, rootY: -0.3 }, SHRUG, seg(t, T.kecil, T.kecil + 0.4))
    : t < T.hehe ? { "L.shoulderRoll": 35, "R.shoulderRoll": 35, "L.elbow": 30, "R.elbow": 30, headPitch: -4 }
    : t < T.sekarang ? { "L.shoulderRoll": 40, "R.shoulderRoll": 40, "L.shoulderPitch": -10, "R.shoulderPitch": -10, "L.elbow": 105, "R.elbow": 105, torsoPitch: -8, headPitch: -10, rootY: 0.08 * Math.abs(Math.sin((t - T.hehe) * 12)) }
    : { "L.shoulderPitch": 35, "R.shoulderPitch": 40, "L.elbow": 115, "R.elbow": 110, "L.shoulderRoll": 12, "R.shoulderRoll": 12, headPitch: -6, headYaw: -20 });
  face(h, t < T.kekuatanku ? "smile" : t < T.kesandung + 0.3 ? "wink" : t < T.teriak - 0.3 ? "grimace" : t < T.auraku ? "shock" : t < T.satu ? "angry" : t < T.kecil ? "confused"
    : t < T.tapi ? "grimace" : t < T.hehe ? "shock" : t < T.sekarang ? "laugh" : t < T.pelan ? "smile" : "wink");

  // the passer-by in the hook: walks past the hero and trips flat on "kesandung"
  const tr = c.tripper, fall = seg(t, T.kesandung, T.kesandung + 0.35);
  tr.root.visible = t < T.bang;
  tr.root.position.set(9.2, SW, 20 - 2.7 * Math.min(t, T.kesandung) - 1.6 * fall); tr.root.rotation.set(fall * Math.PI / 2, Math.PI, 0);   // walks away from the camera, falls flat ahead
  tr.setPose(t < T.kesandung ? walk(2 * Math.PI * 1.1 * t + Math.PI / 2) : blend({ "L.shoulderPitch": 120, "R.shoulderPitch": 120, "L.hipPitch": -20 }, { "L.shoulderPitch": 170, "R.shoulderPitch": 170 }, fall));
  face(tr, t < T.kesandung ? "happy" : "shock");

  // Bang Darma flies over the street to the market and lands, turns, waves
  const d = c.darma, du = darmaU(t), landed = t >= T.pasar + 0.3;
  d.root.visible = t >= T.bang - 0.05;
  d.root.position.set(...(landed ? MARKET_LAND : darmaAt(t)));
  d.root.rotation.set(landed ? 0 : 1.35 * (1 - seg(du, 0.85, 1)), landed ? lerpA(Math.PI, 0.3, seg(t, T.pasar + 0.35, T.pasar + 0.65)) : Math.PI, 0);
  d.setPose(landed ? { ...STAND, "R.shoulderPitch": 160, "R.elbow": 20 + 20 * Math.sin(t * 14) } : FLY); face(d, landed ? "laugh" : "happy");

  // Mang Ocid: stirs; breathes in; blows fire onto the stove on "napas"; laughs
  const o = c.ocid; o.root.position.set(...OCID); o.root.rotation.y = Math.PI / 2;
  const inhale = seg(t, T.napas - 0.35, T.napas - 0.05), blow = seg(t, T.napas, T.napas + 0.08) * (1 - seg(t, T.napas + 0.6, T.napas + 0.8));
  o.setPose(blend(blend({ ...STAND, "R.shoulderPitch": 50 + 10 * Math.sin(t * 6), "R.elbow": 60, "L.shoulderPitch": 20, "L.elbow": 40 }, { torsoPitch: -12, headPitch: -15, rootY: 0.1, "L.shoulderRoll": 30, "R.shoulderRoll": 30 }, inhale * (1 - blow)), { torsoPitch: 28, headPitch: 8, "L.shoulderRoll": 40, "R.shoulderRoll": 40, "L.elbow": 60, "R.elbow": 60 }, blow));
  face(o, t < T.napas - 0.35 ? "happy" : t < T.napas + 0.7 ? "angry" : "laugh");

  // Geng Kilat: out of the junction, past the motorbike, the shout, the anime crawl, the pebble, the slow-motion tumble, the crater, the tiptoe
  c.gang.forEach((a, i) => {
    a.root.visible = t >= T.geng - 0.05;
    const t0 = tripAt(i);
    if (t >= T.sekarang) {
      const p = sneakAt(i, t); a.root.position.set(...p); a.root.rotation.set(0, 0, 0);
      a.setPose({ ...walk(2 * Math.PI * 0.8 * (t - T.sekarang) + i, 0.45), torsoPitch: 14, headPitch: 26, "L.shoulderPitch": 40, "R.shoulderPitch": 40, "L.elbow": 75, "R.elbow": 75, rootY: 0.1 });
      face(a, i === 1 ? "sad" : "shock"); return;
    }
    if (t >= T.tenaga) {
      const p = LAND_AT(i), yaw = [0.4, 2.3, -2.0][i]; a.root.position.set(p[0], 0.35, p[2]); a.root.rotation.set(-Math.PI / 2, yaw, 0);
      a.setPose({ "L.shoulderRoll": 80, "R.shoulderRoll": 80, "L.hipPitch": -8, "R.hipPitch": 8, "L.knee": 10 + 15 * Math.max(0, Math.sin(t * 9 + i)), headRoll: 10 * Math.sin(t * 3 + i) });
      face(a, "sleepy"); return;
    }
    if (t >= t0) {
      const { p, u } = flightAt(i, t); a.root.position.set(...p); a.root.rotation.set(u * (3.5 + i * 0.6) * Math.PI, 0.3 * (i - 1), 0.4 * Math.sin(u * 5 + i));
      a.setPose({ "L.shoulderPitch": 150 + 30 * Math.sin(t * 7 + i), "R.shoulderPitch": 120 - 30 * Math.sin(t * 6 + i), "L.elbow": 30, "R.elbow": 30, "L.hipPitch": 40 * Math.sin(t * 5 + i), "R.hipPitch": -40 * Math.sin(t * 5 + i), "L.knee": 40, "R.knee": 60 });
      face(a, "shock"); return;
    }
    const z = t < T.tapi ? leaderZ(t) + LAG[i] : PEBBLE[2] + LAG[i] + 10 * (t - T.tapi);
    a.root.position.set(LANES[i], 0, z); a.root.rotation.set(0, 0, 0);
    const point = i === 0 && t >= T.minggir - 0.2 && t < T.auraku;
    a.setPose({ ...sprint(z * 0.9 + i * 1.7), ...(point ? { "R.shoulderPitch": 95, "R.elbow": 0, headPitch: 0 } : {}) });
    face(a, t >= T.kecil ? "laugh" : "angry");
  });

  // the motorbike rider overtaken by the gang
  const rz = riderZ(t); c.bike.visible = c.rider.root.visible = rz > -50;
  c.bike.position.set(RIDER_X, 0, rz); c.rider.root.position.set(RIDER_X, 0.45, rz + 0.18);
  const passed = t > T.secepat + 0.8; c.bike.rotation.z = c.rider.root.rotation.z = passed ? 0.08 * Math.sin(t * 9) : 0;
  c.rider.setPose(passed ? { ...RIDE, headYaw: 25, "L.shoulderRoll": 25 } : RIDE); face(c.rider, passed ? "shock" : "smile");

  // the town's other powers: a man holds a motorbike over his head, a kid floats cross-legged over the street, a man circles in the sky
  const lf = c.lifter, bob = 0.15 * Math.sin(t * 3.1);
  lf.root.position.set(-7.6, SW, 3); lf.root.rotation.y = rotTo(0.6, 1);
  lf.setPose({ "L.shoulderPitch": 172, "R.shoulderPitch": 172, "L.elbow": 12, "R.elbow": 12, "L.knee": 12, "R.knee": 12, rootY: bob * 0.4 });
  c.lifted.position.set(-7.6, 4.25 + bob * 0.4, 3); c.lifted.rotation.set(0, Math.PI / 2 + 0.6, 0.1 * Math.sin(t * 2));
  face(lf, panic(t) ? "shock" : "laugh");
  const fl = c.floater; fl.root.position.set(-2.5, 6 + 0.3 * Math.sin(t * 1.7), -16); fl.root.rotation.y = rotTo(0.3, 1); fl.setPose({ ...SIT, headYaw: 15 * Math.sin(t * 0.9) });
  face(fl, panic(t) ? "shock" : cheer(t) ? "laugh" : "happy");
  const fa = t * 0.75, fr = c.flier; fr.root.position.set(-4 + 10 * Math.cos(fa), 17 + Math.sin(t * 1.4), -14 + 10 * Math.sin(fa));
  fr.root.rotation.set(1.3, rotTo(-Math.sin(fa), Math.cos(fa)), -0.3); fr.setPose(FLY);
  // two walkers on the sidewalks, the market folk; they gape at the charge and laugh at the crash
  const [w1, w2] = c.walkers;
  w1.root.position.set(8.2, SW, 30 - 2.2 * t); w1.root.rotation.y = Math.PI; w1.setPose(walk(2 * Math.PI * 0.95 * t)); face(w1, panic(t) ? "shock" : cheer(t) ? "laugh" : "smile");
  w2.root.position.set(-6.4, SW, 8 + 1.8 * t); w2.root.rotation.y = 0; w2.setPose(walk(2 * Math.PI * 0.85 * t + 1)); face(w2, panic(t) ? "shock" : cheer(t) ? "laugh" : "smile");
  c.folk.forEach((a, i) => {
    const p: V3 = [[-9, 0, -58.5], [7, 0, -59.5], [15, 0, -60.5]][i] as V3; a.root.position.set(...p);
    const look = t >= T.pasar + 0.2 ? rotTo(MARKET_LAND[0] - p[0], MARKET_LAND[2] - p[2]) : [0.8, -0.6, 3.0][i];
    a.root.rotation.y = lerpA([0.8, -0.6, 3.0][i], look, seg(t, T.pasar + 0.2, T.pasar + 0.5));
    a.setPose({ ...STAND, "R.shoulderPitch": 30 + 20 * Math.sin(t * (2 + i)), "R.elbow": 60, headYaw: 10 * Math.sin(t + i) }); face(a, t >= T.pasar + 0.3 ? "shock" : "smile");
  });
};

// ---------- the effects in the set ----------
const inked = (geo: THREE.BufferGeometry, color: string, core: string) => {
  const g = new THREE.Group(), ink = new THREE.MeshBasicMaterial({ color: "#1a1410", side: THREE.BackSide });
  const a = new THREE.Mesh(geo, ink), b = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color })), c = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: core }));
  a.scale.setScalar(1.12); c.scale.set(0.55, 0.7, 0.55); g.add(a, b, c); return g;
};
/** the aura: a column of light up to the sky with inked rings rising through it and blue-white spikes round the feet, redrawn on twos; s = strength (0..1, 1 = full) */
const Aura: React.FC<{ t: number; s: number }> = ({ t, s }) => {
  const g = useMemo(() => {
    const root = new THREE.Group();
    const col = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.1, 1, 14, 1, true), new THREE.MeshBasicMaterial({ color: "#8fe8ff", transparent: true, opacity: 0.38, side: THREE.DoubleSide, depthWrite: false }));
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.1, 1, 10, 1, true), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }));
    col.geometry.translate(0, 0.5, 0); core.geometry.translate(0, 0.5, 0); col.userData.col = core.userData.col = true; root.add(col, core);
    for (let k = 0; k < 4; k++) { const r = inked(new THREE.TorusGeometry(2.0, 0.13, 6, 24), "#5fd8ff", "#ffffff"); r.rotation.x = Math.PI / 2; r.userData.ring = k; root.add(r); }
    const spike = new THREE.ConeGeometry(0.35, 1, 4); spike.translate(0, 0.5, 0);
    for (let k = 0; k < 12; k++) { const sp = inked(spike, "#5fd8ff", "#ffffff"); sp.userData.spike = k; root.add(sp); }
    return root;
  }, []);
  const dd = Math.floor(t * 15), tall = 3 + 40 * s * s;
  g.position.set(HERO[0], SW, HERO[2]); g.visible = s > 0.01;
  g.children.forEach((c) => {
    if (c.userData.col) { c.scale.set(s, tall, s); return; }
    if (c.userData.ring !== undefined) { const u = (t * 0.9 + c.userData.ring / 4) % 1; c.position.y = u * tall * 0.6; c.scale.setScalar(s * (1 + 0.6 * u)); return; }
    const k = c.userData.spike, a = (k / 12) * Math.PI * 2, r = 1.5 + 0.3 * hash(k, dd, 2);
    c.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); c.rotation.set(Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3);
    c.scale.set(s * 0.8, s * (1.5 + 3 * hash(k, dd, 1)), s * 0.8);
  });
  return <primitive object={g} />;
};
/** Mang Ocid's breath of fire: inked flame cones from his mouth to the stove (on twos), then the burner stays lit with a small blue ring */
const Fire: React.FC<{ t: number }> = ({ t }) => {
  const g = useMemo(() => {
    const root = new THREE.Group(), cone = new THREE.ConeGeometry(0.3, 1, 6); cone.translate(0, 0.5, 0);
    for (let k = 0; k < 9; k++) { const f = inked(cone, "#ff8a1a", "#fff07a"); f.userData.breath = k; root.add(f); }
    for (let k = 0; k < 10; k++) { const f = inked(cone, "#3a8cff", "#cfe8ff"); f.userData.burner = k; root.add(f); }
    return root;
  }, []);
  const M0: V3 = [OCID[0] + 1.15, 2.75, OCID[2] + 0.02], dir = new THREE.Vector3(BURNER[0] - M0[0], BURNER[1] - M0[1], BURNER[2] - M0[2]), len = dir.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()), dd = Math.floor(t * 15);
  const on = t >= T.napas && t < T.napas + 0.65, lit = t >= T.napas + 0.15;
  g.children.forEach((c) => {
    if (c.userData.breath !== undefined) {
      const k = c.userData.breath, u = k / 9; c.visible = on;
      c.position.set(M0[0] + dir.x * u, M0[1] + dir.y * u + (hash(k, dd, 3) - 0.5) * 0.15, M0[2] + dir.z * u + (hash(k, dd, 4) - 0.5) * 0.15);
      c.quaternion.copy(q); const s = 0.5 + 1.8 * u; c.scale.set(s, len * 0.35 * (0.8 + 0.4 * hash(k, dd, 5)), s); return;
    }
    const k = c.userData.burner, a = (k / 10) * Math.PI * 2; c.visible = lit;
    c.position.set(BURNER[0] + Math.cos(a) * 0.26, BURNER[1], BURNER[2] + Math.sin(a) * 0.26); c.rotation.set(0, 0, 0);
    c.scale.set(0.35, 0.35 + 0.25 * hash(k, dd, 6) + (t < T.napas + 0.6 ? 0.6 : 0), 0.35);
  });
  return <primitive object={g} />;
};
/** the pebble: out of the hero's palm on "satu", onto the road on "kerikil", bouncing still by "kecil", kicked away on "Tapi" */
const Pebble: React.FC<{ t: number; from: V3 }> = ({ t, from }) => {
  const mesh = useMemo(() => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 0), M("#9a958e")); m.castShadow = true; return m; }, []);
  mesh.visible = t >= T.satu && t < T.sekarang;
  if (t < T.kerikil) { const u = Math.min(1, Math.max(0, (t - T.satu) / (T.kerikil - T.satu))); mesh.position.set(from[0] + (PEBBLE[0] - from[0]) * u, from[1] + (PEBBLE[1] - from[1]) * u + 1.2 * Math.sin(Math.PI * u), from[2] + (PEBBLE[2] - from[2]) * u); }
  else if (t < T.tapi) { const u = t - T.kerikil; mesh.position.set(PEBBLE[0], PEBBLE[1] + 0.35 * Math.abs(Math.sin(u * 14)) * Math.exp(-u * 7), PEBBLE[2]); }
  else { const u = t - T.tapi; mesh.position.set(PEBBLE[0] + 2 * u, PEBBLE[1] + 3 * u - 4.9 * u * u, PEBBLE[2] + 26 * u); }
  mesh.rotation.set(t * 9, t * 7, 0);
  return <primitive object={mesh} />;
};
/** the crater the three leave on "tenaga": a dark scorched dip and broken road slabs tipped up round it */
const Crater: React.FC<{ t: number }> = ({ t }) => {
  const g = useMemo(() => {
    const root = new THREE.Group(); root.position.set(CRATER[0], 0, CRATER[2]);
    const pit = new THREE.Mesh(new THREE.CircleGeometry(5.2, 16), M("#4a443e")); pit.rotation.x = -Math.PI / 2; pit.position.y = 0.07; root.add(pit);
    const scorch = new THREE.Mesh(new THREE.RingGeometry(5.2, 7, 16), M("#5d5850")); scorch.rotation.x = -Math.PI / 2; scorch.position.y = 0.065; root.add(scorch);
    for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2 + hash(k, 1, 1) * 0.3; box(root, [1.6 + hash(k, 2, 2), 0.3, 1.2], [Math.cos(a) * 5.6, 0.35, Math.sin(a) * 5.6], M(k % 3 ? "#6f737b" : "#8a8a86"), [Math.sin(a) * 0.5, -a, Math.cos(a) * 0.5]); }
    return root;
  }, []);
  g.visible = t >= T.tenaga && t < T.sekarang; g.scale.setScalar(Math.min(1, 0.4 + (t - T.tenaga) / 0.15));
  return <primitive object={g} />;
};
/** dizzy stars circling the three heads in the crater */
const Stars: React.FC<{ t: number }> = ({ t }) => {
  const g = useMemo(() => { const r = new THREE.Group(); for (let k = 0; k < 9; k++) r.add(inked(new THREE.OctahedronGeometry(0.25), "#f2c230", "#fff7c0")); return r; }, []);
  g.visible = t >= T.tenaga + 0.5 && t < T.sekarang;
  g.children.forEach((c, k) => {
    const i = Math.floor(k / 3), yaw = [0.4, 2.3, -2.0][i], p = LAND_AT(i), hx = p[0] - Math.sin(yaw) * 2.9, hz = p[2] - Math.cos(yaw) * 2.9, a = t * 5 + (k % 3) * 2.1;
    c.position.set(hx + Math.cos(a) * 0.9, 1.4 + 0.15 * Math.sin(a * 2), hz + Math.sin(a) * 0.9); c.rotation.y = a;
  });
  return <primitive object={g} />;
};

const fx = (p: V3): V3 => [p[0] / 2, p[1] / 2, p[2] / 2];   // the hyperbole kit is in metres; a metre is 2 studs here (a person 1.7 m, 3.4 studs)

const Stage: React.FC<{ t: number }> = ({ t }) => {
  const { camera, scene } = useThree();
  const world = useMemo(() => { const g = new THREE.Group(), cast = castTown(); g.add(buildTown(), cast.g); return { g, cast }; }, []);
  animate(world.cast, t);
  world.g.updateMatrixWorld(true);
  const hand = handAt(world.cast.hero, "R");
  const cam = camAt(t), shake = (t >= T.auraku && t < T.keluar ? 0.06 : 0) + (t >= T.tenaga && t < T.tenaga + 0.5 ? 0.5 * Math.exp(-(t - T.tenaga) / 0.15) : 0);
  camera.position.set(cam.pos[0] + shake * Math.sin(t * 83), cam.pos[1] + shake * Math.sin(t * 101), cam.pos[2]); camera.lookAt(...cam.look);
  (camera as THREE.PerspectiveCamera).fov = cam.fov ?? 44; camera.updateProjectionMatrix();
  useLayoutEffect(() => { scene.fog = new THREE.Fog(P.fog, 140, 460); }, [scene]);
  const aura = seg(t, T.auraku, T.menyala) * 0.55 + seg(t, T.menyala, T.menyala + 0.3) * 0.45, auraS = t < T.keluar ? aura : t < T.cuma ? 1 - seg(t, T.keluar, T.cuma) : 0;
  const lead = (s: number): V3 => fx([LANES[0], 2.4, leaderZ(s)]);
  return (
    <>
      <color attach="background" args={[P.sky]} />
      <hemisphereLight args={[P.hemiSky, P.hemiGround, P.hemi]} />
      <directionalLight position={[-40, 60, 50]} color={P.sun} intensity={P.sunI} castShadow shadow-mapSize={[4096, 4096]} shadow-bias={-0.0005}
        shadow-camera-left={-60} shadow-camera-right={60} shadow-camera-top={60} shadow-camera-bottom={-60} shadow-camera-far={260} />
      <primitive object={world.g} />
      <Aura t={t} s={auraS} />
      <Fire t={t} />
      <Pebble t={t} from={hand} />
      <Crater t={t} />
      <Stars t={t} />
      <group scale={2}>
        <DustCloud p={fx([0.5, 1, -48])} t={t} at={T.lalu} size={1.3} n={10} spread={3} color="#f4e6cc" shade="#c9a27a" />
        <Streaks path={lead} t={t} from={T.geng} to={T.auraku} len={2.4} r={0.8} />
        <Trail path={(s) => fx([LANES[0], 0.4, leaderZ(s)])} t={t} from={T.geng} to={T.tapi} size={0.35} color="#f4e6cc" shade="#c9a27a" />
        <Streaks path={lead} t={t} from={T.kecil} to={T.tapi} len={2.0} r={0.7} />
        <DustCloud p={fx([MARKET_LAND[0], 0.4, MARKET_LAND[2]])} t={t} at={T.pasar + 0.3} size={0.5} spread={1.2} color="#f4e6cc" shade="#c9a27a" />
        <Burst p={fx([BURNER[0], BURNER[1] + 0.3, BURNER[2]])} t={t} at={T.napas + 0.15} size={0.5} />
        <DustCloud p={fx([9.2, 0.6, 20 - 2.7 * T.kesandung - 2.4])} t={t} at={T.kesandung + 0.33} size={0.3} spread={0.8} />
        <Twinkle p={fx(hand)} t={t} at={T.satu} size={0.5} />
        <Burst p={fx([PEBBLE[0], 0.8, PEBBLE[2]])} t={t} at={T.tapi} size={0.55} />
        <Burst p={fx([CRATER[0], 1.5, CRATER[2]])} t={t} at={T.tenaga} size={3.2} />
        <Shockwave p={fx([CRATER[0], 0.1, CRATER[2]])} t={t} at={T.tenaga} r={5} shards={12} />
        <DustCloud p={fx([CRATER[0], 1, CRATER[2]])} t={t} at={T.tenaga + 0.05} size={1.6} n={12} spread={3.5} color="#f4e6cc" shade="#c9a27a" life={1.4} />
      </group>
    </>
  );
};

// ---------- the hook claim at frame 0 (B41): the ricks example's black boxes, the key word yellow, in the top third; it fades when the claim has been said and comes back over the last 0.5 s (the loop) ----------
const HOOK_LINES = [{ text: "KEKUATANKU", key: "" }, { text: "CUMA BIKIN", key: "" }, { text: "", key: "KESANDUNG" }];
const hookAlpha = (t: number) => (t < T.hookEnd - 0.4 ? 1 : t < T.hookEnd ? 1 - (t - (T.hookEnd - 0.4)) / 0.4 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.5) : 0);
// ---------- the number pills on their words (B45) ----------
const PILLS = [{ text: "2X CEPAT", a: T.dua, b: T.tenaga }, { text: "4X TENAGA", a: T.empat, b: T.hehe }];
const Pills: React.FC<{ t: number }> = ({ t }) => (
  <>
    {PILLS.filter((p) => t >= p.a - 0.1 && t < p.b).map((p) => {
      const k = Math.min(1, (t - (p.a - 0.1)) / 0.18), s = 0.6 + 0.4 * (1 - (1 - k) ** 3) + 0.05 * Math.sin(k * Math.PI);
      return <div key={p.text} style={{ position: "absolute", left: 0, right: 0, top: 430, display: "flex", justifyContent: "center", transform: `scale(${s})`, opacity: k }}>
        <div style={{ background: "#ffd447", border: "8px solid #000", borderRadius: 34, padding: "6px 36px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 96, color: "#000", lineHeight: 1.1 }}>{p.text}</div>
      </div>;
    })}
  </>
);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / FPS, pt = t >= LOOP_AT ? t - LOOP_AT : held(t), ha = hookAlpha(t);
  return (
    <AbsoluteFill style={{ backgroundColor: P.sky }}>
      <ImpactFrame t={t} at={[T.tapi, T.tenaga]}>
        <ThreeCanvas width={W} height={H} shadows camera={{ fov: 44, near: 0.1, far: 900 }} gl={{ antialias: true }}>
          <Stage t={pt} />
        </ThreeCanvas>
      </ImpactFrame>
      <SpeedLines t={t} from={T.geng} to={T.geng + 0.7} cx={0.5} cy={0.42} />
      <SpeedLines t={t} from={T.auraku} to={T.auraku + 0.6} cx={0.55} cy={0.4} />
      <SpeedLines t={t} from={T.menyala} to={T.menyala + 0.8} cx={0.62} cy={0.45} ink={false} />
      <SpeedLines t={t} from={T.tapi + 0.05} to={T.tapi + 0.8} cx={0.5} cy={0.5} />
      <SpeedLines t={t} from={T.tenaga + 0.05} to={T.tenaga + 0.6} cx={0.5} cy={0.5} />
      {ha > 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: ha }}>
          {HOOK_LINES.map((l) => (
            <div key={l.text + l.key} style={{ background: "#000", padding: "8px 34px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 112, color: "#fff", lineHeight: 1.05, whiteSpace: "nowrap" }}>
              {l.text}<span style={{ color: "#ffd447" }}>{l.key}</span>
            </div>
          ))}
        </div>
      )}
      <Pills t={t} />
      <Captions words={READ} t={t >= LOOP_AT ? t - LOOP_AT : t} size={96} />
    </AbsoluteFill>
  );
};
