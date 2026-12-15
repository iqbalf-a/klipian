/* The sound of "Di kota ini, hujan cuma turun di atas orang yang bohong" (B147: Blok Town's own sound, nothing from the catalogue): every effect and the
   music are synthesised here with src/blocky/synth.ts and placed on the voice's words (through cast.ts, B111). The music follows the weather:
   TOWN, the liars and the dry one: 100 bpm in D major, a ukulele strum (four plucks a chord), a tuba bass on the beat, finger cymbals on the offbeat;
   DRY (from "Terus datang kemarau"): 84 bpm in D minor, a lonely reed (a harmonica-like square tone with vibrato) over a slow bass, cicadas under it;
   LIE-TOGETHER (from "Pak Camat"): the TOWN groove a tone up (E major), brass stabs on "Ayo"; SAVINGS (from "Terus aku inget"): a soft pad and a bass that
   climbs a note a rung while he climbs; it holds its breath for 0.5 s before "Langit" (the signature beat "badai", B71), then the thunder; STORM: the rain's
   roar, a low drum roll; JOY (from "Waduk penuh"): 116 bpm in D major, the ukulele and tuba with a cowbell and the brass, the town dancing; DRY again
   (from "Sekarang"): the reed alone; on "habis" one drop and a wah-wah horn falling.
   Its tempi, keys and instruments are new to the channel (B60: the last videos used 72, 76, 88, 92, 96, 108, 124 and 132 bpm, marimba, pizzicato,
   celesta, kendang, felt piano, music box, toy chiptune). The effects, each made for this video and named new: a soft whoosh on every cut, the light
   patter of a small cloud, the heavy indoor pour, the guard's dozing breath and his radio's squelch, the umbrella's pop, the bucket's slosh, a cloud's
   puff as it appears, the kids' "hihi", the kerupuk's crunch, the piggy bank's rattle, the board's clacks, the cicadas, the catfish's fin flaps, the
   crowd's yell, a single drop's "tes", the ladder's clang, his teeth's chatter, the gust before the storm, the thunder and the crack, the downpour,
   the cascade into the reservoir, the catfish leaping, the town's hooray, the wah-wah horn. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { bp, env, hat, hp1, hz, lp1, make, noiseOf, norm, place, pluck, SR, TAU, track, type Buf } from "../../src/blocky/synth.ts";
import { CUTS, LIARS, LOOP_AT, T } from "./cast.ts";

/** no catalogue effects: the whole sound is `own` (B147) */
export function sfx(_story: StoryT): SfxEvent[] { return []; }

// ---- this video's effects ----
const whoosh = (seed: number) => { const n = noiseOf(seed), f = bp(1.4); return norm(make(0.15, (t) => f(n(), 700 + 4200 * t / 0.15) * Math.sin(Math.PI * t / 0.15)), 0.5); };
const patter = (len: number, seed: number, heavy = 0) => { const n = noiseOf(seed), h = hp1(1800 - 900 * heavy), l = lp1(5000), r = noiseOf(seed + 1);
  return norm(make(len, (t) => (l(h(n())) * (0.6 + 0.4 * heavy) + (r() > 0.995 - 0.01 * heavy ? r() * 2 : 0)) * env(t, 0.25, 0.4, len)), 0.5); };
