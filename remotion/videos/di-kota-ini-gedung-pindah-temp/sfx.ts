/* The sound of "Di kota ini, gedung pindah tempat tiap malam" (B147: Blok Town's own sound, nothing from the catalogue): every effect and the music are synthesised here
   with src/blocky/synth.ts and placed on the voice's words (through cast.ts, B111). The music walks when the buildings walk:
   STROLL (the rule, the mornings, the class, the ban): 112 bpm in G minor, a plucked double bass that steps like a building, vibraphone chords off the beat, a shaker;
   it stops dead when the city stops. LOST (from "Rumahku diam"): a bowed low drone. MARCH (from "Terus menara air"): 104 bpm, low toms and an accordion drone that climbs a
   step per building; it thins for "Baru aku ngerti", drives on from "Aku lari", and holds its breath for 0.5 s before "Satu kaki" (the signature beat "balik", B71): then only a heartbeat
   until the city turns. HOME (from "Terus satu kota"): 120 bpm in G major, a banjo roll, the bass, claps; the morning keeps it softer. ALONE (from "Besoknya"): the vibraphone by itself, and
   STROLL's first bar on "Gantian", which leads back to the first frame.
   The effects, made for this video and named new: the walking buildings' concrete steps and joints' groan, the stop's settling dust, a squeeze's rub, ducks at the pond, a razor's buzz, a paper map,
   the wall-pushers' heave, a cloth's squeak on the bulb, the switch's "cetek", a dead filament's fizz, sleepers' breath, the running shoes, the ignition and the engine's putter, the headlight's hum,
   gravel falling down the cliff, the tank's creak as it looks back, the stampede, the bulbs' clink, a cold morning's wind, a paper note's flutter. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { bp, env, hp1, hz, lp1, make, noiseOf, norm, place, pluck, SR, TAU, track, type Buf } from "../../src/blocky/synth.ts";
import { FROZEN, LOOP_AT, shots, T, TURN0 } from "./cast.ts";

/** no catalogue effects: the whole sound is `own` (B147) */
export function sfx(_story: StoryT): SfxEvent[] { return []; }

