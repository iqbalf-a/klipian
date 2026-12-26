/* The sound of Adik minta ditemenin: every effect is made here and hangs on the moments of cast.ts; the voices are raka.wav, adik.wav and pintu.wav (the one take of the voice behind the door) beside this file. No music but Adik's phone game. */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DEKAT, alat, campur, jauh } from "../../src/horor/suara.ts";
import type { SfxEvent } from "../../src/sfx.ts";
import { AT, FALLS, PANJANG, SAID } from "./cast.ts";

/** nothing from the catalogue: the whole sound is `own` (B201) */
export function sfx(): SfxEvent[] { return []; }

const { TAU, rnd, filt, add, hitAt, done } = alat(PANJANG), ss = (t: number, a: number, b: number) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
/** 1 while the house sounds normal; nothing at all around Adik's line; back in the dark, so the loop closes */
const calm = (t: number) => (t > 50 ? ss(t, AT.dark, AT.on) : 1 - ss(t, AT.hush - 0.12, AT.hush));
// the night: air that never holds one note, and crickets outside, far on the right
for (const pan of [-0.5, 0.5]) { const l = filt("lp", 150), r = filt("bp", 420, 1.4); add(0, PANJANG, (t) => (0.12 + 0.88 * calm(t)) * (0.75 + 0.25 * Math.sin(t * 0.8 + pan * 4)) * (l(rnd()) + 0.16 * r(rnd(), 400 + 130 * Math.sin(t * 0.5 + pan))), { gain: 0.3, pan, room: 0.12 }); }
for (let t = 0.3, i = 0; t < PANJANG - 0.6; t += 0.62 + 0.5 * Math.abs(rnd()), i++) { const g = calm(t) * (0.6 + 0.4 * Math.abs(rnd())), f = 4100 + 260 * rnd(); if (g > 0.05) add(t, 0.34, (u) => Math.sin(TAU * f * u) * Math.max(0, Math.sin(TAU * 27 * u)) ** 2 * Math.sin((Math.PI * u) / 0.34), { gain: 0.02 * g, pan: 0.75, room: 0.4 }); }
// water in the bathroom: it stops while the light is on
const drip = (at: number, gain: number) => { const f = 820 + 160 * rnd(); add(at, 0.25, (t) => Math.sin(TAU * (f * t + 2500 * t * t)) * Math.exp(-t / 0.04) * Math.min(1, t * 700), { gain, pan: 0.04, room: 0.7 }); };
for (const t of [0.9, 2.35, 4.0, 5.3, 7.1, 8.5, 10.4, 11.9, 13.9, 15.2, AT.drip, 57.5]) drip(t, 0.15);
// Adik's game, through a phone and a curtain on the left: it is there from the first second and stops before the line
{ const step = 0.2, tune = [0, 4, 7, 12, 7, 4, 9, 7, 5, 9, 12, 14, 12, 9, 7, -1, 2, 5, 9, 14, 9, 5, 11, 9, 7, 11, 14, 16, 14, 11, 7, -1], note = (at: number, semi: number, len: number, gain: number) => { const f = 523.25 * 2 ** (semi / 12), l = filt("lp", 2100), h = filt("hp", 420); add(at, len, (t) => h(l(Math.sign(Math.sin(TAU * f * t)) * 0.5 + Math.sin(TAU * f * t) * 0.5)) * Math.exp(-t / (len * 0.45)) * Math.min(1, t * 300), { gain, pan: -0.72, room: 0.3 }); };
  const near = (t: number) => 0.7 + 0.5 * (ss(t, 5, 6) - ss(t, 7.4, 8.4)) + 0.8 * (ss(t, AT.win, AT.win + 0.6) - ss(t, 29.3, 30.5)) + 0.25 * ss(t, 36, 41);
  for (let i = 0; i * step < PANJANG; i++) { const t = i * step; if ((t > AT.win - 0.4 && t < AT.win + 2.1) || (t >= AT.hush - 0.15 && t < 57.35)) continue; const n = tune[i % tune.length]; if (n >= 0) note(t, n - 5, 0.19, 0.062 * near(t)); if (i % 8 === 4) { const b = filt("hp", 2500); add(t, 0.06, (u) => b(rnd()) * Math.exp(-u / 0.012), { gain: 0.03 * near(t), pan: -0.72, room: 0.2 }); } }
  [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => note(AT.win + i * 0.11, n - 5, i === 6 ? 1.1 : 0.2, 0.125)); }
