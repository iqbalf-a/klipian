/* Tukang cor yang menyiram lantai barunya: the cast, the blocking and the shot list, all pure (no React), on the ricks3 kit (src/ricks3/act.ts, core.ts).
   A made-up story with one true fact: in a village lane two builders pour a new garage floor on the same morning, facing each other across the lane. Bang Sapto
   sprays his with a hose every morning for seven days; Bang Rusdi laughs, lets his dry, walks on it on day two, and finds hairline cracks on day three. On day
   eight the juragan drives a crowbar into both: Sapto's rings, Rusdi's chips. Cement hardens by reacting with water, not by drying; concrete left to dry shrinks,
   cracks, and reaches about half the strength of concrete kept wet (Penn State CE 584 on curing; NRMCA CIP 11).
   Every person was written new for this topic (B89), all men (B124), all heads white (B46 i), the ricks face (B90), each in the clothes of a role (B120).
   Blocking from above (x to the screen right, z to the camera):
      the lane runs along z between x -1.25 and 1.25 (paving bricks);
      Sapto's new slab: x -4.3 .. -1.35, z -1.8 .. 1.8, his house behind it (front wall at x -4.3), the garden tap at its back corner, the calendar on the wall;
      Rusdi's new slab: x 1.35 .. 4.3, z -1.8 .. 1.8, his house behind it (front wall at x 4.3), his sand pile in front, his clothes line behind;
      Sapto sprays from the lane at (-0.85, 0.55); Rusdi floats his slab from (0.85, -0.45);
      the PROYEK GUDANG board stands at the far end of Sapto's yard (x -2.75 .. -1.55, z -3.35), the juragan beside it and the crowbar leaning on its post;
      two neighbours down the lane (one sweeping); a power pole on Rusdi's side; houses all round.
   All times come from the voice (words.json) through `T` below. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, frame, lens, orbit, tiltTo, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const TOTAL = 57.42, LOOP_AT = 56.84;   // the voice ends at 56.84 s (the wav's own silence); from there the picture is the first moment again (the loop)

// ---------- the people (all new for this video, B89, B121: every two faces differ in at least 3 parts) -----------------------------------------------
/** Bang Sapto, the patient builder: an orange hard hat, a teal tee, a white rag on the shoulder, a long jaw and a slit brow */
export const SAPTO: Person = { role: "tukang", skin: "#ffffff", hair: "cepak", hairColor: "#241a14", hat: "hardhat", hatColor: "#ff8a1f", shirt: "#2fb7a8", shirt2: "#1f7d73", garment: "tee", pants: "#3f4a63", shoe: "#5a4632", build: "normal", rag: "#f6f1e4", headAspect: 1.02, head: "lonjong", eyeSize: 1.05, eyeGap: 0.9, eyeHigh: 0.4, lids: 0.25, mark: "codet", face: "ricks" };
/** Bang Rusdi, the builder across the lane: a blue bandana, a green work vest over a cream tee, freckles, a wide grin and stubble */
export const RUSDI: Person = { role: "tukang", skin: "#ffffff", hair: "jambul", hairColor: "#1d1a24", hat: "bandana", hatColor: "#2f6fd8", shirt: "#fff0c2", shirt2: "#3a8a3e", garment: "vest", pants: "#6b4a2e", shoe: "#e8e0cc", build: "slim", headAspect: 0.86, head: "lebar", eyeSize: 1.25, eyeGap: 1.2, eyeHigh: -0.5, mouthW: 1.3, mark: "bintik", stubble: true, brow: "lengkung", face: "ricks" };
/** the juragan who wants the warehouse: a gold shirt, a black peci, a moustache (the one in five, B82), round */
export const JURAGAN: Person = { role: "warga", skin: "#ffffff", hair: "sapuan", hairColor: "#2a2420", hat: "peci", hatColor: "#1c1c22", shirt: "#e0aa2a", shirt2: "#7a2e1e", garment: "buttons", pants: "#2b2d3c", shoe: "#5a3a22", build: "round", mustache: true, headAspect: 0.96, eyeSize: 0.8, eyeGap: 1.05, lids: 0.35, mouthW: 0.9, brow: "tebal", face: "ricks" };
/** a neighbour sweeping the lane: a yellow cap, a red tee, a square jaw and a mole */
export const SAPU: Person = { role: "warga", skin: "#ffffff", hair: "keriting", hairColor: "#3a2414", hat: "cap", hatColor: "#ffd447", shirt: "#e8566a", shirt2: "#b83a50", garment: "tee", pants: "#2f4a7a", shoe: "#f4efe2", build: "normal", headAspect: 0.9, head: "kotak", eyeSize: 0.95, eyeGap: 0.82, eyeHigh: 0.9, mouthW: 1.15, mark: "tahi", brow: "pendek", face: "ricks" };
/** a neighbour watching: a purple jacket, no hat, a pointed chin and dimples */
export const TONTON: Person = { role: "warga", skin: "#ffffff", hair: "undercut", hairColor: "#5a3418", shirt: "#6a5acd", shirt2: "#4b3fa0", garment: "jacket", pants: "#d9cfb6", shoe: "#2b2d3c", build: "slim", headAspect: 0.84, head: "lancip", eyeSize: 1.15, eyeHigh: -0.9, lids: 0.12, mouthW: 0.82, mark: "lesung", brow: "kacang", face: "ricks" };

