/* Petani cabai yang menabur abu dapur ke kebunnya: the cast, the blocking and the shot list, all pure (no React), on the ricks3 kit (src/ricks3/act.ts, core.ts).
   A made-up story with one true fact: in a village Mas Wawan sows grey ash from his clay stove round his chili plants, a handful a plant; next door Kang Ujang
   pours expensive fertiliser from a full bag and laughs. Two weeks on Ujang's leaves turn yellow and his flowers drop; on harvest day Pak Kades brings a hanging
   scale: Wawan's basket is so full it yanks the scale to the ground, Ujang's is half full of tiny chilies. The soil there is acid, so the roots take up little of
   the fertiliser; wood ash is alkaline (calcium and potassium) and lowers the acidity, so the roots feed again (UW-Madison and UNH extension on wood ash; chili
   grows best near pH 6 to 7, acid dry land in Indonesia is below 5: Unila, Kementan). Ash is used sparingly and only from plain wood (said in the post).
   Every person was written new for this topic (B89), all men (B124), all heads white (B46 i), the ricks face (B90), each in the clothes of a role (B120).
   Blocking from above (x to the screen right, z to the camera):
      Wawan's chili bed: x -5.0 .. -0.9, z -1.5 .. 0.6 (two soil mounds, rows at z 0.35 and -0.7, plants at x -4.4, -3.5, -2.6, -1.7); Wawan stands in front (-2.6, 1.02);
      Ujang's bed: x 0.9 .. 5.0 (plants at x 1.5, 2.4, 3.3, 4.2), his fertiliser bag at (4.55, 1.05), Ujang at (3.85, 1.05);
      the path between them, a boy in it (-0.05, -0.9); Wawan's clay stove at the left (-6.2, -0.4) with a water jar; papaya trees; houses all round;
      a concrete lane in front at z 5; Pak Kades waits at its edge (0.3, 3.6) and walks in to weigh at (0, 1.4).
   All times come from the voice (words.json) through `T` below. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, frame, lens, orbit, tiltTo, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const TOTAL = 58.84, LOOP_AT = 58.2;   // the last word ends at 58.14 s; from there the picture is the first moment again (the loop)

// ---------- the people (all new for this video, B89, B121: every two faces differ in at least 3 parts) -----------------------------------------------
/** Mas Wawan, the chili farmer who sows ash: a pale straw caping, a sky-blue shirt, a long chin, a scar through one brow, a wide easy mouth */
export const WAWAN: Person = { role: "petani", skin: "#ffffff", hair: "cepak", hairColor: "#231c1a", hat: "caping", hatColor: "#f0d28c", shirt: "#3a9bd5", shirt2: "#23739f", garment: "buttons", pants: "#3b3b46", shoe: "#5b4636", build: "slim", rag: "#ffffff", head: "lonjong", headAspect: 0.9, eyeSize: 1.0, eyeGap: 1.02, eyeHigh: 0.35, lids: 0.1, mouthW: 1.12, mark: "codet", brow: "garis", face: "ricks" };
/** Kang Ujang, the neighbour with the expensive fertiliser: a darker caping, a red tee, full cheeks, freckles, big close-set low eyes, a very wide mouth */
export const UJANG: Person = { role: "petani", skin: "#ffffff", hair: "keriting", hairColor: "#1a1418", hat: "caping", hatColor: "#c99a4e", shirt: "#e2483d", shirt2: "#a8322a", garment: "tee", pants: "#5a4632", shoe: "#2f2a26", build: "round", head: "lebar", headAspect: 1.02, eyeSize: 1.18, eyeGap: 0.86, eyeHigh: -0.5, lids: 0, mouthW: 1.32, mark: "bintik", brow: "kacang", face: "ricks" };
/** Pak Kades, the village head: a black peci, a white koko shirt, a square jaw, small wide-set eyes under heavy lids, a mole */
export const KADES: Person = { role: "warga", skin: "#ffffff", hair: "belah", hairColor: "#2a2420", hat: "peci", hatColor: "#17151a", shirt: "#f6f1e4", shirt2: "#2f7d5b", garment: "koko", pants: "#2b2d3c", shoe: "#4a2e1c", build: "round", head: "kotak", headAspect: 0.9, eyeSize: 0.82, eyeGap: 1.16, eyeHigh: -0.15, lids: 0.34, mouthW: 0.84, mark: "tahi", brow: "lurus", face: "ricks" };
/** a neighbour's boy watching from the path: an orange beanie, a purple tee, big high eyes, a short brow */
export const BOCAH: Person = { role: "anak", skin: "#ffffff", hair: "acak", hairColor: "#2b1b14", hat: "beanie", hatColor: "#ff7a2f", shirt: "#8e5cd8", shirt2: "#6a3fb0", garment: "tee", pants: "#2e6db4", shoe: "#e8e2d0", build: "slim", head: "bulat", headAspect: 0.86, eyeSize: 1.28, eyeGap: 1.1, eyeHigh: 0.9, mouthW: 0.9, brow: "pendek", face: "ricks" };

