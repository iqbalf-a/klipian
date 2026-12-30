/* The clock of "ke warung" (TREATMENT.md): every hit lies on a word of the voice (words.json). Picture (scene.ts) and sound (sfx.ts) both read it. */
import type { Tag } from "../../src/mini/Layar.tsx";

const f = (t: number) => Math.round(t * 30) / 30;                            // a contact lies on a frame
export const TOTAL = 86.5, PAPAN = f(8.5), RODA = [8.8, 9.0].map(f), DUDUK = 9.58, DORONG = 10.4, CAPEK = 15.38, PEDAL = [17.46, 17.7].map(f), NAIK = 18.9, GENJOT = 20.06, SEKALI = [22.22, 24.0], PELAN = 24.58,
  GEDE = f(26.76), JAUH = 27.9, BATU = f(33.66), NYUNGSEP = f(34.72), SAMA = [36.8, 37.2].map(f), TENGAH = f(38.74), RANTAI = [39.4, f(40.1)], TIGA = [44.14, 45.94], GEMETAR = 50.9,
  BAN = f(52.6), POMPA = [52.86, 53.14, 53.42, 53.7].map(f), FOTO = [54.06, 59.06], KENCENG = 60.48, AMAN = 61.52, BELUM = 62.66, TURUN = 64.08, PANIK = 65.3, REM = f(67.78), TUAS = f(68.8), JEPIT = f(69.86), PAS = f(71.8),
  BEL = f(78.5), MASALAH = 80.02, TUTUP = f(82.26), PINJAM = 82.96, PULANG = 84.3;
export const TAGS: Tag[] = [[0, "MAU KE WARUNG"], [2.78, "JAUH!"], [4.36, "MAU TUTUP!"], [6.3, "NGGAK SEMPAT!"], [RODA[0], "+ DUA RODA", true], [14.0, "TETAP LARI!"], [CAPEK, "CAPEK!"], [PEDAL[0], "+ PEDAL", true], [PELAN, "PELAN!"], [GEDE, "+ RODA RAKSASA", true],
  [32.22, "KETINGGIAN!"], [NYUNGSEP, "NYUNGSEP!"], [SAMA[1], "+ RODA SAMA", true], [RANTAI[1], "+ RANTAI", true], [42.0, "48 : 16 GIGI", true], [44.74, "1 PUTARAN", true], [45.34, "2 PUTARAN", true], [TIGA[1], "3 PUTARAN!", true], [49.3, "KERASA SEMUA!"],
  [53.14, "+ BAN ANGIN", true], [KENCENG, "KENCENG!", true], [PANIK, "NGGAK BISA BERHENTI!"], [REM, "+ REM", true], [PAS, "PAS!", true], [BEL, "JADI SEPEDA", true], [TUTUP, "UDAH TUTUP!"], [PULANG, "MAU KE WARUNG"]];

const ease = (u: number) => { const c = Math.min(1, Math.max(0, u)); return c * c * (3 - 2 * c); };
/** the thing in danger: how far the shutter is still open, 1 to 0. It goes down with a jerk, one notch at a time */
export const TAKIK: [number, number][] = [[4.36, 0.86], [12.3, 0.7], [29.96, 0.55], [46.7, 0.4], [63.1, 0.27], [70.2, 0.12], [TUTUP, 0]].map(([t, v]) => [f(t), v]);
export const buka = (t: number) => { if (t >= PULANG - 0.1) return 1; let v = 1; for (const [at, to] of TAKIK) v += (to - v) * Math.min(1, Math.max(0, (t - at + 0.16) / 0.16)) ** 2; return v; };

/* The road: x runs from the hill (the house) down to the beach (the shop). How far the machine has come, by stretches; a cut may skip some road. */
export type Laju = [number, number, number, number];                         // from t, x there, speed there, speed at the end of the stretch
const maju: Laju[] = [[5.2, -9.9, 0, 0], [DORONG, -9.9, 0, 1.5], [11.95, -9, 1.3, 1.3], [15.1, -8.2, 0, 0], [18.7, -8.2, 0, 0.0], [19.9, -8.2, 0.0, 0.9], [21.1, -40, 0, 0], [SEKALI[0], -40, 1.235, 1.235], [SEKALI[1], -37.8, 0.0, 0.0], [24.24, -37.75, 0.5, 0.5], [25.45, -30, 0, 0], [27.4, -30, 0, 0], [JAUH, -30, 3, 6], [29.5, 0, 0, 0],
  [30.45, -52, 2.2, 2.2], [33.0, -30, 3.2, 3.2], [BATU, -27.888, 0, 0], [35.5, -8, 0, 0], [43.62, -46, 0.0, 0], [TIGA[0], -46, 3.665, 3.665], [TIGA[1], -39.403, 3.6, 2.6], [46.3, 0, 0, 0], [47.3, -56, 2.4, 2.4], [51.95, -8, 0, 0], [59.06, -52, 3.2, 5.0], [61.3, -20, 3.4, 3.4], [62.5, -9, 3.4, 3.4], [63.9, -1.6, 3.6, 6.5], [66.5, 1.5, 6.8, 7.2], [70.5, 25.6, 9.0, 0.0], [PAS, 31.45, 0, 0]];
export const LAJU = maju;
const stretch = (t: number) => { let i = maju.length - 1; while (i > 0 && t < maju[i][0]) i--; return i; };
export const jalan = (t: number) => { const i = stretch(t), [a, x, v, w] = maju[i], T = (maju[i + 1]?.[0] ?? TOTAL) - a, u = Math.max(0, t - a); return i === maju.length - 1 ? x : x + v * u + ((w - v) * u * u) / (2 * T); };
export const cepat = (t: number) => { const i = stretch(t), [a, , v, w] = maju[i], T = (maju[i + 1]?.[0] ?? TOTAL) - a; return i === maju.length - 1 ? 0 : v + ((w - v) * Math.max(0, t - a)) / T; };

/** the fall: how far the big machine has tipped over its front axle, and where the foreman flies */
export const jungkir = (t: number) => (t < BATU ? 0 : 1.56 * Math.min(1, Math.max(0, (t - BATU) / 0.8)) ** 1.7 - 0.07 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - BATU - 0.8) / 0.3))));
export const pakaiBan = (t: number) => t >= BAN;
/** how full of air the tyre is, 0 to 1: one step for every push of the pump */
export const isi = (t: number) => POMPA.reduce((v, at) => v + 0.25 * Math.min(1, Math.max(0, (t - at + 0.1) / 0.1)), 0);
/** 0 the pads are free, 1 they hold the rim */
export const jepit = (t: number) => (t < JEPIT ? 0.55 * ease((t - TUAS + 0.2) / 0.5) * (t > TUAS - 0.2 ? 1 : 0) + 0.45 * ease((t - JEPIT + 0.12) / 0.12) : t < PINJAM ? 1 : 0);
export { ease };