// ---- this video's effects ----
const swish = (seed: number) => { const n = noiseOf(seed), f = bp(1.2); return norm(make(0.17, (t) => f(n(), 4600 - 3400 * (t / 0.17)) * Math.sin(Math.PI * t / 0.17) ** 1.5), 0.5); };
const stomp = (seed: number, heavy = 1) => { const n = noiseOf(seed), l = lp1(260), g = bp(1.5); return norm(make(0.55, (t) => Math.sin(TAU * (34 * t + 1.6 * (1 - Math.exp(-t / 0.035)))) * Math.exp(-t / (0.13 * heavy)) + 1.2 * l(n()) * Math.exp(-t / 0.06) + 0.25 * g(n(), 1500) * Math.exp(-Math.abs(t - 0.05) / 0.03)), 0.8); };
const groan = (len: number, seed: number) => { let ph = 0; const l = lp1(700); return norm(make(len, (t) => { ph += (62 + 16 * Math.sin(t * 5 + seed) + 9 * Math.sin(t * 13)) / SR; return l((ph % 1) * 2 - 1) * (0.5 + 0.5 * Math.sin(TAU * 17 * t + 3 * Math.sin(t * 4))) * env(t, 0.08, 0.2, len); }), 0.5); };
const settle = (seed: number) => { const n = noiseOf(seed), l = lp1(1400), h = hp1(200); return norm(make(1.0, (t) => h(l(n())) * Math.exp(-t / 0.25) * Math.min(1, t / 0.03)), 0.5); };
const rub = () => { const n = noiseOf(21), f = bp(3); return norm(make(1.0, (t) => f(n(), 420 + 160 * Math.sin(TAU * 9 * t)) * (0.55 + 0.45 * Math.sin(TAU * 9 * t)) * env(t, 0.05, 0.15, 1)), 0.5); };
const duck = (p: number) => { let ph = 0; const f = bp(2.5); return norm(make(0.24, (t) => { ph += (210 * p * (1 - 0.6 * t)) / SR; return f((ph % 1) * 2 - 1, 1250 * p) * env(t, 0.015, 0.1, 0.24); }), 0.45); };
const razor = (len: number) => { const n = noiseOf(22), h = hp1(900); let ph = 0; return norm(make(len, (t) => { ph += (118 + 7 * Math.sin(t * 9)) / SR; return (h((ph % 1) * 2 - 1) + 0.2 * h(n())) * env(t, 0.05, 0.12, len); }), 0.4); };
const paper = (len: number, seed: number) => { const n = noiseOf(seed), h = hp1(2600), g = noiseOf(seed + 1); let a = 0; return norm(make(len, (t) => { if (g() > 0.9994) a = 1; a *= 0.9988; return h(n()) * (0.12 + a) * env(t, 0.02, 0.1, len); }), 0.4); };
const heave = (seed: number) => { let ph = 0; const f = bp(2.2); return norm(make(0.36, (t) => { ph += (165 + 22 * seed + 70 * t) / SR; return f((ph % 1) * 2 - 1, 620 + 40 * seed) * env(t, 0.05, 0.16, 0.36); }), 0.4); };
const giggle = (p: number) => { let ph = 0; const f = bp(1.8); return norm(make(0.8, (t) => { const k = (t * 7) % 1; ph += (330 * p * (1.15 - 0.3 * k)) / SR; return f((ph % 1) * 2 - 1, 1050 * p) * Math.sin(Math.PI * Math.min(1, k * 1.7)) * (k < 0.59 ? 1 : 0) * env(t, 0.02, 0.2, 0.8); }), 0.4); };
const squeak = (up: number) => { let ph = 0; return norm(make(0.16, (t) => { ph += (1500 + up * 3400 * t) / SR; return (Math.sin(TAU * ph) + 0.4 * Math.sin(TAU * 2.01 * ph)) * env(t, 0.02, 0.05, 0.16); }), 0.35); };
const cetek = (d = 1) => { const n = noiseOf(23), f = bp(4); return norm(make(0.11, (t) => { const u = t < 0.045 ? t : t - 0.045; return (f(n(), t < 0.045 ? 2400 : 3500) * 1.4 + Math.sin(TAU * 640 * d * u) * 0.5) * Math.exp(-u / 0.009); }), 0.7); };
const fizz = () => { const n = noiseOf(24), h = hp1(3000), g = noiseOf(25); let a = 1; return norm(make(0.75, (t) => { if (g() > 0.9985) a = 1; a *= 0.997; return (h(n()) * a + 0.25 * Math.sign(Math.sin(TAU * 100 * t)) * a) * Math.exp(-t / 0.28); }), 0.55); };
const breath = (seed: number) => { const n = noiseOf(seed), f = bp(1.6); return norm(make(1.5, (t) => f(n(), t < 0.8 ? 330 + 90 * t : 620 - 160 * t) * (0.6 + 0.4 * Math.sin(TAU * 31 * t)) * (t < 0.8 ? Math.sin(Math.PI * t / 0.8) : 0.55 * Math.sin(Math.PI * (t - 0.8) / 0.7))), 0.45); };
const shoe = (seed: number) => { const n = noiseOf(seed), f = bp(1.3); return norm(make(0.1, (t) => (f(n(), 950) + 0.6 * Math.sin(TAU * 105 * t)) * Math.exp(-t / 0.018)), 0.45); };
const starter = () => { const n = noiseOf(26), l = lp1(900); return norm(make(0.5, (t) => l(n() * 0.7 + Math.sign(Math.sin(TAU * 24 * t))) * (0.4 + 0.6 * Math.max(0, Math.sin(TAU * 11 * t))) * env(t, 0.02, 0.05, 0.5)), 0.5); };
const putter = (len: number) => { const l = lp1(420), n = noiseOf(27); return norm(make(len, (t) => { const k = (t * 19) % 1; return l(Math.exp(-k * 6) * (Math.sin(TAU * 74 * k / 19) * 2 + 0.5 * n())) * env(t, 0.05, 0.6, len); }), 0.5); };
const ray = (len: number) => { let a = 0, b = 0; const l = lp1(2200); return norm(make(len, (t) => { const g = 1 + 0.5 * Math.min(1, t / 0.9); a += (196 * g) / SR; b += (294.6 * g) / SR; return l(Math.sin(TAU * a) + 0.7 * Math.sin(TAU * b) + 0.35 * Math.sin(TAU * 2.004 * b)) * env(t, 0.35, 0.8, len); }), 0.45); };
const gravel = (len: number) => { const n = noiseOf(28), g = noiseOf(29), f = bp(3); let a = 0, c = 1800; return norm(make(len, (t) => { if (g() > 0.9992) { a = 1; c = 1100 + 1500 * Math.abs(g()); } a *= 0.9982; return f(n(), c) * a * Math.exp(-t / (len * 0.6)); }), 0.5); };
const creak = (len: number, up: number) => { let ph = 0; const f = bp(5); return norm(make(len, (t) => { ph += (26 + up * 40 * t + 8 * Math.sin(t * 9)) / SR; return f(ph % 1 < 0.12 ? 1 : -0.1, 620 + up * 320 * t) * env(t, 0.05, 0.2, len); }), 0.5); };
const beatOf = () => norm(make(0.5, (t) => { const u = t < 0.19 ? t : t - 0.19; return Math.sin(TAU * (48 * u + 0.8 * (1 - Math.exp(-u / 0.02)))) * Math.exp(-u / 0.06) * (t < 0.19 ? 1 : 0.7); }), 0.8);
const clink = (p: number) => norm(make(0.5, (t) => (Math.sin(TAU * 2350 * p * t) + 0.6 * Math.sin(TAU * 3910 * p * t) + 0.3 * Math.sin(TAU * 5720 * p * t)) * Math.exp(-t / 0.09)), 0.35);
const wind = (len: number, seed: number) => { const n = noiseOf(seed), f = bp(2.4); return norm(make(len, (t) => f(n(), 420 + 160 * Math.sin(t * 1.7) + 60 * Math.sin(t * 4.1)) * env(t, 0.5, 0.6, len)), 0.4); };
const shout = () => { let ph = 0; const f = bp(1.6), g = bp(2.5); return norm(make(1.4, (t) => { ph += (190 - 30 * t) / SR; const x = (ph % 1) * 2 - 1; return (f(x, 640) + 0.6 * g(x, 1150)) * Math.exp(-(t % 0.35) / 0.12) * Math.exp(-t / 0.5); }), 0.35); };

