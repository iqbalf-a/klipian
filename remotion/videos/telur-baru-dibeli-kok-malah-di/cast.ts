/* Telur baru dibeli: the cast, the blocking and the shot list, all pure (no React), on the ricks3 kit (src/ricks3/act.ts, core.ts).
   A kisah nyata (B49): America's Test Kitchen peeled 18 fresh and 18 month-old eggs, then tried five ways to cook them. Nothing here has a name: a test-kitchen cook (a young woman, a bun,
   a teal chef coat, a mustard scarf) and a colleague (a young man, a cap-less headset, a blue vest) who says the saying, as an illustration (B49 5). Every head is white (B46 i).
   Blocking from above (x to the screen right, z to the camera): the steel counter runs x -3.6 .. 3.0 at z 0.2 .. 1.0, top 0.7 m; the people stand behind it at z -0.15.
      egg trays x -2.25 / -1.62   peel board x -1.0   cold pot x -0.2   boiling pot x 0.75   steamer x 1.6   pressure cooker x 2.45   oven x 3.5 (on the floor, z 0.5)
   All times come from the voice (words.json) through `T` below. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member } from "../../src/ricks3/act.ts";
import { V, dolly, frame, orbit, tiltTo, type Cam, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const TOTAL = 93.56, LOOP_AT = 92.86;   // the voice ends at 92.86 s; from there the picture is the first moment again (the loop)

export const KOKI: Person = { skin: "#ffffff", hair: "bun", hairColor: "#2b1f3a", shirt: "#2fa19a", shirt2: "#1f7771", garment: "buttons", pants: "#34405c", shoe: "#f4efe2", build: "slim", scarf: "#e8a91c" };
export const REKAN: Person = { skin: "#ffffff", hair: "fringe", hairColor: "#7a4a1f", hat: "headset", hatColor: "#1f2a44", shirt: "#3a76c4", shirt2: "#285493", garment: "vest", pants: "#5b5b66", shoe: "#d9d2c0", build: "round", headAspect: 1.0 };

export const COUNTER = { x0: -3.6, x1: 3.0, z: 0.6, d: 0.8, top: 0.7 };
export const ST = { tray1: -2.25, tray2: -1.62, board: -1.0, cold: -0.2, boil: 0.75, steam: 1.6, presto: 2.45, oven: 3.5, pad: 0.1, result: 1.3 };   // station x on the counter (result: the little table in front)
export const BOARD_Z = 0.82, POT_Z = 0.55, RESULT_Z = 1.55;

type WW = { w: string; a: number; b: number };
const X = WORDS as WW[];
const wa = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].a; };
const wb = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].b; };
const win = (a: number, b: number): [number, number, string][] => X.filter((w) => w.a >= a - 0.01 && w.a < b).map((w) => [w.a, Math.min(w.b, b), w.w]);   // B97: the text drives the mouth shapes
const accents = (a: number, b: number) => win(a, b).filter((_, i) => i % 2 === 1).map((w) => w[0]);

/** the moments of the story, read from the voice */
export const T = {
  s36: wa("36"), mengupas: wa("mengupas"), seorang: wa("Seorang"), kesal: wa("kesal."), sobek: wa("sobek"), bolong: wa("bolong-bolong."), padahal: wa("Padahal"), mulus: wa("mulus."),
  kata: wa("Kata"), q1: wa("telur", 2), q1e: wb("dikupas."), benar: wa("Benar"), dia1: wa("Dia"), menguji: wa("menguji"),
  teori: wa("Teorinya"), co2: wa("karbon"), makin: wa("Makin"), keluar: wa("keluar"), putihnya: wa("Putihnya"), basa: wa("basa"), protein: wa("proteinnya"), mengikat: wa("mengikat,"), selaput1: wa("selaput"),
  uji: wa("Delapan"), uji2: wa("Delapan", 1), semua: wa("Semua"), dingin: wa("dingin,"), dikupas: wa("dikupas"), air: wa("air"),
  hasil: wa("Telur", 1), banyak: wa("Banyak"), mustahil: wa("mustahil."), pepatah: wa("Pepatah"), menang: wa("menang."),
  tapi: wa("Tapi"), mengernyit: wa("mengernyit."), q2: wa("Telur", 2), q2e: wb("bandel."), berarti: wa("Berarti"), jawab: wa("jawabannya."),
  ganti: wa("ganti"), cara: wa("cara", 1), lima: wa("Lima"), masing: wa("Masing-masing"), sepuluh: wa("sepuluh"), dari: wa("Dari"), dingin2: wa("dingin,", 1), mendidih1: wa("mendidih,"), kukus: wa("kukus,"), presto: wa("presto,"), oven1: wa("oven."),
  dua: wa("Dua"), menang2: wa("menang.", 1), langsung: wa("langsung"), mendidih: wa("mendidih"), uap: wa("uap"), sembilan: wa("Sembilan"), mulus2: wa("mulus.", 1), licin: wa("licin."),
  alasan: wa("Alasannya,"), panas: wa("panas"), keras: wa("mengeraskan"), terluar: wa("terluar"), sebelum: wa("sebelum"), selaput2: wa("selaput", 1), dimasak: wa("Dimasak"), menempel: wa("menempel", 1), dulu: wa("dulu."),
  cara2: wa("Cara"), oven2: wa("oven"), nilai: wa("nilai"), sang: wa("Sang"), catat: wa("mencatatnya."), lalu: wa("Lalu"), berikut: wa("berikutnya."),
};

