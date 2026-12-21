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
  // Four beats per bar. Leave the stare and the two throws exposed.
  for (const [a, b, step, danger] of [
    [0.08, 7.7, 0.36, 1],
    [9.76, 13.12, 0.32, 0],
    [13.12, 16.93, 0.244, 1],
    [18.1, 28.71, 0.32, 0],
    [29.1, 38.21, 0.35, 0],
    [38.46, 47.9, 0.43, 0],
    [48, 61.38, 0.33, 1],
    [63.92, 70, 0.29, 1],
    [81.1, 96.36, 0.35, 0],
    [98.66, 110.25, 0.28, 0],
    [112, 119, 0.59, 1],
    [121.68, 127.8, 0.32, 1],
    [134.74, 147.92, 0.37, 0],
    [150.05, 153.55, 0.4, 0],
  ]) {
    for (let i = 0; a + (i + 1) * step < b; i++) {
      const t = a + i * step,
        n =
          (a >= 81 && a < 110 ? 5 : a >= 134 ? 2 : 0) +
          (danger ? [45, 41, 38, 40] : [48, 43, 45, 41])[Math.floor(i / 4) % 4];
      if (i % 2 === 0) {
        cue(t, bass, 0.071);
        cue(t, tone(n + (i % 4 === 2 ? 7 : 0), step * 0.88), 0.094);
      } else {
        cue(t, brush, 0.032);
        cue(t, pluck(n + 19, step * 0.69, 0.32), 0.057, 0.28);
      }
      cue(t + step * 0.48, bell, 0.038, -0.23);
      if (i % 8 !== 6)
        cue(
          t,
          pluck(
            n +
              [24, 27, 31, 24, 19, 31, 24, 26][i % 8] +
              (i % 8 === 1 && !danger ? 1 : 0),
            step * 0.78,
            0.57,
          ),
          0.063,
          -0.23,
        );
    }
  }
  for (const t of [
    7.99, 8.65, 12.22, 16.07, 20.69, 28.47, 37.22, 43.02, 52.19, 56.6, 87.12,
    97.88, 130.25, 149.13,
  ]) {
    cue(t, bass, 0.25);
    slide(t, 175, 41, 0.27, 0.127);
    breeze(t, 0.22, 0.134);
  }
  for (const t of [
    1.18, 4.1, 11.48, 15.23, 33.74, 61.92, 81.47, 99.2, 131.39, 132.92, 151.12,
  ])
    slide(t, 318, 737, 0.18, 0.075);
  for (const t of [
    19.32, 30, 34.49, 50.46, 53.64, 54.44, 65.22, 67.08, 86.02, 107.74, 108.98,
    136.52, 137.92, 138.44, 140.1, 148.32,
  ])
    breeze(t, 0.72, 0.18, 0.26);
  for (const t of [33.34, 33.52]) slide(t, 379, 341, 0.16, 0.105);
  for (let i = 0; i < 10; i++) cue(70.12 + i, pluck(66 + i, 0.36, 0.65), 0.123);
  for (const t of [80.12, 134.73])
    [72, 76, 79, 84].forEach((n, i) =>
      cue(t + i * 0.092, pluck(n, 0.69, 0.67), 0.166),
    );
  slide(84.5, 1590, 2030, 0.19, 0.052);
  for (const t of [
    102.91, 103.41, 103.92, 109.11, 109.36, 109.62, 109.91, 127.88, 128.82,
    129.6,
  ])
    cue(t, bass, 0.132);
  // Engine whistle, accelerating connecting rods, and a short stop for the jug.
  for (const f of [417, 523]) slide(14.58, f, f + 38, 0.49, 0.042, -0.25);
  for (const t of [14.67, 15.03, 15.32, 15.53, 15.68]) {
    cue(t, brush, 0.059);
    breeze(t, 0.15, 0.081);
  }
  slide(15.65, 88, 334, 0.39, 0.118);
  slide(17.64, 599, 162, 0.31, 0.076);
  // Siren echoes through the square, followed by the wing and timetable hit.
  for (let i = 0; i < 2; i++) {
    slide(49.26 + i * 0.53, 514, 879, 0.31, 0.058);
    slide(49.56 + i * 0.53, 879, 514, 0.22, 0.058);
  }
  slide(54.09, 267, 51, 0.51, 0.134);
  breeze(55.29, 0.97, 0.21, -0.41);
  cue(56.32, brush, 0.18, -0.28);
  for (const f of [306, 459]) slide(56.32, f, f * 0.71, 0.39, 0.059, -0.28);
  // The run and the skid follow the two phases of the moving camera.
  breeze(109.14, 0.61, 0.29, 0.26);
  slide(109.79, 736, 245, 0.18, 0.072, -0.47);
  slide(132.96, 708, 1344, 0.15, 0.059);
  slide(134.75, 221, 884, 0.32, 0.083);
  return tr;
}
