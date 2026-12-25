/* The sound of "Di kota ini, lampu merah menghentikan semuanya" (B147: Blok Town's own sound, nothing from the catalogue): every effect and the music are synthesised here with
   src/blocky/synth.ts and placed on the voice's words (through cast.ts, B111). The music is part of the rule: the city's tune runs on green and stops dead on red.
   KOTA (green): 126 bpm in D major, a marimba that ticks like traffic, a rubber bass, a wood block and a soft kick. BEKU (red): only a glass harmonica pad and a slow music-box
   note, so a stopped city sounds stopped. RONDA (his round): the same tune on tiptoe, pizzicato and finger snaps at 96 bpm. MOGOK (the strike): a lazy ska upstroke with a
   kazoo, that gets slower with every hour. SEPI (from "Aku lari"): a single felt piano. The hush: 0.5 s before "Klik" the whole own track is silent (B71). HIDUP (from
   "Ternyata"): KOTA comes back, an octave richer. UNGU: the city dances to KOTA with a disco bass, and its last bar leads into frame 0.
   The effects, new names for this video: the stop (a tape halt), a car's idle, a wing's rubbery boing, a tap on frozen water, balls popped up and hung, a prayer's mumble, a scold's wah-wah,
   a sack's rustle, the nail's ting, a caught plate, lace zips, a munch, a cap's pat, the walker's button, a puff of breath, steps, the toe's drag, the relay's klik, the purple blip. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { bp, env, hp1, hz, lp1, make, noiseOf, norm, place, pluck, SR, TAU, track, type Buf } from "../../src/blocky/synth.ts";
import { BEAT, GREEN, HIDUP, HIT, ORANG_AT, RED, shots, T, UNGU } from "./cast.ts";

/** no catalogue effects: the whole sound is `own` (B147) */
export function sfx(_story: StoryT): SfxEvent[] { return []; }

