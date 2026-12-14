/* Peternak ayam yang memberi ayamnya makan kerikil: the cast, the blocking and the shot list, all pure (no React), on the ricks3 kit (src/ricks3/act.ts, core.ts).
   A made-up story with one true fact: two chicken runs side by side in a village, split by a bamboo fence. Bang Rohim flings a coconut-shell scoop of gravel
   into his chickens' trough every morning; next door Pak Darmo laughs ("Ayam dikasih batu? Biar renyah, Him?"). The prize: the sate boss buys only the
   healthiest chickens. Both feed whole shelled corn; Darmo's eat the most. On the tenth day the crops of Darmo's chickens swell hard and they leave the corn,
   Rohim's still peck. On the fifteenth the sate boss comes with the animal health officer, who feels a crop: "Penuh jagung. Nggak turun-turun." The reason:
   chickens have no teeth, the gizzard grinds the grain with swallowed grit; free-range chickens pick it up, penned ones without grit get their corn stuck.
   The boss buys fifty of Rohim's; Rohim hands Darmo a sack of gravel: "Biar renyah, Mo."
   Every person was written new for this topic (B89), all men (B124), all heads white (B46 i), the ricks face (B90), each in the clothes of a role (B120).
   B134: a village at work round the runs: the sate stall with a grandfather eating, a walker and a boy on the lane, kids and walkers on the road verges,
   free-range chickens on the lane, three-wheelers and hand tractors on the road behind.
   Blocking from above (x to the screen right, z to the camera):
      Rohim's run x -5.2 .. 0, Darmo's 0 .. 5.2, z -2.5 .. 1.3, the shared fence along x 0, a low front fence along z 1.3; Rohim stands at (-0.5, 0.35) with
      his trough at his left (x -2.0 .. -0.9, z 0.45) and his gravel sack behind him (-0.5, -0.35); Darmo at (0.5, 0.35), his trough at his right (x 0.9 .. 2.0);
      the raised coops at the back (z -3.3); the lane in front (z 1.45 .. 3.35) with the free chickens and a gravel heap at its left; the sate stall at the
      right (x 5.9 .. 8.5); vegetable plots and a road behind the coops (z -8.6 .. -6.8), houses across it; paddies all round.
   All times come from the voice (words.json) through `T` below. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, frame, lens, orbit, tiltTo, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const TOTAL = 61.72, LOOP_AT = 61.06;   // the last word ends at 61.02 s; from there the picture is the first moment again (the loop)

// ---------- the people (all new for this video, B89, B121: every two faces differ in at least 3 parts) -----------------------------------------------
/** Bang Rohim, the chicken farmer who feeds gravel: a pale caping, a blue tee, a tuft of hair, full cheeks, dimples */
export const ROHIM: Person = { role: "petani", skin: "#ffffff", hair: "jambul", hairColor: "#1c1410", hat: "caping", hatColor: "#e6cf8e", shirt: "#3f8fd0", shirt2: "#2c6aa0", garment: "tee", pants: "#4a4038", shoe: "#2a2622", build: "normal", rag: "#f4efe2", head: "lebar", headAspect: 0.94, eyeSize: 1.08, eyeGap: 1.06, eyeHigh: -0.25, lids: 0.1, mouthW: 1.08, mark: "lesung", brow: "lengkung", face: "ricks" };
/** Pak Darmo, the neighbour who laughs (the one moustache, B82): a darker caping, a mustard shirt, round build, a square jaw, a wide mouth */
export const DARMO: Person = { role: "petani", skin: "#ffffff", hair: "cepak", hairColor: "#191412", hat: "caping", hatColor: "#b89448", shirt: "#d8b23a", shirt2: "#b8922a", garment: "buttons", pants: "#2f3440", shoe: "#3a2a1c", build: "round", mustache: true, head: "kotak", headAspect: 1.0, eyeSize: 0.86, eyeGap: 0.94, eyeHigh: 0.4, lids: 0.28, mouthW: 1.26, brow: "tebal", face: "ricks" };
/** the sate boss: a white shirt under a maroon vest, a black peci, a rag on the shoulder, round build, stubble, a mole */
export const JURAGAN: Person = { role: "penjual", skin: "#ffffff", hair: "sapuan", hairColor: "#16120f", hat: "peci", hatColor: "#18161c", shirt: "#f2efe6", shirt2: "#7a2f2a", garment: "vest", pants: "#3a3530", shoe: "#2b241e", build: "round", rag: "#e8e2d0", head: "bulat", headAspect: 1.06, eyeSize: 0.92, eyeGap: 0.86, eyeHigh: -0.45, lids: 0.32, mouthW: 0.96, mark: "tahi", stubble: true, brow: "garis", face: "ricks" };
/** the animal health officer: a khaki-green service shirt, a green cap, an ID card, a parting, a pointed chin, big eyes, freckles */
export const MANTRI: Person = { role: "petugas", skin: "#ffffff", hair: "belah", hairColor: "#1a1410", hat: "cap", hatColor: "#3f5a3a", shirt: "#7d9a6a", shirt2: "#5d7a4c", garment: "service", pants: "#3b3d44", shoe: "#1e1a18", build: "slim", idcard: "#2f6fd8", head: "lancip", headAspect: 1.04, eyeSize: 1.2, eyeGap: 1.06, eyeHigh: 0.3, lids: 0.0, mouthW: 0.9, mark: "bintik", brow: "lurus", face: "ricks" };
/** a walker on the lane: an orange-red tee, a blue cap, curly hair */
export const WARGA1: Person = { role: "warga", skin: "#ffffff", hair: "keriting", hairColor: "#20140c", hat: "cap", hatColor: "#2a6fd0", shirt: "#e2724a", shirt2: "#c0552e", garment: "tee", pants: "#3a3f52", shoe: "#ece4d2", build: "normal", head: "lonjong", headAspect: 0.96, eyeSize: 1.24, eyeGap: 0.82, eyeHigh: -0.4, lids: 0.12, mouthW: 1.0, brow: "pendek", face: "ricks" };
/** a walker on the road verge: a purple koko, swept hair, a slit brow */
export const WARGA2: Person = { role: "warga", skin: "#ffffff", hair: "sapuan", hairColor: "#2a1a10", shirt: "#8a6ad0", shirt2: "#6a4ab0", garment: "koko", pants: "#2f3a4a", shoe: "#3a2a1c", build: "round", head: "lebar", headAspect: 1.08, eyeSize: 0.8, eyeGap: 1.22, eyeHigh: 0.9, lids: 0.35, mouthW: 1.3, mark: "codet", brow: "pendek", face: "ricks" };
/** a walker on the far verge: a green jacket, a mustard beanie, an undercut, stubble */
export const WARGA3: Person = { role: "warga", skin: "#ffffff", hair: "undercut", hairColor: "#22160e", hat: "beanie", hatColor: "#d8a33a", shirt: "#2f8a6a", shirt2: "#226a50", garment: "jacket", pants: "#4a3a2c", shoe: "#ece4d2", build: "normal", head: "kotak", headAspect: 0.84, eyeSize: 1.14, eyeGap: 1.0, eyeHigh: 0.0, lids: 0.26, mouthW: 1.34, stubble: true, brow: "garis", face: "ricks" };
/** a boy on the road verge: a yellow tee, spiky hair, freckles */
export const ANAK: Person = { role: "anak", skin: "#ffffff", hair: "jabrik", hairColor: "#20140c", shirt: "#f6d23a", shirt2: "#d8b020", garment: "tee", pants: "#2f6b4a", shoe: "#f0e8d6", build: "slim", head: "bulat", headAspect: 0.86, eyeSize: 1.3, eyeGap: 0.96, eyeHigh: -0.2, lids: 0.0, mouthW: 1.12, mark: "bintik", brow: "lengkung", face: "ricks" };
/** a boy near the sate stall: a cyan buttoned shirt, a red cap, messy hair */
export const ANAK2: Person = { role: "anak", skin: "#ffffff", hair: "acak", hairColor: "#24180f", hat: "cap", hatColor: "#e8453c", shirt: "#4ab0c8", shirt2: "#2f8aa0", garment: "buttons", pants: "#3b3f4c", shoe: "#f0e8d6", build: "slim", head: "lancip", headAspect: 0.88, eyeSize: 0.9, eyeGap: 1.14, eyeHigh: 0.6, lids: 0.1, mouthW: 0.86, brow: "tebal", face: "ricks" };
/** a grandfather eating sate at the stall (the one older person, B82): a cream koko, a black peci, grey parted hair */
export const KAKEK: Person = { role: "kakek", skin: "#ffffff", hair: "belah", hairColor: "#d0ccc4", hat: "peci", hatColor: "#18161c", shirt: "#ece2c6", shirt2: "#c8bc98", garment: "koko", pants: "#3b3530", shoe: "#2b241e", build: "slim", head: "lonjong", headAspect: 1.08, eyeSize: 0.8, eyeGap: 0.9, eyeHigh: -0.6, lids: 0.38, mouthW: 0.92, brow: "garis", face: "ricks" };

