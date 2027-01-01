import type { StoryT } from "../../src/schema.ts";
import {
  SR,
  TAU,
  track,
  place,
  noiseOf,
  bp,
  lp1,
  make,
  pluck,
  kick,
  hat,
  tone,
  snare,
} from "../../src/blocky/synth.ts";
import { W, shots } from "./cast.ts";
export function sfx(_story: StoryT) {
  return [];
}
export const music = { track: "none" } as const;
const bell = (hz: number, len: number) =>
  make(
    len,
    (t) =>
      (Math.sin(TAU * hz * t) +
        0.43 * Math.sin(TAU * hz * 2.57 * t) +
        0.22 * Math.sin(TAU * hz * 3.81 * t)) *
      Math.min(1, t * 690) *
      Math.exp((-6 * t) / len),
  );
const sweep = (sec: number, from: number, to: number, seed: number) => {
  const n = noiseOf(seed),
    f = bp(1.7);
  let phase = 0;
  return make(sec, (t) => {
    const u = t / sec,
      hz = from * (to / from) ** u;
    phase += (TAU * hz) / SR;
    return (
      Math.sin(Math.PI * u) ** 2 *
      (1.45 * f(n(), hz * 2.1) + 0.23 * Math.sin(phase))
    );
  });
};
function latch(seed: number, pitch: number) {
  const n = noiseOf(seed),
    f = lp1(2900);
  return make(
    0.211,
    (t) =>
      (f(n()) + 0.66 * Math.sin(TAU * pitch * t)) * Math.exp(-48 * t) +
      0.36 *
        Math.sin(TAU * pitch * 1.82 * t) *
        Math.exp(-140 * Math.abs(t - 0.054)),
  );
}
export function own(_story: StoryT, seconds: number) {
  const tr = track(seconds),
    softKick = kick(116),
    rim = snare(374),
    tick = hat(314, 0.062);
  // Bicycle freewheel in 6/8, a stopped string and its high answer. The lunar reply inverts the intervals.
  const cues = [
    0, 18, 60, 88, 115, 135, 166, 191, 223, 250, 276, 291, 318, 353, 366,
  ];
  const roots = [50, 55, 53, 50, 46, 50, 53, 48, 50, 55, 50, 55, 48, 50];
  const trip = [0, 7, 12, 15, 14, 7, 5, 12, 10, 7, 3, 5];
  for (let j = 0; j < roots.length; j++) {
    const base = roots[j],
      unit = [
        0.153, 0.18, 0.143, 0.128, 0.203, 0.14, 0.262, 0.15, 0.142, 0.162,
        0.127, 0.167, 0.137, 0.22,
      ][j],
      stop = W[cues[j + 1]] ?? seconds;
    for (let n = 0; W[cues[j]] + unit * n < stop; n++) {
      const at = W[cues[j]] + unit * n,
        step = n % 12,
        root = base + [0, -2, 5, 3][Math.floor(n / 12) % 4];
      const lunar = j === 5 || j === 6 || j === 10;
      if (step === 0 || step === 6)
        place(tr, pluck(root - 12, unit * 3, 0.16), at, 0.076);
      if (step === 0 || step === 8) place(tr, softKick, at, 0.086);
      if (step === 3 || step === 9) place(tr, rim, at, 0.035, -0.2);
      if (n % 2 === 0) place(tr, tick, at, 0.044, 0.31);
      if (step % 3 !== 2 || lunar)
        place(
          tr,
          tone(root + (lunar ? 19 - trip[step] : trip[step]), unit * 2.8, 0.41),
          at,
          lunar ? 0.051 : 0.043,
          0.32 * Math.sin(n * 0.66),
        );
      if (step === 0 || step === 7)
        place(
          tr,
          bell(440 * 2 ** ((root + 12 - 69) / 12), 0.74),
          at,
          0.036,
          -0.18,
        );
      if (step === 0 && j === 10)
        place(tr, pluck(root + 7, 0.56, 0.75), at, 0.051);
    }
  }
  const cut = sweep(0.126, 252, 901, 134);
  for (const [i] of shots.slice(1))
    place(tr, cut, W[i] - 0.124, 0.041, 0.47 * Math.sin(i));
  for (const i of [
    0, 13, 16, 82, 85, 108, 109, 138, 175, 230, 247, 278, 305, 342, 362, 365,
  ]) {
    place(tr, bell(1244, 0.727), W[i], 0.11, -0.19);
    place(tr, bell(1865, 0.465), W[i] + 0.096, 0.06, 0.17);
  }
  for (const i of [
    24, 34, 36, 46, 67, 74, 91, 95, 98, 101, 170, 211, 218, 219, 221, 235, 236,
    237, 281, 283, 302, 308, 324, 327, 328, 342, 345, 347,
  ]) {
    place(tr, latch(87 + i, 197 + (i % 3) * 56), W[i], 0.163);
    place(tr, sweep(0.179, 180, 476, 113 + i), W[i] - 0.129, 0.127);
    if (i === 308) place(tr, latch(308, 237), W[i] + 0.236, 0.193);
  }
  for (const i of [
    49, 76, 111, 122, 166, 190, 224, 239, 251, 285, 291, 328, 351,
  ]) {
    const down = [122, 239, 291].includes(i);
    place(
      tr,
      sweep(0.855, down ? 1678 : 124, down ? 122 : 1793, 919 + i),
      W[i] - 0.092,
      0.241,
      0.13,
    );
    place(tr, softKick, W[i], 0.237);
    place(tr, bell(783, 1.124), W[i] + 0.121, 0.078, 0.35);
  }
  for (const i of [51, 75, 110, 161, 227, 242, 278, 288, 294, 310, 349]) {
    place(tr, latch(i + 3, 94), W[i], 0.28);
    place(tr, softKick, W[i] + 0.026, 0.299);
    place(tr, sweep(0.349, 539, 69, i), W[i], 0.29);
  }
  for (const i of [25, 36, 46, 74, 95, 101, 218, 219, 221, 276, 277, 278, 359])
    place(tr, pluck(67 + (i % 10), 0.317, 0.59), W[i], 0.146);
  for (let n = 0; n < 19; n++) {
    const p = n % 2 ? 1 : -1;
    place(
      tr,
      sweep(0.455, p === 1 ? 158 : 1674, p === 1 ? 1425 : 168, 204 + n),
      W[285] + n * 0.098,
      0.134,
      p * 0.78,
    );
  }
  for (const [start, stop] of [
    [0, 10],
    [13, 18],
    [135, 152],
  ]) {
    for (let t = W[start]; t < W[stop]; t += 0.095)
      place(tr, latch(143, 520), t, 0.024, 0.32);
  }
  for (const c of tr)
    for (let n = 0; n < c.length; n++) {
      const t = n / SR,
        gap = W[276] - t,
        gate = gap > 0 && gap < 0.64 ? Math.max(0, (gap - 0.504) / 0.136) : 1;
      c[n] =
        Math.tanh(1.34 * c[n]) *
        gate *
        Math.min(1, (seconds - t) / 0.48, t / 0.024);
    }
  return tr;
}
