// Ricks flat 2D face sheet: draws src/ricks3/draw.ts in headless Chrome next to same-head-size crops of the reference frames
// (study only) and writes out/ricks3/face-sheet.png. Usage: node scripts/ricks3Sheet.mjs
import { openBrowser } from "@remotion/renderer";
import { stripTypeScriptTypes } from "node:module";
import fs from "node:fs";
const REF = "out/ricks-ref", OUT = "out/ricks3"; fs.mkdirSync(OUT, { recursive: true });
const m = JSON.parse(fs.readFileSync(`${REF}/measured.json`, "utf8")), head = (id) => m.people.find((p) => p.id === id);
const src = stripTypeScriptTypes(fs.readFileSync("src/ricks3/draw.ts", "utf8")).replace(/^export /gm, "");
const b64 = (f) => "data:image/png;base64," + fs.readFileSync(f).toString("base64");
const P = {
  miner: { skin: "#fdebd5", hair: "short", hairColor: "#2a1c1c", hat: "beanie", hatColor: "#e8b02e", shirt: "#2f9a8e", shirt2: "#1f6f66", garment: "buttons", pants: "#333", shoe: "#222", build: "round" },
  sheriff: { skin: "#ffffff", hair: "short", hairColor: "#8a8a8a", hat: "ranger", hatColor: "#7a5a34", hatColor2: "#4a3520", shirt: "#c4492c", shirt2: "#e8d9a8", garment: "vest", pants: "#333", shoe: "#222", build: "normal", badge: true },
  oldman: { skin: "#fdebd5", hair: "short", hairColor: "#e8e8e8", hat: "bowler", hatColor: "#2b2b30", hatColor2: "#111", shirt: "#7b2d3c", shirt2: "#4a1a26", garment: "jacket", pants: "#333", shoe: "#222", build: "slim", glasses: true },
  soldier: { skin: "#fadec8", hair: "short", hairColor: "#6b4226", hat: "helmet", hatColor: "#d9352a", shirt: "#2f4a7a", shirt2: "#c9a24a", garment: "vest", pants: "#333", shoe: "#222", build: "round", beard: true },
  operator: { skin: "#ffffff", hair: "long", hairColor: "#2a1a14", hat: "headset", shirt: "#f2f2f4", shirt2: "#b9bcc6", garment: "uniform", pants: "#333", shoe: "#222", build: "normal" },
  courier: { skin: "#e3b48a", hair: "fringe", hairColor: "#3a2616", hat: "cap", hatColor: "#d33a3a", shirt: "#f08a24", shirt2: "#f6efe0", garment: "buttons", pants: "#333", shoe: "#222", build: "slim", patch: "KURIR" },
};
const rows = [["miner", "miner-beanie"], ["sheriff", "sheriff"], ["oldman", "bowler-glasses"], ["soldier", "general"], ["operator", "headset"], ["courier", "astro-sweat"]];
const faces = ["deadpan", "skeptical", "shocked", "grin"];
const bodies = [["miner", "astro", "astro/f001.png", [100, 520, 480, 1000], { lArm: [0.5, 0.45, 0.2, 0.75], rArm: [0.5, 0.45, 0.2, 0.75], legs: "wide" }], ["soldier", "cart", "cart/f001.png", [110, 620, 520, 1000], { lArm: [0.5, 0.55, 0.7, 1.0], rArm: [0.55, 0.3, 1.0, 0.5], legs: "step", lean: 0.05 }], ["operator", "salting", "salting/f001.png", [260, 480, 520, 1000], { lArm: [0.55, 0.5, 0.35, 1.0], rArm: [0.6, 0.35, 0.9, 0.1], legs: "stand" }]];
const browser = await openBrowser("chrome"), page = await browser.newPage({ context: null, logLevel: "error", indent: false, pageIndex: 0, onBrowserLog: null, onLog: () => {} });
const items = rows.map(([pid, rid]) => { const h = head(rid); return { pid, rid, head: h.head, src: b64(h.file) }; });
const bodyItems = bodies.map(([pid, v, f, box, pose]) => ({ pid, box, pose, src: b64(`${REF}/frames/${f}`) }));
const code = `
${src}
window.__run = async (P, items, faces, bodyItems) => {
  const CELL = 300, GAP = 24, W = 150, cols = 4, rowsN = items.length, bodyH = 540;
  const cv = document.createElement("canvas"); cv.width = cols * CELL + GAP + CELL + 20; cv.height = rowsN * CELL + 60 + bodyH + 60; const c = cv.getContext("2d");
  c.fillStyle = "#e9e6df"; c.fillRect(0, 0, cv.width, cv.height); const light = { x: -0.7, y: -0.7 };
  c.font = "bold 18px Arial"; c.fillStyle = "#111"; c.fillText("deadpan flat-lid | skeptical one brow | shocked ring eyes | grin     ||     reference crop at the SAME head size (study only)", 10, 22);
  for (let r = 0; r < rowsN; r++) { const it = items[r], p = P[it.pid], y0 = 40 + r * CELL;
    for (let k = 0; k < cols; k++) { c.save(); c.beginPath(); c.rect(k * CELL, y0, CELL, CELL); c.clip(); c.fillStyle = ["#cfe3f0", "#f3dcb8", "#d8e6c8", "#e6d3ea"][r % 4]; c.fillRect(k * CELL, y0, CELL, CELL); drawHead(c, k * CELL + CELL / 2, y0 + CELL * 0.56, W, p, FACES[faces[k]], light); c.restore(); }
    const img = new Image(); img.src = it.src; await img.decode(); const h = it.head, s = W / h.w, bx = cols * CELL + GAP; c.save(); c.beginPath(); c.rect(bx, y0, CELL, CELL); c.clip();
    const cxh = h.x0 + h.w / 2, cyh = h.y0 + h.h / 2; c.drawImage(img, bx + CELL / 2 - cxh * s, y0 + CELL * 0.56 - cyh * s, img.width * s, img.height * s); c.restore();
  }
  // bodies: ours next to the reference at the same height
  const by = 40 + rowsN * CELL + 30; c.fillStyle = "#111"; c.fillText("full bodies: ours (left of each pair) | reference at the same height", 10, by - 6);
  for (let i = 0; i < bodyItems.length; i++) { const b = bodyItems[i], x0 = i * 500 + 10; c.fillStyle = "#cfe3f0"; c.fillRect(x0, by, 230, bodyH);
    c.save(); c.beginPath(); c.rect(x0, by, 230, bodyH); c.clip(); const Wb = 132, hy = by + 90; drawBody(c, x0 + 115, hy, Wb, P[b.pid], b.pose, light); drawHead(c, x0 + 115, hy, Wb, P[b.pid], FACES[["deadpan", "skeptical", "grin"][i]], light); c.restore();
    const img = new Image(); img.src = b.src; await img.decode(); const [sx, sy, sw, sh] = b.box, s = bodyH / sh; c.save(); c.beginPath(); c.rect(x0 + 240, by, sw * s, bodyH); c.clip(); c.drawImage(img, sx, sy, sw, sh, x0 + 240, by, sw * s, bodyH); c.restore(); }
  return cv.toDataURL("image/png");
};`;
await page.evaluate(code);
const url = await page.evaluate(`window.__run(${JSON.stringify(P)}, ${JSON.stringify(items)}, ${JSON.stringify(faces)}, ${JSON.stringify(bodyItems)})`);
fs.writeFileSync(`${OUT}/face-sheet.png`, Buffer.from(url.split(",")[1], "base64"));
console.log("wrote", `${OUT}/face-sheet.png`);
await browser.close({ silent: true });
