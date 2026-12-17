/* Peternak bebek yang menaburi pakan bebeknya dengan kulit kerang: the cast, the blocking and the shot list, all pure (no React), on the ricks3 kit.
   A made-up story with one true fact: two duck pens side by side in a village, a dirt lane between them. Mas Danu tips crushed shell from a bucket into
   his ducks' trough; next door Pak Kasim laughs ("Bebek dikasih sampah seafood? Biar bertelur kerang, Nu?"). The prize: the salted-egg collector takes only
   smooth eggs. Both feed rice bran; Kasim's ducks lay the most. In the third week Kasim's eggs come thin: they crack in his hand and in the crate, one is
   soft with no shell; Danu's stay smooth. The collector taps Kasim's eggs one by one: "Retak semua. Nggak bisa diasinin." The reason: an egg's shell is
   made of calcium and a laying duck needs a lot of it; shell is calcium; its big pieces sit in the gizzard and dissolve slowly at night, while the shell is
   being made. The collector takes all of Danu's eggs; Danu hands Kasim a sack of shell.
   Every person was written new for this topic (B89), all men (B124), all heads white (B46 i), the ricks face (B90), each in the clothes of a role (B120).
   B134: a village at work: the salted-egg stall with a grandfather coating eggs and two helpers, a duck herder with his flock in the paddy at the right,
   kids in the yard, a man on the lane, motorbikes on the road behind.
   Blocking from above (x to the screen right, z to the camera):
      the lane x -0.65 .. 0.65 runs from the yard (z 3.6 .. 5.6) back to the road (z -8.6 .. -6.8); Danu's pen x -4.6 .. -0.65, Kasim's 0.65 .. 4.6, z -4.4 .. 3.6,
      each fenced with bamboo, a gate gap at the front corner by the lane (x 0.65 .. 1.7, z 2.2 .. 3.6); inside: a concrete pond at the back, a raised night
      hut with the nests, a low feed trough along the front fence, the egg crate on a bench in the gate gap; Danu stands at (-1.35, 3.25), Kasim at (1.35, 3.25);
      the collector's stall at the front left (x -7.0 .. -4.4), the paddy with the herder at the right (x 5.2 .. 16), houses behind the road.
   All times come from the voice (words.json) through `T` below. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, frame, lens, orbit, tiltTo, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const TOTAL = 58.58, LOOP_AT = 57.92;   // the last word ends at 57.88 s; from there the picture is the first moment again (the loop)

// ---------- the people (all new for this video, B89, B121: every two faces differ in at least 3 parts) -----------------------------------------------
/** Mas Danu, the duck farmer who feeds the shell: a pale caping, a rust tee, swept hair, a square jaw, small eyes, a rag on the shoulder */
export const DANU: Person = { role: "petani", skin: "#ffffff", hair: "sapuan", hairColor: "#1c130c", hat: "caping", hatColor: "#e2c98a", shirt: "#d0603a", shirt2: "#a8482a", garment: "tee", pants: "#3b4a5e", shoe: "#2a2420", build: "slim", rag: "#f2e6c8", head: "kotak", headAspect: 0.92, eyeSize: 0.82, eyeGap: 1.06, eyeHigh: 0.35, lids: 0.2, mouthW: 0.96, mark: "bintik", brow: "lurus", face: "ricks" };
/** Pak Kasim, the neighbour who laughs (the one moustache, B82): a black peci, a checked-green buttoned shirt, round build, a long chin, a wide mouth */
export const KASIM: Person = { role: "warga", skin: "#ffffff", hair: "belah", hairColor: "#18120e", hat: "peci", hatColor: "#141218", shirt: "#4f8a5a", shirt2: "#3a6a44", garment: "buttons", pants: "#4a3a2c", shoe: "#2a2420", build: "round", mustache: true, head: "lonjong", headAspect: 1.06, eyeSize: 0.96, eyeGap: 0.9, eyeHigh: 0.1, lids: 0.35, mouthW: 1.28, brow: "tebal", face: "ricks" };
/** the salted-egg collector: a navy apron over a white tee, a red bandana, cropped hair, a pointed chin, big eyes */
export const PENGEPUL: Person = { role: "penjual", skin: "#ffffff", hair: "cepak", hairColor: "#1a120c", hat: "bandana", hatColor: "#d8342a", shirt: "#f2efe6", shirt2: "#cfcabe", garment: "apron", pants: "#2f3440", shoe: "#1e1a18", build: "normal", rag: "#e8dcc0", head: "lancip", headAspect: 0.94, eyeSize: 1.12, eyeGap: 1.0, eyeHigh: -0.2, lids: 0.05, mouthW: 0.9, mark: "tahi", brow: "lengkung", face: "ricks" };
/** the collector's helper who carries the crate: a lime tee, a navy cap, spiky hair, a round face */
export const WARGA1: Person = { role: "penjual", skin: "#ffffff", hair: "jabrik", hairColor: "#22160e", hat: "cap", hatColor: "#2a3a6a", shirt: "#a8d04a", shirt2: "#88b02e", garment: "tee", pants: "#3a3436", shoe: "#ece4d2", build: "slim", rag: "#f0e8d0", head: "bulat", headAspect: 0.9, eyeSize: 0.9, eyeGap: 1.16, eyeHigh: 0.45, lids: 0.25, mouthW: 1.1, brow: "pendek", face: "ricks" };
/** the duck herder in the paddy: an indigo work shirt, a dark caping, stubble, full cheeks */
export const WARGA2: Person = { role: "petani", skin: "#ffffff", hair: "acak", hairColor: "#20140c", hat: "caping", hatColor: "#9a7a3e", shirt: "#3a4a8a", shirt2: "#2a3a6a", garment: "buttons", pants: "#2f2f38", shoe: "#2a2622", build: "normal", rag: "#d8c8a0", head: "lebar", headAspect: 0.96, eyeSize: 0.88, eyeGap: 0.94, eyeHigh: -0.4, lids: 0.3, mouthW: 1.02, stubble: true, brow: "garis", face: "ricks" };
/** a second helper at the stall: a peach koko, a white cap, curly hair, a scar through the brow */
export const WARGA3: Person = { role: "penjual", skin: "#ffffff", hair: "keriting", hairColor: "#1e140c", hat: "cap", hatColor: "#f2f0ea", shirt: "#f0a878", shirt2: "#d88858", garment: "koko", pants: "#2f3a2c", shoe: "#2a2420", build: "normal", rag: "#e8e0d0", head: "kotak", headAspect: 0.98, eyeSize: 1.04, eyeGap: 1.1, eyeHigh: 0.2, lids: 0.1, mouthW: 0.84, mark: "codet", brow: "kacang", face: "ricks" };
/** a buyer at the stall: a grey jacket, a maroon beanie, a quiff, dimples */
export const WARGA5: Person = { role: "warga", skin: "#ffffff", hair: "jambul", hairColor: "#1a120c", hat: "beanie", hatColor: "#8a2a3a", shirt: "#8a929a", shirt2: "#6a727a", garment: "jacket", pants: "#3a3f52", shoe: "#e8e0d0", build: "slim", head: "lonjong", headAspect: 0.92, eyeSize: 0.94, eyeGap: 1.2, eyeHigh: 0.55, lids: 0.15, mouthW: 1.16, mark: "lesung", brow: "lurus", face: "ricks" };
/** a boy in the yard: a turquoise tee, an undercut, freckles */
export const ANAK: Person = { role: "anak", skin: "#ffffff", hair: "undercut", hairColor: "#2a1a0e", shirt: "#2fb8b0", shirt2: "#20908a", garment: "tee", pants: "#5a4a3a", shoe: "#f0e8d6", build: "slim", head: "bulat", headAspect: 0.86, eyeSize: 1.16, eyeGap: 0.9, eyeHigh: 0.2, lids: 0.0, mouthW: 0.82, mark: "bintik", brow: "lengkung", face: "ricks" };
/** a second boy: an orange buttoned shirt, a purple cap, a fringe */
export const ANAK2: Person = { role: "anak", skin: "#ffffff", hair: "acak", hairColor: "#24180f", hat: "cap", hatColor: "#6a3a9a", shirt: "#f08a2a", shirt2: "#d0701a", garment: "buttons", pants: "#2a4a7a", shoe: "#f0e8d6", build: "slim", head: "lancip", headAspect: 0.88, eyeSize: 0.86, eyeGap: 1.04, eyeHigh: -0.3, lids: 0.3, mouthW: 0.94, mark: "lesung", brow: "tebal", face: "ricks" };
/** the grandfather coating eggs at the stall (the one older person, B82): bald, a cream koko */
export const KAKEK: Person = { role: "kakek", skin: "#ffffff", hair: "bald", hairColor: "#d0ccc4", shirt: "#efe6cc", shirt2: "#d0c6a8", garment: "koko", pants: "#4a4038", shoe: "#2b241e", build: "slim", head: "lebar", headAspect: 1.02, eyeSize: 0.9, eyeGap: 1.18, eyeHigh: -0.5, lids: 0.4, mouthW: 1.06, mark: "tahi", brow: "garis", face: "ricks" };
/** a man walking the lane with a hoe on his way to the field: a sand tee, cropped hair, a wide face */
export const WARGA4: Person = { role: "warga", skin: "#ffffff", hair: "cepak", hairColor: "#1e1610", shirt: "#d8c08a", shirt2: "#b8a06a", garment: "tee", pants: "#4a3a2a", shoe: "#2a2622", build: "round", head: "kotak", headAspect: 0.9, eyeSize: 1.0, eyeGap: 0.86, eyeHigh: 0.6, lids: 0.35, mouthW: 0.9, brow: "kacang", face: "ricks" };
/** a passer-by on the road verge: a red jacket, a black cap, messy hair */
export const WARGA6: Person = { role: "warga", skin: "#ffffff", hair: "acak", hairColor: "#1a120c", hat: "cap", hatColor: "#1e1e22", shirt: "#c8343a", shirt2: "#a8242a", garment: "jacket", pants: "#5a5a62", shoe: "#e8e0d0", build: "normal", head: "bulat", headAspect: 1.0, eyeSize: 1.06, eyeGap: 1.0, eyeHigh: 0.0, lids: 0.2, mouthW: 1.2, mark: "codet", brow: "pendek", face: "ricks" };

