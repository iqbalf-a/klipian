/* Petani semangka yang membuang buah mudanya: the cast, the blocking and the shot list, all pure (no React), on the ricks3 kit (src/ricks3/act.ts, core.ts).
   A made-up story with one true fact: in a village two watermelon plots lie side by side; Pak Wiryo crouches at his vines and throws the young fruits away,
   one left on each plant; next door Bang Feri lets every fruit grow (seven small ones on a vine) and laughs. The prize of the village contest for the heaviest
   watermelon is a goat. Wiryo's single fruits swell every morning; on the day, at the balai desa, Feri's best weighs three kilos, Wiryo's six. The reason: the
   leaves make the plant's food (the sugars of photosynthesis); seven fruits share it and all stay small, one fruit gets all of it (Undip, J. Agro Complex 2019:
   thinned watermelons 3.70 to 4.05 kg a fruit against 2.67 kg unthinned, the photosynthate going to fewer fruits).
   Every person was written new for this topic (B89), all men (B124), all heads white (B46 i), the ricks face (B90), each in the clothes of a role (B120);
   B134: a village at work round the fields, a goat, a kid, passers-by, a farmer in the far furrows, traffic on the road behind the balai desa.
   Blocking from above (x to the screen right, z to the camera):
      the beds (mulched mounds) run along x at z -2, 0 and 2: Wiryo's plot x -8.2 .. -1.0, Feri's x 1.0 .. 8.2, one plant a metre; the furrows between them;
      Wiryo crouches in the furrow behind his first plant (-1.6, -0.95), Feri stands behind his (1.6, -0.95); the path between the plots (x -0.6 .. 0.6) runs
      back to the yard and the balai desa, an open pendopo (x -3.2 .. 3.2, z -8.0 .. -3.6) with the contest banner, the scale on its stand (0, -4.1), two stools
      for the melons, the goat tied at its right front post, an old man on a bench inside; the village road behind it (z -12.5 .. -10) with a hand tractor and a
      three-wheeled motor passing, houses across the road; Wiryo's field hut at the left back (-5.2, -3.6), Feri's scarecrow at the right; paddies all round.
   All times come from the voice (words.json) through `T` below. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, frame, lens, orbit, tiltTo, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const TOTAL = 57.08, LOOP_AT = 56.44;   // the last word ends at 56.38 s; from there the picture is the first moment again (the loop)

// ---------- the people (all new for this video, B89, B121: every two faces differ in at least 3 parts) -----------------------------------------------
/** Pak Wiryo, the farmer who throws his young fruits away: a straw caping, a brick-red buttoned shirt, a square jaw, low wide-set eyes, heavy brows */
export const WIRYO: Person = { role: "petani", skin: "#ffffff", hair: "short", hairColor: "#1c1614", hat: "caping", hatColor: "#e3c27a", shirt: "#c8553d", shirt2: "#963a27", garment: "buttons", pants: "#36404f", shoe: "#4a3a2c", build: "normal", rag: "#f2e6c8", head: "kotak", headAspect: 0.96, eyeSize: 0.9, eyeGap: 1.12, eyeHigh: -0.35, lids: 0.24, mouthW: 1.0, brow: "tebal", face: "ricks" };
/** Bang Feri, the rival: a darker caping, a sky-blue tee, round build, full cheeks, big close-set eyes, a very wide mouth, stubble, dimples */
export const FERI: Person = { role: "petani", skin: "#ffffff", hair: "short", hairColor: "#2a1a12", hat: "caping", hatColor: "#c99b4a", shirt: "#3a8fd0", shirt2: "#256aa3", garment: "tee", pants: "#5b4a3a", shoe: "#2b2724", build: "round", rag: "#e8453c", head: "lebar", headAspect: 1.05, eyeSize: 1.2, eyeGap: 0.86, eyeHigh: 0.45, lids: 0, mouthW: 1.28, stubble: true, mark: "lesung", brow: "lengkung", face: "ricks" };
/** the village official who weighs: a khaki service uniform with a badge and an ID card, neat parted hair, a long chin, small eyes under heavy lids */
export const PETUGAS: Person = { role: "petugas", skin: "#ffffff", hair: "belah", hairColor: "#16141a", shirt: "#c9b48a", shirt2: "#9c8758", garment: "service", badge: true, idcard: "#2f9b4a", pants: "#4a4236", shoe: "#1e1a18", build: "slim", head: "lonjong", headAspect: 1.02, eyeSize: 0.82, eyeGap: 0.96, eyeHigh: 0.15, lids: 0.4, mouthW: 0.84, mark: "tahi", brow: "garis", face: "ricks" };
/** an old man on the bench of the balai desa (the one older person, B82): a black peci, a grey koko, a white beard-less moustache, glasses */
export const KAKEK: Person = { role: "kakek", skin: "#ffffff", hair: "short", hairColor: "#d9d6d0", hat: "peci", hatColor: "#18161c", shirt: "#b9c3c9", shirt2: "#8a979f", garment: "koko", pants: "#3b3530", shoe: "#2b241e", build: "slim", head: "bulat", headAspect: 0.92, eyeSize: 0.86, eyeGap: 1.0, eyeHigh: 0.55, lids: 0.3, mouthW: 0.94, mustache: true, glasses: true, brow: "kacang", face: "ricks" };
/** a boy who plays by the goat and leads it home at the end: a lime tee, a red cap */
export const ANAK: Person = { role: "anak", skin: "#ffffff", hair: "jambul", hairColor: "#22160f", hat: "cap", hatColor: "#d8342a", shirt: "#a6d84a", shirt2: "#7aa82c", garment: "tee", pants: "#2f4f7a", shoe: "#f0e8d6", build: "slim", head: "lancip", headAspect: 0.84, eyeSize: 1.26, eyeGap: 1.16, eyeHigh: -0.8, lids: 0, mouthW: 0.86, mark: "bintik", brow: "pendek", face: "ricks" };
/** a neighbour walking the lane behind the beds: an orange jacket, a grey beanie, curly hair */
export const WARGA1: Person = { role: "warga", skin: "#ffffff", hair: "keriting", hairColor: "#2b1b14", hat: "beanie", hatColor: "#6d737c", shirt: "#f08a2c", shirt2: "#c4621a", garment: "jacket", pants: "#2b2d3c", shoe: "#ece4d2", build: "normal", head: "lancip", headAspect: 1.0, eyeSize: 1.0, eyeGap: 1.04, eyeHigh: 0.85, lids: 0.36, mouthW: 0.82, brow: "lurus", face: "ricks" };
/** a passer-by on the road verge: a purple koko, a black peci */
export const WARGA2: Person = { role: "warga", skin: "#ffffff", hair: "sapuan", hairColor: "#141216", shirt: "#e7a33a", shirt2: "#2f6b4a", garment: "vest", pants: "#3a3a3a", shoe: "#5b3a22", build: "normal", head: "kotak", headAspect: 0.88, eyeSize: 1.1, eyeGap: 0.92, eyeHigh: -0.1, lids: 0.18, mouthW: 1.2, mark: "codet", brow: "kacang", face: "ricks" };
/** a young farmer walking the far furrows of Wiryo's plot: a caping, a white tee, a rag over the shoulder */
export const PETANI3: Person = { role: "petani", skin: "#ffffff", hair: "short", hairColor: "#20150e", hat: "caping", hatColor: "#f0d494", shirt: "#f4f2ea", shirt2: "#cfcab8", garment: "tee", pants: "#2f6b4a", shoe: "#3a2e24", build: "slim", rag: "#2f6fd8", head: "bulat", headAspect: 0.84, eyeSize: 1.06, eyeGap: 1.2, eyeHigh: 0.7, lids: 0.06, mouthW: 0.9, brow: "garis", face: "ricks" };

