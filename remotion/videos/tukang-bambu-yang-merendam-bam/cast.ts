/* Tukang bambu yang merendam bambunya berbulan-bulan di kolam: the cast, the blocking and the shot list, all pure (no React), on the ricks3 kit (src/ricks3/act.ts, core.ts).
   A made-up story with one true fact: in a village yard Pak Narto sinks his green bamboo poles in his walled fish pond and weighs them down with river stones; next door
   Mas Ipul stacks his dry in his shed and laughs. A month on the pond is murky and sour; under Ipul's stack yellow powder gathers and the poles get tiny holes. In the
   third month Narto lifts his pole out, the same day the warung owner sits on Ipul's sample chair and its leg snaps in a puff of powder. Fresh bamboo holds starch,
   the food of the powder-post beetle (Dinoderus minutus); two to three months in water the starch breaks down and washes out, so the soaked bamboo is rarely eaten
   (Subyanto & Sulthoni 1979, AGRIS; UGM Jurnal Ilmu Kehutanan; BioResources). It does not keep termites off (said in the post, not in the picture).
   Every person was written new for this topic (B89), all men (B124), all heads white (B46 i), the ricks face (B90), each in the clothes of a role (B120).
   Blocking from above (x to the screen right, z to the camera):
      Narto's walled pond: x -5.1 .. -0.9, z -1.5 .. 0.67 (walls 0.45 m high, the front coping 0.25 m wide, the water at 0.36 m, the floor at 0.04 m);
      the soaked bundle on its floor at the back (z -1.2 .. -0.75) under three river stones; Narto stands at its front (-2.6, 0.97), a pile of stones on the coping;
      Ipul's open shed: x 1.3 .. 4.7, z -2.6 .. -0.4, a tin roof on four posts, a plank back wall, a rack of dry poles (x 1.5 .. 4.5, z -1.3 .. -0.8);
      Ipul's sample chair in front of the shed (1.75, 1.3); the warung owner by the path (0.1, -2.0); a boy at the pond's left end (-5.6, 1.0);
      the new warung at the back (0.5, -10); houses all round, banana plants, a concrete lane in front.
   All times come from the voice (words.json) through `T` below. */
import type { Person } from "../../src/ricks3/draw.ts";
import { makeCast, type Beat, type Member, type Pt, type Solid } from "../../src/ricks3/act.ts";
import { V, dolly, frame, lens, orbit, tiltTo, type Shot } from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const TOTAL = 56.64, LOOP_AT = 55.98;   // the last word ends at 55.94 s; from there the picture is the first moment again (the loop)

// ---------- the people (all new for this video, B89, B121: every two faces differ in at least 3 parts) -----------------------------------------------
/** Pak Narto, the bamboo craftsman: a green bandana, a brick-red tee, a square jaw, stubble, heavy lids */
export const NARTO: Person = { role: "tukang", skin: "#ffffff", hair: "short", hairColor: "#3b3530", hat: "bandana", hatColor: "#3f9e5a", shirt: "#e0593a", shirt2: "#a8402a", garment: "tee", pants: "#3d5a80", shoe: "#4a3a2c", build: "normal", stubble: true, head: "kotak", headAspect: 0.94, eyeSize: 0.85, eyeGap: 1.1, eyeHigh: -0.3, lids: 0.3, brow: "lurus", face: "ricks" };
/** Mas Ipul, the bamboo seller next door: a pink cap, a blue vest over a cream shirt, a white rag, big high eyes, a wide mouth */
export const IPUL: Person = { role: "penjual", skin: "#ffffff", hair: "jabrik", hairColor: "#1e1a22", hat: "cap", hatColor: "#ff4f8b", shirt: "#fff5d6", shirt2: "#2f6fd8", garment: "vest", pants: "#6b4a2e", shoe: "#f0ead8", build: "slim", rag: "#ffffff", headAspect: 0.88, eyeSize: 1.22, eyeGap: 0.85, eyeHigh: 0.6, mouthW: 1.25, brow: "garis", face: "ricks" };
/** the owner of the new warung: a teal shirt, no hat, full cheeks, low small eyes, a small mouth */
export const OWNER: Person = { role: "warga", skin: "#ffffff", hair: "belah", hairColor: "#2a2420", shirt: "#2aa198", shirt2: "#1d6f6a", garment: "buttons", pants: "#2b2d3c", shoe: "#5a3a22", build: "round", head: "lebar", headAspect: 1.05, eyeSize: 0.92, eyeGap: 0.92, eyeHigh: -0.7, lids: 0.18, mouthW: 0.82, brow: "pendek", face: "ricks" };
/** a neighbour's boy watching the pond: a yellow tee, a fringe, a pointed chin, big wide-set eyes */
export const BOCAH: Person = { role: "anak", skin: "#ffffff", hair: "fringe", hairColor: "#2b1b14", shirt: "#ffd447", shirt2: "#e8a92a", garment: "tee", pants: "#d6303a", shoe: "#2f4a7a", build: "slim", head: "lancip", headAspect: 0.92, eyeSize: 1.3, eyeGap: 1.2, eyeHigh: 0.9, mouthW: 0.9, brow: "kacang", face: "ricks" };

