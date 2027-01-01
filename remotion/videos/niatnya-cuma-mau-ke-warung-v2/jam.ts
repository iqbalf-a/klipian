/* The clock of "ke warung" 2 (TREATMENT.md): every hit lies on a word of the voice (words.json), every cut on a word or in a breath. Picture (scene.ts) and sound (sfx.ts) both read it. */
import type { Tag } from "../../src/mini/Layar.tsx";

const f = (t: number) => Math.round(t * 30) / 30;                            // a contact lies on a frame
export const TOTAL = 70.2, PAPAN = f(3.5), RODA = [3.98, 4.27].map(f), DUDUK = 4.98, DORONG = 5.3, CAPEK = 11.48, PEDAL = [13.28, 13.6].map(f), NAIK = 14.66, GENJOT = 15.1, SEKALI = [16.5, 18.1], PELAN = 18.68,
  GEDE = f(20.55), PANJAT = [21.1, 22.2], JAUH = 23.1, BATU = f(27.73), NYUNGSEP = f(28.77), SAMA = [30.7, 31.1].map(f), TENGAH = f(32.34), RANTAI = [33.0, f(33.6)], TIGA = [f(36.43), 38.3], GEMETAR = 42.36,
  BAN = f(44.36), POMPA = [44.7, 44.95, 45.2, 45.45].map(f), FOTO = [45.85, 48.75], LEPAS = f(47.3), KENCENG = 49.64, AMAN = 51.06, BELUM = 52.1, TURUN = 52.95, PANIK = 54.3, REM = f(56.93), TUAS = f(58.0), JEPIT = f(59.05), PAS = f(61.4),
  BEL = f(65.9), TUTUP = f(68.04), PINJAM = 68.72, PULANG = 69.0;
/** the cuts of scene.ts that other things switch on */
export const C = { warung: 1.42, papan: 3.1, dorong: 4.85, lumayan: 6.55, kaki: 8.95, tutup2: 10.7, capek: 11.35, pedal: 12.25, naik: 14.45, sekali: 16.05, pelan: 18.45, gede: 19.5, panjat: 21.05, genjot: 22.2, jauh: 23.05, tutup3: 24.3, tinggi: 25.1, atas: 26.05, batu: 27.0, heap: 29.2, sama: 30.0, tengah: 31.8, gigi: 34.1, tiga: 36.1, tutup4: 38.5, kerasa: 39.05, gemetar: 42.2, pompa: 43.6, aman: 50.6, belum: 51.85, turun: 52.85, panik: 54.1, rem: 55.85, tuas: 57.5, jepit: 58.55, berhenti: 60.0, padahal: 62.6, hasil: 64.5, tapi: 66.85 };
export const TAGS: Tag[] = [[0, "KEBURU TUTUP!"], [RODA[1], "+ DUA RODA", true], [9.56, "TETAP LARI!"], [CAPEK, "CAPEK!"], [PEDAL[0], "+ PEDAL", true], [PELAN, "PELAN!"], [GEDE, "+ RODA RAKSASA", true],
  [26.14, "KETINGGIAN!"], [NYUNGSEP, "NYUNGSEP!"], [SAMA[1], "+ RODA SAMA", true], [RANTAI[1], "+ RANTAI", true], [34.96, "48 : 16 GIGI", true], [37.06, "1 PUTARAN", true], [37.68, "2 PUTARAN", true], [TIGA[1], "3 PUTARAN!", true], [41.02, "KERASA SEMUA!"],
  [POMPA[0], "+ BAN ANGIN", true], [KENCENG, "KENCENG!", true], [54.5, "NGGAK BISA BERHENTI!"], [REM, "+ REM", true], [PAS, "PAS!", true], [BEL, "JADI SEPEDA", true], [TUTUP, "UDAH TUTUP!"], [PULANG, "KEBURU TUTUP!"]];

