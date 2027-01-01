/* Tas Aneh, Yang Jatuh dari Langit episode 1: the moments, the square that tilts, the people and the shot list, all pure (no React, no three.js), in world studs (a person 3.4 tall,
   a storey 6). Every time comes from words.json through `wn(word, about)` (B111, B165); the wav already holds the silent moments of the series plan.
   The place: the same square as the aura video, years earlier. In its middle a paved disc (radius 24) where the scale will stand later, and in the middle of that the red bag. The disc can
   tilt round its right rim. The avenue leaves toward +z, where the lens mostly stands. */
import { stride, supportPose as legs } from "../../src/blocky/momentum.ts";
import { LEG } from "../../src/blocky/r15.ts";
import type { Pose } from "../../src/blocky/types.ts";
import { shots as AURA } from "../di-kota-ini-semua-orang-waji-2/cast.ts";   // episode 4, published: the trailer shows its world again, so this folder needs that one beside it
import WORDS from "./words.json" with { type: "json" };

export type V3 = [number, number, number];
type W = { w: string; a: number; b: number };
const X = WORDS as W[], key = (s: string) => s.toLowerCase().replace(/[^a-z-]/g, "");
const near = (tok: string, about: number) => { const m = X.filter((w) => key(w.w) === key(tok)); if (!m.length) throw new Error(`word ${tok} not in words.json`); return m.reduce((a, b) => (Math.abs(b.a - about) < Math.abs(a.a - about) ? b : a)); };
const wn = (tok: string, about: number) => near(tok, about).a;

export const T = {
  ada: wn("Ada", 0), tasku: wn("tasku", 1.3), monster: wn("Monster", 2.6), dia0: wn("dia", 3.86), ini: wn("Ini", 5.1), ketemu: wn("ketemu", 5.8),
  di1: wn("Di", 9.4), tas1: wn("tas", 11), angk: wn("diangkat", 12), kecil: wn("Dari", 13.95), situ: wn("dia", 15), tengah: wn("Di", 16.4), tahu: wn("Nggak", 18.5), punya: wn("punya", 19.2),
  burung: wn("Burung", 20.3), derek: wn("Derek", 22.2), narikD: wn("narik", 23.8), taliD: wn("Talinya", 25.3), putus: wn("putus", 25.7), geser: wn("Tasnya", 27),
  sore: wn("Sore", 29.7), mau: wn("Bang", 32.3), belum: wn("Belum", 33.8), bisa: wn("nggak", 34.95),
  aku1: wn("aku", 36.8), nyender: wn("Nyender", 38.5), makan: wn("makan", 40.2),
  pegang: wn("Bang", 42.8), tali: wn("talinya", 43.5), mundurO: wn("orang", 44.8), mundur: wn("mundur", 45), dia: wn("Dia", 46.1), aura: wn("auranya", 47.1), tanah: wn("Tanahnya", 50.6), retak: wn("retak", 51), terus: wn("Terus", 52.7), satu: wn("satu", 52.9), miring: wn("miring", 54.1),
  tasnya: wn("Tasnya", 57.1), diam: wn("diam", 57.6), lepas: wn("Bang", 59.5), pelan: wn("pelan-pelan", 60.2), tangan: wn("Tangannya", 61.6), bilang: wn("bilang", 63.3), itu: wn("Itu", 64.4), semua: wn("Semua", 66.6), nggakN: wn("Nggak", 68.2), nengok: wn("nengok", 68.8), plastik: wn("Plastik", 70.8), jatuh: wn("Satu", 72.6), gelinding: wn("menggelinding", 74.1), bukan: wn("Bukan", 75.6), naik: wn("Naik", 76.9), arah: wn("arahku", 77.9),
  mikir: wn("Aku", 80), cuma: wn("Aku", 81.7), wadah: wn("wadah", 82.3), jadi: wn("Jadi", 83.6), tas: wn("tas", 84.6), ambil: wn("kuambil", 84.9), pakai: wn("Pakai", 86.1), satuT: wn("satu", 86.3), hening: wn("Satu", 91.8), berhenti: wn("berhenti", 92.3), takN: wn("Nggak", 93.9), napas: wn("napas", 94.2), akuN: wn("Aku", 95.4), nggakA: wn("Nggak", 96.7), jawab: wn("Nggak", 99.5), udah: wn("Ya", 100.7), pulang: wn("pulang", 101.5),
  waktu: wn("Waktu", 102.5), jongkok: wn("jongkok", 106), gores: wn("Ada", 108), panjang: wn("Panjang", 109.6), dalam: wn("dalam", 110.8), sepuluh: wn("sepuluh", 111.8), jari: wn("Kayak", 113.2), cengkeram: wn("nyengkeram", 113.8), seret: wn("keseret", 114.9),
  petugas: wn("Petugas", 115.9), matiin: wn("matiin", 116.3), selama: wn("Selama", 117.9), pegangan: wn("Dia", 119.9), lihat: wn("Dia", 121.4), rumah: wn("rumahku", 122), barusan: wn("Dan", 123.2), kalah: wn("dia", 124.5),
  malam: wn("Malamnya", 127.2), taruh: wn("kutaruh", 128.1), ringan: wn("Ringan", 129.6), masukin: wn("Aku", 131.8), cilok1: wn("cilok", 132.5), nutup: wn("Resletingnya", 134.2), sendiri: wn("nutup", 134.7),
  terusL: wn("Terus", 137), ngomong: wn("ngomong", 138.6), lagi: wn("Lagi", 139.8), dan: wn("Dan", 142.5), lubang: wn("lubang", 144), mulai: wn("ada", 145.9), narik: wn("narik", 146.8), napasN: wn("napas", 147),
};
export const LOOP_AT = 149.66, TOTAL = 150.36;
export const clock = (t: number) => (t >= LOOP_AT ? t - TOTAL : t);
/** the scenes: the trailer out of episode 4, the square at dusk, the square at night, my room */
export const DUSK0 = T.ini - 0.29, NIGHT0 = T.waktu - 0.13, ROOM0 = T.malam - 0.13, ROOM1 = T.dan - 0.13;
export const night = (t: number) => t >= NIGHT0, inRoom = (t: number) => t >= ROOM0 && t < ROOM1;

const H = Math.PI / 2, D = Math.PI / 180, cl = (u: number) => Math.min(1, Math.max(0, u));
export const ez = (u: number) => { const x = cl(u); return x * x * (3 - 2 * x); }, sg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
export const mix = (a: number, b: number, u: number) => a + (b - a) * u, lerp = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];
const bump = (t: number, at: number, w: number) => Math.exp(-(((t - at) / w) ** 2));

/** what lies under the square draws its breath: 0 still, 1 full */
export const breath = (t: number) => (t < ROOM1 ? 0 : sg(t, T.narik - 0.3, T.napasN + 1.6));
// ---------- the square ----------
export const R = 24, LEAN = 14 * D, POST: V3 = [-20.4, 0, 4.6];
/** how far the disc has tilted (radians): it breaks loose with a jolt, climbs, drops back a little and stays */
export const tilt = (t: number) => { const u = t - (T.satu - 0.1); return u <= 0 ? 0 : t > ROOM1 ? LEAN * (1 - 0.05 * breath(t)) : LEAN * (u < 1.9 ? 0.12 * ez(u / 0.14) + 0.95 * ez((u - 0.1) / 1.75) : 1 + 0.07 * Math.exp(-(u - 1.9) * 5) * Math.cos((u - 1.9) * 15)); };
/** a place on the disc, y above it, in the world */
export const on = (x: number, z: number, t: number, y = 0): V3 => { const a = tilt(t), q = x - R; return [R + q * Math.cos(a) + y * Math.sin(a), -q * Math.sin(a) + y * Math.cos(a), z]; };
/** the cracks: how far they have run (1 = the rim), how much they glow */
export const cracks = (t: number) => ({ k: t < T.tanah ? 0 : 0.16 * ez((t - T.tanah) / 0.12) + 0.9 * (1 - (1 - cl((t - T.retak + 0.1) / 1.1)) ** 3), glow: sg(t, T.tanah, T.retak) * (1 - sg(t, T.satu, T.miring + 1.2)) });
/** Bang Jarot's whole aura */
export const aura = (t: number) => sg(t, T.dia, T.aura + 0.3) * (1 - sg(t, T.diam + 0.6, T.pelan));
export const burst = (t: number) => sg(t, T.aura + 0.5, T.aura + 0.8) * (1 - sg(t, T.miring + 1.4, T.tasnya + 0.3));

