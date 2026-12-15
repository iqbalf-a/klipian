/* The sound of "Di kota ini, bayangan semua orang bisa ngomong" (B147: Blok Town's own sound, nothing from the catalogue): every effect and the music
   are synthesised here with src/blocky/synth.ts and placed on the voice's words (through cast.ts, B111). The music follows the light:
   DAY, the town at work: 92 bpm in F major, a marimba ostinato, a pizzicato bass, a soft shaker;
   CONTEST (from "Tiap malam"): 132 bpm, a kendang pattern (the low "dung", the high "tak") under the marimba, a riser on the shadow's breath;
   it holds its breath for 0.5 s before "Bohlam" (the signature beat, B71), then only the bulb: the rings' tink, the glass creaking, the flicker's buzz,
   and on "Prang" the burst; DARK: a low drone in F minor and the lost shadows' babble; SHY (from "Terus"): a celesta tune at 72 bpm over the drone, rising
   to F major; LAMPS (from "Begitu"): the DAY music back, fuller, with the celesta and finger snaps, through to the morning and the loop.
   Its tempi, keys, instruments and tunes are new to the channel (B60: the last videos used 76, 88, 96, 108 and 124 bpm, felt piano, music box, toy chiptune).
   The effects, each made for this video: a soft swish on every cut, the shadows' babble, snores, a parking whistle, a scooter's putter, the camera's
   shutter, the shy shadow's "fwip" into the shoe, the crowd's murmur and cheer, the shadow's inhale and its bellow, the tink and creak of the bulb, the
   burst of glass, the power dropping, the goat's bleat, the shoe's giggle, the whisper, the plop of a shadow back on its feet, the petromaks' pump
   and flare, a rooster in the morning. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { bp, env, hp1, hz, lp1, make, noiseOf, norm, place, SR, TAU, track, type Buf } from "../../src/blocky/synth.ts";
import { CUTS, LOOP_AT, RETURNS, T } from "./cast.ts";

/** no catalogue effects: the whole sound is `own` (B147) */
export function sfx(_story: StoryT): SfxEvent[] { return []; }