// ---------- the places ---------------------------------------------------------------------------------------------------------------------------
export const POND = { x: [-5.1, -0.9], z: [-1.5, 0.67] } as const, POND_IN = { x: [-4.95, -1.05], z: [-1.35, 0.42] } as const;
export const WALL_Y = 0.45, WATER_Y = 0.36, FLOOR_Y = 0.04, POLE_R = 0.045, POLE_L = 3.2, POLE_X = -2.75;
export const SHED = { x: [1.3, 4.7], z: [-2.6, -0.4] } as const, RACK = { x: [1.5, 4.5], z: [-1.3, -0.8] } as const;
export const CHAIR: [number, number] = [1.75, 1.3];
export const WARUNG: Pt = [-9.6, 0, -0.6];   // facing the yard (+x)
export const BANANAS: [number, number][] = [[-6.4, -2.1], [0.1, -3.4], [5.7, 1.7], [-7.0, 2.6]];
export const N_AT: [number, number] = [-2.75, 0.97], N_END: [number, number] = [-3.8, 1.08];
export const I_SHED: [number, number] = [2.9, -0.42], I_MID: [number, number] = [0.35, 0.6], I_WIPE: [number, number] = [2.4, 1.0], I_END: [number, number] = [-2.45, 0.97];
export const O_AT: [number, number] = [0.1, -2.0], O_END: [number, number] = [-4.8, 1.85];
export const K_AT: [number, number] = [-5.6, 1.0];
/** the stones: three on the soaked bundle, a pile of four on the coping by Narto, one of them the stone he lays on his new pole */
export const STONE_REST: Pt = [-2.15, WALL_Y + 0.07, 0.55];

/** B107: the footprints people never stand in or walk through */
const box = (id: string, x: number, z: number, hw: number, hd: number): Solid => ({ id, x: [x - hw, x + hw], z: [z - hd, z + hd] });
export const SOLIDS: Solid[] = [
  { id: "the pond", x: [POND.x[0], POND.x[1]], z: [POND.z[0], POND.z[1]] },
  { id: "the rack", x: [RACK.x[0], RACK.x[1]], z: [RACK.z[0], RACK.z[1]] }, { id: "the shed's back wall", x: [SHED.x[0], SHED.x[1]], z: [SHED.z[0] - 0.05, SHED.z[0] + 0.05] },
  ...[[SHED.x[0], SHED.z[1]], [SHED.x[1], SHED.z[1]], [SHED.x[0], SHED.z[0]], [SHED.x[1], SHED.z[0]]].map(([x, z], i) => box(`shed post ${i + 1}`, x, z, 0.06, 0.06)),
  ...BANANAS.map(([x, z], i) => box(`banana plant ${i + 1}`, x, z, 0.16, 0.16)),
  { id: "Narto's house", x: [-6.45, 0.05], z: [-7.45, -2.95] }, { id: "Ipul's house", x: [0.35, 6.85], z: [-8.1, -3.1] },
];

type WW = { w: string; a: number; b: number };
const X = WORDS as WW[];
const wa = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].a; };
const wb = (tok: string, n = 0) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n].b; };
const win = (a: number, b: number): [number, number, string][] => X.filter((w) => w.a >= a - 0.01 && w.a < b).map((w) => [w.a, Math.min(Math.max(w.b, w.a + 0.2), b), w.w]);   // B97: the text drives the mouth shapes
const accents = (a: number, b: number) => win(a, b).filter((_, i) => i % 2 === 1).map((w) => w[0]);

/** the moments of the story, read from the voice */
export const T = {
  narto0: wa("Narto"), meneng: wa("menenggelamkan"), bambunya0: wa("bambunya"), kolam0: wb("kolam."),
  di: wa("Di"), mas1: wa("Mas"), menumpuk: wa("menumpuk"), gudang: wb("gudang."),
  rebutan: wa("Rebutannya"), dua: wa("dua"), kursi: wa("kursi"), warung: wa("warung"), baru: wb("baru."),
  haha: wa("Haha,"), ngakak: wa("ngakak."), q1: wa("Bambu"), q1e: wb("busuk?"),
  pak1: wa("Pak", 1), diam: wa("diam,"), menindih: wa("menindih"), batu: wa("batu."), batuE: wb("batu."),
  sebulan: wa("Sebulan"), air: wa("air"), keruh: wa("keruh"), bau: wa("bau"), asam: wb("asam."),
  hah: wa("Hah,"), tutup: wa("tutup"), q2: wa("Kolam"), q2e: wb("Pak?", 1),
  sementara: wa("Sementara"), serbuk: wa("serbuk"), batang: wb("batang."), bambunyaH: wa("Bambunya"), bolong: wa("bolong"), kecilE: wb("kecil-kecil."),
  bulan3: wa("Bulan"), pak2: wa("Pak", 2), mengangkat: wa("mengangkat"), angkatE: wb("bambunya."),
  hari: wa("Hari"), kursi2: wa("kursi", 1), patah: wa("patah,"), kakinya: wa("kakinya"), serbukE: wb("serbuk."),
  rahasia: wa("Rahasianya"), pati: wa("pati."), bambuC: wa("Bambu", 1), menyimpan: wa("menyimpan"), makanan: wa("makanan"), kumbang: wa("kumbang"),
  duaC: wa("Dua"), kolamC: wa("kolam,"), patinya: wa("patinya"), terurai: wa("terurai"), hanyut: wa("hanyut."), kumbangnya: wa("Kumbangnya"), lapar: wa("kelaparan."),
  pesanan: wa("Pesanan"), dua2: wa("dua", 1), jatuh: wa("jatuh"), narto3: wb("Narto."), besoknya: wa("Besoknya,"), ipul5: wa("Ipul", 5), meneng2: wa("menenggelamkan", 1), kolamE: wb("kolam.", 1),
};

