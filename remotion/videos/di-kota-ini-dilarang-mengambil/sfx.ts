import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import {
  track,
  env,
  hz,
  lp1,
  make,
  noiseOf,
  norm,
  place,
  pluck,
  SR,
  TAU,
  tone,
  kick,
  hat,
  type Buf,
} from "../../src/blocky/synth.ts";
import { W } from "./cast.ts";
export function sfx(_story: StoryT): SfxEvent[] {
  return [];
}
const MUSIC_RMS = 0.033,
  FX_PEAK = 0.37;
// A damped bamboo tongue with the second partial tuned a little sharp.
function tine(p: number, d: number) {
  const a = TAU * hz(p);
  return make(
    d,
    (t) =>
      env(t, 0.004, 0.07, d) *
      Math.exp((-4.4 * t) / d) *
      (0.76 * Math.sin(a * t) +
        0.27 * Math.sin(a * 2.031 * t) +
        0.19 * Math.sin(a * 4.31 * t) * Math.exp(-32 * t)),
  );
}
function droplet(base: number, rate: number, d: number) {
  return make(
    d,
    (t) =>
      Math.sin(TAU * base * t * (1 + 0.5 * rate * t)) *
      Math.exp((-4.2 * t) / d) *
      env(t, 0.002, 0.032, d),
  );
}
function surf(seed: number, d: number, band: number, rise = 0.065) {
  const noise = noiseOf(seed),
    lp = lp1(band),
    sub = lp1(band * 0.24);
  return norm(
    make(d, (t) => {
      const x = lp(noise());
      return (x - sub(x)) * env(t, rise, d - rise, d) ** 1.6;
    }),
  );
}
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const score = track(seconds),
    fx = track(seconds),
    beat = 60 / 82;
  const drum = kick(313),
    brush = hat(775, 0.094),
    rim = tine(75, 0.102),
    click = surf(25, 0.047, 6100, 0.003);
  const play = (x: Buf, t: number, g: number, p = 0) =>
    place(score, x, t, g, p);
  const add = (x: Buf, t: number, g: number, p = 0) => place(fx, x, t, g, p);
  // One original phrase for the angler. Its rhythm comes back in half-time in the trench.
  const line = [0, 4, 9, 7, 2, 4, 0, 7, 9, 14, 11, 7],
    start = [0, 1.5, 2, 3.5, 5, 6.5, 8, 9.5, 10, 11, 12.5, 14.5];
  for (let j = 0; j < seconds / beat; j++) {
    const t = j * beat,
      sea = t >= W[181] && t < W[302],
      dash = (t > W[130] && t < W[155]) || (t > W[178] && t < W[203]);
    if (
      (t > W[249] && t < W[267]) ||
      (t > W[274] && t < W[280]) ||
      t >= W[318]
    ) {
      play(tine(78, 0.108), t, 0.17);
      continue;
    }
    const bass =
      (sea ? 38 : 43) + [0, -3, 5, 2, 0, 4, -3, 2][Math.floor(j / 4) % 8];
    play(pluck(bass, 0.41, 0.068), t, 0.32);
    play(drum, t, j % 4 === 0 ? 0.31 : 0.19);
    play(brush, t + 0.5 * beat, 0.15, -0.3);
    if (j % 2) play(rim, t, 0.28, 0.33);
    if (dash || j % 4 === 2)
      play(pluck(bass + 7, beat * 0.28, 0.12), t + 0.69 * beat, 0.19);
    const ch = [0, sea ? 3 : 4, 7, 14];
    for (let k = 0; k < 4; k++)
      play(
        tone(bass + 12 + ch[k], beat * (dash ? 0.25 : 0.47), 0.27),
        t + beat * 0.47 + k * 0.008,
        0.086,
        (k - 2) * 0.17,
      );
    if (
      (t < W[19] ||
        (t >= W[48] && t < W[201]) ||
        (t > W[217] && t < W[249]) ||
        t >= W[267]) &&
      j % 16 === 0
    ) {
      for (let i = 0; i < line.length; i++) {
        const a = t + start[i] * beat;
        if (
          (a > W[19] && a < W[48]) ||
          (a > W[201] && a < W[217]) ||
          (a > W[249] && a < W[267]) ||
          (a > W[274] && a < W[280]) ||
          a > W[318]
        )
          continue;
        const n = (a >= W[181] && a < W[302] ? 62 : 67) + line[i];
        play(tine(n, 0.46), a, 0.34, -0.12);
        if (a > W[48]) play(tone(n - 12, 0.32, 0.15), a + 0.029, 0.132, 0.28);
        if (a > W[267]) play(tine(n + 12, 0.26), a + 0.169, 0.105, 0.32);
      }
    }
  }
  for (let j = 0; j < seconds; j += 2.8)
    add(
      surf(602 + j, 4.84, j < W[181] || j > W[301] ? 1450 : 430, 1.55),
      j,
      0.055,
      0.49 * Math.sin(j),
    );
  // Preserve the original water accents even when the lens continues across cues.
  for (const i of [
    5, 10, 14, 17, 19, 24, 29, 33, 37, 40, 44, 48, 51, 55, 58, 61, 64, 66, 69,
    72, 78, 83, 86, 90, 94, 96, 99, 101, 104, 106, 109, 112, 115, 117, 118, 122,
    127, 130, 134, 137, 140, 144, 150, 155, 158, 163, 168, 173, 176, 178, 179,
    181, 184, 186, 190, 194, 197, 201, 204, 209, 212, 217, 218, 223, 228, 232,
    238, 243, 245, 249, 252, 254, 256, 260, 264, 266, 270, 272, 274, 277, 280,
    284, 286, 289, 291, 294, 299, 302, 305, 311, 316, 318, 321,
  ])
    add(
      surf(i + 21, 0.19, i % 2 ? 1480 : 2400, 0.113),
      W[i] - 0.12,
      0.082,
      Math.sin(i) * 0.48,
    );
  for (const i of [
    7, 14, 33, 40, 99, 103, 104, 113, 131, 143, 178, 181, 186, 194, 203, 215,
    265, 300, 316, 317, 322,
  ]) {
    const t = W[i],
      big = [131, 143, 178, 181, 203, 300].includes(i);
    add(
      surf(i + 65, big ? 1.34 : 0.38, big ? 1850 : 3500),
      t - 0.04,
      big ? 0.65 : 0.26,
    );
    for (let k = 0; k < (big ? 17 : 5); k++)
      add(
        droplet(405 + ((k * 179 + i * 61) % 730), 5, 0.105),
        t + k * 0.047,
        0.15 * (1 - k / 28),
        Math.sin(k) * 0.7,
      );
    if (big) {
      add(droplet(87, -0.96, 0.83), t, 0.53);
      add(drum, t + 0.06, 0.78);
    }
  }
  for (const i of [64, 293]) {
    add(click, W[i], 0.45);
    add(click, W[i] + 0.108, 0.54);
    add(tine(89, 0.29), W[i] + 0.12, 0.29);
  }
  for (const i of [127, 170, 178])
    for (let k = 0; k < 15; k++)
      add(click, W[i] + k * 0.044, 0.24 + 0.08 * Math.sin(k), -0.4);
  for (const i of [
    36, 52, 98, 106, 117, 157, 179, 217, 228, 243, 252, 253, 266, 267, 274, 286,
    302, 323,
  ]) {
    add(tine(57 + (i % 7) * 3, 0.48), W[i], 0.47);
    add(
      droplet(i === 274 ? 212 : 421, i === 274 ? -2.5 : 3, 0.34),
      W[i] + 0.07,
      0.28,
      0.17,
    );
  }
  add(tine(88, 0.37), W[267], 0.77);
  add(droplet(495, -1.52, 0.52), W[324], 0.54);
  const peak = fx.reduce(
    (max, ch) => ch.reduce((m, x) => Math.max(m, Math.abs(x)), max),
    0,
  );
  const gain =
    MUSIC_RMS /
    Math.sqrt(score[0].reduce((s, x) => s + x * x, 0) / score[0].length);
  for (let j = 0; j < fx[0].length; j++) {
    const t = j / SR,
      gate = Math.min(
        1,
        (seconds - t) * 6,
        ...[W[178], W[218], W[267]].map((a) =>
          t >= a ? 1 : Math.max(0, (a - t - 0.5) * 20),
        ),
      );
    for (let k = 0; k < 2; k++)
      fx[k][j] = gate * ((fx[k][j] * FX_PEAK) / peak + score[k][j] * gain);
  }
  return fx;
}
