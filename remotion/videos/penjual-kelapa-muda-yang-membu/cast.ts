/* Penjual kelapa muda dan karung basah: the cast, the blocking and the shot list, all pure (no React), on the ricks3 kit (src/ricks3/act.ts, core.ts).
   A made-up story with one true fact: Mas Gilang wraps his young coconuts in a wet jute sack; Bang Tigor, across the side lane, covers his with a plastic tarp and laughs;
   at noon a truck of builders wants the coldest coconut and Gilang's sell out: the water evaporating from the sack takes the heat from the coconuts.
   Every person was written new for this topic (B89), all male (ian 2026-12-02), all heads white (B46 i), the ricks face (B90).
   Blocking from above (x to the screen right, z to the camera):
      Gilang's bench x -3.0 .. -1.0, z -0.6, top 0.55, the coconut heap on it under the sack; two buckets at x -0.75 (z -0.25 and 0.1); Gilang stands behind it at (-2.0, -1.25)
      the side lane x -0.6 .. 0.8 between the two stalls
      Tigor's bench x 1.3 .. 3.3, z -0.6, the heap under a blue tarp; Tigor at (2.3, -1.25)
      the main road z 1.4 .. 4.6; the builders' truck parked on it at x 3.6 .. 6.8, z 2.8; the four builders wait behind its bed at z 2.1 (only their helmets show)
   All times come from the voice (words.json) through `T` below. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, frame, orbit, tiltTo, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const TOTAL = 62.24, LOOP_AT = 61.54;   // the voice ends at 61.54 s; from there the picture is the first moment again (the loop)

// ---------- the people (all new for this video) --------------------------------------------------------------------------------------
export const GILANG: Person = { skin: "#ffffff", hair: "cepak", hairColor: "#2a1a12", hat: "bandana", hatColor: "#e8453c", shirt: "#3a9ad9", shirt2: "#2a78b0", garment: "buttons", pants: "#3b3b4f", shoe: "#f0c040", build: "normal", rag: "#fdfbf3", headAspect: 0.88, face: "ricks" };
export const TIGOR: Person = { skin: "#ffffff", hair: "belah", hairColor: "#1a1410", shirt: "#f08a2c", shirt2: "#c96a18", garment: "vest", pants: "#5a3d2b", shoe: "#2f2f3a", build: "round", mustache: true, headAspect: 0.94, face: "ricks" };
export const UJANG: Person = { skin: "#ffffff", hair: "acak", hairColor: "#3a2414", hat: "helmet", hatColor: "#ffcf33", shirt: "#7a8c99", shirt2: "#5f707c", garment: "uniform", pants: "#2f4a7a", shoe: "#8a5a2b", build: "slim", scarf: "#e8453c", headAspect: 0.86, face: "ricks" };
export const DARMA: Person = { skin: "#ffffff", hair: "keriting", hairColor: "#20160e", hat: "helmet", hatColor: "#ff7a2e", shirt: "#f4f1ea", shirt2: "#cfc8b8", garment: "jacket", pants: "#6b5a3a", shoe: "#2b2d3c", build: "round", headAspect: 0.92, face: "ricks" };
export const KOSIM: Person = { skin: "#ffffff", hair: "jabrik", hairColor: "#2a1c30", hat: "cap", hatColor: "#2f9b4a", shirt: "#d94f6a", shirt2: "#b03a55", garment: "buttons", pants: "#2b2d3c", shoe: "#f4efe2", build: "normal", headAspect: 0.9, face: "ricks" };
export const WAWAN: Person = { skin: "#ffffff", hair: "undercut", hairColor: "#5a3418", hat: "ranger", hatColor: "#d9b46a", shirt: "#46b8a8", shirt2: "#2f938a", garment: "vest", pants: "#7a3b2a", shoe: "#3a5fb0", build: "slim", patch: "#ffd447", headAspect: 0.88, face: "ricks" };

// ---------- the places ---------------------------------------------------------------------------------------------------------------
export const TOP = 0.55;
export const BENCH_G = { x: -2.0, z: -0.6, w: 2.0, d: 0.7 }, BENCH_T = { x: 2.3, z: -0.6, w: 2.0, d: 0.7 };
export const PILE_G: Pt = [BENCH_G.x, TOP, BENCH_G.z], PILE_T: Pt = [BENCH_T.x, TOP, BENCH_T.z];
export const BUCKET1: Pt = [-0.75, 0, -0.25], BUCKET2: Pt = [-0.75, 0, 0.1];
export const G_AT: [number, number] = [-2.0, -1.25], T_AT: [number, number] = [2.3, -1.25], T_VISIT: [number, number] = [-0.3, -1.22];   // Tigor walks behind the benches, clear of them (B107)
export const TRUCK = { x: 5.6, z: 3.5 };
export const WAIT: [number, number][] = [[4.0, 2.15], [4.8, 2.15], [5.6, 2.15], [6.4, 2.15]];   // beside the truck on the stall side, never inside it (B107)
export const SERVE: [number, number][] = [[-3.4, 0.7], [-2.8, 0.8], [-1.3, 0.8], [-0.7, 0.75]];   // clear of the buckets, a gap in front of Gilang so he stays seen; the first to come goes furthest, so nobody passes one who stands (B107)
export const LEAVE: [number, number][] = SERVE.map(([x, z]) => [x - 4.3, z + 0.75]);   // one shared move: they leave in formation, the front one first, nobody walks through another (B107)
/** the stall posts, relative to the bench centre (world.tsx draws them from here) */
export const POSTS: [number, number][] = [[-1.05, 0.45], [1.05, 0.45], [-1.05, -0.95], [1.05, -0.95]];
const box = (id: string, x: number, z: number, hw: number, hd: number): Solid => ({ id, x: [x - hw, x + hw], z: [z - hd, z + hd] });
/** B107: what nobody may stand in or walk through (footprints from world.tsx) */
export const SOLIDS: Solid[] = [
  ...[["Gilang's bench", BENCH_G], ["Tigor's bench", BENCH_T]].flatMap(([n, b]) => { const B = b as typeof BENCH_G; return [box(n as string, B.x, B.z, B.w / 2, B.d / 2 + 0.01), ...POSTS.map(([px, pz], i) => box(`${n} post ${i + 1}`, B.x + px, B.z + pz, 0.05, 0.05))]; }),
  box("the red bucket", BUCKET1[0], BUCKET1[2], 0.18, 0.18), box("the yellow bucket", BUCKET2[0], BUCKET2[2], 0.18, 0.18),
  { id: "the truck", x: [TRUCK.x - 1.9, TRUCK.x + 1.88], z: [TRUCK.z - 0.92, TRUCK.z + 0.92] },
  box("the left palm", -4.6, -1.6, 0.16, 0.16), box("the right palm", 4.4, -2.2, 0.16, 0.16),
];

