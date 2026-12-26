/* Di kota ini, bersin cuma boleh sekali setahun: the moments, the cloud, the people and the shot list, all pure (no React, no three.js), in world studs (a person 3.4 tall,
   a storey 6). Every time comes from words.json through `wn(word, about)` (B111, B165).
   The places: the car-free boulevard along z (x -8..8) with the clock tower at its far end (0, -63), the hero's home on its right side; the alley with tiled roofs (x 74..124);
   the wedding avenue (x 66); the gate of the next town (x -66); the sate grill on the boulevard's south part; the beach south of the city (z 160 and on), only after the sneeze. */
import WORDS from "./words.json";

export type V3 = [number, number, number];
type W = { w: string; a: number; b: number };
const X = WORDS as W[], key = (s: string) => s.toLowerCase().replace(/[^a-z-]/g, "");
const near = (tok: string, about: number) => { const m = X.filter((w) => key(w.w) === key(tok)); if (!m.length) throw new Error(`word ${tok} not in words.json`); return m.reduce((a, b) => (Math.abs(b.a - about) < Math.abs(a.a - about) ? b : a)); };
const wn = (tok: string, about: number) => near(tok, about).a, wnb = (tok: string, about: number) => near(tok, about).b;

export const T = {
  bersin: wn("bersin", 1.5), dan: wn("Dan", 4), belum: wn("belum", 4.6), lahir: wn("lahir", 6), hookEnd: wnb("lahir", 6.2),
  soalnya: wn("Soalnya", 7.4), pakrt: wn("Pak", 11), rtBersin: wn("bersin", 11.3), genteng: wn("genteng", 12.5), dia: wn("Dia", 14.4), empat: wn("empat", 15.2),
  orang: wn("Orang-orang", 17), penting: wn("penting", 18.6), tukang: wn("Tukang", 19.6), ngipas: wn("ngipas", 20.7), seribu: wn("seribu", 21.1), kakakku: wn("Kakakku", 22.3), ngeringin: wn("ngeringin", 23.3),
  ada: wn("Ada", 25.3), lepas: wn("kelepasan", 25.8), nikahan: wn("nikahan", 26.5), tamunya: wn("Tamunya", 27.4),
  makanya: wn("Makanya", 28.9), beli: wn("beli", 30.4), harus: wn("harus", 31.4), ktp: wn("KTP", 32.2),
  tiap: wn("Tiap", 33.6), ibu: wn("Ibu", 35.2), jepit: wn("jepit", 36.1), simpan: wn("Simpan", 37.4), gunanya: wnb("gunanya", 38.5), umurku: wn("Umurku", 39.7), jatahku: wn("Jatahku", 41), jatahEnd: wnb("belas", 42.3),
  anehnya: wn("Anehnya", 43.4), pas: wn("pas", 46), jangan: wn("Jangan", 47.1), janganEnd: wnb("ya", 47.8),
  masalah: wn("Masalahnya", 48.7), debu: wn("debu", 49.8), ngumpul: wn("Dia", 52.6), awan: wn("awan", 54.3), dan2: wn("Dan", 55.4), turun: wn("awannya", 56.5),
  jam9: wn("Jam", 57.2), puncak: wn("puncak", 58.7), jam10: wn("Jam", 59.9), lima: wn("lima", 60.8), jam11: wn("Jam", 61.5), orang2: wn("orang", 62.3), kasur: wn("kasur", 63.6),
  satu: wn("Satu-satunya", 64.6), tapi: wn("Tapi", 67.2), rt2: wn("Pak", 69.6), yang: wn("Yang", 71), puh: wn("Puh", 72),
  terus: wn("Terus", 72.8), nengok: wn("nengok", 73.8), aku: wn("aku", 74.2), ibu2: wn("Ibu", 74.9), sekarang: wn("Sekarang", 76.2), gunanya2: wnb("gunanya", 76.7), jepitnya: wn("Jepitnya", 77.9), dilepas: wn("dilepas", 78.3), semua: wn("Semua", 79.2), meluk: wn("meluk", 80.2),
  ha1: wn("Ha", 81.3), ha2: wn("Ha", 82.4), hilang: wn("Hilang", 83.2), gatalnya: wn("Gatalnya", 84), merica: wn("Merica", 85.4), bulu: wn("Bulu", 86.7), awannya: wn("Awannya", 88.4), nyentuh: wn("nyentuh", 89),
  terus2: wn("Terus", 90.5), senyum: wn("senyum", 91.4), bisik: wn("Dia", 92.2), jangan2: wn("Jangan", 93.7), jangan2End: wnb("ya", 94.2),
  ha: wn("Hatchi", 95.3), dua: wn("Dua", 97.4), semua2: wnb("semua", 99), bolong: wn("Awannya", 100), biru: wn("Birunya", 101.3),
  rumah: wn("Rumah-rumah", 103.3), cuma: wn("Cuma", 104.4), saking: wn("saking", 105.5), mundur: wn("kotanya", 106.9), di: wn("Di", 108.3), laut: wn("laut", 109.6), ibu3: wn("Ibu", 110.3), nah: wn("Nah", 111.5), pantaiEnd: wnb("pantai", 112.6),
  sekarang2: wn("Sekarang", 113.5), dipakai: wn("dipakai", 114.6), kubilang: wn("Kubilang", 115.9), simpan2: wn("Simpan", 116.6), gunanya3: wnb("gunanya", 117.6), dia2: wn("Dia", 118.7), terus3: wn("Terus", 119.8), ceplos: wn("keceplosan", 120.6), jangan3: wn("Jangan", 121.7), end: wnb("ya", 122.3),
};
/** the sneeze itself: the second syllable, "tchi" (the first is the breath in) */
export const TCHI = T.ha + 1.04;
export const LOOP_AT = T.end, TOTAL = LOOP_AT + 0.7;
/** the outro runs the 0.7 s before frame 0, so the last frame flows into the first (the loop) */
export const clock = (t: number) => (t >= LOOP_AT ? t - TOTAL : t);

const cl = (u: number) => Math.min(1, Math.max(0, u)), PI = Math.PI, E = PI / 2, N = PI;
export const ez = (u: number) => { const v = cl(u); return v * v * (3 - 2 * v); };
export const sg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const lerp = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];
/** a value through [time, value] marks, eased between them */
const track = (t: number, m: [number, number][]) => { if (t <= m[0][0]) return m[0][1]; for (let i = 1; i < m.length; i++) if (t < m[i][0]) return mix(m[i - 1][1], m[i][1], sg(t, m[i - 1][0], m[i][0])); return m[m.length - 1][1]; };

