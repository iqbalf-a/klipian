// Measures our drawn body in % of the head width W (same quantities as refBody.mjs): torso outer width/height, leg width, head share. Usage: node scripts/ricks3Measure.mjs
import { openBrowser } from "@remotion/renderer"; import { stripTypeScriptTypes } from "node:module"; import fs from "node:fs";
const src = stripTypeScriptTypes(fs.readFileSync("src/ricks3/draw.ts", "utf8")).replace(/^export /gm, "");
const browser = await openBrowser("chrome"), page = await browser.newPage({ context: null, logLevel: "error", indent: false, pageIndex: 0, onBrowserLog: null, onLog: () => {} });
const r = await page.evaluate(`${src}
(() => { const W = 200, out = {}; for (const build of ["slim", "normal", "round"]) { const cv = document.createElement("canvas"); cv.width = 800; cv.height = 1000; const c = cv.getContext("2d"); c.fillStyle = "#fff"; c.fillRect(0, 0, 800, 1000);
  const p = { skin: "#fff", hair: "bald", hairColor: "#000", shirt: "#e00", shirt2: "#a00", garment: "dress", pants: "#000", shoe: "#00f", build }; const z = { lArm: [0, 0, 0, 0], rArm: [0, 0, 0, 0], legs: "stand" };
  drawBody(c, 400, 150, W, p, z, { x: -1, y: 0 }); const d = c.getImageData(0, 0, 800, 1000).data; const px = (x, y) => { const i = (y * 800 + x) * 4; return d[i] > 150 && d[i + 1] < 90 && d[i + 2] < 90; }; // the shirt colour
  const dark = (x, y) => { const i = (y * 800 + x) * 4; return d[i] < 60 && d[i + 1] < 60 && d[i + 2] < 60; };
  let ty0 = 1e9, ty1 = 0, tw = 0; for (let y = 0; y < 1000; y++) { let a = 800, b = 0; for (let x = 0; x < 800; x++) if (px(x, y)) { if (x < a) a = x; if (x > b) b = x; } if (b > a) { ty0 = Math.min(ty0, y); ty1 = Math.max(ty1, y); tw = Math.max(tw, b - a); } }
  const ly = Math.round(150 + 0.42 * W + 0.95 * W + 0.5 * W); let run = 0, best = 0; for (let x = 400; x < 800; x++) { if (dark(x, ly)) { run++; best = Math.max(best, run); } else run = 0; }
  const outline = 0.03 * W, torsoW = tw + outline, torsoH = ty1 - ty0 + outline, headH = 0.95 * W + 0.03 * W * 1.15, footBottom = (ty1 + 0.1 * W + 1.2 * W + 0.065 * W) - (150 - 0.49 * W);
  out[build] = { torsoW: Math.round((torsoW / W) * 100), torsoH: Math.round((torsoH / W) * 100), leg: +((best / W) * 100).toFixed(1), headShare: Math.round((headH / footBottom) * 100) }; } return JSON.stringify(out); })()`);
console.log(r); await browser.close({ silent: true });
