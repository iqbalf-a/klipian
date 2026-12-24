/* Di kota ini, gedung pindah tempat tiap malam: the moments, the walking buildings, the people and the shot list, all pure (no React, no three.js),
   in world studs (a person 3.4 tall, a storey 6). Every time comes from words.json through `wn(word, about)` (B111, B165).
   Places, far apart in one world (only one is drawn at a time):
     kota    the hero's little house at 0,0 facing +z, its lamp post at its right front, the wide street along x at z 13..27, the cliff at x 100;
     empang  the pond the bank sat at; cukur: the two barber shops it squeezed between; sekolah: the school beside the graveyard; kelas; kamar.
   A building walks on two stubby concrete legs under its floor slab (the water tower on its own four): `bldAt` gives where it is, which way it faces, how far
   it has stood up and how far it has walked, so the feet are driven by distance and never slide. */
import WORDS from "./words.json";

export type V3 = [number, number, number];
type W = { w: string; a: number; b: number };
const X = WORDS as W[], key = (s: string) => s.toLowerCase().replace(/[^a-z-]/g, "");
const near = (tok: string, about: number) => { const m = X.filter((w) => key(w.w) === key(tok)); if (!m.length) throw new Error(`word ${tok} not in words.json`); return m.reduce((a, b) => (Math.abs(b.a - about) < Math.abs(a.a - about) ? b : a)); };
const wn = (tok: string, about: number) => near(tok, about).a, wnb = (tok: string, about: number) => near(tok, about).b;

export const T = {
  cuma0: wn("Cuma", 3.4), hookEnd: wnb("gerak", 4.9), tiap: wn("Tiap", 6.3), nyari: wn("nyari", 7.6), kemarin: wn("Kemarin", 9.3), hari: wn("Hari", 11.9), nyempil: wn("nyempil", 12.9), cukur: wn("cukur", 14.1), nasabah: wn("Nasabahnya", 15), botak: wn("botak", 16.1),
  sekolah: wn("Sekolahku", 17.8), kuburan: wn("kuburan", 19.6), sejak: wn("Sejak", 20.6), bolos: wn("bolos", 22.3), belakang: wn("belakang", 22.9),
  bang: wn("Bang", 24.7), peta: wn("peta", 26.6), mangkal: wn("Mangkalnya", 28.3), katanya: wn("Katanya", 30.3), bohong: wn("bohong", 32.5),
  tapi0: wn("Tapi", 33.7), rumahmu: wn("Rumahmu", 36.2), satu0: wn("Satu", 37.8), ndorong: wn("ndorong", 38.6),
  ibu: wn("Ibu", 40.1), lampu0: wn("Lampu", 41.8), kutanya: wn("Kutanya", 43.9), ibu2: wn("Ibu", 45.1), pokoknya: wn("Pokoknya", 45.6), kata: wn("Kata", 46.9),
  semalam: wn("Semalam", 48.9), matikan: wn("Kumatikan", 50.4), itu: wn("itu", 51.1), siapa: wn("Siapa", 51.9), malu: wn("malu", 53),
  diam: wn("Rumahku", 55.2), luar: wn("Tapi", 56.8), berhenti: wn("mendadak", 58.5), satu1: wn("Satu", 59.8), lupa: wn("lupa", 61.1),
  terus0: wn("Terus", 62.7), hotel: wn("Hotel", 64.6), bank: wn("Bank", 66), satu2: wn("Satu", 67.4), jurang0: wn("jurang", 69.9), semua: wn("Semua", 70.6),
  baru: wn("Baru", 73), sejauh: wn("Sejauh", 74.3), patokan: wn("patokan", 76.1), aku: wn("Aku", 78.8), cetek1: wn("Cetek", 80), nggak: wn("Nggak", 80.8), cetek2: wn("Cetek", 81.7), cetek3: wn("cetek", 81.95), bohlam: wn("Bohlamnya", 82.7),
  menara: wn("Menara", 84.2), di: wn("Di", 86.6), ketiduran: wn("ketiduran", 87.7), putar: wn("Kuputar", 89.5), kunci: wn("kuncinya", 89.8), lampunya: wn("Lampunya", 90.6), langit: wn("langit", 91.7), woi: wn("Woi", 92.5), woiEnd: wnb("sini", 93.8),
  kaki: wn("Satu", 95), dia: wn("Dia", 97.6), nengok: wn("Nengok", 98.7), terus1: wn("Terus", 99.7), lari: wn("lari", 101.5),
  pagi: wn("Paginya", 104.2), teman: wn("Teman", 107.6), tiga: wn("tiga", 108.7), nggak2: wn("Nggak", 110.5),
  besok: wn("Besoknya", 112.7), kasur: wn("Kasurku", 115.6), hilang: wn("Rumahku", 117.5), yang: wn("Yang", 118.9), kertas: wn("selembar", 121.4), tulisan: wn("Tulisannya", 122.8), gantian: wn("Gantian", 123.6), end: wnb("Gantian", 124.3),
};
export const LOOP_AT = T.end + 0.15, TOTAL = LOOP_AT + 0.7;
/** the outro runs the 0.7 s before frame 0, so the last frame flows into the first (the loop) */
export const clock = (t: number) => (t >= LOOP_AT ? t - TOTAL : t);

const cl = (u: number) => Math.min(1, Math.max(0, u));
export const ez = (u: number) => { const v = cl(u); return v * v * (3 - 2 * v); };
export const sg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const lerp = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];
const keys = (t: number, k: [number, number][]) => { for (let i = 1; i < k.length; i++) if (t < k[i][0]) return mix(k[i - 1][1], k[i][1], cl((t - k[i - 1][0]) / (k[i][0] - k[i - 1][0]))); return k.at(-1)![1]; };
const PI = Math.PI, E = PI / 2, N = PI, WE = -PI / 2;

