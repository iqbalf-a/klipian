/* Tukang tahu dan air asam: the cast, the blocking and the shot list, all pure (no React), on the ricks3 kit (src/ricks3/act.ts, core.ts).
   A made-up story with one true fact: before dawn Pak Karyo pours yesterday's sour tofu whey into his pot of hot soy milk; Bayu, his new helper, uses clear tap water
   in the next pot and laughs at the smell; by four o'clock Karyo's milk has split into white curd and yellow whey, Bayu's is still milk, and the market pickup is honking:
   the acid quiets the charges that keep the soy proteins apart, so they stick together into tofu.
   Every person was written new for this topic (B89), all male (ian 2026-12-02), all heads white (B46 i), the ricks face (B90).
   Blocking from above (x to the screen right, z to the camera):
      the brick stove x -2.3 .. 1.3, z -2.1 .. -1.3, top 0.5; Karyo's pot sunk in it at (-1.5, -1.7), Bayu's at (0.5, -1.7), rims at 0.93
      Karyo stands left of his pot at (-2.3, -1.05), the bucket of sour whey on the floor at (-2.15, -0.45); Bayu right of his at (1.3, -1.05), his tap on the post at (2.05, -1.95)
      the press table with the tofu molds x -4.2 .. -3.0 at z -1.6; the trays of tofu on a rack at (-3.6, -0.2); the grinder at (3.1, -1.9); the soaking drums at (3.6 .. 4.3, -1)
      the front lane z 1.6 .. 5.4; the market pickup drives in along it from x 11 and parks at (1.2, 3.4), its bed to the left
   All times come from the voice (words.json) through `T` below. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, frame, orbit, tiltTo, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const TOTAL = 56.52, LOOP_AT = 55.82;   // the voice ends at 55.82 s; from there the picture is the first moment again (the loop)

// ---------- the people (all new for this video) --------------------------------------------------------------------------------------
// B120 roles: Karyo and his new helper Bayu are cooks at the tofu vats (aprons), Rohim and Jalu labourers loading the market pickup (bandanas), Dika a neighbour on the lane; B121 faces
export const KARYO: Person = { role: "juru_masak", skin: "#ffffff", hair: "sapuan", hairColor: "#2b2420", shirt: "#f2efe6", shirt2: "#3f6fb0", garment: "apron", pants: "#4a4038", shoe: "#7a5232", build: "round", mustache: true, rag: "#f6c453", headAspect: 0.9, lids: 0.3, mouthW: 1.3, mark: "codet", brow: "tebal", face: "ricks" };
export const BAYU: Person = { role: "juru_masak", skin: "#ffffff", hair: "jambul", hairColor: "#1d1a24", hat: "cap", hatColor: "#2f9b6a", shirt: "#ff8a3d", shirt2: "#f4efe2", garment: "apron", pants: "#3a5fb0", shoe: "#f4efe2", build: "slim", headAspect: 0.86, head: "lancip", eyeSize: 1.3, eyeGap: 0.85, mark: "bintik", brow: "lengkung", face: "ricks" };
export const ROHIM: Person = { role: "tukang", skin: "#ffffff", hair: "fringe", hairColor: "#3a2414", hat: "bandana", hatColor: "#e8453c", shirt: "#f2c14e", shirt2: "#24553e", garment: "vest", pants: "#2b2d3c", shoe: "#c9302c", build: "normal", headAspect: 0.92, head: "kotak", eyeHigh: -0.8, lids: 0.15, stubble: true, brow: "lurus", face: "ricks" };
export const JALU: Person = { role: "tukang", skin: "#ffffff", hair: "curly", hairColor: "#20160e", hat: "bandana", hatColor: "#ffd447", shirt: "#8aa0b8", shirt2: "#6c8299", garment: "tee", pants: "#5a3d2b", shoe: "#2f2f3a", build: "round", scarf: "#ff7aa8", headAspect: 0.94, head: "lonjong", eyeGap: 1.2, mouthW: 0.85, mark: "lesung", brow: "kacang", face: "ricks" };
export const DIKA: Person = { role: "warga", skin: "#ffffff", hair: "short", hairColor: "#5a3418", hat: "cap", hatColor: "#2b2d3c", shirt: "#cfe3ff", shirt2: "#9a5cc4", garment: "vest", pants: "#7a8c99", shoe: "#ffd447", build: "slim", headAspect: 0.88, eyeSize: 0.8, eyeHigh: 0.8, mark: "tahi", brow: "pendek", face: "ricks" };

// ---------- the places ---------------------------------------------------------------------------------------------------------------
export const STOVE = { x: -0.5, z: -1.7, w: 3.6, d: 0.8, h: 0.5 };
export const POT_S: Pt = [-1.5, 0.38, -1.7], POT_B: Pt = [0.5, 0.38, -1.7], RIM = 0.92;
export const S_AT: [number, number] = [-2.3, -1.05], B_AT: [number, number] = [1.3, -1.05], B_TAP: [number, number] = [1.62, -1.02];
export const EMBER: Pt = [-2.15, 0, -0.45], KERAN: Pt = [2.05, 0.95, -1.95], CLEAR: Pt = [2.05, 0, -1.6];
export const RACK = { x: -3.6, z: -0.2 }, PRESS = { x: -3.6, z: -1.6 }, GRINDER: Pt = [3.1, 0, -1.9];
export const PARK = { x: 1.2, z: 3.4 };
/** B107: the footprints people never stand in or walk through (forma boxes, three x/z; the pickup only while it is parked) */
const box = (id: string, x: number, z: number, hw: number, hd: number): Solid => ({ id, x: [x - hw, x + hw], z: [z - hd, z + hd] });
export const SOLIDS: Solid[] = [
  { id: "the stove", x: [-2.3, 1.3], z: [-2.1, -1.3] },   // the brick body; the ash mouth under the front is knee-low
  { id: "the back wall", x: [-5.35, 4.95], z: [-2.95, -2.55] }, { id: "the side wall", x: [-5.35, -5.05], z: [-2.75, 1.25] },
  box("the left post", -5.0, -0.55, 0.15, 0.15), box("the right post", 4.8, -0.55, 0.15, 0.15),
  box("the press table", PRESS.x, PRESS.z, 0.75, 0.4), box("the tray rack", RACK.x, RACK.z, 0.43, 0.3),
  box("the sour whey bucket", EMBER[0], EMBER[2], 0.2, 0.2), box("the clear water bucket", CLEAR[0], CLEAR[2], 0.2, 0.2),
  box("the grinder", GRINDER[0] - 0.1, GRINDER[2], 0.4, 0.3), box("the front drum", 3.7, -0.9, 0.35, 0.35), box("the back drum", 4.4, -1.6, 0.35, 0.35),
  box("the firewood", -0.5, -1.0, 0.39, 0.18),
];
export const LANE_WALK: [[number, number], [number, number]] = [[-7.5, 2.4], [-3.2, 2.35]];
/** where the porters wait with a tray, and where they put it in the pickup's bed */
export const R_AT: [number, number] = [4.6, 2.3], J_AT: [number, number] = [-3.4, 0.7];
export const LOAD_R: [number, number] = [0.2, 2.3], LOAD_J: [number, number] = [-0.7, 2.32], FROM_RACK: [number, number] = [-2.95, 0.35];

