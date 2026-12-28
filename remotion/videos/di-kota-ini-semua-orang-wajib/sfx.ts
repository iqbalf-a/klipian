import {
  track,
  pluck,
  kick,
  hat,
  place,
  snare,
  make,
  env,
  hz,
  noiseOf,
  bp,
  norm,
  TAU,
  SR,
  type Buf,
} from "../../src/blocky/synth.ts";
import type { StoryT } from "../../src/schema.ts";
import type { SfxEvent } from "../../src/sfx.ts";
import { W, shots, ease, end } from "./route.ts";
export function sfx(_story: StoryT): SfxEvent[] {
  return [];
}

// Inharmonic coin and glass bowl partials, with a short bounce as the coin reaches the tray.
function ping(note: number, length: number, metal = 1) {
  const f = TAU * hz(note);
  return norm(
    make(
      length,
      (t) =>
        env(t, 0.001, 0.099, length) *
        Math.exp((-5 * t) / length) *
        (Math.sin(t * f) + 0.45 * Math.sin(2.72 * f * t) + metal * 0.34 * Math.sin(4.18 * f * t) * Math.exp(-t * 9)),
    ),
  );
}
function slide(a: number, b: number, d: number, seed: number, wind = 0.2) {
  const noise = noiseOf(seed),
    res = bp(1.24);
  let phase = 0;
  return norm(
    make(d, (t) => {
      const freq = a * (b / a) ** (t / d);
      phase += (TAU * freq) / SR;
      return (
        env(t, d * 0.14, d * 0.51, d) *
        ((1 - wind) * Math.sin(phase + 1.27 * Math.sin(phase * 2)) + wind * res(noise(), freq * 3))
      );
    }),
  );
}
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const mix = track(seconds),
    tap = (t: number, b: Buf, g: number, pan = 0) => place(mix, b, t, g, pan);
  const drum = kick(68),
    clap = snare(14),
    tick = hat(78, 0.031);
  // Clockwork pizzicato, swung breakfast tune, rising minor ostinato, short arcade fanfare.
  const score: [number, number, number, number[]][] = [
    [0, 126, 55, [0, 7, 12, 16, 14, 7, 11, 9]],
    [33, 111, 60, [4, 9, 7, 11, 12, 16, 7, 9]],
    [66, 134, 57, [12, 16, 7, 11, 9, 2, 4, 7]],
    [101, 121, 50, [0, 7, 15, 12, 10, 14, 7, 3]],
    [151, 147, 53, [7, 12, 8, 7, 15, 12, 19, 17]],
    [182, 163, 50, [12, 3, 7, 15, 8, 12, 10, 17]],
    [218, 97, 55, [7, 11, 12, 16, 14, 19, 23, 21]],
    [235, 128, 58, [4, 7, 9, 12, 14, 9, 16, 11]],
    [262, 115, 60, [0, 12, 11, 7, 4, 2, 7, 16]],
  ];
  score.forEach(([id, bpm, key, motif], j) => {
    const dt = 30 / bpm,
      stop = W[score[j + 1]?.[0]] ?? end;
    for (let n = 0; W[id] + dt * n < stop; n++) {
      const t = W[id] + dt * (n + (n % 2) * 0.101),
        root = key + [0, -5, 3, -2][Math.floor(n / 8) % 4],
        step = n % 8;
      if (n % 4 === 0 || step === 5) tap(t, drum, 0.123);
      if (step === 2 || step === 6) tap(t, clap, 0.046, -0.1);
      if (n % 2 === 1) tap(t, tick, 0.043, 0.3);
      if (n % 2 === 0) tap(t, pluck(root - 12 + (step === 6 ? 7 : 0), dt * 2.41, 0.26), 0.129);
      if (step !== 3 && step !== 6) tap(t, pluck(root + motif[step], dt * 1.65, 0.55), 0.073, 0.26 * Math.cos(n));
      if (j >= 4 && step === 0) tap(t, slide(hz(root), hz(root) * 1.02, dt * 6, n, 0.038), 0.042, -0.27);
    }
  });
  shots.forEach(([i], n) =>
    tap(Math.max(0, W[i] - 0.082), slide(290 + 11 * (n % 8), 94, 0.182, n + 23, 0.98), 0.038, 0.41 * Math.sin(n)),
  );
  for (const i of [22, 176, 264])
    for (const [dt, key] of [
      [0, 91],
      [0.072, 98],
      [0.24, 89],
      [0.366, 91],
    ])
      tap(W[i] + dt, ping(key, 0.44), 0.159 * Math.exp(-3 * dt), 0.17);
  for (const i of [14, 28, 40, 44, 61, 80, 104, 116, 139, 141, 159, 164, 179, 183, 207, 209, 213, 239]) {
    tap(W[i] - 0.14, slide(58, 338, 0.61, i, 0.36), 0.13);
    tap(W[i] + 0.03, slide(165, 45, 0.84, 2 * i, 0.19), 0.117);
  }
  for (const i of [8, 15, 29, 47, 63, 148, 164, 182, 207, 220, 229, 255, 281]) {
    tap(W[i], drum, 0.27);
    tap(W[i], slide(372, 51, 0.39, i + 43, 0.77), 0.18);
  }
  for (const i of [51, 65, 71, 96, 100, 170, 189, 245, 266]) tap(W[i], slide(608, 255, 0.21, i, 0.035), 0.091);
  for (const i of [89, 95, 157, 166, 269, 285]) tap(W[i], ping(84, 0.3, 0.07), 0.085, -0.14);
  for (const i of [171, 172, 173, 181]) tap(W[i], ping(i === 181 ? 92 : 78, 0.29), 0.142);
  for (let n = 0; n < 5; n++) tap(W[186] + n * 0.31, slide(970, 170, 0.25, 89 + n, 0.84), 0.11, n % 2 ? 0.3 : -0.3);
  for (const i of [229, 281])
    [0, 4, 7, 12, 19, 24].forEach((k, j) => tap(W[i] + j * 0.087, ping(62 + k, 0.81, 0.32), 0.105, 0.55 * Math.sin(j)));
  let peak = 0;
  for (const lane of mix)
    for (let n = 0; n < lane.length; n++) {
      const t = n / SR;
      for (const i of [182, 229]) if (t < W[i]) lane[n] *= 1 - ease(t, W[i] - 0.65, W[i] - 0.51);
      lane[n] *= 1 - ease(t, end - 0.18, end + 0.45);
      peak = Math.max(peak, Math.abs(lane[n]));
    }
  for (const lane of mix) for (let n = 0; n < lane.length; n++) lane[n] *= 0.42 / peak;
  return mix;
}
