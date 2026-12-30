import {reachWorld} from "../../src/ricks3/rig.ts";
import type {Person} from "../../src/ricks3/draw.ts";
import {makeCast, type Member, type Solid, type Beat, type Pt, type Actor} from "../../src/ricks3/act.ts";
import {V,type Cam,type Shot} from "../../src/ricks3/core.ts";
import WORDS from "./words.json";
function word(i:number|string,n:number){
 if(typeof i==="number")return WORDS[i];
 const w=WORDS.filter(x=>x.w===i)[n];if(!w)throw new Error("Missing word "+i);
 return w;
}
export const wa=(i:number|string,n=0)=>word(i,n).a, wb=(i:number|string,n=0)=>word(i,n).b;
export const TOTAL=wb(221)+.7, LOOP_IN=wb(221)-.08;
export const T={start:wa(44)-.18, bog:wa(66), gas:wa(69), stop:wa(79), exit:wa(82)-.3, smile:wa(92), pass:wa(98)-.4, test:wa(105)-.32, tower:wa(117)-.4, run:wa(123)-.12, sun:wa(131)-.42, click:wa(138), send:wa(139)-.1, phone:wa(146)-.25, joke:wa(153)-.04, explain:wa(159)-.22, pump:wa(192)-.23, win:wa(203)-.38, next:wa(207)-.1};
export const sat=(u:number)=>Math.max(0,Math.min(1,u)), progress=(t:number,a:number,b:number)=>sat((t-a)/(b-a)), ease=(u:number)=>u*u*(3-2*u), phase=(t:number,a:number,b:number)=>ease(progress(t,a,b));
export const travel=(t:number)=>{
  const u=Math.max(0,t-T.start),speed=3, brake=wa(61)-T.start;
  return speed*(Math.min(u,brake)+Math.min(2,Math.max(0,u-brake))*(1-.25*Math.min(2,Math.max(0,u-brake))));
};
export const sink=(t:number)=>.12*phase(t,wa(62),wa(67))+.16*phase(t,T.gas,T.stop);
export const passX=(t:number)=>-6+4.05*(t-T.pass);
export const stepX=(t:number)=>-2.45+4.95*progress(t,T.run,T.sun);
export const stairY=(x:number)=>Math.max(0,Math.min(12,Math.floor((x+1.7)/.32)+1))*.15;
export const down=(t:number)=>phase(t,T.exit+.1,T.exit+.76);
export const gauge:Pt=[1.06,.616,1.185];
export const shovel=(t:number):Pt=>{
  const measuring=t>=T.test&&t<T.tower, u=phase(t,wa(110)+.02,wa(112)+.42);
  return measuring?[-.1+.67*u,.02-.235*phase(t,T.test,wa(107))+.37*Math.sin(Math.PI*u)+.19*u,1.02]:[.538,.24+.13*Math.sin((t-T.smile)*3)*phase(t,T.smile,wa(94))*(1-phase(t,wa(95),wa(97)))+.62*(1-down(t)),1.85];
};
export const tilt=(x:number)=>.11*Math.max(-1,Math.min(1,(.21-x)/.2));
const JALU:Person={role:"sopir",face:"ricks",skin:"#ffffff",shirt:"#087aa0",shirt2:"#ffca32",garment:"jacket",hair:"puncak",hairColor:"#35223a",pants:"#162e50",shoe:"#da8a36",build:"slim",head:"berlian",eyeForm:"bundar",eyeHigh:-.58,eyeGap:1.15,mouthW:.84,brow:"tebal",mark:"bintik",detail:true};
const BRAM:Person={role:"sopir",face:"ricks",skin:"#ffffff",shirt:"#fb7825",shirt2:"#ffde6b",garment:"buttons",hair:"ikal",hairColor:"#532531",hat:"cap",hatColor:"#90284c",pants:"#452941",shoe:"#193c53",build:"round",head:"pir",eyeForm:"pipih",eyeGap:.89,eyeSize:1.12,eyeHigh:.51,lids:.12,mouthW:1.31,brow:"lurus",mark:"lesung",detail:true};
const LENS:Person={role:"mahasiswa",face:"ricks",skin:"#ffffff",shirt:"#e4b624",shirt2:"#263945",garment:"tee",hair:"tirai",hairColor:"#251e30",backpack:"#87403b",pants:"#37335a",shoe:"#af3733",build:"normal",head:"tegas",eyeForm:"tinggi",eyeSize:.84,eyeGap:1.18,eyeHigh:.4,mouthW:1.13,brow:"kacang",mark:"tahi",detail:true};
const SNAP:Person={role:"mahasiswa",face:"ricks",skin:"#ffffff",shirt:"#54a949",shirt2:"#22363b",garment:"jacket",hair:"cepak",hairColor:"#84432c",hat:"beanie",hatColor:"#106857",pants:"#233b59",shoe:"#c59964",build:"slim",head:"hati",eyeForm:"oval",eyeSize:1.21,eyeGap:1.08,eyeHigh:-.25,lids:.2,mouthW:.82,brow:"pendek",detail:true};
const BOSS:Person={role:"pegawai",face:"ricks",skin:"#ffffff",shirt:"#fff0df",shirt2:"#c9bec5",tie:"#763a81",garment:"buttons",hair:"klimis",hairColor:"#251a27",pants:"#26364a",shoe:"#4b2425",build:"normal",head:"lonjong",eyeSize:.91,eyeGap:.9,eyeHigh:-.65,glasses:true,mouthW:1.21,brow:"tebal",detail:true};
const BEACH:Person={role:"warga",face:"ricks",skin:"#ffffff",shirt:"#a53b7d",shirt2:"#f9d4c9",garment:"tee",hair:"rata",hairColor:"#282332",pants:"#27305a",shoe:"#b88152",build:"round",head:"lebar",eyeForm:"tinggi",eyeGap:1.19,eyeSize:1.15,lids:.3,mouthW:1.26,brow:"lurus",mark:"codet"};
const GUIDE:Person={role:"warga",face:"ricks",skin:"#ffffff",shirt:"#7553be",shirt2:"#dbcfe4",garment:"vest",hair:"fringe",hairColor:"#542b1f",pants:"#2d2851",shoe:"#91462d",build:"slim",head:"lancip",eyeHigh:.81,eyeSize:.83,eyeGap:.87,mark:"bintik",mouthW:.89,brow:"pendek"};
const members:Member[]=[
 {name:"jalu",person:JALU,at:[.51,1.25],tempo:1.1},
 {name:"bram",person:BRAM,at:[2.17,1.26],tempo:.91},
 {name:"lens",person:LENS,at:[-.89,1.93]},
 {name:"snap",person:SNAP,at:[3.11,.25]},
 {name:"boss",person:BOSS,at:[-.96,-2.1]},
 {name:"tour",person:BEACH,at:[-3.6,-3.46]},
 {name:"guide",person:GUIDE,at:[3.9,-4.38]}
].map((m,i)=>({...m,at:m.at as [number,number],W:[.505,.52,.465,.475,.5,.44,.49][i],seed:23+i*13,lively:true,loose:true}));
export const SOLIDS:Solid[]=[{id:"blue",x:[-1.98,1.98],z:[-.99,.99]},{id:"orange",x:[1.6,5.56],z:[-3.1,-1.12]},{id:"desk",x:[-2.5,-1.43],z:[-2.65,-1.9]}];
const line=(i:number,j:number):Beat=>({t:wa(i),talk:WORDS.slice(i,j+1).map(w=>[w.a,w.b,w.w]),accents:[wa(i),wa(j-1)],beats:[]});
const look=(i:number,attend:Pt|string):Beat=>({t:wa(i)-.1,attend});
const act=(i:number,j:number,face:Extract<Beat,{face:string}>["face"]):Beat=>({t:wa(i)-.12,dur:wa(j)-wa(i),face});
const valve=(t:number,dur:number):Beat=>({t,dur,operate:{grip:()=>[.96,.493,1.135],height:()=>.63,lean:()=>7,bob:u=>.04*Math.sin(9*u)}});
const tracks:Record<string,Beat[]>={
 jalu:[{t:-3,attend:gauge},valve(-2,6.97),{t:-2,face:"focus",dur:6.65},look(9,"bram"),{t:wa(10),stance:"hip"},act(12,18,"proud"),act(18,25,"doubt"),look(25,gauge),valve(wa(25)-.45,3.5),act(25,30,"focus"),look(30,"lens"),{t:wa(33),point:[-2,2,-4],hand:"l",dur:1.4,lean:5},act(34,44,"proud"),look(44,[5,1,.3]),act(45,98,"focus"),act(98,117,"proud"),act(117,123,"worried"),look(123,[2,2,0]),act(123,138,"proud"),look(192,gauge),valve(T.pump-.5,T.win-T.pump+.66),act(192,203,"focus"),look(203,"boss"),act(203,207,"proud"),look(207,"bram"),act(212,221,"laugh")],
 bram:[{t:-3,attend:"jalu"},{t:-2,stance:"hip"},act(0,12,"doubt"),act(12,18,"smug"),{t:wa(18)-.36,hop:2,dur:1.32},line(20,24),act(20,25,"smug"),{t:wa(22)-.2,point:gauge,hand:"l",dur:1.48,lean:6},act(25,35,"laugh"),look(35,[5,1,-3]),act(35,62,"smug"),act(62,67,"doubt"),act(67,74,"angry"),{t:wa(68),lean:6},act(74,79,"worried"),{t:wa(79),lean:-5},act(79,83,"surprise"),{t:wa(83),lean:0},look(82,[-1,.42,2]),act(83,87,"sheepish"),look(87,[1,1.2,5]),act(87,91,"doubt"),act(91,98,"laugh"),line(93,97),look(98,[-3,1,-1]),act(98,105,"surprise"),look(105,[1.7,.1,1.6]),act(105,112,"focus"),act(112,117,"worried"),act(153,159,"proud"),look(207,"jalu"),act(207,216,"regret"),{t:wa(213),point:gauge,hand:"l",lean:7,dur:1.58},line(216,221),act(216,221,"sheepish")],
 lens:[{t:-1,attend:"jalu"},{t:1,stance:"chest"},act(10,18,"doubt"),act(18,30,"surprise"),{t:wa(31),point:[1,2,-4],dur:1.4,lean:6},look(34,[5,1,0]),act(36,45,"worried"),act(100,117,"focus"),act(117,123,"surprise"),{t:wa(123)-.12,run:[4.06,1.93],dur:wa(131)-wa(123)-.30},act(123,138,"focus"),act(138,145,"proud")],
 snap:[{t:0,attend:"bram"},{t:3,stance:"listen"},act(18,31,"laugh"),act(31,44,"doubt"),act(44,61,"proud"),act(61,78,"worried"),act(78,88,"surprise"),act(88,98,"smug"),act(98,110,"laugh")],
 boss:[{t:0,attend:"jalu"},{t:wa(11),walk:[.45,-2.1],dur:3.6},{t:wa(13),stance:"chest"},act(12,27,"focus"),act(143,153,"focus"),act(153,159,"laugh"),act(203,208,"proud")],
 tour:[{t:wa(9),walk:[.8,-3.46],dur:6},{t:1,attend:"snap"},{t:wa(14),stance:"hip"}],
 guide:[{t:wa(8),walk:[-2.5,-4.38],dur:8},{t:1,attend:"tour"},{t:wa(15),stance:"listen"}]
};
// Tracked sand on the foreground, the timber promenade, hotel frontage and the water.
export const FILLED=[{x:[-18,18],z:[-55,-4.95]},{x:[-14,14],z:[-3.6,-3]},{x:[-15,15],z:[2.5,3.8]},{x:[-16,16],z:[5.16,10.01]},{x:[-3.61,-2.94],z:[-.4,.98]},{x:[3.73,4.4],z:[.79,1.96]}];
const base=makeCast(members,tracks,SOLIDS);