type WW = { w: string; a: number; b: number };
const X = WORDS as WW[];
const wa = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].a; };
const wb = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].b; };
const win = (a: number, b: number): [number, number, string][] => X.filter((w) => w.a >= a - 0.01 && w.a < b).map((w) => [w.a, Math.min(w.b, b), w.w]);   // B97: the text drives the mouth shapes
const accents = (a: number, b: number) => win(a, b).filter((_, i) => i % 2 === 1).map((w) => w[0]);

/** the moments of the story, read from the voice */
export const T = {
  karung: wa("karung"), basah: wa("basah."),
  di: wa("Di"), tigor: wa("Tigor"), ditutup: wa("ditutup"), plastik: wa("plastik."), rebutan: wa("Rebutannya,"), tukang: wa("tukang"), haus: wa("haus"), siang: wa("siang."),
  laugh: 9.56, ngakak: wa("ngakak."), q1: wa("Kelapa", 0), q1e: wb("angin?"), gilang2: wa("Gilang", 1), diam: wa("diam,"), menyiram: wa("menyiram"), gayung: wa("gayung."),
  jam10: wa("Jam"), sepuluh: wa("sepuluh,"), kering: wa("kering."), gilang3: wa("Gilang", 2), siram: wa("siram"), dua: wa("Dua"), ember: wa("ember"), habis: wb("habis."),
  bang3: wa("Bang", 2), teriak: wa("teriak,"), q2: wa("airnya"), q2e: wb("kelapanya."),
  tapi: wa("Tapi"), menepuk: wa("menepuk"), tangan: wa("tangannya"), dingin: wa("dingin."), kelapaT: wa("Kelapa", 1), terjemur: wa("Terjemur"), terpal: wb("terpal."),
  jam12: wa("Jam", 1), duaP: wa("dua", 1), puluh: wa("puluh"), turun: wa("turun"), truk: wb("truk."), semua: wa("Semuanya"), minta: wa("minta"),
  rahasia: wa("Rahasianya,"), penguapan: wa("penguapan."), air: wa("Air"), menguap: wa("menguap,"), mencuri: wa("mencuri"), panas: wa("panas"), peneliti: wa("Peneliti"), delapan: wa("delapan"), derajat: wb("derajat."),
  ludes: wa("Kelapa", 2), ludesW: wa("ludes"), menyodor: wa("menyodorkan"), satu: wa("satu"), q3: wa("Minum"), q3e: wb("Bang."),
  besok: wa("Besok"), bang9: wa("Bang", 5), ikut: wa("ikut"), membungkus2: wa("Membungkus"), basah2: wa("basah.", 1),
};

