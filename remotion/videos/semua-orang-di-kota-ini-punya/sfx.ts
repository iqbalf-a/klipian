/* The sound of "Semua orang di kota ini punya kekuatan super" (B147: Blok Town's own sound, nothing from the catalogue): every effect and the music are
   synthesised here with src/blocky/synth.ts and placed on the voice's words (through cast.ts, B111). The music: a toy chiptune at 124 bpm (the channel's calmer pace) in G major
   pentatonic (kick, snare, hats, a square bass and a plucked lead) in sections: tune A for the hook and the powers, tune B from the flick, B a tone up from
   the flood; it drops out for the hush before the giant's fall and comes back (A) after.
   The effects, each made for this video: a whoosh on every cut, the flick, a slide whistle down for each trip, the cart's wooden crash, a popcorn of
   cilok, a boing for the hit and for the rubber-ball bounce, the roof's crash, steel clangs, the dominoes ticking lower as they grow, the tower's creak,
   the splash and the wave, squeaks for the slips, the giant's footsteps and the BOOM (the strongest), a rising toy bell for each combo step. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { bp, env, hat, hp1, kick, lp1, make, noiseOf, norm, place, pluck, snare, SR, TAU, tone, track, type Buf } from "../../src/blocky/synth.ts";
import { BOUNCE_AT, COMBO, CUTS, DOMINOES, LOOP_AT, SPLASH_AT, T, giantWalking, slipAt } from "./cast.ts";

/** no catalogue effects: the whole sound is `own` (B147) */
export function sfx(_story: StoryT): SfxEvent[] { return []; }