// ---- this video's effects ----
const flick = (seed: number) => { const n = noiseOf(seed), f = bp(1.1); return norm(make(0.15, (t) => f(n(), 2400 + 2600 * (t / 0.15)) * Math.sin(Math.PI * t / 0.15) ** 1.6), 0.5); };
const halt = () => { let ph = 0; const l = lp1(1500), n = noiseOf(201); return norm(make(0.75, (t) => { const k = Math.max(0, 1 - t / 0.62) ** 1.5; ph += (30 + 330 * k) / SR; return (l((ph % 1) * 2 - 1) + 0.5 * l(n()) * k) * env(t, 0.01, 0.15, 0.75); }), 0.6); };
const spin = () => { let ph = 0; const l = lp1(1700); return norm(make(0.6, (t) => { ph += (40 + 340 * (t / 0.6) ** 1.7) / SR; return l((ph % 1) * 2 - 1) * env(t, 0.05, 0.12, 0.6); }), 0.5); };
const idle = (len: number) => { const n = noiseOf(202), l = lp1(260); return norm(make(len, (t) => l(n() * 0.8 + Math.sign(Math.sin(TAU * 27 * t))) * (0.8 + 0.2 * Math.sin(t * 3)) * env(t, 0.25, 0.02, len)), 0.4); };
const toot = (p: number) => { const l = lp1(2200); return norm(make(0.22, (t) => l(Math.sign(Math.sin(TAU * 392 * p * t)) + Math.sign(Math.sin(TAU * 494 * p * t))) * env(t, 0.01, 0.05, 0.22)), 0.35); };
const boing = () => { let ph = 0; return norm(make(0.7, (t) => { ph += (190 + 60 * Math.sin(TAU * 12 * t) * Math.exp(-t / 0.2)) / SR; return Math.sin(TAU * ph + 1.4 * Math.sin(TAU * ph * 2)) * Math.exp(-t / 0.18); }), 0.5); };
const icicle = (p: number) => norm(make(0.6, (t) => (Math.sin(TAU * 1650 * p * t) + 0.55 * Math.sin(TAU * 2710 * p * t) + 0.3 * Math.sin(TAU * 4630 * p * t)) * Math.exp(-t / 0.11) * Math.min(1, t / 0.001)), 0.4);
const drip = () => { const n = noiseOf(203), f = bp(1.4); return norm(make(1.0, (t) => f(n(), 1900 + 500 * Math.sin(t * 21)) * env(t, 0.05, 0.02, 1.0)), 0.3); };
const hup = (p: number) => { let ph = 0; return norm(make(0.13, (t) => { ph += p * (320 + 2600 * t) / SR; return Math.sin(TAU * ph) * env(t, 0.005, 0.05, 0.13); }), 0.4); };
const mumble = (len: number, p: number, seed: number) => { let ph = 0; const f = bp(2.4), g = bp(3); return norm(make(len, (t) => { const s = Math.floor(t * 7.5 + seed); ph += (p * (1 + 0.09 * Math.sin(s * 2.3))) / SR; const x = (ph % 1) * 2 - 1; return (f(x, 420 + 230 * ((s * 7) % 3)) + 0.5 * g(x, 1300 + 260 * ((s * 5) % 3))) * (0.35 + 0.65 * Math.abs(Math.sin(Math.PI * t * 7.5))) * env(t, 0.08, 0.15, len); }), 0.35); };
const wah = (len: number) => { let ph = 0; const f = bp(3); return norm(make(len, (t) => { const k = (t * 5.2) % 1; ph += (300 + 70 * Math.sin(Math.floor(t * 5.2) * 1.9)) / SR; return f((ph % 1) * 2 - 1, 500 + 1500 * Math.sin(Math.PI * k)) * Math.sin(Math.PI * Math.min(1, k * 1.25)) * env(t, 0.02, 0.03, len); }), 0.4); };
const rustle = () => { const n = noiseOf(204), h = hp1(1800); return norm(make(0.5, (t) => h(n()) * Math.abs(Math.sin(TAU * 4 * t)) * env(t, 0.03, 0.15, 0.5)), 0.35); };
const ting = (p: number) => norm(make(0.8, (t) => (Math.sin(TAU * 2950 * p * t) + 0.5 * Math.sin(TAU * 4420 * p * t)) * Math.exp(-t / 0.16) + 0.4 * Math.sin(TAU * 6100 * p * t) * Math.exp(-t / 0.04)), 0.35);
const chink = () => { const n = noiseOf(205), h = hp1(2500); return norm(make(0.35, (t) => (Math.sin(TAU * 1180 * t) + 0.7 * Math.sin(TAU * 2070 * t) + 0.4 * h(n()) * Math.exp(-t / 0.006)) * Math.exp(-t / 0.05)), 0.5); };
const zip = (p: number) => { const n = noiseOf(206), f = bp(3); return norm(make(0.2, (t) => f(n(), p * (900 + 5200 * (t / 0.2))) * env(t, 0.02, 0.05, 0.2)), 0.45); };
const pad = (seed: number) => { const n = noiseOf(seed), l = lp1(1000); return norm(make(0.08, (t) => (l(n()) + 0.5 * Math.sin(TAU * 140 * t)) * Math.exp(-t / 0.014)), 0.45); };
const munch = (seed: number) => { const n = noiseOf(seed), f = bp(1.8); return norm(make(0.16, (t) => f(n(), 760 + 380 * Math.sin(TAU * 13 * t)) * (0.5 + 0.5 * Math.sin(TAU * 38 * t)) * env(t, 0.01, 0.07, 0.16)), 0.45); };
const button = () => { const n = noiseOf(207), f = bp(3); return norm(make(0.12, (t) => (f(n(), 1700) + 0.7 * Math.sin(TAU * 310 * t)) * Math.exp(-t / 0.012) + (t > 0.05 ? 0.5 * Math.sin(TAU * 880 * t) * Math.exp(-(t - 0.05) / 0.02) : 0)), 0.55); };
const puff = () => { const n = noiseOf(208), f = bp(0.9); return norm(make(0.55, (t) => f(n(), 900 + 700 * Math.sin(Math.PI * t / 0.55)) * Math.sin(Math.PI * t / 0.55) ** 0.8), 0.45); };
const drag = () => { const n = noiseOf(209), f = bp(1.6); return norm(make(0.9, (t) => f(n(), 520 + 200 * t) * (0.6 + 0.4 * Math.sin(TAU * 17 * t)) * env(t, 0.1, 0.25, 0.9)), 0.45); };
const relay = () => { const n = noiseOf(210), f = bp(2.5); return norm(make(0.6, (t) => f(n(), 2100) * Math.exp(-t / 0.006) * 1.6 + Math.sin(TAU * 235 * t) * Math.exp(-t / 0.045) + (t > 0.07 ? 0.5 * f(n(), 1300) * Math.exp(-(t - 0.07) / 0.008) : 0)), 0.8); };
const bloop = () => { let ph = 0; return norm(make(0.9, (t) => { ph += (260 + 420 * Math.floor(t * 9) / 8 * (1 + 0.02 * Math.sin(TAU * 7 * t))) / SR; return (Math.sin(TAU * ph) + 0.3 * Math.sin(TAU * 3 * ph)) * env(t, 0.01, 0.35, 0.9); }), 0.5); };
const crowd = (len: number) => { const n = noiseOf(211), f = bp(0.9), g = bp(1.4); return norm(make(len, (t) => (f(n(), 700) + 0.6 * g(n(), 1500 + 300 * Math.sin(t * 5))) * (0.75 + 0.25 * Math.sin(t * 11)) * env(t, 0.3, 0.5, len)), 0.35); };

