/* The sound of "Di kota ini, semua orang wajib menimbang auranya" (B147: the channel's own sound, nothing from the catalogue): every effect and the music are synthesised here with
   src/blocky/synth.ts and placed on the voice's words (through cast.ts, B111).
   THE THEME (ian: the music is an important point here; a relaxed main character): 80 bpm in F sharp minor, half time. A long sliding low bass, a clap on three, swung hats, an electric piano
   that hangs back, and a whistle that is never in a hurry. It is his: it is there whenever he walks, and each time it comes back it has one layer more:
   GUMAM (piano, snaps, bass) < SANTAI (drums and the whistle) < RAJA (bells, voices and brass under it). Others get the groove without the whistle. When they laugh at him only a clock is left.
   Two hushes of 0.5 s (B71): before the scale blows up behind him, and before he sits down on the hand. The end runs on into frame 0 on the beat. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { bp, env, hp1, hz, lp1, make, noiseOf, norm, place, SR, TAU, track, type Buf } from "../../src/blocky/synth.ts";
import { PACE, shots, T } from "./cast.ts";

/** no catalogue effects: the whole sound is `own` (B147) */
export function sfx(_story: StoryT): SfxEvent[] { return []; }

// ---- the theme ----
const BEAT = 0.75, S16 = BEAT / 4, BAR = 3;
const ROOT = [30, 38, 35, 37], CHORD = [[54, 57, 61, 64, 68], [54, 57, 61, 66], [54, 57, 59, 62, 66], [53, 56, 59, 64]];
/** the whistle: [sixteenth of the bar, note, how many sixteenths] */
const TUNE: [number, number, number][][] = [[[0, 73, 3], [3, 76, 3], [6, 78, 9]], [[2, 76, 2], [4, 73, 4], [8, 69, 3], [11, 71, 5]], [[0, 74, 3], [3, 78, 3], [6, 81, 6], [13, 78, 3]], [[0, 77, 7], [8, 76, 2], [10, 74, 2], [12, 73, 4]]];
const low = (m: number, len: number, from = m) => { let ph = 0; const l = lp1(700); return norm(make(len, (t) => { const k = m + (from - m) * Math.exp(-t / 0.05); ph += (hz(k) * (1 + 1.6 * Math.exp(-t / 0.018))) / SR; const s = Math.sin(TAU * ph); return (l(Math.tanh(2.7 * s)) * 0.75 + 0.5 * s) * env(t, 0.004, 0.12, len) * (0.35 + 0.65 * Math.exp(-t / (len * 0.6))); }), 0.9); };
const thud = () => { const n = noiseOf(801); return norm(make(0.34, (t) => Math.sin(TAU * (47 * t + 2.5 * (1 - Math.exp(-t / 0.026)))) * Math.exp(-t / 0.11) + 0.3 * n() * Math.exp(-t / 0.004)), 0.9); };
const clap = () => { const n = noiseOf(802), f = bp(1.1), h = hp1(900); return norm(make(0.42, (t) => h(f(n(), 1500)) * ([0, 0.011, 0.023].reduce((s, d) => s + (t > d ? Math.exp(-(t - d) / 0.007) : 0), 0) + 0.55 * Math.exp(-Math.max(0, t - 0.023) / 0.085))), 0.7); };
const snapF = () => { const n = noiseOf(803), f = bp(5); return norm(make(0.2, (t) => f(n(), 2300) * (Math.exp(-t / 0.006) + 0.3 * Math.exp(-t / 0.05))), 0.5); };
const shaker = (len: number) => { const n = noiseOf(804), h = hp1(7600); return norm(make(len + 0.02, (t) => h(n()) * Math.min(1, t / 0.003) * Math.exp(-t / (len / 2.6))), 0.4); };
const rhodes = (m: number, len: number) => { const f = hz(m); return norm(make(len, (t) => Math.sin(TAU * f * t + 1.5 * Math.exp(-t / 0.35) * Math.sin(TAU * f * t) + 0.35 * Math.exp(-t / 0.05) * Math.sin(TAU * 14 * f * t)) * env(t, 0.005, 0.25, len) * Math.exp(-t / (len * 0.55)) * (1 + 0.22 * Math.sin(TAU * 4.4 * t))), 0.6); };
const whistle = (m: number, len: number, from: number) => { let ph = 0; const n = noiseOf(805 + m), f = bp(7); return norm(make(len, (t) => { const k = m + (from - m) * Math.exp(-t / 0.045), q = hz(k) * (1 + 0.011 * Math.min(1, Math.max(0, t - 0.22) / 0.25) * Math.sin(TAU * 5.1 * t)); ph += q / SR; return (Math.sin(TAU * ph) + 0.06 * Math.sin(2 * TAU * ph) + 0.55 * f(n(), q)) * env(t, 0.035, 0.09, len) * (0.85 + 0.15 * Math.exp(-t / 0.2)); }), 0.6); };
const bell = (m: number) => { const f = hz(m), b = bp(3); return norm(make(0.34, (t) => b(Math.sign(Math.sin(TAU * f * t)) + Math.sign(Math.sin(TAU * f * 1.504 * t)), f * 2.1) * Math.exp(-t / 0.085)), 0.5); };
const voices = (ms: number[], len: number, fo = 520) => { const out = make(len, () => 0); ms.forEach((m, i) => { for (const de of [-0.004, 0.005]) { const f = hz(m) * (1 + de), a = bp(2.2), b = bp(3); let ph = i * 0.37; for (let j = 0; j < out.length; j++) { const t = j / SR; ph += (f * (1 + 0.005 * Math.sin(TAU * (4.2 + 0.4 * i) * t + i))) / SR; const x = (ph % 1) * 2 - 1; out[j] += (a(x, fo) + 0.4 * b(x, fo * 2.2)) * env(t, Math.min(0.5, len / 4), Math.min(0.7, len / 3), len); } } }); return norm(out, 0.5); };
const brassy = (m: number, len: number) => { const f = hz(m); return norm(make(len, (t) => { const u = Math.min(1, t / 0.08); let s = 0; for (let k = 1; k < 10; k++) s += (Math.sin(TAU * f * k * t + k * 0.7) / k) * Math.max(0, u * 1.3 - 0.1 * k); return s * env(t, 0.03, 0.14, len); }), 0.6); };
const tick = (p: number) => { const n = noiseOf(806), f = bp(9); return norm(make(0.09, (t) => (f(n(), 2100 * p) + 0.5 * Math.sin(TAU * 1500 * p * t)) * Math.exp(-t / 0.009)), 0.5); };
const drone = (m: number, len: number) => { const f = hz(m), l = lp1(260), n = noiseOf(807); return norm(make(len, (t) => (l(Math.tanh(2 * Math.sin(TAU * f * t) + 1.4 * Math.sin(TAU * f * 1.006 * t + 1))) + 0.5 * l(n())) * env(t, 0.5, 0.6, len) * (0.8 + 0.2 * Math.sin(TAU * 0.7 * t))), 0.6); };