// ---------- the people ----------
export type Who = "hero" | "jarot" | "petugas" | `c${number}`;
export const CROWD = Array.from({ length: 10 }, (_, i) => `c${i}` as Who), PEOPLE: Who[] = ["jarot", "petugas", ...CROWD];
export type P = { p: V3; ry: number; visible: boolean; pose: Pose; face: string; lean?: number; s?: number };
const HIDE: P = { p: [0, -99, 0], ry: 0, visible: false, pose: {}, face: "calm" };
/** the legs solved from the hips down; a wide stance brings the hips down with it */
const reach = (f: { forward: number; lift: number }) => LEG.sole + f.lift + Math.sqrt((LEG.thigh + LEG.shin) ** 2 - f.forward ** 2) - 0.002;
const supportPose = (u: Pose, h: number, l: typeof foot, r: typeof foot) => legs(u, Math.min(h, reach(l), reach(r)), l, r);
const foot = { forward: 0, lift: 0 }, still = { "L.shoulderRoll": 8, "R.shoulderRoll": 8 };
/** shoulder and elbow that bring the palm to (out, y) of the avatar's own space (studs of the avatar, its hips at `hip`) */
const arm = (hip: number, pitch: number, y: number, out: number) => { const dn = hip + 1.62 * Math.cos(D * pitch) - y, o = out - 1.62 * Math.sin(D * pitch), a = 0.85, b = 0.93, c = Math.max(-0.99, Math.min(0.999, (o * o + dn * dn - a * a - b * b) / (2 * a * b))), e = Math.acos(c); return { s: pitch + (Math.atan2(o, dn) - Math.atan2(b * Math.sin(e), a + b * c)) / D, e: e / D }; };
/** a walk with planted feet: from, to (on the disc), when, in how many steps */
const walker = (t: number, a: [number, number], b: [number, number], t0: number, t1: number, steps: number, upper: Pose) => { const len = Math.hypot(b[0] - a[0], b[1] - a[1]), u = cl((t - t0) / (t1 - t0)), e = u < 0.5 ? 2 * u * u * 0.35 + u * 0.65 : u * 0.65 + 0.35 * (1 - 2 * (1 - u) * (1 - u)), d = len * e; return { p: on(mix(a[0], b[0], e), mix(a[1], b[1], e), t), ry: Math.atan2(b[0] - a[0], b[1] - a[1]), pose: stride(d / 0.6, steps, len / 0.6 / steps, 0, upper) }; };
const HOLD = { "L.shoulderPitch": 30, "L.elbow": 72, "L.shoulderRoll": 2 };

// ---------- my room, on the roof of the house at the edge of the square: RO is its floor, x to the right, z toward the lens; its window looks over the square ----------
export const RO: V3 = [-17, 18.6, 50];
export const rp = (x: number, y: number, z: number): V3 => [RO[0] + x, RO[1] + y, RO[2] + z];
export const STOOL: V3 = [0.35, 0.75, 0.75], BED_TOP = 0.62, BAG_RY = 0.1;
/** how far under my hand the bag hangs: by the whole strap, or with the strap gathered in my fist */
export const drop = (t: number) => (inRoom(t) && t > T.ringan - 0.5 ? 0.85 : 1.16);
const SEAT: V3 = [-1.5, -0.45, -0.3];

/** the crane that tried: how hard it pulls, when its cable gives, how its boom springs back */
export const crane = (t: number) => { const s = t - T.putus; return { on: t > T.derek - 0.3 && t < T.sore - 0.14, load: sg(t, T.derek + 0.5, T.narikD) * (s > 0 ? 0 : 1), snap: s, spring: s > 0 ? Math.exp(-s * 2.2) * Math.sin(s * 11) : 0 }; };

/** the strap's top, where a hand or a hook holds it: on the ground it lies over, in his hands it stands, in mine it hangs */
export type Bag = { p: V3; apex: V3; held: number; by: Who | "hook" | ""; on: boolean };
export const bagAt = (t: number): Bag => {
  if (inRoom(t)) { const top = rp(STOOL[0], STOOL[1] + 0.5, STOOL[2]), h = roomHand(t); return { p: lerp(top, [h[0], h[1] - drop(t), h[2]], roomHeld(t)), apex: lerp([top[0] + 0.3, top[1] + 0.62, top[2] + 0.3], h, sg(t, T.ringan - 0.3, T.ringan - 0.02) * (1 - sg(t, T.masukin - 0.6, T.masukin - 0.3)) + (t < T.ringan - 0.5 ? 1 - sg(t, T.taruh + 0.45, T.taruh + 0.8) : 0)), held: roomHeld(t), by: "hero", on: true }; }
  const g = on(0, 0, t, 0.5), lie: V3 = [g[0] + 0.35, g[1] + 0.72, g[2] + 0.42], off: Bag = { p: g, apex: lie, held: 0, by: "", on: !night(t) };
  if (night(t)) return off;
  if (t < T.kecil - 0.13) return t > T.tas1 - 0.35 ? { ...off, held: 1, by: "c3" } : off;
  if (crane(t).on) { const c = crane(t), k = c.snap < 0 ? 1 : 1 - ez(c.snap / 0.4); return { ...off, apex: lerp(lie, [g[0], g[1] + 1.3, g[2]], k), held: k, by: "hook" }; }
  const j = sg(t, T.pegang + 0.2, T.tali) * (1 - sg(t, T.pelan, T.pelan + 0.7)), up = on(0, -0.12, t, 1.62 + 0.05 * burst(t));
  if (t < T.tas) return { ...off, apex: lerp(lie, up, j), held: j, by: "jarot" };
  const k = sg(t, T.tas, T.ambil), h = handUp(t), a = lerp(lerp(lie, h, k), h, sg(t, T.ambil, T.ambil + 0.2)); return { p: lerp(g, [h[0], h[1] - 1.18, h[2]], sg(t, T.pakai - 0.04, T.pakai + 0.16)), apex: a, held: k, by: "hero", on: true };
};
/** the bag on my hip, the strap over my shoulder */
export const slung = (t: number) => t > T.udah - 0.12 && t < NIGHT0;
/** how far I hold it up in my room: I put it down, I weigh it, I put it back */
const roomHeld = (t: number) => (1 - sg(t, T.taruh - 0.05, T.taruh + 0.42)) * (t < T.ringan - 0.5 ? 1 : 0) + sg(t, T.ringan - 0.12, T.ringan + 0.3) * (1 - sg(t, T.masukin - 1, T.masukin - 0.55));
const roomHand = (t: number): V3 => { const q = placeOf("hero", t), h = roomLift(t); return [q.p[0] + 0.6 * h.out * Math.sin(q.ry), q.p[1] + 0.6 * h.y, q.p[2] + 0.6 * h.out * Math.cos(q.ry)]; };
const roomLift = (t: number) => (t < T.ringan - 0.15 ? { y: mix(3.5, 3.84, sg(t, T.taruh - 0.05, T.taruh + 0.42)), out: 1.95, pitch: 16 * sg(t, T.taruh - 0.2, T.taruh + 0.3) * (1 - sg(t, T.taruh + 0.7, T.taruh + 1.1)) } : { y: 3.9 + roomHeld(t) * (0.42 + 0.17 * Math.sin((t - T.ringan) * 7.5) * sg(t, T.ringan + 0.2, T.ringan + 0.5)), out: 2.45, pitch: 20 - 15 * roomHeld(t) });
/** the mouth of the bag in my room: how far the zip is open, how much red is behind it */
export const mouthAt = (t: number) => (!inRoom(t) ? { open: 0, lid: 0, pull: 0 } : t < T.masukin - 0.5 ? { open: 0, lid: 0, pull: 0 } : t < T.lagi - 0.5 ? { open: sg(t, T.masukin - 0.45, T.masukin - 0.1) * (1 - sg(t, T.sendiri - 0.1, T.sendiri + 0.75)), lid: 0, pull: sg(t, T.masukin - 0.45, T.masukin - 0.1) * (1 - sg(t, T.sendiri - 0.1, T.sendiri + 0.75)) } : { open: 0.16 * sg(t, T.lagi - 0.3, T.lagi + 0.15), lid: 0.32 * sg(t, T.lagi - 0.1, T.lagi + 0.4) * (1 - Math.exp(-(((t - T.lagi - 1.05) / 0.07) ** 2))), pull: 0.3 * sg(t, T.lagi - 0.3, T.lagi + 0.15) });

/** the cilok that falls from my torn bag, hops down the slope, stops, and comes back up to my shoe */
const S2: [number, number] = [-19.2, 6.4], BALL = 0.155, BZ = 7.15;
export const ballAt = (t: number) => {
  const a = T.jatuh + 0.06, u = t - a; if (u < 0 || t > T.jadi - 0.25) return null;
  const down = 5.0 * (1 - (1 - cl(u / 2.55)) ** 1.9), up = sg(t, T.bukan + 0.15, T.bukan + 0.75) * 0.25 + 4.45 * cl((t - T.bukan - 0.3) / (T.arah + 0.75 - T.bukan - 0.3)) ** 1.7, x = -18.75 + down - Math.min(4.62, up), f = 0.4;
  const hop = u < f ? 1.5 * (1 - (u / f) ** 2) : u < f + 0.42 ? 0.42 * 4 * ((u - f) / 0.42) * (1 - (u - f) / 0.42) : u < f + 0.66 ? 0.12 * 4 * ((u - f - 0.42) / 0.24) * (1 - (u - f - 0.42) / 0.24) : 0;
  return { p: on(x, BZ, t, BALL + hop), roll: (x + 18.75) / BALL };
};

