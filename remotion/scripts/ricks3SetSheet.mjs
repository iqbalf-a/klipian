// Composes out/ricks3/set-sheet.png from the set renders (out/ricks3/set/) and reference frames (study only). Usage: node scripts/ricks3SetSheet.mjs
import { openBrowser } from "@remotion/renderer"; import fs from "node:fs";
const b64 = (f) => "data:image/png;base64," + fs.readFileSync(f).toString("base64"), R = "out/ricks-ref/frames", S = "out/ricks3/set";
const pairs = [["a medium group, 3 people (2 acting, 1 reacting)", `${S}/a.png`, `${R}/cart/f008.png`, "ref: cart f008"], ["b wide, people about 20 % of the height", `${S}/b.png`, `${R}/cart/f004.png`, "ref: cart f004"], ["c face close-up", `${S}/c.png`, `${R}/astro/f018.png`, "ref: astro f018"]].map(([t, a, b, l]) => [t, b64(a), b64(b), l]);
const strip = Array.from({ length: 8 }, (_, k) => b64(`${S}/d${k}.png`));
const browser = await openBrowser("chrome"), page = await browser.newPage({ context: null, logLevel: "error", indent: false, pageIndex: 0, onBrowserLog: null, onLog: () => {} });
const url = await page.evaluate(`(async()=>{const pairs=${JSON.stringify(pairs)},strip=${JSON.stringify(strip)};
const L=async(s)=>{const i=new Image();i.src=s;await i.decode();return i};const w=300,h=533,W=pairs.length*(2*w+20)+10,sw=Math.floor((W-20)/8),sh=Math.round(sw*1920/1080),y=h+70;
const cv=document.createElement("canvas");cv.width=W;cv.height=y+10+sh+10;const c=cv.getContext("2d");c.fillStyle="#e9e6df";c.fillRect(0,0,W,cv.height);c.font="bold 16px Arial";c.fillStyle="#111";
for(let i=0;i<pairs.length;i++){const [t,a,b,l]=pairs[i],x=10+i*(2*w+20);c.fillText(t+"  |  "+l,x,22);c.drawImage(await L(a),x,34,w,h);c.drawImage(await L(b),x+w+4,34,w,h);}
c.fillText("d: 8 frames of a 2 s orbit + push-in (occlusion of the crate and tyres, and the shadows, while the camera moves)",10,y);for(let k=0;k<8;k++)c.drawImage(await L(strip[k]),10+k*sw,y+10,sw-4,sh);
return cv.toDataURL("image/png")})()`);
fs.writeFileSync("out/ricks3/set-sheet.png", Buffer.from(url.split(",")[1], "base64")); console.log("wrote out/ricks3/set-sheet.png"); await browser.close({ silent: true });
