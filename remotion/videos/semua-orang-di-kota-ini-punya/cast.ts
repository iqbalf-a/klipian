/* Semua orang di kota ini punya kekuatan super (remade fast, B147): the moments, the blocking and the shot list, all pure (no React, no three.js), in world studs
   (a person 3.4 tall, DESIGN.md section 14, B137). Blok Town's story shape (profiles/blok-town.md rule 10): one flick sets off a chain across the town.
   The hero flicks; Bang Jaka trips into his cilok cart; the cilok fly up and hit Kang Asep in the sky; Asep falls through the roof of Pak Bewok's shop; the roof
   falls on Pak Bewok, the man of steel; (like dominoes: each one can topple one about 1.5 times bigger, Whitehead 1983); Bewok bounces off into the water
   tower; the tower falls, the town floods; Geng Kilat slip; the town's giant slips too: BUM. Now the whole town holds on when he walks by.
   Blocking from above (x to the screen right when looking down the road, z toward the camera of the opening shot):
      the main street runs along z (x -5..5), sidewalks x 5..10 and -10..-5 (0.2 high), shop-houses beyond them; it meets the cross street at z -51;
      the market plaza (z -56..-74) with the domino row and the water tower; the hero stands on the right sidewalk at HERO, Bewok's shop (KIOS) beside him.
   Every time comes from the voice (words.json) through `T` (B111). */
import WORDS from "./words.json";

export type V3 = [number, number, number];
type W = { w: string; a: number; b: number };
const X = WORDS as W[];
const pick = (tok: string, n: number) => { const m = X.filter((w) => w.w === tok); if (!m[n]) throw new Error(`word ${tok} #${n} not in words.json`); return m[n]; };
const wa = (tok: string, n = 0) => pick(tok, n).a;
const wb = (tok: string, n = 0) => pick(tok, n).b;

/** the moments of the story, read from the voice */
export const T = {
  punya: wa("punya"), kekuatanku: wa("Kekuatanku?"), cuma: wa("Cuma"), kes1: wa("kesandung."), hookEnd: wb("kesandung."),
  pagi: wa("Pagi"), jentik: wa("Jentik!"), bang: wa("Bang"), kes2: wa("kesandung,"), nabrak: wa("nabrak"), cilok: wa("Cilok"),
  ciloknya: wa("Ciloknya"), kena: wa("kena"), yang: wa("yang"), dia: wa("dia"), atap: wa("atap,"), atapnya: wa("atapnya"), menimpa: wa("menimpa"), manusia: wa("manusia"),
  kayak: wa("Kayak"), kecil: wa("kecil"), satu: wa("satu"), besar: wa("besar."),
  pak2: wa("Pak", 1), mental: wa("mental"), menara: wa("menara"), air: wa("air,"), menaranya: wa("menaranya"), roboh: wa("roboh,"), banjir: wa("banjir"), sekota: wa("sekota,"),
  geng: wa("Geng"), kepleset: wa("kepleset"), semua2: wa("semua.", 1),
  terakhir: wa("Terakhir,"), si2: wa("si", 1), ikut: wa("ikut"), kes3: wa("kesandung.", 1), bum: wa("BUM!"),
  sekarang: wa("Sekarang,"), satu2: wa("satu", 1),
};
export const LOOP_AT = wb("pegangan.");         // the voice ends here; from here the picture is the first moment again (the loop, B12)
export const TOTAL = LOOP_AT + 0.7;             // the outro beat (story.json) is 0.7 s
export const HOLDS = [{ t: T.kena, dur: 0.12 }, { t: T.bum, dur: 0.15 }];   // hit-stops: the picture freezes, the voice runs on
export const held = (t: number) => { for (const h of HOLDS) if (t >= h.t && t < h.t + h.dur) return h.t; return t; };
/** the chain's victims, in order: the combo counter steps up on each (Blok Town's game-like counter) */
export const COMBO = [T.kes2, T.cilok, T.kena, T.atapnya, T.menimpa, T.menaranya + 0.4, T.banjir, T.kepleset, T.bum];

