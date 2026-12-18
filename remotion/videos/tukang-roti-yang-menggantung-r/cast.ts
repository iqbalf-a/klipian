import type {Person} from "../../src/ricks3/draw.ts";
import {makeCast,type Beat,type Member,type Pt,type Solid} from "../../src/ricks3/act.ts";
import {V,dolly,frame,type Shot,type Size,type Angle} from "../../src/ricks3/core.ts";
import words from "./words.json";
export const wa=(i:number)=>words[i].a,wb=(i:number)=>words[i].b;
export const LOOP_AT=wb(124),TOTAL=LOOP_AT+.7,inCut=(t:number)=>t>=wa(86)&&t<wa(110);
export const ease=(u:number)=>u*u*(3-2*u),unit=(t:number,a:number,d:number)=>ease(Math.min(1,Math.max(0,(t-a)/d)));
const doni:Person={role:"koki",skin:"#ffffff",hair:"cepak",hairColor:"#24170e",hat:"chef",hatColor:"#fff8ef",shirt:"#fffaf0",shirt2:"#106682",garment:"apron",pants:"#2e4257",shoe:"#412920",build:"slim",head:"lonjong",eyeSize:1.12,eyeGap:1.17,eyeHigh:.46,lids:.04,mouthW:.91,brow:"lurus",face:"ricks"};
const burhan:Person={role:"koki",skin:"#ffffff",hair:"keriting",hairColor:"#36190c",hat:"chef",hatColor:"#fffcf6",shirt:"#fff4dc",shirt2:"#cf3a28",garment:"apron",pants:"#44344b",shoe:"#352920",build:"normal",head:"lebar",eyeSize:.91,eyeGap:.88,eyeHigh:-.52,lids:.24,mouthW:1.23,brow:"tebal",mark:"tahi",face:"ricks"};
const tamu:Person={build:"normal",role:"warga",skin:"#ffffff",hair:"belah",hairColor:"#191822",shirt:"#49396f",shirt2:"#fad780",garment:"buttons",pants:"#272441",shoe:"#221e24",head:"lancip",eyeSize:1.04,eyeHigh:.05,lids:.38,mouthW:1.1,brow:"lengkung",face:"ricks"};
const members:Member[]=[{name:"doni",person:doni,at:[-.72,0],seed:91,W:.49},{name:"burhan",person:burhan,at:[.72,0],seed:49,W:.52},{name:"tamu",person:tamu,at:[0,-1.1],seed:85,W:.47},
{name:"kurir",person:{...tamu,shirt:"#ec6437",head:"bulat",hair:"acak",eyeGap:1.2,brow:"tebal",lids:.06},at:[-4.1,5.65],seed:23},
{name:"asisten",person:{...tamu,shirt:"#227753",head:"lebar",hair:"sapuan",eyeHigh:.74,mouthW:.82,lids:.12},at:[4.1,6.72],seed:42},
{name:"kasir",person:{...tamu,shirt:"#e9b949",head:"lonjong",hair:"undercut",eyeSize:.86,brow:"garis",mark:"tahi",eyeGap:.85},at:[-4.1,3.93],seed:37},
{name:"pembeli",person:{...tamu,shirt:"#912353",head:"lancip",hair:"jambul",eyeSize:1.19,eyeHigh:-.78,mouthW:1.27,lids:.19},at:[4.1,4.86],seed:86}];
export const SOLIDS:Solid[]=[{id:"meja",x:[-1.45,1.45],z:[.36,.99]},{id:"oven",x:[-3.1,-1.55],z:[-2.5,-1.6]},{id:"rak",x:[.8,3.3],z:[-2.5,-1.8]},{id:"tembok",x:[-12,12],z:[-2.7,-2.51]}];
export const FILLED=[{x:[-4.9,4.9],z:[1.18,11]},{x:[-12,12],z:[-12,-1.6]},{x:[-12,-2],z:[-2,8]},{x:[2.7,12],z:[-2,8]}];
export const MOVERS=[1,-1].map(d=>({id:"troli"+d,at:(t:number):[number,number]=>[d*(Math.max(-4.1,Math.min(4.1,t-36.82))+.52),d===1?5.65:6.72]}));
const say=(a:number,b:number):Beat[]=>[{t:wa(a),face:"talk",dur:wb(b)-wa(a)},{t:wa(a),talk:words.slice(a,b+1).map(w=>[w.a,w.b,w.w])}];
export const bx=(t:number)=>2.15-1.43*unit(t,wa(113),2.62);
export const knife=(t:number)=>1.19-.4*unit(t,wa(76),.74)+.46*unit(t,wa(79),.53);
const grip=(a:number,b:number,f:(t:number)=>Pt):Beat=>({t:wa(a),dur:wa(b)-wa(a),operate:{grip:f,lean:()=>3,height:()=>1,stance:.3}});
const tracks:Record<string,Beat[]>={
kurir:[{t:32.72,walk:[4.1,5.65],dur:8.2}],asisten:[{t:32.72,walk:[-4.1,6.72],dur:8.2}],kasir:[{t:32,walk:[4.1,3.93],dur:8.2}],pembeli:[{t:33.5,walk:[-4.1,4.86],dur:8.2}],
doni:[{t:0,attend:[-.72,1.17,.62]},grip(0,5,t=>[-.56,1.3,.38]),{t:wa(5),attend:"tamu"},{t:wa(9),stance:"chest"},{t:wa(15),attend:"burhan"},{t:wa(22),attend:[-.72,.95,.6]},grip(24,31,t=>[-.37-.12*unit(t,wa(27),.8),.86,.42]),grip(34,37,t=>[-.56,.91+.39*unit(t,wa(34),.7),.4]),{t:wa(37),attend:"burhan"},{t:wa(51),attend:[.72,1,.62]},{t:wa(61),face:"surprise",dur:1.5},{t:wa(66),attend:[-.72,1.2,.6]},grip(68,71,t=>[-.52,1.3-.44*unit(t,wa(69),1),.42]),{t:wa(74),attend:"tamu"},{t:wa(84),stance:"hip"},{t:wa(110),hop:.09,dur:.49},{t:wa(113),attend:"burhan"},{t:wa(122),stance:"chest"}],
burhan:[{t:0,attend:"doni"},{t:wa(7),attend:"tamu"},{t:wa(10),stance:"hip"},{t:wa(15),attend:"doni"},{t:wa(16),face:"laugh",dur:.8},{t:wa(16),hop:.08,dur:.43,laugh:false},...say(17,21),{t:wa(18),point:[-.72,1.2,.62],dur:1.35},{t:wa(37),attend:[.72,1,.63]},grip(37,42,t=>[.8,1.15-.25*unit(t,wa(38),.72),.39]),...say(42,45),{t:wa(42),attend:"doni"},{t:wa(44),stance:"chest"},{t:wa(46),attend:[.72,1.1,.65]},{t:wa(56),face:"surprise",dur:3.45},{t:wa(59),body:"crouch",dur:3.49},{t:wa(66),walk:[1.79,0],dur:1.6},{t:wa(69),attend:"doni"},{t:wa(76),attend:[.72,.9,.62]},{t:wa(81),face:"surprise",dur:1.28},{t:wa(86),walk:[2.15,0],dur:1.2},{t:wa(113),walk:[.72,0],dur:2.62},{t:wa(113),attend:"doni"},{t:wa(113),dur:LOOP_AT-wa(113),operate:{grip:t=>[bx(t), .905,.37],lean:()=>2,height:()=>1}},...say(120,124)],
tamu:[{t:0,attend:"doni"},{t:wa(10),point:[-.3,1,.1],dur:1.2},{t:wa(37),attend:"burhan"},{t:wa(67),walk:[.72,0],dur:2.7},{t:wa(72),attend:[.72,.89,.65]},grip(74,80,t=>[.72,knife(t),.37]),{t:wa(81),face:"surprise",dur:1.58},{t:wa(86),walk:[0,-1.1],dur:2.5},{t:wa(110),attend:"doni"},{t:wa(111),point:[-.72,1,0],dur:1.53}]
};
export const cast=makeCast(members,tracks,SOLIDS);
const cam=(x:number,y:number,z:number,w:number,size:Size,angle:Angle,side:number)=>frame({pos:V(x,y,z),h:size==="insert"?.25:1.53},size,angle,{side,w});
const shot=(i:number,target:string,a:ReturnType<typeof frame>,zoom=-.045):Shot=>({from:wa(i),target,a,b:dolly(a,zoom),ease:zoom<0?"lin":"io"});
const duo=cam(0,0,.2,2.24,"medium","eye",0),D=cam(-.72,.12,0,0,"close","threeq",-60),B=cam(.72,.11,0,0,"close","eye",29);
const loaf=(x:number,y=1,w=.67,angle:Angle="threeq",side=0)=>cam(x,y-.125,.65,w,"insert",angle,side);
export const HOOK_CAM=cam(-.72,.24,.31,1.03,"medium","threeq",-47);
export const shots:Shot[]=[
shot(0,"Doni menggantung",HOOK_CAM),shot(3,"panettone terbalik",loaf(-.72,1.14,.79,"low",-11)),shot(5,"Doni",D),shot(7,"Pak Burhan",B),shot(9,"berebut pesanan",duo),shot(11,"seratus roti",cam(1.84,1,-2.06,1.5,"insert","eye",0)),shot(14,"hotel",cam(0,.06,-1.1,0,"close","eye",0)),
shot(15,"Burhan ngakak",B,.07),shot(17,"roti Doni",duo),shot(19,"ejekan",B),shot(22,"Doni diam",D),shot(24,"dua tusuk bambu",loaf(-.72,.94,1.24,"high",0)),shot(27,"menembus dasar",loaf(-.72,.88,.96,"eye",12)),shot(31,"oven",cam(-2.3,.65,-1.6,1.66,"insert","eye",0)),shot(34,"Doni membalik",HOOK_CAM),shot(36,"menggantung",loaf(-.72,1.15,.82,"threeq",-20)),
shot(37,"Burhan menaruh",cam(.72,0,.28,1.26,"medium","threeq",-22)),shot(39,"rak",loaf(.72,1,.81,"high",20)),shot(42,"pamer",B),shot(44,"tinggi",duo),shot(46,"puncak",loaf(.72,1.12,.6,"high",24)),shot(51,"satu kismis",loaf(.72,1.18,.39,"high")),shot(53,"perlahan",loaf(.72,1.12,.49,"threeq",-14),.07),shot(55,"turun",loaf(.72,1.02,.49,"high",17)),shot(57,"Burhan",B),shot(59,"jongkok",cam(.71,-.12,.22,1.22,"medium","threeq",27)),shot(60,"kismis hilang",loaf(.72,1,.53,"eye",0)),shot(63,"bibir cetakan",loaf(.72,.99,.67,"threeq",-16)),
shot(66,"pagi di toko",cam(0,0,1.8,4,"aerial","high",0)),shot(68,"Doni membalik roti",HOOK_CAM),shot(71,"membulat",loaf(-.72,1.04,.67,"high",14)),shot(74,"petugas hotel",cam(.72,.08,.16,1.18,"medium","threeq",-14)),shot(76,"membelah",loaf(.72,.94,.73,"high",25)),shot(79,"terbuka",loaf(.72,.97,.7,"high")),shot(81,"kismis ditemukan",loaf(.72,.94,.53,"high",37)),shot(84,"dasar cekungan",loaf(.84,.92,.42,"high",44)),shot(86,"panettone",duo),
shot(110,"Doni menang",cam(-.58,.26,0,1.45,"medium","threeq",-39)),shot(113,"Burhan datang",cam(.56,.14,.25,3.54,"wide","eye",0)),shot(116,"roti panas",cam(1,.22,.27,1.7,"medium","threeq",26)),shot(120,"Don",duo),shot(121,"kelelawarmu",B),shot(123,"minta tempat",duo,.03)
];
export const outroShots:Shot[]=[{from:0,target:"balik ke awal",a:HOOK_CAM}];