type WW = { w: string; a: number; b: number };
const X = WORDS as WW[];
const wa = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].a; };
const wb = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].b; };
const win = (a: number, b: number): [number, number, string][] => X.filter((w) => w.a >= a - 0.01 && w.a < b).map((w) => [w.a, Math.min(w.b, b), w.w]);   // B97: the text drives the mouth shapes
const accents = (a: number, b: number) => win(a, b).filter((_, i) => i % 2 === 1).map((w) => w[0]);

/** the moments of the story, read from the voice */
export const T = {
  menuang: wa("menuang"), air: wa("air"), asam: wa("asam"), susu: wa("susu"), kedelai: wa("kedelai."),
  bayu: wa("Bayu,"), pegawai: wa("pegawai"), pakai: wa("pakai"), keran: wa("keran"), bening: wa("bening."), taruhan: wa("Taruhannya:"), tiga: wa("tiga"), potong: wa("potong"), pasar: wa("pasar"), subuh: wb("subuh."),
  bayu2: wa("Bayu"), menutup: wa("menutup"), hidung: wb("hidung."), q1: wa("Air"), q1e: wb("Pak?"), pak3: wa("Pak", 1), diam: wa("diam,"), menuang2: wa("menuang", 1), satu: wa("satu"), gayung: wa("gayung"), lagi: wb("lagi."),
  dapur: wa("Dapur"), kecut: wa("kecut"), sampai: wa("sampai"), jalan: wb("jalan."), bayu3: wa("Bayu", 1), ngakak: wa("ngakak,"), q2: wa("Ini"), q2e: wb("acar?"),
  tapi: wa("Tapi"), panci: wa("panci"), awan: wa("awan"), mengambang: wa("mengambang"), kuning: wa("kuning"), bening2: wb("bening.", 1),
  jam: wa("Jam"), empat: wa("empat"), mobil: wa("mobil"), klakson: wa("klakson."), panciB: wa("Panci"), masih: wa("Masih"), cair: wa("cair,"), tanpa: wa("tanpa"), satu2: wa("satu", 1), gumpalan: wb("gumpalan."),
  rahasia: wa("Rahasianya,"), protein: wa("protein"), tolak: wa("tolak,"), mengambang2: wa("mengambang."), airSisa: wa("Air", 1), asamW: wa("asam."), asam2: wa("Asam"), meredam: wa("meredam"), proteinnya: wa("proteinnya"), nempel: wa("nempel"), jadiTahu: wa("tahu."),
  tiga2: wa("Tiga"), pak5: wa("Pak", 3), naik: wa("naik"), mobil2: wa("mobil."), airBasi: wa("Air", 2), kunci: wa("kuncinya."),
  besok: wa("Besok"), bayu4: wa("Bayu", 2), menuang3: wa("menuang", 2), asam3: wa("asam", 1), susunya: wa("susunya."),
};

