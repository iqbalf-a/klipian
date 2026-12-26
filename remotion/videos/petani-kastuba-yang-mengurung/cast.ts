/* Petani Kastuba yang Mengurung Bunganya di Tempat Gelap: the cast, the blocking and the shot list (pure, no React), on the ricks3 kit.
   A made-up story with one true fact. Two poinsettia growers side by side on a city roof want one hotel order: Mas Galih (left) pulls a black cloth over his bench every
   afternoon, Bang Tigor (right) leaves his bright under strings of bulbs. The poinsettia measures the night: only Galih's tops turn red.
   From above (x to the right, z to the camera): two timber frames, Galih's x -3.35 .. -0.72, Tigor's 0.72 .. 3.35, both z -5.75 .. 0.5 and 2.1 m high, each with a
   bench in three steps that goes on flat to the back; between them an aisle; people work on the path in front (z 0.8 .. 1.3);
   it is the roof of a building in the city: planters left and right, a wall round it (z -8.8, x +-9), a flyover with traffic at the roof's height (z -13), the hotel and the towers behind.
   All times come from the voice (words.json) by word through wa/wb. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Actor, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, type Cam, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

/** the start / the end of the n-th time the voice says a word (words.json) */
const said = (w: string, n: number) => { const hit = WORDS.filter((x) => x.w === w)[n]; if (!hit) throw new Error(`the voice does not say ${w} (${n})`); return hit; };
export const wa = (w: string, n = 0) => said(w, n).a, wb = (w: string, n = 0) => said(w, n).b;
export const LOOP_AT = wb("lagi."), TOTAL = LOOP_AT + 0.7;
/** the loop: from here to the end the picture is the hook's own place in the seconds BEFORE frame 0 (time runs up to 0) */
export const LOOP_IN = wa("Galih", 5) - 0.1;
const c01 = (v: number) => Math.min(1, Math.max(0, v));
export const sm = (u: number) => { const k = c01(u); return k * k * (3 - 2 * k); };
export const span = (t: number, a: number, b: number) => c01((t - a) / (b - a));

/** the story's moments (words of words.json) */
export const T = {
  mas: wa("Mas"), kurung: wa("mengurung"), bunga: wa("bunga"), gelap: wa("gelap."), tigor1: wa("Bang"), kastuba: wa("kastuba."), yang: wa("Yang"), merah: wa("merah"), dapat: wa("dapat"), tiga: wa("tiga"), potE: wb("pot."),
  ngakak: wa("Tigor", 1), q1: wa('"Bunga'), salah: wa("Salah"), q1e: wb('apa?"'), diam: wa("Galih", 1), tiap: wa("Tiap"), kain: wa("kain"), rapatE: wb("rapat."), empat: wa("Empat"), baru: wa("baru"), pagiE: wb("pagi."),
  kebun: wa("Kebun"), lampu: wa("Lampunya"), biar: wa("biar"), sebulan: wa("Sebulan"), pucuk: wa("pucuk"), merah2: wa("merah."), punya: wa("Punya"), subur: wa("subur,"), tinggi: wa("tinggi,"), tapi: wa("tapi"), semuaE: wb("semua."),
  panik: wa("Tigor", 4), panik2: wa("panik."), lampu2: wa("Lampunya", 1), kurang: wa('"Kurang'), nihE: wb('nih!"'), suatu: wa("Suatu"), intip: wa("mengintip"), galih3: wa("Galih", 3), nyala: wa("menyalakan"), senter: wa("senter."), matikan: wa('"Matikan,'), bangE: wb('Bang!"'), galih4: wa("Galih", 4), lompat: wa("melompat."),
  rahasia: wa("Rahasianya,"), ukur: wa("mengukur"), panjang: wa("panjang"), kalau: wa("Kalau"), putus: wa("terputus,"), daun: wa("daun"), merah3: wa("merah.", 1), cahaya: wa("Cahaya"), bisa: wa("bisa"), tunda: wa("menundanya"),
  hari: wa("Hari"), orang: wa("Orang"), lirik: wa("melirik"), ini: wa('"Ini'), bayam: wa('bayam?"'), bayamE: wb('bayam?"'), pesan: wa("Pesanannya"), galih5: wa("Galih."), sore: wa("Sorenya,"), datang: wa("datang"), sarung: wa("sarung."), cukup: wa('"Cukup'), q4e: wb('Mas?"'), galih6: wa("Galih", 5), tarik: wa("menarik"),
};
/** the scenes in the dark: the fourteen hours, Tigor's lit garden, the extra lamps to the end of the card */
export const NIGHTS: [number, number][] = [[T.empat - 0.1, T.baru - 0.1], [T.kebun - 0.1, T.sebulan - 0.1], [T.lampu2 - 0.1, T.hari - 0.1]];
export const isNight = (t: number) => NIGHTS.some(([a, b]) => t >= a && t < b);
/** the card covers the frame between these times; the torch's light opens it */
export const IRIS = [T.rahasia - 0.4, T.rahasia + 0.02] as const, CUT_END = T.tunda - 0.1;
export const inCut = (t: number) => t >= IRIS[0] && t < CUT_END;