// ---------- the places ---------------------------------------------------------------------------------------------------------------------------
export const SLAB_S = { x: [-4.3, -1.35], z: [-1.8, 1.8] } as const, SLAB_R = { x: [1.35, 4.3], z: [-1.8, 1.8] } as const, SLAB_Y = 0.025;
export const S_AT: [number, number] = [-0.85, 0.55], R_AT: [number, number] = [0.85, -0.45], R_END: [number, number] = [-0.2, 0.05];
export const J_AT: [number, number] = [-1.05, -2.95], J_S: [number, number] = [-0.6, -0.6], J_R: [number, number] = [0.6, -0.6];
const R_DAY2: [number, number] = [2.4, 0.35], R_FAR: [number, number] = [3.5, -0.6], R_BACK: [number, number] = [2.0, 0.2], R_CRACK: [number, number] = [2.5, -0.25], R_LANE: [number, number] = [0.95, 1.1];
const W1_AT: [number, number] = [-0.5, -6.3], W2_AT: [number, number] = [0.85, -4.7];
export const W1_END: [number, number] = [0.35, -2.5], W2_END: [number, number] = [1.05, -2.0];
export const SIGN = { x: [-2.75, -1.55], z: -3.35 } as const;
export const TAP: Pt = [-4.18, 0.7, -2.25];
export const CAL: Pt = [-4.22, 1.45, 1.95];                       // the calendar on Sapto's front wall, facing the lane
export const STRIKE_S: Pt = [-1.5, SLAB_Y, -0.65], STRIKE_R: Pt = [1.5, SLAB_Y, -0.65];
export const BRICKS = { x: -3.4, z: -2.75 }, SAND = { x: 3.4, z: 2.55 }, POLE = { x: 1.45, z: -5.6 }, LINE = { x: [2.0, 4.0], z: -3.3 } as const;

/** B107: the footprints people never stand in or walk through */
const box = (id: string, x: number, z: number, hw: number, hd: number): Solid => ({ id, x: [x - hw, x + hw], z: [z - hd, z + hd] });
export const SOLIDS: Solid[] = [
  { id: "Sapto's house", x: [-10.3, -4.3], z: [-3.8, 3.8] }, { id: "Rusdi's house", x: [4.3, 10.3], z: [-3.8, 3.8] },
  box("the left sign post", SIGN.x[0], SIGN.z, 0.07, 0.07), box("the right sign post", SIGN.x[1], SIGN.z, 0.07, 0.07),
  box("the brick stack", BRICKS.x, BRICKS.z, 0.45, 0.3), box("the sand pile", SAND.x, SAND.z, 0.6, 0.5), box("the power pole", POLE.x, POLE.z, 0.13, 0.13),
  box("the garden tap", TAP[0], TAP[2], 0.08, 0.08), box("the left line post", LINE.x[0], LINE.z, 0.06, 0.06), box("the right line post", LINE.x[1], LINE.z, 0.06, 0.06),
];

type WW = { w: string; a: number; b: number };
const X = WORDS as WW[];
const wa = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].a; };
const wb = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].b; };
const win = (a: number, b: number): [number, number, string][] => X.filter((w) => w.a >= a - 0.01 && w.a < b).map((w) => [w.a, Math.min(Math.max(w.b, w.a + 0.2), b), w.w]);   // B97: the text drives the mouth shapes
const accents = (a: number, b: number) => win(a, b).filter((_, i) => i % 2 === 1).map((w) => w[0]);

/** the moments of the story, read from the voice */
export const T = {
  menyiram: wa("menyiram"), lantai0: wa("lantai"), pagi: wb("pagi."),
  di: wa("Di"), bangR: wa("Bang", 1), ngecor: wa("ngecor"), garasi: wb("garasi."), kuat0: wa("Lantai"), kuat: wa("kuat"), proyek: wa("proyek"), juragan: wb("juragan."),
  bang2: wa("Bang", 2), ngakak: wa("ngakak."), q1: wa("Lantai", 1), q1e: wb("wangi?"),
  sapto1: wa("Sapto", 1), diam: wa("diam,"), semprot: wa("menyemprotnya"), tujuh: wa("tujuh"), penuh: wb("penuh."),
  hari2: wa("Hari"), lantaiR: wa("lantai", 2), kering: wa("kering"), terang: wb("terang."), dia: wa("Dia"), atasnya: wb("atasnya."), q2: wa("Punyaku"), q2mid: wa("Punyamu"), q2e: wb("mandi?"),
  hari3: wa("Hari", 1), garis: wa("garis-garis"), muncul: wa("muncul"), retak: wa("Retak"), rambut: wb("rambut."), lantaiS: wa("Lantai", 2), gelap: wa("gelap"), basah: wb("basah."),
  hari8: wa("Hari", 2), juragan2: wa("juragan"), hantam: wa("menghantamkan"), lantaiS2: wa("Lantai", 3), denting: wa("berdenting."), lantaiR2: wa("Lantai", 4), gompal: wa("gompal."),
  rahasia: wa("Rahasianya:"), semen: wa("semen"), keringC: wa("kering,"), bereaksi: wa("bereaksi"), air: wa("air."), kalau: wa("Kalau"), menguap: wa("menguap"), menyusut: wa("menyusut"), retakC: wa("retak."),
  betonK: wa("Beton"), separuh: wa("separuh"), dibasahi: wa("dibasahi."), dibasahiE: wb("dibasahi."),
  proyek2: wa("Proyek"), jatuh: wa("jatuh"), dia2: wa("Dia", 1), sodor: wa("menyodorkan"), selangnya: wa("selangnya"), q3: wa("Siram"),
};