// ---------- the places ---------------------------------------------------------------------------------------------------------------------------
export const BED_Z = [-2.0, 0.0, 2.0], BED_HW = 0.4, BED_H = 0.16, BED_X: [number, number] = [1.0, 8.2];   // Wiryo's beds at -x, Feri's at +x
export const PLANT_X = [1.6, 2.6, 3.6, 4.6, 5.6, 6.6, 7.6];   // a plant a metre along each bed (Wiryo's at -x)
export const W_ROOT: Pt = [-1.6, BED_H, 0], F_ROOT: Pt = [1.6, BED_H, 0];
export const W_SPOT: [number, number] = [-1.6, -0.72], F_SPOT: [number, number] = [1.6, -0.72];
/** the young fruits Wiryo throws onto the pile by the path (his first plant's two extras), and the one he keeps */
export const Y1: Pt = [-1.38, BED_H + 0.03, -0.3], Y2: Pt = [-1.84, BED_H + 0.03, -0.28], KEEP: Pt = [-1.6, BED_H, 0.13];
export const PILE: Pt = [-0.84, 0, -1.47];
/** the balai desa: an open pendopo; the scale on its stand, two stools with the melons, the bench, the goat's post */
export const PEND: Pt = [0, 0, -5.8], PEND_HW = 3.2, PEND_HD = 2.2;
export const SCALE: Pt = [0, 0, -4.1], PLATE_Y = 0.88;
export const W_STOOL: Pt = [-0.5, 0, -4.1], F_STOOL: Pt = [0.5, 0, -4.1], STOOL_Y = 0.8;   // right beside the scale, so each lifter reaches both
export const W_WEIGH: [number, number] = [-0.45, -4.6], F_WEIGH: [number, number] = [0.45, -4.6], J_AT: [number, number] = [0.0, -4.92], J_BACK: [number, number] = [0.0, -5.25];
/** the display head of the scale, on its post at the back of the platform */
export const HEAD: Pt = [0, 1.24, -4.42];
export const BENCH: Pt = [-2.1, 0, -6.6], GOAT_POST: Pt = [2.75, 0, -3.25], SIGN: Pt = [4.9, 0, -3.0];   // the BALAI DESA sign on two posts by the yard
export const HUT: Pt = [-5.4, 0, -4.4], SCARECROW: Pt = [5.1, 0, -1.0];
/** the village road behind the balai desa (z -12.5 .. -10), its two lanes; the melon stalls on its near verge */
export const ROAD: [number, number] = [-12.6, -10.1], LANE_A = -11.75, LANE_B = -10.85;   // keep left: +x on the far lane, -x on the near one
const wrap = (v: number) => ((v % 48) + 48) % 48;
/** B140 c: the movers: a hand tractor with its trailer (1.6 m/s, to +x) and a three-wheeled motor with a load of melons (2.2 m/s, to -x), both in the two aerials */
export const MOVERS: { id: string; at: (t: number) => [number, number] }[] = [
  { id: "traktor", at: (t) => [-24 + wrap(1.6 * t + 20), LANE_A] },
  { id: "tossa", at: (t) => [24 - wrap(2.2 * t + 9.5), LANE_B] },
];
/** B140 b: the beds and the paddies are filled ground (planted), the melon stalls on the verge too */
export const FILLED: { x: [number, number]; z: [number, number] }[] = [
  { x: [-8.4, -0.9], z: [-2.5, 2.5] }, { x: [0.9, 8.4], z: [-2.5, 2.5] },
  { x: [-60, -8.6], z: [-9.6, 60] }, { x: [8.6, 60], z: [-9.6, 60] }, { x: [-8.6, 8.6], z: [4.4, 60] },
  { x: [-8.0, -3.6], z: [-9.6, -8.55] }, { x: [3.6, 8.0], z: [-9.6, -8.55] },
];

/** B107: the footprints people never stand in or walk through */
const box = (id: string, x: number, z: number, hw: number, hd: number): Solid => ({ id, x: [x - hw, x + hw], z: [z - hd, z + hd] });
export const SOLIDS: Solid[] = [
  ...BED_Z.flatMap((z, i) => [box(`Wiryo's bed ${i + 1}`, -(BED_X[0] + BED_X[1]) / 2, z, (BED_X[1] - BED_X[0]) / 2, BED_HW), box(`Feri's bed ${i + 1}`, (BED_X[0] + BED_X[1]) / 2, z, (BED_X[1] - BED_X[0]) / 2, BED_HW)]),
  box("the pile of young fruits", PILE[0], PILE[2], 0.18, 0.16),
  box("the scale", SCALE[0], SCALE[2], 0.3, 0.26), box("Wiryo's stool", W_STOOL[0], W_STOOL[2], 0.2, 0.2), box("Feri's stool", F_STOOL[0], F_STOOL[2], 0.2, 0.2),
  box("the bench (left of the sitter)", BENCH[0] - 0.55, BENCH[2], 0.25, 0.25), box("the bench (right of the sitter)", BENCH[0] + 0.55, BENCH[2], 0.25, 0.25),   // the old man sits in its middle box("the goat's post", GOAT_POST[0], GOAT_POST[2], 0.08, 0.08),
  ...[-1, 1].flatMap((sx) => [-1, 1].map((sz) => box(`a pendopo post ${sx}${sz}`, PEND[0] + sx * (PEND_HW - 0.2), PEND[2] + sz * (PEND_HD - 0.2), 0.12, 0.12))),
  ...[-1, 1].map((sx) => box(`an inner post ${sx}`, PEND[0] + sx * 1.1, PEND[2], 0.12, 0.12)),
  box("the field hut", HUT[0], HUT[2], 1.1, 0.9), box("the BALAI DESA sign", SIGN[0], SIGN[2], 0.55, 0.08), box("the scarecrow", SCARECROW[0], SCARECROW[2], 0.15, 0.15),
];

