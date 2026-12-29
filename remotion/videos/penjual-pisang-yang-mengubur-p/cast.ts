/* Penjual Pisang yang Mengubur Pisangnya di Tanah: the cast, the blocking, the pit and the shot list (pure, no React), on the ricks3 kit.
   A made-up story with one true fact: green bananas in a smoked, closed pit turn yellow in about five days. Mas Bayu buries his, Bang Hendra hangs his in the open; the race needs a thousand.
   From above (x to the right, z to the camera): the soil plot x -2.6 .. 0.4, z -0.22 .. 1.5 with the pit at (-1, 0.55); Bayu behind it (z -0.5); the smoke pot at its left end; Hendra's rack at
   x 1.5 .. 3.2, z -0.85; the running track x 3.9 .. 8.7 from z 2 into the depth with the finish arch at z -5; the service lane at z -7.5, the grandstand behind it; a blue warm-up court in front.
   Scenes on one clock: the contest (0), lining the pit (Lubangnya), the smoke (lalu ia), the guard (Asapnya), day four (Hari), race day (Pagi), the count (Lima), the finish (Seribu), the next day (Besoknya).
   All times come from the voice (words.json) by word. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, type Cam, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

const X = WORDS as { w: string; a: number; b: number }[];
/** the index / the start / the end of the n-th time the voice says a word (words.json) */
const ix = (w: string, n = 0) => { const hit = X.map((x, i) => (x.w === w ? i : -1)).filter((i) => i >= 0)[n]; if (hit === undefined) throw new Error(`the voice does not say ${w} (${n})`); return hit; };
export const wa = (w: string, n = 0) => X[ix(w, n)].a, wb = (w: string, n = 0) => X[ix(w, n)].b;
export const TOTAL = X[X.length - 1].b + 0.7;
const c01 = (v: number) => Math.min(1, Math.max(0, v));
export const sm = (u: number) => { const k = c01(u); return k * k * (3 - 2 * k); };
export const span = (t: number, a: number, b: number) => c01((t - a) / (b - a));
const mix = (a: Pt, b: Pt, k: number): Pt => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

/** the story's moments (words of words.json) */
export const T = {
  kubur: wa("mengubur"), dalam0: wa("dalam"), tanahE: wb("tanah."), lima: wa("Lima"), panitia: wa("panitia"), seribu: wa("seribu"), kuningE: wb("kuning."), saing: wa("Saingannya,"), hendra1: wa("Hendra,"), gantung: wa("menggantung"), gantungE: wb("pisangnya."),
  hendra2: wa("Hendra"), q1: wa('"Pisangnya'), meninggal: wa("meninggal,"), q1E: wb('Mas?"'), bayu1: wa("Bayu", 1), lubang: wa("Lubangnya"), alasi: wa("alasi"), pisang1: wa("pisang,"), tutup: wa("tutup"), lalu: wa("lalu"), tiup: wa("tiupkan"), lewat: wa("lewat"), bambuE: wb("bambu."),
  asapnya: wa("Asapnya"), rembes: wa("merembes"), satpam: wa("Satpam"), lari: wa("lari"), ember: wa("ember."), q2: wa('"Mas,'), kuburan: wa("kuburannya"), q2E: wb('kebakaran!"'),
  hari4: wa("Hari"), hijau: wa("hijau."), jemur: wa("jemur,"), kipasi: wa("kipasi,"), tetap: wa("tetap"), hijau2E: wb("hijau.", 1), celah: wa("Di"), ujung: wa("ujung"), mulai: wa("mulai"), kuningM: wa("menguning."),
  pagi: wa("Pagi"), seribu2: wa("seribu", 1), kumpulE: wb("berkumpul."), hendra4: wa("Hendra", 2), panik: wa("panik,"), cat: wa("mengecat"), baru: wa("Baru"), pegang: wa("dipegang"), catnya: wa("catnya"), tempel: wa("menempel"), tanganE: wb("tangan."),
  bayu3: wa("Bayu", 2), cangkul: wa("mencangkul"), daunnya: wa("Daunnya"), buka: wa("buka,"), satu: wa("satu", 1), kuning2: wa("kuning"), semuaE: wb("semua."),
  rahasia: wa("Rahasianya,"), asap2: wa("asap", 1), panas: wa("panas"), etilen: wa("etilen,"), pemicu: wa("pemicu"), luar: wa("Di", 1), buyar: wa("buyar."), dalam: wa("Di", 2), kurung: wa("terkurung,"), ikut: wa("ikut"), keluar: wa("mengeluarkan"), sendiriE: wb("sendiri."),
  lima2: wa("Lima", 1), kuning3: wa("kuning.", 2), kalau: wa("Kalau"), bisa: wa("bisa"), dua: wa("dua"), hariE: wb("hari."), seribu3: wa("Seribu"), habis: wa("habis"), finisE: wb("finis."),
  besok: wa("Besoknya"), hendra5: wa("Hendra", 3), cangkul2: wa("cangkul"), pisang5: wa("pisang", 4), q3: wa('"Mas,', 1), masih: wa("masih", 1), q3E: wb('dikubur?"'), bayu4: wa("Bayu", 3), tawa: wa("tertawa,"), gali: wa("menggali"), baru2: wa("baru."),
};
/** the loop: from here to the end the picture is the hook's own place in the seconds BEFORE frame 0 (time runs up to 0) */
export const LOOP_IN = T.bayu4 - 0.1;
/** the scenes: lining the pit, blowing the smoke, the guard, day four, race day, the count, the finish, the next day */
export const PREP = T.lubang - 0.1, BLOW = T.lalu - 0.08, SEEP = T.asapnya - 0.1, DAY4 = T.hari4 - 0.1, RACE = T.pagi - 0.1, COUNT = T.lima2 - 0.1, FIN = T.seribu3 - 0.1, NEXT = T.besok - 0.1;
/** the card covers the frame between these times; it opens out of the pit */
export const IRIS = [T.rahasia - 0.42, T.rahasia + 0.05] as const, CUT_END = COUNT;
export const inCut = (t: number) => t >= IRIS[0] && t < CUT_END;
/** the world's own time: the next day is the hook's place some seconds earlier, so it runs into the loop */
export const worldT = (t: number) => t >= NEXT ? t - TOTAL : t;

