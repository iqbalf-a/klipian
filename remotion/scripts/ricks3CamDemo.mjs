// B86 demo: renders one still per shot of src/ricks3/CamDemo.tsx (shot middles) and tiles them into out/ricks3/camera-demo.png (needs ffmpeg).
// Usage: node scripts/ricks3CamDemo.mjs
import { bundle } from "@remotion/bundler"; import { renderStill, selectComposition } from "@remotion/renderer"; import path from "node:path"; import fs from "node:fs"; import { spawnSync } from "node:child_process";
const OUT = "out/ricks3/camdemo"; fs.mkdirSync(OUT, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/ricks3/entry.tsx"), publicDir: path.resolve("public") }), chromiumOptions = { gl: "angle" };
const comp = await selectComposition({ serveUrl, id: "RicksCamDemo", chromiumOptions, logLevel: "error" });
const froms = [0, 1.4, 2.8, 4.2, 5.6, 7.0, 8.4, 9.8, 11.2];
for (let i = 0; i < froms.length; i++) await renderStill({ composition: comp, serveUrl, output: `${OUT}/s${i}.png`, frame: Math.round((froms[i] + 1.1) * 30), chromiumOptions, imageFormat: "png", logLevel: "error" });
const r = spawnSync("ffmpeg", ["-y", "-v", "error", "-framerate", "1", "-i", `${OUT}/s%d.png`, "-vf", "scale=360:-1,tile=9x1", "-frames:v", "1", "out/ricks3/camera-demo.png"], { encoding: "utf8" });
console.log(r.status === 0 ? "out/ricks3/camera-demo.png" : r.stderr);