/** my spot beside the bag, and my right hand (the picture takes the real hand; this is the plan it follows) */
const MINE: [number, number] = [-1.25, -0.5];
const handUp = (t: number): V3 => { const q = heroLift(t), f = on(MINE[0], MINE[1], t); return [f[0] + 0.6 * q.out * Math.sin(q.ry), f[1] + 0.6 * q.y, f[2] + 0.6 * q.out * Math.cos(q.ry)]; };
const heroLift = (t: number) => { const dn = sg(t, T.jadi + 0.75, T.ambil), up = sg(t, T.pakai - 0.05, T.pakai + 0.75), turn = sg(t, T.satuT, T.satuT + 0.7), ask = sg(t, T.nggakA - 0.15, T.nggakA + 0.2); return { y: mix(mix(1.9, 2.0, dn), 3.55, up) + 0.55 * ask, out: mix(mix(0.4, 1.72, dn), 1.35, up) + 0.1 * ask, pitch: 20 * dn * (1 - up), hip: 2.23 - 0.2 * dn * (1 - up) + 0.03 * bump(t, T.pakai + 0.7, 0.2), ry: mix(H - 0.05, 0.72, turn) + 2.0 * sg(t, T.akuN + 0.05, T.akuN + 0.85), dn, up, ask }; };

/** the night officer: where he kneels, how low he is, where his light falls and how wide */
const K: [number, number] = [0.5, 1.8];
export const low = (t: number) => sg(t, T.jongkok - 0.2, T.jongkok + 0.35) * (1 - sg(t, T.pegangan - 0.75, T.pegangan - 0.05));
export const torch = (t: number): { on: number; aim: V3; wide: number } => {
  const A = (x: number, z: number) => on(x, z, t), at = (a: V3, b: V3, t0: number, t1: number) => lerp(a, b, sg(t, t0, t1)), w = walkN(t).p, off = t > T.matiin + 0.12 ? 0 : 1;
  if (t < NIGHT0 || t > ROOM0) return { on: 0, aim: A(0, 0), wide: 0.3 };
  if (t < T.jongkok - 0.3) { const k = sg(t, T.jongkok - 1.4, T.jongkok - 0.4); return { on: 1, aim: lerp([w[0] - 0.4 + 0.9 * Math.sin(t * 1.7), A(w[0], w[2])[1], w[2] - 3.4], A(0, 0), k), wide: 0.3 }; }
  if (t < T.jari - 0.12) return { on: 1, aim: t < T.panjang - 0.1 ? at(A(0, 0), A(-2.9, 0), T.gores - 0.25, T.gores + 0.35) : t < T.sepuluh - 0.25 ? at(A(-2.9, 0), A(-4.6, 0.1), T.panjang, T.dalam) : at(A(-4.6, 0.1), A(0, 0), T.sepuluh - 0.25, T.sepuluh + 0.3), wide: 0.34 + 0.55 * sg(t, T.sepuluh - 0.25, T.sepuluh + 0.35) };
  return { on: off, aim: at(A(-4.4, 0), A(-0.4, 0), T.cengkeram + 0.3, T.seret + 0.4), wide: 0.55 };
};
const walkN = (t: number) => walker(t, [2.5, 10.4], K, NIGHT0 - 0.4, T.jongkok - 0.35, 10, { ...still, "R.shoulderPitch": 46, "R.elbow": 34, headPitch: 8, headYaw: 14 * Math.sin(t * 1.3) });

const RING: [number, number][] = [[-9, -12], [-4.6, -14.4], [0.6, -15], [5.4, -13.8], [9.8, -11], [13.4, -6.6], [15.2, -1.4], [-13.2, -8], [14.6, 4.4], [-15.6, -3]];
const say = (t: number, a: number, b: number, shut: string, open: string) => (t > a && t < b && Math.floor((t - a) * 8.5) % 2 === 0 ? open : shut);
const stand = (u: Pose = {}, hip = 2.22, l = foot, r = foot) => supportPose({ ...still, ...u }, hip, l, r);
/** a walk that goes on: along dir (the angle), d studs since its start; frozen when d stands still */
const roam = (d: number, upper: Pose) => stride(2 + ((((d / 0.6 / 1.15) % 2) + 2) % 2), 6, 1.15 / 1.15, 0, upper);
const sitting = (pitch: number, u: Pose): Pose => ({ torsoPitch: pitch, "L.hipPitch": pitch + 84, "R.hipPitch": pitch + 80, "L.knee": 84, "R.knee": 80, "L.hipRoll": 5, "R.hipRoll": 5, ...u });
const CILOK = { "L.shoulderPitch": 34, "L.elbow": 62, "L.shoulderRoll": 10 };

export function placeOf(w: Who, t0: number): P {
  const t = clock(t0);
  if (t < DUSK0) return HIDE;
  if (w === "hero") return hero(t);
  if (w === "petugas") {
    if (t >= T.sore - 0.14 && t < T.semua) return { p: on(9, 9, t), ry: -2.4, visible: true, face: t > T.tanah ? "shock" : "worried", pose: supportPose({ ...still, torsoPitch: -4 * burst(t) }, 2.22, foot, foot) };
    if (!night(t) || t > ROOM0) return HIDE;
    if (t < T.jongkok - 0.35) return { ...walkN(t), visible: true, face: "worried" };
    const q = low(t), touch = sg(t, T.jari - 0.1, T.cengkeram) * (1 - sg(t, T.petugas - 0.5, T.petugas)), toHouse = t > T.lihat - 0.2, hip = 2.22 - 0.98 * q - 0.12 * touch, pitch = 20 * q + 34 * touch, a = arm(hip, pitch, 0.25, 1.95), lit = 1 - sg(t, T.matiin - 0.1, T.matiin + 0.4);
    const pose = supportPose({ torsoPitch: pitch, headPitch: toHouse ? -13 + 3 * sg(t, T.kalah, T.kalah + 0.6) : mix(24 * q, 30, touch) * (1 - 0.8 * sg(t, T.selama + 0.6, T.selama + 1)), headYaw: toHouse ? 0 : 10 * sg(t, T.gores - 0.2, T.gores + 0.3) * (1 - sg(t, T.petugas, T.petugas + 0.5)) * Math.sin((t - T.gores) * 0.9), "R.shoulderPitch": mix(4, 52, q * lit), "R.elbow": mix(12, 40, q * lit), "R.shoulderRoll": 8, "L.shoulderPitch": mix(mix(6, 26, q), a.s, touch), "L.elbow": mix(mix(12, 70, q), a.e, touch), "L.shoulderRoll": mix(8, 2, touch) }, hip, { forward: 0.6 * q, lift: 0 }, { forward: -0.55 * q, lift: 0 });
    return { p: on(K[0], K[1], t), ry: toHouse ? -0.36 : Math.PI + 0.25, visible: true, pose, face: t < T.gores ? "worried" : t < T.jari ? "shock" : t < T.petugas ? "worried" : say(t, T.selama, T.pegangan - 0.75, "", "x") === "x" || say(t, T.pegangan, T.pegangan + 0.55, "", "x") === "x" || say(t, T.barusan, T.barusan + 0.45, "", "x") === "x" || say(t, T.kalah, T.kalah + 0.45, "", "x") === "x" ? "say" : t > T.kalah + 0.5 ? "worried" : "watch" };
  }
  if (w === "jarot") return jarot(t);
  return folk(CROWD.indexOf(w), t);
}