type WW = { w: string; a: number; b: number };
const X = WORDS as WW[];
const wa = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].a; };
const wb = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].b; };
const win = (a: number, b: number): [number, number, string][] => X.filter((w) => w.a >= a - 0.01 && w.a < b).map((w) => [w.a, Math.min(Math.max(w.b, w.a + 0.2), b), w.w]);   // B97: the text drives the mouth shapes
const accents = (a: number, b: number) => win(a, b).filter((_, i) => i % 2 === 1).map((w) => w[0]);

/** the moments of the story, read from the voice */
export const T = {
  membuang: wa("membuang"), buah0: wa("buah"), semangka0: wa("semangka"), mudanya: wa("mudanya."),
  eh: wa("Eh,"), kebun: wa("kebun"), bang0: wa("Bang"), semua: wa("semua"), dibiarin: wb("dibiarin."),
  taruhan: wa("Taruhannya"), lomba0: wa("lomba"), sekampung: wa("sekampung,"), hadiahnya: wa("hadiahnya"), kambing: wa("kambing."), kambingE: wb("kambing."),
  bang1: wa("Bang", 1), ngakak: wa("ngakak."), q1: wa("Buahnya"), q1e: wb("Pak?"), pak1: wa("Pak", 1), diam: wa("diam,"), tiap0: wa("tiap"), satu0: wa("satu"), buahE: wb("buah."),
  batang: wa("Batang"), penuh: wa("penuh,"), tujuh0: wa("tujuh"), berderet: wa("berderet."), q2: wa("Tujuh"), q2e: wb("Pak."), tapi: wa("Tapi,"), tunggal: wa("tunggal"),
  membengkak: wa("membengkak"), tiap1: wa("tiap", 1), pagi: wa("pagi."), pagiE: wb("pagi."),
  hari: wa("Hari"), timbangan: wa("timbangan"), dipasang: wa("dipasang"), balai: wa("balai"),
  semF: wa("Semangka"), tiga: wa("tiga"), kilo1: wb("kilo."), semW: wa("Semangka", 1), enam: wa("enam"), kilo2: wb("kilo.", 1),
  rahasia: wa("Rahasianya"), daun: wa("daun."), daun2: wa("Daun"), makanan: wa("makanan"), untuk: wa("untuk"), tujuh2: wa("Tujuh", 1), berebut: wa("berebut"), kecil2: wa("kecil."),
  satu2: wa("Satu"), menerima: wa("menerima"), jadi: wa("jadi"), raksasa: wa("raksasa."),
  kambingnya: wa("Kambingnya"), pulang: wa("pulang,"), besoknya: wa("Besoknya"), jongkok: wa("jongkok"), q3: wa("Pak,"), q3e: wb("dulu?"),
};

// ---------- moving things, shared with world.tsx ---------------------------------------------------------------------------------------------------------
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sm = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
export const mix = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** the cut-away hides the village from "Rahasianya" to "Kambingnya" */
export const cutawayAt: [number, number] = [T.rahasia - 0.1, T.kambingnya - 0.08];
/** the season: 0 the young fruits of the hook, 1 the weighing day; after the cut-away the next planting is young again (the loop) */
export const NEW_SEASON = cutawayAt[1];
export const young = (t: number) => t < T.hari || t >= NEW_SEASON;

// Wiryo throws two young fruits from his first plant onto the pile: each a reach (0.45 s), a lift and a flick (0.3 s), then the fruit flies (0.55 s)
const REST_HAND: Pt = [-1.62, 0.42, -0.45];
const TOSS = [{ fruit: Y1, pick: T.membuang - 0.35 }, { fruit: Y2, pick: T.semangka0 - 0.15 }];
const FLICK_UP = (f: Pt): Pt => [f[0] + 0.2, 0.62, -0.5];
const FLY = 0.55, REACH = 0.45, LIFT = 0.3;
/** Wiryo's right hand in the hook (and again in the loop-back, where the first moment returns) */
export const W_HAND = (t: number): Pt => {
  for (const s of TOSS) {
    const a = s.pick - REACH, r = s.pick + LIFT;
    if (t >= a && t < s.pick) return mix(REST_HAND, [s.fruit[0], s.fruit[1] + 0.07, s.fruit[2]], sm((t - a) / REACH));
    if (t >= s.pick && t < r) return mix([s.fruit[0], s.fruit[1] + 0.07, s.fruit[2]], FLICK_UP(s.fruit), sm((t - s.pick) / LIFT));
    if (t >= r && t < r + 0.45) return mix(FLICK_UP(s.fruit), REST_HAND, sm((t - r) / 0.45));
  }
  return REST_HAND;
};
/** where each thrown fruit is: on the bed, in the hand on the way up (B141: only on the way there), flying to the pile, on the pile */
const PILE_TOP = (k: number): Pt => [PILE[0] + 0.07 * (k ? -1 : 1), 0.2, PILE[2] + 0.04 * (k ? 1 : -1)];
export const thrown = (k: number, tt: number): Pt => {
  const s = TOSS[k], r = s.pick + LIFT, t = tt;
  if (t < s.pick || t >= NEW_SEASON) return s.fruit;   // the next planting is young again (the loop)
  if (t < r) { const h = W_HAND(t); return [h[0], h[1] - 0.07, h[2]]; }
  if (t < r + FLY) { const u = (t - r) / FLY, a = FLICK_UP(s.fruit), b = PILE_TOP(k); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + 0.55 * u * (1 - u) * 4 * 0.5, a[2] + (b[2] - a[2]) * u]; }
  return PILE_TOP(k);
};
export const landed = (k: number) => TOSS[k].pick + LIFT + FLY;

/** the size of a fruit (1 = Wiryo's prize, 0.48 m long): Wiryo's single fruits swell from "Taruhannya", in three pushes on "membengkak tiap pagi";
    Feri's seven a vine stay small */