const members: Member[] = [
  { name: "koki", person: KOKI, at: [-1.0, -0.15], W: 0.5, seed: 3 },
  { name: "rekan", person: REKAN, at: [2.65, -0.15], W: 0.54, seed: 8 },
];

// ---- moving points (hands) ----
const PEEL = (t: number): [number, number, number] => [ST.board + 0.07 * Math.sin(t * 6.4), 0.86 + 0.04 * Math.sin(t * 4.1 + 1), BOARD_Z];
const DROP = (x0: number, x1: number, t0: number, z = POT_Z) => (t: number): [number, number, number] => { const u = Math.min(1, Math.max(0, (t - t0) / 0.5)); return [x0 + (x1 - x0) * u, 1.02 - 0.18 * Math.sin(Math.PI * u), z]; };
const WRITE = (t: number): [number, number, number] => [ST.pad + 0.12 * Math.sin(t * 9), 0.8, 0.82 + 0.0 * t];

const tracks: Record<string, Beat[]> = {
  koki: [
    { t: -2, dur: T.mengupas + 4, operate: { grip: PEEL, lean: () => 20, height: (t) => 1.04 + 0.04 * Math.sin(t * 4.6), bob: (t) => 0.5 + 0.5 * Math.sin(t * 6.4), stance: 0.34 } },
    { t: T.seorang + 0.2, face: "surprise", dur: 1.4 }, { t: T.sobek - 0.2, dur: 3.2, operate: { grip: PEEL, lean: () => 24, height: () => 1.0, stance: 0.34 } },
    { t: T.padahal, stance: "hip", hand: "l" }, { t: T.padahal, stance: "chest", hand: "r" }, { t: T.padahal + 0.2, face: "focus", dur: 2 },
    { t: T.kata - 0.1, attend: "rekan", amt: 0.4 }, { t: T.benar + 0.3, face: "focus", dur: 1.2 }, { t: T.dia1 - 0.1, attend: null }, { t: T.dia1 + 0.1, stance: "chest", hand: "r" }, { t: T.dia1 + 0.1, face: "focus", dur: 2.2 },
    { t: T.uji - 0.4, walk: [-1.9, -0.15], dur: 2.0 }, { t: T.uji + 0.2, point: [ST.tray1, 0.85, 0.55], dur: 1.0, hand: "l", lean: 12, dip: 0.05 }, { t: T.uji2 + 0.2, point: [ST.tray2, 0.85, 0.55], dur: 1.0, hand: "r", lean: 12, dip: 0.05 },
    { t: T.semua + 0.9, walk: [-0.2, -0.15], dur: 1.7 }, { t: T.air - 0.1, dur: 1.3, operate: { grip: DROP(-0.85, ST.cold, T.air - 0.1), lean: () => 14, height: () => 1.02, stance: 0.3 } },
    { t: T.dikupas - 0.2, walk: [-1.0, -0.15], dur: 1.2 }, { t: T.dikupas + 1.2, dur: 4.4, operate: { grip: PEEL, lean: () => 22, height: (t) => 1.03 + 0.05 * Math.sin(t * 5), bob: (t) => 0.5 + 0.5 * Math.sin(t * 6.4), stance: 0.34 } },
    { t: T.banyak, face: "surprise", dur: 1.2 }, { t: T.mustahil - 0.1, hop: 1, dur: 0.6, laugh: false }, { t: T.mustahil + 0.3, face: "surprise", dur: 1.6 },
    { t: T.tapi + 0.4, face: "focus", dur: 2.2 }, { t: T.tapi + 0.4, stance: "hip", hand: "l" }, { t: T.tapi + 0.4, stance: "chest", hand: "r" }, { t: T.mengernyit, attend: "rekan", amt: 0.3 },
    { t: T.q2 - 0.1, face: "talk", dur: 2.0 }, { t: T.q2 - 0.1, talk: win(T.q2, T.q2e + 0.1), accents: accents(T.q2, T.q2e), seed: 4 }, { t: T.berarti, face: "focus", dur: 2.0 },
    { t: T.ganti - 0.1, walk: [0.75, -0.15], dur: 2.3 }, { t: T.cara + 0.1, stance: "chest", hand: "l" },
    { t: T.dari + 0.05, point: [ST.cold, 0.85, POT_Z], dur: 0.9, hand: "l", lean: 18, dip: 0.05 }, { t: T.mendidih1 - 0.2, point: [ST.boil, 0.95, POT_Z], dur: 0.9, hand: "r", lean: 8, dip: 0.04 },
    { t: T.kukus - 0.1, walk: [1.5, -0.15], dur: 0.8 }, { t: T.kukus + 0.55, point: [ST.steam, 1.0, POT_Z], dur: 0.8, hand: "r", lean: 10, dip: 0.04 },
    { t: T.dua - 0.5, walk: [0.75, -0.15], dur: 1.1 }, { t: T.dua + 0.8, dur: 3.2, operate: { grip: DROP(0.1, ST.boil, T.mendidih - 0.35), lean: () => 14, height: () => 1.02, stance: 0.3 } },
    { t: T.sembilan - 0.2, face: "laugh", dur: 2.4 }, { t: T.sembilan - 0.2, attend: [ST.result, 0.6, RESULT_Z], amt: 0.5 },
    { t: T.alasan - 0.3, attend: null }, { t: T.alasan, stance: "listen", hand: "r" }, { t: T.alasan, stance: "hip", hand: "l" },
    { t: T.cara2 - 0.4, walk: [0.1, -0.15], dur: 1.8 }, { t: T.sang, dur: 1.9, operate: { grip: WRITE, lean: () => 24, height: () => 1.0, stance: 0.34 } },
    { t: T.lalu - 0.1, walk: [-1.0, -0.15], dur: 1.3 }, { t: T.lalu + 1.3, dur: 4, operate: { grip: PEEL, lean: () => 20, height: (t) => 1.04 + 0.04 * Math.sin(t * 4.6), bob: (t) => 0.5 + 0.5 * Math.sin(t * 6.4), stance: 0.34 } },
  ],
  rekan: [
    { t: 0, attend: "koki", amt: 0.4 }, { t: 0, stance: "chest", hand: "l" }, { t: T.seorang + 0.5, face: "laugh", dur: 1.0 },
    { t: T.kata - 0.3, attend: "koki", amt: 0.8 }, { t: T.kata - 0.1, stance: "hip", hand: "l" },
    { t: T.q1 - 0.15, face: "talk", dur: 1.8 }, { t: T.q1 - 0.1, talk: win(T.q1, T.q1e + 0.1), accents: accents(T.q1, T.q1e), beats: [T.q1 + 0.5, T.q1 + 1.2], seed: 9 },
    { t: T.benar, point: [1.6, 1.7, -2.1], dur: 1.6, hand: "r", lean: 10, dip: 0.04 },
    { t: T.pepatah + 0.1, face: "laugh", dur: 1.0 }, { t: T.tapi + 1.5, face: "surprise", dur: 1.4 },
    { t: T.lima + 0.1, point: [ST.cold, 0.9, POT_Z], dur: 0.8, hand: "l", lean: 6, dip: 0.04 },
    { t: T.presto - 0.1, point: [ST.presto, 1.0, POT_Z], dur: 0.9, hand: "l", lean: 10, dip: 0.04 }, { t: T.oven1 - 0.4, walk: [3.05, -0.15], dur: 0.7 }, { t: T.oven1 - 0.2, point: [ST.oven, 1.0, 0.5], dur: 0.9, hand: "r", lean: 12, dip: 0.04 },
    { t: T.menang2 - 0.3, face: "surprise", dur: 1.6 }, { t: T.sembilan, hop: 2, dur: 1.2, laugh: true }, { t: T.alasan, stance: "listen", hand: "r" }, { t: T.cara2 - 0.3, face: "focus", dur: 2 },
  ],
};
export const cast = makeCast(members, tracks);