// ---------- the people (new for this video) ----------
const base = { skin: "#ffffff", face: "ricks", detail: true } as const;
export const GALIH: Person = { ...base, face: "ricks", role: "petani", head: "lancip", headAspect: 0.98, eyeSize: 1.12, eyeGap: 1.12, eyeHigh: 0.15, lids: 0.3, mouthW: 0.88, mark: "tahi", brow: "lengkung", hair: "belah", hairColor: "#2b1a12", hat: "caping", hatColor: "#e3bf6a", shirt: "#3f6fd0", shirt2: "#f4efe0", garment: "buttons", pants: "#5b4a3a", shoe: "#2c2a30", build: "slim" };
export const TIGOR: Person = { ...base, face: "ricks", role: "petani", head: "kotak", headAspect: 0.9, eyeSize: 0.96, eyeGap: 0.86, eyeHigh: -0.45, lids: 0, mouthW: 1.34, stubble: true, brow: "tebal", hair: "jabrik", hairColor: "#17100e", hat: "caping", hatColor: "#b98246", shirt: "#ff9d2e", shirt2: "#7a3fb0", garment: "tee", pants: "#2f3f4a", shoe: "#7d3b22", build: "round", rag: "#fff1c9" };
export const HOTEL: Person = { ...base, face: "ricks", role: "pegawai", head: "lonjong", headAspect: 0.95, eyeSize: 0.8, eyeGap: 0.98, eyeHigh: 0.75, lids: 0.16, mouthW: 1.06, brow: "garis", hair: "sapuan", hairColor: "#1a1420", shirt: "#f6f1ff", shirt2: "#cfc4e6", garment: "buttons", pants: "#3a2350", shoe: "#141218", build: "normal", tie: "#d9a21f", idcard: "#5a2f86" };
const P = (o: Omit<Person, "skin" | "face">): Person => ({ ...base, ...o });
const EXTRAS: [string, [number, number], number, Person][] = [
  ["buruh1", [3.95, -0.8], 0.47, P({ role: "petani", head: "bulat", eyeSize: 1.28, eyeGap: 1.0, eyeHigh: 0.6, lids: 0.12, mouthW: 0.82, brow: "pendek", hair: "cepak", hairColor: "#3a2418", hat: "caping", hatColor: "#d9c78e", shirt: "#e76aa0", shirt2: "#fbe3ee", garment: "tee", pants: "#3b4a2e", shoe: "#4a3224", build: "slim" })],
  ["buruh2", [2.9, -6.7], 0.48, P({ role: "petani", head: "lebar", eyeSize: 0.78, eyeGap: 1.22, eyeHigh: 0.0, lids: 0.38, mouthW: 1.2, mark: "bintik", brow: "lurus", hair: "short", hairColor: "#241914", hat: "caping", hatColor: "#c9a24e", shirt: "#7fd0dc", shirt2: "#2a6d7c", garment: "buttons", pants: "#6e5436", shoe: "#221d1c", build: "round" })],
  ["kurir", [-3.95, -1.0], 0.47, P({ role: "kurir", head: "kotak", eyeSize: 1.16, eyeGap: 1.2, eyeHigh: 0.9, lids: 0.22, mouthW: 1.0, mark: "codet", brow: "kacang", hair: "undercut", hairColor: "#1b1713", hat: "cap", hatColor: "#ffd02e", shirt: "#ff5a3c", shirt2: "#ffd02e", garment: "jacket", pants: "#2a2f4a", shoe: "#ece6d8", build: "normal", backpack: "#ff5a3c" })],
  ["warga1", [-3.3, -7.3], 0.48, P({ role: "warga", head: "bulat", eyeSize: 0.9, eyeGap: 0.82, eyeHigh: -0.9, lids: 0.2, mouthW: 1.3, brow: "garis", hair: "keriting", hairColor: "#2d1b14", shirt: "#f7f0dc", shirt2: "#5a8f3c", garment: "vest", pants: "#7b3b3b", shoe: "#1f1f26", build: "round" })],
  ["pelajar", [2.9, -8.0], 0.42, P({ role: "pelajar", head: "lonjong", headAspect: 0.86, eyeSize: 1.3, eyeGap: 1.08, eyeHigh: -0.3, lids: 0.06, mouthW: 0.8, mark: "lesung", brow: "pendek", hair: "fringe", hairColor: "#20150f", shirt: "#fbfaf4", shirt2: "#dbe3ee", garment: "school", pants: "#2e4f9a", shoe: "#17171c", build: "slim", backpack: "#ff8fb4" })],
  ["sopir", [-1.6, -6.7], 0.49, P({ role: "sopir", head: "lancip", eyeSize: 0.84, eyeGap: 1.14, eyeHigh: 0.45, lids: 0.05, mouthW: 1.18, stubble: true, brow: "tebal", hair: "acak", hairColor: "#30211a", hat: "peci", hatColor: "#1c1a22", shirt: "#c7b1f0", shirt2: "#6a4fb0", garment: "tee", pants: "#4d5a63", shoe: "#8a5a34", build: "normal" })],
  ["mahasiswa", [-3.9, 2.2], 0.47, P({ role: "mahasiswa", head: "lebar", eyeSize: 1.2, eyeGap: 0.9, eyeHigh: 0.5, lids: 0.34, mouthW: 0.94, brow: "lengkung", hair: "jambul", hairColor: "#6a3b1f", shirt: "#2fc4a0", shirt2: "#0f6e5c", garment: "tee", pants: "#c9b58e", shoe: "#f0f0ea", build: "slim", backpack: "#3a3f8f" })],
  ["kakek", [-4.35, 0.9], 0.46, P({ role: "kakek", head: "kotak", headAspect: 1.05, eyeSize: 0.76, eyeGap: 1.04, eyeHigh: -0.7, lids: 0.4, mouthW: 1.1, mustache: true, brow: "lurus", hair: "bald", hairColor: "#e6e2da", hat: "peci", hatColor: "#201c26", shirt: "#dfe8d0", shirt2: "#a8b88e", garment: "koko", pants: "#5f4a7a", shoe: "#3c2a20", build: "slim" })],
];
/** who is still about after dark */
const AWAKE = new Set(["galih", "tigor", "buruh1", "buruh2", "warga1"]);