const rustle = (at: number, len: number, gain: number, pan: number) => { const n = filt("bp", 2600, 0.7); add(at, len, (t) => n(rnd(), 2000 + 1200 * Math.sin(t * 13)) * Math.abs(Math.sin((Math.PI * t) / len)) ** 1.5 * (0.6 + 0.4 * Math.sin(t * 47)), { gain, pan, room: 0.08 }); }, breath = (at: number, len: number, f: number, gain: number) => { const n = filt("bp", f, 1.3); add(at, len, (t) => n(rnd(), f * (1 + 0.25 * Math.sin((Math.PI * t) / len))) * Math.abs(Math.sin((Math.PI * t) / len)) ** 1.6, { gain, room: 0.03 }); }, click = (at: number, gain: number, pan: number) => { const n = filt("hp", 1900); add(at, 0.07, (t) => n(rnd()) * Math.exp(-t / 0.005) + 0.6 * Math.sin(TAU * 1500 * t) * Math.exp(-t / 0.008) + 0.7 * Math.sin(TAU * 310 * t) * Math.exp(-t / 0.014), { gain, pan, room: 0.18 }); };
// your own body: slippers on stone, sleeves
FALLS.forEach((f, i) => f.slice(1).forEach(([a, b]) => { const pan = i ? -0.15 : 0.15; hitAt(b - 0.03, { f: 78, click: 1000, gain: 0.32, pan }); rustle(a, 0.22, 0.12, pan); }));
rustle(12.0, 0.5, 0.18, -0.35); rustle(31.8, 0.55, 0.22, -0.3); rustle(35.95, 0.6, 0.14, -0.3); rustle(AT.see + 0.1, 0.8, 0.16, 0); rustle(50.9, 0.35, 0.3, 0);
click(AT.switch, 0.75, -0.3); { const n = filt("bp", 1200, 3); add(AT.switch + 0.05, 0.3, (t) => n(Math.sin(TAU * 100 * t) + 0.4 * rnd()) * Math.exp(-t / 0.08), { gain: 0.1, room: 0.4 }); }
breath(6.9, 1.0, 900, 0.16); breath(24.0, 0.35, 1800, 0.14); breath(30.2, 0.9, 1000, 0.16); breath(37.0, 0.8, 1300, 0.24); breath(40.5, 0.75, 1200, 0.2); breath(48.75, 0.7, 1700, 0.34); breath(49.4, 0.6, 1300, 0.24); breath(50.95, 0.32, 2400, 0.6);
// after Adik's line: nothing, then the heart. It is quicker after the voice at the door has spoken again
for (let s = 47.0, gap = 1.0; s < AT.die - 0.15; s += gap, gap = Math.max(0.52, gap * 0.95)) if (s < 49.8 || s > 50.7) for (const [d, g] of [[0, 1], [0.15, 0.7]]) add(s + d, 0.22, (t) => (Math.sin(TAU * (64 * t - 40 * t * t)) + 0.25 * Math.sin(TAU * 150 * t)) * Math.sin(Math.min(1, t * 60) * 1.57) * Math.exp(-t / 0.06), { gain: (0.2 + 0.16 * ss(s, 50, 56)) * g, room: 0.02 });
// something low grows from the shadows on and is cut off with the light
{ const from = 52.6, len = AT.out - from; add(from, len, (t) => (t / len) ** 2 * Math.min(1, (len - t) * 90) * (Math.sin(TAU * 51 * t) + 0.7 * Math.sin(TAU * 54.3 * t) + 0.2 * Math.sin(TAU * (520 + 16 * t) * t) + 0.17 * Math.sin(TAU * (553 + 21 * t) * t)), { gain: 0.15, room: 0.5 }); }
// bare soles on wet tiles, close behind the door
for (const [at, pan] of [[AT.one + 0.1, -0.1], [AT.two + 0.1, 0.1]]) { const n = filt("bp", 1500, 0.8); add(at, 0.2, (t) => Math.min(1, t * 400) * (n(rnd(), 900 + 1700 * Math.exp(-t / 0.03)) * Math.exp(-t / 0.045) + 0.5 * Math.sin(TAU * 96 * t) * Math.exp(-t / 0.05)), { gain: 0.62, pan, room: 0.35 }); }
// the handle: a dry spring that catches three times and stops halfway
{ const [a, b] = AT.handle, n = filt("bp", 1700, 7), m = filt("bp", 2900, 9); let ph = 0; add(a, b - a, (t) => { const u = t / (b - a), f = 170 + 120 * u + 18 * Math.sin(t * 41); ph += f / 48000; const saw = (ph % 1) * 2 - 1, grip = 0.35 + 0.65 * Math.max(0, Math.sin(t * 17)) ** 0.7; return (n(saw, 1500 + 700 * u) + 0.6 * m(saw + 0.3 * rnd())) * grip * Math.sin(Math.PI * Math.min(1, u * 1.02)) ** 0.5; }, { gain: 0.5, pan: 0.22, room: 0.3 }); click(a, 0.35, 0.22); click(b, 0.8, 0.22); }
click(AT.out, 1, 0); hitAt(AT.out, { f: 70, body: 0.14, click: 700, noise: 0.7, gain: 0.95, room: 0.5 }); click(AT.die, 0.55, 0.25); breath(AT.die + 0.06, 0.18, 2200, 0.35); click(AT.on, 0.45, 0.25);

let made: [Float32Array, Float32Array] | null = null;
/** Raka close to the ear; the voice behind the door straight ahead and dull; Adik from the bedroom on the left */
export const own = () => (made ??= campur(path.dirname(fileURLToPath(import.meta.url)), PANJANG, done(), SAID, { raka: DEKAT, adik: jauh(1.0, 0.5), pintu: "highpass=f=170,lowpass=f=3000,equalizer=f=900:t=q:w=1:g=3,acompressor=threshold=-24dB:ratio=2.5:attack=4:release=120:makeup=1.5,aecho=0.9:0.8:23|41|67:0.24|0.17|0.1,pan=stereo|c0=0.82*c0|c1=0.86*c0" }));