// ---------- the places ---------------------------------------------------------------------------------------------------------------------------
export const W_BED = { x: [-5.0, -0.9], z: [-1.5, 0.6] } as const, U_BED = { x: [0.9, 5.0], z: [-1.5, 0.6] } as const;
export const MOUND_Y = 0.15, ROWS_Z = [0.35, -0.7];
export const W_PLANTS: [number, number][] = ROWS_Z.flatMap((z) => [-4.4, -3.5, -2.6, -1.7].map((x) => [x, z] as [number, number]));
export const U_PLANTS: [number, number][] = ROWS_Z.flatMap((z) => [1.5, 2.4, 3.3, 4.2].map((x) => [x, z] as [number, number]));
export const STOVE: Pt = [-6.2, 0, -0.4], JAR: Pt = [-6.35, 0, 0.65], BAG: Pt = [4.55, 0, 1.05];
export const PAPAYAS: [number, number][] = [[-7.2, -2.4], [6.3, -2.2], [-0.4, -3.4], [7.0, 2.2]];
export const W_AT: [number, number] = [-2.6, 1.02], WS: [number, number] = [-0.48, 1.85];
export const U_AT: [number, number] = [3.85, 1.05], US: [number, number] = [0.62, 1.95], U_PRE: [number, number] = [1.3, 1.6], U_END: [number, number] = [-1.72, 1.15];
export const K_AT: [number, number] = [0.3, 3.6], K_SC: [number, number] = [0, 1.4], K_END: [number, number] = [0.1, 2.75];
export const B_AT: [number, number] = [-0.05, -0.9];
/** the baskets on the ground at harvest (Wawan's left of the scale, Ujang's right) */
export const WB0: Pt = [-0.66, 0, 2.3], UB0: Pt = [0.8, 0, 2.36];

/** B107: the footprints people never stand in or walk through */
const box = (id: string, x: number, z: number, hw: number, hd: number): Solid => ({ id, x: [x - hw, x + hw], z: [z - hd, z + hd] });
export const SOLIDS: Solid[] = [
  { id: "Wawan's bed", x: [W_BED.x[0], W_BED.x[1]], z: [W_BED.z[0], W_BED.z[1]] }, { id: "Ujang's bed", x: [U_BED.x[0], U_BED.x[1]], z: [U_BED.z[0], U_BED.z[1]] },
  box("the clay stove", STOVE[0], STOVE[2], 0.5, 0.36), box("the water jar", JAR[0], JAR[2], 0.26, 0.26), box("the fertiliser bag", BAG[0], BAG[2], 0.24, 0.18),
  ...PAPAYAS.map(([x, z], i) => box(`papaya ${i + 1}`, x, z, 0.14, 0.14)),
  { id: "Wawan's house", x: [-6.5, -0.5], z: [-7.6, -3.9] }, { id: "Ujang's house", x: [0.6, 6.8], z: [-8.0, -4.0] },
];

type WW = { w: string; a: number; b: number };
const X = WORDS as WW[];
const wa = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].a; };
const wb = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].b; };
const win = (a: number, b: number): [number, number, string][] => X.filter((w) => w.a >= a - 0.01 && w.a < b).map((w) => [w.a, Math.min(Math.max(w.b, w.a + 0.2), b), w.w]);   // B97: the text drives the mouth shapes
const accents = (a: number, b: number) => win(a, b).filter((_, i) => i % 2 === 1).map((w) => w[0]);

/** the moments of the story, read from the voice */
export const T = {
  menabur: wa("menabur"), abu0: wa("abu"), tungku0: wa("tungku"), cabainya: wb("cabainya."),
  kebun0: wa("Kebun"), sebelah: wa("sebelah"), kang0: wa("Kang"), pupuknya: wa("Pupuknya"), sekarung: wa("sekarung"), penuh0: wb("penuh."),
  rebutan: wa("Rebutannya"), lima: wa("lima"), kilo: wb("kilo"), hajatan: wa("hajatan"), kades0: wa("Kades."),
  haha: wa("Hahaha,"), ngakak: wa("ngakak."), q1: wa("Kebun", 1), kotoran: wa("kotoran"), q1e: wb("tungku?"),
  mas2: wa("Mas", 1), diam: wa("diam."), cuma: wa("Cuma"), segenggam: wa("segenggam"), pohon: wb("pohon."),
  dua: wa("Dua"), daun: wa("daun"), kuning: wa("menguning."), bunganya: wa("Bunganya"), rontok: wa("rontok."),
  dia: wa("Dia"), tambah: wa("tambah"), q2: wa("Kurang"), q2e: wb("aja!"), kebun2: wa("Kebun", 2), hijau: wb("hijau."),
  hari: wa("Hari"), panen: wa("panen,"), pak1: wa("Pak", 1), datang: wa("datang"), timbangan: wa("timbangan."),
  ker0: wa("Keranjang"), penuh: wa("penuh"), merah: wb("merah."), ker1: wa("Keranjang", 1), setengah: wa("setengah,"), buahnya: wa("buahnya"), mungil: wb("mungil."),
  rahasia: wa("Rahasianya"), asam: wa("asam."), tanah: wa("Tanah"), akar: wa("akar"), menyerap: wa("menyerap"), abuC: wa("Abu"), basa: wa("basa,"),
  kalsium: wa("kalsium"), asamnya: wa("Asamnya"), akarnya: wa("akarnya"), makanE: wb("lagi.", 1),
  pesanan: wa("Pesanan"), jatuh: wa("jatuh"), wawanE: wb("Wawan."), besoknya: wa("Besoknya"), datang2: wa("datang", 1), baskom: wa("baskom"), minta: wa("minta"), abuE: wb("abu."),
};