// ---- this video's music ----
const bass = (m: number) => { const f = hz(m), l = lp1(900), n = noiseOf(30); return norm(make(0.6, (t) => (l(Math.sin(TAU * f * t) + 0.5 * Math.sin(TAU * 2 * f * t) * Math.exp(-t / 0.1) + 0.25 * Math.sin(TAU * 3 * f * t) * Math.exp(-t / 0.05)) + 0.15 * l(n()) * Math.exp(-t / 0.01)) * Math.min(1, t / 0.004) * Math.exp(-t / 0.2)), 0.7); };
const vibe = (m: number, len = 1.1) => { const f = hz(m); return norm(make(len, (t) => (Math.sin(TAU * f * t) + 0.3 * Math.sin(TAU * 4 * f * t) * Math.exp(-t / 0.08)) * (0.75 + 0.25 * Math.sin(TAU * 5.2 * t)) * Math.min(1, t / 0.003) * Math.exp(-t / (len * 0.36))), 0.5); };
const shaker = () => { const n = noiseOf(31), h = hp1(5200); return norm(make(0.09, (t) => h(n()) * Math.sin(Math.PI * t / 0.09) ** 2), 0.4); };
const tom = (m: number) => { const n = noiseOf(32), l = lp1(700); return norm(make(0.5, (t) => Math.sin(TAU * hz(m) * (t + 0.02 * (1 - Math.exp(-t / 0.03)))) * Math.exp(-t / 0.15) + 0.4 * l(n()) * Math.exp(-t / 0.02)), 0.7); };
const accordion = (m: number, len: number) => { let a = 0, b = 0; const l = lp1(1500); return norm(make(len, (t) => { a += hz(m) / SR; b += (hz(m) * 1.008) / SR; return l(((a % 1) < 0.35 ? 1 : -0.5) + ((b % 1) < 0.35 ? 1 : -0.5)) * (0.85 + 0.15 * Math.sin(TAU * 3 * t)) * env(t, 0.12, 0.3, len); }), 0.45); };
const bow = (m: number, len: number) => { let a = 0; const l = lp1(520); return norm(make(len, (t) => { a += (hz(m) * (1 + 0.004 * Math.sin(TAU * 4.4 * t))) / SR; return l((a % 1) * 2 - 1) * env(t, 0.5, 0.7, len); }), 0.5); };
const banjo = (m: number) => { const s = pluck(m, 0.2, 1), n = noiseOf(33); for (let i = 0; i < 240; i++) s[i] += 0.2 * n() * (1 - i / 240); return s; };
const clap = () => { const n = noiseOf(34), f = bp(1.3); return norm(make(0.16, (t) => f(n(), 1500) * (Math.exp(-(t % 0.011) / 0.004) * (t < 0.033 ? 1 : 0) + (t >= 0.033 ? Math.exp(-(t - 0.033) / 0.04) : 0))), 0.5); };
const STEPS = [[31, 38, 34, 38], [36, 43, 39, 43], [29, 36, 33, 36], [38, 33, 36, 30]], VIBES = [[70, 74, 79], [72, 75, 79], [69, 72, 77], [69, 74, 78]];
const JOYB = [31, 36, 38, 31], JOY = [[67, 71, 74], [67, 72, 76], [66, 69, 74], [67, 71, 74]];

