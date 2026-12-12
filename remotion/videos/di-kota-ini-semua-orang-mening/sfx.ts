/* The sound of "Di kota ini setiap langkah ninggalin jejak kaki yang menyala" (B147: Blok Town's own sound, nothing from the catalogue): every effect and
   the music are synthesised here with src/blocky/synth.ts and placed on the voice's words (through cast.ts, B111). The music: a night tune at 88 bpm in A
   minor for a kalimba-like lead over a soft round bass, a brushed rim and a slow shaker, in sections (DESIGN.md 14 j): A for the kampung at night, silence
   for the power cut (only crickets), B from "Maling" (the bass pulses, the lead climbs), a tiptoe C for the sneak (pizzicato plucks, no drums), the hush
   before "Dia noleh" (B71), D for the burst: the same tune in C major, bright, the drums full; A again for the walk home. Tempo, key, instruments and tune
   are new to the channel (B60).
   The effects, each made for this video: a soft glass "ting" when a print lights in a close shot, a sparkle for Jefri's hearts, a steam hiss for Dadang's
   smoking prints and a crackle for the scorched grass, the kentongan's knock at the pos ronda, a cat's mew, a cartoon "boing" over the lost kids, the
   transformer's zap and bang and the lamps clicking off, the crickets in the dark, the kentongan beaten fast (the titir alarm) for the thief, the panic's
   footsteps, the purple prints piling up like rain, the tiptoe plucks, a heartbeat, the shock stab, the power-up rise, the burst's boom and shimmer, a chime
   per colour word, the sun's swell, the trip's thud, the grab, the stunned slide-whistle. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { bp, env, hat, hp1, hz, kick, lp1, make, noiseOf, norm, place, pluck, SR, TAU, tone, track, type Buf } from "../../src/blocky/synth.ts";
import { CALM, CUTS, LOOP_AT, T } from "./cast.ts";

/** no catalogue effects: the whole sound is `own` (B147) */
export function sfx(_story: StoryT): SfxEvent[] { return []; }

// ---- this video's effects ----
const glass = (midi: number) => { const f = hz(midi); return norm(make(0.7, (t) => (Math.sin(TAU * f * t) + 0.5 * Math.sin(TAU * 2.41 * f * t) + 0.25 * Math.sin(TAU * 5.3 * f * t) * Math.exp(-t / 0.03)) * Math.exp(-t / 0.25)), 0.6); };
const sparkle = (seed: number) => { const n = noiseOf(seed); return norm(make(0.6, (t) => { const k = Math.floor(t * 18); return Math.sin(TAU * hz(88 + ((k * 7 + seed) % 9)) * t) * Math.exp(-((t * 18) % 1) / 0.25) * (1 - t / 0.6) + 0.05 * n(); }), 0.5); };
const hiss = (len: number, seed: number) => { const n = noiseOf(seed), h = hp1(3000); return norm(make(len, (t) => h(n()) * env(t, 0.05, 0.3, len) * (0.6 + 0.4 * Math.sin(TAU * 3 * t))), 0.5); };
const crackle = (len: number, seed: number) => { const n = noiseOf(seed), r = noiseOf(seed + 1); return norm(make(len, (t) => (r() > 0.993 ? 1 : 0) * n() + 0.1 * n() * env(t, 0.05, 0.2, len)), 0.5); };
const knock = () => { const l = lp1(1800); return norm(make(0.22, (t) => l(Math.sin(TAU * 520 * t) + 0.6 * Math.sin(TAU * 1290 * t)) * Math.exp(-t / 0.035)), 0.8); };
const mew = () => { let ph = 0; return norm(make(0.55, (t) => { const f = 700 + 500 * Math.sin(Math.PI * Math.min(1, t / 0.5)); ph += (TAU * f) / SR; return (Math.sin(ph) + 0.3 * Math.sin(2 * ph)) * env(t, 0.04, 0.2, 0.55); }), 0.5); };
const boing = () => { let ph = 0; return norm(make(0.5, (t) => { ph += (TAU * (300 + 180 * Math.sin(TAU * 9 * t) * Math.exp(-t / 0.2))) / SR; return Math.sin(ph) * Math.exp(-t / 0.18); }), 0.6); };
const zap = () => { const n = noiseOf(51), b = bp(3); return norm(make(0.6, (t) => b(n(), 2000 + 1500 * Math.sin(TAU * 40 * t)) * (Math.sin(TAU * 60 * t) > 0 ? 1 : 0.3) * Math.exp(-t / 0.25)), 0.7); };
const bang = () => { const n = noiseOf(52), l = lp1(900); return norm(make(1.0, (t) => l(n()) * Math.exp(-t / 0.25) + 0.6 * Math.sin(TAU * (60 + 80 * Math.exp(-t / 0.05)) * t) * Math.exp(-t / 0.3)), 0.9); };
const click = (seed: number) => { const n = noiseOf(seed); return norm(make(0.05, (t) => n() * Math.exp(-t / 0.006)), 0.5); };
const crickets = (len: number, seed: number) => { const r = noiseOf(seed); const a = Array.from({ length: 4 }, () => [4200 + 900 * r(), 0.5 + 0.4 * r(), r() * 3] as const);
  return norm(make(len, (t) => a.reduce((s, [f, rate, ph]) => s + Math.sin(TAU * f * t) * (Math.sin(TAU * 30 * t) > 0.2 ? 1 : 0) * (((t * rate + ph) % 1) < 0.25 ? 1 : 0), 0) * env(t, 0.5, 0.5, len)), 0.4); };
