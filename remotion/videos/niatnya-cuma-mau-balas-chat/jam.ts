/* The clock of "balas chat" (TREATMENT.md): every hit lies on a word of the voice (words.json), every cut on a word or in a breath. Picture (scene.ts) and sound (sfx.ts) both read it. */
import type { Tag } from "../../src/mini/Layar.tsx";

const f = (t: number) => Math.round(t * 30) / 30;                            // a contact lies on a frame
export const TOTAL = 64, GAGAL = f(1.43), TUMPUK = f(4.56), BAR1 = f(6.97), TUMPUK2 = f(8.23), RETAK = f(12.23), TEBAL = [f(14.07), f(14.6)], SEMPIT = [f(16.3), f(17.4), f(18.53)], RANGKA = [f(20.5), f(20.77)], ROBOH = [22.93, f(23.4)],
  NAIK = [24.5, 25.9], HUJAN = 27.3, BASAH = f(29.07), KACA = f(31.33), CANTOL = f(32.57), RAPAT = [31.45, 33.1], AMAN = 33.35, BELUM = f(34.33), TIUP = 35.3, OLENG = 37.94, SILANG = [f(40.4), f(40.57), f(40.73), f(40.9), f(41.07), f(41.47)], MABUK = f(44.17),
  BOLA = f(46.73), KIRI = 47.98, KANAN = 49.12, FOTO = [49.85, 52.85], SEMETER = 51.46, TENANG = 53.91, PENUH = [55.1, 55.33, 55.56].map(f), GEDUNG = f(59.37), MATI = f(61.47), LUNCUR = 62.42, DARAT = f(63.3), COLOK = f(63.57);
/** the cuts of scene.ts that other things switch on */
export const C = { gagal: 1.35, bukit: 1.82, bata: 3.55, nongol: 5.55, lagi: 7.75, tinggi: 8.84, bawah: 10.05, tebal: 13.1, sempit: 15.5, baja: 19.97, tiang: 21.3, naik: 23.9, hujan: 26.24, basah: 28.7, kaca: 29.6, cantol: 31.95, aman: 33.2, belum: 34.25, layar: 35.05, oleng: 37.75, silang: 39.4, kaku: 40.7, pucuk: 42.2, mabuk: 43.6, bola: 45.15, kiri: 47.55, tenang: 52.85, penuh: 55.0, padahal: 56.4, hasil: 58.25, habis: 60.5, bawah2: 62.25, pulang: 62.95 };
export const TAGS: Tag[] = [[0, "KEHALANG BUKIT!"], [TUMPUK, "+ TUMPUKAN BATA", true], [BAR1, "1 BATANG", true], [10.8, "KEBERATAN!"], [RETAK, "RETAK!"], [TEBAL[0], "+ TEMBOK TEBAL", true], [SEMPIT[1], "SEMPIT!"], [SEMPIT[2], "KEJEPIT!"], [RANGKA[1], "+ RANGKA BAJA", true],
  [25.5, "ENTENG!", true], [27.64, "KEHUJANAN!"], [BASAH, "HP BASAH!"], [KACA, "+ KACA", true], [CANTOL, "DIGANTUNG", true], [35.76, "NANGKAP ANGIN!"], [38.54, "GOYANG!"], [SILANG[0], "+ SILANG BAJA", true], [43.1, "MASIH GOYANG!"], [MABUK, "MABUK!"], [BOLA, "+ BOLA RAKSASA", true],
  [PENUH[2], "SINYAL PENUH!", true], [60.0, "JADI PENCAKAR LANGIT", true], [MATI, "BATERAI HABIS!"], [63.1, "KEHALANG BUKIT!"]];

const clamp = (x: number) => Math.min(1, Math.max(0, x)), ease = (u: number) => { const c = clamp(u); return c * c * (3 - 2 * c); };
/** the thing in danger: what the phone shows, [from, per cent, bars] */
export const HP: [number, number, number][] = [[0, 5, 0], [BAR1, 5, 1], [TUMPUK2, 4, 1], [C.sempit, 3, 1], [C.hujan, 2, 2], [C.mabuk, 1, 2], [PENUH[0], 1, 3], [PENUH[2], 1, 4], [MATI, 0, 0], [COLOK, 5, 0]];
export const hp = (t: number) => { let i = HP.length - 1; while (i > 0 && t < HP[i][0]) i--; return { persen: HP[i][1], batang: HP[i][2] }; };

// ---- the tower: its storeys, and how far its top leans (metres, + is to the right)
export const LT = 1.6, LANTAI = 18, TINGGI = LT * LANTAI, LEBAR = 4.8;
/** how many storeys stand: two at first, then up to the top, faster and faster */
export const lantai = (t: number) => (t < NAIK[0] ? 2 : 2 + Math.floor((LANTAI - 2) * clamp((t - NAIK[0]) / (NAIK[1] - NAIK[0])) ** 1.35 + 1e-6));
export const condong = (t: number) => {
  if (t < TIUP || t >= C.tenang) return 0; const w = (T: number) => Math.sin((2 * Math.PI * t) / T);
  if (t < C.oleng) return 3.3 * ease((t - TIUP) / 1.5) + 0.35 * w(0.9) * ease((t - TIUP) / 1.2);
  if (t < SILANG[0]) return 1.25 * w(1.25);
  if (t < C.pucuk) return 1.0 * Math.exp(-3.4 * (t - SILANG[0])) * Math.cos(9 * (t - SILANG[0]));
  if (t < C.kiri) return 0.62 * w(1.2) * (t > BOLA ? Math.exp(-1.6 * (t - BOLA)) : 1);
  return -1.15 * ease((t - C.kiri - 0.1) / 0.42) * (1 - ease((t - 48.55) / 0.55));
};
/** the bend: the whole tower at first, only the top once the diagonals hold the rest */
export const lengkung = (t: number) => (t < C.pucuk ? 1.7 : 4.2);
export const geser = (y: number, t: number) => condong(t) * clamp(y / TINGGI) ** lengkung(t);
/** how far the ball hangs out of the middle of the tower */
export const ayun = (t: number) => (t < C.bola || t >= C.tenang ? 0 : t < C.kiri ? 0.12 * Math.sin((2 * Math.PI * t) / 1.9) : t < FOTO[0] ? 1.0 * ease((t - 48.4) / 0.72) : 0);
export { clamp, ease };