// ---------- the places and the light ----------
export type Place = "kota" | "empang" | "cukur" | "sekolah" | "kelas" | "kamar";
export const AT: Record<Place, V3> = { kota: [0, 0, 0], empang: [-600, 0, 0], cukur: [-600, 0, 400], sekolah: [0, 0, -600], kelas: [600, 0, -600], kamar: [600, 0, 0] };
export const place = (t0: number): Place => { const t = clock(t0); return t < T.kemarin - 0.15 ? "kota" : t < T.hari - 0.15 ? "empang" : t < T.sekolah - 0.15 ? "cukur" : t < T.bang - 0.15 ? "sekolah" : t < T.tapi0 - 0.15 ? "kota" : t < T.ibu - 0.2 ? "kelas" : t < T.semua - 0.1 ? "kota" : t < T.baru - 0.15 ? "kamar" : "kota"; };
export type Mood = "day" | "night" | "dawn";
export const mood = (t0: number): Mood => { const t = clock(t0); return t < T.tiap - 0.35 ? "night" : t < T.ibu - 0.2 ? "day" : t < T.pagi - 0.15 ? "night" : t < T.besok - 0.15 ? "day" : "dawn"; };
const flash = (t: number) => t >= T.sejauh - 0.15 && t < T.aku - 0.15;                                          // the memory: every other night, with the lamp lit
/** the porch lamp, 0 to 1: the story's switch */
export const lamp = (t0: number) => { const t = clock(t0); return t < T.itu + 0.05 || flash(t) || t >= T.pagi - 0.15 ? 1 : 0; };
export const LAMP: V3 = [5.2, 0, 7.4], BULB: V3 = [4.3, 3.8, 7.4];
export const EDGE = 100, ROAD = 20;                                                                             // the cliff's edge (x), the middle of the street (z)