type Parts = { drums?: number; bass?: number; keys?: number; snaps?: number; whistle?: number; bells?: number; voices?: number; brass?: number; push?: boolean };
const GUMAM: Parts = { bass: 0.8, keys: 1, snaps: 1 }, ALUR: Parts = { drums: 0.9, bass: 1, keys: 0.8 }, SANTAI: Parts = { drums: 1, bass: 1.05, keys: 0.85, whistle: 1 }, RAJA: Parts = { drums: 1.12, bass: 1.15, keys: 0.6, whistle: 1.15, bells: 0.9, voices: 1, brass: 0.8 }, PERANG: Parts = { drums: 1.15, bass: 1.15, bells: 1, brass: 1, push: true };
function music(tr: [Buf, Buf], seconds: number) {
  const cache = new Map<string, Buf>(), c = (k: string, mk: () => Buf) => { let x = cache.get(k); if (!x) { x = mk(); cache.set(k, x); } return x; }, put = (b: Buf, t: number, v: number, pan = 0) => { if (t >= 0 && t < seconds) place(tr, b, t, v, pan); };
  /** the theme from t0 to t1, starting at a bar of the four; the sixteenths swing */
  const play = (t0: number, t1: number, p: Parts, first = 0) => { for (let b = 0; t0 + b * BAR < t1 - 0.1; b++) { const z = t0 + b * BAR, i = (first + b) % 4, at = (s: number) => z + s * S16 + (s % 2 ? 0.032 : 0), ok = (s: number) => at(s) < t1 - 0.06;
    if (p.bass) for (const [s, l, from] of [[0, 6, 0], [6, 3, 0], [10, 5, 7]] as const) if (ok(s)) put(c(`l${ROOT[i]}${l}${from}`, () => low(ROOT[i] + (s === 10 ? 0 : 0), l * S16, ROOT[i] + from)), at(s), 0.42 * p.bass);
    if (p.drums) { for (const s of p.push ? [0, 3, 6, 10, 11] : [0, 6, 11]) if (ok(s)) put(c("th", thud), at(s), 0.42 * p.drums); if (ok(8)) put(c("cl", clap), at(8), 0.3 * p.drums); for (let s = 0; s < 16; s++) if (ok(s) && (s % 2 === 0 || s === 7 || s === 13 || p.push)) put(c(s % 8 === 6 ? "ho" : "hh", () => shaker(s % 8 === 6 ? 0.16 : 0.045)), at(s), (s % 4 === 2 ? 0.1 : 0.06) * p.drums, s % 4 ? 0.3 : -0.3); }
    if (p.snaps) for (const s of [4, 12]) if (ok(s)) put(c("sn", snapF), at(s) + 0.012, 0.18 * p.snaps, 0.15);
    if (p.keys) for (const [s, l] of [[0, 9], [10, 5]] as const) if (ok(s)) CHORD[i].forEach((m, k) => put(c(`r${m}${l}`, () => rhodes(m, l * S16 + 0.25)), at(s) + 0.022 * k + 0.02, 0.085 * p.keys!, (k - 2) * 0.18));
    if (p.whistle) TUNE[i].forEach(([s, m, l], k) => { if (!ok(s)) return; const from = k ? TUNE[i][k - 1][1] : m - 1.2, w = c(`w${m}${l}${from}`, () => whistle(m, l * S16 * 0.96, from)); put(w, at(s) + 0.03, 0.2 * p.whistle!, 0.05); put(w, at(s) + 0.03 + BEAT * 0.75, 0.045 * p.whistle!, 0.5); put(w, at(s) + 0.03 + BEAT * 1.5, 0.02 * p.whistle!, -0.5); });
    if (p.bells) for (const [s, k] of [[0, 0], [3, 2], [6, 1], [8, 3], [11, 2], [14, 1]] as const) if (ok(s)) { const m = CHORD[i][k % CHORD[i].length] + 12; put(c(`c${m}`, () => bell(m)), at(s), 0.1 * p.bells, s % 4 ? 0.35 : -0.35); }
    if (p.voices && ok(0)) put(c(`v${i}`, () => voices(CHORD[i].slice(0, 4), BAR + 0.3)), z, 0.2 * p.voices); if (p.brass) for (const [s, l] of [[0, 3], [10, 4]] as const) if (ok(s)) { put(c(`b${ROOT[i]}${l}`, () => brassy(ROOT[i] + 12, l * S16)), at(s), 0.17 * p.brass, -0.12); put(c(`B${ROOT[i]}${l}`, () => brassy(ROOT[i] + 19, l * S16)), at(s), 0.09 * p.brass, 0.2); } } };
  /** a clock and nothing else */
  const clock = (a: number, b: number, v = 0.1) => { for (let t = a, i = 0; t < b; t += BEAT / 2, i++) put(c(`k${i % 2}`, () => tick(i % 2 ? 0.8 : 1)), t, v, i % 2 ? 0.2 : -0.2); }, heart = (a: number, b: number, v = 0.3) => { for (let t = a; t < b; t += 0.86) { put(c("th", thud), t, v); put(c("th", thud), t + 0.19, v * 0.55); } };
  play(0, T.pas - 0.1, SANTAI); play(T.pas, T.jarum0 - 0.05, { bass: 0.7, snaps: 0.8 }); clock(T.jarum0, T.gede - 0.1);
  play(T.gede, T.paling - 0.12, ALUR); play(T.paling, T.belum - 0.1, { ...ALUR, brass: 1.05, bells: 0.7 }); play(T.belum, T.kalau - 0.1, { bass: 0.6 });
  play(T.kalau, T.patah - 0.2, { ...GUMAM, whistle: 0.75 }); play(T.jadi - 0.05, T.terus - 0.1, { ...GUMAM, whistle: 0.85 }, 1);
  play(T.terus, T.diem - 0.1, { bass: 0.8, snaps: 1, keys: 0.6 }); clock(T.diem, T.nol - 0.1, 0.12); clock(T.aku, T.pulang0 - 0.1, 0.09); play(T.pulang0, T.muterU - 0.1, { ...GUMAM, whistle: 0.7 });
  put(drone(30, T.krek - T.muterU + 0.4), T.muterU, 0.2); for (let t = T.pelan, g = 0.42; t < T.balik; t += g, g = Math.max(0.05, g * 0.93)) put(c("k0", () => tick(1)), t, 0.13, Math.sin(t * 9) * 0.4); put(voices([42, 49, 54], T.terusB - T.jarumM, 460), T.jarumM, 0.24);
  // the walk away from the blast
  play(T.ledak + 0.35, T.masalah - 0.12, { ...SANTAI, drums: 1.15, bass: 1.2, voices: 0.7 });
  put(drone(30, T.selama - T.masalah), T.masalah, 0.3); put(drone(25, T.tanah - T.selama + 0.5), T.selama, 0.34); heart(T.bawah, T.tanah - 0.2, 0.2); put(voices([42, 48], T.selama - T.monster, 380), T.monster - 0.05, 0.28);
  play(T.jebol + 0.1, T.cari - 0.12, PERANG);
  play(T.cari, T.bum - 0.62, { ...GUMAM, whistle: 0.9 }); play(T.bum + 0.02, T.satuK - 0.1, RAJA); play(T.satuK, T.dari - 0.05, { whistle: 0.8 }, 2);
  put(drone(27, T.lihat - T.dari + 0.3), T.dari, 0.34); play(T.lihat, T.ngamuk0 - 0.1, { bass: 0.7, snaps: 1, keys: 0.7 }, 1);
  play(T.ngamuk0, T.cumaT - 0.12, PERANG, 2); play(T.cumaT, T.akhir - 0.05, RAJA);
  put(drone(30, T.keTas - T.akhir + 0.5), T.akhir, 0.26); put(drone(26, T.dalamT - T.keTas + 0.3), T.keTas, 0.32); heart(T.res - 0.2, T.gemetar0, 0.24); put(voices([54, 55], T.gemetar0 - T.mata, 620), T.mata, 0.17); heart(T.gemetar0, T.tidur - 0.6, 0.2);
  put(voices([42, 49, 57], T.kota - T.turun0, 420), T.turun0, 0.2); play(T.kota, T.besok - 0.1, { keys: 1, bass: 0.7 });
  play(T.besok, T.diem2 - 0.12, { ...GUMAM, drums: 0.45 }); clock(T.diem2, T.lega - 0.05); play(T.lega, T.ambil - 0.1, GUMAM, 3);
  // the walk home, laid back from the end so that its bar closes on frame 0
  { const n = Math.floor((seconds - T.ambil) / BAR), z = seconds - n * BAR; play(z, seconds, { ...SANTAI, voices: 0.35 }, (4 - (n % 4)) % 4); }
}

