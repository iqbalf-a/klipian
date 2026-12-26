/* Tukang jalan yang menggergaji jalan beton barunya: the cast, the blocking and the shot list (pure, no React), on the ricks3 kit.
   A made-up story with one true fact. A city street gets two new concrete lanes: Mas Dirga (left) saws eleven straight grooves across his, Bang Kohar (right)
   leaves his smooth and laughs. Two days later Kohar's lane cracks wherever it likes; he hides it under a red carpet. Dirga's cracked too, inside his grooves.
   From above (x to the right, z to the camera): Dirga's slab x -3.05 .. -0.35, Kohar's 0.35 .. 3.05, both z -14 .. 3.6, top at y 0, 0.24 m thick; between them a
   gravel strip, open as a trench in front (z > 0.9) so the sawn edge of Dirga's slab shows, with a plank bridge at z 0.2 .. 0.8. Pavements to |x| 4.6, shop-houses
   behind them, a cross street with traffic at z -20, towers. Eleven grooves run across Dirga's slab, 1.5 m apart, the first at z 2.4.
   All times come from the voice (words.json) by word through wa/wb. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, type Cam, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

/** the start / the end of the n-th time the voice says a word (words.json) */
const said = (w: string, n: number) => { const hit = WORDS.filter((x) => x.w === w)[n]; if (!hit) throw new Error(`the voice does not say ${w} (${n})`); return hit; };
export const wa = (w: string, n = 0) => said(w, n).a, wb = (w: string, n = 0) => said(w, n).b;
export const LOOP_AT = wb("lagi."), TOTAL = LOOP_AT + 0.7;
/** the loop: from here to the end the picture is the hook's own street in the seconds BEFORE frame 0 (time runs up to 0), so the last frame is the one before the first */
export const LOOP_IN = wa("Dirga", 3) - 0.1;
const PUSH = -0.6;   // he is already walking when the video begins, so no step starts on the seam
const IGNITE = wa("menyalakan") - TOTAL;   // the engine catches on "menyalakan"
const c01 = (v: number) => Math.min(1, Math.max(0, v));
export const sm = (u: number) => { const k = c01(u); return k * k * (3 - 2 * k); };
export const span = (t: number, a: number, b: number) => c01((t - a) / (b - a));
const mix = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];

/** the story's moments (words of words.json) */
export const T = {
  mulai: wa("Mas"),
  gergaji: wa("menggergaji"), beton: wa("beton"), baru: wa("yang"), seberang: wa("Di"), kohar1: wa("Bang"), rapi: wa("Yang"), proyek: wa("dapat"), ngakak: wa("Kohar", 1), q1: wa('"Jalan'), mau: wa("Mau"), q1e: wb('dibagi-bagi?"'),
  dirga1: wa("Dirga", 1), sebelas: wa("Sebelas"), potong: wa("potong,"), dalam: wa("dalamnya"), betonE: wb("beton."), mulus: wa("Jalur"), warga: wa("Warga"), dua: wa("Dua"), garis: wa("garis"), makin: wa("Makin"), belok: wa("berbelok"), mana: wb("mana-mana."),
  kohar2: wa("Kohar", 3), gelar: wa("menggelar"), merah: wb("merah."), q2: wa('"Biar'), q2e: wb('Pak!"'), pengawas: wa("Pengawas"), singkap: wa("menyingkap"), toleh: wa("lalu"), jalurD: wa("jalur", 2), bersih: wa("Permukaannya"), bersihE: wb("bersih."),
  dirga2: wa("Dirga", 2), senter: wa("menyenter"), q3: wa('"Retak'), tuh: wa("Tuh,"), q3e: wb('dalam."'), rahasia: wa("Rahasianya,"), susut: wa("menyusut"), retak: wa("retak."), alur: wa("Alur"), lemah: wa("garis", 1), situ: wa("muncul", 1), lurus: wa("lurus", 1), sembunyi: wa("tersembunyi."),
  jatuh: wa("Proyek"), keDirga: wa("jatuh"), kohar3: wa("Kohar", 4), gotong: wa("menggotong"), q4: wa('"Tukar'), q4e: wb('Mas?"'), dirga3: wa("Dirga", 3), nyala: wa("menyalakan"),
};
/** the second day: the truck, the wet concrete and the crowd are gone, the saw is parked again at the first groove */
export const DAY3 = T.dua - 0.1;
/** the cut-away covers the frame between these times */
export const CUT: [number, number] = [T.rahasia - 0.1, T.lurus - 0.09];
/** the crack in the cut splits the picture open and the card is inside it */
export const RIFT = [T.rahasia - 0.45, T.rahasia + 0.05] as const;
export const inCut = (t: number) => t >= RIFT[0] && t < CUT[1];