const PUSH = [T.membengkak, T.tiap1, T.pagi];
export const W_SIZE = (t: number) => {
  if (t < T.taruhan || t >= NEW_SEASON) return 0.3;
  if (t < T.membengkak - 0.05) return 0.3 + 0.28 * sm((t - T.taruhan) / (T.tapi - T.taruhan));
  if (t < T.hari) return 0.58 + PUSH.reduce((s, p) => s + 0.14 * sm((t - p) / 0.35), 0);
  return 1;
};
export const F_SIZE = (t: number) => (t < T.taruhan || t >= NEW_SEASON ? 0.24 : 0.24 + 0.2 * sm((t - T.taruhan) / (T.hari - T.taruhan)));

// ---------- the weighing --------------------------------------------------------------------------------------------------------------------------------
export const F_MEL_S = 0.64;   // Feri's best, three kilos (drawn smaller than true, the cartoon way)
const F_ON = [T.semF + 0.1, T.tiga - 0.12], F_OFF = [T.kilo1 + 0.4, T.semW - 0.2];
const W_LIFT = [T.semW + 0.05, T.enam - 0.45], SLAM = T.enam - 0.04;
export { SLAM };
const plateAt = (s: number, x = 0): Pt => [SCALE[0] + x, PLATE_Y + 0.15 * s + 0.01, SCALE[2]];
const stoolAt = (stool: Pt, s: number): Pt => [stool[0], STOOL_Y + 0.15 * s + 0.01, stool[2]];
const arc = (a: Pt, b: Pt, u: number, lift: number): Pt => { const k = sm(u); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + lift * Math.sin(Math.PI * k), a[2] + (b[2] - a[2]) * k]; };
export const F_MEL = (t: number): Pt => {
  const s = stoolAt(F_STOOL, F_MEL_S), p = plateAt(F_MEL_S, 0.1);
  if (t < F_ON[0]) return s;
  if (t < F_ON[1]) return arc(s, p, (t - F_ON[0]) / (F_ON[1] - F_ON[0]), 0.18);
  if (t < F_OFF[0]) return p;
  if (t < F_OFF[1]) return arc(p, s, (t - F_OFF[0]) / (F_OFF[1] - F_OFF[0]), 0.15);
  return s;
};
export const W_MEL = (t: number): Pt => {
  const s = stoolAt(W_STOOL, 1), p = plateAt(1, -0.08), high: Pt = [-0.3, 1.2, SCALE[2]];
  if (t < W_LIFT[0]) return s;
  if (t < W_LIFT[1]) return arc(s, high, (t - W_LIFT[0]) / (W_LIFT[1] - W_LIFT[0]), 0.04);
  if (t < SLAM) return mix(high, p, sm((t - W_LIFT[1]) / (SLAM - W_LIFT[1])) ** 2);
  return p;
};
/** the scale's display: what it reads at t (kilos), and its platform's dip under a load (the slam bottoms it out, then it rocks) */
export const READING = (t: number) => (t >= SLAM ? 6 : t >= T.tiga - 0.05 && t < F_OFF[0] + 0.1 ? 3 : 0);
export const plateDip = (t: number) => (t >= SLAM ? 0.03 + 0.03 * Math.exp(-(t - SLAM) * 5) * Math.cos((t - SLAM) * 26) : t >= F_ON[1] && t < F_OFF[0] + 0.1 ? 0.012 : 0);
export const weighShown = (t: number) => t >= T.hari && t < NEW_SEASON;
/** the two hands on a melon's sides: the right hand on the screen-left side of a person facing the camera */
// B160: each hand on its own side of the melon (the card draws the right arm on its +x side; the sides were swapped and the arms crossed over the melon)
const sides = (m: (t: number) => Pt, half: number) => ({ r: (t: number): Pt => { const p = m(t); return [p[0] + half, p[1] + 0.02, p[2] + 0.04]; }, l: (t: number): Pt => { const p = m(t); return [p[0] - half, p[1] + 0.02, p[2] + 0.04]; } });
const FH = sides(F_MEL, 0.13), WH = sides(W_MEL, 0.2);

// ---------- the goat: tied by the balai desa, then led home by Wiryo and the boy ---------------------------------------------------------------------------
export const GOAT_AT: Pt = [2.2, 0, -3.45];
let place: (name: string, t: number) => [number, number] = () => [0, 0];
const HANDOVER = T.besoknya - 0.35, LEAD_FROM = cutawayAt[0] + 7.8;   // Wiryo unties it during the cut-away and hands the lead to the boy as the next shot starts
const leader = (t: number) => (t >= LEAD_FROM && t < TOTAL ? (t < HANDOVER ? "wiryo" : "anak") : null);
/** the goat: tied by its post (grazing on the spot), then following its leader 0.7 s behind, never closer than 0.6 m */
export const GOAT = (t: number): { p: Pt; yaw: number; walking: boolean } => {
  const who = leader(t);
  if (!who) { const k = t * 0.5; return { p: [GOAT_AT[0] + 0.12 * Math.sin(k), 0, GOAT_AT[2] + 0.08 * Math.sin(k * 0.7)], yaw: -Math.PI / 2 + 0.5 * Math.sin(k * 0.8), walking: false }; }
  const L = place(who, t), g = place(who, t - 0.7), g2 = place(who, t - 0.8), far = place(who, t - 2.0);
  let vx = g[0] - L[0], vz = g[1] - L[1], n = Math.hypot(vx, vz);
  if (n < 0.6) { if (n < 1e-3) { vx = far[0] - L[0]; vz = far[1] - L[1]; n = Math.hypot(vx, vz) || 1; } vx = (vx / n) * 0.6; vz = (vz / n) * 0.6; }
  const dx = g[0] - g2[0], dz = g[1] - g2[1], walking = Math.hypot(dx, dz) > 0.01;
  return { p: [L[0] + vx, 0, L[1] + vz], yaw: Math.atan2(-(-vz), -vx), walking };
};
/** the leader's hand on the lead: 0.3 m from him toward the goat, at the hip */
export const LEASH_HAND = (t: number): Pt => {
  const who = leader(t) ?? "wiryo", L = place(who, t), g = GOAT(t).p, dx = g[0] - L[0], dz = g[2] - L[1], n = Math.hypot(dx, dz) || 1;
  return [L[0] + (dx / n) * 0.3, who === "anak" ? 0.55 : 0.78, L[1] + (dz / n) * 0.3];
};
export const leashOn = (t: number) => leader(t) !== null;