// ---- this video's effects ----
const breeze = (seed: number) => { const n = noiseOf(seed), f = bp(1.1); return norm(make(0.18, (t) => f(n(), 700 + 5200 * t) * Math.sin((Math.PI * t) / 0.18) ** 2), 0.4); };
const mass = (len: number, f0: number, seed: number) => { const n = noiseOf(seed), l = lp1(480); return norm(make(len, (t) => Math.sin(TAU * (f0 * t + 3 * (1 - Math.exp(-t / 0.036)))) * Math.exp(-t / (len * 0.3)) + 1.1 * l(n()) * Math.exp(-t / 0.1) + 0.45 * n() * Math.exp(-t / 0.006)), 0.95); };
const fireball = (len: number, seed: number) => { const n = noiseOf(seed), l = lp1(150), m = bp(0.6), h = hp1(2400), r = noiseOf(seed + 1); let g = 0; return norm(make(len, (t) => { if (Math.floor(t * 60) !== Math.floor((t - 1 / SR) * 60)) g = Math.abs(r()) ** 2; const x = n(); return 1.4 * h(x) * Math.exp(-t / 0.03) + m(x, 380 + 1900 * Math.exp(-t / 0.09)) * (Math.exp(-t / 0.3) + 0.45 * g * Math.exp(-t / 0.8)) + 3.4 * l(x) * Math.exp(-t / (len * 0.34)) + 1.3 * Math.sin(TAU * (36 * t + 4.5 * (1 - Math.exp(-t / 0.07)))) * Math.exp(-t / 0.55); }), 1); };
const needleUp = (len: number, a: number, b: number) => { let ph = 0; return norm(make(len, (t) => { ph += (a * (b / a) ** (t / len)) / SR; const k = (t * 26) % 1; return (Math.sin(TAU * ph) + 0.3 * Math.sin(TAU * 2.02 * ph)) * (0.45 + 0.55 * Math.exp(-k / 0.22)) * env(t, 0.02, 0.06, len); }), 0.4); };
const boing = (p: number) => { let ph = 0; return norm(make(0.7, (t) => { ph += (170 * p * (1 + 0.3 * Math.exp(-t / 0.1) * Math.sin(TAU * 13 * t))) / SR; return (Math.sin(TAU * ph) + 0.4 * Math.sin(TAU * 3 * ph)) * Math.exp(-t / 0.16); }), 0.5); };
const honk = (len: number) => { const f = bp(5); let ph = 0; return norm(make(len, (t) => { ph += 148 / SR; return f((ph % 1) * 2 - 1, 1250) * env(t, 0.006, 0.05, len); }), 0.4); };
const whaleCall = (len: number) => { let ph = 0; return norm(make(len, (t) => { const u = t / len; ph += (150 + 210 * Math.sin(Math.PI * u) ** 2 + 60 * Math.sin(u * 9)) / SR; return (Math.sin(TAU * ph) + 0.4 * Math.sin(TAU * 2 * ph) + 0.12 * Math.sin(TAU * 3 * ph)) * env(t, 0.15, 0.4, len); }), 0.6); };
const puffAir = (len: number, lo: number, hi: number, seed: number) => { const n = noiseOf(seed), f = bp(0.8), l = lp1(240); return norm(make(len, (t) => { const u = t / len; return (f(n(), lo + (hi - lo) * Math.sin(Math.PI * u)) + 0.9 * l(n())) * Math.sin(Math.PI * u) ** 1.4; }), 0.6); };
const drakeRoar = (len: number) => { const n = noiseOf(821), a = bp(1.8), l = lp1(900); let ph = 0; return norm(make(len, (t) => { const u = t / len; ph += (96 + 70 * Math.sin(Math.PI * u)) / SR; return (l(Math.tanh(3 * ((ph % 1) * 2 - 1)) * (0.6 + 0.4 * Math.sin(TAU * 27 * t))) + 1.3 * a(n(), 500 + 700 * Math.sin(Math.PI * u))) * env(t, 0.07, len * 0.4, len); }), 0.8); };
const plank = (seed: number) => { const n = noiseOf(seed), f = bp(4), g = bp(6); return norm(make(0.5, (t) => (f(n(), 620) + g(n(), 1480)) * ([0, 0.035, 0.08, 0.16].reduce((s, d, i) => s + (t > d ? Math.exp(-(t - d) / 0.014) * (1 - 0.2 * i) : 0), 0)) + 0.8 * Math.sin(TAU * 92 * t) * Math.exp(-t / 0.08)), 0.9); };
const crowdHa = (len: number) => { const out = make(len, () => 0), r = noiseOf(822); for (let i = 0; i < 46; i++) { const f = 130 + 190 * Math.abs(r()), a = bp(4), b = bp(5), t0 = 0.5 * Math.abs(r()), sp = 4.4 + 1.8 * Math.abs(r()), fo = 640 + 260 * Math.abs(r()), v = 0.4 + 0.6 * Math.abs(r()); let ph = Math.abs(r()); for (let j = Math.floor(t0 * SR); j < out.length; j++) { const t = j / SR - t0, k = (t * sp) % 1; ph += (f * (1.12 - 0.2 * k)) / SR; const x = (ph % 1) * 2 - 1; out[j] += (a(x, fo) + 0.6 * b(x, fo * 1.85)) * Math.exp(-k / 0.22) * Math.min(1, k / 0.03) * v * env(t, 0.12, 0.7, len - t0); } } return norm(out, 0.6); };
const gulp = (p: number) => { let ph = 0; return norm(make(0.15, (t) => { ph += (p * (300 + 420 * Math.sin((Math.PI * t) / 0.15))) / SR; return Math.sin(TAU * ph) * Math.sin((Math.PI * t) / 0.15); }), 0.4); };
const reels = (len: number) => { const n = noiseOf(823), f = bp(7); return norm(make(len, (t) => f(n(), 1150 + 420 * Math.sin(t * 3)) * (0.35 + 0.65 * Math.exp(-((t * 17) % 1) / 0.2)) * env(t, 0.06, 0.12, len)), 0.4); };
const spin = (len: number) => { let ph = 0; const n = noiseOf(824), f = bp(1.4); return norm(make(len, (t) => { const u = t / len, q = 70 * 11 ** Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.02)); ph += q / SR; return (0.6 * ((ph % 1) * 2 - 1) + f(n(), q * 3)) * env(t, 0.1, 0.25, len) * (0.7 + 0.3 * Math.sin(TAU * 21 * t)); }), 0.6); };
const krek = (seed: number, v = 0.8) => { const r = noiseOf(seed), b = new Float32Array(Math.round(0.55 * SR)); for (let i = 0; i < 26; i++) { const at = Math.floor(0.34 * Math.abs(r()) ** 1.8 * SR), f = 1500 + 4200 * Math.abs(r()), a = 1 - 0.6 * (at / b.length); for (let j = 0; j < 0.03 * SR && at + j < b.length; j++) b[at + j] += Math.sin((TAU * f * j) / SR) * Math.exp(-j / SR / 0.004) * a; } return norm(b, v); };
const lidRattle = (len: number) => { const n = noiseOf(825); return norm(make(len, (t) => { const k = (t * 4.77) % 1; return ([311, 587, 948, 1630].reduce((s, p, i) => s + Math.sin(TAU * p * t + i) * Math.exp(-k / (0.16 / (1 + 0.5 * i))), 0) + 0.8 * n() * Math.exp(-k / 0.02)) * env(t, 0.02, 0.08, len); }), 0.6); };
const eyeOpen = () => { const n = noiseOf(826), f = bp(6); return norm(make(1.1, (t) => f(n(), 240 + 900 * Math.min(1, t / 0.3)) * Math.exp(-t / 0.22) * 2 + Math.sin(TAU * 41 * t) * Math.exp(-t / 0.5) + 0.5 * Math.sin(TAU * 58 * t) * Math.exp(-t / 0.5)), 0.85); };
const quake = (len: number, p: number, seed: number) => { const n = noiseOf(seed), l = lp1(190 * p), f = bp(2); return norm(make(len, (t) => (2.2 * l(n()) * (0.55 + 0.45 * Math.abs(Math.sin(t * 19 + 3 * Math.sin(t * 3.7)))) + 0.35 * f(n(), 190 * p + 50 * Math.sin(t * 8))) * env(t, 0.15, 0.4, len)), 0.75); };
const beastVoice = (len: number, p: number, seed: number) => { const n = noiseOf(seed), a = bp(2.4), b = bp(3), l = lp1(120); let ph = 0; return norm(make(len, (t) => { const u = t / len; ph += (p * (1 + 0.16 * Math.sin(Math.PI * u) + 0.02 * Math.sin(t * 60))) / SR; const x = Math.tanh(4 * ((ph % 1) * 2 - 1)) * (0.65 + 0.35 * Math.sin(TAU * p * 0.5 * t)) + 0.5 * n(); return (a(x, 300 + 260 * Math.sin(Math.PI * u)) + 0.6 * b(x, 880) + 1.4 * l(x)) * env(t, 0.06, len * 0.35, len); }), 0.9); };
const flick = () => { const n = noiseOf(827), h = hp1(1500); return norm(make(0.8, (t) => 1.4 * h(n()) * Math.exp(-t / 0.012) + 1.2 * Math.sin(TAU * (58 * t + 4 * (1 - Math.exp(-t / 0.03)))) * Math.exp(-t / 0.2) + 0.5 * n() * Math.exp(-t / 0.09)), 1); };
const flyOff = (len: number) => { let ph = 0; return norm(make(len, (t) => { ph += (1500 * 0.25 ** (t / len)) / SR; return (Math.sin(TAU * ph) + 0.2 * Math.sin(2 * TAU * ph)) * env(t, 0.03, 0.1, len) * (0.8 + 0.2 * Math.sin(TAU * 9 * t)); }), 0.4); };
const moonDong = () => norm(make(1.6, (t) => [523, 1318, 2217, 3480].reduce((s, p, i) => s + Math.sin(TAU * p * t) * Math.exp(-t / (0.7 / (1 + i))), 0)), 0.5);
const auraUp = (len: number, m: number) => { const f = hz(m), l = lp1(2600); let a = 0; return norm(make(len, (t) => { const u = t / len; a += (f * 2 ** (0.8 * u * u)) / SR; return l(((a % 1) * 2 - 1) + ((a * 1.503) % 1) * 2 - 1) * (0.2 + 0.8 * u) * (0.7 + 0.3 * Math.sin(TAU * (8 + 20 * u) * t)) * Math.min(1, (len - t) / 0.03); }), 0.6); };
const parting = () => { const n = noiseOf(828), f = bp(0.7), h = hp1(3000); return norm(make(2.2, (t) => f(n(), 300 + 2600 * Math.exp(-((t - 0.25) ** 2) / 0.05)) * env(t, 0.05, 1.3, 2.2) + 0.6 * h(n()) * Math.exp(-t / 0.05) + 1.2 * Math.sin(TAU * (44 * t + 3 * (1 - Math.exp(-t / 0.06)))) * Math.exp(-t / 0.5)), 0.9); };
const zip = (len: number) => { const n = noiseOf(829), f = bp(5); return norm(make(len, (t) => { const u = t / len, k = (t * (60 + 90 * u)) % 1; return f(n(), 1700 + 2600 * u) * Math.exp(-k / 0.3) * env(t, 0.02, 0.05, len); }), 0.45); };
const sleepWord = () => { const n = noiseOf(830), l = lp1(200); return norm(make(3, (t) => 1.6 * Math.sin(TAU * (28 * t + 6 * (1 - Math.exp(-t / 0.14)))) * Math.exp(-t / 0.9) + 1.3 * l(n()) * Math.exp(-t / 0.35) + 0.5 * Math.sin(TAU * 87 * t) * Math.exp(-t / 1.1) * (1 + 0.5 * Math.sin(TAU * 6 * t))), 1); };
const chatter = (len: number) => { const n = noiseOf(831), f = bp(5); return norm(make(len, (t) => f(n(), 640) * Math.exp(-((t * 13) % 1) / 0.12) * env(t, 0.03, 0.12, len)), 0.45); };
const shoe = (seed: number) => { const n = noiseOf(seed), f = bp(1.6); return norm(make(0.11, (t) => f(n(), 420 + 60 * (seed % 3)) * Math.exp(-t / 0.018)), 0.4); };

