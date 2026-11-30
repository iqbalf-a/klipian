// One person at reference size beside the reference crop (study only). Usage: node scripts/ricks3Cmp.mjs
import { openBrowser } from "@remotion/renderer";
import { stripTypeScriptTypes } from "node:module";
import fs from "node:fs";
const src = stripTypeScriptTypes(fs.readFileSync("src/ricks3/draw.ts", "utf8")).replace(/^export /gm, "");
const ref = "data:image/png;base64," + fs.readFileSync("out/ricks-ref/zoom-miner.png").toString("base64");
const P = { skin: "#fdebd5", hair: "short", hairColor: "#2a1c1c", hat: "beanie", hatColor: "#e8b02e", shirt: "#2f9a8e", shirt2: "#1f6f66", garment: "buttons", pants: "#333", shoe: "#222", build: "round" };
const browser = await openBrowser("chrome"), page = await browser.newPage({ context: null, logLevel: "error", indent: false, pageIndex: 0, onBrowserLog: null, onLog: () => {} });
await page.evaluate(`${src}
window.__run = async (P, ref) => { const cv = document.createElement("canvas"); cv.width = 1920; cv.height = 760; const c = cv.getContext("2d"); c.fillStyle = "#b07a3a"; c.fillRect(0, 0, 1920, 760);
  const img = new Image(); img.src = ref; await img.decode(); c.drawImage(img, 960, 0);
  const f = { ...FACES.angry, mouth: { shape: "o", x: 0 }, lidL: 0.25, lidR: 0.25, tiltL: 0, tiltR: 0, browL: { angle: 10, lift: 0 }, browR: { angle: 10, lift: 0 } };
  drawBody(c, 480, 237, 648, P, { lArm: [0.1, 0.5, 0.1, 0.9], rArm: [0.1, 0.5, 0.1, 0.9], legs: "stand" }, { x: -0.7, y: -0.7 }); drawHead(c, 480, 237, 648, P, f, { x: -0.7, y: -0.7 }); return cv.toDataURL("image/png"); };`);
const url = await page.evaluate(`window.__run(${JSON.stringify(P)}, ${JSON.stringify(ref)})`);
fs.writeFileSync("out/ricks3/miner-compare.png", Buffer.from(url.split(",")[1], "base64")); await browser.close({ silent: true }); console.log("ok");