// A driver and passenger ride in jeep-local coordinates. The wheels carry the
// same drop as the seats. Reuse the actual pose at shutter time for the print.
export const clock=(t:number)=>t>=T.joke&&t<T.explain?wa(93)-.17:t>=T.phone&&t<T.joke?T.click:t;
export const MOVERS=[0,1].map(i=>({id:"sail"+i,at:(t:number):[number,number]=>[i?4-.56*t:-4+.71*t,-10-2*i]}));
export const rig=(t:number)=> t<T.start||t>=T.pump?"depot":t<T.exit?"ride":t<T.test?"pose":t<T.tower?"ruts":t<T.sun?"tower":t<T.send?"sun":t<T.phone?"hotel":"demo";
const grip=(a:Actor,p:Pt,cam?:Cam,w=.052)=>{
 const q=cam?cam.pos.clone().sub(cam.look).normalize():V(0,0,1), d=Math.hypot(q.z,q.x)||1;
 const x=a.x+((p[0]-a.x)*q.z-(p[2]-a.z)*q.x)/d;
 const arm=(s:-1|1)=>reachWorld(a.person,s,a.x+(a.pose.hip??0)*a.W,a.y+(1.2-a.drop)*a.W,a.pose.lean??0,x+s*w,p[1]-s*.074,false,a.W);
 a.pose.lArm=arm(-1);a.pose.rArm=arm(1);
};
export const cast={...base,actors:(now:number,cam?:Cam)=>{
 const t=clock(now), mode=rig(t), list=base.actors(t,cam);
 const [j,b,l,s,h]=list;
 const put=(a:Actor,x:number,y:number,z:number)=>Object.assign(a,{x,y,z});
 const seat=(a:Actor,driver:boolean,x:number,y:number,z:number)=>{
   put(a,x+(driver?.21:-.79),y+.56,z+.26); a.pose.turn=.72;a.pose.lean=driver?5:-5;
   a.pose.leg=[[.22,.43,.15,1.05],[.32,.48,.46,1.05]];
   if(driver)grip(a,[x+.61,y+1.38,z+.35],cam);
 };
 if(mode==="depot"){
   if(t>=T.pump&&t<T.next){
     if(t<T.win)return [j]; put(h,1.96,0,1.36);h.pose.propL="paper";return [j,h];
   }
   if(t<wa(8)-.6)return [j,l,h];
   if(t>wa(18)-.24&&t<wa(25)-.3 || t>wa(212)-.13)return [j,b,h];
   return list;
 }
 if(mode==="ride"){
   seat(b,true,0,-sink(t),0);seat(s,false,0,-sink(t),0);
   b.face.turn=.72;s.face.turn=.42;
   return [b,s];
 }
 if(mode==="pose"){
   put(b,.22+.09*down(t),.62*(1-down(t)),.43+1.21*down(t));
   const p=shovel(t);grip(b,[p[0]+.045,p[1]+.55,p[2]],cam);b.near=[p[0],p[1]+.55,p[2]];
   put(s,1.54,0,2.12); grip(s,[1.29,.99,2.22],cam);
   if(t<T.pass)return t<wa(87)-.44||t>wa(92)-.13?[b]:[b,s];
   const x=passX(t);
   seat(j,true,x,0,-2.45);seat(l,false,x,0,-2.45);
   return [b,s,j,l];
 }
 if(mode==="ruts"){
   const p=shovel(t),hold:Pt=[p[0]-.64*tilt(p[0]),p[1]+.66,p[2]];put(b,.27,0,.55); b.drop=.30+.12*Math.sin(4*t);b.pose.lean=-3+27*(p[0]+.1);
   b.pose.leg=[[.42,.45,.41,1.2-b.drop],[.41,.4,.36,1.2-b.drop]];
   grip(b,onCard(b,hold,cam),undefined,.012);b.near=hold;return [b];
 }
 if(mode==="tower"){
   if(t<T.run){seat(j,true,-2.65+.8*phase(t,T.tower,T.run),0,-.64);seat(l,false,-2.65+.8*phase(t,T.tower,T.run),0,-.64);return [j,l]}
   const x=l.x-1.56;
   put(l,x,.15*12*progress(x,-1.91,1.9),1.93);
   if(t>wa(128)-.15)grip(l,[x+.25,l.y+.78,2.14],cam);
   return [l];
 }
 if(mode==="hotel"){put(h,0,0,.56);grip(h,[.25,.83,.85],cam);return [h]}
 return [];
}};

