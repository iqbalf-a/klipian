/* What the men and the things do, on the clock of jam.ts, over the plucked bed; synthesised (src/mini/suara.ts), no catalogue sounds. */
import { place, track, type Buf } from "../../src/blocky/synth.ts";
import { air, bed, boing, click, flap, glide, mixOwn, noise, plop, squeak, steel, thud, tick } from "../../src/mini/suara.ts";
import type { StoryT } from "../../src/schema.ts";
import type { SfxEvent } from "../../src/sfx.ts";
import * as J from "./jam.ts";

export const sfx = (_story: StoryT): SfxEvent[] => [];                     // no catalogue sounds: everything is in own()
const bubble = (k: number) => plop(k), ding = (f: number) => steel(f, 0.5), crack = noise(0.35, 1900, 0.8, 71, 0.002, 0.3), splash = noise(1.5, 1500, 0.5, 72, 0.01, 1.3), dust = noise(0.9, 500, 0.7, 73, 0.004, 0.8), foot = noise(0.06, 900, 1, 74, 0.004, 0.05);
function effects() {
  const out = track(J.TOTAL + 3), put = (b: Buf, t: number, v: number, pan = 0) => t >= 0 && place(out, b, t, v, pan), wet = (t: number, v: number) => { put(splash, t, v); put(thud, t, v * 0.8); for (let i = 0; i < 7; i++) put(bubble((i * 3) % 7), t + 0.15 + i * 0.09, v * 0.25, Math.sin(i * 2) * 0.6); }, voices = (t: number, v: number) => { for (let i = 0; i < 4; i++) put(glide(520 + 90 * i, 760 + 110 * i, 0.22), t + 0.04 * i, v, i * 0.4 - 0.6); };
  put(ding(1568), 3.1, 0.16, 0.4); put(ding(1568), 3.35, 0.13, 0.4);                                                              // the seller taps the bowl
  for (let t = 6.1; t < 8.2; t += 0.42) put(noise(0.3, 700, 1.2, 80, 0.06, 0.2), t, 0.28, -0.3); put(squeak, 7.75, 0.18); put(squeak, 8.1, 0.22);
  put(crack, J.SNAP, 1); put(thud, J.SNAP, 0.8); put(boing, J.SNAP + 0.1, 0.3, -0.4); put(glide(900, 260, 1.4), 9.2, 0.08); wet(J.HITS, 0.6);
  put(air(1.4, 300, 900, 81), J.POLE - 0.1, 0.3); for (let i = 0; i < 4; i++) put(tick(420 - 30 * i), J.POLE + 0.3 + 0.35 * i, 0.35); put(glide(800, 160, 0.7), J.GONE - 0.65, 0.13); put(plop(0), J.GONE - 0.05, 0.6); put(splash, J.GONE - 0.1, 0.25);
  for (let i = 0; i < 26; i++) put(noise(0.05, 3800, 1.5, 82, 0.005, 0.04), J.CHALK + 0.045 * i, 0.16, i / 13 - 1); for (let i = 0; i < 10; i++) put(tick(900 + 60 * i), J.CHALK + 0.75 + 0.07 * i, 0.16, i * 0.15 - 0.7); put(ding(1320), 18.6, 0.12);
  put(air(0.7, 600, 2000, 83), J.THROW, 0.45); put(glide(900, 300, 0.7), 21.6, 0.12); put(flap, 22.2, 0.4);
  put(air(2.6, 500, 2200, 84), J.KITE - 0.3, 0.5); for (let i = 0; i < 9; i++) put(flap, J.KITE + 0.1 + i * 0.26, 0.2, i / 5 - 0.8); put(glide(420, 1100, 0.6), J.KITE, 0.1); put(thud, J.LANDED, 0.7, 0.4);
  for (const t of [J.ROPE, J.CABLE]) { put(air(0.75, 500, 1500, 85), t, 0.35); for (let i = 0; i < 6; i++) put(tick(500 + 80 * i), t + 0.1 * i, 0.22, i / 3 - 1); } put(steel(340, 0.3), J.CABLE + J.PULL_TIME, 0.4, 0.4); put(thud, J.RELEASE + 7 / 30, .18, .4);
  put(click, J.NIAGARA[0], 0.8); put(noise(J.NIAGARA[1] - J.NIAGARA[0], 700, 0.4, 86, 0.6, 1), J.NIAGARA[0], 0.12); for (let i = 0; i < 7; i++) put(flap, 29.2 + i * 0.6, 0.12, 0.3);
  put(squeak, J.SAG, 0.25); put(squeak, J.SAG + 0.5, 0.2); put(glide(700, 170, 1.9), J.SAG + 0.2, 0.11); wet(J.SPLASH, 1);
  for (let i = 0; i < 5; i++) { put(thud, J.TOWER + i * J.FLOOR, 0.9); put(steel(300 + 70 * i, 0.22), J.TOWER + i * J.FLOOR, 0.5, i % 2 ? 0.3 : -0.3); } put(ding(784), J.TOWER + 1.25, 0.2); put(air(1.8, 400, 1500, 87), J.LIFTED - 1.8, 0.3); put(ding(1047), J.LIFTED, 0.2); voices(J.LIFTED, 0.05);
  put(squeak, J.LEAN, 0.3); put(steel(130, 0.7), J.LEAN + 0.1, 0.6); put(squeak, J.LEAN + 0.6, 0.22); put(steel(110, 0.7), J.LEAN + 0.95, 0.5);
  put(air(1.2, 400, 1300, 88), J.BACK, 0.35); put(glide(1200, 300, 0.6), J.BLOCK - 0.62, 0.12); put(thud, J.BLOCK, 1); put(thud, J.BLOCK + 0.03, 1); put(dust, J.BLOCK, 0.8); put(steel(150, 0.6), J.BLOCK + 0.12, 0.6);
  for (let i = 0; i < 12; i++) { const t = J.ROAD + i * 0.155; put(thud, t, 0.4); put(steel(420 + 25 * i, 0.09), t, 0.3, i % 2 ? 0.5 : -0.5); } put(thud, J.HEAVY + 0.12, 1); put(steel(95, 0.8), J.HEAVY + 0.12, 0.8); put(squeak, J.HEAVY + 0.3, 0.25);
  put(squeak, J.DRUM + 0.3, 0.2); put(squeak, J.DRUM + 1.0, 0.24); put(thud, 60.3, 1); put(dust, 60.3, 0.6); put(boing, 60.45, 0.3);
  for (let t = J.SPIN - 0.3; t < 65; t += 0.11) put(tick(1500 + 300 * Math.sin(t * 3)), t, 0.13, Math.sin(t) * 0.4); put(air(3.2, 700, 1900, 89), J.SPIN - 0.3, 0.3);
  for (let i = 0; i < 22; i++) put(tick(900 + 55 * i), J.WIRES[0] + 1.35 * (i / 22) ** 1.35, 0.25); put(ding(1568), J.WIRES[0] + 1.36, 0.25);
  put(steel(1900, 0.05), 70.75, 0.3); for (let i = 0; i < 9; i++) put(tick(1300 + 40 * (i % 3)), 70.85 + 0.12 * i + 0.006 * i * i, 0.3 * (1 - i / 12), i / 8 - 0.4);                                   // the helmet rolls
  put(air(3.4, 350, 1500, 90), J.WIND - 0.2, 0.75); put(air(3.4, 500, 2100, 91), 73.4, 0.6, 0.3); for (let i = 0; i < 4; i++) { put(squeak, J.TWIST + 0.4 * i, 0.22, i % 2 ? 0.5 : -0.5); put(steel(120 + 12 * i, 0.4), J.TWIST + 0.4 * i, 0.45); }
  put(click, J.TACOMA[0], 0.7); for (let t = J.TACOMA[0]; t < J.TACOMA[1]; t += 1 / 16) put(tick(2300), t, 0.05); put(squeak, 76.4, 0.2); put(steel(115, 0.5), 77.2, 0.5); put(crack, J.BREAK, 1); put(thud, J.BREAK, 1); for (let i = 0; i < 6; i++) put(steel(170 + 45 * i, 0.3), J.BREAK + 0.07 * i, 0.5, i / 3 - 0.8); put(splash, J.BREAK + 1.0, 0.5);
  for (let i = 0; i < 8; i++) put(steel(560 - 30 * i, 0.08), J.OFF + 0.14 * i, 0.3, i / 4 - 1); for (let i = 0; i < 11; i++) { put(tick(700), J.TRUSS + 0.1 * i, 0.4, i / 5 - 1); put(steel(620 + 40 * i, 0.12), J.TRUSS + 0.1 * i, 0.3, i / 5 - 1); } put(air(2.4, 900, 2600, 92), J.CALM, 0.35); voices(84.6, 0.05);
  J.footfalls.forEach((at, i) => put(foot, at, 0.5, i % 2 ? 0.12 : -0.12)); voices(J.runs[1][0], 0.06); voices(J.runs[2][0], 0.05); put(air(3, 500, 1800, 93), 90.6, 0.3); [523, 659, 784, 1047].forEach((f, i) => put(ding(f), J.NAME + i * 0.08, 0.22, i * 0.3 - 0.45));
  put(squeak, J.EMPTY + 0.3, 0.12, 0.3); put(ding(1568), 96.2, 0.12, 0.2); put(glide(520, 200, 0.6), J.SHOCK, 0.14); put(air(0.7, 500, 1500, 94), J.AGAIN - 0.35, 0.3);
  return out;
}
/** the video's own sound: [left, right] at 48 kHz */
export const own = (_story: StoryT, seconds: number): [Buf, Buf] => {
  const turn = J.runs[1][0];
  const mix = mixOwn(seconds, effects(), bed(seconds, [38, 33, 35, 31], [35], [[J.SNAP - 0.1, 9.4], [J.NIAGARA[0], J.NIAGARA[1]], [36.7, 38.4], [70.1, J.TACOMA[1]], [turn - .6, turn], [J.EMPTY - 0.1, J.TOTAL]]));
  // Leave the first steps audible at a distance, then bring the sound forward on “Akhirnya”.
  for (const channel of mix) {
    for (let i = Math.round((turn - .56) * 48000); i < Math.round(turn * 48000); i++) {
      const remaining = turn - i / 48000;
      channel[i] *= .045 + .955 * Math.max(0, (remaining - .5) / .06);
    }
  }
  return mix;
};
