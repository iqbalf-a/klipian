import type { Person } from "../../src/ricks3/draw.ts";
import {makeCast,type Beat,type Member,type Pt,type Solid} from "../../src/ricks3/act.ts";
import {V,dolly,frame,type Shot,type Size,type Angle} from "../../src/ricks3/core.ts";
import words from "./words.json";

export const wa=(i:number)=>words[i].a, wb=(i:number)=>words[i].b;
export const LOOP_AT=wb(122), TOTAL=LOOP_AT+.7;
export const T={setup:wa(8),order:wa(14),laugh:wa(18),week:wa(38),tap:wa(41),split:wa(51),trim:wa(70),two:wa(79),short:wa(82),pass:wa(84),exact:wa(86),cut:wa(89),finish:wa(109)};
export const inCut=(t:number)=>t>=T.cut&&t<T.finish;
export const fade=(t:number,a:number,d:number)=>Math.max(0,Math.min(1,(t-a)/d));
export const JONO:Person={role:"tukang",skin:"#ffffff",hair:"jabrik",hairColor:"#291712",hat:"bandana",hatColor:"#ef6128",shirt:"#137e89",shirt2:"#16404d",garment:"tee",pants:"#334156",shoe:"#613719",rag:"#ffdc83",build:"normal",head:"bulat",headAspect:.96,eyeSize:1.08,eyeGap:.88,eyeHigh:-.4,lids:.12,mouthW:.88,mark:"tahi",brow:"lurus",face:"ricks"};
export const HARUN:Person={role:"tukang",skin:"#ffffff",hair:"cepak",hairColor:"#211516",hat:"hardhat",hatColor:"#ffbf32",shirt:"#eabf87",shirt2:"#9d3827",garment:"vest",pants:"#433734",shoe:"#2d2420",build:"round",head:"lebar",headAspect:1.07,eyeSize:.83,eyeGap:1.16,eyeHigh:.45,lids:.38,mouthW:1.32,brow:"tebal",face:"ricks"};
export const HELPER:Person={role:"warga",skin:"#ffffff",hair:"jambul",hairColor:"#1c1228",shirt:"#5064a4",shirt2:"#ebe6dc",garment:"buttons",pants:"#343343",shoe:"#302917",build:"slim",head:"lancip",eyeSize:.95,eyeGap:1.01,lids:.27,mouthW:1.1,brow:"garis",face:"ricks"};
export const FILLED=[{x:[-12,12],z:[-8,-3]},{x:[-2.3,2.3],z:[7,8.3]},{x:[-5,-2.6],z:[1,11]},{x:[2.6,5],z:[1,11]},{x:[-8,-2.6],z:[-3,1.8]},{x:[2.6,8],z:[-3,1.8]}];
export const MOVERS=[-1,1].map(d=>({id:"trolley"+d,at:(t:number):[number,number]=>[d*(t-wa(36)),d<0?-4.35:-6.2]}));
const crew:Member[]=[
{name:"adi",at:[-1.88,-1],W:.46,seed:99,person:{...HELPER,eyeHigh:.7,headAspect:.87,brow:"garis",shirt:"#db6924",hair:"belah",head:"lebar",eyeSize:0.82,mouthW:1.28,lids:0,eyeGap:1.17}},
{name:"eka",at:[1.92,-1],W:.46,seed:100,person:{...HELPER,eyeHigh:-.72,headAspect:1.09,brow:"lurus",mark:"tahi",shirt:"#829b30",hair:"keriting",head:"bulat",eyeSize:0.8799999999999999,mouthW:1.19,lids:0.08,eyeGap:1.095}},
{name:"udin",at:[-2.2,-3.14],W:.46,seed:101,person:{...HELPER,eyeHigh:.64,headAspect:.9,glasses:true,brow:"lurus",shirt:"#b64142",hair:"undercut",head:"lancip",eyeSize:0.94,mouthW:1.1,lids:0.16,eyeGap:1.02}},
{name:"dito",at:[2.3,-7.45],W:.46,seed:102,person:{...HELPER,eyeHigh:-.67,headAspect:1.08,brow:"tebal",shirt:"#358da8",hair:"sapuan",head:"lebar",eyeSize:1,mouthW:1.01,lids:0.24,eyeGap:0.945}},
{name:"tio",at:[-1.4,-7.5],W:.46,seed:103,person:{...HELPER,eyeHigh:.6,headAspect:.9,brow:"lurus",shirt:"#754aa7",hair:"cepak",head:"bulat",eyeSize:1.06,mouthW:0.92,lids:0.32,eyeGap:0.8699999999999999}}
];
const members:Member[]=[...crew,{name:"jono",person:JONO,at:[-.56,0],W:.5,seed:37},{name:"harun",person:HARUN,at:[.61,0],W:.51,seed:83},{name:"helper",person:HELPER,at:[-2.4,-2.1],W:.47,seed:22}];
export const SOLIDS:Solid[]=[{id:"trestles",x:[-2.6,2.6],z:[.47,1.07]}];
const say=(i:number,j:number):Beat[]=>[{t:wa(i),face:"talk",dur:wb(j)-wa(i)},{t:wa(i),talk:words.slice(i,j+1).map(w=>[w.a,w.b,w.w])}];
export const grip=(t:number):Pt=>[-.12,1.015+.045*Math.sin(8*t),.64+.13*Math.sin(5*t)];
export const tap=(t:number):Pt=>[.39,.9+(t<wa(44)?.105*Math.abs(Math.sin(12*(t-T.tap))):.014),.61];
export const saw=(t:number):Pt=>[.49,1.09-.15*fade(t,T.trim,1.35),.4+.14*Math.sin(18*t)];
const op=(i:number,j:number,grip:(t:number)=>Pt):Beat=>({t:wa(i),dur:wa(j)-wa(i),operate:{grip,lean:()=>4,height:()=>1,stance:.28}});
const tracks:Record<string,Beat[]>={
udin:[{t:wa(30),walk:[2.35,-3.14],dur:6.7}],dito:[{t:wa(31),walk:[.15,-7.45],dur:5.3}],adi:[{t:wa(31),walk:[-.13,-1],dur:4.2}],eka:[{t:0,attend:"jono"}],tio:[{t:0,attend:"helper"}],
jono:[{t:0,attend:[-.29,.84,.7]},op(0,8,grip),{t:T.setup,attend:"harun"},{t:wa(20),stance:"chest"},{t:wa(28),face:"focus",dur:3.5},op(30,34,grip),{t:wa(30),attend:[-.29,.84,.7]},{t:wa(40),attend:"harun"},{t:wa(52),point:[.4,.9,.65],dur:1.5},{t:wa(61),point:[-.3,.86,.59],dur:2},{t:wa(75),attend:[.52,.9,.6]},{t:T.pass,stance:"hip"},{t:T.finish,hop:.15,dur:.5},{t:wa(112),attend:"harun"},{t:wa(120),face:"laugh",dur:1.3}],
harun:[{t:0,attend:"jono"},{t:wa(12),stance:"hip"},{t:wa(18),face:"laugh",dur:1.4},{t:wa(20),hop:.1,dur:.53,laugh:true},...say(21,27),{t:wa(22),point:[-.25,.85,.65],dur:2.3},{t:wa(34),attend:[.34,.85,.66]},op(40,44,tap),...say(44,47),{t:wa(44),attend:"jono"},{t:wa(48),attend:[.34,.85,.66]},op(48,51,tap),{t:wa(54),face:"surprise",dur:1.9},{t:wa(55),body:"stoop",dur:2.6},op(69,74,saw),{t:wa(76),point:[.45,.85,.7],dur:2.4},{t:wa(81),face:"surprise",dur:2.2},{t:wa(82),hop:.14,dur:.5},{t:wa(89),walk:[2.25,0],dur:2.35},{t:wa(112),walk:[.61,0],dur:2.23},{t:wa(112),attend:"jono"},...say(117,122)],
helper:[{t:0,walk:[2.3,-2.1],dur:7.6},{t:wa(21),attend:"harun"},{t:wa(34),walk:[-2.4,-2.1],dur:7.5},{t:wa(55),walk:[2.3,-2.1],dur:8},{t:wa(78),walk:[-2.4,-2.1],dur:7.5},{t:T.finish,walk:[2.3,-2.1],dur:7}]
};
export const cast=makeCast(members,tracks,SOLIDS);
const cam=(x:number,y:number,z:number,w:number,size:Size,angle:Angle,side:number)=>frame({pos:V(x,y,z),h:size==="insert"?.22:1.55},size,angle,{side,w});
export const HOOK_CAM=cam(-.47,0,.24,1.3,"medium","threeq",23);
const shot=(i:number,target:string,a:ReturnType<typeof frame>,out=false):Shot=>({from:wa(i),target,a,b:dolly(a,out?-.044:.048),ease:out?"lin":"io"});
const end=(x:number,w=.73,side=10)=>cam(x,.76,.72,w,"insert","high",side);
const face=(x:number)=>cam(x,0,0,0,"close","eye",x*24);
const pair=cam(0,0,.2,2.12,"medium","eye",0);
export const shots:Shot[]=[
shot(0,"Jono mengoles",HOOK_CAM),shot(3,"bulu kuas",end(-.28,.65,44),true),
shot(8,"dua perajin",pair),shot(13,"meja contoh restoran",cam(-3.7,0,-.5,2,"medium","threeq",12),true),
shot(18,"Harun tertawa",face(.61)),shot(21,"mengejek",cam(.41,0,.2,1.6,"medium","low",16),true),shot(25,"lelucon",face(.61)),
shot(28,"Jono diam",face(-.56),true),shot(30,"poles lagi",end(-.32,.8,50)),
shot(34,"bengkel",cam(0,0,.5,5.2,"aerial","high",-4),true),shot(38,"rak pengering",cam(.66,0,.2,1.6,"medium","threeq",-15)),
shot(41,"ketuk",end(.42,.69,-20)),shot(44,"bangga",face(.61),true),shot(48,"jari",cam(.49,0,.35,1.45,"medium","threeq",-19)),
shot(51,"garis rambut",end(.37,.49,-34)),shot(55,"Harun kaget",face(.61),true),shot(57,"pecah",cam(.47,.76,.72,.64,"insert","high",0)),
shot(61,"papan mulus",end(-.36,.71,40),true),shot(66,"siap potong",cam(.6,0,.3,1.5,"medium","threeq",-25)),shot(69,"potong",end(.5,.96,-22)),
shot(74,"bentang",cam(1.31,.75,.76,2.21,"insert","high",0),true),shot(78,"panjang pesanan",cam(.65,0,.3,1.6,"medium","threeq",5)),
shot(81,"selisih",end(.42,.77,-12)),shot(84,"Jono",face(-.56),true),shot(86,"pas",cam(-.42,.75,.78,.8,"insert","high",0)),
shot(89,"serat",pair),shot(109,"pesanan",cam(-.6,0,.24,1.58,"medium","low",12),true),shot(112,"papan baru",cam(.93,0,.2,2.9,"wide","eye",8)),
shot(117,"pinjam",face(.61)),shot(120,"lilin",dolly(HOOK_CAM,-.04))];
shots[shots.length-1].b=HOOK_CAM;
export const outroShots:Shot[]=[{from:0,target:"Jono mengoles",a:HOOK_CAM}];

