/* The sound of Bu, ini seragam siapa?: every effect is made here and hangs on the moments of cast.ts; the voices are raka.wav and ibu.wav beside this file. No music. */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DEKAT, alat, campur, jauh } from "../../src/horor/suara.ts";
import type { SfxEvent } from "../../src/sfx.ts";
import { AT, FALLS, PANJANG, SAID, TETES, setrika } from "./cast.ts";

/** nothing from the catalogue: the whole sound is `own` (B201) */
export function sfx(): SfxEvent[] { return []; }

const { TAU, rnd, filt, add, hitAt, done } = alat(PANJANG), ss = (t: number, a: number, b: number) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
/** how much of the rain is heard: far away while Ibu speaks to nobody, back with the basket */
const rain = (t: number) => 1 - 0.72 * ss(t, AT.off, AT.off + 1.6) * (1 - ss(t, 52.6, 55.5));
// rain on the yard and the roof, on the right where the window is: a wide hush that never holds still, and single drops on the sill
for (const pan of [-0.35, 0.65]) { const l = filt("lp", 900, 0.6), h = filt("bp", 3600, 0.5), slow = (t: number) => 0.8 + 0.12 * Math.sin((t * TAU * 5) / PANJANG + pan * 3) + 0.08 * Math.sin((t * TAU * 13) / PANJANG + pan); add(0, PANJANG, (t) => rain(t) * slow(t) * (0.55 * l(rnd()) + 0.5 * h(rnd())), { gain: pan > 0 ? 0.13 : 0.085, pan, room: 0.05 }); }
for (let t = 0.1; t < PANJANG - 0.2; t += 0.07 + 0.22 * Math.abs(rnd())) { const f = 1300 + 1500 * Math.abs(rnd()), g = rain(t) ** 1.5 * (0.3 + 0.7 * Math.abs(rnd())); add(t, 0.06, (u) => Math.sin(TAU * f * u * (1 + 3 * u)) * Math.exp(-u / 0.009), { gain: 0.05 * g, pan: 0.75, room: 0.25 }); }
// tempe in hot oil behind the curtain: a hiss full of small cracks; louder while Raka waits, then the fire goes off and it dies away
const oil = (t: number) => (t > 50 ? ss(t, 55, PANJANG) : (1 + 0.5 * ss(t, 12, 17) * (1 - ss(t, 20, 26))) * (1 - 0.4 * ss(t, 39.8, 40.4)) * (t < AT.off ? 1 : Math.exp(-(t - AT.off) / 0.35)));
{ const n = filt("bp", 2700, 0.6), m = filt("lp", 5200); add(0, PANJANG, (t) => m(n(rnd())) * oil(t) * (0.75 + 0.25 * Math.sin(t * 2.3) * Math.sin(t * 0.7)), { gain: 0.13, pan: -0.16, room: 0.3 }); }
for (let t = 0; t < PANJANG - 0.1; t += 0.018 + 0.1 * Math.abs(rnd())) { const g = oil(t) * Math.abs(rnd()) ** 2.5, f = 1800 + 2600 * Math.abs(rnd()); if (g > 0.03) add(t, 0.03, (u) => rnd() * Math.exp(-u / 0.003) + Math.sin(TAU * f * u) * Math.exp(-u / 0.005), { gain: 0.24 * g, pan: -0.16 + 0.1 * rnd(), room: 0.35 }); }
const click = (at: number, gain: number, pan: number, room = 0.2) => { const n = filt("hp", 1700); add(at, 0.08, (t) => n(rnd()) * Math.exp(-t / 0.004) + 0.6 * Math.sin(TAU * 1250 * t) * Math.exp(-t / 0.009) + 0.7 * Math.sin(TAU * 260 * t) * Math.exp(-t / 0.016), { gain, pan, room }); };
click(AT.off - 0.06, 0.32, -0.15, 0.6); click(AT.off + 0.05, 0.5, -0.15, 0.6);
// wet cloth, sleeves, a hand that squeezes
const rustle = (at: number, len: number, gain: number, pan: number, f = 2300) => { const n = filt("bp", f, 0.7); add(at, len, (t) => n(rnd(), f * (0.85 + 0.4 * Math.sin(t * 13))) * Math.abs(Math.sin((Math.PI * t) / len)) ** 1.4 * (0.6 + 0.4 * Math.sin(t * 43)), { gain, pan, room: 0.06 }); };
for (const [a, l, g, p] of [[2.9, 0.5, 0.12, 0], [6.7, 0.5, 0.18, -0.2], [11.2, 0.9, 0.3, 0], [12.4, 0.4, 0.12, 0.15], [20.3, 0.4, 0.16, 0], [20.8, 0.8, 0.28, 0], [23.1, 0.8, 0.26, -0.1], [27.6, 0.4, 0.12, 0.1], [51.7, 0.4, 0.2, 0], [54.2, 0.6, 0.22, 0.2], [55.0, 1.4, 0.34, 0.1]]) rustle(a, l, g, p);
for (const k of AT.squeeze) { const n = filt("bp", 900, 2.2); add(k - 0.2, 0.42, (t) => n(rnd(), 500 + 1500 * Math.sin((Math.PI * t) / 0.42)) * Math.sin((Math.PI * t) / 0.42) ** 1.5 * (0.5 + 0.5 * Math.sin(t * 190)), { gain: 0.42, pan: -0.25, room: 0.08 }); }
// drops: each one sounds when it lands
const drip = (at: number, gain: number, pan: number) => { const f = 900 + 260 * rnd(), n = filt("hp", 2500); add(at, 0.2, (t) => (Math.sin(TAU * (f * t + 3200 * t * t)) * Math.exp(-t / 0.03) + 0.4 * n(rnd()) * Math.exp(-t / 0.006)) * Math.min(1, t * 700), { gain, pan, room: 0.4 }); };
for (const [t, from] of TETES) drip(t + (from === "lengan" ? 0.49 : 0.34), from === "lengan" ? 0.3 : 0.55, from === "lengan" ? -0.2 : 0.6); drip(AT.wet[0], 0.6, 0.6); drip(1.75, 0.16, 0.05); drip(5.4, 0.16, 0);
// the iron: it glides as fast as the hand moves it, hisses on wet cloth, knocks when it is stood up
{ const n = filt("bp", 700, 0.7), v = Float32Array.from({ length: PANJANG * 60 + 2 }, (_, i) => { const t = i / 60, on = (t > AT.press && t < 19.4) || (t > AT.press2 && t < 32.1) ? 1 : 0; return on * Math.min(1, setrika(t + 0.02).p.distanceTo(setrika(t - 0.02).p) / 0.04 / 0.35); }); add(0, PANJANG, (t) => { const i = t * 60, k = Math.floor(i); return n(rnd(), 520 + 500 * v[k]) * (v[k] + (v[k + 1] - v[k]) * (i - k)); }, { gain: 0.26, pan: 0.05, room: 0.05 }); }
for (const [a, l, g] of [[AT.press, 1.5, 0.3], [15.5, 1.1, 0.2], [16.75, 1.0, 0.22], [18.6, 0.8, 0.18], [AT.press2, 0.8, 0.16], [30.6, 0.7, 0.12]]) { const n = filt("hp", 3300, 0.6); add(a, l, (t) => n(rnd()) * Math.min(1, t * 25) * Math.exp(-t / (l * 0.38)) * (0.85 + 0.15 * Math.sin(t * 60)), { gain: g, pan: 0.06, room: 0.12 }); }
for (const [t, g] of [[AT.up, 0.42], [AT.up2, 0.42], [12.95, 0.14], [28.2, 0.14]]) { hitAt(t, { f: 150, body: 0.05, click: 1900, noise: 0.5, gain: g, pan: -0.1, room: 0.12 }); click(t + 0.03, g * 0.4, -0.1, 0.1); }
// the wire hanger on its nail, on the left: a small touch when the uniform is hung, a clear ring when it is gone, then it swings itself still
const wire = (at: number, gain: number) => { const o = 1 + 0.02 * rnd(); add(at, 1.3, (t) => [[2130, 1, 0.26], [3370, 0.7, 0.18], [5260, 0.45, 0.1], [7180, 0.25, 0.06]].reduce((a, [f, g, d]) => a + g * Math.sin(TAU * f * o * t) * Math.exp(-t / d), 0) * Math.min(1, t * 2500), { gain, pan: -0.72, room: 0.5 }); };
wire(23.75, 0.06); wire(AT.hang, 0.1); wire(AT.ding, 0.27); wire(AT.ding + 0.11, 0.15); for (let i = 1; i < 11; i++) wire(AT.ding + i * (0.5 / 1.15) + 0.05, 0.07 * Math.exp(-i / 4.5));
// your own body: slippers on tiles, breath
FALLS.forEach((t, i) => { hitAt(t, { f: 82, click: 1100, gain: 0.2, pan: i % 2 ? -0.12 : 0.12, room: 0.12 }); rustle(t - 0.12, 0.16, 0.05, 0, 1500); });
const breath = (at: number, len: number, f: number, gain: number) => { const n = filt("bp", f, 1.3); add(at, len, (t) => n(rnd(), f * (1 + 0.25 * Math.sin((Math.PI * t) / len))) * Math.abs(Math.sin((Math.PI * t) / len)) ** 1.6, { gain, room: 0.03 }); };
breath(6.45, 0.4, 1700, 0.12); breath(24.35, 0.5, 1100, 0.12); breath(33.1, 0.45, 2000, 0.24); breath(36.7, 0.7, 1100, 0.16); breath(43.3, 0.6, 1500, 0.14); breath(48.0, 0.8, 1700, 0.2); breath(49.5, 0.6, 1200, 0.14); breath(AT.back + 0.03, 0.35, 2300, 0.42); breath(53.6, 0.7, 1500, 0.24);
// behind the curtain Ibu straightens something: cloth, and two soft pats at the height of a small shoulder
rustle(47.0, 0.8, 0.07, -0.15, 1700); rustle(48.2, 0.35, 0.06, -0.15, 1700); for (const k of AT.pat) { const n = filt("bp", 620, 0.8); add(k, 0.14, (t) => (n(rnd()) * Math.exp(-t / 0.022) + 0.5 * Math.sin(TAU * 130 * t) * Math.exp(-t / 0.03)) * Math.min(1, t * 500), { gain: 0.3, pan: -0.15, room: 0.45 }); }

let made: [Float32Array, Float32Array] | null = null;
/** Raka close to the ear; Ibu in the kitchen, ahead and a little to the left */
export const own = () => (made ??= campur(path.dirname(fileURLToPath(import.meta.url)), PANJANG, done(), SAID, { raka: DEKAT, ibu: jauh(0.95, 0.75) }));
