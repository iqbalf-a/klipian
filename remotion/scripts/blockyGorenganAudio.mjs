// Style test: the sound of the 10 s blocky "Gorengan Terakhir" video (src/BlockyGorengan.tsx). Writes out/blocky/gorengan-audio.wav (48 kHz).
// New sounds made the sfx/ way (sines, noise and filters, seeded, no samples), names unlike the town video's: a cart hand-bell, a glint, a flame aura that
// builds, an anime dash, a skid, chickens squawking, a crunch, a "turned to stone" hit and pebbles; a field ambience; a kampung bed at 96 BPM (kendang,
// suling, kecapi). Beat sync only where the scene needs it: the dash (3.75 s) is on a beat and the bed cuts; the bite (5.0 s) is the downbeat of bar 3 and
// the bed comes back on it. Every other sound sits where the picture does it.
import path from "node:path";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { readWav, writeWav } from "../sfx/wav.mjs";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SR = 48000, TAU = Math.PI * 2, TOTAL = 10, DASH = 3.75, BITE = 5.0;
const rng = (seed) => { let s = seed >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); };
const noiseOf = (seed) => { const r = rng(seed); return () => r() * 2 - 1; };
const make = (sec, fn) => { const b = new Float32Array(Math.round(sec * SR)); for (let i = 0; i < b.length; i++) b[i] = fn(i / SR); return b; };
const lp1 = (fc) => { const a = 1 - Math.exp((-TAU * fc) / SR); let y = 0; return (x) => (y += a * (x - y)); };
const hp1 = (fc) => { const l = lp1(fc); return (x) => x - l(x); };
const bp = (q) => { let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return (x, fc) => {
  const w = (TAU * Math.min(fc, SR * 0.45)) / SR, al = Math.sin(w) / (2 * q), a0 = 1 + al, a1 = -2 * Math.cos(w), a2 = 1 - al;
  const y = (al * x - al * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; };
const norm = (b, peak = 0.9) => { let m = 0; for (const v of b) m = Math.max(m, Math.abs(v)); if (m) for (let i = 0; i < b.length; i++) b[i] *= peak / m; return b; };
const env = (t, a, r, T) => Math.min(1, t / a) * Math.min(1, Math.max(0, (T - t) / r));

const NEW = {
  // a small brass hand-bell shaken: inharmonic partials struck six times
  "lonceng-gerobak": () => norm(make(1.2, (t) => { let s = 0; for (let k = 0; k < 6; k++) { const d = t - k * 0.12; if (d < 0) continue;
    s += Math.exp(-d / 0.18) * (Math.sin(TAU * 1850 * d) + 0.6 * Math.sin(TAU * 2930 * d) + 0.35 * Math.sin(TAU * 4410 * d) + 0.2 * Math.sin(TAU * 5600 * d)) * (k % 2 ? 0.7 : 1); } return s; })),
  // a glint on glasses: a very high, short, rising ping with a shimmer
  "kilau-kacamata": () => norm(make(0.5, (t) => Math.exp(-t / 0.09) * (Math.sin(TAU * (4200 + 2000 * t) * t) + 0.5 * Math.sin(TAU * 6300 * t) * (0.5 + 0.5 * Math.sin(TAU * 40 * t)))), 0.7),
  // a flame aura that builds: a roar (low-passed noise) rising, crackles, a low hum climbing
  "aura-api": () => { const n = noiseOf(3), l = lp1(900), f = bp(0.8), r = rng(9), T = 1.15; let ph = 0;
    return norm(make(T, (t) => { const u = t / T; ph += (TAU * (60 + 70 * u)) / SR;
      const roar = f(l(n()), 300 + 900 * u) * (0.3 + u), crack = r() < 0.0009 * (1 + 3 * u) ? (r() * 2 - 1) * 3 : 0, hum = 0.35 * Math.sin(ph) * u;
      return env(t, 0.05, 0.03, T) * (roar + crack + hum); })); },
  // the anime dash: a sharp crack, a short tearing zip falling in pitch, a tail of air
  "lesat-kilat": () => { const n = noiseOf(17), h = hp1(2500), f = bp(3); let ph = 0;
    return norm(make(0.75, (t) => { ph += (TAU * (2400 * Math.exp(-t / 0.12) + 200)) / SR;
      return Math.tanh(1.8 * (h(n()) * Math.exp(-t / 0.01) + 0.5 * Math.sin(ph) * Math.exp(-t / 0.2) + 0.6 * f(n(), 3500 * Math.exp(-t / 0.25) + 400) * Math.exp(-t / 0.3))); }), 0.95); },
  // a skid: gritty noise scraping, a band that falls, a stop
  "rem-debu": () => { const n = noiseOf(21), f = bp(2), T = 0.5;
    return norm(make(T, (t) => env(t, 0.01, 0.08, T) * f(n() * (0.6 + 0.4 * Math.sin(TAU * 60 * t)), 2400 - 2600 * (t / T) ** 0.7 + 300))); },
  // chickens squawking off: three clucks, a buzzy tone through a moving formant, pitch jumping up
  "kotek-ayam": () => { const f = bp(5), T = 0.9; let ph = 0;
    return norm(make(T, (t) => { let s = 0; for (const [a, d, f0] of [[0, 0.16, 620], [0.2, 0.12, 760], [0.38, 0.32, 900]]) { const u = t - a; if (u < 0 || u > d) continue;
      ph = (ph + (f0 * (1 + 0.6 * u / d)) / SR) % 1; s += Math.sin(Math.PI * u / d) * f(2 * ph - 1, 1400 + 900 * Math.sin(TAU * 18 * u)); } return s; })); },
  // a crunch: a burst of short noise grains, bright and dry
  kriuk: () => { const n = noiseOf(31), r = rng(33), h = hp1(1500), T = 0.32; const grains = Array.from({ length: 14 }, () => r() * 0.2);
    return norm(make(T, (t) => { let s = 0; for (const g of grains) { const d = t - g; if (d >= 0 && d < 0.02) s += Math.exp(-d / 0.004); } return h(n()) * (s + 0.15 * Math.exp(-t / 0.05)); })); },
  // turned to stone: a heavy low "dun", a stony crackle running up
  membatu: () => { const n = noiseOf(41), r = rng(43), f = bp(4), T = 1.1; let ph = 0;
    return norm(make(T, (t) => { ph += (TAU * (70 * Math.exp(-t / 0.4) + 38)) / SR;
      const dun = Math.sin(ph) * Math.exp(-t / 0.45), crack = (r() < 0.004 * Math.exp(-t / 0.35) ? 1 : 0) * 2, crk = f(n() * crack + 0.05 * n(), 2000 + 2000 * t);
      return Math.tanh(1.4 * (dun + 0.8 * crk)); })); },
  // pebbles falling: small knocks, each a short damped tone
  "kerikil-jatuh": () => { const r = rng(51); const hits = Array.from({ length: 9 }, (_, k) => [k * 0.07 + r() * 0.05 + 0.3, 900 + r() * 1600]);
    return norm(make(1.2, (t) => { let s = 0; for (const [a, f0] of hits) { const d = t - a; if (d >= 0) s += Math.sin(TAU * f0 * d) * Math.exp(-d / 0.02); } return s; }), 0.8); },
  // a field at noon: soft wind, crickets in bursts, a few bird chirps
  "sawah-siang": () => { const n = noiseOf(61), l = lp1(500), r = rng(63), T = TOTAL + 0.5; const birds = Array.from({ length: 7 }, () => [r() * T, 2600 + r() * 1400]);
    return norm(make(T, (t) => { const wind = l(n()) * (0.6 + 0.4 * Math.sin(t * 0.7));
      const cr = Math.sin(TAU * 4700 * t) * (Math.sin(TAU * 26 * t) > 0.3 ? 1 : 0) * (0.5 + 0.5 * Math.sin(t * 1.9)) * 0.08;
      let b = 0; for (const [a, f0] of birds) { const d = t - a; if (d > 0 && d < 0.25) b += Math.sin(TAU * (f0 + 900 * Math.sin(TAU * 12 * d)) * d) * Math.sin(Math.PI * d / 0.25) * 0.25; }
      return wind * 2.5 + cr + b; }), 0.9); },
};

// ---- the bed: "kampung riang", 96 BPM, a pentatonic tune (C D E G A) on a suling, kecapi plucks, kendang (low "dhung", high "tak"), a soft gong per bar
const bed = () => {
  const bpm = 96, beat = 60 / bpm, bars = 5, out = new Float32Array(Math.round(bars * 4 * beat * SR)), hz = (mm) => 440 * Math.pow(2, (mm - 69) / 12), n = noiseOf(7);
  const add = (start, sec, fn) => { const s0 = Math.round(start * SR), k = Math.round(sec * SR); for (let i = 0; i < k && s0 + i < out.length; i++) out[s0 + i] += fn(i / SR); };
  const kecapi = (s, mm, a) => { const f = hz(mm); add(s, 0.9, (t) => a * Math.exp(-t / 0.25) * (Math.sin(TAU * f * t) + 0.5 * Math.sin(TAU * 2 * f * t) * Math.exp(-t / 0.08) + 0.2 * Math.sin(TAU * 3 * f * t)) * Math.min(1, t / 0.002)); };
  const suling = (s, mm, d, a) => { const f = hz(mm), l = lp1(3000); let ph = 0; add(s, d, (t) => { ph += (TAU * f * (1 + 0.006 * Math.sin(TAU * 5.5 * t) * Math.min(1, t / 0.2))) / SR;
    return a * env(t, 0.04, 0.08, d) * (Math.sin(ph) + 0.15 * Math.sin(2 * ph) + 0.12 * l(n())); }); };
  const dhung = (s, a) => { let ph = 0; add(s, 0.35, (t) => { ph += (TAU * (95 + 60 * Math.exp(-t / 0.04))) / SR; return a * Math.sin(ph) * Math.exp(-t / 0.14); }); };
  const tak = (s, a) => { const f = bp(3); add(s, 0.1, (t) => a * (f(n(), 900) * 2 + Math.sin(TAU * 420 * t)) * Math.exp(-t / 0.025)); };
  const gong = (s, a) => add(s, 2.4, (t) => a * Math.exp(-t / 0.9) * (Math.sin(TAU * 98 * t) + 0.5 * Math.sin(TAU * 196.8 * t) * (0.6 + 0.4 * Math.sin(TAU * 3 * t))));
  const C = [60, 62, 64, 67, 69, 72, 74, 76];
  const chords = [[48, 55, 60], [45, 52, 57], [43, 50, 55], [48, 55, 64], [45, 52, 60]];
  const tune = [[4, 3, 4, 5, 4, 3, 2, -1], [3, 2, 1, 2, 3, -1, 2, 1], [0, 1, 2, 3, 4, 5, 4, 3], [4, -1, 6, 5, 4, 3, 2, -1], [3, 4, 3, 2, 1, -1, 0, -1]];
  for (let b = 0; b < bars; b++) {
    const at = b * 4 * beat; gong(at, 0.18);
    for (let k = 0; k < 8; k++) kecapi(at + (k * beat) / 2, chords[b][k % 3] + 12, 0.12);
    [0, 1.5, 2, 3, 3.5].forEach((x) => dhung(at + x * beat, 0.35)); [1, 2.5, 3.75].forEach((x) => tak(at + x * beat, 0.22));
    tune[b].forEach((d, k) => { if (d >= 0) suling(at + (k * beat) / 2, C[d] + 12, beat * 0.55, 0.14); });
  }
  return norm(out, 0.9);
};

const cat = (name) => readWav(path.join(ROOT, "sfx", "wav", `${name}.wav`)).channels[0];
const EVENTS = [   // [seconds, sound ("@" = made here), volume]; the young man's steps every 0.5 s (his stride, not the bed)
  [0.5, "sandal-flap", 0.3], [1.0, "sandal-flap", 0.28], [1.5, "sandal-flap", 0.3], [2.0, "sandal-flap", 0.28], [2.5, "sandal-flap", 0.25], [3.0, "sandal-flap", 0.22], [3.5, "sandal-flap", 0.22],
  [1.4, "@lonceng-gerobak", 0.4], [2.25, "zoom-whoosh", 0.45], [2.55, "@kilau-kacamata", 0.5], [2.6, "@aura-api", 0.6],
  [DASH, "@lesat-kilat", 1.0], [DASH + 0.08, "@kotek-ayam", 0.4], [DASH + 0.3, "@rem-debu", 0.55], [DASH + 0.65, "magic-twinkle", 0.4],
  [BITE, "@kriuk", 0.8], [5.15, "zoom-whoosh", 0.4], [5.9, "@membatu", 0.75], [6.5, "wind-gust", 0.3], [6.8, "@kerikil-jatuh", 0.5], [8.0, "@kriuk", 0.45], [9.0, "ukulele-strum", 0.35],
];
const N = Math.round(TOTAL * SR), mix = new Float32Array(N);
const place = (src, at, vol) => { const s0 = Math.round(at * SR); for (let i = 0; i < src.length && s0 + i < N; i++) mix[s0 + i] += src[i] * vol; };
const made = Object.fromEntries(Object.entries(NEW).map(([k, f]) => [k, f()]));
const music = bed();
for (let i = 0; i < N; i++) {
  const t = i / SR, cut = t < DASH - 0.03 ? 1 : t < DASH ? (DASH - t) / 0.03 : t < BITE ? 0 : Math.min(1, (t - BITE) / 0.01);
  mix[i] += music[i % music.length] * 0.34 * cut + made["sawah-siang"][i] * 0.12;
}
for (const [t, name, vol] of EVENTS) place(name.startsWith("@") ? made[name.slice(1)] : cat(name), t, vol);
const lim = (x) => (Math.abs(x) < 0.7 ? x : Math.sign(x) * (0.7 + 0.25 * Math.tanh((Math.abs(x) - 0.7) / 0.25)));
for (let i = 0; i < N; i++) mix[i] = lim(mix[i]);
const outDir = path.join(ROOT, "out", "blocky");
mkdirSync(outDir, { recursive: true });
writeWav(path.join(outDir, "gorengan-audio.wav"), [mix, mix], SR);
for (const k of Object.keys(made)) writeWav(path.join(outDir, `sfx-${k}.wav`), [made[k]], SR);
writeWav(path.join(outDir, "bgm-kampung-riang.wav"), [music], SR);
console.log("wrote out/blocky/gorengan-audio.wav and the new sounds");