// ---------- moving points (hands and the props in them), shared with world.tsx -----------------------------------------------------------
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sm = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
export const mix = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** a pour with the dipper: from its rest point up over a pot's rim, tipped, held, back. Frame 0 is already mid-pour (the hook shows the action). */
export type Pour = { t0: number; hold: number; home: Pt; over: Pt };
export const pourU = (t: number, p: Pour) => sm((t - p.t0) / 0.5) * (1 - sm((t - (p.t0 + 0.5 + p.hold)) / 0.45));
export const tipU = (t: number, p: Pour) => sm((t - (p.t0 + 0.4)) / 0.3) * (1 - sm((t - (p.t0 + 0.35 + p.hold)) / 0.3));
export const DIP_S: Pt = [EMBER[0] + 0.02, 0.42, EMBER[2]], OVER_S: Pt = [POT_S[0] - 0.22, RIM + 0.28, POT_S[2] + 0.12];
export const DIP_B: Pt = [CLEAR[0] - 0.05, 0.42, CLEAR[2]], OVER_B: Pt = [POT_B[0] + 0.22, RIM + 0.28, POT_B[2] + 0.12];
export const POURS_S: Pour[] = [
  { t0: -1.2, hold: 3.3, home: DIP_S, over: OVER_S },                         // the hook: pouring at frame 0
  { t0: T.menuang2 - 0.35, hold: 1.3, home: DIP_S, over: OVER_S },            // "menuang satu gayung lagi"
  { t0: LOOP_AT - 1.2, hold: 3.3, home: DIP_S, over: OVER_S },                // the new morning: the same pour as frame 0, so the loop cut lands on it
];
export const POURS_B: Pour[] = [
  { t0: T.pakai - 0.2, hold: 0.8, home: DIP_B, over: OVER_B },                 // clear tap water into his milk
  { t0: T.menuang3 - 0.45, hold: 1.4, home: [1.77, 0.42, -0.55], over: OVER_B },   // the new morning: sour whey, from a bucket of his own
];
/** the dipper's point at t, for the pours of one person (or null when resting in its bucket) */
export const dipAt = (t: number, pours: Pour[]): { p: Pt; tip: number; k: number } | null => {
  for (const p of pours) { const k = pourU(t, p); if (k > 0.001) return { p: mix(p.home, p.over, k), tip: tipU(t, p), k }; }
  return null;
};
/** Bayu's hand to his nose (menutup hidung) and the passer-by's */
const NOSE = (x: number, z: number) => (_t: number): Pt => [x + 0.05, 1.5, z + 0.05];
/** Bayu stirring his milk in a hurry: a paddle circling in the pot */
export const STIR = (t: number): Pt => [POT_B[0] + 0.14 * Math.cos(t * 7), RIM + 0.12, POT_B[2] + 0.1 + 0.1 * Math.sin(t * 7)];
export const stirOn = (t: number) => t >= T.masih - 0.2 && t < T.rahasia - 0.3;
/** Karyo lifts a dipper full of curd on "Rahasianya" (the signature moment) */
export const LIFT = (t: number): Pt => mix([POT_S[0] - 0.1, RIM - 0.05, POT_S[2] + 0.05], [POT_S[0] - 0.3, RIM + 0.45, POT_S[2] + 0.25], sm((t - (T.rahasia - 0.1)) / 0.9));
/** how far Karyo's milk has split into curd (0 = plain milk, 1 = white curd in yellow whey); the new morning starts again from frame 0's state */
export const C0 = 0.12;
export const curdS = (t: number) => (t >= T.besok ? C0 : C0 + 0.13 * sm((t - 3) / 12) + 0.75 * sm((t - (T.awan - 0.3)) / 3.2));
/** the curd scooped out into the molds after the reveal */
export const scoopS = (t: number) => (t >= T.besok ? 0 : sm((t - (T.tiga2 - 0.3)) / 3.5));
/** trays of tofu on the rack (out of 6), and trays in the pickup's bed */
export const traysRack = (t: number) => (t >= T.besok ? 3 : t < T.tiga2 - 0.5 ? 3 : 6 - Math.round(2 * sm((t - (T.naik)) / 2.6)));
export const traysBed = (t: number) => (t >= T.besok || t < T.naik ? 0 : 2 + Math.round(4 * sm((t - T.naik) / 2.6)));
/** the pickup: drives in on "Jam empat subuh", parks by "klakson", gone on the new morning */
export const truckX = (t: number) => (t >= T.besok || t < T.jam - 0.3 ? 30 : PARK.x - 9 * (1 - sm((t - (T.jam - 0.3)) / (T.klakson - T.jam + 0.1))));
/** a tray carried by a porter: from the rack to the pickup's bed */
export const CARRY = (from: [number, number], to: [number, number], t0: number, dur: number) => (t: number): Pt => {
  const u = sm((t - t0) / dur);
  return [from[0] + (to[0] - from[0]) * u + 0.3, 1.05, from[1] + (to[1] - from[1]) * u + 0.2];
};

