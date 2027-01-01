/* What the men, the tower and the wind do, on the clock of jam.ts, over the plucked bed; synthesised (src/mini/suara.ts), no catalogue sounds. */
import { place, track, type Buf } from "../../src/blocky/synth.ts";
import { air, bed, boing, click, glide, mixOwn, noise, plop, squeak, steel, thud, tick } from "../../src/mini/suara.ts";
import type { StoryT } from "../../src/schema.ts";
import type { SfxEvent } from "../../src/sfx.ts";
import * as J from "./jam.ts";

export const sfx = (_story: StoryT): SfxEvent[] => [];                     // no catalogue sounds: everything is in own()
const bata = noise(0.07, 950, 1.2, 311, 0.002, 0.065), debu = noise(0.7, 480, 0.7, 312, 0.004, 0.6), retak = noise(0.16, 1900, 0.9, 313, 0.001, 0.15), kaca = (f: number, d = 0.25) => steel(f, d), lonceng = (f: number, d = 0.5) => steel(f, d), jari = tick(3000);
function effects() {
  const out = track(J.TOTAL + 3), C = J.C, put = (b: Buf, t: number, v: number, pan = 0) => t >= 0 && place(out, b, t, v, pan);
  const sorak = (t: number, v: number) => { for (let i = 0; i < 5; i++) put(glide(520 + 80 * i, 760 + 100 * i, 0.22), t + 0.045 * i, v, i * 0.35 - 0.7); }, kaget = (t: number, v: number) => put(glide(640, 240, 0.4), t, v), jatuh = (t: number, v: number, pan = 0) => { put(thud, t, v, pan); put(debu, t, v * 0.4, pan); }, angin = (a: number, b: number, v: number, lo = 300, hi = 1200) => put(air(b - a, lo, hi, 320 + Math.round(a)), a, v), gagal = (t: number, v: number) => { put(glide(330, 300, 0.12), t, v); put(glide(262, 220, 0.2), t + 0.14, v); }, meong = (t: number, v: number, pan: number) => { for (let i = 0; i < 6; i++) put(glide(430 + 25 * (i % 2), 400, 0.06), t + 0.065 * i, v, pan); }, kwek = (t: number, v: number, pan: number) => [0, 0.17, 0.3].forEach((d) => put(glide(620, 380, 0.11), t + d, v, pan)), bar = (t: number, i: number, v = 0.3) => put(lonceng(660 * 1.25 ** i, 0.3), t, v);
  // the message that will not go, the hill in between
  gagal(J.GAGAL, 0.34); put(boing, 0.5, 0.08); meong(0.9, 0.05, 0.5); angin(2.15, 3.35, 0.3, 300, 1000); [2.35, 2.85, 3.3].forEach((t) => put(plop(1), t, 0.3));
  // the pile
  for (let j = 2; j < 8; j++) { const t = J.TUMPUK - 0.15 * (7 - j); put(bata, t, 0.5); put(thud, t, 0.3 + 0.08 * (j - 2)); } jatuh(J.TUMPUK, 0.7); put(boing, 4.74, 0.14); put(thud, 5.1, 0.5); sorak(5.14, 0.05); bar(J.BAR1, 0, 0.4); bar(J.BAR1 + 0.1, 1, 0.3); sorak(J.BAR1 + 0.3, 0.04);
  for (let j = 0; j < 9; j++) { put(bata, J.TUMPUK2 - 0.14 + 0.03 * j, 0.45, j % 2 ? 0.3 : -0.3); } jatuh(J.TUMPUK2, 0.9); put(boing, J.TUMPUK2 + 0.05, 0.12); sorak(J.TUMPUK2 + 0.15, 0.05); angin(C.tinggi, C.bawah, 0.2); for (let i = 0; i < 5; i++) put(bata, 9.0 + 0.2 * i, 0.28, i * 0.3 - 0.6);
  // too heavy: it groans, then it cracks
  [10.5, 11.0, 11.4].forEach((t, i) => { put(squeak, t, 0.14 + 0.03 * i); put(glide(120 - 10 * i, 84, 0.4), t, 0.2); }); put(retak, J.RETAK, 1); put(thud, J.RETAK, 0.9); put(steel(96, 0.5), J.RETAK, 0.5); [0.14, 0.24, 0.37, 0.5].forEach((d, i) => put(retak, J.RETAK + d, 0.5 - 0.08 * i, i % 2 ? 0.4 : -0.4)); kaget(J.RETAK + 0.12, 0.09);
  J.TEBAL.forEach((t, i) => { jatuh(t, 0.9 + 0.1 * i); for (let k = 0; k < 6; k++) put(bata, t - 0.12 + 0.025 * k, 0.4, k * 0.3 - 0.7); }); sorak(J.TEBAL[1] + 0.16, 0.05);
  J.SEMPIT.forEach((t, i) => { put(noise(0.3, 340, 0.8, 330 + i, 0.05, 0.1), t - 0.28, 0.5); jatuh(t, 0.7 + 0.12 * i, i % 2 ? 0.3 : -0.3); put(bata, t, 0.6); }); put(steel(300, 0.1), J.SEMPIT[1], 0.3); put(squeak, J.SEMPIT[2] + 0.02, 0.3); kaget(J.SEMPIT[2] + 0.1, 0.11); [18.95, 19.25].forEach((t) => put(squeak, t, 0.12));
  // steel: it rings, the wall falls out and the frame stands
  put(thud, J.RANGKA[0], 0.9); [196, 294].forEach((f) => put(steel(f, 0.6), J.RANGKA[0], 0.45)); put(thud, J.RANGKA[1], 1); [247, 370, 494].forEach((f) => put(steel(f, 0.7), J.RANGKA[1], 0.4)); sorak(J.RANGKA[1] + 0.2, 0.05); for (let i = 0; i < 4; i++) put(tick(1300 + 120 * i), 21.5 + 0.22 * i, 0.3, i * 0.3 - 0.4); put(squeak, J.ROBOH[0] - 0.05, 0.16); jatuh(J.ROBOH[1], 1); for (let i = 0; i < 8; i++) put(bata, J.ROBOH[1] + 0.03 * i, 0.5 - 0.04 * i, Math.sin(i * 2) * 0.6); sorak(J.ROBOH[1] + 0.17, 0.05);
  { let last = J.lantai(J.NAIK[0]); for (let t = J.NAIK[0]; t <= J.NAIK[1] + 0.02; t += 1 / 120) { const n = J.lantai(t); if (n !== last) { put(steel(180 * 2 ** ((n - 2) / 12), 0.25), t, 0.5, n % 2 ? 0.3 : -0.3); put(thud, t, 0.3); last = n; } } } sorak(J.NAIK[1] + 0.08, 0.06); angin(24.4, 26.2, 0.25, 300, 1500); kwek(24.1, 0.05, -0.5);
  // rain
  put(steel(70, 1.2), J.HUJAN - 0.05, 0.5); put(noise(C.kaca + 0.5 - J.HUJAN, 2600, 0.5, 340, 0.1, 0.5), J.HUJAN, 0.34); put(noise(C.kaca + 0.5 - J.HUJAN, 700, 0.6, 341, 0.1, 0.5), J.HUJAN, 0.3); for (let i = 0; i < 22; i++) put(plop(i % 5), J.HUJAN + 0.1 * i, 0.08 + 0.05 * (i % 3), Math.sin(i * 3) * 0.7); kaget(J.HUJAN + 0.15, 0.08); gagal(J.BASAH, 0.3);
  // glass on its winch, hung in its hooks
  for (let t = C.kaca + 0.1, i = 0; t < J.KACA - 0.1; t += 0.14, i++) put(tick(i % 2 ? 900 : 1040), t, 0.26, 0.2); put(kaca(1180, 0.4), J.KACA, 0.5); put(thud, J.KACA, 0.5); put(click, J.CANTOL, 0.9); [880, 1320, 1760].forEach((f, i) => put(kaca(f, 0.35), J.CANTOL + 0.02 * i, 0.3)); for (let i = 0; i < 4; i++) put(click, J.CANTOL + 0.14 + 0.11 * i, 0.4, i * 0.3 - 0.45);
  // wind in the sail
  put(glide(210, 120, 0.5), J.BELUM, 0.26); kaget(J.BELUM + 0.2, 0.1); angin(J.BELUM, 35.4, 0.3); angin(35.1, C.oleng, 0.75, 200, 1300); put(squeak, 36.2, 0.2); put(squeak, 36.9, 0.22); put(glide(150, 70, 1.1), 36.0, 0.25);
  for (let i = 0; i < 3; i++) { const t = J.OLENG + 0.02 + 0.62 * i; angin(t - 0.3, t + 0.3, 0.4, 260, 1000); put(noise(0.4, 620, 0.9, 350 + i, 0.1, 0.2), t, 0.45, i % 2 ? 0.5 : -0.5); put(squeak, t, 0.2, i % 2 ? 0.4 : -0.4); put(thud, t + 0.3, 0.45, i % 2 ? 0.5 : -0.5); } kaget(38.6, 0.09);
  J.SILANG.forEach((t, i) => { put(steel(150 * 2 ** (i / 7), 0.45), t, i ? 0.45 : 0.7, i % 2 ? 0.3 : -0.3); put(thud, t, i ? 0.6 : 1); }); sorak(J.SILANG[5] + 0.12, 0.06); angin(C.pucuk, J.MABUK, 0.34); [42.6, 43.2, 43.8].forEach((t) => put(squeak, t, 0.18)); put(glide(420, 300, 0.45), J.MABUK, 0.14); put(glide(300, 420, 0.45), J.MABUK + 0.45, 0.12); for (let i = 0; i < 5; i++) put(lonceng(1500 + 160 * (i % 3), 0.18), J.MABUK + 0.05 + 0.17 * i, 0.12, Math.sin(i * 2) * 0.6);
  // the ball
  for (let t = C.bola + 0.1, i = 0; t < J.BOLA - 0.08; t += 0.13, i++) put(tick(i % 2 ? 620 : 720), t, 0.3); put(steel(65, 1.5), J.BOLA, 1); put(steel(98, 1.1), J.BOLA, 0.6); jatuh(J.BOLA, 1); sorak(J.BOLA + 0.15, 0.06); put(squeak, J.KIRI, 0.25, -0.5); angin(J.KIRI - 0.2, J.KIRI + 0.5, 0.35); put(noise(0.8, 260, 0.8, 360, 0.25, 0.4), 48.4, 0.6, 0.4); put(steel(82, 0.9), J.KANAN, 0.6, 0.5);
  // Taipei, 2015: wind outside, the ball groaning in its ropes
  put(click, J.FOTO[0], 0.8); put(noise(3, 480, 0.5, 361, 0.3, 0.5), J.FOTO[0], 0.36); put(steel(58, 1.2), 51.05, 0.5); put(squeak, 50.6, 0.18, -0.4); put(squeak, J.SEMETER, 0.26, 0.4); put(noise(0.7, 240, 0.8, 362, 0.2, 0.4), J.SEMETER - 0.2, 0.6); kaget(J.SEMETER + 0.05, 0.08); put(click, J.FOTO[1], 0.6);
  // calm; the bars; what stands there
  [523, 784].forEach((f, i) => put(lonceng(f, 0.6), J.TENANG + 0.06 + 0.1 * i, 0.32)); J.PENUH.forEach((t, i) => bar(t, i + 1, 0.34)); sorak(J.PENUH[2] + 0.2, 0.06); angin(C.hasil, J.GEDUNG, 0.42, 300, 1700); put(thud, J.GEDUNG, 1); put(steel(98, 1), J.GEDUNG, 0.6); [523, 659, 784, 1047].forEach((f, i) => put(lonceng(f), J.GEDUNG + 0.06 * i, 0.26, i * 0.3 - 0.45)); sorak(J.GEDUNG + 0.3, 0.09); kwek(60.0, 0.05, 0.5);
  // the battery
  put(glide(520, 110, 0.5), J.MATI, 0.36); put(thud, J.MATI, 0.4); kaget(J.MATI + 0.2, 0.09); put(noise(J.DARAT - J.LUNCUR, 1500, 2.2, 363, 0.1, 0.05), J.LUNCUR, 0.5); put(glide(1100, 380, J.DARAT - J.LUNCUR), J.LUNCUR, 0.14); jatuh(J.DARAT, 0.7); put(boing, J.DARAT, 0.14); put(click, J.COLOK, 0.9); for (let i = 0; i < 4; i++) put(jari, J.COLOK + 0.03 * i, 0.3); put(lonceng(880, 0.25), J.COLOK + 0.05, 0.3);
  return out;
}
/** the video's own sound: [left, right] at 48 kHz */
export const own = (_story: StoryT, seconds: number): [Buf, Buf] =>
  mixOwn(seconds, effects(), bed(seconds, [38, 45, 43, 40], [45, 40], [[11.2, J.TEBAL[0]], [J.AMAN - 0.15, 35.1], [J.FOTO[0], J.TENANG], [J.GEDUNG - 0.5, J.GEDUNG], [60.4, J.TOTAL]]));