// ---------- the people (new for this video) ----------
const base = { skin: "#ffffff", face: "ricks", detail: true } as const;
export const BAYU: Person = { ...base, face: "ricks", role: "penjual", head: "lebar", headAspect: 0.98, eyeSize: 1.12, eyeGap: 1.02, eyeHigh: 0.1, lids: 0.2, mouthW: 0.92, mark: "lesung", brow: "kacang", hair: "sapuan", hairColor: "#1d1210", hat: "bandana", hatColor: "#e8432f", shirt: "#2f74d8", shirt2: "#f4efe2", garment: "tee", pants: "#5a4632", shoe: "#26262b", build: "slim", rag: "#fff1c8" };
export const HENDRA: Person = { ...base, face: "ricks", role: "penjual", head: "lonjong", headAspect: 1.06, eyeSize: 0.92, eyeGap: 1.18, eyeHigh: 0.62, lids: 0.34, mouthW: 1.28, mark: "tahi", brow: "lengkung", hair: "undercut", hairColor: "#4a2415", shirt: "#e0457f", shirt2: "#5b1f5e", garment: "buttons", pants: "#2c3350", shoe: "#f0e6d2", build: "round", rag: "#7fe0d0" };
export const SATPAM: Person = { ...base, face: "ricks", role: "satpam", head: "kotak", headAspect: 0.9, eyeSize: 1.26, eyeGap: 0.9, eyeHigh: -0.35, lids: 0.0, mouthW: 1.1, stubble: true, brow: "tebal", hair: "cepak", hairColor: "#15100f", hat: "police", hatColor: "#22335c", shirt: "#dfe7f2", shirt2: "#22335c", garment: "service", pants: "#22335c", shoe: "#17161a", build: "normal", badge: true };
export const PANITIA: Person = { ...base, face: "ricks", role: "petugas", head: "lancip", headAspect: 0.86, eyeSize: 1.0, eyeGap: 1.1, eyeHigh: 0.95, lids: 0.08, mouthW: 0.82, mark: "bintik", brow: "lurus", hair: "belah", hairColor: "#2a1a12", hat: "cap", hatColor: "#ff7a1f", shirt: "#ffffff", shirt2: "#ff7a1f", garment: "vest", pants: "#3a4a3c", shoe: "#3a7fd0", build: "slim", idcard: "#38b6e8" };
const orang = (o: Omit<Person, "skin" | "face" | "role"> & { role?: string }): Person => ({ ...base, role: "warga", ...o });
type Spot = [number, number];
/** the others: [head width, who] */
export const CROWD: Record<string, [number, Person]> = {
  lari1: [0.47, orang({ head: "bulat", headAspect: 0.84, eyeSize: 1.2, eyeGap: 0.84, eyeHigh: 0.4, lids: 0.0, mouthW: 1.24, brow: "pendek", hair: "jabrik", hairColor: "#1b1310", shirt: "#35c46f", shirt2: "#ffffff", garment: "tee", pants: "#1f6b46", shoe: "#ff5a4a", build: "slim" })],
  lari2: [0.48, orang({ role: "mahasiswa", head: "kotak", headAspect: 1.02, eyeSize: 0.8, eyeGap: 1.22, eyeHigh: 0.2, lids: 0.38, mouthW: 0.98, mark: "codet", brow: "garis", hair: "keriting", hairColor: "#2b1a12", shirt: "#ff9a2e", shirt2: "#22335c", garment: "tee", pants: "#22335c", shoe: "#ffffff", build: "normal" })],
  lari3: [0.46, orang({ head: "lancip", headAspect: 1.0, eyeSize: 1.3, eyeGap: 1.0, eyeHigh: -0.7, lids: 0.16, mouthW: 0.86, brow: "lengkung", hair: "cepak", hairColor: "#3a2418", hat: "cap", hatColor: "#f4f0e6", shirt: "#8e5be0", shirt2: "#ffe14d", garment: "tee", pants: "#3b3b44", shoe: "#35c46f", build: "slim" })],
  bapak: [0.49, orang({ head: "lebar", headAspect: 0.88, eyeSize: 0.84, eyeGap: 0.94, eyeHigh: 0.8, lids: 0.3, mouthW: 1.32, brow: "lurus", hair: "short", hairColor: "#221712", shirt: "#f2d9a0", shirt2: "#7a4a2a", garment: "koko", pants: "#4a4038", shoe: "#8a5a3a", build: "round" })],
  jaket: [0.48, orang({ head: "lonjong", headAspect: 0.94, eyeSize: 1.1, eyeGap: 1.24, eyeHigh: -0.4, lids: 0.24, mouthW: 1.16, brow: "tebal", hair: "acak", hairColor: "#17100e", shirt: "#38b0c8", shirt2: "#fff3d0", garment: "jacket", pants: "#5a3b52", shoe: "#26262b", build: "normal" })],
  tas: [0.46, orang({ role: "mahasiswa", head: "bulat", headAspect: 1.08, eyeSize: 0.96, eyeGap: 0.8, eyeHigh: -0.1, lids: 0.12, mouthW: 0.8, mark: "tahi", brow: "kacang", hair: "belah", hairColor: "#4a2c1a", shirt: "#f4f0e6", shirt2: "#d8432f", garment: "tee", pants: "#31507a", shoe: "#e8b62f", build: "slim", backpack: "#d8432f" })],
};
export const BX = -1.0, B0: Spot = [BX, -0.5], H0: Spot = [1.12, -0.35], P0: Spot = [0.1, -1.95];

