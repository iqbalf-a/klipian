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
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const tr = track(seconds),
    hit = (t: number, b: Buf, v = 0.12, p = 0) => place(tr, b, t, v, p);
  const thump = kick(11),
    snap = snare(8),
    tick = hat(12),
    noise = noiseOf(43);
  function sweep(t: number, a: number, b: number, d: number, v = 0.1, pan = 0) {
    hit(
      t,
      make(
        d,
        (x) =>
          Math.sin(TAU * (a * x + ((b - a) * x * x) / (2 * d))) *
          env(x, 0.017, d * 0.58, d),
      ),
      v,
      pan,
    );
  }
  function rush(t: number, d: number, v: number) {
    hit(
      t,
      make(d, (x) => noise() * Math.sin((Math.PI * x) / d) ** 2),
      v,
    );
  }
  // A skip on the offbeat for Bontot, a low two-note answer for the gorilla.
  for (const [start, end, beat, danger] of [
    [0, 7.21, 0.47, 0],
    [8.5, 17.95, 0.41, 0],
    [18.14, 25.67, 0.48, 0],
    [26, 33.9, 0.44, 1],
    [34.32, 43.94, 0.39, 0],
    [44.12, 52.51, 0.48, 0],
    [52.72, 58.56, 0.4, 0],
    [59.34, 67.95, 0.49, 1],
    [69.2, 79.96, 0.36, 1],
    [80.92, 94.61, 0.34, 1],
    [97.06, 103.85, 0.53, 0],
    [105.42, 110.77, 0.37, 0],
    [111.36, 117.31, 0.46, 0],
    [118.99, 131.83, 0.34, 0],
    [131.91, 135.42, 0.39, 1],
    [137.58, 143.31, 0.47, 0],
    [145.72, 148.58, 0.41, 0],
  ]) {
    for (let i = 0; start + (i + 1) * beat < end; i++) {
      const t = start + i * beat,
        base = (danger ? [40, 41, 38, 35] : [50, 45, 47, 43])[
          Math.floor(i / 4) % 4
        ];
      if (i % 2 === 0) {
        hit(t, thump, 0.079);
        hit(t, tone(base, 0.29), 0.098);
      } else hit(t, snap, 0.037, -0.21);
      hit(t + beat * 0.52, tick, 0.068, 0.32);
      if (danger)
        hit(
          t + beat * 0.27,
          pluck(base + (i % 2 ? 19 : 12), 0.21, 0.32),
          0.063,
        );
      else if (i % 4 !== 2)
        hit(
          t + beat * 0.51,
          pluck(base + [24, 19, 21, 26, 19, 24, 21, 16][i % 8], 0.166, 0.22),
          0.063,
          0.28 * Math.sin(i),
        );
    }
  }
  const sole = make(
    0.093,
    (t) =>
      (0.52 * noise() + 0.48 * Math.sin(TAU * 128 * t)) * Math.exp(-t * 43),
  );
  for (const [a, b, pace] of [
    [4, 6.94, 0.41],
    [8.51, 11.1, 0.26],
    [14.34, 16, 0.38],
    [17.4, 19.9, 0.45],
    [26, 28.48, 0.46],
    [44.12, 46.9, 0.36],
    [52.72, 54.5, 0.29],
    [77.02, 79.62, 0.23],
    [87.56, 89.85, 0.26],
    [108.42, 110.7, 0.26],
    [137.58, 139.76, 0.36],
  ])
    for (let t = a; t < b; t += pace)
      hit(t, sole, 0.086, (t - a) / (b - a) - 0.5);
  for (const t of [
    5.36, 7.34, 12.88, 22.4, 29.7, 44.56, 47.04, 59.92, 93.12, 97.49, 105.84,
    111.36, 139.84, 145.72,
  ]) {
    sweep(t, 147, 651, 0.21, 0.111);
    sweep(t + 0.13, 517, 287, 0.18, 0.055);
  }
  for (const t of [7.12, 46.2, 97.06, 143.26, 149.28]) {
    hit(
      t,
      make(
        0.7,
        (x) =>
          Math.sin(TAU * (84 * x + 3 * Math.sin(17 * x))) *
          env(x, 0.06, 0.27, 0.7) *
          (0.72 + 0.24 * Math.sin(34 * x)),
      ),
      0.125,
    );
  }
  for (const t of [4.88, 12.36, 59.34, 68.1, 71, 74.24, 117.92]) {
    sweep(t, 168, 63, 0.59, 0.116);
    rush(t, 0.5, 0.032);
  }
  for (const t of [13.55, 54.12, 61.81, 79.96, 83.44, 87.1, 128.88, 130.36]) {
    hit(t, thump, 0.227);
    rush(t, 0.34, 0.052);
  }
  for (const t of [
    21.38, 24.02, 48.42, 51.64, 60.5, 92.2, 106.82, 113.8, 128.02, 131.9,
  ]) {
    rush(t, 0.57, 0.035);
    sweep(t, 225, 813, 0.49, 0.068);
  }
  for (const t of [
    30.02, 33.08, 39.19, 39.96, 40.73, 41.5, 42.27, 69.2, 72.36, 75.1, 76.04,
    77.1, 78.2, 79.42, 119.56, 121.82, 122.28, 122.74, 123.2, 123.66, 124.12,
  ]) {
    hit(t, pluck(65, 0.17), 0.109, -0.42);
    hit(t + 0.082, pluck(72, 0.19), 0.091, 0.43);
  }
  for (const t of [34.32, 36.42, 40.86, 100.68, 102.9])
    for (let i = 0; i < 6; i++)
      hit(t + i * 0.079, tone(91 + ((i * 7) % 11), 0.103), 0.054, Math.sin(i));
  sweep(55.34, 1260, 1590, 0.23, 0.052);
  sweep(55.63, 1590, 1360, 0.26, 0.051);
  for (let i = 0; i < 16; i++) {
    sweep(
      132.29 + i * 0.176,
      136 + i * 12,
      588 + i * 18,
      0.226,
      0.062,
      Math.cos(i),
    );
  }
  for (const t of [135.52, 136.01, 136.61]) sweep(t, 263, 616, 0.125, 0.113);
  return tr;
}