// ---------- moving points (hands and the props in them), shared with world.tsx ------------------------------------------------------------------------------
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sm = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
export const mix = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** the cut-away hides the garden from "Rahasianya" to "Pesanan" */
export const cutawayAt: [number, number] = [T.rahasia - 0.1, T.pesanan - 0.08];
/** Ujang's plants: the leaves yellow from "menguning", the flowers drop on "rontok" */
export const yellow = (t: number) => sm((t - (T.daun - 0.2)) / (T.kuning + 0.5 - T.daun));
export const flowersLeft = (t: number) => 1 - sm((t - (T.bunganya - 0.1)) / (T.rontok + 0.6 - T.bunganya));
/** Wawan's chilies turn red over the two weeks (green until "Dua minggu", red by harvest) */
export const ripe = (t: number) => sm((t - T.dua) / (T.hari - T.dua));
/** the white fertiliser granules round Ujang's plants: a first ring before the story, a second dose from "tambah pupuk" */
export const granules = (t: number) => 0.5 + 0.5 * sm((t - T.tambah) / 1.2);

// Wawan sows ash: the clay dish in his left hand at the hip, the right hand dips in and flicks the ash over the plant in front (a 0.9 s cycle)
const DISH_H: Pt = [-2.78, 0.82, 0.74];
export const SOWING: [number, number][] = [[0, T.kebun0 + 0.2], [T.cuma - 0.25, T.dua - 0.05], [T.jatuh + 0.5, TOTAL + 1]];
export const sowing = (t: number) => SOWING.some(([a, b]) => t >= a && t < b);
const cyc = (t: number) => 0.5 - 0.5 * Math.cos((t * 2 * Math.PI) / 0.9);   // 0 in the dish, 1 flicked out
const DIP: Pt = [-2.66, 0.94, 0.72], FLICK: Pt = [-2.46, 0.9, 0.52];
export const SOW_HAND = (t: number): Pt => (sowing(t) ? mix(DIP, FLICK, cyc(t)) : DIP);
/** the dish: in Wawan's left hand while he stands at his bed; set on the mound's edge while he weighs (from "panen" to after the cut-away) */
const DISH_REST: Pt = [-3.15, 0.0, 0.85];
const DISH_DOWN = T.panen - 0.4, DISH_UP = cutawayAt[1] - 1.2;
export const DISH = (t: number): Pt => (t < DISH_DOWN ? DISH_H : t < DISH_DOWN + 0.5 ? mix(DISH_H, DISH_REST, sm((t - DISH_DOWN) / 0.5)) : t < DISH_UP ? DISH_REST : t < DISH_UP + 0.5 ? mix(DISH_REST, DISH_H, sm((t - DISH_UP) / 0.5)) : DISH_H);
const DISH_L = (t: number): Pt => { const p = DISH(t); return [p[0] - 0.08, p[1] + 0.1, p[2]]; };
/** where the flicked ash lands: on the mound round the front plant */
export const ASH_FROM = FLICK, ASH_TO: Pt = [-2.6, MOUND_Y + 0.01, 0.42];

// Ujang's bag: he pats it on "sekarung penuh"; on "tambah pupuk" he crouches and throws handfuls from its mouth to his front plant
const BAG_TOP: Pt = [4.42, 0.7, 1.0], BAG_MOUTH: Pt = [4.42, 0.55, 0.98], U_PLANT_BASE: Pt = [4.1, 0.36, 0.5];
const PAT = (t: number): Pt => [BAG_TOP[0], BAG_TOP[1] + 0.05 * Math.abs(Math.sin(t * 6)), BAG_TOP[2]];
export const THROW = (t: number): Pt => mix(BAG_MOUTH, U_PLANT_BASE, 0.5 - 0.5 * Math.cos(((t - T.tambah) * 2 * Math.PI) / 0.8));
export const throwing = (t: number) => t >= T.tambah - 0.1 && t < T.q2 - 0.2;