const doze = (seed: number) => { const n = noiseOf(seed), l = lp1(420); return norm(make(1.4, (t) => { const u = t / 1.4; return l(n()) * (0.7 + 0.3 * Math.sin(TAU * 26 * t)) * Math.sin(Math.PI * Math.min(1, u / 0.6)) * (u < 0.6 ? 1 : 0); }), 0.45); };
const squelch = () => { const n = noiseOf(61), f = bp(2); return norm(make(0.5, (t) => (t < 0.12 ? f(n(), 2400) : t < 0.16 ? 0 : 0.5 * f(n(), 1600)) * env(t, 0.005, 0.08, 0.5)), 0.45); };
const pop = () => { const n = noiseOf(62), l = lp1(900); return norm(make(0.25, (t) => (l(n()) * 2 + Math.sin(TAU * 140 * t)) * Math.exp(-t / 0.05)), 0.5); };
const slosh = (seed: number) => { const n = noiseOf(seed), f = bp(1.2); return norm(make(0.5, (t) => f(n(), 800 + 450 * Math.sin(t * 12)) * Math.sin(Math.PI * t / 0.5)), 0.45); };
const puff = (seed: number) => { const n = noiseOf(seed), l = lp1(700); return norm(make(0.35, (t) => l(n()) * Math.sin(Math.PI * t / 0.35) + 0.3 * Math.sin(TAU * (300 - 400 * t) * t) * Math.exp(-t / 0.1)), 0.45); };
const hihi = (seed: number) => { let ph = 0; return norm(make(0.9, (t) => { ph += (TAU * (900 + 250 * Math.sin(TAU * 8 * t) + 80 * seed)) / SR; return Math.sin(ph) * Math.max(0, Math.sin(TAU * 6 * t)) * env(t, 0.02, 0.2, 0.9); }), 0.4); };
const crunch = () => { const n = noiseOf(63), h = hp1(1500); const one = (s: number) => (s < 0 ? 0 : h(n()) * Math.exp(-s / 0.02)); return norm(make(0.35, (t) => one(t) + 0.8 * one(t - 0.07) + 0.6 * one(t - 0.15)), 0.5); };
const rattle = () => { const n = noiseOf(64); return norm(make(0.8, (t) => { const k = Math.floor(t * 22); return (k % 2 ? 1 : -1) * Math.sin(TAU * 3100 * t) * Math.exp(-(t * 22 - k) / 0.2) * 0.6 + 0.2 * n() * Math.exp(-(t * 22 - k) / 0.1); }), 0.4); };
const clack = () => { const n = noiseOf(65), f = bp(5); return norm(make(0.06, (t) => (f(n(), 3200) + 0.4 * Math.sin(TAU * 900 * t)) * Math.exp(-t / 0.012)), 0.4); };
const cicada = (len: number, seed: number) => { const n = noiseOf(seed), f = bp(6); return norm(make(len, (t) => f(n(), 5200) * (0.5 + 0.5 * Math.sign(Math.sin(TAU * 42 * t))) * (0.7 + 0.3 * Math.sin(TAU * 0.4 * t + seed)) * env(t, 0.6, 0.6, len)), 0.4); };
const flap = (len: number, seed: number) => { const n = noiseOf(seed), f = bp(1.5); return norm(make(len, (t) => f(n(), 1300) * Math.max(0, Math.sin(TAU * 13 * t)) * env(t, 0.05, 0.1, len)), 0.4); };
const yell = (len: number, seed: number) => { const n = noiseOf(seed), f = bp(0.7); let ph = 0; return norm(make(len, (t) => { ph += (TAU * (210 + 40 * Math.sin(t * 5))) / SR; return (f(n(), 900 + 300 * Math.sin(t * 8)) + 0.25 * Math.tanh(2 * Math.sin(ph))) * env(t, 0.05, 0.4, len); }), 0.5); };
const tes = (m: number) => { const f = hz(m); return norm(make(0.4, (t) => Math.sin(TAU * f * (1 + 0.6 * Math.exp(-t / 0.015)) * t) * Math.exp(-t / 0.09)), 0.5); };
const clang = (seed: number) => norm(make(0.35, (t) => (Math.sin(TAU * 820 * t) + 0.6 * Math.sin(TAU * 1370 * t) + 0.3 * Math.sin(TAU * 2210 * t) + 0.3 * noiseOf(seed)() * Math.exp(-t / 0.01)) * Math.exp(-t / 0.08)), 0.4);
const chatter = (len: number) => { const n = noiseOf(66), h = hp1(2500); return norm(make(len, (t) => h(n()) * Math.max(0, Math.sin(TAU * 18 * t)) ** 6 * env(t, 0.05, 0.1, len)), 0.4); };
const gust = (len: number) => { const n = noiseOf(67), f = bp(0.8); return norm(make(len, (t) => f(n(), 250 + 500 * (t / len)) * env(t, len * 0.6, 0.2, len)), 0.5); };
const thunder = (len: number, seed: number) => { const n = noiseOf(seed), l = lp1(180), l2 = lp1(900); return norm(make(len, (t) => (1.6 * l(n()) + 0.6 * l2(n()) * Math.exp(-t / 0.25)) * Math.exp(-t / (len * 0.4)) * (1 + 0.5 * Math.sin(TAU * 3 * t))), 0.9); };
const crack = () => { const n = noiseOf(68), h = hp1(2000); return norm(make(0.5, (t) => h(n()) * Math.exp(-t / 0.06) * (Math.sin(TAU * 60 * t) > 0 ? 1 : 0.4)), 0.8); };
const cascade = (len: number) => { const n = noiseOf(69), l = lp1(1100), b = lp1(160); return norm(make(len, (t) => (l(n()) + 0.8 * b(n())) * env(t, 0.3, 0.8, len)), 0.6); };
const leap = (seed: number) => { const n = noiseOf(seed), f = bp(1.1); return norm(make(0.5, (t) => f(n(), 1800 - 1400 * t) * Math.exp(-t / 0.12) + 0.5 * Math.sin(TAU * (500 - 300 * t) * t) * Math.exp(-t / 0.05)), 0.45); };
const hooray = (len: number, seed: number) => { const n = noiseOf(seed), f = bp(0.6); return norm(make(len, (t) => f(n(), 1200 + 400 * Math.sin(t * 6)) * env(t, 0.1, 1.0, len) * (1 + 0.3 * Math.sin(TAU * 5 * t))), 0.55); };
const wahwah = () => { let ph = 0; const NOTES = [62, 61, 60, 59]; return norm(make(2.0, (t) => { const k = Math.min(3, Math.floor(t / 0.42)), f = hz(NOTES[k]) * (k === 3 ? 1 + 0.02 * Math.sin(TAU * 7 * t) : 1); ph += (TAU * f) / SR; const lt = t - k * 0.42, wah = 0.5 + 0.5 * Math.sin(Math.PI * Math.min(1, lt / 0.4));
  return Math.tanh(2.5 * Math.sin(ph)) * (0.4 + 0.6 * wah) * env(lt, 0.02, 0.1, k === 3 ? 0.8 : 0.42); }), 0.5); };

