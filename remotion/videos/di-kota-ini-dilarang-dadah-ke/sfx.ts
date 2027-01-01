import {
  SR,
  TAU,
  track,
  make,
  env,
  place,
  hz,
  noiseOf,
  lp1,
  norm,
  pluck,
  hat,
  kick,
  tone,
  type Buf,
} from "../../src/blocky/synth.ts";
import type { StoryT } from "../../src/schema.ts";
import type { SfxEvent } from "../../src/sfx.ts";
import { W } from "./cast.ts";
export function sfx(_story: StoryT): SfxEvent[] {
  return [];
}
const railWhistle = (root: number, d: number) =>
  make(d, (t) => {
    const v = t * (root - (11 * t) / d) + 0.041 * Math.sin(37 * t);
    return (
      env(t, 0.056, 0.23, d) *
      (0.5 * Math.sin(TAU * v) +
        0.31 * Math.sin(TAU * 1.26 * v) +
        0.16 * Math.sin(TAU * 1.498 * v))
    );
  });
function puff(seed: number, d: number, cut: number) {
  const noise = noiseOf(seed),
    f = lp1(cut);
  return norm(
    make(
      d,
      (t) =>
        f(noise()) *
        env(t, 0.09 * d, 0.56 * d, d) *
        (0.61 + 0.25 * Math.sin(t * 18)),
    ),
    0.87,
  );
}
function bend(a: number, b: number, d: number, metal = 0) {
  return make(d, (t) => {
    let phase = TAU * (a * t + (0.5 * (b - a) * t * t) / d);
    return (
      env(t, 0.007, 0.62 * d, d) *
      (0.61 * Math.sin(phase) +
        0.24 * Math.sin(phase * (metal ? 2.713 : 2)) +
        0.13 * Math.sin(phase * 4.13))
    );
  });
}
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const music = track(seconds),
    foley = track(seconds);
  const pulse = 0.75,
    theme = [71, 74, 78, 76, 71, 69, 66, 73],
    chords = [47, 43, 50, 45, 47, 43, 42, 42];
  const click = hat(1703, 0.058),
    drum = kick(613);
  // The running rhythm belongs to the track. The flute phrase waits for the boy's return.
  for (let j = 0; j * pulse < seconds; j++) {
    const t = j * pulse,
      bar = Math.floor(j / 4),
      m = chords[bar % 8],
      boy =
        t < 7 ||
        (t > 30 && t < 67) ||
        (t > 71 && t < 90) ||
        (t > 98 && t < 131) ||
        t > 143;
    if (t > W[312] && t < W[331]) continue;
    place(music, pluck(m - 8, 0.56, 0.23), t, 0.31);
    place(music, drum, t, j % 2 ? 0.091 : 0.19);
    place(music, click, t + 0.39, 0.115, j % 2 ? 0.47 : -0.42);
    if (j % 2) {
      place(music, pluck(m + 7, 0.24, 0.62), t + 0.356, 0.16, -0.33);
      place(music, pluck(m + 12, 0.23, 0.32), t + 0.36, 0.113, 0.35);
    }
    if (boy) {
      const n = theme[j % 8] + (t > W[331] ? 12 : 0);
      place(
        music,
        tone(n, 0.324 + (j % 2) * 0.19, 0.24),
        t + 0.031,
        0.155,
        0.19,
      );
      if (t > W[147])
        place(music, pluck(n + 7, 0.215, 0.51), t + 0.55, 0.112, -0.4);
    }
    if (t > W[259] && t < W[285]) {
      place(music, drum, t + 0.37, 0.22);
      place(music, tone(m + 19, 0.73, 0.33), t, 0.19);
    }
  }
  const cue = (i: number, x: Buf, g = 0.35, p = 0, delay = 0) =>
    place(foley, x, W[i] + delay, g, p);
  const railTap = bend(203, 87, 0.084, 1);
  for (const [a, b] of [
    [0, 8],
    [66, 79],
    [117, 161],
    [169, 214],
    [220, 233],
    [259, 298],
    [313, 326],
  ]) {
    for (let t = W[a]; t < W[b]; t += 0.508) {
      place(foley, railTap, t, 0.14, -0.48);
      place(foley, railTap, t + 0.083, 0.097, 0.47);
    }
    place(foley, puff(100 + a, W[b] - W[a], 462), W[a], 0.14);
  }
  for (let i of [0, 17, 160, 313])
    cue(i, railWhistle(i === 17 ? 544 : 302, i === 160 ? 0.99 : 0.81), 0.38);
  for (let i of [12, 90])
    cue(
      i,
      make(
        0.8,
        (t) =>
          Math.sin(1500 * t + 33 * Math.sin(14 * t)) * env(t, 0.078, 0.2, 0.8),
      ),
      0.108,
      0.39,
    );
  for (let i of [15, 75, 98, 285, 331]) {
    for (let j = 0; j < 4; j++)
      cue(
        i,
        bend(462 + j * 114, 666 + j * 152, 0.27),
        0.25,
        -0.6 + j * 0.34,
        j * 0.047,
      );
    cue(i, puff(i, 0.46, 3100), 0.49);
    cue(i, drum, 0.76);
  }
  for (let i of [
    24, 32, 40, 48, 51, 62, 70, 82, 97, 102, 108, 116, 118, 125, 131, 140, 151,
    166, 171, 178, 184, 190, 194, 204, 207, 219, 247, 251, 257, 281, 303, 308,
    319, 330, 341, 343,
  ]) {
    cue(i, puff(400 + i, 0.16, 2250), 0.29, i % 2 ? 0.35 : -0.23);
    cue(i, bend(i % 2 ? 292 : 626, i % 2 ? 134 : 851, 0.145, i % 3), 0.18);
  }
  cue(49, puff(8, 2.65, 712), 0.36);
  cue(59, bend(134, 34, 0.47), 0.88);
  cue(59, puff(271, 0.38, 3700), 0.66);
  cue(65, bend(652, 45, 0.52), 0.44);
  cue(121, bend(1250, 1000, 0.34, 1), 0.48);
  cue(121, bend(130, 72, 0.31), 0.64);
  cue(136, railWhistle(406, 0.93), 0.28);
  cue(161, puff(230, 2.14, 1630), 0.39);
  cue(166, drum, 0.81);
  for (let i of [176, 181, 188, 192]) cue(i, puff(i, 0.328, 6300), 0.42);
  cue(210, tone(78, 0.167), 0.28);
  cue(210, tone(73, 0.18), 0.21, 0, 0.19);
  cue(227, puff(87, 1.78, 1700), 0.67);
  for (let j = 0; j < 11; j++)
    cue(
      230,
      bend(773 - j * 41, 236, 0.11, 1),
      0.38,
      0.51 - j * 0.091,
      j * 0.069,
    );
  for (let [j, i] of [259, 260, 261].entries()) {
    cue(i, drum, 0.85);
    cue(i, bend(hz(69 + j * 3), hz(69 + j * 3), 0.31, 1), 0.52);
  }
  cue(263, bend(51, 159, 1.19), 0.46);
  cue(265, puff(273, 2.28, 1342), 0.86);
  cue(273, puff(491, 2.42, 2445), 0.62);
  cue(273, bend(93, 397, 1.94), 0.38);
  cue(277, railWhistle(231, 1.08), 0.43);
  cue(281, drum, 1);
  cue(281, puff(711, 0.593, 1440), 0.73);
  cue(312, bend(751, 328, 0.24), 0.33);
  cue(334, tone(83, 1.14, 0.3), 0.28);
  let max = 0.001,
    sum = 0;
  for (let c = 0; c < 2; c++)
    for (let j = 0; j < music[c].length; j++) {
      max = Math.max(max, Math.abs(foley[c][j]));
      sum += music[c][j] ** 2;
    }
  const gain = 0.031 / Math.sqrt(sum / (2 * music[0].length));
  for (let c = 0; c < 2; c++)
    for (let i = 0; i < music[c].length; i++) {
      const t = i / SR,
        rest = [W[259], W[273], W[331]].reduce(
          (a, w) =>
            t < w && t > w - 0.555
              ? Math.min(a, Math.max(0, (w - 0.5 - t) / 0.055))
              : a,
          1,
        );
      music[c][i] =
        Math.tanh(music[c][i] * gain + (foley[c][i] * 0.44) / max) *
        rest *
        Math.min(1, (seconds - t) / 0.4);
    }
  return music;
}