const members: Member[] = [
  { name: "wiryo", person: WIRYO, at: [-1.6, -0.72], W: 0.5, seed: 31, tempo: 0.95 },
  { name: "feri", person: FERI, at: [1.6, -0.72], W: 0.5, seed: 43 },
  { name: "petugas", person: PETUGAS, at: [1.4, -5.0], W: 0.49, seed: 59, tempo: 1.05 },
  { name: "kakek", person: KAKEK, at: [BENCH[0], BENCH[2] + 0.12], W: 0.47, seed: 61, tempo: 0.8 },
  { name: "anak", person: ANAK, at: [1.7, -4.2], W: 0.38, seed: 71, tempo: 0.9 },
  { name: "warga1", person: WARGA1, at: [-7.6, -3.05], W: 0.49, seed: 77, tempo: 1.05 },
  { name: "warga2", person: WARGA2, at: [6.5, -9.85], W: 0.48, seed: 83, tempo: 0.9 },
  { name: "petani3", person: PETANI3, at: [-7.9, 1.0], W: 0.47, seed: 97 },
];

const op = (grip: (t: number) => Pt, t0: number, dur: number, lean = 8, height = 1.0, gripL?: (t: number) => Pt): Beat => ({ t: t0, dur, operate: { grip, gripL, lean: () => lean, height: () => height, stance: 0.3 } });
const say = (a: number, b: number, seed: number): Beat[] => [{ t: a - 0.1, face: "talk", dur: b - a + 0.2 }, { t: a - 0.1, talk: win(a, b + 0.05), accents: accents(a, b), seed }];
/** a walker pacing a lane: from its start to `b` and back, again and again, at `v` m/s with a short stop at each end */
const pace = (a: [number, number], b: [number, number], v: number, t0: number, until: number, stop = 0.8): Beat[] => {
  const out: Beat[] = [], d = Math.hypot(b[0] - a[0], b[1] - a[1]), dur = d / v; let t = t0, to = b;
  while (t < until) { out.push({ t, walk: to, dur }, { t, attend: null }); t += dur + stop; to = to === b ? a : b; }
  return out;
};
const W_PLANT: Pt = [W_ROOT[0], 0.2, 0.05], F_PLANT: Pt = [F_ROOT[0] + 0.1, 0.2, 0.05], PLATE_P: Pt = [SCALE[0], PLATE_Y, SCALE[2]];
const HOOK_END = T.pak1 - 0.6;   // Wiryo stands up from the hook's crouch before "Pak Wiryo diam"
const BACK_W = NEW_SEASON + 3.0;   // Wiryo back at his plant, crouched again for the loop