// ---------- the places ---------------------------------------------------------------------------------------------------------------------------
export const LANE_X = 0.65, PEN: { x: [number, number]; z: [number, number] } = { x: [0.65, 4.6], z: [-4.4, 3.6] };
export const ROAD: [number, number] = [-8.6, -6.8], ROAD_A = -8.15, ROAD_B = -7.25;
/** the gate gap at each pen's front corner by the lane: the front fence runs from the outer side to |x| 1.7, the lane fence from the back to z 2.2 */
export const GATE_X = 1.7, GATE_Z = 2.2;
/** the low wooden feed trough along each pen's front fence (Danu's side; Kasim's mirrored), its top */
export const TROUGH_X: [number, number] = [-2.95, -1.75], TROUGH_Z = 3.0, TROUGH_H = 0.16;
/** the concrete pond at the back of each pen (Danu's), its water level; the raised night hut with the nests */
export const POND: { x: [number, number]; z: [number, number] } = { x: [-4.15, -1.45], z: [-3.95, -1.85] }, POND_Y = 0.2;
export const HUT: { x: [number, number]; z: [number, number] } = { x: [-4.4, -2.8], z: [-1.3, 0.5] }, HUT_FLOOR = 0.4;
/** the egg crates on their benches in the gate gaps; the bench top */
export const CRATE_D: Pt = [-0.98, 0, 2.55], CRATE_K: Pt = [0.98, 0, 2.55], BENCH_H = 0.36;
/** the sack of shell at Danu's feet by the trough's end */
export const SACK_AT: Pt = [-0.9, 0, 3.6];
/** the salted-egg stall at the front left, its sign; the collector's motorbike in the yard */
export const STALL: Pt = [-5.7, 0, 4.0], MOTOR_AT: Pt = [3.2, 0, 5.6];
/** the paddy at the right with the herder and his flock */
export const PADDY: { x: [number, number]; z: [number, number] } = { x: [5.4, 17], z: [-4.6, 2.2] };
/** B140 b: the filled ground (things stand there) */
export const PADDIES: { x: [number, number]; z: [number, number] }[] = [{ x: [-26, 26], z: [6.4, 22] }];
export const GRASS_PLOTS: { x: [number, number]; z: [number, number] }[] = [{ x: [-24, -7.4], z: [-6.2, 2.4] }, { x: [17.4, 26], z: [-6.2, 2.6] }];
export const FILLED: { x: [number, number]; z: [number, number] }[] = [{ x: [-4.6, 4.6], z: PEN.z }, PADDY, ...GRASS_PLOTS, ...PADDIES, { x: [-7.0, -4.4], z: [3.0, 5.0] }];
const wrap = (v: number) => ((v % 48) + 48) % 48;
/** B140 c: the movers on the road behind: motorbikes and a pickup with sacks (1.7 m/s to +x on the far lane, 2.4 m/s to -x) */
export const MOVERS: { id: string; kind: "motor" | "pikap"; at: (t: number) => [number, number] }[] = [
  { id: "motor1", kind: "motor", at: (t) => [-24 + wrap(1.7 * t + 4), ROAD_A] },
  { id: "pikap1", kind: "pikap", at: (t) => [-24 + wrap(1.7 * t + 24), ROAD_A] },
  { id: "motor2", kind: "motor", at: (t) => [-24 + wrap(1.7 * t + 40), ROAD_A] },
  { id: "motor3", kind: "motor", at: (t) => [24 - wrap(2.4 * t + 12), ROAD_B] },
  { id: "pikap2", kind: "pikap", at: (t) => [24 - wrap(2.4 * t + 32), ROAD_B] },
];

type WW = { w: string; a: number; b: number };
const X = WORDS as WW[];
const wa = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].a; };
const wb = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].b; };
const win = (a: number, b: number): [number, number, string][] => X.filter((w) => w.a >= a - 0.01 && w.a < b).map((w) => [w.a, Math.min(Math.max(w.b, w.a + 0.2), b), w.w]);   // B97: the text drives the mouth shapes
const accents = (a: number, b: number) => win(a, b).filter((_, i) => i % 2 === 1).map((w) => w[0]);

/** the moments of the story, read from the voice (B167: a repeated word by its count) */
export const T = {
  danu0: wa("Danu"), menaburi: wa("menaburi"), kulit0: wa("kulit"), kerang0: wb("kerang."),
  kandang: wa("Kandang"), pak0: wa("Pak"), kasim0: wa("Kasim."), pengepul0: wa("Pengepul"), asin: wa("asin"), telur1: wa("telur", 1), mulus0: wb("mulus."),
  pak1: wa("Pak", 1), ngakak: wa("ngakak."), q1: wa("\"Bebek"), q1e: wb("Nu?\""), danu1: wa("Danu", 1), diam: wa("diam,"), menabur: wa("menabur"), sore: wb("sore."),
  dua: wa("Dua"), makan: wa("makan"), dedak: wb("dedak."), bebek1: wa("Bebek"), bertelur0: wb("bertelur."), q2: wa("\"Bebekku"), q2e: wb("cangkang.\""),
  minggu: wa("Minggu"), kulit1: wa("kulit", 1), tipis: wa("tipis."), banyak: wa("Banyak"), retak0: wa("retak"), keranjang: wa("keranjang,"), lembek: wa("lembek"), kulitE: wb("kulit."),
  telurD: wa("Telur"), mulus1: wa("mulus.", 1),
  pengepul1: wa("Pengepul", 1), datang: wa("datang,"), mengetuk: wa("mengetuk"), satu: wa("satu-satu."), q3: wa("\"Retak"), q3e: wb("diasinin.\""),
  rahasia: wa("Rahasianya:"), kalsium0: wa("kalsium,"), butuh: wa("butuh"), banyak1: wa("banyak"), kulitK: wa("Kulit"), kalsiumE: wa("kalsium."),
  kepingan: wa("Kepingan"), nyangkut: wa("nyangkut"), ampela: wa("ampela,"), larut: wa("larut"), malam: wa("malam"), pas: wa("pas"), telurnya: wa("telurnya"), dibuat1: wa("dibuat."),
  pengepul2: wa("Pengepul", 2), memborong: wa("memborong"), danuE: wa("Danu."), danu4: wa("Danu", 3), menyodorkan: wa("menyodorkan"), sekarung: wa("sekarung"), kasimE: wa("Kasim.", 1),
  q4: wa("\"Biar"), q4e: wb("Sim.\""),
};

