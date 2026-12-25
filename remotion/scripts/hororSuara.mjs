// The sound of the POV horror loop, made from noise and sines; the moments come from src/horor/gerak.ts, so picture and sound cannot drift apart.
import { AT, CUT } from "../src/horor/gerak.ts";

const R = 48000, TAU = 2 * Math.PI;
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
/** two-pole filter: kind "lp" | "hp" | "bp" */
const filt = (kind, f, q = 0.8) => { let a = 0, b = 0; return (x, fr = f) => { const g = Math.tan((Math.PI * Math.min(fr, 20000)) / R), k = 1 / q, h = (x - (g + k) * a - b) / (1 + g * (g + k)), bp = g * h + a, lp = g * bp + b; a = g * h + bp; b = g * bp + lp; return kind === "lp" ? lp : kind === "hp" ? h : bp * k; }; };
/** an empty loop of so many seconds with the tools to fill it; done() adds the echo and returns the wav */
export function alat(long, late = (out) => out) {
  const N = R * long; seed = 7; const dry = [new Float32Array(N), new Float32Array(N)], wet = new Float32Array(N);
  /** adds fn(seconds since start) for len seconds; pan -1 left .. 1 right; room = how much echo; sounds that pass the end run on at the start */
  const add = (at, len, fn, { gain = 1, pan = 0, room = 0.25 } = {}) => { const s = Math.round(((at + long) % long) * R); for (let i = 0; i < len * R; i++) { const v = fn(i / R) * gain, k = (s + i) % N; dry[0][k] += v * Math.sqrt((1 - pan) / 2); dry[1][k] += v * Math.sqrt((1 + pan) / 2); wet[k] += v * room; } };
  const hitAt = (at, { f = 90, body = 0.09, click = 1400, noise = 0.5, ...o }) => { const n = filt("bp", click, 0.9); add(at, 0.4, (t) => Math.min(1, t * 900) * (Math.sin(TAU * (f * t + f * 0.02 * (1 - Math.exp(-t * 40)))) * Math.exp(-t / body) + noise * n(rnd()) * Math.exp(-t / 0.018)), o); };
  const done = () => {
    // the corridor's echo: combs of different length left and right, run twice so the tail closes the loop
    const out = [0, 1].map((c) => { const y = Float32Array.from(dry[c]); for (const [ms, fb] of [[31 + c * 2, 0.72], [43 - c * 3, 0.7], [59 + c, 0.66], [71 - c * 2, 0.62]]) { const d = Math.round(ms * 48), buf = new Float32Array(d), lp = filt("lp", 2600); for (let i = 0; i < 2 * N; i++) { const v = buf[i % d]; buf[i % d] = wet[i % N] + lp(v) * fb; if (i >= N) y[i - N] += v * 0.3; } } return y; });
    late(out);
    let peak = 0; for (const o of out) for (const v of o) peak = Math.max(peak, Math.abs(v)); if (!Number.isFinite(peak)) throw new Error("a sound gave NaN");
    const b = Buffer.alloc(44 + N * 4); b.write("RIFF", 0); b.writeUInt32LE(36 + N * 4, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(R, 24); b.writeUInt32LE(R * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(N * 4, 40);
    for (let i = 0; i < N; i++) for (let c = 0; c < 2; c++) b.writeInt16LE(Math.round((out[c][i] / peak) * 0.9 * 32767), 44 + i * 4 + c * 2); return b;
  };
  return { N, R, TAU, rnd, filt, add, hitAt, done };
}
export function suara(id) {
  const tape = id === "ps1", { N, add, hitAt, done } = alat(10, (out) => { if (!tape) return; for (let c = 0; c < 2; c++) { const src = Float32Array.from(out[c]), lp = filt("lp", 7000), hp = filt("hp", 90); for (let i = 0; i < N; i++) { const p = (i + 40 + 34 * Math.sin((TAU * 6 * i) / N) + 5 * Math.sin((TAU * 63 * i) / N)) % N, k = Math.floor(p), v = src[k] + (src[(k + 1) % N] - src[k]) * (p - k); out[c][i] = Math.tanh(hp(lp(v)) * 1.7) / 1.4; } } });
  // air: an uneasy room that never holds one note
  { const l = filt("lp", 160), r = filt("bp", 420, 2.2); add(CUT - 10, 9.66, (t) => { const swell = 0.5 + 0.3 * Math.sin(t * 1.1) + 0.2 * Math.sin(t * 2.7 + 1), end = Math.min(1, t * 6) * Math.min(1, (9.66 - t) * 40); return end * (l(rnd()) * 1.1 * swell + r(rnd(), 380 + 160 * Math.sin(t * 0.8)) * 0.16 * swell); }, { gain: 0.55, room: 0.2 }); }
  // dread rises after the sandals appear, stops dead with the light
  add(4.35, 1.95, (t) => (t / 1.95) ** 1.5 * (Math.sin(TAU * 55 * t + 2 * Math.sin(TAU * 0.9 * t)) + 0.6 * Math.sin(TAU * 58.3 * t) + 0.3 * Math.sin(TAU * (311 + 14 * t) * t)), { gain: 0.16, room: 0.5 });
  add(7.05, 2.33, (t) => (0.25 + 0.75 * (t / 2.33) ** 2) * (Math.sin(TAU * 49 * t) + 0.7 * Math.sin(TAU * 51.9 * t) + 0.22 * Math.sin(TAU * (622 + 30 * t) * t) * (t / 2.33) + 0.2 * Math.sin(TAU * (659 + 41 * t) * t) * (t / 2.33)) * Math.min(1, (2.33 - t) * 60), { gain: 0.2, room: 0.5 });
  // your sandals: heel, then the flap
  AT.steps.forEach((s, i) => { hitAt(s, { f: 78, click: 900, gain: 0.34, pan: i % 2 ? 0.2 : -0.2 }); const n = filt("bp", 2100, 1.4); add(s + 0.1, 0.09, (t) => n(rnd()) * Math.exp(-t / 0.018), { gain: 0.5, pan: i % 2 ? 0.2 : -0.2 }); });
  AT.knocks.forEach((s, i) => hitAt(s, { f: 168, body: 0.05, click: 700, noise: 0.9, gain: 0.5 + 0.08 * i, pan: 0.75, room: 0.6 }));
  for (let s = AT.rattle[0]; s < AT.rattle[1]; s += 0.05 + 0.05 * Math.abs(rnd())) { const f = 1700 + 900 * rnd(), g = 0.1 + 0.1 * Math.abs(rnd()); add(s, 0.09, (t) => (Math.sin(TAU * f * t) + 0.6 * Math.sin(TAU * f * 1.53 * t)) * Math.exp(-t / 0.013), { gain: g, pan: 0.7, room: 0.4 }); hitAt(s, { f: 120, body: 0.02, gain: 0.12, pan: 0.7 }); }
  // the hinge: a stick-slip squeal through wood
  for (const [a, b, g] of [[AT.creak[0], AT.creak[1], 0.5], [6.4, 6.9, 0.2]]) { const r1 = filt("bp", 620, 9), r2 = filt("bp", 1380, 11); let ph = 0; const L = b - a; add(a, L, (t) => { const u = t / L, f = 38 + 60 * u + 26 * Math.sin(u * 11) + 9 * Math.sin(u * 47); ph += f / R; const pulse = ph % 1 < 0.06 ? 1 : -0.06; return (r1(pulse, 520 + 300 * u) + 0.8 * r2(pulse, 1250 + 420 * Math.sin(u * 5))) * Math.sin(Math.PI * u) ** 0.5; }, { gain: g * 1.5, pan: -0.6, room: 0.5 }); }
  // the torch: contacts, dying buzz, two slaps on the housing, back on
  const click = (s, g = 0.4) => { const n = filt("hp", 2600); add(s, 0.05, (t) => n(rnd()) * Math.exp(-t / 0.004) + 0.5 * Math.sin(TAU * 2300 * t) * Math.exp(-t / 0.007), { gain: g, pan: 0.3 }); };
  [AT.back, AT.off, AT.on, AT.blink[0], AT.blink[1], AT.die].forEach((s) => click(s, 0.5)); for (const [a, b] of [[AT.flicker, AT.off], [AT.die - 0.24, AT.die]]) add(a, b - a, (t) => (Math.sin(TAU * 100 * t) > 0.6 ? 1 : 0) * (Math.sin(t * 90) > 0 ? 1 : 0.1), { gain: 0.09, pan: 0.3 });
  AT.taps.forEach((s) => { hitAt(s, { f: 240, body: 0.03, click: 1800, noise: 1, gain: 0.55, pan: 0.25 }); click(s + 0.02, 0.3); });
  // bare wet feet in the dark, each one closer
  AT.slaps.forEach((s, i) => { const n = filt("bp", 760, 0.7), h = filt("hp", 3000); add(s, 0.16, (t) => Math.min(1, t * 700) * (n(rnd()) * Math.exp(-t / 0.03) + 0.35 * h(rnd()) * Math.exp(-t / 0.012) + 0.6 * Math.sin(TAU * 95 * t) * Math.exp(-t / 0.04)), { gain: 0.42 + 0.26 * i, pan: -0.7 + 0.2 * i, room: 0.55 - 0.13 * i }); });
  for (let f = 0; f < 4; f++) hitAt(7.42 + f * 0.075, { f: 420, body: 0.014, click: 2600, noise: 0.8, gain: 0.22, pan: -0.5, room: 0.5 });
  // your breath and your heart
  const breath = (s, len, f, g) => { const n = filt("bp", f, 1.3); add(s, len, (t) => n(rnd(), f * (1 + 0.25 * Math.sin((Math.PI * t) / len))) * Math.sin((Math.PI * t) / len) ** 1.6, { gain: g, room: 0.04 }); };
  [[3.25, 0.35, 1900, 0.26], [4.42, 0.24, 2300, 0.5], [6.27, 0.12, 2300, 0.4], [8.42, 0.22, 2700, 0.8], [8.8, 0.18, 2200, 0.45], [9.05, 0.18, 2300, 0.5]].forEach((b) => breath(...b));
  for (let s = 6.5, gap = 0.6; s < 9.3; s += gap, gap *= 0.9) for (const [d, g] of [[0, 1], [0.13, 0.7]]) add(s + d, 0.22, (t) => Math.sin(TAU * (62 * t - 40 * t * t)) * Math.sin(Math.min(1, t * 60) * 1.57) * Math.exp(-t / 0.06), { gain: 0.34 * g, room: 0.02 });
  // someone is standing there: low blow, scraped strings above it
  add(AT.seen, 0.93, (t) => Math.min(1, t * 300) * (0.9 * Math.sin(TAU * (44 * t + 1.6 * (1 - Math.exp(-t * 18)))) * Math.exp(-t / 0.35)), { gain: 1.3, room: 0.3 });
  { const fs = [587, 622, 659, 698, 1244, 1318].map((f) => [f, rnd() * 6]), n = filt("bp", 2600, 1.2); add(AT.seen, 0.93, (t) => Math.min(1, t * 90) * Math.min(1, (0.93 - t) * 50) * (0.45 + 0.55 * Math.exp(-t / 0.3)) * (fs.reduce((a, [f, p]) => { const x = (f * (1 + 0.012 * Math.sin(t * 34 + p)) * t + p) % 1; return a + (2 * x - 1); }, 0) / 6 + 0.35 * n(rnd())), { gain: 0.85, room: 0.45 }); }
  if (tape) { const h = filt("hp", 3800); add(0, 10, () => h(rnd()), { gain: 0.022, room: 0 }); for (const s of [AT.off, AT.die, CUT - 0.05]) { const n = filt("bp", 1800, 0.6); add(s, 0.14, (t) => n(rnd()) * (Math.sin(t * 260) > 0 ? 1 : 0.2), { gain: 0.22, room: 0 }); } }
  return done();
}
