/* The sound of "Di kota ini, bersin cuma boleh sekali setahun" (B147: the channel's own sound, nothing from the catalogue): every effect and the music are synthesised here with
   src/blocky/synth.ts and placed on the voice's words (through cast.ts, B111). The tune lives by air: everything in the band is blown.
   PASAR (the city by day): 112 bpm in G major, an accordion that breathes, a tuba on one and three, a brush. MERICA (the counter): the tuba alone on tiptoe with a muted clarinet.
   HIDUNG (the itch): one trembling whistle over a held reed. AWAN (the ceiling): a low organ that sinks a step with every hour. HARAP (the whole city looks at me): a harp and
   a hum of people. The hush: 0.5 s before "tchi" the whole own track is silent (B71). LEGA (after it): PASAR opens to a full wind band, then a ukulele at the beach, and the last
   bar leads into frame 0. The effects, new names: the breath in, seven sizes of sneeze, tiles that rattle up and rain down, a wall of flame, wet cloth that cracks flat, a folding chair, the peg's snap,
   a peppercorn on a scale, a sniff, one "puh", the ceiling's groan, running soles, a flag of people, the ground that drags, surf, a gull. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { bp, env, hp1, hz, lp1, make, noiseOf, norm, place, pluck, SR, TAU, track, type Buf } from "../../src/blocky/synth.ts";
import { FLY, shots, T, TCHI } from "./cast.ts";

/** no catalogue effects: the whole sound is `own` (B147) */
export function sfx(_story: StoryT): SfxEvent[] { return []; }

