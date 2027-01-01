/* The sound of episode 1 (B147: the channel's own sound, nothing from the catalogue; B60: new names and a new tune): everything is synthesised here with src/blocky/synth.ts and placed on the
   voice's words through cast.ts.
   THE MUSIC: slow and dark, no drums: a low D that breathes, a second voice a fifth above it that leans a little out of tune, and the theme of the bag, four notes that never come home
   (D, A, B flat, G sharp), on a far bell, in my room on a small music box. A slow deep beat comes in only when somebody pulls at the bag. It stops dead when the lift comes: the biggest moment of the episode has only wind, cloth and one small ring of the zip. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { bp, env, hp1, hz, lp1, make, noiseOf, norm, place, rng, SR, TAU, track, type Buf } from "../../src/blocky/synth.ts";
import { night, NIGHT0, ROOM0, ROOM1, shots, T, LOOP_AT } from "./cast.ts";

/** no catalogue effects: the whole sound is `own` (B147) */
export function sfx(_story: StoryT): SfxEvent[] { return []; }

// ---- the music ----
const drone = (m: number, len: number, seed: number) => { const f = hz(m), l = lp1(240), r = rng(seed), p = [r() * 6, r() * 6, r() * 6]; return norm(make(len, (t) => { let s = 0; for (let k = 1; k < 6; k++) s += (Math.sin(TAU * f * k * 1.0015 * t + p[0] * k) + Math.sin(TAU * f * k * 0.9982 * t + p[1] * k)) / (k * 1.3); return l(s) * (0.72 + 0.28 * Math.sin(TAU * 0.11 * t + p[2])) * env(t, Math.min(2.2, len / 3), Math.min(2.4, len / 3), len); }), 0.8); };
const farBell = (m: number, len = 4.2) => { const f = hz(m); return norm(make(len, (t) => ([[1, 1, 1], [2.01, 0.42, 1.7], [2.76, 0.28, 2.6], [5.4, 0.1, 5]] as const).reduce((s, [r, a, d]) => s + a * Math.sin(TAU * f * r * t) * Math.exp(-t * d * 0.9), 0) * Math.min(1, t / 0.006)), 0.5); };
const THEME = [62, 69, 70, 68];
const box = (m: number) => { const f = hz(m); return norm(make(1.9, (t) => (Math.sin(TAU * f * t) + 0.3 * Math.sin(TAU * f * 3.01 * t) * Math.exp(-t * 9) + 0.16 * Math.sin(TAU * f * 6.2 * t) * Math.exp(-t * 22)) * Math.exp(-t * 2.6) * Math.min(1, t / 0.003)), 0.4); };
const beat = () => norm(make(0.9, (t) => Math.sin(TAU * (46 * t + 1.6 * (1 - Math.exp(-t / 0.05)))) * Math.exp(-t / 0.2) * Math.min(1, t / 0.008)), 0.7);
// ---- the effects ----
const gust = (len: number, a: number, b: number, seed: number) => { const n = noiseOf(seed), f = bp(1.3); return norm(make(len, (t) => f(n(), a + (b - a) * Math.sin(Math.PI * Math.min(1, t / len))) * Math.sin(Math.PI * Math.min(1, t / len)) ** 1.6), 0.5); };
const dusk = (len: number, seed: number) => { const n = noiseOf(seed), f = bp(0.9); return norm(make(len, (t) => f(n(), 320 + 170 * Math.sin(t * 0.7) + 90 * Math.sin(t * 1.9 + 1)) * (0.6 + 0.4 * Math.sin(t * 0.53 + seed)) * env(t, 0.5, 0.5, len)), 0.4); };
const jadeRise = (len: number) => { const n = noiseOf(1201), f = bp(2.2); let a = 0, b = 0; return norm(make(len, (t) => { const u = t / len, q = 52 + 74 * u * u; a += q / SR; b += (q * 1.503) / SR; return (Math.tanh(2.2 * Math.sin(TAU * a)) * 0.6 + 0.35 * Math.sin(TAU * b) * u + 0.5 * f(n(), 300 + 1900 * u * u) * u) * (0.15 + 0.85 * u) * Math.min(1, (len - t) / 0.03) * (1 + 0.25 * Math.sin(TAU * (9 + 12 * u) * t)); }), 0.8); };
const jadeRoar = (len: number) => { const n = noiseOf(1202), f = bp(0.8), l = lp1(900); let a = 0; return norm(make(len, (t) => { const q = 58 + 9 * Math.sin(t * 3.1) + 26 * Math.exp(-t * 5); a += q / SR; return (Math.tanh(3 * Math.sin(TAU * a)) * 0.55 + 0.9 * l(f(n(), 520 + 210 * Math.sin(t * 7)))) * (0.7 + 0.3 * Math.sin(TAU * 13 * t)) * env(t, 0.02, 0.6, len); }), 0.8); };
const hitLow = (len: number, f0: number, seed: number) => { const n = noiseOf(seed), l = lp1(420); return norm(make(len, (t) => (Math.sin(TAU * (f0 * t + (f0 * 0.05) * (1 - Math.exp(-t / 0.04)))) * Math.exp(-t / (len * 0.28)) + 0.8 * l(n()) * Math.exp(-t / (len * 0.14)))), 0.9); };
/** stone that breaks: many small snaps, thinner and thinner */
const stoneSnap = (len: number, count: number, seed: number) => { const r = rng(seed), b = make(len, () => 0); for (let i = 0; i < count; i++) { const at = len * 0.85 * r() ** 2.1, v = (1 - at / len) ** 1.4 * (0.35 + 0.65 * r()), fc = 500 + 2600 * r(), n = noiseOf(seed + i), f = bp(1.4), o = Math.round(at * SR); for (let j = 0; j < 0.09 * SR && o + j < b.length; j++) { const t = j / SR; b[o + j] += v * f(n(), fc) * Math.exp(-t / (0.006 + 0.02 * (i % 3))); } } return norm(b, 0.9); };
/** a slab as wide as a street that comes out of its bed */
const grind = (len: number, seed: number) => { const n = noiseOf(seed), m = noiseOf(seed + 1), f = bp(2.4), g = bp(1.1), l = lp1(150); return norm(make(len, (t) => { const u = t / len, stick = 0.55 + 0.45 * Math.sign(Math.sin(TAU * (11 + 5 * Math.sin(t * 2.3)) * t)) * Math.sin(TAU * 3.1 * t); return (1.6 * l(n()) + 0.5 * f(m(), 170 + 60 * Math.sin(t * 5)) * stick + 0.22 * g(n(), 900 + 300 * Math.sin(t * 3))) * Math.min(1, t / 0.05) * (1 - u) ** 0.7; }), 0.9); };
const strapCreak = (len: number, seed: number) => { const n = noiseOf(seed), f = bp(9), r = rng(seed); let p = 0, q = 140; return norm(make(len, (t) => { p += q / SR; if (p > 1) { p -= 1; q = 90 + 170 * r() * (1 - t / len) + 60; } return f(n() * 0.4 + (p < 0.06 ? 1 : 0), 760 + 240 * (t / len)) * env(t, 0.03, 0.12, len); }), 0.5); };
const clothRub = (len: number, seed: number) => { const n = noiseOf(seed), h = hp1(1400), l = lp1(5200); return norm(make(len, (t) => l(h(n())) * Math.sin(Math.PI * Math.min(1, t / len)) ** 0.8 * (0.5 + 0.5 * Math.abs(Math.sin(t * 23)))), 0.35); };
const zipRing = () => norm(make(0.5, (t) => (Math.sin(TAU * 3120 * t) + 0.6 * Math.sin(TAU * 4710 * t) + 0.3 * Math.sin(TAU * 7300 * t)) * Math.exp(-t / 0.07)), 0.3);
const solePat = (seed: number) => { const n = noiseOf(seed), f = bp(1.5); return norm(make(0.12, (t) => (f(n(), 360 + 50 * (seed % 4)) + 0.5 * Math.sin(TAU * 92 * t)) * Math.exp(-t / 0.02)), 0.4); };
/** a street of people drawing breath at once */
const gasp = (len: number, seed: number) => { const n = noiseOf(seed), a = bp(3), b = bp(4); return norm(make(len, (t) => { const u = t / len; return (a(n(), 700 + 500 * u) + 0.7 * b(n(), 1700 + 700 * u)) * Math.sin(Math.PI * Math.min(1, u)) ** 1.3; }), 0.4); };
const murmur = (len: number, seed: number) => { const n = noiseOf(seed), a = bp(5), b = bp(5); return norm(make(len, (t) => (a(n(), 290 + 90 * Math.sin(t * 5.3) + 50 * Math.sin(t * 11)) + 0.5 * b(n(), 820 + 260 * Math.sin(t * 6.7 + 1))) * (0.6 + 0.4 * Math.sin(t * 3.7)) * env(t, 0.4, 0.5, len)), 0.35); };
const pebble = (seed: number) => { const r = rng(seed), f = 900 + 1400 * r(); return norm(make(0.07, (t) => Math.sin(TAU * f * t) * Math.exp(-t / 0.012)), 0.3); };