// ---------- the places ---------------------------------------------------------------------------------------------------------------------------
export const RUN_X = 5.2, RUN_Z: [number, number] = [-2.5, 1.3], FRONT_H = 0.55, SHARED_H = 0.6;
export const R_SPOT: [number, number] = [-0.5, 0.35], D_SPOT: [number, number] = [0.5, 0.35];
/** the troughs: a wooden trough 1.1 m long, its middle; Rohim's at his left, Darmo's at his right */
export const R_TROUGH: Pt = [-1.45, 0, 0.45], D_TROUGH: Pt = [1.45, 0, 0.45], TROUGH_L = 1.1;
/** Rohim's gravel sack behind him (he scoops from it), its middle on the ground */
export const SACK0: Pt = [-0.5, 0, -0.35];
/** the raised coops at the back of the runs */
export const COOPS: Pt[] = [[-2.8, 0, -3.3], [2.8, 0, -3.3]];
/** the lane in front, the gravel heap at its left where the free chickens peck */
export const LANE: [number, number] = [1.45, 3.35], HEAP: Pt = [-4.4, 0, 2.15];
/** the sate stall at the right: its grill in front, the bench where the grandfather sits */
export const STALL: Pt = [7.2, 0, 0.35], GRILL: Pt = [7.85, 0, 1.62], LINCAK: Pt = [9.15, 0, 1.45];
/** the bamboo crates of the sale on the lane */
export const CRATES: Pt = [-2.6, 0, 2.15];
/** the road behind the plots, its lanes */
export const ROAD: [number, number] = [-8.6, -6.8], LANE_A = -8.15, LANE_B = -7.25;
const wrap = (v: number) => ((v % 48) + 48) % 48;
/** B140 c: the movers, three a lane 16 m apart so two always pass in an aerial: three-wheelers loaded with sacks and hand tractors with a trailer (1.6 m/s to
    +x on the far lane, 2.6 m/s to -x on the near one) */
export const MOVERS: { id: string; kind: "tossa" | "traktor"; at: (t: number) => [number, number] }[] = [
  { id: "traktor1", kind: "traktor", at: (t) => [-24 + wrap(1.6 * t + 10), LANE_A] },
  { id: "tossa1", kind: "tossa", at: (t) => [-24 + wrap(1.6 * t + 26), LANE_A] },
  { id: "traktor2", kind: "traktor", at: (t) => [-24 + wrap(1.6 * t + 42), LANE_A] },
  { id: "tossa2", kind: "tossa", at: (t) => [24 - wrap(2.6 * t + 18), LANE_B] },
  { id: "tossa3", kind: "tossa", at: (t) => [24 - wrap(2.6 * t + 34), LANE_B] },
  { id: "tossa4", kind: "tossa", at: (t) => [24 - wrap(2.6 * t + 2), LANE_B] },
];
/** B140 b: the filled ground (things stand there) */
export const PADDIES: { x: [number, number]; z: [number, number] }[] = [{ x: [-24, 24], z: [4.0, 22] }, { x: [-26, -6.0], z: [-5.9, 1.2] }, { x: [9.2, 26], z: [-5.9, 1.2] }];
export const PETAK: { x: [number, number]; z: [number, number] } = { x: [-5, 5], z: [-5.9, -4.6] };
export const FILLED: { x: [number, number]; z: [number, number] }[] = [
  { x: [-RUN_X, RUN_X], z: RUN_Z }, { x: [-4.4, 4.4], z: [-4.2, -2.5] }, { x: [5.8, 8.6], z: [-0.6, 1.4] }, PETAK, ...PADDIES,
];

/** B107: the footprints people never stand in or walk through */
const box = (id: string, x: number, z: number, hw: number, hd: number, t?: [number, number]): Solid => ({ id, x: [x - hw, x + hw], z: [z - hd, z + hd], t });
export const SOLIDS: Solid[] = [
  box("the front fence", 0, RUN_Z[1], RUN_X, 0.05), box("the shared fence", 0, (RUN_Z[0] + RUN_Z[1]) / 2, 0.04, (RUN_Z[1] - RUN_Z[0]) / 2),
  box("Rohim's side fence", -RUN_X, (RUN_Z[0] + RUN_Z[1]) / 2, 0.04, (RUN_Z[1] - RUN_Z[0]) / 2), box("Darmo's side fence", RUN_X, (RUN_Z[0] + RUN_Z[1]) / 2, 0.04, (RUN_Z[1] - RUN_Z[0]) / 2),
  box("Rohim's trough", R_TROUGH[0], R_TROUGH[2], TROUGH_L / 2, 0.1), box("Darmo's trough", D_TROUGH[0], D_TROUGH[2], TROUGH_L / 2, 0.1),
  box("the gravel sack", SACK0[0], SACK0[2], 0.2, 0.15, [0, 56.6]),
  ...COOPS.map((c, i) => box(`coop ${i + 1}`, c[0], c[2], 1.5, 0.8)),
  box("the sate stall", 7.2, 0.35, 1.3, 0.85), box("the grill", GRILL[0], GRILL[2], 0.5, 0.15),
  box("the gravel heap", HEAP[0], HEAP[2], 0.35, 0.3), box("the crates", CRATES[0], CRATES[2], 0.65, 0.3, [53.95, 62]),
];

