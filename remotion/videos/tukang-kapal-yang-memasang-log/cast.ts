import type {Person} from "../../src/ricks3/draw.ts";
import {makeCast,type Beat,type Member,type Pt,type Solid} from "../../src/ricks3/act.ts";
import {cardStretch, V,dolly,frame,type Shot,type Angle} from "../../src/ricks3/core.ts";
import words from "./words.json";
export const wa=(i:number)=>words[i].a,wb=(i:number)=>words[i].b,TOTAL=62.71,LOOP_AT=62.01,inCut=(t:number)=>t>=wa(92)&&t<wa(119);
export const unit=(t:number,a:number,d:number)=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,(t-a)/d)));
const joko:Person={role:"tukang",face:"ricks",skin:"#ffffff",hair:"jabrik",hairColor:"#24191a",hat:"bandana",hatColor:"#e73324",shirt:"#ff9733",shirt2:"#00697a",garment:"vest",pants:"#275269",shoe:"#5f291b",build:"slim",head:"kotak",mark:"codet",eyeGap:1.15,eyeSize:1.06,brow:"tebal"};
const udin:Person={role:"tukang",face:"ricks",skin:"#ffffff",hair:"keriting",hairColor:"#27161d",hat:"hardhat",hatColor:"#ffc126",shirt:"#3055be",shirt2:"#ed861f",garment:"tee",pants:"#32334b",shoe:"#402725",build:"round",head:"lebar",lids:.17,eyeGap:.89,eyeSize:.95,mark:"bintik",brow:"pendek"};
const bos:Person={role:"warga",face:"ricks",skin:"#ffffff",hair:"jambul",hairColor:"#211922",shirt:"#17816e",shirt2:"#fcc045",garment:"jacket",pants:"#20304a",shoe:"#2a1622",build:"normal",head:"lonjong",eyeGap:1.03,eyeSize:1.09,mustache:true,brow:"lurus"};
const members:Member[]=[{name:"joko",person:joko,at:[-.56,0],W:.49,seed:424},{name:"udin",person:udin,at:[.56,0],W:.5,seed:611},{name:"bos",person:bos,at:[0,-.86],W:.51,seed:81},
 ...["#ee5142","#299878","#efbe32","#6073b7"].map((shirt,i):Member=>({name:"crew"+i,person:{...bos,shirt,mustache:false,hair:i%2?"cepak":"belah",garment:"buttons",head:i%2?"bulat":"kotak",eyeGap:.83+.13*i,eyeHigh:-.8+.5*i,lids:.13*i,mouthW:.8+.18*i,brow:(["garis","tebal","lengkung","kacang"] as const)[i]},at:[[-6.1,-4.48,5.7,6.83][i],[-2.22,-2.22,-1.56,-1.56][i]],seed:13+i*9}))];
export const SOLIDS:Solid[]=[{id:"rack",x:[-1.32,1.32],z:[.27,.99]}];
export const FILLED=[{x:[-18,18],z:[-24,-1.5]},{x:[-9,9],z:[1.5,9]},{x:[-5,-1.45],z:[-2,1.5]},{x:[1.45,5],z:[-2,1.5]}];
export const MOVERS=[{id:"kapalA",at:(t:number):[number,number]=>[2.1*Math.sin((t-6)*.48),-3.64]},{id:"kapalB",at:(t:number):[number,number]=>[2.3*Math.sin((t-6)*.48+3.14),-5.66]}];
const say=(a:number,b:number):Beat[]=>[{t:wa(a),face:"talk",dur:wb(b)-wa(a)},{t:wa(a),talk:words.slice(a,b+1).map(w=>[w.a,w.b,w.w])}];
const work=(a:number,b:number,grip:(t:number)=>Pt,gripL?:(t:number)=>Pt):Beat=>({t:wa(a)-.4,dur:wa(b)-wa(a)+.4,operate:{grip,gripL,lean:()=>4,height:()=>1,stance:.3}});
// The grips and the hardware share one coordinate system. +Y on the flat plate points away from the lens.
export const flat=(t:number)=>t<wa(7)||(t>=wa(26)&&t<wa(48));
export const roller=(t:number)=>unit(t,wa(26),wa(35)-wa(26)-.24);
export const press=(t:number)=>unit(t,t<5?.15:wa(35),t<5?1.65:1.18);
export const lift=(t:number)=>.14*(1-press(t));
const fitting=(t:number)=>t<wa(7)||(t>=wa(35)&&t<wa(41));
export const grip=(t:number,x:number,d:number):Pt=>fitting(t)?
 [x+d*.204,.838+lift(t),.438]:
 [x+d*.195,.967,.29+.412*roller(t)];
