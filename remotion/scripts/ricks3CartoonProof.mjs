// B87 proof sheet (stills only, needs ffmpeg): out/ricks3/cartoon-b87.png. Rows: a video of the v1 look (pinned, unchanged), the same moments in the B87 look
// (needs a scratch copy videos/<proofSlug> whose world uses the flat helpers; skipped when it is missing), the kit bengkel set and the kit camera demo in the default look.
// Usage: node scripts/ricks3CartoonProof.mjs [slug] [proofSlug]
import { bundle } from "@remotion/bundler"; import { renderStill, selectComposition } from "@remotion/renderer"; import path from "node:path"; import fs from "node:fs"; import { spawnSync } from "node:child_process";
const slug = process.argv[2] ?? "penjual-es-balok-yang-mengubur", proof = process.argv[3] ?? "b87-proof-es", OUT = "out/ricks3/cartoon", MOM = [1, 8, 16, 37];
fs.mkdirSync(OUT, { recursive: true }); fs.copyFileSync("C:/Windows/Fonts/arialbd.ttf", `${OUT}/f.ttf`);   // a colon-free font path for drawtext
const chromiumOptions = { gl: "angle" }, story = (s) => JSON.parse(fs.readFileSync(`videos/${s}/story.json`, "utf8")), rows = [];
const shoot = async (serveUrl, id, inputProps, name, frames) => { const comp = await selectComposition({ serveUrl, id, inputProps, chromiumOptions, logLevel: "error" }), files = [];
  for (const f of frames) { const o = `${OUT}/${name}-${f}.png`; await renderStill({ composition: comp, serveUrl, output: o, frame: f, inputProps, chromiumOptions, imageFormat: "png", logLevel: "error" }); files.push(o); } rows.push([name, files]); };
const main = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
await shoot(main, `video-${slug}`, { story: story(slug) }, "v1 (pinned)", MOM.map((t) => t * 30));
if (fs.existsSync(`videos/${proof}`)) await shoot(main, `video-${proof}`, { story: story(proof) }, "B87", MOM.map((t) => t * 30));
const kit = await bundle({ entryPoint: path.resolve("src/ricks3/entry.tsx"), publicDir: path.resolve("public") });
await shoot(kit, "RicksMotion", {}, "bengkel", [30, 90, 150, 210]); await shoot(kit, "RicksCamDemo", {}, "cam demo", [45, 120, 200, 290]);
const rowFiles = rows.map(([n, fs_], k) => { const o = `${OUT}/prow${k}.png`, a = ["-y", "-v", "error"]; fs_.forEach((f) => a.push("-i", f));
  a.push("-filter_complex", fs_.map((_, i) => `[${i}]scale=360:-1[v${i}]`).join(";") + ";" + fs_.map((_, i) => `[v${i}]`).join("") + `hstack=${fs_.length},drawtext=fontfile=out/ricks3/cartoon/f.ttf:text='${n}':x=8:y=8:fontsize=34:fontcolor=white:box=1:boxcolor=black@0.7:boxborderw=6`, "-frames:v", "1", o);
  const r = spawnSync("ffmpeg", a, { encoding: "utf8" }); if (r.status) console.log(r.stderr); return o; });
const r = spawnSync("ffmpeg", ["-y", "-v", "error", ...rowFiles.flatMap((f) => ["-i", f]), "-filter_complex", `vstack=${rowFiles.length}`, "-frames:v", "1", "out/ricks3/cartoon-b87.png"], { encoding: "utf8" });
console.log(r.status === 0 ? "out/ricks3/cartoon-b87.png" : r.stderr);