type WW = { w: string; a: number; b: number };
const X = WORDS as WW[];
const wa = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].a; };
const wb = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].b; };
const win = (a: number, b: number): [number, number, string][] => X.filter((w) => w.a >= a - 0.01 && w.a < b).map((w) => [w.a, Math.min(Math.max(w.b, w.a + 0.2), b), w.w]);   // B97: the text drives the mouth shapes
const accents = (a: number, b: number) => win(a, b).filter((_, i) => i % 2 === 1).map((w) => w[0]);

/** the moments of the story, read from the voice */
export const T = {
  rohim0: wa("Rohim"), menabur0: wa("menabur"), kerikil0: wa("kerikil"), tempat: wa("tempat"),
  kandang: wa("Kandang"), pak0: wa("Pak"), juragan0: wa("Juragan"), borong0: wa("borong"), sehat: wb("sehat."),
  pak1: wa("Pak", 1), ngakak: wa("ngakak."), q1: wa("Ayam"), q1e: wb("Him?"), rohim1: wa("Rohim", 1), diam: wa("diam,"), menabur1: wa("menabur", 1), segenggam: wa("segenggam"), pagi: wb("pagi."),
  dua: wa("Dua"), jagung0: wa("jagung"), utuh: wb("utuh."), ayamD: wa("Ayam", 1), lahap: wa("lahap."), q2: wa("Ayamku"), q2e: wb("batu."),
  hari10: wa("Hari"), tembolok0: wa("tembolok"), menggembung: wa("menggembung"), keras: wb("keras."), jagungnya: wa("Jagungnya"), ayamR: wa("Ayam", 2), mematuki: wa("mematuki"),
  hari15: wa("Hari", 1), juragan1: wa("juragan"), datang: wa("datang"), mantri1: wa("Mantri"), meraba: wa("meraba"), q3: wa("Penuh"), q3e: wb("turun-turun."),
  rahasia: wa("Rahasianya:"), gigi: wa("gigi."), jagung2: wa("Jagung"), digiling: wa("digiling"), ampela: wa("ampela,"), lambung: wa("lambung"), berotot: wa("berotot"), kerikil1: wa("kerikil", 1), giginya: wa("giginya."),
  lepas: wa("Ayam", 3), mungut: wa("mungut"), kerikil2: wa("kerikil", 2), kandang2: wa("Ayam", 4), tanpa: wa("tanpa"), macet: wa("macet."),
  juragan2: wa("Juragan", 1), memborong: wa("memborong"), lima: wa("lima"), rohimE: wa("Rohim."), rohim3: wa("Rohim", 3), menyodorkan: wa("menyodorkan"), sekarung: wa("sekarung"), darmoE: wa("Darmo.", 2),
  q4: wa("Biar", 1), q4e: wb("Mo."),
};

// ---------- moving things, shared with world.tsx ---------------------------------------------------------------------------------------------------------
const clamp01 = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sm = (u: number) => { const k = clamp01(u); return k * k * (3 - 2 * k); };
export const mix = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** the two cut-aways (the gizzard; then the penned chicken without grit) with the free chickens on the lane between them */
export const CUT1: [number, number] = [T.rahasia - 0.1, T.lepas - 0.1];
export const CUT2: [number, number] = [T.kandang2 - 0.1, T.juragan2 - 0.1];
export const inCut = (t: number) => (t >= CUT1[0] && t < CUT1[1]) || (t >= CUT2[0] && t < CUT2[1]);

// Rohim flings gravel from a coconut-shell scoop in his LEFT hand into the trough at his left (B160: each hand on its own side; his right hand rests on his
// hip). A fling is 1.5 s: lift, swing out over the trough tipping the scoop (the gravel leaves at the half), back to the hip.
const FLING = 1.5;
const FLINGS: [number, number][] = [[0, T.ngakak - 0.4], [T.menabur1 - 0.3, T.dua]];
const flingU = (t: number) => { const w = FLINGS.find(([a, b]) => t >= a && t < b); return w ? (((t - (w[0] === 0 ? 0 : w[0] - 0.45)) % FLING) + FLING) % FLING / FLING : -1; };
const L_REST: Pt = [-0.76, 0.58, 0.42], L_UP: Pt = [-0.7, 0.76, 0.36], L_OUT: Pt = [-0.98, 0.8, 0.5], R_HIP: Pt = [-0.27, 0.6, 0.38];
/** the sack's middle: on the ground, lifted, held out over the shared fence to Darmo (the end) */
const S_TAKE = T.rohimE + 0.12, S_LIFT = S_TAKE + 0.45, S_UP = S_LIFT + 0.4, S_OUT = S_UP + 0.35;
const SACK_UP: Pt = [-0.45, 0.72, 0.15], SACK_OUT: Pt = [-0.4, 0.8, 0.3];
export const SACK = (t: number): Pt => t < S_LIFT ? [SACK0[0], 0.21, SACK0[2]] : t < S_UP ? mix([SACK0[0], 0.21, SACK0[2]], SACK_UP, sm((t - S_LIFT) / (S_UP - S_LIFT))) : mix(SACK_UP, SACK_OUT, sm((t - S_UP) / (S_OUT - S_UP)));
/** his left hand: the scoop (flinging or at rest), then onto the sack top to leave the scoop there, then the sack's left side */
export const R_LEFT = (t: number): Pt => {
  if (t >= S_TAKE + 0.12) { const s = SACK(t); return [s[0] - 0.13, s[1] + (t < S_LIFT ? 0.17 : 0.1), s[2]]; }
  if (t >= T.rohimE - 0.1) return mix(L_REST, [SACK0[0] - 0.12, 0.47, SACK0[2] + 0.05], sm((t - T.rohimE + 0.1) / 0.32));
  const u = flingU(t);
  if (u < 0) return L_REST;
  if (u < 0.3) return mix(L_REST, L_UP, sm(u / 0.3));
  if (u < 0.5) return mix(L_UP, L_OUT, sm((u - 0.3) / 0.2));
  if (u < 0.6) return L_OUT;
  return mix(L_OUT, L_REST, sm((u - 0.6) / 0.4));
};
/** his right hand: on the hip, then the sack's right side */
export const R_RIGHT = (t: number): Pt => {
  if (t < S_TAKE) return R_HIP;
  const s = SACK(t), grip: Pt = [s[0] + 0.13, s[1] + (t < S_LIFT ? 0.17 : 0.1), s[2]];
  return t < S_TAKE + 0.3 ? mix(R_HIP, grip, sm((t - S_TAKE) / 0.3)) : grip;
};
/** the scoop: its grip (in his left hand until he sets it on the sack), its tip angle (0 level, 1.1 poured) */
export const SCOOP = (t: number): { p: Pt; tilt: number } => {
  if (t >= T.rohimE + 0.22) { const s = SACK(t); return { p: [s[0] + 0.1, s[1] + 0.2, s[2] + 0.02], tilt: 0.12 }; }
  const u = flingU(t), tilt = u < 0 ? 0.1 : u < 0.42 ? 0.1 : u < 0.55 ? 0.1 + sm((u - 0.42) / 0.13) : 1.1 - sm((u - 0.6) / 0.25);
  return { p: R_LEFT(t), tilt: Math.min(1.1, tilt) };
};
/** the gravel in flight: each fling's handful leaves the scoop's lip at the half and lands in the trough 0.38 s later */
export const pebblesFlying = (t: number): Pt[] => {
  const u = flingU(t); if (u < 0.5 || u > 0.5 + 0.38 / FLING) return [];
  const k = (u - 0.5) * FLING / 0.38, lip: Pt = [L_OUT[0] - 0.24, L_OUT[1] - 0.06, L_OUT[2]];
  return Array.from({ length: 9 }, (_, i) => { const land: Pt = [R_TROUGH[0] + 0.05 + 0.34 * Math.sin(i * 2.4), 0.13, R_TROUGH[2] + 0.04 * Math.cos(i * 1.7)], up = 0.22 + 0.05 * Math.sin(i);
    return [lip[0] + (land[0] - lip[0]) * k, lip[1] + (land[1] - lip[1]) * k + up * 4 * k * (1 - k), lip[2] + (land[2] - lip[2]) * k] as Pt; });
};
/** the gravel landing (the sounds): one release per fling */
export const releases = () => FLINGS.flatMap(([a, b]) => { const out: number[] = []; for (let t = a === 0 ? 0.5 * FLING : a - 0.45 + 0.5 * FLING; t < b; t += FLING) if (t >= a) out.push(t + 0.38); return out; });

