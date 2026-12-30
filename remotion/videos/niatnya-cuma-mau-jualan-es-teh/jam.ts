/* The clock of "es teh" (TREATMENT.md): every hit lies on a word of the voice (words.json). Picture (scene.ts) and sound (sfx.ts) both read it. */
import type { Tag } from "../../src/mini/Layar.tsx";

const f = (t: number) => Math.round(t * 30) / 30;                            // a contact lies on a frame
export const TOTAL = 91, SEPI = 3.24, LAPAK = [5.48, 5.8, 6.13, 6.4].map(f), RAME = 7.3, MENTOK = 8.78, DEPAN = 9.52, BELAKANG = 10.82, BESAR = [14.6, 15.5].map(f), BOLAK = 16.64,
  IKUT = 19.42, HABIS = 21.28, LANTAI = [22.46, 22.96, 23.84].map(f), EMPUK = 26.52, MIRING = 27.74, HANTAM = [29.2, 29.54, 29.9, 30.48, 30.84, 31.26].map(f), KERAS = HANTAM[5],
  KOSONG = 33.88, MALES = 35.1, JALAN = 37.34, HARRODS = [38.2, 44.25], BRENDI = 42.96, GELAP = 46.76, BOLONG = [48.1, 48.4, 48.7].map(f), KACA = f(50.38), OVEN = 52.18,
  PIPA = 54.22, TIUP = 56.24, ADEM = 58.04, MASUK = 60.3, NUMPUK = f(61.8), GALI = 63.66, PARKIR = 64.3, AMAN = 66.14, BELUM = 66.74, DORONG = 68.16, ANGKAT = 70.02,
  TANCAP = [72.76, 72.98, 73.2, 73.42, 73.64].map(f), PEGANG = f(75.94), RAMAI = 79.32, NIAT = 80.42, MAL = f(84.5), MASALAH = 85.3, PENUH = 86.68, LUAR = 88.3;
export const TAGS: Tag[] = [[0, "CUMA MAU JUALAN"], [SEPI, "SEPI!"], [LAPAK[0], "+ LAPAK", true], [9.2, "DEPAN DOANG!"], [BESAR[0], "+ TOKO BESAR", true], [HABIS, "TANAH HABIS!"], [LANTAI[2], "+ TIGA LANTAI", true], [MIRING, "MIRING!"],
  [29.54, "+ TIANG PANCANG", true], [MALES, "MALES NAIK!"], [36.98, "+ TANGGA JALAN", true], [GELAP, "GELAP!"], [KACA, "+ ATAP KACA", true], [OVEN, "KAYAK OVEN!"], [54.78, "+ PIPA DINGIN", true], [NUMPUK, "MOTOR NUMPUK!"],
  [63.86, "+ PARKIRAN", true], [ANGKAT, "KEANGKAT!"], [73.14, "+ TIANG PENAHAN", true], [MAL, "JADI MALL", true], [85.9, "TAPI..."], [LUAR + 0.6, "CUMA MAU JUALAN"]];

/** the thing in danger: glasses of tea that nobody buys. The number only changes at a cut */
export const gelas = (t: number) => { const s: [number, number][] = [[0, 4], [10.6, 8], [16, 12], [19, 16], [25.4, 20], [44.2, 28], [65.1, 36], [80.3, 40], [LUAR, 4]]; return s.filter(([a]) => t >= a).at(-1)![1]; };
/** the stairs become an escalator: metres (units) the steps have moved */
export const LAJU = 0.42, jalan = (t: number) => { const u = Math.max(0, t - JALAN); return LAJU * (u < 0.5 ? u * u : u - 0.25); };
/** how dark it is in the middle of the building, 0 to 1 */
export const gelap = (t: number) => { const s = (a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a))); return t < 45.2 || t > 51 ? 0 : t < BOLONG[0] ? s(45.4, 47) : 1 - (s(BOLONG[0], BOLONG[0] + 0.1) + s(BOLONG[1], BOLONG[1] + 0.1) + s(BOLONG[2], BOLONG[2] + 0.12)) / 3; };
/** building in the ground: lean (radians), how far it is lifted */
const ease = (u: number) => { const c = Math.min(1, Math.max(0, u)); return c * c * (3 - 2 * c); };
export const miring = (t: number) => { if (t < EMPUK - 0.1 || t > 33) return 0; const down = 0.02 * ease((t - EMPUK) / 0.4) + 0.085 * ease((t - 27.38) / 0.75), up = ease((t - KERAS) / 0.9); return down * (1 - up) + (t > KERAS + 0.6 ? 0.012 * Math.exp(-5 * (t - KERAS - 0.6)) * Math.sin(16 * (t - KERAS - 0.6)) : 0); };
export const angkat = (t: number) => { if (t < DORONG || t > 78.2) return { y: 0, roll: 0, bulge: 0 }; const up = ease((t - ANGKAT + 0.12) / 0.7), hold = 1 - ease((t - PEGANG + 0.1) / 0.45), live = up * hold, r = t - PEGANG - 0.3, ring = r > 0 ? 0.03 * Math.exp(-6 * r) * Math.sin(20 * r) : 0; return { y: live * (0.3 + 0.05 * Math.sin(t * 3.4)) + ring, roll: live * 0.055 * Math.sin((t - ANGKAT) * 2.6 + 0.6), bulge: 0.1 * ease((t - DORONG) / 1.2) * hold }; };