const members: Member[] = [
  { name: "karyo", person: KARYO, at: [-2.3, -1.05], W: 0.54, seed: 5 },
  { name: "bayu", person: BAYU, at: [1.3, -1.05], W: 0.5, seed: 11 },
  { name: "rohim", person: ROHIM, at: [4.6, 2.3], W: 0.52, seed: 17 },
  { name: "jalu", person: JALU, at: [-3.4, 0.7], W: 0.53, seed: 23 },
  { name: "dika", person: DIKA, at: [-7.5, 2.4], W: 0.5, seed: 29 },
];

const op = (grip: (t: number) => Pt, t0: number, dur: number, lean = 14, height = 1.03): Beat => ({ t: t0, dur, operate: { grip, lean: () => lean, height: () => height, stance: 0.3 } });
const pourOp = (p: Pour, lean = 14): Beat => op((t) => { const d = dipAt(t, [p]); return d ? d.p : p.home; }, p.t0 - 0.1, p.hold + 1.3, lean);
/** B116 a, B118 d: the dipper rests in a bucket on the floor, out of reach standing: he stoops to take it out and again to put it back */
const dips = (p: Pour): Beat[] => [{ t: p.t0 - 0.2, body: "stoop", dur: 0.3 }, { t: p.t0 + p.hold + 0.7, body: "stoop", dur: 0.5 }];
const say = (a: number, b: number, seed: number): Beat[] => [{ t: a - 0.1, face: "talk", dur: b - a + 0.2 }, { t: a - 0.1, talk: win(a, b + 0.05), accents: accents(a, b), seed }];

