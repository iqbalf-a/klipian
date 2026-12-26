// The "Rakit Berirama" style test (src/rakit/): node scripts/rakitTest.mjs <A|C> sheet [t t ...] | audio | video. Writes into out/rakit/.
// The music gains one instrument with each part (cloth: bass, pole: kick, ribs: hats and clap, handle: melody) and falls apart with the wind; it loops at 12 s.
import { bundle } from "@remotion/bundler"; import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path"; import fs from "node:fs"; import { spawnSync } from "node:child_process";
import { SR, TAU, bp, env, hat, hp1, hz, kick, lp1, make, noiseOf, norm, place, pluck, snare, tone, track } from "../src/blocky/synth.ts";
import { BEAT, CATCH, DROP, FPS, GUST, HANDLE, LAUNCH, OPEN, POLE, RIBS, TOTAL, ribAt } from "../src/rakit/beats.ts";
import { filmAudio } from "./rakitFilmAudio.mjs";
import { writeWav } from "../sfx/wav.mjs";

const [id = "C", mode = "sheet", ...args] = process.argv.slice(2), OUT = `out/rakit/${id}`; if (id !== "A" && id !== "C") throw new Error("A or C; the 20 s samples B, G, H and J: scripts/rakit20.mjs"); fs.mkdirSync(OUT, { recursive: true });
const ff = (a) => { const r = spawnSync("ffmpeg", ["-y", "-v", "error", ...a], { encoding: "utf8" }); if (r.status !== 0) throw new Error(r.stderr); };

function toy() {
  const long = track(TOTAL + 2), put = (b, t, v, pan = 0) => place(long, b, t, v, pan);
  // bass: C, A, F, G, a bar each; it never stops for the loop except in the gust
  const ROOTS = [36, 36, 33, 33, 29, 31], bassHits = [0, 0.75, 1, 1.5], S = BEAT / 4;
  for (let bar = 0; bar < 6; bar++) for (const h of bassHits) { const t = bar * 2 + h; if (t >= GUST && t < CATCH) continue; put(pluck(ROOTS[bar] + (h === 1.5 ? 12 : 7 * (h === 0.75)), 0.34, 0.12), t, 0.5); }
  for (let t = POLE; t < GUST; t += BEAT) put(kick(3), t, 0.75);
  for (let i = 0; RIBS + i * S * 2 < GUST; i++) put(hat(11 + i, i % 2 ? 0.09 : 0.04), RIBS + i * S * 2, i % 2 ? 0.3 : 0.17, 0.25);
  for (let t = OPEN + 0.5; t < GUST; t += 1) put(snare(5), t, 0.34);
  // marimba melody over the finished umbrella
  const marimba = (m) => { const f = hz(m); return norm(make(0.5, (t) => (Math.sin(TAU * f * t) * Math.exp(-t / 0.16) + 0.35 * Math.sin(TAU * f * 3.98 * t) * Math.exp(-t / 0.04)) * env(t, 0.002, 0.1, 0.5)), 0.7); };
  [[0, 72], [0.5, 76], [0.75, 79], [1, 81], [1.5, 79], [1.75, 76], [2, 74], [2.25, 77], [2.5, 79], [2.75, 83]].forEach(([d, m]) => { put(marimba(m), HANDLE + d, 0.5, -0.2); if (d >= 1) put(marimba(m - 12), HANDLE + d, 0.22, 0.3); });
  // what the picture does
  const thunk = norm(make(0.3, (t) => Math.sin(TAU * (150 + 260 * Math.exp(-t / 0.02)) * t) * Math.exp(-t / 0.06) + 0.4 * Math.sin(TAU * 900 * t) * Math.exp(-t / 0.015)));
  const click = (k) => norm(make(0.09, (t) => Math.sin(TAU * (620 * 2 ** (k / 12)) * t) * Math.exp(-t / 0.018) + 0.5 * Math.sin(TAU * 2900 * t) * Math.exp(-t / 0.004)));
  const pop = norm(make(0.22, (t) => Math.sin(TAU * (260 * t + 900 * t * t)) * Math.exp(-t / 0.06)));
  const flop = (() => { const n = noiseOf(7), l = lp1(900); return norm(make(0.25, (t) => l(n()) * env(t, 0.02, 0.18, 0.25))); })();
  const wind = (() => { const n = noiseOf(21), f = bp(1.4); return norm(make(1.7, (t) => f(n(), 420 + 1100 * Math.sin((Math.PI * t) / 1.7) + 160 * Math.sin(TAU * 3 * t)) * env(t, 0.35, 0.7, 1.7))); })();
  const drop = (() => { let ph = 0; return norm(make(0.6, (t) => { ph += (TAU * 520 * Math.exp(-t * 3.2)) / SR; return Math.sin(ph) * env(t, 0.01, 0.3, 0.6); })); })();   // the tune slides down with the wind
  put(flop, DROP - 0.02, 0.5); put(thunk, POLE, 0.8); [0, 2, 4, 5, 7, 9, 11, 12].forEach((n, k) => put(click(n), ribAt(k), 0.5, k % 2 ? 0.4 : -0.4)); put(pop, OPEN, 0.8); put(flop, OPEN - 0.03, 0.4);
  put(click(-5), HANDLE, 0.7); put(thunk, HANDLE, 0.45); put(wind, GUST - 0.4, 0.75); put(drop, GUST, 0.4); put(pop, GUST + 0.18, 0.6); put(flop, GUST + 0.18, 0.6); put(tone(84, 0.35, 1), LAUNCH, 0.14, 0.6); put(flop, CATCH - 0.03, 0.55); put(pop, CATCH, 0.3);
  // rain: single beads on toy plastic, on the 1/8 grid, no hum under it
  const n = noiseOf(31), h = hp1(1800); const bead = (k) => norm(make(0.05, (t) => (h(n()) * 0.4 + Math.sin(TAU * (1500 + 170 * (k % 7)) * t)) * Math.exp(-t / 0.007)));
  for (let k = 0; k * 0.125 < TOTAL; k++) put(bead(k), k * 0.125, 0.07 + 0.05 * ((k * 7) % 5) / 5, Math.sin(k * 2.4) * 0.8);
  return long;
}
/** folds the tails over the loop point, soft limit, writes the file */
function audio() {
  const len = TOTAL * SR, ch = (id === "C" ? toy() : filmAudio()).map((b) => { const o = b.slice(0, len); for (let i = len; i < b.length; i++) o[i - len] += b[i]; for (let i = 0; i < len; i++) o[i] = Math.tanh(o[i] * (id === "A" ? 0.7 : 0.88)); return o; });
  writeWav(`${OUT}/music.wav`, ch, SR);
}