// ---- this video's effects ----
const swish = (seed: number) => { const n = noiseOf(seed), f = bp(1.2); return norm(make(0.16, (t) => f(n(), 900 + 5000 * t / 0.16) * Math.sin(Math.PI * t / 0.16)), 0.5); };
const babble = (len: number, seed: number, pitch = 1) => { const n = noiseOf(seed), f = bp(3); let ph = 0; return norm(make(len, (t) => { const syl = Math.max(0, Math.sin(TAU * (5.5 + 2 * Math.sin(t * 1.7 + seed)) * t)); ph += (TAU * pitch * (180 + 60 * Math.sin(t * 9 + seed))) / SR; return (0.5 * Math.sin(ph) + f(n(), 700 * pitch + 500 * Math.sin(t * 13))) * syl * env(t, 0.05, 0.2, len); }), 0.5); };
const snore = (seed: number) => { const n = noiseOf(seed), l = lp1(500); return norm(make(1.6, (t) => { const u = t / 1.6; return (l(n()) * (0.6 + 0.4 * Math.sin(TAU * 32 * t)) + 0.2 * Math.sin(TAU * 70 * t)) * Math.sin(Math.PI * Math.min(1, u / 0.55)) * (u < 0.55 ? 1 : 0); }), 0.5); };
const priit = () => { let ph = 0; return norm(make(0.75, (t) => { ph += (TAU * (2900 + 260 * Math.sign(Math.sin(TAU * 28 * t)))) / SR; return Math.sin(ph) * env(t, 0.01, 0.05, t < 0.3 ? 0.3 : 0.75) * (t < 0.3 || t > 0.38 ? 1 : 0); }), 0.45); };
const putter = (len: number, seed: number) => { const n = noiseOf(seed), l = lp1(380); return norm(make(len, (t) => (l(n()) * 2 + 0.4 * Math.sin(TAU * 48 * t)) * (0.5 + 0.5 * Math.max(0, Math.sin(TAU * 24 * t))) * env(t, 0.3, 0.6, len)), 0.5); };
const shutter = () => { const n = noiseOf(41), h = hp1(2500); const one = (s: number) => (s < 0 ? 0 : h(n()) * Math.exp(-s / 0.008)); return norm(make(0.2, (t) => one(t) + 0.8 * one(t - 0.07)), 0.5); };
const fwip = () => { const n = noiseOf(42), f = bp(2); return norm(make(0.3, (t) => f(n(), 4000 - 3200 * t / 0.3) * Math.sin(Math.PI * t / 0.3)), 0.5); };
const murmur = (len: number, seed: number) => { const n = noiseOf(seed), f = bp(0.7); return norm(make(len, (t) => f(n(), 600 + 200 * Math.sin(t * 3)) * (0.7 + 0.3 * Math.sin(t * 2.3)) * env(t, 0.6, 0.6, len)), 0.45); };
const cheer = (len: number, seed: number) => { const n = noiseOf(seed), f = bp(0.6); return norm(make(len, (t) => f(n(), 1100 + 300 * Math.sin(t * 7)) * env(t, 0.08, 1.2, len) * (1 + 0.3 * Math.sin(TAU * 4 * t))), 0.55); };
const inhale = (len: number) => { const n = noiseOf(43), f = bp(1.5); return norm(make(len, (t) => f(n(), 900 + 1800 * t / len) * (t / len) ** 1.5), 0.5); };
const bellow = (len: number) => { let ph = 0; const n = noiseOf(44), l = lp1(1800); return norm(make(len, (t) => { const u = t / len; ph += (TAU * (140 + 60 * u)) / SR; return (Math.tanh(3 * Math.sin(ph)) * 0.6 + 0.4 * l(n())) * env(t, 0.08, 0.3, len) * (1 + 0.15 * Math.sin(TAU * 7 * t)); }), 0.6); };
const tink = (f0: number) => norm(make(1.2, (t) => (Math.sin(TAU * f0 * t) + 0.5 * Math.sin(TAU * 2.76 * f0 * t) * Math.exp(-t / 0.15) + 0.3 * Math.sin(TAU * 5.4 * f0 * t) * Math.exp(-t / 0.05)) * Math.exp(-t / 0.4)), 0.5);
const creak = (seed: number) => { const n = noiseOf(seed); let ph = 0; return norm(make(0.6, (t) => { ph += (TAU * (60 + 40 * Math.sin(t * 11))) / SR; return (Math.sin(ph) > 0.7 ? 1 : 0) * 0.6 * (1 + 0.3 * n()) * env(t, 0.03, 0.2, 0.6); }), 0.45); };
const buzz = (len: number) => norm(make(len, (t) => Math.sign(Math.sin(TAU * 100 * t)) * 0.3 * (Math.sin(t * 47) > -0.2 ? 1 : 0.1) * env(t, 0.05, 0.1, len)), 0.35);
const burstGlass = () => { const n = noiseOf(45), h = hp1(3500), l = lp1(200); return norm(make(2.2, (t) => h(n()) * Math.exp(-t / 0.45) * (0.6 + 0.4 * Math.sin(TAU * 31 * t * (1 + t))) + 1.4 * l(n()) * Math.exp(-t / 0.15) + 0.8 * Math.sin(TAU * 55 * t) * Math.exp(-t / 0.2)), 0.9); };
const powerDown = () => { let ph = 0; return norm(make(1.4, (t) => { ph += (TAU * (220 * Math.exp(-t * 2.2) + 30)) / SR; return Math.sin(ph) * Math.exp(-t / 0.6); }), 0.5); };
const mbeek = () => { let ph = 0; return norm(make(0.9, (t) => { ph += (TAU * (380 + 30 * Math.sign(Math.sin(TAU * 22 * t)))) / SR; return (Math.sin(ph) + 0.6 * Math.sin(2 * ph) + 0.3 * Math.sin(3 * ph)) * env(t, 0.03, 0.3, 0.9); }), 0.5); };
const giggle = () => { let ph = 0; return norm(make(0.8, (t) => { ph += (TAU * (1300 + 400 * Math.sin(TAU * 9 * t))) / SR; return Math.sin(ph) * Math.max(0, Math.sin(TAU * 7 * t)) * env(t, 0.02, 0.2, 0.8); }), 0.4); };
const whisper = (len: number) => { const n = noiseOf(46), f = bp(1.8); return norm(make(len, (t) => f(n(), 3200 + 1400 * Math.sin(t * 17)) * Math.max(0, Math.sin(TAU * 4.5 * t)) * env(t, 0.05, 0.2, len)), 0.45); };
const plopHome = (m: number) => { const f = hz(m); return norm(make(0.35, (t) => Math.sin(TAU * f * (1 + 0.5 * Math.exp(-t / 0.02)) * t) * Math.exp(-t / 0.08)), 0.5); };
const pump = (seed: number) => { const n = noiseOf(seed), f = bp(1.2); const one = (s: number) => (s < 0 || s > 0.18 ? 0 : f(n(), 1800) * Math.sin(Math.PI * s / 0.18)); return norm(make(0.6, (t) => one(t) + one(t - 0.22)), 0.45); };
const flare = (seed: number) => { const n = noiseOf(seed), l = lp1(1200); return norm(make(1.0, (t) => l(n()) * Math.exp(-t / 0.35) * Math.min(1, t / 0.02)), 0.5); };
const rooster = () => { let ph = 0; return norm(make(1.6, (t) => { const f = t < 0.2 ? 600 : t < 0.5 ? 780 : t < 1.1 ? 880 - 60 * (t - 0.5) : 700 - 200 * (t - 1.1); ph += (TAU * f) / SR; return (Math.sin(ph) + 0.5 * Math.sin(2 * ph)) * (t < 0.18 || t > 0.22 ? 1 : 0) * env(t, 0.02, 0.3, 1.6); }), 0.45); };