// ---- this video's effects ----
const whoosh = (len: number, f0: number, f1: number, seed: number) => { const n = noiseOf(seed), f = bp(1.4); return norm(make(len, (t) => f(n(), f0 + (f1 - f0) * (t / len)) * Math.sin(Math.PI * Math.min(1, t / len)) ** 1.5), 0.8); };
const flick = () => { const n = noiseOf(11); let ph = 0; return norm(make(0.16, (t) => { ph += (TAU * (1800 + 9000 * t)) / SR; return 0.6 * n() * Math.exp(-t / 0.003) + Math.sin(ph) * Math.exp(-t / 0.05); }), 0.8); };
const slideDown = (f0: number, f1: number, len: number) => { let ph = 0; return norm(make(len, (t) => { const u = t / len; ph += (TAU * (f0 * (f1 / f0) ** u) * (1 + 0.02 * Math.sin(TAU * 7 * t))) / SR; return Math.sin(ph) * env(t, 0.01, 0.08, len); }), 0.55); };
const thud = (f: number, len: number, seed: number, grit = 0.3) => { const n = noiseOf(seed), l = lp1(900); let ph = 0; return norm(make(len, (t) => { ph += (TAU * f * (1 + 1.5 * Math.exp(-t / 0.04))) / SR; return (Math.sin(ph) + grit * l(n())) * Math.exp(-t / (len * 0.35)); }), 0.9); };
const woodCrash = () => { const a = thud(70, 0.6, 21, 0.6), n = noiseOf(22), f = bp(3); const b = make(0.7, (t) => f(n(), 900 - 500 * t) * Math.exp(-t / 0.18)); for (let i = 0; i < a.length; i++) b[i] += a[i] * 0.8; for (const at of [0.08, 0.15, 0.27]) { const k = Math.round(at * SR); for (let i = 0; i < 400; i++) b[k + i] += 0.6 * Math.sin(i * 0.5) * Math.exp(-i / 80); } return norm(b, 0.9); };
const popcorn = (n: number, len: number, seed: number) => { const r = noiseOf(seed), b = new Float32Array(Math.round(len * SR)); for (let k = 0; k < n; k++) { const at = Math.round(((r() + 1) / 2) * (len - 0.06) * SR), f = 600 + ((r() + 1) / 2) * 900; for (let i = 0; i < 0.05 * SR; i++) b[at + i] += Math.sin((TAU * f * i) / SR * (1 + i / 2000)) * Math.exp(-i / (0.012 * SR)); } return norm(b, 0.7); };
const boing = (f: number) => { let ph = 0; return norm(make(0.55, (t) => { ph += (TAU * f * (1 + 0.35 * Math.sin(TAU * 13 * t) * Math.exp(-t / 0.15))) / SR; return Math.sin(ph) * Math.exp(-t / 0.18); }), 0.7); };
const crash = (len: number, seed: number) => { const n = noiseOf(seed), l = lp1(1400), h = hp1(60); return norm(make(len, (t) => h(l(n())) * (Math.exp(-t / (len * 0.3)) + 0.4 * Math.exp(-(((t - 0.15) / 0.05) ** 2)))), 0.9); };
const clang = (k: number) => { const fs = [523, 1307, 2093, 2980, 3712].map((f) => f * k), ds = [0.7, 0.45, 0.3, 0.2, 0.12]; return norm(make(1.0, (t) => fs.reduce((s, f, i) => s + Math.sin(TAU * f * t) * Math.exp(-t / ds[i]) / (i + 1), 0)), 0.65); };
const tick = (f: number) => { const n = noiseOf(31); return norm(make(0.08, (t) => (0.6 * Math.sin(TAU * f * t) + 0.4 * n()) * Math.exp(-t / 0.012)), 0.6); };
const creak = () => { let ph = 0; return norm(make(0.9, (t) => { ph += (TAU * (120 - 50 * t)) / SR; return Math.sin(ph) * (0.6 + 0.4 * Math.sin(TAU * 19 * t)) * env(t, 0.05, 0.2, 0.9); }), 0.6); };
const splash = (len: number, seed: number) => { const n = noiseOf(seed), f = bp(0.9); return norm(make(len, (t) => f(n(), 1400 - 900 * (t / len)) * env(t, 0.03, len * 0.6, len)), 0.85); };
const squeak = (f: number) => { let ph = 0; return norm(make(0.22, (t) => { ph += (TAU * f * (1 + 2.2 * t)) / SR; return Math.tanh(3 * Math.sin(ph)) * env(t, 0.01, 0.06, 0.22); }), 0.45); };
const boom = () => { const n = noiseOf(41), l = lp1(380); let ph = 0; return norm(make(2.2, (t) => { ph += (TAU * (32 + 60 * Math.exp(-t / 0.08))) / SR; return Math.sin(ph) * Math.exp(-t / 0.7) + 0.7 * l(n()) * Math.exp(-t / 0.9); }), 0.95); };
const bell = (midi: number) => tone(midi, 0.45, 0.6);

// ---- this video's music: 124 bpm toy chiptune, G major pentatonic, its own tune ----
const BEAT = 60 / 124;
const LEAD = [79, 76, 74, 76, 79, 81, 79, -1, 74, 76, 79, 76, 74, 71, 74, -1, 79, 81, 83, 81, 79, 76, 79, -1, 76, 74, 71, 74, 76, 74, 67, -1];   // eighths, -1 a rest
const LEAD_B = [74, -1, 74, 76, 79, -1, 76, 74, 71, -1, 71, 74, 76, 79, 81, -1, 83, 81, 79, 81, 83, 86, 83, -1, 81, 79, 76, 79, 74, 71, 74, -1];   // the chain's tune: busier, climbing
const BASS = [43, 43, 47, 47, 40, 40, 38, 38];   // a root per half bar: G, B, E, D
/** the sections (DESIGN.md 14 j: never one loop for the whole video): A for the hook, the powers and the teasing; B from the flick that starts the chain;
    B a whole tone up from the flood; the hush before the BOOM; A again after it */