// ---------- the harvest: the hanging scale, the two baskets --------------------------------------------------------------------------------------------------
let place: (name: string, t: number) => [number, number] = () => [0, 0];
/** the scale's top ring: carried at Kades' side as he walks in, then held up in front of him; yanked down by Wawan's basket on "penuh" */
const RING_UP: Pt = [0.1, 1.3, 1.76];
export const SLAM = T.penuh - 0.04;
export const RING = (t: number): Pt => {
  if (t < T.pak1 + 2.4) { const [x, z] = place("kades", t); return [x + 0.24, 0.92, z + 0.12]; }
  if (t < T.pak1 + 2.9) { const [x, z] = place("kades", t); return mix([x + 0.24, 0.92, z + 0.12], RING_UP, sm((t - T.pak1 - 2.4) / 0.5)); }
  const yank = t > SLAM ? 0.22 * Math.exp(-(t - SLAM) * 3) * (t - SLAM < 0.12 ? (t - SLAM) / 0.12 : 1) : 0;
  return [RING_UP[0], RING_UP[1] - yank, RING_UP[2]];
};
export const scaleShown = (t: number) => t >= T.hari && t < cutawayAt[0];
export const HOOK_DY = 0.3;   // ring to hook
/** a basket's handle top (the point a hand or the hook holds) is 0.42 m over its foot */
const HANDLE = 0.42;
const onHook = (t: number): Pt => { const r = RING(t); return [r[0], r[1] - HOOK_DY - HANDLE, r[2]]; };
const W_LIFT = T.ker0 - 0.1, W_HUNG = W_LIFT + 0.5, W_DRAG = SLAM + 0.85, SLAM_AT: Pt = [RING_UP[0], 0, RING_UP[2] + 0.05];
/** Wawan's basket (its foot): on the ground, lifted onto the hook on "Keranjang", slammed to the ground under the hook on "penuh", dragged back */
export const WBASKET = (t: number): Pt => {
  if (t < W_LIFT) return WB0;
  if (t < W_HUNG) { const u = sm((t - W_LIFT) / 0.5), p = mix(WB0, onHook(t), u); return [p[0], p[1] + 0.12 * Math.sin(Math.PI * u), p[2]]; }
  if (t < SLAM) return onHook(t);
  if (t < SLAM + 0.12) return mix(onHook(SLAM), SLAM_AT, ((t - SLAM) / 0.12) ** 2);
  if (t < W_DRAG) return SLAM_AT;
  if (t < W_DRAG + 0.7) return mix(SLAM_AT, WB0, sm((t - W_DRAG) / 0.7));
  return WB0;
};
const U_LIFT = T.ker1 - 0.05, U_HUNG = U_LIFT + 0.55, U_DOWN = cutawayAt[0];
/** Ujang's basket: on the ground, onto the hook on the second "Keranjang"; after the cut-away back on the ground */
export const UBASKET = (t: number): Pt => {
  if (t < U_LIFT || t >= U_DOWN) return UB0;
  if (t < U_HUNG) { const u = sm((t - U_LIFT) / 0.55), p = mix(UB0, onHook(t), u); return [p[0], p[1] + 0.1 * Math.sin(Math.PI * u), p[2]]; }
  return onHook(t);
};
export const basketsShown = (t: number) => t >= T.hari;
/** the needle of the scale's dial, in turns: up with Wawan's basket, three wild spins on the slam, back to 0; a hair's move with Ujang's */
export const NEEDLE = (t: number) => {
  if (t < W_LIFT + 0.3) return 0;
  if (t < SLAM) return 0.62 * sm((t - W_LIFT - 0.3) / 0.4);
  if (t < SLAM + 0.9) return 0.62 + 3 * sm((t - SLAM) / 0.9);
  if (t < U_LIFT + 0.4) return 3.62 + 0.38 * sm((t - SLAM - 0.9) / 0.6);   // settles back to 0 (4 full turns)
  return 4 + 0.1 * sm((t - U_LIFT - 0.4) / 0.5);
};
const handle = (p: Pt, dx: number): Pt => [p[0] + dx, p[1] + HANDLE, p[2]];
/** Ujang's empty basin, carried in front of him from after the cut-away (the next day) */
export const basinShown = (t: number) => t >= cutawayAt[1];
export const BASIN = (t: number): Pt => { const [x, z] = place("ujang", t); return [x + 0.02, 0.86, z + 0.3]; };

const members: Member[] = [
  { name: "wawan", person: WAWAN, at: W_AT, W: 0.5, seed: 23 },
  { name: "ujang", person: UJANG, at: U_AT, W: 0.48, seed: 37, tempo: 0.92 },
  { name: "kades", person: KADES, at: K_AT, W: 0.52, seed: 53, tempo: 1.1 },
  { name: "bocah", person: BOCAH, at: B_AT, W: 0.4, seed: 71, tempo: 0.85 },
];

const op = (grip: (t: number) => Pt, t0: number, dur: number, lean = 8, height = 1.0, gripL?: (t: number) => Pt): Beat => ({ t: t0, dur, operate: { grip, gripL, lean: () => lean, height: () => height, stance: 0.3 } });
const say = (a: number, b: number, seed: number): Beat[] => [{ t: a - 0.1, face: "talk", dur: b - a + 0.2 }, { t: a - 0.1, talk: win(a, b + 0.05), accents: accents(a, b), seed }];
const W_PLANT: Pt = [-2.6, 0.4, 0.35], U_PLANT: Pt = [4.2, 0.4, 0.35], W_FIELD: Pt = [-3, 0.4, -0.2], U_FIELD: Pt = [3, 0.4, -0.2];

