/* Di kota ini, semua orang wajib menimbang auranya: the moments, the scale, the monster, the people and the shot list, all pure (no React, no three.js), in world studs
   (a person 3.4 tall, a storey 6). Every time comes from words.json through `wn(word, about)` (B111, B165).
   The place: one square (x -56..56, z -54..54). In its middle the iron plate of the scale (radius 22), which is the lid of a shaft (radius 23); behind it, at z -34, a dial as high as a
   tower, zero at the bottom. The avenue leaves the square toward +z: that is the way I walk home, always toward the lens. */
import WORDS from "./words.json" with { type: "json" };

export type V3 = [number, number, number];
type W = { w: string; a: number; b: number };
const X = WORDS as W[], key = (s: string) => s.toLowerCase().replace(/[^a-z-]/g, "");
const near = (tok: string, about: number) => { const m = X.filter((w) => key(w.w) === key(tok)); if (!m.length) throw new Error(`word ${tok} not in words.json`); return m.reduce((a, b) => (Math.abs(b.a - about) < Math.abs(a.a - about) ? b : a)); };
const wn = (tok: string, about: number) => near(tok, about).a, wnb = (tok: string, about: number) => near(tok, about).b;

export const T = {
  wajib: wn("wajib", 1.6), nimbang: wn("menimbang", 2), pas: wn("Pas", 3.6), gilir: wn("giliranku", 3.7), jarum0: wn("jarumnya", 4.9), sama: wn("sama", 5.6),
  gede: wn("Timbangannya", 7), alun: wn("alun-alun", 7.8), parkir: wn("Tukang", 8.9), auraP: wn("auranya", 10), truk: wn("truk", 10.8), dia: wn("Dia", 11.5), motor: wn("motor-motor", 12.7), minggir: wn("minggir", 13.2), sate: wn("Tukang", 14.5), paus: wn("paus", 15.8), sekali: wn("Sekali", 16.7), kipas: wn("kipas", 17), naga: wn("naga", 18.1),
  paling: wn("Yang", 19.7), jarot: wn("Bang", 20.8), jubah: wn("Jubahnya", 21.9), padahal: wn("padahal", 23.3), jarumJ: wn("Jarumnya", 24.8), setengah: wn("setengah", 25.5), putar: wn("putaran", 25.8), satuP: wn("Satu", 26.8), penuh: wn("penuh", 27.4), belum: wn("Belum", 28),
  kalau: wn("Kalau", 28.8), tiap: wn("tiap", 30.8), duduk0: wn("duduk", 31.1), bangku: wn("bangkunya", 32.5), patah: wn("patah", 32.9), jadi: wn("Jadi", 33.8), buatku: wn("Satu", 36.1), satuTas: wn("satu", 37), tas: wn("tas", 37.8),
  terus: wn("Terus", 39.3), panggil: wn("dipanggil", 40.2), naik: wn("Aku", 41.2), diem: wn("Jarumnya", 42.3), teriak: wn("Petugasnya", 43.6), nol: wn("Nol", 44.8), ketawa0: wn("Satu", 45.9), ketawa: wn("ketawa", 46.6), aku: wn("Aku", 47.8), oh: wn("Oh", 48.9), ya: wn("Ya", 49.6), pulang0: wn("Terus", 50.4), pulang: wn("pulang", 50.7),
  baru: wn("Baru", 52.2), muterU: wn("petugasnya", 53.8), pelan: wn("Pelan-pelan", 55.7), ternyata: wn("Ternyata", 57), jarumR: wn("jarumnya", 58.3), bukan: wn("bukan", 58.7), jarumM: wn("Jarumnya", 59.9), muter: wn("muter", 60.3), ribu: wn("sembilan", 60.6), terusB: wn("terus", 62), balik: wn("balik", 62.2), nolB: wn("nol", 62.8), nolBe: wnb("nol", 62.8),
  krek: wn("Krek", 63.85), timb: wn("Timbangannya", 64.8), ledak: wn("meledak", 65.2), akuN: wn("Aku", 66.7), nengok: wn("nengok", 67), cilok: wn("Ciloknya", 67.9), panas: wn("panas", 68.7),
  masalah: wn("Masalahnya", 70.6), bukanT: wn("bukan", 71.7), ituT: wn("Itu", 73.2), tutup: wn("tutup", 73.3), bawah: wn("Di", 74.3), monster: wn("monster", 75.5), selama: wn("Selama", 76.6), nyari: wn("nyari", 77.7), cukup: wn("cukup", 78.4), nahan: wn("nahan", 79.1),
  tanah: wn("Tanahnya", 81), jebol: wn("jebol", 81.3), keluar: wn("Keluar", 82.2), tangan: wn("tangan", 82.7), lebih: wn("lebih", 83.5), gedung: wn("gedung", 84.2), jarotL: wn("Bang", 85.1), lompat: wn("lompat", 85.5), ngeluar: wn("ngeluarin", 86.3), aura: wn("auranya", 87), diaM: wn("Dia", 88), mental1: wn("mental", 88.2), nabrak: wn("nabrak", 88.8), bulan: wn("bulan", 89.1), sateM: wn("Tukang", 90), mental2: wn("mental", 90.6), nagaM: wn("Naganya", 91.6), mental3: wn("mental", 92.4),
  cari: wn("Aku", 94), semua: wn("Semua", 95.5), jadiD: wn("Jadi", 97), duduk: wn("duduk", 97.9), diT: wn("di", 98.1), bum: wn("Bum", 99.5), amblas0: wn("Tangannya", 100.4), amblas: wn("amblas", 100.7), awan: wn("Awan", 101.9), belah: wn("kebelah", 102.8), dua: wn("dua", 103.4), satuK: wn("Satu", 104.2), hening: wn("hening", 104.9),
  dari: wn("Dari", 106.9), suara: wn("suara", 107.9), siapa: wn("Siapa", 109.2), atas: wn("atas", 110), lihat: wn("Aku", 111.3), plastik: wn("plastik", 111.7), bentar: wn("Bentar", 113.4), tinggal: wn("Tinggal", 114.5), tiga: wn("tiga", 114.6),
  ngamuk0: wn("Monsternya", 116), ngamuk: wn("ngamuk", 116.4), gedungN: wn("Gedung-gedung", 117.3), naikG: wn("naik", 117.7), jalan: wn("Jalan", 118.5), naikJ: wn("naik", 119), satuKo: wn("Satu", 119.8), langit: wn("langit", 120.8), cumaT: wn("Cuma", 121.7), nggak: wn("nggak", 122.5),
  akhir: wn("Akhirnya", 124), ngintip: wn("ngintip", 125), bukanA: wn("Bukan", 126.8), keTas: wn("Ke", 128), res: wn("Resletingnya", 129.5), buka: wn("kebuka", 129.9), dalam: wn("Di", 131.2), mata: wn("mata", 132.9), merah: wn("merah", 133.1), gemetar0: wn("Monsternya", 134.3), gemetar: wn("gemetar", 134.8), kakak: wn("K-Kakak", 135.8),
  dalamT: wn("Dari", 137.4), jawab: wn("jawab", 139.2), tidur: wn("Tidur", 140.7), turun0: wn("Monsternya", 142.3), turun: wn("turun", 142.8), kota: wn("Kotanya", 144.2), taruh: wn("lagi", 145), lubang: wn("Lubangnya", 145.4), tutupL: wn("tutup", 146.7), dariD: wn("dari", 148),
  besok: wn("Besoknya", 149.9), baruT: wn("baru", 151.5), suruh: wn("Aku", 152.4), kali: wn("kali", 154.1), tanpa: wn("tanpa", 154.6), diem2: wn("Jarumnya", 156.4), lega: wn("Petugasnya", 157.9), nol2: wn("Nol", 159.7), ambil: wn("Aku", 161.3), tasku: wn("tasku", 161.8), jalanP: wn("terus", 162.7), baru2: wn("Baru", 164.3), krek2: wn("krek", 166.1), end: wnb("krek", 166.1),
};
export const LOOP_AT = T.end, TOTAL = LOOP_AT + 0.7;                          // the 0.7 s outro: the 0.7 s that come before frame 0 (B191)
export const clock = (t: number) => (t >= LOOP_AT ? t - TOTAL : t);