const footsteps = (len: number, seed: number) => { const n = noiseOf(seed), l = lp1(500); return norm(make(len, (t) => l(n()) * (0.5 + 0.5 * Math.abs(Math.sin(TAU * 4.3 * t)) * Math.abs(Math.sin(TAU * 3.1 * t))) * env(t, 0.3, 0.6, len)), 0.6); };
const plip = (midi: number) => { const f = hz(midi); return norm(make(0.12, (t) => Math.sin(TAU * f * (1 + 2 * Math.exp(-t / 0.01)) * t) * Math.exp(-t / 0.04)), 0.4); };
const heartbeat = () => { const l = lp1(150); return norm(make(0.6, (t) => l(Math.sin(TAU * 55 * t)) * (Math.exp(-t / 0.06) + 0.7 * (t > 0.22 ? Math.exp(-(t - 0.22) / 0.06) : 0))), 0.8); };
const stab = () => { const n = noiseOf(53), l = lp1(2500); return norm(make(0.9, (t) => ([57, 60, 63, 66].reduce((s, m) => s + Math.tanh(3 * Math.sin(TAU * hz(m) * t)), 0) * 0.25 + 0.3 * l(n())) * Math.exp(-t / 0.3)), 0.8); };
const rise = (len: number) => { const n = noiseOf(54), b = bp(2); let ph = 0; return norm(make(len, (t) => { const u = t / len; ph += (TAU * (120 + 900 * u * u)) / SR; return (0.6 * Math.sin(ph) + 0.6 * b(n(), 400 + 5000 * u)) * u; }), 0.7); };
const boom = () => { const n = noiseOf(55), l = lp1(700); let ph = 0; return norm(make(2.4, (t) => { ph += (TAU * (34 + 90 * Math.exp(-t / 0.08))) / SR; return Math.sin(ph) * Math.exp(-t / 0.7) + 0.7 * l(n()) * Math.exp(-t / 0.5); }), 0.95); };
const shimmer = (len: number) => { const fs = [72, 76, 79, 84, 88, 91].map(hz); return norm(make(len, (t) => fs.reduce((s, f, k) => s + Math.sin(TAU * f * t + k) * (0.5 + 0.5 * Math.sin(TAU * (3 + k) * t)), 0) * env(t, 0.1, len * 0.6, len)), 0.5); };
const swell = (len: number) => { const fs = [48, 55, 60, 64, 67].map(hz); return norm(make(len, (t) => fs.reduce((s, f) => s + Math.sin(TAU * f * t), 0) * Math.sin(Math.PI * Math.min(1, t / len))), 0.6); };
const thud = () => { const n = noiseOf(56), l = lp1(300); return norm(make(0.5, (t) => (Math.sin(TAU * 70 * t) + l(n())) * Math.exp(-t / 0.09)), 0.85); };
const grab = () => { const n = noiseOf(57), b = bp(1.5); return norm(make(0.2, (t) => b(n(), 1500 - 4000 * t) * Math.exp(-t / 0.05)), 0.6); };
const slide = () => { let ph = 0; return norm(make(0.9, (t) => { ph += (TAU * (1400 - 1000 * Math.min(1, t / 0.8))) / SR; return Math.sin(ph) * env(t, 0.03, 0.15, 0.9); }), 0.45); };
const puff = (len: number, f: number, seed: number) => { const n = noiseOf(seed), l = lp1(f); return norm(make(len, (t) => l(n()) * Math.sin(Math.PI * Math.min(1, t / len))), 0.7); };

