import type {Person} from "../../src/ricks3/draw.ts";
import {makeCast,type Member,type Beat,type Pt,type Solid} from "../../src/ricks3/act.ts";
import {V,type Cam,type Shot} from "../../src/ricks3/core.ts";
import words from "./words.json";
export const wa=(i:number)=>words[i].a,LOOP_AT=words[215].b,TOTAL=LOOP_AT+.7;
export const ramp=(t:number,a:number,b:number)=>Math.min(1,Math.max(0,(t-wa(a))/(wa(b)-wa(a))));
const hasan:Person={role:"petani",face:"ricks",skin:"#ffffff",hair:"belah",hairColor:"#231833",hat:"caping",hatColor:"#ffc858",shirt:"#ff5c22",shirt2:"#153a49",garment:"buttons",pants:"#153952",shoe:"#602c23",build:"slim",head:"kotak",eyeGap:1.14,brow:"tebal"};
const wira:Person={role:"warga",face:"ricks",skin:"#ffffff",hair:"keriting",hairColor:"#321b23",hat:"beanie",hatColor:"#bf1852",shirt:"#08a89e",shirt2:"#ffcb47",garment:"jacket",pants:"#342053",shoe:"#c55524",build:"round",head:"bulat",eyeSize:1.09,eyeGap:.91,mark:"bintik",brow:"lengkung"};
const members:Member[]=[{name:"hasan",at:[.69,0],W:.49,seed:64,person:hasan},{name:"wira",at:[-.71,0],W:.47,seed:193,person:wira}];
members.push({name:"kurir",at:[-1.39,-2.52],W:.46,seed:47,person:{role:"warga",face:"ricks",skin:"#ffffff",head:"lonjong",eyeHigh:.48,eyeGap:1.23,brow:"pendek",hair:"cepak",hairColor:"#302233",shirt2:"#323040",build:"normal",hat:"cap",hatColor:"#524be3",shirt:"#df8816",garment:"tee",pants:"#48263e",shoe:"#763b24"}},{name:"pembeli",at:[1.36,-2.61],W:.43,seed:82,person:{role:"warga",face:"ricks",skin:"#ffffff",hair:"belah",hairColor:"#3d2018",shirt2:"#ffbb88",build:"slim",eyeSize:.79,lids:.26,mouthW:1.28,shirt:"#9747b5",garment:"buttons",pants:"#24498b",shoe:"#242648"}});
const say=(i:number,j:number):Beat[]=>[{t:wa(i),face:"talk",dur:words[j].b-wa(i)},{t:wa(i),talk:words.slice(i,j+1).map(w=>[w.a,w.b,w.w])}];
export const angle=(t:number)=>ramp(t,24,28)*.81-ramp(t,96,108)*1.45;
export const grip=(t:number,d:number):Pt=>[.69+d*.15*Math.cos(angle(t)),.8+d*.15*Math.sin(angle(t)),.29];
const valve=(i:number,j:number):Beat=>({t:wa(i),dur:wa(j)-wa(i),operate:{grip:t=>grip(t,1),gripL:t=>grip(t,-1),lean:()=>5,height:()=>1}});
export const SOLIDS:Solid[]=[{id:"tap",x:[.48,.9],z:[.28,.55]},{id:"fence",x:[-4,4],z:[-2,-1.8]}];
const tracks:Record<string,Beat[]>={
 kurir:[{t:0,attend:"pembeli"},{t:18,walk:[-.46,-2.52],dur:2}],pembeli:[{t:0,attend:"kurir"},{t:19,point:"hasan",dur:1.2}],
 hasan:[{t:0,attend:[.69,.6,.8]},valve(0,7),{t:wa(7),attend:"wira"},{t:wa(12),stance:"hip"},{t:wa(22),attend:[.69,.8,.3]},valve(23,29),{t:wa(37),point:"wira",dur:1},{t:wa(46),attend:[0,3,1]},{t:wa(54),attend:[.69,.3,.9]},{t:wa(70),walk:[1.64,0],dur:2},{t:wa(90),face:"surprise",dur:2},{t:wa(94),walk:[.69,0],dur:wa(97)-wa(94)},valve(97,112),{t:wa(112),body:"sit",seat:.18,dur:wa(116)-wa(112)},{t:wa(120),attend:"wira"},{t:wa(129),face:"laugh",dur:1.2},{t:wa(196),hop:.11,dur:.52},{t:wa(208),attend:"wira"},{t:wa(214),face:"laugh",dur:1}],
 wira:[{t:0,attend:"hasan"},{t:wa(11),stance:"hip"},{t:wa(16),face:"laugh",dur:1},{t:wa(16),hop:.1,dur:.64,laugh:true},...say(18,22),{t:wa(19),point:[.69,.4,1],dur:1.42},{t:wa(40),stance:"chest"},{t:wa(55),attend:[.69,.3,1]},{t:wa(74),face:"laugh",dur:1.1},{t:wa(79),point:[-2,.7,0],dur:1.65},{t:wa(93),attend:"hasan"},...say(101,107),{t:wa(104),point:"hasan",dur:1.25},{t:wa(117),walk:[.13,0],dur:1.55},{t:wa(122),attend:[.69,.3,1]},{t:wa(123),body:"stoop",dur:1.6},{t:wa(130),attend:[-.71,.3,1]},{t:wa(131),walk:[-.71,0],dur:1.31},{t:wa(144),face:"surprise",dur:3},{t:wa(151),body:"stoop",dur:1.9},{t:wa(201),attend:"hasan"},{t:wa(205),point:[-.25,1,0],dur:1.05},...say(210,215),{t:wa(212),stance:"chest"}]};
