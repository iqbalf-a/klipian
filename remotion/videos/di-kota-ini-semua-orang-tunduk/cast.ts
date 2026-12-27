/* Di kota ini, semua orang tunduk ke raksasa, kecuali aku: the moments, the giants, the sky, the people and the shot list, all pure (no React, no three.js), in world studs
   (a person 3.4 tall, a storey 6, a giant 38). Every time comes from words.json through `wn(word, about)` (B111, B165).
   The places: the asphalt avenue along z (x -9..9, houses at x +-13) that crosses three streets (z 0, -42, -84) and ends in the square (centre 0, -105) with the empty armour;
   the tower on the square's right, the mountain at the end of the city, the hole in the sky over both. The hero stands on the first crossing. */
import WORDS from "./words.json";

export type V3 = [number, number, number];
type W = { w: string; a: number; b: number };
const X = WORDS as W[], key = (s: string) => s.toLowerCase().replace(/[^a-z-]/g, "");
const near = (tok: string, about: number) => { const m = X.filter((w) => key(w.w) === key(tok)); if (!m.length) throw new Error(`word ${tok} not in words.json`); return m.reduce((a, b) => (Math.abs(b.a - about) < Math.abs(a.a - about) ? b : a)); };
const wn = (tok: string, about: number) => near(tok, about).a, wnb = (tok: string, about: number) => near(tok, about).b;

export const T = {
  tunduk: wn("tunduk", 1.7), lima: wn("lima", 2.4), cuma: wn("Cuma", 3.5), berdiri: wn("berdiri", 4.4),
  zirah: wn("Zirahnya", 5.4), mata: wn("Matanya", 6.6), tinggi: wn("Tingginya", 7.7), tiap: wn("Tiap", 9.6), bunyi: wn("bunyi", 10.5), satuKota: wn("satu", 11.3), nempel: wn("nempel", 12.3),
  cukur0: wn("Yang", 13.8), cukur: wn("tunduk", 15), nikah0: wn("Yang", 15.8), nikah: wn("tunduk", 16.8), tiang: wn("Tiang", 17.6), bengkok: wn("dibengkokin", 18.3), katanya: wn("Katanya", 19.4), melawan: wn("melawan", 20.3),
  alun: wn("Di", 21.4), zirah6: wn("zirah", 22.9), punya: wn("Punya", 24), orangnya: wn("Orangnya", 25.6), telapak: wn("Telapak", 26.7), gosong: wn("gosong", 27.6),
  siang: wn("Siang", 28.2), itu: wn("itu", 29.5), terompet2: wn("bunyi", 30.5), akuLagi: wn("Aku", 31.4), makan: wn("makan", 31.7), pertama: wn("Raksasa", 32.8), nengok: wn("nengok", 33.5), kamu: wn("Kamu", 34.2), tunduk1: wn("Tunduk", 35), aku1: wn("Aku", 35.7), duar1: wn("Duar", 36.8), petir: wn("Petir", 37.6), sepatuku: wn("sepatuku", 38.7),
  selangkah2: wn("Selangkah", 39.7), duar2: wn("Duar", 40.7), dia: wn("Dia", 41.6), palu: wn("palu", 42.3), kena: wn("Kena", 43.7), yang: wn("Yang", 44.7), pecah: wn("pecah", 44.8), palunya: wn("palunya", 45.5), kedua: wn("Raksasa", 46.6), lempar: wn("ngelempar", 47.3), tangkap: wn("Kutangkap", 48.4), satuTangan: wn("satu", 49.2), taruh: wn("Kutaruh", 50.1), pinggir: wn("pinggir", 50.5), biar: wn("biar", 51.1),
  ketiga: wn("Raksasa", 52.7), api: wn("nyembur", 53.6), nggakApa: wn("Aku", 54.7), tapi: wn("Tapi", 56.1), leleh: wn("leleh", 57.6), nah: wn("Nah", 58.5), sekarang: wn("Sekarang", 59), kesal: wn("kesal", 59.4),
  akuCuma: wn("Aku", 60.4), kata: wn("kata", 61.4), TUNDUK: wn("Tunduk", 62.2), bum: wn("Bum", 63), lima2: wn("Lima", 63.6), jatuh: wn("jatuh", 64.5), menara: wn("Menara", 65.9), menaraN: wn("nunduk", 66.7), gunung: wn("Gunung", 67.5), gunungN: wn("nunduk", 69.1), gunungE: wnb("nunduk", 69.1),
  besar: wn("Raksasa", 70), gemetar: wn("gemetar", 70.8), tapiM: wn("Tapi", 71.6), keAtas: wn("Matanya", 73.1), atas: wn("atas", 73.8), tiarap: wn("Tiarap", 74.8), kami: wn("Kami", 76.3), biarK: wn("biar", 77.7), kelihatan: wn("kelihatan", 78.2),
  terus: wn("Terus", 79.5), retak: wn("retak", 80.5), balik: wn("Di", 81.3), adaMata: wn("mata", 82.7), satuMata: wn("Satu", 83.6), sekota: wn("sekota", 85.1), dulu: wn("Dulu", 85.6), nantang: wn("nantang", 88), pulang: wn("Yang", 89), zirahnya: wn("zirahnya", 89.9),
  kotaT: wn("Satu", 90.9), limaT: wn("Lima", 92.1), muter: wn("Matanya", 93.9), nyari: wn("nyari", 94.9), berhenti: wn("berhenti", 96.6), diAku: wn("Di", 97.3), melotot0: wn("Matanya", 98.3), melotot: wn("melotot", 98.6), kamu2: wn("Kamu", 99.5), lagi: wn("lagi", 100.3), lagiE: wnb("lagi", 100.3),
  kosong: wn("Zirah", 101.2), gemetar6: wn("gemetar", 101.9), terbang: wn("terbang", 102.8), sepatu: wn("Sepatunya", 104.2), sarung: wn("sarungnya", 105.2), helm: wn("helmnya", 106.1), kecil: wn("Mengecil", 107.1), pasang: wn("nempel", 108.1), pas: wn("Pas", 108.9), oh: wn("Oh", 109.4), keenam: wn("Raksasa", 111.2), akuItu: wn("aku", 113), pantes: wn("Pantesan", 114.6), adaPetir: wn("petir", 116),
  tangan: wn("Tangannya", 117.2), jari: wn("Satu", 118.6), nutup: wn("nutupin", 119.6), buang: wn("Kubuang", 121.1), sampah: wn("sampah", 122.4), terusL: wn("Terus", 123.2), lompat: wn("lompat", 123.4), duar3: wn("Duar", 124.2), kali: wn("Kali", 125), naik: wn("naik", 126),
  depan: wn("Aku", 126.6), kedip0: wn("Matanya", 129.4), kedip: wn("kedip", 129.7), bilang: wn("Aku", 130.4), TUNDUK2: wn("Tunduk", 131.7), runtuh0: wn("Langitnya", 132.7), runtuh: wn("runtuh", 133.1), makhluk: wn("Makhluk", 134), lutut: wn("berlutut", 135.3), kepala: wn("Kepalanya", 136.8), awan: wn("awan", 138.6), dan: wn("Dan", 139.4), nunduk: wn("nunduk", 139.7), keAku: wn("ke", 140.4), keAkuE: wnb("aku", 140.5),
  besok: wn("Besoknya", 141.5), ganti: wn("ganti", 142.8), limaA: wn("Lima", 144.1), antre: wn("antre", 145), paling: wn("Paling", 146.7), langitA: wn("langit", 147.9),
  sekarang2: wn("Sekarang", 148.8), tundukA: wn("tunduk", 150.3), semuanya: wn("Semuanya", 151.4), kecuali: wn("Kecuali", 152.3), ayam: wn("ayam", 153.3), kubilang: wn("Kubilang", 154.2), tundukAyam: wn("Tunduk", 155), ayamnya: wn("Ayamnya", 155.9), nengokA: wn("nengok", 156.2), maju: wn("maju", 157), duar4: wn("Duar", 158.1), akuTiarap: wn("Aku", 159.1), end: wnb("tiarap", 159.6),
};
export const LOOP_AT = T.end, TOTAL = LOOP_AT + 0.7;                          // the 0.7 s outro: the 0.7 s that come before frame 0 (B191)
export const clock = (t: number) => (t >= LOOP_AT ? t - TOTAL : t);