// ---------- moving points (hands and the props in them), shared with world.tsx ------------------------------------------------------------------------------
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sm = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
export const mix = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** the cut-away hides the yard from "Rahasianya" to "Pesanan" */
export const cutawayAt: [number, number] = [T.rahasia - 0.1, T.pesanan - 0.08];
/** how murky and sour the pond is: clear until "Sebulan", murky by "keruh" (and so on to the end) */
export const murk = (t: number) => sm((t - (T.sebulan + 0.3)) / (T.keruh + 0.3 - T.sebulan));
/** the yellow powder under Ipul's stack, 0 to 1: a dusting from "Sementara", full heaps by "batang"; the tiny holes in his poles from "bolong" */
export const powder = (t: number) => (t < T.sementara - 0.4 ? 0 : 0.25 + 0.75 * sm((t - T.serbuk + 0.6) / 1.6));
export const holes = (t: number) => sm((t - (T.bolong - 0.3)) / 0.8);

// Narto's pole (P0): held over the coping at the start, pushed down into the water on "menenggelamkan ... kolam", let go floating; a stone pins it to the floor
// on "batu"; in the third month the stone comes off ("Bulan ketiga") and the pole is lifted out, dripping ("mengangkat"); after the cut-away it lies on the grass
const P_HOLD: Pt = [POLE_X, 0.98, 0.56], P_WET: Pt = [POLE_X, WATER_Y + 0.01, 0.33], P_PUSH: Pt = [POLE_X, WATER_Y - 0.05, 0.32], P_FLOAT: Pt = [POLE_X, WATER_Y - 0.025, 0.32];
const P_FLOOR: Pt = [POLE_X, FLOOR_Y + POLE_R, 0.3], P_UP: Pt = [POLE_X, 1.02, 0.58], P_GRASS: Pt = [-2.9, POLE_R, 2.45];
const REL0 = T.kolam0 + 0.05;                        // let go after "kolam"
const S0 = T.menindih - 0.55, S1 = S0 + 0.45, S2 = T.batu - 0.15, S3 = T.batuE + 0.35;   // the stone: taken, lifted, laid on the pole, pushed down with it
const U0 = T.bulan3 + 0.1, U1 = T.pak2 - 0.05;        // third month: the stone comes off
const L0 = T.mengangkat - 0.15, L1 = T.angkatE;       // the lift
export const P0 = (t: number): Pt => {
  const bob = 0.008 * Math.sin(t * 2.2);
  if (t < T.bambunya0) return mix(P_HOLD, P_WET, sm(t / T.bambunya0));
  if (t < REL0) return mix(P_WET, P_PUSH, sm((t - T.bambunya0) / (REL0 - T.bambunya0)));
  if (t < S2) { const f = P_FLOAT; return [f[0], f[1] + bob * clamp((t - REL0) / 0.4), f[2]]; }
  if (t < S3) return mix(P_FLOAT, P_FLOOR, sm((t - S2) / (S3 - S2)));
  if (t < U0 + 0.3) return P_FLOOR;
  if (t < L0) return mix(P_FLOOR, P_FLOAT, sm((t - U0 - 0.3) / 0.6));   // the stone is off: it floats up
  if (t < cutawayAt[0] + 0.5) return mix(P_FLOAT, P_UP, sm((t - L0) / (L1 - L0)));
  return P_GRASS;
};
/** how wet the lifted pole is (drips fall from it) */
export const dripping = (t: number) => t > L0 + 0.3 && t < cutawayAt[0] ? 1 - clamp((t - L1 - 2.5) / 2) : 0;
/** the stone Narto lays on his pole: on the coping pile, carried, on the pole, back on the coping in the third month */
const ON_POLE = (t: number): Pt => { const p = P0(t); return [p[0] + 0.38, p[1] + POLE_R + 0.06, p[2]]; };
export const STONE = (t: number): Pt => {
  if (t < S0) return STONE_REST;
  if (t < S1) return mix(STONE_REST, [STONE_REST[0], 0.88, 0.6], sm((t - S0) / (S1 - S0)));
  if (t < S2) return mix([STONE_REST[0], 0.88, 0.6], ON_POLE(S2), sm((t - S1) / (S2 - S1)));
  if (t < U0) return ON_POLE(t);
  if (t < U1) { const u = sm((t - U0) / (U1 - U0)), up: Pt = [-2.45, 0.85, 0.55]; return u < 0.5 ? mix(ON_POLE(U0), up, u * 2) : mix(up, STONE_REST, u * 2 - 1); }
  return STONE_REST;
};
const NH = (dx: number) => (t: number): Pt => { const p = P0(t); return [p[0] + dx, p[1] + POLE_R, p[2]]; };
const SH = (dx: number) => (t: number): Pt => { const s = STONE(t); return [s[0] + dx, s[1] + 0.02, s[2]]; };