// ---------- the people (new for this video) ----------
const base = { skin: "#ffffff", face: "ricks", detail: true } as const;
export const DIRGA: Person = { ...base, face: "ricks", role: "tukang", head: "lonjong", eyeSize: 1.18, eyeGap: 0.98, eyeHigh: 0.42, lids: 0.32, mouthW: 0.82, brow: "lurus", hair: "short", hairColor: "#1b1512", hat: "hardhat", hatColor: "#2f8fd8", shirt: "#f4ead2", shirt2: "#ff7a1f", garment: "vest", pants: "#33406a", shoe: "#5a3b26", build: "slim" };
export const KOHAR: Person = { ...base, face: "ricks", role: "tukang", head: "lebar", eyeSize: 0.86, eyeGap: 1.18, eyeHigh: -0.2, lids: 0.08, mouthW: 1.32, mark: "lesung", brow: "tebal", hair: "keriting", hairColor: "#2a1610", hat: "hardhat", hatColor: "#f7f3ea", shirt: "#8f2f6a", shirt2: "#b9dc3c", garment: "vest", pants: "#4b3a34", shoe: "#22222a", build: "round" };
export const PENGAWAS: Person = { ...base, face: "ricks", role: "petugas", head: "kotak", eyeSize: 1.0, eyeGap: 0.84, eyeHigh: 0.7, lids: 0.18, mouthW: 1.02, mark: "tahi", brow: "kacang", hair: "belah", hairColor: "#17131a", shirt: "#a9d3e6", shirt2: "#1f4f7f", garment: "service", pants: "#26344c", shoe: "#1a1a1e", build: "normal", idcard: "#e2362e", patch: "PU" };
const P = (o: Omit<Person, "skin" | "face">): Person => ({ ...base, ...o });
const EXTRAS: [string, [number, number], number, Person][] = [
  ["sopir", [4.15, 0.35], 0.48, P({ role: "sopir", head: "bulat", eyeSize: 0.78, eyeGap: 1.04, eyeHigh: 0.1, lids: 0.38, mouthW: 1.2, stubble: true, brow: "pendek", hair: "acak", hairColor: "#241a16", hat: "cap", hatColor: "#1f7a5c", shirt: "#e7b23a", shirt2: "#a8721c", garment: "buttons", pants: "#2c2f36", shoe: "#6a4a30", build: "round" })],
  ["foto1", [3.42, -1.9], 0.47, P({ role: "mahasiswa", head: "lancip", eyeSize: 1.28, eyeGap: 1.1, eyeHigh: -0.55, lids: 0, mouthW: 0.9, brow: "lengkung", hair: "jambul", hairColor: "#4a2a18", shirt: "#ff6f91", shirt2: "#c43f66", garment: "tee", pants: "#22566a", shoe: "#f0ece0", build: "slim", backpack: "#f2c230" })],
  ["foto2", [3.42, -5.2], 0.48, P({ role: "pegawai", head: "kotak", eyeSize: 0.92, eyeGap: 1.24, eyeHigh: 0.3, lids: 0.22, mouthW: 0.84, brow: "pendek", hair: "sapuan", hairColor: "#201820", shirt: "#cfe8b8", shirt2: "#93b87a", garment: "buttons", pants: "#5a3a5c", shoe: "#2a1c16", build: "normal", tie: "#d8542a", idcard: "#1f8a8a" })],
  ["foto3", [3.42, -7.6], 0.46, P({ role: "warga", head: "lebar", eyeSize: 1.14, eyeGap: 0.88, eyeHigh: 0.55, lids: 0.05, mouthW: 1.12, mark: "codet", brow: "garis", hair: "undercut", hairColor: "#15131a", hat: "beanie", hatColor: "#ff9a2e", shirt: "#3c4fb8", shirt2: "#24307c", garment: "jacket", pants: "#8a7a5a", shoe: "#e23c3c", build: "slim" })],
  ["pedagang", [-4.3, -1.9], 0.48, P({ role: "penjual", head: "lonjong", eyeSize: 0.82, eyeGap: 0.86, eyeHigh: -0.75, lids: 0.12, mouthW: 1.26, brow: "kacang", hair: "cepak", hairColor: "#2a201a", hat: "peci", hatColor: "#1a1822", shirt: "#7ad0c0", shirt2: "#f7efd8", garment: "apron", pants: "#6a2f2f", shoe: "#2f2a28", build: "normal", rag: "#d8433a" })],
  ["jalan1", [-3.55, -8.6], 0.47, P({ role: "kurir", head: "bulat", eyeSize: 1.06, eyeGap: 0.82, eyeHigh: 0.85, lids: 0.3, mouthW: 0.98, mark: "bintik", brow: "tebal", hair: "short", hairColor: "#2c1c14", hat: "cap", hatColor: "#7a3fc0", shirt: "#c8f04a", shirt2: "#6f8f1c", garment: "jacket", pants: "#1f1f2a", shoe: "#d8d2c4", build: "normal", backpack: "#7a3fc0" })],
  ["jalan2", [3.55, -12.5], 0.47, P({ role: "guru", head: "lancip", eyeSize: 0.9, eyeGap: 0.98, eyeHigh: -0.1, lids: 0.4, mouthW: 1.16, mark: "tahi", brow: "lurus", hair: "belah", hairColor: "#3a2a20", shirt: "#b87840", shirt2: "#7a4a22", garment: "koko", pants: "#26402f", shoe: "#1c1a1c", build: "slim", idcard: "#f2c230" })],
  ["jalan3", [-3.5, -3.6], 0.42, P({ role: "pelajar", head: "bulat", headAspect: 0.86, eyeSize: 1.3, eyeGap: 1.2, eyeHigh: 0.2, lids: 0.15, mouthW: 0.8, brow: "lengkung", hair: "fringe", hairColor: "#17120f", shirt: "#f8f7f2", shirt2: "#dfe4ea", garment: "school", pants: "#b0382c", shoe: "#16161a", build: "slim", backpack: "#1f9a8a" })],
  ["jalan4", [4.1, -7.6], 0.48, P({ role: "warga", head: "kotak", eyeSize: 1.22, eyeGap: 1.06, eyeHigh: -0.95, lids: 0.25, mouthW: 1.34, brow: "garis", hair: "cepak", hairColor: "#1c1614", hat: "peci", hatColor: "#231a28", shirt: "#f2f0e6", shirt2: "#c9b88a", garment: "koko", pants: "#3f6fae", shoe: "#7a5232", build: "round" })],
  ["kakek", [-4.25, -6.4], 0.46, P({ role: "kakek", head: "lebar", headAspect: 1.04, eyeSize: 0.8, eyeGap: 1.02, eyeHigh: 0.9, lids: 0.36, mouthW: 0.9, mustache: true, brow: "tebal", hair: "bald", hairColor: "#ded8cc", shirt: "#d05a5a", shirt2: "#8f2f33", garment: "buttons", pants: "#c8b48a", shoe: "#3a2a20", build: "slim" })],
  ["kuli", [2.75, -2.6], 0.47, P({ role: "tukang", head: "lancip", eyeSize: 1.02, eyeGap: 1.24, eyeHigh: 0.0, lids: 0.28, mouthW: 0.94, stubble: true, brow: "kacang", hair: "jabrik", hairColor: "#33201a", hat: "hardhat", hatColor: "#ffcf2e", shirt: "#2c8f5a", shirt2: "#e8e2d2", garment: "vest", pants: "#7a6a52", shoe: "#2a2a30", build: "normal" })],
];

