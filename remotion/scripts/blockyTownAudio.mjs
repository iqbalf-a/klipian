// Style test: the sound of the 10 s blocky town video (src/BlockyTown.tsx). Writes out/blocky/town-audio.wav (48 kHz).
// New sounds made here the way sfx/ makes every sound (sines, noise and filters, seeded, no samples): a referee whistle, an anime kick impact, a fast whoosh
// for a thing flying past, an anime charge-up, a crowd murmur for the busy square, and a cheerful march for the bed. The rest are catalog sounds (sfx/wav).
// The bed stops on the kick and comes back after the landing, the anime way. Event times are in real seconds and match the picture's timeline.
import path from "node:path";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { readWav, writeWav } from "../sfx/wav.mjs";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SR = 48000, TAU = Math.PI * 2, TOTAL = 10;
const rng = (seed) => { let s = seed >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); };
const noiseOf = (seed) => { const r = rng(seed); return () => r() * 2 - 1; };
const make = (sec, fn) => { const b = new Float32Array(Math.round(sec * SR)); for (let i = 0; i < b.length; i++) b[i] = fn(i / SR); return b; };
const lp1 = (fc) => { const a = 1 - Math.exp((-TAU * fc) / SR); let y = 0; return (x) => (y += a * (x - y)); };
const hp1 = (fc) => { const l = lp1(fc); return (x) => x - l(x); };
/** a band-pass biquad whose centre may move every sample */
const bp = (q) => { let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return (x, fc) => {
  const w = (TAU * Math.min(fc, SR * 0.45)) / SR, al = Math.sin(w) / (2 * q), a0 = 1 + al, a1 = -2 * Math.cos(w), a2 = 1 - al;
  const y = (al * x - al * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; };
const norm = (b, peak = 0.9) => { let m = 0; for (const v of b) m = Math.max(m, Math.abs(v)); if (m) for (let i = 0; i < b.length; i++) b[i] *= peak / m; return b; };
const env = (t, a, r, T) => Math.min(1, t / a) * Math.min(1, Math.max(0, (T - t) / r));

// ---- new sounds
const NEW = {
  // referee whistle: a pea trill (fast wobble in pitch and level) on a bright tone, a little breath; a short blast and a long one
  peluit: () => { const n = noiseOf(11), f = bp(6); let ph = 0;
    return norm(make(0.75, (t) => {
      const on = t < 0.16 ? env(t, 0.008, 0.02, 0.16) : t > 0.24 ? env(t - 0.24, 0.008, 0.05, 0.46) : 0;
      ph += (TAU * (2900 + 60 * Math.sin(TAU * 31 * t))) / SR;
      return on * (Math.sin(ph) * (0.62 + 0.38 * Math.sin(TAU * 31 * t)) + 0.18 * f(n(), 3000));
    })); },
  // anime kick: a hard crack, a body thump that drops in pitch, a low boom and a short rush of air; soft-clipped so it hits loud
  tendang: () => { const n = noiseOf(23), h = hp1(1800), air = bp(1.2); let ph = 0;
    return norm(make(0.9, (t) => {
      ph += (TAU * (45 + 75 * Math.exp(-t / 0.05))) / SR;
      const crack = h(n()) * Math.exp(-t / 0.012), body = Math.sin(ph) * Math.exp(-t / 0.22), boom = 0.6 * Math.sin(TAU * 52 * t) * Math.exp(-t / 0.38);
      const rush = 0.35 * air(n(), 1300 * Math.exp(-t / 0.2) + 250) * Math.exp(-t / 0.16);
      return Math.tanh(1.7 * (1.1 * crack + body + boom + rush));
    }), 0.95); },
  // a thing flying fast past the camera: band-passed noise whose centre rises and falls, a faint falling whistle
  desing: () => { const n = noiseOf(37), f = bp(2.4), T = 0.7;
    return norm(make(T, (t) => { const u = t / T, s = Math.sin(Math.PI * u);
      return f(n(), 500 + 2600 * s * s) * s ** 1.5 + 0.08 * Math.sin(TAU * (1800 - 900 * u) * t) * s; })); },
  // anime charge-up: two detuned saws gliding up, a tremolo that speeds up, cut clean at the end
  charge: () => { const T = 0.55, l = lp1(3200), n = noiseOf(41), f = bp(1.5); let p1 = 0, p2 = 0;
    return norm(make(T, (t) => { const u = t / T, fq = 180 * Math.pow(4, u ** 1.6);
      p1 = (p1 + fq / SR) % 1; p2 = (p2 + (fq * 1.012) / SR) % 1;
      const trem = 0.6 + 0.4 * Math.sin(TAU * (8 + 22 * u) * t);
      return env(t, 0.04, 0.015, T) * u * (l((2 * p1 - 1 + 2 * p2 - 1) * 0.5) * trem + 0.25 * f(n(), 800 + 3000 * u)); }), 0.8); },
  // a busy square: two dozen voices, each a run of syllables (a buzzy tone through a moving formant) with pauses, far and soft
  keramaian: () => { const T = TOTAL + 0.5, out = new Float32Array(Math.round(T * SR));
    for (let v = 0; v < 24; v++) {
      const r = rng(100 + v), n = noiseOf(200 + v), f = bp(4), f0 = 100 + r() * 140, gain = 0.4 + r() * 0.6; let t = r() * 0.6, ph = 0;
      while (t < T) {
        const syl = 0.09 + r() * 0.17, fc = 350 + r() * 1100, s0 = Math.round(t * SR), n1 = Math.round(syl * SR);
        for (let i = 0; i < n1 && s0 + i < out.length; i++) {
          const u = i / n1; ph = (ph + (f0 * (1 + 0.04 * Math.sin(u * 6))) / SR) % 1;
          out[s0 + i] += gain * Math.sin(Math.PI * u) * f((2 * ph - 1) * 0.7 + 0.5 * n(), fc);
        }
        t += syl + (r() < 0.25 ? 0.25 + r() * 0.6 : 0.02 + r() * 0.06);
      }
    }
    const l = lp1(2400); for (let i = 0; i < out.length; i++) out[i] = l(out[i]);
    return norm(out, 0.9); },
};

// ---- the bed: a cheerful little town march, 120 BPM (a beat every 0.5 s, so the kick at 5.0 s and the landing at 6.0 s sit on beats; the landing is a
//      downbeat, where the bed comes back in), C G Am F C G (6 bars, 12 s): oom-pah bass, offbeat chord plucks, a marimba tune, kick, clap, hat
const bed = () => {
  const bpm = 120, beat = 60 / bpm, bars = 6, out = new Float32Array(Math.round(bars * 4 * beat * SR)), hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const add = (start, sec, fn) => { const s0 = Math.round(start * SR), n = Math.round(sec * SR); for (let i = 0; i < n && s0 + i < out.length; i++) out[s0 + i] += fn(i / SR); };
  const pluck = (start, m, amp, dec) => { const f = hz(m); add(start, dec * 5, (t) => amp * Math.exp(-t / dec) * (Math.sin(TAU * f * t) + 0.35 * Math.sin(TAU * 2 * f * t) + 0.12 * Math.sin(TAU * 3 * f * t)) * Math.min(1, t / 0.003)); };
  const marimba = (start, m, amp) => { const f = hz(m); add(start, 0.6, (t) => amp * Math.min(1, t / 0.002) * (Math.sin(TAU * f * t) * Math.exp(-t / 0.18) + 0.3 * Math.sin(TAU * 4 * f * t) * Math.exp(-t / 0.03))); };
  const kick = (start, amp) => { let ph = 0; add(start, 0.3, (t) => { ph += (TAU * (50 + 90 * Math.exp(-t / 0.03))) / SR; return amp * Math.sin(ph) * Math.exp(-t / 0.12); }); };
  const nz = noiseOf(5), hh = hp1(7000), cl = bp(1.4);
  const hat = (start, amp) => add(start, 0.06, (t) => amp * hh(nz()) * Math.exp(-t / 0.018));
  const clap = (start, amp) => add(start, 0.25, (t) => amp * cl(nz(), 1500) * (Math.exp(-t / 0.06) + 0.5 * Math.exp(-Math.abs(t - 0.012) / 0.005)));
  const prog = [[48, [60, 64, 67]], [43, [59, 62, 67]], [45, [60, 64, 69]], [41, [60, 65, 69]], [48, [60, 64, 67]], [43, [59, 62, 67]]];
  // the tune, in eighths per bar (null = rest): bouncy, stepwise, ends on the tonic
  const tune = [[72, null, 76, 79, 76, null, 74, 72], [74, null, 71, 74, 79, null, 77, 74], [76, null, 72, 76, 81, 79, 76, null], [77, null, 76, 74, 72, null, 69, 72],
    [72, null, 76, 79, 84, null, 79, 76], [74, 77, 74, 71, 72, null, null, null]];
  prog.forEach(([root, chord], b) => {
    const at = b * 4 * beat;
    for (let k = 0; k < 4; k++) {
      pluck(at + k * beat, k % 2 ? root + 7 - 12 : root - 12, 0.32, 0.12);                         // oom-pah
      chord.forEach((m) => pluck(at + k * beat + beat / 2, m, 0.07, 0.07));                         // offbeat chord
      if (k % 2 === 0) kick(at + k * beat, 0.45); else clap(at + k * beat, 0.35);
      hat(at + k * beat + beat / 2, 0.12); hat(at + k * beat, 0.05);
    }
    tune[b].forEach((m, k) => { if (m) marimba(at + (k * beat) / 2, m, 0.2); });
  });
  return norm(out, 0.9);
};

// ---- the mix
const cat = (name) => readWav(path.join(ROOT, "sfx", "wav", `${name}.wav`)).channels[0];
const EVENTS = [   // [seconds, sound ("@" = made here), volume]
  // every sound where the picture does it; only the kick (5.0) and the landing (6.0) sit on beats, with the bed's cut and return
  [0.56, "sandal-flap", 0.35], [1.11, "sandal-flap", 0.3], [1.67, "sandal-flap", 0.35], [2.22, "sandal-flap", 0.3],   // his steps (HERO_STRIDE 0.9)
  [0.8, "bike-bell", 0.22], [1.3, "scooter-pass", 0.22],
  [2.5, "@peluit", 0.32], [2.75, "crowd-gasp", 0.45], [2.56, "boing-small", 0.4],                                      // whistle, he jumps, the crowd gasps
  [3.86, "footstep", 0.4], [4.21, "footstep", 0.4],                                                                    // the guard's two steps
  [4.45, "@charge", 0.5], [5.0, "@tendang", 1.0], [5.07, "@desing", 0.65],
  [6.0, "bonk", 0.85], [6.0, "dramatic-boom", 0.35], [6.05, "bird-chirp", 0.3], [6.5, "crowd-ooh", 0.45],
  [7.0, "magic-twinkle", 0.45], [6.4, "applause-small", 0.4], [8.3, "wind-gust", 0.28], [9.3, "ukulele-strum", 0.4],
];
const N = Math.round(TOTAL * SR), mix = new Float32Array(N);
const place = (src, at, vol) => { const s0 = Math.round(at * SR); for (let i = 0; i < src.length && s0 + i < N; i++) mix[s0 + i] += src[i] * vol; };
const made = Object.fromEntries(Object.entries(NEW).map(([k, f]) => [k, f()]));
const music = bed();
// the bed: steady, then cut just before the kick (4.95 s) and slammed back in on the landing's downbeat (6.0 s)
for (let i = 0; i < N; i++) {
  const t = i / SR, cut = t < 4.95 ? 1 : t < 4.98 ? 1 - (t - 4.95) / 0.03 : t < 6.0 ? 0 : Math.min(1, (t - 6.0) / 0.01);
  mix[i] += music[i % music.length] * 0.36 * cut + made.keramaian[i] * 0.16 * (0.6 + 0.4 * cut);
}
for (const [t, name, vol] of EVENTS) place(name.startsWith("@") ? made[name.slice(1)] : cat(name), t, vol);
const lim = (x) => (Math.abs(x) < 0.7 ? x : Math.sign(x) * (0.7 + 0.25 * Math.tanh((Math.abs(x) - 0.7) / 0.25)));
for (let i = 0; i < N; i++) mix[i] = lim(mix[i]);
const outDir = path.join(ROOT, "out", "blocky");
mkdirSync(outDir, { recursive: true });
writeWav(path.join(outDir, "town-audio.wav"), [mix, mix], SR);
for (const k of Object.keys(made)) writeWav(path.join(outDir, `sfx-${k}.wav`), [made[k]], SR);
writeWav(path.join(outDir, "bgm-alun-alun.wav"), [music], SR);
console.log("wrote out/blocky/town-audio.wav and the new sounds");
