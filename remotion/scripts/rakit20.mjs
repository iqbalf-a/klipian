// The 20 s samples B, G, H, J and P (the click pen in look G), (src/rakit/clock20.ts): node scripts/rakit20.mjs <B|G|H|J|P|O> sheet [from to every] | audio | video. Writes into out/rakit/<id>/.
import { bundle } from "@remotion/bundler"; import { renderMedia, selectComposition } from "@remotion/renderer";
import path from "node:path"; import fs from "node:fs"; import { spawnSync } from "node:child_process";
import { FPS, TOTAL as TOTAL20 } from "../src/rakit/clock20.ts";   // sample O (the kinds of builder) has 12 x 3 s and no sound

const [id = "B", mode = "sheet", ...args] = process.argv.slice(2), TOTAL = id === "O" ? 36 : TOTAL20, OUT = `out/rakit/${id}`; fs.mkdirSync(OUT, { recursive: true });
const ff = (a) => { const r = spawnSync("ffmpeg", ["-y", "-v", "error", ...a], { encoding: "utf8" }); if (r.status !== 0) throw new Error(r.stderr); };
if (mode !== "sheet" && id !== "O") { const { audio } = await import("./rakitAudio20.mjs"); audio(id, `${OUT}/music20.wav`); }
if (mode !== "audio") {
  const chromiumOptions = { gl: "angle" }, serveUrl = await bundle({ entryPoint: path.resolve("src/rakit/entry.tsx"), publicDir: path.resolve("public") }), composition = await selectComposition({ serveUrl, id, chromiumOptions, logLevel: "error" });
  if (mode === "sheet") {   // one row of pages keeps its scene, so 40 pictures cost little more than 3
    const [from = 0, to = TOTAL, every = 0.5] = args.map(Number), nth = Math.round(every * FPS), a = Math.round(from * FPS), b = Math.min(TOTAL * FPS - 1, Math.round(to * FPS)), n = Math.floor((b - a) / nth) + 1, cols = Math.min(n, 10), big = n <= 10;
    await renderMedia({ composition, serveUrl, codec: "h264", crf: 12, everyNthFrame: nth, frameRange: [a, b], scale: big ? 0.4 : 0.2, muted: true, outputLocation: `${OUT}/s20.mp4`, chromiumOptions, concurrency: 3, logLevel: "error", onBrowserLog: (l) => l.type === "error" && console.log(l.text.slice(0, 600)) });
    ff(["-i", `${OUT}/s20.mp4`, "-vf", `tile=${big ? 5 : cols}x${Math.ceil(n / (big ? 5 : cols))}`, "-frames:v", "1", `${OUT}/sheet20.png`]); console.log(`${OUT}/sheet20.png`);
  } else {
    await renderMedia({ composition, serveUrl, codec: "h264", crf: 17, outputLocation: `${OUT}/silent20.mp4`, chromiumOptions, concurrency: 5, logLevel: "error" });
    if (id === "O") fs.copyFileSync(`${OUT}/silent20.mp4`, `${OUT}/karakter.mp4`); else ff(["-i", `${OUT}/silent20.mp4`, "-i", `${OUT}/music20.wav`, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", `${OUT}/${id === "P" ? "pulpen-G" : `payung-${id}`}-20.mp4`]); console.log(OUT, "done");
  }
  fs.rmSync(serveUrl, { recursive: true, force: true });
}