// ---------- moving points (hands and the props in them), shared with world.tsx ------------------------------------------------------------------------------
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sm = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
export const mix = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** the cut-away hides the lane from "Rahasianya" to "Proyek" */
export const cutawayAt: [number, number] = [T.rahasia - 0.1, T.proyek2 - 0.08];
/** the day the picture shows: 1 to the first calendar, then 2, 3 and 8 (Rusdi's slab dries on day 2, cracks on day 3; the crowbar on day 8) */
export const dayAt = (t: number) => (t < T.hari2 - 0.12 ? 1 : t < T.hari3 - 0.12 ? 2 : t < T.hari8 - 0.12 ? 3 : 8);

// the hose's spray gun: in Sapto's right hand, spraying across his slab; held down on day 8; held out to Rusdi on "menyodorkan"; in Rusdi's hand to the end
const NOZ_S = (t: number): Pt => [-1.12, 0.98 + 0.03 * Math.sin(t * 1.7), 0.5 + 0.05 * Math.sin(t * 0.9)];
const NOZ_DOWN: Pt = [-1.02, 0.82, 0.66], NOZ_OUT: Pt = [-0.52, 0.98, 0.32], NOZ_R: Pt = [0.07, 0.92, 0.12];
const H0 = T.sodor - 0.15, H1 = T.sodor + 0.4, H2 = T.selangnya + 0.3, H3 = H2 + 0.45;   // out, held out, taken, in Rusdi's hand
export const HANDOFF = H2;
export const NOZ = (t: number): Pt => {
  const rest = t < T.hari8 - 0.3 ? NOZ_S(t) : mix(NOZ_S(t), NOZ_DOWN, sm((t - (T.hari8 - 0.3)) / 0.5));
  if (t < H0) return rest;
  if (t < H1) return mix(rest, NOZ_OUT, sm((t - H0) / (H1 - H0)));
  if (t < H2) return NOZ_OUT;
  if (t < H3) { const k = sm((t - H2) / (H3 - H2)), p = mix(NOZ_OUT, NOZ_R, k); return [p[0], p[1] - 0.16 * Math.sin(Math.PI * k), p[2]]; }   // dips under Rusdi's face as it passes
  return [NOZ_R[0], NOZ_R[1] + 0.02 * Math.sin(t * 2), NOZ_R[2]];
};
/** where the water lands: sweeping Sapto's slab, then (Rusdi's turn) his own across the lane */
export const AIM = (t: number): Pt => (t < H2 ? [-2.75 + 0.85 * Math.sin(t * 0.8), SLAB_Y, 0.05 + 1.0 * Math.sin(t * 0.53 + 0.6)] : [2.5 + 0.45 * Math.sin(t * 1.1), SLAB_Y, 0.55 + 0.45 * Math.sin(t * 0.7)]);
/** the water runs: Sapto every morning to day 8, Rusdi from a beat after he takes the hose */
export const sprayOn = (t: number) => t < T.hari8 - 0.3 || t > H3 + 0.35;

// Rusdi's bull float (a flat plate on a long handle): pushed and pulled across his fresh slab from the lane, dropped flat when he laughs, put away by day 2
export const FLOAT_LEN = 2.1;
const REL = T.bang2 - 0.25;
const PLATE = (t: number): Pt => { const k = Math.min(t, REL); return [2.85 + 0.42 * Math.sin(k * 2.1), SLAB_Y + 0.012, -0.45 + 0.22 * Math.sin(k * 1.05)]; };
/** the float's plate and the end of its handle (the upper hand) */
export const FLOAT = (t: number): { plate: Pt; end: Pt } => {
  const p = PLATE(t), held: Pt = [p[0] - Math.sqrt(FLOAT_LEN ** 2 - 0.92 ** 2), 0.95, p[2] + 0.02];
  if (t < REL) return { plate: p, end: held };
  const fall = sm((t - REL) / 0.28);   // let go: the handle drops flat onto the slab and the lane
  return { plate: p, end: mix(held, [p[0] - FLOAT_LEN, SLAB_Y + 0.02, p[2] + 0.02], fall) };
};
export const floatShown = (t: number) => t < T.hari2 - 0.12;
const FLOAT_HI = (t: number) => FLOAT(t).end;
const FLOAT_LO = (t: number): Pt => mix(FLOAT(t).end, FLOAT(t).plate, 0.17);

