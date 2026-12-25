/* Di kota ini, lampu merah menghentikan semuanya: the moments, the world's clock, the people and the shot list, all pure (no React, no three.js), in world studs
   (a person 3.4 tall, a storey 6). Every time comes from words.json through `wn(word, about)` (B111, B165).
   One place: a crossing at 0,0 of a city grid. The street along x is at z -8..8; the traffic light stands on the north-east corner; the hero waits behind the white line on
   the south pavement, across the zebra from his home. `tau(t)` is the world's clock: it is 0 while the light is red, so everything but the hero is a function of it and stops. */
import WORDS from "./words.json";

export type V3 = [number, number, number];
type W = { w: string; a: number; b: number };
const X = WORDS as W[], key = (s: string) => s.toLowerCase().replace(/[^a-z-]/g, "");
const near = (tok: string, about: number) => { const m = X.filter((w) => key(w.w) === key(tok)); if (!m.length) throw new Error(`word ${tok} not in words.json`); return m.reduce((a, b) => (Math.abs(b.a - about) < Math.abs(a.a - about) ? b : a)); };
const wn = (tok: string, about: number) => near(tok, about).a, wnb = (tok: string, about: number) => near(tok, about).b;

export const T = {
  merah: wn("merah", 1.8), berhenti0: wn("berhenti", 3.5), cuma: wn("Cuma", 4.3), hookEnd: wnb("gerak", 5.5),
  bukan: wn("Bukan", 6.3), burung: wn("Burung", 7.8), air: wn("Air", 9.5), kaca: wn("kaca", 10.7), abang: wn("Abang", 11.5), ciloknya: wn("ciloknya", 13.7),
  orang: wn("Orang-orang", 15.6), yang1: wn("Yang", 17.3), berdoa: wn("berdoa", 18.9), cepat: wn("cepat", 19.9), yang2: wn("Yang", 20.7), juga: wn("juga", 22), maling: wn("Maling", 22.9), kemarin: wn("Kemarin", 24.4), manjat: wn("manjat", 26.1), polisi1: wn("polisi", 27),
  dari: wn("Aku", 28.1), jadi1: wn("Jadi", 30), keliling: wn("keliling", 32.4), wasis: wn("Pak", 34), geser: wn("kugeser", 35.5), ada: wn("Ada", 36.8), tangkap: wn("kutangkap", 37.9), tali: wn("Tali", 39), ikat: wn("kuikat", 40.3),
  kalau: wn("Kalau", 41.3), berdiri: wn("berdiri", 43.5), putih: wn("putih", 44.4), lampunya1: wn("lampunya", 45.9), hijau1: wn("hijau", 46.4), teras1: wn("Dari", 47.4), melambai: wn("melambai", 48.6), pulang: wn("Pulang", 49.6),
  tapi: wn("Tapi", 50.9), wasis2: wn("Pak", 52.7), nuduh: wn("nuduh", 53.5), nyolong: wn("nyolong", 53.9),
  jadi: wn("Jadi", 55.6), pas: wn("pas", 57.5), merah2: wn("merah", 58.1), aku2: wn("aku", 58.7), makan: wn("Kumakan", 60), melayang: wn("melayang", 60.9), pakai: wn("Kupakai", 61.8), topi: wn("topi", 62.4), joget: wn("Aku", 63.5),
  satujam: wn("Satu", 65.9), duajam: wn("Dua", 67), masih: wn("Lampunya", 68.1), matahari: wn("Mataharinya", 69.8), pencet: wn("Kupencet", 73), tiup: wn("Kutiup", 74.5), bujuk: wn("Kubujuk", 75.5), tetap: wn("Tetap", 76.7),
  lari: wn("Aku", 78.4), ibu: wn("Ibu", 80.2), tangannya: wn("tangannya", 81.4), bilang: wn("Kubilang", 83.3), bu: wn("Bu", 84), nggak: wn("Ibu", 86),
  baru: wn("Baru", 87.5), sepi: wn("sepi", 89.9), aku3: wn("Aku", 91.2), paku2: wn("Paku", 93.1), topi2: wn("Topi", 94.7), cilok2: wn("Ciloknya", 96.1), tahu: wn("tahu", 98.2),
  terus: wn("Terus", 99.1), kayak: wn("kayak", 101.5), masih2: wn("Masih", 102.9), nunduk: wn("Aku", 104.3), jempol: wn("Jempol", 106), garis: wn("garis", 107),
  tarik: wn("Kutarik", 108.2), diam: wn("Aku", 109.6), benar: wn("Benar-benar", 110.9), klik: wn("Klik", 112.7), hijau2: wn("Hijau", 113.6),
  ternyata: wn("Ternyata", 114.8), nunggu: wn("Dia", 116.8), dan: wn("Dan", 118.5), cuma2: wn("cuma", 120.7),
  satukota: wn("Satu", 121.7), wasis3: wn("Pak", 123.8), terus2: wn("terus", 125.5), oh: wn("Oh", 126.9), teras2: wn("Dari", 129.2), kok: wn("Kok", 131.3), besok: wn("Besoknya", 133.4), tapi2: wn("Tapi", 137), ungu: wn("ungu", 138), satu3: wn("Satu", 138.8), joget2: wn("joget", 140.2), cuma3: wn("Cuma", 141.2), end: wnb("gerak", 142.9),
};
export const LOOP_AT = T.end, TOTAL = LOOP_AT + 0.7;
/** the outro runs the 0.7 s before frame 0, so the last frame flows into the first (the loop) */
export const clock = (t: number) => (t >= LOOP_AT ? t - TOTAL : t);