// Ipul's poles: the one he stacks on the rack at the start; the one he sinks in the pond at the end (in his hands from the cut-away)
export const IP_STACK: Pt = [3.0, 0.7, -1.04];
const IP_HELD: Pt = [3.0, 0.95, -0.66];
export const IPOLE1 = (t: number): Pt => mix(IP_HELD, IP_STACK, sm((t - T.menumpuk) / 0.75));
export const IPOLE2_L = 2.7;
const IP2_HOLD: Pt = [-2.45, 0.98, 0.56], IP2_WET: Pt = [-2.45, WATER_Y, 0.33], IP2_PUSH: Pt = [-2.45, WATER_Y - 0.05, 0.32];
export const IPOLE2 = (t: number): Pt => (t < T.meneng2 ? IP2_HOLD : t < T.kolamE - 0.1 ? mix(IP2_HOLD, IP2_WET, sm((t - T.meneng2) / (T.kolamE - 0.1 - T.meneng2))) : mix(IP2_WET, IP2_PUSH, sm((t - T.kolamE + 0.1) / 0.5)));
export const ipole2Shown = (t: number) => t >= cutawayAt[0] + 1;
const I1 = (dx: number) => (t: number): Pt => { const p = IPOLE1(t); return [p[0] + dx, p[1] + POLE_R, p[2]]; };
const I2 = (dx: number) => (t: number): Pt => { const p = IPOLE2(t); return [p[0] + dx, p[1] + POLE_R, p[2]]; };

/** the warung owner's order slip (in his hand) */
export const SLIP = (t: number): Pt => { const [x, z] = place("owner", t); return t < T.patah ? [x + 0.12, 1.02, z + 0.22] : [x + 0.2, 1.08, z + 0.25]; };
export const slipShown = (t: number) => t < T.hari - 0.2 || t >= cutawayAt[1];
/** the sample chair: whole until "patah", then its front-left leg snaps and the seat tips */
export const chairBreak = (t: number) => sm((t - T.patah) / 0.18);
/** Ipul wipes his chair with the rag from "Sementara" (the cut is on the shed) */
const RAG = (t: number): Pt => [CHAIR[0] + 0.1 + 0.18 * Math.sin(t * 5.2), 0.72 + 0.04 * Math.sin(t * 10.4), CHAIR[1] - 0.12];
const NOSE = (x: number, z: number, y: number) => (_t: number): Pt => [x - 0.03, y, z + 0.12];

let place: (name: string, t: number) => [number, number] = () => [0, 0];

const members: Member[] = [
  { name: "narto", person: NARTO, at: N_AT, W: 0.5, seed: 17 },
  { name: "ipul", person: IPUL, at: I_SHED, W: 0.48, seed: 29, tempo: 0.9 },
  { name: "owner", person: OWNER, at: O_AT, W: 0.52, seed: 43, tempo: 1.08 },
  { name: "bocah", person: BOCAH, at: K_AT, W: 0.4, seed: 61, tempo: 0.85 },
];

const op = (grip: (t: number) => Pt, t0: number, dur: number, lean = 8, height = 1.0, gripL?: (t: number) => Pt): Beat => ({ t: t0, dur, operate: { grip, gripL, lean: () => lean, height: () => height, stance: 0.3 } });
const say = (a: number, b: number, seed: number): Beat[] => [{ t: a - 0.1, face: "talk", dur: b - a + 0.2 }, { t: a - 0.1, talk: win(a, b + 0.05), accents: accents(a, b), seed }];
const POND_P: Pt = [-2.9, 0.45, -0.3], STACK_P: Pt = [3.0, 0.75, -1.05];