// Where the eye's ray through p meets the person's card (it faces the camera), so a hand stays on the handle in a close shot.
const onCard=(a:Actor,p:Pt,cam?:Cam):Pt=>{
 if(!cam)return p;
 const q=V(cam.pos.x-a.x,0,cam.pos.z-a.z),c=q.length();q.divideScalar(c);
 const d=(p[0]-a.x)*q.x+(p[2]-a.z)*q.z,h=cam.pos.clone().lerp(V(...p),c/(c-d));
 return [a.x+(h.x-a.x)*q.z-(h.z-a.z)*q.x,h.y,a.z];
};
const cam=(x:number,y:number,z:number,u:number,v:number,w:number,fov=47):Cam=>({pos:V(x,y,z),look:V(u,v,w),fov});
// Stops are paired with the word that motivates them. Only the journey between
// distinct sets, the two exposures and the explanation use hard cuts.
export const shots: Shot[] = [
  { from: 0, target: "Jalu and the valve", size: "medium", a: cam(2.25,1.14,5.83,.85,.69,1.04,46), b: cam(1.43,.89,5.64,.91,.66,1.05,46), ease: "lin" },
  { from: wa("keempat")-.19, target: "four tyres, air escaping", size: "insert", a: cam(1.42,.81,2.62,1.19,.49,.99,49), b: cam(1.15,.56,2.42,1.17,.49,.99,48), ease: "out", glide: .73 },
  { from: wa("Jalu", 1)-.67, target: "two drivers", size: "wide", a: cam(2.12,1.53,6.98,.84,.91,.58,55), b: cam(2.65,1.68,6.93,.89,.94,.52,55), ease: "io", glide: .77 },
  { from: wa("tur")-.63, target: "hotel and beach tours", size: "aerial", a: cam(2.12,5.4,9.12,1.06,.29,-1.98,64), b: cam(1.32,5.11,8.69,.87,.18,-2.02,64), ease: "lin", glide: .78 },
  { from: wa("Bram", 1)-.78, target: "Bram laughs", size: "medium", a: cam(1.21,.97,6.08,2.18,.95,1.26), b: cam(1.5,.33,5.62,2.15,1.03,1.26), ease: "io", glide: .82 },
  { from: wa("berangkat,")-.18, target: "four punctures", size: "close", a: cam(2.76,1.24,4.93,2.12,.85,1.28,44), b: cam(2.49,1.29,4.86,2.1,.86,1.24,44), ease: "io", glide: .5 },
  { from: wa("Jalu", 2)-.74, target: "Jalu checks the needle", size: "insert", a: cam(1.38,1.13,2.49,1.13,.56,1.12,42), b: cam(1.23,.78,2.18,1.13,.59,1.12,41), ease: "io", glide: .79 },
  { from: wa("Masing-masing")-.76, target: "camera bags and the assignment", size: "wide", a: cam(-.23,1.41,6.73,.61,.86,1.08,61), b: cam(-.31,1.4,7.21,.67,1,1.31,59), ease: "io", glide: .78 },
  { from: wa("mercusuar")-.31, target: "lighthouse across the bay", size: "insert", a: cam(2.68,4.34,5.1,3.85,3.93,1.91,46), b: cam(2.83,4.19,4.63,3.67,4.05,2.36,43), ease: "out", glide: .9 },
  { from: wa("Waktunya")-.48, target: "eleven minutes", size: "medium", a: cam(-.49,1.62,6.64,.04,.97,1.6), b: cam(.34,1.19,6.34,-.12,.92,1.5), ease: "io", glide: .8 },
  { from: wa("Bram", 2)-.18, target: "Bram pulls ahead", size: "medium", a: cam(2.18,1.29,5.36,.04,1,0,51), b: cam(1.16,.94,5.31,.02,1.04,0,51), ease: "lin" },
  { from: wa("Tekanan")-.46, target: "road pressure", size: "insert", a: cam(2.16,.49,2.63,1.15,.42,.78,51), b: cam(1.32,.36,2.64,1.16,.49,.78,51), ease: "lin", glide: .65 },
  { from: wa("Di")-.78, target: "on hard sand", size: "medium", a: cam(1.72,2.18,5.79,.24,1.02,.38,52), b: cam(1.02,1.66,5.71,.09,.91,.22,51), ease: "io", glide: .85 },
  { from: wa("tiga")-.51, target: "three bends", size: "insert", a: cam(-2.21,3,5.5,-.21,.72,0,58), b: cam(-2.44,2.59,5.18,-.43,.84,0,58), ease: "io", glide: .63 },
  { from: wa("Masuk")-.16, target: "rear tread on loose sand", size: "insert", a: cam(-2.04,.53,2.79,-1.13,.43,.83,52), b: cam(-1.24,.28,2.81,-1.18,.35,.82,52), ease: "lin", glide: .69 },
  { from: wa("Bram", 4)-.72, target: "Bram hits the gas", size: "close", a: cam(-.04,1.58,4.1,.18,1.17,.31,46), b: cam(-.29,1.55,4.07,.27,1.21,.31,46), ease: "io", glide: .68 },
  { from: wa("Pasir")-.55, target: "the rooster tail", size: "insert", a: cam(-3.32,.69,3.44,-1.87,.65,.85,51), b: cam(-3.66,.89,3.27,-1.92,.69,.85,51), ease: "out", glide: .66 },
  { from: wa("Roda")-.29, target: "rubber digs down", size: "insert", a: cam(-1.42,.39,2.55,-1.18,.29,.83,54), b: cam(-.94,.27,2.52,-1.17,.23,.83,54), ease: "io", glide: .54 },
  { from: wa("diam")-.72, target: "stranded", size: "medium", a: cam(-1.99,1.54,5.74,-.26,.73,0,51), b: cam(-.91,1.79,5.76,-.15,.8,.24,51), ease: "io", glide: .78 },
  { from: wa("Bram", 5)-.3, target: "Bram steps down with shovel", size: "close", a: cam(1.01,1.26,6.36,.46,.92,1.47), b: cam(.84,1.01,6.31,.4,.84,1.59), ease: "io" },
  { from: wa("Melihat")-.43, target: "photographer aims", size: "medium", a: cam(2.35,1.56,7.14,1.01,1.07,2.08,49), b: cam(2.08,1.54,6.98,1.04,1.07,2.08,49), ease: "io", glide: .61 },
  { from: wa("nyengir,")-.37, target: "shovel portrait", size: "close", a: cam(-.16,1.26,5.46,.38,.84,1.66,43), b: cam(.23,1.13,5.28,.34,.83,1.65,43), ease: "io", glide: .6 },
  { from: wa("Jip")-.4, target: "Jalu passes behind Bram", size: "wide", a: cam(-2.32,2.93,8.91,-.98,.92,-.61,59), b: cam(-.79,2.27,8.69,.09,.94,-.41,59), ease: "lin" },
  { from: wa("Bram", 7)-.32, target: "compare rut depths", size: "medium", a: cam(-1.22,1.94,5.1,.02,.69,.8,48), b: cam(-.86,1.57,5.02,.09,.65,.82,48), ease: "io" },
  { from: wa("Jejak")-.68, target: "shovel tip and the shallow print", size: "insert", a: cam(-.26,.82,2.5,.27,.22,1.12,54), b: cam(.71,.39,2.26,.57,.21,1.11,55), ease: "lin", glide: .74 },
  { from: wa("Tinggal")-.4, target: "lighthouse stairs", size: "insert", a: cam(1.1,2.3,10.24,.28,2.67,-.54,54), b: cam(.52,1.47,9.85,.27,2.08,-.54,54), ease: "io" },
  { from: wa("Fotografernya")-.12, target: "photographer climbs", size: "medium", a: cam(-1.34,1.29,6.75,-1.36,1.05,1.93,56), b: cam(.39,2.81,6.74,1.44,2.44,1.93,56), ease: "lin" },
  { from: wa("Begitu")-.42, target: "sunrise over the sea", size: "insert", a: cam(.62,3.77,3.6,0,3.8,-12,49), b: cam(0,3.62,3,0,3.98,-12,46), ease: "lin" },
  { from: wa("terdengar")-.37, target: "first exposure", size: "insert", a: cam(0,3.62,3,0,3.98,-12,46), b: cam(-.24,3.53,2.62,0,4.08,-12,43), ease: "io", glide: .48 },
  { from: wa("Kedua")-.1, target: "results reach the hotel", size: "medium", a: cam(1.47,1.52,5.2,.08,.88,.71), b: cam(.4,1.25,5.08,.13,.85,.71), ease: "io" },
  { from: wa("Satu")-.25, target: "sunrise postcard", size: "insert", a: cam(0,3.62,3,0,3.98,-12,46), b: cam(.19,3.51,2.61,0,4.02,-12,44), ease: "io" },
  { from: wa("Satunya")-.04, target: "Bram on the second print", size: "close", a: cam(.23,1.13,5.28,.34,.83,1.65,43), b: cam(.09,1.17,5.23,.39,.87,1.66,43), ease: "io" },
  { from: wa("Rahasianya")-.22, target: "tyre contact patch", size: "insert", a: cam(.84,.39,2.29,0,.42,.1,51), b: cam(.22,.53,2.18,0,.36,.1,52), ease: "io" },
  { from: wa("Saat")-.14, target: "less air, longer contact", size: "medium", a: cam(.03,.28,1.93,0,.34,.18,53), b: cam(-.05,.18,1.82,0,.28,.18,53), ease: "io", glide: .49 },
  { from: wa("Beban")-.65, target: "load spreads along the print", size: "insert", a: cam(.02,2.72,1.64,0,0,.09,51), b: cam(.5,2.57,1.37,.02,.03,.09,50), ease: "io", glide: .72 },
  { from: wa("Itu")-.18, target: "the tyre floats on sand", size: "insert", a: cam(1.14,.54,2.45,0,.33,0,52), b: cam(.39,.61,2.71,.07,.36,0,52), ease: "io", glide: .72 },
  { from: wa("Sebelum")-.23, target: "back to road pressure", size: "medium", a: cam(2.66,.58,5.58,1.04,.64,1.01,48), b: cam(1.83,.92,5.54,1.07,.73,1,48), ease: "io" },
  { from: wa("keempat", 1)-.57, target: "gauge rises", size: "insert", a: cam(1.49,1.15,2.61,1.18,.58,1.1,45), b: cam(1.29,.72,2.39,1.15,.58,1.11,45), ease: "io", glide: .66 },
  { from: wa("Jalu", 8)-.38, target: "hotel awards contract", size: "medium", a: cam(1.6,1.32,6.31,1.21,.86,1.23,50), b: cam(1.25,1.19,6.18,1.21,.89,1.2,50), ease: "io" },
  { from: wa("Besok")-.1, target: "next morning", size: "wide", a: cam(-1.74,1.98,8.41,.99,.79,.93,56), b: cam(-1.04,1.58,8.18,1.21,.89,.91,56), ease: "io" },
  { from: wa("Bram", 9)-.61, target: "Bram points to his tyres", size: "medium", a: cam(3.12,.97,5.94,1.9,.88,1.14), b: cam(2.51,.72,5.83,1.92,.82,1.22), ease: "io", glide: .64 },
  { from: wa("\"Mas,")-.62, target: "Bram asks", size: "close", a: cam(1.31,1.29,4.94,2.1,.91,1.23,44), b: cam(1.56,1.23,4.88,2.16,.88,1.23,44), ease: "io", glide: .66 },
  { from: wb("dong!\"")-.08, target: "valve again", size: "medium", a: cam(2.25,1.14,5.83,.85,.69,1.04,46), b: cam(2.25,1.14,5.83,.85,.69,1.04,46), ease: "io" },
];