const N = Math.PI, E = Math.PI / 2, cl = (u: number) => Math.min(1, Math.max(0, u));
export const ez = (u: number) => { const x = cl(u); return x * x * (3 - 2 * x); }, sg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
export const mix = (a: number, b: number, u: number) => a + (b - a) * u, lerp = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];
/** a fall that speeds up and lands hard */
const fall = (t: number, a: number, d: number) => cl((t - a) / d) ** 2;
export const talk = (t: number, a: number, z: number, open: string, shut: string) => (t >= a && t < z && Math.floor((t - a) * 9) % 3 !== 2 ? open : shut);

// ---------- the places ----------
export const Y = 0.03, SPOT: V3 = [0, Y, 2], Z1 = 0, Z2 = -2.2, SQ: V3 = [0, 0, -105], TOWER: V3 = [36, 0, -118], PEAK: V3 = [-20, 0, -430], LOT: V3 = [-17.6, 0.16, 14], CHOP: V3 = [10.3, 0.16, -14], WED: V3 = [0, 0, 27], POLE: V3 = [10.4, 0.16, -52], BIN: V3 = [3.6, Y, -3.2], SHARD: V3 = [0, 150, -150], CART: V3 = [3.4, Y, 3.6], HEN: V3 = [-3.3, Y, -2.6];
/** when the hero's shoe comes down: second, where, blue or gold */
export const STEPS = [{ at: T.duar1, p: [0.3, Y, Z1 - 0.3] as V3 }, { at: T.duar2, p: [-0.3, Y, Z2 - 0.3] as V3 }];

// ---------- who lies flat, and when: the windows of the city's obedience ----------
const LOW: [number, number][] = [[T.tunduk - 0.12, T.tiap - 0.15], [T.nempel - 0.3, T.alun - 0.1], [T.terompet2 + 0.05, T.besok - 0.1], [T.tundukA, LOOP_AT]];
/** 0 standing, 1 flat on the asphalt; `d` is how far the wave has to run (studs) */
export const flat = (t0: number, d: number) => { const t = clock(t0); for (const [a, b] of LOW) if (t >= a && t < b) return fall(t, a + 0.0045 * d, 0.24); return 0; };
/** the world's own clock: traffic stops while the city lies down */
export const tau = (t0: number) => { const t = clock(t0); let s = t; for (const [a, b] of LOW) s -= Math.max(0, Math.min(t, b) - a) * 0.96; return s; };

// ---------- the sky: 0 day .. 1 violet dusk, the cracks, the hole, the eye ----------
export const dusk = (t0: number) => { const t = clock(t0); return t > T.besok - 0.1 ? 0 : sg(t, T.retak - 0.1, T.retak + 1.6); };
export const gold = (t0: number) => { const t = clock(t0); return t > T.besok - 0.1 ? 0 : sg(t, T.runtuh, T.runtuh + 1.8); };
export const sky = (t0: number) => {
  const t = clock(t0), on = t > T.retak - 0.05 && t < T.besok - 0.1, look: [number, number] = t < T.muter - 0.1 ? [0, -0.05] : t < T.berhenti ? [0.24 * Math.sin((t - T.muter) * 2.3), -0.13] : [0, -0.12];
  const blink = (a: number) => Math.exp(-(((t - a - 0.1) / 0.075) ** 2));
  return {
    on, crack: on ? 0.25 + 0.75 * sg(t, T.retak - 0.05, T.balik + 0.5) + (t > T.runtuh0 ? 3 * sg(t, T.runtuh0, T.runtuh) : 0) : 0, open: t < T.runtuh ? 0.95 * sg(t, T.adaMata - 0.45, T.adaMata + 0.25) : 0.95 + 6 * sg(t, T.runtuh, T.runtuh + 0.9),
    lid: t < T.adaMata ? 0 : Math.max(0, sg(t, T.adaMata - 0.05, T.adaMata + 0.45) * (t > T.melotot && t < T.kosong ? 1 + 0.35 * sg(t, T.melotot, T.melotot + 0.14) : 1) * (1 - 0.98 * blink(T.kedip)) * (t > T.TUNDUK2 ? 1 + 0.3 * sg(t, T.TUNDUK2, T.TUNDUK2 + 0.15) : 1) * (1 - sg(t, T.runtuh, T.runtuh + 0.5))),
    pupil: t < T.melotot ? 1 : t < T.kosong ? mix(1, 0.3, sg(t, T.melotot, T.melotot + 0.12)) : t > T.TUNDUK2 ? 0.22 : 0.62, look,
  };
};
/** the look that sweeps the street: where it falls, how wide, how strong */
export const beam = (t0: number) => {
  const t = clock(t0), on = t > T.kotaT - 0.2 && t < T.kosong - 0.1, sweep = t < T.muter ? [40 * Math.sin((t - T.kotaT) * 1.1), -70] : [9 * Math.sin((t - T.muter) * 2.6), mix(-62, -14, cl((t - T.muter) / (T.berhenti - T.muter)))], k = sg(t, T.berhenti - 0.28, T.berhenti);
  return { on, x: mix(sweep[0], 0, k), z: mix(sweep[1], Z2, k), r: mix(t < T.muter ? 15 : 7, 3.1, sg(t, T.berhenti - 0.1, T.diAku)), k: on ? 1 : 0 };
};
export const towerBow = (t0: number) => { const t = clock(t0); return t < T.besok - 0.1 && t >= T.menara ? 1.35 * fall(t, T.menaraN - 0.35, 0.5) + 0.12 * Math.exp(-(t - T.menaraN) * 5) * Math.sin((t - T.menaraN) * 22) * (t > T.menaraN + 0.15 ? 1 : 0) : 0; };
export const peakBow = (t0: number) => { const t = clock(t0); return t < T.besok - 0.1 ? 1.25 * sg(t, T.gunungN - 0.75, T.gunungN + 0.2) : 0; };
/** the finger from the sky: the height of its tip over the square */
export const finger = (t0: number) => { const t = clock(t0), on = t > T.tangan - 0.2 && t < T.naik + 0.6; return { on, y: t < T.kali - 0.1 ? mix(330, 34, sg(t, T.tangan - 0.1, T.nutup + 0.4)) - 4 * sg(t, T.buang, T.terusL) : mix(30, 420, ez((t - T.kali + 0.1) / 1.3)) }; };

