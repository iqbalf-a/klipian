import type {Person} from "../../src/ricks3/draw.ts";
import {makeCast,type Beat,type Member,type Pt,type Solid} from "../../src/ricks3/act.ts";
import {V,dolly,frame,type Shot,type Size,type Angle} from "../../src/ricks3/core.ts";
import words from "./words.json";

export const wa=(i:number)=>words[i].a, wb=(i:number)=>words[i].b;
export const LOOP_AT=wb(125), TOTAL=LOOP_AT+.7;
export const inCut=(t:number)=>t>=wa(89)&&t<wa(111);
export const unit=(t:number,a:number,d:number)=>Math.min(1,Math.max(0,(t-a)/d));
export const ease=(u:number)=>u*u*(3-2*u);
export const SAMIN:Person={role:"petani",skin:"#ffffff",hair:"sapuan",hairColor:"#331609",hat:"caping",hatColor:"#dca654",shirt:"#127f70",shirt2:"#164f47",garment:"buttons",pants:"#463244",shoe:"#36231c",rag:"#f9d574",build:"slim",head:"lancip",headAspect:1.04,eyeSize:.96,eyeGap:1.16,eyeHigh:-.54,lids:.18,mouthW:1.24,brow:"tebal",face:"ricks"};
export const YUDI:Person={role:"petani",skin:"#ffffff",hair:"keriting",hairColor:"#321c14",hat:"caping",hatColor:"#efbe69",shirt:"#c73527",shirt2:"#f88037",garment:"tee",pants:"#273454",shoe:"#463228",build:"normal",head:"bulat",headAspect:.89,eyeSize:1.11,eyeGap:.91,eyeHigh:.54,lids:.02,mouthW:.91,brow:"garis",mark:"tahi",face:"ricks"};
const porter:Person={build:"normal",role:"warga",skin:"#ffffff",hair:"belah",hairColor:"#241e24",shirt:"#648ab6",shirt2:"#dfeff9",garment:"buttons",pants:"#454038",shoe:"#33231e",head:"lebar",eyeSize:.88,eyeGap:1.05,mouthW:1.07,lids:.36,brow:"lurus",face:"ricks"};
const members:Member[]=[
 {name:"samin",person:SAMIN,at:[-.64,0],W:.49,seed:102},
 {name:"yudi",person:YUDI,at:[.64,0],W:.51,seed:55},
 {name:"mandor",person:porter,at:[-3.54,-2.9],W:.47,seed:71},
 {name:"kuli",person:{...porter,head:"bulat",hair:"cepak",eyeHigh:-.7,eyeGap:.86,mouthW:1.3,shirt:"#fe9430"},at:[1.66,-5.8],seed:62},
 {name:"pemetik",person:{...porter,head:"lancip",hair:"jambul",brow:"garis",lids:.05,eyeSize:1.13,eyeHigh:.7,shirt:"#75518a"},at:[-3.5,-7.7],seed:86},
 {name:"juragan",person:{...porter,headAspect:1.1,hair:"undercut",eyeHigh:.7,mouthW:.82,glasses:true,shirt:"#e5e5cd"},at:[-1.5,-8.43],seed:47},
 {name:"buruh",person:{...porter,head:"bulat",hair:"acak",brow:"tebal",eyeGap:1.16,eyeHigh:.56,lids:.18,mouthW:1.28,shirt:"#d67a59"},at:[1.7,-1.36],seed:67}
];
export const SOLIDS:Solid[]=[{id:"talenan",x:[-.94,-.2],z:[.48,1.19]}];
export const FILLED=[{x:[-19,19],z:[-22,-8.7]},{x:[-20,-3.99],z:[-9,13]},{x:[2.3,20],z:[-9,12]},{x:[-4,2],z:[-8.3,-1]},{x:[-5,5],z:[2.7,12]}];
export const MOVERS=[-1,1].map(d=>({id:"angkot"+d,at:(t:number):[number,number]=>[d*(t-(t<wa(65)?wa(45):wa(79)))-.8,d<0?-9.45:-10.75]}));
export const rows=[-.61,-1.29,-1.97,-2.65,.86];
export const missing=[12,6,15,9,-1];
const say=(lo:number,hi:number):Beat[]=>[{t:wa(lo),face:"talk",dur:wb(hi)-wa(lo)},{t:wa(lo),talk:words.slice(lo,hi+1).map(w=>[w.a,w.b,w.w])}];
export const chop=(t:number,start:number)=>Math.max(0,1-Math.abs(t-start)/.27);
export const hand=(t:number):Pt=>[-.56,1.1-.223*(chop(t,wa(2)) +chop(t,wa(4))+chop(t,wa(31))),.49];
export const arrive=(t:number)=>2.21-1.57*ease(unit(t,wa(115),2.48));
const op=(lo:number,hi:number,grip:(t:number)=>Pt):Beat=>({t:wa(lo),dur:wa(hi)-wa(lo),operate:{grip,lean:()=>2,height:()=>1,stance:.32}});
const tracks:Record<string,Beat[]>={
 samin:[{t:0,attend:[-.51,.8,.8]},op(0,7,hand),{t:0,face:"focus",dur:wa(7)},{t:wa(7),attend:"yudi"},{t:wa(10),stance:"hip"},{t:wa(25),attend:[-.56,.81,.8]},op(27,31,t=>[-.58+.1*Math.sin(5*t),.86,.62]),op(31,32,hand),{t:wa(34),attend:"yudi"},{t:wa(43),point:[-2,.3,-2],dur:2.5},{t:wa(51),attend:"yudi"},{t:wa(63),stance:"chest"},{t:wa(85),face:"focus",dur:1.9},{t:wa(111),hop:.11,dur:.53,laugh:false},{t:wa(115),attend:"yudi"}],
 yudi:[{t:0,attend:"samin"},{t:wa(8),stance:"hip"},{t:wa(17),face:"laugh",dur:1.17},{t:wa(18),hop:.09,dur:.42,laugh:false},...say(19,24),{t:wa(20),point:[-.59,.84,.74],dur:1.6},{t:wa(32),attend:[1,.3,.54]},{t:wa(36),walk:[.27,-.93],dur:1.39},{t:wa(39),body:"crouch",dur:1.9},{t:wa(39),attend:[.86,.1,-1.3]},{t:wa(48),attend:"samin"},...say(56,59),{t:wa(57),stance:"hip"},{t:wa(60),attend:[-1.29,.1,-1.33]},{t:wa(66),body:"crouch",dur:3.4},{t:wa(72),attend:[-1.9,.1,-1.34]},{t:wa(74),attend:[-2.65,.25,-1.34]},{t:wa(74),face:"surprise",dur:2.3},{t:wa(81),stance:"chest"},{t:wa(87),face:"surprise",dur:1.7},{t:wa(89),walk:[2.21,0],dur:3.2},{t:wa(115),walk:[.64,0],dur:2.48},{t:wa(115),attend:"samin"},{t:wa(115),dur:LOOP_AT-wa(115),operate:{grip:t=>[arrive(t),.89+.025*Math.sin(t*12),.395],lean:()=>2,height:()=>1}},...say(122,125)],
 mandor:[{t:wa(35),walk:[-3.54,-6],dur:7.4},{t:wa(67),walk:[-3.54,-2.2],dur:10}],
 kuli:[{t:wa(32),walk:[1.66,-3.65],dur:9},{t:wa(65),walk:[1.66,-7],dur:12}],
 pemetik:[{t:0,body:"stoop",dur:14},{t:wa(34),attend:"juragan"}],
 juragan:[{t:wa(32),walk:[1.05,-8.43],dur:9.6},{t:wa(65),walk:[-2.66,-8.43],dur:12}],
 buruh:[{t:0,attend:"samin"},{t:wa(32),walk:[1.7,-2.54],dur:4.1},{t:wa(65),walk:[1.7,-1.25],dur:4.4}]
};
export const cast=makeCast(members,tracks,SOLIDS);
const cam=(x:number,y:number,z:number,w:number,size:Size,angle:Angle,side:number)=>frame({pos:V(x,y,z),h:size==="insert"?.25:1.53},size,angle,{side,w});
export const HOOK_CAM=cam(-.56,0,.42,1.45,"medium","threeq",27);
const shot=(i:number,target:string,a:ReturnType<typeof frame>,zoom=-.04):Shot=>({from:wa(i),target,a,b:dolly(a,zoom),ease:zoom<0?"lin":"io"});
const duo=cam(0,0,.12,2.03,"medium","eye",0);
const crop=(r:number,z=-2.45,w=1.08)=>cam(rows[r],.1,z,w,"insert","high",23);
const spud=cam(-.56,.73,.79,.63,"insert","high",22);
const close=(x:number,z=0)=>cam(x,0,z,0,"close","eye",x*16);
const aerial=cam(-.95,0,-4.45,5.02,"aerial","high",0);
const ridge=cam(-1,.05,-4.1,4.62,"insert","high",-19);
export const shots:Shot[]=[
 shot(0,"Samin membelah",HOOK_CAM,.05),shot(3,"empat potong",spud,.08),
 shot(7,"dua kebun",duo),shot(12,"kontrak",cam(-.4,0,.22,2.78,"wide","high",6),.04),
 shot(17,"Yudi ngakak",close(.64)),shot(19,"perkedel",cam(.45,0,.15,1.46,"medium","low",-10),.04),
 shot(23,"ejekan",close(.64),.046),shot(25,"Samin diam",close(-.64)),shot(27,"memutar",spud,.06),
 shot(32,"umbi bibit",cam(.94,.21,.77,1.1,"insert","high",-18)),shot(38,"Yudi menanam",cam(.44,0,-.98,1.27,"medium","threeq",32)),
 shot(40,"utuh",crop(4,-1.66,.84),.08),shot(43,"lahan",aerial,.027),shot(46,"empat alur",ridge),
 shot(48,"dua minggu",cam(-.3,0,-2.92,3.36,"wide","high",16),.045),shot(51,"satu baris",cam(.15,.09,-3.5,2.3,"insert","high",0)),
 shot(56,"Yudi membanggakan",close(.27,-.93)),shot(60,"hijau kedua",crop(1,-2.6,1.4),.09),
 shot(65,"Yudi jongkok",cam(.24,0,-.89,1.31,"medium","threeq",35)),shot(67,"pucuk mekar",crop(2,-2.64,.82),.08),
 shot(73,"menoleh",close(.27,-.93)),shot(75,"baris keempat",crop(3,-2.33,1.33),.07),
 shot(78,"hitung",aerial),shot(80,"Yudi",cam(.39,0,-.97,1.47,"medium","low",-13)),shot(82,"dua puluh",crop(4,-3.85,1.95)),
 shot(85,"Samin",close(-.64),.03),shot(86,"tujuh puluh enam",ridge,.03),shot(89,"mata kentang",spud),
 shot(111,"kontrak Samin",cam(-.69,0,.12,1.49,"medium","low",20)),shot(115,"Yudi membawa keranjang",cam(1.29,0,.4,2.75,"wide","eye",17)),
 shot(118,"oleh-oleh",cam(.67,.54,.47,1.08,"insert","threeq",12)),shot(122,"Yudi minta diajari",close(.64),.054),
 shot(124,"minta perkedel",duo,.02)
];
export const outroShots:Shot[]=[{from:0,target:"kembali ke talenan",a:HOOK_CAM}];