// ---- this video's music ----
const marimba = (m: number) => { const f = hz(m); return norm(make(0.5, (t) => (Math.sin(TAU * f * t) * Math.exp(-t / 0.13) + 0.35 * Math.sin(TAU * 3.93 * f * t) * Math.exp(-t / 0.03) + 0.1 * Math.sin(TAU * 9.2 * f * t) * Math.exp(-t / 0.01)) * Math.min(1, t / 0.002)), 0.5); };
const rubber = (m: number, len = 0.3) => { let a = 0; return norm(make(len, (t) => { a += (hz(m) * (1 + 0.5 * Math.exp(-t / 0.012))) / SR; return Math.tanh(1.8 * Math.sin(TAU * a)) * env(t, 0.004, 0.08, len); }), 0.6); };
const kick = () => norm(make(0.22, (t) => Math.sin(TAU * (50 * t + 2.2 * (1 - Math.exp(-t / 0.018)))) * Math.exp(-t / 0.075)), 0.8);
const block = (p: number) => norm(make(0.09, (t) => Math.sin(TAU * 1040 * p * t) * Math.exp(-t / 0.014)), 0.4);
const snap = () => { const n = noiseOf(212), f = bp(3.2); return norm(make(0.12, (t) => f(n(), 2300) * Math.exp(-t / 0.018)), 0.45); };
const glassPad = (m: number, len: number) => { const f = hz(m); return norm(make(len, (t) => (Math.sin(TAU * f * t) + 0.35 * Math.sin(TAU * 2.003 * f * t) + 0.12 * Math.sin(TAU * 3.01 * f * t)) * (0.85 + 0.15 * Math.sin(TAU * 0.7 * t)) * env(t, 0.35, 0.5, len)), 0.4); };
const box = (m: number) => { const f = hz(m); return norm(make(1.4, (t) => (Math.sin(TAU * f * t) + 0.4 * Math.sin(TAU * 5.4 * f * t) * Math.exp(-t / 0.05)) * Math.min(1, t / 0.002) * Math.exp(-t / 0.35)), 0.4); };
const kazoo = (m: number, len: number) => { let a = 0; const f = bp(1.4); return norm(make(len, (t) => { a += (hz(m) * (1 + 0.012 * Math.sin(TAU * 5.5 * t))) / SR; return f(Math.sign(Math.sin(TAU * a)) + 0.6 * ((a % 1) * 2 - 1), 1100) * env(t, 0.03, 0.08, len); }), 0.4); };
const felt = (m: number) => { const f = hz(m), l = lp1(1300); return norm(make(2.2, (t) => l(Math.sin(TAU * f * t) + 0.5 * Math.sin(TAU * 2 * f * t) * Math.exp(-t / 0.3) + 0.2 * Math.sin(TAU * 3 * f * t) * Math.exp(-t / 0.12)) * Math.min(1, t / 0.008) * Math.exp(-t / 0.7)), 0.5); };
const RIFF = [[74, 78, 81, 78, 83, 81, 78, 76], [71, 74, 78, 74, 81, 78, 74, 73], [79, 78, 76, 74, 71, 74, 76, 78], [76, 73, 69, 73, 76, 79, 78, 76]], ROOT = [38, 35, 31, 33];