// ---------- moving points (hands and the props in them), shared with world.tsx -----------------------------------------------------------
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sm = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
export const mix = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** the sack's near edge, held in both hands: up over the heap at frame 0, laid on it by "basah" (the hook) */
export const SACK_UP: Pt = [BENCH_G.x, 1.15, BENCH_G.z - 0.4], SACK_DOWN: Pt = [BENCH_G.x, TOP + 0.45, BENCH_G.z - 0.3];
export const drapeU = (t: number) => (t < 30 ? sm((t - 0.9) / 1.4) : 1 - sm((t - (T.membungkus2 + 0.2)) / 0.9));   // 0 = held up, 1 = laid; the new morning lifts it again for the loop
export const DRAPE = (t: number): Pt => mix(SACK_UP, SACK_DOWN, drapeU(t));
/** the dipper: out of bucket 1, swung over the sack, poured, back */
export const DIP_HOME: Pt = [BUCKET1[0], 0.55, BUCKET1[2]];
export const pourAt = (t: number, t0: number) => sm((t - t0) / 0.45) * (1 - sm((t - (t0 + 1.25)) / 0.4));
export const SPLASH = (t0: number) => (t: number): Pt => { const u = pourAt(t, t0); return mix(DIP_HOME, [BENCH_G.x + 0.45, 1.25 + 0.04 * Math.sin(t * 9), BENCH_G.z - 0.1], u); };
export const POURS = [T.menyiram - 0.3, T.siram - 0.3];
/** a hand patting the sack */
export const PAT = (t: number): Pt => [BENCH_G.x + 0.2, TOP + 0.5 + 0.05 * Math.abs(Math.sin(t * 6.5)), BENCH_G.z - 0.2];
/** the coconut Gilang hands to Tigor: from the bench across to Tigor's hands, then Tigor drinks */
export const GIVE_A: Pt = [BENCH_G.x + 0.7, TOP + 0.2, BENCH_G.z - 0.3], GIVE_B: Pt = [-0.8, 1.2, -0.95];
export const giveU = (t: number) => sm((t - (T.menyodor - 0.1)) / 0.8);
export const GIVE = (t: number): Pt => mix(GIVE_A, GIVE_B, giveU(t));
export const DRINK = (t: number): Pt => mix(GIVE_B, [T_VISIT[0] - 0.1, 1.45, -0.85], sm((t - (T.q3e + 0.1)) / 0.5) * (1 - sm((t - (T.besok + 0.2)) / 0.3)));
/** Tigor's own sack on the new morning: his tarp comes off, a sack goes on */
export const T_SACK_UP: Pt = [BENCH_T.x, 1.35, BENCH_T.z - 0.25], T_SACK_DOWN: Pt = [BENCH_T.x, TOP + 0.45, BENCH_T.z - 0.3];
export const tWrapU = (t: number) => sm((t - (T.ikut + 1.0)) / 0.85);
export const T_WRAP = (t: number): Pt => mix(T_SACK_UP, T_SACK_DOWN, tWrapU(t));
/** how many coconuts are left on Gilang's bench (1 = the full heap) */
export const stockG = (t: number) => (t < T.besok ? 1 - 0.85 * sm((t - (T.air + 1)) / 9) : 1);
/** how wet Gilang's sack is (1 = dark and dripping, 0 = dry and pale) */
export const wetG = (t: number) => {
  if (t < T.jam10) return 1;
  if (t < T.siram) return 1 - 0.85 * sm((t - T.jam10) / 1.6);
  return 0.15 + 0.85 * sm((t - (T.siram + 0.3)) / 0.8);
};