const tracks: Record<string, Beat[]> = {
  wiryo: [
    { t: 0, body: "crouch", dur: HOOK_END, lean: 18 }, op(W_HAND, 0, HOOK_END - 0.1, 16, 0.6), { t: 0, attend: W_PLANT, amt: 0.6 }, { t: T.membuang, face: "focus", dur: 1.4 },
    { t: T.ngakak + 0.05, glance: "feri", dur: 1.0 }, { t: T.q1e + 0.1, face: "neutral", dur: 1.2 },
    { t: T.pak1, attend: "feri", amt: 0.4 }, { t: T.diam + 0.3, face: "neutral", dur: 1.4 }, { t: T.tiap0, attend: W_PLANT, amt: 0.5 }, { t: T.q2e + 0.1, glance: "feri", dur: 1.0 }, { t: T.tunggal, face: "laugh", dur: 1.0 },
    { t: T.membengkak + 0.1, walk: [-0.35, -0.9], dur: 1.3 }, { t: T.membengkak + 1.45, walk: [-0.3, -2.6], dur: 1.65 }, { t: T.membengkak + 3.15, walk: [-0.95, -3.5], dur: 1.1 }, { t: T.membengkak + 4.3, walk: [-0.95, -4.6], dur: 1.05 },
    { t: T.membengkak + 5.4, walk: [-0.45, -4.6], dur: 0.55 }, { t: T.membengkak + 0.1, attend: null }, { t: T.membengkak + 6.1, attend: PLATE_P, amt: 0.4 },
    { t: T.semF, glance: "feri", dur: 1.0 }, { t: T.kilo1, face: "focus", dur: 1.0 },
    { t: W_LIFT[0] - 0.2, stance: "chest" }, op(WH.r, W_LIFT[0] - 0.1, SLAM - W_LIFT[0] + 0.45, 10, 1.0, WH.l), { t: W_LIFT[0], face: "focus", dur: 1.2 },
    { t: SLAM + 0.05, hop: 1, dur: 0.6, laugh: true }, { t: SLAM + 0.05, face: "laugh", dur: 1.6 }, { t: SLAM + 0.5, stance: "rest" },
    // the cut-away: he unties the goat and stands by the yard
    { t: T.rahasia - 0.1 + 0.6, walk: [-0.95, -4.6], dur: 0.8 }, { t: T.rahasia - 0.1 + 1.5, walk: [-0.95, -3.5], dur: 1.1 }, { t: T.rahasia - 0.1 + 4.9, walk: [1.85, -3.3], dur: 2.8 }, { t: cutawayAt[0] + 0.6, attend: null },
    { t: T.rahasia - 0.1 + 8.0, walk: [0.15, -3.0], dur: 1.8 },
    { t: T.kambingnya - 0.1, walk: [-0.35, -0.9], dur: 2.2 }, { t: T.kambingnya - 0.1, face: "laugh", dur: 1.4 }, op(LEASH_HAND, LEAD_FROM, HANDOVER - LEAD_FROM, 4, 0.8),
    { t: T.besoknya - 0.35 + 0.05, walk: [-1.6, -0.72], dur: 1.15 }, { t: HANDOVER + 0.1, attend: null },
    { t: BACK_W - 0.1, body: "crouch", dur: TOTAL - BACK_W + 0.2, lean: 18 }, op(W_HAND, BACK_W, TOTAL - BACK_W + 0.2, 16, 0.6), { t: BACK_W, attend: W_PLANT, amt: 0.6 },
    { t: T.q3 + 0.2, glance: "feri", dur: 1.0 }, { t: T.q3e - 0.3, face: "laugh", dur: 0.8 },
  ],
  feri: [
    { t: 0, attend: F_PLANT, amt: 0.5 }, { t: T.bang0 - 0.1, glance: "wiryo", dur: 0.9 }, { t: T.semua, point: F_PLANT, dur: 1.4, hand: "l", lean: 6, dip: 0.04 },
    { t: T.bang1 - 0.05, hop: 2, dur: 1.1, laugh: true }, { t: T.bang1, face: "laugh", dur: 1.7 }, { t: T.bang1, attend: "wiryo", amt: 0.6 },
    { t: T.q1 - 0.15, point: [PILE[0], 0.25, PILE[2]], dur: T.q1e - T.q1 + 0.4, hand: "r", lean: -8, dip: 0.04 }, ...say(T.q1, T.q1e, 5), { t: T.q1e + 0.1, face: "laugh", dur: 1.0 },
    { t: T.batang, attend: F_PLANT, amt: 0.6 }, { t: T.penuh, face: "laugh", dur: 1.2 },
    { t: T.q2 - 0.15, point: "wiryo", dur: T.q2e - T.q2 + 0.4, hand: "r", lean: -8, dip: 0.04 }, ...say(T.q2, T.q2e, 11), { t: T.q2e + 0.1, face: "laugh", dur: 1.0 },
    { t: T.q2e + 0.5, walk: [0.35, -0.9], dur: 1.3 }, { t: T.q2e + 1.85, walk: [0.3, -2.6], dur: 1.7 }, { t: T.q2e + 3.6, walk: [0.95, -3.5], dur: 1.1 }, { t: T.q2e + 4.75, walk: [0.95, -4.6], dur: 1.05 }, { t: T.q2e + 5.85, walk: [0.45, -4.6], dur: 0.55 },
    { t: T.q2e + 0.5, attend: null }, { t: T.q2e + 6.4, attend: PLATE_P, amt: 0.4 },
    { t: F_ON[0] - 0.2, stance: "chest" }, op(FH.r, F_ON[0] - 0.1, F_OFF[1] - F_ON[0] + 0.3, 10, 1.0, FH.l), { t: T.tiga, face: "laugh", dur: 1.0 }, { t: F_OFF[1] + 0.2, stance: "rest" },
    { t: SLAM + 0.02, face: "surprise", dur: 1.8 }, { t: SLAM + 0.02, lean: -12 }, { t: SLAM + 0.6, lean: 0 },
    { t: T.rahasia - 0.1 + 1.5, walk: [0.95, -4.6], dur: 0.8 }, { t: T.rahasia - 0.1 + 2.4, walk: [0.95, -3.5], dur: 1.1 }, { t: T.rahasia - 0.1 + 3.6, walk: [0.3, -2.6], dur: 1.1 }, { t: T.rahasia - 0.1 + 4.8, walk: [0.35, -0.9], dur: 1.7 }, { t: T.rahasia - 0.1 + 6.6, walk: [1.6, -0.72], dur: 1.3 }, { t: cutawayAt[0] + 1.5, attend: null },
    { t: cutawayAt[0] + 6.7, attend: F_PLANT, amt: 0.6 },
    { t: T.besoknya - 0.3, body: "crouch", dur: TOTAL - T.besoknya + 0.4, lean: 16 }, { t: T.jongkok, face: "focus", dur: 1.4 },
    { t: T.q3 - 0.15, point: "wiryo", dur: T.q3e - T.q3 + 0.3, hand: "r", lean: -6, dip: 0.02 }, ...say(T.q3, T.q3e, 17), { t: T.q3 - 0.2, attend: "wiryo", amt: 0.6 },
  ],
  petugas: [
    { t: 0, attend: [GOAT_AT[0], 0.5, GOAT_AT[2]], amt: 0.4 }, { t: T.hadiahnya, point: [GOAT_AT[0], 0.5, GOAT_AT[2]], dur: 1.6, hand: "l", lean: 4, dip: 0.02 }, { t: T.kambing, face: "laugh", dur: 1.0 },
    { t: T.hari - 0.2, walk: [0.0, -4.92], dur: 1.4 }, { t: T.hari - 0.2, attend: null }, { t: T.timbangan - 0.2, attend: HEAD, amt: 0.5 },
    op(() => [HEAD[0] + 0.13, HEAD[1], HEAD[2] + 0.02], T.timbangan - 0.1, T.dipasang - T.timbangan + 0.7, 6, 1.0, () => [HEAD[0] - 0.13, HEAD[1], HEAD[2] + 0.02]), { t: T.dipasang, face: "focus", dur: 1.2 },
    { t: T.dipasang + 0.7, walk: [0.0, -5.25], dur: 0.6 }, { t: T.dipasang + 1.4, attend: PLATE_P, amt: 0.5 },
    { t: T.tiga, point: PLATE_P, dur: 1.0, hand: "l", lean: 0, dip: 0 }, { t: SLAM + 0.02, face: "surprise", dur: 1.4 }, { t: SLAM + 0.02, lean: 10 }, { t: SLAM + 0.7, lean: 0 },
    { t: SLAM + 0.9, point: "wiryo", dur: 1.0, hand: "r", lean: -6, dip: 0.02 },
    { t: T.rahasia - 0.1 + 1.0, walk: [1.4, -5.0], dur: 1.6 }, { t: cutawayAt[0] + 1.0, attend: null }, { t: T.kambingnya, attend: "wiryo", amt: 0.5 },
  ],
  kakek: [
    { t: 0, body: "sit", dur: TOTAL + 1, seat: 0.45 }, { t: 0, attend: [0, 0.8, -3.0], amt: 0.3 }, { t: T.ngakak, face: "laugh", dur: 0.8 },
    { t: T.hari + 0.5, attend: PLATE_P, amt: 0.4 }, { t: SLAM + 0.05, face: "surprise", dur: 1.4 }, { t: T.kambingnya, attend: "wiryo", amt: 0.4 },
  ],
  anak: [
    ...pace([1.7, -4.2], [2.6, -4.2], 0.6, 0.3, T.hari - 0.5, 1.4),   // behind the goat, inside the hall's front: never between the low goat shot and the goat
    { t: T.hari + 0.2, walk: [1.0, -3.05], dur: 2.2 }, { t: T.hari + 0.2, attend: null }, { t: T.hari + 2.6, attend: PLATE_P, amt: 0.5 },
    { t: SLAM + 0.04, hop: 2, dur: 1.0, laugh: true }, { t: SLAM + 0.04, face: "surprise", dur: 1.0 },
    { t: T.rahasia - 0.1 + 1.6, walk: [1.3, -2.95], dur: 1.2 }, { t: T.rahasia - 0.1 + 6.6, walk: [0.55, -2.75], dur: 0.9 }, { t: T.rahasia - 0.1 + 7.55, walk: [0.3, -1.6], dur: 1.3 }, { t: cutawayAt[0] + 1.6, attend: null }, { t: cutawayAt[0] + 8.5, attend: "wiryo", amt: 0.5 },
    { t: T.besoknya - 0.35 + 0.1, walk: [0.0, -2.75], dur: 1.3 }, { t: T.besoknya - 0.35 + 1.45, walk: [-3.9, -3.0], dur: 3.6 }, { t: HANDOVER + 0.1, attend: null }, op(LEASH_HAND, HANDOVER, TOTAL - HANDOVER + 0.3, 4, 0.6),
  ],
  warga1: [
    { t: 0.2, walk: [-1.3, -3.05], dur: 7.0 }, { t: 8.2, walk: [-7.6, -3.05], dur: 7.0 }, { t: 16.2, walk: [-1.3, -3.05], dur: 7.0 },   // along the yard and back, then she stays
    { t: T.hari + 0.6, walk: [-1.35, -3.35], dur: 2.6 }, { t: T.hari + 0.6, attend: null }, { t: T.hari + 3.4, attend: PLATE_P, amt: 0.5 },
    { t: SLAM + 0.05, face: "surprise", dur: 1.2 }, { t: SLAM + 0.05, hop: 1, dur: 0.6 },
    { t: cutawayAt[0] + 1.0, attend: "wiryo", amt: 0.4 },
  ],
  warga2: pace([6.5, -9.85], [-6.5, -9.85], 1.0, 0.0, TOTAL, 1.2),
  petani3: pace([-7.9, 1.0], [-6.3, 1.0], 0.6, 0.6, TOTAL, 1.6),
};
export const cast = makeCast(members, tracks, SOLIDS);
place = cast.place;