/** the trailer: a wheel that runs wild, a throat as large as a house that trembles */
const wheel = (len: number) => { const n = noiseOf(1601), f = bp(5); let a = 0; return norm(make(len, (t) => { a += (17 + 6 * (t / len)) / SR; const k = (a % 1) * 0.05; return (f(n(), 1500) * Math.exp(-k / 0.004) + 0.4 * Math.sin(TAU * (88 + 30 * (t / len)) * t)) * Math.min(1, t / 0.1, (len - t) / 0.05); }), 0.5); };
const throat = (len: number) => { const n = noiseOf(1602), f = bp(3), l = lp1(500); let a = 0; return norm(make(len, (t) => { a += (41 + 5 * Math.sin(TAU * 9 * t)) / SR; return l(Math.tanh(4 * Math.sin(TAU * a)) * 0.7 + 0.8 * f(n(), 210 + 60 * Math.sin(TAU * 9 * t))) * (0.6 + 0.4 * Math.sin(TAU * 9 * t)) * env(t, 0.12, 0.3, len); }), 0.7); };
const thump2 = (seed: number) => { const n = noiseOf(seed), l = lp1(160); return norm(make(0.55, (t) => { const b = (s: number) => (s < 0 ? 0 : (Math.sin(TAU * 50 * s) + 0.7 * l(n())) * Math.exp(-s / 0.05)); return b(t) + 0.7 * b(t - 0.19); }), 0.6); };
/** wings of a flock; a chirp */
const wings = (len: number, seed: number) => { const n = noiseOf(seed), f = bp(1.2), r = rng(seed), q = Array.from({ length: 9 }, () => [11 + 6 * r(), r() * 6, 0.4 + 0.6 * r()]); return norm(make(len, (t) => f(n(), 900 + 300 * Math.sin(t * 3)) * q.reduce((s, [w, p, v]) => s + v * Math.max(0, Math.sin(TAU * w * t + p)) ** 5, 0) * Math.sin(Math.PI * Math.min(1, t / len))), 0.4); };
const chirp = (seed: number) => { const r = rng(seed), a = 2500 + 900 * r(), b = a + 700 * (r() - 0.3); let p = 0; return norm(make(0.11, (t) => { p += (a + (b - a) * (t / 0.11)) / SR; return Math.sin(TAU * p) * Math.sin(Math.PI * Math.min(1, t / 0.11)); }), 0.2); };
/** the lorry: a diesel that is asked for more and more; the cable that sings; the crack when it gives; iron on stone */
const diesel = (len: number) => { const n = noiseOf(1611), l = lp1(420); let a = 0; return norm(make(len, (t) => { const u = t / len, q = 24 + 19 * u * u + 2 * Math.sin(t * 5); a += q / SR; return l(Math.tanh(3.2 * Math.sin(TAU * a)) + 0.5 * Math.sin(TAU * a * 2.02) + 0.5 * n() * (0.5 + 0.5 * Math.sin(TAU * a))) * (0.45 + 0.55 * u) * Math.min(1, t / 0.4, (len - t) / 0.06); }), 0.6); };
const cableSing = (len: number) => { const n = noiseOf(1612), f = bp(14); return norm(make(len, (t) => { const u = t / len; return (f(n(), 420 + 900 * u * u) + 0.25 * Math.sin(TAU * (210 + 190 * u * u) * t)) * u ** 1.5 * (0.7 + 0.3 * Math.sin(TAU * (6 + 14 * u) * t)) * Math.min(1, (len - t) / 0.02); }), 0.5); };
const lash = () => { const n = noiseOf(1613), f = bp(1.1), g = bp(6); return norm(make(1.5, (t) => f(n(), 2600) * Math.exp(-t / 0.016) * 1.6 + g(n(), 900 - 420 * t + 260 * Math.sin(TAU * 1.45 * t)) * 0.5 * Math.abs(Math.sin(TAU * 1.45 * t)) * Math.exp(-t / 0.5)), 0.9); };
const iron = (f0: number, len: number, seed: number) => { const n = noiseOf(seed), l = lp1(900); return norm(make(len, (t) => [1, 1.52, 2.27, 3.41].reduce((s, k, i) => s + Math.sin(TAU * f0 * k * t) * Math.exp(-t * (7 + 6 * i)) / (i + 1), 0) + l(n()) * Math.exp(-t / 0.02)), 0.6); };
/** a lamp post that is asked to bend */
const bendIron = (len: number) => { const n = noiseOf(1620), f = bp(16), r = rng(1621); let q = 170, p = 0; return norm(make(len, (t) => { p += q / SR; if (p > 1) { p -= 1; q = 120 + 60 * r() + 90 * (t / len); } return (f(n() * 0.3 + (p < 0.08 ? 1 : 0), 330 + 160 * (t / len)) + 0.3 * Math.sin(TAU * 74 * t)) * Math.sin(Math.PI * Math.min(1, t / len)) ** 0.7; }), 0.5); };
const neck = (seed: number) => { const n = noiseOf(seed), f = bp(2); return norm(make(0.05, (t) => f(n(), 1100) * Math.exp(-t / 0.006)), 0.4); };
const cheer = (len: number) => { const n = noiseOf(1630), a = bp(4), b = bp(5); return norm(make(len, (t) => (a(n(), 620 + 120 * Math.sin(t * 9)) + 0.8 * b(n(), 1250 + 200 * Math.sin(t * 7 + 1))) * (0.7 + 0.3 * Math.sin(TAU * 4 * t)) * env(t, 0.06, 0.4, len)), 0.4); };
/** sauce that drips, something soft and round that hops and rolls */
const drip = (seed: number) => { const f = 620 + 90 * (seed % 5); return norm(make(0.09, (t) => Math.sin(TAU * (f * t + 2200 * t * t)) * Math.exp(-t / 0.018)), 0.3); };
const hop = (v: number) => norm(make(0.16, (t) => Math.sin(TAU * (150 * t + 1.2 * (1 - Math.exp(-t / 0.02)))) * Math.exp(-t / 0.03)), 0.5 * v);
const rolling = (len: number, a: number, b: number, seed: number) => { const n = noiseOf(seed), f = bp(2.2); let p = 0; return norm(make(len, (t) => { const u = t / len, w = a + (b - a) * u; p += w / SR; return f(n(), 240 + 26 * w) * (0.45 + 0.55 * Math.sin(TAU * p) ** 2) * Math.min(1, w / 5) * Math.min(1, t / 0.06, (len - t) / 0.1); }), 0.4); };
/** the night: crickets far off; the click of a torch; stone that was dragged open */
const crickets = (len: number, seed: number) => { const r = rng(seed), c = Array.from({ length: 4 }, () => [4100 + 900 * r(), 1.6 + 1.1 * r(), r() * 4, 0.4 + 0.6 * r()]); return norm(make(len, (t) => c.reduce((s, [f, w, p, v]) => { const u = (t * w + p) % 1; return s + (u < 0.3 ? v * Math.sin(TAU * f * t) * Math.sin(TAU * 34 * t) ** 2 * Math.sin((Math.PI * u) / 0.3) : 0); }, 0) * env(t, 0.6, 0.6, len)), 0.2); };
const click = (v = 1) => { const n = noiseOf(1640); return norm(make(0.07, (t) => n() * Math.exp(-t / 0.0015) + 0.5 * Math.sin(TAU * 1900 * t) * Math.exp(-t / 0.006) + (t > 0.03 ? 0.5 * n() * Math.exp(-(t - 0.03) / 0.0015) : 0)), 0.4 * v); };
const drag = (len: number, seed: number) => { const n = noiseOf(seed), m = noiseOf(seed + 1), f = bp(2), l = lp1(210), r = rng(seed); let g = 1; return norm(make(len, (t) => { if (r() < 30 / SR) g = 0.35 + 0.65 * r(); const u = t / len; return (f(n(), 330 + 420 * u) * g + 1.4 * l(m())) * Math.sin(Math.PI * Math.min(1, u)) ** 0.6; }), 0.7); };
/** my room: a clock, the zip, a lamp that loses heart, the thing in the bag */
const tick = (k: number) => { const f = k % 2 ? 2100 : 1750; return norm(make(0.05, (t) => Math.sin(TAU * f * t) * Math.exp(-t / 0.005)), 0.2); };
const zipRun = (len: number, a: number, b: number, seed: number) => { const n = noiseOf(seed), f = bp(3); let p = 0; return norm(make(len, (t) => { const u = t / len; p += (a + (b - a) * u) / SR; return f(n(), 2400 + 1500 * u) * Math.exp(-(p % 1) * 5) * Math.min(1, t / 0.02, (len - t) / 0.03); }), 0.5); };
const lampBuzz = (len: number) => { const n = noiseOf(1650), f = bp(8); return norm(make(len, (t) => (Math.sign(Math.sin(TAU * 100 * t)) * 0.3 + f(n(), 3200)) * (Math.sin(t * 31) * Math.sin(t * 7.3) > 0.25 ? 1 : 0.06) * env(t, 0.05, 0.2, len)), 0.3); };
const under = (len: number) => { const n = noiseOf(1660), l = lp1(95); let a = 0; return norm(make(len, (t) => { a += (33 + 2 * Math.sin(t * 3)) / SR; return (Math.tanh(2 * Math.sin(TAU * a)) + 2 * l(n())) * env(t, 0.25, 0.9, len); }), 0.8); };
/** the breath: in, in, in, from far under the square */
const inhale = (len: number) => { const n = noiseOf(1670), m = noiseOf(1671), f = bp(1.7), g = bp(3.5), l = lp1(120); return norm(make(len, (t) => { const u = t / len, k = Math.sin((Math.PI / 2) * Math.min(1, u * 1.15)) ** 2; return (f(n(), 180 + 620 * u * u) + 0.55 * g(m(), 420 + 1300 * u * u) * (0.7 + 0.3 * Math.sin(t * 17)) + 1.6 * l(m())) * k * Math.min(1, (len - t) / 0.05); }), 0.9); };
const leaves = (len: number, seed: number) => { const n = noiseOf(seed), h = hp1(2600), r = rng(seed); let g = 0; return norm(make(len, (t) => { if (r() < 45 / SR) g = r(); g *= 0.9993; return h(n()) * g * Math.sin(Math.PI * Math.min(1, t / len)) ** 0.7; }), 0.4); };