// ---------- the pit, shared with world.tsx ----------
/** the plot of soil: its rectangle; the pit in it: its centre, its half sizes, its depth */
export const PLOT = { x: [-2.6, 0.4] as Spot, z: [-0.22, 1.5] as Spot }, PIT = { x: BX, z: 0.56, rx: 0.66, rz: 0.5, deep: 0.52 };
/** the blows of the hoe */
const COVER = [0.55, 1.3, 2.05, 2.75], TAMP = Array.from({ length: 9 }, (_, i) => 3.5 + i * 1.05), DIG = [-1.72, -1.12], SHUT = [T.tutup + 0.06, T.tutup + 0.56];
export const UNDIG = [T.cangkul - 0.1, T.cangkul + 0.42, T.cangkul + 0.94];
export const BLOWS = [...DIG, -0.5, ...COVER, ...TAMP, ...SHUT, ...UNDIG];
const steps = (t: number, at: number[], w = 0.24) => at.reduce((s, a) => s + sm(span(t, a, a + w)), 0) / at.length;
export const SLIDE = [-0.5, -0.06] as const, LEAF0 = T.lubang + 0.32, DROP = [T.pisang1 + 0.06, T.pisang1 + 0.5] as const, FOLD = [T.pisang1 + 0.42, T.tutup + 0.02] as const, OPEN = [T.daunnya - 0.02, T.buka + 0.45] as const;
/** the pit at t: d how deep it is dug, f how far it is filled, m the mound on it, k the leaves (1 spread open .. 0 folded shut), line the leaves are in it, b the bananas (0 on the rim .. 1 inside), n there are any, crack */
export const pit = (t: number) => {
  const o = { d: 1, f: 0, m: 0, k: 1, line: false, b: 1, n: true, crack: 0, ripe: 0 };
  if (t < 0) return { ...o, d: steps(t, DIG), b: sm(span(t, SLIDE[0], SLIDE[1])) };
  if (t < PREP) return { ...o, f: steps(t, COVER), m: 0.25 * steps(t, COVER) + 0.75 * sm(span(t, 3.2, 7.5)), n: t < 3.3 };
  if (t < SEEP) return { ...o, line: t >= LEAF0, b: sm(span(t, DROP[0], DROP[1])), n: t >= DROP[0] && t < BLOW, k: 1 - sm(span(t, FOLD[0], FOLD[1])), f: steps(t, SHUT), m: t < BLOW ? 0.7 * steps(t, SHUT) : 1 };
  if (t < RACE) return { ...o, f: 1, m: 1, n: false, crack: t < DAY4 ? 0.55 : 1 };
  if (t < IRIS[1]) { const u = t < UNDIG[0] ? 0 : steps(t, UNDIG); return { ...o, f: 1 - u, m: 1 - u, line: t >= UNDIG[0], k: sm(span(t, OPEN[0], OPEN[1])), n: t >= UNDIG[0], crack: 1 - u, ripe: 1 }; }
  if (t < NEXT) return { ...o, line: true, n: t < FIN, ripe: 1 };
  return { ...o, d: 0, n: false };
};
/** the hoe: its blade (tip) and the end of its handle (top); it stands in the ground when his hands are free */
const HOE_L = 1.02, REST = { tip: [-0.5, 0.03, -0.3] as Pt, top: [-0.56, 1.05, -0.42] as Pt };
export const hoe = (t: number): { tip: Pt; top: Pt; hold: number } => {
  const prev = BLOWS.filter((b) => b <= t).pop() ?? -99, next = BLOWS.find((b) => b > t) ?? 999, busy = Math.max(1 - sm(span(t, prev + 0.35, prev + 0.75)), sm(span(t, next - 0.8, next - 0.42)));
  const gap = Math.min(next - prev, 1.1), s = next - gap, lift = next - t > 0.17 ? (next < 900 ? sm(span(t, s + 0.12, next - 0.2)) : 0) : 1 - ((t - next + 0.17) / 0.17) ** 2;
  const hand = mix([-0.86, 0.7, -0.16], [-0.8, 0.98, -0.24], lift), aim = mix([-1.02 + 0.12 * Math.sin(prev * 9), -0.02, 0.42], [-0.32, 1.85, 0.12], lift), d = [aim[0] - hand[0], aim[1] - hand[1], aim[2] - hand[2] + 0.55 * Math.sin(Math.PI * lift)], n = Math.hypot(d[0], d[1], d[2]);
  const tip: Pt = [hand[0] + (d[0] / n) * 0.84, hand[1] + (d[1] / n) * 0.84, hand[2] + (d[2] / n) * 0.84], top: Pt = [hand[0] - (d[0] / n) * (HOE_L - 0.84), hand[1] - (d[1] / n) * (HOE_L - 0.84), hand[2] - (d[2] / n) * (HOE_L - 0.84)];
  return { tip: mix(REST.tip, tip, busy), top: mix(REST.top, top, busy), hold: busy };
};
const HOE_G = (t: number): Pt => { const h = hoe(t); return mix(h.top, h.tip, (HOE_L - 0.84) / HOE_L); };
/** the smoke: the pot with its embers, the bamboo that leads into the ground, the blowpipe in his hands */
export const POT: Pt = [-2.95, 0, 0.45], KB: Spot = [-2.95, -0.15], PIPE: Pt[] = [[-2.8, 0.27, 0.45], [-2.3, 0.25, 0.5], [-1.85, 0.17, 0.54], [-1.42, 0.02, 0.56]];
export const SMOKE: Spot[] = [[-1.32, 0.46], [-1.0, 0.7], [-0.68, 0.42], [-1.12, 0.3], [-0.8, 0.86]];
/** the guard's pail */
export const pail = (t: number): Pt | null => { if (t < SEEP || t >= DAY4) return null; const [x, z] = cast.place("satpam", t); return [x + 0.3, 0.6 + 0.03 * Math.abs(Math.sin(t * 9)) * (t < T.q2 ? 1 : 0), z + 0.12]; };
/** Hendra's rack: where the three bunches hang; the tray in the sun; the calendar on its post */
export const RACK = { x: [1.5, 3.2] as Spot, z: -0.85, y: 1.86 }, HANG = [1.86, 2.33, 2.8], TRAY: Pt = [2.3, 0.56, 0.92], CAL: Pt = [3.56, 1.38, -0.72];
/** a bunch lies on the tray in the sun on day four */
export const onTray = (t: number) => t >= T.jemur - 0.55 && t < RACE;
export const layAt = (t: number): Pt | null => t >= T.jemur - 0.55 && t < RACE ? mix([2.32, 1.02, 0.56], [TRAY[0], TRAY[1] + 0.12, TRAY[2]], sm(span(t, T.jemur - 0.45, T.jemur + 0.05))) : null;
export const fan = (t: number): { p: Pt; rz: number } | null => t >= T.kipasi - 0.5 && t < RACE ? { p: [2.74, 0.84 + 0.07 * Math.sin(t * 19), 0.5], rz: 0.55 * Math.sin(t * 19 - 0.5) } : null;
/** the paint: how much of the first bunch is yellow, the brush in his hand */
export const paint = (t: number) => t >= RACE && t < COUNT ? sm(span(t, T.cat - 0.1, T.baru - 0.05)) : t >= COUNT && t < NEXT ? 1 : 0;
export const brush = (t: number): Pt | null => t >= T.hendra4 - 0.05 && t < T.pegang - 0.35 ? [1.6 + 0.03 * Math.sin(t * 5), 1.12 + 0.17 * Math.sin((t - T.cat) * 8.5), -0.5] : null;
/** the committee man's palm, yellow with paint */
const PT: Spot = [2.72, 0.02];
export const palm = (t: number): Pt | null => t >= T.pegang && t < T.bayu3 - 0.1 ? mix([2.5, 1.12, -0.42], [2.36, 1.04, 0.22], sm(span(t, T.catnya - 0.55, T.catnya - 0.1))) : null;
/** the finish table and how many bananas are left on it */
export const TABLE: Spot = [4.75, -0.75];
export const left = (t: number) => t >= FIN ? 1 - span(t, FIN + 0.1, T.finisE - 0.1) : 1;
/** the day on the calendar; on "dua belas" the pages fly */
export const day = (t: number) => t < DAY4 ? 1 : t < RACE ? 4 : t < T.kalau ? 5 : t < FIN ? Math.min(13, 5 + Math.floor(8 * span(t, T.kalau + 0.15, T.dua + 0.25))) : t < NEXT ? 5 : 6;
/** the two bunches nobody touched turn yellow when the pages reach twelve */
export const late = (t: number) => t >= T.kalau && t < FIN ? sm(span(t, T.dua - 0.2, T.dua + 0.5)) : 0;
/** the painted bunch in Hendra's hand, his hoe on the shoulder */
export const gift = (t: number): Pt | null => { if (t < NEXT || t >= LOOP_IN) return null; const [x, z] = cast.place("hendra", t), k = sm(span(t, T.q3 - 0.3, T.q3 + 0.1)); return [x - 0.33, 0.7 + 0.2 * k, z + 0.16]; };

// ---------- what drives ----------
const lane = (z: number, v: number, L: number, off: number, x0: number) => (t: number): Spot => [((((worldT(t) * v + off) % L) + L) % L) + x0, z];
export const CARTS = [{ id: "mobil golf", at: lane(-6.9, 2.6, 43.4, 19.9, -31), color: "#f4f0e6" }, { id: "mobil sapu", at: lane(-8.3, -2.2, 36.75, 33.6, -25), color: "#f2a51c" }];
const down = (x: number, v: number, off: number) => (t: number): Spot => [x, ((((worldT(t) * v + off) % 60) + 60) % 60) - 48];
export const VANS = [{ id: "angkot biru", at: down(12.6, 4.4, 38), color: "#2f86c9" }, { id: "angkot merah", at: down(15.0, -4.8, 44), color: "#d8432f" }, { id: "angkot hijau", at: down(12.6, 4.4, 12), color: "#2f9a5a" }];
export const MOVERS = [...CARTS, ...VANS];
/** B140 b: ground covered by the story's own things: the warm-up court, the grandstand and its lawn, the track, the far road's verge */
export const FILLED = [{ x: [-14, 14] as Spot, z: [2.7, 14] as Spot }, { x: [-40, 3.7] as Spot, z: [-60, -9.2] as Spot }, { x: [-40, 3.7] as Spot, z: [-6, -3.9] as Spot }, { x: [3.7, 40] as Spot, z: [-90, 8] as Spot }, { x: [-40, -7.5] as Spot, z: [-4, 8] as Spot }];