// ---------- the places ---------------------------------------------------------------------------------------------------------------
export const SW = 0.2;                                    // sidewalk height
export const HERO: V3 = [6.6, SW, 6];
export const KIOS = { x: 15, z: -0.4 };                   // Pak Bewok's steel shop on the right, in place of a shop-house: its open front faces the street (-x)
export const BEWOK: V3 = [8.9, SW, -0.4];                 // under the shop's awning on the sidewalk
export const TOWER: V3 = [20, 0, -64];                    // the water tower on the market plaza
const FALL = [-17, 13], FL = Math.hypot(FALL[0], FALL[1]);
export const TOWER_DIR = [FALL[0] / FL, FALL[1] / FL];    // it falls toward the junction
export const TANK_H = 18.5;
export const SPLASH: V3 = [TOWER[0] + TOWER_DIR[0] * TANK_H, 1, TOWER[2] + TOWER_DIR[1] * TANK_H];
export const DOM = { z: -58, x0: -30 };                   // the domino row on the plaza, falling toward +x
export const LANES = [0.6, -1.6, 2.6], LAG = [0, -2.4, -2.8];
export const GIANT_S = 4.2;                               // the giant: 7 times a person (about 24 studs tall)
export const CART_X = 3.2;

const cl = (u: number) => Math.min(1, Math.max(0, u));
const bez = (a: V3, b: V3, c: V3, u: number): V3 => [0, 1, 2].map((k) => (1 - u) ** 2 * a[k] + 2 * u * (1 - u) * b[k] + u * u * c[k]) as V3;