// ---------- moving things, shared with world.tsx ---------------------------------------------------------------------------------------------------------
const clamp01 = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sm = (u: number) => { const k = clamp01(u); return k * k * (3 - 2 * k); };
export const mix = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** the two cut-aways (the shell made of calcium; then the shell pieces in the gizzard at night) with Danu's trough between them */
export const CUT1: [number, number] = [T.rahasia - 0.1, T.kulitK - 0.1];
export const CUT2: [number, number] = [T.kepingan - 0.1, T.pengepul2 - 0.1];
export const inCut = (t: number) => (t >= CUT1[0] && t < CUT1[1]) || (t >= CUT2[0] && t < CUT2[1]);

// ---- the ducks: upright laying ducks (itik), facing +x in their own frame. A duck is a pure function of t: where it is, its heading, its neck's dip
// (a peck), its waddle step phase (-1 = standing) and whether it swims. yaw: atan2(-dz, dx) faces the direction (dx, dz). ----------------------------
export type Duck = { x: number; z: number; yaw: number; peck: number; step: number; swim: boolean; coat: number };
type DuckPlan = (t: number) => Duck;
const peckAt = (t: number, ph: number, rate = 2.2) => { const u = ((t * rate + ph) % 1 + 1) % 1; return u < 0.5 ? Math.sin(Math.PI * u / 0.5) : 0; };
/** a duck at the trough: standing on the pen side, facing the trough (+z), pecking */
const eater = (x: number, z: number, ph: number, coat: number, rate = 2.2): DuckPlan => (t) => ({ x: x + 0.02 * Math.sin(t * 0.7 + ph * 3), z, yaw: -Math.PI / 2 + 0.25 * Math.sin(t * 0.5 + ph * 4), peck: 0.3 + 0.7 * peckAt(t, ph, rate), step: -1, swim: false, coat });
/** a duck swimming a slow loop round (cx, cz) */
const swimmer = (cx: number, cz: number, r: number, w: number, ph: number, coat: number): DuckPlan => (t) => { const a = w * t + ph; return { x: cx + r * Math.cos(a), z: cz + 0.7 * r * Math.sin(a), yaw: Math.atan2(-(0.7 * r * Math.cos(a) * w), -r * Math.sin(a) * w), peck: 0.15 * (0.5 + 0.5 * Math.sin(t * 1.3 + ph)), step: -1, swim: true, coat }; };
/** a duck waddling between a and b at 0.3 m/s, stopping 1.2 s at each end to peck the ground */
const walker = (a: [number, number], b: [number, number], ph: number, coat: number): DuckPlan => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]), leg = d / 0.3, cyc = 2 * (leg + 1.2);
  return (t) => {
    const u = ((t + ph * cyc) % cyc + cyc) % cyc, go = u < leg, back = u >= leg + 1.2 && u < 2 * leg + 1.2;
    const k = go ? u / leg : u < leg + 1.2 ? 1 : back ? 1 - (u - leg - 1.2) / leg : 0, from = back ? b : a, to = back ? a : b;
    const moving = go || back, dx = to[0] - from[0], dz = to[1] - from[1];
    return { x: a[0] + (b[0] - a[0]) * k, z: a[1] + (b[1] - a[1]) * k, yaw: Math.atan2(-dz, dx), peck: moving ? 0.05 : 0.6 * peckAt(t, ph, 1.6), step: moving ? u * 4.2 : -1, swim: false, coat };
  };
};
const side = (p: DuckPlan, s: number): DuckPlan => (t) => { const d = p(t); return s > 0 ? d : { ...d, x: -d.x, yaw: Math.PI - d.yaw }; };
// Danu's pen (built on the -x side); Kasim's is the same mirrored, his ducks with other phases
const PEN_DUCKS = (k: number): DuckPlan[] => [
  eater(-2.82, 2.74, 0.1 + k * 0.3, 0), eater(-2.52, 2.7, 0.55 + k * 0.2, 1), eater(-2.22, 2.76, 0.3 + k * 0.4, 2), eater(-1.95, 2.72, 0.8 + k * 0.1, 0, 2.6),
  swimmer(-2.8, -2.9, 0.75, 0.32, 0.4 + k, 1), swimmer(-2.6, -2.75, 0.45, -0.45, 2.0 + k, 2), swimmer(-3.1, -3.0, 0.3, 0.6, 3.1 + k, 0),
  walker([-4.1, 1.15], [-2.4, 1.6], 0.1 + 0.3 * k, 1), walker([-2.1, 0.9], [-1.3, 2.0], 0.6 + 0.2 * k, 2), walker([-4.0, 2.1], [-3.2, 1.0], 0.35 + 0.25 * k, 0),
];
export const DUCKS_D = PEN_DUCKS(0).map((p) => side(p, 1));
export const DUCKS_K = PEN_DUCKS(1).map((p) => side(p, -1));
/** the herder walks the paddy's bund line z -0.9 between x 6.4 and 14.6 at 0.45 m/s; his flock waddles in the water behind him */
const HERD_A: [number, number] = [6.4, -0.9], HERD_B: [number, number] = [14.6, -0.9], HERD_V = 0.45, HERD_STOP = 1.6;
const herdLeg = (HERD_B[0] - HERD_A[0]) / HERD_V, HERD_CYC = 2 * (herdLeg + HERD_STOP);
export const herder = (t: number): { x: number; dir: number } => {
  const u = (t % HERD_CYC + HERD_CYC) % HERD_CYC;
  if (u < herdLeg) return { x: HERD_A[0] + HERD_V * u, dir: 1 };
  if (u < herdLeg + HERD_STOP) return { x: HERD_B[0], dir: 0 };
  if (u < 2 * herdLeg + HERD_STOP) return { x: HERD_B[0] - HERD_V * (u - herdLeg - HERD_STOP), dir: -1 };
  return { x: HERD_A[0], dir: 0 };
};
export const FLOCK: DuckPlan[] = Array.from({ length: 12 }, (_, i) => (t: number) => {
  const lag = 0.9 + 0.35 * (i % 4) + 0.25 * Math.floor(i / 4), h = herder(t - lag / HERD_V), off = 0.5 * (Math.floor(i / 4) - 1) + 0.12 * Math.sin(i * 2.3);
  const dir = h.dir === 0 ? (herder(t - lag / HERD_V - 0.5).x > h.x ? -1 : 1) : h.dir;
  return { x: h.x + 0.08 * Math.sin(t * 1.7 + i), z: HERD_A[1] + 0.55 + off, yaw: dir > 0 ? 0 : Math.PI, peck: h.dir === 0 ? 0.5 * peckAt(t, i * 0.37, 1.4) : 0.1, step: h.dir === 0 ? -1 : t * 4.4 + i, swim: true, coat: i % 3 };
});