// ---------- places ----------
export const LANE = { d: [-3.05, -0.35] as [number, number], k: [0.35, 3.05] as [number, number], z: [-14, 3.6] as [number, number] };
export const GROOVE_Z = Array.from({ length: 11 }, (_, i) => 2.4 - 1.5 * i), GROOVE_W = 0.06, GROOVE_H = 0.08, SLAB_H = 0.24;
export const CROSS_ST: [number, number] = [-23.4, -17.2];
export const BOARD: Pt = [4.2, 0, 2.7];
const wrap = (v: number) => ((v % 60) + 60) % 60;
export const MOVERS: { id: string; kind: "angkot" | "motor"; look: number; at: (t: number) => [number, number] }[] = [
  { id: "angkot1", kind: "angkot", look: 0, at: (t) => [-30 + wrap(2.1 * t + 29), -21.6] }, { id: "motor1", kind: "motor", look: 0, at: (t) => [-30 + wrap(2.1 * t + 36), -21.6] },
  { id: "angkot2", kind: "angkot", look: 1, at: (t) => [-30 + wrap(2.1 * t + 55), -21.6] }, { id: "motor2", kind: "motor", look: 1, at: (t) => [-30 + wrap(2.1 * t + 12), -21.6] },
  { id: "angkot3", kind: "angkot", look: 2, at: (t) => [30 - wrap(2.4 * t + 25), -19.0] }, { id: "motor3", kind: "motor", look: 2, at: (t) => [30 - wrap(2.4 * t + 34), -19.0] }, { id: "motor4", kind: "motor", look: 0, at: (t) => [30 - wrap(2.4 * t + 54), -19.0] },
];
/** B140 b: ground where the story's own things lie: the two slabs, the material yard in front, the cross street, the shop row across it (2 to 4 floors: it hides
    all the ground behind it up to the towers; the checker knows `House` only, not `Ruko`) */
export const FILLED = [{ x: LANE.d, z: LANE.z }, { x: LANE.k, z: LANE.z }, { x: [-0.35, 0.35] as [number, number], z: LANE.z }, { x: [-6.3, 6.3] as [number, number], z: [3.6, 9] as [number, number] }, { x: [-32, 32] as [number, number], z: CROSS_ST }, { x: [-22, 20] as [number, number], z: [-70, -24.5] as [number, number] }];

// ---------- moving things, shared with world.tsx ----------
/** the blade's x: it creeps along the first groove in the hook, waits while Kohar laughs, cuts the edge through on "potong"; from the second day it is back for the loop */
const S0 = -1.75, S1 = -1.2, S2 = -0.42, SAW_A = T.sebelas - 1.6, SAW_B = T.dalam + 0.1;
export const sawX = (t: number) => t >= DAY3 || t < PUSH ? S0 : t < 3.5 ? S0 + (S1 - S0) * ((t - PUSH) / (3.5 - PUSH)) : S1 + (S2 - S1) * span(t, SAW_A, SAW_B);
export const sawOn = (t: number) => (t > IGNITE - 0.05 && t < 9.6) || (t > SAW_A - 0.5 && t < SAW_B + 0.3), sawCuts = (t: number) => (t > IGNITE + 0.1 && t < 3.5) || (t > SAW_A && t < SAW_B);
export const SAW_Z = GROOVE_Z[0] - 0.16, HANDLE = -0.72, BODY = -1.08;
/** how far groove i is cut (0..1 of the lane): the first with the saw, the other ten one after another on "sebelas alur lurus" */
export const cutTo = (i: number, t: number) => i === 0 ? c01((t >= DAY3 ? 1 : (sawX(t) - LANE.d[0]) / (LANE.d[1] - LANE.d[0]))) : sm(span(t, T.sebelas + 0.02 + (10 - i) * 0.165, T.sebelas + 0.3 + (10 - i) * 0.165));
export const cutCount = (t: number) => Math.max(1, GROOVE_Z.filter((_, i) => i > 0 && cutTo(i, t) > 0.5).length + 1);
/** Kohar's cracks grow from "garis tipis" to "ke mana-mana" */
export const crackAt = (t: number) => 0.3 * sm(span(t, T.garis, T.garis + 1.3)) + 0.7 * span(t, T.makin, T.mana + 0.2);
/** the red carpet: its roll runs from the back to the front edge */
export const CARPET = { x: [0.72, 2.72] as [number, number], back: -1.7, front: 2.55 }, ROLL0 = T.gelar - 0.55, ROLL1 = T.q2 - 0.1;
export const rollZ = (t: number) => CARPET.back + (CARPET.front - CARPET.back) * (1 - (1 - span(t, ROLL0, ROLL1)) ** 1.35);
/** the inspector folds the front end back: how much of the carpet (m) is lifted off, and the height of the held edge */
export const foldBy = (t: number) => 1.5 * sm(span(t, T.singkap - 0.05, T.singkap + 0.8)), foldUp = (t: number) => 1 - 0.75 * sm(span(t, T.jalurD + 0.2, T.jalurD + 0.9));
export const carpetOn = (t: number) => t > ROLL0 - 0.8 && t < T.jatuh - 0.2;
/** the torch: Dirga crouches behind the second groove and leans the beam into it */
export const TORCH_AT: Pt = [-1.42, 0.36, 0.86], BEAM_TO: Pt = [-0.98, -0.07, 0.9];
export const torchOn = (t: number) => t >= T.dirga2 - 0.3 && t < RIFT[1];
/** the plan roll the inspector hands to Dirga */
const GIVE: Pt = [-1.17, 0.86, 0.62], HAND = T.keDirga + 0.1;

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
const HANDLES = (t: number): Pt => [sawX(t) + HANDLE, 0.74, SAW_Z + 0.08];
const DZ = SAW_Z - 0.06, D0: [number, number] = [S0 + BODY, DZ], D1: [number, number] = [S1 + BODY, DZ], D2: [number, number] = [S2 + BODY, DZ], DT: [number, number] = [-1.78, 0.62];
const KD: [number, number] = [1.45, -0.4], KE: [number, number] = [1.15, 0.2], KF: [number, number] = [1.9, 0.5], ID: [number, number] = [-0.85, -0.85];
const KB: [number, number] = [0.72, 0.62], IA: [number, number] = [3.22, 2.55], IB: [number, number] = [2.98, 1.75], IC: [number, number] = [-0.72, 0.55];
/** Kohar's long float: its blade swims to and fro over the wet concrete in front of him */
export const FLOAT_ON = (t: number) => t < T.rapi + 1.75;
export const FLOAT = (t: number): Pt => [2.02 + 0.12 * Math.sin(t * 1.1), 0, 1.62 + 0.42 * Math.sin(t * 2.1)];
const FGRIP = (t: number): Pt => mix(FLOAT(t), [1.74, 0.78, 0.32], 0.94 + 0.06 * Math.sin(t * 2.1));
/** Kohar brings the rolled carpet at the end, held across his front */
export const LUG0 = T.kohar3 - 0.9, KC: [number, number] = [-0.52, 0.55];
const kStand = (t: number): [number, number] => cast.place("kohar", t);
export const lugAt = (t: number): Pt => { const [x, z] = kStand(t); return [x, 0.62 + 0.012 * Math.sin(t * 9), z + 0.2]; };
export const PLAN = (t: number): Pt | null => t < T.jatuh - 0.2 ? null : t < HAND ? mix([-0.95, 0.72, 0.72], GIVE, sm(span(t, T.jatuh + 0.3, HAND))) : t < T.kohar3 - 0.15 ? mix(GIVE, [-1.42, 0.72, 0.8], sm(span(t, HAND + 0.1, HAND + 0.7))) : null;