const tracks: Record<string, Beat[]> = {
  wawan: [
    op(SOW_HAND, 0, DISH_DOWN + 0.05, 10, 1.0, DISH_L), { t: 0, attend: W_PLANT, amt: 0.55 }, { t: T.menabur, face: "focus", dur: 1.4 },
    { t: T.haha + 0.1, glance: "ujang", dur: 0.9 }, { t: T.q1e + 0.1, face: "neutral", dur: 1.2 }, { t: T.diam, attend: W_PLANT, amt: 0.6 }, { t: T.cuma, face: "focus", dur: 1.6 },
    { t: T.q2e + 0.1, glance: "ujang", dur: 0.9 }, { t: T.kebun2, face: "laugh", dur: 1.0 },
    { t: T.panen + 0.1, walk: WS, dur: 2.2 }, { t: T.panen + 0.1, attend: null }, { t: T.panen + 2.4, attend: "kades", amt: 0.5 },
    op((t) => handle(WBASKET(t), 0.03), W_LIFT - 0.3, W_HUNG - W_LIFT + 0.4, 28, 0.88, (t) => handle(WBASKET(t), -0.05)), { t: T.ker0, face: "focus", dur: 0.8 },
    { t: SLAM + 0.02, face: "surprise", dur: 1.0 }, { t: SLAM + 0.02, lean: -10 }, { t: SLAM + 0.5, lean: 0 },
    op((t) => handle(WBASKET(t), 0.03), W_DRAG - 0.2, 0.95, 30, 0.86, (t) => handle(WBASKET(t), -0.05)), { t: W_DRAG + 0.8, face: "laugh", dur: 1.0 },
    { t: T.ker1 + 0.1, glance: "ujang", dur: 1.0 }, { t: T.buahnya, face: "neutral", dur: 1.2 },
    { t: cutawayAt[0] + 0.6, walk: W_AT, dur: 2.2 }, { t: cutawayAt[0] + 0.6, attend: null }, { t: cutawayAt[0] + 3.0, attend: W_PLANT, amt: 0.4 },
    op(SOW_HAND, DISH_UP - 0.2, TOTAL - DISH_UP + 0.3, 10, 1.0, DISH_L),
    { t: T.jatuh - 0.05, hop: 1, dur: 0.6, laugh: true }, { t: T.jatuh - 0.05, face: "laugh", dur: 1.2 }, { t: T.jatuh + 0.1, attend: "kades", amt: 0.5 },
    { t: T.datang2, glance: "ujang", dur: 1.2 }, { t: T.minta + 0.05, face: "laugh", dur: 0.9 }, { t: T.abuE + 0.1, attend: W_PLANT, amt: 0.55 },
  ],
  ujang: [
    { t: 0, attend: U_FIELD, amt: 0.4 }, { t: T.kang0 - 0.1, stance: "hip", hand: "l" }, { t: T.kang0, attend: null }, { t: T.kang0, face: "laugh", dur: 0.9 },
    op(PAT, T.sekarung - 0.2, T.penuh0 - T.sekarung + 0.6, 6, 1.0), { t: T.sekarung, face: "focus", dur: 0.9 },
    { t: T.haha - 0.1, hop: 2, dur: 1.2, laugh: true }, { t: T.haha - 0.05, face: "laugh", dur: 1.6 }, { t: T.haha, attend: "wawan", amt: 0.6 },
    { t: T.q1 - 0.15, point: W_PLANT, dur: T.q1e - T.q1 + 0.4, hand: "l", lean: -8, dip: 0.04 }, ...say(T.q1, T.q1e, 5), { t: T.q1e + 0.1, face: "laugh", dur: 1.0 },
    { t: T.q1e + 0.5, stance: "chest", hand: "r" },
    { t: T.daun - 0.1, glance: U_PLANT, dur: 1.2 }, { t: T.kuning, face: "surprise", dur: 1.0 },
    { t: T.dia - 0.2, body: "crouch", dur: T.q2 - T.dia - 0.1, lean: 16 }, op(THROW, T.dia, T.q2 - T.dia - 0.15, 18, 0.7), { t: T.dia, attend: U_PLANT, amt: 0.6 }, { t: T.tambah, face: "focus", dur: 1.0 },
    ...say(T.q2, T.q2e, 11), { t: T.q2 - 0.1, point: U_PLANT, dur: T.q2e - T.q2 + 0.3, hand: "l", lean: -6, dip: 0.03 },
    { t: T.kebun2 + 0.2, glance: W_FIELD, dur: 1.4 }, { t: T.kebun2 + 0.3, face: "neutral", dur: 1.0 },
    { t: T.hari + 0.6, walk: US, dur: 3.2 }, { t: T.hari + 0.6, attend: null }, { t: T.hari + 3.9, attend: "kades", amt: 0.4 },
    { t: SLAM + 0.05, face: "surprise", dur: 1.2 }, { t: SLAM + 0.05, hop: 1, dur: 0.5 },
    op((t) => handle(UBASKET(t), -0.03), U_LIFT - 0.3, U_HUNG - U_LIFT + 0.45, 26, 0.88, (t) => handle(UBASKET(t), 0.05)), { t: T.ker1, face: "focus", dur: 1.0 },
    { t: T.setengah - 0.1, face: "surprise", dur: 1.4 }, { t: T.buahnya, lean: 10 }, { t: T.mungil + 0.2, lean: 0 },
    { t: cutawayAt[0] + 0.8, walk: U_PRE, dur: 1.0 }, { t: cutawayAt[0] + 0.8, attend: null },
    { t: T.jatuh, glance: "wawan", dur: 1.2 }, { t: T.jatuh + 0.1, face: "neutral", dur: 1.4 },
    { t: T.besoknya + 0.05, walk: U_END, dur: 2.8 }, { t: T.besoknya + 0.05, attend: null }, { t: T.besoknya + 2.95, attend: "wawan", amt: 0.6 },
    { t: T.minta - 0.05, face: "neutral", dur: 1.0 },
  ],
  kades: [
    { t: 0, attend: W_FIELD, amt: 0.3 }, { t: T.rebutan, glance: U_FIELD, dur: 1.0 }, { t: T.lima - 0.1, face: "focus", dur: 1.0 },
    { t: T.hajatan - 0.1, stance: "chest", hand: "r" }, { t: T.hajatan, attend: null }, { t: T.hajatan + 0.1, face: "laugh", dur: 1.0 },
    { t: T.haha + 0.1, glance: "ujang", dur: 1.2 }, { t: T.q1e + 0.1, glance: "wawan", dur: 1.2 },
    { t: T.pak1, walk: K_SC, dur: 2.2 }, { t: T.pak1, attend: null },
    op(RING, T.pak1 - 0.3, cutawayAt[0] - T.pak1 + 0.2, 6, 1.0, (t) => { const r = RING(t); return [r[0] - 0.06, r[1] + 0.01, r[2]]; }),
    { t: T.pak1 + 2.4, attend: "wawan", amt: 0.4 }, { t: T.ker0 + 0.3, face: "focus", dur: 1.0 },
    { t: SLAM, face: "surprise", dur: 1.6 }, { t: SLAM, body: "crouch", dur: 0.55, lean: 18 },
    { t: T.ker1 + 0.2, attend: "ujang", amt: 0.5 }, { t: T.setengah, face: "neutral", dur: 1.2 }, { t: T.buahnya + 0.2, glance: [UB0[0], 0.6, UB0[2]], dur: 1.0 },
    { t: cutawayAt[0] + 0.5, walk: K_END, dur: 1.4 }, { t: cutawayAt[0] + 0.5, attend: null },
    { t: T.pesanan - 0.05, point: "wawan", dur: 1.4, hand: "r", lean: -8, dip: 0.04 }, { t: T.pesanan, face: "laugh", dur: 1.4 }, { t: T.pesanan, attend: "wawan", amt: 0.6 },
    { t: T.datang2, glance: "ujang", dur: 1.6 },
  ],
  bocah: [
    { t: 0, attend: W_PLANT, amt: 0.5 }, { t: T.abu0, face: "surprise", dur: 0.8 },
    { t: T.haha + 0.05, hop: 1, dur: 0.6, laugh: true }, { t: T.haha + 0.05, face: "laugh", dur: 1.0 }, { t: T.haha + 0.7, attend: "ujang", amt: 0.5 }, { t: T.haha + 0.7, stance: "chest", hand: "r" },
    { t: T.cuma, glance: W_PLANT, dur: 1.2 },
    { t: T.rontok, glance: U_PLANT, dur: 1.2 }, { t: T.rontok + 0.1, face: "surprise", dur: 1.0 },
    { t: T.kebun2 + 0.3, glance: W_FIELD, dur: 1.2 },
    { t: SLAM + 0.08, hop: 1, dur: 0.6 }, { t: SLAM + 0.08, face: "surprise", dur: 1.2 },
    { t: T.jatuh + 0.1, hop: 1, dur: 0.6, laugh: true }, { t: T.jatuh + 0.1, face: "laugh", dur: 1.2 }, { t: T.besoknya + 0.4, attend: "ujang", amt: 0.5 },
  ],
};
export const cast = makeCast(members, tracks, SOLIDS);
place = cast.place;

