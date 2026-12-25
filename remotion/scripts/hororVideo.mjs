// The 10 s POV horror loop: node scripts/hororVideo.mjs <ps1|bodycam> [sheet|audio|video] writes out/horor/<id>/ (sheet: 15 moments, audio: suara.wav, video: silent render + sound).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { suara } from "./hororSuara.mjs";
import { SAID } from "../src/horor/gerak.ts";

const [id, mode = "video"] = process.argv.slice(2), OUT = `out/horor/${id}`, chromiumOptions = { gl: "angle" }; if (!["ps1", "bodycam"].includes(id)) throw new Error("ps1 or bodycam"); fs.mkdirSync(OUT, { recursive: true });
const ff = (...a) => execFileSync("ffmpeg", ["-v", "error", "-y", ...a], { stdio: "inherit" });
if (mode !== "sheet") { fs.writeFileSync(`${OUT}/mentah.wav`, suara(id)); const lines = SAID.map(({ cut: [a, b], at, db }, i) => `[1:a]atrim=${a}:${b},asetpts=PTS-STARTPTS,aresample=48000,afade=t=in:d=0.012,afade=t=out:st=${(b - a - 0.05).toFixed(3)}:d=0.05,volume=${db}dB,adelay=${Math.round(at * 1000)}[l${i}]`).join(";"); // the lines close to the ear, the corridor steps back under them
  ff("-i", `${OUT}/mentah.wav`, "-i", "docs/horor/ucapan.wav", "-filter_complex", `${lines};${SAID.map((_, i) => `[l${i}]`).join("")}amix=${SAID.length}:normalize=0:duration=longest,highpass=f=90,acompressor=threshold=-26dB:ratio=3:attack=4:release=90:makeup=3.7,apad=whole_dur=10,atrim=0:10,asplit[v][key];[0:a]loudnorm=I=-15:TP=-1.5:LRA=14,aresample=48000[bed];[bed][key]sidechaincompress=threshold=0.03:ratio=3:attack=12:release=220[low];[v]aecho=1:0.7:38|61:0.1|0.07,pan=stereo|c0=c0|c1=c0[near];[low][near]amix=2:normalize=0:duration=first,alimiter=limit=0.84:level=0`, "-ar", "48000", `${OUT}/suara.wav`); fs.rmSync(`${OUT}/mentah.wav`); }
if (mode !== "audio") {
  const serveUrl = await bundle({ entryPoint: path.resolve("src/horor/entry.tsx"), publicDir: path.resolve("public") }), puppeteerInstance = await openBrowser("chrome", { chromiumOptions }), composition = await selectComposition({ serveUrl, id, puppeteerInstance }), log = (l) => l.type === "error" && !l.text.includes("THREE.") && console.log(id, l.text.slice(0, 600));
  if (mode === "sheet") { const at = (process.argv[4] ?? "0,20,40,58,72,100,134,150,172,196,214,226,240,256,276").split(",").map(Number); for (const [i, frame] of at.entries()) await renderStill({ composition, serveUrl, frame, puppeteerInstance, scale: 0.4, output: `${OUT}/s${String(i).padStart(2, "0")}.png`, onBrowserLog: log }); ff("-i", `${OUT}/s%02d.png`, "-vf", "scale=360:-1,tile=5x3:padding=6", `${OUT}/lembar.png`); at.forEach((_, i) => fs.rmSync(`${OUT}/s${String(i).padStart(2, "0")}.png`)); }
  else { await renderMedia({ composition, serveUrl, codec: "h264", crf: 23, imageFormat: "jpeg", jpegQuality: 95, concurrency: 3, chromiumOptions, outputLocation: `${OUT}/bisu.mp4`, onBrowserLog: log }); ff("-i", `${OUT}/bisu.mp4`, "-i", `${OUT}/suara.wav`, "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", "10", "-movflags", "+faststart", `${OUT}/horor-${id}.mp4`); fs.rmSync(`${OUT}/bisu.mp4`); }
  await puppeteerInstance.close({ silent: true }).catch(() => {}); fs.rmSync(serveUrl, { recursive: true, force: true });
}
console.log(id, mode, "ok"); process.exit(0);