// ---------- the target list (B86 e2), from words.json --------------------------------------------------------------------------------------------------
// 0.00 Pak Wiryo membuang (medium: crouched, throwing)   1.96 buah semangka mudanya (insert: the young fruit flies onto the pile)   3.74 kebun sebelah (aerial: both plots)
// 5.42 Bang Feri (medium)   6.32 semua buahnya dibiarin (insert high: his vine full of fruits)   8.14 taruhannya: lomba semangka terberat sekampung (wide high: the balai desa, its banner)
// 11.94 hadiahnya seekor kambing (medium low: the goat)   14.24 Bang Feri ngakak (close)   15.80 "Buahnya kok dibuang, Pak?" (medium, he points at the pile; a pan)
// 17.36 Pak Wiryo diam (close)   19.00 tiap batang cuma disisakan satu buah (top-down insert: two plants, one fruit each)   21.52 batang Bang Feri penuh, tujuh buah kecil (insert high, a track)
// 25.28 "Tujuh lawan satu, Pak." (close)   26.78 tapi buah tunggal Pak Wiryo (insert: the one fruit)   28.74 membengkak tiap pagi (insert low: it swells, three pushes)
// 29.90 hari lomba (aerial: the village gathers at the balai desa)   31.46 timbangan dipasang (medium low: the official at the scale)   33.44 semangka Bang Feri (medium)
// 34.64 tiga kilo (insert: the display)   36.28 semangka Pak Wiryo (medium: he lifts it)   37.68 enam kilo (wide: the slam)   39.0 .. 49.5 cut-away (the leaves feed the fruits)
// 49.60 kambingnya dibawa pulang (wide, a track along the path)   52.16 besoknya Bang Feri jongkok di kebunnya (medium)   54.64 "Pak, buang yang mana dulu?" (the hook framing)
const WIRYO_P = { pos: V(-1.6, 0, -0.72), h: 1.15 };
export const HOOK_CAM = frame(WIRYO_P, "medium", "threeq", { side: 18 });

const C1 = frame({ pos: V(-1.25, 0.2, -0.8), h: 0.55 }, "insert", "high", { w: 1.3, side: -24 });                             // buah semangka mudanya
const C2 = lens(frame({ pos: V(0, 0, -2.0), h: 1.6 }, "aerial", "high", { side: 8 }), 60);                                   // kebun sebelah (aerial)
const C3 = frame({ pos: V(1.6, 0, -0.72), h: 1.6 }, "medium", "threeq", { side: -24 });                                       // Bang Feri
const C4 = frame({ pos: V(1.6, 0.16, 0), h: 0.4 }, "insert", "high", { w: 1.5, side: -14 });                                   // semua buahnya dibiarin
const C5 = frame({ pos: V(0, 0, -4.6), h: 2.6 }, "wide", "high", { side: 14 });                                               // taruhannya: lomba
const C6 = frame({ pos: V(2.2, 0, -3.45), h: 1.0 }, "medium", "low", { side: -22 });                                         // hadiahnya seekor kambing
const C7 = frame({ pos: V(1.6, 0, -0.72), h: 1.6 }, "close", "eye", { side: -12 });                                           // Bang Feri ngakak
const C8 = frame({ pos: V(1.4, 0, -0.72), h: 1.6 }, "medium", "threeq", { side: -34 });                                       // "Buahnya kok dibuang, Pak?" (a pan to the pile)
const C9 = frame({ pos: V(-1.6, 0, -0.72), h: 1.6 }, "close", "eye", { side: 30 });                                           // Pak Wiryo diam
const C10 = frame({ pos: V(-4.1, 0.16, 0), h: 0.3 }, "insert", "top", { w: 2.0 });                                             // tiap batang cuma disisakan satu buah (top-down)
const C11 = frame({ pos: V(1.35, 0.16, 2.0), h: 0.4 }, "insert", "high", { w: 1.2, side: 26 });                                 // batang Bang Feri penuh (a track along it)
const C11B = frame({ pos: V(1.95, 0.16, 2.0), h: 0.4 }, "insert", "high", { w: 1.2, side: 26 });
const C12 = frame({ pos: V(1.6, 0, -0.72), h: 1.6 }, "close", "eye", { side: 14 });                                           // "Tujuh lawan satu, Pak."
const C13 = frame({ pos: V(-1.6, 0.16, 0.13), h: 0.5 }, "insert", "threeq", { w: 1.1, side: 20 });                            // tapi buah tunggal Pak Wiryo
const C14 = frame({ pos: V(-1.6, 0.16, 0.13), h: 0.6 }, "insert", "low", { w: 1.0, side: -18 });                              // membengkak tiap pagi
const C15 = lens(frame({ pos: V(0, 0, -3.4), h: 1.7 }, "aerial", "high", { side: -10 }), 58);                                 // hari lomba (aerial)
const C16 = frame({ pos: V(0.1, 0, -4.6), h: 1.7 }, "medium", "low", { side: 12 });                                           // timbangan dipasang di balai desa
const C17 = frame({ pos: V(0.4, 0, -4.4), h: 1.6 }, "medium", "threeq", { side: -28 });                                       // semangka Bang Feri
const C18 = frame({ pos: V(0, 1.06, -4.4), h: 0.4 }, "insert", "eye", { w: 0.8, side: -8 });                                  // tiga kilo (the display)
const C19 = frame({ pos: V(-0.4, 0, -4.4), h: 1.6 }, "medium", "threeq", { side: 28 });                                       // semangka Pak Wiryo (he lifts it)
const C20 = frame({ pos: V(0, 0, -4.2), h: 1.8 }, "wide", "eye", { side: 4 });                                                // enam kilo (the slam)
const C21 = frame({ pos: V(0, 0, -3.2), h: 1.7 }, "medium", "threeq", { side: -14 });                                            // (under the cut-away)
const C22 = frame({ pos: V(0.4, 0, -3.0), h: 1.9 }, "wide", "threeq", { side: -18 });                                         // kambingnya dibawa pulang (a track)
const C22B = frame({ pos: V(-0.4, 0, -1.4), h: 1.9 }, "wide", "threeq", { side: -18 });
const C23 = frame({ pos: V(1.6, 0, -0.72), h: 1.15 }, "medium", "threeq", { side: -30 });                                     // besoknya Bang Feri jongkok di kebunnya