// ---------- the acting ----------
const say = (i: number, j: number, seed: number): Beat[] => [{ t: X[i].a - 0.05, talk: X.slice(i, j + 1).map((w) => [w.a, Math.max(w.b, w.a + 0.16), w.w.replace(/["?!.,]/g, "")] as [number, number, string]), accents: X.slice(i, j + 1).filter((_, k) => k % 2 === 1).map((w) => w.a), seed }];
const op = (t: number, until: number, grip: (t: number) => Pt, gripL?: (t: number) => Pt, lean = 4, carry?: true): Beat => ({ t, dur: until - t, operate: { grip, gripL, lean: () => lean, height: () => 1.04, stance: 0.3, carry } });
const pace = (a: Spot, b: Spot, v: number, t0: number, until: number, stop = 1): Beat[] => { const o: Beat[] = [], dur = Math.hypot(b[0] - a[0], b[1] - a[1]) / v; let t = t0, to = b; while (t < until) { o.push({ t, walk: to, dur }); t += dur + stop; to = to === b ? a : b; } return o; };
const box = (id: string, x0: number, x1: number, z0: number, z1: number, t?: [number, number]): Solid => ({ id, x: [x0, x1], z: [z0, z1], t });
export const SOLIDS: Solid[] = [box("the pit", -1.8, -0.2, -0.2, 1.3), box("the smoke pot", POT[0] - 0.24, POT[0] + 0.24, POT[2] - 0.24, POT[2] + 0.24), box("the rack", 1.42, 3.7, -1.15, -0.62), box("Hendra's counter", 1.5, 3.5, -2.2, -1.6), box("the tray", TRAY[0] - 0.42, TRAY[0] + 0.42, TRAY[2] - 0.32, TRAY[2] + 0.32, [DAY4, RACE]),
  box("Bayu's cart", -4.1, -2.5, -2.5, -1.6), box("the finish table", TABLE[0] - 0.75, TABLE[0] + 0.75, TABLE[1] - 0.35, TABLE[1] + 0.35), box("arch post left", 3.55, 4.15, -5.4, -4.6), box("arch post right", 8.45, 9.05, -5.4, -4.6)];
const beside = (who: string, dx: number, y: number, dz = 0) => (t: number): Pt => { const [x, z] = cast.place(who, t); return [x + dx, y, z + dz]; };
const LINE: Record<string, Spot> = { lari1: [-6.6, -3.0], lari2: [2.9, -3.65], lari3: [-2.0, -4.4], bapak: [-4.8, -5.1], jaket: [6.4, -2.4], tas: [5.0, 0.6] };
/** people about the court all day */
const strolling = (from: number, until: number): Record<string, Beat[]> => ({ lari1: pace(LINE.lari1, [-2.6, -3.0], 1.05, from, until, 0.1), lari2: pace(LINE.lari2, [-1.4, -3.65], 1.0, from + 0.2, until, 0.1), lari3: pace(LINE.lari3, [2.6, -4.4], 1.05, from + 0.1, until, 0.1), bapak: pace(LINE.bapak, [-7.4, -5.1], 0.85, from + 0.5, until, 0.2), jaket: pace(LINE.jaket, [6.4, -4.4], 0.95, from + 0.3, until, 0.2), tas: pace(LINE.tas, [7.8, 0.4], 0.9, from + 0.4, until, 0.2) });
const CLIP_G = (s: 1 | -1) => (t: number): Pt => { const [x, z] = cast.place("panitia", t); return [x + s * 0.2, 0.78, z + 0.2]; };
export const clip = (t: number): Pt | null => t < PREP || (t >= SEEP && t < DAY4) || (t >= COUNT && t < FIN) ? (() => { const [x, z] = cast.place("panitia", t); return [x, 0.82, z + 0.22] as Pt; })() : null;
const main: Record<string, Beat[]> = {
  ...strolling(-4, PREP),
  bayu: [
    op(-1.95, T.bayu1 - 0.25, HOE_G, undefined, 7), { t: -5, attend: [BX, 0, 0.8], amt: 0.8 }, { t: -3.1, face: "laugh", dur: 1.25 }, { t: -1.8, face: "focus", dur: 2.4 }, { t: 0.65, face: "proud", dur: 1.6 }, { t: 2.4, face: "focus", dur: 1.6 }, { t: T.panitia, attend: "panitia", amt: 0.6 }, { t: T.panitia + 0.1, face: "smug", dur: 1.4 }, { t: T.saing, attend: "hendra", amt: 0.7 }, { t: T.saing + 0.3, face: "doubt", dur: 1.6 },
    { t: T.gantungE, attend: [BX, 0, 0.8], amt: 0.7 }, { t: T.q1, attend: "hendra", amt: 0.8 }, { t: T.q1 + 0.3, face: "doubt", dur: 1.5 }, { t: T.bayu1 - 0.1, attend: null, amt: 0.4 }, { t: T.bayu1 - 0.05, face: "smug", dur: 1.6 }, { t: T.bayu1, stance: "hip" },
  ],
  hendra: [
    { t: -5, attend: "bayu", amt: 0.8 }, { t: -3, face: "sheepish", dur: 1.8 }, { t: -1.1, face: "doubt", dur: 2.6 }, { t: T.lima, face: "smug", dur: 1.6 }, { t: T.panitia, attend: "panitia", amt: 0.7 }, { t: T.panitia + 0.1, face: "proud", dur: 1.6 }, { t: T.saing - 0.2, attend: null, amt: 0.5 }, { t: T.saing - 0.1, face: "smug", dur: 1.5 },
    op(T.gantung - 0.45, T.gantungE + 0.15, () => [1.6, 1.24 + 0.05 * Math.sin(T.gantung), -0.6], beside("hendra", -0.27, 0.62, 0.04), 4), { t: T.gantung - 0.4, attend: [2.0, 1.3, -0.8], amt: 0.8 }, { t: T.gantung - 0.1, face: "proud", dur: 1.25 },
    { t: T.gantungE + 0.1, attend: "bayu", amt: 0.8 }, { t: T.hendra2 - 0.15, face: "laugh", dur: 1.1 }, { t: T.hendra2 - 0.05, hop: 0.12, dur: 0.95, laugh: true }, ...say(ix('"Pisangnya'), ix('Mas?"'), 7), { t: T.q1 - 0.1, face: "smug", dur: 1.45 }, { t: T.q1, point: [BX + 0.45, 0.25, 0.4], dur: 1.5, hand: "l", lean: 11, dip: 0.02 }, { t: T.q1E, face: "laugh", dur: 1.5 },
  ],
  panitia: [{ t: -5, attend: [BX, 0, 0.6], amt: 0.7 }, op(-5, PREP + 1, CLIP_G(1), CLIP_G(-1), 2, true), { t: -1, face: "surprise", dur: 2.4 }, { t: T.lima, attend: null, amt: 0.4 }, { t: T.panitia - 0.2, face: "worried", dur: 1.1 }, { t: T.seribu + 0.2, face: "proud", dur: 1.3 }, { t: T.saing, attend: "hendra", amt: 0.7 }, { t: T.hendra2 + 0.2, face: "laugh", dur: 1.4 }, { t: T.q1 + 0.6, attend: "bayu", amt: 0.7 }, { t: T.q1 + 0.8, face: "doubt", dur: 1.6 }],
};
/** he lines the pit, lays the bananas in, folds the leaves and shuts it with soil */
const prep: Record<string, Beat[]> = { ...strolling(PREP - 2, BLOW), bayu: [{ t: 0, attend: [BX, 0, 0.8], amt: 0.8 }, op(T.tutup - 0.6, BLOW + 1, HOE_G, undefined, 7), { t: PREP, face: "focus", dur: 4 }] };
/** he blows the embers: the smoke goes through the bamboo into the ground */
export const pipeOn = (t: number) => t >= BLOW && t < SEEP;
export const BLOWPIPE: [Pt, Pt] = [[-2.93, 0.66, 0.02], [-2.95, 0.36, 0.36]];
const blow: Record<string, Beat[]> = { ...strolling(BLOW - 3, SEEP), bayu: [{ t: 0, attend: [-2.95, 0.3, 0.6], amt: 0.4 }, { t: BLOW - 1, body: "crouch", dur: 6, lean: 6 }, op(BLOW - 1, SEEP + 1, () => mix(BLOWPIPE[0], BLOWPIPE[1], 0.62), () => mix(BLOWPIPE[0], BLOWPIPE[1], 0.25), 4), { t: BLOW - 0.5, face: "focus", dur: 4 }] };
/** the guard comes with a pail */
const SA: Spot = [-5.05, -0.95], SB: Spot = [-2.5, -0.62];
const seep: Record<string, Beat[]> = { ...strolling(SEEP - 3, DAY4), lari1: pace([-5.4, -3.0], [-2.6, -3.0], 1.0, SEEP + 1.6, DAY4, 0.2), bapak: pace([-3.0, -3.9], [-5.6, -3.9], 0.9, SEEP + 1.2, DAY4, 0.3),
  bayu: [{ t: 0, attend: [BX, 0.2, 0.7], amt: 0.7 }, { t: SEEP, stance: "hip" }, { t: SEEP, face: "proud", dur: 2.4 }, { t: T.lari, attend: "satpam", amt: 0.9 }, { t: T.lari + 0.1, face: "surprise", dur: 1.3 }, { t: T.kuburan, face: "worried", dur: 1.0 }, { t: T.kuburan + 0.1, point: [-1.75, 0.95, -0.2], dur: 1.6, hand: "l", lean: 4, dip: 0.02 }, { t: T.q2E, face: "laugh", dur: 1 }],
  hendra: [{ t: 0, attend: [BX, 0.2, 0.5], amt: 0.8 }, { t: SEEP, face: "doubt", dur: 2.4 }, { t: T.lari, face: "laugh", dur: 5 }], panitia: [{ t: 0, attend: [BX, 0.2, 0.5], amt: 0.7 }, op(SEEP - 1, DAY4 + 1, CLIP_G(1), CLIP_G(-1), 2, true), { t: SEEP, face: "surprise", dur: 2.4 }, { t: T.ember, face: "worried", dur: 2 }],
  satpam: [{ t: T.satpam - 0.3, walk: SB, dur: 2.46 }, { t: 0, attend: [BX, 0.2, 0.5], amt: 0.9 }, op(SEEP - 1, DAY4 + 1, (t) => { const p = pail(t) ?? [0, 0.6, 0]; return [p[0], p[1] + 0.2, p[2]]; }, beside("satpam", -0.3, 0.78, 0.1), 5), { t: T.satpam - 0.4, face: "panic", dur: 2.4 }, { t: T.q2 - 0.15, attend: "bayu", amt: 0.8 }, ...say(ix('"Mas,'), ix('kebakaran!"'), 11), { t: T.q2 - 0.1, face: "panic", dur: 1.7 }, { t: T.q2E + 0.05, face: "doubt", dur: 1 }] };
/** day four: he sets a bunch in the sun, he fans it */
const HD: Spot = [2.3, 0.28];
const four: Record<string, Beat[]> = { ...strolling(DAY4 - 3, RACE), bayu: [{ t: 0, attend: "hendra", amt: 0.8 }, { t: DAY4, stance: "hip" }, { t: DAY4, face: "smug", dur: 6 }, { t: T.celah - 0.2, attend: [BX, 0.2, 0.6], amt: 0.8 }, { t: T.ujung, face: "surprise", dur: 2.4 }],
  hendra: [{ t: 0, attend: [2.35, 1.2, -0.6], amt: 0.7 }, { t: DAY4 - 0.2, face: "doubt", dur: 1.6 }, { t: T.hijau - 0.3, face: "worried", dur: 1.0 }, op(T.jemur - 0.9, T.jemur + 0.3, (t) => { const p = layAt(t) ?? [2.32, 1.02, 0.56]; return [p[0] + 0.17, p[1] + 0.05, p[2] - 0.06]; }, (t) => { const p = layAt(t) ?? [2.32, 1.02, 0.56]; return [p[0] - 0.17, p[1] + 0.05, p[2] - 0.06]; }, 5), { t: T.jemur - 0.5, attend: [TRAY[0], 0.6, 1.2], amt: 0.7 }, { t: T.jemur + 0.35, face: "focus", dur: 0.9 },
    op(T.kipasi - 0.45, RACE + 1, (t) => fan(t)?.p ?? [2.6, 0.95, 0.5], beside("hendra", -0.28, 0.66, 0.06), 5), { t: T.kipasi - 0.2, face: "panic", dur: 1.25 }, { t: T.tetap - 0.05, face: "regret", dur: 2 }] };
/** race day: the paint, the committee man's palm, the pit is opened */
const HR: Spot = [1.12, -0.32];
const race: Record<string, Beat[]> = { ...strolling(RACE - 3, T.bayu3 - 0.2),
  bayu: [{ t: 0, attend: [6, 1, -6], amt: 0.7 }, { t: RACE, face: "proud", dur: 2.5 }, { t: T.cat, attend: "hendra", amt: 0.8 }, { t: T.cat + 0.2, face: "doubt", dur: 1.8 }, { t: T.catnya, face: "smug", dur: 1.4 }, { t: T.bayu3 - 0.3, attend: [BX, 0, 0.7], amt: 0.8 }, op(T.bayu3 - 0.3, UNDIG[2] + 0.5, HOE_G, undefined, 7), { t: T.bayu3 - 0.1, face: "focus", dur: 1.8 }, op(OPEN[0] - 0.35, OPEN[1] - 0.05, () => [BX + 0.32, 0.42, 0.1], () => [BX - 0.32, 0.42, 0.1], 14), { t: OPEN[1] - 0.15, face: "surprise", dur: 1.3 }, { t: T.kuning2 - 0.05, face: "laugh", dur: 2.4 }, { t: T.kuning2 + 0.1, hop: 0.16, dur: 1.0, laugh: true }],
  hendra: [{ t: 0, attend: [6, 1, -6], amt: 0.8 }, { t: RACE, face: "worried", dur: 2.4 }, { t: T.hendra4 - 0.1, attend: null, amt: 0.4 }, { t: T.hendra4 - 0.1, face: "panic", dur: 1.15 }, op(T.cat - 0.4, T.pegang - 0.3, (t) => brush(t) ?? [1.6, 1.1, -0.5], beside("hendra", -0.27, 0.68, 0.06), 3), { t: T.cat - 0.3, attend: [1.86, 1.2, -0.6], amt: 0.8 }, { t: T.cat + 0.05, face: "focus", dur: 1.4 }, { t: T.pegang - 0.3, attend: "panitia", amt: 0.8 }, { t: T.pegang - 0.35, face: "smug", dur: 1.1 }, { t: T.catnya - 0.05, face: "sheepish", dur: 1.9 }, { t: T.bayu3, attend: [BX, 0, 0.5], amt: 0.9 }, { t: T.bayu3, face: "doubt", dur: 2.0 }, { t: OPEN[1] - 0.1, face: "surprise", dur: 3.4 }],
  panitia: [{ t: 0, attend: "hendra", amt: 0.7 }, op(T.pegang - 0.5, T.bayu3 - 0.2, beside("panitia", 0.27, 0.64, 0.05), (t) => palm(t) ?? [2.5, 1.12, -0.42], 3), { t: T.pegang - 0.5, attend: [2.35, 1.2, -0.6], amt: 0.7 }, { t: T.pegang - 0.3, face: "proud", dur: 1.0 }, { t: T.catnya - 0.45, attend: (t) => palm(t) ?? [2.4, 1, 0.3], amt: 0.8 }, { t: T.catnya - 0.1, face: "surprise", dur: 1.0 }, { t: T.tempel + 0.6, face: "angry", dur: 1.2 }],
  satpam: [{ t: 0, attend: [6, 1, -6], amt: 0.7 }, { t: RACE, face: "proud", dur: 3 }, { t: T.bayu3, attend: [BX, 0, 0.5], amt: 0.9 }, { t: T.bayu3, face: "doubt", dur: 2.2 }, { t: OPEN[1] - 0.05, face: "surprise", dur: 1.4 }, { t: T.kuning2 + 0.2, hop: 0.13, dur: 0.9, laugh: true }] };
/** the start: the runners stand on the track under the arch, the thousand behind them (world.tsx) */
const START: Record<string, Spot> = { bapak: [-1.4, -3.3], lari1: [5.55, -2.5], lari2: [6.75, -2.1], lari3: [6.2, -3.6], jaket: [7.5, -3.3], tas: [4.9, -3.7] };
const start: Record<string, Beat[]> = { ...race, bapak: pace(START.bapak, [2.0, -3.3], 1.0, RACE - 2, T.hendra4), ...Object.fromEntries(["lari1", "lari3"].map((n, i) => [n, [{ t: 0, attend: [6.3, 1.2, i % 2 ? 6 : 3] as Pt, amt: 0.5 }, { t: RACE + 0.1 * i, hop: 0.1, dur: 3 + 0.1 * i, laugh: i % 2 === 0 }] as Beat[]])), lari2: pace(START.lari2, [6.75, -4.6], 1.05, RACE - 1, T.hendra4, 0.1), jaket: pace(START.jaket, [7.5, -1.0], 1.05, RACE - 1.4, T.hendra4, 0.1), tas: pace(START.tas, [4.9, -1.6], 1.0, RACE - 0.8, T.hendra4, 0.1) };
/** everybody stands round the pit */
const opened: Record<string, Beat[]> = { ...race, panitia: [{ t: 0, attend: [BX, 0, 0.5], amt: 0.9 }, { t: T.bayu3, face: "doubt", dur: 2.2 }, { t: OPEN[1] - 0.1, face: "surprise", dur: 1.6 }, { t: T.kuning2, face: "laugh", dur: 3 }], hendra: race.hendra.slice(-3), ...strolling(T.bayu3 - 3, COUNT) };
/** the count: his crates are full, the rack is still green */
const count: Record<string, Beat[]> = { ...strolling(COUNT - 3, FIN), bayu: [{ t: 0, attend: null, amt: 0.4 }, { t: COUNT, face: "proud", dur: 3 }, { t: COUNT, stance: "hip" }, { t: COUNT + 0.1, point: [-1.3, 0.35, 0.6], dur: 1.5, hand: "l", lean: 6, dip: 0.02 }], hendra: [{ t: 0, attend: [2.3, 1.2, -0.6], amt: 0.7 }, { t: COUNT, face: "regret", dur: 2.2 }, { t: T.bisa, face: "worried", dur: 1.0 }, { t: T.dua - 0.1, face: "surprise", dur: 2 }], panitia: [{ t: 0, attend: "bayu", amt: 0.7 }, op(COUNT - 1, FIN + 1, CLIP_G(1), CLIP_G(-1), 2, true), { t: COUNT, face: "proud", dur: 3 }] };
/** the finish: runners take the last bananas */
const fin: Record<string, Beat[]> = { panitia: [{ t: 0, attend: "lari1", amt: 0.6 }, { t: FIN, hop: 0.12, dur: 1.2, laugh: true }, { t: FIN + 1.5, attend: [TABLE[0], 0.7, TABLE[1]], amt: 0.8 }, { t: FIN + 1.5, face: "surprise", dur: 2 }], bayu: [{ t: 0, attend: [5.4, 0.8, -1], amt: 0.7 }, { t: FIN, hop: 0.14, dur: 1.4, laugh: true }],
  lari1: [{ t: 0, attend: [TABLE[0], 0.9, TABLE[1]], amt: 0.5 }, op(FIN - 1, NEXT + 1, beside("lari1", 0.2, 0.98, 0.18), beside("lari1", -0.27, 0.62, 0.04), 2), { t: FIN, face: "laugh", dur: 5 }], lari2: [{ t: 0, attend: "lari1", amt: 0.6 }, op(FIN - 1, NEXT + 1, beside("lari2", 0.22, 0.95, 0.18), beside("lari2", -0.27, 0.62, 0.04), 2), { t: FIN, face: "proud", dur: 5 }], lari3: [{ t: 0, attend: [TABLE[0], 0.8, TABLE[1]], amt: 0.7 }, { t: FIN + 0.2, hop: 0.12, dur: 1.2, laugh: true }, { t: FIN + 1.5, face: "worried", dur: 2 }], jaket: pace([2.6, -3.2], [-1.2, -3.2], 1.0, FIN - 2, NEXT), tas: pace([-1.8, -2.9], [2.2, -2.7], 0.95, FIN - 2, NEXT) };
/** what the two runners at the table hold up: a peeled banana */
export const BITE: ((t: number) => Pt)[] = [(t) => beside("lari1", 0.2, 1.0, 0.2)(t), (t) => beside("lari2", 0.22, 0.97, 0.2)(t)];
/** the next day: Hendra comes with a hoe and his painted bunch */
const RA: Spot = [3.4, 0.42], RB: Spot = [0.55, 0.42];
export const hoe2 = (t: number): { tip: Pt; top: Pt } | null => { if (t < NEXT || t >= LOOP_IN) return null; const [x, z] = cast.place("hendra", t); return { tip: [x + 0.62, 1.36, z - 0.22], top: [x + 0.16, 0.6, z + 0.24] }; };
const next: Record<string, Beat[]> = { ...strolling(NEXT - 3, TOTAL),
  bayu: [{ t: 0, attend: [5, 1, 0.5], amt: 0.7 }, { t: NEXT, stance: "hip" }, { t: NEXT, face: "proud", dur: 1.1 }, { t: T.hendra5, attend: "hendra", amt: 0.9 }, { t: T.hendra5 + 0.15, face: "surprise", dur: 1.3 }, { t: T.cangkul2 + 0.6, face: "doubt", dur: 2.2 }, { t: T.masih, face: "smug", dur: 2 }],
  hendra: [{ t: NEXT - 0.65, walk: RB, dur: 2.75 }, { t: 0, attend: "bayu", amt: 0.8 }, op(NEXT - 2, TOTAL + 1, (t) => { const h = hoe2(t); return h ? mix(h.top, h.tip, 0.2) : [1, 0.8, 0]; }, (t) => { const p = gift(t) ?? [0, 0.7, 0]; return [p[0], p[1] + 0.06, p[2]]; }, -3), { t: NEXT - 0.2, face: "worried", dur: 2.2 }, { t: T.cangkul2 + 0.4, face: "sheepish", dur: 1.6 }, ...say(ix('"Mas,', 1), ix('dikubur?"'), 23), { t: T.q3 - 0.05, face: "worried", dur: 1.4 }, { t: T.masih, face: "sheepish", dur: 2 }] };
const SEEDS: Record<string, number> = { bayu: 43, hendra: 79, satpam: 61, panitia: 97, lari1: 118, lari2: 131, lari3: 152, bapak: 167, jaket: 183, tas: 201 };
const WHO: Record<string, Omit<Member, "at" | "name">> = { bayu: { person: BAYU, W: 0.49, tempo: 1.0 }, hendra: { person: HENDRA, W: 0.51, tempo: 0.88 }, satpam: { person: SATPAM, W: 0.5, tempo: 0.92 }, panitia: { person: PANITIA, W: 0.48, tempo: 1.08 }, ...Object.fromEntries(Object.entries(CROWD).map(([n, [W, person]]) => [n, { person, W }])) };
const play = (tracks: Record<string, Beat[]>, places: Record<string, Spot>) => { const members: Member[] = Object.entries(places).map(([name, at]) => ({ name, at, ...WHO[name], seed: SEEDS[name], lively: true, loose: true })); return makeCast(members, tracks, SOLIDS); };
const SCENES: [number, ReturnType<typeof makeCast>][] = [
  [-Infinity, play(main, { bayu: B0, hendra: H0, panitia: P0, ...LINE })],
  [PREP, play(prep, { bayu: B0, ...LINE })], [BLOW, play(blow, { bayu: KB, ...LINE })],
  [SEEP, play(seep, { bayu: B0, hendra: H0, panitia: P0, satpam: SA, ...LINE, lari1: [-5.4, -3.0], bapak: [-3.0, -3.9] })],
  [DAY4, play(four, { bayu: B0, hendra: HD, ...LINE })],
  [RACE, play(start, { bayu: B0, hendra: HR, panitia: PT, satpam: [-2.35, -0.8], ...START })],
  [T.hendra4 - 0.1, play(race, { bayu: B0, hendra: HR, panitia: PT, satpam: [-2.35, -0.8], ...LINE })],
  [T.bayu3 - 0.1, play(opened, { bayu: B0, hendra: [0.62, -0.4], panitia: [0.0, -0.75], satpam: [-2.2, -0.6], ...LINE })],
  [COUNT, play(count, { bayu: B0, hendra: HR, panitia: P0, ...LINE })],
  [FIN, play(fin, { panitia: [4.75, -1.45], bayu: [3.8, -1.45], lari1: [5.75, -0.95], lari2: [5.6, 0.0], lari3: [4.0, 0.15], jaket: [2.6, -3.2], tas: [-1.8, -2.9] })],
  [NEXT, play(next, { bayu: B0, hendra: RA, ...LINE })],
];
const now = (t: number) => SCENES.filter(([a]) => t >= a).pop()![1];
/** one cast for the whole clock: each scene has its own people and places */
export const cast: ReturnType<typeof makeCast> = { members: SCENES[0][1].members, place: (n, t) => { const c = now(t); return (c.members.some((m) => m.name === n) ? c : (SCENES.find(([a, k]) => a > t && k.members.some((m) => m.name === n)) ?? SCENES[0])[1]).place(n, t); }, actors: (t, c) => now(t).actors(t, c) };

/** the board on the finish arch (B153: whole in the frame or out of it) */
export const BOARD = { at: [6.3, 4.15, -4.6] as Pt, w: 2.5, h: 0.8 };
export const SIGNS = [{ id: "FINIS", corners: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [BOARD.at[0] + (a * BOARD.w) / 2, BOARD.at[1] + (b * BOARD.h) / 2, BOARD.at[2]]) as [number, number, number][] }];

// ---------- the camera (one stop per thing the voice names) ----------
const cam = (px: number, py: number, pz: number, lx: number, ly: number, lz: number, fov = 40): Cam => ({ pos: V(px, py, pz), look: V(lx, ly, lz), fov });
export const HOOK_CAM = cam(-0.6, 2.05, 4.75, -0.98, 0.72, 0.0);
/** B189, B204: in one place the camera glides to the next thing named and stays at least 0.8 s; it cuts to the aerials, the steep inserts and the other places */
export const shots: Shot[] = [
  { from: 0, target: "Mas Bayu mengubur pisangnya (the hoe pulls soil over green bananas)", size: "medium", a: HOOK_CAM, b: dolly(HOOK_CAM, 0.025), ease: "in" },
  { from: T.dalam0 - 0.1, target: "di dalam tanah (steep insert: the soil closes)", size: "insert", a: cam(-0.8, 2.15, 1.95, -1.0, -0.12, 0.6), b: cam(-0.82, 2.08, 1.88, -1.0, -0.12, 0.6), ease: "lin" },
  { from: T.lima - 0.1, target: "Lima hari lagi lomba lari (aerial: the track, the arch, the grandstand)", size: "aerial", a: cam(-2.4, 9.3, 12.4, 2.7, 0.6, -4.6, 60), b: cam(-2.0, 8.9, 11.8, 2.7, 0.6, -4.6, 60), ease: "lin" },
  { from: T.panitia - 0.1, target: "panitia butuh seribu pisang kuning", size: "wide", a: cam(0.08, 1.7, 5.6, 0.06, 0.82, -1.2, 45), b: cam(0.08, 1.68, 5.42, 0.06, 0.82, -1.2, 45), ease: "lin" },
  { from: T.saing - 0.05, glide: 0.6, target: "Saingannya, Bang Hendra (low, his rack over him)", size: "medium", a: cam(1.05, 0.42, 4.7, 1.5, 1.24, -0.5), b: cam(1.1, 0.44, 4.55, 1.5, 1.24, -0.5), ease: "lin" },
  { from: T.gantung - 0.1, glide: 0.6, target: "menggantung pisangnya (insert: the green bunches swing)", size: "insert", a: cam(1.75, 1.35, 2.2, 2.12, 1.38, -0.85), b: cam(1.8, 1.34, 2.1, 2.14, 1.38, -0.85), ease: "lin" },
  { from: T.hendra2 - 0.1, glide: 0.5, target: "Hendra ngakak", size: "close", a: cam(0.85, 1.3, 3.75, 1.12, 1.05, -0.35), b: cam(0.87, 1.3, 3.65, 1.12, 1.05, -0.35), ease: "lin" },
  { from: T.q1 + 0.05, glide: 0.6, target: "Pisangnya meninggal, Mas? (he points at the mound)", size: "wide", a: cam(0.1, 1.7, 6.9, 0.05, 0.65, -0.2, 44), b: cam(0.08, 1.7, 6.75, 0.03, 0.65, -0.2, 44), ease: "lin" },
  { from: T.bayu1 - 0.1, glide: 0.45, target: "Bayu diam saja", size: "close", a: cam(-0.7, 1.35, 3.6, -0.98, 1.05, -0.5), b: cam(-0.72, 1.35, 3.5, -0.98, 1.05, -0.5), ease: "lin" },
  { from: T.lubang - 0.1, target: "Lubangnya ia alasi daun pisang (steep insert: leaf after leaf, then the bananas)", size: "insert", a: cam(-1.0, 2.3, 2.15, -1.0, -0.15, 0.62), b: cam(-1.0, 2.2, 2.05, -1.0, -0.15, 0.62), ease: "lin" },
  { from: T.tutup - 0.12, target: "ia tutup tanah", size: "medium", a: cam(-1.7, 1.5, 4.9, -1.05, 0.72, 0.0), b: cam(-1.68, 1.48, 4.8, -1.05, 0.72, 0.0), ease: "lin" },
  { from: T.lalu - 0.08, target: "lalu ia tiupkan asap (he blows the embers)", size: "medium", a: cam(-2.35, 1.0, 4.4, -2.65, 0.5, 0.1), b: cam(-2.38, 1.0, 4.3, -2.65, 0.5, 0.1), ease: "lin" },
  { from: T.tiup + 0.46, glide: 0.5, target: "lewat bambu (insert: the bamboo leads into the ground)", size: "insert", a: cam(-1.3, 1.2, 3.0, -1.62, 0.32, 0.45), b: cam(-1.26, 1.18, 2.92, -1.58, 0.32, 0.45), ease: "lin" },
  { from: T.asapnya - 0.1, target: "Asapnya merembes dari tanah (low over the mound)", size: "medium", a: cam(-1.5, 0.55, 5.0, -1.0, 0.8, 0.0), b: cam(-1.35, 0.55, 4.85, -1.0, 0.8, 0.0), ease: "lin" },
  { from: T.satpam - 0.15, target: "Satpam stadion lari membawa ember (along with him)", size: "wide", a: cam(-4.3, 1.2, 5.6, -4.45, 0.92, -0.8, 44), b: cam(-2.5, 1.2, 5.6, -2.55, 0.92, -0.8, 44), ease: "lin" },
  { from: T.q2 - 0.12, glide: 0.6, target: "Mas, kuburannya kebakaran! (the smoking mound between them)", size: "medium", a: cam(-1.5, 1.6, 6.5, -1.55, 0.7, -0.1), b: cam(-1.5, 1.6, 6.38, -1.55, 0.7, -0.1), ease: "lin" },
  { from: T.hari4 - 0.1, target: "Hari keempat, pisang Hendra masih hijau (the calendar, the rack)", size: "medium", a: cam(2.3, 1.5, 5.6, 2.55, 1.1, -0.4), b: cam(2.32, 1.5, 5.45, 2.55, 1.1, -0.4), ease: "lin" },
  { from: T.jemur - 0.3, glide: 0.55, target: "Ia jemur, ia kipasi (the tray in the sun, the fan)", size: "close", a: cam(2.2, 1.35, 4.55, 2.26, 0.95, 0.3), b: cam(2.21, 1.35, 4.45, 2.26, 0.95, 0.3), ease: "lin" },
  { from: T.tetap - 0.1, glide: 0.5, target: "tetap hijau (insert: green)", size: "insert", a: cam(2.1, 2.0, 2.3, 2.26, 0.52, 1.0), b: cam(2.12, 1.92, 2.24, 2.26, 0.52, 1.0), ease: "lin" },
  { from: T.celah - 0.1, target: "Di celah tanah Bayu", size: "medium", a: cam(-0.4, 1.6, 4.8, -0.95, 0.6, 0.1), b: cam(-0.42, 1.55, 4.65, -0.95, 0.6, 0.1), ease: "lin" },
  { from: T.ujung - 0.45, glide: 0.7, target: "satu ujung pisang mulai menguning (insert: the crack)", size: "insert", a: cam(-0.8, 0.72, 1.85, -0.95, 0.15, 0.68), b: cam(-0.82, 0.66, 1.72, -0.95, 0.15, 0.68), ease: "lin" },
  { from: T.pagi - 0.1, target: "Pagi lomba (aerial: the track is full)", size: "aerial", a: cam(-2.0, 8.5, 10.6, 2.9, 0.5, -6.2, 61), b: cam(-1.7, 8.2, 10.1, 2.9, 0.5, -6.2, 61), ease: "lin" },
  { from: T.seribu2 - 0.1, target: "seribu pelari sudah berkumpul (low, under the arch)", size: "wide", a: cam(5.7, 0.8, 3.6, 6.25, 2.0, -6.5, 54), b: cam(5.9, 0.8, 3.2, 6.25, 2.0, -6.5, 54), ease: "lin" },
  { from: T.hendra4 - 0.1, target: "Hendra panik", size: "close", a: cam(0.9, 1.3, 3.75, 1.15, 1.04, -0.32), b: cam(0.92, 1.3, 3.65, 1.15, 1.04, -0.32), ease: "lin" },
  { from: T.cat - 0.12, glide: 0.5, target: "mengecat pisangnya jadi kuning (the brush)", size: "medium", a: cam(1.75, 1.4, 4.4, 1.6, 1.05, -0.5), b: cam(1.74, 1.4, 4.3, 1.6, 1.05, -0.5), ease: "lin" },
  { from: T.baru - 0.05, glide: 0.6, target: "Baru dipegang panitia", size: "medium", a: cam(1.95, 1.4, 5.3, 2.05, 1.0, -0.25), b: cam(1.97, 1.4, 5.2, 2.05, 1.0, -0.25), ease: "lin" },
  { from: T.catnya - 0.1, glide: 0.5, target: "catnya menempel di tangan (his yellow palm)", size: "close", a: cam(2.2, 1.25, 4.05, 2.38, 1.0, 0.05), b: cam(2.22, 1.25, 3.95, 2.38, 1.0, 0.05), ease: "lin" },
  { from: T.bayu3 - 0.1, target: "Bayu mencangkul tanahnya (everybody looks)", size: "wide", a: cam(-0.5, 1.8, 6.6, -0.8, 0.7, -0.2, 42), b: cam(-0.52, 1.75, 6.4, -0.8, 0.7, -0.2, 42), ease: "lin" },
  { from: T.daunnya - 0.1, glide: 0.6, target: "Daunnya ia buka (insert: the leaves open like petals)", size: "insert", a: cam(-1.0, 1.95, 2.55, -1.0, -0.05, 0.5), b: cam(-1.0, 1.85, 2.4, -1.0, -0.05, 0.5), ease: "lin" },
  { from: T.kuning2 - 0.35, glide: 0.6, target: "satu lubang itu kuning semua (the pit shines, the faces)", size: "wide", a: cam(-0.75, 2.85, 5.0, -0.92, 0.5, 0.0), b: cam(-0.75, 2.8, 4.86, -0.92, 0.5, 0.0), ease: "lin" },
  { from: T.rahasia + 0.06, target: "(under the card)", size: "wide", a: cam(-0.75, 2.8, 4.86, -0.92, 0.5, 0.0) },
  { from: T.lima2 - 0.1, target: "Lima hari sudah kuning (the open pit)", size: "medium", a: cam(-1.4, 2.6, 5.1, -1.0, 0.76, 0.0), b: cam(-1.38, 2.55, 5.0, -1.0, 0.76, 0.0), ease: "lin" },
  { from: T.kalau - 0.1, glide: 0.8, target: "Kalau dibiarkan saja (the rack, the pages fly)", size: "medium", a: cam(2.35, 1.5, 5.3, 2.5, 1.12, -0.5), b: cam(2.4, 1.5, 5.15, 2.55, 1.12, -0.5), ease: "lin" },
  { from: T.dua - 0.35, glide: 0.5, target: "dua belas hari (insert: the calendar, the last bunch turns)", size: "insert", a: cam(3.2, 1.45, 2.45, 3.3, 1.3, -0.75), b: cam(3.22, 1.45, 2.35, 3.3, 1.3, -0.75), ease: "lin" },
  { from: T.seribu3 - 0.1, target: "Seribu pisang habis di garis finis (runners, the table empties)", size: "wide", a: cam(4.7, 1.5, 7.6, 4.95, 1.55, -1.6, 48), b: cam(4.72, 1.5, 7.4, 4.95, 1.55, -1.6, 48), ease: "lin" },
  { from: T.finisE - 0.15, target: "(insert: empty crates, one peel)", size: "insert", a: cam(4.7, 2.65, 0.75, 4.75, 0.6, -0.65), b: cam(4.7, 2.57, 0.7, 4.75, 0.6, -0.65), ease: "lin" },
  { from: T.besok - 0.1, target: "Besoknya Hendra datang membawa cangkul (along with him)", size: "medium", a: cam(2.5, 0.85, 5.8, 2.65, 0.88, 0.4), b: cam(0.75, 0.9, 5.8, 0.55, 0.9, 0.4), ease: "lin" },
  { from: T.pisang5 - 0.24, glide: 0.4, target: "pisang catnya (insert: the painted bunch drips)", size: "insert", a: cam(0.12, 0.68, 2.3, 0.22, 0.32, 0.55), b: cam(0.13, 0.68, 2.23, 0.22, 0.32, 0.55), ease: "lin" },
  { from: T.q3 - 0.1, glide: 0.55, target: "Mas, yang ini masih bisa dikubur?", size: "close", a: cam(0.15, 1.3, 4.5, 0.42, 1.0, 0.42), b: cam(0.17, 1.3, 4.4, 0.42, 1.0, 0.42), ease: "lin" },
  { from: T.masih - 0.1, glide: 0.6, target: "(Bayu looks at the bunch)", size: "medium", a: cam(-0.3, 1.5, 6.3, -0.25, 0.8, 0.0), b: cam(-0.3, 1.5, 6.2, -0.25, 0.8, 0.0), ease: "lin" },
  { from: T.bayu4 - 0.1, target: "Bayu tertawa, lalu menggali lubang baru (the first picture again)", size: "medium", a: HOOK_CAM },
];
