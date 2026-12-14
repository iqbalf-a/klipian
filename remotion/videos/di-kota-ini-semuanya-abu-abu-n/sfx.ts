/* The sound of "Di kota ini semuanya abu-abu" (B147: Blok Town's own sound, nothing from the catalogue): every effect and the music are synthesised here
   with src/blocky/synth.ts and placed on the voice's words (through cast.ts, B111). The music follows the colour (DESIGN.md 14 j):
   GREY, the town as it is: 76 bpm in C minor, a felt-piano ostinato through a dark low-pass, a brushed pulse, no tune;
   CLOCK, the countdown (from "Truk"): the same ostinato over a ticking clock, a tone up at "Lima";
   RUN, the run and the climb: double time, a tom pattern and the ostinato climbing;
   it holds its breath for 0.5 s before "Bunganya" (the signature beat, B71), the flower wakes alone (a high note, a riser), and on "meledak" COLOUR: 96 bpm in E-flat major, a music box tune over plucked
   strings, a round bass, claps, and a glassy shimmer on top; at the very end it softens back under the grey (the loop).
   Its tempi, keys, instruments and tunes are new to the channel (B60).
   The effects, each made for this video: a paper flick on every cut, a soft "plink" when his hands make a thing faintly coloured, the traffic light's
   clunk on every change, a bicycle bell for the rider who can't tell the middle lamp, a sniff, the invitation's paper, the plaque's knock, a tap and
   splashing water, the bell's bong on "berdentang", the trucks' diesel rumble and air brakes, the hoses' hiss, his feet slapping on the stair,
   the burst (a rising whoosh into a bright chord and a glass shatter of petals), the wave's sweep down the tower, the dropped hose's splash, the
   pigeons' wings, and one meow. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { bp, env, hp1, hz, kick, lp1, make, noiseOf, norm, place, pluck, SR, TAU, tone, track, type Buf } from "../../src/blocky/synth.ts";
import { CUTS, LOOP_AT, T, touched } from "./cast.ts";

/** no catalogue effects: the whole sound is `own` (B147) */
export function sfx(_story: StoryT): SfxEvent[] { return []; }