/** Bang Jaka pushes his cart up the right lane toward the camera; he trips on "kesandung" and slides into it on "nabrak" */
export const jakaZ = (t: number) => -2 + 2.0 * (Math.min(t, T.kes2) - T.pagi) + 2.6 * cl((t - T.kes2) / (T.nabrak - T.kes2));
export const cartZ = (t: number) => jakaZ(Math.min(t, T.kes2)) + 2.4 + 1.4 * cl((t - T.nabrak) / 0.4);
export const POT: V3 = [CART_X, 0.9, cartZ(99) + 1.7];                       // where the tipped cart's pot ends up: the cilok burst out of it
/** cilok k: up out of the pot on "Cilok"; ball 0 flies to Kang Asep's face on "kena" */
export const ASEP_HIT: V3 = [3.4, 22, 5];
export const cilokAt = (k: number, t: number, h: (a: number, b: number) => number): V3 | null => {
  const s = t - T.cilok; if (s < 0) return null;
  if (k === 0) { const u = cl(s / (T.kena - T.cilok)); return [POT[0] + (ASEP_HIT[0] - POT[0]) * u, POT[1] + (ASEP_HIT[1] + 1.4 - POT[1]) * Math.sin(u * Math.PI / 2), POT[2] + (ASEP_HIT[2] - POT[2]) * u]; }
  const v: V3 = [(h(k, 1) - 0.5) * 9, 15 + h(k, 2) * 13, (h(k, 3) - 0.5) * 9], g = 12, y = POT[1] + v[1] * s - 0.5 * g * s * s;
  return y < -0.5 ? null : [POT[0] + v[0] * s, y, POT[2] + v[2] * s];
};
/** Kang Asep: circles in the sky over the street, flies in on "Ciloknya", is hit on "kena", spins down onto the shop's roof on "atap", falls through on "atapnya" */
export const ROOF: V3 = [KIOS.x, 7.6, KIOS.z];
export const asepAt = (t: number): { p: V3; spin: number } => {
  if (t < T.ciloknya) { const a = t * 0.75; return { p: [-4 + 10 * Math.cos(a), 17 + Math.sin(t * 1.4), -14 + 10 * Math.sin(a)], spin: 0 }; }
  if (t < T.kena) { const u = (t - T.ciloknya) / (T.kena - T.ciloknya); return { p: [-3 + 6.4 * u, 21.5 + 0.5 * u, 9 - 4 * u], spin: 0 }; }
  if (t < T.atap) { const u = cl((t - T.kena) / (T.atap - T.kena)), b = bez(ASEP_HIT, [12, 26, 8], ROOF, u ** 1.7), r = 1.5 * (1 - u); return { p: [b[0] + r * Math.cos(12 * u), b[1], b[2] + r * Math.sin(12 * u)], spin: u * 9 }; }
  const d = cl((t - T.atapnya) / 0.3); return { p: [ROOF[0], ROOF[1] - 6.4 * d * d, ROOF[2]], spin: 9 };
};
/** the dominoes: heights 1.5 times the one before (Whitehead 1983); start times so each tips the next when its top reaches it */
export const DOMINOES = (() => {
  const out: { h: number; x: number; th: number; s: number; d: number }[] = [];
  let x = DOM.x0, s = T.kecil + 0.15;
  for (let k = 0; k < 8; k++) {
    const h = 0.35 * 1.5 ** k, th = 0.18 * h, d = 0.3 * (h / 0.35) ** 0.25;
    if (k) { const p = out[k - 1]; x = p.x + p.th / 2 + 0.6 * p.h + th / 2; s = p.s + 0.64 * p.d; }
    out.push({ h, x, th, s, d });
  }
  return out;
})();
export const domAngle = (k: number, t: number) => { const d = DOMINOES[k], u = cl((t - d.s) / d.d); return Math.min(1.42, (Math.PI / 2) * u * u); };
/** Pak Bewok: under the awning; a roof beam swings onto him on "Pak" and he bounces off ("mental") into the water tower on "air", then drops at its foot */
export const TANK_HIT: V3 = [TOWER[0] - 2.6, 18, TOWER[2] + 2.6];
export const bewokAt = (t: number): V3 => {
  if (t < T.mental) return BEWOK;
  if (t < T.air) return bez([BEWOK[0], 2, BEWOK[2]], [16, 32, -28], TANK_HIT, cl((t - T.mental) / (T.air - T.mental)));
  const d = cl((t - T.air) / 0.5); return [TANK_HIT[0] - 2 * d, Math.max(SW, 18 - 18 * d * d), TANK_HIT[2] + 3 * d];
};
export const towerFall = (t: number) => (Math.PI / 2) * 0.97 * cl((t - T.menaranya) / (T.roboh + 0.35 - T.menaranya)) ** 2;
export const SPLASH_AT = T.roboh + 0.35;
/** the flood: out of the tank at the junction, its front runs down the main street toward the camera from "banjir"; gone by "Sekarang" (later) */
export const floodFront = (t: number) => -50 + 50 * Math.max(0, t - T.banjir);
export const flooded = (t: number) => t >= SPLASH_AT && t < T.sekarang;
/** Geng Kilat: sprint up the street through the water from "Geng", slip on "kepleset" (one after another), slide on their backs */
export const slipAt = (i: number) => T.kepleset + i * 0.1;
export const gangZ = (i: number, t: number) => { const s = slipAt(i), z0 = -24 + LAG[i]; if (t < s) return z0 + 16 * (t - T.geng); const u = t - s; return z0 + 16 * (s - T.geng) + 8 * Math.min(u, 1.2) - 3.3 * Math.min(u, 1.2) ** 2; };
/** the giant: walks in along the cross street from the west on "Terakhir", slips in the flooded junction on "ikut", lands on "BUM" */
export const giantX = (t: number) => -70 + 29 * (Math.min(t, T.ikut) - T.terakhir) + 4 * cl((t - T.ikut) / (T.bum - T.ikut));
export const giantFall = (t: number) => (Math.PI / 2) * cl((t - T.ikut - 0.12) / (T.bum - T.ikut - 0.12)) ** 2.2;
/** later: the hero strolls up the right sidewalk */
export const strollZ = (t: number) => -4 + 2.5 * (t - T.sekarang);