const N = Math.PI, H = Math.PI / 2, cl = (u: number) => Math.min(1, Math.max(0, u));
export const ez = (u: number) => { const x = cl(u); return x * x * (3 - 2 * x); }, sg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
export const mix = (a: number, b: number, u: number) => a + (b - a) * u, lerp = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];
/** goes to 1 with a swing past it, as a needle does */
const spring = (t: number, a: number) => { const u = t - a; return u <= 0 ? 0 : 1 - Math.exp(-5.5 * u) * Math.cos(13 * u); };
export const talk = (t: number, a: number, z: number, open: string, shut: string) => (t >= a && t < z && Math.floor((t - a) * 9) % 3 !== 2 ? open : shut);

// ---------- the places ----------
export const PY = 1.3, PLATE = 22, HOLE = 23, DIAL: V3 = [0, 36, -34], DR = 17, ON: V3 = [0, PY, 3], OFF: V3 = [7.6, PY, 6], CARTP: V3 = [14, 0, 31], GRILL: V3 = [-15, 0, 31], MOON: V3 = [-70, 235, -330];
/** the park corner with its benches (all of them end up broken) */
export const BENCH: V3[] = [[-38, 0, 34], [-45, 0, 34], [-31, 0, 34]];
export const BIKES = 8, BIKE_Z = 50;

// ---------- the scale ----------
/** the needle: 0 points down, clockwise; the replay of 58.3 to 62.8 s turns it nine thousand times */
export const needle = (t0: number) => {
  const t = clock(t0), D = N / 180;
  if (t < T.nimbang - 0.1) return 0; if (t < T.pas - 0.15) return 38 * D * spring(t, T.nimbang);
  if (t < T.truk) return 0; if (t < T.sate - 0.15) return 62 * D * spring(t, T.truk); if (t < T.paus) return 0; if (t < T.paling - 0.1) return 112 * D * spring(t, T.paus);
  if (t < T.jarumJ) return 0; if (t < T.kalau - 0.1) return N * (0.86 * sg(t, T.jarumJ, T.putar) + 0.14 * spring(t, T.putar)) + 0.012 * Math.sin(t * 50);
  if (t < T.jarumR || t > T.nolB) return 0;
  if (t < T.jarumM) return 0.95 * sg(t, T.jarumR + 0.1, T.jarumM + 0.4);
  if (t < T.terusB) { const u = t - T.jarumM; return 0.35 + 1.5 * u + 34 * u * u * u; }
  return 2 * N * (3 * (1 - sg(t, T.terusB, T.nolB)) ** 2);
};
/** how much the needle has become a disc of light */
export const whirl = (t0: number) => { const t = clock(t0); return sg(t, T.muter, T.ribu + 0.25) * (1 - sg(t, T.terusB, T.balik + 0.35)); };
export const dialOn = (t0: number) => { const t = clock(t0); return t < T.ledak || t > T.besok - 0.12; };
/** the plate: whole and new, cracked (after the blast), gone (after the hand), pulled back from inside */
export const plate = (t0: number): { on: boolean; crack: number; y: number; tilt: number } => {
  const t = clock(t0);
  if (t < T.ledak || t > T.besok - 0.12) { const press = (a: number, k: number) => -k * Math.exp(-(t - a) * 4) * Math.cos((t - a) * 16) * (t > a ? 1 : 0); return { on: true, crack: 0, y: t < T.ledak ? press(T.truk, 0.35) + press(T.paus, 0.45) + press(T.putar, 0.5) : 0, tilt: 0 }; }
  if (t < T.jebol) { const rat = (a: number, z: number, k: number) => (t > a && t < z ? k * Math.abs(Math.sin((t - a) * 15)) * Math.min(1, (z - t) * 4) : 0); return { on: true, crack: 1, y: rat(T.ituT - 0.05, T.bawah - 0.1, 0.9) + rat(T.cukup, T.tanah - 0.12, 1.1) + 1.8 * cl((t - T.tanah) / (T.jebol - T.tanah)) ** 2, tilt: rat(T.ituT - 0.05, T.bawah - 0.1, 0.02) }; }
  if (t < T.lubang - 0.1) return { on: false, crack: 1, y: 0, tilt: 0 };
  const u = sg(t, T.tutupL - 0.2, T.dariD + 0.15); return { on: true, crack: 1, y: mix(15, 0, u) + (t > T.dariD + 0.15 ? -0.3 * Math.exp(-(t - T.dariD - 0.15) * 6) : 0), tilt: 0.62 * (1 - sg(t, T.tutupL + 0.3, T.dariD + 0.15)) };
};
/** the whole city in the air: how high (studs) */
export const lift = (t0: number) => { const t = clock(t0); return 70 * (0.1 * sg(t, T.gedungN - 0.1, T.jalan) + 0.9 * sg(t, T.jalan, T.langit + 0.5)) * (1 - ez((t - T.kota + 0.35) / (T.taruh - T.kota + 0.35))); };
/** 0 day .. 1 the dark hour of the monster */
export const gloom = (t0: number) => { const t = clock(t0); return t > T.besok - 0.12 ? 0 : 0.85 * sg(t, T.jebol, T.tangan + 0.8) * (1 - 0.75 * sg(t, T.belah - 0.1, T.dua)) + 0.45 * sg(t, T.ngamuk0, T.naikJ) * (1 - sg(t, T.turun, T.taruh)); };
/** the clouds: how thick, how far they are apart */
export const clouds = (t0: number) => { const t = clock(t0); return { on: t > T.jebol && t < T.cumaT - 0.1, gap: 95 * (1 - Math.exp(-Math.max(0, t - T.belah + 0.05) * 1.9)) }; };

// ---------- the hand ----------
export type Hand = { on: boolean; p: V3; ry: number; mode: "up" | "seat"; curl: number; cock: number; spread: number; bend: number };
const FLICK = [T.mental1, T.mental2, T.mental3];
export const handOf = (t0: number): Hand => {
  const t = clock(t0), off: Hand = { on: false, p: [0, -70, 0], ry: 0, mode: "up", curl: 0, cock: 0, spread: 0, bend: 0 };
  if (t < T.monster - 1 || t > T.dariD + 0.2) return off;
  if (t < T.jebol - 0.05) return { ...off, on: true, p: [0, mix(-66, -26.4, sg(t, T.selama, T.cukup)) + (plate(t).y), 0], curl: 0, spread: 0.5, bend: 1 };   // under the lid, pushing
  if (t < T.cari - 0.15) {
    let cock = 0; for (const f of FLICK) cock = Math.max(cock, t < f - 0.06 ? sg(t, f - 0.75, f - 0.25) : t < f + 0.6 ? Math.max(0, 1 - (t - f + 0.06) / 0.07) : 0);
    const rec = FLICK.reduce((s, f) => s + (t > f ? Math.exp(-(t - f) * 6) * Math.sin((t - f) * 20) : 0), 0);
    return { on: true, p: [0, mix(-55, 34, 1 - (1 - cl((t - T.jebol + 0.05) / 2.6)) ** 2.6), 0], ry: t < T.jarotL - 0.15 ? 0.25 - 0.25 * sg(t, T.lebih, T.gedung) : 0.1, mode: "up", curl: mix(0.95, 0.1, sg(t, T.tangan, T.lebih + 0.2)), cock, spread: sg(t, T.tangan + 0.2, T.gedung), bend: 0.12 * rec };
  }
  if (t > T.lubang - 0.1) return { ...off, on: true, p: [0, plate(t).y - 26.4, 0], spread: 0.6 };                                                        // it carries its own lid home
  const sink = t < T.bum ? 0 : 1 - Math.exp(-(t - T.bum) * 14) * Math.cos((t - T.bum) * 18), deeper = sg(t, T.amblas0, T.amblas + 0.3), y = 6.2 - 3.6 * sink - 1.7 * deeper + (t > T.gemetar0 && t < T.turun0 ? 0.05 * Math.sin(t * 60) : 0);
  return { on: true, p: [6.8, y, 8.6], ry: H, mode: "seat", curl: 0.5 + 0.25 * sink, cock: 0, spread: 0.35, bend: 0 };                                    // palm up, the fingers to the left: my armchair
};
/** where I sit: the heel of that palm, feet over the edge */
export const SEAT = (t: number): V3 => { const h = handOf(t); return [0, h.p[1] + 2.75, 14.6]; };