// ---- this video's music ----
const marimba = (m: number) => { const f = hz(m); return norm(make(0.6, (t) => (Math.sin(TAU * f * t) + 0.35 * Math.sin(TAU * 3.93 * f * t) * Math.exp(-t / 0.03)) * Math.exp(-t / 0.28) * Math.min(1, t / 0.002)), 0.6); };
const pizz = (m: number) => { const f = hz(m), l = lp1(700); return norm(make(0.7, (t) => l([1, 2, 3, 4, 5].reduce((s, k) => s + Math.sin(TAU * k * f * t) * Math.exp(-t * k * 3) / k, 0)) * Math.exp(-t / 0.3)), 0.6); };
const shaker = (seed: number) => { const n = noiseOf(seed), h = hp1(6000); return norm(make(0.09, (t) => h(n()) * env(t, 0.015, 0.06, 0.09)), 0.35); };
const dung = () => { let ph = 0; return norm(make(0.45, (t) => { ph += (TAU * (90 + 70 * Math.exp(-t / 0.04))) / SR; return Math.sin(ph) * Math.exp(-t / 0.18); }), 0.6); };
const tak = (seed: number) => { const n = noiseOf(seed), f = bp(4); return norm(make(0.12, (t) => (f(n(), 2600) + 0.5 * Math.sin(TAU * 520 * t)) * Math.exp(-t / 0.025)), 0.5); };
const celesta = (m: number, len: number) => { const f = hz(m); return norm(make(len, (t) => (Math.sin(TAU * f * t) + 0.4 * Math.sin(TAU * 2 * f * t) * Math.exp(-t / 0.3) + 0.25 * Math.sin(TAU * 3.98 * f * t) * Math.exp(-t / 0.08)) * Math.exp(-t / (len * 0.6)) * Math.min(1, t / 0.003)), 0.55); };
const snap = (seed: number) => { const n = noiseOf(seed), f = bp(2.5); const one = (s: number) => (s < 0 ? 0 : f(n(), 2300) * Math.exp(-s / 0.01)); return norm(make(0.12, (t) => one(t) + 0.5 * one(t - 0.008)), 0.45); };
const drone = (len: number) => { const l = lp1(260); let a = 0, b = 0, c = 0; return norm(make(len, (t) => { a += hz(29) / SR; b += (hz(36) * 1.003) / SR; c += (hz(41) * 0.997) / SR; const saw = (p: number) => 2 * (p % 1) - 1; return l(saw(a) + 0.7 * saw(b) + 0.4 * saw(c)) * env(t, 1.2, 1.5, len) * (0.8 + 0.2 * Math.sin(TAU * 0.25 * t)); }), 0.6); };
/** DAY and LAMPS: F major, a four-chord ostinato per bar (F, Bb, C, F/A), eighths */
const OSTI = [[65, 69, 72, 69], [65, 70, 74, 70], [67, 72, 76, 72], [65, 69, 72, 77]];
const BASS = [41, 46, 48, 45];
/** SHY: the celesta tune (quarters at 72 bpm), F minor rising to F major */
const SHY = [77, 80, 84, 82, 80, 77, 75, 77, 80, 82, 84, -1, 84, 85, 84, 82, 80, 81, 84, 89];
/** LAMPS: the celesta's tune over the ostinato (eighths at 92 bpm, -1 a rest) */
const TUNE = [84, -1, 81, 84, 86, -1, 84, 81, 82, 86, 89, -1, 88, 86, 84, -1, 84, 88, 91, 89, 88, -1, 84, 81, 81, 84, 86, 84, 89, -1, -1, -1];
function music(tr: [Buf, Buf], seconds: number, mute: (t: number) => boolean) {
  const cache = new Map<string, Buf>(), c = (k: string, mk: () => Buf) => { let x = cache.get(k); if (!x) { x = mk(); cache.set(k, x); } return x; };
  const day = (t0: number, t1: number, full: boolean) => {
    const E = 60 / 92 / 2;
    for (let i = 0, t = t0; t < t1; i++, t = t0 + i * E) {
      if (mute(t)) continue;
      const bar = Math.floor(i / 8), step = i % 8, ch = OSTI[bar % 4], fade = t < LOOP_AT - 0.4 ? 1 : 0.35;
      place(tr, c(`m${ch[step % 4]}`, () => marimba(ch[step % 4])), t, 0.12 * fade, step % 2 ? 0.35 : -0.35);
      if (step === 0 || step === 4) place(tr, c(`p${BASS[bar % 4]}`, () => pizz(BASS[bar % 4])), t, 0.22 * fade);
      if (step % 2 === 1) place(tr, c(`s${step}`, () => shaker(60 + step)), t, 0.06 * fade, 0.3);
      if (full) { if (step === 2 || step === 6) place(tr, c("snap", () => snap(70)), t, 0.1 * fade, -0.2); const m = TUNE[i % TUNE.length]; if (m > 0) place(tr, c(`c${m}`, () => celesta(m, E * 2.4)), t, 0.1 * fade, 0.15); }
    }
  };
  day(0, T.tiap, false);
  // CONTEST: 132 bpm, the kendang and the marimba twice as busy, the bass on the beat
  const Q = 60 / 132 / 2;
  for (let i = 0, t = T.tiap; t < T.bohlam; i++, t = T.tiap + i * Q) {
    if (mute(t)) continue;
    const bar = Math.floor(i / 8), step = i % 8, ch = OSTI[bar % 4];
    place(tr, c(`m${ch[(step * 3) % 4] + 12}`, () => marimba(ch[(step * 3) % 4] + 12)), t, 0.09, step % 2 ? 0.4 : -0.4);
    if ([0, 3, 4].includes(step)) place(tr, c("dung", dung), t, 0.24);
    if ([2, 6, 7].includes(step)) place(tr, c(`tak${step}`, () => tak(80 + step)), t, 0.12, step === 7 ? 0.4 : -0.2);
    if (step === 0) place(tr, c(`p${BASS[bar % 4]}`, () => pizz(BASS[bar % 4])), t, 0.22);
  }
  // DARK: the drone from "Prang" to "Begitu"; SHY: the celesta from "Terus"
  if (!mute(T.prang + 0.4)) place(tr, drone(T.begitu - T.prang + 0.6), T.prang + 0.4, 0.5);
  const S = 60 / 72;
  SHY.forEach((m, k) => { const t = T.terus + 0.3 + k * S; if (m > 0 && t < T.begitu && !mute(t)) place(tr, c(`c${m}`, () => celesta(m, S * 1.8)), t, 0.14, (k % 3 - 1) * 0.3); });
  // LAMPS: the day music back, full, to the end (soft in the loop-back)
  day(T.begitu, seconds, true);
}