const ease = (u: number) => { const c = Math.min(1, Math.max(0, u)); return c * c * (3 - 2 * c); };
/** the thing in danger: how far the shutter is still open, 1 to 0. It goes down with a jerk, one notch at a time */
export const TAKIK: [number, number][] = [[0.2, 0.86], [2.34, 0.74], [10.95, 0.62], [24.65, 0.5], [38.75, 0.38], [BELUM, 0.26], [61.0, 0.12], [TUTUP, 0]].map(([t, v]) => [f(t), v]);
export const buka = (t: number) => { if (t >= PINJAM) return 1; let v = 1; for (const [at, to] of TAKIK) v += (to - v) * Math.min(1, Math.max(0, (t - at + 0.16) / 0.16)) ** 2; return v; };

/* The road: x runs from the hill (the village) down to the beach (the shop). How far the machine has come, by stretches; a cut may skip some road. */
export type Laju = [number, number, number, number];                         // from t, x there, speed there, speed at the end of the stretch
const SATU = (2 * Math.PI * 0.35) / (SEKALI[1] - SEKALI[0]), TIGAX = (6 * Math.PI * 0.35) / (TIGA[1] - TIGA[0]), XB = -27.888;
const maju: Laju[] = [[0, -9.9, 0, 0], [DORONG, -9.9, 0, 1.5], [C.lumayan, -20, 1.5, 1.5], [C.kaki, -15.2, 1.3, 1.3], [C.tutup2, -8.2, 0, 0], [GENJOT, -8.2, 0, 0.9], [C.sekali, -40, 0, 0], [SEKALI[0], -40, SATU, SATU], [SEKALI[1], -37.8, 0, 0], [C.pelan, -37.75, 0.5, 0.5],
  [C.gede, -30, 0, 0], [22.34, -30, 0, 3], [C.jauh, -28.935, 3, 7.5], [C.tutup3, 0, 0, 0], [C.tinggi, -52, 2.2, 2.2], [C.batu, XB - 3.2 * (BATU - C.batu), 3.2, 3.2], [BATU, XB, 0, 0], [C.sama, -8, 0, 0], [C.tiga, -46, 0, 0], [TIGA[0], -46, TIGAX, TIGAX], [TIGA[1], -39.403, 3.5, 2.6],
  [C.tutup4, 0, 0, 0], [C.kerasa, -56, 2.4, 2.4], [C.pompa, -8, 0, 0], [FOTO[1], -52, 3.2, 5.0], [C.aman, -20, 3.4, 3.4], [C.belum, -9, 3.4, 3.4], [C.turun, -1.6, 3.6, 6.5], [C.rem, 1.5, 6.2, 6.6], [C.berhenti, 25.7, (2 * (31.45 - 25.7)) / (PAS - C.berhenti), 0], [PAS, 31.45, 0, 0]];
export const LAJU = maju;
const stretch = (t: number) => { let i = maju.length - 1; while (i > 0 && t < maju[i][0]) i--; return i; };
export const jalan = (t: number) => { const i = stretch(t), [a, x, v, w] = maju[i], T = (maju[i + 1]?.[0] ?? TOTAL) - a, u = Math.max(0, t - a); return i === maju.length - 1 ? x : x + v * u + ((w - v) * u * u) / (2 * T); };
export const cepat = (t: number) => { const i = stretch(t), [a, , v, w] = maju[i], T = (maju[i + 1]?.[0] ?? TOTAL) - a; return i === maju.length - 1 ? 0 : v + ((w - v) * Math.max(0, t - a)) / T; };

/** the fall: how far the big machine has tipped over its front axle */
export const jungkir = (t: number) => (t < BATU ? 0 : 1.56 * Math.min(1, Math.max(0, (t - BATU) / 0.8)) ** 1.7 - 0.07 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - BATU - 0.8) / 0.3))));
/** how full of air the tyre is, 0 to 1: one step for every push of the pump */
export const isi = (t: number) => POMPA.reduce((v, at) => v + 0.25 * Math.min(1, Math.max(0, (t - at + 0.1) / 0.1)), 0);
/** 0 the pads are free, 1 they hold the rim */
export const jepit = (t: number) => (t < JEPIT ? 0.55 * ease((t - TUAS + 0.2) / 0.5) * (t > TUAS - 0.2 ? 1 : 0) + 0.45 * ease((t - JEPIT + 0.12) / 0.12) : t < PINJAM ? 1 : 0);
export { ease };
