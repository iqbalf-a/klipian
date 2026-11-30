// Renders the ricks3 set: stills a (medium group), b (wide), c (close-up), the 2 s clip d (timed) and its 8-frame strip. Usage: node scripts/ricks3Set.mjs [a|b|c|d ...]
import { bundle } from "@remotion/bundler"; import { renderMedia, renderStill, selectComposition } from "@remotion/renderer"; import path from "node:path"; import fs from "node:fs";
const OUT = "out/ricks3/set"; fs.mkdirSync(OUT, { recursive: true });
const want = process.argv.slice(2).length ? process.argv.slice(2) : ["a", "b", "c", "d"];
const t0 = Date.now();
const serveUrl = await bundle({ entryPoint: path.resolve("src/ricks3/entry.tsx"), publicDir: path.resolve("public") });
console.log("bundle ms", Date.now() - t0);
const chromiumOptions = { gl: "angle" };
for (const s of want.filter((x) => x !== "d")) { const inputProps = { shot: s, t: 0 }, comp = await selectComposition({ serveUrl, id: "RicksSet", inputProps, chromiumOptions, logLevel: "error" }); const t = Date.now();
  await renderStill({ composition: comp, serveUrl, output: `${OUT}/${s}.png`, inputProps, chromiumOptions, imageFormat: "png", logLevel: "error" }); console.log("still", s, Date.now() - t, "ms"); }
if (want.includes("d")) {
  const inputProps = { shot: "d" }, comp = await selectComposition({ serveUrl, id: "RicksSetClip", inputProps, chromiumOptions, logLevel: "error" }); let t = Date.now();
  await renderMedia({ composition: comp, serveUrl, codec: "h264", outputLocation: `${OUT}/d.mp4`, inputProps, chromiumOptions, logLevel: "error", concurrency: 1 });
  const ms = Date.now() - t; console.log("clip d: 60 frames", ms, "ms =", Math.round(ms / 60), "ms per frame (sequence, concurrency 1)");
  for (let k = 0; k < 8; k++) { const f = Math.round((k * 59) / 7); await renderStill({ composition: comp, serveUrl, output: `${OUT}/d${k}.png`, frame: f, inputProps, chromiumOptions, imageFormat: "png", logLevel: "error" }); }
  console.log("strip frames done");
}