// ---- this video's music ----
const uke = (m: number) => pluck(m, 0.45, 0.55);
const tuba = (m: number, len = 0.45) => { const f = hz(m), l = lp1(500); return norm(make(len, (t) => l(Math.tanh(2 * Math.sin(TAU * f * t)) + 0.4 * Math.sin(TAU * 2 * f * t)) * env(t, 0.02, 0.15, len)), 0.6); };
const zill = (seed: number) => norm(make(0.5, (t) => (Math.sin(TAU * 3300 * t) + 0.6 * Math.sin(TAU * 4870 * t) + 0.3 * noiseOf(seed)() * Math.exp(-t / 0.005)) * Math.exp(-t / 0.12)), 0.35);
const reed = (m: number, len: number) => { const f = hz(m); let ph = 0; return norm(make(len, (t) => { ph += (TAU * f * (1 + 0.012 * Math.sin(TAU * 5.5 * t))) / SR; const s = Math.sin(ph); return (0.6 * Math.sign(s) * Math.abs(s) ** 0.4 + 0.4 * s) * env(t, 0.05, 0.25, len); }), 0.45); };
const brass = (m: number, len = 0.35) => { const f = hz(m); let a = 0; const l = lp1(1800); return norm(make(len, (t) => { a += f / SR; return l(2 * (a % 1) - 1 + 0.6 * (2 * ((a * 1.005) % 1) - 1)) * env(t, 0.015, 0.12, len); }), 0.55); };
const cowbell = () => norm(make(0.25, (t) => (Math.sign(Math.sin(TAU * 560 * t)) + Math.sign(Math.sin(TAU * 845 * t))) * Math.exp(-t / 0.06)), 0.35);
const pad = (m: number, len: number) => { let a = 0, b = 0; const l = lp1(900); return norm(make(len, (t) => { a += hz(m) / SR; b += (hz(m + 7) * 1.003) / SR; return l((2 * (a % 1) - 1) + 0.7 * (2 * (b % 1) - 1)) * env(t, 0.6, 0.6, len); }), 0.5); };
/** TOWN: D major, I-vi-IV-V (D, Bm, G, A), a strum of four plucks per beat-pair */
const CH = [[62, 66, 69, 74], [59, 62, 66, 71], [55, 59, 62, 67], [57, 61, 64, 69]];
const BS = [38, 35, 43, 45];
/** DRY: the reed's tune in D minor (quarters at 84 bpm, -1 a rest) */
const LONE = [74, -1, 72, 69, 70, -1, 69, 65, 67, -1, 65, 62, 64, -1, -1, -1];
function music(tr: [Buf, Buf], seconds: number, mute: (t: number) => boolean) {
  const cache = new Map<string, Buf>(), c = (k: string, mk: () => Buf) => { let x = cache.get(k); if (!x) { x = mk(); cache.set(k, x); } return x; };
  const groove = (t0: number, t1: number, bpm: number, up: number, joy: boolean) => {
    const E = 60 / bpm / 2;
    for (let i = 0, t = t0; t < t1; i++, t = t0 + i * E) {
      if (mute(t)) continue;
      const bar = Math.floor(i / 8), step = i % 8, ch = CH[bar % 4], fade = t < LOOP_AT - 0.4 ? 1 : 0.35;
      if (step % 2 === 0 || joy) ch.forEach((m, k) => place(tr, c(`u${m + up}`, () => uke(m + up)), t + k * 0.012, 0.07 * fade, k % 2 ? 0.3 : -0.3));
      if (step % 2 === 0) place(tr, c(`b${BS[bar % 4] + up}${step}`, () => tuba(BS[bar % 4] + up + (step === 4 ? 7 : 0))), t, 0.22 * fade);
      if (step % 2 === 1) place(tr, c("z", () => zill(70)), t, 0.05 * fade, 0.4);
      if (joy) { if (step % 4 === 2) place(tr, c("cb", cowbell), t, 0.08 * fade, -0.3); if (step === 0) place(tr, c(`br${ch[2] + up}`, () => brass(ch[2] + up + 12)), t, 0.1 * fade, 0.2); if (step % 2 === 1) place(tr, c("hh", () => hat(71)), t, 0.05 * fade); }
    }
  };
  const dry = (t0: number, t1: number) => { const Q = 60 / 84;
    for (let i = 0, t = t0; t < t1; i++, t = t0 + i * Q) { if (mute(t)) continue; const m = LONE[i % LONE.length]; if (m > 0) place(tr, c(`r${m}`, () => reed(m, Q * 1.6)), t, 0.12, 0.15); if (i % 4 === 0) place(tr, c(`bd${i % 8}`, () => tuba(i % 8 ? 41 : 38, Q * 3)), t, 0.16); } };
  groove(0, T.terus0, 100, 0, false);
  dry(T.terus0, T.pak1);
  groove(T.pak1, T.terus1, 100, 2, false);
  if (!mute(T.ayo)) [64, 68, 71].forEach((m, k) => place(tr, brass(m + 12, 0.6), T.ayo + k * 0.01, 0.14));
  // SAVINGS: a pad, then a bass note per rung while he climbs (a scale up)
  place(tr, pad(50, T.aku2 - T.terus1), T.terus1, 0.18);
  const climb = [38, 40, 42, 43, 45, 47, 49, 50, 52, 54, 55, 57];
  climb.forEach((m, k) => { const t = T.aku2 + k * ((T.terus2 - T.aku2) / climb.length); if (!mute(t)) place(tr, c(`cl${m}`, () => tuba(m, 0.3)), t, 0.2); });
  place(tr, pad(53, T.langit1 - 0.5 - T.terus2), T.terus2, 0.2);
  // STORM: a low roll under the rain, rising
  for (let t = T.hitam; t < T.waduk3; t += 0.09) if (!mute(t)) place(tr, c("roll", () => tuba(26, 0.12)), t, 0.08 + 0.12 * ((t - T.hitam) / (T.waduk3 - T.hitam)));
  groove(T.waduk3, T.sekarang, 116, 0, true);
  dry(T.sekarang, seconds);
}