const members: Member[] = [
  { name: "gilang", person: GILANG, at: G_AT, W: 0.52, seed: 4 },
  { name: "tigor", person: TIGOR, at: T_AT, W: 0.54, seed: 9 },
  { name: "ujang", person: UJANG, at: WAIT[0], W: 0.5, seed: 3, prop: { hand: "r", kind: "cup" } },
  { name: "darma", person: DARMA, at: WAIT[1], W: 0.52, seed: 12, prop: { hand: "r", kind: "cup" } },
  { name: "kosim", person: KOSIM, at: WAIT[2], W: 0.5, seed: 15, prop: { hand: "l", kind: "cup" } },
  { name: "wawan", person: WAWAN, at: WAIT[3], W: 0.48, seed: 21, prop: { hand: "r", kind: "cup" } },
];

const op = (grip: (t: number) => Pt, t0: number, dur: number, lean = 14): Beat => ({ t: t0, dur, operate: { grip, lean: () => lean, height: () => 1.03, stance: 0.3 } });
const say = (a: number, b: number, seed: number): Beat[] => [{ t: a - 0.1, face: "talk", dur: b - a + 0.2 }, { t: a - 0.1, talk: win(a, b + 0.05), accents: accents(a, b), seed }];
/** a builder: waits behind the truck, comes down at "turun", walks to Gilang's bench, drinks, then goes off along the road */
const builder = (i: number, ph: number): Beat[] => [
  { t: 0, attend: [TRUCK.x, 1.4, TRUCK.z], amt: 0.3 }, { t: T.haus + 0.2 * i, glance: [BENCH_G.x, 1.0, BENCH_G.z], dur: 1.2 },
  { t: T.turun + 0.2 * i, walk: SERVE[i], dur: Math.hypot(SERVE[i][0] - WAIT[i][0], SERVE[i][1] - WAIT[i][1]) / 1.05 },
  { t: T.minta + 0.15 * i, point: [BENCH_G.x, 0.9, BENCH_G.z], dur: 1.0, hand: i % 2 ? "l" : "r", lean: 10, dip: 0.05 },
  { t: T.ludes + 0.1 * i, face: "laugh", dur: 1.0 }, { t: T.ludes + 0.3, attend: "gilang", amt: 0.4 },
  { t: T.menyodor - 0.2 + 0.3 * i + ph, walk: LEAVE[i], dur: Math.hypot(LEAVE[i][0] - SERVE[i][0], LEAVE[i][1] - SERVE[i][1]) / 1.05 },
];