// The chickens: x, z, heading (radians, 0 = toward +x), a peck phase, a feather colour. Rohims peck all the time; Darmos peck, then gobble ("paling lahap"),
// then from the tenth day stand still with swollen crops (the signature), the corn untouched.
const head = (x: number, z: number, tx: number, tz: number) => Math.atan2(-(tz - z), tx - x);
const FEATHERS = ["#b8642e", "#7a3a1e", "#e9e2d0", "#2b2622", "#c98a3c", "#9a4a24", "#d8c8a8"];
export type Hen = { x: number; z: number; yaw: number; ph: number; c: string };
const hens = (pts: [number, number][], trough: Pt, seed: number): Hen[] => pts.map(([x, z], i) => ({ x, z, yaw: head(x, z, trough[0] + (x - trough[0]) * 0.4, trough[2]), ph: (i * 0.37 + seed) % 1, c: FEATHERS[(i + seed * 3) % FEATHERS.length] }));
export const R_HENS = hens([[-1.85, 0.8], [-1.48, 0.84], [-1.12, 0.78], [-1.75, 0.12], [-1.25, 0.1], [-2.3, 0.5], [-2.1, 1.02]], R_TROUGH, 1);
export const D_HENS = hens([[1.85, 0.8], [1.12, 0.8], [2.3, 0.5], [1.7, 0.1], [1.2, 0.08], [2.15, 0.98], [1.42, 1.02]], D_TROUGH, 2);
/** the hen Darmo picks up for the officer (the last of his) */
export const HELD = D_HENS.length - 1;
const GOBBLE: [number, number] = [T.ayamD - 0.1, T.hari10 - 0.2];
export const STILL = T.tembolok0 - 0.3;
/** a peck: 0 standing, 1 head down at the trough */
export const peck = (h: Hen, t: number, darmo: boolean) => {
  if (darmo && t >= STILL) return 0.06 * Math.max(0, Math.sin(t * 0.9 + h.ph * 6));
  const f = darmo && t >= GOBBLE[0] && t < GOBBLE[1] ? 2.6 : 1.35, s = Math.sin((t * f + h.ph) * Math.PI * 2);
  return Math.max(0, s) ** 3;
};
/** the crops of Darmo's hens: nothing to see, then they swell hard on "menggembung keras" */
export const swell = (t: number) => sm((t - T.tembolok0 - 0.15) / (T.keras - T.tembolok0 - 0.1));
/** the hen Darmo lifts for the officer: on the ground, in his hands over the front fence, then hopping down */
const PICK = 34.05, UP = PICK + 0.45, HOLD_TO = T.q3e + 0.15;
const H_GROUND: Pt = [D_HENS[HELD].x, 0, D_HENS[HELD].z], H_HIGH: Pt = [1.42, 0.65, 1.28], H_DOWN: Pt = [1.62, 0, 1.04];
export const HELD_AT = (t: number): Pt => t < UP ? H_GROUND : t < UP + 0.7 ? mix(H_GROUND, H_HIGH, sm((t - UP) / 0.7)) : t < HOLD_TO ? H_HIGH
  : t < HOLD_TO + 0.4 ? (() => { const k = (t - HOLD_TO) / 0.4, p = mix(H_HIGH, H_DOWN, k); return [p[0], p[1] + 0.25 * 4 * k * (1 - k), p[2]] as Pt; })() : H_DOWN;
/** the crop point of the held hen (its chest, toward its head at +x): the officer's fingers */
export const CROP_AT = (t: number): Pt => { const h = HELD_AT(t); return [h[0] + 0.11, h[1] + 0.21, h[2]]; };
const D_GRIP = (side: number) => (t: number): Pt => { const h = HELD_AT(t), rest: Pt = [1.42 + 0.22 * side, 0.6, 0.98]; const g: Pt = [h[0] + 0.1 * side, h[1] + 0.2, h[2] - 0.02];
  return t < PICK ? rest : t < UP ? mix(rest, g, sm((t - PICK) / 0.45)) : t < HOLD_TO ? g : mix(g, rest, sm((t - HOLD_TO) / 0.4)); };
