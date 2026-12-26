// node scripts/instant.mjs <video-folder> <voice audio> [--gl swangle] [--preview]      -> out/<slug>.mp4
// The instant skill's last step, outside klipian (an AI's own sandbox): the video folder the AI built and the person's voice become the finished MP4,
// with no klipian app. The folder is copied into videos/<slug>/, the voice converted to 48 kHz mono with Remotion's own ffmpeg, the sounds made by
// sfx/synth.mjs when they are not there yet, and the video rendered by render.mjs (the approved mix, B15). Looks ricks, blocky, horor and mini then go to about -14 LUFS (B46, B146)
// as scripts/ricksRender.mjs does, when a full ffmpeg is on the PATH (Remotion's ffmpeg has no ebur128).
import path from "node:path";
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { RenderInternals } from "@remotion/renderer";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const flag = (name) => { const i = args.indexOf(name); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
const gl = flag("--gl");
const preview = args.includes("--preview") ? (args.splice(args.indexOf("--preview"), 1), true) : false;
const [srcArg, voiceArg] = args;
const own = srcArg && /"look":\s*"horor"/.test(readFileSync(path.join(path.resolve(srcArg), "story.json"), "utf8"));      // a horror video carries its voices in its folder (B201)
if (!srcArg || (!voiceArg && !own)) { console.error("usage: node scripts/instant.mjs <video-folder> <voice audio> [--gl swangle] [--preview]"); process.exit(1); }
const src = path.resolve(srcArg), voiceIn = own ? null : path.resolve(voiceArg), slug = path.basename(src);
if (!/^[a-z0-9][a-z0-9-]{1,38}$/.test(slug)) { console.error(`the folder name "${slug}" is not a slug (a-z, 0-9, -, 2 to 39 characters)`); process.exit(1); }
for (const f of ["index.tsx", "story.json"]) if (!existsSync(path.join(src, f))) { console.error(`${src} has no ${f}`); process.exit(1); }
if (voiceIn && !existsSync(voiceIn)) { console.error(`no voice file ${voiceIn}`); process.exit(1); }

const run = (cmd, a, opts = {}) => { const r = spawnSync(cmd, a, { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 26, ...opts }); if (r.status !== 0) { console.error(`${path.basename(cmd)} failed: ${String(r.stderr || r.stdout || r.error || "").slice(-800)}`); process.exit(1); } return r; };

const dest = path.join(ROOT, "videos", slug);
if (path.resolve(dest) !== src) cpSync(src, dest, { recursive: true });
const wavDir = path.join(ROOT, "sfx", "wav");
if (!existsSync(wavDir) || readdirSync(wavDir).length === 0) { console.log("making the sound effects (sfx/synth.mjs)..."); run(process.execPath, ["sfx/synth.mjs"]); }

const out = path.join(ROOT, "out");
mkdirSync(out, { recursive: true });
const ffmpeg = RenderInternals.getExecutablePath({ type: "ffmpeg", indent: false, logLevel: "error", binariesDirectory: null });
const voice = path.join(out, `${slug}.voice.wav`);
if (voiceIn) run(ffmpeg, ["-y", "-v", "error", "-i", voiceIn, "-vn", "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", voice]);

const job = { mode: "video", story: `videos/${slug}/story.json`, out: `${slug}.mp4`, composition: `video-${slug}`, ...(voiceIn ? { voice } : {}), ...(gl ? { gl } : {}), ...(preview ? { preview: true } : {}) };
const jobFile = path.join(out, `${slug}.job.json`);
writeFileSync(jobFile, JSON.stringify(job, null, 2));
console.log(`rendering video-${slug} (this takes minutes)...`);
const r = spawnSync(process.execPath, ["render.mjs", jobFile], { cwd: ROOT, stdio: ["ignore", "pipe", "inherit"], encoding: "utf8", maxBuffer: 1 << 28 });
const lines = String(r.stdout || "").split("\n").filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
const err = lines.find((l) => l.type === "error"), done = lines.find((l) => l.type === "done");
if (r.status !== 0 || !done) { console.error(`render failed: ${err?.message ?? `exit ${r.status}`}`); process.exit(1); }

const mp4 = done.out;
if (["ricks", "blocky", "horor", "mini"].includes(JSON.parse(readFileSync(path.join(dest, "story.json"), "utf8")).look)) {      // both are levelled to Shorts loudness (B46, B146)
  const sys = spawnSync("ffmpeg", ["-version"], { encoding: "utf8" });
  if (sys.status === 0) {
    const { toShortsLoudness } = await import("./ricksRender.mjs");
    const tmp = mp4.replace(/\.mp4$/, ".loud.mp4");
    const l = toShortsLoudness(mp4, tmp);
    renameSync(tmp, mp4);
    console.log(`loudness ${l.before} -> ${l.after} LUFS`);
  } else console.log("NOT CHECKED: no ffmpeg on the PATH, so the ricks/blocky/horor/mini loudness step (-14 LUFS, B46, B146) was skipped");    // shortcut: Remotion's ffmpeg has no ebur128; a JS loudness meter would remove this gap
}
console.log(`MP4: ${mp4}`);