function hero(t: number): P {
  const at = (p: V3, ry: number, pose: Pose, face: string, o: Partial<P> = {}): P => ({ p, ry, visible: true, pose, face, ...o });
  // the boy, then the same me grown up, in the same picture
  if (t > T.kecil - 0.13 && t < T.tengah - 0.1) return t < T.situ - 0.08 ? at(on(-1.75, -0.95, t), 1.0, stand({ headPitch: 10, headYaw: 6, "L.shoulderPitch": 4, "R.shoulderPitch": 6 }), t > T.kecil + 0.55 && t < T.kecil + 0.68 ? "blink" : "awake", { s: 0.6 }) : at(on(-1.75, -0.95, t), 1.0, stand({ ...HOLD, "R.shoulderPitch": 26, "R.elbow": 74, headPitch: 14 + 2 * Math.sin(t * 8.5), headYaw: 6 }), "calm");
  if (t < T.aku1 - 0.13 || (t > NIGHT0 && t < ROOM0) || t > ROOM1) return HIDE;
  if (inRoom(t)) {
    if (t < T.ringan - 0.15) {
      const arrive = T.taruh + 0.02; const h = roomLift(t), a = arm(2.23, h.pitch, h.y, h.out), back = sg(t, T.taruh + 0.5, T.taruh + 0.95), up: Pose = { torsoPitch: h.pitch, headPitch: 16 - 6 * back, headYaw: 8 * back, "R.shoulderPitch": a.s * (1 - back) + 6 * back, "R.elbow": a.e * (1 - back) + 12 * back, "R.shoulderRoll": 2, ...CILOK };
      if (t < arrive) { const q = walker(t, [-2.6, 1.4], [-0.6, 0.1], ROOM0 - 0.5, arrive, 4, up), e = cl((t - ROOM0 + 0.5) / (arrive - ROOM0 + 0.5)); return at(rp(mix(-2.6, -0.6, ez(e)), 0, mix(1.4, 0.1, ez(e))), mix(1.7, 1.05, ez(e)), q.pose, "calm"); }
      return at(rp(-0.6, 0, 0.1), 1.05, supportPose(up, 2.23, { forward: 0.2, lift: 0 }, { forward: -0.15, lift: 0 }), "calm");
    }
    const h = roomLift(t), hold = sg(t, T.ringan - 0.5, T.ringan - 0.15) * (1 - sg(t, T.masukin - 0.5, T.masukin - 0.2)), put = sg(t, T.masukin + 0.05, T.cilok1 - 0.05) * (1 - sg(t, T.cilok1 + 0.45, T.cilok1 + 0.95)), give = sg(t, T.lagi + 1.75, T.lagi + 2.25), b = arm(2.24, 18, 4.35, 2.35), a = arm(2.24, h.pitch, h.y, h.out), lean = mix(4, h.pitch, hold) * hold + 18 * put + 4 * (1 - hold - put > 0 ? 1 - hold - put : 0) + 8 * sg(t, T.ngomong + 0.3, T.ngomong + 0.9) * (1 - give);
    const w = (k: number, x: number, z: number) => k * x + (1 - k) * z, rest = { s: 24, e: 56 }, s1 = w(hold, a.s, w(put, b.s, w(give, 52, rest.s))), e1 = w(hold, a.e, w(put, b.e, w(give, 24, rest.e)));
    return at(rp(...SEAT), 1.0, sitting(lean, { ...CILOK, "L.shoulderRoll": 16, "R.shoulderPitch": s1, "R.elbow": e1, "R.shoulderRoll": 3, headPitch: 9 + 9 * put - 4 * hold + 5 * sg(t, T.ngomong, T.ngomong + 0.5), headYaw: 6 - 14 * sg(t, T.ringan + 0.9, T.ringan + 1.3) * (1 - sg(t, T.masukin - 0.4, T.masukin)), headRoll: 7 * sg(t, T.ngomong + 0.4, T.ngomong + 0.8) * (1 - give) }), t > T.sendiri + 0.95 && t < T.sendiri + 1.08 || t > T.lagi + 1.55 && t < T.lagi + 1.68 ? "blink" : t > T.ngomong && t < T.lagi + 1.5 ? "awake" : "calm");
  }
  if (t < T.plastik - 0.12) {   // the lamp post carries me, or the other way round
    const chew = Math.sin(t * 8.5), bite = Math.min(1, bump(t, T.miring + 2.3, 0.42) + bump(t, T.makan + 0.62, 0.4)), g = on(POST[0] - 0.72, POST[2] + 0.57, t);
    const pose = supportPose({ ...HOLD, "R.shoulderPitch": mix(26, 66, bite), "R.elbow": mix(74, 116, bite), "R.shoulderRoll": mix(8, -8, bite), headPitch: 6 + 5 * bite + 1.6 * chew, headRoll: -4, headYaw: 26 * sg(t, T.aura, T.aura + 0.6) * (1 - sg(t, T.miring + 1.3, T.miring + 1.7)) + 30 * sg(t, T.aku1 - 0.2, T.aku1) * (1 - sg(t, T.nyender - 0.5, T.nyender)) + 20 * sg(t, T.makan + 1.3, T.makan + 1.8) * (1 - sg(t, T.pegang, T.mundur)) - 6 * bite }, 2.16, { forward: 0.5, lift: 0 }, { forward: 0.16, lift: 0 });
    return at(g, -0.9, pose, bite > 0.4 || (t > T.makan + 0.6 && t < T.makan + 1.3) ? "yum" : t > T.miring + 0.4 && t < T.miring + 1.3 ? "awake" : "calm", { lean: -0.19 });
  }
  if (t < T.jadi - 0.25) {   // my bag leaks; one falls, and comes back
    const fall = T.jatuh + 0.06, up = sg(t, T.plastik - 0.1, T.plastik + 0.3) * (1 - sg(t, fall, fall + 0.4)) + sg(t, T.mikir + 0.5, T.mikir + 0.95) * (1 - sg(t, T.cuma - 0.25, T.cuma)), dn = sg(t, fall, fall + 0.3) * (1 - sg(t, T.mikir + 0.4, T.mikir + 0.8)), far = sg(t, T.gelinding, T.gelinding + 0.5) * (1 - sg(t, T.naik + 0.6, T.arah + 0.5));
    return at(on(S2[0], S2[1], t), 0.7 + 0.45 * sg(t, T.gelinding - 0.1, T.gelinding + 0.5) - 0.35 * sg(t, T.arah + 1.2, T.arah + 1.7) + (t > T.cuma - 0.12 ? 1.05 : 0), stand({ ...CILOK, "L.shoulderPitch": 34 + 22 * up, "L.elbow": 62 + 24 * up, "L.shoulderRoll": 10 - 8 * up, headPitch: 10 * up + 30 * dn - 16 * far - 2, headYaw: 22 * up * (t < T.jatuh ? 1 : 0.7) + 8 * dn, headRoll: 5 * sg(t, T.mikir + 0.6, T.mikir + 1), "R.shoulderPitch": 5, "R.elbow": 14 }), t > T.mikir + 0.12 && t < T.mikir + 0.25 ? "blink" : up > 0.5 && t < T.jatuh ? "flat" : t > T.bukan + 0.5 && t < T.arah + 0.6 ? "awake" : "calm");
  }
  if (slung(t)) { const q = walker(t, [-1.1, -0.2], [-0.6, 5.9], T.udah - 0.3, T.pulang + 1.1, 8, { ...CILOK, "L.shoulderPitch": 28, headPitch: 2, torsoPitch: -2 }); return at(q.p, q.ry, q.pose, "calm"); }
  if (t < T.jadi + 0.62) { const q = walker(t, [-6.2, 0.2], MINE, T.jadi - 2.6, T.jadi + 0.62, 6, { ...HOLD, "L.elbow": 60, headPitch: 8, headYaw: -4, torsoPitch: -2 }); return { ...q, visible: true, face: "calm" }; }
  const q = heroLift(t), a = arm(q.hip, q.pitch, q.y, q.out), on1 = sg(t, T.jadi + 0.62, T.jadi + 0.95), turn = (k: number) => 0.2 * Math.max(0, Math.sin(Math.PI * cl((t - T.akuN - 0.05 - 0.3 * k) / 0.45)));
  const pose = supportPose({ torsoPitch: q.pitch, headPitch: mix(8, 16, q.dn) - 15 * q.up + 9 * bump(t, T.pakai + 2.3, 0.5), headYaw: mix(-4, 8, q.up) + 26 * bump(t, T.akuN + 0.1, 0.3), headRoll: 5 * sg(t, T.pakai + 1.3, T.pakai + 2) * (1 - sg(t, T.akuN, T.akuN + 0.3)) + 8 * q.ask, "R.shoulderPitch": a.s * on1, "R.elbow": mix(12, a.e, on1), "R.shoulderRoll": mix(9, 0, on1), ...HOLD, "L.elbow": 62 }, q.hip, { forward: 0.34 * q.dn * (1 - q.up), lift: turn(0) }, { forward: -0.22 * q.dn * (1 - q.up), lift: turn(1) });
  return at(on(MINE[0], MINE[1], t), q.ry, pose, (t > T.pakai + 1.3 && t < T.pakai + 1.45) || (t > T.nggakA + 1.35 && t < T.nggakA + 1.48) ? "blink" : say(t, T.nggakA, T.nggakA + 0.6, t > T.nggakA + 0.6 && t < T.nggakA + 2 ? "awake" : "calm", "oh"));
}