function music(tr: [Buf, Buf], seconds: number) {
  const cache = new Map<string, Buf>(), c = (k: string, mk: () => Buf) => { let x = cache.get(k); if (!x) { x = mk(); cache.set(k, x); } return x; };
  const put = (b: Buf, t: number, v: number, pan = 0) => { if (t >= 0 && t < seconds) place(tr, b, t, v, pan); };
  const kota = (t0: number, t1: number, v = 1, rich = false, first = 0) => { const E = BEAT / 2; for (let i = first, t = t0; t < t1; i++, t = t0 + (i - first) * E) { const bar = Math.floor(i / 8) % 4, m = RIFF[bar][i % 8], b = ROOT[bar] + (rich && i % 2 ? 12 : i % 8 === 6 ? 7 : 0); put(c(`m${m}`, () => marimba(m)), t, 0.17 * v, i % 2 ? 0.25 : -0.1); if (rich) put(c(`m${m + 12}`, () => marimba(m + 12)), t, 0.06 * v, -0.4); if (rich || i % 4 === 0 || i % 8 === 3 || i % 8 === 6) put(c(`r${b}`, () => rubber(b)), t, 0.2 * v); if (i % 4 === 0) put(c("k", kick), t, 0.26 * v); if (i % 4 === 2) put(c("s", snap), t, 0.12 * v, 0.2); if (i % 2) put(c("w", () => block(1)), t, 0.05 * v, -0.35); } };
  const beku = (t0: number, t1: number, v = 1) => { for (let i = 0, t = t0; t < t1 - 0.4; i++, t += 2.4) { [62, 69, [74, 73, 71, 76][i % 4]].forEach((m, k) => put(glassPad(m, Math.min(2.9, t1 - t)), t, 0.1 * v, (k - 1) * 0.4)); [0.5, 1.7].forEach((d, k) => { const m = [86, 81, 85, 78, 83, 88][(i * 2 + k) % 6]; if (t + d < t1) put(c(`x${m}`, () => box(m)), t + d, 0.08 * v, k ? 0.35 : -0.35); }); } };
  const ronda = (t0: number, t1: number, v = 1) => { const E = 60 / 96 / 2; for (let i = 0, t = t0; t < t1; i++, t = t0 + i * E) { const bar = Math.floor(i / 8) % 4, m = RIFF[bar][i % 8] - 12; if (i % 4 !== 3) put(c(`p${m}`, () => pluck(m, 0.4, 0.5)), t, 0.2 * v, i % 2 ? 0.3 : -0.2); if (i % 4 === 0) put(c(`r${ROOT[bar]}`, () => rubber(ROOT[bar])), t, 0.18 * v); if (i % 4 === 2) put(c("s", snap), t, 0.13 * v, 0.25); } };
  const mogok = (t0: number, t1: number, v = 1) => { let t = t0, i = 0; while (t < t1) { const E = (60 / 104 / 2) * (1 + 0.55 * Math.max(0, (t - T.satujam) / 4)), bar = Math.floor(i / 8) % 2; if (i % 2) [62, 66, 69].forEach((m) => put(c(`u${m - bar * 2}`, () => pluck(m - bar * 2, 0.3, 0.7)), t, 0.09 * v, 0.3)); else put(c(`r${[38, 45][(i / 2) % 2] - bar * 2}`, () => rubber([38, 45][(i / 2) % 2] - bar * 2)), t, 0.2 * v); if (i % 8 === 0 || i % 8 === 3 || i % 8 === 5) { const m = [69, 71, 74, 73, 71, 66][(i + bar) % 6]; put(c(`z${m}`, () => kazoo(m, 0.32)), t, 0.08 * v, -0.2); } t += E; i++; } };
  kota(0, RED[0] - 0.05); beku(T.merah + 0.7, ORANG_AT - 0.1); kota(ORANG_AT, RED[1] - 0.05, 0.85, false, 16); beku(T.maling, T.dari - 0.1, 0.9);
  ronda(T.dari, T.kalau - 0.15); beku(T.kalau, GREEN[0] - 0.15, 0.8); kota(GREEN[0], T.tapi - 0.1); [62, 65, 69, 68, 62, 65].forEach((m, k) => put(c(`f${m}`, () => felt(m)), T.tapi + k * 0.72, 0.2)); kota(T.jadi, RED[2] - 0.05, 0.75);
  mogok(T.aku2 - 0.1, T.masih - 0.1); beku(T.masih, T.lari - 0.2, 0.8);
  ([[T.lari, 62], [T.lari + 0.85, 69], [T.ibu, 74], [T.tangannya, 73], [T.tangannya + 1, 69], [T.bilang, 71], [T.bu + 0.3, 66], [T.nggak, 62], [T.nggak + 0.9, 57], [T.baru + 0.4, 74], [T.baru + 1.5, 69], [T.sepi, 66], [T.sepi + 0.8, 61], [T.aku3, 62], [T.aku3 + 0.9, 66], [T.paku2, 69], [T.topi2, 71], [T.cilok2, 74], [T.tahu, 78], [T.terus, 74], [T.kayak, 69], [T.masih2, 66], [T.nunduk + 0.2, 64]] as [number, number][]).forEach(([t, m]) => { put(c(`f${m}`, () => felt(m)), t, 0.24); put(c(`f${m - 12}`, () => felt(m - 12)), t + 0.02, 0.12); });
  put(glassPad(57, 3.4), T.sepi - 0.3, 0.07); put(glassPad(56, T.klik - 0.55 - T.jempol), T.jempol, 0.12);
  kota(HIDUP, T.besok - 0.1, 0.9, true); kota(T.besok, UNGU - 0.12, 0.8); 
  // the purple dance; its bar runs on over the join into frame 0
  const E = BEAT / 2, n = Math.round((seconds - UNGU) / E); kota(seconds - n * E, seconds, 1.15, true, 32 - n);
}

