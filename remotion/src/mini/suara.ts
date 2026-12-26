/* The sound of look mini (DESIGN-mini.md): what a building site sounds like, one plucked bed, and the mix. A video's sfx.ts places the effects on its clock and
   returns mixOwn(...) from `own` (render.mjs lays it under the voice, sfx/mix.mjs). Synthesised, seeded, no samples (B105). */
import { SR, TAU, bp, env, hat, hp1, hz, kick, lp1, make, noiseOf, norm, place, track, type Buf } from "../blocky/synth.ts";

export const reverb = ([l, r]: Buf[], wet: number, decay: number): Buf[] => [l, r].map((b, side) => { const o = b.slice(); for (const [d, g] of [[1557, 1], [1949, 0.9], [2389, 0.8], [2963, 0.7]]) { const n = d + side * 37, buf = new Float32Array(n), f = lp1(3600); let p = 0; for (let i = 0; i < b.length; i++) { const y = f(buf[p]); o[i] += y * wet * g; buf[p] = b[i] + y * decay; p = (p + 1) % n; } } return o; });
export const partials = (m: number, len: number, list: number[][]) => { const f = hz(m); return norm(make(len, (t) => list.reduce((s, [h, a, d]) => s + a * Math.sin(TAU * f * h * t) * Math.exp(-t / d), 0) * env(t, 0.002, 0.08, len)), 0.7); };
export const steel = (f: number, d = 0.12) => norm(make(0.6, (t) => (Math.sin(TAU * f * t) + 0.6 * Math.sin(TAU * f * 2.71 * t) + 0.4 * Math.sin(TAU * f * 4.93 * t)) * Math.exp(-t / d) + 0.5 * Math.sin(TAU * 190 * t) * Math.exp(-t / 0.03)));
export const air = (len: number, lo: number, hi: number, seed: number) => { const n = noiseOf(seed), f = bp(1.2); return norm(make(len, (t) => f(n(), lo + (hi - lo) * Math.sin((Math.PI * t) / len)) * env(t, len * 0.35, len * 0.5, len))); };
export const glide = (a: number, b: number, len: number) => { let ph = 0; return norm(make(len, (t) => { ph += (TAU * a * (b / a) ** (t / len)) / SR; return Math.sin(ph) * env(t, 0.01, 0.06, len); }), 0.6); };
export const plop = (k: number) => { let ph = 0; return norm(make(0.16, (t) => { ph += (TAU * (420 + 90 * k + 2600 * t)) / SR; return Math.sin(ph) * Math.exp(-t / 0.035); })); };
export const thud = norm(make(0.35, (t) => Math.sin(TAU * (70 * t + 3 * (1 - Math.exp(-t / 0.025)))) * Math.exp(-t / 0.09) + 0.3 * Math.sin(TAU * 420 * t) * Math.exp(-t / 0.012)));
export const flap = (() => { const n = noiseOf(7), l = lp1(900); return norm(make(0.3, (t) => l(n()) * env(t, 0.02, 0.22, 0.3))); })();
export const squeak = (() => { let ph = 0; return norm(make(0.34, (t) => { ph += (TAU * (900 - 900 * t + 60 * Math.sin(TAU * 38 * t))) / SR; return (Math.sin(ph) + 0.4 * Math.sin(2 * ph)) * env(t, 0.03, 0.12, 0.34); }), 0.5); })();
export const click = (() => { const a = steel(2600, 0.012), b = steel(1500, 0.02); return norm(make(0.12, (t) => a[Math.floor(t * SR)] + (t > 0.03 ? 0.7 * b[Math.floor((t - 0.03) * SR)] : 0))); })();
export const boing = (() => { let ph = 0; return norm(make(0.5, (t) => { ph += (TAU * (190 + 160 * t + 60 * Math.sin(TAU * 17 * t) * Math.exp(-4 * t))) / SR; return Math.sin(ph) * Math.exp(-t / 0.16); })); })();
export const tick = (f: number) => norm(make(0.05, (t) => Math.sin(TAU * f * t) * Math.exp(-t / 0.007) + 0.4 * Math.sin(TAU * f * 2.4 * t) * Math.exp(-t / 0.003)));
/** a breath of noise around `f0`: steam, brush, dust, a splash */
export const noise = (len: number, f0: number, q: number, seed: number, a: number, r: number) => { const n = noiseOf(seed), f = bp(q); return norm(make(len, (t) => f(n(), f0) * env(t, a, r, len))); };
export const PLUCKED = { lead: (m: number) => partials(m, 0.5, [[1, 1, 0.14], [2, 0.35, 0.09], [3, 0.12, 0.05]]), bass: (m: number) => { const f = hz(m + 12), l = lp1(700); return norm(make(0.26, (t) => l(((f * t) % 1) * 2 - 1) * env(t, 0.02, 0.08, 0.26)), 0.8); }, kick: () => kick(3), hat: (i: number) => (i % 4 === 2 ? tick(2300) : hat(21 + i, 0.03)), clap: () => tick(1250), wet: 0.03, decay: 0.5 };

/** the plucked bed at 120 beats a minute: four root notes (`minors`: which of them carry a minor chord), silent in every `quiet` stretch */
export function bed(seconds: number, ROOT: number[], minors: number[], quiet: number[][]): Buf[] {
  const o = PLUCKED, out = track(seconds + 3), put = (b: Buf, t: number, v: number, pan = 0) => place(out, b, t, v, pan), hush = (t: number) => quiet.some(([a, b]) => t >= a && t < b);
  for (let bar = 0; bar * 2 < seconds; bar++) { const r = ROOT[bar % 4], minor = minors.includes(r), T0 = bar * 2; for (const [h, n, v] of [[0, 0, 0.5], [0.75, 7, 0.35], [1, 0, 0.42], [1.5, 12, 0.35]]) if (!hush(T0 + h)) put(o.bass(r + n), T0 + h, v); [0.5, 1, 1.75].forEach((h, i) => { const n = [0, minor ? 3 : 4, 7, 12][(bar + i * 2) % 4]; if (!hush(T0 + h)) put(o.lead(r + 36 + n - (r > 33 ? 12 : 0)), T0 + h, 0.3, i * 0.3 - 0.3); }); for (let i = 0; i < 8; i++) if (T0 > 6 && !hush(T0 + i / 4)) put(hat(21 + i, 0.03), T0 + i / 4, i % 2 ? 0.14 : 0.07, 0.3); if (T0 >= 8) for (const h of [0, 1]) if (!hush(T0 + h)) put(kick(3), T0 + h, 0.4); }
  return reverb(out, 0.03, 0.5);
}
const FX = 0.5, BED = 0.2, LEVEL = 1;
/** effects and bed as one track: what rings past the end is folded onto the start, so the loop has no gap */
export function mixOwn(seconds: number, effects: Buf[], music: Buf[]): [Buf, Buf] {
  const len = Math.round(seconds * SR);
  return [0, 1].map((c) => { const h = hp1(28), o = new Float32Array(len); for (let i = 0; i < effects[c].length; i++) o[i % len] += (effects[c][i] * FX + (music[c][i] ?? 0) * BED) * LEVEL; return o.map((x) => 0.88 * Math.tanh(h(x) / 0.88)); }) as [Buf, Buf];
}