const MUSIC_RMS = 0.03, FX_PEAK = 0.42;
/** the video's own sound: [left, right] at 48 kHz (render.mjs mixes it under the voice, B147) */
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const tr = track(seconds), mus = track(seconds), at = (b: Buf, t: number, v: number, pan = 0) => { if (t >= 0 && t < seconds) place(tr, b, t, v, pan); }, note = (b: Buf, t: number, v: number, pan = 0) => { if (t >= 0 && t < seconds) place(mus, b, t, v, pan); };
  // the music: under everything but the lift
  for (let t = -2, i = 0; t < seconds; t += 7.5, i++) { note(drone([38, 38, 34, 37][i % 4], 10.5, 1300 + i), Math.max(0, t), 0.8, -0.15); note(drone([45, 46, 41, 44][i % 4], 10.5, 1350 + i), Math.max(0, t), 0.34, 0.25); }
  for (const [s, v] of [[T.pegang - 3.2, 0.3], [T.lepas - 0.9, 0.34], [T.jadi - 2.8, 0.3]] as const) THEME.forEach((m, k) => note(farBell(m), s + k * 0.95, v, k % 2 ? 0.3 : -0.3));
  for (const [s, v] of [[T.ketemu + 0.55, 0.42], [T.dalam - 2.6, 0.26], [T.lihat - 0.1, 0.26], [T.dan, 0.3]] as const) THEME.forEach((m, k) => note(farBell(m - (s > ROOM1 ? 12 : 0)), s + k * (s < 10 ? 0.62 : 0.9), v, k % 2 ? 0.3 : -0.3)); [62, 69, 70, 68, 62, 69, 70, 74].forEach((m, k) => note(box(m + 12), ROOM0 + 0.35 + k * 0.88, 0.2, 0.25));
  for (const [a, b, d] of [[T.derek + 0.2, T.putus - 0.2, 0.86], [T.pegang, T.aura, 0.8]] as const) for (let t = a, i = 0; t < b; t += d, i++) note(beat(), t, 0.4 + 0.07 * i);
  // the trailer
  at(wheel(T.tasku + 0.02), 0, 0.2); at(wheel(0.7), LOOP_AT, 0.16); at(hitLow(2.2, 36, 1605), T.tasku, 0.8); at(stoneSnap(1, 30, 1606), T.tasku + 0.02, 0.35); at(throat(1.35), T.monster - 0.2, 0.5); at(thump2(1607), T.dia0 - 0.08, 0.5); at(thump2(1608), T.dia0 + 0.5, 0.4);
  // the old days: a street that lives, two men at the strap, the boy, two who wonder
  for (const [a, b] of [[T.ini, T.burung + 2], [T.derek, T.sore], [T.sore, T.pegang]] as const) at(murmur(b - a, 1500 + (a | 0)), a, 0.05, a > 25 ? -0.2 : 0.25); for (let i = 0; i < 34; i++) at(solePat(1700 + i), T.ini + 0.43 * i + 0.11 * (i % 3), 0.035, Math.sin(i * 2.1) * 0.8);
  at(strapCreak(0.5, 1710), T.tas1 + 0.35, 0.24, -0.2); at(strapCreak(0.6, 1711), T.tas1 + 1.1, 0.26, -0.2); at(clothRub(0.3, 1712), T.tas1 + 0.4, 0.14, -0.3); at(clothRub(0.4, 1713), T.angk + 0.75, 0.16, -0.3); at(gust(0.5, 500, 1100, 1714), T.situ - 0.3, 0.1);
  at(wings(T.derek - T.burung + 0.2, 1720), T.burung - 0.1, 0.17, -0.1); for (let i = 0; i < 9; i++) at(chirp(1730 + i), T.burung + 0.12 + 0.19 * i, 0.06, Math.sin(i * 1.7) * 0.7);
  // the crane
  at(diesel(T.putus - T.derek + 0.15), T.derek - 0.15, 0.3, 0.25); at(cableSing(T.putus - T.narikD + 0.5), T.narikD - 0.5, 0.3); at(lash(), T.putus - 0.02, 0.72); at(iron(96, 0.9, 1740), T.putus + 0.1, 0.5, 0.4); at(iron(210, 0.8, 1741), T.putus + 0.42, 0.4, 0.15); at(iron(260, 0.4, 1742), T.putus + 0.62, 0.16, 0.2); at(hitLow(0.9, 48, 1743), T.putus + 0.14, 0.4, 0.3); at(gasp(0.8, 1744), T.putus + 0.1, 0.14, -0.4); at(gust(2.2, 220, 420, 1745), T.geser, 0.12, 0.3); at(strapCreak(0.3, 1746), T.geser + 1.2, 0.07, 0.2);
  // Bang Jarot comes; the bus; his neck
  for (let i = 0; i < 4; i++) at(solePat(1750 + i), T.mau - 0.1 + 0.42 * i, 0.2 + 0.03 * i); at(clothRub(1.2, 1751), T.mau, 0.1); at(bendIron(1.1), T.belum - 0.1, 0.2); at(cheer(1.1), T.belum - 0.1, 0.17); [0.35, 0.75, 1.15].forEach((d, i) => at(neck(1755 + i), T.bisa + d, 0.2, i % 2 ? 0.2 : -0.2));
  // the post; I eat
  at(bendIron(1.5), T.nyender - 0.1, 0.3, 0.15); for (let i = 0; i < 6; i++) at(hop(0.5), T.makan + 0.66 + 0.24 * i, 0.05, 0.05);
  // his hands; they go home
  for (let i = 0; i < 4; i++) at(thump2(1760 + i), T.tangan - 0.3 + 0.95 * i, 0.22 - 0.03 * i); for (let i = 0; i < 30; i++) at(solePat(1770 + i), T.semua + 0.13 * i, 0.09 * (1 - i / 32), Math.sin(i * 2.3) * 0.8);
  // the bag of cilok leaks; one falls, rolls, stops, and comes back
  for (let i = 0; i < 26; i++) { const t = T.plastik + 0.05 + 0.2174 * i; if (t < T.cuma && !(t > T.jatuh - 0.1 && t < T.gelinding)) at(drip(i), t, t < T.jatuh ? 0.11 : 0.04, 0.15); }
  at(hop(1), T.jatuh + 0.46, 0.26); at(hop(0.8), T.jatuh + 0.88, 0.15); at(hop(0.6), T.jatuh + 1.12, 0.09); at(rolling(1.7, 9, 0.6, 1780), T.jatuh + 1.1, 0.16, 0.25); at(gust(1, 200, 340, 1781), T.bukan - 0.25, 0.1); at(rolling(T.arah + 0.75 - T.bukan - 0.25, 1, 13, 1782), T.bukan + 0.25, 0.24, 0.1); at(hop(0.7), T.arah + 0.78, 0.16);
  // the ten lines are there as soon as it leaves the ground: very soft
  at(drag(0.5, 1790), T.pakai + 0.02, 0.07);
  at(clothRub(0.35, 1791), T.akuN + 0.1, 0.13); at(strapCreak(0.25, 1792), T.nggakA, 0.08, -0.2); at(gust(2.4, 200, 380, 1793), T.jawab - 0.9, 0.16, 0.2); at(clothRub(0.35, 1794), T.udah - 0.1, 0.16); at(zipRing(), T.udah + 0.05, 0.1); for (let i = 0; i < 5; i++) at(solePat(1795 + i), T.udah + 0.12 + 0.36 * i, 0.16);
  // the night
  for (const [a, b] of [[NIGHT0, ROOM0], [ROOM1, T.mulai + 0.6]] as const) for (let t = a, i = 0; t < b; t += 6, i++) at(crickets(Math.min(6.8, b - t + 0.3), 1800 + i), t, 0.075, i % 2 ? 0.5 : -0.5); at(crickets(ROOM1 - ROOM0, 1810), ROOM0, 0.018, 0.4);
  for (let i = 0; i < 8; i++) at(solePat(1820 + i), NIGHT0 + 0.1 + 0.36 * i, 0.13 + 0.008 * i, 0.2 - 0.03 * i); at(clothRub(0.4, 1821), T.jongkok - 0.15, 0.16); at(pebble(1822), T.jongkok + 0.3, 0.1, 0.2); at(gust(3.2, 180, 330, 1823), T.gores - 0.4, 0.13, -0.3); for (let i = 0; i < 4; i++) at(pebble(1824 + i), T.dalam + 0.1 + 0.16 * i * (1 + 0.3 * i), 0.1 * (1 - i / 5), 0.1);
  at(drag(1.9, 1830), T.cengkeram - 0.1, 0.34); at(under(2.6), T.cengkeram - 0.1, 0.3); at(click(), T.matiin + 0.1, 0.34, -0.1); at(clothRub(0.5, 1831), T.pegangan - 0.7, 0.12); at(thump2(1832), T.kalah + 0.8, 0.2);
  // my room
  for (let t = ROOM0 + 0.2, k = 0; t < T.ngomong + 0.5; t += 0.5, k++) if (t < T.nutup - 0.1 || t > T.sendiri + 1) at(tick(k), t, 0.06, 0.5); for (let i = 0; i < 2; i++) at(solePat(1840 + i), ROOM0 + 0.15 + 0.4 * i, 0.12); at(hop(1), T.taruh + 0.42, 0.24, 0.1); at(zipRing(), T.taruh + 0.45, 0.07, 0.1); at(clothRub(0.3, 1841), T.ringan - 0.1, 0.12); for (const d of [0.55, 1, 1.4]) at(zipRing(), T.ringan + d, 0.05, 0.1);
  at(zipRun(0.34, 60, 110, 1850), T.masukin - 0.45, 0.22, 0.1); at(hop(0.8), T.cilok1 + 0.14, 0.16, 0.1); at(zipRun(0.85, 70, 34, 1851), T.sendiri - 0.1, 0.42, 0.1); at(zipRing(), T.sendiri + 0.78, 0.18, -0.1); at(under(3.2), T.sendiri, 0.16);
  at(lampBuzz(T.lagi + 0.9 - T.ngomong), T.ngomong, 0.14, 0.45); at(zipRun(0.4, 40, 60, 1852), T.lagi - 0.28, 0.2, 0.1); at(under(3.4), T.lagi - 0.35, 0.62); at(thump2(1853), T.lagi + 0.95, 0.34); at(thump2(1854), T.lagi + 1.75, 0.28);
  // what lies under the square
  at(inhale(LOOP_AT - T.narik + 0.35), T.narik - 0.35, 0.62); at(leaves(LOOP_AT - T.mulai - 0.2, 1860), T.mulai + 0.2, 0.2); at(under(4.2), T.mulai - 0.4, 0.34); for (let i = 0; i < 9; i++) at(pebble(1870 + i), T.narik + 0.2 + 0.2 * i, 0.09, Math.sin(i * 2) * 0.5); at(bendIron(1.6), T.narik, 0.12, -0.5);
  // the square at dusk
  for (let t = 0, i = 0; t < seconds; t += 9, i++) if (!night(t + 4)) at(dusk(10, 1400 + i), t, 0.075, i % 2 ? 0.35 : -0.35);
  at(murmur(T.dia - T.pegang + 1, 1410), T.pegang - 0.6, 0.06, 0.3); at(clothRub(0.35, 1411), T.pegang + 0.2, 0.16); at(strapCreak(0.5, 1412), T.tali, 0.16); for (let i = 0; i < 9; i++) at(solePat(1420 + i), T.mundurO + 0.05 * i + 0.13 * (i % 3), 0.07, (i - 4) * 0.18);
  // his whole aura
  at(jadeRise(T.aura + 0.5 - T.dia), T.dia, 0.34); at(hitLow(1.6, 42, 1430), T.aura + 0.5, 0.85); at(jadeRoar(T.miring + 1.5 - T.aura - 0.5), T.aura + 0.5, 0.42); at(gasp(0.9, 1431), T.aura + 0.55, 0.2, 0.3); at(strapCreak(1.3, 1432), T.aura + 2.05, 0.34);
  // the ground
  at(hitLow(1.1, 52, 1440), T.tanah, 0.7); at(stoneSnap(1.7, 46, 1441), T.tanah, 0.75); at(stoneSnap(1.2, 20, 1442), T.retak + 0.3, 0.3, 0.4);
  at(hitLow(2.6, 30, 1450), T.satu - 0.1, 1); at(grind(3.3, 1451), T.satu - 0.1, 0.95); at(stoneSnap(2.6, 40, 1452), T.satu, 0.4, -0.5); at(hitLow(1.2, 36, 1453), T.satu + 1.8, 0.55); for (let i = 0; i < 16; i++) at(pebble(1460 + i), T.miring + 0.7 + 0.16 * i + 0.05 * (i % 3), 0.1 * (1 - i / 18), -0.7 + 0.08 * i);
  // the bag did not move
  at(gust(1.6, 260, 520, 1470), T.tasnya - 0.5, 0.1, -0.3); at(strapCreak(0.4, 1471), T.lepas + 0.6, 0.14); at(clothRub(0.4, 1472), T.pelan + 0.3, 0.12);
  // I take it: my soles, the cloth, the ring of the zip, the wind. Nothing else
  for (let i = 0; i < 6; i++) at(solePat(1480 + i), T.jadi - 2.2 + i * 0.47, 0.13, -0.25 + 0.05 * i); at(clothRub(0.3, 1490), T.ambil - 0.06, 0.2, 0.1); at(strapCreak(0.28, 1491), T.pakai - 0.05, 0.1, 0.1); at(zipRing(), T.pakai + 0.22, 0.22, 0.1); at(zipRing(), T.pakai + 0.86, 0.1, 0.1); at(clothRub(0.5, 1492), T.pakai + 0.1, 0.13, 0.1); at(gust(3.9, 240, 480, 1493), T.pakai + 1, 0.4, -0.2); at(pebble(1494), T.pakai + 3.1, 0.1, -0.5); at(gasp(1.1, 1495), T.hening - 0.3, 0.1, 0.3);
  // a breath of air on the cuts of the calm shots
  const LOUD = [T.tasku, T.putus, T.aura + 0.5, T.tanah, T.satu - 0.1]; shots.forEach((s, i) => { if (i && !LOUD.some((h) => Math.abs(s.from - h) < 0.9) && (s.from < T.jadi || s.from > NIGHT0) && !(s.from > T.lagi - 1)) at(gust(0.34, 300, 700, 1500 + i), s.from - 0.08, 0.05, i % 2 ? 0.4 : -0.4); });
  const rms = (a: Buf) => { let q = 0, n = 0; for (const v of a) if (v) { q += v * v; n++; } return Math.sqrt(q / (n || 1)) || 1; };
  let pk = 0; for (const ch of tr) for (const v of ch) pk = Math.max(pk, Math.abs(v));
  const gm = MUSIC_RMS / rms(mus[0]), gf = FX_PEAK / (pk || 1), cut = (t: number, a: number, b: number, i: number, o: number) => 1 - Math.min(1, Math.max(0, (t - a) / i)) * Math.min(1, Math.max(0, (b - t) / o));
  for (let ch = 0; ch < 2; ch++) for (let i = 0; i < tr[ch].length; i++) { const t = i / SR, hush = cut(t, T.pakai - 0.62, T.pakai - 0.06, 0.06, 0.02), low = cut(t, T.pakai - 0.9, T.napas + 1, 0.3, 2); tr[ch][i] = (tr[ch][i] * gf + mus[ch][i] * gm * low) * hush; }
  return tr;
}