// ---------- the places ----------
export const PV = 0.16, SPOT: V3 = [0, PV, -14], TOWER: V3 = [0, PV, -63], HOME_Z = -12.6, BEACH_HOME: V3 = [0, PV, 150], GANG = { x0: 76, x1: 124, z: -21, half: 2.7, n: 6, w: 7.6 };
export const POSTS: V3[] = [-10.5, -16, -21.5, -27, -32.5].flatMap((z) => [-1, 1].map((s): V3 => [s * 4.9, PV, z]));
export const GRILL = { x: -5, z0: 11, z1: 31 }, LINES = [-51.6, -53.4, -55.2], WED: V3 = [66, PV, -31], GATE: V3 = [-66, PV, 12], BOOTH: V3 = [-10.1, PV, -25];
export const BUILD6: V3 = [15.8, PV, -21.4];                                 // the six-floor block whose floors go into the cloud

// ---------- the cloud: its underside, how much of it is there, the hole ----------
export const cloud = (t0: number) => {
  const t = clock(t0);
  return {
    on: t > T.debu - 0.2 && t < T.rumah, cover: sg(t, T.debu, T.awan + 0.2),
    y: t < TCHI ? track(t, [[T.turun - 0.1, 62], [T.turun + 0.75, 46], [T.puncak - 0.1, 44], [T.puncak + 0.45, 21.5], [T.jam10 + 0.3, 21], [T.lima + 0.25, 14.5], [T.jam11 + 0.2, 14], [T.orang2 + 0.4, 10.2], [T.puh, 9.4], [T.hilang, 7], [T.awannya, 5.2], [T.nyentuh + 0.1, 3.75], [T.ha, 3.85], [TCHI, 4.7]]) : track(t, [[TCHI, 4.7], [TCHI + 1.7, 36], [T.biru, 60]]),
    r: t < TCHI ? 0 : 300 * (1 - (1 - cl((t - TCHI) / 4.6)) ** 2.4),
  };
};
/** 0 a sunny day, 1 as dark as it gets */
export const dark = (t0: number) => { const c = cloud(t0); if (!c.on) return 0; return c.cover * mix(1, 0.42, cl((c.y - 5) / 50)) * (1 - cl(c.r / 170)); };
/** the sneezes that blow through the set: second, where, which way, reach (studs), seconds */
export type Gust = { at: number; p: V3; d: V3; len: number; dur: number; w: number };
export const GUSTS: Gust[] = [
  { at: T.bersin + 0.06, p: [-1.7, 2.5, -15.9], d: [0.9, 0.06, -0.42], len: 24, dur: 1.5, w: 1 },
  { at: T.rtBersin + 0.12, p: [80.8, 2.5, -21], d: [1, 0.05, 0], len: 48, dur: 1.5, w: 0.8 },
  { at: T.ngeringin + 0.05, p: [0, 3.0, -57.2], d: [0, 0.16, 1], len: 16, dur: 1.4, w: 0.9 },
  { at: T.nikahan + 0.04, p: [66.8, 2.4, -29.4], d: [0, 0.2, 1], len: 26, dur: 1.0, w: 1 },
];
/** the wind at a place: 0 calm, 1 a storm (cloth, flags, leaves, parasols read it) */
export const wind = (t0: number, where: "street" | "lines") => { const t = clock(t0), pulse = (a: number, l: number) => (t < a ? 0 : Math.min(1, (t - a) / 0.12) * (1 - sg(t, a + l * 0.55, a + l))); return where === "lines" ? Math.max(pulse(T.ngeringin + 0.1, 2.2), pulse(TCHI, 4.6)) : Math.max(pulse(T.bersin + 0.12, 2.2), pulse(TCHI, 4.8)); };
/** the breath in: everything loose leans to him */
export const suck = (t0: number) => { const t = clock(t0); return t < T.ha || t >= TCHI ? 0 : ez((t - T.ha) / 0.7); };
/** how far the city has slid (studs) at the end */
export const slide = (t0: number) => { const t = clock(t0); return 34 * sg(t, T.saking - 0.1, T.mundur + 0.95); };
export const beach = (t0: number) => clock(t0) >= T.di - 0.15;