// ---- this video's effects ----
const swish = (seed: number) => { const n = noiseOf(seed), f = bp(0.9); return norm(make(0.2, (t) => f(n(), 3600 - 9000 * t) * Math.sin((Math.PI * t) / 0.2) ** 2), 0.5); };
const inhale = (len: number, p: number) => { const n = noiseOf(401), f = bp(2.2), g = bp(4); return norm(make(len, (t) => { const u = t / len; return (f(n(), p * (500 + 1500 * u * u)) + 0.5 * g(n(), p * (1500 + 1800 * u))) * u ** 1.3 * (0.85 + 0.15 * Math.sin(TAU * (9 + 9 * u) * t)) * Math.min(1, (len - t) / 0.03); }), 0.5); };
/** a sneeze: a hard front, a throat of air that falls, a low push under it */
const sneeze = (len: number, p: number, seed: number) => { const n = noiseOf(seed), f = bp(0.8), l = lp1(260), h = hp1(2600); return norm(make(len, (t) => { const d = Math.exp(-t / (len * 0.28)); return (1.2 * f(n(), p * (420 + 2300 * Math.exp(-t / (len * 0.16)))) * d + 0.9 * l(n()) * 2.2 * d + h(n()) * Math.exp(-t / 0.045) + 0.7 * Math.sin(TAU * (48 * t + 3 * (1 - Math.exp(-t / 0.05)))) * Math.exp(-t / 0.16)) * Math.min(1, t / 0.004) * env(t, 0.001, 0.1, len); }), 0.9); };
const clay = (seed: number, p: number) => { const n = noiseOf(seed), f = bp(3); return norm(make(0.14, (t) => (Math.sin(TAU * 910 * p * t) + 0.7 * Math.sin(TAU * 1730 * p * t) + 0.8 * f(n(), 1400 * p)) * Math.exp(-t / 0.018)), 0.4); };
const clatter = (len: number, seed: number, falling: boolean) => { const b = new Float32Array(Math.round(len * SR)), r = noiseOf(seed), ks = Array.from({ length: 9 }, (_, i) => clay(seed + i, 0.7 + 0.09 * i)); for (let i = 0; i < 90 * len; i++) { const u = Math.abs(r()), at = falling ? len * u ** 0.8 : len * u ** 1.4, k = ks[Math.floor(Math.abs(r()) * 9) % 9], v = 0.25 + 0.75 * Math.abs(r()), o = Math.floor(at * SR); for (let j = 0; j < k.length && o + j < b.length; j++) b[o + j] += k[j] * v; } return norm(b, 0.7); };
const flameUp = () => { const n = noiseOf(420), l = lp1(900), f = bp(0.7); return norm(make(1.3, (t) => (l(n()) * 1.6 + 0.6 * f(n(), 500 + 1500 * Math.min(1, t / 0.4))) * (0.75 + 0.25 * Math.sin(TAU * 13 * t + 2 * Math.sin(t * 31))) * env(t, 0.07, 0.8, 1.3)), 0.7); };
const cloth = () => { const n = noiseOf(421), h = hp1(900), l = lp1(2600); return norm(make(0.9, (t) => { const k = (t * 9.5) % 1; return l(h(n())) * Math.exp(-k / 0.16) * Math.exp(-t / 0.5); }), 0.6); };
const chair = (p: number) => { const n = noiseOf(422), f = bp(2.4); return norm(make(0.2, (t) => (f(n(), 700 * p) + 0.6 * Math.sin(TAU * 260 * p * t)) * (Math.exp(-t / 0.018) + (t > 0.08 ? 0.6 * Math.exp(-(t - 0.08) / 0.014) : 0))), 0.5); };
const peg = () => { const n = noiseOf(423), f = bp(3.5); return norm(make(0.16, (t) => (f(n(), 2600) * 1.4 + 0.8 * Math.sin(TAU * 640 * t)) * Math.exp(-t / 0.012) + 0.25 * Math.sin(TAU * 1900 * t) * Math.exp(-t / 0.05)), 0.7); };
const unpeg = () => { let ph = 0; return norm(make(0.35, (t) => { ph += (700 + 900 * Math.exp(-t / 0.03)) / SR; return Math.sin(TAU * ph) * Math.exp(-t / 0.05) + 0.4 * Math.sin(TAU * 1900 * t) * Math.sin(TAU * 34 * t) * Math.exp(-t / 0.09); }), 0.6); };
const grain = () => norm(make(0.5, (t) => (Math.sin(TAU * 3300 * t) + 0.5 * Math.sin(TAU * 5150 * t)) * (Math.exp(-t / 0.03) + (t > 0.13 ? 0.45 * Math.exp(-(t - 0.13) / 0.03) : 0) + (t > 0.21 ? 0.2 * Math.exp(-(t - 0.21) / 0.03) : 0))), 0.3);
const sniff = (p: number) => { const n = noiseOf(424), f = bp(1.8); return norm(make(0.2, (t) => f(n(), p * (1500 + 5200 * t)) * Math.sin((Math.PI * t) / 0.2) ** 0.7), 0.4); };
const itchy = (len: number) => { let ph = 0; return norm(make(len, (t) => { ph += (1500 + 700 * (t / len) + 90 * Math.sin(TAU * 11 * t)) / SR; return Math.sin(TAU * ph) * (0.3 + 0.7 * (t / len)) * env(t, 0.1, 0.05, len); }), 0.2); };
const puh = () => { const n = noiseOf(425), f = bp(1.6); return norm(make(0.17, (t) => f(n(), 1100 - 2500 * t) * Math.exp(-t / 0.035) * Math.min(1, t / 0.004)), 0.6); };
const groan = (len: number, p: number) => { let ph = 0; const l = lp1(300), n = noiseOf(426); return norm(make(len, (t) => { ph += (p * (1 - 0.3 * (t / len)) * (1 + 0.03 * Math.sin(t * 7))) / SR; return (l((ph % 1) * 2 - 1) + 0.7 * l(n())) * env(t, 0.25, 0.4, len); }), 0.6); };
const sole = (seed: number) => { const n = noiseOf(seed), l = lp1(1300); return norm(make(0.09, (t) => (l(n()) + 0.6 * Math.sin(TAU * 118 * t)) * Math.exp(-t / 0.016)), 0.45); };
const flap = (len: number) => { const n = noiseOf(427), l = lp1(1500), h = hp1(200); return norm(make(len, (t) => h(l(n())) * (0.25 + 0.75 * Math.abs(Math.sin(Math.PI * 17 * t)) ** 3) * env(t, 0.1, 0.8, len)), 0.5); };
const storm = (len: number) => { const n = noiseOf(428), f = bp(0.6), l = lp1(170); return norm(make(len, (t) => (f(n(), 520 + 260 * Math.sin(t * 2.3) + 900 * Math.exp(-t / 0.5)) + 1.8 * l(n())) * (0.8 + 0.2 * Math.sin(t * 9)) * env(t, 0.03, len * 0.7, len)), 0.8); };
const scrape = (len: number) => { const n = noiseOf(429), l = lp1(420), f = bp(1.2); return norm(make(len, (t) => (1.8 * l(n()) + 0.6 * f(n(), 300 + 220 * Math.sin((Math.PI * t) / len))) * (0.6 + 0.4 * Math.sin(TAU * 21 * t)) * Math.sin((Math.PI * t) / len) ** 0.7), 0.7); };
const surf = (len: number) => { const n = noiseOf(430), f = bp(0.5), l = lp1(3800); return norm(make(len, (t) => l(f(n(), 900)) * (0.35 + 0.65 * Math.sin((Math.PI * t) / 3.1) ** 2) * env(t, 0.5, 0.2, len)), 0.4); };
const gull = (p: number) => { let ph = 0; const f = bp(2); return norm(make(0.42, (t) => { ph += (p * (1500 - 900 * t + 260 * Math.sin((Math.PI * t) / 0.42))) / SR; return f((ph % 1) * 2 - 1, 2300) * env(t, 0.03, 0.15, 0.42); }), 0.3); };
const oh = (len: number, up: number) => norm([165, 196, 247, 294].map((h, i) => { let ph = 0; const f = bp(2.2), g = bp(3); return make(len, (t) => { ph += (h * (1 + (up * t) / len) * (1 + 0.008 * Math.sin(TAU * (4 + i) * t))) / SR; const x = (ph % 1) * 2 - 1; return (f(x, 520) + 0.4 * g(x, 1000)) * env(t, 0.08, 0.3, len); }); }).reduce((a, b) => { for (let i = 0; i < a.length; i++) a[i] += b[i]; return a; }), 0.4);
const paper = () => { const n = noiseOf(431), h = hp1(2400); return norm(make(1.0, (t) => h(n()) * (0.3 + 0.7 * Math.abs(Math.sin(TAU * 6 * t))) * env(t, 0.03, 0.4, 1.0)), 0.3); };