function music(tr: [Buf, Buf], seconds: number, mute: (t: number) => boolean) {
  const cache = new Map<string, Buf>(), c = (k: string, mk: () => Buf) => { let x = cache.get(k); if (!x) { x = mk(); cache.set(k, x); } return x; };
  const put = (b: Buf, t: number, v: number, pan = 0) => { if (!mute(t)) place(tr, b, t, v, pan); };
  const stroll = (t0: number, t1: number, v = 1) => { const Q = 60 / 112; for (let i = 0, t = t0; t < t1; i++, t = t0 + i * Q) { const bar = Math.floor(i / 4) % 4, m = STEPS[bar][i % 4]; put(c(`b${m}`, () => bass(m)), t, 0.3 * v); if (i % 2) VIBES[bar].forEach((x, k) => put(c(`v${x}`, () => vibe(x)), t + 0.012 * k, 0.07 * v, 0.3 - 0.3 * k)); for (const d of [0, 0.62]) put(c("sh", shaker), t + d * Q, (d ? 0.05 : 0.08) * v, -0.35); } };
  const march = (t0: number, t1: number, up: (t: number) => number, v = 1) => { const Q = 60 / 104; for (let i = 0, t = t0; t < t1; i++, t = t0 + i * Q) { const m = i % 4 === 0 ? 31 : i % 4 === 2 ? 34 : 38; put(c(`t${m}`, () => tom(m)), t, 0.3 * v, i % 2 ? 0.25 : -0.25); if (i % 4 === 3) put(c("t41", () => tom(41)), t + Q / 2, 0.2 * v, 0.3); if (i % 4 === 0) for (const d of [0, 7, 10]) { const x = 43 + d + up(t); put(c(`a${x}`, () => accordion(x, Q * 4)), t, 0.09 * v, d ? 0.2 : -0.2); } } };
  const home = (t0: number, t1: number, v = 1) => { const E = 60 / 120 / 2; for (let i = 0, t = t0; t < t1; i++, t = t0 + i * E) { const bar = Math.floor(i / 8) % 4, ch = JOY[bar]; put(c(`j${ch[[0, 2, 1, 2, 0, 1, 2, 1][i % 8]]}`, () => banjo(ch[[0, 2, 1, 2, 0, 1, 2, 1][i % 8]])), t, 0.15 * v, 0.25); if (i % 4 === 0) { const m = JOYB[bar] + (i % 8 ? 7 : 0); put(c(`b${m}`, () => bass(m)), t, 0.3 * v); } if (i % 4 === 2) put(c("cl", clap), t, 0.12 * v, -0.2); } };
  stroll(0, T.diam - 0.05); put(bow(31, T.berhenti - T.diam), T.diam, 0.2); put(bow(30, T.terus0 - T.satu1 + 0.3), T.satu1, 0.18);
  march(T.terus0, T.baru - 0.1, (t) => (t < T.hotel ? 0 : t < T.bank ? 1 : t < T.satu2 ? 3 : 5));
  put(bow(38, T.patokan - T.baru), T.baru, 0.14); [67, 70, 74, 79].forEach((m, k) => put(c(`v${m}`, () => vibe(m)), T.sejauh + k * 0.42, 0.14)); put(vibe(74, 1.8), T.patokan, 0.18); put(vibe(79, 1.8), T.patokan + 0.4, 0.16);
  march(T.aku, T.kaki - 0.5, (t) => (t < T.menara ? 5 : t < T.di ? 6 : t < T.lampunya ? 3 : 7), 0.85);
  home(T.terus1, T.pagi, 1); home(T.pagi, T.besok - 0.3, 0.7);
  [62, 65, 70, 69, 67, 62].forEach((m, k) => put(c(`v${m}`, () => vibe(m)), T.besok + 0.4 + k * 1.05, 0.2)); put(bow(31, 3.6), T.yang, 0.12); stroll(T.gantian, seconds, 0.8);
}