export const shots: Shot[] = [
  // PUSH-IN: a slow push onto Wiryo crouched at his vine, throwing a young fruit away
  { from: 0, target: "Pak Wiryo membuang buah semangka mudanya", a: HOOK_CAM, b: dolly(HOOK_CAM, 0.05), ease: "io" },
  // TILT: down with the young fruit flying onto the pile
  { from: T.buah0 - 0.1, target: "buah semangka mudanya (insert)", a: C1, b: tiltTo(C1, V(-0.95, 0.15, -1.3)), ease: "out" },
  // CRANE: forward over the two plots, the balai desa and the road (wide lens, B117 a)
  { from: T.eh - 0.1, target: "kebun sebelah (aerial)", a: C2, b: dolly(C2, 0.035), ease: "lin" },
  // ORBIT: round Feri among his vines
  { from: T.bang0 - 0.1, target: "Bang Feri", a: C3, b: orbit(C3, 9), ease: "io" },
  // PUSH-IN: down onto his vine full of fruits
  { from: T.semua - 0.1, target: "semua buahnya dibiarin (insert)", a: C4, b: dolly(C4, 0.07), ease: "out" },
  // ORBIT: high over the balai desa and its banner, the prize
  { from: T.taruhan - 0.1, target: "taruhannya: lomba semangka terberat sekampung (wide, high)", a: C5, b: orbit(C5, -7), ease: "lin" },
  // PUSH-IN: low on the goat
  { from: T.hadiahnya - 0.1, target: "hadiahnya seekor kambing (low)", a: C6, b: dolly(C6, 0.06), ease: "in" },
  // PUSH-IN: close on the laugh
  { from: T.bang1 - 0.1, target: "Bang Feri ngakak", a: C7, b: dolly(C7, 0.05), ease: "out" },
  // PAN: from Feri to the pile he points at
  { from: T.q1 - 0.15, target: "Buahnya kok dibuang, Pak? (Feri points)", a: C8, b: tiltTo(C8, V(0.3, 0.6, -1.0)), ease: "io" },
  // PUSH-IN: a slow push on the silent man
  { from: T.pak1 - 0.1, target: "Pak Wiryo diam (close)", a: C9, b: dolly(C9, 0.06), ease: "out" },
  // CRANE: top-down, a slow descent on two plants with one fruit each
  { from: T.tiap0 - 0.12, target: "tiap batang cuma disisakan satu buah (top-down)", a: C10, b: dolly(C10, 0.08), ease: "in" },
  // TRUCK: along Feri's vine, seven small fruits in a row
  { from: T.batang - 0.1, target: "batang Bang Feri penuh, tujuh buah kecil berderet (insert, track)", a: C11, b: C11B, ease: "lin" },
  // HOLD: close on the jab
  { from: T.q2 - 0.15, target: "Tujuh lawan satu, Pak.", a: C12, b: C12, ease: "io" },
  // ORBIT: round Wiryo's one fruit
  { from: T.tapi - 0.1, target: "tapi buah tunggal Pak Wiryo (insert)", a: C13, b: orbit(C13, 10), ease: "io" },
  // PUSH-IN: low on the fruit swelling, morning after morning
  { from: T.membengkak - 0.12, target: "membengkak tiap pagi (insert, low)", a: C14, b: dolly(C14, 0.07), ease: "out" },
  // PULL-OUT: the contest day from above, the village gathering at the balai desa
  { from: T.hari - 0.1, target: "hari lomba (aerial)", a: C15, b: dolly(C15, -0.03), ease: "lin" },
  // PUSH-IN: low on the official setting up the scale
  { from: T.timbangan - 0.1, target: "timbangan dipasang di balai desa (low)", a: C16, b: dolly(C16, 0.05), ease: "out" },
  // ORBIT: Feri lifts his melon onto the scale
  { from: T.semF - 0.1, target: "semangka Bang Feri", a: C17, b: orbit(C17, 7), ease: "io" },
  // PUSH-IN: the display, three kilos
  { from: T.tiga - 0.12, target: "tiga kilo (insert: the display)", a: C18, b: dolly(C18, 0.06), ease: "out" },
  // ORBIT: Wiryo heaves his up
  { from: T.semW - 0.1, target: "semangka Pak Wiryo", a: C19, b: orbit(C19, -7), ease: "io" },
  // PULL-OUT: wide on the slam (the hit-stop and the impact frame carry it)
  { from: T.enam - 0.35, target: "enam kilo (wide: the slam)", a: C20, b: dolly(C20, -0.05), ease: "out" },
  // HOLD: under the cut-away
  { from: T.rahasia - 0.1, target: "(cut-away: the leaves feed the fruits)", a: C21, b: C21, ease: "io" },
  // TRUCK: along with Wiryo leading the goat home down the path
  { from: T.kambingnya - 0.08, target: "kambingnya dibawa pulang Pak Wiryo (track)", a: C22, b: C22B, ease: "io" },
  // ORBIT: round Feri crouched among his vines the next day
  { from: T.besoknya - 0.1, target: "besoknya Bang Feri jongkok di kebunnya", a: C23, b: orbit(C23, 8), ease: "io" },
  // ARC: swinging round onto the hook framing as Feri asks: the loop
  { from: T.q3 - 0.15, target: "Pak, buang yang mana dulu? (the hook framing)", a: frame(WIRYO_P, "medium", "threeq", { side: 34 }), b: HOOK_CAM, ease: "io" },
];
export const outroShots: Shot[] = [{ from: 0, target: "Pak Wiryo membuang buah semangka mudanya", a: HOOK_CAM }];
