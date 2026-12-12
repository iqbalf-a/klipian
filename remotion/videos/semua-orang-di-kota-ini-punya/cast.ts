/* Semua orang di kota ini punya kekuatan super: the moments, the blocking and the shot list, all pure (no React, no three.js), in world studs (a person 3.4 tall,
   DESIGN.md section 14, B137). A made-up story with one true fact: in Blok Town everyone has a superpower; the hero's only power makes people trip. Geng Kilat
   charges down the main street as fast as a motorbike; his blazing aura gives out one small pebble; the leader's foot finds it and, running twice as fast,
   the three of them come down with four times the energy of motion (kinetic energy grows with the square of speed). Now they walk slowly past him.
   Blocking from above (x to the screen right when looking down the road, z toward the camera of the opening shot):
      the main street runs along z (x -5..5), sidewalks x 5..10 and -10..-5 (0.2 high), shop-houses beyond them; it meets the cross street at z -51;
      the market plaza and hall across it (z -56..-96); the hero stands on the right sidewalk at HERO; Mang Ocid's stall is on the left sidewalk at z -6;
      the pebble lands on the road at PEBBLE; the gang lands in the crater at CRATER.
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
  semua: wa("Semua"), superEnd: wb("super."), kekuatanku: wa("Kekuatanku"), kesandung: wa("kesandung."), hookEnd: wb("kesandung."),
  bang: wa("Bang"), terbang: wa("terbang"), pasar: wa("pasar."), mang: wa("Mang"), kompor: wa("kompor"), napas: wa("napas."),
  lalu: wa("Lalu"), geng: wa("Geng"), menyerbu: wa("menyerbu,"), secepat: wa("secepat"), motor: wa("motor,"), teriak: wa("teriak,"), minggir: wa("Minggir,"), shoutEnd: wb("Kesandung!"),
  auraku: wa("Auraku"), menyala: wa("menyala,"), keluar: wa("keluar"), cuma: wa("cuma", 1), satu: wa("satu"), kerikil: wa("kerikil"), kecil: wa("kecil."), kecilEnd: wb("kecil."),
  tapi: wa("Tapi"), lari: wa("lari"), dua: wa("dua"), cepat: wa("cepat,"), tenaga: wa("tenaga"), empat: wa("empat"), lipat: wb("lipat."),
  hehe: wa("Hehehe."), sekarang: wa("Sekarang,"), pelan: wa("pelan"), depanku: wa("depanku."),
};
export const LOOP_AT = wb("depanku.");          // the voice ends here; from here the picture is the first moment again (the loop, B12)
export const TOTAL = LOOP_AT + 0.7;             // the outro beat (story.json) is 0.7 s
export const HOLDS = [{ t: T.tapi, dur: 0.13 }, { t: T.tenaga, dur: 0.12 }];   // hit-stops: the picture freezes, the voice runs on
export const held = (t: number) => { for (const h of HOLDS) if (t >= h.t && t < h.t + h.dur) return h.t; return t; };

// ---------- the places ---------------------------------------------------------------------------------------------------------------
export const SW = 0.2;                                    // sidewalk height
export const HERO: V3 = [6.6, SW, 6];
export const STALL = { x: -7.0, z: -6 }, OCID: V3 = [-8.7, SW, -6], BURNER: V3 = [-6.6, 2.14, -6.05], MARKET_LAND: V3 = [-2, 0, -60];
export const PEBBLE: V3 = [0.6, 0.14, 8.6], CRATER: V3 = [0.8, 0, 28];
export const LANES = [0.6, -1.6, 2.6], LAG = [0, -2.4, -2.8];   // the gang: x per runner, how far behind the leader
export const RIDER_X = 4.1;

const lin = (keys: [number, number][], t: number) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { const [a, va] = keys[i], [b, vb] = keys[i + 1]; if (t <= b) return va + (vb - va) * (t - a) / (b - a); }
  return keys[keys.length - 1][1];
};
/** the leader's z on the road: out of the junction on "Geng", past the motorbike on "secepat motor", slowed to an anime crawl while the aura burns, full speed again onto the pebble on "Tapi" */
export const leaderZ = (t: number) => lin([[T.geng, -48], [T.secepat, -31], [T.teriak, -14], [T.auraku, -5], [T.kecilEnd, -2], [T.tapi, PEBBLE[2]]], t);
export const riderZ = (t: number) => -40 + 6 * (Math.min(t, T.motor + 1) - T.lalu);   // he brakes and stops once the gang has passed
/** the tumble: runner i trips a little after the leader, flies in slow motion and comes down in the crater on "tenaga" */
export const tripAt = (i: number) => T.tapi + i * 0.12;
export const LAND_AT = (i: number): V3 => [CRATER[0] + (i - 1) * 2.4 + LANES[i] * 0.2, 0.25, CRATER[2] + [0, -1.6, 1.4][i]];
export const flightAt = (i: number, t: number): { p: V3; u: number } => {
  const t0 = tripAt(i), u = Math.min(1, Math.max(0, (t - t0) / (T.tenaga - t0))), s: V3 = [LANES[i], 0, PEBBLE[2] + LAG[i] * 0.3], e = LAND_AT(i);
  return { p: [s[0] + (e[0] - s[0]) * u, 9.5 * Math.sin(Math.PI * u) ** 0.8 + 0.25 * u, s[2] + (e[2] - s[2]) * u], u };
};
/** "Sekarang": later, the three tiptoe past the hero in single file */
/** Bang Darma's flight: from behind the camera, low over the street, down onto the market plaza (just after "pasar") */
const bez = (a: V3, b: V3, c: V3, u: number): V3 => [0, 1, 2].map((k) => (1 - u) ** 2 * a[k] + 2 * u * (1 - u) * b[k] + u * u * c[k]) as V3;
export const darmaU = (t: number) => Math.min(1, Math.max(0, (t - T.bang) / (T.pasar + 0.3 - T.bang)));
export const darmaAt = (t: number): V3 => bez([3, 6.5, 24], [1, 8, -10], MARKET_LAND, 1 - (1 - darmaU(t)) ** 1.6);
export const sneakAt = (i: number, t: number): V3 => [3.4, 0, 1 - i * 3.6 + 1.3 * (t - T.sekarang)];