// ---- this video's music: 88 bpm, A minor (D: C major), a kalimba-like lead, its own tune ----
const BEAT = 60 / 88;
const LEAD_A = [69, -1, 72, 76, 74, -1, 72, 69, 67, -1, 69, 72, 74, 72, 69, -1, 69, -1, 72, 76, 79, 76, 74, -1, 72, 74, 72, 69, 67, 64, 67, -1];
const LEAD_B = [76, 79, 76, 74, 76, -1, 79, 81, 84, -1, 81, 79, 76, 74, 72, -1, 74, 76, 79, 81, 84, 81, 79, 76, 74, -1, 76, 79, 74, 72, 69, -1];
const BASS_A = [45, 45, 41, 41, 43, 43, 40, 40], BASS_D = [48, 48, 45, 45, 41, 41, 43, 43];
const kalimba = (m: number, len: number) => { const f = hz(m); return norm(make(len, (t) => (Math.sin(TAU * f * t) + 0.35 * Math.sin(TAU * 3.01 * f * t) * Math.exp(-t / 0.04) + 0.15 * Math.sin(TAU * 5.4 * f * t) * Math.exp(-t / 0.015)) * Math.exp(-t / (len * 0.45))), 0.6); };
const rim = (seed: number) => { const n = noiseOf(seed), h = hp1(1500); return norm(make(0.12, (t) => 0.6 * h(n()) * Math.exp(-t / 0.03) + 0.5 * Math.sin(TAU * 1400 * t) * Math.exp(-t / 0.01)), 0.5); };
type Sec = "A" | "quiet" | "B" | "C" | "D";
/** the sections (14 j): A the night; quiet the power cut (crickets only); B the alarm; C the tiptoe; D the burst in C major; A again after it */
const section = (t: number): Sec => (t < T.padam ? "A" : t < T.maling ? "quiet" : t < T.cuma1 ? "B" : t < CALM ? "C" : t < T.malingnya ? "D" : "A");
function music(tr: [Buf, Buf], from: number, to: number, mute: (t: number) => boolean) {
  const K = kick(25), R = rim(26), Sh = hat(27, 0.12), notes = new Map<string, Buf>();
  const note = (k: string, mk: () => Buf) => { let x = notes.get(k); if (!x) { x = mk(); notes.set(k, x); } return x; };
  for (let i = 0, t = from; t < to; i++, t = from + i * BEAT / 2) {
    const sec = section(t); if (mute(t) || sec === "quiet") continue;
    const step = i % 8, bar = Math.floor(i / 8), dMaj = sec === "D", up = dMaj ? 3 : 0;
    if (sec === "C") { if (step % 2 === 0) { const m = [57, 60, 64, 62][(i / 2) % 4 | 0]; place(tr, note(`p${m}`, () => pluck(m, 0.18, 0.2)), t, 0.16, step % 4 ? 0.3 : -0.3); } continue; }
    if (step === 0 || (sec !== "A" && step === 4) || (dMaj && step === 6)) place(tr, K, t, sec === "A" ? 0.16 : 0.24);
    if (step === 4 || (dMaj && step === 2)) place(tr, R, t, 0.12, 0.2);
    if (sec !== "A" || step % 2 === 0) place(tr, Sh, t + (step % 2 ? 0.04 : 0), 0.05, step % 2 ? 0.4 : -0.3);
    const bass = dMaj ? BASS_D : BASS_A;
    if (step % 2 === 0 || sec === "B") { const b = bass[(bar * 2 + Math.floor(step / 4)) % 8]; place(tr, note(`b${b}`, () => tone(b, sec === "B" ? BEAT * 0.45 : BEAT * 0.95)), t, sec === "B" ? 0.16 : 0.2); }
    const lead = sec === "A" ? LEAD_A : LEAD_B, m = lead[i % lead.length];
    if (m > 0 && bar % 4 !== 3) place(tr, note(`k${m + up}`, () => kalimba(m + up, BEAT * 0.9)), t, 0.1, -0.2);
  }
}

