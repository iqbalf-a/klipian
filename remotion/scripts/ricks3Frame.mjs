// Measures the framing of the ricks3 set on RENDERED PIXELS: every person is rendered alone (world hidden, flat background), then the head width is read on the row of the head
// centre and the full height from the bbox. Targets: close-up head 30-47 % of the frame width, medium group each head 20-33 %, wide people 15-35 % of the frame height.
// Usage: node scripts/ricks3Frame.mjs
import { bundle } from "@remotion/bundler"; import { renderStill, selectComposition, openBrowser } from "@remotion/renderer"; import path from "node:path"; import fs from "node:fs";
const OUT = "out/ricks3/frame"; fs.mkdirSync(OUT, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/ricks3/entry.tsx"), publicDir: path.resolve("public") }), chromiumOptions = { gl: "angle" };
// [shot, number of people, ranges] ; the head centre is 1.27 m above the soles (head width 0.5 m) and is found on the image as the widest row of the top 22 % of the silhouette
const shots = { a: { n: 3, what: "medium group, head width", lo: 20, hi: 33, key: "w" }, b: { n: 3, what: "wide, person height", lo: 15, hi: 35, key: "h" }, c: { n: 1, what: "close-up, head width", lo: 30, hi: 47, key: "w" } };
const browser = await openBrowser("chrome"), page = await browser.newPage({ context: null, logLevel: "error", indent: false, pageIndex: 0, onBrowserLog: null, onLog: () => {} });
await page.evaluate(`window.__m = async (url) => { const img = new Image(); img.src = url; await img.decode(); const cv = document.createElement("canvas"); cv.width = img.width; cv.height = img.height; const c = cv.getContext("2d"); c.drawImage(img, 0, 0); const d = c.getImageData(0, 0, cv.width, cv.height).data, W = cv.width, H = cv.height;
  const bg = [d[0], d[1], d[2]], on = (x, y) => { const i = (y * W + x) * 4; return Math.abs(d[i] - bg[0]) + Math.abs(d[i + 1] - bg[1]) + Math.abs(d[i + 2] - bg[2]) > 40; };
  let y0 = H, y1 = -1; for (let y = 0; y < H; y++) for (let x = 0; x < W; x += 2) if (on(x, y)) { if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (y1 < 0) return null; const rows = []; for (let y = y0; y <= y1; y++) { let a = -1, b = -1; for (let x = 0; x < W; x++) if (on(x, y)) { if (a < 0) a = x; b = x; } rows.push(a < 0 ? 0 : b - a + 1); }
  const top = Math.round(rows.length * 0.22); let best = 0; for (let i = Math.round(rows.length * 0.04); i < top; i++) best = Math.max(best, rows[i]);
  return { y0, y1, headW: best, bg }; }`);
const report = [];
for (const [id, spec] of Object.entries(shots)) for (let i = 0; i < spec.n; i++) {
  const inputProps = { shot: id, t: 0, mask: true, only: i }, comp = await selectComposition({ serveUrl, id: "RicksSet", inputProps, chromiumOptions, logLevel: "error" }), file = `${OUT}/${id}${i}.png`;
  await renderStill({ composition: comp, serveUrl, output: file, inputProps, chromiumOptions, imageFormat: "png", logLevel: "error" });
  const m = await page.evaluate(`window.__m(${JSON.stringify("data:image/png;base64," + fs.readFileSync(file).toString("base64"))})`);
  if (!m) { report.push(`${id}${i}: nothing found`); continue; }
  const w = (100 * m.headW) / 1080, h = (100 * (m.y1 - m.y0 + 1)) / 1920, v = spec.key === "w" ? w : h, ok = v >= spec.lo && v <= spec.hi;
  report.push(`${id}${i}  ${spec.what}: ${v.toFixed(1)} %  (target ${spec.lo}-${spec.hi})  ${ok ? "OK" : "OUT"}   [head ${m.headW}px, height ${m.y1 - m.y0 + 1}px]`);
}
console.log(report.join("\n")); fs.writeFileSync(`${OUT}/report.txt`, report.join("\n") + "\n"); await browser.close({ silent: true });