const handle=(a:number,b:number,x:number)=>work(a,b,t=>grip(t,x,1),t=>grip(t,x,-1));
const tracks:Record<string,Beat[]>={
 joko:[{t:0,attend:[-.5,1,.43]},handle(0,7,-.56),{t:wa(7),attend:"bos"},{t:wa(17),attend:"udin"},{t:wa(23),face:"laugh",dur:1.17},{t:wa(26),attend:[-.55,1,.46]},handle(26,41,-.56),{t:wa(41),attend:"bos"},{t:wa(55),attend:[-.52,1,.42]},{t:wa(67),attend:"udin"},{t:wa(74),attend:"bos"},{t:wa(89),hop:.1,dur:.64},{t:wa(89),face:"laugh",dur:1.7},{t:wa(119),attend:"udin"},{t:wa(128),stance:"hip"},{t:wa(130),face:"laugh",dur:1.25}],
 udin:[{t:0,attend:"joko"},{t:wa(9),stance:"hip"},{t:wa(17),face:"laugh",dur:1.2},{t:wa(18),hop:.09,dur:.47,laugh:false},...say(19,22),{t:wa(20),point:[-.5,1.17,.16],hand:"l",dur:1.36},{t:wa(26),attend:[.55,1,.43]},handle(26,35,.56),{t:wa(35),attend:"joko"},{t:wa(41),attend:"bos"},{t:wa(58),attend:[-.52,1,.42]},{t:wa(63),stance:"chest"},{t:wa(67),face:"laugh",dur:.8},...say(69,73),{t:wa(69),point:[-.54,1.17,.16],hand:"l",dur:1.41},{t:wa(74),attend:[.56,.95,.45]},{t:wa(83),face:"surprise",dur:2.12},{t:wa(89),attend:"bos"},{t:wa(90),lean:-8},{t:wa(119),lean:0},{t:wa(119),attend:"joko"},...say(126,132),{t:wa(127),point:[-.56,1.17,.16],hand:"l",dur:1.5}],
 bos:[{t:0,attend:"joko"},{t:wa(12),point:[0,1,.45],dur:1.85},{t:wa(19),attend:"udin"},{t:wa(41),attend:[0,1,.48]},{t:wa(43),point:[-.5,.95,.44],dur:1.9},{t:wa(52),stance:"hip"},{t:wa(69),attend:"udin"},{t:wa(74),point:[.55,1,.44],dur:1.5},{t:wa(85),attend:"joko"},{t:wa(89),point:[-.56,1,.44],dur:1.9}]};
members.slice(3).forEach((m,i)=>{
 const start=m.at[0],end=start+(i<2?11:-11);
 tracks[m.name]=Array.from({length:7},(_,j)=>({t:j*10.4,walk:[j%2?start:end,m.at[1]] as [number,number],dur:10.38}));
});
const base=makeCast(members,tracks,SOLIDS);
// Project tool contacts onto the Ricks card. The far side of a roller must never pull both wrists to the same handle.
export const cast:typeof base={...base,actors(t,cam){
 if(t>=wa(43)&&t<wa(48))return []; // Macro insert: only the nail and the working hand enter this view.
 const people=base.actors(t,cam);
 if(!cam)return people;
 for(const a of people){
  if(!((a.key==="joko"&&fitting(t))||((a.key==="joko"||a.key==="udin")&&t>=wa(26)&&t<wa(35)))){
   a.near=undefined;continue;
  }
  const pos=V(a.x,a.y-a.drop*a.W,a.z);
  const n=cam.pos.clone().sub(pos).setY(0).normalize();
  const k=cardStretch(cam,a.x,pos.y,a.z,a.W);
  const width=a.person.build==="slim"?.5:.66;
  a.pose.lean=0;a.pose.breath=0;
  for(const d of [-1,1]){
   const target=grip(t,a.x,d), ray=V(...target).sub(cam.pos);
   const q=ray.multiplyScalar(pos.clone().sub(cam.pos).dot(n)/ray.dot(n)).add(cam.pos).sub(pos);
   const dx=d*(q.x*n.z-q.z*n.x)/a.W-.4*width,dy=1.98-q.y/k/a.W;
   a.pose[d<0?"lArm":"rArm"]=[dx*.5+.24,dy*.45+.055+.42*Math.max(0,1-Math.abs(dy)*1.55),dx,dy];
   a.near=target;
  }
 }
 return people;
}};

