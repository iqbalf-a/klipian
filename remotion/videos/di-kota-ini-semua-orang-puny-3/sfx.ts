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
  const bass = kick(87),
    brush = snare(418),
    bell = hat(192),
    noise = noiseOf(803);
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
  // A three-note celesta answer to the knocks. Leave both spoken patterns exposed.
  for (const [start, end, tick, tonic] of [
    [0, 5.85, 0.36, 54],
    [9.73, 22.9, 0.32, 55],
    [23, 30.67, 0.33, 50],
    [31.58, 41.7, 0.38, 55],
    [47.96, 52.36, 0.43, 47],
    [53.03, 61.1, 0.36, 59],
    [62.7, 70.31, 0.43, 52],
    [70.97, 78.08, 0.33, 55],
    [78.78, 85.48, 0.32, 54],
    [88.32, 94.52, 0.48, 47],
    [95.2, 102.19, 0.35, 50],
    [102.6, 111.19, 0.3, 47],
    [111.56, 117.77, 0.28, 49],
    [118.48, 125.04, 0.24, 54],
    [133.7, 140.99, 0.33, 55],
    [141.86, 144.05, 0.44, 60],
    [144.28, 146.18, 0.38, 52],
    [148.08, 155.92, 0.35, 54],
  ]) {
    for (let i = 0; start + (i + 1) * tick < end; i++) {
      const t = start + i * tick,
        base = tonic + [0, -5, -3, -7][Math.floor(i / 4) % 4];
      if (i % 2 === 0) {
        cue(t, bass, 0.073);
        cue(t, tone(base - 12, tick * 1.29), 0.09);
      } else {
        cue(t, brush, 0.032, 0.2);
        cue(t + 0.07, bell, 0.024, -0.21);
      }
      if (i % 4 !== 3)
        cue(
          t,
          pluck(
            base + [19, 24, 22, 0, 15, 19, 14, 0][i % 8],
            tick * 0.84,
            0.42,
          ),
          0.089,
          0.22 * sinPan(i),
        );
    }
  }
  function sinPan(i: number) {
    return Math.sin(i * 0.86);
  }
  for (const t of [
    6.02, 6.5, 7.02, 8.21, 8.56, 8.94, 44.38, 45.06, 45.72, 48.76, 49.11, 49.6,
    126.02, 126.64, 127.24, 146.41, 146.78, 147.21,
  ]) {
    const sky = t >= 126 && t < 128;
    slide(t, sky ? 240 : 486, sky ? 76 : 311, 0.135, 0.105);
    cue(t, brush, 0.085);
    cue(t, pluck(sky ? 48 : 65, 0.16, 0.74), 0.095);
    if (sky) {
      cue(t, bass, 0.24);
      breeze(t, 0.41, 0.082);
    }
  }
  for (const t of [
    1.35, 10.5, 18.05, 26, 51.56, 87.31, 93.62, 116.82, 148.22, 150.83,
  ]) {
    slide(t, 346, 705, 0.28, 0.043);
    cue(t + 0.29, brush, 0.069);
  }
  for (let i = 0; i < 24; i++)
    cue(
      14.42 + i * 0.114,
      pluck(83 + ((i * 7) % 12), 0.19, 0.63),
      0.073,
      i * 0.02 - 0.2,
    );
  for (const t of [
    20.02, 20.84, 21.7, 28.6, 47.92, 59.62, 68.24, 72.33, 76.94, 110.41, 112.04,
    132.93, 137.95, 141.74, 155.21,
  ])
    slide(t, 748, 283, 0.16, 0.079);
  for (const t of [
    26.16, 28.79, 30.12, 38.88, 46.17, 52.38, 56.71, 66.4, 71.06, 86.87, 94.39,
    104.24, 106.03, 109.26, 115.43, 118.51, 119.26, 120.4, 121.76, 123.12,
    133.79, 148.93, 151.71,
  ])
    breeze(t, 0.71, 0.112);
  for (let t = 32.46; t < 39.16; t += 0.76) {
    breeze(t - 0.19, 0.24, 0.078);
    cue(t, bass, 0.08);
  }
  for (const t of [
    21.68, 46.18, 72.36, 82.14, 82.7, 83.24, 83.82, 87.13, 94.2, 103.89, 105.91,
    108.61, 118.49, 119.28, 121.11, 135.11,
  ]) {
    cue(t, bass, 0.21);
    slide(t, 152, 38, 0.31, 0.108);
    breeze(t, 0.28, 0.082);
  }
  for (const t of [53.04, 75.68, 118.49, 136.42, 142.12, 153.53]) {
    [67, 74, 78, 81].forEach((n, i) =>
      cue(t + 0.09 * i, pluck(n, 0.43, 0.63), 0.095),
    );
  }
  return tr;
}