// ---------- places ----------
export const G = { x: [-3.35, -0.72] as [number, number] }, R = { x: [0.72, 3.35] as [number, number] }, FRAME_Z = [-5.75, 0.5] as [number, number], FRAME_H = 2.1;
/** the bench's steps: [z, height] of each row of pots */
export const ROWS: [number, number][] = [[0.1, 0.42], [-0.35, 0.7], [-0.8, 0.98], ...Array.from({ length: 10 }, (_, i): [number, number] => [-1.26 - 0.45 * i, 0.98])];
export const COLS = 6, colX = (x: [number, number], i: number) => x[0] + 0.24 + ((x[1] - x[0] - 0.48) * i) / (COLS - 1);
/** the red poinsettia the hotel gave as the example, on a low stool, under everybody's face */
export const SAMPLE: Pt = [-1.0, 0, 1.6], sampleOn = (t: number) => t < T.kebun - 0.1 || t >= T.hari - 0.1;
const wrap = (v: number) => ((v % 60) + 60) % 60;
export const MOVERS: { id: string; kind: "pikap" | "motor"; look: number; at: (t: number) => [number, number] }[] = [
  { id: "pikap1", kind: "pikap", look: 0, at: (t) => [-30 + wrap(2.2 * t + 33), -14.1] }, { id: "motor1", kind: "motor", look: 0, at: (t) => [-30 + wrap(2.2 * t + 26), -14.1] }, { id: "pikap2", kind: "pikap", look: 1, at: (t) => [-30 + wrap(2.2 * t + 3), -14.1] }, { id: "motor2", kind: "motor", look: 1, at: (t) => [-30 + wrap(2.2 * t + 50), -14.1] },
  { id: "motor3", kind: "motor", look: 2, at: (t) => [30 - wrap(2.4 * t + 32), -11.9] }, { id: "pikap3", kind: "pikap", look: 2, at: (t) => [30 - wrap(2.4 * t + 17), -11.9] }, { id: "motor4", kind: "motor", look: 0, at: (t) => [30 - wrap(2.4 * t + 52), -11.9] }, { id: "motor5", kind: "motor", look: 1, at: (t) => [30 - wrap(2.4 * t + 4), -11.9] },
];
/** B140 b: ground covered by the story's own things: the two benches, the planters, and everything past the roof's wall (the flyover, the city below) */
export const BEDS: { x: [number, number]; z: [number, number] }[] = [{ x: [-8.6, -4.8], z: [-4.6, 5.6] }, { x: [4.8, 8.6], z: [-5.6, 5.6] }];
export const FILLED = [{ x: G.x, z: FRAME_Z }, { x: R.x, z: FRAME_Z }, { x: [-90, -4.75] as [number, number], z: [-120, 8] as [number, number] }, { x: [4.75, 90] as [number, number], z: [-120, 8] as [number, number] }, { x: [-90, 90] as [number, number], z: [-120, -8.6] as [number, number] }, { x: [2.2, 4.7] as [number, number], z: [2.6, 6] as [number, number] }, { x: [-4.7, -2.4] as [number, number], z: [2.9, 6] as [number, number] }];

// ---------- moving things, shared with world.tsx ----------
/** the cloth's front edge, on Galih's hands while he walks it shut (or open) */
const OPEN = G.x[0] + 0.35, HALF = -2.25, SHUT = G.x[1], HOLD = 0.3, S0 = -2.6, S1 = 2.3, A0 = T.kain - 0.02, A1 = T.rapatE + 0.12, M0 = T.baru - 0.05, M1 = T.pagiE + 0.1;
const gx = (t: number) => cast.place("galih", t)[0] + HOLD;
export const edgeX = (t: number) => {
  if (t < S1) return t < S0 ? HALF : gx(t);
  if (t < T.tiap - 0.1) return SHUT;
  if (t < A1) return gx(Math.max(t, A0));
  if (t < T.baru - 0.1) return SHUT;
  if (t < T.kebun - 0.1) return gx(t);
  return t < T.sebulan - 0.1 ? SHUT : t < T.lampu2 - 0.1 ? OPEN : t < T.hari - 0.1 ? SHUT : OPEN;
};
/** how far Tigor lifts the edge to look in */
export const peek = (t: number) => sm(span(t, T.intip + 0.7, T.nyala - 0.2)) * (1 - sm(span(t, T.lompat + 0.2, T.lompat + 0.6)));
/** the tops: 0 green, 1 red */
export const redOf = (t: number) => t >= T.sore - 0.1 || t < T.sebulan - 0.1 ? 0 : t < T.hari - 0.1 ? 0.06 + 0.62 * sm(span(t, T.pucuk - 0.1, T.merah2 + 0.35)) : 1;
/** how high Tigor's plants have shot up */
export const tallOf = (t: number) => t < T.sebulan - 0.1 || t >= LOOP_IN ? 1 : 1.5;
/** the strings of bulbs hung: three, then four more, one after another */
export const STRINGS = 7, stringOn = (i: number, t: number) => i < 3 ? 1 : t < T.lampu2 - 0.1 || t >= LOOP_IN ? 0 : sm(span(t, T.lampu2 + 0.1 + (i - 3) * 0.3, T.lampu2 + 0.3 + (i - 3) * 0.3));
/** the wall clock, in hours: four in the afternoon, fourteen hours on to six in the morning */
export const clockAt = (t: number) => t < T.empat - 0.1 ? 16 : t < T.baru - 0.1 ? 16 + 14 * span(t, T.empat, T.baru - 0.25) : t < T.kebun - 0.1 ? 30 : isNight(t) ? 23 : 16;
export const CLOCK: Pt = [-1.75, 2.36, 0.58];
/** the torch goes with Tigor's left hand (at the cloth's edge: -1.17, 1.22, 0.6), and the plant it hits */
export const torchAt = (t: number): Pt => { const [x, z] = cast.place("tigor", t); return [x - 0.37, t >= T.nyala - 0.12 && t < T.matikan - 0.1 ? 1.22 : 0.98, z - 0.45]; }, BEAM_TO: Pt = [-2.3, 1.12, -0.25], torchHeld = (t: number) => t > T.intip + 0.75 && t < T.rahasia + 0.1, torchOn = (t: number) => t >= T.nyala + 0.12 && t < T.rahasia + 0.1;
/** the board the hotel's man holds over his head while the voice names the order */
export const BOARD = { w: 0.74, h: 0.5 }, boardAt = (t: number): Pt | null => { if (t > T.empat) return null; const [x, z] = cast.place("hotel", t); return [x, 1.63, z + 0.04]; };
/** the order: the gold envelope that goes from the hotel's man to Galih */
const HAND = T.galih5 - 0.35, GIVE: Pt = [-0.23, 0.86, 1.22];
export const ORDER = (t: number): Pt | null => t < T.pesan + 0.1 || t >= T.sore - 0.1 ? null : t < HAND ? GIVE : [GIVE[0] - 0.12 * sm(span(t, HAND, HAND + 0.4)), 0.9 + 0.06 * sm(span(t, HAND, HAND + 0.4)), GIVE[2]];
/** the pot of Tigor's the hotel's man lifts */
export const LIFTED = (t: number): Pt | null => t < T.lirik - 0.2 || t > T.pesan ? null : [1.76, 0.44, 1.34];
const tigorAt = (t: number) => cast.place("tigor", t);
/** the sarong he brings, held by its two upper corners */
export const sarungAt = (t: number): Pt | null => { if (t < T.sore - 0.1 || t >= LOOP_IN) return null; const [x, z] = tigorAt(t); return [x, 1.02 + 0.012 * Math.sin(t * 9), z + 0.2]; };
export const SPRAY = (t: number): Pt => [1.62 + 0.05 * Math.sin(t * 1.7), 0.98 + 0.03 * Math.sin(t * 3.4), 0.78], sprayOn = (t: number) => t < T.potE - 0.2;