// ---------- the buildings ----------
export type Bld = { id: string; w: number; d: number; floors: number; seed: number; sign?: [string, string, string]; shop?: boolean; tint?: string };
export const BLDS: Bld[] = [
  { id: "hotel", w: 11.5, d: 9.5, floors: 5, seed: 7, sign: ["HOTEL", "#8e2a35", "#ffe9b8"], tint: "#d8b48c" },
  { id: "bank", w: 10.5, d: 8, floors: 2, seed: 6, sign: ["BANK", "#1f4f7a", "#ffffff"], shop: false, tint: "#d9e0e4" },
  { id: "sekolah", w: 13, d: 8, floors: 2, seed: 9, sign: ["SEKOLAH", "#a8402c", "#ffffff"], shop: false, tint: "#e6cf9a" },
  { id: "cukurA", w: 6.8, d: 7, floors: 1, seed: 4, sign: ["CUKUR", "#b9342e", "#ffffff"], tint: "#a9c7bb" },
  { id: "cukurB", w: 6.8, d: 7, floors: 1, seed: 1, sign: ["CUKUR", "#2f6f8f", "#ffffff"], tint: "#d9b48f" },
  { id: "b1", w: 11, d: 8.5, floors: 6, seed: 3 }, { id: "b2", w: 10.4, d: 8, floors: 3, seed: 4 }, { id: "b3", w: 10, d: 8, floors: 4, seed: 1 }, { id: "b4", w: 10.4, d: 8, floors: 3, seed: 12 },
  { id: "home", w: 10, d: 8, floors: 1, seed: 4, shop: false, tint: "#e8c27e" },
];
/** x, z, facing, how far it stands up (0 sits on the ground, 1 on its legs), distance walked, stride, lean; `twist` turns the tower's tank, `hang` lifts its front foot over the edge */
export type B = { x: number; z: number; ry: number; up: number; dist: number; run: number; roll: number; pitch: number; twist: number; hang: number; dangle: number };
const b = (x: number, z: number, ry: number, o: Partial<B> = {}): B => ({ x, z, ry, up: 0, dist: 0, run: 0, roll: 0, pitch: 0, twist: 0, hang: 0, dangle: 0, ...o });
const SLOT: Record<string, [number, number, number]> = {
  hotel: [-17, -3, 0], b4: [17.5, -3, 0], b2: [-25, -22, 0], b1: [-12, -23, 0], b3: [1, -22, 0], menara: [14, -23, 0], bank: [-15, 41, N], sekolah: [0, 41, N], cukurA: [12, 41, N], cukurB: [20, 41, N],
};
/** the leader's x along the street, by shot */
const lead = (t: number) => keys(t, [[T.terus0, -6], [T.semua, 38], [T.menara - 0.2, 70], [T.di, 80], [T.woiEnd, 92], [T.kaki + 0.3, 97.4], [T.kaki + 1, 97.6]]);
const LAG: Record<string, number> = { menara: 0, hotel: 17, bank: 32, b2: 47, sekolah: 63, b3: 79, b4: 94 };
const RING = ["menara", "b2", "bank", "b3", "hotel", "b1", "sekolah", "b4", "cukurA"];
export const FROZEN: Record<string, number> = { b2: 0, bank: 0.12, hotel: 0.2, menara: 0.28 };                    // each stops a moment after the last
export const TURN0 = T.terus1 + 0.2;
export function bldAt(id: string, t0: number): B | null {
  const t = clock(t0), p = place(t0), lagged = LAG[id];
  if (p === "empang") return id === "bank" ? b(0, -8.2, 0, { dangle: 1, roll: 0.012 * Math.sin(t * 2.2) }) : null;
  if (p === "cukur") {
    if (id === "bank") { const u = sg(t, T.hari, T.nyempil + 0.7), z = mix(-15, 0, u), wig = t < T.cukur ? Math.sin(t * 17) * sg(t, T.nyempil - 0.2, T.nyempil + 0.2) * (1 - sg(t, T.cukur - 0.2, T.cukur + 0.1)) : 0; return b(0.12 * wig, z, 0, { up: 1 - sg(t, T.cukur - 0.1, T.cukur + 0.35), dist: z, roll: 0.05 * wig }); }
    const s = id === "cukurA" ? -1 : id === "cukurB" ? 1 : 0; if (!s) return null;
    const push = sg(t, T.nyempil - 0.4, T.nyempil + 0.2); return b(s * mix(5.2, 9.05, push), 0.5, 0, { roll: -s * (0.075 * Math.sin(PI * push) + 0.025 * push) });
  }
  if (p === "sekolah") return id === "sekolah" ? b(0, 0, 0) : null;
  if (p !== "kota") return null;
  if (id === "home") {
    if (t < T.besok - 0.15) return b(0, 0, 0, { roll: t > T.siapa && t < T.diam ? 0.004 * Math.sin(t * 40) * (Math.floor(t * 3) % 2) : 0 });
    if (t < T.gantian - 0.1) return null;
    const d = 5.5 * (t - T.gantian); return b(30 + d, ROAD, E, { up: 1, dist: d, run: 0.35, roll: 0.05 * Math.sin(d * 1.6) });
  }
  // the opening night (it also runs before 0, for the loop)
  if (t < T.tiap - 0.35) {
    if (id === "bank") return b(-13 + 4.4 * t, 17, E, { up: 1, dist: 4.4 * t });
    if (id === "hotel") return b(-33 + 4.4 * t, 17.5, E, { up: 1, dist: 4.4 * t });
    if (id === "menara") return b(-20 + 4 * t, -17, E, { up: 1, dist: 4 * t });
    if (id === "b2") return b(-34 + 5 * t, -42, E, { up: 1, dist: 5 * t });
    if (id === "b1") return b(30 - 4 * t, -62, WE, { up: 1, dist: 4 * t });
    if (id === "b3") return b(-8, -84 + 5 * t, 0, { up: 1, dist: 5 * t });
    return null;
  }
  const slot = SLOT[id];
  if (t < T.ibu - 0.2) return b(...slot);
  if (t < T.luar - 0.1) return t < T.siapa - 0.1 || !(id === "b1" || id === "b3") ? (id === "b1" ? b(-40 + 3.6 * (t - T.ibu), -34, E, { up: 1, dist: 3.6 * (t - T.ibu) }) : id === "b3" ? b(40 - 3.2 * (t - T.ibu), -48, WE, { up: 1, dist: 3.2 * (t - T.ibu) }) : null) : b(id === "b1" ? -8 : 12, id === "b1" ? -34 : -48, id === "b1" ? E : WE, { up: 1, dist: 1 });
  // outside: all of them stop at once, then forget what they were doing
  if (t < T.terus0 - 0.1) {
    if (FROZEN[id] === undefined) return null;
    const stop = T.berhenti + 0.1 + FROZEN[id], d = 4 * (Math.min(t, stop) - 53), sway = 0.03 * Math.sin(Math.max(0, t - stop) * 18) * Math.exp(-Math.max(0, t - stop) * 4), look = sg(t, T.satu1, T.satu1 + 0.3), o = { up: 1, dist: d, pitch: sway };
    if (id === "b2") return b(-28 + d, 23, E + look * 0.5 * Math.sin((t - T.satu1) * 2.6), o);
    if (id === "hotel") return b(14 - d, 40, WE + look * 0.8 * Math.sin((t - T.satu1) * 2.2), o);
    if (id === "bank") return b(11, 64 - d, N + 2 * PI * sg(t, T.satu1 + 0.3, T.lupa + 0.4), o);
    return b(-50 + d, 24, E, { ...o, twist: look * 1.1 * Math.sin((t - T.satu1) * 3) });
  }
  // the memory: round the house every night, home by the lamp
  if (flash(t)) {
    if (t < T.patokan - 0.1) { const i = RING.indexOf(id); if (i < 0) return null; const k = i % 3, dir = k === 1 ? -1 : 1, r = [25, 42, 60][k], a = Math.floor(i / 3) * 2.094 + k + (t - T.sejauh) * dir * (30 / r); return b(Math.sin(a) * r, Math.cos(a) * r, a + dir * E, { up: 1, dist: Math.abs(a) * r }); }
    const u = sg(t, T.patokan - 0.4, T.patokan + 1.0), z = slot[1]; return b(slot[0], z > 0 ? z : mix(z - 14, z, u), slot[2], { up: 1 - sg(t, T.patokan + 0.9, T.patokan + 1.4), dist: u * 14 });
  }
  // one line to the cliff, and home again
  if (t < T.pagi - 0.15) {
    if (lagged === undefined) return null;
    const start = id === "hotel" ? T.hotel : id === "bank" ? T.bank : T.terus0, x = lead(Math.max(t, start)) - lagged, away = t < start ? 1 - sg(t, start - 0.5, start) : 0, i = Object.keys(LAG).indexOf(id);
    const teeter = id === "menara" ? sg(t, T.kaki, T.kaki + 0.4) * (1 - sg(t, TURN0, TURN0 + 0.4)) : 0, turn = sg(t, TURN0 + 0.05 * i, TURN0 + 1.1 + 0.05 * i), go = Math.max(0, t - (T.lari - 0.35)), run = Math.min(go, 0.6) ** 2 * 12.5 + Math.max(0, go - 0.6) * 15;
    if (t >= T.baru - 0.15 && t < T.kaki - 0.15 && x < 34) return null;                                       // the tail of the line is not at the house
    const wait = t < start ? 1 : 1 - sg(t, start, start + 1.4), side = id === "hotel" ? 17 : id === "bank" ? 33 : 0;
    return b(x - run, ROAD + side * wait, E + away * 1.3 * Math.sin(t * 2.4) - PI * turn, { up: 1, dist: x + run + 9 * turn - side * wait, run: cl(go / 0.6), pitch: 0.05 * teeter * Math.sin(t * 7) + 0.09 * cl(go / 0.6), twist: teeter * -2.9 * sg(t, T.nengok - 0.05, T.nengok + 0.35), hang: teeter });
  }
  if (t < T.besok - 0.15) { const i = RING.indexOf(id); if (i < 0) return null; const a = ((38 + i * 35.5) * PI) / 180, r = id === "hotel" ? 24.5 : 23; return b(Math.sin(a) * r, Math.cos(a) * r, a + PI, { roll: 0.004 * Math.sin(t * 2 + i) }); }
  return b(...slot);
}

