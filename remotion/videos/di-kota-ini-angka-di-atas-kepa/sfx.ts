/* The sound of "Di kota ini, angka di atas kepala nunjukin seberapa jujur kamu" (B147: Blok Town's own sound, nothing from the catalogue): every effect and the music
   are synthesised here with src/blocky/synth.ts and placed on the voice's words (through cast.ts, B111). The music: a marimba-and-ukulele town tune at
   108 bpm in D major (a soft kick, a rim click, a shaker, a round sine bass and a mallet lead), in sections (DESIGN.md 14 j): tune A for the town and the
   bank, tune B from the run round the square (busier, climbing), B a tone up from the numbers landing; it stops for the rotor's death and the hang (the hush before the fall,
   B71) and comes back (A) after the landing. Its tempo, key, instruments and tune are new to the channel (B60).
   The effects, each made for this video: a soft air puff on every cut, a little "ting" when a number shows or lands (higher for a bigger number), the
   spinning sign's whirr that rises into a rotor's chop and dies away, the bank door's slide and its bonk, wallets snapping shut, a rattle for every
   number quivering, a toy horn for the waiting angkot, the clock's tick at four, the wind while he flies, a pop for each number blowing off, a goat's bleat,
   the scoreboard's clack, the clock's spring, the falling whistle and the BRUKKK (the strongest). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { bp, env, hat, hp1, hz, kick, lp1, make, noiseOf, norm, place, SR, TAU, tone, track, type Buf } from "../../src/blocky/synth.ts";
import { BONK_AT, BUMP_AT, CUTS, FLIGHTS, LOOP_AT, T, spinRate } from "./cast.ts";

/** no catalogue effects: the whole sound is `own` (B147) */
export function sfx(_story: StoryT): SfxEvent[] { return []; }

// ---- this video's effects ----
const puff = (len: number, f: number, seed: number) => { const n = noiseOf(seed), l = lp1(f); return norm(make(len, (t) => l(n()) * Math.sin(Math.PI * Math.min(1, t / len))), 0.7); };
const ting = (midi: number) => { const f = hz(midi); return norm(make(0.5, (t) => (Math.sin(TAU * f * t) + 0.4 * Math.sin(TAU * 2.76 * f * t) * Math.exp(-t / 0.05)) * Math.exp(-t / 0.16)), 0.6); };
const slideDoor = (open: boolean) => { const n = noiseOf(open ? 5 : 6), f = bp(1.2); return norm(make(0.45, (t) => f(n(), open ? 900 + 1400 * t : 2300 - 1400 * t) * env(t, 0.03, 0.12, 0.45) + (t > 0.38 ? 0.6 * Math.sin(TAU * 140 * t) * Math.exp(-(t - 0.38) / 0.03) : 0)), 0.6); };
const bonk = () => { let ph = 0; return norm(make(0.4, (t) => { ph += (TAU * (520 - 380 * Math.min(1, t / 0.15))) / SR; return Math.sin(ph) * Math.exp(-t / 0.1); }), 0.7); };
const snap = (seed: number) => { const n = noiseOf(seed), h = hp1(2500); return norm(make(0.09, (t) => h(n()) * Math.exp(-t / 0.012) + 0.4 * Math.sin(TAU * 1800 * t) * Math.exp(-t / 0.02)), 0.55); };
const horn = () => { const a = make(0.6, (t) => { const on = (t < 0.18 || (t > 0.26 && t < 0.5)) ? 1 : 0; return on * Math.tanh(3 * (Math.sin(TAU * 440 * t) + 0.6 * Math.sin(TAU * 554 * t))); }); return norm(a, 0.5); };
/** the spinning sign: a whirr whose pitch and chop follow the spin rate (a rotor when fast); len seconds from t0 */
const whirr = (t0: number, len: number) => { const n = noiseOf(9), f = bp(2.5); let ph = 0;
  return norm(make(len, (s) => { const r = spinRate(t0 + s); ph += (r / TAU) * 2 * TAU / SR; const chop = 0.5 + 0.5 * Math.sin(ph); return f(n(), 300 + r * 22) * (0.35 + 0.65 * chop * Math.min(1, r / 30)) * Math.min(1, r / 6) * env(s, 0.2, 0.3, len); }), 0.7); };