const MUSIC_RMS = 0.032, FX_PEAK = 0.32;   // DESIGN.md 14 j and l: this voice peaks hot (+1.1 dBTP), so the loudest hit (the burst's boom) sits at 0.32 to keep the encode under -1 dBTP
/** the video's own sound: [left, right] at 48 kHz (render.mjs mixes it under the voice, B147) */
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const tr = track(seconds), mus = track(seconds);
  music(mus, 0, seconds, () => false);
  const at = (b: Buf, t: number, vol: number, pan = 0) => place(tr, b, t, vol, pan);
  CUTS.forEach((t, i) => { if (section(t) !== "quiet" && !(t > T.dia - 0.6 && t <= T.dia)) at(puff(0.16, 1200 + (i % 3) * 500, 60 + i), t - 0.05, 0.1, i % 2 ? 0.4 : -0.4); });
  // the hook: prints light up, his are only glass
  at(glass(84), T.menyala, 0.3); at(glass(88), T.warnanya + 0.1, 0.2, -0.3); at(glass(91), T.warnanya + 0.4, 0.2, 0.3); at(glass(79), T.bening, 0.14);
  // the feelings: hearts, steam, the scorched grass
  at(sparkle(61), T.bang, 0.3); at(sparkle(62), T.pink, 0.3); at(glass(86), T.bentuk, 0.2);
  at(hiss(2.2, 63), T.berasap - 0.1, 0.32); at(crackle(2.6, 64), T.sampai0, 0.4);
  // the hansip: the kentongan, the neat blue line
  at(knock(), T.hansip, 0.4); at(knock(), T.hansip + 0.32, 0.35); at(glass(76), T.jejaknya2, 0.2); for (let k = 0; k < 5; k++) at(glass(81 + (k % 2) * 3), T.lurus1 + k * 0.16, 0.1, (k - 2) * 0.2);
  // the teasing: a mew, the lost kids
  at(mew(), T.kucing + 0.3, 0.35, 0.3); at(boing(), T.dan1 + 0.3, 0.35, -0.3); at(boing(), T.dan1 + 0.6, 0.3, 0.3);
  // the power cut: the zap, the bang, the lamps clicking off, the crickets in the dark
  at(zap(), T.listrik + 0.3, 0.4); at(bang(), T.padam, 0.75); for (let k = 0; k < 8; k++) at(click(70 + k), T.padam + 0.1 + k * 0.07, 0.3, (k - 4) * 0.2);
  at(crickets(T.maling - T.gelap, 71), T.gelap, 0.22);
  // the thief: the kentongan beaten fast (titir), the panic's footsteps, the purple prints piling up
  for (let k = 0; k < 14; k++) at(knock(), T.maling + k * 0.14, 0.32, 0.4);
  at(footsteps(T.cuma1 - T.semua0, 72), T.semua0, 0.3);
  for (let k = 0; k < 40; k++) at(plip(84 + (k * 5) % 12), T.ribuan + k * ((T.satuKota + 1 - T.ribuan) / 40), 0.12, ((k % 5) - 2) * 0.25);
  // the sneak: a heartbeat as he stands behind the thief
  at(heartbeat(), T.belakang, 0.4); at(heartbeat(), T.belakang + 0.9, 0.35);
  // the burst: the shock stab, the power-up, the boom, a chime per colour, the sun
  at(stab(), T.kaget, 0.6); at(heartbeat(), T.danPertama, 0.45); at(rise(T.meledak - T.kesel), T.kesel, 0.45);
  at(boom(), T.meledak, 1.0); at(shimmer(3.2), T.meledak + 0.1, 0.35);
  ([[T.cMerah, 84], [T.cKuning, 88], [T.cHijau, 91], [T.cBiru, 96]] as const).forEach(([t, m]) => at(glass(m), t, 0.45));
  at(shimmer(2), T.semua1, 0.4); at(swell(2.6), T.terangnya, 0.45);
  // the end: dazzled, the trip, the grab, the stunned slide, the clear prints
  at(shimmer(1.2), T.silau, 0.25); at(thud(), T.kesandung + 0.3, 0.7); at(puff(0.8, 500, 73), T.kesandung + 0.35, 0.3); at(grab(), T.ketangkep + 0.1, 0.45);
  at(slide(), T.melongo, 0.35); at(glass(79), T.jejakkuEnd + 0.4, 0.2); at(puff(0.35, 2200, 74), LOOP_AT - 0.1, 0.18);
  // levels against the voice: the music about 13 dB under it, the effects' loudest hit at FX_PEAK; then the hush before "Dia noleh" (B71) gates the whole track
  const rms = (a: Buf) => { let q = 0; for (const v of a) q += v * v; return Math.sqrt(q / a.length) || 1; };
  let pk = 0; for (const c of tr) for (const v of c) pk = Math.max(pk, Math.abs(v));
  const gm = MUSIC_RMS / rms(mus[0]), gf = FX_PEAK / (pk || 1);
  const h0 = T.dia - 0.5, fade = 0.06, gate = (t: number) => (t < h0 - fade || t >= T.dia ? 1 : t < h0 ? (h0 - t) / fade : 0);
  for (let c = 0; c < 2; c++) for (let i = 0; i < tr[c].length; i++) tr[c][i] = (tr[c][i] * gf + mus[c][i] * gm) * gate(i / SR);
  return tr;
}