const tracks: Record<string, Beat[]> = {
  gilang: [
    op(DRAPE, -1, T.basah + 1.6, 12), { t: T.basah + 0.4, face: "laugh", dur: 0.7 }, { t: T.basah + 0.6, stance: "hip", hand: "l" },
    { t: T.tigor - 0.1, attend: "tigor", amt: 0.45 }, { t: T.tukang, glance: [TRUCK.x, 1.4, TRUCK.z], dur: 1.6 },
    { t: T.q1 + 0.2, face: "focus", dur: 1.4 }, { t: T.diam, attend: null }, { t: T.diam, face: "neutral", dur: 0.8 },
    op(SPLASH(POURS[0]), POURS[0] - 0.1, 1.9, 16), { t: T.gayung + 0.2, stance: "chest", hand: "r" },
    { t: T.kering - 0.1, glance: [BENCH_G.x, TOP + 0.3, BENCH_G.z], dur: 0.8 }, { t: T.kering, face: "surprise", dur: 0.7 },
    op(SPLASH(POURS[1]), POURS[1] - 0.1, 1.9, 16), { t: T.ember, glance: BUCKET2, dur: 1.0 },
    { t: T.teriak, attend: "tigor", amt: 0.35 }, { t: T.q2 + 0.4, face: "laugh", dur: 0.6 },
    { t: T.menepuk - 0.2, dur: 1.9, operate: { grip: PAT, lean: () => 12, height: () => 1.04, bob: (t) => 0.5 + 0.5 * Math.sin(t * 6.5), stance: 0.3 } }, { t: T.dingin, face: "surprise", dur: 0.9 },
    { t: T.terjemur - 0.2, glance: [PILE_T[0], 0.9, PILE_T[2]], dur: 1.3 },
    { t: T.jam12, attend: null }, { t: T.turun + 0.3, attend: [TRUCK.x, 1.2, TRUCK.z - 0.6], amt: 0.5 }, { t: T.minta + 0.2, face: "laugh", dur: 1.0 },
    { t: T.ludes, attend: "ujang", amt: 0.4 }, { t: T.ludesW, hop: 1, dur: 0.6, laugh: true },
    { t: T.menyodor - 0.3, attend: "tigor", amt: 0.5 }, op(GIVE, T.menyodor - 0.2, 1.2, 18),
    ...say(T.q3, T.q3e, 6), { t: T.q3, stance: "listen", hand: "l" },
    { t: T.besok + 0.2, attend: null }, { t: T.besok + 0.2, stance: "rest" },
    op(DRAPE, T.membungkus2 + 0.1, TOTAL - T.membungkus2 + 1, 12),
  ],
  tigor: [
    { t: 0, attend: "gilang", amt: 0.4 }, { t: 0, stance: "hip", hand: "l" }, { t: T.ditutup, point: [PILE_T[0], 0.9, PILE_T[2]], dur: 1.2, hand: "r", lean: 10, dip: 0.04 },
    { t: T.laugh, hop: 2, dur: 0.9, laugh: true }, { t: T.ngakak, face: "laugh", dur: 0.8 },
    { t: T.q1 - 0.15, point: [PILE_G[0], 0.9, PILE_G[2]], dur: 1.7, hand: "r", lean: 14, dip: 0.05 }, ...say(T.q1, T.q1e, 3),
    { t: T.q1e + 0.1, face: "laugh", dur: 0.9 }, { t: T.q1e + 0.2, stance: "chest", hand: "r" },
    { t: T.dua, face: "laugh", dur: 0.7 }, { t: T.teriak - 0.2, lean: 6 }, { t: T.q2 - 0.1, point: [BUCKET2[0], 0.4, BUCKET2[2]], dur: 1.4, hand: "l", lean: 16, dip: 0.06 }, ...say(T.q2, T.q2e, 8),
    { t: T.q2e + 0.2, lean: 0 }, { t: T.q2e + 0.2, hop: 1, dur: 0.6, laugh: true },
    { t: T.terjemur, face: "focus", dur: 1.4 }, { t: T.terjemur + 0.2, glance: [PILE_T[0], 0.8, PILE_T[2]], dur: 1.2 },
    { t: T.turun, attend: [TRUCK.x, 1.4, TRUCK.z], amt: 0.4 }, { t: T.minta + 0.3, face: "surprise", dur: 1.4 }, { t: T.minta + 0.3, stance: "hip", hand: "r" },
    { t: T.ludes - 0.6, walk: T_VISIT, dur: 2.7 }, { t: T.ludesW + 0.6, attend: "gilang", amt: 0.5 }, { t: T.menyodor + 0.3, face: "surprise", dur: 1.0 },
    { t: T.satu + 0.2, dur: T.besok - T.satu + 0.2, operate: { grip: (t) => (t < T.q3e + 0.1 ? GIVE(t) : DRINK(t)), lean: () => 6, height: () => 1.04, stance: 0.25 } },
    { t: T.q3e + 0.15, face: "laugh", dur: 1.0 },
    { t: T.besok + 0.15, walk: T_AT, dur: 2.5 }, { t: T.besok + 0.2, attend: null },
    { t: T.ikut + 0.9, dur: TOTAL - T.ikut, operate: { grip: T_WRAP, lean: () => 12, height: () => 1.03, stance: 0.3 } }, { t: T.basah2, face: "laugh", dur: 0.8 },
  ],
  ujang: builder(0, 0),
  darma: [...builder(1, 0), { t: T.laugh + 0.2, glance: "tigor", dur: 1.0 }],
  kosim: [...builder(2, 0), { t: T.q2e, glance: "tigor", dur: 1.0 }],
  wawan: builder(3, 0),
};
export const cast = makeCast(members, tracks, SOLIDS);

