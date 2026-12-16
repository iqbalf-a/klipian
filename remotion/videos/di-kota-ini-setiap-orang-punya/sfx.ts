import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import {
  track,
  place,
  make,
  env,
  pluck,
  tone,
  kick,
  snare,
  hat,
  noiseOf,
  TAU,
  type Buf,
} from "../../src/blocky/synth.ts";
export function sfx(_story: StoryT): SfxEvent[] {
  return [];
}
// Two bars of parade music. During the resets the second bar never arrives.
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const tr = track(seconds),
    hit = (t: number, b: Buf, v = 0.12, p = 0) => place(tr, b, t, v, p);
  const drum = kick(438),
    snap = snare(414),
    tick = hat(332, 0.045);
  const pop = (f: number, to: number, len: number) =>
    make(
      len,
      (t) =>
        Math.sin(TAU * t * (f + ((to - f) * t) / (2 * len))) *
        env(t, 0.004, len * 0.73, len),
    );
  const reverse = pop(1020, 115, 0.29),
    tap = pop(870, 245, 0.098),
    spring = pop(220, 730, 0.19);
  function band(
    a: number,
    b: number,
    bpm: number,
    base: number,
    minor = false,
  ) {
    const d = 60 / bpm,
      melody = minor ? [0, 3, 7, 10, 8, 7, 3, 2] : [0, 7, 4, 9, 7, 12, 11, 7];
    for (let j = 0; a + j * d < b - 0.42; j++) {
      const t = a + j * d,
        m = base + melody[j % 8];
      hit(t, j % 2 ? snap : drum, 0.068);
      hit(t, tone(base - 12 + (j % 4 === 2 ? 7 : 0), 0.23), 0.089);
      hit(t + d * 0.5, tick, 0.05, 0.3);
      hit(t + d * 0.47, pluck(m, 0.17, 0.28), 0.062, -0.32);
      if (j % 4 === 1) hit(t, tone(m + 12, 0.19, 1), 0.034, 0.4);
    }
  }
  band(0.05, 7.15, 112, 55);
  band(8.46, 14.7, 112, 55);
  band(16.14, 24.6, 112, 55);
  band(25.8, 35.3, 112, 55);
  band(36.04, 42.8, 128, 57);
  band(43.7, 51.35, 120, 57);
  band(56.73, 65.65, 120, 57);
  band(65.82, 77.75, 94, 50, true);
  for (let t = 79.6; t < 92; t += 1) {
    hit(t, tone(50, 0.28), 0.095);
    hit(t + 0.46, tick, 0.11);
    hit(t + 0.77, reverse, 0.044);
  }
  band(92.1, 100.3, 104, 50, true);
  band(100.38, 114.3, 138, 50, true);
  band(121.42, 133.75, 120, 57);
  for (const t of [
    1.94, 6.5, 9.52, 14.74, 25.8, 27.92, 33.18, 37.46, 46.76, 60.36, 73.7,
    77.84, 93.5, 100.38, 116.48, 120.54, 134.08, 138.86,
  ])
    hit(t, tap, 0.129);
  for (const t of [
    2.2, 10.74, 19.28, 29.04, 30.08, 32.86, 37.8, 78.42, 105.52, 107.12,
  ]) {
    hit(t, reverse, 0.12, -0.16);
    hit(t + 0.1, pop(750, 94, 0.28), 0.07, 0.36);
  }
  for (const t of [
    14.97, 18.3, 20.56, 21.64, 23.22, 42.12, 51.68, 58.84, 64.84, 85.58, 103.36,
    106.48, 111.68, 117.22, 125.22, 131.14, 140.84,
  ])
    hit(t, spring, 0.095);
  for (const t of [57.84, 132.74])
    for (let k = 0; k < 3; k++) hit(t + k * 0.22, snap, 0.135, 0.3);
  const n = noiseOf(777);
  for (const t of [53.5, 117.98]) {
    const final = t > 100;
    hit(t, pop(275, 60, 0.24), 0.24, -0.34);
    hit(t, tone(83, 0.34), 0.12, -0.23);
    const b = final ? 118.53 : 54.22;
    hit(
      b,
      make(
        0.56,
        (x) => (n() * 0.5 + 0.41 * Math.sin(TAU * x * 1417)) * Math.exp(-8 * x),
      ),
      0.185,
      0.18,
    );
    hit(final ? 118.94 : 55.84, final ? snap : pop(520, 65, 0.28), 0.26, 0.38);
  }
  hit(64.84, drum, 0.28);
  hit(67.1, pop(185, 36, 1.37), 0.158);
  hit(97.82, drum, 0.183);
  hit(104.48, pop(139, 88, 0.56), 0.2, 0.35);
  for (let j = 0; j < 12; j++)
    hit(
      107.86 + 0.19 * j,
      pop(490 + 38 * j, 190, 0.13),
      0.085,
      j % 2 ? 0.3 : -0.3,
    );
  hit(113, pop(310, 80, 0.21), 0.19);
  hit(114.98, drum, 0.34);
  for (let j = 0; j < 3; j++)
    hit(119.9 + j * 0.13, tone(72 + j * 4, 0.35), 0.09);
  hit(121.42, pop(58, 285, 0.89), 0.156);
  hit(122.62, drum, 0.32);
  hit(122.62, snap, 0.23);
  for (let j = 0; j < 4; j++)
    hit(125.22 + 0.13 * j, pluck(72 + 3 * j, 0.38), 0.104);
  for (let j = 0; j < 3; j++)
    hit(139 + 0.57 * j, tone(58 - 4 * j, 0.45, 2), 0.09);
  return tr;
}