const wind = (len: number, seed: number) => { const n = noiseOf(seed), f = bp(0.7); return norm(make(len, (t) => f(n(), 500 + 300 * Math.sin(t * 1.3) + 200 * Math.sin(t * 0.37)) * env(t, 0.8, 1.2, len)), 0.6); };
const pop = (f: number) => { let ph = 0; return norm(make(0.12, (t) => { ph += (TAU * f * (1 + 4 * Math.exp(-t / 0.01))) / SR; return Math.sin(ph) * Math.exp(-t / 0.03); }), 0.6); };
const bleat = () => { let ph = 0; return norm(make(0.8, (t) => { const vib = 1 + 0.06 * Math.sin(TAU * 11 * t); ph += (TAU * 330 * vib * (1 - 0.15 * t)) / SR; const s = Math.sin(ph) + 0.6 * Math.sin(2 * ph) + 0.4 * Math.sin(3 * ph); return s * env(t, 0.05, 0.3, 0.8) * (0.6 + 0.4 * Math.sin(TAU * 7 * t)); }), 0.55); };
const clack = (seed: number) => { const n = noiseOf(seed), l = lp1(2000); return norm(make(0.15, (t) => l(n()) * Math.exp(-t / 0.02) + 0.5 * Math.sin(TAU * 900 * t) * Math.exp(-t / 0.015)), 0.6); };
const spring = () => { let ph = 0; return norm(make(0.7, (t) => { ph += (TAU * (180 + 900 * t) * (1 + 0.3 * Math.sin(TAU * 18 * t))) / SR; return Math.sin(ph) * Math.exp(-t / 0.3); }), 0.5); };
const flap = (seed: number) => { const n = noiseOf(seed), f = bp(1.5); return norm(make(0.3, (t) => f(n(), 1200 - 2000 * t) * Math.exp(-t / 0.08)), 0.55); };
const fallWhistle = (len: number) => { let ph = 0; return norm(make(len, (t) => { ph += (TAU * (1800 - 1300 * (t / len))) / SR; return Math.sin(ph) * env(t, 0.05, 0.1, len); }), 0.45); };
const bruk = () => { const n = noiseOf(41), l = lp1(420); let ph = 0; return norm(make(1.9, (t) => { ph += (TAU * (38 + 70 * Math.exp(-t / 0.07))) / SR; return Math.sin(ph) * Math.exp(-t / 0.5) + 0.8 * l(n()) * Math.exp(-t / 0.6); }), 0.95); };
const sputter = () => { const n = noiseOf(44), l = lp1(600); return norm(make(0.9, (t) => l(n()) * (Math.sin(TAU * 9 * t) > 0.3 ? 1 : 0.1) * env(t, 0.02, 0.3, 0.9)), 0.6); };

// ---- this video's music: 108 bpm, D major, mallets and a round bass, its own tune ----
const BEAT = 60 / 108;
const LEAD_A = [74, -1, 78, 81, 78, -1, 76, 74, 71, -1, 74, 76, 78, 76, 74, -1, 74, -1, 78, 81, 83, 81, 78, -1, 76, 78, 76, 74, 73, 71, 69, -1];
const LEAD_B = [81, 83, 81, 78, 81, -1, 83, 85, 86, -1, 85, 83, 81, 78, 76, -1, 78, 81, 83, 85, 86, 85, 83, 81, 78, -1, 81, 83, 78, 76, 74, -1];
const BASS = [50, 50, 47, 47, 43, 43, 45, 45];   // a root per half bar: D, B, G, A
const mallet = (m: number, len: number) => { const f = hz(m); return norm(make(len, (t) => (Math.sin(TAU * f * t) + 0.25 * Math.sin(TAU * 4 * f * t) * Math.exp(-t / 0.02)) * Math.exp(-t / (len * 0.4))), 0.6); };
const rim = (seed: number) => { const n = noiseOf(seed), h = hp1(1800); return norm(make(0.08, (t) => 0.5 * h(n()) * Math.exp(-t / 0.01) + Math.sin(TAU * 1700 * t) * Math.exp(-t / 0.012)), 0.6); };
/** the sections: A for the town and the bank; B from the run; B a tone up when the town mixes up; A after the landing */
const section = (t: number) => (t >= T.lari0 - 0.1 && t < T.bang1 ? { lead: LEAD_B, up: 0 } : t >= T.bang1 && t < T.lalu ? { lead: LEAD_B, up: 2 } : { lead: LEAD_A, up: 0 });
function music(tr: [Buf, Buf], from: number, to: number, mute: (t: number) => boolean) {
  const K = kick(15), R = rim(16), Sh = hat(17, 0.09), notes = new Map<string, Buf>();
  const note = (k: string, mk: () => Buf) => { let x = notes.get(k); if (!x) { x = mk(); notes.set(k, x); } return x; };
  for (let i = 0, t = from; t < to; i++, t = from + i * BEAT / 2) {
    if (mute(t)) continue;
    const step = i % 8, bar = Math.floor(i / 8), sec = section(t);
    if (step === 0 || step === 5) place(tr, K, t, 0.22);
    if (step === 2 || step === 6) place(tr, R, t, 0.12, 0.2);
    place(tr, Sh, t + (step % 2 ? 0.03 : 0), step % 2 ? 0.05 : 0.07, step % 2 ? 0.5 : -0.3);
    if (step % 2 === 0) { const b = BASS[(bar * 2 + Math.floor(step / 4)) % 8] + sec.up; place(tr, note(`b${b}`, () => tone(b, BEAT * 0.95)), t, 0.2); }
    const m = sec.lead[i % sec.lead.length]; if (m > 0 && bar % 4 !== 3) place(tr, note(`m${m + sec.up}`, () => mallet(m + sec.up, BEAT * 0.9)), t, 0.1, -0.2);
  }
}