const cl = (u: number) => Math.min(1, Math.max(0, u)), PI = Math.PI, E = PI / 2, N = PI, WE = -PI / 2;
export const ez = (u: number) => { const v = cl(u); return v * v * (3 - 2 * v); };
export const sg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const lerp = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];

// ---------- the light and the world's clock ----------
export const RED = [T.merah + 0.3, T.juga + 0.25, T.merah2 + 0.25] as const, GREEN = [T.hijau1 + 0.1, T.klik + 0.05] as const, UNGU = T.tapi2 + 0.55;
const SORE = T.jadi - 0.15, PAGI = T.besok - 0.15, ORANG = T.orang - 0.15;
export const ORANG_AT = ORANG;
/** the city starts again a breath after the light: the held breath before "Ternyata" */
export const HIDUP = T.ternyata;
export type Lamp = "green" | "red" | "purple";
export const lampAt = (t0: number): Lamp => { const t = clock(t0); return t < RED[0] ? "green" : t < ORANG ? "red" : t < RED[1] ? "green" : t < GREEN[0] ? "red" : t < RED[2] ? "green" : t < GREEN[1] ? "red" : t < UNGU ? "green" : "purple"; };
/** the world's clock: seconds to (negative) or from (positive) the moment it stands still; 0 all through a red light */
export const tau = (t0: number): number => {
  const t = clock(t0);
  if (t < RED[0]) return t - RED[0]; if (t < ORANG) return 0; if (t < RED[1]) return t - RED[1]; if (t < GREEN[0]) return 0; if (t < SORE) return t - GREEN[0];
  if (t < RED[2]) return t - RED[2]; if (t < HIDUP) return 0; if (t < PAGI) return t - HIDUP; if (t < UNGU) return t - UNGU; return 0;
};
export const dancing = (t0: number) => { const t = clock(t0); return t >= UNGU ? t - UNGU : -1; };
export const BEAT = 60 / 126;
export type Mood = "day" | "sore";
export const mood = (t0: number): Mood => { const t = clock(t0); return t >= SORE && t < PAGI ? "sore" : "day"; };

// ---------- the places ----------
export const PV = 0.16, RD = 0.02, DECK = 0.62;
export const POLE: V3 = [8.9, PV, -9], SPOT: V3 = [10.4, PV, 9.62], LINE = 8.92, HOME: V3 = [17, PV, -17.6], CART: V3 = [28.5, PV, -9.9], TAP: V3 = [23.2, PV, -11.7], NAIL: V3 = [34.4, PV, -9.75], PLATE: V3 = [39.6, 3.35, -9.7], FENCE = -11.7, BIRD: V3 = [12.0, 3.05, -5.6], SUN: V3 = [-300, 46, -6];
export const CARS = { gap: 24, speed: 12, n: 12 };
/** a car's x in its lane; both lanes stand 18 and -6 at every red, so the zebra and the middle of the crossing are free */
export const carX = (i: number, dir: 1 | -1, t0: number) => { const L = CARS.gap * CARS.n, x = 18 - (dir < 0 ? 0.8 : 0) + i * CARS.gap + dir * CARS.speed * tau(t0) + L * 40 + L / 2; return (x % L) - L / 2; };

/** a close shot from the street: a car on the line from the lens to its subject is left out, before it reaches the frame */
export const carHidden = (x: number, z: number, t0: number) => { const s = shotAt(t0); if (s.r !== 26) return false; const c = s.cam(clock(t0)); for (let u = 0; u <= 1; u += 0.1) { const p = lerp(c.pos, c.look, u); if (Math.abs(p[0] - x) < 6.6 && Math.abs(p[2] - z) < 2.5) return true; } return false; };

// ---------- the people ----------
export type Who = "hero" | "ibu" | "wasis" | "abang" | "beli" | "pelayan" | "suami" | "istri" | "maling" | "pol0" | "pol1" | "pol2" | "k0" | "k1" | "k2" | "k3" | "k4" | "o0" | "o1" | "o2" | "o3";
export const PEOPLE: Who[] = ["ibu", "wasis", "abang", "beli", "pelayan", "suami", "istri", "maling", "pol0", "pol1", "pol2", "k0", "k1", "k2", "k3", "k4", "o0", "o1", "o2", "o3"];
export const KIDS: Who[] = ["k0", "k1", "k2", "k3", "k4"];
export type P = { p: V3; ry: number; visible: boolean; pose: string; face: string; dist?: number; k?: number };
const HIDE: P = { p: [0, -90, 0], ry: 0, visible: false, pose: "stand", face: "smile" };
const at = (x: number, y: number, z: number, ry: number, pose = "stand", face = "smile", o: Partial<P> = {}): P => ({ p: [x, y, z], ry, visible: true, pose, face, ...o });
/** goes from a to b between two times, then `then` */
const go = (a: V3, c: V3, t: number, t0: number, t1: number, face = "smile", then?: P, pose = "walk"): P => {
  const u = cl((t - t0) / (t1 - t0)); if (u >= 1 && then) return then;
  return { p: lerp(a, c, u), ry: Math.atan2(c[0] - a[0], c[2] - a[2]), visible: true, pose: u >= 1 ? "stand" : pose, face, dist: u * Math.hypot(c[0] - a[0], c[2] - a[2]) };
};
/** a passer-by on a straight pavement: s studs along it at the world's clock */
const pass = (x: number, z: number, dir: 1 | -1, t: number, face = "smile", v = 2.4): P => at(x + dir * v * tau(t), PV, z, dir > 0 ? E : WE, "walk", face, { dist: 40 + v * tau(t) });
const talk = (t: number, a: number, z: number, open: string, shut: string) => (t >= a && t < z && Math.floor((t - a) * 9) % 3 !== 2 ? open : shut);
const DANCE: Partial<Record<Who, [number, number, number]>> = {
  ibu: [15.6, DECK, -11.9], wasis: [6.2, RD, 5.2], abang: [2.6, RD, 0.6], beli: [5.4, RD, -0.6], pelayan: [0.2, RD, 3.6], suami: [12.0, RD, 0.4], istri: [8.6, RD, 1.2], maling: [-0.7, RD, -2.2], pol0: [3.2, RD, 4.4], pol1: [10.9, RD, -2.4], pol2: [6.6, RD, -4.2],
  k0: [13.0, PV, 10.2], k1: [15.0, PV, 9.9], k2: [12.6, RD, 5.0], k3: [8.0, RD, 3.0], k4: [16.8, PV, 10.2], o0: [2.2, RD, -5.2], o1: [-1.0, RD, 1.5], o2: [14.8, RD, 5.3], o3: [13.4, RD, -5.2],
};
export const NAILHAND = (t0: number) => { const t = clock(t0); return (t >= T.geser + 0.45 && t < T.ada - 0.1) || (t >= T.tapi - 0.15 && t < SORE) || (t >= T.paku2 + 0.75 && t < T.topi2 - 0.1) || (t >= T.wasis3 - 0.15 && t < T.teras2 - 0.1); };
export const HATHERO = (t0: number) => { const t = clock(t0); return t >= T.topi + 0.1 && t < T.topi2 + 0.55; };