// ---- this video's music: things that are blown ----
const reed = (m: number, len: number, a = 0.03) => { const f = hz(m), l = lp1(2100); return norm(make(len, (t) => { const s = (d: number) => ((f * d * t) % 1) * 2 - 1; return l(0.6 * s(1) + 0.4 * s(1.006) + 0.25 * Math.sign(Math.sin(TAU * f * 2 * t))) * env(t, a, 0.07, len); }), 0.4); };
const tuba = (m: number) => { const f = hz(m), l = lp1(420); return norm(make(0.42, (t) => l(Math.tanh(2.2 * Math.sin(TAU * f * t)) + 0.4 * Math.sin(TAU * 2 * f * t)) * env(t, 0.025, 0.16, 0.42)), 0.6); };
const clarinet = (m: number, len: number) => { const f = hz(m); let ph = 0; return norm(make(len, (t) => { ph += (f * (1 + 0.004 * Math.sin(TAU * 5 * t))) / SR; return (Math.sin(TAU * ph) + 0.45 * Math.sin(TAU * 3 * ph) + 0.18 * Math.sin(TAU * 5 * ph)) * env(t, 0.02, 0.06, len); }), 0.4); };
const brush = () => { const n = noiseOf(440), f = bp(0.8); return norm(make(0.13, (t) => f(n(), 5200) * Math.sin((Math.PI * t) / 0.13)), 0.3); };
const drum = () => norm(make(0.24, (t) => Math.sin(TAU * (58 * t + 1.6 * (1 - Math.exp(-t / 0.02)))) * Math.exp(-t / 0.08)), 0.7);
const organ = (m: number, len: number) => { const f = hz(m); return norm(make(len, (t) => (Math.sin(TAU * f * t) + 0.5 * Math.sin(TAU * 1.5 * f * t) + 0.3 * Math.sin(TAU * 2.004 * f * t)) * (0.8 + 0.2 * Math.sin(TAU * 3.1 * t)) * env(t, 0.3, 0.4, len)), 0.4); };
const harp = (m: number) => { const f = hz(m); return norm(make(1.5, (t) => (Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * 2 * f * t) * Math.exp(-t / 0.2) + 0.2 * Math.sin(TAU * 3 * f * t) * Math.exp(-t / 0.08)) * Math.min(1, t / 0.003) * Math.exp(-t / 0.42)), 0.45); };
const Q = 60 / 112, TUNE = [[67, 0, 71, 74, 76, 74, 71, 0], [72, 0, 76, 79, 78, 76, 74, 0], [71, 0, 74, 79, 81, 79, 74, 71], [69, 72, 74, 78, 76, 74, 72, 69]], ROOT = [43, 36, 43, 38], CHORD = [[59, 62, 67], [60, 64, 67], [59, 62, 67], [60, 62, 66]];