const MUSIC_RMS = 0.034, FX_PEAK = 0.42;   // the loudest effect (BRUKKK): 0.48 gave -0.9 dBTP here (it lands on a loud line), 0.42 keeps the encode under -1 (DESIGN.md 14 j, l)
/** the video's own sound: [left, right] at 48 kHz (render.mjs mixes it under the voice, B147) */
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const tr = track(seconds), mus = track(seconds);
  // the music holds its breath before "Lalu" (the signature beat, B71) and from the rotor's death to the landing
  const hush = (t: number) => (t > T.lalu - 0.55 && t < T.lalu) || (t > T.mati - 0.1 && t < T.bruk + 0.9);
  music(mus, 0, seconds, hush);
  const at = (b: Buf, t: number, vol: number, pan = 0) => place(tr, b, t, vol, pan);
  CUTS.forEach((t, i) => { if (!hush(t - 0.06) && !hush(t)) at(puff(0.18, 1400 + (i % 3) * 500, 60 + i), t - 0.06, 0.12, i % 2 ? 0.4 : -0.4); });
  // the hook: the numbers over the heads, his spinning sign
  at(ting(84), T.angka0, 0.22); at(ting(88), T.jujur, 0.25);
  at(whirr(T.punya - 0.1, 2.6), T.punya - 0.1, 0.18);
  // the town: Darto's 100, the customers, Tigor's 3, the wallets, the bank door
  at(ting(91), T.seratus, 0.3); at(ting(60), T.tiga, 0.3);
  at(snap(70), T.tutup, 0.35, -0.3); at(snap(71), T.tutup + 0.12, 0.35, 0.3);
  at(slideDoor(true), T.bukain, 0.3); at(slideDoor(false), T.bukain + 0.9, 0.28);
  at(bonk(), BUMP_AT, 0.4); at(puff(0.3, 600, 72), BUMP_AT + 0.25, 0.25);
  // the limit: every number quivers (a rattle of small pops)
  for (let k = 0; k < 8; k++) at(pop(1300 + k * 70), T.satuKota0 + k * 0.17, 0.08, ((k % 3) - 1) * 0.5);
  // the bank: open, shut, open, the bonk
  at(whirr(T.kalau, 2.5), T.kalau, 0.15);
  at(slideDoor(true), T.masuk, 0.32); at(slideDoor(false), T.jangan - 0.05, 0.32); at(slideDoor(true), T.masuk2, 0.32); at(slideDoor(false), T.masuk2 + 0.35, 0.3);
  at(bonk(), BONK_AT, 0.45);
  // late for school: the whirr speeds up, his hair springs up; Kakek's laugh is the voice's
  at(whirr(T.tiap, T.kakek - T.tiap), T.tiap, 0.3); at(spring(), T.rambut, 0.22);
  // the announcement: the waiting angkot's horn, the clock's tick at four
  at(horn(), T.diangkut + 0.4, 0.28, 0.4);
  for (let k = 0; k < 4; k++) at(clack(90 + k), T.jam4 + 0.3 + k * 0.5, 0.12);
  // the run: the whirr rising into a rotor, the lift
  at(whirr(T.makin - 0.2, T.aku + 2 - (T.makin - 0.2)), T.makin - 0.2, 0.42);
  at(puff(0.8, 500, 73), T.napak, 0.4);
  // the flight: the wind, the numbers popping off one by one
  at(wind(T.bang1 - T.anginnya + 1, 74), T.anginnya - 0.3, 0.32);
  at(whirr(T.aku + 2, T.pelan - T.aku - 2), T.aku + 2, 0.16);
  FLIGHTS.slice(0, 11).forEach((f, k) => at(pop(700 + k * 60), f.pop, 0.25, ((k % 3) - 1) * 0.5));
  // the numbers land: a ting each, the big ones louder; the bank opens wide; Darto's customers run (scampering puffs)
  FLIGHTS.forEach((f, k) => at(ting(f.n === "100" ? 96 : f.n === "0" ? 55 : f.n === "3" ? 58 : 76 + (k % 5) * 2), f.land, f.n === "100" || f.n === "3" || f.n === "0" || f.n === "99" ? 0.35 : 0.16, ((k % 3) - 1) * 0.4));
  at(slideDoor(true), T.terbuka - 0.15, 0.35); at(ting(100), T.terbuka + 0.1, 0.2);
  for (let k = 0; k < 6; k++) at(puff(0.1, 900, 80 + k), T.kabur + k * 0.12, 0.18, k % 2 ? 0.4 : -0.4);
  // the goat, the scoreboard's 0
  at(bleat(), T.kambing + 0.2, 0.4, -0.3);
  const zero = FLIGHTS[FLIGHTS.length - 1].pop; at(clack(75), zero, 0.4); at(puff(0.9, 1600, 76), zero + 0.05, 0.25);
  // no five o'clock: the clock's spring and its numerals popping, the hands whirring round; the angkot's horn, going nowhere
  at(spring(), T.kehilangan, 0.35); for (let k = 0; k < 12; k += 2) at(pop(900 + k * 50), T.kehilangan + k * 0.04, 0.15, (k / 6) - 1);
  at(flap(77), T.nggakAda + 0.1, 0.25); at(horn(), T.angkotnya + 0.5, 0.25, 0.5);
  // the fall: the rotor sputters on "Lalu", the whirr dies, the hang (silence), the whistle, BRUKKK
  at(sputter(), T.lalu, 0.45);
  at(whirr(T.pelan, T.mati + 0.2 - T.pelan), T.pelan, 0.4);
  at(fallWhistle(T.bruk - T.aku3), T.aku3, 0.3);
  at(bruk(), T.bruk, 1.0); at(puff(1.2, 400, 81), T.bruk + 0.05, 0.4);
  // the end: Kakek's pat, Joni's knees, his sign starts again
  at(puff(0.15, 1800, 84), T.nepuk + 0.1, 0.2);
  at(puff(0.2, 700, 82), T.tolong - 0.1, 0.25);
  at(whirr(T.mulai, LOOP_AT - T.mulai + 0.5), T.mulai, 0.2);
  at(puff(0.35, 2200, 83), LOOP_AT - 0.1, 0.2);
  // levels against the voice (levelled to a 0.7 peak, about 0.11 rms): the music about 13 dB under it, the effects' loudest hit at FX_PEAK (the BRUKKK)
  const rms = (a: Buf) => { let q = 0; for (const v of a) q += v * v; return Math.sqrt(q / a.length) || 1; };
  let pk = 0; for (const c of tr) for (const v of c) pk = Math.max(pk, Math.abs(v));
  const gm = MUSIC_RMS / rms(mus[0]), gf = FX_PEAK / (pk || 1);
  // the held breath before "Lalu" (B71): everything, the long whirr and the wind too, fades out over 60 ms and stays silent until the sputter on the beat
  const h0 = T.lalu - 0.5, fade = 0.06, gate = (t: number) => (t < h0 - fade || t >= T.lalu ? 1 : t < h0 ? (h0 - t) / fade : 0);
  for (let c = 0; c < 2; c++) for (let i = 0; i < tr[c].length; i++) tr[c][i] = (tr[c][i] * gf + mus[c][i] * gm) * gate(i / SR);
  return tr;
}