const tracks: Record<string, Beat[]> = {
  karyo: [
    pourOp(POURS_S[0], 16), ...dips(POURS_S[0]), { t: 0, attend: [POT_S[0], RIM, POT_S[2]], amt: 0.5 }, { t: T.kedelai + 0.3, face: "focus", dur: 1.0 },
    { t: T.bayu + 0.2, glance: "bayu", dur: 1.4 }, { t: T.tiga, stance: "hip", hand: "l" }, { t: T.tiga + 0.1, face: "laugh", dur: 0.8 },
    { t: T.menutup + 0.2, glance: "bayu", dur: 1.0 }, { t: T.q1 + 0.4, face: "focus", dur: 1.0 },
    { t: T.diam - 0.1, face: "neutral", dur: 1.0 }, { t: T.diam, attend: null }, pourOp(POURS_S[1], 16), ...dips(POURS_S[1]), { t: T.lagi + 0.3, stance: "chest", hand: "r" },
    { t: T.ngakak + 0.2, glance: "bayu", dur: 1.2 }, { t: T.q2e + 0.2, lean: -4 },
    { t: T.tapi - 0.1, lean: 0 }, { t: T.tapi, attend: [POT_S[0], RIM, POT_S[2]], amt: 0.55 }, { t: T.awan, face: "focus", dur: 2.4 }, { t: T.kuning, point: [POT_S[0], RIM, POT_S[2]], dur: 1.2, hand: "r", lean: 10, dip: 0.05 },
    { t: T.jam + 0.2, attend: null }, { t: T.klakson, glance: [PARK.x, 1.2, PARK.z], dur: 1.3 }, { t: T.klakson + 0.1, face: "laugh", dur: 0.7 },
    { t: T.panciB + 0.2, glance: "bayu", dur: 1.6 }, { t: T.cair, stance: "hip", hand: "r" },
    op(LIFT, T.rahasia - 0.2, 1.8, 18), { t: T.rahasia + 0.5, face: "laugh", dur: 1.0 },
    { t: T.tiga2 - 0.6, walk: [-2.85, -0.65], dur: 0.7 }, { t: T.tiga2 + 0.1, walk: [-2.6, 0.9], dur: 1.5 }, { t: T.naik, walk: [-1.6, 1.6], dur: 1.4 }, { t: T.naik + 0.2, point: [PARK.x - 1.4, 1.0, PARK.z], dur: 1.2, hand: "r", lean: 8, dip: 0.04 },
    { t: T.airBasi - 0.1, attend: "bayu", amt: 0.5 }, { t: T.airBasi + 0.3, face: "laugh", dur: 1.2 }, { t: T.kunci, stance: "chest", hand: "l" },
    { t: T.besok - 1.6, walk: [-2.85, -0.6], dur: 2.35 }, { t: T.besok + 0.78, walk: [-2.3, -1.05], dur: 0.68 },   // back at the stove before he stoops for the dipper { t: T.besok + 0.2, attend: null },
    pourOp(POURS_S[2], 16), ...dips(POURS_S[2]), { t: POURS_S[2].t0, attend: [POT_S[0], RIM, POT_S[2]], amt: 0.5 },
  ],
  bayu: [
    { t: 0, attend: [POT_B[0], RIM, POT_B[2]], amt: 0.4 }, { t: 0, stance: "chest", hand: "l" },
    { t: T.bayu - 0.4, walk: B_TAP, dur: 0.8 }, { t: T.pegawai, face: "laugh", dur: 0.8 }, pourOp(POURS_B[0], 14), ...dips(POURS_B[0]), { t: T.tiga - 0.35, walk: [1.3, -1.05], dur: 0.6 },   // back to his pot once the dipper is in its bucket
    { t: T.taruhan + 0.55, point: [POT_B[0], RIM, POT_B[2]], dur: 1.2, hand: "r", lean: 8, dip: 0.04 }, { t: T.tiga + 0.3, hop: 1, dur: 0.5 },
    { t: T.menutup - 0.1, dur: T.q1 - T.menutup + 0.1, operate: { grip: NOSE(1.3, -1.05), lean: () => -6, height: () => 1.03, stance: 0.3 } }, { t: T.menutup, face: "focus", dur: 0.9 },
    { t: T.q1 - 0.15, point: [POT_S[0], RIM, POT_S[2]], dur: T.q1e - T.q1 + 0.4, hand: "l", lean: 12, dip: 0.05 }, ...say(T.q1, T.q1e, 4),
    { t: T.q1e + 0.2, stance: "hip", hand: "l" }, { t: T.diam, glance: "karyo", dur: 1.5 },
    { t: T.dapur + 0.2, dur: 1.4, operate: { grip: NOSE(1.3, -1.05), lean: () => -10, height: () => 1.03, stance: 0.3 } },
    { t: T.ngakak - 0.1, hop: 2, dur: 0.9, laugh: true }, { t: T.ngakak, face: "laugh", dur: 0.6 },
    { t: T.q2 - 0.15, point: [POT_S[0], RIM, POT_S[2]], dur: T.q2e - T.q2 + 0.4, hand: "r", lean: 14, dip: 0.06 }, ...say(T.q2, T.q2e, 9), { t: T.q2e + 0.15, face: "laugh", dur: 0.9 },
    { t: T.awan + 0.3, glance: [POT_S[0], RIM, POT_S[2]], dur: 1.4 }, { t: T.kuning, face: "surprise", dur: 0.8 },
    { t: T.klakson, glance: [PARK.x, 1.2, PARK.z], dur: 1.0 }, { t: T.panciB, attend: [POT_B[0], RIM, POT_B[2]], amt: 0.6 },
    { t: T.masih - 0.2, dur: T.rahasia - T.masih - 0.1, operate: { grip: STIR, lean: () => 16, height: () => 1.03, bob: (t) => 0.5 + 0.5 * Math.sin(t * 7), stance: 0.35 } },
    { t: T.masih, face: "surprise", dur: 1.6 }, { t: T.tanpa, face: "focus", dur: 1.6 },
    { t: T.rahasia + 0.2, glance: [POT_S[0], RIM + 0.4, POT_S[2]], dur: 1.6 }, { t: T.rahasia + 0.4, face: "surprise", dur: 1.0 },
    { t: T.tiga2, attend: null }, { t: T.tiga2, walk: [0.9, 0.4], dur: 1.6 }, { t: T.airBasi, face: "surprise", dur: 1.0 }, { t: T.airBasi + 0.1, attend: "karyo", amt: 0.4 },
    { t: T.besok - 0.6, walk: [1.3, -1.05], dur: 1.5 }, { t: T.besok + 0.2, attend: null },
    pourOp(POURS_B[1], 14), ...dips(POURS_B[1]), { t: T.asam3, face: "focus", dur: 1.0 },
  ],
  rohim: [   // the market loader: waits on the lane for the pickup, then takes the trays into its bed
    { t: 0, attend: "karyo", amt: 0.3 }, { t: T.klakson + 0.5, glance: "karyo", dur: 1.2 }, { t: T.klakson + 0.6, stance: "hip", hand: "l" },
    { t: T.masih, glance: "bayu", dur: 1.4 }, { t: T.masih + 0.3, face: "laugh", dur: 0.8 },
    { t: T.rahasia + 0.8, walk: LOAD_R, dur: 4.2 },
    op((t) => [LOAD_R[0] - 0.3, 1.05 + 0.25 * sm((t - (T.naik + 0.3)) / 0.6) * (1 - sm((t - (T.naik + 1.6)) / 0.5)), LOAD_R[1] + 0.45], T.naik, 2.4, 10, 1.05),
    { t: T.airBasi, face: "laugh", dur: 0.8 }, { t: T.airBasi + 0.5, walk: [4.6, 2.3], dur: 4.15 },
  ],
  jalu: [   // the porter: waits by the rack, then carries a tray to the pickup
    { t: 0, attend: [RACK.x, 0.8, RACK.z], amt: 0.4 }, { t: T.tiga, glance: [RACK.x, 0.8, RACK.z], dur: 1.0 },
    { t: T.dapur, face: "focus", dur: 1.0 }, { t: T.klakson + 0.2, glance: [PARK.x, 1.2, PARK.z], dur: 1.2 },
    { t: T.rahasia + 0.6, walk: FROM_RACK, dur: 1.8 }, op(CARRY(FROM_RACK, LOAD_J, T.tiga2 - 0.2, 3.0), T.tiga2 - 0.2, 3.1, 8, 1.05),
    { t: T.tiga2 - 0.2, walk: LOAD_J, dur: 3.0 }, { t: T.airBasi, glance: "karyo", dur: 1.2 },
    { t: T.kunci, walk: [-3.4, 0.7], dur: 3.0 },
  ],
  dika: [   // a passer-by on the lane in the morning: the sour smell reaches him
    { t: T.dapur - 2.6, walk: [-3.2, 2.35], dur: 4.0 }, { t: T.kecut, glance: [POT_S[0], 1.2, POT_S[2]], dur: 1.0 },
    { t: T.sampai, dur: 1.7, operate: { grip: NOSE(-3.2, 2.35), lean: () => -8, height: () => 1.03, stance: 0.3 } }, { t: T.sampai, face: "surprise", dur: 1.0 },
    { t: T.ngakak, walk: [6.5, 3.0], dur: 9.0 },
  ],
};
SOLIDS.push({ id: "the pickup", x: [PARK.x - 2.01, PARK.x + 2.27], z: [PARK.z - 0.82, PARK.z + 0.82], t: [T.jam - 0.3, T.besok] });   // there only from "Jam empat" to the new morning
export const cast = makeCast(members, tracks, SOLIDS);

