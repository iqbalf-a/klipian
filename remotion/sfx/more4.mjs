// The sound effects of the 2026-11-29 catalog growth (ian: "perlu tambah pools sound", after the pool ran dry: only 3 of 216 names were free of the last 10 videos, B60).
// 68 more sounds for everyday places, animals, a street, slow motion and the screen of a phone, synthesised like every other sound here (sines, noise and filters,
// seeded, no samples, CC0). `MORE4` lists every sound: [name, length in seconds, mix volume, group]; src/catalog.ts carries the same rows and sfx/synth.mjs writes each file.
// The sounds are OPEN (scripts/soundHash.mjs) until ian approves them; judge them by ear and say which to redo.
import { SFX, SFX_SAMPLE_RATE } from "../src/catalog.ts";

export const MORE4 = [
  // animals
  ["dog-bark", 0.28, 0.4, "animals"], ["rooster-crow", 1.0, 0.35, "animals"], ["duck-quack", 0.24, 0.35, "animals"], ["cicada-buzz", 1.2, 0.2, "animals"],
  ["kitten-mew", 0.5, 0.3, "animals"], ["owl-hoot", 0.6, 0.3, "animals"], ["crow-caw", 0.4, 0.35, "animals"], ["gecko-chirp", 0.7, 0.3, "animals"],
  ["cat-hiss", 0.5, 0.3, "animals"], ["paw-pat", 0.12, 0.3, "animals"], ["tail-flick", 0.18, 0.25, "animals"],
  // the warung and the house
  ["coin-jar-shake", 0.7, 0.3, "house"], ["bag-rustle", 0.6, 0.25, "house"], ["stool-scrape", 0.45, 0.3, "house"], ["sandal-flap", 0.3, 0.3, "house"],
  ["broom-sweep", 0.7, 0.25, "house"], ["sack-thud", 0.3, 0.45, "house"], ["tin-roll", 0.9, 0.3, "house"], ["box-thump", 0.3, 0.4, "house"],
  ["shelf-wobble", 0.6, 0.3, "house"], ["lighter-flick", 0.35, 0.3, "house"], ["ladle-tap", 0.4, 0.3, "house"], ["note-flick", 0.2, 0.25, "house"],
  ["fan-switch", 0.15, 0.3, "house"], ["bottle-roll", 0.9, 0.25, "house"], ["kettle-boil", 1.2, 0.2, "house"],
  // the street
  ["scooter-pass", 1.4, 0.3, "street"], ["kentongan-knock", 0.35, 0.4, "street"], ["saron-hit", 0.9, 0.35, "street"], ["bedug-boom", 1.1, 0.45, "street"],
  ["angklung-shake", 0.8, 0.3, "street"], ["wind-chime", 1.4, 0.25, "street"],
  // cartoon and story
  ["zip-up", 0.35, 0.35, "story"], ["note-run-down", 0.6, 0.3, "story"], ["sad-trombone", 1.1, 0.35, "story"], ["tiptoe-plucks", 0.9, 0.3, "story"],
  ["suspense-sting", 0.9, 0.4, "story"], ["reveal-chord", 1.0, 0.35, "story"], ["dramatic-boom", 1.2, 0.5, "story"], ["riser-swell", 1.5, 0.3, "story"],
  ["double-beat", 0.7, 0.4, "story"], ["applause-small", 1.5, 0.3, "story"], ["crowd-ooh", 0.9, 0.3, "story"], ["boing-small", 0.3, 0.3, "story"],
  // slow motion, the phone and the lab
  ["slowmo-whomp", 1.0, 0.45, "screen"], ["slowmo-tick", 0.25, 0.35, "screen"], ["tape-stop", 0.9, 0.35, "screen"], ["rec-beep", 0.3, 0.3, "screen"],
  ["focus-beep", 0.2, 0.3, "screen"], ["screen-tap", 0.1, 0.3, "screen"], ["magnifier-ping", 0.6, 0.3, "screen"], ["xray-scan", 1.4, 0.3, "screen"],
  ["scan-sweep", 0.9, 0.3, "screen"], ["bone-crack", 0.2, 0.3, "screen"], ["spine-ripple", 1.2, 0.3, "screen"], ["photo-flash", 0.4, 0.3, "screen"],
  // more everyday foley
  ["knuckle-knock", 0.3, 0.35, "foley"], ["paper-slap", 0.2, 0.3, "foley"], ["rubber-squeak", 0.3, 0.3, "foley"], ["cloth-snap", 0.25, 0.3, "foley"],
  ["wood-tap-hi", 0.15, 0.3, "foley"], ["wood-tap-lo", 0.2, 0.3, "foley"], ["glass-tap", 0.4, 0.3, "foley"], ["metal-ting-hi", 0.6, 0.3, "foley"],
  ["clay-pot-tap", 0.3, 0.3, "foley"], ["bamboo-clack", 0.2, 0.3, "foley"], ["thread-pull", 0.4, 0.25, "foley"], ["balloon-rub", 0.5, 0.25, "foley"],
];