const MUSIC_RMS = 0.032, FX_PEAK = 0.42;   // the loudest effect (the thunder): 0.42 keeps the encode under -1 dBTP (DESIGN.md 14 j, l)
/** the video's own sound: [left, right] at 48 kHz (render.mjs mixes it under the voice, B147) */
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const tr = track(seconds), mus = track(seconds);
  // the held breath (B71): 0.5 s of nothing before "Langit" (the beat "badai"), then the gust and the thunder
  const h0 = T.langit1 - 0.5, hush = (t: number) => t > h0 && t < T.langit1;
  music(mus, seconds, (t) => t > h0 && t < T.langit1 + 0.4);
  const at = (b: Buf, t: number, vol: number, pan = 0) => place(tr, b, t, vol, pan);
  CUTS.forEach((t, i) => { if (!hush(t - 0.05) && !hush(t)) at(whoosh(100 + i), t - 0.05, 0.07, i % 2 ? 0.4 : -0.4); });
  // the hook: the small clouds' patter; a slosh in the bucket
  at(patter(T.satpam, 1), 0, 0.12, -0.2); at(slosh(2), T.orang0 + 0.3, 0.16, 0.2);
  // the guard: dozing, the radio, the cloud's puff and patter
  at(doze(3), T.satpam + 0.1, 0.2); at(squelch(), T.bilang0 - 0.15, 0.22, 0.2); at(puff(4), T.posnya - 0.15, 0.2); at(patter(T.bang0 - T.posnya, 5), T.posnya, 0.16);
  // Bang Dodi: the indoor pour
  at(puff(6), T.kamarnya - 0.1, 0.22); at(patter(T.toko - T.kamarnya + 0.2, 7, 1), T.kamarnya, 0.26);
  // the umbrella shop: the pop, the patter on the cloth; the bucket walker's slosh
  at(pop(), T.pelanggan + 0.2, 0.25, 0.1); at(patter(T.orang1 - T.toko, 8), T.toko, 0.12, 0.1);
  at(patter(T.cuma0 - T.orang2, 9), T.orang2, 0.13, -0.1); at(slosh(10), T.ember, 0.22);
  // the limit: the roof clouds' far rain fading; the water draining
  at(patter(T.langit0 - T.cuma0, 11), T.cuma0, 0.1); at(cascade(1.4), T.waduk0 + 0.2, 0.08); at(flap(1.2, 12), T.kering1 + 0.6, 0.15);
  // the dry one: the kids' hihi, the kerupuk's crunch, Bang Dodi's slosh, the piggy bank's rattle
  at(hihi(1), T.anak + 0.3, 0.18, 0.3); at(hihi(2), T.anak + 0.7, 0.15, 0.4); at(crunch(), T.kerupuk + 0.4, 0.22, 0.2); at(slosh(13), T.bang1 + 0.3, 0.16, 0.2); at(rattle(), T.dia + 0.1, 0.22);
  // the dry season: cicadas through it, the board's clacks, the catfish's flapping
  at(cicada(T.pak1 - T.terus0, 14), T.terus0, 0.12, -0.3);
  for (let k = 0; k < 14; k++) at(clack(), T.sembilan + k * ((T.hari - T.sembilan) / 14), 0.12);
  at(flap(T.pak1 - T.lele0, 15), T.lele0, 0.16, 0.2);
  // lying together: the crowd's yells, a puff and a "tes" per lie cloud, Pak Camat's; one drop each at "gerimis"
  at(yell(T.bahkan - T.semua, 16), T.semua, 0.2);
  LIARS.forEach((_, i) => { const t0 = T.semua + 0.15 + i * ((T.bahkan - 0.6 - T.semua) / LIARS.length); at(puff(20 + i), t0, 0.08, ((i % 3) - 1) * 0.5); at(tes(84 + (i % 4)), t0 + 0.7, 0.12, ((i % 3) - 1) * 0.4); });
  at(puff(40), T.mulus + 0.1, 0.12); at(tes(86), T.mulus + 0.8, 0.2);
  for (let k = 0; k < 6; k++) at(tes(83 + k), T.gerimis1 + 0.45 + k * 0.04, 0.09, (k / 5) * 1.2 - 0.6);
  // the climb: the ladder's clangs, his teeth chattering at the top
  for (let k = 0; k < 9; k++) at(clang(41 + k), T.aku2 + 0.2 + k * ((T.terus2 - T.aku2) / 9), 0.1, 0.2);
  at(chatter(T.langit1 - 0.6 - T.hidupku), T.hidupku, 0.12);
  // the storm: the gust on the beat, the thunder, the crack, the downpour, the cascade
  at(thunder(1.8, 49), T.langit1, 0.55); at(gust(1.6), T.langit1, 0.3); at(thunder(2.6, 50), T.hitam - 0.2, 0.6); at(crack(), T.petir, 0.7); at(thunder(3.2, 51), T.petir + 0.1, 0.9);
  at(patter(T.waduk3 + 1.5 - T.dua1, 52, 1), T.dua1 - 0.1, 0.45); at(crack(), T.dua1 - 0.3, 0.4); at(cascade(T.waduk3 + 1.2 - T.tumpah), T.tumpah - 0.3, 0.35);
  // the end: the catfish leaping, the hooray, the piggy bank's rattle on "Kan"; the cicadas again, one drop and the wah-wah horn
  for (let k = 0; k < 5; k++) at(leap(53 + k), T.lele1 + 0.2 + k * 0.32, 0.14, (k % 3 - 1) * 0.4);
  at(hooray(T.joget + 1.0 - T.satu1, 58), T.satu1, 0.22); at(rattle(), T.kan + 0.1, 0.16);
  at(cicada(LOOP_AT - T.sekarang, 59), T.sekarang, 0.1, 0.3); at(puff(60), T.habis - 0.6, 0.12); at(tes(88), T.habis + 0.1, 0.25); at(wahwah(), T.habis + 0.3, 0.2);
  // levels against the voice: the music about 13 dB under it, the effects' loudest hit at FX_PEAK
  const rms = (a: Buf) => { let qq = 0, n = 0; for (const v of a) if (v) { qq += v * v; n++; } return Math.sqrt(qq / (n || 1)) || 1; };
  let pk = 0; for (const ch of tr) for (const v of ch) pk = Math.max(pk, Math.abs(v));
  const gm = MUSIC_RMS / rms(mus[0]), gf = FX_PEAK / (pk || 1);
  // the hush gates the whole own track (B71): it fades out over 60 ms before h0 and stays silent until the beat ("Langit")
  const fade = 0.06, gate = (t: number) => (t < h0 - fade || t >= T.langit1 ? 1 : t < h0 ? (h0 - t) / fade : 0);
  for (let ch = 0; ch < 2; ch++) for (let i = 0; i < tr[ch].length; i++) tr[ch][i] = (tr[ch][i] * gf + mus[ch][i] * gm) * gate(i / SR);
  return tr;
}
