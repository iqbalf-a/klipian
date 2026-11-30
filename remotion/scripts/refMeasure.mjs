// Measures the Ricks reference frames (study only): head box by flood fill, dark features inside the head, outline width, shading, limb width,
// background colours; writes out/ricks-ref/measured.json and out/ricks-ref/measure-sheet.png. Runs in headless Chrome (canvas) - no image library needed.
import { openBrowser } from "@remotion/renderer";
import fs from "node:fs";
const R = "out/ricks-ref", F = (v, n) => `${R}/frames/${v}/f${String(n).padStart(3, "0")}.png`;
// id, frame file, seed point on the head (1080x1920 px), kind (hat = the head top is hidden), shot, optional limb scan row
const P = [
  ["miner-beanie", F("salting", 9), 472, 918, "hat", "close"], ["tophat-m", F("salting", 22), 189, 891, "hat", "full"], ["bowler-glasses", F("salting", 26), 594, 1012, "hat", "medium"],
  ["tophat-laugh", F("salting", 37), 445, 756, "hat", "medium"], ["sheriff", F("salting", 1), 391, 810, "hat", "full", { row: 1500, x0: 380, x1: 700 }],
  ["red-boy", F("cart", 1), 351, 837, "nohat", "full", { row: 1450, x0: 150, x1: 380 }], ["general", F("cart", 12), 365, 931, "hat", "medium"], ["red-kid", F("cart", 12), 715, 1066, "hat", "medium"],
  ["red-soldier", F("cart", 30), 540, 918, "peach", "close"], ["helmet-ring", F("cart", 36), 324, 1201, "hat", "medium"], ["lean-man", F("cart", 36), 648, 729, "nohat", "medium"],
  ["astro-new", F("astro", 1), 243, 810, "nohat", "full", { row: 1300, x0: 150, x1: 420 }], ["astro-sweat", F("astro", 18), 324, 675, "nohat", "close"], ["headset", F("astro", 28), 445, 1188, "nohat", "close"], ["headset-scream", F("astro", 29), 391, 891, "nohat", "close"],
];
const browser = await openBrowser("chrome"), page = await browser.newPage({ context: null, logLevel: "error", indent: false, pageIndex: 0, onBrowserLog: null, onLog: () => {} });
const out = { people: [], bg: [] };
const b64 = (f) => "data:image/png;base64," + fs.readFileSync(f).toString("base64");
const analyse = `
async (src, sx, sy, kind, limb) => {
  const img = new Image(); img.src = src; await img.decode();
  const W = img.width, H = img.height, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(img, 0, 0);
  const d = g.getImageData(0, 0, W, H).data, lum = (i) => 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2], chroma = (i) => Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]);
  const isHead = (x, y) => { const i = (y * W + x) * 4; return lum(i) > 128 && chroma(i) < (kind === "peach" ? 75 : 42); };
  let s = null; for (let r = 0; r < 60 && !s; r += 2) for (let a = 0; a < 360; a += 20) { const x = Math.round(sx + r * Math.cos(a * Math.PI / 180)), y = Math.round(sy + r * Math.sin(a * Math.PI / 180)); if (x > 0 && y > 0 && x < W && y < H && isHead(x, y)) { s = [x, y]; break; } }
  if (!s) return { error: "no seed" };
  const seen = new Uint8Array(W * H), st = [s[0] + s[1] * W]; seen[st[0]] = 1; let x0 = W, x1 = 0, y0 = H, y1 = 0, n = 0;
  while (st.length) { const p = st.pop(), x = p % W, y = (p / W) | 0; n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (n > 700000) break;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const q = nx + ny * W; if (!seen[q] && isHead(nx, ny)) { seen[q] = 1; st.push(q); } } }
  const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
  const lab = new Int32Array(W * H), comps = [];
  const dark = (x, y) => { const i = (y * W + x) * 4; return lum(i) < 95; };
  for (let y = y0 + 2; y < y1 - 2; y++) for (let x = x0 + 2; x < x1 - 2; x++) { const q = x + y * W; if (lab[q] || seen[q] || !dark(x, y)) continue;
    const id = comps.length + 1, stack = [q]; lab[q] = id; let a = x, b = x, cc = y, e = y, area = 0, touch = false;
    while (stack.length) { const p = stack.pop(), px = p % W, py = (p / W) | 0; area++; if (px < a) a = px; if (px > b) b = px; if (py < cc) cc = py; if (py > e) e = py; if (px <= x0 + 3 || px >= x1 - 3 || py <= y0 + 3 || py >= y1 - 3) touch = true;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = px + dx, ny = py + dy; if (nx < x0 || nx > x1 || ny < y0 || ny > y1) continue; const r = nx + ny * W; if (!lab[r] && !seen[r] && dark(nx, ny)) { lab[r] = id; stack.push(r); } } }
    if (area > 25) comps.push({ x: a, y: cc, w: b - a + 1, h: e - cc + 1, area, touch }); }
  for (const k of comps) { let wh = 0; for (let y = k.y + 2; y < k.y + k.h - 2; y++) for (let x = k.x + 2; x < k.x + k.w - 2; x++) { if (lab[x + y * W] === 0 && isHead(x, y)) wh++; } k.holeShare = +(wh / (k.w * k.h)).toFixed(2); k.fill = +(k.area / (k.w * k.h)).toFixed(2); }
  const black = (x, y) => { const i = (y * W + x) * 4; return lum(i) < 38; };
  const runs0 = []; for (const f of [0.3, 0.5, 0.7]) { const yy = Math.round(y0 + bh * f); let l = 0; for (let x = x0 - 1; x > x0 - 45 && x > 0 && black(x, yy); x--) l++; let r = 0; for (let x = x1 + 1; x < x1 + 45 && x < W && black(x, yy); x++) r++; runs0.push(l, r); }
  runs0.sort((p, q) => p - q); const run = runs0[2], runR = runs0[3];
  const band = (xa, xb) => { let sum = 0, k = 0; for (let y = y0; y <= y1; y++) for (let x = xa; x <= xb; x++) if (seen[x + y * W]) { sum += lum((y * W + x) * 4); k++; } return k ? sum / k : 0; };
  const fifth = Math.max(4, Math.round(bw / 5)), sh = { left: +band(x0, x0 + fifth).toFixed(0), mid: +band(x0 + 2 * fifth, x0 + 3 * fifth).toFixed(0), right: +band(x1 - fifth, x1).toFixed(0) };
  let limbW = null; if (limb) { const runs = []; let r = 0; for (let x = limb.x0; x < limb.x1; x++) { if (lum((limb.row * W + x) * 4) < 55) r++; else { if (r > 2 && r < 40) runs.push(r); r = 0; } } limbW = runs; }
  const col = (x, y) => { const i = (y * W + x) * 4; return [d[i], d[i + 1], d[i + 2]]; };
  return { head: { x0, y0, x1, y1, w: bw, h: bh }, outlineL: run, outlineR: runR, shade: sh, comps: comps.filter((k) => !k.touch).sort((a, b) => a.y - b.y), limbW, headColour: col(x0 + Math.round(bw / 2), y0 + Math.round(bh * 0.2)), seen: n };
}`;
for (const [id, file, sx, sy, kind, shot, limb] of P) {
  const r = await page.evaluate(`(${analyse})(${JSON.stringify(b64(file))}, ${sx}, ${sy}, ${JSON.stringify(kind)}, ${JSON.stringify(limb ?? null)})`);
  out.people.push({ id, file, kind, shot, ...r }); console.log(id, r.error ?? `${r.head.w}x${r.head.h} out ${r.outlineL}/${r.outlineR} comps ${r.comps.length}`);
}
const bgFiles = [F("salting", 5), F("salting", 14), F("salting", 40), F("cart", 3), F("cart", 21), F("cart", 54), F("astro", 6), F("astro", 11), F("astro", 40), F("astro", 52)];
const kmeans = `(async (src) => { const img = new Image(); img.src = src; await img.decode(); const c = document.createElement("canvas"); c.width = 108; c.height = 192; const g = c.getContext("2d"); g.drawImage(img, 0, 0, 108, 192); const d = g.getImageData(0, 0, 108, 192).data; const px = []; for (let i = 0; i < d.length; i += 4) px.push([d[i], d[i + 1], d[i + 2]]);
    let cs = Array.from({ length: 8 }, (_, k) => px[Math.floor((k + 0.5) * px.length / 8)].slice()); let as = new Array(px.length).fill(0);
    for (let it = 0; it < 12; it++) { for (let i = 0; i < px.length; i++) { let b = 0, bd = 1e9; for (let k = 0; k < 8; k++) { const dd = (px[i][0] - cs[k][0]) ** 2 + (px[i][1] - cs[k][1]) ** 2 + (px[i][2] - cs[k][2]) ** 2; if (dd < bd) { bd = dd; b = k; } } as[i] = b; } const sum = cs.map(() => [0, 0, 0, 0]); for (let i = 0; i < px.length; i++) { const s = sum[as[i]]; s[0] += px[i][0]; s[1] += px[i][1]; s[2] += px[i][2]; s[3]++; } cs = cs.map((c, k) => sum[k][3] ? [sum[k][0] / sum[k][3], sum[k][1] / sum[k][3], sum[k][2] / sum[k][3]] : c); }
    const cnt = new Array(8).fill(0); as.forEach((a) => cnt[a]++); const hue = new Array(12).fill(0); let sat = 0; for (const [r, g2, b] of px) { const mx = Math.max(r, g2, b), mn = Math.min(r, g2, b); if (mx > 50 && (mx - mn) / mx > 0.25) { let h = 0; const dl = mx - mn; if (mx === r) h = ((g2 - b) / dl + 6) % 6; else if (mx === g2) h = (b - r) / dl + 2; else h = (r - g2) / dl + 4; hue[Math.floor(h * 60 / 30) % 12]++; sat++; } }
    return { clusters: cs.map((c, k) => ({ rgb: c.map(Math.round), share: +(cnt[k] / px.length).toFixed(3) })).sort((a, b) => b.share - a.share), hueShares: hue.map((v) => +(v / px.length).toFixed(3)), saturated: +(sat / px.length).toFixed(3) }; })`;
