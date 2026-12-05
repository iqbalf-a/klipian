// B114 + B115 demo: renders frames of src/ricks3/HyperDemo.tsx (before, on and after the pan clang; the crouch, the launch, the flight, the twinkle) and tiles
// them into out/ricks3/hyper-demo.png (needs ffmpeg). Usage: node scripts/ricks3HyperDemo.mjs
import { bundle } from "@remotion/bundler"; import { renderStill, selectComposition } from "@remotion/renderer"; import path from "node:path"; import fs from "node:fs"; import { spawnSync } from "node:child_process";
const OUT = "out/ricks3/hyperdemo"; fs.mkdirSync(OUT, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/ricks3/entry.tsx"), publicDir: path.resolve("public") }), chromiumOptions = { gl: "angle" };
const comp = await selectComposition({ serveUrl, id: "RicksHyperDemo", chromiumOptions, logLevel: "error" });
const frames = [12, 16, 37, 39, 40, 41, 44, 48, 54, 71];   // quiet, the clang, the crouch, the impact frames (inverted, stark, flash), the burst and dust, the flight, the twinkle
for (let i = 0; i < frames.length; i++) await renderStill({ composition: comp, serveUrl, output: `${OUT}/s${i}.png`, frame: frames[i], chromiumOptions, imageFormat: "png", logLevel: "error" });
const r = spawnSync("ffmpeg", ["-y", "-v", "error", "-framerate", "1", "-i", `${OUT}/s%d.png`, "-vf", "scale=360:-1,tile=5x2", "-frames:v", "1", "out/ricks3/hyper-demo.png"], { encoding: "utf8" });
console.log(r.status === 0 ? "out/ricks3/hyper-demo.png" : r.stderr);
