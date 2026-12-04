/* Juragan kos dan sendok logam: the cast, the blocking and the shot list, all pure (no React), on the ricks3 kit (src/ricks3/act.ts, core.ts).
   A dongeng (B47): Bang Haikal, a young landlord, drops a metal spoon in every over-salted soup; Arya, a chemistry student, laughs at it; the trick is that he pours the kettle in
   while everyone watches the spoon. Every person was written new for this topic (B89), all male (ian 2026-12-02), all heads white (B46 i), the ricks face (B90).
   Blocking from above (x to the screen right, z to the camera):
      kitchen island x -3.6 .. -0.5, z -1.2 .. -0.6, top 0.85: the spoon holder x -3.0, the soup pot on the left burner x -2.45, the kettle on the right burner x -1.85, the salt jar x -1.35, the spoon rest x -1.1
      the cook stands behind it: S1 (-2.45, -1.5) at the pot, S2 (-1.5, -1.5) beside the kettle
      the long dining table x 0.6 .. 4.4, z -0.9 .. -0.2, top 0.74: five tenants behind it at z -1.25, Arya at its end (0.3, -1.1); the doors of the rooms on the back wall at z -2.4
   All times come from the voice (words.json) through `T` below. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt } from "../../src/ricks3/act.ts";
import { V, dolly, frame, orbit, tiltTo, type Cam, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const TOTAL = 62.4, LOOP_AT = 61.7;   // the voice ends at 61.70 s; from there the picture is the first moment again (the loop)

// ---------- the people (all new for this video) --------------------------------------------------------------------------------------
export const HAIKAL: Person = { skin: "#ffffff", hair: "long", hairColor: "#3b2414", hat: "chef", hatColor: "#fff3d6", shirt: "#b8325a", shirt2: "#86203f", garment: "apron", pants: "#2c3e66", shoe: "#f2a23a", build: "round", mustache: true, rag: "#fff3d6", headAspect: 0.9, face: "ricks" };
export const ARYA: Person = { skin: "#ffffff", hair: "sapuan", hairColor: "#1b1a2c", shirt: "#2f5fd8", shirt2: "#2147a8", garment: "jacket", pants: "#e8dcc0", shoe: "#1f1f2c", build: "slim", backpack: "#f2d24a", headAspect: 0.86, face: "ricks" };
export const OZAN: Person = { skin: "#ffffff", hair: "keriting", hairColor: "#5a3418", hat: "cap", hatColor: "#2f9b4a", shirt: "#3fc26a", shirt2: "#2a944e", garment: "uniform", pants: "#2b2d3c", shoe: "#e0392b", build: "round", headAspect: 0.92, face: "ricks" };
export const RENDI: Person = { skin: "#ffffff", hair: "jambul", hairColor: "#2a1c30", shirt: "#ff7ab0", shirt2: "#d9558c", garment: "buttons", pants: "#3a5fb0", shoe: "#fff3d6", build: "slim", headAspect: 0.88, face: "ricks" };
export const FIKRI: Person = { skin: "#ffffff", hair: "bald", hairColor: "#2b1f1a", hat: "beanie", hatColor: "#e0392b", shirt: "#f4efe6", shirt2: "#cfc6b4", garment: "vest", pants: "#6a4bb0", shoe: "#3cc4b0", build: "normal", scarf: "#2f7fd8", headAspect: 0.9, face: "ricks" };
export const BAYU: Person = { skin: "#ffffff", hair: "acak", hairColor: "#8a5a2b", hat: "headset", hatColor: "#2b2d3c", shirt: "#ff9a2e", shirt2: "#d9761a", garment: "jacket", pants: "#2f6b57", shoe: "#f4efe2", build: "round", headAspect: 0.84, face: "ricks" };
export const GALIH: Person = { skin: "#ffffff", hair: "undercut", hairColor: "#c46a2a", hat: "ranger", hatColor: "#7a5a3a", shirt: "#5ed1e0", shirt2: "#38a9b8", garment: "buttons", pants: "#8a3b2a", shoe: "#2b2d3c", build: "slim", patch: "#ffd447", headAspect: 0.9, face: "ricks" };

// ---------- the places ---------------------------------------------------------------------------------------------------------------
export const TOP = 0.85, TABLE_TOP = 0.74;
export const ISLAND = { x0: -3.6, x1: -0.5, z: -0.9, d: 0.6 };
export const POT: Pt = [-2.45, TOP + 0.04, -0.9], KETTLE: Pt = [-1.85, TOP + 0.04, -0.9], HOLDER: Pt = [-3.0, TOP, -0.85], SALT: Pt = [-1.35, TOP, -0.78];
export const SOUP_Y = POT[1] + 0.2;                         // the soup surface in the pot
export const ARYA_HIDE: [number, number] = [-1.9, -1.5];
export const S1: [number, number] = [-2.45, -1.5], S2: [number, number] = [-1.5, -1.5], ARYA_T: [number, number] = [0.3, -1.1], HAIKAL_T: [number, number] = [0.3, -1.45];
export const TABLE = { x0: 0.6, x1: 4.4, z: -0.55, d: 0.7 };
export const SEATS = [1.0, 1.7, 2.4, 3.1, 3.8];             // the five tenants behind the table (Rendi, Ozan, Fikri, Bayu, Galih)
export const BOWL_Z = -0.75;

type WW = { w: string; a: number; b: number };
const X = WORDS as WW[];
const wa = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].a; };
const wb = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].b; };
const win = (a: number, b: number): [number, number, string][] => X.filter((w) => w.a >= a - 0.01 && w.a < b).map((w) => [w.a, Math.min(w.b, b), w.w]);   // B97: the text drives the mouth shapes
const accents = (a: number, b: number) => win(a, b).filter((_, i) => i % 2 === 1).map((w) => w[0]);

/** the moments of the story, read from the voice */
export const T = {
  haikal: wa("Haikal,"), satu: wa("satu"), sendok1: wa("sendok"), dan: wa("Dan"), beres: wa("beres."),
  tiap: wa("Tiap"), enam: wa("enam"), makan: wa("makan"), panci: wa("panci"), sup: wa("Sup"), asalShot: wa("asal") - 0.1, protes: wa("protes"),
  laugh: 12.84, arya: wa("Arya,"), q1: wa("Logam"), q1e: wb("Bang!"), bang2: wa("Bang", 1), senyum: wa("senyum,"), ngaduk: wa("ngaduk"), tiga: wa("tiga"), menit: wb("menit."),
  arya2: wa("Arya"), nyembunyi: wa("nyembunyiin"), besok: wa("Besoknya,"), baru: wa("baru"), ozan: wa("Ozan"), q2: wa("Enak"), q2e: wb("Bang!", 1), aneh: wa("cuma", 2), teko: wa("Teko"), kosong: wa("selalu"),
  minggu: wa("Minggu"), garam: wa("Garamnya"), dua: wa("dua"), dia: wa("Dia"), lima: wa("lima"), sekaligus: wb("sekaligus."), q3: wa("Lima"), q3e: wb("asin?"),
  balik: wa("Sendoknya"), selagi: wa("Selagi"), sendokK: wa("sendok,"), nuang: wa("nuang"), pancie: wb("panci."),
  fakta: wa("Garam"), larut: wa("larut"), sendok3: wa("sendok", 3), kentang: wa("kentang"), keluar: wa("keluar."), narikStamp: wa("narik"), tambah: wa("tambah"), suapan: wa("suapan"), kurang: wa("berkurang."),
  depan: wa("Minggu", 1), arya3: wa("Arya", 2), satu2: wa("satu", 2), keras: wa("keras-keras,"), diam: wa("diam-diam"), nuang2: wa("nuang", 1), teko2: wb("teko."), kedip: wa("ngedipin"),
};