for (const f of bgFiles) out.bg.push({ file: f, ...(await page.evaluate(`${kmeans}(${JSON.stringify(b64(f))})`)) });
fs.writeFileSync(`${R}/measured.json`, JSON.stringify(out, null, 1));
const sheetFn = `(async (items) => {
  const cell = 300, cols = 5, rows = Math.ceil(items.length / cols), c = document.createElement("canvas"); c.width = cols * cell; c.height = rows * (cell + 26); const g = c.getContext("2d"); g.fillStyle = "#222"; g.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < items.length; i++) { const it = items[i]; if (!it.head) continue; const img = new Image(); img.src = it.src; await img.decode(); const h = it.head, pad = Math.round(h.w * 0.35), sx = h.x0 - pad, sy = h.y0 - pad * 1.2, sw = h.w + pad * 2, sc = cell / sw, ox = (i % cols) * cell, oy = Math.floor(i / cols) * (cell + 26);
    g.save(); g.beginPath(); g.rect(ox, oy, cell, cell); g.clip(); g.drawImage(img, sx, sy, sw, sw, ox, oy, cell, cell);
    const X = (x) => ox + (x - sx) * sc, Y = (y) => oy + (y - sy) * sc; g.lineWidth = 2; g.strokeStyle = "#00e5ff"; g.strokeRect(X(h.x0), Y(h.y0), h.w * sc, h.h * sc);
    g.strokeStyle = "#ff3df2"; for (const k of it.comps) g.strokeRect(X(k.x), Y(k.y), k.w * sc, k.h * sc);
    g.strokeStyle = "#ffe600"; g.setLineDash([6, 4]); g.beginPath(); g.moveTo(X(h.x0), Y(h.y0 + h.h / 2)); g.lineTo(X(h.x1), Y(h.y0 + h.h / 2)); g.moveTo(X(h.x0 + h.w / 2), Y(h.y0)); g.lineTo(X(h.x0 + h.w / 2), Y(h.y1)); g.stroke(); g.restore();
    g.fillStyle = "#fff"; g.font = "bold 15px Arial"; g.fillText(it.id + "  " + h.w + "x" + h.h + "px  outline " + it.outlineL + "/" + it.outlineR, ox + 4, oy + cell + 18); }
  return c.toDataURL("image/png"); })`;
const items = out.people.map((p) => ({ id: p.id, head: p.head, comps: p.comps ?? [], outlineL: p.outlineL, outlineR: p.outlineR, src: b64(p.file) }));
const sheet = await page.evaluate(`${sheetFn}(${JSON.stringify(items)})`);
fs.writeFileSync(`${R}/measure-sheet.png`, Buffer.from(sheet.split(",")[1], "base64"));
await browser.close({ silent: true });