// ---------- the people ----------
export type Who = "hero" | "ibu" | "nenek" | "jarot" | "w0" | "w1" | "w2" | "w3" | "w4" | "w5" | "bald0" | "bald1" | "bald2" | "barber0" | "barber1" | "pancing" | "c1" | "c2" | "c3" | "c4" | "c5" | "s1" | "s2";
export const PEOPLE: Who[] = ["ibu", "nenek", "jarot", "w0", "w1", "w2", "w3", "w4", "w5", "bald0", "bald1", "bald2", "barber0", "barber1", "pancing", "c1", "c2", "c3", "c4", "c5", "s1", "s2"];
export type P = { p: V3; ry: number; visible: boolean; pose: string; face: string; dist?: number; k?: number };
const HIDE: P = { p: [0, -90, 0], ry: 0, visible: false, pose: "stand", face: "smile" };
const at = (pl: Place, x: number, y: number, z: number, ry: number, pose = "stand", face = "smile", o: Partial<P> = {}): P => ({ p: [AT[pl][0] + x, y, AT[pl][2] + z], ry, visible: true, pose, face, ...o });
/** walks from a to b between two times; after it he stands (`then`) */
const go = (pl: Place, a: [number, number], c: [number, number], t: number, t0: number, t1: number, face = "smile", then?: P, pose = "walk"): P => {
  const u = cl((t - t0) / (t1 - t0)); if (u >= 1 && then) return then;
  return at(pl, mix(a[0], c[0], u), 0, mix(a[1], c[1], u), Math.atan2(c[0] - a[0], c[1] - a[1]), u >= 1 ? "stand" : pose, face, { dist: u * Math.hypot(c[0] - a[0], c[1] - a[1]) });
};
const talk = (t: number, a: number, z: number, open: string, shut: string) => (t >= a && t < z && Math.floor((t - a) * 9) % 3 !== 2 ? open : shut);
const DESK: [number, number][] = [[-3.4, 1.2], [3.4, 1.2], [-3.4, 5.2], [3.4, 5.2]];
export const BIKE: V3 = [11, 0, 12];
/** the bike's nose goes up, 0 to 1 */
export const lift = (t0: number) => { const t = clock(t0); return t < T.pagi - 0.15 ? sg(t, T.lampunya + 0.1, T.langit) : 0; };
export const beamOn = (t0: number) => { const t = clock(t0); return t >= T.kunci + 0.12 && t < T.pagi - 0.15; };

