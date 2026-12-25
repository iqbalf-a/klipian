// Sound of Mati lampu: node scripts/hororMati.mjs writes out/horor/ibu/mati.wav and, when mati.mp4 (hororIbu.mjs mati video) is there, mati-lampu.mp4. The moments come from src/horor/mati.ts.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { alat } from "./hororSuara.mjs";
import { AT, PANJANG, SAID, STEPS } from "../src/horor/mati.ts";

const OUT = "out/horor/ibu", { R, TAU, rnd, filt, add, hitAt, done } = alat(PANJANG), ss = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
// rain on the roof: it thins out while the hand holds yours and stops with the second tug; it is back in the dark, so the loop closes
const level = (t) => (t > 30 ? ss(t, AT.dark, PANJANG) : (1 - 0.45 * ss(t, 6.4, 8)) * (1 - ss(t, AT.pull + 0.2, AT.dry)));
for (const pan of [-0.6, 0.6]) { const a = filt("bp", 900, 0.5), b = filt("hp", 3200), g = filt("lp", 240); add(0, PANJANG, (t) => { const n = rnd(), gust = 0.8 + 0.2 * Math.sin(t * 0.7 + pan * 3) + 0.1 * Math.sin(t * 1.9); return level(t) * gust * (0.5 * a(n) + 0.12 * b(n) + 0.7 * g(n)); }, { gain: 0.2, pan, room: 0.04 }); }
for (let t = 0; t < PANJANG; t += 0.03 + 0.09 * Math.abs(rnd())) { const f = 700 + 1500 * Math.abs(rnd()), g = level(t) * 0.035 * Math.abs(rnd()); if (g > 0.002) add(t, 0.04, (u) => Math.sin(TAU * f * u) * Math.exp(-u / 0.006), { gain: g, pan: 0.8 * rnd(), room: 0.1 }); }
// the house: a low room that is never one note, gone when Ibu asks
{ const l = filt("lp", 130), r = filt("bp", 360, 2); add(0, AT.lamp, (t) => (0.5 + 0.3 * Math.sin(t * 0.9) + 0.2 * Math.sin(t * 2.3 + 1)) * (1 - 0.85 * ss(t, 25.8, 26.4)) * (l(rnd()) + 0.14 * r(rnd(), 340 + 120 * Math.sin(t * 0.6))) * Math.min(1, (AT.lamp - t) * 30), { gain: 0.3, room: 0.2 }); }
const click = (at, gain = 0.4, pan = 0.3) => { const n = filt("hp", 2600); add(at, 0.05, (t) => n(rnd()) * Math.exp(-t / 0.004) + 0.5 * Math.sin(TAU * 2300 * t) * Math.exp(-t / 0.007), { gain, pan }); }, rustle = (at, len, gain, pan) => { const n = filt("bp", 2600, 0.7); add(at, len, (t) => n(rnd(), 2000 + 1200 * Math.sin(t * 13)) * Math.abs(Math.sin((Math.PI * t) / len)) ** 1.5 * (0.6 + 0.4 * Math.sin(t * 47)), { gain, pan, room: 0.12 }); }, drip = (at, gain, pan = -0.6) => add(at, 0.25, (t) => Math.sin(TAU * (900 * t + 2600 * t * t)) * Math.exp(-t / 0.035) * Math.min(1, t * 800), { gain, pan, room: 0.5 }), breath = (at, len, f, gain) => { const n = filt("bp", f, 1.3); add(at, len, (t) => n(rnd(), f * (1 + 0.25 * Math.sin((Math.PI * t) / len))) * Math.abs(Math.sin((Math.PI * t) / len)) ** 1.6, { gain, room: 0.04 }); };
click(0, 0.5); click(AT.click, 0.5);
// one pair of feet, although two should be walking
STEPS.forEach((s, i) => { hitAt(s, { f: 74, click: 800, gain: 0.3, pan: i % 2 ? 0.15 : -0.15 }); rustle(s + 0.08, 0.12, 0.12, i % 2 ? 0.2 : -0.2); });
// the hand: cloth, a wet touch, two tugs
rustle(AT.grab - 0.45, 0.5, 0.45, -0.7); { const n = filt("bp", 700, 0.7); add(AT.grab, 0.18, (t) => Math.min(1, t * 500) * (n(rnd()) * Math.exp(-t / 0.035) + 0.5 * Math.sin(TAU * 88 * t) * Math.exp(-t / 0.06)), { gain: 0.8, pan: -0.45, room: 0.15 }); } breath(AT.grab + 0.18, 0.28, 2400, 0.7);
[[AT.tug - 0.05, 0.4], [AT.pull, 0.6], [19.35, 0.4]].forEach(([s, g]) => { rustle(s, 0.34, g, -0.3); add(s + 0.22, 0.14, (t) => Math.sin(TAU * 92 * t) * Math.exp(-t / 0.05), { gain: 0.5 * g, pan: -0.4 }); });
[10.7, 11.55, 13.95, 14.75, 15.7].forEach((s, i) => drip(s, 0.1 + 0.02 * i)); drip(19.95, 0.3);
// the match, far on the right, then her bare feet
{ const n = filt("bp", 3400, 0.6); add(AT.match - 0.14, 0.75, (t) => n(rnd(), 2600 + 1500 * ss(t, 0.1, 0.2)) * (t < 0.12 ? 0.35 : Math.exp(-(t - 0.12) / 0.16)), { gain: 0.42, pan: 0.45, room: 0.5 }); }
[2.4, 2.82, 3.22, 3.62, 3.95, 6.12, 6.55].forEach((s) => hitAt(AT.ibu + s, { f: 110, body: 0.03, click: 600, noise: 0.8, gain: 0.11, pan: 0.25, room: 0.4 }));
// after her question: nothing, then your heart and something low that grows with the look down
for (let s = 29, gap = 0.95; s < AT.lamp - 0.1; s += gap, gap *= 0.95) for (const [d, g] of [[0, 1], [0.15, 0.7]]) add(s + d, 0.22, (t) => Math.sin(TAU * (62 * t - 40 * t * t)) * Math.sin(Math.min(1, t * 60) * 1.57) * Math.exp(-t / 0.06), { gain: 0.3 * g, room: 0.02 });
add(29, AT.lamp - 29, (t) => (t / 4.1) ** 2 * Math.min(1, (AT.lamp - 29 - t) * 60) * (Math.sin(TAU * 49 * t) + 0.7 * Math.sin(TAU * 51.7 * t) + 0.16 * Math.sin(TAU * (415 + 9 * t) * t) + 0.13 * Math.sin(TAU * (440 + 12 * t) * t)), { gain: 0.13, room: 0.5 });
rustle(AT.rub[0], AT.rub[1] - AT.rub[0], 0.32, -0.35); breath(AT.out - 0.15, 0.35, 1500, 0.28);
// the power is back: relay, fridge, a TV in another room; all of it dies at once
const on = AT.dark - AT.lamp; hitAt(AT.lamp, { f: 130, body: 0.05, click: 1900, noise: 1, gain: 0.9, room: 0.5 }); breath(AT.lamp + 0.2, 0.3, 2500, 0.7);
{ const f = filt("lp", 300); add(AT.lamp + 0.12, on - 0.12, (t) => Math.min(1, t * 5) * f(Math.sin(TAU * 50 * t) + 0.5 * Math.sin(TAU * 100 * t + 0.6 * Math.sin(t * 9)) + 0.6 * rnd()) * (0.8 + 0.2 * Math.sin(t * 5)), { gain: 0.12, pan: 0.5 }); }
{ const a = filt("bp", 620, 5), b = filt("bp", 1450, 6); let ph = 0; add(AT.lamp + 0.3, on - 0.3, (t) => { ph += (150 + 35 * Math.sin(t * 5.1) + 20 * Math.sin(t * 13)) / R; const v = (ph % 1) * 2 - 1, talk = Math.max(0, Math.sin(t * 21 + 2 * Math.sin(t * 6))) ** 0.6; return talk * (a(v, 560 + 220 * Math.sin(t * 11)) + 0.6 * b(v, 1350 + 400 * Math.sin(t * 8))); }, { gain: 0.16, pan: -0.6, room: 0.6 }); }
hitAt(AT.dark, { f: 82, body: 0.12, click: 900, noise: 0.8, gain: 1, room: 0.6 }); rustle(AT.rustle, 0.45, 0.7, -0.75);

fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(`${OUT}/mentah.wav`, done());
const ff = (...a) => execFileSync("ffmpeg", ["-v", "error", "-y", ...a], { stdio: "inherit" }), line = ({ who, cut: [a, b], at, db }, i) => `[${who === "raka" ? 1 : 2}:a]atrim=${a}:${b},asetpts=PTS-STARTPTS,aresample=48000,afade=t=in:d=0.012,afade=t=out:st=${(b - a - 0.06).toFixed(3)}:d=0.06,volume=${db}dB,adelay=${Math.round(at * 1000)}[l${i}]`, group = (who, out) => { const k = SAID.map((s, i) => [s, i]).filter(([s]) => s.who === who).map(([, i]) => `[l${i}]`); return `${k.join("")}amix=${k.length}:normalize=0:duration=longest,${out}`; };
// Raka close to the ear; Ibu from the kitchen: thinner, to the right, with the passage around her
const filter = [...SAID.map(line), group("raka", `highpass=f=85,acompressor=threshold=-24dB:ratio=3:attack=4:release=90:makeup=1.6,aecho=1:0.7:38|61:0.08|0.05,pan=stereo|c0=c0|c1=c0,apad=whole_dur=${PANJANG},atrim=0:${PANJANG}[raka]`), group("ibu", `highpass=f=190,lowpass=f=5200,acompressor=threshold=-24dB:ratio=2.5:attack=4:release=120:makeup=1.6,aecho=0.9:0.8:47|83|131:0.2|0.14|0.09,pan=stereo|c0=0.62*c0|c1=0.95*c0,apad=whole_dur=${PANJANG},atrim=0:${PANJANG}[ibu]`), "[raka][ibu]amix=2:normalize=0[v0]", "[v0]asplit[v][key]", "[0:a]volume=-3dB[bed]", "[bed][key]sidechaincompress=threshold=0.04:ratio=2.5:attack=12:release=260[low]", `[low][v]amix=2:normalize=0:duration=first,volume=9.5dB,alimiter=limit=0.84:level=0:latency=1,atrim=0:${PANJANG}`].join(";");
ff("-i", `${OUT}/mentah.wav`, "-i", "docs/horor/mati-raka.wav", "-i", "docs/horor/mati-ibu.wav", "-filter_complex", filter, "-ar", "48000", `${OUT}/mati.wav`); fs.rmSync(`${OUT}/mentah.wav`);
if (fs.existsSync(`${OUT}/mati.mp4`)) ff("-i", `${OUT}/mati.mp4`, "-i", `${OUT}/mati.wav`, "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", String(PANJANG), "-movflags", "+faststart", `${OUT}/mati-lampu.mp4`);
console.log("steps", STEPS.join(" "));
