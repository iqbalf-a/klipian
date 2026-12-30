/* What the men and the machine do, on the clock of jam.ts, over the plucked bed; synthesised (src/mini/suara.ts), no catalogue sounds. */
import { place, track, type Buf } from "../../src/blocky/synth.ts";
import { air, bed, boing, click, flap, glide, mixOwn, noise, plop, squeak, steel, thud, tick } from "../../src/mini/suara.ts";
import type { StoryT } from "../../src/schema.ts";
import type { SfxEvent } from "../../src/sfx.ts";
import { DORONGAN } from "./foto.ts";
import * as J from "./jam.ts";

export const sfx = (_story: StoryT): SfxEvent[] => [];                     // no catalogue sounds: everything is in own()
const langkah = noise(0.06, 780, 1, 274, 0.004, 0.05), kayu = steel(180, 0.07), debu = noise(0.7, 480, 0.7, 273, 0.004, 0.6), pasir = noise(0.9, 1500, 0.6, 271, 0.005, 0.8), bilah = noise(0.05, 2300, 1.4, 272, 0.002, 0.045), pompa = noise(0.3, 1900, 1.1, 275, 0.02, 0.24), lonceng = (f: number, d = 0.5) => steel(f, d), jari = tick(3100);
const ombak = noise(3.4, 420, 0.5, 276, 1.4, 1.9);
function effects() {
  const out = track(J.TOTAL + 3), put = (b: Buf, t: number, v: number, pan = 0) => t >= 0 && place(out, b, t, v, pan);
  const sorak = (t: number, v: number) => { for (let i = 0; i < 5; i++) put(glide(520 + 80 * i, 760 + 100 * i, 0.22), t + 0.045 * i, v, i * 0.35 - 0.7); }, kaget = (t: number, v: number) => put(glide(640, 240, 0.4), t, v), jatuh = (t: number, v: number, pan = 0) => { put(thud, t, v, pan); put(debu, t, v * 0.4, pan); };
  // steps: one for every 24 cm of road, as in the picture; ticks of the free wheel and the chain by the distance the wheel turns
  const tiap = (a: number, b: number, m: number, f: (t: number, i: number) => void) => { let last = Math.floor(J.jalan(a) / m); for (let t = a, i = 0; t < b; t += 1 / 120) { const k = Math.floor(J.jalan(t) / m); if (k !== last) { last = k; f(t, i++); } } };
  const gerobak = (a: number, b: number, v: number) => put(noise(b - a, 240, 0.7, 280 + Math.round(a), 0.12, 0.2), a, v), rantai = (a: number, b: number, v: number) => tiap(a, b, 0.14, (t, i) => put(tick(i % 2 ? 1900 : 2150), t, v, 0.2)), angin = (a: number, b: number, v: number, lo = 400, hi = 1500) => put(air(b - a, lo, hi, 290 + Math.round(a)), a, v);
  for (const t of [0, 2.6, 5.4, 81.6, 84.2]) put(ombak, t, 0.12, 0.4);
  for (const [t] of J.TAKIK) { for (let i = 0; i < 9; i++) put(bilah, t - 0.16 + 0.018 * i, 0.32 + 0.02 * i, 0.3); put(steel(240, 0.12), t, t === J.TUTUP ? 0.9 : 0.42, 0.3); put(thud, t, t === J.TUTUP ? 1 : 0.35, 0.3); } put(steel(118, 0.7), J.TUTUP, 0.7); put(debu, J.TUTUP, 0.4);
  angin(2.6, 3.84, 0.2); for (let t = 5.75, i = 0; t < 6.5; t += 0.13, i++) put(langkah, t, 0.45, i % 2 ? 0.2 : -0.2); kaget(6.55, 0.07);
  put(kayu, J.PAPAN, 0.8); jatuh(J.PAPAN, 0.6); J.RODA.forEach((t, i) => { jatuh(t, 0.7, i * 0.6 - 0.3); put(kayu, t, 0.6, i * 0.6 - 0.3); put(steel(520, 0.1), t, 0.25, i * 0.6 - 0.3); }); sorak(J.RODA[1] + 0.2, 0.05);
  put(boing, J.DUDUK, 0.16); for (const [a, b] of [[J.DORONG, 11.95], [12.86, 15.1]]) { tiap(a, b, 0.08, (t, i) => put(langkah, t, 0.42, (i % 3) * 0.3 - 0.3)); gerobak(a, b, 0.24); } for (let i = 0; i < 3; i++) put(glide(420 - 40 * i, 210 - 20 * i, 0.5), J.CAPEK + 0.16 * i, 0.09, i * 0.3 - 0.3); for (let i = 0; i < 6; i++) put(plop((i * 2) % 5), 15.6 + 0.12 * i, 0.12, i % 2 ? 0.4 : -0.4);
  J.PEDAL.forEach((t, i) => { put(steel(430 + 120 * i, 0.14), t, 0.6); put(thud, t, 0.5); }); sorak(J.PEDAL[1] + 0.2, 0.05); put(boing, J.NAIK, 0.18); gerobak(19.9, 21.1, 0.2); for (let i = 0; i < 3; i++) put(squeak, 20.0 + 0.36 * i, 0.09, 0.2);
  gerobak(J.SEKALI[0], J.SEKALI[1], 0.26); put(click, J.SEKALI[0], 0.4); put(squeak, 22.6, 0.12); put(squeak, 23.4, 0.12); put(lonceng(660, 0.3), J.SEKALI[1], 0.2); gerobak(24.24, 25.45, 0.12); for (let t = 24.3, i = 0; t < 25.4; t += 0.07, i++) put(jari, t, 0.16, i * 0.12 - 0.9);
  angin(J.GEDE - 0.4, J.GEDE + 0.02, 0.26, 260, 900); jatuh(J.GEDE, 1); [330, 495, 742].forEach((f, i) => put(steel(f, 0.4), J.GEDE + 0.02 * i, 0.3)); sorak(J.GEDE + 0.32, 0.06); angin(J.JAUH, 29.5, 0.42); tiap(J.JAUH, 29.5, 0.1, (t) => put(jari, t, 0.07)); sorak(28.2, 0.05);
  angin(30.5, 33.0, 0.2, 300, 700); put(glide(300, 900, 0.7), 31.7, 0.09); kaget(32.4, 0.08); put(squeak, 32.75, 0.1); gerobak(33.0, J.BATU, 0.2);
  put(kayu, J.BATU, 1); put(thud, J.BATU, 1); put(steel(300, 0.3), J.BATU, 0.6); put(glide(760, 190, 1.0), J.BATU + 0.1, 0.16); put(pasir, J.NYUNGSEP, 0.8, 0.3); put(thud, J.NYUNGSEP, 0.9, 0.3); put(steel(210, 0.4), J.BATU + 0.8, 0.5, 0.2); for (let i = 0; i < 4; i++) put(flap, J.NYUNGSEP + 0.18 + 0.17 * i, 0.16, 0.3);
  J.SAMA.forEach((t, i) => { jatuh(t, 0.7, i * 0.6 - 0.3); put(steel(620 + 90 * i, 0.3), t, 0.4, i * 0.6 - 0.3); }); sorak(J.SAMA[1] + 0.2, 0.05); angin(J.TENGAH - 0.36, J.TENGAH, 0.2, 500, 1300); put(steel(390, 0.2), J.TENGAH, 0.7); put(thud, J.TENGAH, 0.5); for (let i = 0; i < 22; i++) put(tick(1500 + 22 * i), J.RANTAI[0] + (0.7 * i) / 22, 0.3); put(click, J.RANTAI[1], 0.7); sorak(J.RANTAI[1] + 0.15, 0.05);
  for (let t = 41.1, i = 0; t < 43.6; t += 0.13, i++) put(tick(i % 2 ? 1250 : 1450), t, 0.24); put(lonceng(523, 0.3), 41.2, 0.14, 0.2); put(lonceng(1568, 0.3), 42.74, 0.14, -0.2); angin(J.TIGA[0], J.TIGA[1], 0.24); rantai(J.TIGA[0], J.TIGA[1], 0.2); [44.74, 45.34, J.TIGA[1]].forEach((t, i) => put(lonceng(659 + 165 * i, 0.35), t, 0.24));
  tiap(47.32, 51.95, 0.2, (t, i) => { put(i % 2 ? kayu : thud, t, 0.42, Math.sin(i * 2) * 0.4); put(steel(700 + 130 * (i % 4), 0.05), t + 0.02, 0.22, Math.cos(i) * 0.5); }); put(noise(1.4, 2600, 1.4, 285, 0.1, 0.2), 50.45, 0.12); for (let t = 50.9, i = 0; t < 51.9; t += 0.075, i++) put(tick(2000 + 200 * (i % 2)), t, 0.2);
  put(plop(0), J.BAN, 0.7); put(thud, J.BAN, 0.8); J.POMPA.forEach((t, i) => { put(pompa, t - 0.08, 0.42 + 0.08 * i, -0.2); put(thud, t, 0.4, -0.2); put(glide(180 + 60 * i, 260 + 80 * i, 0.16), t, 0.14, 0.2); }); put(click, J.FOTO[0], 0.8); DORONGAN.forEach((t) => { put(pompa, t - 0.1, 0.3, -0.3); put(kayu, t, 0.2, -0.3); }); put(click, J.FOTO[1], 0.6);
  angin(J.FOTO[1], 61.3, 0.42); rantai(J.FOTO[1], 62.4, 0.13); sorak(J.KENCENG, 0.06); sorak(J.AMAN + 0.05, 0.05); put(glide(500, 160, 0.9), 63.3, 0.09);
  angin(63.95, 66.6, 0.62, 300, 2100); angin(66.4, 70.7, 0.46, 700, 1900); rantai(63.95, 66.5, 0.2); kaget(J.PANIK, 0.12); kaget(J.PANIK + 0.4, 0.09); tiap(63.95, 66.5, 0.5, (t, i) => put(thud, t, 0.22, i % 2 ? 0.3 : -0.3)); put(steel(560, 0.2), J.REM, 0.8); put(thud, J.REM, 0.6); for (let i = 0; i < 4; i++) put(tick(900 + 90 * i), J.REM + 0.1 + 0.05 * i, 0.4); put(squeak, J.TUAS - 0.2, 0.24); put(click, J.TUAS, 0.7); put(click, J.JEPIT, 0.8); put(noise(0.7, 1700, 5, 286, 0.03, 0.4), J.JEPIT, 0.3);
  for (let i = 0; i < 5; i++) put(squeak, 70.5 + 0.24 * i, 0.34 - 0.03 * i, 0.1); put(noise(1.3, 620, 0.7, 287, 0.1, 0.5), 70.5, 0.62); jatuh(J.PAS, 0.7); put(steel(330, 0.2), J.PAS, 0.4); sorak(J.PAS + 0.4, 0.08); put(lonceng(784, 0.6), 74.45, 0.22); put(lonceng(988, 0.6), 74.6, 0.18);
  angin(76.95, 78.4, 0.24, 350, 1500); for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) put(steel(k ? 2093 : 2349, 0.28), J.BEL + 0.24 * k + 0.028 * i, 0.3 - 0.03 * i, 0.1); [523, 659, 784, 1047].forEach((f, i) => put(lonceng(f), J.BEL + 0.06 + 0.08 * i, 0.2, i * 0.3 - 0.45)); sorak(J.BEL + 0.5, 0.08);
  kaget(J.TUTUP + 0.1, 0.1); put(kayu, J.TUTUP + 0.2, 0.6, 0.1); for (let i = 0; i < 6; i++) put(steel(2349, 0.2), 83.45 + 0.028 * i, 0.16, -0.4); sorak(83.2, 0.05); put(glide(520, 200, 0.6), 83.7, 0.1); for (let t = 84.65, i = 0; t < 85.5; t += 0.17, i++) put(langkah, t, 0.45, i % 2 ? 0.15 : -0.15);
  return out;
}
/** the video's own sound: [left, right] at 48 kHz */
export const own = (_story: StoryT, seconds: number): [Buf, Buf] =>
  mixOwn(seconds, effects(), bed(seconds, [38, 34, 41, 36], [38], [[12.0, 12.9], [30.4, J.SAMA[0]], [J.FOTO[0], J.FOTO[1]], [J.AMAN, J.REM], [73.0, 74.42], [J.BEL - 0.7, J.BEL], [J.MASALAH - 0.05, J.TOTAL]]));
