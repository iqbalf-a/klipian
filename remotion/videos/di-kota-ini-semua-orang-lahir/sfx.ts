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
  // Three high notes for the lives. Invert the phrase at the bank, resolve it after the fountain.
  for (const [start, end, step, low] of [
    [0, 5.4, 0.46, 0],
    [7.66, 15.15, 0.51, 0],
    [18.32, 30, 0.42, 0],
    [33.94, 40.45, 0.46, 0],
    [40.5, 51, 0.51, 0],
    [54.12, 63.5, 0.41, 0],
    [63.68, 73.5, 0.42, 0],
    [74.02, 82.3, 0.37, 1],
    [85, 90, 0.52, 1],
    [90.44, 102.3, 0.33, 1],
    [103.3, 105.4, 0.48, 1],
    [108.28, 121, 0.37, 0],
    [121.16, 126.25, 0.58, 0],
    [131.42, 139.5, 0.43, 0],
  ]) {
    for (let i = 0; start + i * step < end - 0.42; i++) {
      const t = start + i * step,
        base = (low ? [45, 41, 38, 40] : [48, 43, 45, 41])[
          Math.floor(i / 4) % 4
        ];
      if (i % 2 === 0) {
        hit(t, thump, 0.077);
        hit(t, tone(base, step * 0.87), 0.091);
      } else hit(t, snap, 0.032);
      hit(t + step / 2, tick, 0.045, -0.25);
      if (i % 4 !== 3)
        hit(
          t + 0.04,
          pluck(
            base + (low ? [24, 19, 15] : [19, 24, 28])[i % 4],
            step * 0.74,
            0.22,
          ),
          0.058,
          i % 2 ? 0.3 : -0.3,
        );
    }
  }
  for (const t of [
    1.7, 20.1, 46.04, 56.4, 88.74, 112.58, 119.88, 121.96, 135.8,
  ])
    for (let i = 0; i < 3; i++)
      hit(t + 0.117 * i, tone([72, 76, 79][i], 0.3), 0.12, (i - 1) * 0.45);
  for (const t of [
    5.92, 16.36, 19.08, 27.66, 37.28, 62.32, 86.64, 126.76, 129.86, 140.22,
  ])
    sweep(t, 420, 93, 0.33, 0.11);
  for (const t of [
    8.62, 9.18, 9.65, 11.56, 12.08, 38.76, 38.94, 39.18, 39.4, 60.8, 82.02,
    125.34,
  ])
    rush(t, 0.16, 0.046);
  sweep(22.64, 854, 111, 0.72);
  hit(23.36, thump, 0.27);
  hit(23.37, snap, 0.15);
  for (const t of [31.22, 78.5, 79.88, 83.44, 98.74]) {
    hit(t, thump, 0.22);
    rush(t, 0.38, 0.054);
    for (let i = 0; i < 6; i++)
      hit(t + i * 0.049, pluck(45 - i, 0.14, 0.72), 0.105);
  }
  for (const t of [
    46.94, 51.66, 74.02, 76.42, 108.28, 110.1, 112.58, 115.3, 118.36,
  ]) {
    rush(t, 0.73, 0.038);
    sweep(t, 147, 783, 0.68, 0.061);
  }
  for (const t of [51.66, 58.54, 75.44, 109.04, 112.74, 116.56, 133.3, 135.8]) {
    for (let i = 0; i < 10; i++)
      hit(
        t + i * 0.087,
        pluck([72, 76, 79, 83, 84][i % 5], 0.17),
        0.074,
        Math.sin(i * 2),
      );
  }
  for (const t of [71.42, 72.7, 103.3]) {
    hit(t, snap, 0.121);
    hit(t, pluck(52, 0.19), 0.16);
  }
  for (const t of [90.44, 90.88, 91.8, 97.1, 99.52, 105.54])
    sweep(t, 660, 770, 0.19, 0.093);
  // Feet move across the stereo image along the same routes as the actors.
  const sole = make(
    0.086,
    (x) =>
      (0.38 * noise() + 0.62 * Math.sin(TAU * 118 * x)) * Math.exp(-x * 47),
  );
  for (const [start, stop, pace, direction] of [
    [0.85, 5.64, 0.45, 1],
    [7.66, 9, 0.36, -1],
    [11.58, 14.85, 0.45, 1],
    [25.66, 27.93, 0.225, 1],
    [33.94, 37.97, 0.45, 1],
    [40.5, 45.18, 0.45, 1],
    [53.05, 56.4, 0.36, 1],
    [63.68, 65.88, 0.45, 1],
    [81.3, 84.11, 0.36, 1],
    [90.84, 95.3, 0.23, -1],
    [95.3, 98.31, 0.22, 1],
    [100.58, 102.04, 0.45, 1],
    [121.16, 123.76, 0.225, 1],
    [131.42, 139.9, 0.45, 1],
  ])
    for (let at = start; at < stop; at += pace) {
      const pan = direction * ((at - start) / (stop - start) - 0.5);
      hit(at, sole, pace < 0.3 ? 0.116 : 0.074, pan);
      if (pace < 0.3) hit(at, thump, 0.08, pan);
    }
  rush(28.86, 0.22, 0.032);
  sweep(73.63, 263, 112, 0.44, 0.08);
  hit(74.02, thump, 0.18);
  rush(123.66, 0.39, 0.029);
  rush(126.32, 0.33, 0.035);
  sweep(106.62, 79, 220, 1.55, 0.09);
  rush(106.88, 1.2, 0.026);
  return tr;
}