// ---------- the target list (B86 e2), from words.json --------------------------------------------------------------------------------------------------
// 0.00 Mas Wawan menabur (person sowing)   1.32 abu tungku ke kebun cabainya (insert: the ash falling on the plant)   3.34 kebun sebelah (aerial: the two beds)
// 4.52 Kang Ujang, pupuknya mahal (medium, by his bag)   6.90 sekarung penuh (insert: the bag)   8.30 rebutannya: pesanan lima puluh kilo cabai (wide high: both beds)
// 11.14 hajatan Pak Kades (low: Kades at the lane)   12.60 Hahaha, Kang Ujang ngakak (close)   14.46 "Kebun kok dikasih kotoran tungku?" (Ujang points, a pan)
// 15.52 kotoran tungku (insert: the stove and its ash)   16.56 Mas Wawan diam (close, low)   18.12 cuma segenggam abu tiap pohon (top-down insert)
// 20.50 dua minggu lewat (wide high, pill)   21.82 daun cabai Kang Ujang menguning (insert: yellow leaves)   23.36 bunganya rontok (insert: flowers falling)
// 24.68 dia tambah pupuk lagi (medium: Ujang crouched throwing)   26.14 "Kurang makan aja!" (close)   27.62 kebun Mas Wawan tetap hijau (wide)
// 29.42 hari panen (aerial)   31.44 Pak Kades datang bawa timbangan (track the walker)   33.28 keranjang Mas Wawan (medium: the lift)
// 34.16 penuh cabai merah (wide: the scale slams down)   36.08 keranjang Kang Ujang (medium)   37.76 setengah (insert: the dial)   38.76 buahnya mungil (insert: the basket)
// 40.86 .. 52.04 cut-away (the soil)   52.12 pesanan jatuh ke Mas Wawan (Kades points, a pan)   54.64 Kang Ujang datang bawa baskom kosong, minta abu (the hook framing)
const WAWAN_P = { pos: V(-2.6, 0, 1.02), h: 1.65 };   // W_AT
export const HOOK_CAM = frame(WAWAN_P, "medium", "eye", { side: 24 });