const MUSIC_RMS = 0.032, FX_PEAK = 0.42;                                                  // the loudest step: 0.42 keeps the encode under -1 dBTP (DESIGN-blocky.md 14 j, l)
/** the video's own sound: [left, right] at 48 kHz (render.mjs mixes it under the voice, B147) */
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const tr = track(seconds), mus = track(seconds), h0 = T.kaki - 0.5;
  music(mus, seconds, (t) => t > h0 && t < T.terus1 - 0.05);
  const at = (b: Buf, t: number, v: number, pan = 0) => place(tr, b, t, v, pan), steps = [0, 1, 2, 3].map((k) => stomp(40 + k)), walk = (t0: number, t1: number, gap: number, v: number, pan = 0) => { for (let i = 0, t = t0; t < t1; i++, t = t0 + i * gap) at(steps[i % 4], t, v, pan * (i % 2 ? 1 : -1)); };
  shots.forEach((s, i) => { if (i && !(s.from > h0 - 0.2 && s.from < T.kaki)) at(swish(100 + i), s.from - 0.06, 0.06, i % 2 ? 0.4 : -0.4); });
  // the night walk, the morning, the pond, the squeeze, the shears
  walk(0.1, T.tiap - 0.4, 0.86, 0.3, 0.4); at(groan(2.2, 1), 0.4, 0.1, -0.3); at(groan(1.8, 2), 3.2, 0.07, 0.4);
  for (let k = 0; k < 9; k++) at(shoe(50 + k), T.tiap - 0.2 + k * 0.29, 0.1, (k % 3 - 1) * 0.4); at(paper(0.7, 60), T.nyari - 0.2, 0.12, 0.3);
  [1, 1.12, 0.92].forEach((p, k) => at(duck(p), T.kemarin + 0.25 + k * 0.27, 0.13, 0.4)); at(duck(1.1), T.kemarin + 2.0, 0.12, -0.3);
  walk(T.hari, T.nyempil, 0.45, 0.24); at(rub(), T.nyempil - 0.3, 0.24); at(steps[0], T.cukur + 0.28, 0.45); at(settle(61), T.cukur + 0.3, 0.2); at(razor(0.9), T.nasabah - 0.05, 0.13, -0.3);
  // the school, the map, the lamp post, the class, the wall
  at(wind(T.bang - T.kuburan, 62), T.kuburan - 0.1, 0.12); for (let k = 0; k < 4; k++) at(shoe(63 + k), T.belakang - 0.15 + k * 0.13, 0.15, -0.2);
  at(paper(1.8, 67), T.bang + 0.2, 0.18); for (let k = 0; k < 3; k++) at(clink(0.32), T.katanya + 0.35 + k * 0.45, 0.1, -0.2);
  [1, 1.2, 0.88, 1.35].forEach((p, k) => at(giggle(p), T.tapi0 + 0.5 + k * 0.33, 0.13, (k % 2 ? 1 : -1) * 0.4)); at(giggle(1.1), T.rumahmu + 0.9, 0.14, 0.3); for (let k = 0; k < 4; k++) at(heave(k), T.satu0 + 0.15 + k * 0.45, 0.17, -0.4);
  // the ban, the switch, the knock, the ear on the wall
  for (let k = 0; k < 7; k++) at(squeak(k % 2 ? 1 : -0.35), T.ibu + 0.25 + k * 0.39, 0.07, 0.25); walk(T.ibu, T.siapa, 1.35, 0.1, 0.5);
  at(cetek(), T.itu, 0.6); at(cetek(0.7), T.itu + 0.02, 0.2); for (let k = 0; k < 4; k++) at(clink(0.12), T.siapa + 0.25 + k * 0.17, 0.2, -0.2);
  // every footstep stops, one after another
  walk(T.luar - 0.1, T.berhenti + 0.1, 0.4, 0.3, 0.5); Object.values(FROZEN).forEach((d, k) => { at(steps[k], T.berhenti + 0.1 + d, 0.5, (k % 2 ? 1 : -1) * 0.4); at(settle(70 + k), T.berhenti + 0.14 + d, 0.22, (k % 2 ? 1 : -1) * 0.3); }); at(creak(0.9, 0.2), T.satu1 + 0.3, 0.16, -0.4); at(creak(0.8, -0.2), T.satu1 + 1.2, 0.14, 0.4);
  // the march, the sleepers, what he understands
  walk(T.terus0, T.hotel, 0.7, 0.32, 0.2); walk(T.hotel, T.bank, 0.44, 0.34, 0.4); walk(T.bank, T.semua, 0.3, 0.32, 0.5); at(breath(80), T.semua + 0.15, 0.24, -0.25); at(breath(81), T.semua + 1.1, 0.2, 0.25); walk(T.semua + 0.2, T.baru, 0.62, 0.1);
  walk(T.sejauh, T.patokan, 0.33, 0.12, 0.6); for (let k = 0; k < 5; k++) at(shoe(82 + k), T.aku - 0.1 + k * 0.23, 0.2); at(cetek(), T.cetek1, 0.6); at(cetek(), T.cetek2, 0.6); at(cetek(1.1), T.cetek3 + 0.02, 0.6); at(fizz(), T.bohlam, 0.4);
  walk(T.menara, T.di - 0.2, 0.42, 0.36, 0.3); at(gravel(1.2), T.menara + 1.0, 0.14, 0.4);
  // the sleeping rider, the key, the light, the shout
  at(breath(87), T.di + 0.1, 0.32, -0.2); at(breath(88), T.di + 1.6, 0.28, -0.2); at(starter(), T.kunci, 0.32); at(putter(T.woiEnd - T.kunci - 0.3), T.kunci + 0.45, 0.16); at(ray(h0 - T.lampunya), T.lampunya, 0.2); at(shout(), T.woiEnd - 0.2, 0.1, 0.4);
  // one foot over the drop: gravel and a heartbeat; the tank looks back; the city turns and runs
  at(gravel(2.4), T.kaki, 0.4, 0.3); for (let t = T.kaki + 0.1; t < T.terus1 - 0.3; t += 0.82) at(beatOf(), t, 0.4); at(creak(0.7, 0.5), T.dia, 0.24); at(creak(1.0, 1), T.nengok - 0.05, 0.34, 0.2);
  for (let k = 0; k < 7; k++) at(steps[k % 4], TURN0 + 0.1 + k * 0.15, 0.36, (k % 2 ? 1 : -1) * 0.5); at(groan(1.4, 3), TURN0, 0.2); walk(T.lari - 0.3, T.pagi - 0.2, 0.17, 0.4, 0.6); at(settle(89), T.pagi - 0.15, 0.26);
  // the bulbs, the cold morning, the note, the house's own walk
  for (let k = 0; k < 12; k++) at(clink(0.85 + 0.07 * ((k * 5) % 7)), T.tiga - 0.2 + k * 0.19, 0.1, ((k % 5) - 2) * 0.25); at(clink(1), T.nggak2 + 0.7, 0.16);
  at(wind(T.gantian - T.besok, 90), T.besok, 0.16); at(paper(1.3, 91), T.kertas, 0.13, 0.2); walk(T.gantian + 0.05, LOOP_AT + 0.6, 0.42, 0.34, 0.2);
  // levels against the voice: the music about 13 dB under it, the effects' loudest hit at FX_PEAK
  const rms = (a: Buf) => { let q = 0, n = 0; for (const v of a) if (v) { q += v * v; n++; } return Math.sqrt(q / (n || 1)) || 1; };
  let pk = 0; for (const ch of tr) for (const v of ch) pk = Math.max(pk, Math.abs(v));
  const gm = MUSIC_RMS / rms(mus[0]), gf = FX_PEAK / (pk || 1);
  // the held breath (B71): the whole own track fades out over 60 ms before h0 and stays silent until "Satu kaki"
  const fade = 0.06, gate = (t: number) => (t < h0 - fade || t >= T.kaki - 0.01 ? 1 : t < h0 ? (h0 - t) / fade : 0);
  for (let ch = 0; ch < 2; ch++) for (let i = 0; i < tr[ch].length; i++) tr[ch][i] = (tr[ch][i] * gf + mus[ch][i] * gm) * gate(i / SR);
  return tr;
}