/** the bus he once held up, and where */
export const BUS: V3 = [1, 0.06, 38];
function jarot(t: number): P {
  const at = (p: V3, ry: number, pose: Pose, face: string): P => ({ p, ry, visible: true, pose, face });
  if (t < T.mau - 0.15 || (t > NIGHT0)) return HIDE;
  const swing = { ...still, "L.shoulderRoll": 15, "R.shoulderRoll": 15 };
  if (t < T.belum - 0.12) { const q = walker(t, [0.5, 14.2], [0.3, 7.2], T.mau - 0.5, T.belum + 0.4, 8, { ...swing, headPitch: -4, torsoPitch: -3 }); return at(q.p, q.ry, q.pose, "proud"); }
  if (t < T.bisa - 0.1) return at(BUS, 0.1, stand({ "R.shoulderPitch": 172, "R.elbow": 8 + 2 * Math.sin(t * 5), "R.shoulderRoll": 4, "L.shoulderPitch": -6, "L.elbow": 84, "L.shoulderRoll": 42, headPitch: -8, headRoll: 5, torsoPitch: -3 }, 2.18, { forward: 0.24, lift: 0 }, { forward: -0.2, lift: 0 }), "proud");
  if (t < T.pegang - 0.35) { const k = sg(t, T.bisa, T.bisa + 0.5), r = t < T.aku1 - 0.1 ? Math.sin((t - T.bisa) * 4.4) : 0, far = t > T.aku1; return at(on(0, -1.6, t), 0, stand({ "L.shoulderPitch": far ? 20 + 24 * Math.sin(t * 3) : 62 * k, "R.shoulderPitch": far ? 20 - 24 * Math.sin(t * 3) : 62 * k, "L.elbow": far ? 40 : 96 * k, "R.elbow": far ? 40 : 96 * k, "L.shoulderRoll": far ? 20 : 8 - 32 * k, "R.shoulderRoll": far ? 20 : 8 - 32 * k, headPitch: 13, headRoll: 15 * r, torsoPitch: -2 }), t < T.bisa + 1.1 ? "proud" : "angry"); }
  if (t > T.nengok + 1.9 && t < T.hening - 0.3) return HIDE;
  if (t > T.jawab - 1) return at(on(1.6, -12.8, t), -0.06, stand({ headPitch: 3, "L.shoulderRoll": 15, "R.shoulderRoll": 15 }), "shock"); if (t >= T.hening - 0.3) { const d = (Math.min(t, T.berhenti) - T.berhenti) * 2; return at([0.9, 0.05, -26.4 - d], Math.PI + 0.06, roam(-d * -1 + 0.62, { ...swing, headPitch: t > T.takN + 0.3 ? 2 : 12, headYaw: 15 * sg(t, T.takN + 0.35, T.takN + 0.8) }), "shock"); }
  if (t > T.semua - 0.1) { const d = (t - T.semua + 0.1) * 2.1; return at(on(0.9, -1.6 - d, t), Math.PI, roam(d, { ...still, headPitch: 20, torsoPitch: 6 }), "shock"); }
  // he squats behind the bag, both fists on the strap, and pulls with his legs; then he lets go, and looks at his hands
  const dn = sg(t, T.pegang - 0.3, T.tali), pull = sg(t, T.dia, T.aura), b = burst(t), off = sg(t, T.pelan, T.pelan + 0.9), q = dn * (1 - off), shake = (0.3 + 0.7 * b) * pull * (1 - off), see = sg(t, T.tangan - 0.5, T.tangan) * (1 - sg(t, T.bilang - 0.1, T.bilang + 0.6)), fear = see * Math.sin(t * 46);
  const hip = 2.22 - q * (0.5 - 0.1 * pull + 0.1 * b), pitch = q * (34 - 14 * pull + 1.5 * shake * Math.sin(t * 53)), a = arm(hip, pitch, 1.62 / 0.6, (1.18 - 0.1) / 0.6), feet = (f: number) => ({ forward: f * q, lift: 0 }), up = sg(t, T.bilang + 0.5, T.itu - 0.1);
  const pose = supportPose({ torsoPitch: pitch, headPitch: mix(4, -12 - 8 * b, pull) * q + 20 * see + 15 * off * (1 - see) * (1 - up), headYaw: 1.6 * shake * Math.sin(t * 41), "L.shoulderPitch": a.s * q + (38 + 1.4 * fear) * see, "R.shoulderPitch": a.s * q + (38 - 1.4 * fear) * see, "L.elbow": mix(14, a.e, q) + 72 * see + 2.4 * fear, "R.elbow": mix(14, a.e, q) + 72 * see - 2.4 * fear, "L.shoulderRoll": mix(10, -24, q) - 14 * see, "R.shoulderRoll": mix(10, -24, q) - 14 * see }, hip, feet(0.42), feet(-0.3)), g = on(0, -1.18, t);
  pose["L.hipRoll"] = pose["R.hipRoll"] = 9 * q;
  return at([g[0] + 0.012 * shake * Math.sin(t * 67), g[1], g[2]], 0, pose, t < T.dia - 0.2 ? "proud" : t < T.aura + 0.4 ? "focus" : t < T.tasnya + 0.5 ? "roar" : t < T.lepas ? "focus" : t < T.bilang ? "shock" : say(t, T.itu, T.itu + 0.62, t > T.itu + 1.5 && t < T.itu + 1.64 ? "blink" : "worried", "worrysay"));
}