const C1 = frame({ pos: V(-2.55, 0.15, 0.4), h: 0.75 }, "insert", "high", { w: 1.5, side: 150 });                   // abu tungku ke kebun cabainya
const C2 = lens(frame({ pos: V(0, 0, -0.4), h: 1.6 }, "aerial", "high", { side: 10 }), 60);                     // kebun sebelah (aerial, wide lens)
const C3 = frame({ pos: V(4.0, 0, 1.0), h: 1.65 }, "medium", "threeq", { side: -28 });                           // Kang Ujang, pupuknya mahal
const C4 = frame({ pos: V(4.5, 0, 1.05), h: 0.7 }, "insert", "eye", { w: 1.3, side: -20 });                       // sekarung penuh
const C5 = frame({ pos: V(0, 0, -0.4), h: 2.6 }, "wide", "high", { side: -6 });                                  // rebutannya: lima puluh kilo cabai
const C6 = frame({ pos: V(0.3, 0, 3.6), h: 1.75 }, "medium", "low", { side: 18 });                                // hajatan Pak Kades (low)
const C7 = frame({ pos: V(3.85, 0, 1.05), h: 1.65 }, "close", "eye", { side: -14 });                              // Hahaha, Kang Ujang ngakak
const C8 = frame({ pos: V(3.7, 0, 1.05), h: 1.65 }, "medium", "threeq", { side: -36 });                           // "Kebun kok dikasih kotoran tungku?" (a pan left)
const C9 = frame({ pos: V(-6.1, 0, -0.3), h: 0.9 }, "insert", "eye", { w: 1.9, side: 40 });                       // kotoran tungku
const C10 = frame(WAWAN_P, "close", "low", { side: -30 });                                                         // Mas Wawan diam (low)
const C11 = frame({ pos: V(-3.3, 0.15, -0.45), h: 0.2 }, "insert", "top", { w: 1.2 });                              // cuma segenggam abu tiap pohon (top-down)
const C12 = frame({ pos: V(0, 0, -0.3), h: 1.4 }, "wide", "high", { side: 34 });                                  // dua minggu lewat
const C13 = frame({ pos: V(3.3, 0.15, 0.35), h: 0.7 }, "insert", "threeq", { w: 1.3, side: -24 });                // daun cabai Kang Ujang menguning
const C14 = frame({ pos: V(2.4, 0.15, 0.35), h: 0.7 }, "insert", "eye", { w: 1.0, side: 12 });                    // bunganya rontok (a tilt down)
const C15 = frame({ pos: V(4.1, 0, 0.95), h: 1.2 }, "medium", "threeq", { side: -40 });                           // dia tambah pupuk lagi
const C16 = frame({ pos: V(3.85, 0, 1.05), h: 1.65 }, "close", "eye", { side: 16 });                               // "Kurang makan aja!"
const C17 = frame({ pos: V(-3.0, 0, 0.2), h: 1.4 }, "wide", "eye", { side: -16 });                                // kebun Mas Wawan tetap hijau (a slow truck)
const C17B = frame({ pos: V(-2.4, 0, 0.2), h: 1.4 }, "wide", "eye", { side: -16 });
const C18 = lens(frame({ pos: V(0, 0, 1.2), h: 1.7 }, "aerial", "high", { side: -14 }), 58);                     // hari panen (aerial)
const C19 = frame({ pos: V(0.3, 0, 3.6), h: 1.75 }, "medium", "threeq", { side: 30 });                            // Pak Kades datang bawa timbangan (track)
const C19B = frame({ pos: V(0.15, 0, 2.55), h: 1.75 }, "medium", "threeq", { side: 30 });
const C20 = frame({ pos: V(-0.25, 0, 1.75), h: 1.6 }, "medium", "threeq", { side: -30 });                         // keranjang Mas Wawan (the lift)
const C21 = frame({ pos: V(0.0, 0, 1.75), h: 1.5 }, "wide", "eye", { side: 6 });                                   // penuh cabai merah: the scale slams down
const C22 = frame({ pos: V(0.4, 0, 1.75), h: 1.6 }, "medium", "threeq", { side: 32 });                            // keranjang Kang Ujang
const C23 = frame({ pos: V(0.1, 1.12, 1.76), h: 0.22 }, "insert", "eye", { w: 0.6, side: 0 });                    // setengah (the dial)
const C24 = frame({ pos: V(0.1, 0.55, 1.78), h: 0.4 }, "insert", "high", { w: 0.9, side: 10 });                   // buahnya mungil (the hung basket)
const C25 = frame({ pos: V(-1.8, 0, 1.6), h: 1.7 }, "medium", "threeq", { side: 22 });                            // pesanan jatuh ke Mas Wawan (a pan to Wawan)

