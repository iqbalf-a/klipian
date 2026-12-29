import { SR, TAU, track, place, noiseOf, lp1, make, env, kick, pluck, tone, snare, hat } from "../../src/blocky/synth.ts";
import { cuts, W } from "./shots.ts";
import type { StoryT } from "../../src/schema.ts";
export function sfx(_story: StoryT) {
  return [];
}
export function own(_story: StoryT, seconds: number) {
  const music = track(seconds),
    rand = noiseOf(602),
    tap = hat(93, 0.034),
    skin = snare(121),
    thud = kick(405);
  // A furtive pizzicato in 6/8, racing compound time for the launch, then a sparse two-note question.
  const movements: [number, number, number, number[]][] = [
    [0, 132, 47, [12, 19, 22, 14, 21, 19]],
    [52, 151, 43, [24, 28, 26, 19, 16, 19]],
    [98, 126, 45, [19, 15, 20, 24, 22, 15]],
    [134, 144, 48, [19, 24, 26, 27, 22, 17]],
    [160, 174, 46, [12, 19, 24, 27, 31, 30]],
    [196, 111, 45, [24, 25, 19, 24, 25, 14]],
    [224, 147, 44, [19, 22, 27, 29, 27, 22]],
    [272, 173, 49, [12, 19, 24, 28, 31, 35]],
    [291, 128, 47, [12, 13, 19, 20, 16, 13]],
    [321, 138, 47, [24, 31, 28, 26, 31, 24]],
  ];
  for (let i = 0; i < movements.length; i++) {
    const [j, bpm, base, notes] = movements[i],
      dt = 30 / bpm,
      to = W[movements[i + 1]?.[0]] ?? seconds;
    for (let n = 0; W[j] + n * dt < to - 0.05; n++) {
      const t = W[j] + n * dt,
        d = [0, -5, -3, -2][Math.floor(n / 12) % 4],
        gain = t > W[199] && t < W[224] ? 0.37 : 1;
      if (n % 3 === 0) {
        place(music, pluck(base + d, 0.54, 0.21), t, 0.083 * gain);
        place(music, thud, t, 0.074 * gain);
      }
      if (n % 6 === 3) place(music, skin, t, 0.031 * gain);
      if (n % 2 === 1) place(music, tap, t, 0.044 * gain, 0.23 * rand());
      if ([0, 2, 3, 5].includes(n % 6))
        place(
          music,
          pluck(base + d + notes[(n + Math.floor(n / 6)) % 6], dt * 1.72, 0.42),
          t,
          0.058 * gain,
          0.25 * Math.sin(n),
        );
      if (n % 12 === 0) place(music, tone(base + 7 + d, dt * 8, 0.2), t, 0.026 * gain, -0.24);
    }
  }
  function sweep(j: number, d: number, from: number, to: number, level: number, air: number, pan = 0) {
    const filter = lp1(1200),
      noise = noiseOf(j * 49 + 31);
    let phase = 0;
    place(
      music,
      make(d, (t) => {
        phase += (TAU * from * Math.pow(to / from, t / d)) / SR;
        return env(t, 0.017, d * 0.74, d) * ((1 - air) * Math.sin(phase) + air * filter(noise()) * 2.5);
      }),
      W[j],
      level,
      pan,
    );
  }
  for (const [j] of cuts) sweep(j, 0.137, 410, 130, 0.048, 0.88, rand() * 0.4);
  for (const j of [
    3, 13, 29, 34, 39, 43, 49, 78, 85, 94, 114, 117, 119, 123, 128, 147, 150, 166, 174, 182, 197, 203, 221, 223, 236, 248,
    255, 261, 298, 310, 311, 316, 318, 321, 340, 354,
  ]) {
    place(music, pluck(72 + (j % 8), 0.16, 0.69), W[j], 0.14);
    place(music, tone(79 + (j % 8), 0.3), W[j] + 0.074, 0.062);
  }
  for (const j of [60, 68, 70, 80, 161, 169, 192, 194, 272, 275, 278, 284, 321, 342]) {
    sweep(j, 0.58, 162, 34, 0.24, 0.39);
    place(music, thud, W[j], 0.27);
    sweep(j, 0.72, 905, 103, 0.12, 0.87);
  }
  for (const j of [61, 68, 83, 107, 137, 161, 170, 191, 231, 265, 271, 274, 278, 280, 287, 327])
    sweep(j, 1.1, 72, 506, 0.105, 0.9);
  for (let j = 0; j < 4; j++) place(music, pluck(75 + [0, 4, 7, 12][j], 0.37, 0.74), W[321] + 0.11 * j, 0.14);
  for (const i of [90, 94, 97]) sweep(i, 0.16, 711, 296, 0.102, 0.13);
  for (const j of [150, 151, 248, 289, 300, 340]) sweep(j, 0.31, 478, 1130, 0.067, 0.08);
  for (const c of music)
    for (let i = 0; i < c.length; i++) {
      const t = i / SR,
        quiet = W[272] - t;
      let vol = quiet > 0 ? Math.min(1, Math.max(0, (quiet - 0.52) * 15)) : 1;
      if (t > W[210] && t < W[212]) vol *= 0.06;
      c[i] = 0.49 * Math.tanh(2.08 * c[i] * vol) * Math.min(1, (c.length - i) / 1900);
    }
  return music;
}
