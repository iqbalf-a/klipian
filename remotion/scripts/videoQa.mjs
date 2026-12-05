// node scripts/videoQa.mjs <video.mp4> [--breath 1.5]
// The machine checks of a finished video (B71, from lemo-opuscar's review loop): blank frames, frozen stretches, loudness and true peak.
//   fog     a frame whose upper half is the ricks3 fog colour: the world did not draw (B110, a NaN from a zero-area triangle spread by the post passes).
//   black   ffmpeg blackdetect: any black stretch of 0.1 s or more is a FLAG (a blank frame in a transition, B58).
//   freeze  ffmpeg freezedetect: a stretch where nothing in the picture changes for `--breath` seconds (default 1.5) or more. DESIGN.md section 10 item 3 asks for
//           movement in every second; ONE stretch is the deliberate breath before the signature moment (B71) and passes, a second one is a FLAG.
//   sound   integrated loudness (target about -14 LUFS, ricks) and true peak (-1 dBTP at most after the AAC encode).
// Exit code 1 when anything is FLAGged. It never changes the video.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

const args = process.argv.slice(2), file = args.find((a) => !a.startsWith("--") && args[args.indexOf(a) - 1] !== "--breath");
const breath = Number(args[args.indexOf("--breath") + 1]) || 1.5;
if (!file || !existsSync(file)) { console.error("usage: node scripts/videoQa.mjs <video.mp4> [--breath 1.5]"); process.exit(2); }
const ff = (a) => { const r = spawnSync("ffmpeg", ["-hide_banner", "-nostats", ...a], { encoding: "utf8", maxBuffer: 1 << 26 }); if (r.error) { console.error("ffmpeg is not installed"); process.exit(2); } return r.stderr; };

const out = [], add = (level, what) => out.push({ level, what });

const blackLog = ff(["-i", file, "-vf", "blackdetect=d=0.1:pix_th=0.05", "-an", "-f", "null", "-"]);
const black = [...blackLog.matchAll(/black_start:([\d.]+).*?black_duration:([\d.]+)/g)].map((m) => ({ t: +m[1], d: +m[2] }));
add(black.length ? "FLAG" : "PASS", black.length ? `black: ${black.map((b) => `${b.t.toFixed(2)} s for ${b.d.toFixed(2)} s`).join("; ")}` : "black: no blank frame of 0.1 s or more");

// B110: a frame whose upper half is the ricks3 fog colour (#d4ebfb, src/ricks3/Scene.tsx) lost its world (a NaN pixel spread by the post passes): FLAG every such frame
const W = 54, H = 96, raw = spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-i", file, "-vf", `fps=10,scale=${W}:${H}`, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], { maxBuffer: 1 << 30 }).stdout ?? Buffer.alloc(0);
const fogT = [];
for (let f = 0, n = W * H * 3; (f + 1) * n <= raw.length; f++) {
  let hit = 0, all = 0;
  for (let i = f * n; i < f * n + n / 2; i += 3, all++) if (Math.abs(raw[i] - 212) < 14 && Math.abs(raw[i + 1] - 235) < 14 && Math.abs(raw[i + 2] - 251) < 10) hit++;
  if (hit / all > 0.6) fogT.push(f / 10);
}
add(fogT.length ? "FLAG" : "PASS", fogT.length ? `fog: the world is gone (the frame is the fog colour) at ${fogT.map((t) => t.toFixed(1)).join(", ")} s (B110: a zero-area triangle or another NaN)` : "fog: no frame washed to the fog colour");

const frozenLog = ff(["-i", file, "-vf", `freezedetect=n=-50dB:d=${breath}`, "-an", "-f", "null", "-"]);
const starts = [...frozenLog.matchAll(/freeze_start:\s*([\d.]+)/g)].map((m) => +m[1]), durs = [...frozenLog.matchAll(/freeze_duration:\s*([\d.]+)/g)].map((m) => +m[1]);
const freezes = starts.map((t, i) => ({ t, d: durs[i] ?? NaN }));
add(freezes.length <= 1 ? "PASS" : "FLAG", `freeze: ${freezes.length ? freezes.map((f) => `${f.t.toFixed(2)} s${Number.isFinite(f.d) ? ` for ${f.d.toFixed(2)} s` : " to the end"}`).join("; ") : `no still stretch of ${breath} s or more`}${freezes.length === 1 ? " (one deliberate breath is allowed)" : freezes.length > 1 ? ": one breath is allowed, the others are still screens (section 10 item 3)" : ""}`);

const ebu = ff(["-i", file, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"]);
const sum = ebu.slice(ebu.lastIndexOf("Summary:"));
const lufs = Number(/\bI:\s+(-?[\d.]+)\s+LUFS/.exec(sum)?.[1]), peak = Number(/Peak:\s+(-?[\d.]+)\s+dBFS/.exec(sum)?.[1]);
if (!Number.isFinite(lufs)) add("INFO", "sound: no audio track or too quiet to measure");
else {
  add(Math.abs(lufs + 14) <= 1 ? "PASS" : "FLAG", `sound: ${lufs.toFixed(1)} LUFS (target about -14, within 1)`);
  add(!Number.isFinite(peak) || peak <= -1 ? "PASS" : "FLAG", `sound: true peak ${Number.isFinite(peak) ? peak.toFixed(1) + " dBTP" : "not measured"} (at most -1 after the encode)`);
}

for (const r of out) console.log(`${r.level.padEnd(5)} ${r.what}`);
process.exit(out.some((r) => r.level === "FLAG") ? 1 : 0);