// the juragan's crowbar (linggis): a 1.5 m hexagonal steel bar; leaning on the sign post, carried upright, driven into each slab
export const BAR_LEN = 1.5;
const TAKE = T.lantaiS + 1.4, WALK0 = TAKE + 0.85, WALK_DUR = 2.3, RAISE1 = T.hantam, HIT1 = T.denting, WALK2 = HIT1 + 0.45, WALK2_DUR = 1.12, RAISE2 = WALK2 + WALK2_DUR + 0.05, HIT2 = T.gompal;
const REST_TIP: Pt = [-1.3, 0, -3.02], REST_TOP: Pt = [-1.52, 1.45, -3.3];
const up = (p: Pt): Pt => { const l = Math.hypot(...p); return [p[0] / l, p[1] / l, p[2] / l]; };
/** a bar driven at a slab: the tip on the strike point, the bar leaning back toward the juragan (who stands 0.9 m off the strike point) */
const AT_SLAB = (strike: Pt): { tip: Pt; dir: Pt } => ({ tip: strike, dir: up([-Math.sign(strike[0]) * 0.47, 0.88, 0.02]) });
let place: (name: string, t: number) => [number, number] = () => [0, 0];
const carried = (t: number, side: number): { tip: Pt; dir: Pt } => { const [x, z] = place("juragan", t); return { tip: [x + side * 0.3, 0.1, z + 0.08], dir: [0, 1, 0] }; };
const lerpBar = (a: { tip: Pt; dir: Pt }, b: { tip: Pt; dir: Pt }, u: number) => ({ tip: mix(a.tip, b.tip, u), dir: up(mix(a.dir, b.dir, u)) });
const lifted = (b: { tip: Pt; dir: Pt }, h: number) => ({ tip: [b.tip[0], b.tip[1] + h, b.tip[2]] as Pt, dir: b.dir });
/** the bar at t: its tip and its unit direction toward the top */
export const BAR = (t: number): { tip: Pt; dir: Pt } => {
  const rest = { tip: REST_TIP, dir: up([REST_TOP[0] - REST_TIP[0], REST_TOP[1] - REST_TIP[1], REST_TOP[2] - REST_TIP[2]]) };
  const side = t < WALK2 + WALK2_DUR ? -1 : 1, S = AT_SLAB(STRIKE_S), R = AT_SLAB(STRIKE_R);
  if (t < TAKE + 0.35) return rest;
  if (t < WALK0) return lerpBar(rest, carried(t, -1), sm((t - TAKE - 0.35) / (WALK0 - TAKE - 0.35)));
  if (t < RAISE1) return lerpBar(carried(t, -1), lifted(S, 0.12), sm((t - (WALK0 + WALK_DUR - 0.2)) / 0.5));
  if (t < HIT1 - 0.14) return lifted(S, 0.12 + 0.48 * sm((t - RAISE1) / (HIT1 - 0.4 - RAISE1)));   // the wind-up: the bar goes up 0.6 m
  if (t < HIT1) return lifted(S, 0.6 * (1 - sm((t - (HIT1 - 0.14)) / 0.14)));                       // driven down
  if (t < HIT1 + 0.4) { const u = (t - HIT1) / 0.4, b = lifted(S, 0.55 * Math.sin(Math.PI * u) * (1 - 0.3 * u)), w = 0.1 * Math.sin(u * 40) * (1 - u); return { tip: b.tip, dir: up([b.dir[0] + w, b.dir[1], b.dir[2] + w * 0.5]) }; }   // it rings and bounces back
  if (t < WALK2) return lerpBar(lifted(S, 0.3), carried(t, side), sm((t - (HIT1 + 0.4)) / (WALK2 - HIT1 - 0.4)));
  if (t < RAISE2) return carried(t, 1);
  if (t < HIT2 - 0.12) return lerpBar(carried(t, 1), lifted(R, 0.55), sm((t - RAISE2) / (HIT2 - 0.12 - RAISE2)));
  if (t < HIT2) return lifted(R, 0.55 * (1 - sm((t - (HIT2 - 0.12)) / 0.12)));
  if (t < HIT2 + 0.9) return lifted(R, -0.05);                                                     // it bites in: the edge breaks away
  if (t < cutawayAt[0] + 1) return lerpBar(lifted(R, -0.05), carried(t, 1), sm((t - (HIT2 + 0.9)) / 0.5));
  const [x, z] = place("juragan", t); return { tip: [x + 0.3, 0, z + 0.08], dir: [0, 1, 0] };     // after the cut-away: planted beside him
};
const along = (b: { tip: Pt; dir: Pt }, s: number): Pt => [b.tip[0] + b.dir[0] * s, b.tip[1] + b.dir[1] * s, b.tip[2] + b.dir[2] * s];
const BAR_HI = (t: number) => along(BAR(t), 1.05), BAR_LO = (t: number) => along(BAR(t), 0.78);

// the neighbour's broom (sapu lidi): swept left and right at his feet, dropped where he stands when he goes to watch
const SWEEP_END = TAKE - 0.6;
export const BROOM = (t: number): { grip: Pt; foot: Pt } => {
  const s = Math.sin(t * 3.1), grip: Pt = [W1_AT[0] + 0.22 + 0.06 * s, 0.9, W1_AT[1] + 0.12];
  if (t < SWEEP_END) return { grip, foot: [W1_AT[0] + 0.45 + 0.35 * s, 0.02, W1_AT[1] + 0.55 + 0.08 * Math.cos(t * 3.1)] };
  const u = sm((t - SWEEP_END) / 0.3), g: Pt = [W1_AT[0] + 0.22, 0.9, W1_AT[1] + 0.12];
  return { grip: mix(g, [W1_AT[0] + 0.25, 0.04, W1_AT[1] - 0.2], u), foot: mix([W1_AT[0] + 0.45, 0.02, W1_AT[1] + 0.55], [W1_AT[0] + 1.25, 0.02, W1_AT[1] - 0.2], u) };
};

const members: Member[] = [
  { name: "sapto", person: SAPTO, at: S_AT, W: 0.5, seed: 11 },
  { name: "rusdi", person: RUSDI, at: R_AT, W: 0.48, seed: 23, tempo: 0.88 },
  { name: "juragan", person: JURAGAN, at: J_AT, W: 0.52, seed: 5, tempo: 1.1 },
  { name: "sapu", person: SAPU, at: W1_AT, W: 0.47, seed: 41, tempo: 0.95 },
  { name: "tonton", person: TONTON, at: W2_AT, W: 0.46, seed: 53, tempo: 0.86 },
];