/** the free chickens on the lane, pecking round the gravel heap */
export const FREE: Hen[] = hens([[-5.0, 1.8], [-3.75, 1.75], [-4.85, 2.65], [-3.8, 2.55]], HEAP, 3).map((h, i) => ({ ...h, yaw: head(h.x, h.z, HEAP[0], HEAP[2]) + (i % 2 ? 0.3 : -0.3) }));
/** the sale: the crates on the lane from the cut, the boss's fanning before he walks */
export const SALE = T.juragan2 - 0.1;
const KIPAS_TO = 30.35;
/** the boss rests the fan while the camera looks along the run of Darmo from his side (19.2 .. 21.5 s and 25.3 .. 27.9 s: he is behind it, the card would show his hand crossed) */
const KIPAS_REST: [number, number][] = [[19.2, 21.5], [25.3, 27.9]];
const resting = (t: number) => KIPAS_REST.some(([a, b]) => t >= a && t < b);
export const KIPAS = (t: number): { p: Pt; a: number } => t < KIPAS_TO && !resting(t) ? { p: [7.45, 0.86 + 0.035 * Math.sin(t * 18), 1.64], a: 0.35 * Math.sin(t * 18) } : { p: [7.42, 0.775, 1.5], a: -Math.PI / 2 };

const members: Member[] = [
  { name: "rohim", person: ROHIM, at: [-0.5, 0.35], W: 0.5, seed: 41, tempo: 0.95 },
  { name: "darmo", person: DARMO, at: [0.5, 0.35], W: 0.52, seed: 59 },
  { name: "juragan", person: JURAGAN, at: [7.0, 1.62], W: 0.52, seed: 71, tempo: 0.9 },
  { name: "mantri", person: MANTRI, at: [11.5, 2.55], W: 0.48, seed: 83 },
  { name: "warga1", person: WARGA1, at: [-6.5, 2.95], W: 0.48, seed: 97, tempo: 1.0 },
  { name: "warga2", person: WARGA2, at: [-8.0, -6.45], W: 0.48, seed: 113, tempo: 0.9 },
  { name: "warga3", person: WARGA3, at: [8.0, -9.05], W: 0.48, seed: 131 },
  { name: "anak", person: ANAK, at: [-3.0, -6.05], W: 0.38, seed: 149, tempo: 0.9 },
  { name: "anak2", person: ANAK2, at: [3.4, 3.55], W: 0.36, seed: 157 },
  { name: "kakek", person: KAKEK, at: [LINCAK[0], LINCAK[2]], W: 0.48, seed: 167, tempo: 0.8 },
];

const op = (grip: (t: number) => Pt, t0: number, dur: number, lean = 3, height = 1.0, gripL?: (t: number) => Pt): Beat => ({ t: t0, dur, operate: { grip, gripL, lean: () => lean, height: () => height, stance: 0.3 } });
const say = (a: number, b: number, seed: number): Beat[] => [{ t: a - 0.1, face: "talk", dur: b - a + 0.2 }, { t: a - 0.1, talk: win(a, b + 0.05), accents: accents(a, b), seed }];
/** a walker pacing a lane: from its start to `b` and back, again and again, at `v` m/s with a short stop at each end */
const pace = (a: [number, number], b: [number, number], v: number, t0: number, until: number, stop = 0.8): Beat[] => {
  const out: Beat[] = [], d = Math.hypot(b[0] - a[0], b[1] - a[1]), dur = d / v; let t = t0, to = b;
  while (t < until) { out.push({ t, walk: to, dur }, { t, attend: null }); t += dur + stop; to = to === b ? a : b; }
  return out;
};
const R_TROUGH_P: Pt = [R_TROUGH[0], 0.2, R_TROUGH[2]], D_TROUGH_P: Pt = [D_TROUGH[0], 0.2, D_TROUGH[2]], R_HENS_P: Pt = [-1.5, 0.2, 0.8], D_HENS_P: Pt = [1.6, 0.2, 0.8], GRILL_P: Pt = [GRILL[0], 0.8, GRILL[2]];