// ---------- the shot list: written from the target list of the voice (B86): one shot per thing the voice names, the size by what it is ------------------------------------------
const GILANG_AT = { pos: V(-2.0, 0, -1.25), h: 1.7 }, TIGOR_AT = { pos: V(2.3, 0, -1.25), h: 1.7 };
const SACK_AT = { pos: V(-2.0, 0.65, -0.6), h: 0.5 }, TARP_AT = { pos: V(2.3, 0.65, -0.6), h: 0.5 };
const LANE_AT = { pos: V(0.2, 0, -0.6), h: 1.7 }, STREET_AT = { pos: V(1.6, 0, 1.0), h: 1.7 }, TRUCK_AT = { pos: V(5.0, 0, 3.1), h: 1.8 };
const BUCKETS_AT = { pos: V(-0.75, 0.25, -0.08), h: 0.5 }, CROSS_AT = { pos: V(-0.5, 0, 1.0), h: 1.7 }, PAIR_AT = { pos: V(-1.2, 0, -1.1), h: 1.7 };
const BENCH_FRONT = { pos: V(-1.9, 0, 0.3), h: 1.7 };
export const HOOK_CAM = frame(GILANG_AT, "close", "eye", { side: -10, w: 1.5 });

const C1 = frame(SACK_AT, "insert", "high", { w: 1.5, side: 8 });          // karung basah: the sack lands on the heap
const C2 = frame(LANE_AT, "wide", "high", { side: -8 });                  // di seberang: both stalls
const C3 = frame(TIGOR_AT, "medium", "eye", { side: 14 });                   // Bang Tigor and his tarp
const C4 = frame(TARP_AT, "insert", "top", { w: 1.6 });                      // terpal plastik, from straight above
const C5 = frame(STREET_AT, "aerial", "high", { side: 22 });                 // rombongan tukang bangunan: the street and the truck
const C6 = frame(TRUCK_AT, "wide", "eye", { side: -20 });                  // haus tiap siang: helmets over the truck bed, the sun
const C7 = frame(TIGOR_AT, "close", "eye", { side: -14 });                   // Bang Tigor ngakak
const C8 = frame(TIGOR_AT, "medium", "threeq", { side: -34 });               // the quote: he points across the lane
const C9 = frame(GILANG_AT, "close", "eye", { side: 16 });                   // Gilang diam
const C10 = frame(SACK_AT, "insert", "high", { w: 1.7, side: -16 });        // menyiram karungnya pakai gayung
const C11 = frame(LANE_AT, "wide", "eye", { side: 10 });                     // jam sepuluh
const C12 = frame(SACK_AT, "insert", "top", { w: 1.5 });                     // karungnya kering
const C13 = frame(GILANG_AT, "medium", "eye", { side: -18 });              // Gilang siram lagi
const C14 = frame(BUCKETS_AT, "insert", "eye", { w: 1.1, side: 20 });       // dua ember habis
const C15 = frame(TIGOR_AT, "medium", "eye", { side: -30 });                  // Bang Tigor teriak
const C16 = frame(GILANG_AT, "medium", "eye", { side: -24 });                // Gilang menepuk karung
const C17 = frame(SACK_AT, "insert", "eye", { w: 1.0, side: 12 });          // tangannya terasa dingin
const C18 = frame(TARP_AT, "insert", "high", { w: 1.6, side: -10 });        // kelapa Bang Tigor terjemur
const C19 = frame(STREET_AT, "aerial", "high", { side: -26 });               // jam dua belas
const C20 = frame(TRUCK_AT, "wide", "threeq", { side: 26 });                 // dua puluh tukang bangunan turun dari truk
const C21 = frame(CROSS_AT, "wide", "eye", { side: -15 });                   // semuanya minta yang paling dingin
const C22 = frame(SACK_AT, "medium", "threeq", { w: 2.2, side: -14 });          // rahasianya: penguapan, the mist off the sack
const C23 = frame(BENCH_FRONT, "wide", "eye", { side: 12 });                 // kelapa Gilang ludes
const C24 = frame(PAIR_AT, "medium", "threeq", { side: 22 });                // he hands one to Bang Tigor
const C25 = frame(GILANG_AT, "close", "low", { side: 20 });                  // "Minum dulu, Bang."
const C26 = frame(LANE_AT, "aerial", "high", { side: 16 });                  // besok paginya
const C27 = frame(TIGOR_AT, "medium", "eye", { side: 12 });                  // Bang Tigor ikut membungkus

