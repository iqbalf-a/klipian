import {
  SR,
  TAU,
  track,
  place,
  make,
  env,
  hz,
  noiseOf,
  norm,
  bp,
  lp1,
  pluck,
  tone,
  hat,
  kick,
  snare,
  type Buf,
} from "../../src/blocky/synth.ts";
import { W, shots, end, open, ramp } from "./cast.ts";
import type { StoryT } from "../../src/schema.ts";
import type { SfxEvent } from "../../src/sfx.ts";
export function sfx(_story: StoryT): SfxEvent[] {
  return [];
}
function porcelain(key: number, seconds: number) {
  const f = hz(key);
  return norm(
    make(
      seconds,
      (t) =>
        Math.sin(TAU * f * t + 2.13 * Math.sin(TAU * 3.07 * f * t) * Math.exp(-19 * t)) *
        Math.exp((-5 * t) / seconds) *
        env(t, 0.002, 0.032, seconds),
    ),
  );
}
function arc(seconds: number, p: number, q: number, id: number, rough = 0.5) {
  let phase = 0;
  const band = bp(1.72),
    air = noiseOf(7301 + id),
    bass = lp1(240);
  return norm(
    make(seconds, (t) => {
      const k = t / seconds,
        f = p * (q / p) ** k;
      phase += (TAU * f) / SR;
      return (
        env(t, 0.015, 0.43 * seconds, seconds) *
        ((1 - rough) * Math.sin(phase + 0.42 * Math.sin(phase * 2.07)) + rough * (band(air(), f * 2.6) + bass(air()) * 0.5))
      );
    }),
  );
}
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const stereo = track(seconds);
  const hit = (t: number, b: Buf, vol: number, pan = 0) => place(stereo, b, t, vol, pan);
  // Five rhythms for the procession. A descending answer from the last row on alternate bars.
  const parts: [number, number, number, number[]][] = [
    [0, 127, 62, [0, 7, 14, 11, 7, 4, 9, 11]],
    [33, 114, 57, [4, 7, 11, 14, 16, 11, 9, 4]],
    [67, 142, 50, [0, 3, 10, 7, 12, 10, 7, 2]],
    [100, 155, 52, [0, 12, 7, 15, 14, 7, 3, 10]],
    [132, 98, 60, [0, 7, 5, 2, 4, 9, 5, 7]],
    [161, 128, 59, [7, 10, 15, 14, 19, 17, 15, 10]],
    [181, 112, 48, [0, 7, 8, 14, 17, 15, 10, 7]],
    [214, 86, 55, [0, 7, 14, 16, 11, 9, 4, 2]],
    [237, 138, 60, [4, 11, 14, 19, 16, 14, 7, 9]],
    [264, 103, 62, [7, 4, 0, 9, 7, 12, 4, 2]],
    [285, 124, 58, [0, 7, 4, 11, 9, 4, 7, 2]],
  ];
  const drum = kick(327),
    clap = snare(127),
    hiss = hat(519);
  parts.forEach(([i, bpm, base, degrees], j) => {
    const len = 60 / bpm,
      until = W[parts[j + 1]?.[0]] ?? end;
    for (let k = 0; W[i] + (k * len) / 2 < until - 0.03; k++) {
      const t = W[i] + (k * len) / 2,
        b = k % 8,
        bar = Math.floor(k / 8),
        degree = degrees[(b + (bar % 2) * 3) % 8],
        root = base + [0, -5, 3, -2][bar % 4];
      if (b % 2 === 0 || j === 3 || j === 8) hit(t, pluck(root + degree, len * 0.74, 0.32), 0.048, b % 4 === 0 ? -0.32 : 0.27);
      if (b === 0 || b === 5) hit(t, tone(root - 12, len * 1.45, 0.24), 0.046);
      if (b === 0 || (b === 4 && j !== 7)) hit(t, drum, 0.067);
      if (b === 6 && j % 3 !== 1) hit(t, clap, 0.025);
      if (b % 2 && j !== 7) hit(t, hiss, 0.014);
      if (b === 3 && bar % 2) hit(t, porcelain(base + degrees[bar % 8] + 12, 0.56), 0.032, 0.54);
    }
  });
  for (const [i, shot] of shots.entries())
    if (i && i % 3 === 1) hit(shot.from - 0.068, arc(0.147, 500, 1640, i, 1), 0.022, Math.sin(i));
  for (const [i, p, q, d, g] of [
    [14, 313, 1012, 0.42, 0.13],
    [19, 190, 625, 0.96, 0.22],
    [24, 1740, 160, 0.26, 0.16],
    [32, 136, 34, 1.32, 0.3],
    [43, 1240, 330, 0.53, 0.16],
    [51, 790, 1530, 0.35, 0.1],
    [71, 190, 46, 1.7, 0.23],
    [74, 73, 57, 2.8, 0.12],
    [83, 101, 39, 0.84, 0.19],
    [91, 116, 62, 0.46, 0.15],
    [106, 97, 510, 0.94, 0.23],
    [112, 1440, 159, 0.77, 0.22],
    [115, 850, 1960, 0.81, 0.17],
    [125, 140, 37, 1.05, 0.24],
    [131, 185, 80, 0.6, 0.11],
    [145, 2100, 700, 0.12, 0.085],
    [149, 375, 744, 0.21, 0.07],
    [157, 180, 34, 0.63, 0.24],
    [166, 398, 960, 0.3, 0.12],
    [170, 142, 410, 0.37, 0.11],
    [180, 255, 1150, 0.61, 0.16],
    [185, 823, 58, 1.54, 0.31],
    [188, 52, 129, 1.41, 0.2],
    [202, 151, 37, 0.38, 0.21],
    [218, 300, 70, 0.9, 0.13],
    [239, 358, 1460, 0.66, 0.18],
    [243, 330, 62, 0.91, 0.38],
    [248, 123, 32, 1.86, 0.31],
    [252, 98, 158, 0.68, 0.12],
    [275, 581, 212, 0.18, 0.09],
    [283, 126, 417, 1.13, 0.18],
    [296, 171, 508, 0.51, 0.11],
    [301, 498, 216, 0.36, 0.095],
    [306, 1217, 547, 0.65, 0.15],
  ])
    hit(W[i], arc(d, p, q, i, i === 112 || i === 166 ? 0.17 : 0.81), g);
  for (const i of [14, 24, 43, 63, 65, 115, 180, 185, 193, 209, 239, 248, 306]) {
    const count = i === 248 ? 35 : i === 115 || i === 185 ? 17 : i === 193 ? 6 : 3;
    for (let j = 0; j < count; j++)
      hit(
        W[i] + j * (i === 193 ? 0.11 : 0.048),
        porcelain((i === 185 ? 48 : 72) + [0, 7, 12, 16, 19, 24][j % 6], 0.69),
        0.075 * Math.exp(-j / count),
        0.55 * Math.sin(j * 4),
      );
  }
  for (let j = 0; j < 3; j++) hit(W[294] + j * 0.148, porcelain(46, 0.122), 0.17, 0.28);
  hit(open, arc(1.6, 59, 264, 124, 0.36), 0.17);
  const turn = W[243];
  let peak = 0;
  for (const buf of stereo)
    for (let i = 0; i < buf.length; i++) {
      const t = i / SR;
      buf[i] *=
        (t < turn ? 1 - ramp(t, turn - 0.59, turn - 0.51) : 1) *
        (1 - ramp(t, end, end + 0.56)) *
        (t > W[158] && t < W[161] ? 0.26 : 1);
      peak = Math.max(peak, Math.abs(buf[i]));
    }
  for (const buf of stereo) for (let i = 0; i < buf.length; i++) buf[i] *= 0.395 / peak;
  return stereo;
}