const tracks: Record<string, Beat[]> = {
  dirga: [
    op(-5, SAW_B + 5.6, HANDLES, undefined, 7), { t: -5, attend: [0, 0.2, GROOVE_Z[0]], amt: 0.9 }, { t: LOOP_IN - TOTAL, face: "smug", dur: 1.7 }, { t: LOOP_IN - TOTAL + 1.7, face: "focus", dur: 3.4 + TOTAL - LOOP_IN - 1.7 }, { t: PUSH, walk: D1, dur: 3.5 - PUSH },
    { t: 5.2, glance: "kohar", dur: 1.2 }, { t: T.proyek + 0.1, attend: "pengawas", amt: 0.7 }, { t: T.proyek + 1.0, face: "smug", dur: 1.0 },
    { t: T.ngakak + 0.35, attend: "kohar", amt: 0.8 }, { t: T.q1 + 0.8, face: "doubt", dur: 1.5 }, { t: T.dirga1 + 0.15, face: "neutral", dur: 0.7 }, { t: T.dirga1 + 0.9, attend: [0, 0.2, GROOVE_Z[0]], amt: 0.9 }, { t: T.dirga1 + 1.0, face: "smug", dur: 0.85 },
    { t: SAW_A, walk: D2, dur: SAW_B - SAW_A }, { t: T.sebelas, face: "focus", dur: 2.0 },
    ...route(D2, [[-2.0, 1.35], DT], 0.9, SAW_B + 1.2), { t: SAW_B + 3.2, attend: "kohar", amt: 0.7 }, { t: SAW_B + 3.4, stance: "hip" },
    { t: T.dua, attend: [1.7, 0.2, 0.6], amt: 0.7 }, { t: T.pengawas - 0.4, attend: "pengawas", amt: 0.7 }, { t: T.toleh + 0.3, face: "proud", dur: 1.5 }, { t: T.bersih, glance: [-1, 0, 0.9], dur: 1.0 },
    { t: T.dirga2 - 0.45, body: "crouch", dur: CUT[0] - T.dirga2 + 0.5, lean: 12 }, op(T.dirga2 - 0.4, CUT[0] - T.dirga2 + 0.5, () => TORCH_AT, () => [-1.95, 0.42, 0.78], 8), { t: T.dirga2 - 0.3, attend: BEAM_TO, amt: 0.9 },
    { t: T.dirga2, face: "focus", dur: 1.6 }, { t: T.q3 - 0.2, attend: "pengawas", amt: 0.8 }, ...say(94, 96, 31), { t: T.tuh - 0.05, attend: BEAM_TO, amt: 0.8 }, ...say(97, 99, 33),
    { t: CUT[1] + 0.1, attend: "pengawas", amt: 0.8 }, { t: T.jatuh, face: "surprise", dur: 0.9 }, op(HAND - 0.55, 2.2, (t) => t < HAND + 0.1 ? GIVE : PLAN(t) ?? [-1.42, 0.72, 0.8], () => [-2.02, 0.7, 0.7]), { t: T.keDirga + 0.15, face: "laugh", dur: 1.3 },
    ...route(DT, [[-2.35, 1.35], D0], 1.0, T.kohar3 - 0.1), { t: T.gotong + 0.6, attend: "kohar", amt: 0.8 }, { t: T.q4 + 0.7, face: "doubt", dur: 0.8 }, { t: T.dirga3 - 0.1, face: "smug", dur: 1.6 }, op(T.q4e - 0.1, 9, HANDLES, undefined, 7), { t: T.nyala - 0.15, attend: [0, 0.2, GROOVE_Z[0]], amt: 0.9 },
  ],
  kohar: [
    op(-5, T.rapi + 6.6, FGRIP, undefined, 5), { t: -5, attend: [2, 0, 1.7], amt: 0.7 }, { t: T.kohar1, face: "proud", dur: 1.6 }, { t: T.rapi, face: "focus", dur: 1.4 }, { t: T.proyek - 0.1, attend: "pengawas", amt: 0.8 }, { t: T.proyek + 0.4, face: "smug", dur: 1.1 },
    { t: T.proyek + 0.9, walk: KB, dur: 1.0 }, { t: T.proyek + 1.9, attend: [-0.9, 0.1, 2.4], amt: 0.9 },
    { t: T.ngakak - 0.1, face: "laugh", dur: 1.15 }, { t: T.ngakak + 0.1, hop: 0.12, dur: 0.75, laugh: true }, ...say(24, 28, 7), { t: T.q1 + 0.1, point: [-0.9, 0.1, 2.4], dur: 1.6, hand: "l", lean: 8, dip: 0.03 },
    { t: T.mau - 0.15, attend: "dirga", amt: 0.8 }, ...say(29, 30, 9), { t: T.q1e + 0.05, face: "laugh", dur: 1.2 },
    { t: T.mulus - 1.4, walk: [2.55, 0.1], dur: 1.8 }, { t: T.mulus + 0.5, stance: "hip" }, { t: T.mulus + 0.3, face: "proud", dur: 2.0 }, { t: T.warga, attend: "foto1", amt: 0.6 }, { t: T.warga + 0.6, face: "laugh", dur: 1.0 },
    { t: T.dua, attend: [1.4, 0, 1.2], amt: 0.9 }, { t: T.dua, stance: "rest" }, { t: T.garis + 1.2, face: "surprise", dur: 0.9 }, { t: T.makin + 0.25, face: "worried", dur: 1.0 }, { t: T.makin + 1.35, face: "panic", dur: 1.6 }, { t: T.belok, attend: [1.9, 0, -0.6], amt: 0.9 },
    { t: T.mana - 0.1, walk: [1.78, -1.95], dur: 2.1 }, op(ROLL0 - 0.55, 1.1, (t) => [1.9, Math.max(0.3, 0.42), rollZ(t) + 0.02], undefined, 22), { t: ROLL0 - 0.3, face: "panic", dur: 1.9 }, { t: ROLL0 + 0.55, walk: KD, dur: 1.6 },
    { t: T.q2 - 0.25, attend: "pengawas", amt: 0.7 }, { t: T.q2 - 0.2, face: "sheepish", dur: 1.5 }, ...say(74, 76, 13, null), { t: T.q2 - 0.05, stance: "chest" },
    { t: T.pengawas - 0.1, walk: KE, dur: 1.0 }, { t: T.singkap - 0.1, attend: "pengawas", amt: 0.8 }, { t: T.singkap + 0.25, face: "panic", dur: 1.3 }, { t: T.toleh + 0.3, face: "regret", dur: 1.8 },
    { t: T.dirga2, attend: "dirga", amt: 0.8 }, { t: T.q3 + 0.4, face: "surprise", dur: 1.2 },
    { t: T.jatuh - 0.3, walk: KF, dur: 0.9 }, op(LUG0 - 0.3, 30, (t) => { const p = lugAt(t); return [p[0] + 0.3, p[1], p[2]]; }, (t) => { const p = lugAt(t); return [p[0] - 0.3, p[1], p[2]]; }, -4), { t: LUG0, walk: KC, dur: 2.45 }, { t: LUG0 + 0.2, face: "regret", dur: 1.9 },
    { t: LUG0 + 2.4, attend: "dirga", amt: 0.8 }, { t: T.q4 - 0.2, face: "sheepish", dur: 3.6 }, ...say(133, 136, 17, null),
  ],
  pengawas: [
    { t: 0, attend: "kohar", amt: 0.6 }, op(-5, T.pengawas + 4, () => [IA[0] + 0.18, 0.78, IA[1] + 0.16], () => [IA[0] - 0.16, 0.72, IA[1] + 0.16]), { t: T.rapi, attend: [1.8, 0, 1.6], amt: 0.7 }, { t: T.proyek - 0.1, attend: [-1.5, 0.3, 2.2], amt: 0.8 }, { t: T.proyek, face: "proud", dur: 1.3 }, { t: T.ngakak + 0.3, attend: "kohar", amt: 0.6 },
    { t: ROLL1 - 0.6, attend: [1.7, 0, 1.6], amt: 0.8 }, { t: T.q2 + 0.5, face: "doubt", dur: 1.2 }, { t: T.pengawas - 0.35, walk: IB, dur: 0.9 },
    { t: T.singkap - 0.35, body: "stoop", dur: 1.55, lean: 20 }, op(T.singkap - 0.4, 2.3, () => [IB[0] + 0.24, 0.7, IB[1] + 0.05], (t) => [2.66, 0.12 + 0.36 * sm(span(t, T.singkap, T.singkap + 0.8)), CARPET.front - foldBy(t) * 0.72]), { t: T.singkap - 0.4, attend: [1.9, 0, 1.9], amt: 0.9 }, { t: T.singkap + 0.45, face: "surprise", dur: 0.95 },
    { t: T.toleh, attend: [-1.7, 0.5, 0.6], amt: 1 }, { t: T.toleh + 0.5, face: "doubt", dur: 1.0 }, ...route(IB, [[0.62, 0.52], IC], 1.05, T.jalurD + 0.35),
    { t: T.dirga2 + 1.75, attend: BEAM_TO, amt: 0.8 }, { t: T.q3 - 0.6, body: "stoop", dur: CUT[0] - T.q3 + 0.4, lean: 22 }, { t: T.q3 - 0.2, face: "doubt", dur: 1.0 }, { t: T.tuh, face: "surprise", dur: 1.6 },
    { t: T.jatuh - 0.4, attend: "dirga", amt: 0.8 }, { t: T.jatuh, face: "proud", dur: 2.2 }, op(T.jatuh - 0.5, HAND - T.jatuh + 0.9, () => [-0.48, 0.7, 0.68], (t) => t < HAND ? PLAN(t) ?? GIVE : GIVE), { t: HAND + 0.8, walk: ID, dur: 1.4 }, { t: HAND + 2.3, attend: "kohar", amt: 0.6 }, { t: T.q4 + 0.5, face: "laugh", dur: 1.2 },
  ],
  sopir: [{ t: 0, attend: "kohar", amt: 0.5 }, { t: 0, stance: "hip" }, { t: T.ngakak + 0.4, face: "laugh", dur: 1.2 }, ...route([4.15, 0.35], [[4.45, 1.4]], 0.8, T.mulus - 3)],
  kuli: [op(-5, T.mulus + 1.2, (t) => [2.98 + 0.06 * Math.sin(t * 2.4), 0.6 + 0.12 * Math.sin(t * 2.4), -2.3], undefined, 9), { t: 0, attend: [3.1, 0, -2], amt: 0.7 }, ...route([2.75, -2.6], [[1.2, -4.2], [1.2, -11]], 1.05, T.mulus - 3.4)],
  foto1: [...route([3.42, -1.9], [[1.95, -0.7]], 1.0, T.mulus + 0.15), op(T.warga - 0.3, 1.9, () => [2.04, 1.0, -0.4], () => [1.8, 1.0, -0.4]), { t: T.warga, face: "laugh", dur: 1.5 }, { t: 0, attend: "kohar", amt: 0.6 }, { t: T.warga - 0.3, attend: [1.6, 0.2, 1.4], amt: 0.7 }, ...route([1.95, -0.7], [[3.5, -2.6], [3.6, -6.4]], 1.05, T.dua - 0.3)],
  foto2: [...route([3.42, -5.2], [[3.0, -3.0], [1.32, -1.1]], 1.08, T.mulus - 2.6), op(T.warga - 0.3, 1.9, () => [1.42, 0.98, -0.8], () => [1.18, 0.98, -0.8]), { t: 0, attend: "foto1", amt: 0.6 }, { t: T.warga - 0.3, attend: [1.6, 0, 0.6], amt: 0.7 }, { t: T.warga + 0.2, face: "surprise", dur: 1.2 }, ...route([1.32, -1.1], [[2.6, -4.2]], 1.05, T.dua - 0.3)],
  foto3: [...route([3.42, -7.6], [[2.4, -5.0], [0.82, -1.75]], 1.05, T.mulus - 4.3), { t: T.warga, hop: 0.12, dur: 1.2, laugh: true }, { t: 0, attend: "foto2", amt: 0.6 }, { t: T.warga - 0.4, attend: "foto1", amt: 0.6 }, ...route([0.82, -1.75], [[1.6, -5.9]], 1.05, T.dua - 0.3)],
  pedagang: [{ t: 0, attend: [-3.2, 0.6, -1.4], amt: 0.6 }, op(-5, 84, (t) => [-4.08, 0.86 + 0.05 * Math.sin(t * 3.2), -1.55 + 0.05 * Math.cos(t * 3.2)], () => [-4.5, 0.84, -1.6]), { t: T.ngakak + 0.4, face: "laugh", dur: 1.0 }, { t: T.keDirga, face: "laugh", dur: 1.4 }],
  jalan1: pace([-3.55, -8.6], [-3.55, -13.4], 0.95, 0.1, TOTAL, 0.6), jalan2: pace([3.55, -12.5], [3.55, -8.4], 0.9, 0.3, TOTAL, 0.8), jalan3: pace([-3.5, -3.6], [-3.5, -7.4], 0.8, 0.4, TOTAL, 0.5), jalan4: pace([4.1, -7.6], [4.1, -6.0], 0.7, 0.2, 14, 0.6),
  kakek: [{ t: -5, body: "sit", dur: 84, seat: 0.4 }, { t: 0, attend: [-2, 0.5, -3], amt: 0.7 }, { t: T.ngakak + 0.5, face: "laugh", dur: 1.0 }],
};
const box = (id: string, x0: number, x1: number, z0: number, z1: number, t?: [number, number]): Solid => ({ id, x: [x0, x1], z: [z0, z1], t });
/** the shop-houses' centres: the left row along the pavement, the right row behind the site */
export const RUKO_L = [-1.0, -5.3, -9.6, -13.9], RUKO_R = [-7.4, -11.7], TRUCK: Pt = [4.75, 0, -2.6];
export const SOLIDS: Solid[] = [
  ...RUKO_L.map((z, i) => box(`ruko kiri ${i}`, -10.6, -4.75, z - 2.1, z + 2.1)), ...RUKO_R.map((z, i) => box(`ruko kanan ${i}`, 4.75, 10.6, z - 2.1, z + 2.1)),
  box("the saw", S0 - 0.62, S0 + 0.45, SAW_Z - 0.22, SAW_Z + 0.24, [DAY3, TOTAL + 1]), box("the mixer truck", 3.95, 5.9, -5.4, 0, [0, T.mulus]), box("the snack cart", -4.62, -3.95, -1.62, -1.1), box("the project board", BOARD[0] - 0.6, BOARD[0] + 0.6, BOARD[2] - 0.05, BOARD[2] + 0.05),
];
const SEEDS: Record<string, number> = { dirga: 41, kohar: 58, pengawas: 73 };
const members: Member[] = [{ name: "dirga", person: DIRGA, at: D0, W: 0.5, tempo: 1.1 }, { name: "kohar", person: KOHAR, at: [1.5, 0.1] as [number, number], W: 0.52, tempo: 0.9 }, { name: "pengawas", person: PENGAWAS, at: IA, W: 0.5, tempo: 1 }, ...EXTRAS.map(([name, at, W, person]) => ({ name, at, W, person }))].map((m, i) => ({ ...m, seed: SEEDS[m.name] ?? 90 + 17 * i, lively: true, loose: true }));
export const cast = makeCast(members, tracks, SOLIDS);

