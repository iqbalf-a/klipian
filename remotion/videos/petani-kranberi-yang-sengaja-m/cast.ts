import {makeCast,type Member,type Beat,type Pt,type Solid} from "../../src/ricks3/act.ts";
import {V,type Cam,type Shot} from "../../src/ricks3/core.ts";
import words from "./words.json";
export const wa=(i:number)=>words[i].a,wb=(i:number)=>words[i].b,LOOP_AT=wb(138),TOTAL=LOOP_AT+.70;
export const ease=(t:number,a:number,b:number)=>{const k=Math.max(0,Math.min(1,(t-a)/(b-a)));return k*k*(3-2*k)};
export const lx=-.59,kx=.59;
import type {Person} from "../../src/ricks3/draw.ts";
const lastri:Person={face:"ricks",role:"petani",skin:"#ffffff",lashes:true,hair:"kepang",hairColor:"#311925",hat:"caping",hatColor:"#ffb132",hatColor2:"#ec6457",shirt:"#ee314e",shirt2:"#ffdf74",garment:"blus",sleeve:true,pants:"#253552",shoe:"#eaa62b",build:"normal",head:"bulat",brow:"lengkung",eyeSize:1.18,eyeGap:.94,eyeHigh:-.18,mark:"tahi"};
const kadir:Person={face:"ricks",role:"petani",skin:"#ffffff",hair:"jambul",hairColor:"#271810",hat:"caping",hatColor:"#e1a15b",hatColor2:"#0a665d",shirt:"#03806b",shirt2:"#fcfbce",garment:"buttons",pants:"#593333",shoe:"#43353c",build:"round",mustache:true,head:"lebar",brow:"tebal",eyeGap:1.16,eyeHigh:.55,eyeSize:.9,mouthW:1.23};
const sopir:Person={face:"ricks",role:"sopir",skin:"#ffffff",hair:"acak",hairColor:"#312025",hat:"cap",hatColor:"#783bd2",shirt:"#6047c7",shirt2:"#fa9e44",garment:"jacket",pants:"#293948",shoe:"#4c2b1c",build:"slim",head:"lonjong",brow:"kacang",lids:.28,eyeGap:1.05,mark:"bintik",mouthW:.84};
const members:Member[]=[
 {name:"lastri",at:[lx,0],W:.47,seed:49,person:lastri},
 {name:"kadir",at:[kx,0],W:.48,seed:91,person:kadir},
 {name:"sopir",at:[0,-.12],W:.49,seed:28,person:sopir}
];
export function place(t:number){
 if(t<wa(6))return "gate";
 if(t<wa(33))return "yard";
 if(t<wa(39))return "cab";
 if(t<wa(63)-1.38)return "harvest";
 if(t<wa(75))return "yard";
 if(t<wa(86)-.35)return "boom";
 if(t<wa(94)-.24)return "fill";
 if(t<wa(97))return "cab";
 if(t<wa(100))return "fill";
 if(t<wa(120))return "slice";
 return "end";
}
const say=(a:number,b:number):Beat=>({t:wa(a),talk:words.slice(a,b+1).map(w=>[w.a,w.b,w.w]),beats:[]});
const grip=(t:number,end:number,fn:(t:number,side:number)=>Pt):Beat=>({t,dur:end-t,operate:{grip:t=>fn(t,1),gripL:t=>fn(t,-1),height:()=>1.12,lean:()=>0,stance:.22}});
export const gateY=(t:number)=>.67+.34*ease(t,0,wa(3));
export const crateY=(t:number)=>.63+.25*ease(t,wa(29),wa(31))-.07*ease(t,wa(32),wb(32));
export const boomZ=(t:number)=>.46-.36*ease(t,wa(75),wa(78));
export const boomY=(t:number)=>.74+.125*ease(t,wa(75),wa(78));
export const pumpY=(t:number)=>.98-.24*ease(t,wa(83),wa(85));
export const netY=(t:number)=>.71+.16*ease(t,wa(121),wa(124))+.055*Math.sin(4*t);
const tracks:Record<string,Beat[]>={
 lastri:[
 {t:0,attend:[lx,.46,.69]},grip(-.5,wa(6)+.44,(t,s)=>[lx+s*.177,gateY(t),.22]),
 {t:wa(6),attend:"kadir"},{t:wa(8),stance:"hip"},{t:wa(14),point:[-1.3,1,-1.3],dur:1.16},
 {t:wa(21),face:"surprise",dur:.62},{t:wa(25),face:"laugh",dur:1.63},
 {t:wa(31),attend:[lx,.5,1.15]},grip(wa(39)-.5,wa(49),(t,s)=>[lx+s*.205,.86+.035*Math.sin(t*8),.23]),
 {t:wa(60),attend:"kadir"},{t:wa(65),stance:"chest"},{t:wa(69),face:"laugh",dur:.69},
 {t:wa(71),attend:[lx,.33,1.4]},grip(wa(75)-.6,wa(86)+.28,(t,s)=>t<wa(83)?[lx+.16*s,boomY(t),boomZ(t)]:[lx+.15*s,pumpY(t),.23]),
 {t:wa(115),attend:"kadir"},{t:wa(119),stance:"hip"},{t:wa(125),face:"laugh",dur:1.08},
 say(127,130),{t:wa(128),point:[.87,1.29,.24],dur:.72},{t:wa(137),hop:.092,dur:.69,laugh:true}],
 kadir:[
 {t:0,attend:"lastri"},{t:0,stance:"chest"},{t:wa(14),attend:[1.6,1,-1.8]},{t:wa(18),attend:"lastri"},
 {t:wa(19)-1.15,face:"laugh",dur:2.2},{t:wa(19)-1.11,hop:.12,laugh:true,dur:.76},
 say(21,24),{t:wa(22),point:[-.8,.26,.65],dur:.8},
 {t:wa(26),attend:[kx,.52,.55]},grip(wa(28)-.5,wa(33)+.5,(t,s)=>[kx+.31*s,crateY(t),.28]),
 {t:wa(61),attend:"lastri"},{t:wa(63)-1.37,face:"laugh",dur:1.7},{t:wa(63)-1.16,hop:.09,dur:.71,laugh:true},
 say(67,69),{t:wa(67),point:"lastri",dur:1.17},{t:wa(70),attend:[1.74,1.2,-1.4]},
 {t:wa(95),face:"surprise",dur:3.1},{t:wa(95),attend:[-.4,1.35,-1.5]},{t:wa(99),body:"stoop",dur:.66},
 {t:wa(119),attend:"lastri"},grip(wa(120)-.55,TOTAL+.51,(t,s)=>[kx+.17*s,netY(t)+s*.085,.24]),say(133,138)],
 sopir:[{t:0,attend:[0,.85,2.1]},{t:wa(34),lean:9},{t:wa(94),lean:0},{t:wa(95),face:"surprise",dur:1.17},{t:wa(96),hop:.11,dur:.52}]
};
export const SOLIDS:Solid[]=[{id:"sluice",x:[-1.2,0],z:[.54,.82],t:[0,wa(6)]},{id:"truck",x:[.71,2.64],z:[-5,-1.57]},{id:"shed",x:[-3,-1.5],z:[3,5]}];
const base=makeCast(members,tracks,SOLIDS);
export const cast:typeof base={...base,actors(t,c){
 const set=place(t);
 if(set==="slice"||set==="harvest"&&t>=wa(42)||set==="fill"&&t<wa(97))return [];
 const actors=base.actors(t,c);
 if(set==="cab"){
  const a=actors[2];
  if(t<wa(95)){a.face.eyeL=a.face.eyeR="line";a.face.mouth.shape="o";a.face.tilt=15+4*Math.sin(5*t)}
  return [a];
 }
 if(set==="fill"||set==="end"&&t<wa(125))return [actors[1]];
 if(set==="gate"||set==="boom"||set==="harvest"||set==="yard"&&t>=wa(28)&&t<wa(33))return [actors[set==="yard"?1:0]];
 return actors.slice(0,2);
}};
// Field of view is vertical. The target width stays constant as height and azimuth change.
function lens(x:number,y:number,z:number,width:number,el=6,az=0,fov=48):Cam {
 const rad=Math.PI/180,d=width/(1.125*Math.tan(fov*rad*.5)),r=d*Math.cos(el*rad);
 return {pos:V(x+r*Math.sin(az*rad),y+d*Math.sin(el*rad),z+r*Math.cos(az*rad)),look:V(x,y,z),fov};
}
const push=(c:Cam,k=.105):Cam=>({...c,pos:c.pos.clone().lerp(c.look,k)});
const shot=(i:number,target:string,a:Cam,b=push(a),offset=0):Shot=>({from:wa(i)+offset,a,b,ease:i%3?"io":"lin",target});
const pair=lens(0,.95,.03,2.32,8);
const face=(x:number,az=0)=>lens(x,1.15,0,1.17,5,az);
const gate=lens(lx,.94,.37,1.76,14,16);
const line=lens(0,.91,0,2.28,7,0,54);
const threshold:Cam={pos:V(0,1.18,8.54),look:V(0,.92,0),fov:44};
const bank=lens(0,.08,1.85,4.56,54,-12);
const berry=lens(-.14,.16,.92,.29,14,14);
const lift=lens(-.08,.12,1.16,1.98,35,4);
const redBed=lens(0,.04,1.34,3.66,70,-19);
const dolly=(t0:number,t1:number,a:Cam,b:Cam,target:string):Shot[]=>{
 const samples=Array.from({length:31},(_,i)=>{const f=i/30,u=.4*f+.6*ease(f,0,1);return {pos:a.pos.clone().lerp(b.pos,u),look:a.look.clone().lerp(b.look,u),fov:(a.fov??48)*(1-u)+(b.fov??48)*u}});
 return samples.slice(0,-1).map((c,i)=>({from:t0+(t1-t0)*i/30,a:c,b:samples[i+1],ease:"lin",target}));
};
const truckHigh=lens(-.9,1.03,-2,3.03,34,-28);
export const shots:Shot[]=[
 shot(0,"Lastri membuka pintu air",gate,lens(lx,.9,.39,1.59,11,10)),
 shot(3,"air menerjang",lens(lx,.21,1.24,1.31,32,-15),lens(lx,.15,1.37,1.16,26,-6)),
 ...dolly(wa(6),wa(14),threshold,line,"gudang menuju kebun"),
 shot(14,"dua truk",lens(0,1.16,-1.63,5.82,28,-8),lens(0,1.15,-1.48,5.64,25,-5)),
 shot(19,"Kadir tertawa",lens(kx,1.09,0,1.39,6,-9),lens(kx,1.09,0,1.36,6,5),-1.12),
 shot(21,"lelucon lele",pair,lens(.05,1.01,.03,2.23,4,-9)),
 shot(25,"senyum Lastri",face(lx,9),face(lx,-8)),
 shot(28,"peti",lens(kx,.89,.21,1.51,9,-19),lens(kx,.92,.19,1.45,13,0)),
 shot(31,"hasil panen",lens(kx,1.05,.32,1.27,22,9),lens(kx,1.13,.33,1.23,21,-5)),
 shot(33,"kabin sopir",lens(0,1.03,.19,1.8,4,8),lens(0,1.11,.06,1.23,1,0)),
 shot(39,"tuas mesin",lens(lx,.92,.34,1.51,10,-12),lens(lx,.84,.42,1.36,15,2)),
 shot(42,"roda panen",lens(0,.33,1.72,2.14,15,32),lens(0,.22,1.57,1.75,12,12)),
 shot(44,"sisir merah",lens(.25,.16,1.31,1.05,26,22),lens(.18,.1,1.1,.87,18,13)),
 shot(49,"satu buah",lens(-.14,.12,.92,.39,24,-16),berry),
 ...dolly(wa(56),wa(58),berry,lift,"jejak merah"),
 ...dolly(wa(58),wa(63)-1.38,lift,redBed,"meninggi di atas kranberi"),
 shot(63,"tawa kedua",lens(kx,1.09,0,1.4,6,8),lens(kx,1.09,0,1.37,6,-6),-1.38),
 shot(67,"joran",pair,lens(.04,.91,0,2.18,5,6)),
 shot(70,"muatan Kadir",lens(1.56,1.22,-2.69,2.68,25,31),lens(1.57,1.18,-2.53,2.47,19,25)),
 shot(75,"tarik pelampung",lens(lx,.83,.41,1.51,20,20),lens(lx,.74,.39,1.45,15,5)),
 shot(78,"lingkaran",bank,lens(0,.09,1.82,3.84,58,0)),
 shot(83,"tombol pompa",lens(lx,.91,.3,1.15,15,-8),lens(lx,.76,.37,.95,20,-2)),
 shot(86,"pompa ke bak",truckHigh,lens(-.9,1.26,-1.92,2.51,18,-21),-.35),
 shot(90,"hujan merah",lens(-1.12,1.52,-2,.93,6,18),lens(-1.11,1.42,-2,1.02,14,-8)),
 shot(94,"sopir terbangun",lens(0,1.14,.03,1.18,1,-2),lens(0,1.03,.09,1.65,6,9),-.24),
 shot(97,"truk penuh",lens(-.51,1.08,-1.12,3.99,21,15),lens(-.5,1.09,-1.06,3.67,16,9)),
 shot(100,"irisan",lens(0,.76,0,1.83,8,22),lens(0,.76,0,1.53,0,0)),
 shot(104,"empat rongga",lens(0,.76,0,1.41,2,0),lens(0,.76,0,1.29,-3,-4)),
 shot(107,"buah di tangkai",lens(0,-.22,0,.89,4,-16),lens(0,.07,0,.98,8,8)),
 shot(112,"lepas",lens(0,.03,0,1.13,5,13),lens(.025,.22,0,1.01,8,-7)),
 shot(116,"terkumpul",lens(.03,.24,0,1.27,20,-6),lens(0,.12,0,2.43,48,8)),
 shot(120,"jaring",lens(.89,1.12,.25,1.94,14,15),lens(.88,.97,.17,2.15,7,-7)),
 shot(125,"Lastri menyapa",face(lx,9),face(lx,-5)),
 shot(127,"mau lele",lens(.21,1.03,.05,2.92,10,-7),lens(.18,.93,.08,2.84,7,4)),
 shot(131,"Kadir menjawab",lens(.74,1.16,.04,1.55,5,-5),lens(.72,1.15,.06,1.39,6,3)),
 shot(135,"kontrak tahun depan",lens(.21,.9,0,2.88,8,-6),lens(.18,.94,.02,2.72,6,1))];
export const outroShots:Shot[]=[{from:0,target:"kembali ke pintu air",a:gate}];