const man=(x:number,z=0,side=0,close=false)=>frame({pos:V(x,.12,z),h:1.53},close?"close":"medium","threeq",{side,w:close?1:1.32});
const obj=(x:number,y:number,z:number,w:number,angle:Angle="high",side=0)=>frame({pos:V(x,y-.1,z),h:.2},"insert",angle,{w,side});
const pair=frame({pos:V(0,.11,.12),h:1.58},"medium","eye",{w:1.99});
const aerial=frame({pos:V(0,0,-2.45),h:1.94},"aerial","high",{side:0});
const hook=frame({pos:V(-.54,.13,.12),h:1.46},"medium","threeq",{side:9,w:1.04}),R=man(-.56,0,15,true),Y=man(.56,0,-16,true),B=man(0,-.86,0,true);
const shot=(i:number,target:string,a:ReturnType<typeof frame>,speed=.13):Shot=>({from:wa(i),target,a,b:dolly(a,speed*Math.min(1.55,Math.max(.65,wb(i)-wa(i)+.56))/a.pos.distanceTo(a.look)),ease:i%2?"io":"lin"});
const plate=(x:number,w=.79,s=0)=>obj(x,.758,.46,w,"eye",s);
const sea=(x:number,w:number,s=0)=>obj(x,1,6,w,"eye",s);
export const shots:Shot[]=[
shot(0,"Joko",hook),shot(3,"balok",obj(-.56,.82,.51,.86,"high",12)),shot(5,"seng",obj(-.56,.85,.5,.76,"high",-11)),
shot(7,"galangan",aerial,-.18),shot(9,"lawan",pair),shot(12,"kontrak",B),shot(15,"kapal",aerial),
shot(17,"Udin",Y),shot(19,"ejekan",pair),shot(21,"mahal",Y),shot(23,"senyum",R),
shot(26,"cat",obj(0,.86,.41,2,"threeq")),shot(28,"kuas",obj(.56,.85,.5,.88,"high",14)),shot(31,"lapisan",obj(-.56,.85,.5,.9,"high",-12)),shot(35,"Joko",hook),shot(38,"baut",obj(-.56,.84,.47,.87,"high")),
shot(41,"pemilik",B),shot(43,"paku",obj(-.56,.78,.59,.71,"top")),shot(45,"garis",obj(.56,.78,.59,.7,"top")),shot(48,"turun",sea(0,2)),
shot(52,"dalam laut",sea(-.52,.88,-11)),shot(55,"naik",sea(0,1.92)),shot(58,"pinggir",plate(-.56,.71,12)),shot(61,"keropos",plate(-.56,.48)),shot(63,"kilap",plate(.56,.79,-17)),
shot(67,"siul",Y),shot(69,"lelang",pair),shot(72,"loak",Y),shot(74,"pemilik",B),shot(76,"air",plate(0,1.85)),shot(79,"goresan",plate(.56,.76,14)),shot(82,"karat",plate(.57,.54)),shot(85,"baja",plate(-.56,.78,-9)),shot(87,"kelabu",plate(-.55,.55)),shot(89,"kontrak",pair),shot(91,"menang",R),
shot(92,"rahasia",sea(-.56,.81,9)),shot(96,"seng",sea(-.56,.48)),shot(99,"elektron",sea(-.55,.59,-16)),shot(103,"sambungan",sea(-.56,.8,21)),shot(107,"terkikis",sea(-.54,.56)),shot(111,"pelat",sea(0,1.91)),shot(115,"terlindung",sea(-.56,.74,-11)),
shot(119,"besok",aerial),shot(122,"perahu",obj(-1.24,1,-3.65,3.6,"high")),shot(126,"Jo",pair),shot(127,"minta",Y),shot(131,"setuju",R)];
export const outroShots:Shot[]=[{from:0,target:"balok baru",a:hook}];