const op = (grip: (t: number) => Pt, t0: number, dur: number, lean = 8, height = 1.0, gripL?: (t: number) => Pt): Beat => ({ t: t0, dur, operate: { grip, gripL, lean: () => lean, height: () => height, stance: 0.3 } });
const say = (a: number, b: number, seed: number): Beat[] => [{ t: a - 0.1, face: "talk", dur: b - a + 0.2 }, { t: a - 0.1, talk: win(a, b + 0.05), accents: accents(a, b), seed }];
const SAPTO_SLAB: Pt = [-2.6, 0.2, 0.2], RUSDI_SLAB: Pt = [2.8, 0.2, 0];

const tracks: Record<string, Beat[]> = {
  sapto: [
    op(NOZ, 0, H2 + 0.05, 6, 1.0), { t: 0, attend: SAPTO_SLAB, amt: 0.45 }, { t: T.menyiram, face: "focus", dur: 1.4 },
    { t: T.ngakak + 0.1, glance: "rusdi", dur: 0.8 }, { t: T.sapto1 - 0.1, face: "neutral", dur: 1.8 }, { t: T.semprot, face: "focus", dur: 1.2 },
    { t: T.q2e + 0.1, glance: "rusdi", dur: 0.9 }, { t: T.gelap, face: "focus", dur: 1.2 },
    { t: T.hari8, attend: "juragan", amt: 0.5 }, { t: T.denting + 0.05, face: "surprise", dur: 0.7 }, { t: T.denting + 0.8, face: "laugh", dur: 0.8 },
    { t: T.gompal + 0.2, glance: "rusdi", dur: 1.0 },
    { t: T.proyek2, attend: "juragan", amt: 0.5 }, { t: T.jatuh, hop: 1, dur: 0.7, laugh: true }, { t: T.jatuh, face: "laugh", dur: 1.2 },
    { t: T.dia2, attend: "rusdi", amt: 0.6 },
    { t: H2 + 0.12, point: RUSDI_SLAB, dur: LOOP_AT - H2, hand: "r", lean: 6, dip: 0.04 }, ...say(T.q3, LOOP_AT - 0.04, 7),
  ],
  rusdi: [
    op(FLOAT_HI, 0, REL + 0.05, 14, 1.0, FLOAT_LO), { t: 0, attend: RUSDI_SLAB, amt: 0.5 }, { t: T.ngecor, face: "focus", dur: 1.4 },
    { t: T.ngakak - 0.1, hop: 1, dur: 0.7, laugh: true }, { t: T.ngakak - 0.05, face: "laugh", dur: 0.8 },
    { t: T.q1 - 0.15, point: SAPTO_SLAB, dur: T.q1e - T.q1 + 0.4, hand: "l", lean: 10, dip: 0.05 }, ...say(T.q1, T.q1e, 3), { t: T.q1e + 0.1, face: "laugh", dur: 1.0 },
    { t: T.q1e + 0.4, attend: "sapto", amt: 0.4 }, { t: T.q1e + 0.5, stance: "hip", hand: "r" },
    { t: T.hari2 + 0.25, walk: R_DAY2, dur: 1.7 }, { t: T.hari2 + 0.3, attend: null },
    { t: T.dia - 0.1, walk: R_FAR, dur: 1.4 }, { t: T.dia + 1.45, walk: R_BACK, dur: 1.55 },
    ...say(T.q2, T.q2e, 9), { t: T.q2mid - 0.1, point: SAPTO_SLAB, dur: T.q2e - T.q2mid + 0.4, hand: "l", lean: 8, dip: 0.04 }, { t: T.q2e + 0.1, face: "laugh", dur: 0.8 },
    { t: T.muncul - 0.1, walk: R_CRACK, dur: 0.85 }, { t: T.retak - 0.25, body: "crouch", dur: 1.5 }, { t: T.retak - 0.2, attend: [3.1, 0.05, -0.2], amt: 0.7 }, { t: T.retak, face: "surprise", dur: 1.3 },
    { t: T.lantaiS + 0.2, glance: SAPTO_SLAB, dur: 1.4 }, { t: T.hari8 - 0.05, walk: R_LANE, dur: 2.1 }, { t: T.hari8, attend: null },
    { t: T.hari8 + 2.1, attend: "juragan", amt: 0.5 }, { t: T.denting + 0.1, face: "focus", dur: 0.8 },
    { t: T.gompal + 0.02, face: "surprise", dur: 2.2 }, { t: T.gompal + 0.02, lean: -14 }, { t: T.gompal + 0.6, lean: 0 },
    { t: T.proyek2, face: "neutral", dur: 1.4 },
    { t: T.dia2 - 1.0, walk: R_END, dur: 1.45 }, { t: T.dia2 + 0.5, attend: "sapto", amt: 0.5 },
    op(NOZ, H2 - 0.08, TOTAL - H2 + 0.1, 6, 1.0), { t: T.q3, face: "focus", dur: 1.0 },
  ],
  juragan: [
    { t: 0, attend: "sapto", amt: 0.3 }, { t: 0, stance: "hip", hand: "l" },
    { t: T.proyek - 0.1, point: [SIGN.x[0] + 0.6, 1.7, SIGN.z], dur: 1.3, hand: "r", lean: 4 }, { t: T.proyek, face: "focus", dur: 1.0 },
    { t: T.ngakak, glance: "rusdi", dur: 1.0 }, { t: T.kering, glance: [2.8, 0.1, 0], dur: 1.2 }, { t: T.muncul, glance: [3.0, 0.1, 0], dur: 1.4 },
    op(BAR_HI, TAKE, TOTAL - TAKE, 4, 1.0, BAR_LO), { t: TAKE + 0.2, face: "focus", dur: 1.0 },
    { t: WALK0, walk: J_S, dur: WALK_DUR }, { t: WALK0 + WALK_DUR, attend: SAPTO_SLAB, amt: 0.6 },
    { t: T.hantam, face: "focus", dur: 2.4 }, { t: HIT1 - 0.02, face: "surprise", dur: 0.6 },
    { t: WALK2, walk: J_R, dur: WALK2_DUR }, { t: WALK2 + 0.2, attend: RUSDI_SLAB, amt: 0.6 },
    { t: RAISE2, face: "focus", dur: 0.6 }, { t: HIT2 + 0.1, face: "surprise", dur: 1.0 },
    { t: T.proyek2 - 0.1, point: "sapto", dur: 1.5, hand: "l", lean: 6, dip: 0.04 }, { t: T.proyek2, face: "laugh", dur: 1.2 }, { t: T.proyek2 + 0.1, attend: "sapto", amt: 0.6 },
    { t: T.dia2 + 0.3, glance: "rusdi", dur: 1.2 },
  ],
  sapu: [
    op((t) => BROOM(t).grip, 0, SWEEP_END + 0.05, 16, 0.95), { t: 0, attend: [W1_AT[0] + 0.6, 0.1, W1_AT[1] + 0.5], amt: 0.6 },
    { t: T.ngakak, glance: "rusdi", dur: 1.0 }, { t: T.ngakak + 0.05, face: "laugh", dur: 0.8 },
    { t: T.q2e, glance: "rusdi", dur: 1.0 },
    { t: SWEEP_END + 0.3, walk: W1_END, dur: 4.0 }, { t: SWEEP_END + 0.3, attend: null }, { t: SWEEP_END + 4.4, attend: "juragan", amt: 0.5 },
    { t: HIT1 + 0.05, face: "surprise", dur: 0.9 }, { t: HIT2 + 0.15, face: "laugh", dur: 1.2 }, { t: HIT2 + 0.2, glance: "rusdi", dur: 1.0 },
    { t: T.jatuh + 0.1, face: "laugh", dur: 1.0 },
  ],
  tonton: [
    { t: 0, stance: "chest", hand: "l" }, { t: 0, attend: "rusdi", amt: 0.4 },
    { t: T.ngakak + 0.05, hop: 1, dur: 0.6, laugh: true }, { t: T.ngakak + 0.05, face: "laugh", dur: 0.9 },
    { t: T.terang, glance: [2.8, 0.1, 0], dur: 1.2 }, { t: T.retak + 0.2, face: "surprise", dur: 1.0 },
    { t: TAKE + 0.2, walk: W2_END, dur: 2.6 }, { t: TAKE + 3.0, attend: "juragan", amt: 0.5 }, { t: TAKE + 3.0, stance: "hip", hand: "r" },
    { t: HIT1 + 0.08, face: "surprise", dur: 1.0 }, { t: HIT2 + 0.05, hop: 1, dur: 0.6 }, { t: HIT2 + 0.1, face: "surprise", dur: 1.4 },
    { t: T.jatuh + 0.15, face: "laugh", dur: 1.0 },
  ],
};
export const cast = makeCast(members, tracks, SOLIDS);
place = cast.place;