// ---- the hands. Danu: the LEFT hand holds the bucket of crushed shell out over his trough (at his left, -x) and tips it (the hook, "menabur tiap sore");
// the RIGHT rests on the hip. At the end the left lifts the sack and holds it out to Kasim. Kasim: the RIGHT tips a basin of bran over his trough (+x),
// lifts an egg to the light ("makin tipis") and points; the LEFT points at Danu's trough for the jab and takes the sack.
export const DANU_AT: [number, number] = [-1.35, 3.25], KASIM_AT: [number, number] = [1.35, 3.25];
const L_HIP_D: Pt = [DANU_AT[0] - 0.23, 0.95, DANU_AT[1] + 0.05], R_HIP_D: Pt = [DANU_AT[0] + 0.25, 0.95, DANU_AT[1] + 0.05];
/** the bucket's lip over the trough: it sways along the trough while tipped */
const OVER_D = (t: number): Pt => [-2.0 - 0.12 * Math.sin(t * 2.1), 0.66, TROUGH_Z + 0.02];
/** when Danu tips the bucket: the hook (until "Kandang"), "menabur tiap sore" */
export const SCATTER_D: [number, number][] = [[-1, T.kandang - 0.35], [T.menabur - 0.35, T.sore + 0.45]];
export const scatterD = (t: number) => SCATTER_D.reduce((m, [a, b]) => Math.max(m, sm((t - a) / 0.4) * (1 - sm((t - b) / 0.4))), 0);
/** the bucket set down on the trough's end between the scatters (from "Dua") and from then on */
export const BUCKET_REST: Pt = [-2.72, 0, 3.42];
const HOLD_TO = T.dua - 0.5, LIFT_SACK = T.danu4 - 0.1, GIVE: Pt = [-0.95, 1.02, 3.48], TAKE = T.sekarung + 0.65;
export const DANU_L = (t: number): Pt => {
  if (t >= HOLD_TO && t < T.menabur - 0.9) return L_HIP_D;
  const s = scatterD(t), hold = mix(L_HIP_D, [-1.72, 0.82, 3.3], 0.8);
  return t < T.menabur - 0.9 && t >= HOLD_TO - 0.6 ? mix(hold, L_HIP_D, sm((t - HOLD_TO + 0.6) / 0.6)) : t >= T.sore + 1.4 ? L_HIP_D : mix(hold, OVER_D(t), s);
};
/** the RIGHT: on the hip; at the end down to the sack's neck at his right foot, up and out to Kasim, then back to the hip (B160: the sack is on his right) */
export const DANU_R = (t: number): Pt => {
  if (t < LIFT_SACK - 0.6) return R_HIP_D;
  const neck: Pt = [SACK_AT[0] - 0.02, 0.5, SACK_AT[2]];
  return t < LIFT_SACK ? mix(R_HIP_D, neck, sm((t - LIFT_SACK + 0.6) / 0.6)) : t < TAKE ? mix(neck, GIVE, sm((t - LIFT_SACK) / 0.6)) : mix(GIVE, R_HIP_D, sm((t - TAKE - 0.15) / 0.6));
};
/** the bucket: in Danu's left hand (tipped while scattering), on the ground by the trough from "Dua" to "menabur", and again after the second scatter */
export const BUCKET = (t: number): { p: Pt; tip: number } | null => {
  if (t >= HOLD_TO && t < T.menabur - 0.9) return { p: BUCKET_REST, tip: 0 };
  if (t >= T.sore + 1.4) return { p: BUCKET_REST, tip: 0 };
  return { p: DANU_L(t), tip: scatterD(t) };
};
/** the sack: on the ground at his right foot, then in his right hand, then in Kasim's left */
const K_GIVE_AT: [number, number] = [-0.5, 3.62];
/** Kasim walks over to Danu for the sack (from "memborong") */
const KW0 = T.memborong + 0.45;
const L_HIP_K2: Pt = [K_GIVE_AT[0] - 0.24, 0.95, K_GIVE_AT[1] + 0.05];
export const KASIM_L = (t: number): Pt => {
  const Q1A = T.q1 - 0.2, Q1B = T.q1e + 0.2, L_HIP_K: Pt = [KASIM_AT[0] - 0.24, 0.95, KASIM_AT[1] + 0.05];
  if (t >= TAKE - 0.5) { const meet: Pt = [GIVE[0] + 0.08, GIVE[1], GIVE[2]]; return t < TAKE ? mix(L_HIP_K2, meet, sm((t - TAKE + 0.5) / 0.5)) : mix(meet, [L_HIP_K2[0] + 0.02, 0.9, L_HIP_K2[2] + 0.06], sm((t - TAKE) / 0.6)); }
  if (t >= KW0) return L_HIP_K2;
  // "makin tipis": the left lifts an egg from the crate to the light, it cracks, and goes back
  const UP0 = T.kulit1 - 0.7, UP1 = T.banyak - 0.2, EGG_UP: Pt = [1.05, 1.32, 3.46], IN_CRATE: Pt = [CRATE_K[0] + 0.04, BENCH_H + 0.14, CRATE_K[2] + 0.1];
  if (t >= UP0 - 0.5 && t < UP1 + 0.9) return t < UP0 ? mix(L_HIP_K, IN_CRATE, sm((t - UP0 + 0.5) / 0.5)) : t < UP1 ? mix(IN_CRATE, EGG_UP, sm((t - UP0) / 0.6)) : t < UP1 + 0.45 ? mix(EGG_UP, IN_CRATE, sm((t - UP1) / 0.45)) : mix(IN_CRATE, L_HIP_K, sm((t - UP1 - 0.45) / 0.45));
  return t >= Q1A - 0.3 && t < Q1B ? mix(L_HIP_K, [0.75, 1.2, 3.1], sm((t - Q1A + 0.3) / 0.3)) : L_HIP_K;
};
/** Kasim's egg in his left hand ("makin tipis"), and when it cracks */
export const KASIM_EGG = (t: number): Pt | null => (t >= T.kulit1 - 0.7 && t < T.banyak + 0.25 ? KASIM_L(t) : null);
export const EGG_CRACK = T.tipis + 0.05;
const R_HIP_K: Pt = [KASIM_AT[0] + 0.25, 0.95, KASIM_AT[1] + 0.05];
const OVER_K = (t: number): Pt => [2.0 + 0.12 * Math.sin(t * 1.9 + 1), 0.7, TROUGH_Z + 0.02];
/** Kasim tips his basin of bran over his trough at the start (until he laughs) and on "makan dedak" */
export const SCATTER_K: [number, number][] = [[-1, T.pak1 - 0.4], [T.makan - 0.6, T.bebek1 + 0.2]];
export const scatterK = (t: number) => SCATTER_K.reduce((m, [a, b]) => Math.max(m, sm((t - a) / 0.4) * (1 - sm((t - b) / 0.4))), 0);
export const KASIM_R = (t: number): Pt => {
  if (t >= KW0) return [K_GIVE_AT[0] + 0.25, 0.95, K_GIVE_AT[1] + 0.05];
  return mix(mix(R_HIP_K, [1.7, 0.85, 3.3], 0.8), OVER_K(t), scatterK(t));
};
/** the basin: in Kasim's right hand until he walks over to Danu, then on his bench */
export const BASIN = (t: number): { p: Pt; tip: number } | null => (t < KW0 - 0.2 ? { p: KASIM_R(t), tip: scatterK(t) } : { p: [1.5, 0.1, 2.2], tip: 0 });

