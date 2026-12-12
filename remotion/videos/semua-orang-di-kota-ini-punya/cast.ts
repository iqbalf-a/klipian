/* Semua orang di kota ini punya kekuatan super (remade at 100 s, a calmer pace: profiles/blok-town.md rule 11): the moments, the blocking and the shot list, all pure (no React, no three.js), in world studs
   (a person 3.4 tall, DESIGN.md section 14, B137). The channel's story shape (profiles/blok-town.md rule 10): one flick sets off a chain across the town.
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
  // hook
  punya: wa("punya"), kekuatanku: wa("Kekuatanku?"), cuma: wa("Cuma"), kes1: wa("kesandung."), hookEnd: wb("kesandung."),
  // the town's powers
  hah: wa("Hah,"), kang: wa("Kang"), pak: wa("Pak"), baja: wa("baja."), geng: wa("Geng"), dan: wa("Dan"), raksasa: wa("Raksasa,"),
  // the teasing
  kalau: wa("Kalau"), aku0: wa("Aku"), jentik0: wa("jentik"), orang2: wa("orang", 2), kesB: wa("kesandung.", 1), udah: wa("Udah,"), geng1: wa("Geng", 1), guling: wa("guling"), kekuatan: wa("Kekuatan"),
  // the flick and the chain
  pagi: wa("Pagi"), aku1: wa("Aku", 1), jentik: wa("jentik", 1), bang: wa("Bang"), kes2: wa("kesandung,"), nabrak: wa("nabrak"), cilok: wa("Cilok"),
  satu0: wa("Satu"), kena: wa("kena"), kang1: wa("Kang", 1), dia0: wa("Dia"), lalu0: wa("Lalu"), menjebol: wa("menjebol"),
  atapnya: wa("Atapnya"), menimpa: wa("menimpa"), badannya: wa("Badannya"), tapi: wa("Tapi"), mental: wa("mental,"), kayak: wa("kayak"), terbang2: wa("terbang", 2),
  // the dominoes
  di: wa("Di", 1), lomba: wa("lomba"), kayak2: wa("Kayak"), yang: wa("Yang"), kecil: wa("kecil"), satu: wa("satu", 1), besar: wa("besar."), barisannya: wa("Barisannya"),
  // the tower and the flood
  lalu1: wa("Lalu", 1), menghantam: wa("menghantam"), air1: wa("air.", 1), menaranya: wa("Menaranya"), miring: wa("miring,"), lalu: wa("lalu"), roboh: wa("roboh."),
  banjir: wa("Banjir"), sekota: wa("sekota."), geng2: wa("Geng", 2), kepleset: wa("kepleset"), meluncur: wa("meluncur"),
  // the giant
  terakhir: wa("Terakhir,"), si: wa("si"), dia1: wa("Dia", 1), step1: wa("Satu", 1), step2: wa("dua"), ikut: wa("ikut"), bum: wa("BOOM!"),
  // now
  satu2: wa("Satu", 2), dan2: wa("dan"), sekarang: wa("Sekarang,"), tiap: wa("Tiap"), satu3: wa("satu", 2),
};
export const LOOP_AT = wb("pegangan.");         // the voice ends here; from here the picture is the first moment again (the loop, B12)
export const TOTAL = LOOP_AT + 0.7;             // the outro beat (story.json) is 0.7 s
export const HOLDS = [{ t: T.kena, dur: 0.12 }, { t: T.bum, dur: 0.15 }];   // hit-stops: the picture freezes, the voice runs on
export const held = (t: number) => { for (const h of HOLDS) if (t >= h.t && t < h.t + h.dur) return h.t; return t; };
/** the chain's victims, in order: the combo counter steps up on each (the channel's game-like counter) */
export const COMBO = [T.kes2, T.cilok, T.kena, T.menjebol, T.atapnya, T.menimpa, T.air1, T.roboh, T.banjir, T.kepleset, T.bum];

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
export const DOM = { z: -58, x0: -34 };                   // the domino row on the plaza, falling toward +x
export const LANES = [0.6, -1.6, 2.6], LAG = [0, -2.4, -2.8];
export const GIANT_S = 4.2;                               // the giant: 7 times a person (about 24 studs tall)
export const CART_X = 3.2;
export const GANG_SIT = [[-7.2, 8.6], [-7.8, 10.4], [-6.9, 12.1]] as const;   // where Geng Kilat laugh on the left sidewalk while he is teased