export const cast=makeCast(members,tracks,SOLIDS);
const cam=(x:number,y:number,z:number,u:number,v:number,w:number):Cam=>({pos:V(x,y,z),look:V(u,v,w),fov:51});
export const shots:Shot[]=[
 {from:0,target:"Hasan",a:cam(0.0288,1.3172,3.3916,0.69,0.83,0.19),b:cam(0.0883,1.2734,3.1035,0.69,0.83,0.19),ease:"lin"},
 {from:1.2,size:"close",target:"es",a:cam(0.8,0.71,2.11,0.69,0.48,1.0),b:cam(0.5908,0.71,1.779,0.69,0.48,1.0),ease:"io"},
 {from:3.68,target:"kontrak",a:cam(0,1.6264,4.4896,0,0.87,0),b:cam(0,1.5583,4.0855,0,0.87,0),ease:"io"},
 {from:4.64,size:"close",target:"Wira",a:cam(-0.43,1.27,1.84,-0.71,1.12,0),b:cam(-0.4552,1.2565,1.6744,-0.71,1.12,0),ease:"lin"},
 {from:5.58,size:"medium",target:"kue",a:cam(4.3936,1.4168,3.3176,4,0.81,0.3),b:cam(4.3582,1.3622,3.046,4,0.81,0.3),ease:"io"},
 {from:7,size:"close",target:"tertawa",a:cam(-0.43,1.27,1.84,-0.71,1.12,0),b:cam(-0.4552,1.2565,1.6744,-0.71,1.12,0),ease:"io"},
 {from:8.9,target:"ejek",a:cam(0,1.6264,4.4896,0,0.87,0),b:cam(0,1.5583,4.0855,0,0.87,0),ease:"lin"},
 {from:10.42,size:"close",target:"Hasan",a:cam(0.4284,1.2272,2.0056,0.69,1.14,0),b:cam(0.4519,1.2194,1.8251,0.69,1.14,0),ease:"io"},
 {from:11.12,target:"keran",a:cam(0.996,1.0312,1.5712,0.69,0.8,0.32),b:cam(0.9685,1.0104,1.4586,0.69,0.8,0.32),ease:"io"},
 {from:13.04,target:"toko",a:cam(4.3936,1.4168,3.3176,4,0.81,0.3),b:cam(4.3582,1.3622,3.046,4,0.81,0.3),ease:"lin"},
 {from:13.98,target:"stroberi",a:cam(4,1.5858,1.7352,4,1.11,0.3),b:cam(4,1.543,1.606,4,1.11,0.3),ease:"io"},
 {from:14.98,size:"medium",target:"pengantin",a:cam(4.3936,1.4168,3.3176,4,0.81,0.3),b:cam(4.3582,1.3622,3.046,4,0.81,0.3),ease:"io"},
 {from:16.14,target:"kirim",a:cam(-3.2474,1.7241,3.7248,-2.42,0.68,0.1),b:cam(-3.1729,1.6301,3.3986,-2.42,0.68,0.1),ease:"lin"},
 {from:17.26,target:"kontrak",a:cam(-2.5,1.48,1.69,-2.45,1,.11),b:cam(-2.35,1.43,1.55,-2.45,1,.11),ease:"io"},
 {from:19.24,size:"wide",target:"malam",a:cam(0,4.12,5.2,0,1.75,0),b:cam(0,3.93,4.94,0,1.75,0),ease:"io"},
 {from:20.48,size:"close",target:"suhu",a:cam(0.4284,1.2272,2.0056,0.69,1.14,0),b:cam(0.4519,1.2194,1.8251,0.69,1.14,0),ease:"lin"},
 {from:21.48,target:"beku",a:cam(1.1688,0.8234,1.6556,0.98,0.67,0.57),b:cam(1.1518,0.8096,1.5579,0.98,0.67,0.57),ease:"io"},
 {from:22.68,size:"close",target:"tetes",a:cam(0.8,0.71,2.11,0.69,0.48,1.0),b:cam(0.7901,0.71,2.027,0.69,0.48,1.0),ease:"io"},
 {from:24.16,size:"medium",target:"kebun",a:cam(0.0288,1.3172,3.3916,0.69,0.83,0.19),b:cam(0.0883,1.2734,3.1035,0.69,0.83,0.19),ease:"lin"},
 {from:25.12,target:"butir",a:cam(0.5908,1.04,1.49,0.69,0.48,1),b:cam(0.5997,0.98,1.44,0.69,0.48,1),ease:"io"},
 {from:25.84,size:"close",target:"kelopak",a:cam(0.8,0.71,2.11,0.69,0.48,1.0),b:cam(0.5908,0.71,1.779,0.69,0.48,1.0),ease:"io"},
 {from:27.52,target:"tangkai",a:cam(0.294,0.975,2.2144,0.69,0.48,1),b:cam(0.3296,0.9304,2.1051,0.69,0.48,1),ease:"lin"},
 {from:28.68,size:"close",target:"beban",a:cam(0.8,0.71,2.11,0.69,0.48,1.0),b:cam(0.7901,0.71,2.027,0.69,0.48,1.0),ease:"io"},
 {from:30.8,size:"close",target:"putih",a:cam(-0.6,0.71,2.11,-0.71,0.48,1.0),b:cam(-0.6099,0.71,2.027,-0.71,0.48,1.0),ease:"io"},
 {from:31.88,target:"bersih",a:cam(-0.8092,0.72,1.5888,-0.71,0.48,1),b:cam(-0.8003,0.6984,1.5358,-0.71,0.48,1),ease:"lin"},
 {from:33.26,size:"close",target:"bangga",a:cam(-0.43,0.66,1.84,-0.71,1.12,0),b:cam(-0.4552,0.72,1.6744,-0.71,1.12,0),ease:"io"},
 {from:34.12,target:"peti",a:cam(-3.2474,1.7241,3.7248,-2.42,0.68,0.1),b:cam(-3.1729,1.6301,3.3986,-2.42,0.68,0.1),ease:"io"},
 {from:35.14,target:"truk",a:cam(-2.88,1.3804,3.5688,-2.88,0.87,-0.7),b:cam(-2.88,1.3345,3.1846,-2.88,0.87,-0.7),ease:"lin"},
 {from:36.48,target:"penyiram",a:cam(0.0288,1.3172,3.3916,0.69,0.83,0.19),b:cam(0.0883,1.2734,3.1035,0.69,0.83,0.19),ease:"io"},
 {from:38.2,target:"dekat pagar",a:cam(1.1688,0.8234,1.6556,0.98,0.67,0.57),b:cam(1.1518,0.8096,1.5579,0.98,0.67,0.57),ease:"io"},
 {from:38.96,target:"macet",a:cam(0.996,1.0312,1.5712,0.69,0.8,0.32),b:cam(0.9685,1.0104,1.4586,0.69,0.8,0.32),ease:"lin"},
 {from:40.32,target:"lari",a:cam(.78,1.306,3.14,1.23,0.91,0),b:cam(0.0288,1.3172,3.3916,0.69,0.83,0.19),ease:"io"},
 {from:41.24,target:"kunci",a:cam(0.996,1.0312,1.5712,0.69,0.8,0.32),b:cam(0.9685,1.0104,1.4586,0.69,0.8,0.32),ease:"io"},
 {from:42.44,size:"close",target:"Wira",a:cam(-0.43,1.27,1.84,-0.71,1.12,0),b:cam(-0.4552,1.2565,1.6744,-0.71,1.12,0),ease:"lin"},
 {from:44.24,target:"beku",a:cam(0,1.6264,4.4896,0,0.87,0),b:cam(0,1.5583,4.0855,0,0.87,0),ease:"io"},
 {from:45.38,size:"close",target:"lagi",a:cam(-0.43,1.27,1.84,-0.71,1.12,0),b:cam(-0.4552,1.2565,1.6744,-0.71,1.12,0),ease:"io"},
 {from:46.8,target:"air",a:cam(1.1688,0.8234,1.6556,0.98,0.67,0.57),b:cam(1.1518,0.8096,1.5579,0.98,0.67,0.57),ease:"lin"},
 {from:47.7,size:"medium",target:"lega",a:cam(0.0288,1.3172,3.3916,0.69,0.83,0.19),b:cam(0.0883,1.2734,3.1035,0.69,0.83,0.19),ease:"io"},
 {from:48.7,target:"duduk",a:cam(1.6422,0.924,2.5392,0.69,0.51,0),b:cam(1.5565,0.8867,2.3107,0.69,0.51,0),ease:"io"},
 {from:50.08,size:"close",target:"pagi",a:cam(0.8,0.71,2.11,0.69,0.48,1.0),b:cam(0.7901,0.71,2.027,0.69,0.48,1.0),ease:"lin"},
 {from:51.48,target:"lepas",a:cam(0.5908,0.72,1.5888,0.69,0.48,1),b:cam(0.5997,0.6984,1.5358,0.69,0.48,1),ease:"io"},
 {from:53.22,target:"lihat",a:cam(0.14,1.495,2.3368,0.14,0.86,0),b:cam(0.14,1.4379,2.1265,0.14,0.86,0),ease:"io"},
 {from:54.24,size:"close",target:"tengah",a:cam(0.8,0.71,2.11,0.69,0.48,1.0),b:cam(0.7901,0.71,2.027,0.69,0.48,1.0),ease:"lin"},
 {from:55.28,target:"kuning",a:cam(0.5908,0.72,1.5888,0.69,0.48,1),b:cam(0.5997,0.6984,1.5358,0.69,0.48,1),ease:"io"},
 {from:57.28,target:"periksa",a:cam(0,1.6264,4.4896,0,0.87,0),b:cam(0,1.5583,4.0855,0,0.87,0),ease:"io"},
 {from:58.4,target:"Wira",a:cam(-0.1248,1.2982,3.0336,-0.71,0.79,0.2),b:cam(-0.1775,1.2525,2.7786,-0.71,0.79,0.2),ease:"lin"},
 {from:59.72,size:"close",target:"putih",a:cam(-0.6,0.71,2.11,-0.71,0.48,1.0),b:cam(-0.6099,0.71,2.027,-0.71,0.48,1.0),ease:"io"},
 {from:60.46,target:"pusat",a:cam(-0.8092,0.72,1.5888,-0.71,0.48,1),b:cam(-0.8003,0.6984,1.5358,-0.71,0.48,1),ease:"io"},
 {from:61.52,size:"close",target:"hitam",a:cam(-0.6,0.71,2.11,-0.71,0.48,1.0),b:cam(-0.8092,0.71,1.779,-0.71,0.48,1.0),ease:"lin"},
 {from:64.4,size:"close",target:"beku",a:cam(-0.43,1.27,1.84,-0.71,1.12,0),b:cam(-0.4552,1.2565,1.6744,-0.71,1.12,0),ease:"io"},
 {from:65.32,target:"mati",a:cam(-0.8092,0.72,1.5888,-0.71,0.48,1),b:cam(-0.8003,0.6984,1.5358,-0.71,0.48,1),ease:"io"},
 {from:66.8,size:"medium",target:"layu",a:cam(-0.1248,1.2982,3.0336,-0.71,0.79,0.2),b:cam(-0.1775,1.2525,2.7786,-0.71,0.79,0.2),ease:"lin"},
 {from:67.52,size:"close",target:"buah",a:cam(-0.6,0.71,2.11,-0.71,0.48,1.0),b:cam(-0.6099,0.71,2.027,-0.71,0.48,1.0),ease:"io"},
 {from:69.26,size:"close",target:"rahasia",a:cam(0.8,0.71,2.11,0.69,0.48,1.0),b:cam(0.7901,0.71,2.027,0.69,0.48,1.0),ease:"io"},
 {from:70.56,target:"air",a:cam(0.5908,0.72,1.5888,0.69,0.48,1),b:cam(0.5997,0.6984,1.5358,0.69,0.48,1),ease:"lin"},
 {from:71.2,size:"close",target:"es",a:cam(1.1,.71,2.12,.69,.48,1),b:cam(1.05,.68,2.02,.69,.48,1),ease:"io"},
 {from:72.04,target:"panas",a:cam(0.5908,0.72,1.5888,0.69,0.48,1),b:cam(0.5997,0.6984,1.5358,0.69,0.48,1),ease:"io"},
 {from:74.08,size:"close",target:"tetes",a:cam(0.8,0.71,2.11,0.69,0.48,1.0),b:cam(0.7901,0.71,2.027,0.69,0.48,1.0),ease:"lin"},
 {from:75.1,target:"hangat",a:cam(0.5908,0.72,1.5888,0.69,0.48,1),b:cam(0.5997,0.6984,1.5358,0.69,0.48,1),ease:"io"},
 {from:75.92,size:"close",target:"suhu",a:cam(0.8,0.71,2.11,0.69,0.48,1.0),b:cam(0.7901,0.71,2.027,0.69,0.48,1.0),ease:"io"},
 {from:76.94,target:"nol",a:cam(0.5908,0.72,1.5888,0.69,0.48,1),b:cam(0.5997,0.6984,1.5358,0.69,0.48,1),ease:"lin"},
 {from:78.98,target:"berhenti",a:cam(1.1688,0.8234,1.6556,0.98,0.67,0.57),b:cam(1.1518,0.8096,1.5579,0.98,0.67,0.57),ease:"io"},
 {from:80.34,size:"close",target:"dingin",a:cam(0.8,0.71,2.11,0.69,0.48,1.0),b:cam(0.7901,0.71,2.027,0.69,0.48,1.0),ease:"io"},
 {from:80.88,target:"turun",a:cam(0.5908,0.72,1.5888,0.69,0.48,1),b:cam(0.5997,0.6984,1.5358,0.69,0.48,1),ease:"lin"},
 {from:82.1,target:"panen",a:cam(-3.2474,1.7241,3.7248,-2.42,0.68,0.1),b:cam(-3.1729,1.6301,3.3986,-2.42,0.68,0.1),ease:"io"},
 {from:83.78,size:"insert",target:"peti",a:cam(-2.4,1.9155,1.9952,-2.4,1.04,0.1),b:cam(-2.4,1.8367,1.8246,-2.4,1.04,0.1),ease:"io"},
 {from:84.8,size:"close",target:"Hasan",a:cam(0.4284,1.2272,2.0056,0.69,1.14,0),b:cam(0.4519,1.2194,1.8251,0.69,1.14,0),ease:"lin"},
 {from:85.68,target:"toko",a:cam(4.3936,1.4168,3.3176,4,0.81,0.3),b:cam(4.3582,1.3622,3.046,4,0.81,0.3),ease:"io"},
 {from:86.74,target:"malam",a:cam(0,3.32,5.2,0,0.87,0),b:cam(0,3.1,4.94,0,0.87,0),ease:"io"},
 {from:88.28,target:"ketuk",a:cam(-0.1248,1.2982,3.0336,-0.71,0.79,0.2),b:cam(-0.1775,1.2525,2.7786,-0.71,0.79,0.2),ease:"lin"},
 {from:89.8,target:"minta",a:cam(0,1.6264,4.4896,0,0.87,0),b:cam(0,1.5583,4.0855,0,0.87,0),ease:"io"},
 {from:91.04,size:"close",target:"San",a:cam(-0.43,1.27,1.84,-0.71,1.12,0),b:cam(-0.4552,1.2565,1.6744,-0.71,1.12,0),ease:"io"},
 {from:92.26,target:"serut",a:cam(0,1.6264,4.4896,0,0.87,0),b:cam(0,1.5583,4.0855,0,0.87,0),ease:"lin"},
 {from:92.96,target:"loop",a:cam(0.0288,1.3172,3.3916,0.69,0.83,0.19)}
];
export const outroShots:Shot[]=[{from:0,target:"loop",a:shots[0].a}];