function music(tr: [Buf, Buf], seconds: number) {
  const cache = new Map<string, Buf>(), c = (k: string, mk: () => Buf) => { let x = cache.get(k); if (!x) { x = mk(); cache.set(k, x); } return x; }, put = (b: Buf, t: number, v: number, pan = 0) => { if (t >= 0 && t < seconds) place(tr, b, t, v, pan); };
  const pasar = (t0: number, t1: number, v = 1, how: "reed" | "band" | "uke" = "reed", first = 0) => { const E = Q / 2; for (let i = first, t = t0; t < t1 - 0.05; i++, t = t0 + (i - first) * E) { const bar = Math.floor(i / 8) % 4, m = TUNE[bar][i % 8]; if (m) { if (how === "uke") put(c(`u${m}`, () => pluck(m, 0.35, 0.35)), t, 0.2 * v, 0.15); else put(c(`a${m}`, () => reed(m, E * 0.92)), t, 0.14 * v, 0.2); if (how === "band") put(c(`c${m + 12}`, () => clarinet(m + 12, E * 0.8)), t, 0.07 * v, -0.35); } if (i % 4 === 0) { const b = ROOT[bar] + (i % 8 ? 7 : 0); put(c(`t${b}`, () => tuba(b)), t, 0.24 * v); if (how !== "uke") put(c("d", drum), t, 0.22 * v); } if (i % 4 === 2) { CHORD[bar].forEach((n, k) => put(c(`h${n}${how}`, () => (how === "uke" ? pluck(n, 0.22, 0.3) : reed(n, 0.15, 0.01))), t + (how === "uke" ? 0.012 * k : 0), 0.06 * v, -0.25)); } if (i % 2) put(c("b", brush), t, 0.1 * v, 0.35); } };
  const hidung = (t0: number, t1: number, v = 1) => { put(reed(55, t1 - t0, 0.3), t0, 0.045 * v, -0.2); for (let i = 0, t = t0 + 0.2; t < t1 - 0.3; i++, t += Q) put(c(`c${[79, 78, 79, 75][i % 4]}s`, () => clarinet([79, 78, 79, 75][i % 4], 0.22)), t, 0.07 * v, 0.25); };
  pasar(0, T.pakrt - 0.1); pasar(T.dia, T.makanya - 0.15, 0.95, "reed", 8);
  [43, 50, 42, 49, 41, 48, 43, 50].forEach((m, k) => { const t = T.makanya + k * Q * 1.0; if (t < T.tiap - 0.1) { put(c(`t${m}`, () => tuba(m)), t, 0.2); if (k % 2) put(clarinet(m + 24, 0.2), t + Q / 2, 0.06, 0.3); } });
  hidung(T.tiap, T.jepit - 0.1); pasar(T.simpan, T.anehnya - 0.1, 0.7, "uke"); hidung(T.anehnya, T.masalah - 0.1);
  // the ceiling: a step down with every hour
  ([[T.masalah, 45, T.dan2], [T.dan2, 43, T.jam9], [T.jam9, 41, T.jam10], [T.jam10, 40, T.jam11], [T.jam11, 38, T.satu + 0.2], [T.satu, 38, T.tapi], [T.tapi, 36, T.rt2]] as [number, number, number][]).forEach(([a, m, b]) => { put(organ(m, b - a + 0.5), a, 0.22); put(organ(m + 15, b - a + 0.4), a + 0.1, 0.07, 0.3); }); for (let t = T.dan2; t < T.tapi; t += Q * 2) put(c("d", drum), t, 0.2);
  [43, 43, 45, 45, 46, 46, 47, 48].forEach((m, k) => { const t = T.rt2 + k * 0.29; if (t < T.puh - 0.25) put(c(`t${m}`, () => tuba(m)), t, 0.2 + 0.01 * k); });
  // the whole city looks at me
  const arp = (t0: number, t1: number, set: number[], v = 1) => { for (let i = 0, t = t0; t < t1; i++, t = t0 + (i * Q) / 2) put(c(`p${set[i % set.length]}`, () => harp(set[i % set.length])), t, 0.17 * v, i % 2 ? 0.3 : -0.3); }; arp(T.aku, T.semua - 0.1, [55, 62, 67, 71, 74, 71, 67, 62]); arp(T.bisik - 0.1, T.ha - 0.1, [51, 58, 63, 67, 70, 67, 63, 58], 0.8);
  for (let t = T.semua, i = 0; t < T.ha1 - 0.2; t += Q / 2, i++) put(c(`t${43 + (i % 2)}`, () => tuba(43 + (i % 2))), t, 0.2);
  put(organ(38, T.hilang - T.ha1), T.ha1, 0.15); [60, 59, 58, 55].forEach((m, k) => put(clarinet(m, 0.4), T.hilang + 0.3 + k * 0.42, 0.13)); [55, 50, 54, 49, 53, 48].forEach((m, k) => put(c(`t${m - 12}`, () => tuba(m - 12)), T.merica + k * 0.5, 0.18)); put(organ(36, T.bisik - T.awannya), T.awannya, 0.2);
  // relief
  pasar(T.semua2 - 0.1, T.saking - 0.1, 1.05, "band"); [55, 53, 52, 50, 48].forEach((m, k) => put(clarinet(m, 0.4), T.saking + k * 0.42, 0.12)); 
  const E = Q / 2, n = Math.round((seconds - T.di) / E); pasar(seconds - n * E, seconds, 0.95, "uke", 32 * 2 - n);
}