/** the ten with a face: who stands where in each scene */
function folk(i: number, t: number): P {
  const at = (x: number, z: number, ry: number, pose: Pose, face: string, lean = 0): P => ({ p: on(x, z, t), ry, visible: true, pose, face, lean }), toBag = (x: number, z: number) => Math.atan2(-x, -z);
  if (night(t)) return HIDE;
  // the old days: some go round it, two pull, two look at it
  if (t < T.tas1 - 0.3) { const q = ([[0, -6.2, 7.6, 1, 2.3], [6, 6.4, 9.6, -1, 2.1], [2, 3.2, -6.5, -1, 2], [8, -8.5, -5.2, 1, 2.2], [5, 9.5, 4.2, -1, 1.9]] as const).find((a) => a[0] === i); if (!q) return HIDE; const d = (t - DUSK0) * q[4], x = q[1] + q[3] * (d - 9); return at(x, q[2], q[3] * H, roam(d + i, { ...still, headYaw: q[3] * (q[2] > 0 ? 30 : -24), headPitch: 3 }), i === 6 ? "worried" : "watch"); }
  if (t < T.kecil - 0.13) { if (i !== 3 && i !== 4) return HIDE; const a = T.tas1, heave = bump(t, a + 0.55, 0.3) + bump(t, a + 1.35, 0.34), end = sg(t, T.angk + 0.7, T.angk + 1.1), k = (0.55 + 0.45 * heave) * (1 - end), sh = heave * Math.sin(t * 44) * 1.4; return at(i === 3 ? -2.2 - 0.12 * heave : -3.95 - 0.16 * heave, 0.15, H, supportPose({ "L.shoulderPitch": mix(20, 70, 1 - end) + sh, "R.shoulderPitch": mix(20, 70, 1 - end) - sh, "L.elbow": mix(30, 7, 1 - end), "R.elbow": mix(30, 7, 1 - end), "L.shoulderRoll": -8, "R.shoulderRoll": -8, torsoPitch: -4 * k + 22 * end, headPitch: -6 * k + 10 * end, headYaw: 22 }, 2.12 - 0.1 * k, { forward: 0.5 * (1 - end), lift: 0 }, { forward: 0.1, lift: 0 }), end > 0.5 ? "worried" : heave > 0.4 ? "roar" : "focus", -0.44 * k); }
  if (t < T.burung - 0.1) { if (t < T.tahu - 0.1 || (i !== 1 && i !== 5)) return HIDE; const s = i === 1 ? -1 : 1, see = sg(t, T.punya - 0.25, T.punya + 0.15); return at(s * 1.35, -1.75, s * -0.35, stand({ torsoPitch: 20 - 10 * see, headPitch: 20 - 18 * see, headYaw: s * -44 * see, "L.shoulderPitch": 16, "R.shoulderPitch": 16, "L.elbow": 26 + 50 * see, "R.elbow": 26 + 50 * see, "L.shoulderRoll": 8 + 20 * see, "R.shoulderRoll": 8 + 20 * see }, 2.14, { forward: 0.15, lift: 0 }, { forward: -0.15, lift: 0 }), see > 0.5 ? "huh" : "watch"); }
  if (t < T.derek - 0.1) return HIDE;
  if (t < T.sore - 0.14) { const s = ([[0, -10.5, 5.2], [2, -8.4, -6.4], [8, -12.6, 0.6], [9, -7, 8.8], [6, 5.4, 10.4]] as const).find((a) => a[0] === i); if (!s) return HIDE; const jump = bump(t, T.putus + 0.22 + 0.03 * i, 0.3), after = sg(t, T.putus + 0.1, T.putus + 0.4) * (1 - sg(t, T.geser + 0.4, T.geser + 1)); return at(s[1], s[2], toBag(s[1], s[2]), stand({ headPitch: -14 * (1 - after) + 8 * after, torsoPitch: -3 + 20 * after, "L.shoulderPitch": 8 + 110 * after, "R.shoulderPitch": 8 + 104 * after, "L.elbow": 14 + 90 * after, "R.elbow": 14 + 90 * after }, 2.2 - 0.42 * after - 0.05 * jump, { forward: 0.25 * after, lift: 0 }, { forward: -0.25 * after, lift: 0 }), t > T.putus ? "shock" : "watch"); }
  // the bus: the day he held it up
  if (t > T.belum - 0.12 && t < T.bisa - 0.1) { const s = ([[3, -2.3, 35.2], [4, 3.9, 35.4], [8, -3.4, 39.2], [0, 5.3, 39.4]] as const).find((a) => a[0] === i); if (!s) return HIDE; const c = Math.sin(t * 13 + i * 2); return { p: [s[1], 0.1, s[2]], ry: Math.atan2(BUS[0] - s[1], BUS[2] - s[2]) * 0.55, visible: true, face: "awe", pose: stand({ "L.shoulderPitch": 128 + 12 * c, "R.shoulderPitch": 128 - 12 * c, "L.elbow": 30, "R.elbow": 30, "L.shoulderRoll": 14, "R.shoulderRoll": 14, headPitch: -18 }, 2.2 + 0.02 * c) }; }
  // while I eat, five of them stand between me and the bag
  const west = [[5, -14.4, 1.4], [6, -12.4, 3.4], [7, -15, 4.4], [8, -11.8, 0.2], [9, -13.6, 6.8]].find((a) => a[0] === i); if (west && t > T.aku1 - 0.13 && t < T.pegang - 0.15) return at(west[1], west[2], toBag(west[1], west[2]), stand({ headYaw: 5 * Math.sin(t * 0.9 + i), torsoPitch: 2 * Math.sin(t + i) }), "watch");
  // three on the avenue when the square comes up, seen from behind
  const front = [[5, -3.9, 36.5], [7, 3.3, 38.5], [1, -0.9, 33.5]].find((a) => a[0] === i); if (front && t > T.terus - 0.05 && t < T.miring + 1.35) { const k = sg(t, T.satu + 0.1, T.miring), d = 2.2 * ez((t - T.satu) / 1.6); return { p: [front[1], 0.1, front[2] + d], ry: Math.PI + 0.1 * (i - 4), visible: true, face: "shock", pose: k > 0 && k < 1 ? stride(4 - 4 * ez((t - T.satu) / 1.6), 4, 0.92, 0, { ...still, torsoPitch: -9, "L.shoulderRoll": 44, "R.shoulderRoll": 40, "L.shoulderPitch": 30, "R.shoulderPitch": 34, headPitch: -12 }) : stand({ torsoPitch: -8 * k, headPitch: -12 * k, "L.shoulderRoll": 8 + 36 * k, "R.shoulderRoll": 8 + 32 * k, "L.shoulderPitch": 30 * k, "R.shoulderPitch": 34 * k }) }; }
  // the whole city has stopped
  if (t > T.hening - 0.3) { const s = ([[0, -1.35, -27.6, 0.1], [2, 2.75, -28, -0.12], [4, -2.9, -30.4, 0.05], [1, 4.6, -30.2, -0.1], [6, 0.9, -31.6, 0]] as const).find((a) => a[0] === i); if (!s) return HIDE; if (i === 6 && t < T.akuN - 0.15) return HIDE; if (t > T.jawab - 1) return at(s[1] * 2.1 + 1.4, -14.5 - 0.5 * i, 0.05 * (i - 2), stand({ headYaw: 4 * (i - 2), "L.elbow": 20, "R.elbow": 20 }), "shock"); const d = (Math.min(t, T.berhenti + 0.05 * i) - T.berhenti - 0.05 * i) * 1.9; return { p: [s[1], 0.05, s[2] - d], ry: Math.PI + s[3], visible: true, face: i === 4 ? "awe" : "shock", pose: roam(d + 0.5 + 0.35 * i, { ...still, headPitch: 3, headYaw: (i % 2 ? -24 : 24) * sg(t, T.takN + 0.3 + 0.05 * i, T.takN + 0.75) }) }; }
  if (t > T.nengok + 1.9) return HIDE;
  if (t > T.semua - 0.1) {   // home, quickly, without a look back (one nearly does)
    const s = [[0, -3.9, -3.6], [2, -1.4, -5.6], [4, 3.2, -4.6], [6, 4.9, -6.8], [8, -5.4, -7]].find((a) => a[0] === i); if (t > T.nggakN - 0.12) { if (!s) return HIDE; const d = (t - T.nggakN) * 2.5; return at(s[1] + 0.03 * i * d, s[2] - d, Math.PI, roam(d + i, { ...still, headPitch: 14, torsoPitch: 5, headYaw: i === 2 ? 62 * bump(t, T.nengok + 0.1, 0.28) : 0 }), "worried"); }
    const [x, z] = RING[i], r = Math.hypot(x, z), d = Math.max(0, t - T.semua - 0.06 * i) * 2.4; return at(x * (1.1 + d / r), z * (1.1 + d / r), Math.atan2(x, z), roam(d, { ...still, headPitch: 10 }), "worried");
  }
  const [x, z] = RING[i], r = Math.hypot(x, z), back = sg(t, T.mundurO - 0.1 + 0.05 * (i % 4), T.mundur + 0.75 + 0.05 * (i % 4)), e = 1 + (2.4 * back) / r, ry = toBag(x, z);
  const b = burst(t), lean = tilt(t) / LEAN, fall = bump(t, T.miring + 0.15 + 0.07 * (i % 5), 0.55), slide = lean * (0.5 + 0.35 * (i % 3)), steps = back > 0 && back < 1;
  const upper: Pose = { ...still, torsoPitch: -7 * b - 8 * fall + 3 * Math.sin(t * 1.1 + i) * (1 - b), headPitch: -4 - 6 * b, headYaw: 6 * Math.sin(t * 0.8 + i * 1.7), "L.shoulderPitch": 46 * b * (i % 2) + 20 * fall, "R.shoulderPitch": 54 * b * ((i + 1) % 2) + 16 * fall, "L.elbow": 14 + 76 * b * (i % 2), "R.elbow": 14 + 84 * b * ((i + 1) % 2), "L.shoulderRoll": 8 + 52 * fall, "R.shoulderRoll": 8 + 46 * fall };
  const pose = steps ? stride(2 - back * 2, 2, 1, 0, upper) : supportPose(upper, 2.2 - 0.28 * fall, { forward: 0.3 * fall + 0.34 * b, lift: 0 }, { forward: -0.24 * fall - 0.3 * b, lift: 0 });
  return at(x * e + slide, z * e, ry, pose, t > T.tanah ? "shock" : b > 0.3 ? "awe" : i % 3 ? "watch" : "worried");
}

// ---------- the shots: from, what, the lens [x, y, z], what it looks at, the lens angle; it eases from the first pair to the second ----------
export type Cam = { pos: V3; look: V3; fov: number };
type Pair = [V3, V3];
/** aura: episode 4's own second (only in the trailer) */
export type Shot = { from: number; what: string; r: number; aura?: (t: number) => number; cam: (t: number) => Cam };
const SH: { from: number; what: string; fn: (t: number, u: number) => Pair; fov: number; r: number; aura?: (t: number) => number }[] = [];
const shot = (from: number, what: string, a: Pair, c: Pair = a, fov = 46, r = 30) => { SH.push({ from, what, fn: (_, u) => [lerp(a[0], c[0], u), lerp(a[1], c[1], u)], fov, r }); };
const ride = (from: number, what: string, fn: (t: number, u: number) => Pair, fov = 46, r = 30) => { SH.push({ from, what, fn, fov, r }); };
const plus = (a: V3, x: number, y: number, z: number): V3 => [a[0] + x, a[1] + y, a[2] + z];

/** a shot of the trailer: the world of episode 4 at its own second at(t), through that video's lens of the shot called name */
const aura4 = (from: number, name: string, at: (t: number) => number, r: number, wider = 0) => { const q = AURA.find((s) => s.what === name); if (!q) throw new Error("episode 4 has no shot " + name); SH.push({ from, what: "trailer: " + name, fn: (t) => { const c = q.cam(at(t)); return [c.pos, c.look]; }, fov: q.cam(q.from).fov + wider, r, aura: at }); };
const SS = (t: number, x = 0, y = 0, z = 0): V3 => plus(on(S2[0], S2[1], t), x, y, z), CAM2 = (t: number, x: number, z: number, h: number) => on(x, z, t, h);