// ---------- the target list (B86 e2), from words.json --------------------------------------------------------------------------------------------------
// 0.00 Bang Sapto menyiram (person spraying)   1.16 lantai cor barunya (object: the wet slab, high insert)   3.02 di seberang gang (place: aerial, a long lane: wide lens)
// 3.98 Bang Rusdi ngecor lantai garasi (person + float)   5.74 lantai yang paling kuat (the two slabs, high wide)   7.14 proyek gudang juragan (person + the board)
// 8.60 Bang Rusdi ngakak (close)   10.08 "Lantai kok dimandiin?" (Rusdi points across)   12.94 Sapto diam (close, low)   14.20 menyemprotnya pakai selang (insert: the gun)
// 15.26 tujuh hari penuh (wide: Sapto at work, pill 7 HARI)   16.68 hari kedua (insert: the calendar)   17.72 lantai Rusdi kering dan terang (high: the pale slab)
// 19.24 mondar-mandir (tracking wide)   21.06 "Punyaku udah kering" (medium)   23.54 hari ketiga (calendar)   24.90 garis-garis tipis (top-down insert: cracks)
// 27.38 retak rambut (close: Rusdi crouched over the crack)   28.44 lantai Sapto gelap dan basah (low wide)   31.60 hari kedelapan (calendar)
// 33.30 juragan menghantamkan linggis (low medium)   35.54 lantai Sapto berdenting (insert: the strike)   37.64 lantai Rusdi gompal (wide)
// 40.28 .. 52.08 cut-away (inside the concrete)   52.16 proyek jatuh ke Sapto (medium)   54.06 menyodorkan selangnya (insert: the hand-over)   55.72 "Siram tiap pagi" (the hook framing)
const SAPTO_P = { pos: V(-1.05, 0, 0.45), h: 1.6 }, LANE_P = { pos: V(0, 0, 0), h: 1.7 }, RUSDI_P = { pos: V(1.3, 0, -0.45), h: 1.7 }, SIGN_P = { pos: V(-1.45, 0, -3.1), h: 1.9 };
const CAL_P = { pos: V(-4.22, 0.85, 1.95), h: 1.2 };   // the calendar (CAL)
export const HOOK_CAM = frame(SAPTO_P, "medium", "eye", { side: 42 });

