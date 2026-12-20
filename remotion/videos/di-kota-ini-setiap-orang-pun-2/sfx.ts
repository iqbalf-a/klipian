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
  lp1,
  TAU,
  type Buf,
} from "../../src/blocky/synth.ts";
export function sfx(_story: StoryT): SfxEvent[] {
  return [];
}
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const tr = track(seconds);
  const cue = (t: number, b: Buf, level: number, pan = 0) =>
    place(tr, b, t, level, pan);
  const bass = kick(76),
    brush = snare(234),
    bell = hat(145),
    noise = noiseOf(522);
  function slide(
    t: number,
    f: number,
    g: number,
    len: number,
    level: number,
    pan = 0,
  ) {
    cue(
      t,
      make(
        len,
        (u) =>
          Math.sin(TAU * (f * u + (0.5 * (g - f) * u * u) / len)) *
          env(u, 0.009, 0.52 * len, len),
      ),
      level,
      pan,
    );
  }
  function breeze(t: number, len: number, level: number, pan = 0) {
    const soft = lp1(1720);
    cue(
      t,
      make(len, (x) => soft(noise()) * Math.sin((Math.PI * x) / len)),
      level,
      pan,
    );
  }
  // A waltz on the carousel, with the last beat missing as the string goes taut.
  for (const [start, end, dt, danger] of [
    [0.12, 7.5, 0.43, 1],
    [7.82, 20.74, 0.357, 0],
    [21.76, 29.47, 0.43, 0],
    [39.22, 51.51, 0.38, 0],
    [51.68, 61.21, 0.38, 0],
    [61.84, 71.42, 0.32, 0],
    [71.74, 80.39, 0.29, 1],
    [85.39, 89.21, 0.324, 1],
    [109.58, 116.09, 0.51, 1],
    [120.2, 130.24, 0.32, 0],
    [132.94, 144.83, 0.39, 0],
  ]) {
    for (let i = 0; start + (i + 1) * dt < end; i++) {
      const t = start + i * dt,
        n = (danger ? [45, 41, 42, 40] : [43, 48, 45, 50])[
          Math.floor(i / 6) % 4
        ];
      if (i % 3 === 0) {
        cue(t, bass, 0.078);
        cue(t, tone(n, dt * 0.96), 0.106);
      } else {
        cue(t, pluck(n + 19, dt * 0.63, 0.34), 0.051, -0.32);
        cue(
          t + 0.015,
          pluck(n + (danger ? 15 : 16), dt * 0.64, 0.23),
          0.049,
          0.21,
        );
      }
      if (i % 6 === 5) cue(t, brush, 0.041);
      if (i % 2 === 0) cue(t + dt * 0.46, bell, 0.048);
      if (i % 6 !== 3)
        cue(
          t,
          tone(
            n + [24, 31, 28, 19, 26, 24][i % 6] - (danger ? 4 : 0),
            dt * 0.67,
            0.74,
          ),
          0.048,
          0.25,
        );
    }
  }
  for (const t of [
    1.9, 4.27, 6.32, 14.05, 22.43, 37.78, 49.14, 59.21, 71.81, 85.87, 87.54,
    114.27, 131.61, 134.83,
  ])
    breeze(t, 0.47, 0.174);
  for (const t of [
    15.28, 15.52, 45.7, 46.19, 48.54, 60.74, 67.67, 73.81, 110.82, 128.84,
    139.48,
  ])
    slide(t, 470, 922, 0.135, 0.059);
  for (const t of [
    18.3, 18.49, 19.02, 23.66, 33, 33.31, 33.63, 33.93, 34.25, 142.44, 142.79,
    143.13, 143.49, 143.85, 144.19, 144.55,
  ])
    cue(t, pluck(79, 0.074, 0.62), 0.116);
  for (const t of [30.91, 89.34, 115.88]) {
    for (let i = 0; i < 5; i++)
      cue(
        t + i * 0.052,
        tone([86, 90, 97, 102, 109][i], 1.15),
        0.064 - i * 0.008,
        0.28 * Math.sin(2 * i),
      );
  }
  for (const t of [56.37, 60.81, 73.94, 132.52, 133.12, 147.55])
    slide(t, 164, 544, 0.19, 0.093);
  breeze(72, 2.48, 0.14);
  slide(74.83, 254, 1127, 2.71, 0.042);
  for (const [i, t] of [
    80.69, 80.9, 81.12, 81.36, 81.59, 81.84, 82.02, 83.29, 84.27, 85.2,
  ].entries()) {
    const vol = i === 9 ? 0.19 : 0.092;
    cue(
      t,
      make(
        0.105,
        (u) => (noise() * 0.65 + Math.sin(TAU * 236 * u)) * Math.exp(-41 * u),
      ),
      vol,
      0.35 * Math.sin(i),
    );
    slide(t, 612, 83, 0.112, vol * 0.67);
  }
  // No music in the held breath. The heartbeat is the only clock still running.
  for (const t of [
    91.29, 93.41, 96.13, 99.61, 101.82, 103.59, 105.14, 106.5, 107.59, 108.51,
    130.69,
  ]) {
    cue(t, bass, 0.131);
    cue(t + 0.154, bass, 0.072);
  }
  breeze(120.14, 1.86, 0.14, -0.36);
  for (let i = 0; i < 11; i++)
    slide(120.33 + i * 0.113, 523 + i * 38, 842 + i * 47, 0.082, 0.033, -0.28);
  for (const t of [122.14, 122.36, 122.68])
    slide(t, 1756, 2432, 0.086, 0.032, 0.41);
  slide(131.71, 684, 94, 0.66, 0.066);
  cue(132.39, bass, 0.14);
  slide(147.88, 494, 122, 0.37, 0.069);
  return tr;
}