// ---- the collector: he walks from the stall to Kasim's crate, lifts an egg with his RIGHT hand and taps it with a second egg in the LEFT -----------
export const PENG_AT: [number, number] = [0.4, 2.9];
export const TAP = [T.mengetuk + 0.45, T.satu + 0.1, T.satu + 0.6];
const P_R_HIP: Pt = [PENG_AT[0] + 0.24, 0.95, PENG_AT[1] + 0.05], P_L_HIP: Pt = [PENG_AT[0] - 0.24, 0.95, PENG_AT[1] + 0.05];
const P_EGG_R: Pt = [0.66, 0.88, 3.12], IN_K: Pt = [CRATE_K[0] - 0.06, BENCH_H + 0.14, CRATE_K[2] + 0.06];
const PICK = T.mengetuk - 0.05;
export const PENG_R = (t: number): Pt => t < PICK - 0.4 || t > T.q3e + 0.6 ? P_R_HIP : t < PICK ? mix(P_R_HIP, IN_K, sm((t - PICK + 0.4) / 0.4)) : t < T.q3e ? mix(IN_K, P_EGG_R, sm((t - PICK) / 0.5)) : mix(P_EGG_R, IN_K, sm((t - T.q3e) / 0.5));
export const PENG_L = (t: number): Pt => {
  const tap = TAP.reduce((m, a) => Math.max(m, t >= a && t < a + 0.35 ? Math.sin(Math.PI * (t - a) / 0.35) : 0), 0), held: Pt = [0.28, 0.86, 3.14];
  if (t < PICK || t > T.q3e) return P_L_HIP;
  return mix(t < PICK + 0.4 ? mix(P_L_HIP, held, sm((t - PICK) / 0.4)) : held, [P_EGG_R[0] - 0.05, P_EGG_R[1] + 0.02, P_EGG_R[2]], 0.75 * tap);
};
/** the collector's two eggs (in his hands while he taps), and when the right one cracks ("Retak") */
export const PENG_EGGS = (t: number): Pt[] => (t < PICK + 0.1 || t > T.q3e + 0.5 ? [] : t > T.q3e ? [PENG_R(t)] : [PENG_R(t), PENG_L(t)]);
export const PENG_CRACK = T.satu + 0.2;
/** Kasim's crate: the cracks run over the eggs from "Banyak yang retak" (0..1), the soft egg slumps on "lembek" */
export const cracks = (t: number) => sm((t - T.banyak + 0.1) / 1.4);
export const slump = (t: number) => sm((t - T.lembek + 0.1) / 0.6);

// ---- the helper carries Danu's crate to the motorbike at the end: he waits by it (placed during the cut-aways), lifts it, walks to the bike -------
const LIFT = T.pengepul2 + 0.05, CARRY_PTS: [number, number][] = [[-0.85, 3.05], [-0.2, 3.2], [0.2, 4.6], [0.6, 4.75]], CARRY_V = 1.05;
const carryLegs = CARRY_PTS.slice(1).map((q, i) => ({ a: CARRY_PTS[i], b: q, d: Math.hypot(q[0] - CARRY_PTS[i][0], q[1] - CARRY_PTS[i][1]) }));
const ARRIVE = LIFT + 0.6 + carryLegs.reduce((s, l) => s + l.d, 0) / CARRY_V;
/** where the helper is on the carry walk (and his heading) */
export const carryAt = (t: number): { p: [number, number]; dir: [number, number] } => {
  let s = Math.max(0, t - LIFT - 0.6) * CARRY_V;
  for (const l of carryLegs) { if (s <= l.d) { const k = s / l.d; return { p: [l.a[0] + (l.b[0] - l.a[0]) * k, l.a[1] + (l.b[1] - l.a[1]) * k], dir: [(l.b[0] - l.a[0]) / l.d, (l.b[1] - l.a[1]) / l.d] }; } s -= l.d; }
  const l = carryLegs[carryLegs.length - 1]; return { p: l.b, dir: [(l.b[0] - l.a[0]) / l.d, (l.b[1] - l.a[1]) / l.d] };
};
/** Danu's crate: on its bench, then lifted to the helper's hands and carried */
export const CRATE_D_AT = (t: number): Pt => {
  if (t < LIFT) return [CRATE_D[0], BENCH_H, CRATE_D[2]];
  const c = carryAt(t), held: Pt = [c.p[0], 0.72, c.p[1] + 0.25];   // B160: held at the chest, toward the camera, so each hand keeps its side
  if (t < LIFT + 0.6) return mix([CRATE_D[0], BENCH_H, CRATE_D[2]], held, sm((t - LIFT) / 0.6));
  return mix(held, [c.p[0], 0, c.p[1] + 0.3], sm((t - ARRIVE) / 0.45));   // set down by the motorbike before the last shot

};
const GRIP_W1 = (t: number): Pt => { const b = CRATE_D_AT(t); return [b[0] + 0.27, b[1] + 0.2, b[2]]; };
const GRIP_W1L = (t: number): Pt => { const b = CRATE_D_AT(t); return [b[0] - 0.27, b[1] + 0.2, b[2]]; };

/** B107: the footprints people never stand in or walk through */
const box = (id: string, x: number, z: number, hw: number, hd: number, t?: [number, number]): Solid => ({ id, x: [x - hw, x + hw], z: [z - hd, z + hd], t });
export const SOLIDS: Solid[] = [
  box("Danu's trough", (TROUGH_X[0] + TROUGH_X[1]) / 2, TROUGH_Z, 0.6, 0.14), box("Kasim's trough", -(TROUGH_X[0] + TROUGH_X[1]) / 2, TROUGH_Z, 0.6, 0.14),
  box("Danu's bench", CRATE_D[0], CRATE_D[2], 0.3, 0.22), box("Kasim's bench", CRATE_K[0], CRATE_K[2], 0.3, 0.22),
  box("Danu's front fence", -3.15, 3.6, 1.45, 0.05), box("Kasim's front fence", 3.15, 3.6, 1.45, 0.05),
  box("Danu's lane fence", -0.65, -1.1, 0.05, 3.3), box("Kasim's lane fence", 0.65, -1.1, 0.05, 3.3),
  box("Danu's sack", SACK_AT[0], SACK_AT[2], 0.16, 0.14, [0, T.danu4 - 0.1]),
  box("the stall's rack", STALL[0], STALL[2] - 0.88, 1.12, 0.2), box("the brine jars", STALL[0] + 0.72, STALL[2] - 0.45, 0.55, 0.27), box("the motorbike", MOTOR_AT[0], MOTOR_AT[2], 0.9, 0.3),
];

const members: Member[] = [
  { name: "danu", person: DANU, at: DANU_AT, W: 0.5, seed: 47, tempo: 0.95 },
  { name: "kasim", person: KASIM, at: KASIM_AT, W: 0.52, seed: 67 },
  { name: "pengepul", person: PENGEPUL, at: [-3.7, 4.5], W: 0.5, seed: 79, tempo: 0.9 },
  { name: "warga1", person: WARGA1, at: [-6.2, 4.75], W: 0.48, seed: 103 },
  { name: "warga2", person: WARGA2, at: [HERD_A[0], HERD_A[1]], W: 0.48, seed: 113, tempo: 0.9 },
  { name: "warga3", person: WARGA3, at: [-6.55, 3.95], W: 0.48, seed: 131 },
  { name: "warga5", person: WARGA5, at: [-4.3, 4.3], W: 0.48, seed: 149 },
  { name: "anak", person: ANAK, at: [2.4, 4.5], W: 0.38, seed: 157, tempo: 0.9 },
  { name: "anak2", person: ANAK2, at: [5.0, 3.9], W: 0.36, seed: 167 },
  { name: "warga4", person: WARGA4, at: [0, 1.6], W: 0.48, seed: 179, tempo: 0.95 },
  { name: "warga6", person: WARGA6, at: [1.0, -6.1], W: 0.48, seed: 193 },
  { name: "kakek", person: KAKEK, at: [-6.0, 3.55], W: 0.48, seed: 199, tempo: 0.8 },
];