const cl = (u: number) => Math.min(1, Math.max(0, u));
const ez = (u: number) => { const v = cl(u); return v * v * (3 - 2 * v); };
const bez = (a: V3, b: V3, c: V3, u: number): V3 => [0, 1, 2].map((k) => (1 - u) ** 2 * a[k] + 2 * u * (1 - u) * b[k] + u * u * c[k]) as V3;

/** Bang Jaka pushes his cart up the right lane toward the camera from "Pagi"; he trips on "kesandung" and slides into it on "nabrak" */
export const jakaZ = (t: number) => -8 + 2.0 * (Math.min(t, T.kes2) - T.pagi) + 2.6 * cl((t - T.kes2) / (T.nabrak - T.kes2));
export const cartZ = (t: number) => jakaZ(Math.min(t, T.kes2)) + 2.4 + 1.4 * cl((t - T.nabrak) / 0.4);
export const POT: V3 = [CART_X, 0.9, cartZ(999) + 1.7];                      // where the tipped cart's pot ends up: the cilok burst out of it
/** cilok k: up out of the pot on "Cilok"; ball 0 floats high and hits Kang Asep's face on "kena" */
export const ASEP_HIT: V3 = [3.4, 22, 5];
export const cilokAt = (k: number, t: number, h: (a: number, b: number) => number): V3 | null => {
  const s = t - T.cilok; if (s < 0) return null;
  if (k === 0) { const u = cl(s / (T.kena - T.cilok)); return [POT[0] + (ASEP_HIT[0] - POT[0]) * u, POT[1] + (ASEP_HIT[1] + 1.4 - POT[1]) * Math.sin(u * Math.PI / 2), POT[2] + (ASEP_HIT[2] - POT[2]) * u]; }
  const v: V3 = [(h(k, 1) - 0.5) * 9, 15 + h(k, 2) * 13, (h(k, 3) - 0.5) * 9], g = 12, y = POT[1] + v[1] * s - 0.5 * g * s * s;
  return y < -0.5 ? null : [POT[0] + v[0] * s, y, POT[2] + v[2] * s];
};
/** Kang Asep: circles over the town, flies in on "Satu", is hit on "kena", spins helplessly in the air while he shouts, falls on "Lalu" and breaks
    through the shop's roof on "menjebol" */
