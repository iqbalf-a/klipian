/* The blocky look's own sound kit (B147, ian 2026-12-12: the catalogue's music, effects and sound assets sounded like the other channels). A blocky video
   synthesises its own effects and its own music in its sfx.ts (`export function own(story, seconds)` returns [left, right] at 48 kHz) from these primitives:
   sines, noise and filters, seeded, no samples (B105), the way scripts/blockyGorenganAudio.mjs made the style tests' sounds. render.mjs mixes the track under
   the voice like a bed (sfx/mix.mjs `own`). Plain TypeScript Node can load (no enums, no parameter properties). */
export const SR = 48000;
export const TAU = Math.PI * 2;
export type Buf = Float32Array;
export const rng = (seed: number) => { let s = seed >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); };
export const noiseOf = (seed: number) => { const r = rng(seed); return () => r() * 2 - 1; };
/** a sound of `sec` seconds, sample by sample from fn(t) */
export const make = (sec: number, fn: (t: number) => number): Buf => { const b = new Float32Array(Math.round(sec * SR)); for (let i = 0; i < b.length; i++) b[i] = fn(i / SR); return b; };
export const lp1 = (fc: number) => { const a = 1 - Math.exp((-TAU * fc) / SR); let y = 0; return (x: number) => (y += a * (x - y)); };
export const hp1 = (fc: number) => { const l = lp1(fc); return (x: number) => x - l(x); };
/** a band-pass whose centre may move per sample */
export const bp = (q: number) => { let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return (x: number, fc: number) => {
  const w = (TAU * Math.min(fc, SR * 0.45)) / SR, al = Math.sin(w) / (2 * q), a0 = 1 + al, a1 = -2 * Math.cos(w), a2 = 1 - al;
  const y = (al * x - al * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; };
export const norm = (b: Buf, peak = 0.9) => { let m = 0; for (const v of b) m = Math.max(m, Math.abs(v)); if (m) for (let i = 0; i < b.length; i++) b[i] *= peak / m; return b; };
/** attack a, release r, length T */
export const env = (t: number, a: number, r: number, T: number) => Math.min(1, t / a) * Math.min(1, Math.max(0, (T - t) / r));
export const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

/** an empty stereo track of the video's length */
export const track = (seconds: number): [Buf, Buf] => [new Float32Array(Math.round(seconds * SR)), new Float32Array(Math.round(seconds * SR))];
/** places a sound on the track at t seconds, its volume and pan (-1 left .. 1 right, equal power) */
export const place = (tr: [Buf, Buf], b: Buf, t: number, vol = 1, pan = 0) => {
  const at = Math.round(t * SR), gl = Math.cos(((pan + 1) * Math.PI) / 4) * vol * Math.SQRT2, gr = Math.sin(((pan + 1) * Math.PI) / 4) * vol * Math.SQRT2;
  for (let i = 0; i < b.length && at + i < tr[0].length; i++) if (at + i >= 0) { tr[0][at + i] += b[i] * gl; tr[1][at + i] += b[i] * gr; }
};

// ---- instruments for a video's own music (each video writes its own pattern, tempo, key and melody, B60) ----
export const kick = (seed = 1) => norm(make(0.35, (t) => { const f = 45 + 110 * Math.exp(-t / 0.03); return Math.sin(TAU * f * t) * Math.exp(-t / 0.12) + 0.2 * noiseOf(seed)() * Math.exp(-t / 0.004); }), 0.9);
export const snare = (seed = 2) => { const n = noiseOf(seed), h = hp1(1200); return norm(make(0.25, (t) => 0.7 * h(n()) * Math.exp(-t / 0.07) + 0.4 * Math.sin(TAU * 190 * t) * Math.exp(-t / 0.05)), 0.8); };
export const hat = (seed = 3, len = 0.05) => { const n = noiseOf(seed), h = hp1(7000); return norm(make(len + 0.02, (t) => h(n()) * Math.exp(-t / (len / 3))), 0.5); };
/** a plucked square-ish note (chiptune-toy lead or bass) */
export const pluck = (midi: number, len = 0.2, bright = 0.5) => { const f = hz(midi), l = lp1(800 + 5000 * bright); return norm(make(len, (t) => l(Math.tanh(4 * Math.sin(TAU * f * t)) * 0.6 + 0.4 * Math.sin(TAU * 2 * f * t)) * env(t, 0.004, len * 0.6, len) * Math.exp(-t / (len * 0.8))), 0.7); };
/** a soft sine note with a little vibrato (pads, toy bells) */
export const tone = (midi: number, len = 0.4, vib = 0) => { const f = hz(midi); let ph = 0; return norm(make(len, (t) => { ph += (TAU * f * (1 + vib * 0.01 * Math.sin(TAU * 6 * t))) / SR; return (Math.sin(ph) + 0.25 * Math.sin(2 * ph)) * env(t, 0.01, len * 0.5, len); }), 0.6); };
