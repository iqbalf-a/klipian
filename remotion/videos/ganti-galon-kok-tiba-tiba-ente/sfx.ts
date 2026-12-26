/* The sound of Ganti galon, kok tiba-tiba enteng: every effect is made here and hangs on the moments of cast.ts; the voices are raka.wav and adik.wav beside this file. No music. */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DEKAT, alat, campur, jauh } from "../../src/horor/suara.ts";
import type { SfxEvent } from "../../src/sfx.ts";
import { AT, FALLS, PANJANG, SAID, TETES, isi } from "./cast.ts";

/** nothing from the catalogue: the whole sound is `own` (B201) */
export function sfx(): SfxEvent[] { return []; }

const { TAU, rnd, filt, add, hitAt, done } = alat(PANJANG), ss = (t: number, a: number, b: number) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
/** the hose in the yard, on the left: it never stops while two carry the bottle; louder when Raka looks that way, off before Adik asks */
const hose = (t: number) => (1 - ss(t, AT.hose[0], AT.hose[0] + 0.35) * (1 - ss(t, AT.hose[1], AT.hose[1] + 0.5))) * (1 + 0.7 * ss(t, 8.4, 9.2) * (1 - ss(t, 12.2, 13)));
for (const [pan, g] of [[-0.75, 0.15], [-0.2, 0.06]]) { const n = filt("bp", 2300, 0.5), l = filt("lp", 4200); add(0, PANJANG, (t) => l(n(rnd(), 2300 + 500 * Math.sin(t * 1.9) * Math.sin(t * 0.83))) * hose(t) * (0.8 + 0.2 * Math.sin((t * TAU * 11) / PANJANG)), { gain: g, pan, room: 0.12 }); }
for (let t = 0.05; t < PANJANG - 0.1; t += 0.05 + 0.16 * Math.abs(rnd())) { const f = 900 + 1500 * Math.abs(rnd()), g = hose(t) * Math.abs(rnd()); add(t, 0.05, (u) => Math.sin(TAU * f * u * (1 + 5 * u)) * Math.exp(-u / 0.01), { gain: 0.05 * g, pan: -0.7, room: 0.25 }); }
// the air of a morning: soft, never one note; it thins out after the turn; sparrows outside on the right until then
{ const n = filt("lp", 420, 0.5); add(0, PANJANG, (t) => n(rnd()) * (0.8 + 0.2 * Math.sin((t * TAU * 7) / PANJANG)) * (1 - 0.75 * ss(t, 34.8, 35.5) * (1 - ss(t, 54.8, 56.5))), { gain: 0.09, room: 0.05 }); }
for (const at of [1.7, 3.7, 6.9, 10.9, 14.3, 16.2, 19.9, 21.2, 24.6, 28.2, 31.9, 34.0, 55.9]) for (let i = 0, a = at; i < 2 + Math.floor(3 * Math.abs(rnd())); i++, a += 0.11 + 0.08 * Math.abs(rnd())) { const f = 3300 + 900 * rnd(); add(a, 0.07, (t) => Math.sin(TAU * (f * t + 420 * Math.sin((Math.PI * t) / 0.07) * 0.012)) * Math.sin((Math.PI * t) / 0.07) ** 2, { gain: 0.05, pan: 0.7, room: 0.5 }); }
// hollow plastic: an empty bottle rings low and short, a full one only thuds
const plastik = (at: number, gain: number, pan = 0, full = 0) => { const n = filt("bp", 1500, 0.9), o = 1 + 0.03 * rnd(); add(at, 0.45, (t) => Math.min(1, t * 1500) * (([[172, 1, 0.09], [318, 0.7, 0.06], [596, 0.45, 0.035], [1130, 0.25, 0.018]] as const).reduce((a, [f, g, d]) => a + g * Math.sin(TAU * f * o * (1 - 0.45 * full) * t) * Math.exp(-t / (d * (1 - 0.5 * full))), 0) + 0.5 * n(rnd()) * Math.exp(-t / 0.008)), { gain, pan, room: 0.22 }); };
for (const a of AT.tap) { plastik(a, 0.5, 0.05); } plastik(4.15, 0.16, -0.1); plastik(4.3, 0.14, 0.1); plastik(AT.off + 0.08, 0.32); plastik(AT.down, 0.6, 0.1); plastik(AT.down + 0.09, 0.3, 0.2); plastik(7.75, 0.12, 0.1);
// water that rolls about in a full bottle: low gulps, a wash above them
const guncang = (at: number, len: number, gain: number, pan = 0) => { const l = filt("bp", 330, 1.6), h = filt("bp", 1500, 0.8); add(at, len, (t) => { const e = Math.sin((Math.PI * t) / len) ** 1.3; return e * (1.3 * l(rnd(), 260 + 260 * Math.sin((Math.PI * t) / len)) + 0.28 * h(rnd(), 1100 + 900 * e)); }, { gain, pan, room: 0.1 }); for (let i = 0; i < 3; i++) { const f = 210 + 120 * Math.abs(rnd()), a = at + len * (0.25 + 0.22 * i); add(a, 0.13, (t) => Math.sin(TAU * f * t * (1 + 2.4 * t)) * Math.exp(-t / 0.04) * Math.min(1, t * 200), { gain: gain * 0.5, pan, room: 0.12 }); } };
for (const [a, l, g] of [[14.8, 0.7, 0.5], [15.5, 0.6, 0.45], [16.4, 0.7, 0.5], [17.15, 0.9, 0.55], [18.1, 0.7, 0.32], [27.0, 0.8, 0.4], [27.6, 1.0, 0.6], [28.5, 0.9, 0.5]]) guncang(a, l, g); for (let a = 19.1; a < 25.4; a += 0.62 + 0.12 * rnd()) guncang(a, 0.55, 0.26, 0.15 * rnd());
hitAt(AT.drop, { f: 72, body: 0.1, click: 700, noise: 0.5, gain: 0.6, room: 0.15 }); plastik(AT.drop, 0.35, 0, 1); hitAt(AT.seat, { f: 96, body: 0.08, click: 900, noise: 0.5, gain: 0.55, room: 0.15 }); plastik(AT.seat + 0.02, 0.4, 0, 1);
// the cap: the seal cracks, then it comes off
for (let i = 0; i < 7; i++) { const n = filt("bp", 2600 + 500 * rnd(), 1.5); add(13.55 + i * 0.05 + 0.012 * rnd(), 0.03, (t) => n(rnd()) * Math.exp(-t / 0.004), { gain: 0.55, pan: 0.1, room: 0.08 }); } plastik(AT.cap, 0.16, 0.15); for (const [d, g] of [[0.26, 0.3], [0.4, 0.14]]) hitAt(AT.lepas + d, { f: 640, body: 0.02, click: 2600, noise: 0.9, gain: g, pan: 0.3, room: 0.2 });
// a bubble goes up: one round gulp. After the turn they are the only thing that is heard, and they come faster
const gluk = (at: number, gain: number) => { const f = 118 + 22 * rnd(), n = filt("bp", 640, 1.2); add(at, 0.34, (t) => Math.min(1, t * 160) * (Math.sin(TAU * (f * t + 340 * t * t)) * Math.exp(-t / 0.075) + 0.55 * Math.sin(TAU * (2.7 * f * t + 700 * t * t)) * Math.exp(-t / 0.045) + 0.5 * n(rnd(), 500 + 1500 * t) * Math.exp(-t / 0.06)), { gain, room: 0.22 }); };
AT.gluk.forEach((a) => gluk(a, a < 40 ? 0.62 : 0.6 + 0.35 * (1 - isi(a)))); { const n = filt("bp", 900, 1); add(AT.drain[0], AT.drain[1] - AT.drain[0], (t) => n(rnd(), 500 + 260 * t) * Math.min(1, t * 2) * Math.min(1, (AT.drain[1] - AT.drain[0] - t) * 20) * (0.4 + 0.15 * t), { gain: 0.16, room: 0.2 }); }
// steps: slippers of Raka; three wet bare ones that are not Raka's, right in front
const rustle = (at: number, len: number, gain: number, pan = 0, f = 2100) => { const n = filt("bp", f, 0.7); add(at, len, (t) => n(rnd(), f * (0.85 + 0.4 * Math.sin(t * 13))) * Math.abs(Math.sin((Math.PI * t) / len)) ** 1.4, { gain, pan, room: 0.06 }); };
FALLS.forEach((t, i) => { hitAt(t, { f: 84, click: 1200, gain: 0.17, pan: i % 2 ? -0.12 : 0.12, room: 0.12 }); rustle(t + 0.05, 0.1, 0.05, 0, 1700); });
AT.wet.forEach((a, i) => { const n = filt("bp", 1250, 0.8), m = filt("lp", 500); add(a, 0.2, (t) => Math.min(1, t * 900) * (n(rnd()) * Math.exp(-t / 0.022) + 1.2 * m(rnd()) * Math.exp(-t / 0.04)) + 0.35 * n(rnd()) * Math.exp(-(((t - 0.11) / 0.02) ** 2)), { gain: i === 2 ? 0.62 : 0.55, pan: i === 1 ? 0.1 : -0.06, room: 0.4 }); });
// the hose tap in the yard is turned off
{ const n = filt("bp", 1900, 5); add(AT.hose[0] - 0.12, 0.4, (t) => (n(rnd(), 1700 + 500 * t) * 0.8 + 0.12 * Math.sin(TAU * (1500 * t + 240 * t * t))) * Math.sin((Math.PI * t) / 0.4) ** 2, { gain: 0.3, pan: -0.75, room: 0.4 }); }
// drops: each one sounds when it lands
const drip = (at: number, gain: number, pan: number) => { const f = 950 + 260 * rnd(), n = filt("hp", 2500); add(at, 0.2, (t) => (Math.sin(TAU * (f * t + 3200 * t * t)) * Math.exp(-t / 0.03) + 0.4 * n(rnd()) * Math.exp(-t / 0.006)) * Math.min(1, t * 700), { gain, pan, room: 0.4 }); };
for (const [t, from] of TETES) drip(t + (from === "jari" ? 0.48 : 0.15), from === "jari" ? 0.3 : 0.5, from === "jari" ? 0.25 : 0.1);
// Raka: cloth, effort, breath that stops when the bottle runs dry
for (const [a, l, g] of [[3.7, 0.5, 0.12], [6.2, 0.7, 0.16], [8.2, 0.6, 0.14], [12.5, 0.8, 0.18], [17.2, 0.6, 0.2], [27.0, 0.7, 0.16], [30.1, 0.5, 0.12], [39.95, 0.5, 0.14], [44.8, 0.9, 0.16], [48.35, 0.4, 0.26], [55.2, 0.9, 0.12]]) rustle(a, l, g);
const breath = (at: number, len: number, f: number, gain: number) => { const n = filt("bp", f, 1.3); add(at, len, (t) => n(rnd(), f * (1 + 0.25 * Math.sin((Math.PI * t) / len))) * Math.abs(Math.sin((Math.PI * t) / len)) ** 1.6, { gain, room: 0.03 }); };
breath(14.45, 0.35, 2000, 0.26); breath(15.35, 0.5, 1100, 0.3); breath(16.05, 0.3, 2100, 0.28); breath(16.6, 0.55, 1000, 0.3); breath(21.0, 0.5, 1300, 0.12); breath(30.9, 0.7, 1100, 0.18); breath(40.0, 0.5, 1900, 0.18); breath(43.3, 0.7, 1200, 0.15); breath(46.4, 0.8, 1700, 0.16); breath(48.4, 0.35, 2300, 0.4); breath(49.3, 0.5, 1400, 0.2); breath(54.7, 0.8, 1200, 0.2);

let made: [Float32Array, Float32Array] | null = null;
/** Raka close to the ear; Adik in the yard, through the window on the left */
export const own = () => (made ??= campur(path.dirname(fileURLToPath(import.meta.url)), PANJANG, done(), SAID, { raka: DEKAT, adik: jauh(1.0, 0.5) }));
