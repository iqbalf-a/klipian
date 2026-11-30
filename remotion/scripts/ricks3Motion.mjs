// Renders the 8 s motion test (out/ricks3/motion-test.mp4, timed, one frame at a time) or, with frame numbers as arguments, only those stills (out/ricks3/motion/f<frame>.png).
// Usage: node scripts/ricks3Motion.mjs [frame ...]
import { bundle } from "@remotion/bundler"; import { renderMedia, renderStill, selectComposition } from "@remotion/renderer"; import path from "node:path"; import fs from "node:fs";
fs.mkdirSync("out/ricks3/motion", { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/ricks3/entry.tsx"), publicDir: path.resolve("public") }), chromiumOptions = { gl: "angle" };
const comp = await selectComposition({ serveUrl, id: "RicksMotion", chromiumOptions, logLevel: "error" }), frames = process.argv.slice(2).map(Number);
if (frames.length) for (const f of frames) { await renderStill({ composition: comp, serveUrl, output: `out/ricks3/motion/f${String(f).padStart(3, "0")}.png`, frame: f, chromiumOptions, imageFormat: "png", logLevel: "error" }); }
else { const t = Date.now(); await renderMedia({ composition: comp, serveUrl, codec: "h264", outputLocation: "out/ricks3/motion-test.mp4", chromiumOptions, logLevel: "error", concurrency: 1 }); const ms = Date.now() - t; console.log(`motion-test: ${comp.durationInFrames} frames, ${ms} ms = ${Math.round(ms / comp.durationInFrames)} ms per frame (sequence, concurrency 1)`); }
