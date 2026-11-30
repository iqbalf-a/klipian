// Ricks flat 2D body sheet: bodies next to reference full bodies, a turn row, an expression row with tilt and lean. Usage: node scripts/ricks3BodySheet.mjs
import { openBrowser } from "@remotion/renderer"; import { stripTypeScriptTypes } from "node:module"; import fs from "node:fs";
const REF = "out/ricks-ref", OUT = "out/ricks3"; fs.mkdirSync(OUT, { recursive: true });
const m = JSON.parse(fs.readFileSync(`${REF}/measured.json`, "utf8")), head = (id) => m.people.find((p) => p.id === id);
const src = stripTypeScriptTypes(fs.readFileSync("src/ricks3/draw.ts", "utf8")).replace(/^export /gm, "");
const b64 = (f) => "data:image/png;base64," + fs.readFileSync(f).toString("base64");
const P = {
  miner: { skin: "#fdebd5", hair: "short", hairColor: "#2a1c1c", hat: "beanie", hatColor: "#e8b02e", shirt: "#2f9a8e", shirt2: "#1f6f66", garment: "buttons", pants: "#333", shoe: "#222", build: "round" },
  sheriff: { skin: "#ffffff", hair: "short", hairColor: "#8a8a8a", hat: "ranger", hatColor: "#7a5a34", hatColor2: "#4a3520", shirt: "#c4492c", shirt2: "#e8d9a8", garment: "vest", pants: "#333", shoe: "#222", build: "normal", badge: true },
  courier: { skin: "#ffffff", hair: "fringe", hairColor: "#b9772e", shirt: "#f2c230", shirt2: "#f6efe0", garment: "buttons", pants: "#333", shoe: "#222", build: "slim", patch: "NEW GUY" },
  operator: { skin: "#ffffff", hair: "long", hairColor: "#2a1a14", hat: "headset", shirt: "#f2f2f4", shirt2: "#b9bcc6", garment: "uniform", pants: "#333", shoe: "#222", build: "normal" },
  boy: { skin: "#ffffff", hair: "short", hairColor: "#6b4226", shirt: "#b53a52", shirt2: "#8a5a2a", garment: "jacket", pants: "#333", shoe: "#222", build: "normal" },
};
const bodies = [["miner", "astro/f001.png", [60, 560, 384, 960], { lArm: [0.3, 0.45, 0.1, 0.8], rArm: [0.3, 0.45, 0.1, 0.8], legs: "stand" }, "deadpan"], ["courier", "cart/f001.png", [20, 640, 400, 1000], { lArm: [0.3, 0.5, 0.45, 0.85], rArm: [0.3, 0.3, 0.7, 0.45], legs: "step", lean: 8 }, "skeptical"], ["sheriff", "salting/f001.png", [280, 500, 504, 1260], { lArm: [0.3, 0.45, 0.2, 0.85], rArm: [0.4, 0.3, 0.7, 0.1], legs: "stand" }, "deadpan"]];
const exprs = [["operator", "deadpan", { tilt: 0 }, { lean: 3 }, "headset"], ["boy", "skeptical", { tilt: -9, turn: 0.4, look: { x: 1, y: 0 } }, { lean: 0 }, "red-kid"], ["miner", "shocked", { tilt: 3 }, { lean: -9 }, "astro-sweat"], ["courier", "grin", { tilt: 5 }, { lean: 9 }, "astro-new"]];
const browser = await openBrowser("chrome"), page = await browser.newPage({ context: null, logLevel: "error", indent: false, pageIndex: 0, onBrowserLog: null, onLog: () => {} });
const bodyItems = bodies.map(([pid, f, box, pose, face]) => ({ pid, box, pose, face, src: b64(`${REF}/frames/${f}`) }));
const exprItems = exprs.map(([pid, face, fx, pose, rid]) => { const h = head(rid); return { pid, face, fx, pose, head: h.head, src: b64(h.file) }; });
await page.evaluate(`${src}
window.__run = async (P, bodyItems, exprItems) => {
  const WB = 1400, cv = document.createElement("canvas"); cv.width = WB; cv.height = 620 + 330 + 330 + 80; const c = cv.getContext("2d"); c.fillStyle = "#e9e6df"; c.fillRect(0, 0, WB, cv.height); const light = { x: -0.7, y: -0.7 };
  c.font = "bold 18px Arial"; c.fillStyle = "#111";
  c.fillStyle = "#111"; c.fillText("row 1: full bodies, ours (left of each pair) | reference at the same height", 10, 22);
  for (let i = 0; i < 3; i++) { const b = bodyItems[i], x0 = i * 466 + 6, by = 34, bh = 570, cw = 230; c.fillStyle = "#cfe3f0"; c.fillRect(x0, by, cw, bh);
    c.save(); c.beginPath(); c.rect(x0, by, cw, bh); c.clip(); const Wb = 170; drawPerson(c, x0 + cw / 2, by + 92, Wb, P[b.pid], FACES[b.face], b.pose, light); c.restore();
    const img = new Image(); img.src = b.src; await img.decode(); const [sx, sy, sw, sh] = b.box, s = bh / sh; c.save(); c.beginPath(); c.rect(x0 + cw + 6, by, sw * s, bh); c.clip(); c.drawImage(img, sx, sy, sw, sh, x0 + cw + 6, by, sw * s, bh); c.restore(); }
  let y0 = 34 + 570 + 34; c.fillStyle = "#111"; c.fillText("row 2: turn -1, -0.5, 0, 0.5, 1 (deadpan, look straight; last two look the other way)", 10, y0 - 8);
  [-1, -0.5, 0, 0.5, 1].forEach((t, k) => { c.save(); c.beginPath(); c.rect(k * 280, y0, 270, 300); c.clip(); c.fillStyle = "#f3dcb8"; c.fillRect(k * 280, y0, 270, 300); drawHead(c, k * 280 + 135, y0 + 150, 190, P.boy, { ...FACES.deadpan, turn: t, look: { x: k > 2 ? -1 : 0.3, y: 0 } }, light); c.restore(); });
  y0 += 300 + 34; c.fillStyle = "#111"; c.fillText("row 3: four expressions, each with its own tilt and lean (ours | reference crop)", 10, y0 - 8);
  for (let i = 0; i < 4; i++) { const it = exprItems[i], x0 = i * 345 + 4; c.save(); c.beginPath(); c.rect(x0, y0, 165, 300); c.clip(); c.fillStyle = "#d8e6c8"; c.fillRect(x0, y0, 165, 300); drawPerson(c, x0 + 82, y0 + 70, 80, P[it.pid], { ...FACES[it.face], ...it.fx }, { lArm: [0.3, 0.45, 0.1, 0.8], rArm: [0.3, 0.45, 0.1, 0.8], legs: "stand", ...it.pose }, light); c.restore();
    const img = new Image(); img.src = it.src; await img.decode(); const h = it.head, s = 80 / h.w, cxh = h.x0 + h.w / 2, cyh = h.y0 + h.h / 2; c.save(); c.beginPath(); c.rect(x0 + 168, y0, 165, 300); c.clip(); c.drawImage(img, x0 + 168 + 82 - cxh * s, y0 + 70 - cyh * s, img.width * s, img.height * s); c.restore(); }
  return cv.toDataURL("image/png"); };`);
const url = await page.evaluate(`window.__run(${JSON.stringify(P)}, ${JSON.stringify(bodyItems)}, ${JSON.stringify(exprItems)})`);
fs.writeFileSync(`${OUT}/body-sheet.png`, Buffer.from(url.split(",")[1], "base64")); console.log("wrote", `${OUT}/body-sheet.png`); await browser.close({ silent: true });
