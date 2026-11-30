// Contact strip: every frame of a folder in a grid (frames are numbered 01.png...), with the frame number and its time at 15 fps. Usage: node scripts/ricks3Strip.mjs <out.png> <cols> <title> <dir> [<title2> <dir2> ...]
import { openBrowser } from "@remotion/renderer"; import fs from "node:fs";
const [out, cols, ...rest] = process.argv.slice(2), blocks = []; for (let i = 0; i < rest.length; i += 2) blocks.push({ title: rest[i], files: fs.readdirSync(rest[i + 1]).filter((f) => f.endsWith(".png")).sort().map((f) => "data:image/png;base64," + fs.readFileSync(`${rest[i + 1]}/${f}`).toString("base64")) });
const browser = await openBrowser("chrome"), page = await browser.newPage({ context: null, logLevel: "error", indent: false, pageIndex: 0, onBrowserLog: null, onLog: () => {} });
const url = await page.evaluate(`(async (blocks, cols) => { const CW = 150, CH = 267, G = 3, T = 22; let H = 0; for (const b of blocks) H += T + Math.ceil(b.files.length / cols) * (CH + G);
  const cv = document.createElement("canvas"); cv.width = cols * (CW + G); cv.height = H; const c = cv.getContext("2d"); c.fillStyle = "#fff"; c.fillRect(0, 0, cv.width, H); let y = 0;
  for (const b of blocks) { c.fillStyle = "#111"; c.font = "bold 15px Arial"; c.fillText(b.title, 4, y + 16); y += T;
    for (let i = 0; i < b.files.length; i++) { const im = new Image(); im.src = b.files[i]; await im.decode(); const x = (i % cols) * (CW + G), yy = y + Math.floor(i / cols) * (CH + G); c.drawImage(im, x, yy, CW, CH); c.fillStyle = "rgba(255,255,255,.8)"; c.fillRect(x, yy, 46, 14); c.fillStyle = "#c00"; c.font = "11px Arial"; c.fillText(i + "  " + (i / ${Number(process.env.FPS) || 15}).toFixed(2) + "s", x + 2, yy + 11); }
    y += Math.ceil(b.files.length / cols) * (CH + G); }
  return cv.toDataURL("image/png"); })(${JSON.stringify(blocks)}, ${+cols})`);
fs.writeFileSync(out, Buffer.from(url.split(",")[1], "base64")); console.log("wrote", out); await browser.close({ silent: true });