// ---- this video's effects ----
const flick = (seed: number) => { const n = noiseOf(seed), f = bp(1.6); return norm(make(0.12, (t) => f(n(), 2600 - 9000 * t) * Math.exp(-t / 0.03)), 0.6); };
const plink = (midi: number) => { const f = hz(midi); return norm(make(0.7, (t) => (Math.sin(TAU * f * t) + 0.5 * Math.sin(TAU * 3 * f * t) * Math.exp(-t / 0.04) + 0.3 * Math.sin(TAU * 5.4 * f * t) * Math.exp(-t / 0.02)) * Math.exp(-t / 0.25)), 0.55); };
const clunk = (seed: number) => { const n = noiseOf(seed), l = lp1(900); return norm(make(0.22, (t) => 0.8 * Math.sin(TAU * 210 * t) * Math.exp(-t / 0.04) + l(n()) * Math.exp(-t / 0.02)), 0.6); };
const bikeBell = () => norm(make(0.9, (t) => { const a = (s: number) => (Math.sin(TAU * 2350 * s) + 0.6 * Math.sin(TAU * 3120 * s)) * Math.exp(-s / 0.18); return a(t) + (t > 0.16 ? a(t - 0.16) : 0); }), 0.5);
const sniff = () => { const n = noiseOf(31), f = bp(2); return norm(make(0.5, (t) => f(n(), 3000) * ((t < 0.12 || (t > 0.18 && t < 0.3)) ? 1 : 0) * 0.8), 0.45); };
const paper = (seed: number) => { const n = noiseOf(seed), h = hp1(2000); return norm(make(0.45, (t) => h(n()) * (0.4 + 0.6 * Math.abs(Math.sin(TAU * 13 * t))) * env(t, 0.02, 0.15, 0.45)), 0.5); };
const knock = () => { const n = noiseOf(33), l = lp1(1400); const one = (s: number) => (s < 0 ? 0 : (0.7 * Math.sin(TAU * 330 * s) + l(n())) * Math.exp(-s / 0.03)); return norm(make(0.4, (t) => one(t) + one(t - 0.16)), 0.6); };
const water = (len: number, seed: number) => { const n = noiseOf(seed), f = bp(0.8); return norm(make(len, (t) => f(n(), 1400 + 900 * Math.sin(t * 23) * Math.sin(t * 7)) * env(t, 0.05, 0.3, len)), 0.55); };
const bong = () => { const f = 98; return norm(make(4, (t) => (Math.sin(TAU * f * t) + 0.6 * Math.sin(TAU * 2.4 * f * t) * Math.exp(-t / 1.2) + 0.35 * Math.sin(TAU * 3.01 * f * t) * Math.exp(-t / 0.6) + 0.25 * Math.sin(TAU * 4.2 * f * t) * Math.exp(-t / 0.3)) * Math.exp(-t / 1.6) * Math.min(1, t / 0.004)), 0.8); };
const tick = (hi: boolean) => { const f = hi ? 2400 : 1900; return norm(make(0.05, (t) => Math.sin(TAU * f * t) * Math.exp(-t / 0.006)), 0.5); };
const diesel = (len: number, seed: number) => { const n = noiseOf(seed), l = lp1(220); let ph = 0; return norm(make(len, (t) => { ph += (TAU * 31) / SR; return (0.6 * Math.sign(Math.sin(ph)) * 0.4 + l(n()) * 1.6) * (0.75 + 0.25 * Math.sin(TAU * 7 * t)) * env(t, 0.6, 0.8, len); }), 0.6); };
const airBrake = () => { const n = noiseOf(35), h = hp1(3000); return norm(make(0.7, (t) => h(n()) * Math.exp(-t / 0.25) * Math.min(1, t / 0.01)), 0.5); };
const hiss = (len: number, seed: number) => { const n = noiseOf(seed), f = bp(1.0); return norm(make(len, (t) => f(n(), 4200 + 600 * Math.sin(t * 9)) * env(t, 0.15, 0.4, len)), 0.5); };
const slap = (seed: number) => { const n = noiseOf(seed), l = lp1(1800); return norm(make(0.09, (t) => (l(n()) + 0.4 * Math.sin(TAU * 160 * t)) * Math.exp(-t / 0.015)), 0.6); };
const riser = (len: number) => { const n = noiseOf(37), f = bp(3); let ph = 0; return norm(make(len, (t) => { const u = t / len; ph += (TAU * (200 + 1400 * u * u)) / SR; return (f(n(), 600 + 5000 * u * u) + 0.3 * Math.sin(ph)) * u * u; }), 0.6); };
const chord = (roots: number[], len: number) => { const fs = roots.map(hz); return norm(make(len, (t) => fs.reduce((s, f, i) => s + Math.sin(TAU * f * t + i) + 0.3 * Math.sin(TAU * 2 * f * t), 0) * Math.exp(-t / (len * 0.45)) * Math.min(1, t / 0.005)), 0.8); };
const shatter = (seed: number) => { const n = noiseOf(seed), h = hp1(5000); return norm(make(1.2, (t) => h(n()) * Math.exp(-t / 0.3) * (0.5 + 0.5 * Math.sign(Math.sin(TAU * (40 - 25 * t) * t)))), 0.5); };
const sweep = (len: number) => { const n = noiseOf(39), f = bp(1.4); return norm(make(len, (t) => { const u = t / len; return f(n(), 3500 - 2600 * u) * Math.sin(Math.PI * u) + 0.15 * Math.sin(TAU * (880 + 440 * Math.sin(TAU * 0.5 * t)) * t) * Math.sin(Math.PI * u); }), 0.55); };
const splash = (seed: number) => { const n = noiseOf(seed), l = lp1(2500); return norm(make(0.8, (t) => l(n()) * Math.exp(-t / 0.18) * Math.min(1, t / 0.005)), 0.6); };
const wings = (seed: number) => { const n = noiseOf(seed), f = bp(1.2); return norm(make(1.2, (t) => f(n(), 900) * Math.max(0, Math.sin(TAU * 11 * t)) * env(t, 0.02, 0.5, 1.2)), 0.5); };
const meow = () => { let ph = 0; return norm(make(0.75, (t) => { const u = t / 0.75, f = 520 + 380 * Math.sin(Math.PI * u) - 120 * u; ph += (TAU * f) / SR; const v = Math.sin(ph) + 0.5 * Math.sin(2 * ph) + 0.25 * Math.sin(3 * ph); return v * env(t, 0.04, 0.25, 0.75) * (0.6 + 0.4 * Math.sin(Math.PI * Math.min(1, u * 1.6))); }), 0.5); };