// ---------- the shots: each a camera at time t, cut hard on its word, about one a second (B147); close shots frame what the voice names (B86) ----------
export type Cam = { pos: V3; look: V3; fov?: number };
const ease = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const out = (u: number) => 1 - (1 - cl(u)) ** 3;
const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const WIDE_A: Cam = { pos: [2.5, 15, 50], look: [1.5, 3.2, -2] }, WIDE_B: Cam = { pos: [2.5, 13.5, 46], look: [1.8, 3.0, -2] };
const wide = (t: number): Cam => ({ pos: mix(WIDE_A.pos, WIDE_B.pos, ease(t / 1.3)), look: mix(WIDE_A.look, WIDE_B.look, ease(t / 1.3)) });
const drift = (a: V3, b: V3, t: number, t0: number, d = 1.2) => mix(a, b, ease((t - t0) / d));
export const shots: { from: number; cam: (t: number) => Cam; what: string }[] = [
  { from: 0, what: "wide: the street of superpowers, a flier in the sky (the scale, B137 b)", cam: (t) => wide(t) },
  { from: T.punya, what: "low: a man holds a motorbike over his head, a kid floats", cam: (t) => ({ pos: drift([-2.2, 1.8, 12.5], [-2.5, 1.9, 11.8], t, T.punya), look: [-7.2, 4.4, 2.6] }) },
  { from: T.kekuatanku, what: "crash zoom on the hero's shrug", cam: (t) => { const u = out((t - T.kekuatanku) / 0.22); return { pos: mix([4, 8, 28], [2.0, 3.8, 15.5], u), look: mix([3, 3, 4], [6.6, 2.4, 6.4], u) }; } },
  { from: T.cuma, what: "side: he points, a passer-by trips flat", cam: (t) => ({ pos: drift([1.8, 3.0, 15], [2.2, 2.8, 14], t, T.cuma), look: [8, 1.8, 8.5] }) },
  { from: T.pagi, what: "morning: the hero up to mischief, Jaka pushes his cart toward him", cam: (t) => ({ pos: drift([2.8, 3.2, 15], [3.2, 3.0, 14], t, T.pagi), look: [5.8, 2.4, 4] }) },
  { from: T.jentik, what: "close: the flick", cam: () => ({ pos: add(HERO, [-3.4, 2.8, 3.4]), look: add(HERO, [-1.0, 2.2, 0.2]), fov: 40 }) },
  { from: T.bang, what: "road level: Bang Jaka trips", cam: (t) => { const z = jakaZ(Math.min(t, T.kes2)); return { pos: [8.2, 1.9, z + 0.6], look: [CART_X, 1.1, z + 0.8] }; } },
  { from: T.nabrak, what: "he slams into his cart, it tips over", cam: (t) => ({ pos: drift([-1.5, 3.4, 16.5], [-1.3, 3.5, 16], t, T.nabrak), look: [CART_X, 1.0, 7.6] }) },
  { from: T.cilok, what: "low angle: the cilok fly up out of the pot", cam: () => ({ pos: [0.6, 0.7, 13.5], look: [3.2, 11, 5.5], fov: 58 }) },
  { from: T.ciloknya, what: "the sky: Kang Asep flies, the cilok rise to him, one hits his face", cam: (t) => ({ pos: drift([-6, 17, 16], [-5.6, 17.2, 15.5], t, T.ciloknya), look: asepAt(t).p }) },
  { from: T.yang, what: "close: Asep spins out of control, a cilok on his face", cam: (t) => { const p = asepAt(t).p; return { pos: add(p, [-6, 2, 7]), look: p }; } },
  { from: T.dia, what: "from the street: he falls onto the shop's roof", cam: () => ({ pos: [-2.5, 5, 13], look: [13, 7, -0.4] }) },
  { from: T.atapnya, what: "the roof caves in", cam: (t) => ({ pos: drift([3.4, 10, 9], [3.6, 9.6, 8.4], t, T.atapnya), look: [14, 5, -0.4] }) },
  { from: T.menimpa, what: "the awning falls on Pak Bewok", cam: () => ({ pos: [3.4, 3.2, 3.6], look: [9, 2.6, -0.4] }) },
  { from: T.manusia, what: "close: the man of steel, the pieces bounce off him", cam: (t) => ({ pos: drift([5.8, 3.1, 2.2], [6.1, 3.0, 1.8], t, T.manusia), look: [9, 3.0, -0.4] }) },
  { from: T.kayak, what: "the domino row on the plaza, smallest to biggest", cam: (t) => ({ pos: drift([-25.5, 8, -45], [-25.5, 8.3, -44.4], t, T.kayak), look: [-25.5, 1.4, -58], fov: 52 }) },
  { from: T.kecil, what: "close: a stray cilok rolls into the smallest one", cam: () => ({ pos: [DOM.x0 - 0.8, 1.0, DOM.z + 2.0], look: [DOM.x0 + 0.6, 0.25, DOM.z] }) },
  { from: T.satu, what: "tracking along the falling row (1,5 kali)", cam: (t) => { const x = -26.5 + 1.5 * ease((t - T.satu) / (T.besar - T.satu)); return { pos: [x, 4, DOM.z + 13], look: [x - 0.5, 1.8, DOM.z], fov: 58 }; } },
  { from: T.besar, what: "low at the end: the biggest one comes down", cam: () => ({ pos: [-11, 2, DOM.z + 6], look: [-19, 3, DOM.z], fov: 50 }) },
  { from: T.pak2, what: "a roof beam swings onto Bewok", cam: () => ({ pos: [3.0, 2.6, 6.4], look: [9, 3, -0.4] }) },
  { from: T.mental, what: "tracking: Bewok flies across the town", cam: (t) => { const p = bewokAt(t); return { pos: add(p, [-9, 3, 9]), look: p }; } },
  { from: T.menara, what: "the water tower: he slams into the tank", cam: () => ({ pos: [3, 9, -36], look: [18, 14, -62] }) },
  { from: T.menaranya, what: "wide: the tower falls", cam: (t) => ({ pos: drift([-22, 14, -14], [-22.5, 14.5, -15], t, T.menaranya), look: [10, 8, -58] }) },
  { from: T.banjir, what: "the street: the wave rushes at the camera", cam: () => ({ pos: [1, 2.2, 12], look: [0, 2, -30] }) },
  { from: T.sekota, what: "aerial: the town under water", cam: (t) => ({ pos: drift([22, 44, 42], [22, 46, 44], t, T.sekota), look: [0, 0, -14] }) },
  { from: T.geng, what: "tracking: Geng Kilat sprint through the water and slip", cam: (t) => { const z = gangZ(0, Math.min(t, slipAt(0))); return { pos: [-7.5, 2.4, z + 7], look: [1, 1.6, z] }; } },
  { from: T.semua2, what: "front, low: they slide at the camera in a heap", cam: () => ({ pos: [0.4, 1.2, -1.5], look: [0.4, 0.8, -14] }) },
  { from: T.terakhir, what: "low on the hero: the ground shakes, he looks up", cam: () => ({ pos: [4.6, 1.3, 10], look: [6.6, 3.8, 6] }) },
  { from: T.si2, what: "long lens: the giant walks in over the rooftops", cam: (t) => ({ pos: [3, 4, 30], look: [giantX(t) + 4, 12, -51], fov: 30 }) },
  { from: T.ikut, what: "his foot slips in the flooded junction", cam: () => ({ pos: [4, 16, -14], look: [-6, 8, -51], fov: 60 }) },
  { from: T.bum, what: "aerial: BUM, the shockwave across the town", cam: (t) => ({ pos: drift([16, 46, -14], [16, 50, -10], t, T.bum, 1.6), look: [4, 0, -51] }) },
  { from: T.bum + 0.95, what: "the hero, smug, the dust settling", cam: () => ({ pos: [3.4, 3.2, 12.8], look: [6.6, 2.6, 6] }) },
  { from: T.sekarang, what: "later: he strolls up the sidewalk", cam: (t) => { const z = strollZ(t); return { pos: [3.4, 3.4, z + 9], look: [7.4, 2.4, z] }; } },
  { from: T.satu2, what: "wide: the whole street holds on to the poles and trees", cam: (t) => ({ pos: drift([6.2, 4.6, 16], [6.2, 4.4, 15], t, T.satu2), look: [7.4, 2.2, -3] }) },
  { from: LOOP_AT, what: "the outro: the first shot again (the loop)", cam: (t) => wide(t - LOOP_AT) },
];
export const camAt = (t: number): Cam => { let i = 0; while (i < shots.length - 1 && t >= shots[i + 1].from) i++; return shots[i].cam(t); };
export const CUTS = shots.slice(1).map((s) => s.from);
