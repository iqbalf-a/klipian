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
  const bass = kick(307),
    brush = snare(115),
    bell = hat(258),
    noise = noiseOf(1222);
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
  // A six-note music box. The stomp turns the major third into a minor third.
  for (const [start, end, tick, key] of [
    [0, 6.1, 0.31, 57],
    [6.42, 16.36, 0.32, 60],
    [16.48, 24.16, 0.215, 62],
    [24.36, 26.71, 0.36, 55],
    [26.78, 28.54, 0.19, 62],
    [31.61, 32.07, 0.17, 62],
    [34.12, 41.28, 0.38, 60],
    [43.49, 49.14, 0.26, 55],
    [49.28, 60.49, 0.34, 57],
    [60.61, 68.24, 0.36, 50],
    [68.86, 76.87, 0.2, 47],
    [77.05, 80.04, 0.36, 50],
    [80.14, 88.41, 0.32, 55],
    [91.83, 98.05, 0.28, 52],
    [99.82, 105.71, 0.23, 50],
    [116.8, 121.66, 0.32, 60],
    [122.44, 126.62, 0.23, 62],
    [126.78, 131.94, 0.32, 60],
    [132.02, 138.49, 0.4, 57],
  ]) {
    const minor = key < 55;
    for (let i = 0; start + (i + 1) * tick < end; i++) {
      const t = start + i * tick,
        b = key + [0, -5, -3, -7][Math.floor(i / 6) % 4];
      const note = b + [12, 19, minor ? 15 : 16, 24, 19, 26][i % 6];
      cue(
        t,
        pluck(note, tick * 0.93, 0.47),
        minor ? 0.066 : 0.086,
        0.29 * Math.sin(i),
      );
      if (i % 3 === 0) {
        cue(t, tone(b - 12, 1.68 * tick), 0.088);
        cue(t, bass, minor ? 0.11 : 0.063);
      } else if (i % 3 === 1) cue(t, bell, 0.023, 0.24);
      else cue(t, brush, 0.028, -0.3);
    }
  }
  for (const t of [
    0, 4.62, 8.94, 16.49, 20.44, 24.32, 32.08, 37.17, 42.57, 49.26, 57.13,
    62.48, 64.94, 67.98, 71.24, 74.47, 82.16, 87.43, 98.11, 100.84, 115.17,
    120.87, 126.72, 137.17,
  ])
    breeze(t, 0.49, 0.104);
  for (const [start, stop, dt] of [
    [5.18, 6.25, 0.18],
    [16.53, 24.2, 0.22],
    [32.27, 33.94, 0.16],
    [71.29, 76.9, 0.152],
    [106.89, 108.56, 0.22],
  ]) {
    for (let i = 0; start + i * dt < stop; i++) {
      cue(start + i * dt, brush, 0.049, i % 2 ? 0.32 : -0.32);
      slide(start + i * dt, 147 + 17 * (i % 2), 62, 0.092, 0.078);
    }
  }
  for (const t of [
    6.44, 14.33, 34.16, 43.57, 55.54, 85.55, 96.79, 99.91, 118.79, 128.51,
    136.15,
  ]) {
    [69, 76, 80, 83].forEach((n, i) =>
      cue(t + 0.088 * i, pluck(n, 0.55, 0.67), 0.098, 0.11 * i),
    );
  }
  for (const t of [
    17.13, 17.42, 20.97, 21.19, 53.22, 57.2, 113.84, 115.56, 122.08,
  ]) {
    slide(t, 408, 757, 0.075, 0.097);
    slide(t + 0.07, 757, 339, 0.13, 0.088);
  }
  slide(20.44, 66, 181, 0.82, 0.107);
  slide(21.31, 93, 321, 1.62, 0.064);
  for (const t of [28.71, 30.05, 77.19, 111.38, 138.79])
    breeze(t, 0.72, 0.052, -0.33);
  slide(32.12, 786, 93, 0.43, 0.13);
  for (const t of [43.41, 68.61, 74.75, 121.85]) {
    cue(t, bass, 0.31);
    cue(t, brush, 0.19);
    slide(t, 132, 34, 0.64, 0.22);
    breeze(t, 0.86, 0.25);
  }
  for (let i = 0; i < 18; i++) {
    const t = 75.51 + i * 0.038;
    cue(t, pluck(85 + ((i * 7) % 21), 0.215, 0.86), 0.076, Math.sin(i) * 0.48);
    cue(t, bell, 0.028);
  }
  for (let i = 0; i < 13; i++)
    breeze(81.63 + i * 0.44, 0.79, 0.059, Math.sin(i) * 0.4);
  for (const t of [74.31, 91.84])
    for (let i = 0; i < 3; i++) slide(t, 184 + 6 * i, 53 + 2 * i, 0.91, 0.057);
  for (const t of [51.13, 130.71]) {
    cue(t, brush, 0.135);
    cue(t + 0.09, bell, 0.095);
  }
  for (const [i, t] of [106.28, 108.52, 110.46].entries()) {
    cue(t, pluck(76 + i * 2, 0.31, 0.82), 0.154);
    cue(t, bass, 0.147);
  }
  // Leave the mother's last words and the half-second before the duck exposed.
  breeze(113.84, 0.36, 0.159);
  slide(120.42, 882, 134, 1.43, 0.095);
  for (const [t, d] of [
    [124.36, 1.04],
    [125.4, 0.89],
  ]) {
    slide(t, 191, 646, d * 0.46, 0.112);
    slide(t + d * 0.46, 646, 181, d * 0.54, 0.086);
    cue(t + d, bass, 0.135);
  }
  slide(139.64, 342, 699, 0.32, 0.091);
  return tr;
}