// ---------- the shot list: written from the target list of the voice (B86): one shot per thing the voice names, the size by what it is -------------------------------------------
const cam = (x: number, y: number, z: number, lx = x, ly = 1.0, lz = 0.3): Cam => ({ pos: V(x, y, z), look: V(lx, ly, lz) });
const KOKI_AT = { pos: V(-1.0, 0, -0.15), h: 1.7 }, REKAN_AT = { pos: V(2.65, 0, -0.15), h: 1.7 }, PAD_AT = { pos: V(0.1, 0, -0.15), h: 1.7 };
const TRAYS = { pos: V(-1.94, 0.72, 0.6), h: 0.3 }, TRAY1 = { pos: V(-2.25, 0.72, 0.6), h: 0.25 }, TRAY2 = { pos: V(-1.62, 0.72, 0.6), h: 0.25 }, BOARD = { pos: V(-1.0, 0.72, 0.82), h: 0.15 };
const COLD = { pos: V(-0.2, 0.72, 0.55), h: 0.3 }, BOIL = { pos: V(0.75, 0.72, 0.55), h: 0.3 }, STEAM = { pos: V(1.6, 0.72, 0.55), h: 0.5 }, PRES = { pos: V(2.45, 0.72, 0.55), h: 0.34 }, OVEN = { pos: V(3.5, 0, 0.5), h: 0.95 };
const WALL = { pos: V(1.6, 1.4, -2.0), h: 0.9 }, SCORE = { pos: V(-1.2, 1.5, -2.0), h: 0.9 }, RESULT = { pos: V(1.3, 0.62, 1.55), h: 0.15 }, COUNTER_WIDE = { pos: V(0, 0, 0.3), h: 1.7 }, LINE_TOP = { pos: V(0.4, 0.72, 0.6), h: 0.3 };
export const HOOK_CAM = cam(-1.2, 1.1, 4.9, -1.2, 0.95, 0.3);