export const ROOF: V3 = [KIOS.x, 7.6, KIOS.z];
export const asepAt = (t: number): { p: V3; spin: number } => {
  if (t < T.satu0) { const a = t * 0.75; return { p: [-4 + 10 * Math.cos(a), 17 + Math.sin(t * 1.4), -14 + 10 * Math.sin(a)], spin: 0 }; }
  if (t < T.kena) { const u = (t - T.satu0) / (T.kena - T.satu0); return { p: [-3 + 6.4 * u, 21.5 + 0.5 * u, 9 - 4 * u], spin: 0 }; }
  if (t < T.lalu0) { const s = t - T.kena; return { p: [ASEP_HIT[0] + 1.2 * Math.sin(s * 2.2), ASEP_HIT[1] - 0.3 * s, ASEP_HIT[2] + 1.2 * Math.cos(s * 2.2) - 1.2], spin: s * 6 }; }
  const A: V3 = [ASEP_HIT[0] + 1.2 * Math.sin((T.lalu0 - T.kena) * 2.2), ASEP_HIT[1] - 0.3 * (T.lalu0 - T.kena), ASEP_HIT[2] + 1.2 * Math.cos((T.lalu0 - T.kena) * 2.2) - 1.2];
  if (t < T.menjebol) { const u = cl((t - T.lalu0) / (T.menjebol - T.lalu0)), b = bez(A, [12, 25, 6], ROOF, u ** 1.7); return { p: b, spin: 20 + u * 9 }; }
  const d = cl((t - T.menjebol) / 0.3); return { p: [ROOF[0], ROOF[1] - 6.4 * d * d, ROOF[2]], spin: 29 };
};
/** the dominoes: ten, each 1.5 times the one before (Whitehead 1983); start times so each tips the next when its top reaches it; a stray cilok rolls into the first */
export const DOMINOES = (() => {
  const out: { h: number; x: number; th: number; s: number; d: number }[] = [];
  // the row falls from "kecil" and its biggest lands on the line's last word, the second "besar." (DESIGN.md 14 j): the falls are stretched to fit
  const base = Array.from({ length: 10 }, (_, k) => 0.3 * 1.5 ** (k / 4)), span = base.slice(0, 9).reduce((a, d) => a + 0.64 * d, 0) + base[9];
  const f = (wa("besar.", 1) + 0.15 - (T.kecil + 0.15)) / span;
  let x = DOM.x0, s = T.kecil + 0.15;
  for (let k = 0; k < 10; k++) {
    const h = 0.25 * 1.5 ** k, th = 0.18 * h, d = f * base[k];
    if (k) { const p = out[k - 1]; x = p.x + p.th / 2 + 0.6 * p.h + th / 2; s = p.s + 0.64 * p.d; }
    out.push({ h, x, th, s, d });
  }
  return out;
})();
export const domAngle = (k: number, t: number) => { const d = DOMINOES[k], u = cl((t - d.s) / d.d); return Math.min(1.42, (Math.PI / 2) * u * u); };
export const ROLL_FROM = T.di;
export const rollX = (t: number) => { const d0 = DOMINOES[0], u = cl((t - ROLL_FROM) / (d0.s - ROLL_FROM)); return d0.x - d0.th / 2 - 0.16 - 6 * (1 - u); };
/** Pak Bewok: under the awning; a roof beam drops on him on "Tapi" and he bounces off ("mental") like a rubber ball: off the road once, then high over the
    town and out of sight; on "Lalu" he comes down out of the sky into the water tower ("air"), then drops at its foot */
export const TANK_HIT: V3 = [TOWER[0] - 2.6, 18, TOWER[2] + 2.6];
export const BOUNCE: V3 = [-1.5, 0.8, -7], GONE: V3 = [26, 70, -70], SKY: V3 = [TANK_HIT[0] - 8, 62, TANK_HIT[2] + 10];
export const BOUNCE_AT = T.kayak + 0.35, GONE_AT = T.terbang2 + 1.0;
export const GONE_P = GONE;
export const bewokAt = (t: number): V3 | null => {
  if (t < T.mental) return BEWOK;
  if (t < BOUNCE_AT) return bez([BEWOK[0], 2, BEWOK[2]], [4, 9, -3], BOUNCE, cl((t - T.mental) / (BOUNCE_AT - T.mental)));
  if (t < GONE_AT) return bez(BOUNCE, [6, 40, -36], GONE, cl((t - BOUNCE_AT) / (GONE_AT - BOUNCE_AT)));
  if (t < T.lalu1) return null;
  if (t < T.air1) { const u = cl((t - T.lalu1) / (T.air1 - T.lalu1)); return [SKY[0] + (TANK_HIT[0] - SKY[0]) * u, SKY[1] + (TANK_HIT[1] - SKY[1]) * u * u, SKY[2] + (TANK_HIT[2] - SKY[2]) * u]; }
  const d = cl((t - T.air1) / 0.5); return [TANK_HIT[0] - 2 * d, Math.max(SW, 18 - 18 * d * d), TANK_HIT[2] + 3 * d];
};
/** the tower: it leans a little on "miring", then falls on "lalu ... roboh" toward the junction */
export const towerFall = (t: number) => t < T.menaranya ? 0 : t < T.lalu ? 0.14 * ez((t - T.menaranya) / 0.4) : 0.14 + ((Math.PI / 2) * 0.97 - 0.14) * cl((t - T.lalu) / (T.roboh + 0.35 - T.lalu)) ** 2;
export const SPLASH_AT = T.roboh + 0.35;
/** the flood: out of the tank at the junction, its front runs down the main street toward the camera from "Banjir"; gone by "dan" (later) */
export const floodFront = (t: number) => -50 + 45 * Math.max(0, t - T.banjir);
export const later = (t: number) => t >= T.dan2;
export const flooded = (t: number) => t >= SPLASH_AT && !later(t);
/** Geng Kilat: in the hook they race up the dry street faster than a motorbike; in the flood they sprint again, slip on "kepleset" one after another and slide */
export const RACE = (i: number, t: number) => -46 + LAG[i] + 34 * (t - T.geng);
export const slipAt = (i: number) => T.kepleset + i * 0.1;
export const gangZ = (i: number, t: number) => { const s = slipAt(i), z0 = -26 + LAG[i]; if (t < s) return z0 + 16 * (t - T.geng2); const u = Math.min(t - s, 1.9); return z0 + 16 * (s - T.geng2) + 8 * u - 2.1 * u * u; };
/** the giant: in the hook he strolls along the cross street behind the shop-houses; at the end he walks in from the west on "si", stops to promise help,
    takes two big steps into the flooded junction ("Satu langkah, dua langkah"), slips on "ikut" and lands on "BOOM" */