// ---------- the people ----------
export type Who = "hero" | "ibu" | "adik" | "kakak" | "rt" | "bapak" | "sate" | "groom" | "bride" | "merica" | "beli" | "c0" | "c1" | "c2" | "c3" | "c4" | "c5" | "c6" | "c7" | "c8" | "c9" | "c10" | "c11";
export const CROWD: Who[] = ["c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "c11"];
export const PEOPLE: Who[] = ["ibu", "adik", "kakak", "rt", "bapak", "sate", "groom", "bride", "merica", "beli", ...CROWD];
/** `tilt` leans the whole body about its feet (head toward where it faces), `roll` turns it in the picture */
export type P = { p: V3; ry: number; visible: boolean; pose: string; face: string; dist?: number; k?: number; tilt?: number; roll?: number };
const HIDE: P = { p: [0, -90, 0], ry: 0, visible: false, pose: "stand", face: "smile" };
const at = (p: V3, ry: number, pose = "stand", face = "smile", o: Partial<P> = {}): P => ({ p, ry, visible: true, pose, face, ...o });
const go = (a: V3, c: V3, t: number, t0: number, t1: number, face = "smile", pose = "walk"): P => { const u = cl((t - t0) / (t1 - t0)); return { p: lerp(a, c, u), ry: Math.atan2(c[0] - a[0], c[2] - a[2]), visible: true, pose: u >= 1 ? "stand" : pose, face, dist: u * Math.hypot(c[0] - a[0], c[2] - a[2]) }; };
const talk = (t: number, a: number, z: number, open: string, shut: string) => (t >= a && t < z && Math.floor((t - a) * 9) % 3 !== 2 ? open : shut);
/** a passer-by up and down the boulevard, v studs a second */
/** one lane each, clear of the posts; two of them stand and chat */
const LANE = [-6.2, 3.6, -2.75, 6.2, -1.5, 2.4, -3.95, 7.5, 1.65, 8.9, -7.4, -8.3];
const stroll = (i: number, t: number): P => { if (i === 9 || i === 11) return at([LANE[i], PV, i === 9 ? -28.5 : -18.6], i === 9 ? -0.9 : 0.8, "stand", "happy"); const a = -36.5, b = -16.8, L = b - a, v = 1.9 + 0.12 * (i % 5), s = (((i * 8.3 + v * (t + 40)) % (2 * L)) + 2 * L) % (2 * L), f = s < L; return at([LANE[i], PV, f ? a + s : b - (s - L)], f ? 0 : N, "walk", i % 3 ? "smile" : "happy", { dist: 30 + v * (t + 40) }); };
/** the crowd under the cloud: rows behind the hero, facing the lens when they turn */
const ROWS: V3[] = [[-2.5, PV, -18.4], [2.6, PV, -18.7], [-4.0, PV, -20.9], [-1.4, PV, -20.7], [1.5, PV, -21.0], [4.1, PV, -20.8], [-4.9, PV, -23.6], [-2.6, PV, -23.4], [0.1, PV, -23.8], [2.7, PV, -23.5], [5.0, PV, -23.7], [-0.9, PV, -26.4]];
/** who holds which post, on which side: 0 behind it, 1 beside it */
const HOLD: Record<string, [number, 0 | 1]> = { c0: [2, 0], c1: [3, 0], c2: [2, 1], c3: [4, 1], c4: [5, 1], c5: [3, 1], c6: [4, 0], c7: [6, 0], c8: [7, 1], c9: [7, 0], c10: [5, 0], c11: [6, 1], rt: [0, 0], kakak: [1, 0], ibu: [1, 1] };
const hug = (w: Who): P => { const [i, s] = HOLD[w], q = POSTS[i], side = Math.sign(q[0]); return s === 0 ? at([q[0] - side * 0.12, PV, q[2] - 0.62], 0, "hug", "grimace") : at([q[0] - side * 0.66, PV, q[2] + 0.05], side * E, "hug", "shock", { k: side }); };
/** streaming from the post like a flag, away from the hero */
const flag = (w: Who, t: number, i: number): P => { const q = POSTS[HOLD[w][0]], dx = Math.sign(q[0]) * 0.55, dz = -0.84, l = Math.hypot(dx, dz), d = [dx / l, dz / l], fl = Math.sin(t * 17 + i * 2), up = 2.0 + 1.3 * HOLD[w][1] + 0.25 * fl; return at([q[0] + d[0] * 3.0, up + 0.35 * Math.sin(t * 11 + i), q[2] + d[1] * 3.0], Math.atan2(-d[0], -d[1]), "flag", i % 2 ? "teriak" : "shock", { tilt: 1.42 + 0.12 * fl, roll: 0.12 * Math.sin(t * 13 + i) }); };
/** wedding guests: they sit, then they leave through the air */
const SEATS: V3[] = [[63.6, PV, -23.4], [66.1, PV, -23.6], [68.6, PV, -23.3], [62.6, PV, -20.4], [65.0, PV, -20.2], [69.6, PV, -20.5]];
export const FLY = T.nikahan + 0.16;
const HANG: [V3, number, string, number, number][] = [[[-68.6, 3.2, 12.0], 0, "hang", 0, 0.05], [[-65.9, 3.2, 12.0], 0, "hang", 0, -0.06], [[-63.4, 3.2, 12.0], 0, "hang", 0, 0.08], [[-69.6, PV, 15.2], 0.4, "sitdazed", 0, 0], [[-66.2, PV, 15.8], -0.1, "sitdazed", 0, 0], [[-62.6, PV, 15.0], -0.5, "sitdazed", 0, 0]];
const PEGGED: Who[] = ["c0", "c1", "c3", "c5"];
export const pegged = (w: Who, t0: number) => { const t = clock(t0); return PEGGED.includes(w) && t >= T.orang - 0.2 && t < T.tukang - 0.1; };
/** the hero's peg: on his nose 1, in Ibu's hand 0 */
export const heroPeg = (t0: number) => { const t = clock(t0); return t < T.tiap - 0.2 ? 1 : t < T.dilepas ? sg(t, T.jepit - 0.25, T.jepit + 0.02) : 1 - sg(t, T.dilepas, T.dilepas + 0.16); };
export const adikPeg = (t0: number) => sg(clock(t0), T.dipakai - 0.1, T.dipakai + 0.12);
/** how red and restless a nose is, 0 to 1 */
export const itch = (w: Who, t0: number) => { const t = clock(t0); if (w === "adik") return sg(t, T.jangan3 + 0.05, T.jangan3 + 0.35); if (w !== "hero") return 0; return t < T.tiap ? 0.25 * sg(t, T.belum, T.lahir) : t < T.jepit ? sg(t, T.tiap, T.tiap + 0.5) : t < T.anehnya ? 0.2 : t < T.masalah - 0.1 ? 0.5 + 0.5 * sg(t, T.jangan, T.jangan + 0.4) : t < T.dilepas ? 0.1 : t < T.hilang ? 0.9 : t < T.jangan2 ? 0.05 : t < T.dua + 1.6 ? sg(t, T.jangan2 + 0.15, T.jangan2 + 0.7) : 0.15; };

const GX = GANG.x0 + 4.4, HF: V3 = [9.0, PV, -12.9], IF: V3 = [9.5, PV, -11.2], BH: V3 = [0.5, PV, 158.4], BA: V3 = [2.0, PV, 158.7];
export function placeOf(w: Who, t0: number): P {
  const t = clock(t0);
  if (w === "hero") {
    if (t < T.tiap - 0.15) return at(SPOT, 0, t < T.dan - 0.2 ? "calm" : "pegproud", t < T.dan - 0.2 ? "smile" : t < T.lahir - 0.2 ? "bangga" : "wink");
    if (t < T.anehnya - 0.1) { const itchy = t < T.jepit; return at(HF, t < T.umurku - 0.1 ? -1.1 : -1.45, itchy ? "tickle" : t < T.jepit + 0.5 ? "ouch" : t < T.umurku - 0.1 ? "calm" : "count", itchy ? "cemas" : t < T.jepit + 0.5 ? "shock" : t < T.umurku - 0.1 ? "tahan" : t < T.jatahku ? "smile" : "bangga", { k: sg(t, T.tiap, T.jepit) }); }
    if (t < T.masalah - 0.1) return at(HF, t < T.pas - 0.1 ? -1.5 : -1.15, "holdit", t < T.pas - 0.1 ? "cemas" : t < T.jangan + 0.2 ? "cemas" : "shock", { k: sg(t, T.jangan, T.jangan + 0.5) });
    if (t < T.satu - 0.1) return at(SPOT, N * 0.86, "lookup", "shock");
    if (t < T.aku - 0.2) return HIDE;                                                        // the lens is his eyes
    if (t < T.ibu2 - 0.1) return at(SPOT, 0, "me", "shock", { k: sg(t, T.aku - 0.1, T.aku + 0.15) });
    if (t < T.semua - 0.1) return at(SPOT, 0.28, t < T.dilepas ? "brave" : "ouch", t < T.jepitnya ? "cemas" : t < T.dilepas ? "cemas" : "shock");
    if (t < T.ha1 - 0.1) return at(SPOT, 0, "calm", "cemas");
    if (t < T.hilang - 0.05) return at(SPOT, 0, "windup", "ngangak", { k: Math.max(0.55 * sg(t, T.ha1, T.ha1 + 0.4), sg(t, T.ha2, T.ha2 + 0.45)) });
    if (t < T.merica - 0.1) return at(SPOT, 0, t < T.gatalnya - 0.1 ? "deflate" : "shrug", t < T.gatalnya - 0.1 ? "datar" : "cemas", { k: sg(t, T.hilang, T.hilang + 0.25) });
    if (t < T.awannya - 0.1) return at(SPOT, -0.25, "waiting", t < T.bulu - 0.1 ? (t < T.merica + 0.75 ? "cemas" : "datar") : t < T.bulu + 0.9 ? "cemas" : "datar");
    if (t < T.terus2 - 0.1) return at(SPOT, 0, "duck", "shock", { k: sg(t, T.nyentuh - 0.25, T.nyentuh + 0.15) });
    if (t < T.jangan2 + 0.25) return at(SPOT, 0.2, "calm", "cemas");
    if (t < T.ha - 0.05) return at(SPOT, 0.05, "holdit", t < T.jangan2End ? "cemas" : "shock", { k: sg(t, T.jangan2 + 0.2, T.jangan2 + 0.9) });
    if (t < TCHI - 0.04) return at(SPOT, 0, "windup", "teriak", { k: sg(t, T.ha, T.ha + 0.75) * 1.18 });
    if (t < T.semua2 + 0.1) return at(SPOT, 0, "sneeze", "teriak", { k: sg(t, TCHI - 0.04, TCHI + 0.1) });
    if (t < T.rumah - 0.1) return at(SPOT, 0, "lookup", t < T.biru ? "shock" : "laugh");
    if (t < T.di - 0.15) return at(SPOT, 0, "sniff", t < T.cuma ? "smile" : "confused");
    if (t < T.ibu3 - 0.1) return t < T.laut - 0.35 ? go([1.9, PV, 156.2], [1.6, PV, 160.2], t, T.di - 0.15, T.laut - 0.4, "smile") : at([1.6, PV, 160.2], mix(0, 2.5, sg(t, T.laut + 0.12, T.laut + 0.5)), "me", "shock", { k: sg(t, T.laut, T.laut + 0.3) });
    if (t < T.sekarang2 - 0.1) return at(BH, 0.45, "calm", t < T.nah ? "confused" : "tahan");
    if (t < T.dia2 - 0.1) return at(BH, 0.6, t < T.kubilang - 0.1 ? "clamp" : "advise", t < T.kubilang - 0.1 ? "smile" : talk(t, T.simpan2, T.gunanya3, "ngomong", "bangga"), { k: adikPeg(t) });
    if (t < T.jangan3 - 0.1) return at(BH, t < T.terus3 - 0.1 ? 0.6 : 0.35, t < T.terus3 - 0.1 ? "proud" : "scratch", t < T.terus3 - 0.1 ? "happy" : t < T.ceplos ? "smile" : "tahan");
    return at(BH, 0.5, "gag", t < T.jangan3 + 0.3 ? "ngomong" : "shock", { k: sg(t, T.jangan3 + 0.25, T.jangan3 + 0.42) });
  }
  if (w === "ibu") {
    if (t >= T.tiap - 0.15 && t < T.masalah - 0.1) {
      if (t < T.ibu + 0.02) return go([10.7, PV, -9.4], IF, t, T.tiap + 0.9, T.ibu, "shock", "run");
      return at(IF, -2.0, t < T.simpan - 0.15 ? "clamp" : t < T.anehnya ? "advise" : t < T.pas - 0.1 ? "calm" : "advise", t < T.simpan - 0.15 ? "tahan" : t < T.anehnya ? talk(t, T.simpan, T.gunanya, "ngomong", "smile") : talk(t, T.jangan, T.janganEnd, "ngomong", "smile"), { k: sg(t, T.jepit - 0.4, T.jepit) });
    }
    if (t >= T.ibu2 - 0.1 && t < T.semua - 0.05) return at([1.75, PV, -14.1], -0.55, t < T.sekarang - 0.1 || t >= T.jepitnya - 0.1 ? "clamp" : "advise", t < T.sekarang - 0.1 ? "tahan" : t < T.jepitnya - 0.1 ? talk(t, T.sekarang, T.gunanya2, "ngomong", "smile") : "tahan", { k: t < T.jepitnya - 0.1 ? 0.75 : 1 });
    if (t >= T.semua - 0.05 && t < T.ha1 - 0.1) { const h = hug(w); return t < T.meluk ? go([1.75, PV, -14.1], h.p, t, T.semua - 0.05, T.meluk, "shock", "run") : h; }
    if (t >= T.terus2 - 0.15 && t < T.ha - 0.05) return at([1.45, PV, -14.0], t < T.bisik - 0.05 ? -0.35 : -0.95, t < T.bisik - 0.05 ? "calm" : "whisper", t < T.bisik - 0.05 ? (t < T.senyum - 0.1 ? "tahan" : "happy") : talk(t, T.jangan2, T.jangan2End, "ngomong", "bangga"), { k: sg(t, T.bisik, T.bisik + 0.35) });
    if (t >= T.ibu3 - 0.3 && t < T.sekarang2 - 0.1) return at([2.6, PV, 158.5], -0.3, t < T.nah - 0.1 ? "nod" : "present", t < T.nah - 0.1 ? "smile" : talk(t, T.nah, T.pantaiEnd, "laugh", "happy"));
    if (t >= T.sekarang2 - 0.1) return at([-3.3, PV, 157.4], 0.25, "relax", "happy");
    if (t >= T.ha - 0.05 && t < T.rumah + 1.2) return crowdStorm(w, t, 13);
    return t >= T.ha1 - 0.1 && t < T.di - 0.2 ? hug(w) : HIDE;
  }
  if (w === "adik") return t >= T.sekarang2 - 0.1 ? at(BA, -0.45, t < T.dipakai ? "calm" : t < T.dipakai + 0.5 ? "ouch" : t >= T.dia2 - 0.05 && t < T.terus3 ? "nod" : t >= T.jangan3 + 0.1 ? "holdit" : "calm", t < T.dipakai ? "smile" : t < T.dipakai + 0.5 ? "shock" : t >= T.jangan3 + 0.12 ? "cemas" : "smile", { k: sg(t, T.jangan3 + 0.1, T.end) }) : HIDE;
  if (w === "kakak") {
    if (t >= T.kakakku - 0.2 && t < T.ada - 0.1) return at([0, PV, -57.3], 0, t < T.ngeringin - 0.02 ? "windup" : "sneeze", t < T.ngeringin - 0.02 ? "ngomong" : "teriak", { k: t < T.ngeringin - 0.02 ? sg(t, T.kakakku + 0.1, T.ngeringin - 0.1) : sg(t, T.ngeringin - 0.02, T.ngeringin + 0.1) });
    if (t >= T.bulu - 0.1 && t < T.awannya - 0.1) return at([-1.75, PV, -13.5], 0.95, "feather", t < T.bulu + 0.9 ? "bangga" : "confused");
    if (t >= T.satu - 0.1 && t < T.semua - 0.05) return at([-5.2, PV, -17.8], 0.5, "stand", "cemas");
  }
  if (w === "rt") {
    if (t >= T.soalnya - 0.2 && t < T.genteng - 0.05) { const a = T.rtBersin + 0.06; return at([GX, PV, GANG.z], E, t < a ? "windup" : "sneeze", t < T.pakrt - 0.1 ? "cemas" : t < a ? "ngomong" : "teriak", { k: t < a ? Math.max(0.35 * sg(t, T.soalnya + 0.6, T.pakrt - 0.6), sg(t, T.pakrt - 0.05, a - 0.05)) : sg(t, a, a + 0.12) }); }
    if (t >= T.genteng - 0.05 && t < T.dia - 0.1) return at([GX, PV, GANG.z], E, "deflate", "shock", { k: 1 });
    if (t >= T.dia - 0.1 && t < T.orang - 0.1) return at([96.2, PV, -21.3], -N + 1.15 + 1.2, "sorry", talk(t, T.dia, T.empat + 0.9, "cemas", "sad"), { k: sg(t, T.dia, T.dia + 0.4) });
    if (t >= T.satu - 0.1 && t < T.semua - 0.05) {
      if (t < T.tapi - 0.1) return at([0, PV, -17.2], 0, "explain", talk(t, T.satu, T.tapi - 0.4, "angry", "tahan"));
      if (t < T.rt2 - 0.1) return at([0, PV, -17.2], 0, "shrug", "sad");
      if (t < T.yang - 0.1) return at([0, PV, -17.2], 0, "sack", "ngangak", { k: sg(t, T.rt2, T.rt2 + 0.35) });
      if (t < T.terus - 0.1) return at([0, PV, -17.2], 0, t < T.puh ? "windup" : "puh", t < T.puh ? "tahan" : t < T.puh + 0.3 ? "ngomong" : "datar", { k: t < T.puh ? 1.1 * sg(t, T.yang, T.puh - 0.15) : sg(t, T.puh, T.puh + 0.1) });
      return at([0, PV, -17.2], t < T.nengok ? E : mix(E, 0, sg(t, T.nengok, T.nengok + 0.22)), "stand", t < T.nengok + 0.1 ? "sad" : "laugh");
    }
    if (t >= T.merica - 0.1 && t < T.bulu - 0.1) return at([-1.75, PV, -13.4], 0.95, "sprinkle", "tahan");
  }
  if (w === "bapak") {
    if (t < T.dan - 0.05) { const a = T.bersin + 0.02; return at([-2.6, PV, -15.5], 0.95, t < a ? "windup" : t < a + 1.3 ? "sneeze" : "stand", t < a ? (t < 0.5 ? "cemas" : "ngomong") : t < a + 1.3 ? "teriak" : "happy", { k: t < a ? 0.2 + 0.8 * sg(t, 0.55, a - 0.03) : sg(t, a, a + 0.1) }); }
    return HIDE;
  }
  if (w === "sate") return t >= T.penting && t < T.kakakku ? at([GRILL.x + 0.1, PV, GRILL.z0 - 1.5], 0, t < T.ngipas - 0.02 ? "windup" : t < T.seribu + 0.2 ? "sneeze" : "fan", t < T.ngipas - 0.02 ? "ngomong" : t < T.seribu + 0.2 ? "teriak" : "laugh", { k: t < T.ngipas - 0.02 ? sg(t, T.tukang, T.ngipas - 0.1) : sg(t, T.ngipas - 0.02, T.ngipas + 0.1) }) : HIDE;
  if (w === "groom" || w === "bride") {
    if (t < T.ada - 0.3 || t >= T.tamunya) return HIDE; const x = w === "groom" ? 66.9 : 65.0;
    return w === "bride" ? at([x, 1.0, WED[2] + 0.9], 0.15, t < T.nikahan ? "bouquet" : "ouch", t < T.lepas + 0.35 ? "happy" : "shock") : at([x, 1.0, WED[2] + 0.9], 0, t < T.nikahan ? "windup" : "sneeze", t < T.lepas ? "cemas" : t < T.nikahan ? "ngomong" : "teriak", { k: t < T.nikahan ? sg(t, T.lepas - 0.2, T.nikahan - 0.05) : sg(t, T.nikahan, T.nikahan + 0.1) });
  }
  if (w === "merica") return t >= T.makanya - 0.2 && t < T.tiap - 0.1 ? at([BOOTH[0] - 0.35, PV, BOOTH[2]], E - 0.2, t < T.beli ? "guard" : t < T.harus ? "weigh" : "inspect", t < T.beli ? "bangga" : t < T.harus ? "tahan" : "bangga") : HIDE;
  if (w === "beli") return t >= T.makanya - 0.2 && t < T.tiap - 0.1 ? at([BOOTH[0] + 3.0, PV, BOOTH[2] + 1.15], t < T.harus ? -E + 0.5 : -E + 0.8, t < T.harus ? "stand" : "showcard", t < T.harus ? "cemas" : "cemas", { k: sg(t, T.harus + 0.1, T.ktp) }) : HIDE;
  const i = CROWD.indexOf(w);
  // the crowd: strolling; skidding in the hook; the alley and the wedding; under the cloud; on the posts; streaming; dazed
  if (i >= 0 && t < T.dan - 0.2) { const hit = T.bersin + 0.16 + 0.03 * i; if (t < hit) return stroll(i, t); const s = stroll(i, hit), u = Math.min(1, (t - hit) / 1.5), right = s.p[0] > 0.5; if (!right) return at(s.p, 0.6, "alarm", "shock"); return at([s.p[0] + 1.3 * (1 - (1 - u) ** 2), PV, s.p[2] - 1.6 * (1 - (1 - u) ** 2)], -2.0, "brace", "teriak", { tilt: 0.42 * (1 - ez((u - 0.7) / 0.3)) }); }
  if (w === "c1" && t >= T.dia - 0.2 && t < T.orang - 0.1) return at([98.3, PV, -22.3], -N + 1.85 + 0.35 + 0.9, "cross", "angry");
  if (i >= 0 && i < SEATS.length && t >= T.ada - 0.3 && t < T.tamunya - 0.05) { const s = SEATS[i]; if (t < FLY) return at([s[0], PV, s[2]], N, "sit", "happy"); const u = t - FLY; return at([s[0] + (s[0] - 66) * 1.2 * u, PV + 0.6 + 13 * u - 5 * u * u, s[2] + 27 * u], N, "flail", "teriak", { tilt: -1.0 - 3.2 * u, roll: (i % 2 ? 1 : -1) * 1.6 * u }); }
  if (i >= 0 && i < HANG.length && t >= T.tamunya - 0.05 && t < T.makanya - 0.15) { const [p, ry, pose, , r] = HANG[i]; return at(p, ry, pose, i % 2 ? "datar" : "shock", { roll: r * Math.sin(t * 5 + i) }); }
  if (i === 0 && t >= T.orang2 - 0.4 && t < T.satu - 0.1) return { ...go([8.6, PV, -19.0], [1.6, PV, -11.6], t, T.orang2 - 0.6, T.satu + 0.4, "cemas"), pose: "carry" };
  if (i === 1 && t >= T.orang2 - 0.4 && t < T.satu - 0.1) return { ...go([10.9, PV, -21.3], [3.9, PV, -13.9], t, T.orang2 - 0.6, T.satu + 0.4, "grimace"), pose: "carry" };
  if (i >= 0 && t >= T.masalah - 0.1 && t < T.satu - 0.1) { const s = stroll(i, T.dan2 - 0.1), u = t < T.dan2 ? stroll(i, t) : null; if (u) return u; if (t >= T.jam11 - 0.1 && s.p[0] < 0) return { ...go(s.p, [s.p[0] * 0.8, PV, -9], t, T.jam11, T.satu + 1.5, "shock", "run") }; return at(s.p, N * (i % 2 ? 0.85 : 1.15), t < T.turun ? "lookup" : "cower", "shock", { k: sg(t, T.turun, T.turun + 0.4) }); }
  if (t >= T.satu - 0.1 && t < T.semua - 0.05 && i >= 0) { const back = [2.2, -1.9, 1.4, -2.6, 2.0, -1.2, 1.7, 2.4, -2.1, -1.5, -2.3, 2.6][i], u = sg(t, T.nengok + 0.02 * i, T.nengok + 0.24 + 0.02 * i), look = t < T.terus - 0.1; return at(ROWS[i], look ? 0.12 * Math.sin(i * 2) : back * (1 - u), t < T.tapi - 0.1 && t >= T.satu - 0.1 ? "stand" : t < T.rt2 - 0.1 ? "shrug" : u > 0.9 ? "hope" : "stand", t < T.tapi - 0.1 ? "cemas" : t < T.rt2 - 0.1 ? "sad" : u > 0.6 ? (i % 3 ? "laugh" : "shock") : i % 2 ? "cemas" : "sad"); }
  if (t >= T.semua - 0.05 && t < T.ha - 0.05 && w in HOLD) { const h = hug(w), a: V3 = i >= 0 ? ROWS[i] : w === "rt" ? [0, PV, -17.2] : [-5.2, PV, -17.8]; return t < T.meluk + 0.02 * i ? go(a, h.p, t, T.semua - 0.05, T.meluk + 0.02 * i, "shock", "run") : h; }
  if (t >= T.ha - 0.05 && t < T.di - 0.2 && w in HOLD) return crowdStorm(w, t, i >= 0 ? i : 12);
  if (i === 10 && t >= T.makanya - 0.2 && t < T.tiap) return HIDE;
  if (i >= 0 && t < T.masalah) return { ...stroll(i, t), face: pegged(w, t0) ? "bangga" : i % 3 ? "smile" : "happy" };
  return HIDE;
}
/** on the posts: hold, stream like flags, then slide down, dazed */
function crowdStorm(w: Who, t: number, i: number): P { const h = hug(w), a = TCHI + 0.05, z = T.biru + 0.2; if (t < a) return { ...h, pose: "hug", face: "shock" }; if (t < z) return flag(w, t, i); if (w === "ibu" || w === "kakak") return at([w === "ibu" ? 2.3 : -2.5, PV, -14.6], w === "ibu" ? -0.5 : 0.5, "dazed", w === "ibu" ? "happy" : "shock"); const in1 = HOLD[w][1]; return at([h.p[0] - Math.sign(h.p[0]) * (in1 ? 1.5 : 0.3), PV, h.p[2] + (in1 ? 1.0 : 0.1)], 0.4 * Math.sin(i * 3), "dazed", i % 2 ? "datar" : "shock"); }

// ---------- the shots: from, what, the lens [x, y, z], what it looks at, the lens angle; it eases from the first pair to the second ----------
export type Cam = { pos: V3; look: V3; fov: number };
type Pair = [V3, V3];
export type Shot = { from: number; what: string; r: number; cam: (t: number) => Cam };
const SH: [number, string, Pair, Pair?, number?, number?][] = [];
const shot = (from: number, what: string, a: Pair, c?: Pair, fov = 46, r = 26) => { SH.push([from, what, a, c, fov, r]); };
const UP: Pair = [[-1.6, 3.4, -7.0], [2.4, 17.5, -40]], hz = HF[2];
shot(-1, "the boulevard; a man sneezes and it is swept", [[0.9, 4.4, -2.4], [-0.7, 3.1, -24]], [[0.6, 4.0, -3.6], [-0.6, 2.9, -24]], 50, 40);
shot(T.dan - 0.12, "me, the peg on my nose", [[1.0, 2.9, -7.6], [0.05, 2.7, -14]], [[0.8, 2.8, -8.5], [0.05, 2.75, -14]], 46);
shot(T.belum + 0.55, "never, since I was born", [[-0.7, 2.7, -10.1], [0, 2.75, -14]], [[-0.55, 2.7, -10.7], [0, 2.8, -14]], 42);
shot(T.soalnya - 0.1, "the alley: Pak RT feels one coming", [[GX + 7.4, 3.2, -19.4], [GX, 2.7, -21.1]], [[GX + 6.0, 3.0, -19.8], [GX, 2.7, -21.1]], 46, 34);
shot(T.pakrt - 0.15, "he holds it, he cannot", [[GX + 4.6, 2.6, -20.2], [GX, 2.6, -21]], [[GX + 4.0, 2.6, -20.4], [GX + 0.2, 2.6, -21]], 46, 34);
shot(T.rtBersin + 0.55, "the tiles of one whole alley", [[72.5, 13.5, -20.2], [96, 5.0, -21]], [[71.0, 16.5, -20.2], [95, 7.0, -21]], 52, 60);
shot(T.dia - 0.1, "sorry", [[92.4, 3.1, -20.0], [97.2, 2.5, -21.9]], [[92.8, 3.0, -20.1], [97.2, 2.5, -21.9]], 46, 34);
shot(T.empat - 0.1, "forty houses on the list", [[91.6, 4.6, -20.6], [97.4, 1.5, -21.4]], [[86.0, 6.4, -20.8], [96.8, 1.4, -21.3]], 48, 40);
shot(T.orang - 0.15, "everybody saves theirs", [[2.6, 3.4, -5.4], [-0.4, 2.4, -18]], [[1.0, 3.2, -6.0], [0.2, 2.4, -18]], 48, 34);
shot(T.tukang - 0.12, "a thousand skewers", [[-0.6, 6.2, 34.4], [-4.6, 1.6, 18]], [[-1.4, 5.2, 33.0], [-4.7, 1.8, 17]], 50, 34);
shot(T.seribu - 0.05, "one sneeze fans them all", [[2.4, 5.4, 8.6], [-3.6, 2.2, 20]], [[2.8, 6.0, 9.6], [-3.4, 2.2, 23]], 50, 34);
shot(T.kakakku - 0.15, "my brother and the village's laundry", [[2.8, 4.4, -46.9], [0, 4.0, -58]], [[2.2, 4.2, -47.6], [0, 3.9, -58]], 52, 34);
shot(T.ngeringin + 0.75, "flat out", [[-6.6, 3.0, -46.8], [0.2, 5.0, -56]], [[-6.2, 2.9, -46.4], [0.2, 5.3, -56]], 54, 34);
shot(T.ada - 0.15, "a wedding", [[69.4, 5.0, -9.6], [66, 2.9, -28]], [[68.6, 4.4, -11.6], [66, 2.9, -29]], 48, 34);
shot(T.lepas + 0.15, "the groom, oh no", [[64.2, 3.7, -24.8], [66.5, 3.5, -30.4]], [[64.6, 3.6, -25.6], [66.6, 3.4, -30.4]], 44, 34);
shot(T.nikahan - 0.08, "the guests leave", [[61.4, 5.6, -8.0], [66.2, 4.2, -24]], [[61.4, 5.4, -8.0], [66.4, 8.2, -20]], 56, 40);
shot(T.tamunya - 0.12, "in the next town", [[-63.2, 3.4, 26.6], [-66, 5.4, 12]], [[-63.8, 3.2, 24.6], [-66, 5.2, 12]], 50, 34);
shot(T.makanya - 0.12, "the pepper counter", [[-1.2, 3.8, -26.2], [-9.0, 3.4, -24.7]], [[-1.8, 3.7, -26.0], [-9.0, 3.3, -24.7]], 48);
shot(T.beli - 0.1, "one grain, by weight", [[-6.2, 3.0, -26.9], [-9.4, 2.6, -24.8]], [[-6.6, 2.9, -26.7], [-9.4, 2.6, -24.8]], 44);
shot(T.harus - 0.05, "the identity card", [[-9.2, 3.1, -19.6], [-6.8, 2.8, -23.9]], [[-9.0, 3.0, -20.0], [-6.8, 2.85, -23.9]], 44);
shot(T.tiap - 0.15, "my nose itches", [[4.6, 2.9, hz + 0.9], [9, 2.6, hz + 0.25]], [[5.0, 2.85, hz + 0.8], [9, 2.65, hz + 0.25]], 44);
shot(T.ibu - 0.08, "mother and the peg", [[3.0, 3.0, -11.2], [9.3, 2.4, -12.0]], [[3.5, 2.9, -11.4], [9.3, 2.5, -12.0]], 44);
shot(T.jepit - 0.12, "clamped", [[5.6, 2.8, -12.0], [9.1, 2.7, -12.5]], [[5.9, 2.8, -12.1], [9.1, 2.7, -12.5]], 44);
shot(T.simpan - 0.15, "save it", [[4.4, 2.8, -13.6], [9.4, 2.5, -11.7]], [[4.7, 2.8, -13.4], [9.4, 2.55, -11.8]], 44);
shot(T.umurku - 0.12, "twelve years, twelve sneezes", [[4.2, 2.6, -13.4], [9.0, 2.7, hz]], [[4.6, 2.6, -13.3], [9.0, 2.75, hz]], 44);
shot(T.anehnya - 0.12, "the odd thing about my nose", [[5.6, 2.7, hz - 0.5], [9, 2.75, hz]], [[6.3, 2.7, hz - 0.35], [9, 2.72, hz]], 42);
shot(T.pas - 0.1, "she says: do not", [[3.8, 2.9, -11.6], [9.3, 2.5, -12.1]], [[4.4, 2.8, -11.8], [9.3, 2.55, -12.2]], 44);
shot(T.jangan + 0.62, "and it itches", [[5.6, 2.8, hz + 0.8], [9, 2.8, hz]], [[6.1, 2.8, hz + 0.6], [9, 2.85, hz]], 40);
shot(T.masalah - 0.12, "the dust of every sneeze goes up", [[34, 34, 44], [0, 14, -40]], [[24, 42, 40], [0, 28, -46]], 52, 90);
shot(T.ngumpul - 0.1, "it gathers over the city", [[-2.4, 3.2, -5.6], [1.0, 20, -40]], [[-2.4, 3.2, -6.8], [0.8, 23, -40]], 56, 40);
shot(T.dan2 - 0.1, "this morning it came down", [[2.8, 4.6, -5.4], [-0.4, 9.5, -28]], [[2.4, 4.0, -6.4], [-0.2, 9.0, -28]], 58, 40);
shot(T.jam9 + 0.55, "nine: the tower's top", UP, [[-1.5, 3.4, -7.3], [2.4, 17.6, -40]], 56, 40);
shot(T.jam10 - 0.05, "ten: the fifth floor", [[-3.0, 3.2, -8.6], [9.5, 14, -27]], [[-3.0, 3.2, -9.0], [9.5, 13, -27]], 58, 40);
shot(T.orang2 - 0.15, "eleven: down with the mattress", [[1.4, 3.4, -6.6], [7.0, 3.4, -18]], [[0.4, 3.0, -6.4], [6.0, 3.0, -17]], 50, 34);
shot(T.satu - 0.12, "blow it away with a sneeze", [[1.6, 2.9, -10.6], [0, 3.1, -18]], [[1.0, 2.8, -11.4], [0, 3.1, -18]], 48);
shot(T.tapi - 0.12, "nobody has one left", [[-2.4, 3.0, -11.6], [0.4, 2.3, -20.6]], [[2.0, 3.0, -11.6], [0.2, 2.3, -20.6]], 48);
shot(T.rt2 - 0.12, "a whole sack of pepper", [[1.8, 2.6, -12.0], [0, 2.1, -17.2]], [[1.4, 2.6, -12.4], [0, 2.1, -17.2]], 46);
shot(T.yang - 0.1, "here it comes", [[-0.7, 2.6, -13.0], [0, 2.7, -17.2]], [[-0.4, 2.6, -13.7], [0, 2.75, -17.2]], 44);
shot(T.terus - 0.12, "the whole city turns round", [[0.2, 3.2, -12.4], [0, 2.4, -21]], [[0.1, 3.1, -13.0], [0, 2.4, -21]], 52);
shot(T.aku - 0.06, "to me", [[0.4, 3.1, -7.2], [0, 2.5, -14]], [[0.2, 2.9, -9.4], [0, 2.65, -14]], 44);
shot(T.ibu2 - 0.12, "mother holds the peg", [[-0.6, 2.7, -8.9], [0.75, 2.5, -14]], [[-0.4, 2.7, -9.3], [0.75, 2.5, -14]], 44);
shot(T.sekarang - 0.1, "now", [[-0.9, 2.7, -10.6], [1.3, 2.6, -14.1]], [[-0.7, 2.7, -10.9], [1.3, 2.6, -14.1]], 44);
shot(T.jepitnya - 0.1, "the peg comes off", [[-1.0, 2.7, -11.1], [0.2, 2.65, -14]], [[-0.8, 2.7, -11.3], [0.2, 2.65, -14]], 42);
shot(T.semua - 0.1, "everybody takes a post", [[-0.8, 4.6, -4.2], [0, 2.6, -20]], [[0.8, 4.0, -4.6], [0, 2.6, -20]], 54, 34);
shot(T.ha1 - 0.12, "ha... ha...", [[0.7, 2.8, -8.8], [0, 2.6, -14]], [[0.2, 2.5, -11.0], [0, 2.7, -14]], 44);
shot(T.hilang - 0.08, "gone", [[-0.6, 2.7, -8.4], [0, 2.3, -14]], [[-0.6, 2.7, -8.2], [0, 2.3, -14]], 46);
shot(T.merica - 0.12, "pepper", [[0.9, 2.8, -9.2], [-0.7, 2.5, -13.9]], [[0.7, 2.8, -9.5], [-0.7, 2.5, -13.9]], 44);
shot(T.bulu - 0.1, "a feather", [[0.6, 2.6, -10.0], [-0.6, 2.6, -13.9]], [[0.4, 2.6, -10.3], [-0.6, 2.6, -13.9]], 44);
shot(T.awannya - 0.1, "the cloud is in my hair", [[-0.9, 1.7, -9.2], [0, 2.9, -14.4]], [[-0.6, 1.6, -10.2], [0, 2.95, -14.4]], 48);
shot(T.terus2 - 0.12, "mother smiles", [[0.2, 2.5, -9.6], [0.8, 2.5, -14]], [[0.6, 2.5, -10.6], [1.1, 2.6, -14]], 44);
shot(T.bisik - 0.1, "in my ear", [[-0.7, 2.5, -10.2], [0.7, 2.55, -14]], [[-0.5, 2.5, -10.9], [0.6, 2.6, -14]], 44);
shot(T.jangan2End + 0.12, "it wakes", [[0.35, 2.7, -10.5], [0, 2.75, -14]], [[0.2, 2.7, -11.3], [0, 2.85, -14]], 40);
shot(T.ha - 0.06, "the breath in", [[-0.9, 2.2, -8.8], [0, 2.5, -14]], [[-0.4, 2.1, -9.8], [0, 2.6, -14]], 48);
shot(TCHI - 0.03, "over the black cloud: it is punched open", [[24, 150, 92], [0, 24, -22]], [[14, 126, 82], [0, 12, -26]], 52, 110);
shot(T.dua + 0.7, "people stream from the posts", [[1.6, 4.4, -1.2], [0.1, 3.2, -18]], [[0.9, 4.0, -2.2], [0, 3.2, -18]], 56, 34);
shot(T.dua + 1.35, "two of them, like flags", [[-3.4, 3.2, -23.6], [5.6, 3.5, -22.9]], [[-2.8, 3.1, -23.8], [5.6, 3.6, -23.1]], 58, 34);
shot(T.semua2 + 0.12, "the hole", [[-1.8, 2.0, -9.4], [0.6, 8.6, -20]], [[-1.6, 1.9, -9.0], [0.8, 14, -24]], 58, 40);
shot(T.biru - 0.1, "blue to the edge of the city", [[-26, 30, 34], [0, 16, -50]], [[-10, 44, 44], [0, 20, -60]], 54, 90);
shot(T.rumah - 0.12, "the houses still stand", [[3.0, 5.4, -4.9], [0, 5.6, -26]], [[1.8, 4.6, -5.4], [0, 5.0, -26]], 52, 40);
shot(T.saking - 0.25, "but the city slides", [[26, 13, -204], [2, 6, -150]], [[24, 11, -200], [2, 5, -150]], 50, 90);
shot(T.di - 0.15, "in front of our door", [[-2.2, 4.3, 154.9], [2.4, 2.6, 163]], [[-2.0, 4.2, 155.3], [2.4, 2.7, 163.4]], 52, 40);
shot(T.ibu3 - 0.12, "mother nods", [[1.0, 3.2, 166.4], [1.5, 2.7, 158.4]], [[1.2, 3.0, 164.9], [1.6, 2.7, 158.4]], 44, 34);
shot(T.nah - 0.1, "near the beach", [[1.4, 2.8, 164.3], [2.3, 2.6, 158.4]], [[1.6, 2.8, 163.8], [2.3, 2.6, 158.4]], 44, 34);
shot(T.sekarang2 - 0.12, "my little brother", [[1.8, 2.7, 165.2], [1.1, 2.2, 158.4]], [[1.6, 2.6, 164.2], [1.2, 2.1, 158.5]], 44, 34);
shot(T.kubilang - 0.1, "save it", [[2.8, 2.7, 163.6], [0.9, 2.4, 158.5]], [[2.6, 2.7, 163.1], [0.9, 2.4, 158.5]], 44, 34);
shot(T.dia2 - 0.1, "he nods", [[0.6, 1.9, 163.0], [1.9, 1.75, 158.7]], [[0.8, 1.9, 162.6], [1.9, 1.75, 158.7]], 44, 34);
shot(T.terus3 - 0.12, "it slips out", [[1.6, 2.6, 163.2], [0.5, 2.6, 158.4]], [[1.3, 2.6, 162.3], [0.5, 2.7, 158.4]], 44, 34);
shot(T.jangan3 - 0.08, "do not sneeze", [[1.4, 2.4, 163.9], [1.2, 2.2, 158.5]], [[1.5, 2.3, 163.0], [1.4, 2.1, 158.5]], 44, 34);
/** the lens of the sliding city stays on the land, so the city moves away from it */
export const shots: Shot[] = SH.map(([from, what, a, c, fov, r], i) => ({ from, what, r: r!, cam: (t: number) => { const s = what === "but the city slides" ? slide(t) : 0, end = i + 1 < SH.length ? SH[i + 1][0] : LOOP_AT, u = cl((t - from) / (end - from)), e = 0.5 * u + 0.5 * ez(u); const p = lerp(a[0], (c ?? a)[0], e), l = lerp(a[1], (c ?? a)[1], e); return { pos: [p[0], p[1], p[2] - s], look: [l[0], l[1], l[2] - s], fov: fov! }; } }));
export const shotAt = (t0: number): Shot => { const t = clock(t0); let s = shots[0]; for (const x of shots) if (x.from <= t) s = x; return s; };
export const camAt = (t0: number): Cam => shotAt(t0).cam(clock(t0));