const C1 = frame({ pos: V(-2.55, 0, 0.3), h: 0.35 }, "insert", "high", { w: 2.2, side: 58 });          // lantai cor barunya: the water on the new slab
const C2 = lens(frame(LANE_P, "aerial", "high", { side: 8 }), 60);                                      // di seberang gang (aerial, wide lens)
const C3 = frame(RUSDI_P, "medium", "threeq", { side: -32 });                                           // Bang Rusdi ngecor lantai garasi
const C4 = frame({ pos: V(-0.35, 0, 0.2), h: 1.4 }, "wide", "top", { w: 6.2 });                       // lantai yang paling kuat: both slabs (a truck to the right)
const C4B = frame({ pos: V(0.35, 0, 0.2), h: 1.4 }, "wide", "top", { w: 6.2 });
const C5 = frame(SIGN_P, "medium", "threeq", { side: 24 });                                            // proyek gudang juragan
const C6 = frame({ pos: V(0.85, 0, -0.45), h: 1.7 }, "close", "eye", { side: -14 });                   // Bang Rusdi ngakak
const C7 = frame({ pos: V(0.55, 0, -0.2), h: 1.7 }, "medium", "threeq", { side: 10 });                    // "Lantai kok dimandiin?" (a pan from Rusdi to Sapto's slab)
const C8 = frame({ pos: V(-0.85, 0, 0.55), h: 1.7 }, "close", "low", { side: 30 });                    // Sapto diam (low)
const C9 = frame({ pos: V(-1.5, 0.55, 0.45), h: 0.6 }, "insert", "eye", { w: 1.4, side: 5 });    // menyemprotnya pakai selang: the gun, a tilt along the water
const C10 = frame({ pos: V(-1.6, 0, 0.3), h: 1.9 }, "wide", "threeq", { side: 20 });                   // tujuh hari penuh
const C11 = frame(CAL_P, "insert", "eye", { w: 0.9, side: 90 });                                       // hari kedua: the calendar
const C12 = frame({ pos: V(2.85, 0, 0), h: 1.2 }, "wide", "high", { side: -38 });                       // lantai Rusdi kering dan terang
const C13 = frame({ pos: V(2.6, 0, 0.1), h: 1.7 }, "wide", "eye", { side: -18 });                       // mondar-mandir: the camera tracks him
const C13B = frame({ pos: V(3.2, 0, -0.4), h: 1.7 }, "wide", "eye", { side: -18 });
const C14 = frame({ pos: V(2.2, 0, 0.2), h: 1.7 }, "medium", "threeq", { side: 20 });                   // "Punyaku udah kering"
const C15 = frame(CAL_P, "insert", "eye", { w: 0.9, side: 72 });                                       // hari ketiga
const C16 = frame({ pos: V(2.95, 0, -0.15), h: 0.3 }, "insert", "top", { w: 1.8 });                    // garis-garis tipis (top-down)
const C17 = frame({ pos: V(2.75, 0, -0.25), h: 1.15 }, "close", "threeq", { side: -48 });              // retak rambut
const C18 = frame({ pos: V(-2.4, 0, 0.1), h: 1.0 }, "wide", "threeq", { side: 140 });                  // lantai Sapto gelap dan basah (a crane up over the wet slab)
const C18B = frame({ pos: V(-2.4, 0, 0.1), h: 1.0 }, "wide", "high", { side: 140 });
const C19 = frame(CAL_P, "insert", "threeq", { w: 0.9, side: 104 });                                   // hari kedelapan
const C20 = frame({ pos: V(-0.6, 0, -0.6), h: 1.7 }, "medium", "low", { side: 26 });                    // juragan menghantamkan linggis (low)
const C21 = frame({ pos: V(-1.25, 0, -0.65), h: 1.2 }, "insert", "threeq", { w: 1.5, side: 170 });      // lantai Sapto berdenting
const C22 = frame({ pos: V(0.55, 0, -0.25), h: 1.8 }, "wide", "eye", { side: -24 });                    // lantai Rusdi gompal
const C23 = frame({ pos: V(-0.1, 0, -0.05), h: 1.7 }, "medium", "threeq", { side: -28 });               // proyek gudang jatuh ke Sapto (a pan from the juragan to Sapto)
const C24 = frame({ pos: V(-0.52, 0.55, 0.3), h: 0.7 }, "insert", "eye", { w: 1.3, side: -20 });       // menyodorkan selangnya: the hand-over