// ---------- the monster's head ----------
export type Head = { on: boolean; p: V3; rx: number; ry: number; lid: number; pupil: number; look: [number, number]; jaw: number; quiver: number };
export const headOf = (t0: number): Head => {
  const t = clock(t0), o: Head = { on: false, p: [0, -48, -7], rx: 0, ry: 0, lid: 1, pupil: 1, look: [0, 0], jaw: 0, quiver: 0 };
  if (t > T.bawah - 0.2 && t < T.selama) return { ...o, on: true, p: [0, -45, 0], rx: -1.15, lid: sg(t, T.monster - 0.25, T.monster + 0.15) * (1 - Math.exp(-(((t - T.monster - 0.62) / 0.07) ** 2))) };
  if (t > T.dari - 0.12 && t < T.lihat - 0.12) return { ...o, on: true, p: [-5, -42, -5], rx: -1.0, lid: 0.8, look: [0, 0.35], jaw: t > T.siapa && t < T.atas + 0.4 ? 0.35 + 0.3 * Math.sin((t - T.siapa) * 17) : 0 };
  if (t > T.ngamuk0 - 0.14 && t < T.gedungN - 0.12) return { ...o, on: true, p: [-5, -43 + 5 * sg(t, T.ngamuk, T.gedungN), -5], rx: -0.95, lid: 0.62, pupil: 0.7, jaw: sg(t, T.ngamuk - 0.15, T.ngamuk + 0.1), quiver: t > T.ngamuk ? 1 : 0 };
  if (t < T.akhir - 0.2 || t > T.taruh) return o;
  const up = sg(t, T.akhir, T.ngintip + 0.25), dn = sg(t, T.turun, T.taruh - 0.2), scared = t > T.gemetar0 - 0.15, toBag = sg(t, T.bukanA + 0.15, T.keTas);
  return { on: true, p: [0, mix(-36, -0.6, up) - 48 * dn, -11], rx: 0.12 + 0.12 * toBag, ry: 0, lid: t < T.gemetar0 - 0.15 ? 0.84 : t < T.tidur ? 1.12 : 0.95, pupil: scared ? 0.42 : 1, look: [mix(0, 0.22, toBag), mix(-0.2, -0.27, toBag)], jaw: scared ? (t > T.kakak && t < T.kakak + 0.9 ? 0.25 + 0.2 * Math.sin(t * 40) : 0.12) : 0, quiver: scared && t < T.turun ? 0.6 : 0 };
};

// ---------- the smoke dragon: where its head is at a moment; the body follows where the head has been ----------
export const DRAGON_STEP = 0.0125;
export const dragonHead = (t: number): V3 => {
  if (t < T.paling) { const u = Math.max(0, t - T.kipas - 0.35), a = -0.6 + u * 2.6; return u <= 0 ? [GRILL[0] + 1.2, 3.1, GRILL[2]] : [GRILL[0] + 1.2 + Math.min(17, 12 * u) * Math.sin(a) + 7 * u, 3.1 + 13.5 * u ** 0.85 + 1.6 * Math.sin(u * 6), GRILL[2] - 9 * u + Math.min(13, 9 * u) * (Math.cos(a) - 0.825)]; }
  const c = Math.min(t, T.mental3), u = (c - T.sateM + 1.2) / (T.mental2 - T.sateM + 1.2), hold = Math.max(0, c - T.mental2);
  const a = -2.4 + 4.5 * Math.min(u, 1) + 1.9 * hold, r = 21 - 8 * Math.min(1, Math.max(0, u)), p: V3 = [r * Math.sin(a), mix(3, 49, ez(Math.min(1, u))) + 5 * Math.sin(hold * 1.8), 4 + r * Math.cos(a)];
  if (t < T.mental3) return p; const e = t - T.mental3; return [p[0] + 95 * e, p[1] + 46 * e - 6 * e * e, p[2] - 120 * e];
};
export const dragonOn = (t0: number) => { const t = clock(t0); return (t > T.kipas + 0.2 && t < T.paling - 0.12) || (t > T.sateM - 0.15 && t < T.cari - 0.15); };

// ---------- the bag ----------
export const bag = (t0: number) => {
  const t = clock(t0), chew = t > T.tas && t < T.terus - 0.2 ? Math.exp(-(t - T.tas) * 1.1) * Math.sin((t - T.tas) * 15) : 0;
  const open = t > T.satuTas - 0.2 && t < T.tas + 0.2 ? sg(t, T.satuTas - 0.2, T.satuTas + 0.2) * (1 - sg(t, T.tas, T.tas + 0.18)) : t > T.res && t < T.besok ? 0.34 * sg(t, T.buka - 0.1, T.buka + 0.4) + 0.5 * sg(t, T.dalam, T.mata) - 0.6 * sg(t, T.turun, T.kota) : 0;
  const lid = t > T.mata - 0.25 && t < T.kota ? sg(t, T.mata - 0.2, T.merah + 0.1) * (1 - Math.exp(-(((t - T.merah - 0.65) / 0.06) ** 2))) * (1 - 0.35 * sg(t, T.dalamT, T.jawab)) : 0;
  return { chew, open, lid, pulse: t > T.tidur - 0.05 && t < T.turun0 + 0.5 ? Math.exp(-(t - T.tidur + 0.05) * 1.6) : 0, stool: t > T.besok - 0.12 && t < T.ambil + 0.35 };
};
export const STOOL: V3 = [4.6, PY, 7.2];