const op = (grip: (t: number) => Pt, t0: number, dur: number, lean = 3, height = 1.0, gripL?: (t: number) => Pt): Beat => ({ t: t0, dur, operate: { grip, gripL, lean: () => lean, height: () => height, stance: 0.3 } });
const say = (a: number, b: number, seed: number): Beat[] => [{ t: a - 0.1, face: "talk", dur: b - a + 0.2 }, { t: a - 0.1, talk: win(a, b + 0.05), accents: accents(a, b), seed }];
/** a walker pacing a strip: from its start to `b` and back, again and again, at `v` m/s with a short stop at each end */
const pace = (a: [number, number], b: [number, number], v: number, t0: number, until: number, stop = 0.8): Beat[] => {
  const out: Beat[] = [], d = Math.hypot(b[0] - a[0], b[1] - a[1]), dur = d / v; let t = t0, to = b;
  while (t < until) { out.push({ t, walk: to, dur }, { t, attend: null }); t += dur + stop; to = to === b ? a : b; }
  return out;
};
const paceTo = (a: [number, number], b: [number, number], v: number, t0: number, until: number, stop = 0.8) => {
  const beats = pace(a, b, v, t0, until, stop), last = beats.filter((x) => "walk" in x).at(-1) as { t: number; walk: [number, number]; dur: number };
  return { beats, end: last.walk, at: last.t + last.dur + 0.05 };
};
/** a walk along a list of points at `v` m/s from `t0` (each leg its own beat) */
const route = (from: [number, number], pts: [number, number][], v: number, t0: number): Beat[] => {
  const out: Beat[] = [{ t: t0, attend: null }]; let t = t0, p = from;
  for (const q of pts) { const dur = Math.hypot(q[0] - p[0], q[1] - p[1]) / v; out.push({ t, walk: q, dur }); t += dur + 0.05; p = q; }
  return out;
};
/** the herder's walk, leg by leg, as walk beats (the same clock as `herder`) */
const herdBeats = (): Beat[] => {
  const out: Beat[] = [{ t: 0, attend: null }];
  for (let t0 = 0; t0 < TOTAL + 1; t0 += HERD_CYC) out.push({ t: t0, walk: HERD_B, dur: herdLeg }, { t: t0 + herdLeg + HERD_STOP, walk: HERD_A, dur: herdLeg });
  return out;
};
const TROUGH_D_P: Pt = [-2.3, 0.3, TROUGH_Z], TROUGH_K_P: Pt = [2.3, 0.3, TROUGH_Z], CRATE_K_P: Pt = [CRATE_K[0], 0.6, CRATE_K[2]], CRATE_D_P: Pt = [CRATE_D[0], 0.6, CRATE_D[2]];
const HUT_K_P: Pt = [3.6, 0.6, -0.4];
const Q1A = T.q1 - 0.2, Q1B = T.q1e + 0.2;

const LANE_WALK = paceTo([0, 1.6], [0, -5.8], 0.85, 0.4, 28);

const tracks: Record<string, Beat[]> = {
  danu: [
    op(DANU_R, 0, TOTAL + 1, 2, 1.0, DANU_L),
    { t: 0, attend: TROUGH_D_P, amt: 0.7 }, { t: 0, face: "focus", dur: 2.2 },
    { t: T.pak0, glance: "kasim", dur: 0.9 }, { t: T.pengepul0, glance: "pengepul", dur: 1.2 }, { t: T.mulus0, attend: TROUGH_D_P, amt: 0.5 },
    { t: T.ngakak + 0.1, attend: "kasim", amt: 0.5 }, { t: T.q1e + 0.05, face: "neutral", dur: 1.2 },
    { t: T.menabur - 0.3, attend: TROUGH_D_P, amt: 0.7 }, { t: T.menabur, face: "focus", dur: 1.4 },
    { t: T.dua, attend: TROUGH_D_P, amt: 0.4 }, { t: T.q2 + 0.3, glance: "kasim", dur: 1.2 },
    { t: T.banyak, glance: CRATE_K_P, dur: 1.4 }, { t: T.telurD, attend: CRATE_D_P, amt: 0.6 }, { t: T.mulus1 - 0.2, face: "laugh", dur: 1.0 },
    { t: T.datang, glance: "pengepul", dur: 1.2 }, { t: T.q3 + 0.4, face: "surprise", dur: 1.2 },
    { t: T.pengepul2, attend: "warga1", amt: 0.5 }, { t: T.danuE - 0.3, hop: 1, dur: 0.55, laugh: true },
    { t: T.danu4 - 0.3, attend: "kasim", amt: 0.7 }, ...say(T.q4, T.q4e, 19), { t: T.q4e + 0.05, face: "laugh", dur: 0.7 },
  ],
  kasim: [
    op(KASIM_R, 0, Q1A, 2, 1.0, KASIM_L), op(KASIM_R, Q1B, KW0 - Q1B, 2, 1.0, KASIM_L), { t: 0, attend: TROUGH_K_P, amt: 0.6 },
    { t: T.pak0 + 0.2, glance: "danu", dur: 0.9 }, { t: T.pengepul0 + 0.1, glance: "pengepul", dur: 1.0 },
    { t: T.pak1, attend: "danu", amt: 0.6 }, { t: T.ngakak - 0.1, hop: 2, dur: 1.0, laugh: true }, { t: T.ngakak, face: "laugh", dur: 0.6 },
    { t: Q1A + 0.05, point: [-2.3, 0.4, TROUGH_Z], dur: Q1B - Q1A - 0.1, hand: "l", lean: 3, dip: 0.02 }, ...say(T.q1, T.q1e, 7), { t: T.q1e + 0.1, face: "laugh", dur: 1.0 },
    { t: T.diam + 0.4, attend: TROUGH_K_P, amt: 0.5 }, { t: T.bebek1, glance: HUT_K_P, dur: 1.2 },
    { t: T.q2 - 0.1, attend: "danu", amt: 0.6 }, ...say(T.q2, T.q2e, 11), { t: T.q2e + 0.05, face: "laugh", dur: 0.8 },
    { t: T.kulit1 - 0.7, attend: [1.05, 1.32, 3.46], amt: 0.8 }, { t: T.tipis, face: "surprise", dur: 1.2 },
    { t: T.banyak, attend: CRATE_K_P, amt: 0.8 }, { t: T.lembek, face: "surprise", dur: 1.4 }, { t: T.telurD + 0.3, glance: CRATE_D_P, dur: 1.0 },
    { t: T.datang + 0.2, glance: "pengepul", dur: 1.0 }, { t: T.mengetuk, attend: "pengepul", amt: 0.6 }, { t: T.q3, face: "surprise", dur: 1.6 }, { t: T.q3e, face: "neutral", dur: 2.0 },
    { t: T.memborong, glance: "danu", dur: 1.0 },
    ...route(KASIM_AT, [[1.0, 3.78], [K_GIVE_AT[0] + 0.1, 3.78], K_GIVE_AT], 1.0, KW0), op(KASIM_R, KW0 + 2.35, TOTAL + 1 - KW0 - 2.35, 2, 1.0, KASIM_L),
    { t: KW0 + 2.35, attend: "danu", amt: 0.6 }, { t: T.sekarung, face: "surprise", dur: 1.4 }, { t: T.q4 + 0.4, face: "surprise", dur: 1.4 },
  ],
  pengepul: [
    { t: 0, attend: [STALL[0], 0.9, STALL[2] - 0.4], amt: 0.4 }, { t: T.pengepul0 - 0.1, attend: null }, { t: T.asin, face: "focus", dur: 1.2 }, { t: T.mulus0 - 0.3, face: "laugh", dur: 0.8 },
    { t: T.ngakak + 0.2, glance: "kasim", dur: 1.0 },
    ...route([-3.7, 4.5], [[-2.0, 4.45]], 0.9, T.minggu + 0.6), { t: T.minggu + 4.2, attend: "kasim", amt: 0.4 },
    ...route([-2.0, 4.45], [[-0.2, 4.3], [0.15, 3.4], PENG_AT], 1.05, T.mengetuk - 3.4), { t: T.mengetuk - 0.25, attend: CRATE_K_P, amt: 0.6 },
    op(PENG_R, PICK - 0.45, T.q3e + 1.2 - PICK + 0.45, 2, 1.0, PENG_L), { t: T.mengetuk, face: "focus", dur: 1.6 }, ...say(T.q3, T.q3e, 23),
    { t: T.q3e + 0.3, attend: "kasim", amt: 0.5 },
    ...route(PENG_AT, [[0.1, 3.9], [-2.2, 4.3]], 0.9, T.q3e + 1.4), { t: T.pengepul2, attend: "danu", amt: 0.6 }, { t: T.memborong, face: "laugh", dur: 1.2 },
  ],
  warga1: [
    { t: 0, attend: "kakek", amt: 0.5 }, { t: T.ngakak + 0.3, face: "laugh", dur: 1.0 },
    ...route([-6.2, 4.75], [[-0.2, 4.9], [-0.1, 3.4], CARRY_PTS[0]], 1.05, T.q3e + 0.4), { t: T.pengepul2 - 0.4, attend: CRATE_D_P, amt: 0.6 },
    op(GRIP_W1, LIFT - 0.3, ARRIVE + 0.5 - LIFT + 0.3, 3, 0.9, GRIP_W1L), { t: ARRIVE + 0.6, attend: "danu", amt: 0.5 },
    ...CARRY_PTS.slice(1).map((q, i): Beat => ({ t: LIFT + 0.6 + carryLegs.slice(0, i).reduce((s, l) => s + l.d, 0) / CARRY_V, walk: q, dur: carryLegs[i].d / CARRY_V })),
  ],
  warga2: [...herdBeats()],
  warga3: [{ t: 0, attend: [STALL[0] - 0.6, 0.9, STALL[2] - 0.6], amt: 0.5 }, { t: 0, body: "stoop", dur: 6, lean: 6 }, { t: T.ngakak + 0.2, glance: "kasim", dur: 1.0 }, { t: T.ngakak + 0.3, face: "laugh", dur: 1.0 }, { t: 18, body: "stoop", dur: 9, lean: 6 }, { t: T.pengepul1, glance: "pengepul", dur: 1.4 }],
  warga5: [{ t: 0, attend: "pengepul", amt: 0.5 }, { t: T.pengepul1 - 2.4, attend: [STALL[0], 0.9, STALL[2] - 0.4], amt: 0.5 }, ...route([-4.3, 4.3], [[-4.75, 5.0], [-8.6, 5.3]], 0.8, 20.0)],
  anak: [...pace([2.4, 4.5], [4.7, 4.5], 0.6, 0.4, TOTAL, 1.4), { t: T.ngakak + 0.1, face: "laugh", dur: 1.0 }],
  anak2: [...pace([5.0, 3.9], [5.0, 2.7], 0.45, 0.9, TOTAL, 1.8)],
  warga4: [...LANE_WALK.beats, ...route(LANE_WALK.end, [[0, -6.0], [-5.6, -6.0]], 0.9, LANE_WALK.at)],
  warga6: [...pace([1.0, -6.1], [9.0, -6.1], 0.8, 0.2, TOTAL, 1.0)],
  kakek: [{ t: 0, body: "sit", dur: TOTAL + 1, seat: 0.38 }, op((t) => [-5.86 + 0.05 * Math.sin(t * 3.1), 0.42, 3.95], 0, TOTAL + 1, 6, 0.6, (t) => [-6.16, 0.44 + 0.03 * Math.sin(t * 3.1 + 1), 3.92]), { t: 0, attend: [-6.1, 0.4, 4.0], amt: 0.6 }, { t: T.ngakak + 0.3, face: "laugh", dur: 1.0 }],
};
export const cast = makeCast(members, tracks, SOLIDS);