const tracks: Record<string, Beat[]> = {
  rohim: [
    op(R_RIGHT, 0, TOTAL + 1, 2, 1.0, R_LEFT), { t: 0, attend: R_TROUGH_P, amt: 0.6 }, { t: T.menabur0, face: "focus", dur: 1.4 },
    { t: T.pak0, glance: "darmo", dur: 0.9 }, { t: T.ngakak + 0.1, attend: "darmo", amt: 0.5 }, { t: T.q1e + 0.05, face: "neutral", dur: 1.2 },
    { t: T.diam, attend: R_TROUGH_P, amt: 0.6 }, { t: T.menabur1, face: "focus", dur: 1.6 },
    { t: T.q2 + 0.3, glance: "darmo", dur: 1.0 }, { t: T.menggembung, glance: D_HENS_P, dur: 1.2 }, { t: T.mematuki, face: "laugh", dur: 1.2 },
    { t: T.datang + 0.3, glance: "mantri", dur: 1.2 }, { t: T.q3 + 0.2, attend: "darmo", amt: 0.4 },
    // the sale, then the sack over the fence
    { t: T.juragan2, attend: "juragan", amt: 0.6 }, { t: T.lima, face: "laugh", dur: 1.4 }, { t: T.rohimE - 0.3, hop: 1, dur: 0.55, laugh: true },
    { t: S_TAKE - 0.05, body: "stoop", dur: S_LIFT - S_TAKE + 0.2, lean: 6 }, { t: S_TAKE - 0.05, attend: [SACK0[0], 0.3, SACK0[2]], amt: 0.7 },
    { t: S_UP, attend: "darmo", amt: 0.7 }, { t: T.menyodorkan, face: "focus", dur: 1.0 }, ...say(T.q4, T.q4e, 17), { t: T.q4e + 0.05, face: "laugh", dur: 0.8 },
  ],
  darmo: [
    { t: 0, attend: D_TROUGH_P, amt: 0.5 }, { t: 0, stance: "hip" }, { t: T.pak0, attend: null }, { t: T.juragan0, attend: D_TROUGH_P, amt: 0.5 },
    { t: T.pak1, attend: "rohim", amt: 0.6 }, { t: T.ngakak - 0.05, hop: 2, dur: 1.0, laugh: true }, { t: T.ngakak, face: "laugh", dur: 0.6 },
    { t: T.q1 - 0.15, point: R_TROUGH_P, dur: T.q1e - T.q1 + 0.4, hand: "l", lean: 3, dip: 0.02 }, ...say(T.q1, T.q1e, 7), { t: T.q1e + 0.1, face: "laugh", dur: 1.0 },
    { t: T.diam + 0.3, attend: D_TROUGH_P, amt: 0.5 }, { t: T.diam + 0.3, stance: "hip" },
    { t: T.ayamD - 0.1, point: D_HENS_P, dur: 1.6, hand: "r", lean: 2, dip: 0.02 }, { t: T.lahap - 0.2, face: "laugh", dur: 1.0 },
    { t: T.q2 - 0.15, point: D_HENS_P, dur: 0.9, hand: "r", lean: 2, dip: 0.02 }, { t: T.q2 + 0.85, point: R_TROUGH_P, dur: T.q2e - T.q2 - 0.5, hand: "l", lean: 3, dip: 0.02 }, ...say(T.q2, T.q2e, 11),
    { t: T.q2e + 0.1, face: "laugh", dur: 0.9 }, { t: T.hari10, attend: D_HENS_P, amt: 0.6 }, { t: T.menggembung, face: "surprise", dur: 1.4 }, { t: T.jagungnya, face: "focus", dur: 2.0 },
    { t: T.ayamR + 0.3, glance: "rohim", dur: 1.0 },
    // the fifteenth day: to the front fence, the hen lifted for the officer
    { t: T.hari15 + 0.05, walk: [0.55, 0.95], dur: 0.6 }, { t: T.hari15 + 0.05, attend: null }, { t: T.hari15 + 0.7, walk: [1.42, 0.95], dur: 0.85 },
    { t: PICK - 0.05, body: "crouch", dur: UP - PICK + 0.35, lean: 4 }, op(D_GRIP(1), PICK, HOLD_TO + 0.5 - PICK, 2, 1.0, D_GRIP(-1)), { t: PICK, attend: [H_GROUND[0], 0.2, H_GROUND[2]], amt: 0.6 },
    { t: UP + 0.6, attend: "mantri", amt: 0.5 }, { t: T.meraba, face: "focus", dur: 1.4 }, { t: T.q3, face: "surprise", dur: 1.8 },
    // back to his place during the cut-away; the sale goes to Rohim, the sack
    { t: T.rahasia + 0.8, walk: [0.55, 0.95], dur: 0.85 }, { t: T.rahasia + 1.75, walk: D_SPOT, dur: 0.6 }, { t: T.rahasia + 0.8, attend: null }, { t: T.rahasia + 2.5, attend: D_HENS_P, amt: 0.5 },
    { t: T.juragan2, attend: "juragan", amt: 0.5 }, { t: T.memborong, face: "surprise", dur: 1.2 }, { t: T.rohimE, face: "neutral", dur: 1.0 },
    { t: T.rohim3, attend: "rohim", amt: 0.7 }, { t: T.sekarung, face: "surprise", dur: 1.2 }, { t: T.q4 + 0.3, face: "surprise", dur: 1.4 },
  ],
  juragan: [
    ...[0, ...KIPAS_REST.map((w) => w[1])].map((a, i) => op((t) => KIPAS(t).p, a, (KIPAS_REST[i]?.[0] ?? KIPAS_TO) - a, 3, 1.0, () => [6.84, 0.8, 1.62])), { t: 0, attend: GRILL_P, amt: 0.5 }, { t: T.juragan0 - 0.1, attend: null }, { t: T.sehat + 0.2, attend: GRILL_P, amt: 0.5 },
    { t: T.juragan0 + 0.2, face: "laugh", dur: 1.0 }, { t: T.ngakak + 0.1, glance: "darmo", dur: 0.9 },
    { t: 29.0, attend: "mantri", amt: 0.6 }, { t: 29.3, face: "laugh", dur: 0.8 },
    { t: 30.4, walk: [2.4, 1.75], dur: 4.3 }, { t: 30.4, attend: null }, { t: 34.8, attend: "darmo", amt: 0.5 }, { t: T.meraba, attend: (t: number) => CROP_AT(t), amt: 0.4 },
    { t: T.q3 + 0.3, face: "surprise", dur: 1.4 },
    // during the cut-away: to Rohims front fence; the sale
    { t: 44.5, walk: [-0.95, 1.72], dur: 3.2 }, { t: 44.5, attend: null }, { t: 47.8, attend: R_HENS_P, amt: 0.5 },
    { t: T.memborong - 0.1, point: R_HENS_P, dur: 1.4, hand: "l", lean: 3, dip: 0.02 }, { t: T.lima, face: "laugh", dur: 1.2 }, { t: T.rohim3, glance: "rohim", dur: 1.0 }, { t: T.rohim3 + 0.4, walk: [1.0, 1.8], dur: 2.1 }, { t: T.q4 + 0.2, face: "laugh", dur: 1.4 },
  ],
  mantri: [
    { t: 0, attend: null }, { t: 25.6, walk: [7.8, 2.55], dur: 3.5 }, { t: 29.15, attend: "juragan", amt: 0.6 },
    { t: 29.6, walk: [1.6, 2.5], dur: 5.8 }, { t: 29.6, attend: null }, { t: 35.45, walk: [1.45, 1.62], dur: 0.85 }, { t: 35.9, attend: "darmo", amt: 0.5 },
    { t: T.meraba - 0.45, point: (t: number) => CROP_AT(t), dur: T.q3e - T.meraba + 0.55, hand: "r", lean: 0, dip: 0 }, { t: T.meraba, face: "focus", dur: 1.4 }, ...say(T.q3, T.q3e, 23),
    { t: T.rahasia + 0.45, walk: [1.45, 2.5], dur: 0.85 }, { t: T.rahasia + 1.35, walk: [3.3, 2.5], dur: 1.8 },{ t: T.rahasia + 0.45, attend: null }, { t: T.rahasia + 2.5, attend: "juragan", amt: 0.4 },
  ],
  warga1: pace([-6.5, 2.95], [5.0, 2.95], 0.9, 0.3, TOTAL, 1.1),
  warga2: pace([-8.0, -6.45], [8.0, -6.45], 0.85, 0.0, TOTAL, 1.2),
  warga3: pace([8.0, -9.05], [-8.0, -9.05], 0.9, 0.4, TOTAL, 1.0),
  anak: [...pace([-3.0, -6.05], [3.0, -6.05], 0.6, 0.5, TOTAL, 1.4), { t: T.ngakak + 0.1, face: "laugh", dur: 1.0 }],
  anak2: [...pace([3.4, 3.55], [5.6, 3.55], 0.55, 0.8, TOTAL, 1.6)],
  kakek: [{ t: 0, body: "sit", dur: TOTAL + 1, seat: 0.42 }, { t: 0, attend: GRILL_P, amt: 0.5 }, { t: T.ngakak + 0.2, glance: "darmo", dur: 1.0 }, { t: T.ngakak + 0.3, face: "laugh", dur: 1.0 }, { t: 30.2, attend: "juragan", amt: 0.4 }],
};
export const cast = makeCast(members, tracks, SOLIDS);

