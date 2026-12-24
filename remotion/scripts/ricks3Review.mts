// Reads a ricks3 video's cast.ts without a render: how varied the camera takes are and which face state the biggest visible face holds (HANDOVER-SEBATANG-RICKS.md).
// node scripts/ricks3Review.mts <slug> [<slug> ...]
import { registerHooks } from "node:module"; import { pathToFileURL } from "node:url"; import * as THREE from "three";
registerHooks({ load: (u, c, n) => n(u, u.endsWith(".json") ? { ...c, importAttributes: { ...c.importAttributes, type: "json" } } : c) });
const core:any = await import(pathToFileURL(process.cwd()+"/src/ricks3/core.ts").href);
// a "simple push" is the definition in DESIGN-ricks.md, "Camera variety review" point 3
const deg=(x:number)=>x*180/Math.PI;
for (const s of process.argv.slice(2)) {
  const m:any = await import(pathToFileURL(process.cwd()+`/videos/${s}/cast.ts`).href); const S=m.shots, total=m.LOOP_AT??m.TOTAL??S.at(-1).from+2;
  // merge interpolated samples of one take: same target in a row, b == next a
  const takes:any[]=[]; S.forEach((x:any,i:number)=>{const end=S[i+1]?.from??total, p=takes.at(-1); if(p&&p.target===x.target&&p.b.pos.distanceTo(x.a.pos)<.01){p.b=x.b??x.a;p.end=end}else takes.push({...x,b:x.b??x.a,end})});
  let push=0,locked=0; const ang=(c:any)=>{const d=c.pos.clone().sub(c.look);return [deg(Math.atan2(d.x,d.z)),deg(Math.atan2(d.y,Math.hypot(d.x,d.z))),d.length()]};
  for(const k of takes){const A=ang(k.a),B=ang(k.b); if(k.a.pos.distanceTo(k.b.pos)<.01&&k.a.look.distanceTo(k.b.look)<.01)locked++; else if(Math.abs(A[0])<20&&B[2]<A[2]&&k.a.look.distanceTo(k.b.look)<.05&&Math.abs(A[0]-B[0])<5&&Math.abs(A[1]-B[1])<5)push++}
  // face on screen: head width share, and what state the nearest visible face is in
  let shown=0,big=0; const st:Record<string,number>={}; const dt=.1;
  for(let t=0;t<total;t+=dt){const c=core.camAt(S,t,total); const cam=new THREE.PerspectiveCamera(c.fov??40,1080/1920,.05,100);cam.position.copy(c.pos);cam.lookAt(c.look);cam.updateMatrixWorld();
    let best:any=null; for(const a of m.cast.actors(t,c)){const p=new THREE.Vector3(a.x,a.W*2.3*1.05,a.z).project(cam),d=c.pos.distanceTo(new THREE.Vector3(a.x,1.15,a.z)); if(Math.abs(p.x)<.9&&Math.abs(p.y)<.9&&p.z<1){const w=a.W/(2*d*Math.tan((c.fov??40)*Math.PI/360)*1080/1920); if(!best||w>best.w)best={w,a}}}
    if(best){shown+=dt; if(best.w>=.2){big+=dt; const f=best.a.face; const k=best.a.mood??(f.eyeL==="arc"?"laugh":f.eyeL==="ring"||f.eyeL==="wide"?"surprise":Math.abs(f.browL.angle-9)<2?"focus":f.browL.angle<-2?"talk":"neutral"); st[k]=(st[k]??0)+dt}}}
  const src=(await import("node:fs")).readFileSync(`videos/${s}/cast.ts`,"utf8"), fb=[...src.matchAll(/face:"(\w+)"/g)].map(x=>x[1]).filter(x=>x!=="ricks");
  console.log(s,"\n takes",takes.length,"avg s",(total/takes.length).toFixed(2),"simple push",push,(100*push/takes.length).toFixed(0)+"%","locked",locked,"\n face beats",fb.join(),"\n face in frame s",shown.toFixed(1),"of",total.toFixed(1),"head>=20% s",big.toFixed(1),JSON.stringify(Object.fromEntries(Object.entries(st).map(([k,v])=>[k,+v.toFixed(1)]))));
}