// ---------- the target list (B86 e2), from words.json --------------------------------------------------------------------------------------------------
// 0.00 Mas Danu menaburi pakan bebeknya (medium: the bucket tipped over the trough, the ducks)   1.96 kulit kerang (insert: the chips falling)
// 2.80 kandang sebelah (aerial)   4.04 punya Pak Kasim (medium, low: his basin of bran)   5.02 pengepul telur asin (wide: the stall)   6.34 telur yang mulus (insert)
// 7.76 Pak Kasim ngakak (close)   9.40 "Bebek dikasih sampah seafood? ..." (medium: a pan from Kasim to Danu's trough)   12.98 Danu diam (close)
// 14.36 menabur tiap sore (insert)   16.00 dua kandang (wide, high)   17.28 makan dedak (top-down insert: the trough)   18.22 bebek Kasim paling rajin bertelur (insert: the nests)
// 20.30 "Bebekku rajin, bebekmu ngemil cangkang." (medium)   23.42 minggu ketiga (aerial)   24.66 kulit telur Kasim makin tipis (insert: the egg in his hand cracks)
// 26.72 banyak yang retak di keranjang (top-down insert: the cracks run, a soft egg)   30.00 telur Danu mulus (insert, low)   32.20 pengepul datang (wide, tracked)
// 33.16 mengetuk telur Kasim (medium)   35.46 "Retak semua. ..." (close)   38.44 .. 44.36 cut-away (calcium)   44.46 kulit kerang itu kalsium (insert, low: the ducks at the chips)
// 46.10 .. 51.94 cut-away (the gizzard at night)   52.04 pengepul memborong (wide: the crate carried)   54.22 Danu menyodorkan sekarung (medium)   56.70 "Biar ..." (the hook framing)
export const HOOK_CAM = frame({ pos: V(-1.8, 0, 3.15), h: 1.5 }, "medium", "threeq", { side: -22 });

const C2 = frame({ pos: V(-2.0, 0.4, 3.0), h: 0.42 }, "insert", "threeq", { w: 0.75, side: 165 });                       // kulit kerang (the chips falling)
const C3 = lens(frame({ pos: V(1.2, 0, -0.4), h: 1.8 }, "aerial", "high", { side: 12 }), 60);                            // kandang sebelah (aerial)
const C4 = frame({ pos: V(1.6, 0, 3.15), h: 1.45 }, "medium", "low", { side: 22 });                                      // punya Pak Kasim (low)
const C5 = frame({ pos: V(-5.6, 0, 4.0), h: 1.6 }, "wide", "threeq", { side: 10 });                                     // pengepul telur asin (the stall whole)
const C6 = frame({ pos: V(-5.35, 0.9, 3.55), h: 0.35 }, "insert", "threeq", { w: 0.8, side: 12 });                      // telur yang mulus (the trays)
const C7 = frame({ pos: V(1.35, 0, 3.25), h: 1.45 }, "close", "eye", { side: 18 });                                      // Pak Kasim ngakak
const C8 = frame({ pos: V(0.6, 0, 3.2), h: 1.45 }, "medium", "threeq", { side: 30 });                                    // "Bebek dikasih ..." (a pan to Danu's trough)
const C9 = frame({ pos: V(-1.35, 0, 3.25), h: 1.45 }, "close", "eye", { side: -16 });                                    // Danu diam
const C10 = frame({ pos: V(-1.95, 0.5, 3.05), h: 0.4 }, "insert", "high", { w: 0.8, side: -10 });                     // menabur tiap sore
const C11 = frame({ pos: V(0, 0, 0.6), h: 2.2 }, "wide", "high", { side: -8 });                                          // dua kandang
const C12 = frame({ pos: V(-2.35, 0.15, 2.95), h: 0.3 }, "insert", "top", { w: 1.3 });                                  // makan dedak (top-down: the trough under the open sky)
const C13 = frame({ pos: V(3.6, 0.55, 0.0), h: 0.5 }, "insert", "threeq", { w: 1.5, side: 8 });                          // bebek Kasim paling rajin bertelur (the nests)
const C14 = frame({ pos: V(1.2, 0, 3.25), h: 1.45 }, "medium", "threeq", { side: 16 });                                  // "Bebekku rajin ..."
const C15 = lens(frame({ pos: V(0.3, 0, 2.2), h: 2.0 }, "aerial", "high", { side: -4 }), 64);                     // minggu ketiga (aerial)
const C16 = frame({ pos: V(1.35, 0, 3.25), h: 1.45 }, "close", "eye", { side: 10 });                         // kulit telur Kasim makin tipis (the egg in his hand)
const C17 = frame({ pos: V(0.98, 0.42, 2.55), h: 0.3 }, "insert", "high", { w: 0.8, side: -35 });                                   // banyak yang retak di keranjang (top-down, the signature)
const C18 = frame({ pos: V(-0.98, 0.42, 2.55), h: 0.3 }, "insert", "high", { w: 0.8, side: 200 });                       // telur Danu mulus
const C19a = frame({ pos: V(-0.9, 0, 4.2), h: 1.8 }, "wide", "high", { side: 6 });                                     // pengepul datang (from)
const C19b = frame({ pos: V(-0.5, 0, 4.0), h: 1.8 }, "wide", "high", { side: 6 });                                     // pengepul datang (to)
const C20 = frame({ pos: V(0.7, 0, 2.85), h: 1.45 }, "medium", "threeq", { side: 22 });                                  // mengetuk telur Kasim satu-satu
const C21 = frame({ pos: V(0.4, 0, 2.9), h: 1.45 }, "close", "eye", { side: 20 });                                       // "Retak semua. Nggak bisa diasinin."
const C22 = frame({ pos: V(0, 0, 3.2), h: 1.6 }, "medium", "threeq", { side: 4 });                                       // (under the cut-away)
const C23 = frame({ pos: V(-2.35, 0.15, 2.85), h: 0.5 }, "insert", "high", { w: 1.2, side: 25 });                        // kulit kerang itu kalsium (the ducks at the chips)
const C24 = frame({ pos: V(0, 0, 3.0), h: 1.6 }, "medium", "threeq", { side: -6 });                                      // (under the second cut-away)
const C25 = frame({ pos: V(-1.2, 0, 4.0), h: 1.8 }, "wide", "high", { side: 4 });                                        // pengepul memborong semua telur Danu
const C26 = frame({ pos: V(-0.9, 0, 3.35), h: 1.45 }, "medium", "threeq", { side: 14 });                                 // Danu menyodorkan sekarung kulit kerang