export const shots: Shot[] = [
  // PULL-OUT: a slow pull back from Wawan sowing ash over his chili
  { from: 0, target: "Mas Wawan menabur abu tungku", a: HOOK_CAM, b: dolly(HOOK_CAM, -0.05), ease: "io" },
  // PUSH-IN: down onto the ash falling round the plant
  { from: T.abu0 - 0.08, target: "abu tungku ke kebun cabainya (insert)", a: C1, b: dolly(C1, 0.07), ease: "out" },
  // CRANE: the aerial over the two beds (wide lens, B117 a)
  { from: T.kebun0 - 0.1, target: "kebun sebelah (aerial)", a: C2, b: dolly(C2, 0.035), ease: "lin" },
  // ORBIT: round Ujang by his bag
  { from: T.kang0 - 0.1, target: "Kang Ujang, pupuknya mahal", a: C3, b: orbit(C3, 9), ease: "io" },
  // PUSH-IN: on the full bag he pats
  { from: T.sekarung - 0.1, target: "sekarung penuh (insert)", a: C4, b: dolly(C4, 0.06), ease: "out" },
  // ORBIT: high over both beds, the prize
  { from: T.rebutan - 0.1, target: "rebutannya: lima puluh kilo cabai (wide, high)", a: C5, b: orbit(C5, 7), ease: "lin" },
  // LOW-ANGLE: Pak Kades at the lane
  { from: T.hajatan - 0.1, target: "hajatan Pak Kades (low)", a: C6, b: dolly(C6, 0.05), ease: "out" },
  // PUSH-IN: close on the laugh
  { from: T.haha - 0.1, target: "Hahaha, Kang Ujang ngakak", a: C7, b: dolly(C7, 0.05), ease: "out" },
  // PAN: from Ujang to the ash he points at
  { from: T.q1 - 0.15, target: "Kebun kok dikasih kotoran tungku? (Ujang points)", a: C8, b: tiltTo(C8, V(3.05, 0.85, 0.95)), ease: "io" },
  // HOLD: the clay stove and its grey ash
  { from: T.kotoran - 0.1, target: "kotoran tungku (insert)", a: C9, b: C9, ease: "io" },
  // LOW-ANGLE: a low push on the silent man
  { from: T.mas2 - 0.1, target: "Mas Wawan diam (close, low)", a: C10, b: dolly(C10, 0.06), ease: "out" },
  // CRANE: top-down, a slow descent on the handful of ash round one plant
  { from: T.cuma - 0.1, target: "cuma segenggam abu tiap pohon (top-down)", a: C11, b: dolly(C11, 0.08), ease: "in" },
  // ORBIT: high over the beds, two weeks later
  { from: T.dua - 0.1, target: "dua minggu lewat (wide, high)", a: C12, b: orbit(C12, -7), ease: "lin" },
  // PUSH-IN: Ujang's leaves turning yellow
  { from: T.daun - 0.1, target: "daun cabai Kang Ujang menguning (insert)", a: C13, b: dolly(C13, 0.07), ease: "out" },
  // TILT: down with the falling flowers
  { from: T.bunganya - 0.1, target: "bunganya rontok (insert)", a: C14, b: tiltTo(C14, V(2.4, 0.2, 0.35)), ease: "in" },
  // ORBIT: round Ujang throwing more fertiliser
  { from: T.dia - 0.1, target: "dia tambah pupuk lagi", a: C15, b: orbit(C15, 8), ease: "io" },
  // HOLD: close on the shout
  { from: T.q2 - 0.15, target: "Kurang makan aja!", a: C16, b: C16, ease: "io" },
  // TRUCK: along Wawan's green bed
  { from: T.kebun2 - 0.1, target: "kebun Mas Wawan tetap hijau (wide)", a: C17, b: C17B, ease: "io" },
  // PULL-OUT: the harvest day from above
  { from: T.hari - 0.1, target: "hari panen (aerial)", a: C18, b: dolly(C18, -0.03), ease: "lin" },
  // TRUCK: track Pak Kades walking in with the scale
  { from: T.pak1 - 0.1, target: "Pak Kades datang bawa timbangan (track)", a: C19, b: C19B, ease: "lin" },
  // ORBIT: Wawan lifts his basket onto the hook
  { from: T.ker0 - 0.1, target: "keranjang Mas Wawan", a: C20, b: orbit(C20, 7), ease: "io" },
  // PULL-OUT: wide on the scale slamming down (the punch comes from SceneDef.shake)
  { from: T.penuh - 0.14, target: "penuh cabai merah (wide)", a: C21, b: dolly(C21, -0.05), ease: "out" },
  // PUSH-IN: Ujang hangs his basket
  { from: T.ker1 - 0.1, target: "keranjang Kang Ujang", a: C22, b: dolly(C22, 0.05), ease: "io" },
  // HOLD: the dial, barely moved
  { from: T.setengah - 0.15, target: "setengah (insert: the dial)", a: C23, b: C23, ease: "io" },
  // CRANE: down into the half-empty basket
  { from: T.buahnya - 0.1, target: "buahnya mungil (insert)", a: C24, b: dolly(C24, 0.07), ease: "in" },
  // HOLD: under the cut-away
  { from: T.rahasia - 0.1, target: "(cut-away: the soil)", a: C12, b: C12, ease: "io" },
  // PAN: from Kades to Wawan as he points
  { from: T.pesanan - 0.08, target: "pesanan jatuh ke Mas Wawan", a: C25, b: tiltTo(C25, V(-2.6, 0.95, 1.02)), ease: "io" },
  // CRANE: down onto the hook framing as Ujang comes with an empty basin: the loop
  { from: T.besoknya - 0.1, target: "Kang Ujang datang bawa baskom kosong, minta abu (the hook framing)", a: frame(WAWAN_P, "medium", "threeq", { side: 24 }), b: HOOK_CAM, ease: "io" },
];
export const outroShots: Shot[] = [{ from: 0, target: "Mas Wawan menabur abu tungku", a: HOOK_CAM }];