export const giantX = (t: number) => {
  if (t < T.terakhir) return -46 + 7 * (t - T.dan);
  if (t < T.dia1) return -62 + 14 * (Math.max(t, T.si) - T.si);
  const x0 = -62 + 14 * (T.dia1 - T.si);
  return x0 + 6 * ez((t - T.step1) / 0.5) + 6 * ez((t - T.step2) / 0.5) + 4 * cl((t - T.ikut) / (T.bum - T.ikut));
};
export const giantWalking = (t: number) => (t >= T.dan - 0.3 && t < T.kalau) || (t >= T.si && t < T.dia1) || (t >= T.step1 && t < T.step1 + 0.5) || (t >= T.step2 && t < T.step2 + 0.5);
export const giantFall = (t: number) => (Math.PI / 2) * cl((t - T.ikut - 0.12) / (T.bum - T.ikut - 0.12)) ** 2.2;
/** later: the hero strolls up the right sidewalk from "Sekarang" */
export const strollZ = (t: number) => -4 + 2.5 * Math.max(0, t - T.sekarang);
/** the tripper: walks away from the camera in the hook and trips on the first "kesandung"; walks toward the hero and trips on the second */
export const tripB = (t: number) => 16 - 2.2 * (Math.min(t, T.kesB) - (T.aku0 - 0.6));   // he comes down the sidewalk toward the hero