// the trailer
aura4(-1, "it blows up behind me; I do not turn round", (t) => (t < T.tasku ? 65.22 + (t - T.tasku) * 0.75 : 65.22 + t - T.tasku), 70);
aura4(T.monster - 0.22, "the monster shakes", (t) => t + 131.85, 50, 15);
aura4(T.dia0 - 0.12, "sleep.", (t) => t + 136.83, 20);
// where I met it: from the bag up over the square (the title)
ride(DUSK0, "the bag, and then the whole square", (t) => { const k = ez((t - T.ketemu - 0.15) / 3); return [lerp([1.5, 0.85, 5.0], [2.2, 9.5, 35], k), lerp([0, 0.62, 0], [0, 10.5, -14], k)]; }, 46, 46);
shot(T.di1 - 0.1, "people walk round it", [[-3, 1.8, 26], [0.4, 3.4, 0]], [[-2, 1.8, 23.4], [0.3, 3.2, 0]], 44, 34);
shot(T.tas1 - 0.3, "two men pull", [[1.0, 1.5, 14.4], [-2.05, 1.8, 0]], [[0.4, 1.4, 13.5], [-2.05, 1.8, 0]], 44, 22);
shot(T.kecil - 0.13, "me as a boy, and me now", [[1.7, 1.5, 7.6], [-0.75, 1.45, -0.4]], [[1.5, 1.5, 7.1], [-0.75, 1.45, -0.4]], 42, 20);
shot(T.tengah - 0.1, "right in the middle", [[0.6, 20, 5], [0, 0, -0.4]], [[-0.8, 42, 10], [0, 0, -0.4]], 50, 40);
shot(T.tahu - 0.1, "whose is it", [[0.45, 0.85, 5.9], [0, 1.6, -0.9]], [[0.3, 0.8, 5.2], [0, 1.6, -0.9]], 52, 20);
shot(T.burung - 0.1, "no bird flies over it", [[0.9, 0.8, 8.6], [0.1, 5.0, 0]], [[0.6, 0.8, 8.2], [0.1, 4.75, 0]], 66, 30);
ride(T.derek - 0.1, "the biggest crane", (t) => { const k = ez((t - T.derek - 0.75) / 1.9); return [lerp([-15, 4.6, 33], [-3.8, 0.9, 9.4], k), lerp([3.2, 10.4, -2], [0.7, 4.3, 0], k)]; }, 56, 40);
shot(T.taliD - 0.1, "the cable gives", [[-10.5, 1.9, 20], [1.6, 9.6, -1]], [[-10.5, 1.8, 20.6], [1.6, 9.4, -1]], 60, 40);
shot(T.geser - 0.1, "the bag has not moved", [[2.0, 1.0, 7.9], [0.7, 1.0, 0]], [[1.7, 0.95, 7.2], [0.7, 0.95, 0]], 42, 22);
shot(T.sore - 0.14, "the whole town comes", [[-9, 33, 66], [0, 2, 0]], [[-2.5, 13.5, 40], [0, 1.5, 0]], 46, 54);
shot(T.mau - 0.15, "Bang Jarot", [[-1.6, 0.85, -4.6], [0.15, 2.1, 9]], [[-1.4, 0.8, -4.0], [0.2, 2.35, 7]], 44, 26);
shot(T.belum - 0.12, "the day he held up a bus", [[-3.4, 1.0, 50.5], [0.9, 4.5, 38]], [[-2.8, 0.95, 49.4], [0.9, 4.5, 38]], 56, 26);
shot(T.bisa - 0.1, "he looks down at it", [[2.1, 1.5, 4.7], [0, 2.2, -1.5]], [[1.6, 1.5, 3.9], [0, 2.3, -1.5]], 44, 20);
ride(T.aku1 - 0.13, "behind everybody, me; and the post gives way", (t) => { const a = ez((t - T.aku1 + 0.1) / 1.75), b = ez((t - T.nyender + 0.25) / 1.35); return [lerp(lerp([-17, 2.9, 6.2], [-26.2, 2.7, 9.2], a), [-22.6, 2.2, 15.4], b), lerp(lerp([0, 1.9, -0.6], [-17.6, 2.3, 3.5], a), [-20.1, 3.7, 4.6], b)]; }, 48, 30);
ride(T.makan - 0.15, "I eat", (t, u) => { const g = on(POST[0] - 0.72, POST[2] + 0.57, t); return [plus(g, mix(-2.5, -2.25, u), 2.5, mix(4.5, 4.0, u)), plus(g, -0.2, 2.15, 0)]; }, 46, 18);

shot(T.pegang - 0.15, "Bang Jarot takes the strap", [[3.6, 2.0, 7.2], [0, 1.9, -0.6]], [[2.6, 1.9, 6.0], [0, 2.0, -0.6]], 44, 26);
shot(T.mundurO - 0.1, "everybody steps back", [[1, 9, 20], [0, 1.6, -4]], [[1, 8, 18], [0, 1.6, -4]], 50, 36);
shot(T.dia - 0.1, "he gathers it", [[1.5, 1.35, 4.5], [0, 2.1, -0.9]], [[0.9, 1.25, 3.7], [0, 2.2, -0.9]], 44, 22);
shot(T.aura + 0.45, "his whole aura", [[-4.2, 1.5, 15], [0, 5.2, -2]], [[-3.2, 1.3, 12.6], [0, 5.0, -2]], 58, 40);
shot(T.aura + 2.05, "the strap is a bar, the bag does not even lean", [[-2.2, 0.64, 3.9], [0.05, 0.86, -0.1]], [[-1.8, 0.62, 3.5], [0.05, 0.82, -0.1]], 38, 20);
shot(T.tanah - 0.1, "the ground cracks", [[1.5, 30, 9], [0, 0, -0.5]], [[0.8, 44, 12], [0, 0, 0]], 50, 40);
shot(T.terus - 0.05, "the whole square tilts", [[3.4, 2.6, 48], [-4.4, 9.6, 0]], [[1.2, 3.2, 54], [-4.4, 11.4, 0]], 58, 60);
ride(T.miring + 1.35, "up here, on the high side", (t, u) => { const g = on(POST[0], POST[2], t); return [plus(g, mix(-5.4, -4.9, u), mix(3.3, 3.1, u), mix(4.9, 4.5, u)), plus(g, mix(2.2, 1.9, u), 1.45, -0.2)]; }, 54, 34);
ride(T.tasnya - 0.1, "and the bag?", (t, u) => { const g = on(0, 0, t); return [plus(g, mix(1.3, 1.0, u), 0.85, mix(4.6, 4.1, u)), plus(g, 0.06, 0.68, -0.1)]; }, 38, 20);
ride(T.lepas - 0.1, "he lets go", (t, u) => { const g = on(0, -1.2, t); return [plus(g, mix(-3.2, -2.4, u), 2.3, mix(7.4, 6.2, u)), plus(g, 0, mix(1.7, 2, u), 0)]; }, 44, 24);
ride(T.tangan - 0.1, "his hands shake", (t, u) => { const g = on(0, -1.18, t); return [plus(g, mix(1.5, 1.2, u), 2.75, mix(4.0, 3.6, u)), plus(g, 0, 2.35, 0.3)]; }, 42, 18);
ride(T.bilang - 0.1, "that is no bag", (t) => { const g = on(0, -1.18, t), u = ez((t - T.bilang) / 3.3); return [plus(g, mix(-1.7, -1.15, u), mix(2.0, 2.3, u), mix(4.6, 3.1, u)), plus(g, 0, mix(2.35, 2.7, u), 0)]; }, 42, 18);
shot(T.semua - 0.1, "everybody goes home", [[4, 18, 44], [0, 4, 0]], [[4, 20, 49], [0, 4, 0]], 50, 50);
ride(T.nggakN - 0.12, "nobody dares to look back", (t, u) => { const g = on(0, 0, t); return [plus(g, mix(0.9, 0.8, u), mix(1.0, 0.9, u), mix(5.6, 5.0, u)), plus(g, -0.1, mix(1.7, 1.5, u), -6)]; }, 50, 28);
ride(T.plastik - 0.12, "my bag leaks", (t, u) => [SS(t, mix(3.1, 2.8, u), 2.4, mix(4.3, 3.9, u)), SS(t, 0.45, 2.0, 0.2)], 42, 18);
ride(T.jatuh - 0.12, "one falls, and rolls", (t) => { const u = Math.max(0, t - T.jatuh - 0.06), k = ez((u - 0.2) / 1.5), fw = ez(u / 0.55), x = -18.75 + 5 * (1 - (1 - cl(u / 2.55)) ** 1.9), g = on(mix(-18.6, x - mix(0.6, 0.25, k), fw), BZ, t); return [plus(g, mix(1.2, 0.9, k), mix(1.9, 0.95, k), mix(7.2, 3.6, k)), plus(g, 0, mix(1.25, 0.35, k), 0)]; }, 44, 22);
ride(T.bukan - 0.12, "up the hill", (t, u) => [CAM2(t, mix(-10.7, -11.3, u), mix(8.05, 8.0, u), mix(0.62, 0.75, u)), CAM2(t, -18.2, mix(6.95, 6.8, u), mix(1.2, 1.35, u))], 44, 24);
ride(T.arah - 0.12, "to me", (t, u) => [CAM2(t, mix(-15.3, -15.9, u), mix(9.6, 9.2, u), mix(0.75, 0.8, u)), SS(t, 0.42, mix(1.25, 1.35, u), 0.2)], 56, 20);
ride(T.mikir - 0.12, "I do not think about that", (t, u) => [SS(t, mix(2.5, 2.3, u), 2.55, mix(4.0, 3.7, u)), SS(t, 0.42, 2.25, 0.1)], 43, 18);
ride(T.cuma - 0.12, "there is one thing that could hold them", (t, u) => [CAM2(t, mix(-25.2, -24.4, u), mix(9.3, 9.0, u), 3.9), CAM2(t, -4, 1.3, 0.9)], 42, 40);
ride(T.jadi - 0.25, "down to the bag", (t, u) => { const g = on(-0.6, 0, t); return [plus(g, mix(3.4, 2.9, u), mix(1.3, 1.5, u), mix(6.8, 5.8, u)), plus(g, mix(-0.7, 0.15, u), 1.6, 0)]; }, 50, 24);
ride(T.tas - 0.05, "one hand", (t, u) => { const g = on(0, 0, t); return [plus(g, mix(0.9, 0.7, u), 1.5, mix(5.4, 5.0, u)), plus(g, -0.1, 1.35, 0)]; }, 42, 18);
ride(T.pakai - 0.06, "nothing to it", (t, u) => { const g = on(-0.7, 0, t); return [plus(g, mix(1.7, 1.4, u), 1.9, mix(5.9, 5.5, u)), plus(g, mix(0.3, -0.35, ez(u * 2.4)), mix(1.6, 2.0, ez(u * 1.6)), 0)]; }, 44, 24);
ride(T.pakai + 1.9, "small, on a square that hangs crooked", (_, u) => [[mix(3, 4.5, u), mix(8.6, 11, u), mix(30, 58, u)], [mix(-0.8, -1.6, u), mix(7.6, 9.4, u), 0]], 46, 60);
shot(T.hening - 0.1, "the whole city has stopped", [[3, 15, 106], [0, 3.5, 50]], [[2.6, 14.4, 103], [0, 3.5, 50]], 46, 60);
shot(T.takN - 0.12, "nobody breathes", [[0.6, 2.5, -41], [0.65, 2.3, -28]], [[0.6, 2.45, -39.6], [0.65, 2.35, -28]], 42, 24);
ride(T.akuN - 0.15, "I look round: nobody using it, right?", (t, u) => { const g = on(MINE[0], MINE[1], t); return [plus(g, mix(2.2, 1.8, u), 2.4, mix(-7.0, -5.8, u)), plus(g, 0.4, mix(1.95, 2.05, u), 0)]; }, 44, 22);
ride(T.jawab - 0.95, "nobody answers", (t, u) => { const g = on(MINE[0], MINE[1], t); return [plus(g, mix(-1.7, -1.5, u), 3.6, mix(6.4, 6.0, u)), plus(g, 1.0, 0.9, -14)]; }, 44, 44);
ride(T.udah - 0.12, "then I go home", (t, u) => { const g = on(-0.5, 4.5, t); return [plus(g, mix(1.5, 1.3, u), mix(0.9, 1.0, u), mix(8.4, 7.6, u)), plus(g, -0.1, mix(1.9, 2.0, u), -2)]; }, 46, 30);