// ---- this video's music ----
const felt = (m: number, len: number) => { const f = hz(m), l = lp1(900); return norm(make(len, (t) => l(Math.sin(TAU * f * t) + 0.3 * Math.sin(TAU * 2 * f * t) + 0.12 * Math.sin(TAU * 3 * f * t)) * Math.exp(-t / (len * 0.5)) * Math.min(1, t / 0.008)), 0.6); };
const brush = (seed: number) => { const n = noiseOf(seed), f = bp(0.9); return norm(make(0.22, (t) => f(n(), 3800) * Math.exp(-t / 0.06)), 0.4); };
const tom = (m: number) => { const n = noiseOf(m); let ph = 0; return norm(make(0.35, (t) => { ph += (TAU * hz(m) * (1 + 0.6 * Math.exp(-t / 0.03))) / SR; return Math.sin(ph) * Math.exp(-t / 0.12) + 0.15 * n() * Math.exp(-t / 0.01); }), 0.6); };
const box = (m: number, len: number) => { const f = hz(m); return norm(make(len, (t) => (Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * 4.07 * f * t) * Math.exp(-t / 0.08) + 0.2 * Math.sin(TAU * 6.9 * f * t) * Math.exp(-t / 0.03)) * Math.exp(-t / (len * 0.55))), 0.55); };
const clap = (seed: number) => { const n = noiseOf(seed), f = bp(1.3); const one = (s: number) => (s < 0 ? 0 : f(n(), 1500) * Math.exp(-s / 0.012)); return norm(make(0.25, (t) => one(t) + 0.8 * one(t - 0.011) + 0.6 * one(t - 0.023) + 0.5 * f(n(), 1200) * Math.exp(-t / 0.08)), 0.5); };
/** GREY: C minor, a four-note ostinato per bar (C, Ab, F, G roots), eighths */
const OSTI = [[60, 63, 67, 63], [56, 60, 63, 60], [53, 56, 60, 56], [55, 59, 62, 59]];
/** COLOUR: E-flat major, the music box tune (16 sixteenth-pairs per two bars) over Eb, Bb, Cm, Ab */
const TUNE = [75, -1, 79, 82, 80, 79, 77, -1, 74, 77, 82, -1, 84, 82, 79, -1, 72, 75, 79, 84, 82, -1, 80, 79, 77, 80, 84, 87, 86, -1, 82, -1];
const CROOT = [51, 46, 48, 44];
const colourOn = (t: number) => t >= T.meledak && t < LOOP_AT - 0.4;
function music(tr: [Buf, Buf], seconds: number, mute: (t: number) => boolean) {
  const cache = new Map<string, Buf>(), c = (k: string, mk: () => Buf) => { let x = cache.get(k); if (!x) { x = mk(); cache.set(k, x); } return x; };
  const K = kick(51), Br = brush(52), Cl = clap(53);
  // GREY, CLOCK and RUN: eighths at 76 bpm (sixteenths in RUN)
  const G = 60 / 76 / 2;
  for (let i = 0, t = 0; t < T.meledak; i++, t = i * G) {
    if (mute(t)) continue;
    const run = t >= T.akuLari - 0.1, clock = t >= T.truk && !run, up = clock && t >= T.lima ? 2 : run ? 2 + Math.min(5, Math.floor((t - T.akuLari) / 2.2)) : 0;
    const bar = Math.floor(i / 8), step = i % 8, ch = OSTI[bar % 4];
    for (const sub of run ? [0, G / 2] : [0]) { const m = ch[(step + (sub ? 2 : 0)) % 4] + up; place(tr, c(`f${m}`, () => felt(m, G * 1.6)), t + sub, run ? 0.13 : 0.12, step % 2 ? 0.25 : -0.25); }
    if (step === 0) { const b = ch[0] - 24 + up; place(tr, c(`b${b}`, () => tone(b, G * 7.5)), t, 0.2); }
    if (!run && step % 4 === 2) place(tr, Br, t, 0.08, 0.3);
    if (run) { if (step % 2 === 0) place(tr, K, t, 0.2); place(tr, c(`t${step}`, () => tom(step % 3 ? 45 : 50)), t + G / 2, 0.12, (step % 3) * 0.3 - 0.3); }
  }
  // COLOUR: 96 bpm sixteenth-pairs (eighths)
  const E = 60 / 96 / 2;
  for (let i = 0, t = T.meledak + 0.05; t < seconds; i++, t = T.meledak + 0.05 + i * E) {
    if (mute(t)) continue;
    const fade = t < LOOP_AT - 0.4 ? 1 : 0.35, bar = Math.floor(i / 8), step = i % 8, root = CROOT[bar % 4];
    if (step === 0 || step === 4) place(tr, K, t, 0.2 * fade);
    if (step === 4) place(tr, Cl, t, 0.12 * fade, 0.2);
    place(tr, c(`p${root + [12, 19, 16, 24][step % 4]}`, () => pluck(root + [12, 19, 16, 24][step % 4], E * 1.8, 0.4)), t, 0.09 * fade, step % 2 ? 0.4 : -0.4);
    if (step % 4 === 0) place(tr, c(`r${root - 12}`, () => tone(root - 12, E * 3.8)), t, 0.22 * fade);
    const m = TUNE[i % TUNE.length]; if (m > 0 && colourOn(t)) place(tr, c(`m${m}`, () => box(m, E * 2.2)), t, 0.12, -0.15);
  }
}