// ---------- the target list (B86 e2), from words.json --------------------------------------------------------------------------------
// 0.00 Pak Karyo (person, pouring)        1.18 air asam (object: the dipper over the pot)    3.12 Bayu (person)          5.02 air keran (object: the tap)
// 6.34 taruhannya, tiga ratus potong tahu (the workshop, the molds)   8.66 pasar subuh (place: the lane)   10.42 Bayu menutup hidung (person, reaction)
// 11.98 "Air basi kok dicampur" (Bayu points)   14.22 Pak Karyo diam (person)   15.52 satu gayung (object: the pour)   17.48 dapur bau kecut (place: the kitchen)
// 18.54 sampai ke jalan (path: the lane)   19.78 Bayu ngakak (person)   21.00 "Ini mau bikin tahu atau acar?" (Bayu points)   24.46 panci Pak Karyo (object, from above)
// 27.78 air kuning bening (object, closer)   29.20 jam empat subuh (place, scale)   30.40 mobil bak pasar (object)   32.44 panci Bayu (object, from above)
// 33.12 masih susu cair (Bayu reacts)   36.62 rahasianya (the curd lifted: signature)   37.62 .. 48.13 cut-away   48.22 tiga ratus potong tahu (group: loading)
// 49.72 naik ke mobil (the pickup's bed)   50.72 air basi itu kuncinya (object: the bucket)   52.94 besok subuhnya (place)   54.34 Bayu menuang (person)   54.96 the hook framing
const KARYO_AT = { pos: V(-1.95, 0, -1.25), h: 1.7 }, BAYU_AT = { pos: V(1.3, 0, -1.05), h: 1.7 }, POT_S_AT = { pos: V(-1.5, 0.75, -1.7), h: 0.5 }, POT_B_AT = { pos: V(0.5, 0.75, -1.7), h: 0.5 };
const TAP_AT = { pos: V(2.05, 0.55, -1.75), h: 0.6 }, SHOP_AT = { pos: V(-0.9, 0, -1.0), h: 1.7 }, LANE_AT = { pos: V(-0.5, 0, 2.6), h: 1.7 }, TRUCK_AT = { pos: V(1.2, 0, 3.4), h: 1.9 };
const LOAD_AT = { pos: V(-0.9, 0, 1.9), h: 1.7 }, BUCKET_AT = { pos: V(-2.15, 0, -0.45), h: 0.4 }, DIKA_AT = { pos: V(-3.2, 0, 2.35), h: 1.7 };
export const HOOK_CAM = frame({ pos: V(-1.8, 0, -1.35), h: 1.5 }, "close", "eye", { side: -14 });