// ---------- the people ----------
export type Who = "hero" | "park" | "sate" | "jarot" | "petugas" | "c0" | "c1" | "c2" | "c3" | "c4" | "c5" | "c6" | "c7" | "c8" | "c9" | "c10" | "c11";
export const CROWD: Who[] = ["c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "c11"], PEOPLE: Who[] = ["park", "sate", "jarot", "petugas", ...CROWD];
export type P = { p: V3; ry: number; visible: boolean; pose: string; face: string; dist?: number; k?: number; tilt?: number; roll?: number; spin?: number };
const HIDE: P = { p: [0, -90, 0], ry: 0, visible: false, pose: "stand", face: "smile" };
const at = (p: V3, ry: number, pose = "stand", face = "smile", o: Partial<P> = {}): P => ({ p, ry, visible: true, pose, face, ...o });
/** my walk home: slow, 3 studs a second, always toward the lens */
export const PACE = 3;
const HOME = 32;                                                             // where I am at the krek of the last beat
const strollZ = (t0: number) => { const t = clock(t0); return t < 10 ? HOME + PACE * (t + TOTAL - T.krek2) : HOME + PACE * (t - T.krek2); };
const stroll = (z: number, face = "calm"): P => at([0, z > 21.5 ? (z < 25 ? PY * (1 - (z - 21.5) / 3.5) : 0) : PY, z], 0, "swagger", face, { dist: z });
/** the crowd's near ones: x, z, facing */
const LANE: [number, number][] = [[-8.5, 30], [8.2, 29], [-10.8, 34.5], [10.6, 36], [-7.6, 39.5], [8.4, 42], [-13.4, 27.5], [13.6, 26.5], [-9.4, 45], [10.9, 47.5], [-14.2, 38.5], [15.4, 40]];
export const flee = (t0: number) => { const t = clock(t0); return t > T.ledak && t < T.besok - 0.12 ? Math.max(0, t - T.jebol) : 0; };

export function placeOf(w: Who, t0: number): P {
  const t = clock(t0), late = t > T.besok - 0.12;
  if (w === "hero") {
    if (t < T.wajib - 0.1 || t >= T.baru2 - 0.12) return stroll(strollZ(t0), t < 0.9 ? "calm" : "calm");
    if (t < T.pas - 0.15) return HIDE;
    if (t < T.gede - 0.1) return at(ON, 0, t < T.gilir + 0.4 ? "chew" : "wait", t > T.sama ? "blinkslow" : "calm", { k: 0.2 });
    if (t < T.kalau - 0.1) return HIDE;
    if (t < T.jadi - 0.12) {                                                   // the park, the bench
      const b = BENCH[0], sit = sg(t, T.duduk0 - 0.15, T.duduk0 + 0.4), fall = cl((t - T.patah + 0.1) / 0.16) ** 2;
      if (t < T.tiap - 0.25) { const z = b[2] + 2.1, x = b[0] + 5.4 - PACE * (t - T.kalau) * 0.85; return at([x, 0, z], -H, "swagger", "calm", { dist: x }); }
      return at([b[0], 0.35 * sit - 1.0 * fall, b[2] + mix(2.0, 0.15, sit)], 0, sit > 0.05 ? "bench" : "wait", t < T.patah ? "calm" : t < T.patah + 0.5 ? "flat" : "blinkslow", { k: sit });
    }
    if (t < T.terus - 0.1) return at([-41.5, 0, 36.4], t < T.satuTas - 0.12 ? 0.15 : 0.5, t < T.buatku - 0.1 ? "chew" : t < T.satuTas - 0.12 ? "bite" : "feed", t < T.buatku ? "calm" : t < T.satuTas - 0.12 ? "yum" : "calm", { k: t < T.satuTas - 0.12 ? sg(t, T.buatku, T.buatku + 0.35) * (1 - 0.5 * sg(t, T.buatku + 0.6, T.buatku + 0.9)) : sg(t, T.satuTas - 0.1, T.satuTas + 0.45) * (1 - sg(t, T.tas + 0.1, T.tas + 0.5)) });
    if (t < T.naik - 0.12) return at([0, 0, 30], N, "chew", "calm", { k: 0.3 });
    if (t < T.diem - 0.12) { const z = mix(29, 15.5, (t - T.naik + 0.12) / (T.diem - T.naik)); return { ...stroll(z), ry: N }; }
    if (t < T.pulang0 - 0.1) return at(ON, 0, t < T.nol ? "wait" : t < T.aku - 0.1 ? "chew" : t < T.ya - 0.1 ? "wait" : "shrug", t < T.nol ? "calm" : t < T.oh ? (t > T.ketawa ? "flat" : "calm") : t < T.oh + 0.35 ? "oh" : "calm", { k: t < T.aku ? 0.2 : sg(t, T.ya - 0.1, T.ya + 0.2) * (1 - sg(t, T.ya + 0.5, T.pulang0)) });
    if (t < T.muterU - 0.12) return stroll(t < T.baru - 0.12 ? 6 + PACE * (t - T.pulang0) : 25 + PACE * (t - T.baru));
    if (t < T.krek - 0.1) return t < T.nolBe ? HIDE : stroll(33 + PACE * (t - T.nolBe));
    if (t < T.cilok - 0.12) return stroll(33.5 + PACE * (t - T.timb), t > T.nengok - 0.1 ? "blinkslow" : "calm");
    if (t < T.masalah - 0.2) return { ...stroll(43 + PACE * (t - T.cilok), "yum"), pose: "bitewalk", k: 0.5 + 0.5 * Math.sin((t - T.cilok) * 3.4) };
    if (t < T.cari - 0.15) return HIDE;
    if (t < T.semua - 0.12) return { ...stroll(38 - 0, "calm"), p: [18 - PACE * 0.8 * (t - T.cari), 0, 37], ry: -H + 0.35, dist: t * PACE, pose: "seek" };
    if (t < T.jadiD - 0.1) return at([-41.6, 0, 39.4], N - 0.25, "chew", "flat", { k: 0.2 });
    if (t < T.duduk - 0.1) return { ...stroll(0), p: [0, 0, 34 - PACE * 0.9 * (t - T.jadiD)], ry: N, dist: t * PACE };
    if (t < T.taruh + 0.1) {
      const s = SEAT(t), k = sg(t, T.duduk - 0.1, T.diT + 0.1), bite = t > T.tiga && t < T.ngamuk0 ? sg(t, T.tiga, T.tiga + 0.35) : t > T.cumaT && t < T.akhir ? 0.5 + 0.5 * Math.sin((t - T.cumaT) * 3.2) : 0;
      const pose = t < T.lihat - 0.1 ? "throne" : t < T.bentar - 0.12 ? "peer" : t < T.tinggal - 0.12 ? "palm" : t < T.akhir ? "throneBite" : t > T.dalamT - 0.1 && t < T.turun0 ? "lookbag" : t > T.ngintip - 0.2 && t < T.bukanA + 1 ? "lookup" : "throne";
      const face = t < T.bum ? "calm" : t < T.bum + 0.3 ? "flat" : t > T.awan && t < T.satuK ? "calm" : t > T.lihat && t < T.bentar ? "count" : t > T.bentar && t < T.tinggal ? talk(t, T.bentar, T.bentar + 0.45, "oh", "calm") : t > T.tiga + 0.3 && t < T.akhir ? "yum" : t > T.akhir && t < T.dalamT ? "flat" : "calm";
      return at([s[0], s[1] - 1.05 * k + (1 - k) * 0.1, s[2]], t > T.akhir && t < T.dalamT ? 0 : 0, pose, face, { k: pose === "throneBite" ? bite : k });
    }
    if (t < T.besok - 0.12) return at([13, 0, 29.5], N * 0.86, "chew", "calm", { k: 0.4 });
    if (t < T.suruh - 0.12) return HIDE;
    if (t < T.ambil - 0.12) return at(ON, 0, "wait", t > T.nol2 ? "calm" : "calm", { k: 0 });
    const u = sg(t, T.ambil - 0.1, T.ambil + 0.5); return t < T.jalanP - 0.12 ? at([mix(1.6, 3.1, u), PY, 7.2], H, "reach", "calm", { k: u * (1 - sg(t, T.tasku + 0.1, T.jalanP)) }) : stroll(8 + PACE * (t - T.jalanP + 0.12) * 1.5);
  }
  if (w === "park") {
    if (t > T.parkir - 0.12 && t < T.dia - 0.12) return at(ON, 0, "arms", t < T.truk ? "smile" : "proud", { k: 1 });
    if (t >= T.dia - 0.12 && t < T.sate - 0.12) return at([0, 0, BIKE_Z], 0, "arms", "proud", { k: 1 });
    if (t > T.selama - 0.15 && t < T.jebol) return at([-6.4, PY + plate(t0).y, 5], 0.2, "brace", t < T.cukup ? "proud" : "shock", { k: 1 });
    if (t > T.nol && t < T.aku) return at([-13, 0, 26], 0.45, "laugh", "laugh");
    if (t > T.satuK - 0.1 && t < T.dari - 0.1) return at([-15.5, 0, 28], 0.6, "gape", "shock");
    return late && t > T.besok && t < T.baru2 - 0.1 ? at([-13, 0, 25.5], 0.5, "arms", "smile", { k: 1 }) : HIDE;
  }
  if (w === "sate") {
    if (t > T.sate - 0.12 && t < T.sekali - 0.12) return at(ON, 0, "fanhip", "smile", { k: t > T.paus ? 1 : 0 });
    if (t >= T.sekali - 0.12 && t < T.paling - 0.1) return at([GRILL[0], 0, GRILL[2] - 2.0], 0.12, "fan", t < T.naga ? "smile" : "proud", { k: t > T.kipas + 0.2 && t < T.kipas + 0.8 ? 1 : 0 });
    if (t > T.selama - 0.15 && t < T.jebol) return at([6.6, PY + plate(t0).y, 4], -0.2, "brace", t < T.cukup ? "smile" : "shock", { k: 1 });
    if (t > T.nol && t < T.aku) return at([-10.5, 0, 28.5], 0.35, "laugh", "laugh");
    if (t > T.sateM - 0.12 && t < T.cari - 0.15) { const h = dragonHead(Math.min(t, T.mental2)); if (t < T.mental2) return at([h[0], h[1] + 2.4, h[2]], 1.2, "charge", "shout"); const e = t - T.mental2; return at([h[0] + 10 * e, h[1] + 2.4 + 30 * e - 8 * e * e, h[2] + 44 * e], 0, "flung", "shock", { spin: e * 9, visible: e < 1.15 }); }
    return late && t > T.besok && t < T.baru2 - 0.1 ? at([-10.4, 0, 28.6], 0.3, "stand", "worried") : HIDE;
  }
  if (w === "jarot") {
    if (t > T.paling - 0.12 && t < T.kalau - 0.1) return at(ON, t > T.jubah - 0.12 && t < T.padahal - 0.1 ? 0.5 : 0, t < T.jarumJ - 0.1 ? "heroic" : "power", t < T.jarumJ ? "proud" : t < T.satuP ? "shout" : "proud", { k: sg(t, T.jarumJ - 0.1, T.putar) });
    if (t > T.selama - 0.15 && t < T.jebol) return at([0, PY + plate(t0).y, 0.5], 0, "brace", t < T.cukup ? "proud" : "shock", { k: 1 });
    if (t > T.nol && t < T.aku) return at([12, 0, 25.5], -0.45, "laugh", "laugh");
    if (t > T.jarotL - 0.15 && t < T.sateM - 0.12) {
      if (t < T.lompat) return at([9, 0, 27], N * 0.92, "crouch", "angry", { k: sg(t, T.jarotL, T.lompat) });
      const A: V3 = [9, 0, 27], B: V3 = [5.6, 52, 11]; if (t < T.mental1) { const u = cl((t - T.lompat) / (T.mental1 - T.lompat)), e = 1 - (1 - u) ** 1.8; return at([mix(A[0], B[0], e), mix(0, B[1], e), mix(A[2], B[2], e)], N * 0.92, t < T.ngeluar - 0.1 ? "leap" : "power", t < T.mental1 - 0.3 ? "shout" : "shock", { k: 1 }); }
      const u = cl((t - T.mental1) / (T.bulan - T.mental1)); return at(lerp(B, MOON, u ** 0.8), 0, "flung", "shock", { spin: u * 26, visible: u < 1 });
    }
    return late && t > T.besok && t < T.baru2 - 0.1 ? at([12.2, 0, 26], -0.5, "stand", "worried") : HIDE;
  }
  if (w === "petugas") {
    if (t < T.wajib || t >= T.baru2 - 0.12) return at([13, 0, 31.5], -0.6, "stand", "smile");
    if (t > T.belum - 0.14 && t < T.kalau - 0.1) return at(OFF, -0.35, "nono", "worried");
    if (t > T.terus - 0.12 && t < T.naik - 0.12) return at(OFF, 0, "megaphone", talk(t, T.terus, T.panggil + 0.5, "shout", "smile"), { k: 1 });
    if (t >= T.naik - 0.12 && t < T.teriak - 0.12) return at(OFF, -1.0, "clip", t < T.diem ? "smile" : "confused");
    if (t >= T.teriak - 0.12 && t < T.pulang0 - 0.1) return at(OFF, t < T.nol - 0.1 ? -0.3 : 0.15, t < T.ketawa0 ? "megaphone" : "laugh", t < T.nol ? "confused" : t < T.ketawa0 ? "shout" : "laugh", { k: sg(t, T.teriak, T.nol - 0.1) });
    if (t > T.muterU - 0.12 && t < T.krek - 0.1) { const turn = sg(t, T.nolB + 0.1, T.nolBe + 0.45); return at([CARTP[0] + 0.3, 0, CARTP[2] + 3.7], mix(N, N + 1.55, turn), t < T.pelan - 0.1 ? "crank" : "peerin", t < T.ternyata - 0.1 ? "smile" : t < T.jarumM ? "worried" : "shock", { k: sg(t, T.ternyata - 0.1, T.ternyata + 0.3) * (1 - turn) }); }
    if (t > T.ledak && t < T.akuN) return at([15.5, 0, 34], -0.6, "gape", "shock");
    if (t > T.masalah - 0.22 && t < T.bawah - 0.12) return at([1.1, 0, 27.6], N + 0.1, t < T.ituT ? "peerin" : "startle", "shock", { k: 0.6 });
    if (t > T.selama - 0.15 && t < T.jebol) return at([14.4, 0, 21.8], -1.9, "clip", "worried");
    if (t >= T.jebol && t < T.keluar) return at([mix(10, 19, (t - T.jebol) / 0.9), 0, mix(27, 36, (t - T.jebol) / 0.9)], 0.75, "run", "shock", { dist: t * 8 });
    if (t > T.satuK - 0.1 && t < T.dari - 0.1) return at([14.6, 0, 29.6], -0.7, "gape", "shock");
    if (late) return at(OFF, t < T.lega - 0.1 ? -1.0 : t < T.ambil ? -0.25 : -0.7, t < T.lega - 0.1 ? "clip" : "relief", t < T.lega ? "worried" : t < T.nol2 ? "phew" : talk(t, T.nol2, T.nol2 + 0.75, "laugh", "happy"), { k: sg(t, T.lega, T.lega + 0.4) });
    return HIDE;
  }
  const i = CROWD.indexOf(w), [x, z] = LANE[i], side = Math.sign(x), towardPlate = Math.atan2(-x, -4 - z);
  if (t > T.nimbang - 0.4 && t < T.pas - 0.15 && i === 0) return at(ON, 0, "arms", "proud", { k: 1 });
  if (t > T.dia - 0.12 && t < T.sate - 0.12 || t > T.kalau - 0.1 && t < T.terus - 0.1) return HIDE;
  if (t > T.jebol && t < T.satuK - 0.1) { const e = t - T.jebol; return e < 1.6 ? at([x + side * 6 * e, 0, z + 6 * e], side * 0.8, "run", "shock", { dist: e * 9 + i }) : HIDE; }
  if (t >= T.satuK - 0.1 && t < T.dari - 0.1) return i % 2 || i > 7 ? HIDE : at([side * (17 + i), 0, 25 + 2.2 * i], towardPlate, "gape", "shock");
  if (t >= T.dari - 0.1 && t < T.besok - 0.12) return HIDE;
  if (t > T.sekali - 0.12 && t < T.paling - 0.1 && x < 0) return i === 10 ? at([x - 8, 0, z + 3], 2.1, "gape", "shock") : HIDE;
  const watch = t < T.gede || (t > T.pulang0 && t < T.krek) || t > T.jalanP;
  if (t > T.nol + 0.1 && t < T.oh - 0.1) return at([x, 0, z], towardPlate + (i % 3 - 1) * 0.3, "laugh", "laugh", { k: i });
  if (t > T.ledak && t < T.masalah) return at([x + side * 1.2 * sg(t, T.ledak, T.ledak + 0.3), 0, z + 1.6 * sg(t, T.ledak, T.ledak + 0.3)], towardPlate + N, "duck", "shock", { k: sg(t, T.ledak, T.ledak + 0.2) });
  return at([x, 0, z], watch ? (i % 2 ? -side * 0.9 : towardPlate) : towardPlate, "chat", t > T.jarot && t < T.kalau ? "awe" : i % 2 ? "smile" : "happy", { k: i });
}

// ---------- the shots: from, what, the lens [x, y, z], what it looks at, the lens angle; it eases from the first pair to the second ----------
export type Cam = { pos: V3; look: V3; fov: number };
type Pair = [V3, V3];
export type Shot = { from: number; what: string; r: number; cam: (t: number) => Cam };
const SH: { from: number; what: string; a?: Pair; c?: Pair; fov: number; r: number; fn?: (t: number) => Pair }[] = [];
const shot = (from: number, what: string, a: Pair, c?: Pair, fov = 46, r = 30) => { SH.push({ from, what, a, c, fov, r }); };
/** a lens that goes with something: the pair for each moment */
const ride = (from: number, what: string, fn: (t: number) => Pair, fov = 46, r = 30) => { SH.push({ from, what, fn, fov, r }); };
const hz = (t: number) => placeOf("hero", t).p[2];

ride(-1, "I walk home; behind me the dial stands at zero", (t) => { const z = strollZ(t); return [[1.5, 1.5, z + 9.6], [-0.1, 9.4, z - 14]]; }, 60, 70);
shot(T.wajib - 0.1, "everybody has an aura; this one moves the needle", [[2.6, 3.3, 20], [-0.4, 14, -10]], [[1.8, 2.9, 17], [-0.3, 14, -10]], 66, 60);
shot(T.pas - 0.15, "my turn", [[-3.4, 2.2, 12.2], [0, 3.4, 3]], [[-2.5, 2.2, 10.4], [0, 3.5, 3]], 44, 30);
shot(T.jarum0 - 0.12, "the needle does not move", [[4, 27, -8], [0, 28, -34]], [[2.6, 25, -14], [0, 25, -34]], 48, 60);
shot(T.sama - 0.1, "not at all", [[0.6, 1.9, 13.4], [0, 11, -20]], [[0.4, 1.8, 12.4], [0, 12, -20]], 66, 60);
shot(T.gede - 0.12, "a scale as wide as the square", [[62, 66, 74], [0, 10, -8]], [[44, 74, 62], [0, 10, -8]], 50, 90);
shot(T.parkir - 0.12, "the parking man", [[-4.4, 2.0, 11.4], [0, 3.4, 3]], [[-3.2, 1.9, 9.6], [0, 3.6, 3]], 46, 30);
shot(T.auraP - 0.1, "his aura weighs as much as a truck", [[8.6, 3.0, 21.5], [0, 7.4, 2]], [[7.8, 2.8, 20.2], [0, 7.0, 2]], 56, 40);
shot(T.truk + 0.35, "the needle on TRUK", [[-10, 32, 0], [-5, 34, -34]], [[-8, 32, -4], [-6, 34, -34]], 46, 60);
shot(T.dia - 0.12, "he only stands there", [[3.2, 1.4, BIKE_Z + 6.8], [0, 2.3, BIKE_Z]], [[2.4, 1.4, BIKE_Z + 6.0], [0, 2.3, BIKE_Z]], 44, 30);
shot(T.motor - 0.12, "the motorbikes move aside by themselves", [[5, 20, BIKE_Z + 21], [0, 0.5, BIKE_Z - 2]], [[2, 23, BIKE_Z + 16], [0, 0.5, BIKE_Z - 2]], 48, 40);
shot(T.sate - 0.12, "the satay man", [[3.8, 2.2, 11.2], [0, 3.3, 3]], [[3.0, 2.1, 9.8], [0, 3.5, 3]], 46, 30);
shot(T.paus - 0.32, "as heavy as a whale", [[-9.8, 2.3, 24.6], [1.4, 9.4, 1]], [[-9.0, 2.2, 23.4], [1.4, 9.0, 1]], 72, 50);
shot(T.sekali - 0.12, "one flick of the fan", [[GRILL[0] + 4.4, 5.0, GRILL[2] + 4.6], [GRILL[0] + 0.2, 3.0, GRILL[2] - 1.4]], [[GRILL[0] + 3.7, 4.7, GRILL[2] + 3.9], [GRILL[0] + 0.3, 3.1, GRILL[2] - 1.4]], 48, 26);
ride(T.kipas + 0.42, "the smoke is a dragon", (t) => { const h = dragonHead(t), u = (t - T.kipas) * 3; return [[-20 + u, 1.7, 50 + u], [h[0] * 0.7 - 4, h[1] * 0.8 + 1, h[2] * 0.7 + 6]]; }, 68, 60);
ride(T.naga + 0.42, "over the whole square", (t) => { const h = dragonHead(t), u = t - T.naga; return [[-32 + 4 * u, 34 + 3 * u, 54], [h[0] * 0.6, h[1] * 0.6 + 6, h[2] * 0.6 + 4]]; }, 62, 80);
shot(T.paling - 0.12, "the heaviest one", [[-9, 2.6, 17], [0, 4.0, 3]], [[-6, 2.5, 14.5], [0, 4.2, 3]], 46, 40);
shot(T.jarot - 0.1, "Bang Jarot", [[1.9, 2.6, 8.8], [0, 4.0, 3]], [[1.1, 2.8, 7.4], [0, 4.15, 3]], 42, 26);
shot(T.jubah - 0.12, "his cape never stops", [[3.4, 6.6, -4.6], [-0.2, 3.4, 2.4]], [[4.6, 6.2, -4.0], [-0.2, 3.4, 2.2]], 52, 30);
shot(T.padahal - 0.1, "and there is no wind", [[-20.5, 5.4, 32], [-15.8, 7.6, 20.5]], [[-19, 5.0, 31], [-15.4, 7.8, 20.5]], 48, 30);
shot(T.jarumJ - 0.12, "the needle climbs", [[9, 23, -4], [-2.5, 34, -34]], [[5, 26, -6], [0, 38, -34]], 52, 60);
shot(T.setengah + 0.1, "half a turn", [[4.8, 1.8, 17.5], [0, 13, -14]], [[4.0, 1.7, 16.4], [0, 15, -14]], 70, 60);
shot(T.satuP - 0.12, "a whole turn?", [[-13, 47, 6], [0, 36, -34]], [[-6, 48, 10], [0, 36, -34]], 50, 60);
shot(T.belum - 0.14, "never happened", [[4.0, 2.7, 12.8], [7.5, 3.9, 6]], [[4.6, 2.8, 11.8], [7.5, 4.0, 6]], 44, 26);
shot(T.kalau - 0.12, "me", [[-39, 2.3, 45], [-36, 2.2, 35]], [[-40.5, 2.0, 43.4], [-38, 2.1, 35]], 46, 30);
shot(T.tiap - 0.25, "I sit down on a bench", [[-32.8, 1.7, 41.0], [-37.6, 1.9, 35.6]], [[-33.8, 1.5, 40.2], [-37.9, 1.8, 34.9]], 48, 26);
shot(T.bangku - 0.05, "the bench breaks", [[-38.6, 0.7, 41.6], [-38, 1.5, 34.2]], [[-38.4, 0.65, 41.0], [-38, 1.35, 34.2]], 44, 26);
shot(T.jadi - 0.12, "so I eat standing up", [[-37.8, 5.4, 48.4], [-39.4, 1.2, 34.6]], [[-39.2, 4.4, 46.4], [-39.8, 1.4, 34.8]], 48, 30);
shot(T.buatku - 0.12, "one for me", [[-42.9, 2.9, 40.2], [-41.4, 2.75, 36.4]], [[-42.5, 2.9, 39.6], [-41.4, 2.75, 36.4]], 40, 20);
shot(T.satuTas - 0.12, "one goes in my bag", [[-38.7, 2.4, 39.3], [-40.9, 1.95, 36.6]], [[-39.0, 2.2, 38.9], [-40.9, 1.8, 36.6]], 44, 20);
shot(T.terus - 0.12, "my name is called", [[12.2, 3.0, 13.0], [7.3, 4.0, 6]], [[11.4, 3.0, 12.0], [7.3, 4.1, 6]], 46, 26);
shot(T.naik - 0.12, "I go up", [[-1.7, 1.4, 37.5], [0.4, 9.0, 0]], [[-1.2, 1.7, 31.5], [0.4, 10.5, 0]], 60, 60);
shot(T.diem - 0.12, "the needle: nothing", [[-30, 30, 46], [0, 15, -8]], [[-22, 34, 48], [0, 15, -8]], 54, 80);
shot(T.teriak - 0.12, "the officer looks twice", [[7.6, 3.4, 13.4], [7.2, 4.0, 5.8]], [[7.7, 3.4, 12.4], [7.2, 4.1, 5.8]], 46, 26);
shot(T.nol - 0.1, "Nol!", [[11.4, 1.7, 11.8], [7.3, 4.1, 5.8]], [[10.9, 1.7, 11.2], [7.3, 4.2, 5.8]], 52, 26);
shot(T.ketawa0 - 0.12, "the whole square laughs", [[-6.4, 6.0, 21.6], [-11.4, 1.8, 30]], [[-6.0, 5.8, 21.0], [-11.4, 1.8, 30]], 60, 50);
shot(T.ketawa + 0.1, "at me", [[-5, 24, 26], [0, 1.6, 4]], [[-3, 21, 23], [0, 1.8, 4]], 46, 40);
shot(T.aku - 0.12, "I only say", [[2.2, 3.6, 10.4], [0, 3.7, 3]], [[1.6, 3.6, 9.0], [0, 3.75, 3]], 42, 26);
shot(T.oh - 0.12, "oh.", [[0.5, 3.9, 7.5], [0, 3.95, 3]], [[0.4, 3.9, 7.2], [0, 3.95, 3]], 40, 20);
ride(T.pulang0 - 0.12, "then I go home", (t) => { const z = hz(t); return [[-6.0, 3.0, z + 8.8], [0.5, 4.2, z - 1.6]]; }, 52, 40);
ride(T.baru - 0.12, "ten steps", (t) => { const z = hz(t); return [[2.1, 0.55, z + 5.6], [0.1, 1.9, z]]; }, 48, 26);
shot(T.muterU - 0.12, "the officer plays it back", [[18.6, 3.4, 29.0], [14.2, 2.8, 33.6]], [[18.0, 3.2, 28.6], [14.2, 2.8, 33.4]], 48, 26);
shot(T.pelan - 0.12, "slowly", [[12.4, 4.2, 38.4], [14, 3.0, 31.2]], [[12.7, 3.8, 36.6], [14, 3.05, 31.2]], 42, 26);
shot(T.ternyata - 0.1, "wait", [[17.9, 3.3, 30.9], [14.3, 3.1, 34.8]], [[17.4, 3.3, 31.4], [14.3, 3.2, 34.8]], 44, 26);
shot(T.jarumR - 0.12, "the needle was not still", [[0, 27, -9], [0, 27, -34]], [[0, 28, -11], [0, 28, -34]], 44, 60);
shot(T.jarumM - 0.05, "it turns", [[-11, 33, -4], [0, 35, -34]], [[-5, 35, -8], [0, 36, -34]], 56, 60);
shot(T.ribu + 0.1, "nine thousand times", [[3, 36, 3], [0, 36, -34]], [[1, 36, -3], [0, 36, -34]], 58, 60);
shot(T.balik - 0.12, "and back to zero", [[6, 21, -14], [0, 23.5, -34]], [[4.4, 21, -17], [0, 22.5, -34]], 46, 60);
shot(T.nolBe + 0.05, "he turns his head", [[8.6, 3.0, 39.4], [14.1, 2.9, 34.6]], [[8.9, 3.0, 38.8], [14.1, 3.0, 34.6]], 42, 26);
shot(T.krek - 0.1, "krek", [[-3.4, 25, -18], [1.6, 28, -34]], [[-2.8, 25.5, -19.6], [1.6, 28.4, -34]], 42, 60);
ride(T.timb - 0.12, "it blows up behind me; I do not turn round", (t) => { const z = hz(t); return [[-1.2 + 0.25 * (t - T.timb), 1.35, z + 8.6 - 0.6 * (t - T.timb)], [0.1, 6.6, z - 10]]; }, 58, 70);
ride(T.akuN + 0.05, "I do not look back", (t) => { const z = hz(t); return [[5.8, 2.6, z + 3.4], [-1.2, 3.3, z - 2.6]]; }, 50, 50);
ride(T.cilok - 0.12, "the cilok is still hot", (t) => { const z = hz(t); return [[-1.7, 2.6, z + 4.1], [0.05, 2.55, z]]; }, 42, 26);
shot(T.masalah - 0.22, "the smoke goes", [[-1.1, 3.2, 36.8], [0.3, 4.2, 6]], [[-0.8, 3.0, 34.6], [0.3, 3.8, 6]], 56, 60);
shot(T.bukanT - 0.05, "that was never a scale", [[8, 62, 24], [0, 0, 1]], [[4, 54, 17], [0, 0, 1]], 50, 50);
shot(T.ituT - 0.1, "that was a lid", [[-9.8, 6.0, 38], [0, 1.8, 8]], [[-8.8, 5.0, 36], [0, 1.8, 8]], 52, 40);
shot(T.bawah - 0.12, "down there", [[2.4, -2.6, 13], [0, -26, -4]], [[1.0, -4.5, 9], [0, -30, -6]], 66, 40);
shot(T.monster - 0.3, "a monster", [[0, -5, 6.5], [0, -30.5, -7]], [[0, -7.5, 5], [0, -30.5, -7]], 68, 40);
shot(T.selama - 0.14, "all this time", [[-24, 17, 38], [0, 3, 2]], [[-18, 14, 36], [0, 3, 2]], 50, 50);
shot(T.nyari - 0.1, "somebody heavy enough", [[5.6, 2.3, 17.2], [0, 3.6, 2.6]], [[4.4, 2.2, 15.4], [0, 3.7, 2.6]], 54, 40);
shot(T.cukup + 0.08, "to hold him down", [[12, -13, 9], [0, -3, 0]], [[10, -14, 11], [0, -2.5, 0]], 68, 40);
shot(T.tanah - 0.12, "the ground bursts", [[-15, 6, 41], [0, 5, 0]], [[-14, 7, 43], [0, 9, 0]], 60, 70);
shot(T.keluar - 0.1, "one hand", [[-4.6, 1.2, 34], [0, 22, 0]], [[-4.0, 1.1, 36], [0, 31, 0]], 72, 70);
shot(T.lebih - 0.12, "higher than the houses", [[4, 6, 116], [0, 30, 0]], [[2, 5, 108], [0, 33, 0]], 54, 110);
ride(T.jarotL - 0.15, "Bang Jarot jumps", (t) => { const p = placeOf("jarot", t).p; return [[3.4, 1.0, 36], [p[0] - 2.0, p[1] * 0.72 + 3.4, 19]]; }, 62, 50);
ride(T.ngeluar - 0.1, "with all the aura he has", (t) => { const p = placeOf("jarot", t).p, a = 0.9 - 0.5 * (t - T.ngeluar); return [[p[0] + 9.5 * Math.sin(a), p[1] - 2.2, p[2] + 9.5 * Math.cos(a)], [p[0] - 1.2, p[1] + 2.0, p[2]]]; }, 56, 60);
shot(T.diaM - 0.2, "one flick", [[25, 47, 33], [2.6, 52, 5]], [[23.5, 47, 31], [2.4, 53, 5]], 52, 60);
shot(T.nabrak - 0.05, "into the moon", [[-30, 214, 60], [-66, 226, -300]], [[-34, 212, 40], [-68, 230, -300]], 26, 60);
shot(T.sateM - 0.14, "the satay man", [[-33, 30, 42], [-6, 34, 4]], [[-29, 36, 40], [-3, 44, 4]], 58, 70);
shot(T.nagaM - 0.1, "and his dragon", [[33, 40, 46], [2, 50, 2]], [[30, 38, 49], [6, 54, -6]], 60, 70);
ride(T.cari - 0.15, "I look for a seat", (t) => { const x = placeOf("hero", t).p[0]; return [[x - 4.4, 2.0, 45.6], [x - 0.9, 3.6, 34]]; }, 50, 50);
shot(T.semua - 0.12, "every bench is broken", [[-37.4, 7.0, 50.5], [-39.2, 1.3, 34.4]], [[-38.2, 6.2, 49], [-39.6, 1.3, 34.4]], 58, 30);
ride(T.jadiD - 0.12, "so", (t) => { const z = hz(t); return [[2.4, 2.2, z + 7.4], [-0.2, 5.6, z - 9]]; }, 54, 50);
shot(T.duduk - 0.12, "I sit on the hand", [[11.4, 8.4, 25.4], [0, 8.8, 14.6]], [[10.0, 8.6, 24.0], [0, 8.6, 14.6]], 46, 40);
shot(T.bum - 0.14, "bum", [[120, 92, 150], [0, 34, 0]], [[128, 98, 160], [0, 38, 0]], 60, 180);
shot(T.amblas0 - 0.1, "the arm goes into the ground", [[-9.4, 4.4, 34.6], [0, 4.6, 14]], [[-8.6, 3.4, 33], [0, 3.6, 14]], 50, 50);
shot(T.awan - 0.12, "the clouds over me", [[2.4, 1.9, 21.0], [-0.4, 11.5, -2]], [[2.1, 1.6, 20.4], [-0.3, 13.5, -2]], 78, 60);
shot(T.belah + 0.42, "part in two", [[-96, 34, 118], [0, 66, -24]], [[-88, 30, 112], [0, 70, -24]], 66, 160);
shot(T.satuK - 0.12, "the whole city", [[-2.4, 6.6, 8.2], [-13.6, 1.9, 29.5]], [[-4.2, 6.6, 8.6], [-16.6, 1.9, 29]], 50, 50);
shot(T.hening + 0.1, "is silent", [[34, 26, 60], [0, 3, 8]], [[30, 24, 57], [0, 3, 8]], 40, 60);
shot(T.dari - 0.12, "from below", [[-7.5, -1.5, 10], [-5, -25, -8]], [[-6, -3, 7], [-5, -27, -9.5]], 66, 40);
shot(T.siapa - 0.14, "who is up there?", [[-5, -3.5, 4.5], [-5, -27.5, -9.5]], [[-5, -5.5, 3.2], [-5, -27.5, -9.5]], 68, 40);
shot(T.lihat - 0.12, "I look at my cilok", [[-2.4, 5.8, 19.4], [0.1, 4.3, 14.8]], [[-1.8, 5.6, 18.6], [0.1, 4.2, 14.9]], 42, 26);
shot(T.plastik + 0.1, "three left", [[0.7, 5.2, 19.6], [0.5, 4.6, 15]], [[0.7, 5.1, 19.1], [0.55, 4.55, 15]], 40, 20);
shot(T.bentar - 0.12, "a moment", [[1.5, 4.6, 19.8], [0, 4.4, 14.7]], [[1.2, 4.6, 19.2], [0, 4.45, 14.7]], 42, 26);
shot(T.tinggal - 0.1, "three to go", [[-3.0, 5.6, 20.8], [0, 4.6, 14.6]], [[-2.6, 5.4, 20.0], [0, 4.7, 14.6]], 44, 30);
shot(T.ngamuk0 - 0.14, "the monster loses its temper", [[-5, -5, 5], [-5, -29, -9]], [[-5, -4, 5], [-5, -25, -9]], 70, 40);
shot(T.gedungN - 0.12, "the houses go up", [[17, 8.5, -9], [-40, 14, 10]], [[16, 8.0, -10], [-40, 18, 10]], 64, 90);
shot(T.jalan - 0.12, "the road goes up", [[2, 60, 112], [0, 6, 40]], [[1, 62, 106], [0, 22, 40]], 58, 100);
shot(T.satuKo - 0.14, "the whole city goes to the sky", [[250, 46, 330], [0, 60, 0]], [[262, 36, 348], [0, 62, 0]], 50, 260);
shot(T.cumaT - 0.12, "only my seat does not", [[22, 3.2, 52], [0, 26, 0]], [[17, 3.0, 45], [0, 24, 0]], 74, 90);
shot(T.nggak + 0.35, "I chew", [[-3.6, 4.6, 21.4], [0.4, 4.6, 14]], [[-3.0, 4.5, 20.6], [0.4, 4.7, 14]], 48, 40);
shot(T.akhir - 0.12, "at last it looks", [[-6.4, 5.4, 30], [0, 7.6, 4]], [[-5.6, 5.4, 28.4], [0, 9.6, 2]], 60, 50);
shot(T.ngintip + 0.3, "through the crack", [[3.0, 2.7, 24.6], [0, 9.4, 2]], [[2.6, 2.7, 23.4], [0, 9.8, 2]], 58, 50);
shot(T.bukanA - 0.12, "not at me", [[-9.5, 8.8, 22], [0, 8.3, -1]], [[-8.6, 8.8, 20.5], [0.4, 8.3, -1]], 64, 40);
shot(T.keTas - 0.12, "at my bag", [[4.4, 4.7, 18.6], [1.0, 4.4, 14.9]], [[3.6, 4.6, 17.9], [1.1, 4.3, 14.9]], 40, 24);
shot(T.res - 0.1, "the zip is a little open", [[2.3, 4.6, 18.0], [1.3, 4.18, 15.1]], [[1.9, 4.5, 17.5], [1.3, 4.18, 15.1]], 34, 20);
shot(T.dalam - 0.12, "inside it", [[1.65, 4.4, 17.4], [1.31, 4.2, 15.1]], [[1.4, 4.28, 16.7], [1.3, 4.2, 15.1]], 34, 20);
shot(T.gemetar0 - 0.14, "the monster shakes", [[1.9, 6.8, 20.5], [0, 10.2, -2]], [[1.6, 6.6, 21.5], [0, 10.0, -2]], 58, 50);
shot(T.kakak - 0.14, "b-big brother?", [[8.6, 9.4, 21], [0, 7.4, -1]], [[7.6, 9.2, 19.6], [0, 7.4, -1]], 62, 40);
shot(T.dalamT - 0.14, "from inside my bag", [[-2.6, 5.4, 19.8], [0.3, 4.1, 14.8]], [[-2.0, 5.2, 19.0], [0.4, 4.0, 14.8]], 44, 26);
shot(T.jawab - 0.35, "somebody answers", [[3.9, 3.7, 18.6], [0.8, 4.5, 14.8]], [[3.3, 3.8, 18.0], [0.9, 4.4, 14.9]], 42, 24);
shot(T.tidur - 0.14, "sleep.", [[1.5, 4.3, 17.0], [1.3, 4.2, 15.1]], [[1.42, 4.28, 16.8], [1.3, 4.2, 15.1]], 34, 20);
shot(T.turun0 - 0.12, "the monster goes down", [[8.4, 7.4, 30.5], [0, 7.2, 0]], [[7.4, 6.6, 29], [0, 4.4, 0]], 60, 50);
shot(T.kota - 0.3, "the city is put back", [[262, 44, 350], [0, 52, 0]], [[254, 50, 340], [0, 18, 0]], 50, 260);
shot(T.lubang - 0.12, "it shuts the hole itself", [[21, 11, 43], [0, 7, 2]], [[17.5, 8.5, 39], [0, 4, 4]], 56, 50);
shot(T.dariD - 0.14, "from inside", [[9.5, 7.2, 40], [0, 1.4, 8]], [[8.6, 6.4, 38], [0, 1.2, 8]], 52, 40);
shot(T.besok - 0.12, "the next day a new scale", [[-46, 30, 66], [0, 19, -10]], [[-38, 22, 58], [0, 20, -10]], 56, 90);
shot(T.suruh - 0.12, "I have to be weighed again", [[-4.8, 2.2, 14.2], [1.0, 3.5, 3.6]], [[-3.8, 2.2, 12.8], [1.0, 3.6, 3.6]], 48, 30);
shot(T.kali - 0.12, "without my bag", [[7.8, 3.4, 12.0], [4.3, 2.8, 6.6]], [[7.2, 3.2, 11.2], [4.2, 2.9, 6.6]], 42, 24);
shot(T.diem2 - 0.12, "the needle: nothing", [[1.8, 2.0, 15.6], [0, 11.5, -16]], [[1.4, 1.9, 14.8], [0, 12.5, -16]], 66, 60);
shot(T.lega - 0.12, "the officer is relieved", [[4.6, 3.1, 13.0], [7.5, 3.9, 6]], [[5.2, 3.2, 12.0], [7.5, 4.0, 6]], 44, 26);
shot(T.nol2 - 0.12, "a real zero", [[3.2, 2.2, 12.2], [7.3, 3.9, 5.9]], [[3.7, 2.3, 11.5], [7.3, 4.0, 5.9]], 48, 26);
shot(T.ambil - 0.12, "I take my bag", [[8.8, 2.6, 13.4], [3.4, 2.9, 7.0]], [[8.2, 2.5, 12.8], [3.2, 3.0, 7.0]], 44, 26);
ride(T.jalanP - 0.12, "and walk home", (t) => { const z = hz(t); return [[-5.6, 5.2, z + 8.8], [0.2, 4.0, z - 3]]; }, 52, 40);
ride(T.baru2 - 0.12, "ten steps, krek", (t) => { const z = strollZ(t); return [[1.5, 1.5, z + 9.6], [-0.1, 9.4, z - 14]]; }, 60, 70);
export const shots: Shot[] = SH.map((s, i) => ({ from: s.from, what: s.what, r: s.r, cam: (t: number) => {
  if (s.fn) { const [pos, look] = s.fn(t); return { pos, look, fov: s.fov }; }
  const a = s.a!, c = s.c ?? a, end = i + 1 < SH.length ? SH[i + 1].from : LOOP_AT, u = cl((t - s.from) / (end - s.from)), e = 0.5 * u + 0.5 * ez(u); return { pos: lerp(a[0], c[0], e), look: lerp(a[1], c[1], e), fov: s.fov };
} }));
export const shotAt = (t0: number): Shot => { const t = clock(t0); let s = shots[0]; for (const x of shots) if (x.from <= t) s = x; return s; };
export const camAt = (t0: number): Cam => shotAt(t0).cam(clock(t0));