export function placeOf(w: Who, t0: number): P {
  const t = clock(t0), red = lampAt(t0) === "red", d = dancing(t0);
  if (w === "hero") {
    // the hook: he walks out between everybody who has stopped
    if (t < T.cuma - 0.1) return at(SPOT[0], PV, SPOT[2], N, t < RED[0] + 0.4 ? "stand" : "stretch", "smile");
    if (t < T.bukan - 0.1) return go([10.4, RD, 6.6], [10.4, RD, 0.6], t, T.cuma - 0.1, T.bukan + 0.1, "happy", undefined, "stroll");
    if (t < T.burung - 0.1) return at(12.6, RD, 1.2, 2.5, "peer", "laugh");
    if (t < T.air - 0.1) return at(BIRD[0] - 1.4, RD, BIRD[2] - 0.5, 0.95, "poke", t < T.burung + 0.7 ? "confused" : "happy");
    if (t < T.abang - 0.1) return at(TAP[0] - 1.3, PV, TAP[2] + 0.75, 1.0, "tap", t < T.kaca ? "confused" : "shock");
    if (t < ORANG) return at(CART[0] + 2.0, PV, CART[2] + 0.9, -0.7, "lookup", t < T.ciloknya ? "confused" : "laugh");
    if (t < T.yang2 - 0.1) return at(14.6, PV, 10.3, -2.3, "stand", "wink");
    if (t < T.maling - 0.1) return HIDE;
    if (t < T.dari - 0.1) return at(-16.3, PV, -9.5, -0.95, t < T.manjat ? "giggle" : "point", "laugh");
    // the round he makes at every red light
    if (t < T.jadi1 + 0.1) return go([9.5, RD, -3.6], [16.5, RD, -6.6], t, T.dari - 0.1, T.jadi1 + 0.1, "happy", undefined, "stroll");
    if (t < T.wasis - 0.15) return go([14, RD, -6.7], [32, RD, -6.9], t, T.jadi1 + 0.1, T.wasis + 0.1, "happy", undefined, "run");
    if (t < T.ada - 0.1) return at(NAIL[0] - 1.55, PV, NAIL[2] + 0.15, 0.8, t < T.geser ? "alarm" : t < T.geser + 0.75 ? "pick" : "show", t < T.geser ? "shock" : "wink", { k: sg(t, T.geser - 0.05, T.geser + 0.3) });
    if (t < T.tali - 0.1) return t < T.tangkap ? go([36.4, PV, -9.3], [PLATE[0] - 0.95, PV, -10.35], t, T.ada - 0.1, T.tangkap, "shock", undefined, "run") : at(PLATE[0] - 0.95, PV, -10.35, 0.85, "plate", "happy", { k: sg(t, T.tangkap, T.tangkap + 0.25) });
    if (t < T.kalau - 0.1) { const s = (t - T.tali) / 0.46, i = Math.min(4, Math.max(0, Math.floor(s))); return at(45.6 + 2.1 * i + 0.7 * ez((s - i) * 3) - 1.75, PV, -9.15, 1.0, "lace", "grimace"); }
    if (t < T.berdiri - 0.1) return go([10.4, RD, -7], [SPOT[0], RD, 8], t, T.kalau - 0.1, T.berdiri + 0.05, "happy", undefined, "run");
    if (t < T.pulang - 0.1) return at(SPOT[0], PV, SPOT[2], N, t < T.lampunya1 ? "still" : t < T.teras1 ? "stand" : "wave", "smile");
    if (t < T.tapi - 0.1) return HIDE;
    if (t < T.wasis2 - 0.1) return go([27.9, RD, -7.2], [31.6, RD, -7.3], t, T.tapi - 0.1, T.wasis2 + 0.1, "sad", undefined, "nail");
    if (t < SORE) return at(31.4, PV, -9.4, 0.85, t < T.nyolong ? "nailhold" : "offend", t < T.nuduh ? "smile" : t < T.nyolong ? "shock" : "angry");
    // the afternoon he goes on strike
    if (t < T.makan - 0.1) return at(10.4, PV, 9.9, t < T.aku2 ? N - 0.5 : -0.35, "cross", t < T.merah2 ? "sad" : "angry", { k: sg(t, T.aku2 - 0.1, T.aku2 + 0.35) });
    if (t < T.pakai - 0.1) return at(CART[0] + 1.15, PV, CART[2] + 1.15, -0.95, "snack", t < T.melayang ? "smile" : "happy", { k: sg(t, T.makan, T.makan + 0.45) });
    if (t < T.joget - 0.1) return at(-3.3, RD, 5.9, -0.95, "hat", "wink", { k: sg(t, T.topi - 0.35, T.topi + 0.35) });
    if (t < T.satujam - 0.1) return at(2.5, RD, 0.6, 0.35 * Math.sin((t - T.joget) * 3), "dance", "laugh", { k: 0 });
    if (t < T.duajam - 0.1) return at(2.5, RD, 0.6, 0.15, "chin", "confused");
    if (t < T.masih - 0.1) return at(2.5, RD, 0.6, 0.15, "lie", "sleepy");
    if (t < T.matahari - 0.1) return at(9.6, RD, -4.8, N, "lookup", "confused");
    if (t < T.pencet - 0.25) return at(3.2, RD, 1.4, WE - 0.2, "shade", "confused");
    if (t < T.tetap - 0.1) return at(POLE[0] + 1.35, PV, POLE[2] + 0.1, -0.95, t < T.tiup - 0.1 ? "press" : t < T.bujuk - 0.1 ? "blow" : "coax", t < T.tiup - 0.1 ? "angry" : t < T.bujuk - 0.1 ? "grimace" : "wink");
    if (t < T.lari - 0.1) return at(POLE[0] + 1.35, PV, POLE[2] + 1.5, N + 0.5, "slump", "sad");
    if (t < T.ibu - 0.1) return go([10.4, PV, -8.8], [16.9, PV, -9.6], t, T.lari - 0.1, T.ibu + 0.15, "shock", undefined, "run");
    if (t < T.baru - 0.15) return at(17.35, DECK, -11.35, -1.0, t < T.bilang ? "stand" : t < T.nggak + 0.5 ? "smallwave" : "slump", t < T.bilang ? "smile" : t < T.nggak ? talk(t, T.bu, T.bu + 1.6, "laugh", "smile") : "sad", { k: sg(t, T.bilang, T.bilang + 0.4) * (1 - sg(t, T.nggak + 0.2, T.nggak + 0.9)) });
    if (t < T.aku3 - 0.1) return at(3.2, RD, 1.2, 0.35, "slump", "sad");
    if (t < T.paku2 - 0.1) return go([12, RD, -5.6], [18.5, RD, -6.8], t, T.aku3 - 0.1, T.paku2, "sad");
    if (t < T.topi2 - 0.1) return at(NAIL[0] - 1.55, PV, NAIL[2] + 0.15, 0.8, t < T.paku2 + 0.95 ? "pick" : "show", "sad", { k: sg(t, T.paku2 + 0.2, T.paku2 + 0.6) });
    if (t < T.cilok2 - 0.1) return at(-3.3, RD, 5.9, -0.95, "hat", "smile", { k: 1 - sg(t, T.topi2 + 0.25, T.topi2 + 0.95) });
    if (t < T.terus - 0.15) return at(CART[0] + 1.3, PV, CART[2] + 1.15, -0.95, "snack", t < T.tahu - 0.5 ? "grimace" : "wink", { k: sg(t, T.tahu - 0.75, T.tahu - 0.1) });
    // one toe
    if (t < T.jempol - 0.1) return at(SPOT[0], PV, SPOT[2] - 0.56, N, t < T.nunduk ? "still" : "lookdown", t < T.nunduk ? "confused" : "shock", { k: sg(t, T.nunduk, T.nunduk + 0.5) });
    if (t < T.diam - 0.1) return at(SPOT[0], PV, SPOT[2] - 0.56 + 0.56 * sg(t, T.tarik + 0.1, T.tarik + 1.0), N, "lookdown", "grimace", { k: 1, dist: sg(t, T.tarik + 0.1, T.tarik + 1.0) });
    if (t < T.hijau2 - 0.05) return at(SPOT[0], PV, SPOT[2], N, "still", "grimace");
    if (t < T.ternyata - 0.1) return at(SPOT[0], PV, SPOT[2], N, "cheer", "laugh");
    if (t < T.dan - 0.1) return at(SPOT[0], PV, SPOT[2], N, "lookup", "shock");
    if (t < T.satukota - 0.1) return at(SPOT[0], PV, SPOT[2], N, t < T.cuma2 - 0.15 ? "think" : "me", t < T.cuma2 - 0.15 ? "confused" : "shock");
    if (t < T.wasis3 - 0.1) return at(CART[0] + 2.4, PV, CART[2] + 1.2, -1.9, "giggle", "laugh");
    if (t < T.teras2 - 0.1) return at(31.4, PV, -9.4, 0.85, "nailhold", t < T.oh ? "smile" : "happy");
    if (t < T.kok - 0.1) return go([10.6, PV, -9.3], [14.6, PV, -9.9], t, T.teras2 - 0.1, T.kok - 0.1, "happy", undefined, "run");
    if (t < PAGI) return at(17.2, DECK, -11.5, -0.9, "shy", "happy");
    if (t < UNGU) return at(SPOT[0], PV, SPOT[2], N, t < T.tapi2 - 0.1 ? "ready" : "still", t < T.tapi2 - 0.1 ? "happy" : "confused");
    return at(SPOT[0], PV, SPOT[2], N, "stiff", "shock");
  }
  if (d >= 0) { const q = DANCE[w]; return q ? at(q[0], q[1], q[2], 0.5 * Math.sin(d * 1.3 + q[0]) + (q[2] > 8 ? N : q[0] > 11 ? -0.4 : 0.35), "dance", ["laugh", "happy", "shock"][(q[0] * 10 | 0) % 3 < 0 ? 0 : (q[0] * 10 | 0) % 3], { k: PEOPLE.indexOf(w) % 4 }) : HIDE; }
  const praying = t >= ORANG && t < T.yang2 - 0.1, quarrel = t >= T.yang2 - 0.15 && t < T.maling, theft = t >= T.maling - 0.15 && t < T.dari - 0.1, alive = t >= HIDUP && t < PAGI, work = !praying && !quarrel && !theft;
  switch (w) {
    case "ibu":
      if (t < ORANG || praying || quarrel || theft || t >= PAGI) return at(15.6, DECK, -11.9, 0, "sweep", "smile");
      if (red && t < T.kalau) return at(15.6, DECK, -11.9, 0, "sweep", "smile");
      return at(15.6, DECK, -11.9, 0.1, "wave", t < SORE ? talk(t, T.pulang, T.pulang + 0.9, "laugh", "happy") : alive ? talk(t, T.kok, T.kok + 1.1, "laugh", "smile") : "happy", { k: 1 });
    case "wasis":
      if (t >= T.tapi - 0.15 && t < SORE) return at(33.6, PV, -9.6, -1.0, t < T.wasis2 ? "stand" : "accuse", t < T.nuduh - 0.3 ? "confused" : talk(t, T.nuduh - 0.3, SORE, "angry", "grimace"));
      if (alive && t >= T.wasis3 - 0.15) return at(33.6, PV, -9.6, -0.9, t < T.terus2 ? "lean" : t < T.oh - 0.1 ? "shoe" : "thanks", t < T.terus2 ? "confused" : t < T.oh - 0.1 ? "shock" : talk(t, T.oh, T.oh + 1.3, "laugh", "happy"));
      if (alive || !red || !work) { const u = tau(t0); return at(35.2 - 2.2 * Math.max(-4, Math.min(u, 1.2)), PV, -9.75, WE, "walk", "smile", { dist: 20 + 2.2 * u }); }
      return at(35.2, PV, -9.75, -1.15, "stepnail", "smile");
    case "abang": return at(CART[0], PV + 0.55, CART[2] - 1.35, 0, alive && t >= T.satukota - 0.15 ? "puzzle" : "toss", alive && t >= T.satukota - 0.15 ? "confused" : "happy");
    case "beli": return at(CART[0] - 2.1, PV, CART[2] + 0.5, 1.7, "bowl", alive ? "shock" : "happy");
    case "pelayan": return red && work ? at(PLATE[0] + 1.7, PV, -10, WE, "trip", "shock") : HIDE;
    case "suami": return quarrel ? at(18.4, PV, 10.1, 2.2, "guilty", t < T.juga ? "sad" : "wink") : HIDE;
    case "istri": return quarrel ? at(20.6, PV, 10.0, -2.1, "scold", talk(Math.min(t, RED[1]), T.yang2 - 0.2, RED[1], "angry", "grimace")) : HIDE;
    case "maling": return theft ? at(-20, 2.95, FENCE, 0.0, "climb", "shock") : HIDE;
    case "pol0": return theft ? at(-22.3, PV, -10.1, 2.25, "grab", "laugh") : HIDE;
    case "pol1": return theft ? at(-18.0, PV, -10.3, -2.25, "grab", "happy") : HIDE;
    case "pol2": return at(-5.2, RD, 5.7, 0.25, "traffic", "smile");
    case "k0": case "k1": case "k2": case "k3": case "k4": {
      const i = KIDS.indexOf(w);
      if (praying) return at([9.2, 10.6, 12.1, 9.9, 11.4][i], PV, [9.5, 9.6, 9.5, 10.9, 10.9][i], N, "pray", i % 2 ? "sad" : "grimace");
      const x = 46.2 + 2.1 * i; return !red || !work ? HIDE : at(x, PV, -9.95, WE, "march", i % 2 ? "happy" : "laugh", { dist: 30 });
    }
    case "o0": return (t >= T.tapi - 0.15 && t < SORE) || (alive && t > T.satukota - 0.2) ? HIDE : pass(-10.5, -9.4, 1, t, "smile", 2.7);
    case "o1": return pass(-12, 9.8, -1, t, "happy", 2.3);
    case "o2": return praying || quarrel ? HIDE : pass(19, 10.95, 1, t, "smile", 2.6);
    case "o3": return theft || (t >= T.tapi - 0.15 && t < SORE) ? HIDE : pass(-15, -10.8, -1, t, "sleepy", 2.0);
  }
  return HIDE;
}