const C1 = frame(POT_S_AT, "insert", "high", { w: 1.0, side: 25 });        // air asam: the dipper tipping over Karyo's milk
const C2 = frame(BAYU_AT, "medium", "eye", { side: 14 });                    // Bayu, the new helper
const C3 = frame(TAP_AT, "insert", "eye", { w: 0.7, side: 18 });             // air keran bening
const C4 = frame(SHOP_AT, "wide", "high", { side: 6 });                      // taruhannya: three hundred tofu, the whole workshop
const C5 = frame(LANE_AT, "aerial", "high", { side: -18 });                 // pasar subuh: the lane before dawn
const C6 = frame(BAYU_AT, "close", "eye", { side: -10 });                    // Bayu menutup hidung
const C7 = frame(BAYU_AT, "medium", "threeq", { side: -32 });                 // "Air basi kok dicampur, Pak?" Bayu points across
const C8 = frame(KARYO_AT, "close", "low", { side: 16 });                   // Pak Karyo diam (low angle)
const C9 = frame(POT_S_AT, "insert", "high", { w: 1.2, side: 18 });          // menuang satu gayung lagi
const C10 = frame(SHOP_AT, "wide", "eye", { side: -14 });                    // dapur bau kecut
const C11 = frame(DIKA_AT, "wide", "threeq", { side: -24 });                 // sampai ke jalan: the passer-by on the lane
const C12 = frame(BAYU_AT, "close", "eye", { side: 12 });                    // Bayu ngakak
const C13 = frame(BAYU_AT, "medium", "threeq", { side: 30 });               // "Ini mau bikin tahu atau acar?"
const C14 = frame(POT_S_AT, "insert", "top", { w: 0.8 });                   // di panci Pak Karyo: awan putih (top-down)
const C15 = frame(POT_S_AT, "insert", "high", { w: 0.8, side: -20 });        // air kuning bening (closer)
const C16 = frame(LANE_AT, "aerial", "high", { side: 20 });                  // jam empat subuh: the pickup comes
const C17 = frame(TRUCK_AT, "wide", "low", { side: -16 });                   // mobil bak pasar klakson (low angle)
const C18 = frame(POT_B_AT, "insert", "top", { w: 0.8 });                   // panci Bayu: still milk (top-down)
const C19 = frame(BAYU_AT, "close", "eye", { side: -16 });                   // masih susu cair: Bayu stirs
const C20 = frame(POT_S_AT, "insert", "high", { w: 1.3, side: -8 });         // rahasianya: the dipper of curd comes up
const C21 = frame(LOAD_AT, "wide", "high", { side: 10 });                    // tiga ratus potong tahu: trays to the pickup
const C22 = frame(TRUCK_AT, "wide", "high", { side: -28 });     // naik ke mobil
const C23 = frame(BUCKET_AT, "insert", "eye", { w: 0.8, side: -20 });         // air basi itu kuncinya: the bucket of whey
const C24 = frame(SHOP_AT, "aerial", "high", { side: -10 });                 // besok subuhnya
const C25 = frame(BAYU_AT, "medium", "eye", { side: 20 });                   // Bayu menuang air asam