const section = (t: number) => (t >= T.jentik - 0.1 && t < T.banjir ? { lead: LEAD_B, up: 0 } : t >= T.banjir && t < T.bum ? { lead: LEAD_B, up: 2 } : { lead: LEAD, up: 0 });
function music(tr: [Buf, Buf], from: number, to: number, mute: (t: number) => boolean) {
  const K = kick(5), S = snare(6), Hh = hat(7), Ho = hat(8, 0.16), notes = new Map<string, Buf>();
  const note = (m: number, len: number, b: number) => { const key = `${m}:${len}:${b}`; let x = notes.get(key); if (!x) { x = pluck(m, len, b); notes.set(key, x); } return x; };
  for (let i = 0, t = from; t < to; i++, t = from + i * BEAT / 2) {
    if (mute(t)) continue;
    const step = i % 8, bar = Math.floor(i / 8);
    if (step % 4 === 0 || step === 7) place(tr, K, t, 0.3);
    if (step === 2 || step === 6) place(tr, S, t, 0.17, 0.1);
    place(tr, step % 2 ? Ho : Hh, t, 0.07, step % 2 ? 0.4 : -0.4);
    const sec = section(t);
    if (step % 2 === 0) place(tr, note(BASS[(bar * 2 + Math.floor(step / 4)) % 8] + sec.up, BEAT * 0.9, 0.2), t, 0.17);
    const m = sec.lead[i % sec.lead.length]; if (m > 0 && bar % 4 !== 3) place(tr, note(m + sec.up, BEAT * 0.45, 0.6), t, 0.09, -0.2);
  }
}