// ---------- moving points (hands and the props in them), shared with world.tsx -----------------------------------------------------------
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const sm = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const mix = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** a hand stirring the pot (the spoon's top end) */
export const STIR = (t: number): Pt => [POT[0] + 0.07 * Math.sin(t * 5.2), 1.3 + 0.03 * Math.sin(t * 10.4), POT[2] + 0.05 * Math.cos(t * 5.2)];
/** the hook: the hand lifts the spoon over the pot and lets go on "satu" */
export const LIFT = (t: number): Pt => mix(STIR(T.satu - 0.45), [POT[0], 1.45, POT[2]], sm((t - (T.satu - 0.45)) / 0.35));
/** the kettle's handle while it pours into the pot from t0 (out 0.5 s, tilt, hold, back by t0 + 1.9) */
export const KETTLE_HOME: Pt = [KETTLE[0] + 0.15, KETTLE[1] + 0.22, KETTLE[2]];
export const POUR_AT: Pt = [POT[0] + 0.42, 1.38, POT[2]];
export const pourU = (t: number, t0: number) => sm((t - t0) / 0.5) * (1 - sm((t - (t0 + 1.4)) / 0.5));
export const KPOUR = (t0: number) => (t: number): Pt => mix(KETTLE_HOME, POUR_AT, pourU(t, t0));
/** the salt jar shaken over the pot */
export const SALT_HOME: Pt = [SALT[0], SALT[1] + 0.08, SALT[2]];   // the jar's middle: the hand holds it there and the jar tilts about it (B103)
export const saltU = (t: number) => sm((t - (T.garam - 0.2)) / 0.45) * (1 - sm((t - (T.dia - 0.3)) / 0.4));
export const SHAKE = (t: number): Pt => { const p = mix(SALT_HOME, [POT[0] + 0.12, 1.42, POT[2]], saltU(t)); return [p[0], p[1] + 0.04 * Math.sin(t * 18) * saltU(t), p[2]]; };
/** the fistful of five spoons: out of the holder, over the pot, dropped on "lima" */
export const FIST = (t: number): Pt => mix([HOLDER[0], HOLDER[1] + 0.22, HOLDER[2]], [POT[0] - 0.05, 1.5, POT[2]], sm((t - (T.dia - 0.05)) / 0.4));
/** Haikal's spoon held up high for everyone to see, then plunked in on "sendok," */
export const SHOW = (t: number): Pt => { const up: Pt = [S2[0] + 0.05, 2.05 + 0.04 * Math.sin(t * 7), -1.15], over: Pt = [POT[0] + 0.25, 1.45, POT[2]]; return mix(up, over, sm((t - (T.sendokK - 0.15)) / 0.4)); };
/** Arya's spoon thrown in with a big arm on "keras-keras" (from up high, down into the pot) */
export const SLAM = (t: number): Pt => mix([S2[0] - 0.25, 2.1, -1.2], [POT[0] + 0.15, 1.42, POT[2]], sm((t - (T.satu2 - 0.1)) / 0.35));
/** Arya hides the first spoon: from the spoon rest into his jacket */
export const HIDE = (t: number): Pt => mix([POT[0] + 0.1 * Math.cos(0.4), SOUP_Y + 0.17, POT[2] + 0.08 * Math.sin(0.4)], [ARYA_HIDE[0] + 0.12, 1.15, -1.3], sm((t - (T.nyembunyi + 0.1)) / 0.5));
/** Ozan tastes from his bowl */
export const SIP = (t: number): Pt => { const u = 0.5 - 0.5 * Math.cos(clamp((t - T.ozan) / 0.9) * Math.PI); return mix([SEATS[1], TABLE_TOP + 0.08, BOWL_Z], [SEATS[1] + 0.08, 1.42, -1.1], u); };
/** a tenant eating: the spoon goes bowl to mouth and back */
export const EAT = (x: number, ph: number) => (t: number): Pt => { const u = 0.5 - 0.5 * Math.cos(t * 3.4 + ph); return mix([x, TABLE_TOP + 0.07, BOWL_Z], [x + 0.06, 1.38, -1.12], u); };

const members: Member[] = [
  { name: "haikal", person: HAIKAL, at: S1, W: 0.54, seed: 5 },
  { name: "arya", person: ARYA, at: S2, W: 0.5, seed: 11 },
  { name: "rendi", person: RENDI, at: [SEATS[0], -1.25], W: 0.48, seed: 2 },
  { name: "ozan", person: OZAN, at: [SEATS[1], -1.25], W: 0.52, seed: 7 },
  { name: "fikri", person: FIKRI, at: [SEATS[2], -1.25], W: 0.5, seed: 13 },
  { name: "bayu", person: BAYU, at: [SEATS[3], -1.25], W: 0.52, seed: 17 },
  { name: "galih", person: GALIH, at: [SEATS[4], -1.25], W: 0.48, seed: 19 },
];

const stirOp = (t0: number, dur: number): Beat => ({ t: t0, dur, operate: { grip: STIR, lean: () => 14, height: () => 1.03, bob: (t) => 0.5 + 0.5 * Math.sin(t * 5.2), stance: 0.3 } });
const eatOp = (x: number, ph: number, t0: number, dur: number): Beat => ({ t: t0, dur, operate: { grip: EAT(x, ph), lean: () => 10, height: () => 1.04, bob: (t) => 0.5 + 0.5 * Math.sin(t * 3.4 + ph), stance: 0.3 } });

const tracks: Record<string, Beat[]> = {
  haikal: [
    stirOp(-1, T.satu - 0.45 + 1),
    { t: T.satu - 0.45, dur: 0.75, operate: { grip: LIFT, lean: () => 10, height: () => 1.05, stance: 0.3 } },
    { t: T.satu + 0.35, stance: "hip", hand: "l" }, { t: T.satu + 0.35, stance: "chest", hand: "r" }, { t: T.dan - 0.1, face: "laugh", dur: 1.0 },
    stirOp(T.tiap + 0.3, 4.6),
    { t: T.laugh + 0.2, attend: "arya", amt: 0.5 }, { t: T.q1, face: "focus", dur: 1.4 },
    { t: T.senyum - 0.2, face: "laugh", dur: 0.6 }, stirOp(T.ngaduk - 0.2, 1.0),
    { t: T.nyembunyi, attend: [SEATS[2], 1.2, -1.25], amt: 0.6 },
    { t: T.besok + 0.3, attend: null }, { t: T.baru, face: "laugh", dur: 0.9 }, stirOp(T.baru + 0.3, 2.2),
    { t: T.q2 + 0.3, attend: "ozan", amt: 0.5 }, { t: T.q2 + 0.5, stance: "hip", hand: "l" },
    { t: T.aneh - 0.4, walk: HAIKAL_T, dur: 2.9 }, { t: T.teko + 1.2, attend: "arya", amt: 0.4 }, { t: T.teko + 1.2, stance: "chest", hand: "r" },
    { t: T.q3 + 0.4, face: "laugh", dur: 0.7 },
    { t: T.sekaligus + 0.1, walk: S2, dur: 2.0 },
    { t: T.balik - 0.3, dur: T.sendokK - T.balik + 0.75, operate: { grip: SHOW, lean: () => -6, height: () => 1.06, stance: 0.2 } },
    { t: T.balik + 0.2, face: "laugh", dur: 1.2 },
    { t: T.nuang - 0.55, dur: 2.2, operate: { grip: KPOUR(T.nuang - 0.5), lean: () => 16, height: () => 1.02, stance: 0.3 } }, { t: T.nuang, face: "focus", dur: 1.4 },
    { t: T.larut, walk: S1, dur: 1.2 },
    stirOp(T.depan - 0.3, 1.5), { t: T.arya3, attend: "arya", amt: 0.5 }, { t: T.keras, face: "surprise", dur: 0.8 }, { t: T.kedip - 0.05, face: "laugh", dur: 1.3 },
  ],
  arya: [
    { t: 0, attend: "haikal", amt: 0.5 }, { t: 0, stance: "hip", hand: "l" }, { t: 0, stance: "chest", hand: "r" }, { t: T.satu, face: "focus", dur: 1.6 },
    { t: T.tiap + 0.1, walk: ARYA_T, dur: 1.8 }, { t: T.sup - 0.1, attend: null }, eatOp(ARYA_T[0] + 0.35, 1.1, T.sup, 2.3),
    { t: T.laugh, hop: 2, dur: 0.9, laugh: true }, { t: T.arya, face: "laugh", dur: 1.4 },
    { t: T.q1 - 0.15, point: [POT[0], 1.2, POT[2]], dur: 1.4, hand: "r", lean: 14, dip: 0.05 }, { t: T.q1 - 0.1, face: "talk", dur: T.q1e - T.q1 + 0.2 },
    { t: T.q1 - 0.1, talk: win(T.q1, T.q1e + 0.05), accents: accents(T.q1, T.q1e), seed: 6 },
    { t: T.tiga - 0.62, walk: ARYA_HIDE, dur: 2.1 },
    { t: T.nyembunyi, dur: 1.0, operate: { grip: HIDE, lean: () => 10, height: () => 1.04, stance: 0.3 } }, { t: T.nyembunyi + 0.6, face: "laugh", dur: 0.8 },
    { t: T.besok + 0.4, stance: "hip", hand: "r" }, { t: T.baru, face: "surprise", dur: 1.2 }, { t: T.baru, attend: [POT[0], 1.1, POT[2]], amt: 0.6 },
    { t: T.aneh, face: "focus", dur: 1.4 }, { t: T.teko - 0.05, point: [KETTLE[0], 1.05, KETTLE[2]], dur: 1.4, hand: "l", lean: 16, dip: 0.06 },
    { t: T.kosong + 0.3, face: "surprise", dur: 1.0 },
    { t: T.kosong + 0.6, walk: S1, dur: 1.0 }, { t: T.minggu - 0.1, attend: null }, stirOp(T.minggu, 1.6),
    { t: T.garam - 0.25, dur: T.dia - T.garam + 0.2, operate: { grip: SHAKE, lean: () => 12, height: () => 1.03, stance: 0.3 } }, { t: T.dua, face: "surprise", dur: 0.8 },
    { t: T.dia - 0.1, dur: 1.4, operate: { grip: FIST, lean: () => 12, height: () => 1.04, stance: 0.3 } }, { t: T.lima, face: "focus", dur: 1.0 },
    { t: T.q3 - 0.15, face: "talk", dur: T.q3e - T.q3 + 0.15 }, { t: T.q3 - 0.15, talk: win(T.q3, T.q3e + 0.05), accents: accents(T.q3, T.q3e), seed: 3 },
    { t: T.q3 - 0.1, stance: "listen", hand: "l" }, { t: T.q3 - 0.1, stance: "hip", hand: "r" }, { t: T.q3e, face: "surprise", dur: 1.0 },
    { t: T.balik + 0.2, attend: (t) => SHOW(t), amt: 0.6 }, { t: T.balik + 0.4, face: "surprise", dur: 1.6 }, { t: T.nuang, glance: [POT[0], 1.2, POT[2]], dur: 1.2 },
    { t: T.fakta + 0.4, walk: S2, dur: 1.1 }, { t: T.tambah, attend: "haikal", amt: 0.4 },
    { t: T.arya3 - 0.1, dur: 1.0, operate: { grip: SLAM, lean: () => 8, height: () => 1.02, stance: 0.35 } }, { t: T.keras, face: "laugh", dur: 0.8 },
    { t: T.diam - 0.45, dur: 2.2, operate: { grip: KPOUR(T.diam - 0.4), lean: () => 14, height: () => 1.02, stance: 0.3 } }, { t: T.diam, face: "focus", dur: 1.0 },
  ],
  rendi: [eatOp(SEATS[0], 0, T.makan - 0.2, 3.2), { t: T.laugh, face: "laugh", dur: 1.0 }, { t: T.laugh + 0.3, attend: "arya", amt: 0.5 }, { t: T.q3e, face: "surprise", dur: 1.2 }, { t: T.balik + 0.3, attend: (t) => SHOW(t), amt: 0.5 }, { t: T.selagi, face: "surprise", dur: 1.4 }],
  ozan: [
    eatOp(SEATS[1], 1.6, T.makan, 2.6), { t: T.laugh + 0.1, attend: "arya", amt: 0.4 },
    { t: T.ozan - 0.1, dur: 1.4, operate: { grip: SIP, lean: () => 8, height: () => 1.04, stance: 0.3 } },
    { t: T.q2 - 0.1, hop: 1, dur: 0.6, laugh: false }, { t: T.q2 - 0.1, face: "talk", dur: T.q2e - T.q2 + 0.2 }, { t: T.q2 - 0.1, talk: win(T.q2, T.q2e + 0.05), accents: accents(T.q2, T.q2e), seed: 8 },
    { t: T.q2 + 0.1, point: [HAIKAL_T[0] - 3.0, 1.4, -1.3], dur: 0.9, hand: "r", lean: 8, dip: 0.04 }, { t: T.q2e + 0.1, face: "laugh", dur: 0.8 },
    { t: T.q3e, face: "surprise", dur: 1.2 }, { t: T.balik + 0.25, attend: (t) => SHOW(t), amt: 0.6 }, { t: T.selagi + 0.1, face: "surprise", dur: 1.3 },
  ],
  fikri: [eatOp(SEATS[2], 2.4, T.makan + 0.1, 3.0), { t: T.protes, face: "focus", dur: 0.9 }, { t: T.q3e - 0.1, face: "surprise", dur: 1.2 }, { t: T.q3e, stance: "chest", hand: "l" }, { t: T.balik + 0.2, attend: (t) => SHOW(t), amt: 0.5 }, { t: T.selagi + 0.2, face: "surprise", dur: 1.3 }],
  bayu: [eatOp(SEATS[3], 0.7, T.makan - 0.1, 3.4), { t: T.laugh + 0.1, hop: 1, dur: 0.6, laugh: true }, { t: T.q3e + 0.05, face: "surprise", dur: 1.1 }, { t: T.balik + 0.3, attend: (t) => SHOW(t), amt: 0.5 }, { t: T.selagi, face: "surprise", dur: 1.4 }],
  galih: [eatOp(SEATS[4], 3.0, T.makan + 0.2, 2.8), { t: T.laugh + 0.2, face: "laugh", dur: 0.9 }, { t: T.q3e, face: "surprise", dur: 1.2 }, { t: T.balik + 0.35, attend: (t) => SHOW(t), amt: 0.5 }, { t: T.selagi + 0.1, face: "surprise", dur: 1.4 }],
};
export const cast = makeCast(members, tracks);

// ---------- the shot list: written from the target list of the voice (B86): one shot per thing the voice names, the size by what it is ------------------------------------------
const cam = (x: number, y: number, z: number, lx = x, ly = 1.0, lz = -0.9): Cam => ({ pos: V(x, y, z), look: V(lx, ly, lz) });
const STOVE2 = { pos: V(-2.0, 0, -1.5), h: 1.7 }, HAIKAL_S1 = { pos: V(-2.45, 0, -1.5), h: 1.7 }, ARYA_S2 = { pos: V(-1.5, 0, -1.5), h: 1.7 }, ARYA_END = { pos: V(0.3, 0, -1.1), h: 1.7 };
const HAIKAL_S2 = { pos: V(-1.5, 0, -1.5), h: 1.7 }, OZAN_AT = { pos: V(1.7, 0, -1.25), h: 1.7 }, PAIR = { pos: V(2.75, 0, -1.25), h: 1.7 }, ARYA_S1 = { pos: V(-2.45, 0, -1.5), h: 1.7 };
const ARYA_MID = { pos: V(-1.9, 0, -1.5), h: 1.7 };
const POT_AT = { pos: V(-2.45, 0.89, -0.9), h: 0.3 }, KETTLE_AT = { pos: V(-1.85, 0.89, -0.9), h: 0.3 }, SALT_AT = { pos: V(-2.0, 0.85, -0.9), h: 0.55 };
const TABLE_AT = { pos: V(2.3, 0, -0.9), h: 1.7 }, ROOM_AT = { pos: V(0.2, 0, -1.2), h: 1.7 };
export const HOOK_CAM = frame(STOVE2, "close", "eye", { side: 8, w: 1.75 });

const C1 = frame(POT_AT, "insert", "high", { w: 0.7 });                     // the spoon drops in
const C2 = frame(HAIKAL_S1, "close", "eye", { side: 10 });                   // supnya beres
const C3 = frame(TABLE_AT, "aerial", "high", { side: -14 });                 // enam anak kos, one table
const C4 = frame(POT_AT, "insert", "top", { w: 0.6 });                       // the same pot, from straight above
const C5 = frame(TABLE_AT, "wide", "threeq", { side: -24 });                 // sup gratis: the bowls
const C6 = frame(PAIR, "medium", "eye", { side: 10 });                       // asal nggak protes
const C7 = frame(ARYA_END, "close", "eye", { side: -12 });                   // Arya ngakak
const C8 = frame(ARYA_END, "medium", "threeq", { side: -30 });              // Arya points at the pot: the quote
const C9 = frame(HAIKAL_S1, "close", "eye", { side: 28 });                    // Bang Haikal cuma senyum
const C10 = frame(POT_AT, "insert", "high", { w: 0.7, side: 18 });           // ngaduk tiga menit
const C11 = frame(ARYA_MID, "medium", "eye", { side: 14 });                   // Arya hides the spoon
const C12 = frame(ROOM_AT, "wide", "high", { side: 6 });                      // besoknya: the whole room in the morning
const C13 = frame(POT_AT, "insert", "high", { w: 0.7, side: -14 });          // a new spoon in the pot
const C14 = frame(OZAN_AT, "close", "eye", { side: -8 });                    // Ozan tastes, "Enak lagi, Bang!"
const C15 = frame(ARYA_MID, "medium", "eye", { side: -10 });                  // cuma satu yang aneh
const C16 = frame(KETTLE_AT, "insert", "eye", { w: 0.5 });                   // teko air di kompor
const C17 = frame(KETTLE_AT, "insert", "top", { w: 0.4 });                   // selalu kosong: into the open kettle
const C18 = frame(ARYA_S1, "medium", "threeq", { side: 26 });                // Arya masak sendiri
const C19 = frame(SALT_AT, "insert", "high", { w: 0.9, side: 20 });          // dua sendok garam
const C20 = frame(POT_AT, "insert", "top", { w: 0.7 });                      // lima sendok sekaligus
const C21 = frame(ARYA_S1, "close", "eye", { side: 12 });                    // "Lima sendok? Kok masih asin?"
const C22 = frame(TABLE_AT, "wide", "eye", { side: 12 });                    // the table winces
const C23 = frame(HAIKAL_S2, "medium", "low", { side: 18 });                 // the turn: the spoon held up high
const C24 = frame(TABLE_AT, "wide", "high", { side: -10 });                  // semua ngelihat sendok
const C25 = frame(HAIKAL_S2, "medium", "eye", { side: -20 });                // Bang Haikal nuang air teko: tilt from the spoon to the kettle
const C26 = cam(0, 1.3, 6, 0, 1, -1);                                        // (cut-away card covers it)
const C27 = frame(ROOM_AT, "aerial", "high", { side: 14 });                  // minggu depannya
const C28 = frame(ARYA_S2, "medium", "eye", { side: -14 });                  // Arya slams one spoon in
const C29 = frame(POT_AT, "insert", "high", { w: 0.8, side: 10 });           // the splash
const C30 = frame(KETTLE_AT, "insert", "low", { w: 0.9, side: -16 });       // diam-diam nuang air teko

export const shots: Shot[] = [
  { from: 0, target: "Bang Haikal at the pot", a: HOOK_CAM, b: dolly(HOOK_CAM, 0.05), ease: "io" },          // the hook: the landlord stirs, Arya beside him
  { from: T.satu - 0.3, target: "satu sendok logam (into the pot)", a: C1, b: dolly(C1, 0.1), ease: "out" },
  { from: T.dan - 0.1, target: "supnya beres (Haikal)", a: C2, b: dolly(C2, 0.08), ease: "io" },
  { from: T.tiap - 0.05, target: "enam anak kos, one table (aerial)", a: C3, b: orbit(C3, 3), ease: "lin" },
  { from: T.panci - 0.25, target: "panci yang sama (top)", a: C4, b: dolly(C4, 0.08), ease: "io" },
  { from: T.sup - 0.05, target: "sup gratis: the bowls", a: C5, b: dolly(C5, 0.06), ease: "io" },
  { from: T.asalShot, target: "asal nggak protes (two tenants)", a: C6, b: dolly(C6, 0.06), ease: "out" },
  { from: T.laugh - 0.05, target: "Arya ngakak", a: C7, b: dolly(C7, 0.07), ease: "io" },
  { from: T.q1 - 0.3, target: "Arya points: logam nyedot garam", a: C8, b: orbit(C8, 10), ease: "io" },
  { from: T.bang2 - 0.05, target: "Bang Haikal senyum", a: C9, b: dolly(C9, 0.07), ease: "io" },
  { from: T.ngaduk - 0.2, target: "ngaduk tiga menit (pot)", a: C10, b: dolly(C10, 0.08), ease: "lin" },
  { from: T.arya2 - 0.1, target: "Arya nyembunyiin sendok", a: C11, b: dolly(C11, 0.07), ease: "io" },
  { from: T.besok - 0.05, target: "besoknya: the room", a: C12, b: dolly(C12, 0.05), ease: "out" },
  { from: T.baru - 0.3, target: "sendok baru di panci", a: C13, b: dolly(C13, 0.08), ease: "io" },
  { from: T.ozan - 0.1, target: "Ozan nyicip, enak lagi", a: C14, b: dolly(C14, 0.07), ease: "io" },
  { from: T.aneh - 0.3, target: "cuma satu yang aneh (Arya)", a: C15, b: dolly(C15, 0.07), ease: "io" },
  { from: T.teko - 0.1, target: "teko air di kompor", a: C16, b: C16, ease: "io" },
  { from: T.kosong - 0.1, target: "selalu kosong (inside the kettle)", a: C17, b: C17, ease: "io" },
  { from: T.minggu - 0.1, target: "Arya masak sendiri", a: C18, b: dolly(C18, 0.06), ease: "io" },
  { from: T.garam - 0.2, target: "garam kelebihan dua sendok", a: C19, b: dolly(C19, 0.07), ease: "out" },
  { from: T.dia - 0.1, target: "lima sendok logam (top)", a: C20, b: C20, ease: "io" },
  { from: T.q3 - 0.25, target: "Arya: kok masih asin?", a: C21, b: dolly(C21, 0.08), ease: "in" },
  { from: T.q3e - 0.05, target: "the table winces", a: C22, b: C22, ease: "io" },
  { from: T.balik, target: "the turn: the spoon up high (low)", a: C23, b: dolly(C23, 0.07), ease: "out" },
  { from: T.selagi - 0.05, target: "semua ngelihat sendok", a: C24, b: dolly(C24, 0.05), ease: "io" },
  { from: T.sendokK - 0.2, target: "Bang Haikal nuang air teko (tilt spoon to kettle)", a: tiltTo(C25, V(-1.5, 1.75, -1.3)), b: tiltTo(C25, V(-2.15, 1.15, -0.9)), ease: "io" },
  { from: T.fakta - 0.05, target: "(cut-away: garam larut rata)", a: C26, b: C26, ease: "io" },
  { from: T.depan - 0.1, target: "minggu depannya (aerial)", a: C27, b: dolly(C27, 0.02), ease: "lin" },
  { from: T.arya3 - 0.25, target: "Arya: satu sendok keras-keras", a: C28, b: dolly(C28, 0.07), ease: "out" },
  { from: T.keras + 0.1, target: "the splash in the pot", a: C29, b: C29, ease: "io" },
  { from: T.diam - 0.3, target: "diam-diam nuang air teko (low)", a: C30, b: dolly(C30, 0.08), ease: "io" },
  { from: T.teko2 - 0.05, target: "Bang Haikal ngedipin mata (the hook framing)", a: dolly(HOOK_CAM, -0.05), b: HOOK_CAM, ease: "io" },   // a slow pull-out onto the hook framing: the loop
];
export const outroShots: Shot[] = [{ from: 0, target: "Bang Haikal at the pot", a: HOOK_CAM }];
export const cutawayAt: [number, number] = [T.fakta - 0.05, T.depan - 0.1];   // the cut-away covers the 3D picture