const MUSIC_RMS = 0.032, FX_PEAK = 0.4;                                                   // the loudest hit: under -1 dBTP in the encode (DESIGN-blocky.md 14 j, l)
/** the video's own sound: [left, right] at 48 kHz (render.mjs mixes it under the voice, B147) */
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const tr = track(seconds), mus = track(seconds), h0 = T.klik - 0.52; music(mus, seconds);
  const at = (b: Buf, t: number, v: number, pan = 0) => { if (t >= 0) place(tr, b, t, v, pan); }, pads = [0, 1, 2, 3].map((k) => pad(220 + k)), steps = (t0: number, t1: number, gap: number, v: number, pan = 0) => { for (let i = 0, t = t0; t < t1; i++, t = t0 + i * gap) at(pads[i % 4], t, v, pan * (i % 2 ? 1 : -1)); };
  shots.forEach((s, i) => { if (i && !(s.from > T.tarik && s.from < HIDUP)) at(flick(300 + i), s.from - 0.05, 0.05, i % 2 ? 0.4 : -0.4); });
  // every red stops the city, every green starts it
  const run = (a: number, b: number, v = 1) => { at(idle(b - a), a, 0.12 * v, -0.2); at(crowd(b - a), a, 0.07 * v, 0.2); };
  run(0, RED[0]); at(toot(1), 0.55, 0.09, 0.5); at(halt(), RED[0] - 0.05, 0.5); steps(T.cuma, T.bukan, 0.36, 0.2, 0.2);
  at(boing(), HIT.poke, 0.4, 0.2); at(icicle(1), HIT.tap, 0.34); at(icicle(1.12), HIT.tap + 0.85, 0.26, 0.2); [0, 0.2, 0.4, 0.6].forEach((d, k) => at(hup(1 + 0.18 * k), T.abang + 0.7 + d, 0.17, -0.2)); [0, 1, 2].forEach((k) => at(icicle(1.5 + 0.2 * k), T.ciloknya + 0.25 + k * 0.22, 0.1, 0.3));
  run(ORANG_AT, RED[1]); at(toot(1.12), T.orang + 0.75, 0.09, -0.5); [0, 1, 2].forEach((k) => at(mumble(1.9, 210 + 60 * k, 3 * k), T.yang1 + 0.1 + 0.05 * k, 0.08, (k - 1) * 0.5)); at(wah(RED[1] - T.yang2), T.yang2, 0.17, 0.25); at(halt(), RED[1] - 0.05, 0.42); at(rustle(), T.maling + 0.2, 0.2); at(hup(0.7), T.manjat + 0.1, 0.14); at(hup(0.6), T.manjat + 0.3, 0.14);
  // the round: feet, the nail, the plate, the laces
  steps(T.dari - 0.05, T.jadi1, 0.34, 0.18, 0.2); steps(T.jadi1 + 0.1, T.wasis, 0.23, 0.2, 0.35); at(ting(1), T.geser + 0.45, 0.3); at(ting(1.33), T.geser + 0.72, 0.16, 0.3); steps(T.ada, T.tangkap, 0.17, 0.2); at(chink(), T.tangkap + 0.12, 0.42); [0, 1, 2, 3, 4].forEach((k) => at(zip(0.8 + 0.12 * k), T.tali + 0.1 + 0.46 * k, 0.22, (k - 2) * 0.2)); steps(T.kalau, T.berdiri, 0.2, 0.2);
  at(spin(), GREEN[0] - 0.05, 0.36); at(icicle(0.8), GREEN[0], 0.14); run(GREEN[0], T.tapi); at(toot(1), GREEN[0] + 0.7, 0.09, -0.5); at(ting(0.9), T.tapi + 0.2, 0.12); at(mumble(1.3, 120, 2), T.nuduh - 0.1, 0.1, 0.4);
  // the strike
  run(T.jadi, RED[2]); at(halt(), RED[2] - 0.05, 0.5); [0, 1, 2, 3, 4].forEach((k) => at(munch(230 + (k % 3)), T.makan + 0.5 + k * 0.22, 0.24)); at(flick(240), T.topi - 0.3, 0.2); at(pads[0], T.topi + 0.3, 0.36); steps(T.joget, T.satujam - 0.1, BEAT, 0.26, 0.4); at(puff(), T.duajam + 0.5, 0.12); HIT.press.forEach((p) => at(button(), p, 0.46, 0.1)); at(puff(), HIT.blow, 0.36); at(puff(), HIT.blow + 0.34, 0.26); at(mumble(0.9, 260, 1), T.bujuk, 0.07);
  steps(T.lari, T.ibu, 0.19, 0.24, 0.3); steps(T.aku3, T.paku2 - 0.1, 0.42, 0.18, 0.3); at(ting(0.84), T.paku2 + 0.75, 0.26); at(pads[1], T.topi2 + 0.95, 0.34); at(hup(0.8), T.tahu - 0.1, 0.2); steps(T.terus - 0.1, T.kayak - 0.4, 0.4, 0.18);
  // one toe, the relay, the green, the held breath of the city, and life
  at(drag(), T.tarik + 0.1, 0.34); at(relay(), T.klik, 0.62); at(icicle(0.8), T.hijau2, 0.2); at(icicle(1.0), T.hijau2 + 0.12, 0.16, 0.3); at(spin(), HIDUP - 0.35, 0.5); run(HIDUP, T.besok); at(drip(), HIDUP, 0.06, 0.5); [1, 1.12, 0.9].forEach((p, k) => at(toot(p), HIDUP + 0.35 + k * 0.4, 0.1, (k - 1) * 0.6)); [0, 1, 2].forEach((k) => at(hup(0.75), T.satukota + 0.3 + k * 0.4, 0.14)); at(ting(1), T.wasis3 + 0.6, 0.18); steps(T.teras2, T.kok, 0.2, 0.2);
  // purple: a stop that is not a stop
  run(T.besok, UNGU); at(halt(), UNGU - 0.08, 0.4); at(bloop(), UNGU, 0.42); at(crowd(seconds - T.satu3), T.satu3, 0.14); steps(UNGU + BEAT, seconds, BEAT, 0.24, 0.5);
  const rms = (a: Buf) => { let q = 0, n = 0; for (const v of a) if (v) { q += v * v; n++; } return Math.sqrt(q / (n || 1)) || 1; };
  let pk = 0; for (const ch of tr) for (const v of ch) pk = Math.max(pk, Math.abs(v));
  const gm = MUSIC_RMS / rms(mus[0]), gf = FX_PEAK / (pk || 1);
  // the held breath (B71): the whole own track fades out over 60 ms before h0 and stays silent until the relay
  const fade = 0.06, gate = (t: number) => (t < h0 - fade || t >= T.klik - 0.01 ? 1 : t < h0 ? (h0 - t) / fade : 0);
  for (let ch = 0; ch < 2; ch++) for (let i = 0; i < tr[ch].length; i++) tr[ch][i] = (tr[ch][i] * gf + mus[ch][i] * gm) * gate(i / SR);
  return tr;
}