export function more4Recipes(H) {
  const { make, sine, osc, noiseOf, bandpass, lowpass1, lowpass2, highpass1, bell, clamp01, TAU } = H;
  const d = (name) => SFX[name].dur;
  const e = (t, tau) => Math.exp(-t / tau);
  const sw = (t, T) => Math.sin((Math.PI * Math.min(t, T)) / T);   // 0 .. 1 .. 0 over the sound
  const R = {};
  const burst = (name, seed, hp, lp, tau, tone = 0, tf = 0, ttau = 0.05) => () => { const h = highpass1(hp), l = lowpass2(lp), n = noiseOf(seed); return make(d(name), (t) => l(h(n())) * e(t, tau) + tone * sine(tf, t) * e(t, ttau)); };
  const glide = (name, f0, f1, tau, rate = 25, extra = () => 0) => () => { const o = osc((t) => f1 + (f0 - f1) * Math.exp(-t * rate)); return make(d(name), (t) => o(t) * e(t, tau) + extra(t)); };
  const bump = (name, f, tau, seed, nz = 0.3) => () => { const n = noiseOf(seed), l = lowpass2(1800), o = osc((t) => f * (1 + 0.6 * Math.exp(-t / 0.02))); return make(d(name), (t) => o(t) * e(t, tau) + nz * l(n()) * e(t, tau * 0.5)); };
  const rattle = (name, seed, rate, hp, lp, tau) => () => { const n = noiseOf(seed), h = highpass1(hp), l = lowpass2(lp), T = d(name); return make(T, (t) => l(h(n())) * Math.pow(Math.abs(sine(rate, t)), 3) * sw(t, T) * 1.4 + 0 * tau); };
  const voice = (name, f0, f1, vib, form, tau, seed) => () => {   // a buzzy glide through a formant: animal calls
    const T = d(name), bp = bandpass(noiseOf(seed), () => form, 3); let ph = 0;
    return make(T, (t) => { const f = (f0 + (f1 - f0) * t / T) * (1 + vib * sine(7, t)); ph = (ph + f / SFX_SAMPLE_RATE) % 1; return (0.9 * (2 * ph - 1) * 0.6 + 0.25 * bp(t)) * sw(t, T) * e(t, tau); });
  };

  // ---- animals
  R["dog-bark"] = () => { const T = d("dog-bark"), n = noiseOf(501), bp = bandpass(noiseOf(502), () => 900, 2); const o = osc((t) => 480 - 200 * (t / T)); return make(T, (t) => (0.9 * o(t) + 0.5 * bp(t) + 0.2 * n()) * e(t, 0.07) * Math.min(1, t / 0.004)); };
  R["rooster-crow"] = () => { const T = d("rooster-crow"), bp = bandpass(noiseOf(503), () => 1500, 4); let ph = 0; return make(T, (t) => { const f = t < 0.25 ? 500 + 700 * (t / 0.25) : t < 0.55 ? 1200 - 150 * ((t - 0.25) / 0.3) : 1050 - 450 * ((t - 0.55) / 0.45); ph = (ph + f * (1 + 0.04 * sine(26, t)) / SFX_SAMPLE_RATE) % 1; return (0.55 * (2 * ph - 1) + 0.3 * bp(t)) * sw(t, T) ** 0.5; }); };
  R["duck-quack"] = voice("duck-quack", 420, 300, 0.06, 1400, 0.12, 504);
  R["cicada-buzz"] = () => { const T = d("cicada-buzz"), bp = bandpass(noiseOf(505), () => 4200, 6); return make(T, (t) => bp(t) * (0.6 + 0.4 * sine(38, t)) * sw(t, T) ** 0.4 * 1.5); };
  R["kitten-mew"] = () => { const T = d("kitten-mew"), o = osc((t) => 700 + 500 * Math.sin((Math.PI * t) / T * 0.9) - 150 * t), o2 = osc((t) => 2 * (700 + 500 * Math.sin((Math.PI * t) / T * 0.9) - 150 * t)); return make(T, (t) => (o(t) + 0.35 * o2(t)) * sw(t, T) ** 0.6 * 0.8); };
  R["owl-hoot"] = () => { const T = d("owl-hoot"), o = osc((t) => 400 - 60 * (t / T)); return make(T, (t) => (o(t) + 0.2 * sine(800, t)) * Math.min(1, t / 0.08) * Math.min(1, (T - t) / 0.2) * 0.9); };
  R["crow-caw"] = voice("crow-caw", 520, 330, 0.12, 1100, 0.3, 506);
  R["gecko-chirp"] = () => { const T = d("gecko-chirp"); return make(T, (t) => { let s = 0; for (let k = 0; k < 6; k++) { const x = t - 0.05 - k * 0.1; if (x >= 0) s += sine(2200 - k * 150, x) * e(x, 0.015); } return s * 0.8; }); };
  R["cat-hiss"] = burst("cat-hiss", 507, 2500, 3000, 0.2) ;
  R["paw-pat"] = bump("paw-pat", 160, 0.03, 508, 0.2);
  R["tail-flick"] = () => { const T = d("tail-flick"), l = lowpass2(4000), bp = bandpass(noiseOf(509), (t) => 1500 + 2500 * (t / T), 1); return make(T, (t) => l(bp(t)) * sw(t, T)); };

  // ---- the warung and the house
  R["coin-jar-shake"] = () => { const T = d("coin-jar-shake"); const n = noiseOf(510); return make(T, (t) => { let s = 0; for (let k = 0; k < 14; k++) { const x = t - (k * 0.045 + 0.02 * Math.sin(k * 7)); if (x >= 0 && x < 0.12) s += bell(x, 0, 2600 + 400 * ((k * 5) % 4), 30) * 0.3; } return s * (0.5 + 0.5 * sw(t, T)) + 0 * n(); }); };
  R["bag-rustle"] = () => { const T = d("bag-rustle"), h = highpass1(2500), l = lowpass2(9000), n = noiseOf(511); return make(T, (t) => l(h(n())) * (0.3 + 0.7 * Math.abs(sine(17, t) * sine(7, t))) * sw(t, T) ** 0.7 * 1.2); };
  R["stool-scrape"] = () => { const T = d("stool-scrape"), bp = bandpass(noiseOf(512), (t) => 300 + 200 * (t / T), 1.5), l = lowpass2(1200); return make(T, (t) => l(bp(t)) * (0.7 + 0.3 * sine(31, t)) * sw(t, T) ** 0.6 * 1.5); };
  R["sandal-flap"] = () => make(d("sandal-flap"), (t) => { const l = lowpass2; void l; return (Math.sin(TAU * 140 * t) * e(t, 0.02) + 0.6 * Math.sin(TAU * 330 * t) * e(t, 0.01)) + (t > 0.14 ? 0.8 * Math.sin(TAU * 160 * (t - 0.14)) * e(t - 0.14, 0.02) : 0); });
  R["broom-sweep"] = () => { const T = d("broom-sweep"), bp = bandpass(noiseOf(513), (t) => 2200 + 1200 * Math.sin(t * 9), 0.7), l = lowpass2(6000); return make(T, (t) => l(bp(t)) * Math.pow(Math.abs(sine(2.5, t)), 0.8) * sw(t, T) ** 0.5 * 1.3); };
  R["sack-thud"] = bump("sack-thud", 70, 0.09, 514, 0.55);
  R["tin-roll"] = () => { const T = d("tin-roll"), n = noiseOf(515), h = highpass1(900), l = lowpass2(5000); return make(T, (t) => l(h(n())) * Math.pow(Math.abs(sine(7 + 14 * (t / T), t)), 2) * sw(t, T) + 0.3 * sine(520, t) * Math.pow(Math.abs(sine(9, t)), 4) * e(t, 0.6)); };
  R["box-thump"] = bump("box-thump", 110, 0.05, 516, 0.5);
  R["shelf-wobble"] = () => { const T = d("shelf-wobble"), hp = highpass1(300), lp = lowpass2(2200); let ph = 0; return make(T, (t) => { ph = (ph + (180 * (1 + 0.5 * sine(5, t))) / SFX_SAMPLE_RATE) % 1; return lp(hp(2 * ph - 1)) * Math.pow(Math.abs(sine(6, t)), 2) * sw(t, T) * 1.2; }); };
  R["lighter-flick"] = () => { const T = d("lighter-flick"), h = highpass1(2500), n = noiseOf(517); return make(T, (t) => h(n()) * e(t, 0.004) * 0.8 + (t > 0.08 ? 0.5 * lowpass2(2500)(noiseOf(518)()) * e(t - 0.08, 0.08) : 0) + 0.4 * sine(3300, t) * e(t, 0.01)); };
  R["ladle-tap"] = () => make(d("ladle-tap"), (t) => bell(t, 0, 1180, 9) * 0.9);
  R["note-flick"] = burst("note-flick", 519, 2000, 6500, 0.012, 0.15, 900, 0.02);
  R["fan-switch"] = () => { const n = noiseOf(520), l = lowpass2(3500); return make(d("fan-switch"), (t) => l(n()) * (e(t, 0.006) + 0.7 * (t > 0.06 ? e(t - 0.06, 0.01) : 0)) + 0.5 * sine(700, t) * e(t, 0.015)); };
  R["bottle-roll"] = () => { const T = d("bottle-roll"), n = noiseOf(521), l = lowpass2(1800); return make(T, (t) => l(n()) * Math.pow(Math.abs(sine(4 + 6 * (t / T), t)), 1.5) * (1 - t / T) * 1.4 + 0.2 * sine(300, t) * Math.pow(Math.abs(sine(5, t)), 6)); };
  R["kettle-boil"] = () => { const T = d("kettle-boil"), bp = bandpass(noiseOf(522), () => 2800, 1.5), l = lowpass2(1000), n = noiseOf(523); let w = 0; return make(T, (t) => { w = w * 0.999 + n() * 0.03; return (0.6 * bp(t) + 0.5 * l(w) * 3) * Math.min(1, t / 0.4) * Math.min(1, (T - t) / 0.3) * (0.8 + 0.2 * sine(6, t)); }); };

  // ---- the street
  R["scooter-pass"] = () => { const T = d("scooter-pass"); let ph = 0; const n = noiseOf(524), l = lowpass2(2500); return make(T, (t) => { const f = 90 + 70 * (1 - t / T) + 30 * Math.sin(t * 40); ph = (ph + f / SFX_SAMPLE_RATE) % 1; const saw = 2 * ph - 1; return (l(saw) * 0.9 + 0.3 * l(n())) * Math.pow(Math.sin(Math.PI * t / T), 1.5) * (0.7 + 0.3 * sine(48, t)); }); };
  R["kentongan-knock"] = () => make(d("kentongan-knock"), (t) => (sine(210, t) * e(t, 0.05) + 0.6 * sine(425, t) * e(t, 0.035) + 0.3 * sine(880, t) * e(t, 0.02)) + (t > 0.17 ? 0.8 * (sine(210, t - 0.17) * e(t - 0.17, 0.05) + 0.6 * sine(425, t - 0.17) * e(t - 0.17, 0.035)) : 0));
  R["saron-hit"] = () => make(d("saron-hit"), (t) => (sine(520, t) * e(t, 0.5) + 0.5 * sine(1480, t) * e(t, 0.25) + 0.25 * sine(2900, t) * e(t, 0.1)) * Math.min(1, t / 0.002));
  R["bedug-boom"] = () => { const o = osc((t) => 55 + 55 * Math.exp(-t / 0.08)); const n = noiseOf(525), l = lowpass2(300); return make(d("bedug-boom"), (t) => o(t) * e(t, 0.35) + 0.5 * l(n()) * e(t, 0.04) + 0.3 * sine(110, t) * e(t, 0.3)); };
  R["angklung-shake"] = () => { const T = d("angklung-shake"); return make(T, (t) => { let s = 0; for (let k = 0; k < 9; k++) { const x = t - k * 0.07; if (x >= 0) s += (sine(880, x) + 0.5 * sine(1320, x)) * e(x, 0.07) * (k % 2 ? 0.6 : 1); } return s * 0.35 * sw(t, T) ** 0.3; }); };
  R["wind-chime"] = () => { const T = d("wind-chime"); const fs = [1568, 1976, 1319, 2349, 1760, 2093]; return make(T, (t) => { let s = 0; fs.forEach((f, k) => { s += bell(t, 0.02 + k * 0.17 + 0.03 * Math.sin(k * 5), f, 5) * 0.35; }); return s; }); };

  // ---- cartoon and story
  R["zip-up"] = () => { const T = d("zip-up"), o = osc((t) => 300 + 1800 * (t / T) ** 1.5); return make(T, (t) => o(t) * Math.min(1, (T - t) / 0.05) * 0.8); };
  R["note-run-down"] = () => make(d("note-run-down"), (t) => { let s = 0; for (let k = 0; k < 6; k++) s += bell(t, k * 0.08, 1568 * Math.pow(0.84, k), 9) * 0.5; return s; });
  R["sad-trombone"] = () => { const T = d("sad-trombone"), lp = lowpass2(1600); let ph = 0; return make(T, (t) => { const seg = t < 0.25 ? 233 : t < 0.5 ? 220 : t < 0.75 ? 208 : 196 - 25 * ((t - 0.75) / 0.35); const f = seg * (1 + 0.01 * sine(6, t)); ph = (ph + f / SFX_SAMPLE_RATE) % 1; const g = t < 0.75 ? Math.pow(Math.abs(Math.sin(Math.PI * ((t % 0.25) / 0.25))), 0.5) : 1 - (t - 0.75) / 0.35; return lp(2 * ph - 1) * g * 0.9; }); };
  R["tiptoe-plucks"] = () => make(d("tiptoe-plucks"), (t) => { let s = 0; for (let k = 0; k < 6; k++) { const x = t - k * 0.14; if (x >= 0) s += (sine(330 * (1 + (k % 3) * 0.12), x) + 0.4 * sine(660, x) * e(x, 0.03)) * e(x, 0.06); } return s * 0.6; });
  R["suspense-sting"] = () => { const T = d("suspense-sting"); return make(T, (t) => (sine(98, t) * 0.7 + sine(103.5, t) * 0.7 + 0.3 * sine(311, t) * e(t, 0.5)) * Math.min(1, t / 0.05) * e(t, 0.45)); };
  R["reveal-chord"] = () => make(d("reveal-chord"), (t) => [523, 659, 784, 1047].reduce((s, f, k) => s + bell(t, k * 0.04, f, 3.5) * 0.4, 0));
  R["dramatic-boom"] = () => { const o = osc((t) => 45 + 70 * Math.exp(-t / 0.06)), n = noiseOf(526), l = lowpass2(700); return make(d("dramatic-boom"), (t) => o(t) * e(t, 0.5) + 0.6 * l(n()) * e(t, 0.15) + 0.2 * sine(90, t) * e(t, 0.6)); };
  R["riser-swell"] = () => { const T = d("riser-swell"), bp = bandpass(noiseOf(527), (t) => 300 + 3600 * (t / T) ** 2, 1.5), o = osc((t) => 150 + 700 * (t / T) ** 2); return make(T, (t) => (bp(t) * 0.9 + 0.3 * o(t)) * (t / T) ** 1.5 * Math.min(1, (T - t) / 0.03)); };
  R["double-beat"] = () => make(d("double-beat"), (t) => { const hb = (x) => (x < 0 ? 0 : (sine(58, x) * e(x, 0.07) + 0.4 * sine(116, x) * e(x, 0.04))); return hb(t - 0.02) + 0.75 * hb(t - 0.3); });
  R["applause-small"] = () => { const T = d("applause-small"), n = noiseOf(528), h = highpass1(1500), l = lowpass2(7000); return make(T, (t) => { let s = 0; for (let k = 0; k < 28; k++) { const x = t - (k * 0.05 + 0.03 * Math.sin(k * 3.1)); if (x >= 0 && x < 0.03) s += 1; } return l(h(n())) * (0.2 + 0.8 * (s > 0 ? 1 : 0.15)) * sw(t, T) ** 0.5 * 0.9; }); };
  R["crowd-ooh"] = () => { const T = d("crowd-ooh"), bp1 = bandpass(noiseOf(529), () => 450, 5), bp2 = bandpass(noiseOf(530), () => 800, 5), o = osc((t) => 230 - 30 * (t / T)); return make(T, (t) => (bp1(t) * 1.3 + bp2(t) * 0.8 + 0.25 * o(t)) * sw(t, T) ** 0.7); };
  R["boing-small"] = () => { const o = osc((t) => 260 + 380 * Math.exp(-t * 10) * (1 + 0.2 * sine(12, t))); return make(d("boing-small"), (t) => o(t) * e(t, 0.1)); };

  // ---- slow motion, the phone, the lab
  R["slowmo-whomp"] = () => { const T = d("slowmo-whomp"), o = osc((t) => 900 * Math.exp(-3.2 * t) + 50), l = lowpass2(1500), n = noiseOf(531); return make(T, (t) => (o(t) * 0.9 + 0.25 * l(n())) * Math.min(1, t / 0.01) * Math.min(1, (T - t) / 0.2)); };
  R["slowmo-tick"] = () => make(d("slowmo-tick"), (t) => sine(120, t) * e(t, 0.06) + 0.4 * sine(240, t) * e(t, 0.04) + 0.2 * noiseOf(532)() * e(t, 0.004));
  R["tape-stop"] = () => { const T = d("tape-stop"); let ph = 0; return make(T, (t) => { const f = 640 * Math.pow(1 - t / T, 2) + 20; ph = (ph + f / SFX_SAMPLE_RATE) % 1; return (Math.sin(TAU * ph) + 0.4 * Math.sin(TAU * ph * 2)) * (1 - t / T) ** 0.5 * 0.8; }); };
  R["rec-beep"] = () => make(d("rec-beep"), (t) => (t < 0.1 ? sine(880, t) : t > 0.15 && t < 0.25 ? sine(1320, t) : 0) * 0.8);
  R["focus-beep"] = () => make(d("focus-beep"), (t) => sine(1760, t) * Math.min(1, t / 0.004) * Math.min(1, (0.12 - t) / 0.01) * (t < 0.12 ? 1 : 0) * 0.8);
  R["screen-tap"] = () => make(d("screen-tap"), (t) => sine(420, t) * e(t, 0.012) + 0.4 * noiseOf(533)() * e(t, 0.003));
  R["magnifier-ping"] = () => make(d("magnifier-ping"), (t) => bell(t, 0, 2093, 6) * 0.7 + 0.3 * bell(t, 0.1, 3136, 8));
  R["xray-scan"] = () => { const T = d("xray-scan"), bp = bandpass(noiseOf(534), (t) => 500 + 2500 * (t / T), 4); let ph = 0; return make(T, (t) => { ph = (ph + (120 + 60 * (t / T)) / SFX_SAMPLE_RATE) % 1; return (0.5 * Math.sin(TAU * ph) + 0.35 * Math.sin(TAU * ph * 3) + 0.4 * bp(t)) * sw(t, T) ** 0.5; }); };
  R["scan-sweep"] = () => { const T = d("scan-sweep"), bp = bandpass(noiseOf(535), (t) => 4000 - 3200 * (t / T), 3); return make(T, (t) => bp(t) * sw(t, T) * 1.4); };
  R["bone-crack"] = () => make(d("bone-crack"), (t) => (noiseOf(536)() * e(t, 0.004) + 0.7 * sine(1600, t) * e(t, 0.006) + 0.5 * sine(700, t) * e(t, 0.015)) * 0.8);
  R["spine-ripple"] = () => make(d("spine-ripple"), (t) => { let s = 0; for (let k = 0; k < 12; k++) s += bell(t, k * 0.07, 659 * Math.pow(1.0595, k * 2), 7) * 0.3; return s; });
  R["photo-flash"] = () => { const n = noiseOf(537), h = highpass1(1500); return make(d("photo-flash"), (t) => h(n()) * e(t, 0.03) * 0.6 + 0.7 * sine(2800 * (1 - 0.3 * clamp01(t / 0.3)), t) * e(t, 0.09)); };

  // ---- more everyday foley
  R["knuckle-knock"] = () => make(d("knuckle-knock"), (t) => [0, 0.12].reduce((s, a) => { const x = t - a; return x < 0 ? s : s + (sine(330, x) * e(x, 0.02) + 0.5 * sine(660, x) * e(x, 0.012)); }, 0));
  R["paper-slap"] = burst("paper-slap", 538, 1200, 5000, 0.03, 0.25, 600, 0.02);
  R["rubber-squeak"] = () => { const T = d("rubber-squeak"), o = osc((t) => 1500 + 900 * sine(1.4, t) + 400 * (t / T)); return make(T, (t) => o(t) * sw(t, T) ** 0.5 * 0.5); };
  R["cloth-snap"] = burst("cloth-snap", 539, 700, 3500, 0.03, 0.2, 300, 0.03);
  R["wood-tap-hi"] = () => make(d("wood-tap-hi"), (t) => sine(1250, t) * e(t, 0.012) + 0.4 * sine(2500, t) * e(t, 0.006));
  R["wood-tap-lo"] = () => make(d("wood-tap-lo"), (t) => sine(480, t) * e(t, 0.025) + 0.4 * sine(960, t) * e(t, 0.012));
  R["glass-tap"] = () => make(d("glass-tap"), (t) => bell(t, 0, 3400, 22) * 0.7 + 0.3 * bell(t, 0, 5100, 28));
  R["metal-ting-hi"] = () => make(d("metal-ting-hi"), (t) => sine(4200, t) * e(t, 0.18) + 0.5 * sine(6300, t) * e(t, 0.1) + 0.25 * sine(8100, t) * e(t, 0.05));
  R["clay-pot-tap"] = () => make(d("clay-pot-tap"), (t) => sine(620, t) * e(t, 0.04) + 0.5 * sine(1180, t) * e(t, 0.025) + 0.2 * noiseOf(540)() * e(t, 0.004));
  R["bamboo-clack"] = () => make(d("bamboo-clack"), (t) => sine(900, t) * e(t, 0.014) + 0.6 * sine(1800, t) * e(t, 0.008) + 0.3 * noiseOf(541)() * e(t, 0.004));
  R["thread-pull"] = () => { const T = d("thread-pull"), bp = bandpass(noiseOf(542), (t) => 3000 + 1500 * (t / T), 3); return make(T, (t) => bp(t) * Math.pow(Math.abs(sine(40, t)), 1.5) * sw(t, T)); };
  R["balloon-rub"] = () => { const T = d("balloon-rub"); let ph = 0; return make(T, (t) => { ph = (ph + (900 + 500 * sine(11, t)) / SFX_SAMPLE_RATE) % 1; return (2 * ph - 1) * 0.3 * Math.pow(Math.abs(sine(18, t)), 0.8) * sw(t, T); }); };

  // the noise sounds are rounded off up high (tests/sfx.test.ts: no sound is harsh on its own); the bright ones keep their top
  const BRIGHT = new Set(["metal-ting-hi", "glass-tap", "cicada-buzz", "photo-flash", "magnifier-ping", "gecko-chirp", "focus-beep", "wind-chime"]);
  for (const name of Object.keys(R)) {
    if (BRIGHT.has(name)) continue;
    const raw = R[name];
    R[name] = () => { const b = raw(), l = lowpass2(5500); for (let i = 0; i < b.length; i++) b[i] = l(b[i]); return b; };
  }
  return R;
}