export const shots: Shot[] = [
  // PUSH-IN: Danu tips the bucket of shell over the trough, the ducks crowd it
  { from: 0, target: "Mas Danu menaburi pakan bebeknya", a: HOOK_CAM, b: dolly(HOOK_CAM, 0.05), ease: "io" },
  // PUSH-IN: the chips falling into the bran
  { from: T.kulit0 - 0.1, target: "kulit kerang (insert)", a: C2, b: dolly(C2, 0.08), ease: "out" },
  // CRANE: over the two pens, the yard, the stall, the paddy, the road (wide lens, B117 a)
  { from: T.kandang - 0.1, target: "kandang sebelah (aerial)", a: C3, b: dolly(C3, 0.035), ease: "lin" },
  // ORBIT: low round Kasim tipping his bran
  { from: T.pak0 - 0.1, target: "punya Pak Kasim (low)", a: C4, b: orbit(C4, -8), ease: "io" },
  // PUSH-IN: the salted-egg stall, its sign whole (B153)
  { from: T.pengepul0 - 0.1, target: "pengepul telur asin (wide)", a: C5, b: dolly(C5, 0.05), ease: "out" },
  // ORBIT: the smooth eggs on the trays
  { from: T.telur1 - 0.1, target: "telur yang mulus (insert)", a: C6, b: orbit(C6, 8), ease: "io" },
  // PUSH-IN: Kasim laughs
  { from: T.pak1 - 0.1, target: "Pak Kasim ngakak", a: C7, b: dolly(C7, 0.05), ease: "out" },
  // PAN: from Kasim to Danu's trough
  { from: T.q1 - 0.15, target: "Bebek dikasih sampah seafood? (Kasim points)", a: C8, b: tiltTo(C8, V(-2.2, 0.4, 3.0)), ease: "io" },
  // PUSH-IN: the silent man
  { from: T.danu1 - 0.1, target: "Danu diam (close)", a: C9, b: dolly(C9, 0.06), ease: "out" },
  // PUSH-IN: the bucket tipped again
  { from: T.menabur - 0.1, target: "menabur tiap sore (insert)", a: C10, b: dolly(C10, 0.1), ease: "in" },
  // ORBIT: high over the two pens
  { from: T.dua - 0.1, target: "dua kandang (wide, high)", a: C11, b: orbit(C11, -3), ease: "lin" },
  // CRANE: top-down onto the trough, the bills in the bran
  { from: T.makan - 0.1, target: "makan dedak (top-down)", a: C12, b: dolly(C12, 0.08), ease: "out" },
  // PUSH-IN: Kasim's nests full of eggs
  { from: T.bebek1 - 0.1, target: "bebek Kasim paling rajin bertelur (the nests)", a: C13, b: dolly(C13, 0.06), ease: "io" },
  // ORBIT: Kasim's second jab
  { from: T.q2 - 0.15, target: "Bebekku rajin, bebekmu ngemil cangkang.", a: C14, b: orbit(C14, -8), ease: "io" },
  // PULL-OUT: the third week from above
  { from: T.minggu - 0.1, target: "minggu ketiga (aerial)", a: C15, b: dolly(C15, -0.03), ease: "lin" },
  // PUSH-IN: the egg in Kasim's hand, it cracks
  { from: T.kulit1 - 0.1, target: "kulit telur Kasim makin tipis (close: the egg at his face)", a: C16, b: dolly(C16, 0.06), ease: "out" },
  // CRANE: high over Kasim's crate, the cracks run over the eggs, Kasim behind it (the signature)
  { from: T.banyak - 0.1, target: "banyak yang retak di keranjang (high, over the crate to Kasim)", a: C17, b: dolly(C17, 0.07), ease: "out" },
  // ORBIT: low on Danu's smooth eggs
  { from: T.telurD - 0.1, target: "telur Danu mulus (insert, high from the pen: the whole eggs, Danu behind)", a: C18, b: orbit(C18, 9), ease: "io" },
  // TRUCK: along the yard with the collector
  { from: T.pengepul1 - 0.1, target: "pengepul datang (wide, tracked)", a: C19a, b: C19b, ease: "lin" },
  // PUSH-IN: he taps Kasim's eggs
  { from: T.mengetuk - 0.1, target: "mengetuk telur Kasim satu-satu", a: C20, b: dolly(C20, 0.06), ease: "io" },
  // PUSH-IN: his verdict
  { from: T.q3 - 0.15, target: "Retak semua. Nggak bisa diasinin. (close)", a: C21, b: dolly(C21, 0.05), ease: "io" },
  // HOLD: under the cut-away
  { from: T.rahasia - 0.1, target: "(cut-away: the shell is calcium)", a: C22, b: C22, ease: "io" },
  // PUSH-IN: low on Danu's ducks pecking the chips
  { from: T.kulitK - 0.1, target: "Kulit kerang itu kalsium (insert, high: the ducks peck the chips)", a: C23, b: dolly(C23, 0.1), ease: "io" },
  // HOLD: under the second cut-away
  { from: T.kepingan - 0.1, target: "(cut-away: the gizzard at night)", a: C24, b: C24, ease: "io" },
  // PULL-OUT: the crate carried to the motorbike
  { from: T.pengepul2 - 0.1, target: "pengepul memborong semua telur Danu (wide)", a: C25, b: dolly(C25, -0.04), ease: "out" },
  // ORBIT: the sack held out to Kasim
  { from: T.danu4 - 0.1, target: "Danu menyodorkan sekarung kulit kerang ke Kasim", a: C26, b: orbit(C26, -8), ease: "io" },
  // ARC: swinging round onto the hook framing as Danu says the line: the loop
  { from: T.q4 - 0.15, target: "Biar bertelur kerang, Sim. (the hook framing)", a: frame({ pos: V(-1.8, 0, 3.15), h: 1.5 }, "medium", "threeq", { side: -34 }), b: HOOK_CAM, ease: "io" },
];
export const outroShots: Shot[] = [{ from: 0, target: "Mas Danu menaburi pakan bebeknya", a: HOOK_CAM }];

/** B153: the signs with words on them, as their four world corners (world.tsx draws them there): each is whole in the frame or out of it */
const board = (id: string, x: number, y: number, z: number, w: number, h: number) => ({ id, corners: [[x - w / 2, y - h / 2, z], [x + w / 2, y - h / 2, z], [x + w / 2, y + h / 2, z], [x - w / 2, y + h / 2, z]] as [number, number, number][] });
export const SIGN_STALL = { p: [STALL[0], 2.02, STALL[2] + 0.62] as Pt, w: 1.5, h: 0.34 };
export const SIGNS = [board("TELUR ASIN", SIGN_STALL.p[0], SIGN_STALL.p[1], SIGN_STALL.p[2], SIGN_STALL.w, SIGN_STALL.h)];
