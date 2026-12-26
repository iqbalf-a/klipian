// Music and sound of the 20 s samples B, G, H, J (scripts/rakit20.mjs), on the clock of src/rakit/clock20.ts. One tune, four orchestras: every part adds an instrument,
// every problem stops the drums for a beat, the wind takes all of it away and the cloth starts again.
import { spawnSync } from "node:child_process";
import { SR, TAU, bp, env, hat, hp1, hz, kick, lp1, make, noiseOf, norm, place, pluck, track } from "../src/blocky/synth.ts";
import { BEAT, CATCH, COAT, DROP, FOLD, GUST, HANDLE, LAUNCH, LOCK, NOTES, OPEN, POLE, SHUT, SLIP, TOTAL, ribAt } from "../src/rakit/clock20.ts";
import { PLUCKED, air, boing, click, flap, glide, partials, plop, reverb, squeak, steel, thud, tick } from "../src/mini/suara.ts";
import { writeWav } from "../sfx/wav.mjs";

const PITCH = [72, 74, 76, 79, 81, 84, 86], ROOT = [33, 33, 29, 31, 33, 29, 36, 31, 29, 31];
const pulse = (m, len, duty = 0.25, slide = 0) => { let ph = 0; return norm(make(len, (t) => { ph = (ph + (hz(m) * 2 ** ((slide * t) / len / 12)) / SR) % 1; return ((ph < duty ? 1 : -1) + 1 - 2 * duty) * env(t, 0.002, 0.03, len) * Math.exp(-t / (len * 0.9)); }), 0.5); };
const triangle = (m, len) => { const f = hz(m); return norm(make(len, (t) => (Math.round(Math.abs(((f * t) % 1) * 4 - 2) * 4) / 4 - 1) * env(t, 0.002, 0.03, len)), 0.7); };
const scratch = (() => { const n = noiseOf(41), f = bp(2.2); return norm(make(0.16, (t) => f(n(), 2600 + 900 * Math.sin(TAU * 6 * t)) * env(t, 0.03, 0.09, 0.16)), 0.6); })();
const noiseHit = (len, seed) => { const n = noiseOf(seed); let v = 0, k = 0; return norm(make(len, (t) => { if (k++ % 7 === 0) v = Math.sign(n()); return v * Math.exp(-t / (len / 4)); }), 0.6); };

const BAND = {
  B: { lead: (m) => partials(m - 12, 0.45, [[1, 1, 0.12], [2.76, 0.4, 0.04], [5.4, 0.2, 0.015]]), bass: (m) => pluck(m + 12, 0.32, 0.22), kick: () => thud, hat: (i) => hat(11 + i, 0.05), clap: () => steel(1240, 0.04), wet: 0.035, decay: 0.55 },
  G: PLUCKED,
  H: { lead: (m) => partials(m, 0.9, [[1, 1, 0.26], [3.93, 0.32, 0.07], [9.2, 0.12, 0.02]]), bass: (m) => pluck(m + 12, 0.4, 0.08), kick: () => thud, hat: (i) => tick(3400 + 300 * (i % 3)), clap: () => tick(900), wet: 0.06, decay: 0.68 },
  J: { lead: (m) => pulse(m, 0.2, 0.25), bass: (m) => triangle(m + 12, 0.22), kick: () => norm(make(0.12, (t) => Math.sign(Math.sin(TAU * (60 * t + 4 * (1 - Math.exp(-t / 0.02))))) * Math.exp(-t / 0.05)), 0.6), hat: (i) => noiseHit(0.04, 5 + i), clap: () => noiseHit(0.14, 3), wet: 0, decay: 0 },
};