if (mode === "audio") audio();
else {
  const chromiumOptions = { gl: "angle" }, serveUrl = await bundle({ entryPoint: path.resolve("src/rakit/entry.tsx"), publicDir: path.resolve("public") }), composition = await selectComposition({ serveUrl, id, chromiumOptions, logLevel: "error" });
  if (mode === "sheet") {
    const ts = args.length ? args.map(Number) : [0, 1.2, 1.6, 2, 2.6, 3.5, 4.4, 5, 6.2, 7, 8.5, 10.1, 10.3, 10.8, 11.2, 11.6]; let next = 0;
    fs.rmSync(`${OUT}/s`, { recursive: true, force: true }); fs.mkdirSync(`${OUT}/s`);
    await Promise.all([0, 1, 2, 3].map(async () => { while (next < ts.length) { const i = next++; await renderStill({ composition, serveUrl, onBrowserLog: (l) => l.type === "error" && console.log(l.text.slice(0, 900)), output: `${OUT}/s/${i}.png`, frame: Math.min(TOTAL * FPS - 1, Math.round(ts[i] * FPS)), scale: ts.length > 6 ? 0.36 : 0.6, chromiumOptions, logLevel: "error" }); } }));
    const cols = Math.min(ts.length, ts.length > 6 ? 6 : 3); ff(["-framerate", "1", "-start_number", "0", "-i", `${OUT}/s/%d.png`, "-vf", `tile=${cols}x${Math.ceil(ts.length / cols)}`, "-frames:v", "1", `${OUT}/sheet.png`]); console.log(`${OUT}/sheet.png`);
  } else {
    audio(); await renderMedia({ composition, serveUrl, codec: "h264", crf: 17, outputLocation: `${OUT}/silent.mp4`, chromiumOptions, concurrency: 6, logLevel: "error" });
    ff(["-i", `${OUT}/silent.mp4`, "-i", `${OUT}/music.wav`, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", `${OUT}/payung-${id}.mp4`]); console.log(`${OUT}/payung-${id}.mp4`);
  }
  fs.rmSync(serveUrl, { recursive: true, force: true });
}