const tracks: Record<string, Beat[]> = {
  narto: [
    op(NH(0.35), 0, REL0 + 0.1, 22, 0.92, NH(-0.35)), { t: 0, attend: [POLE_X, 0.4, 0.3], amt: 0.5 }, { t: T.meneng, face: "focus", dur: 1.6 },
    { t: T.ngakak + 0.05, glance: "ipul", dur: 1.0 }, { t: T.q1e + 0.1, face: "neutral", dur: 1.4 }, { t: T.pak1, attend: "ipul", amt: 0.35 },
    op(SH(0.08), S0 - 0.3, S3 - S0 + 0.5, 26, 0.9, SH(-0.08)), { t: S0 - 0.2, attend: [STONE_REST[0], 0.4, 0.4], amt: 0.6 }, { t: S1, face: "focus", dur: S3 - S1 },
    { t: S3 + 0.3, attend: POND_P, amt: 0.4 }, { t: T.q2 + 0.1, glance: "ipul", dur: 1.2 }, { t: T.q2e + 0.1, face: "neutral", dur: 1.0 },
    op(SH(0.08), U0 - 0.25, U1 - U0 + 0.4, 30, 0.86, SH(-0.08)), { t: U0, attend: [-2.5, 0.2, 0.32], amt: 0.6 },
    op(NH(0.35), L0 - 0.15, cutawayAt[0] - L0 + 0.2, 14, 1.0, NH(-0.35)), { t: T.mengangkat, face: "focus", dur: 1.2 }, { t: T.angkatE + 0.1, face: "laugh", dur: 0.8 },
    { t: T.patah + 0.08, glance: [CHAIR[0], 0.6, CHAIR[1]], dur: 1.6 }, { t: T.patah + 0.1, face: "surprise", dur: 1.0 },
    { t: cutawayAt[0] + 0.8, walk: N_END, dur: 1.4 }, { t: cutawayAt[0] + 2.4, attend: "owner", amt: 0.5 }, { t: cutawayAt[0] + 2.4, stance: "hip", hand: "l" },
    { t: T.jatuh, hop: 1, dur: 0.7, laugh: true }, { t: T.jatuh, face: "laugh", dur: 1.2 },
    { t: T.besoknya + 0.1, attend: "ipul", amt: 0.6 }, { t: T.meneng2 + 0.2, face: "laugh", dur: 1.0 },
  ],
  ipul: [
    op(I1(-0.32), 0, T.menumpuk + 0.85, 20, 1.0, I1(0.32)), { t: 0, attend: STACK_P, amt: 0.5 }, { t: T.mas1, face: "focus", dur: 1.4 },
    { t: T.rebutan + 0.2, walk: I_MID, dur: 2.6 }, { t: T.rebutan + 0.2, attend: null }, { t: T.rebutan + 2.9, attend: "owner", amt: 0.4 }, { t: T.rebutan + 2.9, stance: "chest", hand: "r" },
    { t: T.haha - 0.1, hop: 2, dur: 1.2, laugh: true }, { t: T.haha - 0.05, face: "laugh", dur: 1.4 }, { t: T.haha, attend: "narto", amt: 0.6 },
    { t: T.q1 - 0.15, point: POND_P, dur: T.q1e - T.q1 + 0.4, hand: "r", lean: 10, dip: 0.05 }, ...say(T.q1, T.q1e, 3), { t: T.q1e + 0.1, face: "laugh", dur: 1.0 },
    { t: T.q1e + 0.4, stance: "hip", hand: "l" },
    { t: T.bau, glance: POND_P, dur: 0.8 }, { t: T.hah - 0.05, face: "laugh", dur: 0.7 },
    op(NOSE(I_MID[0], I_MID[1], 1.17), T.tutup - 0.15, T.q2e - T.tutup + 0.5, -4, 1.0, (t) => [I_MID[0] + 0.45, 1.05 + 0.04 * Math.sin(t * 9), I_MID[1] + 0.2]),
    ...say(T.q2, T.q2e, 9), { t: T.q2e + 0.1, face: "laugh", dur: 0.8 },
    { t: T.sementara - 0.9, walk: I_WIPE, dur: 2.0 }, { t: T.sementara - 0.9, attend: null },
    op(RAG, T.sementara + 1.15, T.hari - T.sementara - 1.0, 18, 0.95), { t: T.sementara + 1.2, attend: [CHAIR[0], 0.6, CHAIR[1]], amt: 0.6 }, { t: T.sementara + 1.3, face: "focus", dur: 2.0 },
    { t: T.bambunyaH + 0.4, face: "neutral", dur: 1.4 },
    { t: T.hari + 0.15, point: [CHAIR[0], 0.5, CHAIR[1]], dur: 1.0, hand: "r", lean: 8, dip: 0.04 }, { t: T.hari + 0.2, face: "laugh", dur: 0.9 }, { t: T.hari + 0.3, attend: "owner", amt: 0.5 },
    { t: T.patah + 0.02, face: "surprise", dur: 2.2 }, { t: T.patah + 0.02, lean: -14 }, { t: T.patah + 0.7, lean: 0 }, { t: T.kakinya, glance: [CHAIR[0] - 0.2, 0.15, CHAIR[1] + 0.15], dur: 1.2 },
    { t: cutawayAt[0] + 3.2, walk: I_END, dur: 4.5 }, { t: cutawayAt[0] + 3.2, attend: null },
    op(I2(-0.32), cutawayAt[0] + 7.8, TOTAL - cutawayAt[0] - 7.8, 22, 0.92, I2(0.32)), { t: cutawayAt[0] + 7.9, attend: [-2.45, 0.4, 0.3], amt: 0.5 },
    { t: T.jatuh + 0.1, glance: "narto", dur: 1.0 }, { t: T.jatuh + 0.1, face: "neutral", dur: 1.0 }, { t: T.meneng2, face: "focus", dur: 1.2 },
  ],
  owner: [
    op(SLIP, 0, T.hari - 0.3, 4, 1.0), { t: 0, attend: "ipul", amt: 0.3 },
    { t: T.dua - 0.15, face: "focus", dur: 1.0 }, { t: T.warung - 0.1, glance: [WARUNG[0] + 2, 2.2, WARUNG[2]], dur: 1.0 },
    { t: T.haha + 0.1, glance: "ipul", dur: 1.2 }, { t: T.q1e, glance: "narto", dur: 1.0 }, { t: T.hah, glance: POND_P, dur: 1.0 },
    { t: T.bulan3 + 0.6, walk: CHAIR, dur: 3.5 }, { t: T.bulan3 + 0.6, attend: null },
    { t: T.hari + 0.95, body: "sit", dur: T.patah - T.hari - 0.95, seat: 0.45 }, { t: T.hari + 1.0, face: "laugh", dur: 0.9 },
    { t: T.patah, body: "fall", dur: cutawayAt[0] - T.patah + 0.1 }, { t: T.patah, face: "surprise", dur: 2.0 },
    { t: cutawayAt[0] + 0.6, walk: O_END, dur: 6.2 }, { t: cutawayAt[0] + 0.6, attend: null },
    op(SLIP, cutawayAt[1] - 0.1, T.besoknya - cutawayAt[1], 6, 1.0), { t: cutawayAt[1], attend: "narto", amt: 0.6 },
    { t: T.pesanan, face: "focus", dur: 0.8 }, { t: T.jatuh - 0.05, point: "narto", dur: 1.3, hand: "l", lean: 8, dip: 0.04 }, { t: T.jatuh, face: "laugh", dur: 1.2 },
    { t: T.ipul5, glance: "ipul", dur: 1.6 },
  ],
  bocah: [
    { t: 0, body: "crouch", dur: T.haha - 0.4 }, { t: 0, attend: [POLE_X, 0.4, 0.3], amt: 0.6 }, { t: T.kolam0 - 0.1, face: "surprise", dur: 0.7 },
    { t: T.haha + 0.05, hop: 1, dur: 0.6, laugh: true }, { t: T.haha + 0.05, face: "laugh", dur: 1.0 }, { t: T.haha + 0.7, attend: "ipul", amt: 0.5 }, { t: T.haha + 0.7, stance: "chest", hand: "r" },
    { t: T.batu, glance: [-2.5, 0.4, 0.3], dur: 1.0 },
    op(NOSE(K_AT[0], K_AT[1], 0.98), T.bau - 0.05, T.q2e - T.bau + 0.3, -3, 1.0, NOSE(K_AT[0] + 0.07, K_AT[1], 0.98)), { t: T.bau, face: "surprise", dur: 1.0 }, { t: T.q2 + 0.2, face: "laugh", dur: 1.2 },
    { t: T.q2e + 0.4, attend: POND_P, amt: 0.4 },
    { t: T.mengangkat + 0.2, face: "surprise", dur: 0.9 }, { t: T.patah + 0.1, glance: [CHAIR[0], 0.5, CHAIR[1]], dur: 1.6 }, { t: T.patah + 0.15, face: "laugh", dur: 1.4 },
    { t: T.jatuh + 0.1, hop: 1, dur: 0.6, laugh: true }, { t: T.besoknya + 0.2, attend: "ipul", amt: 0.5 }, { t: T.meneng2 + 0.3, face: "laugh", dur: 1.0 },
  ],
};
export const cast = makeCast(members, tracks, SOLIDS);
place = cast.place;