const MUSIC_RMS = 0.032, FX_PEAK = 0.42;   // the loudest effect (the burst): 0.42 keeps the encode under -1 dBTP (DESIGN.md 14 j, l)
/** the video's own sound: [left, right] at 48 kHz (render.mjs mixes it under the voice, B147) */
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const tr = track(seconds), mus = track(seconds);
  // the held breath (B71): 0.5 s of nothing before "Bohlam" (the beat "gelap"), then the tink of the rings on the glass
  const h0 = T.bohlam - 0.5, hush = (t: number) => t > h0 && t < T.bohlam;
  music(mus, seconds, (t) => t > h0 && t < T.prang + 0.3);
  const at = (b: Buf, t: number, vol: number, pan = 0) => place(tr, b, t, vol, pan);
  CUTS.forEach((t, i) => { if (!hush(t - 0.05) && !hush(t)) at(swish(100 + i), t - 0.05, 0.08, i % 2 ? 0.4 : -0.4); });
  // the hook: the shadows' chatter; the shy one ducks
  at(babble(T.dan0 - T.bayangan0, 1, 1.1), T.bayangan0, 0.2, -0.3); at(babble(T.dan0 - T.bisa0, 2, 0.9), T.bisa0, 0.16, 0.3); at(fwip(), T.kerjanya + 0.3, 0.2);
  // the town at work: snores, the bread shout is the voice, a buyer's babble; the parking whistle and the scooter; the meeting's babble
  at(snore(3), T.harjo0 + 0.2, 0.2, -0.2); at(snore(4), T.bangun, 0.2, -0.2);
  at(priit(), T.ucok0 + 0.4, 0.22, 0.3); at(putter(3.2, 5), T.ucok0, 0.2, 0.3); at(snore(6), T.tidur, 0.22, 0.1);
  at(babble(T.aturan - T.bayangannya, 7, 1.0), T.bayangannya, 0.18, 0.2);
  // the limit: a shadow slips (a fwip out and back)
  at(fwip(), T.lepas1 + 0.1, 0.18, -0.2); at(plopHome(79), T.makanya + 0.4, 0.15);
  // the shy one: a greeting's babble, the fwip into the shoe; the shutter; Bang Ucok's shadow laughs (babble, high)
  at(babble(1.0, 8, 1.2), T.disapa, 0.16, 0.3); at(fwip(), T.masuk + 0.1, 0.25); at(shutter(), T.cuma1 - 0.2, 0.3); at(babble(1.4, 9, 1.4), T.bayKok, 0.15, 0.2);
  // the contest: the crowd, the breath, the bellow
  at(murmur(T.bayUcok - T.tiap, 10), T.tiap, 0.2); at(cheer(1.6, 11), T.bayUcok, 0.2, -0.2); at(inhale(T.dan2 - T.tarik), T.tarik, 0.22); at(bellow(h0 - T.dan2 - 0.05), T.dan2, 0.32);
  // the bulb: the tink on the beat, the creaks, the flicker's buzz, the burst, the power going
  at(tink(2100), T.bohlam, 0.3); at(creak(12), T.retak, 0.3, 0.1); at(creak(13), T.satu1 + 0.1, 0.3, -0.1); at(tink(2600), T.satu1 + 0.05, 0.2); at(creak(14), T.dua + 0.1, 0.32, 0.1); at(buzz(T.prang - T.dua), T.dua, 0.2);
  at(burstGlass(), T.prang - 0.02, 1.0); at(powerDown(), T.prang + 0.25, 0.35);
  // the dark: the lost shadows' babble from every side, the goat, Pak RT's shadow at its meeting
  for (let k = 0; k < 6; k++) at(babble(T.bayHarjo - T.ribuan + 0.5, 20 + k, 0.8 + k * 0.1), T.ribuan + k * 0.3, 0.09, (k / 5) * 1.6 - 0.8);
  at(mbeek(), T.kambing + 0.1, 0.28, 0.3); at(babble(T.terus - T.bayRT, 30, 0.95), T.bayRT, 0.16, 0.3);
  // the shoe: a giggle; the whisper; the plops as each shadow comes home; the cheer
  at(giggle(), T.geli - 0.4, 0.22); at(whisper(T.satu2 - T.bisik), T.bisik, 0.18, 0.2);
  RETURNS.forEach(([, t0], k) => at(plopHome(76 + (k % 5) * 2), t0 + 1.3, 0.12, ((k % 3) - 1) * 0.5));
  at(cheer(2.6, 31), T.begitu + 1.5, 0.22);
  // the petromaks: pumps and flares round the crowd
  for (let k = 0; k < 5; k++) { at(pump(40 + k), T.satuKota + k * 0.3 - 0.3, 0.1, (k % 3 - 1) * 0.5); at(flare(50 + k), T.satuKota + k * 0.3, 0.12, (k % 3 - 1) * 0.5); }
  // the morning: the rooster
  at(rooster(), T.besok + 0.1, 0.22, -0.4);
  // levels against the voice: the music about 13 dB under it, the effects' loudest hit at FX_PEAK
  const rms = (a: Buf) => { let q = 0, n = 0; for (const v of a) if (v) { q += v * v; n++; } return Math.sqrt(q / (n || 1)) || 1; };
  let pk = 0; for (const ch of tr) for (const v of ch) pk = Math.max(pk, Math.abs(v));
  const gm = MUSIC_RMS / rms(mus[0]), gf = FX_PEAK / (pk || 1);
  // the hush gates the whole own track (B71): it fades out over 60 ms before h0 and stays silent until the beat ("Bohlam")
  const fade = 0.06, gate = (t: number) => (t < h0 - fade || t >= T.bohlam ? 1 : t < h0 ? (h0 - t) / fade : 0);
  for (let ch = 0; ch < 2; ch++) for (let i = 0; i < tr[ch].length; i++) tr[ch][i] = (tr[ch][i] * gf + mus[ch][i] * gm) * gate(i / SR);
  return tr;
}