export const shots: Shot[] = [
  // PUSH-IN: a slow push on Sapto spraying his new slab
  { from: 0, target: "Bang Sapto menyiram lantai cor barunya", a: HOOK_CAM, b: dolly(HOOK_CAM, 0.05), ease: "io" },
  // CRANE: down onto the water drumming on the new slab
  { from: T.lantai0 - 0.08, target: "lantai cor barunya (insert)", a: C1, b: dolly(C1, 0.08), ease: "out" },
  // PUSH-IN: the aerial goes forward down the lane (wide lens, B117 a)
  { from: T.di - 0.1, target: "di seberang gang (aerial)", a: C2, b: dolly(C2, 0.035), ease: "lin" },
  // ORBIT: round Rusdi working his float
  { from: T.bangR - 0.1, target: "Bang Rusdi ngecor lantai garasi", a: C3, b: orbit(C3, 8), ease: "io" },
  // TRUCK: high over the lane, sliding from Sapto's slab to Rusdi's
  { from: T.kuat0 - 0.1, target: "lantai yang paling kuat: both slabs", a: C4, b: C4B, ease: "io" },
  // HOLD: on the juragan and his board
  { from: T.proyek - 0.1, target: "proyek gudang juragan", a: C5, b: C5, ease: "io" },
  // PUSH-IN: close on the laugh
  { from: T.bang2 - 0.1, target: "Bang Rusdi ngakak", a: C6, b: dolly(C6, 0.05), ease: "out" },
  // PAN: from Rusdi to the slab he points at
  { from: T.q1 - 0.15, target: "Lantai kok dimandiin? (Rusdi points)", a: C7, b: tiltTo(C7, V(-0.75, 0.85, 0.1)), ease: "io" },
  // LOW-ANGLE: a low push on the silent man
  { from: T.sapto1 - 0.1, target: "Sapto diam (close, low)", a: C8, b: dolly(C8, 0.06), ease: "out" },
  // TILT: from the spray gun along the water to the slab
  { from: T.semprot - 0.1, target: "menyemprotnya pakai selang (insert)", a: C9, b: tiltTo(C9, V(-1.95, 0.35, 0.35)), ease: "io" },
  // ORBIT: a slow arc round Sapto at work, seven mornings
  { from: T.tujuh - 0.12, target: "tujuh hari penuh", a: C10, b: orbit(C10, 3), ease: "lin" },
  // PUSH-IN: on the calendar, day 2
  { from: T.hari2 - 0.12, target: "hari kedua (the calendar)", a: C11, b: dolly(C11, 0.1), ease: "out" },
  // HOLD: high on the pale dry slab
  { from: T.lantaiR - 0.1, target: "lantai Rusdi kering dan terang (high)", a: C12, b: C12, ease: "io" },
  // TRUCK: the camera walks with Rusdi across his slab
  { from: T.dia - 0.1, target: "mondar-mandir di atasnya (tracking)", a: C13, b: C13B, ease: "io" },
  // PUSH-IN: on the taunt, Sapto spraying behind
  { from: T.q2 - 0.15, target: "Punyaku udah kering, punyamu masih mandi?", a: C14, b: dolly(C14, 0.05), ease: "io" },
  // HOLD: on the calendar, day 3
  { from: T.hari3 - 0.12, target: "hari ketiga (the calendar)", a: C15, b: C15, ease: "io" },
  // CRANE: top-down, a slow descent as the cracks run across the slab
  { from: T.garis - 0.12, target: "garis-garis tipis muncul (top-down insert)", a: C16, b: dolly(C16, 0.06), ease: "in" },
  // ORBIT: a short arc round Rusdi crouched over the crack
  { from: T.retak - 0.12, target: "retak rambut", a: C17, b: orbit(C17, -6), ease: "out" },
  // CRANE: up over the dark wet slab from the far end of the yard
  { from: T.lantaiS - 0.1, target: "lantai Sapto masih gelap dan basah", a: C18, b: C18B, ease: "io" },
  // HOLD: on the calendar, day 8
  { from: T.hari8 - 0.12, target: "hari kedelapan (the calendar)", a: C19, b: C19, ease: "io" },
  // LOW-ANGLE: a low push on the juragan lifting the crowbar
  { from: T.juragan2 - 0.1, target: "juragan menghantamkan linggis (low)", a: C20, b: dolly(C20, 0.07), ease: "in" },
  // HOLD: the insert on the strike: the bar rings off Sapto's slab
  { from: T.lantaiS2 - 0.1, target: "lantai Sapto berdenting (insert)", a: C21, b: C21, ease: "io" },
  // PULL-OUT: wide, on the blow that chips Rusdi's slab (the punch comes from SceneDef.shake)
  { from: T.lantaiR2 - 0.1, target: "lantai Rusdi gompal (wide)", a: C22, b: dolly(C22, -0.05), ease: "out" },
  // HOLD: under the cut-away
  { from: T.rahasia - 0.1, target: "(cut-away: inside the concrete)", a: C22, b: C22, ease: "io" },
  // PAN: from the juragan to Sapto as he points
  { from: T.proyek2 - 0.08, target: "proyek gudang jatuh ke Sapto", a: C23, b: tiltTo(C23, V(-0.55, 0.95, 0.3)), ease: "io" },
  // HOLD: the insert on the hose changing hands
  { from: T.dia2 - 0.1, target: "menyodorkan selangnya ke Rusdi (insert)", a: C24, b: C24, ease: "io" },
  // PULL-OUT: slowly back onto the hook framing: the loop
  { from: T.q3 - 0.12, target: "Siram tiap pagi (the hook framing)", a: dolly(HOOK_CAM, -0.1), b: HOOK_CAM, ease: "io" },
];
export const outroShots: Shot[] = [{ from: 0, target: "Bang Sapto menyiram lantai cor barunya", a: HOOK_CAM }];