/** the project board (B153: whole in the frame or out of it) */
export const SIGN = { w: 1.08, h: 0.62, y: 1.18 };
export const SIGNS = [{ id: "PROYEK JALAN PASAR", corners: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [BOARD[0] + (a * SIGN.w) / 2, SIGN.y + (b * SIGN.h) / 2, BOARD[2] + 0.04]) as [number, number, number][] }];

// ---------- the camera (one stop per thing the voice names) ----------
const cam = (px: number, py: number, pz: number, lx: number, ly: number, lz: number, fov = 40): Cam => ({ pos: V(px, py, pz), look: V(lx, ly, lz), fov });
export const HOOK_CAM = cam(-1.5, 2.1, 6.95, -2.2, 0.95, 2.2);
const AIR = cam(1.5, 7.6, 10.4, -0.1, 0.2, -2.6, 52);
const SAWN = cam(-2.3, 7.2, 8.8, -0.9, 0, -4.0, 54);
const DAY = cam(-1.9, 7.0, 9.6, 0.3, 0.1, -3.4, 54);
/** B189: on one street the camera glides to the next thing named and stays at least 0.8 s; it cuts only to and from the aerials, the hidden edge and the card */
export const shots: Shot[] = [
  { from: 0, target: "Mas Dirga menggergaji", size: "medium", a: HOOK_CAM, b: dolly(HOOK_CAM, 0.03), ease: "in" },
  { from: T.beton - 0.45, glide: 0.8, target: "jalan beton yang baru jadi (insert: the blade)", size: "insert", a: cam(-2.5, 0.8, 3.95, -1.6, 0.15, 2.4), b: cam(-2.25, 0.62, 3.7, -1.42, 0.13, 2.4), ease: "lin" },
  { from: T.seberang - 0.1, target: "di seberangnya (aerial, the two lanes)", size: "aerial", a: AIR, b: cam(0.7, 7.2, 10.1, 0.15, 0.2, -2.6, 52), ease: "io" },
  { from: T.kohar1 - 0.12, target: "Bang Kohar mengecor (low)", size: "medium", a: cam(0.87, 0.21, 5, 1.75, 0.98, 0.6, 40), b: cam(1.11, 0.23, 5.07, 1.8, 0.96, 0.6, 40), ease: "io" },
  { from: 6.05, glide: 0.5, target: "satunya, paling rapi (insert: the float on the wet concrete)", size: "insert", a: cam(1.15, 0.98, 3.05, 2.02, 0.05, 1.55), b: cam(1.35, 0.9, 2.95, 2.05, 0.05, 1.5), ease: "lin" },
  { from: T.proyek - 0.37, glide: 0.6, target: "proyek jalan pasar (the inspector and the board)", size: "medium", a: cam(3.3, 1.35, 7.3, 3.95, 1.0, 2.6, 43), b: cam(3.38, 1.32, 7.15, 3.92, 1.0, 2.6, 43), ease: "lin" },
  { from: 8.85, glide: 0.65, target: "jalan pasar (both rivals)", size: "wide", a: cam(1.3, 1.7, 8.0, -0.85, 0.95, 1.6, 56), b: cam(1.15, 1.65, 7.8, -0.85, 0.95, 1.6, 56), ease: "lin" },
  { from: T.ngakak - 0.23, glide: 0.5, target: "Kohar ngakak", size: "close", a: cam(-0.42, 1.06, 4.3, 0.72, 1.02, 0.62, 40), b: cam(-0.4, 1.05, 4.31, 0.72, 1.02, 0.62, 40), ease: "lin" },
  { from: T.q1 - 0.1, glide: 0.6, target: "Jalan baru kok dipotong (from Kohar to the cut)", size: "medium", a: cam(1.4, 1.55, 5.4, 0.25, 0.82, 0.95, 44), b: cam(1.3, 1.62, 5.7, 0.08, 0.74, 1.1, 46), ease: "io" },
  { from: T.mau - 0.55, glide: 0.5, target: "Mas? Mau dibagi-bagi?", size: "close", a: cam(2.01, 1.27, 4.27, 0.7, 1.04, 0.62, 40), b: cam(1.99, 1.23, 4.27, 0.7, 1.04, 0.62, 40), ease: "lin" },
  { from: T.dirga1 - 0.08, glide: 0.6, target: "Dirga diam saja", size: "close", a: cam(-1.12, 1.16, 5.7, -2.23, 0.98, 2.18, 40), b: cam(-1.18, 1.13, 5.83, -2.22, 0.98, 2.18, 40), ease: "lin" },
  { from: T.sebelas - 0.1, target: "sebelas alur lurus (aerial, line after line)", size: "aerial", a: SAWN, b: cam(-2.42, 5.5, 8.0, -1.5, -0.2, -2.9, 54), ease: "lin" },
  { from: T.dalam - 0.1, target: "dalamnya sepertiga tebal beton (the sawn edge and the ruler)", size: "insert", a: cam(0.3, 0.36, 1.62, -0.36, -0.1, 0.93), b: cam(0.3, 0.12, 1.36, -0.36, -0.11, 0.94), ease: "io" },
  { from: T.mulus - 0.1, glide: 0.7, target: "jalur Kohar mulus (skimming the slab)", size: "wide", a: cam(1.2, 0.24, 4.7, 2.1, 0.55, -0.6, 50), b: cam(1.7, 0.3, 4.2, 2.15, 0.6, -0.6, 50), ease: "io" },
  { from: T.warga - 0.12, glide: 0.6, target: "warga foto-foto di atasnya", size: "medium", a: cam(1.57, 1.41, 4.66, 2.12, 0.85, -0.9, 44), b: cam(1.76, 1.41, 4.76, 2.14, 0.86, -0.9, 44), ease: "lin" },
  { from: T.dua - 0.1, target: "dua hari kemudian (aerial)", size: "aerial", a: DAY, b: cam(-1.35, 6.35, 9.05, 0.55, 0.1, -2.8, 54), ease: "lin" },
  { from: T.garis - 0.1, target: "garis tipis muncul (insert)", size: "insert", a: cam(0.5, 0.75, 2.75, 0.72, 0, 1.62), b: cam(0.85, 0.75, 2.62, 1.18, 0, 1.45), ease: "lin" },
  { from: T.makin - 0.1, glide: 0.6, target: "makin siang makin panjang (Kohar)", size: "medium", a: cam(1.16, 1.09, 5.01, 2.2, 0.85, 0.3, 40), b: cam(1.18, 1.11, 5, 2.26, 0.95, 0.22, 40), ease: "io" },
  { from: T.belok - 0.1, glide: 0.6, target: "berbelok ke mana-mana (high, over the cracks)", size: "insert", a: cam(1.4, 2.5, 2.9, 1.65, 0, 0.9), b: cam(1.25, 2.85, 2.6, 1.72, 0, 0.4), ease: "lin" },
  { from: T.kohar2 - 0.1, glide: 0.7, target: "menggelar karpet merah", size: "wide", a: cam(0.5, 0.75, 6.3, 1.7, 0.6, -0.6, 44), b: cam(0.9, 0.62, 5.6, 1.75, 0.5, 0.2, 44), ease: "io" },
  { from: T.q2 - 0.12, glide: 0.5, target: "Biar meriah, Pak!", size: "close", a: cam(0.53, 1.15, 3.35, 1.45, 1, -0.4, 40), b: cam(0.55, 1.14, 3.35, 1.45, 1.01, -0.4, 40), ease: "lin" },
  { from: T.pengawas - 0.1, glide: 0.7, target: "pengawas menyingkap karpetnya (his face, the carpet and the cracks in one picture)", size: "medium", a: cam(2.06, 1.51, 6.32, 2.76, 0.76, 1.78, 42), b: cam(2.14, 1.64, 6.35, 2.86, 0.7, 1.8, 42), ease: "io" },
  { from: T.jalurD - 0.1, glide: 0.6, target: "ke jalur Dirga, permukaannya bersih", size: "wide", a: cam(-0.75, 1.55, 5.3, -1.6, 0.68, 0.4, 42), b: cam(-0.8, 1.52, 5.1, -1.6, 0.67, 0.4, 42), ease: "lin" },
  { from: T.dirga2 - 0.1, glide: 0.5, target: "Dirga menyenter salah satu alurnya", size: "close", a: cam(-0.65, 0.87, 4, -1.45, 0.55, 0.78, 42), b: cam(-0.6, 0.89, 4.19, -1.45, 0.55, 0.78, 42), ease: "lin" },
  { from: T.q3 - 0.9, glide: 0.6, target: "Retak juga, Pak.", size: "medium", a: cam(-0.93, 1.13, 5.24, -1.14, 0.84, 0.6, 42), b: cam(-0.93, 1.13, 5.24, -1.14, 0.84, 0.6, 42), ease: "lin" },
  { from: T.tuh - 0.2, glide: 0.5, target: "di dalam (diving into the cut)", size: "insert", a: cam(-0.68, 0.34, 1.06, -1.05, -0.05, 0.9, 42), b: cam(-0.93, 0.03, 0.905, -1.05, -0.07, 0.9, 42), ease: "in" },
  { from: T.rahasia + 0.05, target: "(cut-away)", size: "medium", a: cam(0, 1.2, 6, 0, 0.8, 0.5) },
  { from: T.lurus - 0.09, target: "lurus dan tersembunyi (the edge: the crack under the cut)", size: "insert", a: cam(0.28, 0.3, 1.5, -0.36, -0.1, 0.93), b: cam(0.26, 0.0, 1.25, -0.36, -0.13, 0.92), ease: "io" },
  { from: T.jatuh - 0.08, glide: 0.6, target: "proyek jalan pasar jatuh ke Dirga", size: "medium", a: cam(-0.52, 1.41, 5.48, -1.22, 0.86, 0.6, 40), b: cam(-0.83, 1.38, 5.49, -1.25, 0.86, 0.6, 40), ease: "io" },
  { from: T.keDirga + 0.45, glide: 0.5, target: "Dirga", size: "close", a: cam(-0.66, 1, 4.39, -1.75, 1, 0.62, 40), b: cam(-0.77, 1.03, 4.18, -1.75, 1, 0.62, 40), ease: "lin" },
  { from: T.kohar3 - 0.12, glide: 0.7, target: "Kohar menggotong karpetnya", size: "wide", a: cam(1.4, 1.38, 6.2, -0.1, 0.66, 0.65, 44), b: cam(1.0, 1.32, 6.1, -0.6, 0.68, 0.8, 44), ease: "lin" },
  { from: T.q4 - 0.1, glide: 0.5, target: "Tukar sama gergaji, Mas?", size: "close", a: cam(-1.77, 1.12, 4.21, -0.55, 0.92, 0.55, 40), b: cam(-1.77, 1.1, 4.2, -0.54, 0.93, 0.55, 40), ease: "lin" },
  { from: T.dirga3 - 0.1, target: "Dirga menyalakan mesinnya lagi (a cut to the hook framing, held to the loop)", size: "medium", a: HOOK_CAM },
];