// ---------- the shots: from, what, the lens [x, y, z], what it looks at, the lens angle; it eases from the first pair to the second ----------
export type Cam = { pos: V3; look: V3; fov: number };
type Pair = [V3, V3];
export type Shot = { from: number; what: string; r?: number; cam: (t: number) => Cam };
const SH: [number, string, Pair, Pair?, number?, number?][] = [];
const shot = (from: number, what: string, a: Pair, c?: Pair, fov = 46, r = 26) => { SH.push([from, what, a, c, fov, r]); };
const HS: Pair = [[8.3, 3.1, 17.8], [9.9, 4.0, 0]], HS2: Pair = [[8.6, 2.9, 16.4], [9.8, 4.1, 0]];
shot(-1, "the busy crossing, the light turns red, everything stops", [[4.6, 12.5, 33], [7.2, 4.2, -4]], [[5.2, 10.5, 29], [7.4, 4.4, -4]], 50, 50);
shot(T.berhenti0 - 0.25, "stopped: cars, leaves, birds", [[-7, 5.0, 14.5], [9, 3.2, -4]], [[-5.6, 4.6, 13.6], [9.2, 3.2, -4]], 52, 40);
shot(T.cuma - 0.1, "only he still walks", [[8.6, 2.6, -5.6], [10.3, 2.2, 6]], [[8.8, 2.5, -6.2], [10.3, 2.2, 3]], 48);
shot(T.bukan - 0.1, "he peers into a car", [[8.7, 3.3, -4.6], [13.0, 2.0, 1.6]], [[9.0, 3.1, -4.0], [13.1, 2.0, 1.6]], 50, 27);
shot(T.burung - 0.1, "a bird stuck in the air", [[11.6, 2.8, 1.8], [11.5, 2.5, -5.6]], [[11.6, 2.7, 0.8], [11.5, 2.5, -5.6]], 44);
shot(T.air - 0.1, "water like glass", [[24.6, 3.0, -5.6], [22.6, 2.0, -11.4]], [[24.3, 2.7, -6.6], [22.6, 1.9, -11.4]], 44);
shot(T.abang - 0.1, "the cilok seller throws", [[27.6, 3.6, -0.8], [28.9, 3.3, -10]], [[27.8, 3.4, -1.6], [28.9, 3.5, -10]], 48);
shot(T.ciloknya - 0.1, "the cilok do not come down", [[29.8, 3.5, -3.6], [28.7, 4.0, -10]], [[29.6, 3.4, -4.4], [28.7, 4.1, -10]], 46);
shot(ORANG, "everybody is used to it", [[-9.5, 7.4, 17], [7, 2.8, -2]], [[-7.4, 6.4, 16], [8, 2.8, -2]], 52, 40);
shot(T.yang1 - 0.1, "no homework: they pray to the light", [[8.8, 2.7, 1.6], [10.8, 2.0, 10]], [[9.2, 2.5, 2.6], [10.8, 2.0, 10]], 48);
shot(T.cepat - 0.15, "please, red", [[8.2, 3.3, 17.6], [10, 4.2, 0]], [[8.3, 3.2, 16.6], [9.8, 4.4, 0]], 50, 34);
shot(T.yang2 - 0.1, "the husband looks at the light", [[18.8, 2.8, 2.8], [19.4, 2.2, 10]], [[19.0, 2.6, 3.8], [19.4, 2.2, 10]], 46);
shot(T.maling - 0.1, "the thief", [[-17.4, 3.2, -1.2], [-20, 4.0, -11.4]], [[-17.8, 3.2, -2.0], [-20, 4.2, -11.4]], 48);
shot(T.kemarin - 0.1, "stuck on the police fence", [[-14.0, 6.4, 3.4], [-19.4, 4.6, -12]], [[-14.8, 5.6, 1.2], [-19.4, 4.6, -12]], 50, 34);
shot(T.manjat - 0.1, "with the police right under him", [[-17.8, 1.9, -4.4], [-19.7, 3.6, -11.2]], [[-18.0, 1.9, -5.0], [-19.7, 3.7, -11.2]], 50);
shot(T.dari - 0.1, "he never stopped, since he was little", [[19.5, 2.8, -1.2], [11, 2.1, -4.6]], [[21.0, 2.7, -1.6], [14.5, 2.1, -6]], 46);
shot(T.jadi1 + 0.1, "he runs his round", [[27, 4.4, 2.6], [17, 2.4, -8]], [[37, 4.2, 2.6], [28, 2.4, -8.4]], 50);
shot(T.wasis - 0.1, "a foot over a nail", [[33.0, 2.6, -2.4], [33.9, 1.8, -9.8]], [[33.2, 2.4, -3.2], [33.9, 1.7, -9.8]], 46);
shot(T.geser - 0.1, "the nail is gone", [[34.2, 2.5, -3.2], [33.6, 1.7, -9.7]], [[34.0, 2.5, -3.7], [33.5, 1.8, -9.7]], 44);
shot(T.ada - 0.1, "a plate in the air", [[37.8, 3.2, -2.0], [39.8, 2.7, -9.8]], [[38.0, 3.1, -2.6], [39.8, 2.7, -9.8]], 48);
shot(T.tali - 0.1, "a whole class of shoelaces", [[45.4, 2.7, -2.4], [45.7, 1.7, -9.6]], [[53.8, 2.7, -2.4], [54.4, 1.7, -9.6]], 50);
shot(T.kalau - 0.1, "back to his place", [[7.0, 3.6, 18], [9.8, 2.6, 0]], [[7.4, 3.1, 17.2], [10, 2.6, 4]], 50, 34);
shot(T.berdiri - 0.1, "behind the white line", [[8.0, 3.7, 3.4], [10.4, 1.5, 9.4]], [[8.2, 3.5, 4.0], [10.4, 1.4, 9.4]], 48);
shot(T.lampunya1 - 0.55, "green, and the city moves", HS, HS2, 50, 34);
shot(T.teras1 - 0.1, "mother waves from the porch", [[5.6, 3.4, 15.4], [14.4, 2.4, -10]], [[6.6, 3.2, 13.6], [14.8, 2.4, -10]], 46);
shot(T.melambai + 0.25, "come home", [[14.4, 3.0, -5.4], [15.6, 2.6, -12]], [[14.7, 2.9, -6.6], [15.6, 2.7, -12]], 46);
shot(T.tapi - 0.1, "nobody ever knew", [[31.4, 2.9, -2.6], [28.4, 2.2, -9.4]], [[32.6, 2.8, -3.0], [30.2, 2.2, -9.4]], 46);
shot(T.wasis2 - 0.1, "Pak Wasis blames him", [[32.4, 2.8, -2.8], [32.5, 2.2, -9.5]], [[32.4, 2.7, -3.4], [32.5, 2.2, -9.5]], 46);
shot(T.nyolong - 0.1, "he, a nail thief?", [[34.0, 2.7, -6.0], [31.4, 2.5, -9.4]], [[33.7, 2.7, -6.4], [31.4, 2.6, -9.4]], 44);
shot(SORE, "that afternoon", [[6.6, 5.4, 21], [10.4, 3.0, -2]], [[7.2, 4.3, 19], [10.3, 3.3, -2]], 50, 40);
shot(T.pas - 0.1, "red again", HS2, [[8.7, 2.9, 15.8], [9.8, 4.4, 0]], 48, 34);
shot(T.aku2 - 0.1, "no work today", [[9.4, 2.5, 16.4], [10.1, 3.1, 9.9]], [[9.5, 2.5, 15.8], [10.1, 3.1, 9.9]], 46);
shot(T.makan - 0.1, "he eats the floating cilok", [[26.6, 2.9, -4.0], [29.0, 3.2, -9.8]], [[26.8, 2.9, -4.4], [29.1, 3.2, -9.6]], 48);
shot(T.pakai - 0.1, "he takes the policeman's hat", [[-3.2, 2.9, 12.6], [-4.2, 2.6, 5.8]], [[-3.4, 2.8, 12.0], [-4.1, 2.6, 5.8]], 46);
shot(T.joget - 0.1, "he dances in the middle of the crossing", [[1.0, 3.2, 14.4], [2.4, 2.2, 0.6]], [[2.0, 2.6, 9.4], [2.5, 2.1, 0.6]], 48, 34);
shot(T.satujam - 0.1, "one hour", [[3.4, 2.6, 7.6], [2.5, 2.2, 0.6]], [[3.3, 2.6, 7.2], [2.5, 2.2, 0.6]], 46);
shot(T.duajam - 0.1, "two hours", [[3.6, 7.6, 4.2], [2.6, 0.2, -1.2]], [[3.6, 8.6, 4.2], [2.6, 0.2, -1.2]], 46);
shot(T.masih - 0.1, "still red", [[11.4, 2.3, 1.6], [9.2, 4.9, -9]], [[11.2, 2.3, 0.8], [9.2, 5.1, -9]], 50);
shot(T.matahari - 0.1, "the sun is stuck too", [[11.9, 3.4, 1.8], [-20, 7.0, -0.8]], [[11.0, 3.2, 1.8], [-20, 7.2, -0.8]], 44, 50);
shot(T.pencet - 0.25, "he presses, blows, begs", [[11.6, 2.9, -0.8], [9.6, 4.6, -9]], [[11.3, 2.9, -1.4], [9.6, 4.6, -9]], 52);
shot(T.tetap - 0.1, "still red", [[9.7, 6.2, -2.6], [9.0, 7.5, -9]], [[9.6, 6.4, -3.4], [9.0, 7.6, -9]], 46);
shot(T.lari - 0.1, "he runs home", [[21.0, 3.0, -2.6], [11.8, 2.2, -9]], [[21.6, 3.0, -3.4], [15.6, 2.3, -10]], 46);
shot(T.ibu - 0.1, "mother has stopped too", [[15.2, 3.2, -4.2], [16.3, 2.6, -11.8]], [[15.4, 3.1, -4.8], [16.3, 2.7, -11.8]], 46);
shot(T.tangannya - 0.1, "her hand still in the air", [[14.2, 2.7, -7.0], [15.5, 3.0, -11.9]], [[14.4, 2.7, -7.4], [15.5, 3.1, -11.9]], 46);
shot(T.bilang - 0.1, "bu, I am home", [[13.6, 2.9, -5.8], [16.5, 2.6, -11.6]], [[13.9, 2.9, -6.2], [16.5, 2.6, -11.6]], 46);
shot(T.nggak - 0.1, "she does not answer", [[16.0, 3.0, -4.6], [16.4, 2.6, -11.6]], [[16.0, 3.2, -3.2], [16.4, 2.6, -11.6]], 44);
shot(T.baru - 0.15, "so quiet", [[7.4, 24, 22], [3.6, 0, 0.4]], [[8.0, 34, 28], [3.6, 0, -0.6]], 50, 60);
shot(T.aku3 - 0.1, "round again", [[21.5, 2.7, -1.4], [14, 2.2, -6]], [[22.6, 2.7, -1.8], [17, 2.2, -6.6]], 46);
shot(T.paku2 - 0.1, "the nail", [[33.0, 2.4, -3.2], [33.7, 1.7, -9.7]], [[33.1, 2.4, -3.7], [33.6, 1.8, -9.7]], 44);
shot(T.topi2 - 0.1, "the hat goes back", [[-4.8, 3.0, 12.4], [-4.2, 2.6, 5.8]], [[-4.7, 2.9, 11.8], [-4.2, 2.6, 5.8]], 46);
shot(T.cilok2 - 0.1, "tofu instead of cilok", [[28.0, 3.2, -2.2], [28.9, 3.4, -9.8]], [[28.2, 3.1, -2.9], [28.9, 3.5, -9.7]], 48);
shot(T.terus - 0.15, "in his place, as always", [[6.6, 5.0, 19.4], [10, 3.0, 0]], HS, 50, 34);
shot(T.masih2 - 0.1, "still red", [[8.4, 3.0, 13.6], [9.0, 6.0, -6]], [[8.5, 3.2, 12.8], [9.0, 6.2, -6]], 46, 34);
shot(T.nunduk - 0.1, "he looks down", [[9.0, 2.4, 4.0], [10.4, 2.1, 9.3]], [[9.2, 2.5, 4.4], [10.4, 2.0, 9.3]], 46);
shot(T.jempol - 0.1, "his toes are over the line", [[12.6, 1.9, 5.9], [10.5, 0.75, 9.1]], [[12.3, 1.6, 6.3], [10.5, 0.6, 9.0]], 44);
shot(T.diam - 0.1, "still, really still", [[9.6, 2.5, 4.6], [10.4, 2.3, 9.6]], [[10.0, 2.7, 6.2], [10.4, 2.6, 9.6]], 44);
shot(T.klik - 0.45, "click: green", [[9.9, 5.8, -2.6], [9.0, 6.9, -9]], [[9.8, 6.0, -3.2], [9.0, 6.9, -9]], 44);
shot(T.hijau2 - 0.08, "green!", [[9.4, 2.5, 4.4], [10.4, 2.4, 9.6]], [[9.2, 2.5, 3.6], [10.4, 2.4, 9.6]], 46);
shot(HIDUP - 0.05, "the city starts again", [[3.4, 5.0, 22], [8.4, 3.8, -4]], [[2.4, 9.0, 27], [7.4, 4.2, -6]], 52, 50);
shot(T.nunggu - 0.1, "it was waiting for everybody", [[13.4, 5.6, 2.0], [-20, 8.0, -0.8]], [[13.4, 9.0, 2.0], [-20, 8.6, -0.8]], 50, 60);
shot(T.dan - 0.1, "the one who never stopped", [[9.0, 2.6, 3.6], [10.4, 2.3, 9.6]], [[9.8, 2.6, 5.8], [10.4, 2.6, 9.6]], 46);
shot(T.satukota - 0.1, "the seller looks at his tofu", [[27.6, 3.2, -2.6], [28.6, 2.8, -10.4]], [[27.9, 3.0, -3.8], [28.6, 2.7, -10.6]], 48);
shot(T.wasis3 - 0.1, "Pak Wasis sees the nail", [[32.4, 2.8, -2.8], [32.5, 2.2, -9.5]], [[32.4, 2.7, -3.4], [32.5, 2.2, -9.5]], 46);
shot(T.oh - 0.1, "oh, it was you", [[32.2, 2.8, -4.8], [33.2, 2.5, -9.5]], [[32.4, 2.8, -5.3], [33.2, 2.6, -9.5]], 44);
shot(T.teras2 - 0.1, "mother finishes her wave", [[20.6, 3.0, -3.4], [14.6, 2.4, -11]], [[19.6, 2.9, -4.4], [15.2, 2.5, -11.4]], 48);
shot(T.kok - 0.1, "what took you so long?", [[15.6, 3.0, -5.2], [16.3, 2.6, -11.8]], [[15.8, 2.9, -5.8], [16.3, 2.7, -11.8]], 44);
shot(PAGI, "the next day he is ready", [[7.0, 3.4, 18.4], [9.9, 3.6, 0]], HS2, 50, 34);
shot(T.tapi2 - 0.12, "the light turns purple", [[9.9, 5.4, -1.6], [9.0, 6.9, -9]], [[9.8, 5.8, -2.8], [9.0, 6.9, -9]], 46);
shot(T.satu3 - 0.1, "the whole city dances", [[2.4, 9.0, 21], [6.8, 1.6, 0]], [[3.6, 7.0, 18.4], [7, 1.8, 0]], 50, 40);
shot(T.cuma3 - 0.1, "only he cannot move", [[9.6, 2.7, 3.4], [11.0, 2.2, 9.8]], [[9.9, 2.7, 5.0], [10.7, 2.4, 9.7]], 48);
export const shots: Shot[] = SH.map(([from, what, a, c, fov, r], i) => ({ from, what, r, cam: (t: number) => { const end = i + 1 < SH.length ? SH[i + 1][0] : LOOP_AT, u = cl((t - from) / (end - from)), e = 0.5 * u + 0.5 * ez(u); return { pos: lerp(a[0], (c ?? a)[0], e), look: lerp(a[1], (c ?? a)[1], e), fov: fov! }; } }));
export const shotAt = (t0: number): Shot => { const t = clock(t0); let s = shots[0]; for (const x of shots) if (x.from <= t) s = x; return s; };
export const camAt = (t0: number): Cam => shotAt(t0).cam(clock(t0));
/** clicks, bites and other instants the pictures and the sound share */
export const HIT = { poke: T.burung + 0.75, tap: T.air + 0.8, press: [T.pencet + 0.05, T.pencet + 0.33, T.pencet + 0.6], blow: T.tiup + 0.1 };