const MUSIC_RMS = 0.04, FX_PEAK = 0.4;                                                    // the music sits a little higher than usual: it is part of this story (ian); the hits stay under -1 dBTP
/** the video's own sound: [left, right] at 48 kHz (render.mjs mixes it under the voice, B147) */
export function own(_story: StoryT, seconds: number): [Buf, Buf] {
  const tr = track(seconds), mus = track(seconds); music(mus, seconds); const at = (b: Buf, t: number, v: number, pan = 0) => { if (t >= 0 && t < seconds) place(tr, b, t, v, pan); };
  const HUSH = [T.ledak, T.bum]; shots.forEach((s, i) => { if (i && !HUSH.some((h) => s.from > h - 0.7 && s.from < h + 0.2)) at(breeze(840 + i), s.from - 0.06, 0.05, i % 2 ? 0.4 : -0.4); });
  // my steps, every time I walk
  const steps = (a: number, b: number, v = 0.09) => { for (let t = a, i = 0; t < b; t += 1.15 / PACE, i++) at(shoe(850 + (i % 5)), t, v, i % 2 ? 0.1 : -0.1); };
  steps(0.1, T.wajib - 0.1); steps(T.naik, T.diem - 0.1); steps(T.pulang0, T.muterU - 0.1); steps(T.ledak + 0.7, T.masalah - 0.3, 0.12); steps(T.jadiD, T.duduk - 0.1); steps(T.jalanP, seconds - 0.1);
  // the scale
  at(needleUp(0.45, 300, 620), T.nimbang, 0.2); at(boing(1.2), T.nimbang + 0.25, 0.2); at(mass(1.1, 46, 860), T.truk, 0.55); at(honk(0.24), T.truk + 0.05, 0.22, -0.2); at(honk(0.4), T.truk + 0.36, 0.22, -0.2); at(boing(1), T.truk + 0.5, 0.18);
  for (let i = 0; i < 8; i++) at(puffAir(0.4, 300, 900, 870 + i), T.motor + 0.06 * i, 0.16, (i - 3.5) * 0.2); at(mass(1.1, 40, 861), T.paus, 0.55); at(whaleCall(1.1), T.paus - 0.1, 0.34, 0.2); at(boing(0.85), T.paus + 0.3, 0.16);
  at(puffAir(0.4, 500, 2200, 880), T.kipas + 0.06, 0.4, -0.2); at(puffAir(0.9, 250, 900, 881), T.kipas + 0.3, 0.34, -0.1); at(drakeRoar(1.4), T.naga - 0.05, 0.42);
  at(moonDong(), T.jarot, 0.12); for (let t = T.jubah; t < T.jarumJ; t += 0.42) at(puffAir(0.36, 180, 520, 890 + Math.round(t * 10)), t, 0.13, 0.25); at(auraUp(T.putar - T.jarumJ, 42), T.jarumJ, 0.26); at(needleUp(T.putar - T.jarumJ, 260, 1250), T.jarumJ, 0.2); at(mass(1.2, 44, 862), T.putar, 0.5); at(boing(0.7), T.putar + 0.05, 0.2);
  // me
  at(gulp(1), T.duduk0 + 0.35, 0.12); at(plank(863), T.patah - 0.04, 0.6); at(mass(0.6, 72, 864), T.patah + 0.06, 0.36); at(gulp(1.2), T.buatku + 0.6, 0.18); at(zip(0.22), T.satuTas - 0.16, 0.16, 0.2); [0.02, 0.24, 0.46, 0.68].forEach((d, i) => at(gulp(0.62 + 0.05 * (i % 2)), T.tas + d, 0.26, 0.25)); at(zip(0.16), T.tas + 0.02, 0.16, 0.2);
  at(tick(0.5), T.diem, 0.2); at(brassy(54, 0.24), T.nol, 0.18); at(brassy(53, 0.24), T.nol + 0.28, 0.18); at(brassy(52, 0.7), T.nol + 0.56, 0.2); at(crowdHa(T.aku - T.ketawa0 + 0.3), T.ketawa0 - 0.05, 0.36);
  at(reels(T.pelan - T.muterU), T.muterU, 0.24, 0.2); at(reels(0.9), T.pelan, 0.12, 0.2); at(spin(T.nolB - T.jarumM + 0.3), T.jarumM, 0.44); at(mass(0.8, 60, 865), T.ribu, 0.34); at(boing(1.4), T.nolB, 0.24); at(krek(866), T.krek, 0.6); at(krek(867, 0.5), T.krek + 0.35, 0.3, 0.3);
  // it blows up behind me
  at(fireball(4.6, 868), T.ledak, 1); at(mass(2.4, 30, 869), T.ledak, 0.7); [0.9, 1.3, 1.55, 2.0, 2.4, 3.1].forEach((d, i) => at(mass(0.4, 96 + 14 * i, 900 + i), T.ledak + d, 0.16, (i % 2 ? 1 : -1) * 0.5)); at(gulp(1.1), T.panas, 0.2);
  at(lidRattle(0.95), T.ituT, 0.4); at(eyeOpen(), T.monster - 0.22, 0.6); at(beastVoice(1.2, 44, 872), T.monster + 0.15, 0.34); at(lidRattle(T.tanah - T.cukup), T.cukup, 0.26); at(quake(T.jebol - T.cukup, 1, 873), T.cukup, 0.36);
  // the hand
  at(fireball(3.4, 874), T.jebol, 0.85); at(quake(3.6, 0.8, 875), T.jebol, 0.55); at(mass(1.4, 34, 876), T.tangan, 0.5); at(crowdHa(0.02), T.jebol, 0); at(puffAir(0.6, 300, 1600, 877), T.lompat, 0.44); at(auraUp(T.mental1 - T.ngeluar, 47), T.ngeluar, 0.44); at(flick(), T.mental1, 0.95); at(flyOff(T.bulan - T.mental1), T.mental1 + 0.04, 0.24); at(moonDong(), T.bulan, 0.32); at(mass(0.9, 60, 878), T.bulan, 0.3);
  at(whaleCall(0.6), T.sateM, 0.14); at(flick(), T.mental2, 0.8); at(flyOff(0.8), T.mental2 + 0.05, 0.18, -0.3); at(drakeRoar(0.8), T.nagaM, 0.3); at(flick(), T.mental3, 0.8); at(drakeRoar(1.2), T.mental3 + 0.1, 0.2, 0.4);
  // I sit down
  at(gulp(0.8), T.duduk + 0.25, 0.14); at(fireball(5, 879), T.bum, 1); at(mass(3.4, 25, 880), T.bum, 1); at(quake(2.2, 0.6, 881), T.amblas0 - 0.3, 0.5); at(parting(), T.belah, 0.8); at(beastVoice(1.5, 36, 882), T.siapa - 0.05, 0.4); [0, 1, 2].forEach((i) => at(gulp(1.1 + 0.14 * i), T.tinggal + 0.16 * i, 0.13)); at(gulp(1.2), T.tiga + 0.55, 0.16);
  at(beastVoice(1.6, 52, 883), T.ngamuk - 0.05, 0.75); at(quake(T.akhir - T.gedungN, 0.7, 884), T.gedungN - 0.05, 0.6); at(mass(2.2, 28, 885), T.satuKo - 0.1, 0.6); at(puffAir(2, 120, 480, 886), T.satuKo, 0.4); [0, 0.36, 0.72].forEach((d) => at(gulp(1.05), T.nggak + 0.3 + d, 0.12));
  at(quake(1.6, 1.1, 887), T.akhir, 0.3); at(beastVoice(0.9, 58, 888), T.ngintip + 0.2, 0.2); at(eyeOpen(), T.bukanA, 0.18); at(zip(0.6), T.res, 0.42, 0.15); at(eyeOpen(), T.mata - 0.15, 0.55); at(chatter(T.dalamT - T.gemetar0 - 0.2), T.gemetar0, 0.3); at(beastVoice(0.7, 92, 889), T.kakak, 0.2);
  at(eyeOpen(), T.dalamT, 0.14); at(sleepWord(), T.tidur - 0.02, 1); at(quake(1.4, 0.7, 890), T.turun, 0.28); at(puffAir(1, 120, 420, 891), T.kota - 0.2, 0.3); at(mass(2.4, 30, 892), T.taruh, 0.8); at(quake(1.1, 1.3, 893), T.tutupL - 0.2, 0.26); at(mass(1.0, 58, 894), T.dariD + 0.13, 0.55); at(lidRattle(0.42), T.dariD + 0.14, 0.24);
  // the day after
  at(moonDong(), T.besok, 0.1); at(tick(0.5), T.diem2, 0.2); at(puffAir(0.7, 300, 800, 895), T.lega, 0.16, 0.2); at(gulp(0.62), T.tasku, 0.16, 0.2); at(krek(896), T.krek2, 0.5);
  const rms = (a: Buf) => { let q = 0, n = 0; for (const v of a) if (v) { q += v * v; n++; } return Math.sqrt(q / (n || 1)) || 1; };
  let pk = 0; for (const ch of tr) for (const v of ch) pk = Math.max(pk, Math.abs(v));
  const gm = MUSIC_RMS / rms(mus[0]), gf = FX_PEAK / (pk || 1), fade = 0.06;
  // the two held breaths (B71): the whole own track is silent for 0.5 s
  const hush = (t: number, w: number) => (t < w - 0.5 - fade || t >= w - 0.005 ? 1 : t < w - 0.5 ? (w - 0.5 - t) / fade : 0);
  for (let ch = 0; ch < 2; ch++) for (let i = 0; i < tr[ch].length; i++) tr[ch][i] = (tr[ch][i] * gf + mus[ch][i] * gm) * HUSH.reduce((k, h) => k * hush(i / SR, h), 1);
  return tr;
}