// ---------- the giants ----------
export type G = { p: V3; ry: number; pose: string; k: number; eye: "slit" | "wide" | "shut"; visible: boolean; tilt: number };
const HOOK: [V3, number][] = [[[0, 0, -66], 0], [[-25, 0, -46], 0.22], [[25, 0, -46], -0.22], [[-24, 0, -100], 0.1], [[24, 0, -100], -0.1]];
/** kneeling round the hero, and flat on their faces */
const RING: [V3, number][] = [[[0, 0, -30], 0], [[-27, 0, 0], E], [[27, 0, 0], -E], [[-25, 0, -44], E * 0.62], [[25, 0, -44], -E * 0.62]];
const PRONE: [V3, number][] = [[[0, 0, -66], 0], [[-52, 0, 0], E], [[52, 0, 0], -E], [[-56, 0, -42], E], [[56, 0, -42], -E]];
export const QUEUE: V3[] = [[-2.4, 0, -13], [2.2, 0, -29], [-2.2, 0, -45], [2.0, 0, -61], [-1.6, 0, -77]];
export function giantOf(i: number, t0: number): G {
  const t = clock(t0), g = (q: [V3, number], pose: string, k = 0, eye: G["eye"] = "slit", tilt = 0): G => ({ p: q[0], ry: q[1], pose, k, eye, visible: true, tilt });
  if (t < T.alun - 0.1) return g(HOOK[i], i === 3 && t > T.tiap - 0.2 && t < T.satuKota ? "horn" : i === 4 && t > T.tiang - 0.2 ? "loom" : "loom", i === 3 ? sg(t, T.tiap, T.bunyi - 0.1) : 0);
  if (t < T.siang - 0.1) return { ...g(HOOK[i], "loom"), visible: false };
  if (t < T.dia - 0.12) {
    if (i === 0) return g([[0, 0, -40], 0], t < T.pertama - 0.1 ? "loom" : t < T.tunduk1 - 0.12 ? "look" : t < T.aku1 ? "order" : t < T.duar1 ? "loom" : "flinch", t < T.pertama ? 0 : t < T.tunduk1 - 0.12 ? sg(t, T.nengok - 0.35, T.nengok + 0.1) : t < T.duar1 ? sg(t, T.tunduk1 - 0.1, T.tunduk1 + 0.12) : sg(t, T.duar1, T.duar1 + 0.15) * (1 - 0.7 * sg(t, T.duar1 + 1, T.duar1 + 2)));
    return g(HOOK[i], i === 4 && t < T.akuLagi ? "horn" : "loom", 1);
  }
  if (t < T.kedua - 0.15) return i === 0 ? g([[0, 0, -26], 0], t < T.pecah ? "hammer" : t < T.palunya - 0.1 ? "hammer" : "stick", t < T.palunya - 0.1 ? 0 : 1, t < T.pecah ? "slit" : "wide") : g(HOOK[i], "loom");
  if (t < T.ketiga - 0.12) return i === 1 ? g([[0, 0, -34], 0], "throw", 0) : i === 0 ? g([[25, 0, -46], -0.22], "loom", 0, "wide") : i === 2 ? { ...g(HOOK[i], "loom"), visible: false } : g(HOOK[i], "loom");
  if (t < T.akuCuma - 0.12) return i === 2 ? g([[0, 0, -31], 0], t < T.nggakApa ? "fire" : "loom", sg(t, T.ketiga, T.api - 0.05)) : i === 0 ? g([[25, 0, -46], -0.22], "loom", 0, "wide") : i === 1 ? g(HOOK[1], "loom", 0, "wide") : g(HOOK[i], "loom");
  if (t < T.limaT - 0.12) {
    const k = fall(t, T.TUNDUK + 0.1, T.bum - T.TUNDUK - 0.06), sh = i === 0 && t > T.besar - 0.3 && t < T.tiarap ? 1 : 0;
    if (i === 0 && t >= T.besar - 0.15) return g([[0, 0, -22], 0], t < T.keAtas - 0.05 ? "shiver" : t < T.tiarap - 0.15 ? "lookup" : "whisper", t < T.keAtas ? 1 : sg(t, T.keAtas - 0.05, T.atas), "wide");
    void sh; return g(RING[i], "kneel", k, k > 0.5 ? "wide" : "slit");
  }
  if (t < T.besok - 0.1) return g(PRONE[i], "prone", 0, "shut", E * fall(t, T.limaT - 0.1 + 0.05 * i, 0.4) * 0.97);
  if (t < T.sekarang2 - 0.1) return g([QUEUE[i], 0], "queue", i, "wide");
  return g(RING[i], "kneel", fall(t, T.tundukA, 0.35), "shut");
}
/** the building in the air: where its foot's centre is, how it is turned */
export const block = (t0: number) => {
  const t = clock(t0), H: V3 = [0, 4.35, Z2 - 0.4], A: V3 = [0, 34, -27];
  if (t < T.kedua - 0.15 || t > T.ketiga + 0.5) return { visible: t >= T.ketiga - 0.2, p: LOT, r: [0, E, 0] as V3 };
  if (t < T.lempar) return { visible: true, p: [0, 37 + 0.3 * Math.sin(t * 9), -34] as V3, r: [0, 0, 0.05 * Math.sin(t * 7)] as V3 };
  if (t < T.tangkap) { const u = (t - T.lempar) / (T.tangkap - T.lempar), p = lerp(A, H, u); return { visible: true, p: [p[0], p[1] + 16 * u * (1 - u), p[2]] as V3, r: [6.6 * u * (1 - u) + 0.34 * u, 0.5 * u, 0.4 * u] as V3 }; }
  const k = 1 - Math.exp(-(t - T.tangkap) * 7), w = Math.exp(-(t - T.tangkap) * 3.2) * Math.cos((t - T.tangkap) * 17);
  if (t < T.taruh - 0.1) return { visible: true, p: H, r: [0.34 * (1 - k) + 0.1 * w, 0.5, 0.4 * (1 - k) + 0.07 * w] as V3 };
  const u = sg(t, T.taruh - 0.1, T.pinggir + 0.12), q = lerp([-3, 4.4, 6], LOT, u); return { visible: true, p: [q[0], Math.max(LOT[1], q[1] + 9 * u * (1 - u)), q[2]] as V3, r: [0, mix(0.5, E, u), 0.12 * Math.sin(N * u)] as V3 };
};
export const BLOCK_DOWN = T.pinggir + 0.12;