export function placeOf(w: Who, t0: number): P {
  const t = clock(t0), pl = place(t0);
  if (pl === "kota") {
    if (w === "jarot") {
      if (t >= T.bang - 0.15 && t < T.tapi0) return t < T.katanya ? at("kota", 7.4, 0, 10.2, 0.1, t < T.mangkal ? "map" : "wave", t < T.peta ? "confused" : t < T.mangkal ? "grimace" : "happy") : at("kota", 6.2, 0, 8.3, 0.25, "pat", t < T.bohong - 0.3 ? "smile" : "wink");
      if (t >= T.di - 0.2 && t < T.pagi - 0.15) return at("kota", BIKE[0], 0, BIKE[2], E, "bike", "sleepy");       // index.tsx seats him on the bike
      return HIDE;
    }
    if (w === "hero") {
      if (t < T.tiap - 0.35) return at("kota", -0.4, 0, 7.05, 0.15, "sit", t < T.cuma0 ? "smile" : "sad", { k: t < T.cuma0 ? 0 : 1 });
      if (t < T.kemarin) return HIDE;
      if (t < T.ibu) return at("kota", 2.6, 0, 9.4, 0.7, t < T.katanya ? "wave" : "stand", "happy");
      if (t < T.kata - 0.1) return at("kota", t < T.kutanya ? 1.0 : 1.5, 0, 8.6, 0.75, t < T.kutanya ? "lookup" : "shrug", t < T.kutanya ? "smile" : "confused");
      if (t < T.semalam - 0.1) return HIDE;
      if (t < T.matikan - 0.1) return at("kota", 3.4, 0, 9.6, 0.1, "sulk", "angry");
      if (t < T.siapa - 0.1) return at("kota", 4.65, 0, 9.15, N, "switch", "angry", { k: sg(t, T.matikan, T.itu - 0.05) });
      if (t < T.diam - 0.1) return t < T.malu + 0.5 ? at("kota", -4.1, 0, 5.3, N + 1.0, "knock", "confused") : at("kota", -4.1, 0, 5.05, WE, "ear", "confused");
      if (t < T.luar - 0.1) return at("kota", -1.8, 0, 8.8, 0.2, "cross", "angry");
      if (t < T.satu1 - 0.1) return at("kota", 2.6, 0, 11.4, 0.15, t < T.berhenti ? "stand" : "flinch", "shock");
      if (t < T.terus0 - 0.1) return at("kota", 1.6, 0, 11.2, 0.1, "stand", "confused");
      if (t < T.sejauh - 0.15 && t >= T.baru - 0.15) return at("kota", 2.2, 0, 9.4, 0.35, t < T.baru + 0.45 ? "stand" : "gasp", t < T.baru + 0.45 ? "confused" : "shock");
      if (flash(t) || t < T.baru) return HIDE;
      if (t < T.cetek1 - 0.12) return go("kota", [1.4, 17], [4.65, 9.15], t, T.aku - 0.2, T.cetek1 - 0.12, "shock", undefined, "run");
      if (t < T.menara - 0.1) return at("kota", 4.65, 0, 9.15, N, "switch", t < T.bohlam ? "grimace" : "shock", { k: 0.72 + 0.28 * [T.cetek1, T.cetek2, T.cetek3].reduce((m, c) => Math.max(m, 1 - Math.abs(t - c - 0.05) / 0.12), 0) });
      if (t < T.di - 0.1) return HIDE;
      if (t < T.putar - 0.1) return go("kota", [4.4, 7.6], [12.1, 10.35], t, T.di - 0.2, T.putar - 0.9, "shock", at("kota", 12.1, 0, 10.35, 0.1, t > T.putar - 0.6 ? "key" : "stand", t > T.putar - 0.6 ? "smile" : "shock"), "run");
      if (t < T.lampunya) return at("kota", 12.1, 0, 10.35, 0.1, "key", t < T.kunci + 0.1 ? "grimace" : "happy");
      if (t < T.woi - 0.1) return at("kota", mix(14.7, 14.2, lift(t)), 0, 12.4, WE + 0.5, "lift", "grimace", { k: lift(t) });
      if (t < T.kaki - 0.15) return at("kota", 15.6, 0, 10.2, E, "yell", talk(t, T.woi, T.woiEnd, "laugh", "shock"));
      if (t < T.pagi - 0.15) return HIDE;
      if (t < T.besok - 0.15) return at("kota", 1.3, 0, 8.6, t < T.nggak2 ? 0.1 : 0, t > T.nggak2 + 0.7 ? "take" : t > T.teman ? "gasp" : "wave", t < T.nggak2 ? "laugh" : "happy");
      const up = sg(t, T.besok + 0.9, T.besok + 1.7);
      if (t < T.hilang - 0.05) return at("kota", 0, 1.0 + 0.2 * up, 1.6, 0, "bed", t < T.besok + 0.8 ? "sleepy" : t < T.kasur ? "grimace" : "confused", { k: up });
      return at("kota", 0, 1.0, 1.4, t < T.yang ? 0.1 : 0.9, t < T.yang ? "gasp" : "stand", t < T.yang ? "shock" : "confused");
    }
    if (w === "ibu") return t >= T.ibu - 0.2 && t < T.kata - 0.1 ? at("kota", 3.05, 0.55, 7.1, t < T.kutanya ? 0.5 : -0.1, t < T.kutanya ? "wipe" : "finger", talk(t, T.pokoknya, T.pokoknya + 0.75, "laugh", t < T.ibu2 ? "smile" : "angry")) : HIDE;
    if (w === "nenek") return t >= T.kata - 0.1 && t < T.semalam - 0.1 ? at("kota", 4.0, 0, 8.6, 0.1, "finger", talk(t, T.kata, T.semalam - 0.5, "laugh", "angry")) : HIDE;
    if (t >= T.tiap - 0.35 && t < T.kemarin) {                                                                    // the morning: everybody looks for the office
      const a = T.tiap - 0.4, z = T.nyari - 0.1, zz = T.kemarin + 0.3;
      if (w === "w0") return t < z ? go("kota", [-6, 21], [-1.4, 17.6], t, a, z, "confused") : at("kota", -1.4, 0, 17.6, 0.2 + 1.0 * Math.sin((t - z) * 3.2), "search", "confused");
      if (w === "w1") return go("kota", [6, 12], [-9, 16], t, a, zz, "shock", undefined, "run");
      if (w === "w2") return t < T.nyari ? go("kota", [-9, 13.5], [-4.2, 13], t, a, T.nyari, "confused") : go("kota", [-4.2, 13], [-10, 11.5], t, T.nyari + 0.3, zz, "grimace");
      if (w === "w3") return go("kota", [9, 22], [3.5, 10.5], t, a, zz, "confused");
      if (w === "w4") return at("kota", 5.6, 0, 18.5, -0.5 + 0.9 * Math.sin(t * 1.7), "map", "confused");
      if (w === "w5") return go("kota", [-12, 9.6], [8, 10.4], t, a, zz, "smile");
    }
    if (t >= T.bang - 0.15 && t < T.tapi0) {
      if (w === "w1") return go("kota", [-22, 3.6], [-9, 3.6], t, T.bang - 1, T.tapi0, "smile"); if (w === "w5") return go("kota", [25, 3.8], [12.6, 3.8], t, T.bang - 2, T.tapi0 + 1, "happy");
    }
    if (t >= T.pagi - 0.15 && t < T.besok - 0.15 && /^c\d/.test(w)) {
      const i = +w[1] - 1, to: [number, number][] = [[1.3, 11.0], [-0.9, 12.2], [3.3, 12.7], [0.6, 14.2], [-2.6, 14.4]];
      return go("kota", [to[i][0] - 0.6, 24 + i * 1.6], to[i], t, T.pagi + 1.2 + i * 0.16, T.teman + 0.5 + i * 0.16, "happy", at("kota", to[i][0], 0, to[i][1], i ? N + (1.3 - to[i][0]) * 0.12 : N, "bulb", i ? "laugh" : t < T.nggak2 ? "happy" : "smile", { k: i ? 0 : sg(t, T.nggak2 + 0.2, T.nggak2 + 0.7) }), "carry");
    }
    return HIDE;
  }
  if (pl === "empang") {
    if (w === "w0") return go("empang", [9.5, 6], [6.6, -2.2], t, T.kemarin - 0.6, T.kemarin + 1.1, "smile", at("empang", 6.6, 0, -2.2, -1.15, "flinch", "shock"));
    if (w === "pancing") return at("empang", -7.0, 0, -3.0, 0.75, "fish", t > T.kemarin + 1.3 ? "wink" : "smile");
    if (w === "w5") return go("empang", [-14, -9.5], [-9, 7], t, T.kemarin - 1, T.hari + 2, "smile");
    return HIDE;
  }
  if (pl === "cukur") {
    if (w === "barber0") return at("cukur", t < T.nasabah ? -6.2 : -5.4, 0, 6.4, t < T.nasabah ? 0.5 : 0.9, t < T.nasabah ? (t > T.nyempil ? "flinch" : "stand") : "wave", t < T.nasabah ? (t > T.nyempil ? "shock" : "smile") : "laugh");
    if (w === "barber1") return at("cukur", t < T.nasabah ? 6.4 : 5.6, 0, 6.2, t < T.nasabah ? -0.5 : -0.9, t < T.nasabah ? (t > T.nyempil + 0.15 ? "flinch" : "stand") : "wave", t < T.nasabah ? (t > T.nyempil ? "shock" : "smile") : "laugh");
    const i = ["bald0", "bald1", "bald2"].indexOf(w);
    if (i >= 0 && t >= T.nasabah - 0.1) { const x = [0, -2.1, 2.2][i], z = [9.4, 7.9, 7.2][i]; return go("cukur", [x * 0.5, 4.7], [x, z], t, T.nasabah - 0.4 + i * 0.25, T.botak - 0.15 + i * 0.12, "smile", at("cukur", x, 0, z, -x * 0.08, "scalp", ["shock", "sad", "confused"][i])); }
    return HIDE;
  }
  if (pl === "sekolah") {
    const i = ["c1", "c2"].indexOf(w); if (i < 0) return HIDE;
    if (t < T.sejak - 0.15) return at("sekolah", -2.8 + i * 1.9, 0, 5.4, 0.2 - i * 0.4, "stand", "smile");
    const x = -2.7 + i * 1.9; if (t < T.belakang - 0.25) return at("sekolah", x, 0, 6.6, (i ? -1 : 1) * 0.35 * sg(t, T.bolos - 0.3, T.bolos), t < T.sejak + 0.9 ? "sneak" : "tremble", t < T.sejak + 0.9 ? "wink" : "shock");
    return go("sekolah", [x, 6.6], [-1.75, 4.6], t, T.belakang - 0.2, T.belakang + 0.55 + i * 0.2, "shock", HIDE, "run");
  }
  if (pl === "kelas") {
    const push = t >= T.satu0 - 0.1;
    if (w === "hero") return push ? at("kelas", 1.9, 0, 4.6, 0.1, "sulk", t < T.ndorong + 0.2 ? "smile" : "sad") : at("kelas", 0.4, 0, 3.4, 0.05, "desk", t < T.rumahmu ? "sad" : "sad");
    const i = ["c1", "c2", "c3", "c4", "c5"].indexOf(w); if (i < 0) return HIDE;
    if (push) return at("kelas", -5.4, 0, -4.4 + i * 1.75, WE, "push", ["laugh", "grimace", "laugh", "happy", "laugh"][i], { k: i });
    if (i === 0) return at("kelas", 3.3, 0, 4.9, -1.3, t < T.rumahmu ? "laughing" : "point", talk(t, T.rumahmu, T.satu0 - 0.3, "laugh", "wink"));
    const d = DESK[i - 1]; return at("kelas", d[0], 0, d[1] - 3.6, Math.atan2(0.4 - d[0], 3.4 - d[1] + 3.6), "laughing", "laugh");
  }
  if (pl === "kamar") return w === "s1" || w === "s2" ? at("kamar", w === "s1" ? -0.95 : 0.85, 1.6, -2.7, 0, "sleepbed", "sleepy") : HIDE;
  return HIDE;
}