// at night
shot(NIGHT0, "one comes back", [[-6.5, 10.4, 29], [3.2, 12.4, 0]], [[-5.8, 9.9, 25.5], [3.0, 11.4, 0]], 54, 44);
ride(T.jongkok - 0.28, "he kneels where it stood", (t, u) => [CAM2(t, mix(-2.9, -2.4, u), mix(-5.4, -4.8, u), 1.9), CAM2(t, 0.35, 1.3, 1.35)], 44, 22);
ride(T.gores - 0.12, "ten lines in the stone", (t) => { const a = ez((t - T.panjang + 0.2) / 0.9), b = ez((t - T.dalam + 0.15) / 0.5), c = ez((t - T.sepuluh + 0.35) / 0.9), h = (p: V3, q: V3, k: number) => lerp(p, q, k); const P = h(h(h([-1.4, 2.4, -3.6], [-2.7, 1.9, -3.1], a), [-4.0, 2.3, -3.0], b), [0.2, 13.4, -4.2], c), L = h(h(h([-2.0, 0, 0], [-3.5, 0, 0], a), [-4.5, 0, 0.1], b), [0, 0, 0], c); return [CAM2(t, P[0], P[2], P[1]), CAM2(t, L[0], L[2], 0)]; }, 46, 20);
ride(T.jari - 0.12, "fingers that held on, and were dragged", (t, u) => [CAM2(t, mix(-6.4, -5.4, u), mix(2.9, 2.6, u), mix(1.5, 1.7, u)), CAM2(t, mix(-1.7, -0.9, u), 0.1, 0.5)], 54, 22);
ride(T.petugas - 0.15, "he puts out the light", (t, u) => [CAM2(t, mix(-1.5, -1.3, u), mix(-3.9, -3.5, u), 1.75), CAM2(t, 0.45, 1.6, 1.6)], 44, 20);
ride(T.selama - 0.15, "it was never heavy", (t, u) => { const g = on(K[0], K[1], t), y = mix(3.0, 2.25, low(t)); return [plus(g, mix(-1.6, -1.2, u), y - 0.25, mix(-4.8, -4.0, u)), plus(g, 0, y - 0.1, 0)]; }, 40, 18);
ride(T.lihat - 0.2, "toward my house", (t, u) => { const g = on(K[0], K[1], t); return [plus(g, mix(2.3, 2.1, u), 3.1, mix(-4.6, -4.2, u)), [-15.6, 17.5, 45]]; }, 40, 44);
ride(T.barusan - 0.13, "and just now it lost", (t, u) => { const g = on(K[0], K[1], t); return [plus(g, mix(-1.5, -1.2, u), 2.2, mix(3.9, 3.3, u)), plus(g, 0.05, 2.95, 0)]; }, 42, 20);
shot(T.kalah + 0.75, "alone with it", [[-12.6, 27, 41], [0.6, 5, 0]], [[-12.2, 26, 39], [0.6, 5, 0]], 34, 44);
// my room
const room = (from: number, what: string, a: Pair, c: Pair, fov: number) => shot(from, what, [rp(...a[0]), rp(...a[1])], [rp(...c[0]), rp(...c[1])], fov, 14);
room(ROOM0, "I put it in my room", [[1.7, 2.9, 8.2], [-0.2, 2.35, -0.6]], [[1.4, 2.8, 7.4], [-0.2, 2.3, -0.6]], 48);
room(T.ringan - 0.15, "light as nothing", [[-1.1, 2.1, 6.9], [-0.72, 1.7, 0.1]], [[-1.2, 2.05, 6.3], [-0.72, 1.75, 0.1]], 46);
room(T.masukin - 0.55, "one goes in", [[0.3, 2.2, 7.4], [-0.32, 1.6, 0.3]], [[0.2, 2.1, 6.9], [-0.3, 1.55, 0.3]], 44);
room(T.nutup - 0.15, "the zip closes by itself", [[0.3, 2.1, 7.1], [-0.3, 1.6, 0.4]], [[-0.25, 1.65, 4.7], [0.36, 1.36, 0.75]], 41);
room(T.terusL - 0.13, "somebody in there speaks", [[1.1, 2.1, 6.8], [-0.35, 1.72, 0.1]], [[0.9, 2.05, 6.2], [-0.35, 1.7, 0.1]], 44);
room(T.lagi - 0.22, "again", [[0.1, 1.6, 4.6], [0.35, 1.34, 0.8]], [[0.2, 1.5, 3.9], [0.35, 1.34, 0.8]], 36);
room(T.lagi + 1.3, "red on my face", [[0.1, 2.1, 5.1], [-0.58, 1.9, 0]], [[0.0, 2.1, 4.8], [-0.6, 1.9, 0]], 50);
// under the square
ride(ROOM1, "the square, down to the hole", (t) => { const k = ez((t - T.dan - 0.35) / 2.7); return [lerp([-8, 20, 41], on(1.2, 4.2, t, 3.6), k), lerp([0, 5, 0], on(0, 0, t), k)]; }, 48, 50);
ride(T.mulai - 0.12, "something starts to breathe", (t, u) => [CAM2(t, mix(-3.4, -2.9, u), mix(5.4, 4.8, u), mix(1.9, 2.1, u)), CAM2(t, 0.1, 0, 0.3)], 50, 24);
ride(T.napasN + 0.5, "in", (t) => { const a = cl((t - T.napasN - 0.5) / (LOOP_AT - T.napasN - 0.5)), h = mix(9, 0.9, ez(a / 0.72)) - 7.2 * cl((a - 0.6) / 0.4) ** 2; return [on(0.05, 0.12, t, h), on(0, -0.3, t, h - 6)]; }, 52, 24);

SH.sort((a, b) => a.from - b.from);
export const shots: Shot[] = SH.map((s, i) => { const end = SH[i + 1]?.from ?? LOOP_AT; return { from: s.from, what: s.what, r: s.r, aura: s.aura, cam: (t: number) => { const [pos, look] = s.fn(t, ez((t - s.from) / (end - s.from)) * 0.5 + 0.5 * cl((t - s.from) / (end - s.from))); return { pos, look, fov: s.fov }; } }; });
export const shotAt = (t0: number): Shot => { const t = clock(t0); let s = shots[0]; for (const x of shots) if (x.from <= t) s = x; return s; };
export const camAt = (t0: number): Cam => shotAt(t0).cam(clock(t0));