// ---------- the people ----------
export type Who = "hero" | "barber" | "client" | "groom" | "bride" | "seller" | "c0" | "c1" | "c2" | "c3" | "c4" | "c5" | "c6" | "c7" | "c8" | "c9" | "c10" | "c11";
export const CROWD: Who[] = ["c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "c11"], PEOPLE: Who[] = ["barber", "client", "groom", "bride", "seller", ...CROWD];
export type P = { p: V3; ry: number; visible: boolean; pose: string; face: string; dist?: number; k?: number; tilt?: number; roll?: number };
const HIDE: P = { p: [0, -90, 0], ry: 0, visible: false, pose: "stand", face: "smile" };
const at = (p: V3, ry: number, pose = "stand", face = "smile", o: Partial<P> = {}): P => ({ p, ry, visible: true, pose, face, ...o });
const go = (a: V3, c: V3, t: number, t0: number, t1: number, face = "smile", pose = "walk"): P => { const u = cl((t - t0) / (t1 - t0)); return { p: lerp(a, c, u), ry: Math.atan2(c[0] - a[0], c[2] - a[2]), visible: true, pose: u >= 1 ? "stand" : pose, face, dist: u * Math.hypot(c[0] - a[0], c[2] - a[2]) }; };
/** a person who goes flat: the body turns about the feet, face to the asphalt */
const down = (p: P, k: number): P => (k <= 0 ? p : { ...p, p: [p.p[0], p.p[1] + 0.36 * k, p.p[2]], pose: "drop", k, face: k < 0.9 ? "shock" : "tahan", tilt: 1.53 * k, roll: 0 });
/** the twelve near ones: x, z, which way, a walk or a chat */
const LANE: [number, number, number, 0 | 1][] = [[-5.6, -5.5, 0.5, 0], [6.6, -7.5, -0.4, 0], [-7.0, -12, 0.2, 1], [6.8, -13.5, -2.6, 1], [3.2, -15, 0.1, 1], [-3.6, -17, 2.9, 1], [-6.4, 5.4, 1.4, 0], [6.2, 5.8, -1.3, 0], [-6.0, -23, 0.3, 1], [5.8, -25, -2.8, 1], [8.0, -1.4, -1.2, 0], [-7.4, -1.4, 1.3, 0]];
const armoured = (t: number) => t >= T.pasang && t < T.besok - 0.1;
export const wears = (t0: number) => armoured(clock(t0));
export const visor = (t0: number) => { const t = clock(t0); return sg(t, T.oh - 0.15, T.oh + 0.12); };

export function placeOf(w: Who, t0: number): P {
  const t = clock(t0);
  if (w === "hero") {
    const lick = (a: number, z: number): Partial<P> => ({ k: 0.5 + 0.5 * Math.sin((cl((t - a) / (z - a)) * 2 - 0.25) * 2 * N) });
    if (t < T.cukur0) return at(SPOT, 0, "lick", t > T.cuma ? "datar" : "smile", lick(T.cuma - 0.1, T.zirah));
    if (t < T.alun) return HIDE;
    if (t < T.siang - 0.1) return HIDE;
    if (t < T.akuLagi - 0.12) return t < T.terompet2 - 0.2 ? { ...go([1.6, Y, 13.5], [0.2, Y, 4.2], t, T.siang - 0.6, T.terompet2 - 0.1, "smile"), pose: "stroll" } : at([0.2, Y, 4.2], N, "lick", "datar", { k: 0.2 });
    if (t < T.aku1 - 0.1) return at(SPOT, N, "lick", t < T.pertama ? "smile" : "datar", t < T.pertama ? lick(T.akuLagi, T.pertama) : { k: t > T.tunduk1 + 0.3 ? 1 : 0.2 });
    if (t < T.selangkah2 - 0.12) { const u = sg(t, T.aku1 + 0.05, T.duar1 - 0.02); return at([0, Y, mix(SPOT[2], Z1, u)], N, "step", "datar", { k: cl((t - T.aku1 - 0.05) / (T.duar1 - T.aku1 - 0.05)) }); }
    if (t < T.dia - 0.12) { const u = sg(t, T.selangkah2 + 0.05, T.duar2 - 0.02); return at([0, Y, mix(Z1, Z2, u)], N, "step", "datar", { k: cl((t - T.selangkah2 - 0.05) / (T.duar2 - T.selangkah2 - 0.05)) }); }
    const Q: V3 = [0, Y, Z2];
    if (t < T.kedua - 0.15) return at(Q, N, "lick", t < T.kena ? "datar" : t < T.kena + 0.25 ? "tahan" : "datar", { k: t < T.kena ? 0.15 : t < T.yang ? 0.1 : lick(T.pecah + 0.1, T.kedua).k, roll: 0 });
    if (t < T.taruh - 0.1) return at(Q, N, t < T.tangkap - 0.22 ? "lick" : "catch", t < T.tangkap - 0.2 ? "datar" : t < T.tangkap + 0.35 ? "tahan" : "datar", { k: t < T.tangkap - 0.22 ? 0 : sg(t, T.tangkap - 0.22, T.tangkap - 0.02) });
    if (t < T.ketiga - 0.12) return t < T.biar - 0.1 ? at([mix(-2.4, -9.2, sg(t, T.taruh, T.pinggir)), Y, mix(6.6, 12.5, sg(t, T.taruh, T.pinggir))], -E + 0.35, "place", "datar", { k: sg(t, T.pinggir - 0.1, T.pinggir + 0.15) }) : at([-9.2, Y, 12.5], -0.5, "dust", "smile", { k: 1 });
    if (t < T.tapi - 0.1) return at(Q, N, t < T.api - 0.1 ? "lick" : "calm", t < T.nggakApa - 0.1 ? "datar" : t < T.nggakApa + 0.6 ? "blink" : "datar", { k: 0.1 });
    if (t < T.akuCuma - 0.12) return at(Q, N, t < T.nah - 0.1 ? "sad" : "fume", t < T.leleh ? "cemas" : t < T.nah - 0.1 ? "sad" : t < T.sekarang ? "datar" : "kesal", { k: sg(t, T.sekarang, T.kesal + 0.3) });
    if (t < T.besar - 0.15) return at(Q, N, t < T.TUNDUK ? "fume" : "command", t < T.TUNDUK - 0.03 ? "kesal" : t < T.TUNDUK + 0.45 ? "bentak" : "kesal", { k: t < T.TUNDUK ? 1 : sg(t, T.TUNDUK - 0.02, T.TUNDUK + 0.08) });
    if (t < T.terus - 0.1) return at(Q, N, t < T.keAtas ? "calm" : "calm", t < T.tapiM ? "kesal" : t < T.tiarap ? "bingung" : "cemas");
    if (t < T.kosong - 0.12) return at(Q, N, t < T.adaMata + 0.5 && t > T.terus ? "lookup" : t > T.diAku - 0.15 ? "lookup" : "calm", t < T.diAku ? "shock" : t > T.kamu2 ? "bingung" : "datar");
    if (t < T.keenam - 0.12) return at(Q, N, t < T.sepatu - 0.1 ? "lookup" : t < T.kecil ? "startle" : t < T.oh - 0.2 ? "open" : "hands", t < T.kecil ? "shock" : t < T.pas ? "tahan" : "datar", { k: t < T.kecil ? 1 : t < T.pasang ? sg(t, T.kecil, T.pasang - 0.1) : t < T.oh - 0.2 ? 1 - 0.6 * sg(t, T.pasang + 0.1, T.pas) : sg(t, T.oh, T.oh + 0.4) });
    if (t < T.akuItu - 0.15) return HIDE;                                                       // the flash back
    if (t < T.buang - 0.12) return at(Q, N, t < T.pantes - 0.1 ? "me" : t < T.tangan - 0.15 ? "tap" : "lookup", t < T.pantes - 0.1 ? "bingung" : t < T.tangan - 0.15 ? "bangga" : "datar", { k: sg(t, T.akuItu, T.akuItu + 0.25) });
    if (t < T.terusL - 0.1) return at(Q, N * 0.72, "toss", "datar", { k: cl((t - T.buang - 0.25) / 0.45) });
    if (t < T.duar3 + 0.02) return at(Q, N, "crouch", "kesal", { k: sg(t, T.terusL, T.lompat + 0.35) });
    if (t < T.depan - 0.1) { const u = t - T.duar3; return at([0, Y + 150 * u * u + 40 * u, Z2 - 8 * u], N, "fly", "bentak", { visible: u < 1.6 }); }
    if (t < T.besok - 0.1) { const b = 0.25 * Math.sin(t * 1.7), k = sg(t, T.TUNDUK2 - 0.03, T.TUNDUK2 + 0.12); return at([SHARD[0], SHARD[1] + b, SHARD[2]], N, t < T.TUNDUK2 - 0.03 ? "brave" : t < T.dan ? "command" : "calm", t < T.TUNDUK2 - 0.03 ? "datar" : t < T.TUNDUK2 + 0.5 ? "bentak" : t < T.dan ? "datar" : "bangga", { k: k * (1 - 0.7 * sg(t, T.lutut, T.lutut + 0.5)) }); }
    if (t < T.sekarang2 - 0.1) return at([1.0, Y, 5.4], 0.9, "lick", t < T.limaA ? "happy" : "bangga", { k: 0.5 + 0.5 * Math.sin((t - T.besok) * 4.6) });
    if (t < T.akuTiarap - 0.02) return at(SPOT, t < T.kubilang - 0.15 ? 0 : N * 1.16 , t < T.tundukA ? "lick" : t < T.kecuali ? "proud" : t < T.tundukAyam - 0.05 ? "lick" : t < T.ayamnya - 0.1 ? "point" : t < T.duar4 ? "lick" : "startle", t < T.kecuali ? (t < T.tundukA ? "smile" : "bangga") : t < T.tundukAyam ? "bingung" : t < T.tundukAyam + 0.4 ? "bentak" : t < T.duar4 ? (t < T.maju ? "datar" : "cemas") : "shock", { k: t < T.tundukAyam ? 0.15 : t < T.ayamnya ? sg(t, T.tundukAyam - 0.05, T.tundukAyam + 0.1) : t < T.duar4 ? 0 : 1 });
    return down(at(SPOT, 0, "stand", "shock"), fall(t, T.akuTiarap + 0.02, 0.22));
  }
  if (w === "barber" || w === "client") { if (t < T.cukur0 - 0.12 || t > T.nikah0) return HIDE; const k = fall(t, T.cukur + 0.02 + (w === "client" ? 0.1 : 0), 0.24); return w === "client" ? (k > 0 ? down(at([CHOP[0] - 1.3, 0.16, CHOP[2] + 1.6 * k + 0.2], -0.35), k) : at([CHOP[0], 0.5, CHOP[2]], 0, "sit", "happy")) : down(at([CHOP[0] + 1.75, 0.16, CHOP[2] - 0.2], k > 0 ? 0.3 : -E + 0.4, "cut", "smile"), k); }
  if (w === "groom" || w === "bride") { if (t < T.nikah0 - 0.1 || t > T.tiang) return HIDE; const x = w === "groom" ? 0.95 : -0.95, k = fall(t, T.nikah + 0.02 + (w === "bride" ? 0.09 : 0), 0.24); return down(at([x, 0.62, WED[2] + 0.4 + 0.5 * k], -x * 0.22 * (1 - k), "handhold", "happy", { k: x > 0 ? 1 : -1 }), k); }
  if (w === "seller") return t >= T.besok - 0.1 && t < T.sekarang2 - 0.1 ? at([CART[0] + 0.6, Y, CART[2] - 1.9], -0.5, "serve", t < T.limaA ? "tahan" : "cemas", { k: sg(t, T.besok, T.ganti) }) : HIDE;
  const i = CROWD.indexOf(w), [x, z, ry, walks] = LANE[i];
  if (t > T.cukur0 - 0.1 && t < T.alun - 0.1 || t > T.alun - 0.1 && t < T.siang - 0.1) return HIDE;
  if (t > T.runtuh0 && t < T.besok - 0.1) return HIDE;
  if ((t > T.besok - 0.1 && t < T.sekarang2 - 0.1) && (Math.abs(x) < 6.5 || z < -9)) return HIDE;
  const s = tau(t0), span = 7, f = walks ? (((1.9 * s + i * 3.3) % (2 * span)) + 2 * span) % (2 * span) : 0, fwd = f < span, zz = walks ? z + (fwd ? f : 2 * span - f) - span / 2 : z;
  return down(walks ? at([x, Y, zz], fwd ? 0 : N, "walk", i % 2 ? "smile" : "happy", { dist: 1.9 * s + i }) : at([x, Y, z], ry, "chat", i % 2 ? "smile" : "happy"), flat(t0, Math.hypot(x, zz + 40)));
}
/** the hen: she stands when everybody lies; only at the end does anybody notice */
export const hen = (t0: number) => {
  const t = clock(t0), k = cl((t - T.maju) / (T.duar4 - T.maju - 0.02)), vis = t < T.zirah || (t > T.siang - 0.1 && t < T.kedua) || (t > T.kotaT && t < T.kosong) || t > T.besok - 0.1;
  const p: V3 = t > T.besok - 0.1 && t < T.sekarang2 - 0.1 ? [-3.8, Y, 1] : t > T.siang - 0.1 && t < T.kedua ? [2.5, Y, -6.6] : t > T.kotaT && t < T.kosong ? [3.1, Y, -4.4] : [HEN[0] + 0.7 * ez(k), Y, HEN[2] + 0.95 * ez(k)];
  const peck = (((t * 0.55) % 1) + 1) % 1, look = t >= T.kecuali - 0.2 ? 1 : 0;
  return { visible: vis, p, ry: look ? mix(-0.5, 0.62, sg(t, T.nengokA - 0.05, T.nengokA + 0.18)) : 0.5, head: look ? 0 : Math.max(0, Math.sin(peck * 2 * N) - 0.6) * 2, lift: Math.sin(N * k), k };
};
/** the ice pop: how much is left, and whether he holds it */
export const pop = (t0: number) => { const t = clock(t0), after = t > T.besok - 0.1 || t < T.siang - 0.1; return { on: after ? t < T.akuTiarap : t < T.buang + 0.62, left: after ? 1 : 1 - sg(t, T.tapi - 0.3, T.leleh + 0.15), stick: !after && t >= T.leleh + 0.15, thrown: !after && t > T.buang + 0.62 && t < T.sampah + 0.12 }; };

// ---------- the armour that comes to him ----------
export type Piece = "bootL" | "bootR" | "gauntL" | "gauntR" | "chest" | "helm";
export const PIECES: Piece[] = ["bootL", "bootR", "gauntL", "gauntR", "chest", "helm"];
/** when each arrives, and where it waits, giant-size, before it shrinks onto him */
export const WAIT: Record<Piece, { t: number; p: V3; r: V3 }> = {
  bootL: { t: T.sepatu, p: [-5.4, 8.0, 1.5], r: [0, N, 0] }, bootR: { t: T.sepatu + 0.16, p: [5.4, 8.0, 1.5], r: [0, N, 0] }, gauntL: { t: T.sarung, p: [-8.4, 20, 1], r: [0.2, N, 0.25] }, gauntR: { t: T.sarung + 0.14, p: [8.4, 20, 1], r: [0.2, N, -0.25] },
  chest: { t: T.sarung + 0.45, p: [0, 13.5, 13], r: [0.1, N, 0] }, helm: { t: T.helm + 0.05, p: [0, 24, 3], r: [0.12, N, 0] },
};

// ---------- the shots: from, what, the lens [x, y, z], what it looks at, the lens angle; it eases from the first pair to the second ----------
export type Cam = { pos: V3; look: V3; fov: number };
type Pair = [V3, V3];
export type Shot = { from: number; what: string; r: number; eye: number; cam: (t: number) => Cam };
const SH: [number, string, Pair, Pair?, number?, number?, number?][] = [];
const shot = (from: number, what: string, a: Pair, c?: Pair, fov = 46, r = 26, eye = 1) => { SH.push([from, what, a, c, fov, r, eye]); };
const h0 = Z2;
shot(-1, "five giants over the avenue; everybody goes flat but me", [[1.1, 2.2, 13.8], [0, 7.6, -30]], [[0.7, 2.1, 12.2], [0, 7.4, -30]], 56, 60);
shot(T.cuma - 0.1, "me, an ice pop", [[-2.3, 1.6, 9.4], [0.1, 4.1, 0]], [[-1.7, 1.5, 7.9], [0.1, 3.9, 0]], 50, 60);
shot(T.zirah - 0.1, "black armour, spike by spike", [[-7, 14, -47], [0, 19, -66]], [[-5, 23, -48], [0, 26.5, -66]], 48, 60);
shot(T.mata - 0.1, "red eyes light up", [[2.6, 29, -48], [0, 32, -66]], [[1.6, 30, -53], [0, 32, -66]], 40, 60);
shot(T.tinggi - 0.1, "higher than the houses", [[-9, 23, 34], [3, 23, -60]], [[-6, 34, 30], [2, 21, -60]], 54, 100);
shot(T.tiap - 0.12, "the war horn", [[-3, 26, -68], [-21, 29, -88]], [[-4.5, 27, -70], [-21, 29.5, -87]], 58, 60);
shot(T.satuKota - 0.1, "the whole city drops", [[0, 9.5, 9], [0, 1.5, -20]], [[0, 7.0, 6], [0, 1.5, -18]], 54, 60);
shot(T.cukur0 - 0.12, "half a haircut", [[6.0, 3.6, -7.2], [10.4, 1.9, -14]], [[6.6, 3.2, -8.0], [10.2, 1.4, -13.4]], 46);
shot(T.nikah0 - 0.1, "a wedding", [[1.6, 3.7, 38.6], [0, 2.8, 27]], [[0.9, 3.4, 37.0], [0, 2.3, 27]], 46);
shot(T.tiang - 0.12, "a power pole bends too", [[2.6, 4.0, -38.5], [10, 7.6, -52]], [[3.2, 3.6, -39.5], [9.4, 5.6, -52]], 54, 40);
shot(T.katanya - 0.1, "it looked like it was resisting", [[2.8, 1.7, -41], [7.4, 5.4, -50.6]], [[3.4, 1.5, -42.4], [7.0, 4.6, -50.6]], 54);
shot(T.alun - 0.1, "the square, the empty armour", [[13, 7, -66], [0, 13, -105]], [[9, 6, -73], [0, 13, -105]], 52, 60);
shot(T.punya - 0.15, "nobody inside", [[5.5, 20, -85], [0, 19.5, -104]], [[2.5, 20, -90.5], [0, 20, -104]], 44, 40);
shot(T.telapak - 0.12, "burnt soles", [[8.6, 5.2, -72], [4.6, 4.2, -90]], [[7.2, 4.8, -76.5], [5.0, 4.2, -90]], 46, 40);
shot(T.siang - 0.12, "one noon", [[6.4, 5.4, 25], [-0.4, 3.4, -4]], [[4.6, 4.4, 19.6], [-0.2, 3.6, -4]], 54, 60);
shot(T.terompet2 - 0.28, "the horn again, everybody down", [[-4.2, 3.8, 14.6], [0.6, 3.0, -6]], [[-3.4, 3.4, 13.2], [0.5, 3.0, -6]], 54, 60);
shot(T.akuLagi - 0.12, "I am eating my ice pop", [[-1.2, 2.7, -4.4], [0, 2.4, 2]], [[-0.8, 2.7, -3.4], [0, 2.5, 2]], 44, 40);
shot(T.pertama - 0.12, "the first giant turns", [[4.6, 24, -14], [0, 29, -40]], [[3.4, 26, -17], [0, 30.4, -40]], 44, 60);
shot(T.kamu - 0.14, "you", [[4.5, 27, -24], [0, 2, 0]], [[3.4, 22, -18], [0, 2, 1]], 40, 60);
shot(T.tunduk1 - 0.12, "bow!", [[-3.6, 6.5, -16], [0, 24, -40]], [[-3.0, 7.5, -18], [0, 25.5, -40]], 58, 60);
shot(T.aku1 - 0.1, "one step", [[4.6, 1.0, 0.2], [0, 1.0, 0.6]], [[4.0, 0.8, -0.2], [0, 1.0, 0.1]], 44, 30);
shot(T.duar1 + 0.5, "lightning from under my shoe", [[-7, 5.2, 13], [0.2, 5.4, -6]], [[-5.8, 4.6, 11.4], [0.2, 5.6, -6]], 60, 60);
shot(T.selangkah2 - 0.12, "another step", [[1.4, 0.75, -8.6], [0, 2.4, 0]], [[1.1, 0.7, -7.6], [0, 2.4, -1]], 50, 40);
shot(T.dia - 0.12, "a hammer as big as a bus", [[3.6, 1.3, 9], [0, 17.5, -18]], [[3.0, 1.2, 7.4], [0, 18.5, -18]], 62, 60);
shot(T.kena - 0.45, "on my head", [[-8.6, 3.2, -12], [0.2, 6.0, -1.6]], [[-8.0, 3.0, -11.4], [0.2, 5.2, -1.8]], 54, 40);
shot(T.yang - 0.08, "what breaks is the hammer", [[4.0, 2.5, -9.6], [0, 5.2, h0]], [[3.4, 2.4, -8.6], [0, 4.4, h0]], 50, 40);
shot(T.palunya + 0.12, "a stick", [[7.5, 17, -1], [2.2, 26.4, -26]], [[6.4, 18, -3], [2.2, 27.6, -26]], 52, 60);
shot(T.kedua - 0.15, "the second giant takes a building", [[5.4, 2.0, 4], [0, 27, -34]], [[4.6, 2.0, 2], [0, 29, -34]], 66, 60);
shot(T.lempar + 0.22, "it flies at me", [[2.6, 2.8, 9.5], [0, 9, -14]], [[2.2, 2.6, 8.2], [0, 7.4, -10]], 60, 40);
shot(T.tangkap + 0.55, "one hand", [[-3.4, 1.2, -12], [0, 5.6, -2.2]], [[-2.8, 1.1, -10.8], [0, 5.2, -2.2]], 60, 40);
shot(T.taruh - 0.12, "put down at the side", [[9, 7.2, 30], [-9, 6.4, 11]], [[7, 6.4, 28], [-10, 6, 12]], 54, 50);
shot(T.biar - 0.12, "out of the way", [[-4.4, 2.6, 21.4], [-9.6, 3.0, 12.5]], [[-5.0, 2.6, 20.0], [-9.6, 3.0, 12.5]], 46, 40);
shot(T.ketiga - 0.12, "the third one breathes in", [[4.6, 14, -8], [0, 27, -31]], [[3.4, 17, -11], [0, 29, -31]], 54, 60);
shot(T.api - 0.08, "fire", [[7.4, 5.0, 11], [-1.0, 7.4, -8]], [[8.2, 6.4, 13], [-1.0, 7.0, -8]], 58, 50);
shot(T.nggakApa - 0.12, "I am fine", [[1.8, 2.5, -9.8], [0, 2.5, h0]], [[1.0, 2.6, -7.8], [0, 2.6, h0]], 44, 30);
shot(T.tapi - 0.12, "my ice pop melts", [[2.7, 2.6, -7.2], [0.42, 2.25, -2.7]], [[2.2, 2.4, -6.4], [0.42, 2.15, -2.7]], 40, 30);
shot(T.nah - 0.12, "now I am annoyed", [[0.9, 2.0, -11.5], [0, 3.4, h0]], [[0.4, 2.2, -7.4], [0, 2.9, h0]], 46, 30);
shot(T.akuCuma - 0.12, "one word", [[-4.6, 2.9, -6.6], [0, 2.6, -2.2]], [[-3.0, 2.8, -7.0], [0, 2.65, -2.2]], 42, 30);
shot(T.TUNDUK - 0.12, "bow.", [[0.3, 2.3, -8.2], [0, 2.9, h0]], [[0.25, 2.3, -7.4], [0, 2.95, h0]], 44, 40);
shot(T.bum - 0.16, "five knees at once", [[0, 38, 50], [0, 4, -20]], [[0, 44, 57], [0, 4, -20]], 54, 100);
shot(T.jatuh - 0.12, "on their knees", [[-7.4, 2.6, 13], [1.4, 9.2, -24]], [[-6.4, 2.4, 11], [1.4, 9.4, -24]], 58, 60);
shot(T.menara - 0.12, "the tower bows", [[5, 6, -76], [33, 34, -118]], [[6, 5.4, -78], [31, 28, -118]], 62, 80);
shot(T.gunung - 0.12, "the mountain bows", [[26, 66, 70], [-8, 34, -240]], [[22, 72, 84], [-12, 38, -240]], 46, 120);
shot(T.besar - 0.15, "the biggest one is shaking", [[7.4, 3.8, 6.4], [0, 12.5, -20]], [[6.4, 3.8, 4.8], [0, 13, -20]], 58, 60);
shot(T.tapiM - 0.1, "his eyes are not on me", [[2.6, 14, 1], [0, 18, -16]], [[1.8, 15, -2.5], [0, 18.4, -16]], 44, 60);
shot(T.keAtas - 0.1, "they are on the sky", [[5, 34, 2], [0, 18, -17]], [[3.6, 37, -3], [0, 19, -17]], 48, 60);
shot(T.tiarap - 0.14, "get down", [[-7.6, 2.8, 5.2], [0.6, 8.2, -9]], [[-6.8, 2.6, 4.2], [0.6, 7.6, -9]], 62, 60);
shot(T.kami - 0.12, "so nobody would see you", [[9.5, 6.4, 12], [-1.5, 0.9, -6]], [[7.4, 5.0, 9.6], [-1.5, 0.9, -8]], 52, 60);
shot(T.biarK + 0.1, "from up there", [[2.4, 13, 6], [0, 2, -14]], [[3.0, 25, 10], [0, 2, -16]], 52, 60);
shot(T.terus - 0.1, "the sky cracks", [[-2.4, 2.4, 12], [0.6, 26, -36]], [[-2.0, 2.4, 10.6], [0.6, 27, -36]], 62, 60, 0.95);
shot(T.balik + 0.55, "something is behind it", [[1.4, 2.6, 13], [0.4, 27, -36]], [[1.2, 2.6, 11], [0.4, 29, -36]], 56, 60, 1.0);
shot(T.satuMata - 0.1, "one eye as wide as the city", [[0, 62, 120], [0, 88, -140]], [[0, 56, 104], [0, 84, -140]], 60, 120, 1.0);
shot(T.dulu - 0.1, "only the sixth dared", [[-9, 5, -78], [0, 15, -105]], [[-7, 5, -83], [0, 16, -105]], 54, 60, 0.8);
shot(T.pulang - 0.12, "only his armour came home", [[4.6, 18, -86], [0, 19.4, -104]], [[3.0, 18.5, -89], [0, 19.6, -104]], 44, 40);
shot(T.kotaT - 0.1, "the whole city flat", [[-20, 58, 26], [0, 0, -52]], [[-10, 54, 18], [0, 0, -54]], 52, 100);
shot(T.limaT - 0.12, "five giants flat", [[10, 24, 36], [0, 4, -20]], [[7, 20, 30], [0, 4, -20]], 56, 80);
shot(T.muter - 0.1, "it searches the backs", [[-4.4, 4.8, 7.4], [0, 3.4, -26]], [[-3.8, 4.2, 6.0], [0, 3.8, -26]], 56, 60, 0.9);
shot(T.berhenti - 0.3, "it stops", [[7, 30, 9], [0, 1, h0]], [[5, 21, 5.4], [0, 1.4, h0]], 46, 40);
shot(T.diAku - 0.12, "on me", [[-1.8, 1.6, -9.6], [0.3, 3.4, h0]], [[-1.4, 1.6, -8.4], [0.3, 3.2, h0]], 48, 40);
shot(T.melotot0 - 0.12, "it stares", [[0, 40, 0], [0, 78, -96]], [[0, 40, -4], [0, 78, -96]], 58, 60, 1.15);
shot(T.kamu2 - 0.14, "you... again?", [[2.2, 1.3, 5.6], [0.3, 13.4, -22]], [[1.8, 1.2, 4.4], [0.3, 13.8, -22]], 64, 60, 0.95);
shot(T.kosong - 0.12, "the empty armour shakes", [[7, 5, -80], [0, 14, -104]], [[5.6, 5, -83], [0, 15, -104]], 52, 50, 0.8);
shot(T.terbang - 0.06, "it takes off", [[2.6, 3.4, 5.4], [0, 12, -40]], [[2.4, 3.4, 4.6], [0, 13, -34]], 62, 60, 0.8);
shot(T.sepatu - 0.14, "its boots", [[-1.2, 2.2, -20.5], [0, 6.0, 0]], [[-1.0, 2.2, -19.6], [0, 6.0, 0]], 62, 40);
shot(T.sarung - 0.12, "its gloves", [[2.0, 2.4, -22.5], [0, 12.2, 0]], [[1.7, 2.4, -21.6], [0, 12.8, 0]], 68, 40);
shot(T.helm - 0.12, "its helmet", [[-1.4, 1.5, -13.5], [0, 14.6, 1]], [[-1.2, 1.5, -12.8], [0, 13.8, 1]], 66, 40);
shot(T.kecil - 0.1, "they shrink", [[2.8, 3.8, -23], [0, 10.4, 0]], [[1.6, 2.6, -11], [0, 3.4, h0]], 58, 40);
shot(T.pas - 0.1, "a perfect fit", [[-3.2, 1.3, -8.0], [0, 2.4, h0]], [[-2.4, 1.3, -7.6], [0, 2.4, h0]], 46, 30);
shot(T.oh - 0.16, "oh.", [[0.5, 2.8, -6.6], [0, 2.8, h0]], [[0.3, 2.8, -5.9], [0, 2.85, h0]], 40, 30);
shot(T.keenam - 0.14, "the sixth, falling", [[0, 5, 4], [0, 42, -52]], [[0, 4, 2], [0, 24, -44]], 60, 60, 1.0);
shot(T.akuItu - 0.16, "is me", [[1.9, 2.2, -10.2], [0, 2.4, h0]], [[1.4, 2.2, -8.4], [0, 2.4, h0]], 46, 30);
shot(T.pantes - 0.12, "that is why", [[3.4, 1.1, -8.2], [0, 1.7, -2.2]], [[2.8, 1.0, -7.4], [0, 1.6, -2.2]], 48, 30);
shot(T.tangan - 0.14, "a hand comes down", [[3.4, 2.4, 12], [0, 44, -70]], [[3.0, 2.4, 10], [0, 36, -70]], 64, 60, 0.95);
shot(T.jari - 0.12, "one finger covers the square", [[104, 118, 32], [4, 34, -98]], [[92, 104, 24], [4, 32, -98]], 52, 120);
shot(T.buang - 0.12, "the stick goes in the bin", [[6.0, 3.9, 4.6], [0.9, 2.0, -3]], [[5.5, 3.6, 4.0], [1.2, 1.9, -3.1]], 58, 30);
shot(T.terusL - 0.1, "then I jump", [[-2.6, 0.9, -8.4], [0, 1.9, h0]], [[-2.2, 0.8, -7.4], [0, 1.9, h0]], 48, 30);
shot(T.duar3 - 0.04, "the lightning goes up", [[24, 26, 92], [0, 62, -40]], [[20, 24, 104], [0, 74, -40]], 60, 120, 0.8);
shot(T.kali + 0.3, "up through the clouds", [[5, 5, 24], [0, 44, -30]], [[4.4, 5, 28], [0, 50, -30]], 64, 90, 0.95);
shot(T.depan - 0.12, "right in front of its eye", [[2.6, 153, -126], [0, 158, -200]], [[2.2, 152.8, -130], [0, 157, -200]], 54, 40, 2.1);
shot(T.kedip0 - 0.12, "it blinks", [[0, 154, -160], [0, 165, -210]], [[0, 154, -163], [0, 165, -210]], 50, 40, 2.3);
shot(T.bilang - 0.12, "quietly", [[-1.7, 152.9, -157.4], [0, 152.7, -150]], [[-1.0, 152.7, -155.6], [0, 152.8, -150]], 40, 30);
shot(T.TUNDUK2 + 0.22, "into its eye", [[1.9, 154.0, -141], [0, 156.6, -200]], [[2.1, 154.2, -138], [0, 157, -200]], 54, 40, 2.1);
shot(T.runtuh0 - 0.1, "the sky falls down", [[30, 40, 130], [0, 95, -160]], [[24, 36, 142], [0, 100, -160]], 62, 130, 1.0);
shot(T.makhluk - 0.12, "a thing as big as the sky kneels", [[40, 88, 250], [0, 128, -400]], [[30, 80, 276], [0, 128, -400]], 58, 160);
shot(T.kepala - 0.12, "its head above the clouds", [[0, 150, 40], [0, 170, -400]], [[0, 262, 20], [0, 300, -480]], 52, 160);
shot(T.dan - 0.12, "and it bows, to me", [[3.4, 154.8, -132], [0.6, 163, -230]], [[2.7, 154.0, -136], [0.6, 160, -230]], 60, 60);
shot(T.besok - 0.12, "the next day", [[-3.6, 3.4, 14.4], [1.7, 2.6, 3.6]], [[-2.8, 3.2, 13.2], [1.8, 2.7, 3.6]], 48, 40);
shot(T.limaA - 0.12, "five giants in a queue", [[-9, 25, 24], [1, 12, -30]], [[-8, 21, 21], [1, 13, -30]], 58, 90);
shot(T.paling - 0.12, "and the last one, from the sky", [[12, 44, 36], [0, 50, -150]], [[11, 46, 32], [0, 150, -196]], 60, 100);
shot(T.sekarang2 - 0.12, "the city bows to me", [[-1.4, 2.6, 13], [0, 6.4, -16]], [[-0.8, 5.2, 16], [0, 5.6, -16]], 56, 80);
shot(T.kecuali - 0.14, "all but one hen", [[-0.4, 1.5, 4.6], [-3.1, 1.3, -2.6]], [[-1.6, 1.2, 1.6], [-3.2, 1.2, -2.6]], 42, 30);
shot(T.kubilang - 0.12, "bow", [[-5.0, 2.4, -4.6], [0.2, 2.4, 2]], [[-4.4, 2.3, -3.8], [0.1, 2.5, 2]], 46, 30);
shot(T.ayamnya - 0.12, "she turns her head", [[-1.7, 1.0, 1.2], [-3.2, 1.05, -2.6]], [[-2.0, 1.0, 0.6], [-3.2, 1.1, -2.6]], 40, 30);
shot(T.maju - 0.1, "she takes one step", [[-1.2, 1.1, 2.0], [-3.0, 1.0, -2.4]], [[-1.4, 1.0, 1.6], [-2.9, 1.0, -2.2]], 46, 30);
shot(T.duar4 + 0.42, "I go flat at once", [[0.9, 2.2, 13.4], [0, 5.6, -30]], [[0.7, 2.1, 12.6], [0, 5.6, -30]], 56, 60);
export const shots: Shot[] = SH.map(([from, what, a, c, fov, r, eye], i) => ({ from, what, r: r!, eye: eye!, cam: (t: number) => { const end = i + 1 < SH.length ? SH[i + 1][0] : LOOP_AT, u = cl((t - from) / (end - from)), e = 0.5 * u + 0.5 * ez(u); return { pos: lerp(a[0], (c ?? a)[0], e), look: lerp(a[1], (c ?? a)[1], e), fov: fov! }; } }));
export const shotAt = (t0: number): Shot => { const t = clock(t0); let s = shots[0]; for (const x of shots) if (x.from <= t) s = x; return s; };
export const camAt = (t0: number): Cam => shotAt(t0).cam(clock(t0));