// ---------- the shots: from, what, the lens [x, y, z], what it looks at, the lens angle; it eases from the first pair to the second ----------
export type Cam = { pos: V3; look: V3; fov: number };
type Pair = [V3, V3];
export type Shot = { from: number; what: string; r?: number; cam: (t: number) => Cam };
const SH: [number, string, Pair, Pair?, number?, number?][] = [];
const shot = (from: number, what: string, a: Pair, c?: Pair, fov = 46, r = 26) => { SH.push([from, what, a, c, fov, r]); };
const o = (pl: Place, p: V3): V3 => [AT[pl][0] + p[0], p[1], AT[pl][2] + p[2]], pr = (pl: Place, a: V3, l: V3): Pair => [o(pl, a), o(pl, l)];
shot(-1, "the city gets up at night, the little house stays", [[50, 3.2, 27], [-3, 9.4, 9]], [[45, 2.8, 25.5], [-1, 8.8, 9]], 54, 60);
shot(T.cuma0 - 0.12, "the hero on his step under the lamp", [[-3.4, 2.9, 17.6], [1.7, 1.9, 6.5]], [[-2.2, 2.5, 15.4], [1.5, 1.9, 6.5]], 50, 40);
shot(T.tiap - 0.35, "morning: everybody looks for the office", [[11, 14, 33], [-2, 1.5, 12]], [[8, 10, 30], [-2, 2, 13]], 48, 40);
shot(T.nyari - 0.1, "one of them turns round and round", [[1.8, 2.6, 24.2], [-1.4, 2.3, 17.6]], [[0.4, 2.4, 23], [-1.4, 2.4, 17.6]]);
shot(T.kemarin - 0.15, "the bank with its feet in the pond", pr("empang", [7, 6.5, 26], [0, 5, -6]), pr("empang", [5, 4.5, 21], [0.6, 4.4, -6]), 50, 34);
shot(T.kemarin + 1.5, "the customer finds it", pr("empang", [2.4, 2.2, 5.2], [6.4, 2.5, -3]), pr("empang", [2.6, 2.2, 4.8], [6.4, 2.6, -3]), 48, 34);
shot(T.hari - 0.15, "the bank squeezes in between two barbers", pr("cukur", [3, 7, 49], [0, 5.4, 0]), pr("cukur", [2, 5.6, 45], [0, 5.4, 0]), 50, 44);
shot(T.nasabah - 0.1, "the customers come out bald", pr("cukur", [1.2, 3.4, 19.5], [0, 2.3, 7.5]), pr("cukur", [0.5, 3.0, 18], [0, 2.3, 8]), 46, 34);
shot(T.sekolah - 0.15, "the school beside the graves", pr("sekolah", [9, 9, 30], [-1, 5.5, 4]), pr("sekolah", [6.5, 5.6, 27], [-1, 5, 4]), 48, 34);
shot(T.sejak - 0.15, "two boys sneak out of the back door", pr("sekolah", [0.2, 2.2, 15.4], [-1.75, 2.3, 6]), pr("sekolah", [-0.2, 2.2, 14.6], [-1.75, 2.3, 6]), 46, 34);
shot(T.bolos - 0.25, "what they see: graves", pr("sekolah", [-1.6, 4.6, 5.2], [0.6, 0.8, 17]), pr("sekolah", [-1.6, 4.4, 5.8], [0.6, 1, 17]), 50, 34);
shot(T.belakang - 0.25, "straight back in", pr("sekolah", [0.2, 2.6, 15], [-1.8, 2.3, 5.6]), pr("sekolah", [0.4, 2.7, 15.6], [-1.8, 2.3, 5.4]), 46, 34);
shot(T.bang - 0.15, "Bang Jarot and today's map", [[9.4, 2.9, 17.2], [7.4, 2.4, 10]], [[9.0, 2.8, 16], [7.4, 2.5, 10]], 46);
shot(T.mangkal - 0.1, "his place is always my porch", [[5.4, 5.4, 26], [5.0, 3.4, 6]], [[6, 3.9, 23], [5.2, 3.0, 7]], 46, 34);
shot(T.katanya - 0.12, "he pats the lamp post", [[2.4, 2.9, 15.6], [5.2, 2.9, 8]], [[3.0, 2.6, 14.3], [5.1, 2.9, 8]], 46);
shot(T.tapi0 - 0.15, "the class laughs", pr("kelas", [4.2, 4.4, 11.6], [-0.4, 1.9, 1]), pr("kelas", [3.4, 3.6, 10.4], [-0.2, 2, 1]), 54);
shot(T.rumahmu - 0.1, "rumahmu mogok, ya?", pr("kelas", [2.2, 2.9, 13.4], [1.75, 2.2, 4.3]), pr("kelas", [2.1, 2.8, 12.6], [1.75, 2.2, 4.3]), 50);
shot(T.satu0 - 0.1, "they push the wall", pr("kelas", [3.4, 3.6, 10.6], [-3.4, 2, -0.6]), pr("kelas", [4.2, 3, 11], [-1.9, 2.1, 0.4]), 52);
shot(T.ibu - 0.2, "mother wipes the lamp", [[1.4, 3.4, 17.4], [3.4, 2.9, 7.4]], [[2.2, 3.1, 15.4], [3.4, 3, 7.4]], 46);
shot(T.lampu0 - 0.1, "the lamp that may never go out", [[2.6, 3.4, 12], [3.8, 3.6, 7.2]], [[2.8, 3.4, 11.4], [3.8, 3.6, 7.2]], 46);
shot(T.kutanya - 0.1, "he asks why", [[5.6, 2.7, 13.6], [1.9, 2.6, 8.4]], [[5.2, 2.7, 13.2], [2.1, 2.6, 8.4]], 46);
shot(T.ibu2 - 0.1, "pokoknya jangan", [[2.0, 2.7, 12.2], [3.6, 3.1, 6.8]], [[2.2, 2.7, 11.8], [3.6, 3.1, 6.8]], 46);
shot(T.kata - 0.1, "grandmother said the same, same lamp", [[2.4, 3.0, 15.4], [4.2, 3, 7.6]], [[2.7, 2.9, 14.6], [4.2, 3, 7.6]], 46);
shot(T.semalam - 0.15, "last night he had had enough", [[2.4, 2.4, 14.6], [3.5, 2.6, 9.4]], [[2.8, 2.4, 13.9], [3.5, 2.7, 9.4]], 46);
shot(T.matikan - 0.1, "his hand on the switch", [[11.2, 2.9, 11.0], [5.0, 2.5, 8.6]], [[10.6, 2.9, 10.6], [5.0, 2.5, 8.6]], 46);
shot(T.siapa - 0.1, "he knocks: come on, walk", [[-10.6, 2.7, 8.6], [-3.9, 2.6, 5.0]], [[-9.8, 2.6, 8.0], [-3.9, 2.6, 5.0]], 46);
shot(T.diam - 0.1, "the house does not move", [[-1, 5.4, 24], [-0.5, 3.9, 4]], [[-1.2, 4.2, 20], [-0.8, 3.4, 5]], 46);
shot(T.luar - 0.1, "outside, every footstep stops", [[39, 4.6, 14], [-4, 8, 25]], [[36, 4.2, 13.4], [-4, 8, 25]], 52, 60);
shot(T.satu1 - 0.1, "a city that forgot what it was doing", [[-54, 28, 0], [0, 5, 30]], [[-49, 24, 2], [2, 6, 30]], 52, 60);
shot(T.terus0 - 0.1, "the water tower goes first", [[24, 3.2, 27], [-2, 11, 20]], [[27, 3.2, 27], [2, 10.5, 20]], 52, 44);
shot(T.hotel - 0.1, "the hotel follows", [[46, 4, 36], [4, 13.5, 20]], [[52, 4, 36], [10, 13.5, 20]], 52, 50);
shot(T.bank - 0.1, "the bank follows the hotel", [[-5, 4, 64], [-10, 10, 20]], [[-1, 4, 62], [-6, 10, 20]], 52, 50);
shot(T.satu2 - 0.1, "one straight line to the cliff", [[-86, 50, 58], [24, 0, 18]], [[-72, 56, 56], [44, -4, 18]], 52, 100);
shot(T.semua - 0.1, "everybody is asleep inside", pr("kamar", [1.0, 5.6, 8.4], [0, 2.3, -3]), pr("kamar", [0.6, 5.4, 6.6], [0, 2.3, -3]), 46);
shot(T.baru - 0.15, "he understands", [[4.4, 2.8, 14.4], [2.2, 2.8, 9.4]], [[3.6, 2.8, 12.8], [2.2, 2.9, 9.4]], 46);
shot(T.sejauh - 0.15, "however far they roam, the lamp is in the middle", [[2, 122, 52], [0, 0, 2]], [[4, 106, 44], [1, 0, 3]], 48, 90);
shot(T.patokan - 0.1, "home by the lamp", [[1, 2.4, 19.5], [4, 6.2, -4]], [[2.4, 2.4, 16.6], [4.2, 5.4, -4]], 52, 40);
shot(T.aku - 0.15, "he runs for the switch", [[9.6, 3, 23], [2.0, 2.2, 15]], [[10.6, 2.8, 14.4], [4.6, 2.3, 9]], 46);
shot(T.cetek1 - 0.12, "click, click, click", [[10.6, 2.9, 10.4], [5.0, 2.5, 8.6]], [[10.0, 2.9, 10.2], [5.0, 2.5, 8.6]], 46);
shot(T.bohlam - 0.1, "the bulb is broken", [[3.6, 3.5, 9.3], [4.3, 3.8, 7.4]], [[3.8, 3.55, 9.0], [4.3, 3.8, 7.4]], 40);
shot(T.menara - 0.1, "ten steps from the edge", [[127, 11, 41], [86, 8.5, 18.5]], [[123, 10, 39], [88, 8.5, 18.5]], 52, 60);
shot(T.di - 0.2, "Bang Jarot asleep on his bike", [[18.6, 3.8, 19.6], [10.2, 2.2, 10.6]], [[16.4, 3.0, 17.6], [11, 2.3, 11.6]], 46, 30);
shot(T.putar - 0.1, "the key", [[17.2, 3.0, 13.0], [12, 2.6, 11.2]], [[16.6, 2.9, 12.8], [12, 2.6, 11.2]], 46, 30);
shot(T.lampunya, "the headlight goes up to the sky", [[15.2, 3.0, 24], [12.4, 3.2, 12]], [[15.8, 2.6, 28], [13.6, 6.4, 12]], 50, 30);
shot(T.woi - 0.1, "woi! come home, over here!", [[21.6, 1.7, 13.4], [15.3, 3.6, 10.2]], [[21.0, 1.7, 13.2], [15.4, 3.6, 10.2]], 48, 30);
shot(T.kaki - 0.15, "one foot over the drop", [[116, 1.6, 32], [102.6, 3.6, 18.4]], [[115, 1.2, 30.6], [103.2, 3.4, 18]], 56, 50);
shot(T.dia - 0.1, "it stops, it looks round", [[126, 12, 38], [96, 11.4, 19]], [[123, 11.5, 36], [96, 12, 19]], 50, 60);
shot(T.terus1 - 0.1, "the whole city turns round", [[114, 42, 64], [56, 2, 19]], [[108, 37, 60], [48, 3, 19]], 52, 90);
shot(T.lari - 0.1, "running home like kids called to dinner", [[-64, 17, 54], [0, 5, 19]], [[-66, 13, 50], [-13, 6, 19]], 50, 80);
shot(T.pagi - 0.15, "the city sits close round the little house", [[8, 66, 56], [0, 3, 1]], [[5, 44, 48], [0, 3, 3]], 46, 60);
shot(T.teman - 0.1, "the class brings thirty bulbs", [[-9.4, 4.8, 8.6], [0.8, 1.9, 12]], [[-8.2, 3.8, 9.0], [0.8, 2.0, 11.8]], 56, 34);
shot(T.nggak2 - 0.1, "nobody says mogok any more", [[-6.8, 2.9, 10.6], [1.3, 2.3, 9.8]], [[-6.0, 2.8, 10.4], [1.3, 2.3, 9.8]], 48, 34);
shot(T.besok - 0.15, "he wakes up cold", [[2.6, 4.4, 7.6], [0, 1.9, 0.4]], [[2.2, 3.2, 7.2], [0, 2.3, 1]], 46, 34);
shot(T.kasur - 0.1, "his bed stands in an empty lot", [[4, 5.2, 13], [0.4, 2.4, 0]], [[7.4, 12.5, 26], [0.6, 2.2, -2]], 48, 44);
shot(T.hilang - 0.05, "the house is gone", [[1.6, 2.4, 8.6], [0, 3.4, 1.2]], [[1.3, 2.4, 7.8], [0, 3.5, 1.2]], 48, 34);
shot(T.yang - 0.1, "only the lamp was left", [[-1.6, 3.8, 17], [4.2, 2.8, 5]], [[1.4, 3.1, 14.4], [5.2, 2.7, 6.4]], 46, 34);
shot(T.kertas - 0.1, "and a note", [[4.6, 2.7, 11.4], [5.2, 2.6, 7.4]], [[5.0, 2.6, 9.9], [5.2, 2.55, 7.4]], 40);
shot(T.gantian - 0.1, "gantian", [[59, 2.8, 30], [26, 5.2, 16]], [[59.5, 2.6, 29.5], [28, 5.2, 16]], 48, 60);
export const shots: Shot[] = SH.map(([from, what, a, c, fov, r], i) => ({ from, what, r, cam: (t: number) => { const end = i + 1 < SH.length ? SH[i + 1][0] : LOOP_AT, u = cl((t - from) / (end - from)), e = 0.5 * u + 0.5 * ez(u); return { pos: lerp(a[0], (c ?? a)[0], e), look: lerp(a[1], (c ?? a)[1], e), fov: fov! }; } }));
export const shotAt = (t0: number): Shot => { const t = clock(t0); let s = shots[0]; for (const x of shots) if (x.from <= t) s = x; return s; };
export const camAt = (t0: number): Cam => shotAt(t0).cam(clock(t0));