// ---------- the target list (B86 e2), from words.json --------------------------------------------------------------------------------------------------
// 0.00 Pak Narto menenggelamkan (person lowering a pole)   1.58 bambunya di kolam (insert: the pole into the water)   2.76 di sebelah (aerial: the yard)
// 3.66 Mas Ipul menumpuk bambunya kering di gudang (person + rack)   6.12 rebutannya: pesanan (the owner, low)   8.88 warung baru (wide: the warung)
// 9.96 Haha, Mas Ipul ngakak (close)   11.74 "Bambu kok direndam? Mau busuk?" (Ipul points; a pan to the pond)   14.30 Pak Narto diam (close, low)
// 15.72 menindih bambunya pakai batu (insert: the stone onto the pole)   17.68 sebulan lewat (wide high: the pond, pill)   18.98 air kolamnya keruh (top-down insert)
// 21.24 Hah, Mas Ipul tutup hidung (close)   22.94 "Kolam apa got, Pak?" (medium)   25.64 sementara di gudang Mas Ipul (wide: the shed)
// 28.16 serbuk kuning di bawah tiap batang (insert at the floor, a tilt up to the poles)   30.74 bambunya bolong kecil-kecil (insert: the holes)
// 32.62 bulan ketiga (wide high: the pond, pill)   33.98 Pak Narto mengangkat bambunya (medium, low)   35.82 kursi contoh Mas Ipul (medium: the chair, the owner sits)
// 37.92 patah (wide: the chair gives way)   38.62 kakinya penuh serbuk (insert: the broken leg)   40.36 .. 50.10 cut-away (inside the bamboo)
// 50.18 pesanan jatuh ke Pak Narto (medium)   52.94 Mas Ipul ikut menenggelamkan bambunya (the hook framing)
const NARTO_P = { pos: V(-2.75, 0, 0.97), h: 1.65 }, IPUL_MID = { pos: V(0.35, 0, 0.6), h: 1.65 };   // N_AT, I_MID
export const HOOK_CAM = frame(NARTO_P, "medium", "eye", { side: 30 });

