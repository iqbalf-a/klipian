// One still per look for the style list: node scripts/rakitGaya.mjs [A B C D ...] writes out/rakit/gaya/<id>.png. The films are taken at the same moment, the finished umbrella: A and C at 9 s, B, G, H and J at 14 s.
import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const ids = process.argv.slice(2).length ? process.argv.slice(2) : [..."ABCDEFGHIJ"], OUT = "out/rakit/gaya", chromiumOptions = { gl: "angle" }; fs.mkdirSync(OUT, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/rakit/entry.tsx"), publicDir: path.resolve("public") }), todo = [...ids];
await Promise.all([0, 1, 2].map(async () => { for (let id; (id = todo.shift()); ) { try { const composition = await selectComposition({ serveUrl, id, chromiumOptions, logLevel: "error" }); await renderStill({ composition, serveUrl, frame: Math.min("BGHJ".includes(id) ? 420 : 270, composition.durationInFrames - 1), output: `${OUT}/${id}.png`, chromiumOptions, logLevel: "error", onBrowserLog: (l) => l.type === "error" && console.log(id, l.text.slice(0, 600)) }); console.log(id, "ok"); } catch (e) { console.log(id, "GAGAL", String(e).slice(0, 500)); process.exitCode = 1; } } }));
fs.rmSync(serveUrl, { recursive: true, force: true });
