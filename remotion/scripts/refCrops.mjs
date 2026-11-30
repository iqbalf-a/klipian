// Study sheet: every measured person cropped as a full figure at the same head size (4.2 W tall). Usage: node scripts/refCrops.mjs
import { openBrowser } from "@remotion/renderer"; import fs from "node:fs";
const m = JSON.parse(fs.readFileSync("out/ricks-ref/measured.json", "utf8"));
const browser = await openBrowser("chrome"), page = await browser.newPage({ context: null, logLevel: "error", indent: false, pageIndex: 0, onBrowserLog: null, onLog: () => {} });
const items = m.people.map((p) => ({ id: p.id, head: p.head, src: "data:image/png;base64," + fs.readFileSync(p.file).toString("base64") }));
const url = await page.evaluate(`(async()=>{const items=${JSON.stringify(items)};const W=70,cw=200,ch=330;const cv=document.createElement("canvas");cv.width=cw*8;cv.height=(ch+20)*2;const c=cv.getContext("2d");c.fillStyle="#ddd";c.fillRect(0,0,cv.width,cv.height);c.font="14px Arial";
for(let i=0;i<items.length;i++){const it=items[i],img=new Image();img.src=it.src;await img.decode();const h=it.head,s=W/h.w,x0=(i%8)*cw,y0=Math.floor(i/8)*(ch+20)+20;c.save();c.beginPath();c.rect(x0,y0,cw,ch);c.clip();c.drawImage(img,x0+cw/2-(h.x0+h.w/2)*s,y0+25-h.y0*s+0,img.width*s,img.height*s);c.restore();c.fillStyle="#000";c.fillText(i+" "+it.id,x0+4,y0-5);}
return cv.toDataURL("image/png");})()`);
fs.writeFileSync("out/ricks3/ref-crops.png", Buffer.from(url.split(",")[1], "base64")); await browser.close({ silent: true }); console.log("ok");