export const shots: Shot[] = [
  { from: 0, target: "Pak Karyo pours sour whey into his soy milk", a: HOOK_CAM, b: dolly(HOOK_CAM, 0.05), ease: "io" },
  // MOVE: push in on the pour
  { from: T.air - 0.1, target: "air asam (insert: the dipper over the milk)", a: C1, b: dolly(C1, 0.1), ease: "out" },
  // MOVE: slow push on the new helper
  { from: T.bayu - 0.05, target: "Bayu", a: C2, b: dolly(C2, 0.07), ease: "io" },
  // MOVE: held insert on the tap, a slight push
  { from: T.keran - 0.3, target: "air keran bening", a: C3, b: dolly(C3, 0.05), ease: "in" },
  // MOVE: orbit over the workshop
  { from: T.taruhan - 0.1, target: "tiga ratus potong tahu: the workshop", a: C4, b: orbit(C4, 6), ease: "io" },
  // MOVE: crane-like orbit over the lane
  { from: T.pasar - 0.1, target: "pasar subuh (aerial)", a: C5, b: orbit(C5, 2), ease: "lin" },
  // MOVE: held close-up
  { from: T.bayu2 - 0.1, target: "Bayu menutup hidung", a: C6, b: dolly(C6, 0.04), ease: "io" },
  // MOVE: orbit as he points
  { from: T.q1 - 0.25, target: "Bayu: air basi kok dicampur", a: C7, b: orbit(C7, -9), ease: "io" },
  // MOVE: low push on the silent man
  { from: T.pak3 - 0.1, target: "Pak Karyo diam (low)", a: C8, b: dolly(C8, 0.06), ease: "out" },
  // MOVE: push on the second pour
  { from: T.menuang2 - 0.15, target: "satu gayung lagi", a: C9, b: dolly(C9, 0.08), ease: "io" },
  // MOVE: pan across the kitchen
  { from: T.dapur - 0.1, target: "dapur bau kecut", a: C10, b: orbit(C10, 5.5), ease: "lin" },
  // MOVE: side track with the passer-by
  { from: T.sampai - 0.1, target: "sampai ke jalan: the passer-by", a: C11, b: dolly(C11, 0.05), ease: "io" },
  // MOVE: held laugh
  { from: T.bayu3 - 0.1, target: "Bayu ngakak", a: C12, b: dolly(C12, 0.05), ease: "io" },
  // MOVE: orbit the other way
  { from: T.q2 - 0.25, target: "Bayu: tahu atau acar", a: C13, b: orbit(C13, 8), ease: "io" },
  // MOVE: top-down, a slow descent onto the clouds
  { from: T.panci - 0.1, target: "panci Pak Karyo: awan putih (top)", a: C14, b: dolly(C14, 0.06), ease: "out" },
  // MOVE: closer, held to read
  { from: T.kuning - 0.15, target: "air kuning bening", a: C15, b: C15, ease: "io" },
  // MOVE: aerial orbit as the pickup arrives
  { from: T.jam - 0.1, target: "jam empat subuh (aerial)", a: C16, b: orbit(C16, -2), ease: "lin" },
  // MOVE: low angle push on the pickup
  { from: T.mobil - 0.1, target: "mobil bak pasar klakson (low)", a: C17, b: dolly(C17, 0.06), ease: "out" },
  // MOVE: held top insert
  { from: T.panciB - 0.1, target: "panci Bayu: masih susu (top)", a: C18, b: C18, ease: "io" },
  // MOVE: push on the panic
  { from: T.masih - 0.1, target: "Bayu: masih susu cair", a: C19, b: dolly(C19, 0.06), ease: "in" },
  // MOVE: push in as the curd comes up (the turn)
  { from: T.rahasia, target: "rahasianya: the dipper of curd (signature)", a: C20, b: dolly(C20, 0.14), ease: "out" },
  { from: T.protein - 0.1, target: "(cut-away: the proteins let go of each other)", a: dolly(C20, 0.14), b: dolly(C20, 0.14), ease: "io" },
  // MOVE: orbit over the loading
  { from: T.tiga2 - 0.1, target: "tiga ratus potong tahu: trays to the pickup", a: C21, b: orbit(C21, -6), ease: "io" },
  // MOVE: push on the bed
  { from: T.naik - 0.1, target: "naik ke mobil", a: C22, b: dolly(C22, 0.06), ease: "io" },
  // MOVE: held insert on the bucket
  { from: T.airBasi - 0.1, target: "air basi itu kuncinya: the bucket", a: C23, b: dolly(C23, 0.05), ease: "in" },
  // MOVE: aerial, the new morning
  { from: T.besok - 0.05, target: "besok subuhnya (aerial)", a: C24, b: orbit(C24, 2), ease: "lin" },
  // MOVE: tilt from Bayu to his pot
  { from: T.bayu4 - 0.15, target: "Bayu menuang air asam (tilt to his pot)", a: tiltTo(C25, V(1.3, 1.45, -1.05)), b: tiltTo(C25, V(0.83, 1.1, -1.44)), ease: "io" },
  // MOVE: a slow pull-out onto the hook framing: the loop
  { from: T.asam3 - 0.1, target: "Pak Karyo pours again (the hook framing)", a: dolly(HOOK_CAM, -0.05), b: HOOK_CAM, ease: "io" },
];
export const outroShots: Shot[] = [{ from: 0, target: "Pak Karyo pours sour whey into his soy milk", a: HOOK_CAM }];
export const cutawayAt: [number, number] = [T.protein - 0.1, T.tiga2 - 0.1];   // the cut-away covers the 3D picture
