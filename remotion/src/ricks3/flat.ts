/* ricks3 flat texture helpers (B87): one flat base colour per surface and at most a few graphic marks that say what it is (plank lines, tile grout, a few dabs).
   No per-pixel noise, grain, stains, cracks or hundreds of flakes. A video's own world texture uses these (or follows the same rule) instead of painting realistic detail.
   Every helper returns a repeating canvas texture, like painted(); `rx`, `ry` = repeats. */
import { painted, rnd } from "./core.ts";

/** wooden boards: a base colour, a light top edge and a dark gap per board, two short dark marks on each */
export const flatPlanks = (base = "#f2a23a", line = "#c8701e", rx = 1, ry = 1, boards = 4) => painted(256, 256, (c) => {
  const h = 256 / boards; c.fillStyle = base; c.fillRect(0, 0, 256, 256);
  for (let i = 0; i < boards; i++) { const y = i * h; c.fillStyle = "rgba(255,255,255,.28)"; c.fillRect(0, y, 256, 6); c.fillStyle = line; c.fillRect(0, y + h - 8, 256, 8); c.fillRect(30 + rnd(i) * 120, y + h * 0.35, 90, 5); c.fillRect(110 + rnd(i + 3) * 90, y + h * 0.6, 60, 5); }
}, rx, ry);
/** square tiles with a light or dark grout line and one small highlight per tile */
export const flatTiles = (base = "#ffe9b8", grout = "#e8c98a", rx = 1, ry = 1, n = 4) => painted(512, 512, (c) => {
  const s = 512 / n; c.fillStyle = base; c.fillRect(0, 0, 512, 512); c.fillStyle = grout;
  for (let k = 0; k < n; k++) { c.fillRect(k * s - 3, 0, 6, 512); c.fillRect(0, k * s - 3, 512, 6); }
  c.fillStyle = "rgba(255,255,255,.4)"; for (let k = 0; k < n * n; k++) c.fillRect((k % n) * s + 12, Math.floor(k / n) * s + 12, 28, 6);
}, rx, ry);
/** vertical slats (a fence, a shutter): two alternating colours and a dark gap */
export const flatSlats = (a = "#3cc4b0", b = "#34b2a0", gap = "#1f7d70", rx = 1, ry = 1, n = 8) => painted(256, 256, (c) => {
  const w = 256 / n; for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? b : a; c.fillRect(i * w, 0, w, 256); c.fillStyle = gap; c.fillRect(i * w, 0, 4, 256); }
}, rx, ry);
/** sand, sawdust, soil, grass, asphalt: a flat base and a few (default 14) soft darker dabs, never per-pixel noise */
export const flatGrain = (base = "#f0b868", dab = "#d9964a", rx = 1, ry = 1, dabs = 14) => painted(512, 512, (c) => {
  c.fillStyle = base; c.fillRect(0, 0, 512, 512); c.fillStyle = dab;
  for (let i = 0; i < dabs; i++) { c.beginPath(); c.ellipse(rnd(i) * 512, rnd(i + 4) * 512, 22 + rnd(i + 8) * 22, 9 + rnd(i + 12) * 8, 0, 0, 7); c.fill(); }
}, rx, ry);
/** alternating stripes (awnings, bunting, a barber pole): `n` stripes across */
export const flatStripes = (a = "#e0392b", b = "#fff3d6", rx = 1, ry = 1, n = 8) => painted(256, 64, (c) => {
  const w = 256 / n; for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? b : a; c.fillRect(i * w, 0, w, 64); }
}, rx, ry);
/** the toon sky: flat bands (a 2048 x 1024 dome texture) and flat white clouds */
export const flatSky = (bands = ["#2f86f0", "#4a9ff4", "#6cbcf8", "#a0d8fc", "#d4ebfb"]) => painted(2048, 1024, (c) => {
  const h = 1024 / bands.length; bands.forEach((col, i) => { c.fillStyle = col; c.fillRect(0, i * h, 2048, h + 1); });
  const blobs = [[70, 150, 48], [130, 120, 62], [200, 100, 70], [275, 118, 60], [335, 148, 46], [200, 150, 66], [120, 160, 44], [290, 162, 44]];
  c.fillStyle = "#ffffff";
  for (let i = 0; i < 26; i++) { c.save(); c.translate((i / 26) * 2048 + rnd(i) * 40, 520 + rnd(i + 3) * 300); const k = 0.28 + rnd(i + 5) * 0.3; c.scale(k * (1 + rnd(i + 9) * 0.5), k); c.translate(-200, -128); for (const [x, y, r] of blobs) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } c.restore(); }
});
