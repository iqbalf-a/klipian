// One still per POV horror look: node scripts/hororGaya.mjs [1 2 3 4] writes out/horor/<id>.png (1 PS1 + VHS, 2 bodycam, 3 ink, 4 clay).
import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const ids = process.argv.slice(2).length ? process.argv.slice(2) : [..."1234"], OUT = "out/horor", chromiumOptions = { gl: "angle" }; fs.mkdirSync(OUT, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/horor/entry.tsx"), publicDir: path.resolve("public") }), todo = [...ids];
await Promise.all([0, 1].map(async () => { for (let id; (id = todo.shift()); ) { try { const composition = await selectComposition({ serveUrl, id, chromiumOptions, logLevel: "error" }); await renderStill({ composition, serveUrl, output: `${OUT}/${id}.png`, chromiumOptions, logLevel: "error", onBrowserLog: (l) => l.type === "error" && console.log(id, l.text.slice(0, 700)) }); console.log(id, "ok"); } catch (e) { console.log(id, "GAGAL", String(e).slice(0, 600)); process.exitCode = 1; } } }));
fs.rmSync(serveUrl, { recursive: true, force: true });