// ---------- the shots: a camera at time t, cut hard on its word, about every 2 s (profiles/blok-town.md rule 11); close shots frame what the voice names (B86) ----------
export type Cam = { pos: V3; look: V3; fov?: number };
const out = (u: number) => 1 - (1 - cl(u)) ** 3;
const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const WIDE_A: Cam = { pos: [2.5, 15, 50], look: [1.5, 3.2, -2] }, WIDE_B: Cam = { pos: [2.5, 13.5, 46], look: [1.8, 3.0, -2] };
const wide = (t: number): Cam => ({ pos: mix(WIDE_A.pos, WIDE_B.pos, ez(t / 1.3)), look: mix(WIDE_A.look, WIDE_B.look, ez(t / 1.3)) });
const drift = (a: V3, b: V3, t: number, t0: number, d = 2) => mix(a, b, ez((t - t0) / d));
export const shots: { from: number; cam: (t: number) => Cam; what: string }[] = [
  // the hook
  { from: 0, what: "wide: the street of superpowers, a flier in the sky (the scale, B137 b)", cam: (t) => wide(t) },
  { from: T.punya, what: "low: a man holds a motorbike over his head, a kid floats", cam: (t) => ({ pos: drift([-2.2, 1.8, 12.5], [-2.5, 1.9, 11.8], t, T.punya), look: [-7.2, 4.4, 2.6] }) },
  { from: T.kekuatanku, what: "crash zoom on the hero's shrug", cam: (t) => { const u = out((t - T.kekuatanku) / 0.22); return { pos: mix([4, 8, 28], [2.0, 3.8, 15.5], u), look: mix([3, 3, 4], [6.6, 2.4, 6.4], u) }; } },
  { from: T.cuma, what: "side: he points, a passer-by trips flat", cam: (t) => ({ pos: drift([1.8, 3.0, 15], [2.2, 2.8, 14], t, T.cuma), look: [8, 1.8, 8.5] }) },
  // the town's powers
  { from: T.hah, what: "looking up from the street: Kang Asep flies over the town", cam: (t) => ({ pos: drift([-1, 2.2, 10], [-0.6, 2.4, 9.4], t, T.hah), look: asepAt(t).p, fov: 34 }) },
  { from: T.pak, what: "Pak Bewok flexes under his awning, steel skin shining", cam: (t) => ({ pos: drift([4.6, 3.0, 4.4], [4.9, 3.1, 3.9], t, T.pak), look: [9, 3.0, -0.4] }) },
  { from: T.geng, what: "tracking low: Geng Kilat race up the street, faster than the motorbike", cam: (t) => { const z = RACE(0, t); return { pos: [-4.2, 1.4, z + 5], look: [1, 1.6, z - 2], fov: 50 }; } },
  { from: T.dan, what: "down the main street: the giant's head and shoulders walk past over the left shop-house roofs", cam: (t) => ({ pos: drift([4, 3, 0], [4, 3.2, -1], t, T.dan), look: [giantX(t) + 2, 12, -51], fov: 38 }) },
  { from: T.raksasa + 0.9, what: "high down the main street: both rows of roofs, the giant taller than all of them at the far end", cam: (t) => ({ pos: drift([0, 7, 2], [0, 7.4, 1], t, T.raksasa + 0.9), look: [giantX(t) * 0.8, 14, -51], fov: 46 }) },
  // the teasing
  { from: T.kalau, what: "front: the hero shrugs", cam: (t) => ({ pos: drift([4.6, 3.0, 11], [4.8, 3.0, 10.4], t, T.kalau), look: [6.6, 2.6, 6] }) },
  { from: T.aku0, what: "close: the flick at a passer-by", cam: () => ({ pos: add(HERO, [-1.8, 2.6, 4.4]), look: add(HERO, [0.2, 2.3, 0.4]), fov: 40 }) },
  { from: T.orang2, what: "from across the road, side-on: the hero on the right, the passer-by tripping on the left", cam: () => ({ pos: [-8, 3, 8.4], look: [7.4, 1.4, 8.4], fov: 50 }) },
  { from: T.udah, what: "the hero, flat: that's all", cam: () => ({ pos: add(HERO, [-2.6, 2.4, 3.2]), look: add(HERO, [0, 2.6, 0]), fov: 38 }) },
  { from: T.geng1, what: "across the street: Geng Kilat laugh and roll on the sidewalk", cam: (t) => ({ pos: drift([0.5, 2.6, 17], [0.2, 2.5, 16.2], t, T.geng1), look: [-7.4, 1.0, 10] }) },
  { from: T.kekuatan, what: "close: they get up, point at him and laugh", cam: () => ({ pos: [-3.0, 2.6, 13.2], look: [-7.4, 2.2, 10.4], fov: 46 }) },
  // the flick
  { from: T.pagi, what: "morning: the hero is cross, Jaka pushes his cart toward him", cam: (t) => ({ pos: drift([2.8, 3.2, 15], [3.2, 3.0, 14], t, T.pagi), look: [5.8, 2.4, 4] }) },
  { from: T.aku1, what: "close from behind his hand: the flick", cam: () => ({ pos: add(HERO, [-3.4, 2.8, 3.4]), look: add(HERO, [-1.0, 2.2, 0.2]), fov: 40 }) },
  { from: T.bang, what: "road level: Bang Jaka pushes, then trips", cam: (t) => { const z = jakaZ(Math.min(t, T.kes2)); return { pos: [8.2, 1.9, z + 0.6], look: [CART_X, 1.1, z + 0.8] }; } },
  { from: T.nabrak, what: "he slams into his cart, it tips over", cam: (t) => ({ pos: drift([-1.5, 3.4, 16.5], [-1.3, 3.5, 16], t, T.nabrak), look: [CART_X, 1.0, cartZ(999) - 1] }) },
  { from: T.cilok, what: "low angle: the cilok fly up out of the pot", cam: () => ({ pos: [0.6, 0.7, POT[2] + 6], look: [3.2, 11, POT[2] - 2], fov: 58 }) },
  // Asep
  { from: T.satu0, what: "the sky: Kang Asep flies, one cilok rises to him and hits his face", cam: (t) => ({ pos: drift([-6, 17, 16], [-5.6, 17.2, 15.5], t, T.satu0), look: asepAt(t).p }) },
  { from: T.kang1, what: "close: Asep spins out of control, a cilok on his face", cam: (t) => { const p = asepAt(t).p; return { pos: add(p, [-6, 2, 7]), look: p }; } },
  { from: T.dia0, what: "closer: he shouts, spinning", cam: (t) => { const p = asepAt(t).p; return { pos: add(p, [5, 1.5, 7]), look: p, fov: 44 }; } },
  { from: T.lalu0, what: "from the street: he falls onto the shop's roof and through it", cam: () => ({ pos: [-2.5, 5, 13], look: [13, 7, -0.4] }) },
  // the roof, Bewok
  { from: T.atapnya, what: "the roof caves in, the awning falls on Pak Bewok", cam: (t) => ({ pos: drift([3.4, 10, 9], [3.6, 9.6, 8.4], t, T.atapnya), look: [14, 5, -0.4] }) },
  { from: T.badannya, what: "close: the man of steel, the pieces bounce off him", cam: (t) => ({ pos: drift([5.8, 3.1, 2.2], [6.1, 3.0, 1.8], t, T.badannya), look: [9, 3.0, -0.4] }) },
  { from: T.tapi, what: "a roof beam swings onto Bewok, he bounces off", cam: () => ({ pos: [3.0, 2.6, 6.4], look: [9, 3, -0.4] }) },
  { from: T.kayak, what: "wide: he bounces off the road like a rubber ball and flies off over the town toward the water tower", cam: (t) => ({ pos: [-3, 5, 16], look: mix(BOUNCE, bewokAt(Math.min(t, GONE_AT - 0.05)) ?? GONE, ez((t - T.kayak) / 0.8)), fov: 52 }) },
  // the dominoes
  { from: T.di, what: "low on the plaza: a stray cilok rolls along", cam: (t) => { const x = rollX(t); return { pos: [x - 1.4, 0.8, DOM.z + 2.2], look: [x + 0.4, 0.3, DOM.z], fov: 46 }; } },
  { from: T.lomba, what: "the domino contest: the row from small to big, its sign", cam: (t) => ({ pos: drift([-24, 7, -43], [-24, 7.3, -42.4], t, T.lomba), look: [-24, 2, -58], fov: 56 }) },
  { from: T.kayak2, what: "close: the cilok rolls into the smallest one", cam: () => ({ pos: [DOM.x0 - 0.9, 0.9, DOM.z + 1.8], look: [DOM.x0 + 0.5, 0.2, DOM.z] }) },
  { from: T.yang, what: "low: the small ones topple the bigger ones", cam: () => ({ pos: [DOM.x0 + 0.4, 1.1, DOM.z + 4], look: [DOM.x0 + 3, 0.6, DOM.z], fov: 50 }) },
  { from: T.satu, what: "tracking along the falling row (1,5 kali)", cam: (t) => { const x = -30 + 6 * ez((t - T.satu) / (T.barisannya - T.satu)); return { pos: [x, 4, DOM.z + 13], look: [x + 0.5, 1.8, DOM.z], fov: 58 }; } },
  { from: T.barisannya, what: "the end of the row: the biggest ones come down", cam: () => ({ pos: [-6, 3, DOM.z + 14], look: [-20, 4, DOM.z], fov: 56 }) },
  // the tower, the flood, the slips
  { from: T.lalu1, what: "the water tower: Pak Bewok drops out of the sky into the tank", cam: (t) => ({ pos: drift([2, 8, -34], [2, 8.4, -34.5], t, T.lalu1), look: [17, 16, -61] }) },
  { from: T.menaranya, what: "wide: the tower leans, then falls", cam: (t) => ({ pos: drift([-22, 14, -14], [-22.5, 14.5, -15], t, T.menaranya, 2.5), look: [10, 8, -58] }) },
  { from: T.roboh, what: "low at the junction: the tank crashes down", cam: () => ({ pos: [-10, 2.5, -36], look: [SPLASH[0], 3, SPLASH[2]], fov: 56 }) },
  { from: T.banjir, what: "the street: the wave rushes at the camera, the town under water", cam: () => ({ pos: [1, 2.2, 12], look: [0, 2, -30] }) },
  { from: T.geng2, what: "tracking: Geng Kilat sprint through the water and slip", cam: (t) => { const z = gangZ(0, Math.min(t, slipAt(0))); return { pos: [-7.5, 2.4, z + 7], look: [1, 1.6, z] }; } },
  { from: T.meluncur, what: "front, low: they slide down to the end of the street", cam: () => ({ pos: [0.4, 1.2, gangZ(0, 999) + 6], look: [0.4, 0.8, gangZ(0, 999) - 6] }) },
  // the giant
  { from: T.terakhir, what: "low on the hero: the ground shakes, he looks up", cam: () => ({ pos: [4.6, 1.3, 10], look: [6.6, 3.8, 6] }) },
  { from: T.si + 0.4, what: "long lens from above the street: the giant walks in, head and shoulders over the rooftops", cam: (t) => ({ pos: [3, 14, 24], look: [giantX(t) + 4, 12, -51], fov: 32 }) },
  { from: T.dia1, what: "the giant stops, thumb up: leave it to me", cam: () => ({ pos: [giantX(T.dia1) + 26, 20, -30], look: [giantX(T.dia1), 17, -51], fov: 46 }) },
  { from: T.step1, what: "low: one big step into the water", cam: () => ({ pos: [giantX(T.step2) + 10, 2, -38], look: [giantX(T.step2), 4, -51], fov: 58 }) },
  { from: T.step2, what: "two steps: the water flies", cam: () => ({ pos: [giantX(T.step2) - 4, 3, -30], look: [giantX(T.step2) + 3, 3, -51], fov: 56 }) },
  { from: T.ikut, what: "his foot slips in the flooded junction", cam: () => ({ pos: [4, 16, -14], look: [-14, 8, -51], fov: 60 }) },
  { from: T.bum, what: "aerial: BOOM, the shockwave across the town in a mess", cam: (t) => ({ pos: drift([16, 46, -14], [16, 50, -10], t, T.bum, 1.6), look: [-6, 0, -51] }) },
  { from: T.satu2, what: "aerial over the junction: the town in a mess (the tower down, the flood, the giant flat, the domino row down)", cam: (t) => ({ pos: drift([-34, 34, -18], [-35, 35, -17], t, T.satu2), look: [-6, 0, -54], fov: 50 }) },
  // now
  { from: T.dan2, what: "the hero, smug, and everyone on the sidewalk staring at him", cam: () => ({ pos: [4.4, 2.6, 8.4], look: [8.0, 2.4, -4], fov: 54 }) },
  { from: T.sekarang, what: "later: he strolls up the sidewalk, smug", cam: (t) => { const z = strollZ(t); return { pos: [3.4, 3.4, z + 9], look: [7.4, 2.4, z] }; } },
  { from: T.satu3, what: "wide: the whole street holds on to the poles and trees", cam: (t) => ({ pos: drift([6.2, 4.6, 16], [6.2, 4.4, 15], t, T.satu3), look: [7.4, 2.2, -3] }) },
  { from: LOOP_AT, what: "the outro: the first shot again (the loop)", cam: (t) => wide(t - LOOP_AT) },
];
export const camAt = (t: number): Cam => { let i = 0; while (i < shots.length - 1 && t >= shots[i + 1].from) i++; return shots[i].cam(t); };
export const CUTS = shots.slice(1).map((s) => s.from);