export function build(id) {
  const P = id === "P", o = BAND[P ? "G" : id], J = id === "J", G = id === "G" || P, H = id === "H", dry = track(TOTAL + 3), put = (b, t, v, pan = 0) => t >= 0 && place(dry, b, t, v, pan), problem = [DROP, FOLD, SHUT, SLIP], quiet = (t) => problem.some((p) => t >= p && t < p + 1) || (t >= GUST && t < CATCH);
  // cloth: bass. Wax: a shaker. Pole: drum. Ribs: chords on the off-beat. Lock: clap. Handle: the tune in two octaves.
  ROOT.forEach((r, bar) => [0, 0.75, 1, 1.5].forEach((h) => { const t = bar * 2 + h; if (!(t >= GUST && t < CATCH)) put(o.bass(r + (h === 0.75 ? 7 : h === 1.5 ? 12 : 0)), t, id === "J" ? 0.3 : 0.38); }));
  for (let t = COAT, i = 0; t < GUST; t += BEAT / 2, i++) if (!quiet(t)) put(o.hat(i), t, i % 2 ? 0.22 : 0.12, 0.3);
  for (let t = POLE; t < GUST; t += BEAT) if (!quiet(t) || t % 2 === 0) put(o.kick(), t, 0.72);
  for (let t = OPEN + 0.25; t < GUST; t += BEAT) if (!quiet(t)) { const r = ROOT[Math.floor(t / 2)] + 36, minor = [33].includes(ROOT[Math.floor(t / 2)]); [0, minor ? 3 : 4, 7].forEach((n) => put(o.lead(r + n - (r > 66 ? 12 : 0)), t, 0.12, -0.3)); }
  for (let t = LOCK + 0.5; t < GUST; t += 1) if (!quiet(t)) put(o.clap(), t, 0.3, 0.15);
  NOTES.forEach(([t, b]) => { put(o.lead(PITCH[b]), t, H ? 0.7 : 0.5, (b - 3) * 0.12); if (t >= HANDLE && t < GUST) put(o.lead(PITCH[b] - 12), t, 0.22, 0.25); });
  // a problem: two falling notes in the hole the drums leave
  problem.forEach((t) => { put(o.lead(75), t, 0.42); put(o.lead(70), t + 0.25, 0.42); put(o.lead(69), t + 0.5, 0.34); });
  // what the picture does
  const hitIn = (t, v = 0.6) => { if (J) [0, 4, 7, 12].forEach((n, k) => put(pulse(76 + n, 0.09, 0.5), t + k * 0.045, 0.4)); else { put(thud, t, v); put(id === "B" ? steel(310, 0.2) : tick(G ? 640 : 1100), t, v * 0.8); } };
  put(J ? pulse(60, 0.4, 0.5, 24) : air(0.6, 700, 3200, 31), COAT - 0.05, 0.35); hitIn(COAT, 0.3);
  if (P) { for (let i = 0; i < 5; i++) put(plop(i), DROP + 0.58 + i * 0.13, 0.5); } else { put(J ? pulse(76, 0.4, 0.5, -30) : glide(620, 190, 0.5), DROP + 0.05, 0.3); put(flap, DROP + 0.5, 0.6); }
  hitIn(POLE, 0.8); put(flap, POLE, 0.4);
  [0, 2, 4, 5, 7, 9, 11, 12].forEach((n, k) => put(J ? pulse(72 + n, 0.08, 0.125) : id === "B" ? steel(900 * 2 ** (n / 12), 0.05) : H ? o.lead(72 + n) : tick(700 * 2 ** (n / 12)), ribAt(k), 0.45, k % 2 ? 0.4 : -0.4));
  if (J) hitIn(OPEN); else { put(flap, OPEN - 0.04, 0.7); put(thud, OPEN, 0.5); }
  if (P) { put(boing, FOLD + 0.05, 0.5); for (const [a, b, n] of [[4.3, 5, 4], [SHUT, LOCK, 10], [13.25, 15.75, 14]]) for (let i = 0; i < n; i++) put(scratch, a + ((b - a) * i) / n, 0.16, (i % 2) * 0.5 - 0.25); } else { put(J ? pulse(79, 0.6, 0.5, -24) : glide(880, 260, 0.65), SHUT + 0.03, 0.26); put(flap, SHUT + 0.4, 0.45); }
  if (G) { put(boing, P ? LOCK : 8.5, 0.7); for (const t of [5.05, 5.15, 5.6, 5.75, 8.1, 13.05, 13.2]) put(plop(1), t, 0.25); for (let t = 4.5; t < 6; t += 0.25) put(tick(1500), t, 0.3, -0.5); }
  hitIn(LOCK, 0.6); if (!J) { put(steel(1900, 0.03), LOCK, 0.6); put(steel(1300, 0.03), LOCK + 0.06, 0.4); }
  for (const t of [SLIP, SLIP + 0.6]) { put(J ? pulse(70, 0.25, 0.5, -14) : P ? click : squeak, t, P ? 0.6 : 0.3); if (P) put(boing, t + 0.32, 0.5); }
  hitIn(HANDLE, 0.8);
  if (H) for (let i = 0; i < 26; i++) { put(tick(1500 + 45 * i), DROP + 0.22 + (i / 25) * 0.7, 0.42, -0.8 + (1.6 * i) / 25); put(tick(1500 + 45 * i), 17.6 + i * 0.03, 0.16, -0.8 + (1.6 * i) / 25); }
  if (P) { put(click, HANDLE, 0.8); for (let i = 0; i < 4; i++) { put(click, GUST + i * 0.25, 0.8); put(tick(900 + 200 * i), GUST + 0.12 + i * 0.25, 0.4); } put(thud, LAUNCH, 0.9); put(boing, LAUNCH, 0.8); put(glide(280, 1500, 0.7), LAUNCH, 0.35); for (let i = 0; i < 9; i++) put(tick(700 + 260 * ((i * 4) % 7)), LAUNCH + 0.75 + i * 0.08, 0.3, Math.sin(i * 2.4) * 0.7); for (let i = 0; i < 16; i++) put(plop(i % 6), 18.55 + i * 0.075 - (i > 7 ? 0.4 : 0), 0.3, Math.sin(i * 2) * 0.6); return reverb(dry, o.wet, o.decay); }
  put(J ? (() => { const n = noiseHit(2.6, 9), a = n.length; return n.map((_, i) => { const t = i / SR; return Math.sign(Math.sin(i * 12.9898) * 43758.5 % 1) * 0.35 * env(t, 0.5, 1.6, a / SR) * (0.6 + 0.4 * Math.sin(TAU * 3 * t)); }); })() : air(2.8, 260, 1500, 21), GUST - 0.45, J ? 0.3 : 0.8);
  put(flap, GUST + 0.18, 0.8); put(J ? noiseHit(0.3, 4) : steel(240, 0.25), GUST + 0.18, 0.6); for (let k = 0; k < 5; k++) put(J ? pulse(84 - 3 * k, 0.07, 0.5) : steel(700 - 90 * k, 0.03), GUST + 0.18 + k * 0.05, 0.28, k % 2 ? 0.5 : -0.5);
  put(J ? pulse(60, 0.6, 0.5, 26) : glide(300, 1100, 0.6), LAUNCH, 0.24); put(J ? pulse(86, 1.1, 0.25, -26) : glide(1200, 420, 1.1), LAUNCH + 0.75, 0.16); if (J) for (let i = 0; i < 5; i++) put(pulse(90 - 4 * i, 0.08, 0.5), LAUNCH + 0.2 + i * 0.3, 0.3);
  put(flap, CATCH - 0.05, 0.6); put(thud, CATCH, 0.3);
  for (const w of [0, TOTAL]) [0.5, 1, 1.5, 1.4, 1.57, 1.74, 1.91].forEach((t, k) => put(J ? pulse(88 + (k % 3), 0.04, 0.5) : plop(k), t + w - 0, w ? 0 : 0.3, k * 0.2 - 0.6));
  if (!J) for (let t = COAT, k = 0; t < GUST; t += 0.25, k++) put(plop(6 + ((k * 5) % 7)), t + 0.06 * ((k * 3) % 4), 0.05, Math.sin(k * 2.4) * 0.7);
  return o.wet ? reverb(dry, o.wet, o.decay) : dry;
}
/** folds the tails over the loop point and brings the file to -14 LUFS under a soft limit */
export function audio(id, file) {
  const len = TOTAL * SR, raw = build(id).map((b) => { const h = hp1(28), o = b.slice(0, len); for (let i = len; i < b.length; i++) o[i - len] += b[i]; return o.map((x) => h(x)); }); let gain = 0.8, lufs = 0;
  for (let k = 0; k < 4; k++) { writeWav(file, raw.map((b) => b.map((x) => 0.89 * Math.tanh((x * gain) / 0.89))), SR); lufs = +spawnSync("ffmpeg", ["-hide_banner", "-i", file, "-af", "ebur128", "-f", "null", "-"], { encoding: "utf8" }).stderr.match(/I:\s+(-?[\d.]+) LUFS/g).pop().match(/-?[\d.]+/)[0]; if (Math.abs(lufs + 14) < 0.2) break; gain *= 10 ** ((-14 - lufs) / 20); }
  console.log(id, lufs, "LUFS, gain", gain.toFixed(2));
}