const C1 = frame({ pos: V(-2.9, 0.25, 0.4), h: 0.6 }, "insert", "high", { w: 2.4, side: 18 });                  // bambunya di kolam
const C2 = lens(frame({ pos: V(-0.4, 0, -0.6), h: 1.7 }, "aerial", "high", { side: -12 }), 60);                // di sebelah (aerial, wide lens)
const C3 = frame({ pos: V(2.9, 0, -0.42), h: 1.65 }, "medium", "threeq", { side: -30 });              // Mas Ipul menumpuk bambunya di gudang
const C4 = frame({ pos: V(0.1, 0, -2.0), h: 1.75 }, "medium", "low", { side: 0 });                       // rebutannya: pesanan (the owner, low)
const C5 = frame({ pos: V(-8.4, 0, -0.6), h: 2.0 }, "wide", "eye", { side: 75 });                  // warung baru
const C6 = frame(IPUL_MID, "close", "eye", { side: -16 });                                                      // Haha, Mas Ipul ngakak
const C7 = frame({ pos: V(0.05, 0, 0.55), h: 1.7 }, "medium", "threeq", { side: -26 });                         // "Bambu kok direndam?" (a pan to the pond)
const C8 = frame(NARTO_P, "close", "low", { side: 38 });                                                        // Pak Narto diam (low)
const C9 = frame({ pos: V(-2.35, 0.3, 0.42), h: 0.6 }, "insert", "high", { w: 1.5, side: 24 });                // menindih bambunya pakai batu
const C10 = frame({ pos: V(-3.0, 0, -0.35), h: 1.4 }, "wide", "high", { side: -50 });                           // sebulan lewat
const C11 = frame({ pos: V(-3.1, 0.36, -0.45), h: 0.4 }, "insert", "top", { w: 2.4 });                     // air kolamnya keruh (top-down)
const C12 = frame(IPUL_MID, "close", "eye", { side: 14 });                                                      // Hah, Mas Ipul tutup hidung
const C13 = frame(IPUL_MID, "medium", "threeq", { side: -42 });                                                 // "Kolam apa got, Pak?"
const C14 = frame({ pos: V(2.5, 0, 0.1), h: 1.7 }, "wide", "eye", { side: -8 });                               // sementara di gudang Mas Ipul (a slow truck right)
const C14B = frame({ pos: V(3.1, 0, 0.1), h: 1.7 }, "wide", "eye", { side: -8 });
const C15 = frame({ pos: V(2.65, 0, -0.95), h: 0.6 }, "insert", "eye", { w: 1.0, side: 35 });                  // serbuk kuning di bawah tiap batang (tilt up to the poles)
const C16 = frame({ pos: V(3.35, 0.6, -0.95), h: 0.3 }, "insert", "high", { w: 0.55, side: 6 });               // bambunya bolong kecil-kecil
const C17 = frame({ pos: V(-2.7, 0, 0.3), h: 1.8 }, "wide", "high", { side: -32 });                            // bulan ketiga
const C18 = frame(NARTO_P, "medium", "low", { side: -24 });                                                     // Pak Narto mengangkat bambunya (low)
const C19 = frame({ pos: V(2.05, 0, 1.2), h: 1.7 }, "medium", "threeq", { side: 26 });    // kursi contoh Mas Ipul (the owner sits)
const C20 = frame({ pos: V(1.9, 0, 1.3), h: 1.5 }, "wide", "eye", { side: -20 });             // patah (wide)
const C21 = frame({ pos: V(1.5, 0.15, 1.5), h: 0.5 }, "insert", "threeq", { w: 1.1, side: -40 });   // kakinya penuh serbuk
const C22 = frame({ pos: V(-4.3, 0, 1.45), h: 1.7 }, "medium", "threeq", { side: 14 });                       // pesanan jatuh ke Pak Narto (a pan to Narto)

