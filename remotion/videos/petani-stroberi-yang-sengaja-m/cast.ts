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
 {from:0,target:"Hasan membuka aliran",size:"medium",a:cam(2.4568,1.5507,3.0455,0.71,0.85,0.25),b:cam(2.1045,1.5734,3.2389,0.79,0.74,0.42),ease:"io"},
 {from:1.2,target:"semprotan ke kelopak",size:"insert",a:cam(1.8116,1.3648,1.5416,0.94,0.79,0.67),b:cam(1.0395,0.9981,1.7165,0.69,0.5,1),ease:"io"},
 {from:3.68,target:"dua kebun",size:"medium",a:cam(-1.982,1.968,4.0186,0.24,0.86,0.17),b:cam(-1.8713,1.8875,4.0774,-0.2,0.9,0.14),ease:"lin"},
 {from:5.58,target:"pesanan toko",size:"insert",a:cam(4.9599,2.2343,2.2681,4,1.07,0.3),b:cam(4.5346,2.151,1.9453,4,1.07,0.3),ease:"io"},
 {from:7,target:"Wira mengejek",size:"close",a:cam(-1.7593,0.7739,2.0593,-0.71,1.14,0),b:cam(-1.1268,0.9779,1.8054,-0.71,1.14,0),ease:"io"},
 {from:8.9,target:"arah telunjuk",size:"medium",a:cam(1.4312,1.6508,3.7536,-0.24,1,0),b:cam(1.459,1.6541,4.3611,0.12,0.89,0.24),ease:"io"},
 {from:10.42,target:"wajah ke kedua tangan",size:"close",a:cam(-0.5467,1.3237,1.6412,0.69,1.18,0),b:cam(-0.0306,1.1937,1.8454,0.69,0.8,0.3),ease:"io"},
 {from:11.98,target:"putaran katup",size:"insert",a:cam(0.5624,1.2471,1.2078,0.69,0.8,0.3),b:cam(0.9398,1.0627,1.0688,0.69,0.8,0.3),ease:"io"},
 {from:13.04,target:"etalase",size:"medium",a:cam(2.3167,1.6433,2.9938,4,0.91,0.3),b:cam(2.8544,1.9107,2.9988,4,1.07,0.3),ease:"io"},
 {from:14.98,target:"hiasan stroberi",size:"insert",a:cam(4.084,2.3094,0.7762,4,1.4,0.3),b:cam(4.5116,2.3002,1.1187,4,1.4,0.3),ease:"io"},
 {from:16.14,target:"susunan peti",size:"medium",a:cam(-1.0319,1.1968,3.0175,-2.45,0.45,0.11),b:cam(-1.59,1.8335,2.9229,-2.45,0.99,0.11),ease:"io"},
 {from:17.86,target:"bibir peti kosong",size:"insert",a:cam(-2.13,2.3501,1.0835,-2.13,1.28,0.12),b:cam(-2.2195,2.3121,0.685,-2.13,1.28,0.12),ease:"io"},
 {from:19.24,target:"turun ke dua kebun",size:"wide",a:cam(-1.1038,4.4773,5.1928,0,1.16,0),b:cam(-0.513,3.2835,5.0005,0,0.89,0.12),ease:"lin"},
 {from:21.48,target:"udara dingin",size:"close",a:cam(1.8125,0.7391,1.545,0.69,1.18,0),b:cam(1.7302,0.9795,2.0415,0.69,1.18,0),ease:"io"},
 {from:22.68,target:"dari pipa ke air",size:"insert",a:cam(1.555,0.654,1.6514,0.98,0.46,0.57),b:cam(1.4483,0.9388,1.4148,0.98,0.68,0.57),ease:"io"},
 {from:24.16,target:"air jatuh",size:"close",a:cam(0.3083,1.1889,2.195,0.88,0.78,0.78),b:cam(0.0675,0.9172,2.1229,0.69,0.5,1),ease:"io"},
 {from:25.12,target:"butir menyatu",size:"insert",a:cam(0.3966,0.9402,1.3328,0.68,0.54,0.97),b:cam(0.646,0.9514,1.2276,0.69,0.55,0.95),ease:"io"},
 {from:27.52,target:"beban pada tangkai",size:"close",a:cam(1.8451,0.4439,1.9354,0.69,0.34,1),b:cam(1.1937,0.6101,2.0214,0.58,0.4,1),ease:"io"},
 {from:28.68,target:"es di ujung kelopak",size:"insert",a:cam(0.6291,0.8603,1.5616,0.58,0.48,1),b:cam(0.2834,0.816,1.734,0.58,0.48,1),ease:"io"},
 {from:30.8,target:"kelopak Wira",size:"insert",a:cam(-1.0066,0.836,1.734,-0.71,0.5,1),b:cam(-1.328,1.208,1.6628,-0.71,0.5,1),ease:"io"},
 {from:31.88,target:"bunga ke senyum",size:"medium",a:cam(-2.2968,1.2638,2.7541,-0.71,0.69,0.57),b:cam(-1.9464,1.3242,2.3253,-0.71,1.14,0),ease:"io"},
 {from:33.26,target:"Wira menunjuk truk",size:"close",a:cam(-0.3059,0.7622,1.9011,-0.71,1.14,0),b:cam(0.0402,0.9789,2.1788,-0.71,1.14,0),ease:"io"},
 {from:34.12,target:"peti di depan bak",size:"medium",a:cam(-3.836,1.4616,2.7168,-2.45,0.78,0.11),b:cam(-3.4081,2.0766,3.4856,-2.68,0.91,-0.26),ease:"lin"},
 {from:36.48,target:"putaran sprinkler",size:"insert",a:cam(1.6746,1.2735,1.2178,0.98,0.68,0.57),b:cam(1.1419,1.2939,1.0401,0.98,0.68,0.57),ease:"io"},
 {from:38.2,target:"aliran putus",size:"close",a:cam(1.8362,1.0003,2.268,0.87,0.77,0.66),b:cam(1.2168,1.0574,2.065,0.98,0.68,0.57),ease:"io"},
 {from:39.5,target:"kepala macet",size:"insert",a:cam(0.7937,1.0177,1.0554,0.98,0.68,0.57),b:cam(0.8686,0.875,1.0939,0.98,0.68,0.57),ease:"io"},
 {from:40.32,target:"ikuti langkah Hasan",size:"medium",a:cam(2.6678,1.2799,2.6924,1.58,0.82,0),b:cam(1.8578,1.2799,2.6924,0.77,0.82,0),ease:"lin"},
 {from:41.24,target:"rahang kunci",size:"insert",a:cam(0.1874,1.0646,1.0739,0.69,0.8,0.3),b:cam(0.5262,1.2069,0.957,0.69,0.8,0.3),ease:"io"},
 {from:42.44,target:"teriakan Wira",size:"close",a:cam(-1.9352,1.6057,1.8165,-0.71,1.14,0),b:cam(-1.0161,1.3877,1.7359,-0.71,1.14,0),ease:"io"},
 {from:44.24,target:"Wira dan Hasan",size:"medium",a:cam(-1.2936,1.8027,4.2877,-0.11,0.89,0.16),b:cam(-1.7069,1.5285,4.4357,0.17,0.88,0.22),ease:"io"},
 {from:46.8,target:"pancaran kembali",size:"insert",a:cam(1.4428,0.4623,1.3106,0.98,0.68,0.57),b:cam(1.1263,0.6956,1.9368,0.85,0.76,0.74),ease:"io"},
 {from:47.7,target:"Hasan duduk",size:"medium",a:cam(2.8094,1.2808,2.0283,0.69,0.88,0.12),b:cam(2.0799,1.1563,2.2702,0.69,0.52,0.13),ease:"io"},
 {from:50.08,target:"es lepas",size:"insert",a:cam(-0.0575,0.9076,1.6602,0.58,0.44,1),b:cam(0.5609,0.9979,1.3974,0.69,0.5,1),ease:"io"},
 {from:51.48,target:"ikuti Wira",size:"medium",a:cam(-1.7147,1.6027,3.1503,-0.37,0.9,0.13),b:cam(-0.7978,1.3657,3.1413,0.28,0.81,0.18),ease:"io"},
 {from:53.22,target:"tatapan turun",size:"close",a:cam(1.7365,1.2442,1.5513,0.13,0.97,0),b:cam(1.6791,1.2083,2.0846,0.47,0.67,0.48),ease:"io"},
 {from:54.24,target:"jantung kuning",size:"insert",a:cam(0.9567,1.258,1.6283,0.69,0.5,1),b:cam(0.7174,0.7853,1.4222,0.69,0.51,1.03),ease:"io"},
 {from:55.68,target:"lintasi dua bedeng",size:"medium",a:cam(0.69,1.4702,3.8176,0.69,0.5,1),b:cam(-0.56,1.4802,3.8176,-0.56,0.51,1),ease:"lin"},
 {from:57.28,target:"Wira menyeberang",size:"medium",a:cam(0.9995,1.6275,2.739,-0.22,0.88,0),b:cam(0.1333,1.3604,2.7854,-0.71,0.83,0.19),ease:"io"},
 {from:58.4,target:"lihat dari samping",size:"insert",a:cam(0.3493,0.8007,1.4066,-0.71,0.41,1),b:cam(-0.1599,0.8761,1.5899,-0.71,0.5,1),ease:"io"},
 {from:60.46,target:"pusat yang rusak",size:"close",a:cam(-0.5489,0.9295,2.3121,-0.71,0.5,1),b:cam(-0.9522,0.8087,2.049,-0.71,0.5,1),ease:"io"},
 {from:61.52,target:"tahan pusat hitam",size:"insert",a:cam(-0.6831,0.7796,1.4141,-0.71,0.51,1.03)},
 {from:64.4,target:"kaget",size:"close",a:cam(0.1706,1.1698,1.4655,-0.71,1.14,0),b:cam(-0.0002,1.6191,1.9502,-0.71,1.14,0),ease:"io"},
 {from:65.32,target:"jaringan mati",size:"insert",a:cam(-0.8833,1.0472,1.3259,-0.71,0.5,1),b:cam(-0.7338,1.2674,1.3408,-0.71,0.5,1),ease:"io"},
 {from:66.8,target:"Wira dan bedeng kosong",size:"medium",a:cam(-2.1851,1.4755,2.6467,-0.71,0.59,0.54),b:cam(-1.9917,1.6835,3.879,-0.71,0.59,0.54),ease:"io"},
 {from:69.26,target:"tetes dari penyiram",size:"close",a:cam(2.0892,0.8577,1.846,0.98,0.68,0.57),b:cam(1.3879,1.1775,2.023,0.83,0.81,0.77),ease:"io"},
 {from:70.56,target:"tetes mencapai kelopak",size:"insert",a:cam(1.1163,1.1006,1.2531,0.79,0.8,0.82),b:cam(0.7959,0.9353,1.2675,0.69,0.61,0.96),ease:"io"},
 {from:72.04,target:"panas dari titik beku",size:"insert",a:cam(0.6542,0.9522,1.1859,0.69,0.6,0.96),b:cam(0.2668,0.961,1.6044,0.69,0.5,1),ease:"io"},
 {from:74.08,target:"air baru terus datang",size:"close",a:cam(1.8216,0.7573,1.8222,0.69,0.46,1),b:cam(1.655,1.0764,2.1717,0.84,0.67,0.76),ease:"io"},
 {from:75.92,target:"suhu di permukaan",size:"insert",a:cam(0.9588,1.2329,1.5055,0.69,0.5,1),b:cam(0.7274,0.8486,1.5354,0.69,0.5,1),ease:"io"},
 {from:78.98,target:"katup dan penyiram",size:"medium",a:cam(-0.6237,1.2697,2.4563,0.69,0.82,0.27),b:cam(0.4309,1.2882,2.7725,0.98,0.68,0.57),ease:"io"},
 {from:80.34,target:"kehilangan panas",size:"insert",a:cam(1.2648,0.7012,1.4025,0.69,0.5,1),b:cam(1.1879,1.1041,1.8287,0.69,0.5,1),ease:"io"},
 {from:82.1,target:"buah matang",size:"insert",a:cam(-1.8997,1.6421,0.6107,-2.17,1.34,0.21),b:cam(-2.1163,2.5212,1.0024,-2.28,1.34,0.16),ease:"io"},
 {from:83.78,target:"hasil sepuluh peti",size:"medium",a:cam(-1.4227,1.8208,2.748,-2.42,0.97,0.15),b:cam(-1.5328,1.4268,3.3088,-2.45,0.78,0.11),ease:"io"},
 {from:84.8,target:"Hasan menang",size:"close",a:cam(-0.3281,0.8948,2.0875,0.69,1.18,0),b:cam(0.0915,1.0727,1.9577,0.69,1.18,0),ease:"io"},
 {from:85.68,target:"toko menerima panen",size:"insert",a:cam(5.0291,2.0747,1.8847,4,1.07,0.3),b:cam(4.8318,2.1054,2.3588,4,1.07,0.3),ease:"io"},
 {from:86.74,target:"teras malam",size:"medium",a:cam(-2.2716,1.6303,3.2647,-0.31,0.89,0),b:cam(-1.4094,1.3646,3.1928,-0.31,0.89,0),ease:"io"},
 {from:88.28,target:"ketuk pintu",size:"close",a:cam(-1.3489,1.2923,1.8847,-0.47,1,0),b:cam(-0.5482,1.2028,1.962,-0.38,1,0.04),ease:"io"},
 {from:89.8,target:"pintu terbuka",size:"medium",a:cam(0.8837,1.7262,4.1576,0,0.9,0),b:cam(0.4265,1.4734,4.0576,0,0.9,0),ease:"io"},
 {from:91.04,target:"minta belajar",size:"close",a:cam(-1.3835,1.3574,1.9559,-0.71,1.14,0),b:cam(-0.8312,1.2311,1.7334,-0.71,1.14,0),ease:"io"},
 {from:92.26,target:"reaksi bersama",size:"medium",a:cam(-0.5827,1.3401,4.1462,0,0.9,0),b:cam(-0.3841,1.5193,4.3899,0,0.9,0),ease:"io"},
 {from:92.96,target:"loop",size:"medium",a:cam(2.4568,1.5507,3.0455,0.71,0.85,0.25)},
];
export const outroShots:Shot[]=[{from:0,target:"loop",a:shots[0].a}];
