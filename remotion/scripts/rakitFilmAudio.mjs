// Sound of samples A and B of the "Rakit Berirama" style test (scripts/rakitTest.mjs). One instrument joins with every part, on the clock of src/rakit/beats.ts.
// A: night rain, low drums, felt piano in A minor. B: the same build in steel and wood, with the sounds of the mechanism.
import { SR, TAU, bp, env, hat, hp1, hz, lp1, make, noiseOf, norm, place, pluck, rng, tone, track } from "../src/blocky/synth.ts";
import { BEAT, CATCH, GUST, HANDLE, OPEN, POLE, RIBS, TOTAL, ribAt } from "../src/rakit/beats.ts";

/** a room: four combs a side, dark */
const reverb = ([l, r], wet, decay) => [l, r].map((b, side) => { const o = b.slice(); for (const [d, g] of [[1557, 1], [1949, 0.9], [2389, 0.8], [2963, 0.7]]) { const n = d + side * 37, buf = new Float32Array(n), f = lp1(3200); let p = 0; for (let i = 0; i < b.length; i++) { const y = f(buf[p]); o[i] += y * wet * g; buf[p] = b[i] + y * decay; p = (p + 1) % n; } } return o; });

export function filmAudio(id) {
  const A = id === "A", dry = track(TOTAL + 4), put = (b, t, v, pan = 0) => place(dry, b, t, v, pan), S = BEAT / 4;
  const piano = (m, len = 1.4) => { const f = hz(m); return norm(make(len, (t) => [1, 2, 3, 4.02, 5.05].reduce((s, h, i) => s + (Math.sin(TAU * f * h * t) * Math.exp(-t * (1.6 + i * 2.2))) / (1 + i * 1.7), 0) * env(t, 0.006, 0.3, len)), 0.7); };
  const wood = (m) => { const f = hz(m); return norm(make(0.35, (t) => (Math.sin(TAU * f * t) * Math.exp(-t / 0.09) + 0.4 * Math.sin(TAU * f * 2.76 * t) * Math.exp(-t / 0.03)) * env(t, 0.001, 0.1, 0.35)), 0.7); };
  const drum = norm(make(0.9, (t) => Math.sin(TAU * (48 * t + 2.2 * (1 - Math.exp(-t / 0.03)))) * Math.exp(-t / 0.22) + 0.15 * Math.sin(TAU * 180 * t) * Math.exp(-t / 0.02)));
  const steel = (f, d = 0.12) => norm(make(0.6, (t) => (Math.sin(TAU * f * t) + 0.6 * Math.sin(TAU * f * 2.71 * t) + 0.4 * Math.sin(TAU * f * 4.93 * t)) * Math.exp(-t / d) + 0.5 * Math.sin(TAU * 190 * t) * Math.exp(-t / 0.03)));
  const air = (len, lo, hi, seed) => { const n = noiseOf(seed), f = bp(1.2); return norm(make(len, (t) => f(n(), lo + (hi - lo) * Math.sin((Math.PI * t) / len)) * env(t, len * 0.3, len * 0.5, len))); };
  const plop = (k) => { let ph = 0; return norm(make(0.16, (t) => { ph += (TAU * (420 + 90 * k + 2600 * t)) / SR; return Math.sin(ph) * Math.exp(-t / 0.035); })); };
  const flap = (() => { const n = noiseOf(7), l = lp1(900); return norm(make(0.3, (t) => l(n()) * env(t, 0.02, 0.22, 0.3))); })();
  // cloth: bass; pole: drum; ribs: pulse; handle: the tune; the gust empties the room
  const BASS = A ? [33, 33, 29, 29, 24, 31] : [33, 33, 36, 36, 29, 31], note = A ? (m) => piano(m) : wood;
  for (let bar = 0; bar < 6; bar++) for (const h of A ? [0, 1.25] : [0, 0.75, 1, 1.5]) { const t = bar * 2 + h; if (t < GUST || t >= CATCH) put(A ? tone(BASS[bar] + 12, 1.1) : pluck(BASS[bar] + (h === 0.75 ? 7 : 0), 0.3, 0.25), t, A ? 0.4 : 0.45); }
  for (let t = POLE; t < GUST; t += A ? 1 : BEAT) { put(drum, t, 0.75); if (A) put(drum, t + 0.75, 0.32); }
  for (let i = 0; RIBS + i * S * 2 < GUST; i++) put(hat(11 + i, 0.05), RIBS + i * S * 2, i % 2 ? 0.2 : 0.1, 0.3);
  if (!A) for (let t = OPEN + 0.5; t < GUST; t += 1) put(steel(1240, 0.04), t, 0.2, 0.2);
  [[0, 69], [0.5, 72], [0.75, 76], [1, 81], [1.5, 79], [1.75, 76], [2, 77], [2.25, 76], [2.5, 72], [2.75, 71]].forEach(([d, m]) => { put(note(m), HANDLE + d, 0.5, -0.15); if (d >= 1) put(note(m - 12), HANDLE + d, 0.25, 0.25); });
  if (A) [[0.5, 64], [1, 60]].forEach(([t, m]) => put(piano(m), t, 0.28));
  // what the picture does
  put(steel(310, 0.2), POLE, 0.6); put(drum, POLE, 0.4); put(flap, POLE, 0.4);
  [0, 2, 3, 5, 7, 8, 10, 12].forEach((n, k) => put(steel(900 * 2 ** (n / 12), 0.05), ribAt(k), A ? 0.26 : 0.4, k % 2 ? 0.4 : -0.4));
  put(steel(1900, 0.03), OPEN, 0.55); put(flap, OPEN - 0.03, 0.6); put(drum, OPEN, 0.5); put(wood(52), HANDLE, 0.8); put(steel(520, 0.06), HANDLE, 0.3);
  put(air(1.9, 260, 1500, 21), GUST - 0.45, 0.75); put(flap, GUST + 0.18, 0.8); put(steel(240, 0.25), GUST + 0.18, 0.7); for (let k = 0; k < 5; k++) put(steel(700 - 90 * k, 0.03), GUST + 0.18 + k * 0.035, 0.3, k % 2 ? 0.5 : -0.5);
  put(flap, CATCH - 0.05, 0.5);
  if (A) {
    const n = noiseOf(51), r = rng(9), l = lp1(170), l2 = lp1(700);
    put(norm(make(2.6, (t) => { const x = n(); return (l(x) * 3 + l2(x) * Math.exp(-t / 0.25)) * env(t, 0.02, 1.8, 2.6); })), 10.08, 0.6);      // thunder under the gust
    for (let i = 0; i < 1500; i++) { const f = 1400 + 5200 * r(); put(make(0.018, (t) => Math.sin(TAU * f * t) * Math.exp(-t / 0.003)), r() * TOTAL, 0.012 + 0.05 * r() ** 4, r() * 2 - 1); }   // the rain is single drops
    const h1 = hp1(900), l1 = lp1(5200);
    put(make(TOTAL, (t) => l1(h1(n())) * 0.055 * (0.8 + 0.2 * Math.sin((TAU * t) / 3) * Math.sin((TAU * t) / 4)) * (t > RIBS + 0.5 && t < OPEN + 0.75 ? 0.6 : 1)), 0, 1);   // softer while the lens is under the cloth
  } else {
    [0.5, 1, 1.5].forEach((t, k) => put(plop(k), t, 0.6, k * 0.3 - 0.3)); [1.4, 1.57, 1.74, 1.91].forEach((t, k) => put(plop(4 + k), t, 0.25));
    for (let t = POLE, k = 0; t < GUST; t += 0.2, k++) put(plop(6 + ((k * 5) % 7)), t, 0.05, Math.sin(k * 2.4) * 0.7);
  }
  return reverb(dry, A ? 0.085 : 0.03, A ? 0.8 : 0.55);
}