export const shots: Shot[] = [
  // ORBIT: a slow arc round Narto lowering his pole into the pond
  { from: 0, target: "Pak Narto menenggelamkan bambunya", a: HOOK_CAM, b: orbit(HOOK_CAM, -6), ease: "io" },
  // CRANE: down onto the pole meeting the water
  { from: T.bambunya0 - 0.08, target: "bambunya di kolam (insert)", a: C1, b: dolly(C1, 0.06), ease: "out" },
  // PUSH-IN: the aerial over the two yards (wide lens, B117 a)
  { from: T.di - 0.1, target: "di sebelah (aerial)", a: C2, b: dolly(C2, 0.035), ease: "lin" },
  // ORBIT: round Ipul stacking his dry pole
  { from: T.mas1 - 0.1, target: "Mas Ipul menumpuk bambunya kering di gudang", a: C3, b: orbit(C3, 8), ease: "io" },
  // LOW-ANGLE: a low push on the owner and his order slip
  { from: T.rebutan - 0.1, target: "rebutannya: pesanan dua puluh tiga kursi (the owner)", a: C4, b: dolly(C4, 0.05), ease: "out" },
  // HOLD: wide on the new warung at the back
  { from: T.warung - 0.1, target: "warung baru (wide)", a: C5, b: C5, ease: "io" },
  // PUSH-IN: close on the laugh
  { from: T.haha - 0.1, target: "Haha, Mas Ipul ngakak", a: C6, b: dolly(C6, 0.05), ease: "out" },
  // PAN: from Ipul to the pond he points at
  { from: T.q1 - 0.15, target: "Bambu kok direndam, Pak? Mau busuk? (Ipul points)", a: C7, b: tiltTo(C7, V(-1.55, 0.8, 0.5)), ease: "io" },
  // LOW-ANGLE: a low push on the silent man
  { from: T.pak1 - 0.1, target: "Pak Narto diam (close, low)", a: C8, b: dolly(C8, 0.06), ease: "out" },
  // CRANE: down on the stone laid on the floating pole
  { from: T.menindih - 0.1, target: "menindih bambunya pakai batu (insert)", a: C9, b: dolly(C9, 0.06), ease: "in" },
  // ORBIT: a slow arc high over the pond, a month later
  { from: T.sebulan - 0.1, target: "sebulan lewat (wide, high)", a: C10, b: orbit(C10, 6), ease: "lin" },
  // CRANE: top-down, a slow descent on the murky water
  { from: T.air - 0.1, target: "air kolamnya keruh dan bau asam (top-down insert)", a: C11, b: dolly(C11, 0.06), ease: "in" },
  // PUSH-IN: close on the pinched nose
  { from: T.hah - 0.1, target: "Hah, Mas Ipul tutup hidung", a: C12, b: dolly(C12, 0.05), ease: "out" },
  // ORBIT: round Ipul on the taunt, the pond behind him
  { from: T.q2 - 0.15, target: "Kolam apa got, Pak?", a: C13, b: orbit(C13, -8), ease: "io" },
  // TRUCK: the camera slides along the shed as Ipul walks to his chair
  { from: T.sementara - 0.1, target: "sementara di gudang Mas Ipul (wide)", a: C14, b: C14B, ease: "io" },
  // TILT: from the powder on the floor up to the poles it falls from
  { from: T.serbuk - 0.12, target: "serbuk kuning halus di bawah tiap batang (insert)", a: C15, b: tiltTo(C15, V(2.65, 0.55, -1.0)), ease: "io" },
  // PUSH-IN: on the tiny holes in a pole
  { from: T.bambunyaH - 0.1, target: "bambunya bolong kecil-kecil (insert)", a: C16, b: dolly(C16, 0.08), ease: "out" },
  // ORBIT: high over the pond, the third month, the stone comes off
  { from: T.bulan3 - 0.1, target: "bulan ketiga (wide, high)", a: C17, b: orbit(C17, -6), ease: "lin" },
  // LOW-ANGLE: a low push on Narto lifting his pole out, dripping
  { from: T.pak2 - 0.1, target: "Pak Narto mengangkat bambunya (low)", a: C18, b: dolly(C18, 0.05), ease: "out" },
  // PUSH-IN: on the sample chair as the owner sits down
  { from: T.hari - 0.1, target: "hari itu, kursi contoh Mas Ipul", a: C19, b: dolly(C19, 0.04), ease: "io" },
  // PULL-OUT: wide on the chair giving way (the punch comes from SceneDef.shake)
  { from: T.patah - 0.12, target: "patah (wide)", a: C20, b: dolly(C20, -0.05), ease: "out" },
  // HOLD: the insert on the snapped leg, powder pouring out
  { from: T.kakinya - 0.1, target: "kakinya penuh serbuk (insert)", a: C21, b: C21, ease: "io" },
  // HOLD: under the cut-away
  { from: T.rahasia - 0.1, target: "(cut-away: inside the bamboo)", a: C21, b: C21, ease: "io" },
  // PAN: from the owner to Narto as he points
  { from: T.pesanan - 0.08, target: "pesanan dua puluh tiga kursi jatuh ke Pak Narto", a: C22, b: tiltTo(C22, V(-3.8, 0.92, 1.08)), ease: "io" },
  // TRUCK: a sideways slide onto the hook framing as Ipul sinks his own pole: the loop
  { from: T.besoknya - 0.1, target: "Mas Ipul ikut menenggelamkan bambunya di kolam (the hook framing)", a: orbit(HOOK_CAM, 12), b: HOOK_CAM, ease: "io" },
];
export const outroShots: Shot[] = [{ from: 0, target: "Pak Narto menenggelamkan bambunya", a: HOOK_CAM }];