// ---------- the target list (B86 e2), from words.json --------------------------------------------------------------------------------------------------
// 0.00 Bang Rohim menabur kerikil (medium: the fling)   1.10 kerikil ke tempat makan ayamnya (insert: the gravel lands, the hens peck)   3.36 kandang sebelah (aerial)
// 4.62 punya Pak Darmo (medium, low)   5.60 juragan sate (medium: the boss fanning his grill)   6.38 borong ayam yang paling sehat (insert, high: plump hens)
// 7.96 Pak Darmo ngakak (close)   9.50 "Ayam dikasih batu? Biar renyah, Him?" (medium: a pan from Darmo to the gravel)   12.48 Rohim diam (close)
// 13.78 terus menabur segenggam tiap pagi (insert: the scoop tips)   16.06 dua kandang (wide, high)   17.92 jagung pipil utuh (top-down insert: the corn)
// 19.34 ayam Darmo paling lahap (insert, low: gobbling)   21.54 "Ayamku rakus, ayammu ngemil batu." (close)   24.30 hari kesepuluh (aerial)
// 25.52 tembolok ayam Darmo menggembung keras (insert: the crops swell)   27.96 jagungnya nggak disentuh (insert, high: the full trough)
// 29.34 ayam Rohim masih mematuki jagung (medium, low)   32.40 hari kelima belas (wide: Darmo to the fence)   33.92 juragan datang bareng mantri (wide: tracked)
// 36.30 mantri meraba tembolok (insert: fingers on the crop)   38.38 "Penuh jagung. Nggak turun-turun." (close)   41.46 .. 48.16 cut-away (the gizzard)
// 48.26 ayam yang dilepas mungut kerikil sendiri (insert, low: the free hens at the heap)   50.66 .. 54.06 cut-away (no grit: the corn stuck)
// 54.16 juragan memborong lima puluh ayam (medium: he points)   55.92 ayam Rohim (wide: the crates)   56.70 Rohim menyodorkan sekarung kerikil (medium: over the fence)
// 59.50 "Biar renyah, Mo." (the hook framing: the loop)
export const HOOK_CAM = frame({ pos: V(-0.95, 0, 0.4), h: 1.4 }, "medium", "threeq", { side: -22 });

const C2 = frame({ pos: V(-1.3, 0.05, 0.5), h: 0.5 }, "insert", "high", { w: 1.0, side: -16 });                       // kerikil ke tempat makan ayamnya
const C3 = lens(frame({ pos: V(2.4, 0, -0.6), h: 1.8 }, "aerial", "high", { side: 10 }), 60);                            // kandang sebelah (aerial)
const C4 = frame({ pos: V(0.5, 0, 0.35), h: 1.4 }, "medium", "low", { side: 18 });                                       // punya Pak Darmo (low)
const C5 = frame({ pos: V(7.4, 0, 1.6), h: 1.75 }, "medium", "threeq", { side: 12 });                                     // juragan sate
const C6 = frame({ pos: V(-1.45, 0.0, 0.85), h: 0.5 }, "insert", "high", { w: 1.3, side: -12 });                        // ayam yang paling sehat
const C7 = frame({ pos: V(0.5, 0, 0.35), h: 1.4 }, "close", "eye", { side: 16 });                                        // Pak Darmo ngakak
const C8 = frame({ pos: V(0.15, 0, 0.4), h: 1.4 }, "medium", "threeq", { side: 26 });                                    // "Ayam dikasih batu?" (a pan to the gravel)
const C9 = frame({ pos: V(-0.5, 0, 0.35), h: 1.4 }, "close", "eye", { side: -18 });                                      // Rohim diam
const C10 = frame({ pos: V(-1.0, 0.45, 0.45), h: 0.6 }, "insert", "threeq", { w: 0.9, side: -30 });                     // terus menabur segenggam
const C11 = frame({ pos: V(0, 0, -0.2), h: 2.2 }, "wide", "high", { side: -6 });                                         // dua kandang
const C12 = frame({ pos: V(1.6, 0.12, 0.6), h: 0.3 }, "insert", "top", { w: 1.0 });                                      // jagung pipil utuh (top-down)
const C13 = frame({ pos: V(1.45, 0.1, 0.72), h: 0.45 }, "insert", "eye", { w: 0.9, side: 88 });                        // ayam Darmo paling lahap
const C14 = frame({ pos: V(0.5, 0, 0.35), h: 1.4 }, "close", "threeq", { side: 24 });                                    // "Ayamku rakus, ayammu ngemil batu."
const C15 = lens(frame({ pos: V(1.9, 0, -0.8), h: 2.0 }, "aerial", "high", { side: -14 }), 58);                         // hari kesepuluh (aerial)
const C16 = frame({ pos: V(1.75, 0.08, 0.55), h: 0.4 }, "insert", "eye", { w: 0.95, side: 88 });   // tembolok menggembung keras: the hens turned to face the open run, the camera in it
const C17 = frame({ pos: V(1.45, 0.0, 0.5), h: 0.5 }, "insert", "high", { w: 1.3, side: 10 });                          // jagungnya nggak disentuh
const C18 = frame({ pos: V(-1.1, 0, 0.6), h: 1.3 }, "medium", "low", { side: -84 });                                    // ayam Rohim masih mematuki
const C19 = frame({ pos: V(0.6, 0, 1.4), h: 1.8 }, "wide", "threeq", { side: -18 });                                     // hari kelima belas
const C20a = frame({ pos: V(4.4, 0, 2.2), h: 1.8 }, "wide", "eye", { side: 8 });                                      // juragan datang (from)
const C20b = frame({ pos: V(2.8, 0, 2.1), h: 1.8 }, "wide", "eye", { side: 8 });   // juragan datang bareng mantri
const C21 = frame({ pos: V(1.5, 0.6, 1.3), h: 0.5 }, "insert", "threeq", { w: 0.8, side: 30 });                         // mantri meraba tembolok
const C22 = frame({ pos: V(1.45, 0, 1.62), h: 1.4 }, "close", "eye", { side: 28 });                                     // "Penuh jagung"
const C23 = frame({ pos: V(1.4, 0, 1.2), h: 1.6 }, "medium", "threeq", { side: 20 });                                   // (under the cut-away)
const C24 = frame({ pos: V(-4.4, 0.05, 2.15), h: 0.45 }, "insert", "low", { w: 1.0, side: 90 });                        // ayam yang dilepas mungut kerikil
const C25 = frame({ pos: V(-0.9, 0, 1.4), h: 1.6 }, "medium", "threeq", { side: -10 });                                 // (under the second cut-away)
const C26 = frame({ pos: V(-0.95, 0, 1.72), h: 1.4 }, "medium", "threeq", { side: -26 });                               // juragan memborong
const C27 = frame({ pos: V(-1.4, 0, 1.1), h: 1.8 }, "wide", "threeq", { side: -12 });                                   // lima puluh ayam Rohim (the crates)
const C28 = frame({ pos: V(0, 0, 0.3), h: 1.4 }, "medium", "threeq", { side: 26 });                                     // Rohim menyodorkan sekarung kerikil