const MUSIC_RMS = 0.032, FX_PEAK = 0.42;   // the loudest effect (the burst's chord): 0.42 keeps the encode under -1 dBTP (DESIGN.md 14 j, l)
/** the video's own sound: [left, right] at 48 kHz (render.mjs mixes it under the voice, B147) */
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const tr = track(seconds), mus = track(seconds);
  // the held breath (B71): 0.5 s of nothing before "Bunganya" (the beat), then only the flower waking (a high note, a riser) until "meledak"; the music waits for "meledak"
  const h0 = T.bunganya - 0.5, hush = (t: number) => t > h0 && t < T.bunganya, quietMusic = (t: number) => t > h0 && t < T.meledak;
  music(mus, seconds, quietMusic);
  const at = (b: Buf, t: number, vol: number, pan = 0) => place(tr, b, t, vol, pan);
  CUTS.forEach((t, i) => { if (!hush(t - 0.05) && !hush(t)) at(flick(60 + i), t - 0.05, 0.1, i % 2 ? 0.4 : -0.4); });
  // the hook: his hands make the ball faint (a plink), the town's word "kotor"
  at(plink(84), touched.ball + 0.1, 0.22); at(plink(79), T.kotor0, 0.12);
  // the traffic light and the riders
  at(clunk(70), T.lampuAtas, 0.25, 0.4); at(clunk(71), T.lampuBawah, 0.25, 0.4); at(clunk(72), T.lampuTengah, 0.25, 0.4); at(clunk(73), T.mang - 0.1, 0.22, 0.4);
  at(bikeBell(), T.terserah + 0.3, 0.2, -0.2);
  // the bananas, the sniff, the invitation's paper, the plaque's knock
  at(sniff(), T.nyium, 0.3, 0.2); at(paper(74), T.undangan, 0.25); at(knock(), T.sentuh, 0.3);
  // his hands: the leaves, the ball, the sandal, the banana (plinks), the town shouting "kotor" is the voice; the tap and the splashing
  at(plink(81), T.kupegang + 0.3, 0.2); at(plink(84), T.bolaku, 0.18, -0.2); at(plink(86), touched.sandal + 0.2, 0.18, 0.2); at(plink(88), touched.banana, 0.2);
  at(water(T.tapi - T.cuci + 0.3, 75), T.cuci - 0.1, 0.22, 0.3);
  // the order: Pak Lurah's feet on the stair, the clock
  for (let k = 0; k < 6; k++) at(slap(76 + k), T.naik0 + k * 0.22, 0.12, -0.2);
  // the trucks: the rumble and the brakes; the bell's bong; the clock's ticks to "Lima"; the hoses' hiss
  at(diesel(T.jam1 - T.truk + 0.6, 77), T.truk - 0.3, 0.25, 0.2); at(airBrake(), T.jam1 - 0.4, 0.22, 0.3);
  at(bong(), T.berdentang + 0.1, 0.4);
  for (let t = T.sepuluh, k = 0; t < T.akuLari; t += 0.5, k++) at(tick(k % 2 === 0), t, 0.1, 0.1);
  at(hiss(T.akuLari - T.selang0 + 0.4, 78), T.selang0, 0.18, -0.2);
  // the run and the climb: feet on the stones, then on the stair, faster
  for (let t = T.akuLari + 0.2, k = 0; t < T.naik1; t += 0.2, k++) at(slap(80 + (k % 6)), t, 0.12, k % 2 ? 0.3 : -0.3);
  for (let t = T.naik1, k = 0; t < T.puncak1 + 0.4; t += 0.16, k++) at(slap(86 + (k % 4)), t, 0.14, k % 2 ? 0.3 : -0.3);
  // the touch: a riser under "aku pegang", then the hush, then the burst
  at(riser(h0 - T.akuPegang), T.akuPegang, 0.25);
  at(plink(96), T.bunganya, 0.22); at(riser(T.meledak - T.bunganya), T.bunganya, 0.3);
  at(chord([63, 67, 70, 75, 79], 3.2), T.meledak, 1.0); at(shatter(90), T.meledak + 0.03, 0.4); at(plink(91), T.meledak + 0.1, 0.25);
  // the wave: a sweep down the tower, a glassy run of plinks as it reaches the roofs, the market, the bananas, the lamps, the whole town
  at(sweep(T.satuKota1 - T.warnanya + 0.8), T.warnanya, 0.22);
  [T.menara, T.atap, T.pasar, T.pisang2, T.lampu1, T.satuKota1].forEach((t, k) => at(plink(79 + [0, 3, 7, 10, 12, 15][k]), t + 0.3, 0.16, ((k % 3) - 1) * 0.5));
  at(wings(92), T.satuKota1 + 0.1, 0.25, -0.3);
  // the hose falls, the water runs out in colour
  at(splash(93), T.jatuh + 0.3, 0.3, 0.2); at(water(T.nenek1 - T.airnya + 0.5, 94), T.airnya - 0.2, 0.18, 0.2);
  // the cat
  at(meow(), T.ternyata1 + 0.2, 0.32, -0.2);
  // levels against the voice: the music about 13 dB under it, the effects' loudest hit at FX_PEAK
  const rms = (a: Buf) => { let q = 0; for (const v of a) q += v * v; return Math.sqrt(q / a.length) || 1; };
  let pk = 0; for (const ch of tr) for (const v of ch) pk = Math.max(pk, Math.abs(v));
  const gm = MUSIC_RMS / rms(mus[0]), gf = FX_PEAK / (pk || 1);
  // the hush gates the whole own track (B71): it fades out over 60 ms before h0 and stays silent until the beat ("Bunganya")
  const fade = 0.06, gate = (t: number) => (t < h0 - fade || t >= T.bunganya ? 1 : t < h0 ? (h0 - t) / fade : 0);
  for (let ch = 0; ch < 2; ch++) for (let i = 0; i < tr[ch].length; i++) tr[ch][i] = (tr[ch][i] * gf + mus[ch][i] * gm) * gate(i / SR);
  return tr;
}
