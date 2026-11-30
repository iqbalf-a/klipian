// Torso measurement on reference frames (study only): colour mask around a seed pixel, per-row width. Usage: node scripts/refBody.mjs
import { openBrowser } from "@remotion/renderer"; import fs from "node:fs";
const REF = "out/ricks-ref"; const m = JSON.parse(fs.readFileSync(`${REF}/measured.json`, "utf8"));
// [person id, frame, seed pixel on the torso, tolerance]
const jobs = JSON.parse(process.argv[2] || "[]");
const browser = await openBrowser("chrome"), page = await browser.newPage({ context: null, logLevel: "error", indent: false, pageIndex: 0, onBrowserLog: null, onLog: () => {} });
const out = [];
for (const [id, sx, sy, tol] of jobs) { const p = m.people.find((q) => q.id === id);
  const r = await page.evaluate(`(async()=>{const im=new Image();im.src="data:image/png;base64,${fs.readFileSync(p.file).toString("base64")}";await im.decode();const cv=document.createElement("canvas");cv.width=im.width;cv.height=im.height;const c=cv.getContext("2d");c.drawImage(im,0,0);const d=c.getImageData(0,0,im.width,im.height).data,w=im.width,h=im.height;
  const at=(x,y)=>{const i=(y*w+x)*4;return[d[i],d[i+1],d[i+2]]};const s=at(${sx},${sy});const ok=(x,y)=>{const a=at(x,y);return Math.hypot(a[0]-s[0],a[1]-s[1],a[2]-s[2])<${tol}};
  const seen=new Uint8Array(w*h),st=[[${sx},${sy}]];let x0=w,x1=0,y0=h,y1=0;const rows={};while(st.length){const[x,y]=st.pop();if(x<0||y<0||x>=w||y>=h||seen[y*w+x]||!ok(x,y))continue;seen[y*w+x]=1;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;const r=rows[y]||(rows[y]=[w,0]);if(x<r[0])r[0]=x;if(x>r[1])r[1]=x;st.push([x+1,y],[x-1,y],[x,y+1],[x,y-1]);}
  const ys=Object.keys(rows).map(Number).sort((a,b)=>a-b);const q=[0.1,0.3,0.5,0.7,0.9].map(f=>{const y=ys[Math.floor(f*(ys.length-1))];return [y,rows[y][1]-rows[y][0]]});return{x0,x1,y0,y1,q};})()`);
  const W = p.head.w; out.push({ id, W, head: p.head, torso: r, wPct: Math.round(((r.x1 - r.x0) / W) * 100), hPct: Math.round(((r.y1 - r.y0) / W) * 100), rows: r.q.map(([y, w]) => [y, Math.round((w / W) * 100)]) }); }
console.log(JSON.stringify(out, null, 1)); await browser.close({ silent: true });