export const shots: Shot[] = [
  // PUSH-IN: Rohim flings the gravel at his trough
  { from: 0, target: "Bang Rohim menabur kerikil", a: HOOK_CAM, b: dolly(HOOK_CAM, 0.05), ease: "io" },
  // PUSH-IN: the gravel lands among the corn, the hens peck
  { from: T.kerikil0 - 0.1, target: "kerikil ke tempat makan ayamnya (insert)", a: C2, b: dolly(C2, 0.08), ease: "out" },
  // CRANE: forward over the two runs, the stall, the road (wide lens, B117 a)
  { from: T.kandang - 0.1, target: "kandang sebelah (aerial)", a: C3, b: dolly(C3, 0.035), ease: "lin" },
  // ORBIT: low round Darmo, hands on hips
  { from: T.pak0 - 0.1, target: "punya Pak Darmo (low)", a: C4, b: orbit(C4, -8), ease: "io" },
  // PUSH-IN: the boss fanning his grill
  { from: T.juragan0 - 0.1, target: "juragan sate", a: C5, b: dolly(C5, 0.05), ease: "out" },
  // ORBIT: over the plump hens
  { from: T.borong0 - 0.1, target: "borong ayam yang paling sehat (insert, high)", a: C6, b: orbit(C6, 9), ease: "io" },
  // PUSH-IN: Darmo laughs
  { from: T.pak1 - 0.1, target: "Pak Darmo ngakak", a: C7, b: dolly(C7, 0.05), ease: "out" },
  // PAN: from Darmo to the gravel in Rohim trough
  { from: T.q1 - 0.15, target: "Ayam dikasih batu? Biar renyah, Him? (Darmo points)", a: C8, b: tiltTo(C8, V(-1.2, 0.5, 0.45)), ease: "io" },
  // PUSH-IN: the silent man
  { from: T.rohim1 - 0.1, target: "Rohim diam (close)", a: C9, b: dolly(C9, 0.06), ease: "out" },
  // PUSH-IN: the scoop tips, a handful a morning
  { from: T.menabur1 - 0.12, target: "terus menabur segenggam tiap pagi (insert)", a: C10, b: dolly(C10, 0.1), ease: "in" },
  // ORBIT: high over the two runs
  { from: T.dua - 0.1, target: "dua kandang (wide, high)", a: C11, b: orbit(C11, -7), ease: "lin" },
  // CRANE: top-down onto the corn
  { from: T.jagung0 - 0.12, target: "jagung pipil utuh (top-down)", a: C12, b: dolly(C12, 0.08), ease: "out" },
  // PUSH-IN: low among Darmo hens gobbling
  { from: T.ayamD - 0.1, target: "ayam Darmo paling lahap (insert, low)", a: C13, b: dolly(C13, 0.1), ease: "io" },
  // PUSH-IN: Darmo boast
  { from: T.q2 - 0.15, target: "Ayamku rakus, ayammu ngemil batu.", a: C14, b: dolly(C14, 0.05), ease: "io" },
  // PULL-OUT: the tenth day from above
  { from: T.hari10 - 0.1, target: "hari kesepuluh (aerial)", a: C15, b: dolly(C15, -0.03), ease: "lin" },
  // PUSH-IN: the crops swell hard (the signature)
  { from: T.tembolok0 - 0.12, target: "tembolok ayam Darmo menggembung keras (insert)", a: C16, b: dolly(C16, 0.1), ease: "out" },
  // ORBIT: the full trough nobody touches
  { from: T.jagungnya - 0.1, target: "jagungnya nggak disentuh lagi (insert, high)", a: C17, b: orbit(C17, -9), ease: "io" },
  // ORBIT: low on Rohim hens still pecking
  { from: T.ayamR - 0.1, target: "ayam Rohim masih mematuki jagung (low)", a: C18, b: orbit(C18, 8), ease: "io" },
  // PUSH-IN: the fifteenth day, Darmo to the front fence
  { from: T.hari15 - 0.1, target: "hari kelima belas (wide)", a: C19, b: dolly(C19, 0.05), ease: "out" },
  // TRUCK: along the lane with the boss and the officer
  { from: T.juragan1 - 0.1, target: "juragan sate datang bareng mantri hewan (wide, tracked)", a: C20a, b: C20b, ease: "lin" },
  // PUSH-IN: the officer fingers on the crop
  { from: T.mantri1 - 0.1, target: "mantri meraba tembolok ayam Darmo (insert)", a: C21, b: dolly(C21, 0.1), ease: "out" },
  // PUSH-IN: the officer verdict
  { from: T.q3 - 0.15, target: "Penuh jagung. Nggak turun-turun. (close)", a: C22, b: dolly(C22, 0.05), ease: "io" },
  // HOLD: under the cut-away
  { from: T.rahasia - 0.1, target: "(cut-away: the gizzard)", a: C23, b: C23, ease: "io" },
  // PUSH-IN: low on the free hens pecking gravel on the lane
  { from: T.lepas - 0.1, target: "ayam yang dilepas mungut kerikil sendiri (insert, low)", a: C24, b: dolly(C24, 0.1), ease: "io" },
  // HOLD: under the second cut-away
  { from: T.kandang2 - 0.1, target: "(cut-away: no grit, the corn stuck)", a: C25, b: C25, ease: "io" },
  // ORBIT: the boss points at Rohim hens
  { from: T.juragan2 - 0.1, target: "juragan memborong lima puluh ayam", a: C26, b: orbit(C26, 8), ease: "io" },
  // PULL-OUT: the crates on the lane, Rohim hops
  { from: T.rohimE - 0.1, target: "ayam Rohim (wide: the crates)", a: C27, b: dolly(C27, -0.04), ease: "out" },
  // ORBIT: the sack over the shared fence
  { from: T.rohim3 - 0.1, target: "Rohim menyodorkan sekarung kerikil ke Darmo", a: C28, b: orbit(C28, -8), ease: "io" },
  // ARC: swinging round onto the hook framing as Rohim says the line: the loop
  { from: T.q4 - 0.15, target: "Biar renyah, Mo. (the hook framing)", a: frame({ pos: V(-0.95, 0, 0.4), h: 1.4 }, "medium", "threeq", { side: -34 }), b: HOOK_CAM, ease: "io" },
];
export const outroShots: Shot[] = [{ from: 0, target: "Bang Rohim menabur kerikil", a: HOOK_CAM }];

/** B153: the signs with words on them, as their four world corners (world.tsx draws them there): each is whole in the frame or out of it */
const board = (id: string, x: number, y: number, z: number, w: number, h: number) => ({ id, corners: [[x - w / 2, y - h / 2, z], [x + w / 2, y - h / 2, z], [x + w / 2, y + h / 2, z], [x - w / 2, y + h / 2, z]] as [number, number, number][] });
export const SIGN_SATE = { p: [7.2, 1.84, 1.26] as Pt, w: 1.3, h: 0.36 };
export const SIGNS = [board("SATE AYAM", SIGN_SATE.p[0], SIGN_SATE.p[1], SIGN_SATE.p[2], SIGN_SATE.w, SIGN_SATE.h)];