const C0b = cam(-1.2, 1.08, 4.65, -1.2, 0.95, 0.3);
const C1 = frame(TRAYS, "insert", "high", { w: 1.5 });
const C2 = frame(KOKI_AT, "close", "eye", { side: 12 });
const C3 = frame(KOKI_AT, "medium", "eye", { side: -12 });
const C4 = frame(BOARD, "insert", "top", { w: 0.7 });
const C5 = frame(KOKI_AT, "close", "low", { side: 8 });
const C6 = frame(REKAN_AT, "medium", "eye", { side: -10 });
const C7 = frame(WALL, "insert", "eye", { w: 2.2 });
const C8 = frame(KOKI_AT, "close", "eye", { side: 14 });
const C9 = cam(0, 1.3, 7, 0, 1);
const C10 = frame(TRAY1, "insert", "high", { w: 0.7 });
const C11 = frame(TRAY2, "insert", "high", { w: 0.7, side: 20 });
const C12 = frame(COUNTER_WIDE, "wide", "threeq", { side: -18 });
const C13 = frame(COLD, "insert", "high", { w: 0.7 });
const C14 = frame(KOKI_AT, "medium", "low", { side: 15 });
const C15 = frame(BOARD, "insert", "high", { w: 0.9, side: -15 });
const C16 = frame(KOKI_AT, "close", "eye", { side: -10 });
const C17 = frame(REKAN_AT, "medium", "threeq", { side: 22 });
const C18 = frame(KOKI_AT, "close", "eye", { side: 6 });
const C19 = frame(KOKI_AT, "medium", "eye", { side: -16 });
const C20 = frame(WALL, "insert", "eye", { w: 2.2, side: 12 });
const C21 = frame(COUNTER_WIDE, "aerial", "high", { side: 12 });
const C22 = frame(LINE_TOP, "insert", "top", { w: 6.2 });
const C23 = frame(COLD, "medium", "eye", { side: -10 });
const C24 = frame(BOIL, "insert", "high", { w: 0.7 });
const C25 = frame(STEAM, "medium", "eye", { side: 10 });
const C26 = frame(PRES, "insert", "eye", { w: 0.8, side: -12 });
const C27 = frame(OVEN, "medium", "eye", { side: 14 });
const C28 = frame(COUNTER_WIDE, "wide", "eye", { side: 10 });
const C29 = frame(BOIL, "insert", "eye", { w: 0.9 });
const C30 = frame(STEAM, "medium", "eye", { side: 8 });
const C31 = frame(RESULT, "insert", "top", { w: 1.1 });
const C32 = frame(RESULT, "close", "eye", { w: 0.5 });
const C33 = cam(0, 1.3, 7, 0, 1);
const C34 = frame(SCORE, "insert", "eye", { w: 1.8 });
const C35 = frame(PAD_AT, "medium", "low", { side: -14 });
const C36 = cam(-1.4, 1.25, 5.8, -1.2, 0.98, 0.3);