const MUSIC_RMS = 0.032, FX_PEAK = 0.4;                                                   // the loudest hit: under -1 dBTP in the encode (DESIGN-blocky.md 14 j, l)
/** the video's own sound: [left, right] at 48 kHz (render.mjs mixes it under the voice, B147) */
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const tr = track(seconds), mus = track(seconds), h0 = TCHI - 0.5; music(mus, seconds);
  const at = (b: Buf, t: number, v: number, pan = 0) => { if (t >= 0) place(tr, b, t, v, pan); }, soles = [0, 1, 2, 3].map((k) => sole(450 + k)), run = (t0: number, t1: number, gap: number, v: number, pan = 0.4) => { for (let i = 0, t = t0; t < t1; i++, t = t0 + i * gap) at(soles[i % 4], t, v, pan * (i % 2 ? 1 : -1)); };
  shots.forEach((s, i) => { if (i && !(s.from > T.ha - 0.2 && s.from < T.semua2)) at(swish(500 + i), s.from - 0.06, 0.05, i % 2 ? 0.4 : -0.4); });
  // the hook, the alley, the skewers, the laundry, the wedding: each its own size of sneeze and its own debris
  at(inhale(0.8, 1), T.bersin - 0.8, 0.12, -0.3); at(sneeze(1.1, 1, 402), T.bersin + 0.02, 0.62, -0.2); at(oh(0.7, 0.3), T.bersin + 0.35, 0.12, 0.3); run(T.bersin + 0.3, T.bersin + 1.4, 0.13, 0.12); at(peg(), T.dan + 0.12, 0.26);
  at(inhale(1.2, 0.8), T.rtBersin - 1.25, 0.16); at(sneeze(1.4, 0.8, 403), T.rtBersin + 0.06, 0.68); at(clatter(1.9, 460, false), T.rtBersin + 0.35, 0.36, 0.2); at(clatter(1.7, 470, true), T.genteng + 0.8, 0.3, -0.2); at(paper(), T.empat, 0.2); [0, 1, 2, 3].forEach((k) => at(peg(), T.orang + 0.25 + 0.33 * k, 0.15, (k - 1.5) * 0.4));
  at(inhale(0.9, 1.1), T.ngipas - 0.95, 0.14); at(sneeze(0.8, 1.15, 404), T.ngipas, 0.5); at(flameUp(), T.ngipas + 0.1, 0.5); at(inhale(0.8, 1.2), T.ngeringin - 0.85, 0.13); at(sneeze(0.9, 1.3, 405), T.ngeringin, 0.5); at(cloth(), T.ngeringin + 0.15, 0.36, 0.2); at(cloth(), T.ngeringin + 0.75, 0.22, -0.3);
  at(inhale(0.5, 1.4), T.nikahan - 0.55, 0.16); at(sneeze(1.1, 1.1, 406), T.nikahan, 0.62); [0, 1, 2, 3, 4, 5].forEach((k) => at(chair(0.8 + 0.1 * k), FLY + 0.08 + 0.09 * k, 0.24, (k - 2.5) * 0.25)); at(oh(0.8, 0.5), FLY + 0.05, 0.16); [0, 1, 2].forEach((k) => at(chair(0.6 + 0.1 * k), T.tamunya + 0.1 + 0.18 * k, 0.16, (k - 1) * 0.4));
  // the counter, the peg on my nose
  at(grain(), T.beli + 0.15, 0.24); at(swish(480), T.ktp - 0.1, 0.14); at(itchy(T.jepit - T.tiap - 0.1), T.tiap, 0.1); [0.3, 0.75, 1.2].forEach((d) => at(sniff(1), T.tiap + d, 0.12)); run(T.tiap + 0.9, T.ibu, 0.15, 0.16, 0.2); at(peg(), T.jepit, 0.5); [0, 1, 2, 3].forEach((k) => at(grain(), T.jatahku + k * 0.36, 0.09, (k - 1.5) * 0.3)); at(itchy(T.masalah - T.jangan - 0.7), T.jangan + 0.6, 0.12);
  // the ceiling comes down
  at(groan(3.4, 62), T.debu, 0.18); at(groan(1.6, 74), T.turun - 0.1, 0.46); at(groan(1.2, 66), T.puncak - 0.1, 0.36, 0.2); at(groan(1.2, 58), T.lima - 0.3, 0.38, -0.2); at(groan(1.6, 50), T.jam11 + 0.2, 0.42); run(T.jam11, T.satu, 0.14, 0.13); at(oh(1.0, -0.15), T.kasur, 0.09);
  [0.35, 0.75, 1.15].forEach((d) => at(sniff(0.7), T.rt2 + d, 0.2)); at(inhale(T.puh - T.yang - 0.05, 0.7), T.yang, 0.24); at(puh(), T.puh, 0.3); at(grain(), T.puh + 0.22, 0.1); at(oh(0.5, -0.3), T.puh + 0.4, 0.07); at(swish(481), T.nengok - 0.02, 0.3); run(T.nengok, T.nengok + 0.3, 0.07, 0.14);
  at(unpeg(), T.dilepas, 0.46); run(T.semua - 0.05, T.meluk + 0.2, 0.075, 0.2); [0, 1, 2, 3, 4].forEach((k) => at(chair(1.2 + 0.1 * k), T.meluk + 0.06 * k, 0.12, (k - 2) * 0.3)); at(inhale(0.75, 0.95), T.ha1, 0.16); at(inhale(0.78, 1.15), T.ha2, 0.22); at(oh(0.8, -0.35), T.hilang + 0.25, 0.12);
  for (let k = 0; k < 6; k++) at(sniff(1.4), T.merica + 0.05 + 0.13 * k, 0.09, -0.3); for (let k = 0; k < 5; k++) at(swish(482 + k), T.bulu + 0.16 * k, 0.08, 0.3); at(groan(1.6, 46), T.nyentuh - 0.4, 0.4); at(itchy(T.ha - T.jangan2 - 0.5), T.jangan2 + 0.3, 0.13);
  // the breath, the hush, and twelve sneezes at once
  at(inhale(0.6, 0.8), T.ha, 0.34); at(sneeze(3.0, 0.62, 407), TCHI, 1); at(sneeze(1.6, 0.95, 408), TCHI + 0.02, 0.5, 0.3); at(storm(4.6), TCHI + 0.12, 0.44); at(flap(T.semua2 + 0.7 - T.dua), T.dua + 0.6, 0.3, 0.2); at(oh(1.8, 0.5), T.dua + 0.8, 0.18, -0.2); at(clatter(1.2, 490, true), TCHI + 0.8, 0.12, 0.4); at(oh(1.3, 0.12), T.biru, 0.2);
  // the city slides, the sea
  at(scrape(T.mundur + 1.0 - T.saking), T.saking - 0.05, 0.6); at(groan(1.0, 80), T.mundur + 0.5, 0.2); at(surf(seconds - T.di), T.di - 0.1, 0.16); at(gull(1), T.laut - 0.3, 0.12, 0.5); at(gull(1.14), T.laut + 0.2, 0.09, 0.6); at(gull(0.94), T.pantaiEnd - 0.6, 0.08, -0.5); at(peg(), T.dipakai, 0.42, 0.2); at(sniff(1.2), T.ceplos, 0.2); at(itchy(0.55), T.jangan3 + 0.1, 0.2); at(inhale(0.6, 1.3), T.jangan3 + 0.15, 0.2);
  const rms = (a: Buf) => { let q = 0, n = 0; for (const v of a) if (v) { q += v * v; n++; } return Math.sqrt(q / (n || 1)) || 1; };
  let pk = 0; for (const ch of tr) for (const v of ch) pk = Math.max(pk, Math.abs(v));
  const gm = MUSIC_RMS / rms(mus[0]), gf = FX_PEAK / (pk || 1);
  // the held breath (B71): the whole own track fades out over 60 ms before h0 and stays silent until the sneeze
  const fade = 0.06, gate = (t: number) => (t < h0 - fade || t >= TCHI - 0.005 ? 1 : t < h0 ? (h0 - t) / fade : 0);
  for (let ch = 0; ch < 2; ch++) for (let i = 0; i < tr[ch].length; i++) tr[ch][i] = (tr[ch][i] * gf + mus[ch][i] * gm) * gate(i / SR);
  return tr;
}