export const shots: Shot[] = [
  { from: 0, target: "Mas Gilang lays the sack over his coconuts", a: HOOK_CAM, b: dolly(HOOK_CAM, 0.05), ease: "io" },
  { from: T.karung - 0.15, target: "karung basah (insert)", a: C1, b: dolly(C1, 0.1), ease: "out" },
  { from: T.di - 0.05, target: "di seberang: the two stalls", a: C2, b: orbit(C2, 5), ease: "io" },
  { from: T.tigor - 0.1, target: "Bang Tigor", a: C3, b: dolly(C3, 0.07), ease: "io" },
  { from: T.ditutup + 0.15, target: "terpal plastik (top)", a: C4, b: dolly(C4, 0.08), ease: "lin" },
  { from: T.rebutan - 0.05, target: "rombongan tukang bangunan (aerial)", a: C5, b: orbit(C5, 4), ease: "lin" },
  { from: T.haus - 0.1, target: "haus tiap siang: the truck", a: C6, b: dolly(C6, 0.06), ease: "out" },
  { from: T.laugh - 0.05, target: "Bang Tigor ngakak", a: C7, b: dolly(C7, 0.07), ease: "io" },
  { from: T.q1 - 0.3, target: "Tigor points: kelapa kok diselimuti", a: C8, b: orbit(C8, 9), ease: "io" },
  { from: T.gilang2 - 0.05, target: "Gilang diam", a: C9, b: dolly(C9, 0.06), ease: "io" },
  { from: T.menyiram - 0.2, target: "menyiram karungnya pakai gayung", a: C10, b: dolly(C10, 0.08), ease: "out" },
  { from: T.jam10 - 0.05, target: "jam sepuluh: the stalls in a higher sun", a: C11, b: orbit(C11, -4), ease: "lin" },
  { from: T.kering - 0.25, target: "karungnya kering (top)", a: C12, b: C12, ease: "io" },
  { from: T.gilang3 - 0.1, target: "Gilang siram lagi", a: C13, b: dolly(C13, 0.07), ease: "io" },
  { from: T.dua - 0.1, target: "dua ember habis", a: C14, b: dolly(C14, 0.06), ease: "in" },
  { from: T.bang3 - 0.1, target: "Bang Tigor teriak", a: C15, b: dolly(C15, 0.07), ease: "io" },
  { from: T.tapi - 0.1, target: "Gilang menepuk karung", a: C16, b: dolly(C16, 0.06), ease: "io" },
  { from: T.tangan - 0.1, target: "tangannya terasa dingin (the hand on the sack)", a: C17, b: dolly(C17, 0.08), ease: "out" },
  { from: T.kelapaT - 0.1, target: "kelapa Bang Tigor terjemur", a: C18, b: dolly(C18, 0.06), ease: "io" },
  { from: T.jam12 - 0.1, target: "jam dua belas (aerial)", a: C19, b: orbit(C19, -4), ease: "lin" },
  { from: T.duaP - 0.1, target: "dua puluh tukang bangunan turun dari truk", a: C20, b: dolly(C20, 0.06), ease: "io" },
  { from: T.semua - 0.1, target: "semuanya minta yang paling dingin", a: C21, b: orbit(C21, -8), ease: "io" },
  { from: T.rahasia, target: "rahasianya: penguapan (the mist from above)", a: C22, b: dolly(C22, 0.1), ease: "out" },
  { from: T.air - 0.1, target: "(cut-away: the water takes the heat)", a: C22, b: C22, ease: "io" },
  { from: T.ludes - 0.1, target: "kelapa Gilang ludes", a: C23, b: dolly(C23, 0.06), ease: "io" },
  { from: T.menyodor - 0.25, target: "Gilang hands one to Bang Tigor", a: C24, b: dolly(C24, 0.07), ease: "io" },
  { from: T.q3 - 0.2, target: "Minum dulu, Bang", a: C25, b: dolly(C25, 0.06), ease: "in" },
  { from: T.besok - 0.05, target: "besok paginya (aerial)", a: C26, b: orbit(C26, 2), ease: "lin" },
  { from: T.bang9 - 0.15, target: "Bang Tigor ikut membungkus (tilt to his sack)", a: tiltTo(C27, V(2.3, 1.5, -1.25)), b: tiltTo(C27, V(2.3, 0.9, -0.6)), ease: "io" },
  { from: T.membungkus2 + 0.05, target: "Mas Gilang and his sack again (the hook framing)", a: dolly(HOOK_CAM, -0.05), b: HOOK_CAM, ease: "io" },   // a slow pull-out onto the hook framing: the loop
];
export const outroShots: Shot[] = [{ from: 0, target: "Mas Gilang lays the sack over his coconuts", a: HOOK_CAM }];
export const cutawayAt: [number, number] = [T.air - 0.1, T.ludes - 0.1];   // the cut-away covers the 3D picture
