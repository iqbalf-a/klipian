// Run from remotion with Node 24. Pass --check for the geometry pass only.
import {FPS, FRAMES, GATE, track, keeper, slide} from "../src/ricks3/gate/path.ts";
import {mkdirSync, existsSync} from "node:fs";
import path from "node:path";
import {PerspectiveCamera,Vector3} from "three";
const camera=new PerspectiveCamera(42,9/16,.05,220);
let safeBorder=1, tightest=-1, minPorch=Infinity, minDoor=Infinity;
const dist = (x,y,z) => Math.hypot(x,y,z);
let previousSpeed=0,peakAccel=0, crossings=0, maxV=0,maxT=0,maxPan=0,minGate=Infinity,at=0,prev,forward,minBench=9,margin=9,minLook=99;
for(let i=0;i<FRAMES;i++){
 const p=track(i/FPS),{x,y,z,tx,ty,tz}=p;
 const l=dist(tx-x,ty-y,tz-z),dir=[(tx-x)/l,(ty-y)/l,(tz-z)/l];
 if(prev){
 const speed=FPS*dist(x-prev.x,y-prev.y,z-prev.z);
 peakAccel=Math.max(peakAccel,Math.abs(speed-previousSpeed)*FPS);
 previousSpeed=speed;
 maxV=Math.max(maxV,speed);
 if(z>prev.z+1e-9)throw Error("Reverse travel at "+i);
 maxT=Math.max(maxT,FPS*dist(tx-prev.tx,ty-prev.ty,tz-prev.tz));
 maxPan=Math.max(maxPan,Math.acos(Math.min(1,dir.reduce((s,n,k)=>s+n*forward[k],0)))*180/Math.PI*FPS);
 if(prev.z>0&&z<=0){at=i;crossings++;}
 }
 minLook=Math.min(minLook,l);
 if(Math.abs(z)<=GATE.depth/2+.2) minGate=Math.min(minGate,GATE.half-Math.abs(x),y,GATE.height-y);
 minBench=Math.min(minBench,dist(Math.max(x+.24,0),Math.max(y-1.2,0),Math.max(0,z-2.10,1.36-z)));
 if(z>0&&tz<0){const u=z/(z-tz);margin=Math.min(margin,GATE.half-Math.abs(x+(tx-x)*u));}
 // Sliding leaves run on the inside track. Include the handles and a lens guard.
 if(Math.abs(z-.30)<.30)minDoor=Math.min(minDoor,slide(i/FPS)-Math.abs(x));
 if(z<=.18 && z>=-GATE.porch-.20)minPorch=Math.min(minPorch,GATE.half-Math.abs(x));
 // Conservative envelope around the keeper, including bandana, shoes and resting arms.
 // Start when the leaves first move. The initial occlusion is part of the reveal.
 if(slide(i/FPS)>0){
   camera.fov=p.fov;
   camera.position.set(x,y,z);
   camera.lookAt(tx,ty,tz);
   camera.updateProjectionMatrix();
   camera.updateMatrixWorld();
   for(const edge of [-.37,.37])for(const height of [0,1.70]){
     const q=new Vector3(keeper.x+edge,height,keeper.z).project(camera);
     const space=(1-Math.max(Math.abs(q.x),Math.abs(q.y)))/2;
     if(space<safeBorder){safeBorder=space;tightest=i;}
   }
 }
 prev=p;forward=dir;
}
const metrics={safeBorder,tightest,minPorch,minDoor,peakAccel,crossings,maxV,maxT,maxPan,minGate,at,minBench,margin,minLook};
if(!(safeBorder>=.05 && minPorch>.25 && minDoor>.25 && peakAccel<.65 && crossings===1 && maxV<=.9 && maxT<=.9 && maxPan<35 && minGate>.25 && minBench>.25 && margin>.1 && minLook>1 && at>0))throw Error(JSON.stringify(metrics));
console.log(metrics);
if (!process.argv.includes("--check")) {
 const {bundle}=await import("@remotion/bundler");
 const {openBrowser,selectComposition,renderStill,renderMedia}=await import("@remotion/renderer");
 const browserExecutable=process.env.REMOTION_BROWSER || (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : null);
 const chromiumOptions={gl:process.env.RICKS_GL||"angle"};
 const serveUrl=await bundle({entryPoint:path.resolve("src/ricks3/gate/entry.tsx"),publicDir:path.resolve("public")});
 const browser=await openBrowser("chrome",{browserExecutable,chromiumOptions});
 const opt={serveUrl,browserExecutable,chromiumOptions,puppeteerInstance:browser,timeoutInMilliseconds:180000};
 try{
   const composition=await selectComposition({...opt,id:"RicksGate"});
   const out=path.resolve("out/ricks3/gate");
   mkdirSync(out,{recursive:true});
   for(const frame of [0,90,145,at-3,at,at+3,302,389]){
     await renderStill({...opt,composition,frame,output:path.join(out,"gate-"+frame+".png")});
   }
   if(!process.argv.includes("--stills")){
     await renderMedia({...opt,composition,outputLocation:path.join(out,"gate.mp4"),codec:"h264",muted:true,
       concurrency:2,crf:17,jpegQuality:95});
   }
 } finally { await browser.close({silent:true}); }
}