const MUSIC_RMS = 0.035, FX_PEAK = 0.48;   // 0.55 left the encode at -0.9 dBTP over the BOOM; 0.48 keeps it under -1 (DESIGN.md 14 j)
/** the video's own sound: [left, right] at 48 kHz (render.mjs mixes it under the voice, B147) */
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const tr = track(seconds), mus = track(seconds);
  const hush = (t: number) => (t > T.ikut + 0.45 && t < T.bum + 0.9) || (t > T.terakhir - 0.55 && t < T.terakhir);   // the music holds its breath before the giant lands (and before his beat, B71), then the BOOM alone
  music(mus, 0, seconds, hush);
  const at = (b: Buf, t: number, vol: number, pan = 0) => place(tr, b, t, vol, pan);
  CUTS.forEach((t, i) => { if (!hush(t - 0.08) && !hush(t)) at(whoosh(0.22, 700 + (i % 4) * 300, 2600, 50 + i), t - 0.08, 0.15, i % 2 ? 0.5 : -0.5); });
  // the hook
  at(whoosh(0.35, 400, 3200, 1), T.kekuatanku - 0.1, 0.35);
  at(slideDown(1400, 300, 0.45), T.kes1 - 0.1, 0.32, 0.4); at(thud(110, 0.3, 2), T.kes1 + 0.33, 0.45, 0.4);
  // the town's powers: Asep's swoop, Bewok's steel, Geng Kilat's rush past, the giant's steps
  at(whoosh(0.8, 600, 2600, 60), T.kang, 0.3, -0.3);
  at(clang(1.4), T.baja, 0.35, 0.3);
  at(whoosh(0.5, 300, 4200, 61), T.geng + 0.2, 0.45); at(whoosh(0.5, 4200, 300, 62), T.geng + 0.75, 0.3);
  for (let s = T.dan; s < T.kalau - 0.3; s += 0.55) at(thud(45, 0.5, 70 + Math.round(s * 10), 0.15), s, 0.25);
  // the teasing: the first flick, a passer-by trips; Geng Kilat roll about
  at(flick(), T.jentik0, 0.45);
  at(slideDown(1500, 320, 0.45), T.kesB - 0.1, 0.32, 0.3); at(thud(110, 0.3, 63), T.kesB + 0.33, 0.4, 0.3);
  [0, 1, 2].forEach((i) => at(squeak(700 + i * 160), T.guling + i * 0.12, 0.18, -0.5));
  // the flick and Jaka's trip into his cart
  at(flick(), T.jentik, 0.55);
  at(slideDown(1600, 260, 0.55), T.kes2 - 0.05, 0.35, -0.2);
  at(woodCrash(), T.nabrak, 0.6);
  at(thud(90, 0.4, 3), T.nabrak + 0.4, 0.4);
  at(popcorn(16, 0.8, 4), T.cilok, 0.4); at(whoosh(0.5, 300, 2200, 5), T.cilok, 0.25);
  // Asep, the roof, Bewok
  at(boing(280), T.kena, 0.55); at(whoosh(0.9, 2400, 300, 6), T.lalu0 + 0.1, 0.3, 0.3);
  at(thud(80, 0.5, 7, 0.5), T.menjebol, 0.5); at(crash(1.3, 8), T.atapnya, 0.55);
  at(clang(1), T.menimpa + 0.18, 0.45, 0.3); at(clang(1.26), T.menimpa + 0.5, 0.25, -0.3); at(clang(0.84), T.badannya + 0.3, 0.25, 0.2);
  at(clang(0.7), T.mental - 0.02, 0.45); at(boing(190), BOUNCE_AT, 0.5); at(whoosh(0.9, 500, 3000, 10), BOUNCE_AT + 0.05, 0.35);
  // the dominoes: the cilok rolls, a tick each, lower as they grow; the biggest lands with a thud
  at(popcorn(5, 1.2, 64), T.di + 0.3, 0.15);
  DOMINOES.forEach((d, k) => at(tick(2600 / 1.5 ** (k / 2)), d.s + 0.64 * d.d, 0.35 - k * 0.015));
  at(thud(55, 0.7, 9), DOMINOES[9].s + DOMINOES[9].d, 0.5);
  // Bewok drops into the tower, it leans, falls, the splash, the wave, the slips
  at(whoosh(1.2, 3000, 400, 65), T.lalu1 + 0.4, 0.35);
  at(clang(0.55), T.air1, 0.6); at(creak(), T.miring - 0.1, 0.45); at(creak(), T.lalu, 0.55);
  at(splash(1.6, 12), SPLASH_AT, 0.7); at(splash(2.2, 13), T.banjir, 0.45, -0.3);
  [0, 1, 2].forEach((i) => { at(squeak(900 + i * 220), slipAt(i), 0.35, (i - 1) * 0.6); at(splash(0.5, 14 + i), slipAt(i) + 0.15, 0.25, (i - 1) * 0.6); });
  // the giant: steps, two big steps into the water, the slip, the hush, BOOM
  for (let s = T.si; s < T.dia1; s += 0.55) if (giantWalking(s)) at(thud(45, 0.5, 20 + Math.round(s * 10), 0.15), s, 0.45);
  [T.step1, T.step2].forEach((s, i) => { at(thud(38, 0.7, 80 + i, 0.2), s + 0.45, 0.6); at(splash(0.9, 82 + i), s + 0.47, 0.35); });
  at(squeak(500), T.ikut + 0.05, 0.4); at(slideDown(900, 120, 0.8), T.ikut + 0.12, 0.3);
  at(boom(), T.bum, 1.0); at(splash(2.4, 30), T.bum + 0.05, 0.4);
  // the combo steps: a toy bell, one note higher each time
  COMBO.forEach((c, k) => at(bell(72 + [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24][k]), c + 0.04, 0.22, 0.6));
  at(whoosh(0.4, 3000, 500, 40), LOOP_AT - 0.1, 0.25);
  // levels against the voice (levelled to a 0.7 peak, about 0.11 rms): the music about 13 dB under it, the effects' loudest hit at 0.55 (the BUM)
  const rms = (a: Buf) => { let q = 0; for (const v of a) q += v * v; return Math.sqrt(q / a.length) || 1; };
  let pk = 0; for (const c of tr) for (const v of c) pk = Math.max(pk, Math.abs(v));
  const gm = MUSIC_RMS / rms(mus[0]), gf = FX_PEAK / (pk || 1);
  for (let c = 0; c < 2; c++) for (let i = 0; i < tr[c].length; i++) tr[c][i] = tr[c][i] * gf + mus[c][i] * gm;
  return tr;
}
