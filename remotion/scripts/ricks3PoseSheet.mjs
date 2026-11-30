// Ricks flat 2D pose sheet: row 1 = turn -1..1 with the body turning too; rows 2-3 = the 8 library poses next to the most similar reference figure at the same head size. Usage: node scripts/ricks3PoseSheet.mjs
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
  soldier: { skin: "#fadec8", hair: "short", hairColor: "#6b4226", hat: "helmet", hatColor: "#d9352a", shirt: "#2f4a7a", shirt2: "#c9a24a", garment: "vest", pants: "#333", shoe: "#222", build: "round", beard: true },
};
// pose key, person, reference person id
const rows = [["hip", "courier", "astro-new"], ["point", "boy", "tophat-laugh"], ["hold", "miner", "miner-beanie"], ["shout", "operator", "headset-scream"], ["cross", "boy", "red-soldier"], ["lean", "soldier", "lean-man"], ["bent", "courier", "red-boy"], ["shrug", "sheriff", "astro-sweat"]];
const browser = await openBrowser("chrome"), page = await browser.newPage({ context: null, logLevel: "error", indent: false, pageIndex: 0, onBrowserLog: null, onLog: () => {} });
const items = rows.map(([k, pid, rid]) => { const h = head(rid); return { k, pid, rid, head: h.head, src: b64(h.file) }; });
await page.evaluate(`${src}
window.__run = async (P, items) => {
  const CW = 350, RH = 400, cv = document.createElement("canvas"); cv.width = 1400; cv.height = 470 + 2 * (RH + 30) + 20; const c = cv.getContext("2d"); c.fillStyle = "#e9e6df"; c.fillRect(0, 0, cv.width, cv.height); const light = { x: -0.7, y: -0.7 };
  c.font = "bold 18px Arial"; c.fillStyle = "#111"; c.fillText("row 1: turn -1, -0.5, 0, 0.5, 1 (head turns fully, the body 0.6 of it, so the costume centre line moves too)", 10, 22);
  for (const [k, t] of [-1, -0.5, 0, 0.5, 1].entries()) { c.save(); c.beginPath(); c.rect(k * 280, 34, 274, 430); c.clip(); c.fillStyle = "#cfe3f0"; c.fillRect(k * 280, 34, 274, 430);
    drawPerson(c, k * 280 + 137, 34 + 95, 120, P.courier, { ...FACES.deadpan, turn: t, look: { x: t * 0.8, y: 0 } }, { lArm: [0.15, 0.45, 0.1, 0.85], rArm: [0.15, 0.45, 0.1, 0.85], legs: "stand", turn: t * 0.6 }, light); c.restore(); }
  for (let i = 0; i < 8; i++) { const it = items[i], r = Math.floor(i / 4), x0 = (i % 4) * CW, y0 = 470 + r * (RH + 30) + 22, def = POSES[it.k];
    if (i % 4 === 0) { c.fillStyle = "#111"; c.fillText("row " + (r + 2) + ": " + (r ? "cross, lean, bent, shrug" : "hip, point, hold, shout") + " (ours | reference at the same head size)", 10, y0 - 6); }
    c.save(); c.beginPath(); c.rect(x0, y0, 172, RH); c.clip(); c.fillStyle = ["#cfe3f0", "#f3dcb8", "#d8e6c8", "#e6d3ea"][i % 4]; c.fillRect(x0, y0, 172, RH);
    drawPerson(c, x0 + 86, y0 + 70, 100, P[it.pid], { ...FACES[def.face], ...def.head }, def.pose, light); c.fillStyle = "#111"; c.font = "13px Arial"; c.fillText(it.k + " | ref " + it.rid, x0 + 4, y0 + RH - 6); c.restore(); c.font = "bold 18px Arial";
    const img = new Image(); img.src = it.src; await img.decode(); const h = it.head, s = 100 / h.w, cxh = h.x0 + h.w / 2, cyh = h.y0 + h.h / 2; c.save(); c.beginPath(); c.rect(x0 + 174, y0, 172, RH); c.clip(); c.drawImage(img, x0 + 174 + 86 - cxh * s, y0 + 70 - cyh * s, img.width * s, img.height * s); c.restore(); }
  return cv.toDataURL("image/png"); };`);
const url = await page.evaluate(`window.__run(${JSON.stringify(P)}, ${JSON.stringify(items)})`);
fs.writeFileSync(`${OUT}/pose-sheet.png`, Buffer.from(url.split(",")[1], "base64")); console.log("wrote", `${OUT}/pose-sheet.png`); await browser.close({ silent: true });
