/* The sound of Beli nasi goreng satu, dibikinin dua: every effect is made here and hangs on the moments of cast.ts; the voices are raka.wav and penjual.wav beside this file. No music. */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DEKAT, alat, campur, jauh } from "../../src/horor/suara.ts";
import type { SfxEvent } from "../../src/sfx.ts";
import { AT, FALLS, PANJANG, SAID, TETES, aduk } from "./cast.ts";

/** nothing from the catalogue: the whole sound is `own` (B201) */
export function sfx(): SfxEvent[] { return []; }

const { TAU, rnd, filt, add, hitAt, done } = alat(PANJANG), ss = (t: number, a: number, b: number) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
/** the stove: a burner's breath until the seller turns it off, lit again at the end */
const flame = (t: number) => (t > 50 ? ss(t, AT.fire, AT.fire + 0.5) : 1 - ss(t, AT.off - 0.1, AT.off + 0.12));
// a wet street after the rain, very far and low; it draws back too when the seller speaks of the regular customer
const street = (t: number) => 1 - 0.75 * ss(t, AT.off, 41) * (1 - ss(t, 52, 55.5));
for (const pan of [-0.6, 0.6]) { const l = filt("lp", 420, 0.6), h = filt("bp", 1500, 0.4); add(0, PANJANG, (t) => street(t) * (0.8 + 0.2 * Math.sin((t * TAU * 4) / PANJANG + 2 * pan)) * (l(rnd()) + 0.16 * h(rnd())), { gain: 0.1, pan, room: 0.05 }); }
{ const a = filt("bp", 480, 0.5), b = filt("bp", 1900, 0.5); add(0, PANJANG, (t) => flame(t) * (0.72 + 0.28 * Math.sin(t * 5.1) * Math.sin(t * 1.7)) * (a(rnd()) + 0.3 * b(rnd())), { gain: 0.15, pan: -0.28, room: 0.12 }); }
// fat in the wok: a hiss full of cracks; it jumps when an egg falls in and when the rice does
const hot = (t: number) => (t > 50 ? 0.35 * ss(t, 55.5, PANJANG) : (0.35 + AT.crack.reduce((s, k) => s + (t > k + 0.2 ? 1.1 * Math.exp(-(t - k - 0.2) / 1.6) : 0), 0) + 0.5 * ss(t, 23.2, 24.4)) * (1 - 0.55 * ss(t, 27.7, 29)) * (t < AT.off ? 1 : Math.exp(-(t - AT.off) / 0.6)));
{ const n = filt("bp", 3000, 0.6), m = filt("lp", 6000); add(0, PANJANG, (t) => m(n(rnd())) * hot(t), { gain: 0.13, pan: -0.26, room: 0.15 }); }
for (let t = 0; t < PANJANG - 0.1; t += 0.016 + 0.09 * Math.abs(rnd())) { const g = Math.min(1.2, hot(t)) * Math.abs(rnd()) ** 2.5, f = 1900 + 2800 * Math.abs(rnd()); if (g > 0.03) add(t, 0.03, (u) => rnd() * Math.exp(-u / 0.003) + Math.sin(TAU * f * u) * Math.exp(-u / 0.005), { gain: 0.24 * g, pan: -0.26 + 0.1 * rnd(), room: 0.2 }); }
// the ladle scrapes as fast as it moves, and touches the rim once a round
{ const n = filt("bp", 2600, 1.4), v = Float32Array.from({ length: PANJANG * 60 + 2 }, (_, i) => { const a = aduk(i / 60 + 0.02), b = aduk(i / 60 - 0.02); return Math.min(1, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / 0.04 / 0.22); }); add(0, PANJANG, (t) => { const i = t * 60, k = Math.floor(i), s = v[k] + (v[k + 1] - v[k]) * (i - k); return s ** 2 * n(rnd(), 2100 + 900 * s) * (0.6 + 0.4 * Math.sin(t * 8.6)); }, { gain: 0.16, pan: -0.24, room: 0.15 }); }
/** a struck thing that rings: its partials as [Hz, strength, seconds] */
const ring = (at: number, gain: number, pan: number, parts: number[][], room = 0.2) => { const o = 1 + 0.015 * rnd(), n = filt("hp", 2600); add(at, 1.1, (t) => (parts.reduce((s, [f, g, d]) => s + g * Math.sin(TAU * f * o * t) * Math.exp(-t / d), 0) + 0.35 * n(rnd()) * Math.exp(-t / 0.003)) * Math.min(1, t * 2500), { gain, pan, room }); };
const BESI = [[1180, 0.8, 0.1], [2740, 0.7, 0.13], [4430, 0.4, 0.07]], PIRING = [[930, 0.9, 0.05], [2150, 0.8, 0.09], [3720, 0.5, 0.06]], SENDOK = [[2480, 0.8, 0.16], [4910, 0.6, 0.12], [7350, 0.35, 0.07]];
for (let t = 3.2; t < 27.4; t += 1.4 + 0.5 * Math.abs(rnd())) if ((t < 4.9 || t > 8.2) && !SAID.some((l) => t > l.at - 0.2 && t < l.until)) ring(t, 0.09 + 0.05 * Math.abs(rnd()), -0.25, BESI);
// plates on the steel of the cart, twice two of them
const plate = (at: number, g: number, pan: number) => { ring(at, g, pan, PIRING); hitAt(at, { f: 190, body: 0.04, click: 1500, gain: g * 0.9, pan, room: 0.15 }); ring(at + 0.07, g * 0.35, pan, PIRING); };
plate(AT.plates[0], 0.24, 0.06); plate(AT.plates[1], 0.2, 0.22); plate(AT.full[0], 0.34, 0.06); plate(AT.full[1], 0.34, 0.22); ring(30.68, 0.16, 0.15, PIRING); plate(AT.lift, 0.16, 0.2);
// two eggs: a tap on the rim, the shell opens
for (const k of AT.crack) { hitAt(k - 0.17, { f: 320, body: 0.012, click: 3200, noise: 1.2, gain: 0.34, pan: -0.25, room: 0.12 }); ring(k - 0.17, 0.08, -0.25, BESI); for (let i = 0; i < 7; i++) add(k - 0.03 + 0.016 * i + 0.006 * rnd(), 0.02, (u) => rnd() * Math.exp(-u / 0.0022), { gain: 0.26, pan: -0.25, room: 0.1 }); }
const rustle = (at: number, len: number, gain: number, pan: number, f = 2300) => { const n = filt("bp", f, 0.7); add(at, len, (t) => n(rnd(), f * (0.85 + 0.4 * Math.sin(t * 13))) * Math.abs(Math.sin((Math.PI * t) / len)) ** 1.4 * (0.6 + 0.4 * Math.sin(t * 43)), { gain, pan, room: 0.06 }); };
// paper money, chilli, sleeves, his hands on the cloth
for (const [a, l, g, p, f] of [[AT.pay - 0.05, 0.3, 0.22, 0.05, 4200], [7.1, 0.4, 0.1, -0.1, 4000], [AT.chili - 0.35, 0.6, 0.12, -0.2, 3600], [5.3, 0.5, 0.1, 0.1, 2000], [22.6, 0.6, 0.1, 0, 1900], [32.3, 0.5, 0.1, 0.15, 2000], [39.2, 0.8, 0.11, 0, 1500], [40.3, 0.9, 0.09, 0, 1500], [43.9, 0.9, 0.16, 0.1, 1900], [45.3, 0.7, 0.14, 0.1, 1900], [47.0, 0.6, 0.14, 0, 1900], [51.7, 0.35, 0.2, 0, 1900]]) rustle(a, l, g, p, f);
// spoons: his on the steel, yours when you take it
ring(AT.spoons[0], 0.2, 0.15, SENDOK); ring(AT.spoons[0] + 0.06, 0.09, 0.15, SENDOK); ring(AT.spoons[1], 0.2, 0.3, SENDOK); ring(AT.spoons[1] + 0.07, 0.08, 0.3, SENDOK); ring(AT.take, 0.1, 0.12, SENDOK);
// the chair: far from the picture, plastic is drawn over wet asphalt, short, while Raka looks at the plates
{ const n = filt("bp", 520, 3), m = filt("bp", 1300, 2); add(AT.scrape, 0.75, (t) => (n(rnd(), 430 + 260 * t) + 0.5 * m(rnd())) * Math.sin((Math.PI * t) / 0.75) ** 0.7 * (0.55 + 0.45 * Math.sign(Math.sin(t * 160 + 20 * t * t))), { gain: 0.3, pan: 0.72, room: 0.3 }); hitAt(AT.scrape + 0.72, { f: 170, body: 0.03, click: 900, gain: 0.2, pan: 0.7, room: 0.25 }); }
// the stove goes off: a knob, a small pop, and the cart is quiet
hitAt(AT.off - 0.05, { f: 240, body: 0.02, click: 2100, noise: 0.9, gain: 0.4, pan: -0.2, room: 0.2 }); hitAt(AT.off + 0.06, { f: 110, body: 0.05, click: 700, gain: 0.3, pan: -0.28, room: 0.25 });
{ const n = filt("bp", 700, 0.6); add(AT.fire - 0.02, 0.7, (t) => n(rnd(), 1500 - 1100 * Math.min(1, t * 2)) * Math.min(1, t * 60) * Math.exp(-t / 0.17), { gain: 0.5, pan: -0.28, room: 0.25 }); for (const k of [0.34, 0.17]) hitAt(AT.fire - k, { f: 300, body: 0.01, click: 3000, noise: 1, gain: 0.26, pan: -0.25, room: 0.15 }); }
// drops from the awning, each one sounds when it lands
TETES.forEach(([t, x]) => { const f = 900 + 260 * rnd(), n = filt("hp", 2500), g = t > 40 ? 0.42 : 0.26; add(t + 0.655, 0.2, (u) => (Math.sin(TAU * (f * u + 3200 * u * u)) * Math.exp(-u / 0.03) + 0.4 * n(rnd()) * Math.exp(-u / 0.006)) * Math.min(1, u * 700), { gain: g, pan: 0.3 + 0.4 * x, room: 0.35 }); });
// a spoon falls on an empty plate behind you; it rocks and stops by itself. The rocking gets faster and smaller, as in the picture: 0.3 e^(-u/1.5) sin(u(9+1.6u))
ring(AT.gone, 0.42, 0.25, SENDOK, 0.35); ring(AT.gone, 0.26, 0.25, PIRING, 0.3); for (let k = 1; k < 30; k++) { const u = (-9 + Math.sqrt(81 + 6.4 * Math.PI * k)) / 3.2; if (AT.gone + u > AT.still) break; ring(AT.gone + u, 0.24 * Math.exp(-u / 1.5), 0.24, k % 2 ? SENDOK : PIRING, 0.25); }
// your own feet on wet asphalt; at the start and at the end one step too many, behind you
const step = (t: number, g: number, pan: number, room = 0.1) => { hitAt(t, { f: 74, click: 900, gain: 0.3 * g, pan, room }); const n = filt("bp", 2500, 0.7); add(t + 0.01, 0.12, (u) => n(rnd()) * Math.sin((Math.PI * u) / 0.12) ** 0.8 * (0.5 + 0.5 * Math.sin(u * 420)), { gain: 0.13 * g, pan, room }); };
FALLS.forEach((t, i) => step(t, i ? 0.75 : 1.1, i % 2 ? -0.12 : 0.12)); step(0.8, 0.85, 0.75, 0.3); step(55.75, 0.9, -0.15); step(56.35, 1, 0.12); step(56.62, 0.7, 0.75, 0.3);
const breath = (at: number, len: number, f: number, gain: number) => { const n = filt("bp", f, 1.3); add(at, len, (t) => n(rnd(), f * (1 + 0.25 * Math.sin((Math.PI * t) / len))) * Math.abs(Math.sin((Math.PI * t) / len)) ** 1.6, { gain, room: 0.03 }); };
breath(12.0, 0.3, 1900, 0.1); breath(25.35, 0.35, 1900, 0.12); breath(33.9, 0.45, 2000, 0.2); breath(43.0, 0.6, 1300, 0.14); breath(45.0, 0.7, 1700, 0.18); breath(46.4, 0.7, 1200, 0.16); breath(AT.gone + 0.12, 0.32, 2300, 0.4); breath(50.3, 0.8, 1500, 0.2); breath(51.65, 0.4, 2100, 0.22);

let made: [Float32Array, Float32Array] | null = null;
/** Raka close to the ear; the seller across the cart, a little to the left */
export const own = () => (made ??= campur(path.dirname(fileURLToPath(import.meta.url)), PANJANG, done(), SAID, { raka: DEKAT, penjual: jauh(0.95, 0.85) }, 11.4));