// ---------- the shots: each a camera at time t, cut hard on its word (anime cuts); close shots frame what the voice names (B86) ---------------------------------
export type Cam = { pos: V3; look: V3; fov?: number };
const ease = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const out = (u: number) => 1 - (1 - Math.min(1, Math.max(0, u))) ** 3;
const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const WIDE_A: Cam = { pos: [2.5, 15, 50], look: [1.5, 3.2, -2] }, WIDE_B: Cam = { pos: [2.5, 13, 44], look: [1.8, 3.0, -2] };
const wide = (t: number, t0: number): Cam => ({ pos: mix(WIDE_A.pos, WIDE_B.pos, ease((t - t0) / 3.6)), look: mix(WIDE_A.look, WIDE_B.look, ease((t - t0) / 3.6)) });
const heroFace: V3 = [HERO[0], 3.0, HERO[2]];
export const shots: { from: number; cam: (t: number) => Cam; what: string }[] = [
  { from: 0, what: "wide: the whole street of superpowers (the scale, B137 b)", cam: (t) => wide(t, 0) },
  { from: T.kekuatanku, what: "crash zoom on the hero", cam: (t) => { const u = out((t - T.kekuatanku) / 0.22); return { pos: mix([4, 8, 28], [1.4, 3.8, 19], u), look: mix([3, 3, 4], [7.0, 2.0, 7.8], u) }; } },
  { from: T.bang, what: "low angle: Bang Darma flies overhead", cam: (t) => ({ pos: [3.4, 1.2, 14], look: darmaAt(t) }) },
  { from: T.pasar, what: "the market: he lands", cam: (t) => ({ pos: mix([2, 7.5, -27], [1, 6.5, -32], ease((t - T.pasar) / 0.8)), look: [-2, 2.2, -62] }) },
  { from: T.mang, what: "Mang Ocid at his stall, the stove", cam: (t) => ({ pos: mix([0.8, 4.6, -8.8], [0.2, 4.4, -8.5], ease((t - T.mang) / (T.napas - T.mang))), look: [-7.8, 2.6, -6.1] }) },
  { from: T.lalu, what: "long lens down the street: dust at the junction, the gang bursts out", cam: () => ({ pos: [5.2, 3.6, 16], look: [0.5, 2.4, -42], fov: 26 }) },
  { from: T.secepat, what: "tracking beside the gang as they pass the motorbike", cam: (t) => { const z = leaderZ(t); return { pos: [-6.2, 2.6, z + 8.5], look: [1.6, 2.4, z - 1.5] }; } },
  { from: T.teriak, what: "head-on: the leader shouts Minggir", cam: (t) => { const z = leaderZ(t); return { pos: [1.2, 3.3, z + 6.5], look: [0.6, 2.9, z] }; } },
  { from: T.auraku, what: "low angle from the gang's side: the hero powers up", cam: (t) => ({ pos: mix([3.8, 0.8, -1.5], [4.6, 1.0, 0.6], ease((t - T.auraku) / (T.menyala - T.auraku))), look: [6.5, 3.6, 6] }) },
  { from: T.menyala, what: "wide: the aura to the sky, the gang frozen mid-stride", cam: (t) => ({ pos: mix([-4, 7, 26], [-4.5, 7.5, 28], ease((t - T.menyala) / 1.3)), look: [5, 7, 3] }) },
  { from: T.keluar, what: "his hand thrust out", cam: () => ({ pos: [1.5, 3.0, 0.5], look: [5.8, 2.6, 5.6] }) },
  { from: T.kerikil - 0.15, what: "top-down insert: one small pebble on the road", cam: () => ({ pos: [PEBBLE[0] + 0.3, 4.6, PEBBLE[2] + 0.9], look: [PEBBLE[0], 0, PEBBLE[2]] }) },
  { from: T.kecil, what: "road level behind the pebble: the gang charges at it", cam: () => ({ pos: [PEBBLE[0] + 0.3, 0.55, PEBBLE[2] + 3.2], look: [PEBBLE[0], 1.1, -4], fov: 50 }) },
  { from: T.tapi + 0.15, what: "side on, slow motion: the three tumble through the air", cam: (t) => { const z = 9 + 17 * ease((t - T.tapi) / (T.tenaga - T.tapi)); return { pos: [-6.8, 3.6, z + 7], look: [1, 5, z - 1], fov: 52 }; } },
  { from: T.tenaga, what: "aerial: the crash, the crater", cam: (t) => ({ pos: mix([2, 20, 46], [2, 23, 49], ease((t - T.tenaga) / 1.2)), look: [CRATER[0], 0, CRATER[2]] }) },
  { from: T.empat, what: "steep top-down on the three in the crater", cam: (t) => ({ pos: mix([1.4, 17, CRATER[2] + 3], [1.4, 15, CRATER[2] + 2.6], ease((t - T.empat) / 1.6)), look: [CRATER[0], 0, CRATER[2]] }) },
  { from: T.hehe, what: "the hero laughs", cam: () => ({ pos: [3.6, 3.2, 12.8], look: [6.5, 2.6, 6] }) },
  { from: T.sekarang, what: "later: the gang tiptoes past him", cam: (t) => ({ pos: mix([-7.5, 4.2, 14.5], [-6.8, 4.0, 13.6], ease((t - T.sekarang) / 2.9)), look: [6, 2.2, 4] }) },
  { from: LOOP_AT, what: "the outro: the first shot again (the loop)", cam: (t) => wide(t - LOOP_AT, 0) },
];
export const camAt = (t: number): Cam => { let i = 0; while (i < shots.length - 1 && t >= shots[i + 1].from) i++; return shots[i].cam(t); };
export const CUTS = shots.slice(1).map((s) => s.from);
export { heroFace };