// ---------- the acting ----------
const X = WORDS as { w: string; a: number; b: number }[];
const say = (i: number, j: number, seed: number, face: "talk" | null = "talk"): Beat[] => [...(face ? [{ t: X[i].a - 0.05, face, dur: X[j].b - X[i].a + 0.05 } as Beat] : []), { t: X[i].a - 0.05, talk: X.slice(i, j + 1).map((w) => [w.a, Math.max(w.b, w.a + 0.16), w.w.replace(/["?!.,]/g, "")] as [number, number, string]), accents: X.slice(i, j + 1).filter((_, k) => k % 2 === 1).map((w) => w.a), seed }];
const op = (t: number, dur: number, grip: (t: number) => Pt, gripL?: (t: number) => Pt, lean = 3): Beat => ({ t, dur, operate: { grip, gripL, lean: () => lean, height: () => 1, stance: 0.3 } });
const pace = (a: [number, number], b: [number, number], v: number, t0: number, until: number, stop = 1): Beat[] => {
  const out: Beat[] = [], dur = Math.hypot(b[0] - a[0], b[1] - a[1]) / v; let t = t0, to = b;
  while (t < until) { out.push({ t, walk: to, dur }); t += dur + stop; to = to === b ? a : b; }
  return out;
};
const route = (from: [number, number], pts: [number, number][], v: number, t0: number): Beat[] => {
  let t = t0, p = from; return pts.map((q) => { const dur = Math.hypot(q[0] - p[0], q[1] - p[1]) / v, b: Beat = { t, walk: q, dur }; t += dur; p = q; return b; });
};
const PZ = 0.88, GA: [number, number] = [HALF - HOLD, PZ], GB: [number, number] = [SHUT - HOLD, PZ], GC: [number, number] = [-1.85, PZ], GD: [number, number] = [-2.2, 0.95], GE: [number, number] = [-1.8, 1.05], GF: [number, number] = [-0.62, 1.05];
const TA: [number, number] = [1.35, 0.98], TB: [number, number] = [0.3, 1.08], TC: [number, number] = [2.0, 0.98], TD: [number, number] = [-0.8, 1.05], TE: [number, number] = [2.3, 1.08], TF: [number, number] = [3.25, 1.25], TG: [number, number] = [0.35, 1.12];
const HA: [number, number] = [0, 0.78], HB: [number, number] = [0, -6.2], HC: [number, number] = [1.42, 1.08], HD: [number, number] = [0.16, 1.05];
const HEM = (t: number): Pt => [edgeX(t) + 0.02, 0.92, 0.66];
/** the hand on the torch: his left one, which is on the card's other side when the shed is seen from inside (B160) */
const HOLD_TORCH = (t: number): Pt => { const [x, y, z] = torchAt(t); return [x + 0.05, y - 0.02, z + 0.08]; }, AT_SIDE = (d: number) => (t: number): Pt => { const [x, z] = tigorAt(t); return [x + d, 0.62, z + 0.08]; };
const tracks: Record<string, Beat[]> = {
  galih: [
    op(-5, 7.6, HEM), { t: -5, attend: [1, 0.8, 0.9], amt: 0.9 }, { t: -5, face: "smug", dur: 4.6 }, { t: -0.4, face: "focus", dur: 2.6 }, { t: S0, walk: GB, dur: S1 - S0 },
    { t: 2.6, attend: "tigor", amt: 0.6 }, { t: T.dapat, attend: "hotel", amt: 0.7 }, { t: T.ngakak + 0.3, attend: "tigor", amt: 0.8 }, { t: T.q1 + 0.5, face: "doubt", dur: 1.4 }, { t: T.salah + 0.1, stance: "hip" }, { t: T.q1e, face: "neutral", dur: 1.1 }, { t: T.diam + 0.75, face: "smug", dur: 0.85 }, { t: T.tiap - 0.3, stance: "rest" },
    { t: T.tiap - 0.15, walk: GC, dur: A0 - T.tiap + 0.15 }, op(A0 - 0.35, A1 - A0 + 0.8, HEM), { t: A0, attend: [1, 0.8, 0.9], amt: 0.9 }, { t: A0, walk: GB, dur: A1 - A0 }, { t: A0, face: "focus", dur: 1.4 },
    { t: T.empat - 0.1, attend: null }, { t: T.empat, face: "proud", dur: 1.3 }, { t: M0, walk: GC, dur: M1 - M0 }, op(M0 - 0.4, M1 - M0 + 0.8, HEM), { t: M0, attend: [-2.4, 0.8, 0.1], amt: 0.7 }, { t: M0 + 0.3, face: "laugh", dur: 0.9 },
    { t: T.lampu - 0.6, walk: GD, dur: 1.0 }, { t: T.sebulan - 0.3, attend: [-1.8, 0.8, 0], amt: 0.8 }, { t: T.sebulan, face: "surprise", dur: 1.4 }, { t: T.merah2, face: "proud", dur: 1.6 },
    { t: T.senter - 0.72, walk: GE, dur: 1.32 }, { t: T.senter - 0.4, face: "panic", dur: 1.05 }, { t: T.matikan - 0.2, attend: "tigor", amt: 0.8 }, ...say(89, 90, 31, null), { t: T.matikan, face: "angry", dur: 1.0 }, { t: T.matikan - 0.05, stance: "chest" },
    { t: T.lompat, fly: 0.62, dur: 0.62, back: true }, { t: T.lompat + 0.66, face: "panic", dur: 1.0 },
    { t: T.rahasia + 1, walk: GF, dur: 1.4 }, { t: T.hari - 0.1, attend: "hotel", amt: 0.7 }, { t: T.hari, face: "proud", dur: 1.6 }, { t: T.ini + 0.3, face: "worried", dur: 1.2 }, { t: T.pesan - 0.1, face: "surprise", dur: 0.95 }, op(T.pesan + 0.4, 2.3, (t) => ORDER(t) ?? GIVE, () => [-0.95, 0.72, 1.2]), { t: T.galih5 - 0.35, face: "laugh", dur: 1.2 },
    { t: T.sore, attend: "tigor", amt: 0.8 }, { t: T.sore + 0.2, stance: "hip" }, { t: T.datang, face: "doubt", dur: 1.2 }, { t: T.cukup + 0.6, face: "smug", dur: 1.6 },
  ],
  tigor: [
    op(-5, T.potE + 4.9, SPRAY, () => [1.22, 0.66, 1.16]), { t: -5, attend: [1.7, 0.7, 0.2], amt: 0.7 }, { t: T.tigor1, face: "proud", dur: 1.4 }, { t: T.yang, attend: SAMPLE, amt: 0.7 }, { t: T.yang + 0.1, face: "smug", dur: 1.3 }, { t: T.dapat + 0.2, attend: "hotel", amt: 0.8 }, { t: T.tiga, face: "surprise", dur: 0.9 },
    { t: T.potE + 0.25, walk: TB, dur: 1.02 }, { t: T.ngakak - 0.1, attend: "galih", amt: 0.8 }, { t: T.ngakak - 0.1, face: "laugh", dur: 1.3 }, { t: T.ngakak + 0.35, hop: 0.12, dur: 0.75, laugh: true }, ...say(23, 26, 7), { t: T.q1 + 0.1, point: [-1.4, 1.1, 0.6], dur: 1.7, hand: "l", lean: 6, dip: 0.02 }, ...say(27, 28, 9), { t: T.q1e + 0.03, face: "laugh", dur: 1.3 },
    { t: T.diam + 1.4, walk: TC, dur: 1.65 }, { t: T.kebun - 0.3, attend: [1.6, 1.6, 0.3], amt: 0.5 }, { t: T.kebun, stance: "hip" }, { t: T.kebun, face: "proud", dur: 1.6 }, { t: T.biar - 0.3, stance: "rest" }, op(T.biar - 0.45, 1.9, (t) => [2.36, 1.0 + 0.22 * sm(span(t, T.biar, T.biar + 0.6)), 1.04], () => [1.7, 0.8, 1.12]), { t: T.biar, face: "smug", dur: 1.3 },
    { t: T.sebulan - 0.1, attend: [1.6, 0.9, 0.2], amt: 0.7 }, { t: T.punya - 0.2, stance: "hip" }, { t: T.punya - 0.1, face: "proud", dur: 1.9 }, { t: T.tapi, face: "doubt", dur: 0.95 }, { t: T.tapi + 0.2, stance: "rest" }, { t: T.semuaE - 0.4, attend: [-1.8, 0.9, 0.2], amt: 0.9 }, { t: T.panik - 0.1, face: "surprise", dur: 0.8 }, { t: T.panik2, face: "panic", dur: 0.7 }, { t: T.panik, stance: "chest" },
    { t: T.lampu2 - 0.1, attend: null }, { t: T.lampu2 - 0.1, stance: "rest" }, op(T.lampu2 - 0.3, 1.75, (t) => [2.36 + 0.03 * Math.sin(t * 8), 1.3, 1.02], () => [1.64, 1.26, 1.02]), { t: T.lampu2, face: "worried", dur: 1.35 }, { t: T.kurang - 0.15, stance: "hip" }, ...say(75, 77, 13, null), { t: T.kurang - 0.1, face: "angry", dur: 1.25 },
    { t: T.nihE + 0.05, walk: TD, dur: 2.6 }, { t: T.suatu, face: "smug", dur: 1.4 }, { t: T.intip, attend: [-1.6, 0.9, 0], amt: 0.9 }, ...[[T.intip + 0.45, T.nyala - 0.12, 0], [T.nyala - 0.12, T.matikan - 0.1, 1], [T.matikan - 0.1, T.rahasia + 0.3, 0]].map(([a, b, inside]) => inside ? op(a, b - a, HOLD_TORCH, AT_SIDE(0.28), 2) : op(a, b - a, AT_SIDE(0.28), HOLD_TORCH, 2)), { t: T.intip + 0.2, face: "focus", dur: 1.5 }, { t: T.nyala + 0.3, face: "surprise", dur: 0.9 }, { t: T.matikan + 0.1, attend: "galih", amt: 0.8 }, { t: T.matikan + 0.25, face: "panic", dur: 1.2 }, { t: T.lompat + 0.1, face: "sheepish", dur: 1.6 },
    { t: T.rahasia + 0.9, walk: TE, dur: 3.2 }, { t: T.hari - 0.1, attend: "hotel", amt: 0.8 }, { t: T.hari, face: "worried", dur: 1.4 }, { t: T.orang - 0.1, stance: "chest" }, { t: T.lirik - 0.2, face: "sheepish", dur: 1.6 }, { t: T.ini + 0.7, face: "regret", dur: 1.9 },
    { t: T.pesan - 0.1, walk: TF, dur: 0.95 }, { t: T.sore - 0.9, walk: TG, dur: 2.72 }, op(T.sore - 0.95, 30, (t) => { const p = sarungAt(t) ?? [TF[0], 1.02, TF[1] + 0.2]; return [p[0] + 0.3, p[1], p[2]]; }, (t) => { const p = sarungAt(t) ?? [TF[0], 1.02, TF[1] + 0.2]; return [p[0] - 0.3, p[1], p[2]]; }, 2),
    { t: T.sore + 0.1, face: "sheepish", dur: 1.5 }, { t: T.datang + 0.9, attend: "galih", amt: 0.8 }, ...say(135, 139, 17, null), { t: T.cukup - 0.1, face: "worried", dur: 1.5 },
  ],
  hotel: [
    { t: 0, attend: [-1, 0.7, 1.5], amt: 0.6 }, op(-5, T.empat + 5, (t) => { const b = boardAt(t) ?? [0, 1.63, 0]; return [b[0] + 0.32, b[1] - BOARD.h / 2, b[2] + 0.02]; }, (t) => { const b = boardAt(t) ?? [0, 1.63, 0]; return [b[0] - 0.32, b[1] - BOARD.h / 2, b[2] + 0.02]; }, 0), { t: T.merah, face: "proud", dur: 1.2 }, { t: T.dapat, attend: null }, { t: T.tiga, face: "smug", dur: 0.8 }, ...route(HA, [[0, -0.6], HB], 1.05, T.potE + 0.05),
    ...route(HB, [[0.02, 0.4], [0.7, 0.98], HC], 1.05, T.hari - 7.9), { t: T.hari - 0.1, attend: "tigor", amt: 0.7 }, op(T.lirik - 0.35, T.pesan - T.lirik + 0.5, () => [1.72, 0.5, 1.4], undefined, 2), { t: T.lirik - 0.1, attend: [1.72, 0.9, 1.3], amt: 0.9 }, { t: T.lirik, face: "doubt", dur: 1.2 }, { t: T.ini - 0.1, attend: "tigor", amt: 0.8 }, ...say(122, 125, 21, null), { t: T.ini - 0.05, face: "smug", dur: 1.2 }, { t: T.bayamE - 0.2, face: "laugh", dur: 0.7 },
    { t: T.pesan + 0.02, walk: HD, dur: 1.3 }, op(T.pesan + 0.2, 1.7, (t) => t < HAND + 0.2 ? GIVE : [0.05, 0.75, 1.25]), { t: T.pesan + 0.3, attend: "galih", amt: 0.8 }, { t: T.pesan + 0.4, face: "proud", dur: 1.9 }, ...route(HD, [[0, -0.6], HB], 1.05, T.sore - 0.05),
  ],
  buruh1: pace([3.95, -0.8], [3.95, -4.8], 0.85, 0.2, TOTAL, 0.7),
  buruh2: [op(-5, 90, (t) => [2.98 + 0.1 * Math.sin(t * 1.6), 0.86 + 0.05 * Math.sin(t * 3.2), -6.35], undefined, 4), { t: 0, attend: [2.7, 1, -5.4], amt: 0.6 }],
  kurir: pace([-3.95, -1.0], [-3.95, -5.0], 0.95, 0.4, TOTAL, 0.6), warga1: pace([-3.3, -7.3], [3.3, -7.3], 0.9, 0.1, TOTAL, 0.8), pelajar: pace([2.9, -8.0], [-3.2, -8.0], 0.95, 0.3, TOTAL, 0.5),
  sopir: [{ t: 0, attend: [-1.8, 0.8, -5], amt: 0.5 }, { t: 0, stance: "hip" }, { t: T.ngakak + 0.4, face: "laugh", dur: 1.2 }], mahasiswa: [{ t: 0, attend: "galih", amt: 0.7 }, { t: 0, stance: "chest" }, { t: T.ngakak + 0.4, face: "laugh", dur: 1.1 }, { t: T.sebulan + 0.4, face: "surprise", dur: 1.4 }, ...[T.sebulan - 0.5, T.hari - 0.5].flatMap((t): Beat[] => [{ t, walk: [-2.55, 2.3], dur: 1.4 }, { t: t + 1.5, walk: [-3.9, 2.2], dur: 1.4 }])],
  kakek: [{ t: -5, body: "sit", dur: 84, seat: 0.4 }, { t: 0, attend: "galih", amt: 0.7 }, { t: T.ngakak + 0.5, face: "laugh", dur: 1.0 }],
};
const box = (id: string, x0: number, x1: number, z0: number, z1: number, t?: [number, number]): Solid => ({ id, x: [x0, x1], z: [z0, z1], t });
export const SOLIDS: Solid[] = [
  box("Galih's bench", G.x[0] - 0.05, G.x[1] + 0.05, FRAME_Z[0], 0.56), box("Tigor's bench", R.x[0] - 0.05, R.x[1] + 0.05, FRAME_Z[0], 0.56),
  box("the stool", SAMPLE[0] - 0.17, SAMPLE[0] + 0.17, SAMPLE[2] - 0.17, SAMPLE[2] + 0.17, [0, T.kebun - 0.1]), box("the stool again", SAMPLE[0] - 0.17, SAMPLE[0] + 0.17, SAMPLE[2] - 0.17, SAMPLE[2] + 0.17, [T.hari - 0.1, TOTAL + 1]),
];
const SEEDS: Record<string, number> = { galih: 37, tigor: 64, hotel: 82 };
const members: Member[] = [{ name: "galih", person: GALIH, at: GA, W: 0.5, tempo: 1.05 }, { name: "tigor", person: TIGOR, at: TA, W: 0.53, tempo: 0.88 }, { name: "hotel", person: HOTEL, at: HA, W: 0.49, tempo: 1 }, ...EXTRAS.map(([name, at, W, person]) => ({ name, at, W, person }))].map((m, i) => ({ ...m, seed: SEEDS[m.name] ?? 90 + 17 * i, lively: true }));
export const cast = makeCast(members, tracks, SOLIDS);
/** by day: the hotel's man has gone when Tigor comes back in the afternoon */
export const dayCast: typeof cast = { ...cast, actors: (t: number, c?: Cam): Actor[] => cast.actors(t, c).filter((a) => a.key !== "hotel" || t < T.sore - 0.1) };
/** the same people after dark: the passers-by have gone home */
export const nightCast: typeof cast = { ...cast, actors: (t: number, c?: Cam): Actor[] => cast.actors(t, c).filter((a) => AWAKE.has(a.key)) };

/** the hotel's name on its roof (B153: whole in the frame or out of it) */
export const HOTEL_SIGN = { at: [-7.5, 10, -36] as Pt, w: 4, h: 1.15 };
export const SIGNS = [{ id: "HOTEL", corners: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [HOTEL_SIGN.at[0] + (a * HOTEL_SIGN.w) / 2, HOTEL_SIGN.at[1] + (b * HOTEL_SIGN.h) / 2, HOTEL_SIGN.at[2]]) as [number, number, number][] }];

// ---------- the camera (one stop per thing the voice names) ----------
const cam = (px: number, py: number, pz: number, lx: number, ly: number, lz: number, fov = 40): Cam => ({ pos: V(px, py, pz), look: V(lx, ly, lz), fov });
export const HOOK_CAM = cam(-1.35, 1.6, 6.1, -1.78, 1.0, 0.5);
/** B189, B204: in one place the camera glides to the next thing named and stays at least 0.8 s; it cuts to the inside of the shed, the aerials, and between day and night */
export const shots: Shot[] = [
  { from: 0, target: "Mas Galih mengurung bunga", size: "medium", a: HOOK_CAM, b: dolly(HOOK_CAM, 0.03), ease: "in" },
  { from: T.bunga - 0.06, target: "bunga Natalnya dalam gelap (from inside, the daylight closes)", size: "insert", a: cam(-1.95, 1.78, -1.5, -1.2, 0.98, 0.5, 46), b: cam(-1.9, 1.74, -1.35, -1.1, 0.98, 0.5, 46), ease: "lin" },
  { from: T.tigor1 - 0.1, target: "Bang Tigor (low)", size: "medium", a: cam(0.55, 0.42, 4.5, 1.4, 1.0, 0.95), b: cam(0.75, 0.45, 4.35, 1.42, 0.98, 0.95), ease: "io" },
  { from: 3.05, glide: 0.5, target: "menanam kastuba (insert: the spray on the leaves)", size: "insert", a: cam(2.4, 1.2, 2.4, 1.88, 0.82, 0.4), b: cam(2.34, 1.17, 2.3, 1.87, 0.82, 0.4), ease: "lin" },
  { from: 4.37, glide: 0.48, target: "yang paling merah (insert: the hotel's example)", size: "insert", a: cam(-0.55, 1.25, 3.0, -1.0, 0.42, 1.6), b: cam(-0.63, 1.2, 2.88, -1.0, 0.42, 1.6), ease: "lin" },
  { from: 5.95, glide: 0.6, target: "pesanan hotel, tiga ratus pot (the hotel's man and his board)", size: "medium", a: cam(0.3, 1.25, 4.8, 0.02, 1.16, 0.8), b: cam(0.2, 1.23, 4.45, 0.02, 1.16, 0.8), ease: "lin" },
  { from: 7.75, glide: 0.6, target: "both rivals", size: "wide", a: cam(0.35, 1.6, 6.9, 0.05, 1.05, 0.6, 50), b: cam(0.3, 1.58, 6.75, -0.02, 1.05, 0.6, 50), ease: "lin" },
  { from: T.ngakak - 0.1, glide: 0.5, target: "Tigor ngakak", size: "close", a: cam(-0.2, 1.08, 3.6, 0.3, 1.06, 1.08), b: cam(-0.15, 1.07, 3.5, 0.3, 1.06, 1.08), ease: "lin" },
  { from: T.q1 - 0.1, glide: 0.6, target: "Bunga kok dihukum (from Tigor to the shut cloth)", size: "medium", a: cam(0.45, 1.45, 5.4, -0.45, 0.98, 0.9, 42), b: cam(0.35, 1.45, 5.6, -0.55, 0.98, 0.9, 42), ease: "io" },
  { from: T.salah - 0.12, glide: 0.5, target: "Salah apa?", size: "close", a: cam(0.95, 1.15, 3.5, 0.3, 1.08, 1.08), b: cam(0.9, 1.13, 3.4, 0.3, 1.08, 1.08), ease: "lin" },
  { from: T.diam - 0.08, glide: 0.5, target: "Galih diam saja", size: "close", a: cam(-0.35, 1.2, 3.35, -0.92, 1.06, 0.88), b: cam(-0.42, 1.18, 3.2, -0.92, 1.06, 0.88), ease: "lin" },
  { from: 15.98, glide: 0.4, target: "tiap sore (the clock over Galih on his way to the cloth)", size: "medium", a: cam(-1.3, 1.45, 4.3, -1.55, 1.42, 0.6), b: cam(-1.38, 1.45, 4.1, -1.6, 1.46, 0.6), ease: "lin" },
  { from: T.kain, glide: 0.5, target: "kain hitam ia tarik rapat (low)", size: "medium", a: cam(-1.95, 0.35, 4.4, -1.38, 1.02, 0.7), b: cam(-1.75, 0.35, 4.25, -1.17, 1.02, 0.7), ease: "lin" },
  { from: T.empat - 0.1, target: "empat belas jam (the shut shed under the moon)", size: "wide", a: cam(-0.5, 1.5, 7.2, -1.9, 1.45, 0.4, 46), b: cam(-0.65, 1.5, 6.95, -1.9, 1.45, 0.4, 46), ease: "lin" },
  { from: T.baru - 0.1, target: "baru dibuka pagi", size: "medium", a: cam(-2.6, 1.5, 5.0, -1.4, 0.96, 0.5), b: cam(-2.7, 1.45, 4.8, -1.55, 0.94, 0.5), ease: "io" },
  { from: T.kebun - 0.1, target: "kebun Tigor malah terang (high, the lamps in the dark)", size: "wide", a: cam(1.2, 3.6, 7.6, 1.75, 0.85, -0.8, 48), b: cam(1.4, 3.3, 7.1, 1.85, 0.9, -0.8, 48), ease: "io" },
  { from: T.lampu - 0.1, glide: 0.6, target: "lampunya menyala semalaman (insert: the bulbs)", size: "insert", a: cam(0.95, 1.35, 3.0, 1.08, 1.7, 0.35), b: cam(1.0, 1.35, 2.9, 1.16, 1.7, 0.35), ease: "lin" },
  { from: 24.45, glide: 0.6, target: "biar cepat besar", size: "medium", a: cam(1.4, 1.2, 4.6, 1.98, 0.98, 0.95), b: cam(1.45, 1.18, 4.45, 1.98, 0.98, 0.95), ease: "lin" },
  { from: T.sebulan - 0.1, target: "sebulan kemudian (aerial)", size: "aerial", a: cam(0.7, 7.6, 9.6, 0.05, 0.4, -2.6, 58), b: cam(0.45, 7.1, 9.2, 0.0, 0.4, -2.6, 58), ease: "lin" },
  { from: T.pucuk - 0.1, target: "pucuk kastuba Galih mulai merah (insert)", size: "insert", a: cam(-1.3, 1.5, 2.1, -1.72, 0.92, 0.0), b: cam(-1.38, 1.46, 1.95, -1.76, 0.92, 0.0), ease: "lin" },
  { from: T.punya - 0.05, glide: 0.75, target: "punya Tigor subur", size: "medium", a: cam(1.25, 1.3, 4.7, 1.78, 0.98, 0.8), b: cam(1.35, 1.28, 4.55, 1.8, 0.98, 0.8), ease: "io" },
  { from: T.tinggi - 0.45, glide: 0.5, target: "tinggi (low, up along the stems)", size: "insert", a: cam(1.0, 0.32, 2.75, 1.4, 1.05, 0.1), b: cam(1.1, 0.34, 2.6, 1.42, 1.1, 0.1), ease: "lin" },
  { from: 32.32, glide: 0.5, target: "tapi hijau semua (high, over the bench)", size: "insert", a: cam(0.85, 2.3, 2.7, 1.15, 1.02, -0.6, 44), b: cam(0.9, 2.25, 2.55, 1.2, 1.02, -0.6, 44), ease: "lin" },
  { from: T.panik - 0.1, glide: 0.45, target: "Tigor panik", size: "close", a: cam(1.45, 1.12, 3.45, 2.0, 1.06, 0.98), b: cam(1.5, 1.1, 3.35, 2.0, 1.06, 0.98), ease: "lin" },
  { from: T.lampu2 - 0.1, target: "lampunya malah ia tambah", size: "medium", a: cam(1.25, 1.3, 5.2, 1.95, 1.22, 0.8, 42), b: cam(1.4, 1.28, 5.0, 1.98, 1.22, 0.8, 42), ease: "lin" },
  { from: T.kurang - 0.12, glide: 0.5, target: "Kurang terang, nih!", size: "close", a: cam(2.5, 1.12, 3.5, 2.0, 1.08, 0.98), b: cam(2.46, 1.1, 3.4, 2.0, 1.08, 0.98), ease: "lin" },
  { from: 37.98, glide: 0.75, target: "suatu malam (Tigor sneaks across)", size: "medium", a: cam(1.0, 1.5, 6.4, 0.6, 1.0, 0.7, 44), b: cam(0.7, 1.47, 6.2, 0.1, 1.0, 0.7, 44), ease: "lin" },
  { from: T.intip + 0.35, glide: 0.45, target: "mengintip ke balik kain Galih", size: "close", a: cam(0.0, 1.2, 3.75, -0.86, 1.05, 0.9), b: cam(-0.05, 1.18, 3.65, -0.88, 1.05, 0.9), ease: "lin" },
  { from: T.nyala - 0.12, target: "menyalakan senter (from inside the dark)", size: "insert", a: cam(-1.75, 1.8, -1.95, -1.22, 1.12, 0.3, 54), b: cam(-1.72, 1.76, -1.8, -1.22, 1.12, 0.3, 54), ease: "lin" },
  { from: T.matikan - 0.1, target: "Matikan, Bang!", size: "close", a: cam(-1.2, 1.12, 3.6, -1.68, 1.08, 1.05), b: cam(-1.25, 1.1, 3.45, -1.68, 1.08, 1.05), ease: "lin" },
  { from: T.galih4 - 0.1, glide: 0.5, target: "Galih sampai melompat", size: "medium", a: cam(-1.05, 0.95, 5.9, -1.3, 1.22, 1.0, 42), b: cam(-1.08, 0.95, 5.75, -1.3, 1.22, 1.0, 42), ease: "lin" },
  { from: T.rahasia + 0.02, target: "(the card)", size: "medium", a: cam(0, 1.2, 6, 1.5, 0.8, 0.5) },
  { from: T.tunda - 0.1, target: "menundanya berminggu-minggu (insert: still green under the bulbs)", size: "insert", a: cam(1.0, 1.55, 3.0, 1.35, 1.06, 0.1), b: cam(1.1, 1.5, 2.85, 1.42, 1.06, 0.1), ease: "lin" },
  { from: T.hari - 0.1, target: "hari pengiriman tiba (aerial, red beside green)", size: "aerial", a: cam(-0.5, 7.4, 9.4, 0.0, 0.4, -2.5, 58), b: cam(-0.3, 6.7, 8.8, 0.0, 0.4, -2.4, 58), ease: "io" },
  { from: T.orang - 0.1, target: "orang hotel melirik pot Tigor", size: "medium", a: cam(1.35, 1.3, 5.0, 1.82, 0.96, 1.0), b: cam(1.4, 1.28, 4.8, 1.82, 0.96, 1.0), ease: "lin" },
  { from: T.ini - 0.12, glide: 0.5, target: "Ini kastuba", size: "close", a: cam(0.95, 1.14, 3.7, 1.46, 1.04, 1.08), b: cam(1.0, 1.12, 3.6, 1.46, 1.04, 1.08), ease: "lin" },
  { from: T.bayam - 0.35, glide: 0.4, target: "atau bayam? (insert, from above: the green pot)", size: "insert", a: cam(2.0, 2.0, 2.55, 1.76, 0.68, 1.34), b: cam(1.98, 1.95, 2.5, 1.76, 0.68, 1.34), ease: "lin" },
  { from: T.pesan + 0.1, glide: 0.65, target: "pesanannya jatuh ke Galih", size: "medium", a: cam(0.25, 1.32, 5.1, -0.15, 0.98, 0.9), b: cam(0.05, 1.28, 4.8, -0.26, 0.98, 0.9), ease: "io" },
  { from: T.sore - 0.1, target: "sorenya Tigor datang membawa sarung", size: "wide", a: cam(1.3, 1.5, 7.0, 0.95, 1.0, 0.9, 46), b: cam(0.8, 1.45, 6.7, 0.25, 1.0, 0.9, 46), ease: "lin" },
  { from: T.cukup - 0.12, glide: 0.5, target: "Cukup buat satu kebun, Mas?", size: "close", a: cam(-0.1, 1.15, 3.85, 0.32, 0.98, 1.12), b: cam(-0.06, 1.13, 3.75, 0.32, 0.98, 1.12), ease: "lin" },
  { from: T.galih6 - 0.1, target: "Galih menarik kain hitamnya lagi (the hook framing, held to the loop)", size: "medium", a: HOOK_CAM },
];