export const shots: Shot[] = [
  { from: 0, target: "koki peels", a: HOOK_CAM, b: C0b, ease: "io" },                                                              // the hook: a cook peels, the trays at her side
  { from: T.s36 - 0.3, target: "36 eggs, two trays", a: C1, b: dolly(C1, 0.08), ease: "io" },
  { from: T.mengupas - 0.1, target: "mengupas", a: C2, b: dolly(C2, 0.07), ease: "out" },
  { from: T.seorang, target: "juru masak kesal", a: C3, b: dolly(C3, 0.06), ease: "io" },
  { from: T.sobek - 0.1, target: "putih sobek, bolong", a: C4, b: dolly(C4, 0.06), ease: "lin" },
  { from: T.padahal - 0.05, target: "telur hiasan mulus", a: C5, b: dolly(C5, 0.06), ease: "io" },
  { from: T.kata - 0.3, target: "kata pepatah (rekan)", a: C6, b: dolly(C6, 0.07), ease: "io" },
  { from: T.benar - 0.1, target: "papan: pepatah", a: C7, b: dolly(C7, 0.06), ease: "io" },
  { from: T.dia1 - 0.05, target: "dia menguji sendiri", a: C8, b: dolly(C8, 0.08), ease: "io" },
  { from: T.teori - 0.05, target: "(cut-away: telur dibelah)", a: C9, b: C9, ease: "io" },
  { from: T.uji - 0.1, target: "18 segar (tray 1)", a: C10, b: dolly(C10, 0.07), ease: "io" },
  { from: T.uji2 - 0.1, target: "18 sebulan (tray 2)", a: C11, b: dolly(C11, 0.07), ease: "io" },
  { from: T.semua - 0.05, target: "semua direbus sama", a: C12, b: dolly(C12, 0.05), ease: "lin" },
  { from: T.air - 0.4, target: "air dingin (panci)", a: C13, b: dolly(C13, 0.08), ease: "io" },
  { from: T.dikupas - 0.1, target: "dikupas satu per satu", a: C14, b: dolly(C14, 0.06), ease: "io" },
  { from: T.banyak - 0.05, target: "banyak susah dikupas", a: C15, b: dolly(C15, 0.07), ease: "io" },
  { from: T.mustahil - 0.3, target: "mustahil (reaksi)", a: C16, b: dolly(C16, 0.07), ease: "out" },
  { from: T.pepatah - 0.1, target: "pepatah menang (rekan)", a: C17, b: dolly(C17, 0.06), ease: "io" },
  { from: T.tapi - 0.05, target: "tapi: mengernyit", a: C18, b: dolly(C18, 0.09), ease: "io" },
  { from: T.q2 - 0.4, target: "telur lama juga bandel", a: C19, b: dolly(C19, 0.07), ease: "io" },
  { from: T.berarti - 0.1, target: "umur telur bukan jawabannya", a: C20, b: dolly(C20, 0.07), ease: "io" },
  { from: T.ganti - 0.2, target: "ganti arah: lima stasiun (udara)", a: C21, b: orbit(C21, -10), ease: "io" },
  { from: T.lima - 0.1, target: "lima cara, sepuluh telur (atas)", a: C22, b: dolly(C22, 0.05), ease: "lin" },
  { from: T.dari - 0.1, target: "dari air dingin", a: C23, b: dolly(C23, 0.05), ease: "io" },
  { from: T.mendidih1 - 0.3, target: "air sudah mendidih", a: C24, b: dolly(C24, 0.07), ease: "io" },
  { from: T.kukus - 0.2, target: "kukus", a: C25, b: dolly(C25, 0.05), ease: "io" },
  { from: T.presto - 0.2, target: "panci presto", a: C26, b: dolly(C26, 0.07), ease: "io" },
  { from: T.oven1 - 0.4, target: "oven", a: C27, b: dolly(C27, 0.05), ease: "io" },
  { from: T.dua - 0.05, target: "dua cara menang", a: C28, b: dolly(C28, 0.05), ease: "lin" },
  { from: T.langsung - 0.5, target: "telur langsung ke air mendidih", a: C29, b: tiltTo(C29, V(0.75, 0.95, 0.55)), ease: "out" },
  { from: T.uap - 0.1, target: "uap panas", a: C30, b: dolly(C30, 0.06), ease: "io" },
  { from: T.sembilan - 0.1, target: "9 dari 10 mulus (atas)", a: C31, b: dolly(C31, 0.06), ease: "io" },
  { from: T.licin - 0.5, target: "putihnya licin", a: C32, b: dolly(C32, 0.06), ease: "io" },
  { from: T.alasan - 0.05, target: "(cut-away: panas mendadak)", a: C33, b: C33, ease: "io" },
  { from: T.cara2 - 0.05, target: "nilai C (papan nilai)", a: C34, b: dolly(C34, 0.05), ease: "io" },
  { from: T.sang - 0.05, target: "mencatatnya", a: C35, b: dolly(C35, 0.06), ease: "io" },
  { from: T.lalu - 0.1, target: "telur berikutnya (loop)", a: C36, b: HOOK_CAM, ease: "io" },                                          // slow PULL-OUT onto the hook framing: the loop
];
export const outroShots: Shot[] = [{ from: 0, target: "koki peels", a: HOOK_CAM }];
export const cutawayAt = [[T.teori - 0.05, T.uji - 0.1], [T.alasan - 0.05, T.cara2 - 0.05]] as const;   // the cut-aways cover the 3D picture
