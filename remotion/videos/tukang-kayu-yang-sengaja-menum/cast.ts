import {makeCast,type Pt,type Beat,type Member,type Solid} from "../../src/ricks3/act.ts";
import type {Person} from "../../src/ricks3/draw.ts";
import {V,dolly,type Cam,type Shot} from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const a=(i:number)=>WORDS[i].a;
export const wa=(w:string,n=0)=>WORDS.filter(x=>x.w===w)[n].a;
export const TOTAL=WORDS.at(-1)!.b+.7,LOOP_IN=a(220);
export const sat=(u:number)=>Math.max(0,Math.min(1,u));
export const sm=(t:number,l:number,r:number)=>{const u=sat((t-l)/(r-l));return u*u*(3-2*u)};
export const T={cut:a(165)-.12,out:a(196)-.12,second:a(140)-.1,pick:a(106)-.45,leave:a(108)-.15,drop:a(129)-.55,reset:a(209)-.15};
export const inside=(t:number)=>t>=T.cut&&t<T.out;
export const P=-.9,D=.9,H=.555,Z=.107;
export const xN=D-.335;
export const lift=(t:number)=>sm(t,T.pick,T.leave)*(1-sm(t,T.drop,a(131)-.38));
export const walkX=(t:number)=>raw.place("diko",Math.min(t,T.drop))[0];
export const box=(t:number):Pt=>{
 const m=lift(t);
 return [walkX(t)+.542*m,H+.102*m+.021*m*Math.sin(10*(t-T.leave))-.555*sm(t,T.drop,a(131)-.38),.045-.29*m];
};
export const parcel=(t:number):Pt=>[.46-.56*sm(t,a(211)-.25,a(214)),.84+.038*Math.cos(6*t),-.225];
export const paper=(t:number):Pt=>[-.12-.47*sm(t,a(201),a(206)),.83+.043*Math.sin(5*t),-.17];
export const plank=(t:number):Pt=>[-.39+1.29*sm(t,a(144)-.21,a(152)),.76-.16*sm(t,a(151),a(154)-.13),-.02];
export const peel=a(100)+.21;
export function thumb(t:number):Pt{
 const rise=sm(t,peel,a(103)),show=sm(t,a(119)-.18,a(121));
 const rub=.053*Math.sin(13*t)*(1-sm(t,peel-.25,peel));
 return [xN-.024-.23*rise+rub,.966+.184*rise+.046*show,Z-.29*rise+.125*show];
}
export const brush=(t:number):Pt=>[xN-.025+.056*Math.cos(t*14),.963,Z];
function wrist(t:number,rub=false):Pt{
 const [x,y,z]=rub?brush(t):thumb(t),f=rub?0:sm(t,peel,a(103));
 return [x,y-.225*Math.sin(f*Math.PI/2),z-.225*Math.cos(f*Math.PI/2)];
}
export const sticker=(t:number):Pt=>{
 const f=1-sm(t,a(70),a(73)+.09);
 return [xN-.024+.28*f,.923+.18*f,Z-.06*f];
};
export const strikes=[a(3)+.05,a(5)+.04,a(29)+.37,a(54)+.05,a(55)-.07,a(81)+.13,a(83)-.07,a(155)+.18,a(159)-.04];
export const hits=(t:number)=>t<a(7)-.18||t>=a(27)-.19&&t<a(32)-.12||t>=a(52)-.39&&t<a(56)-.12||t>=a(78)-.21&&t<a(84)||t>=T.second&&t<a(144)||t>=a(154)-.15&&t<a(163);
export function blow(t:number){
 const test=t>=T.second,ready=t<a(32),left=ready||t>=a(78)&&t<a(84);
 const x=left?P-.225:xN;
 const floor=ready?.65:test?.645:.915;
 const pair=test?7:ready?0:left?5:3;
 const f=(i:number)=>sm(t,strikes[i]-.045,strikes[i]+.02);
 const sink=ready?0:.062*f(pair)+.065*f(pair+1);
 const top=floor+.132-sink;
 let down=0;
 for(const h of strikes)down=Math.max(down,sm(t,h-.26,h)*(1-sm(t,h+.022,h+.34)));
 const prep=ready?.286+.114*sm(t,.29,.98)+.032*Math.sin(t*5):.78+.06*Math.sin(6*t);
 const angle=prep*(1-down);
 const raised=(ready?.016:.06)*(1-down);
 const grip:Pt=[x+.292,top+.099+raised,Z];
 return {x,top,grip,angle,floor,down};
}
const base={skin:"#ffffff",face:"ricks",detail:true,shoe:"#2d202a",hairColor:"#261b2a"} as const;
const parman:Person={...base,face:"ricks",role:"tukang",head:"kotak",eyeForm:"tinggi",eyeGap:1.13,lids:.15,eyeHigh:-.6,eyeSize:.92,mark:"codet",stubble:true,brow:"lurus",hair:"cepak",hat:"bandana",hatColor:"#008885",glasses:true,garment:"vest",shirt:"#ffefa8",shirt2:"#117875",pants:"#293945",rag:"#feb933",build:"normal"};
const diko:Person={...base,face:"ricks",role:"tukang",head:"hati",eyeForm:"bundar",eyeSize:1.18,eyeHigh:.71,lids:.04,eyeGap:.91,mark:"tahi",brow:"tebal",hair:"jabrik",hat:"bandana",hatColor:"#fc5e28",glasses:true,garment:"vest",shirt:"#ffe8a3",shirt2:"#bf312a",pants:"#403040",rag:"#ffb547",mouthW:1.19,build:"slim"};
const boss:Person={...base,face:"ricks",role:"petani",head:"lebar",eyeForm:"pipih",eyeSize:1.1,lids:.24,eyeGap:1.21,brow:"kacang",mark:"lesung",hair:"ikal",hat:"caping",mustache:true,garment:"buttons",shirt:"#524499",shirt2:"#f4cf62",pants:"#283758",build:"round"};
const workers:Person[]=[
 {...base,face:"ricks",role:"warga",head:"berlian",eyeForm:"oval",eyeSize:.85,lids:.34,eyeHigh:.4,brow:"garis",hair:"belah",garment:"vest",shirt:"#f9e598",shirt2:"#ce7131",pants:"#244127",build:"normal"},
 {...base,face:"ricks",role:"warga",head:"pir",eyeForm:"tinggi",eyeSize:1.19,lids:.27,eyeHigh:-.5,eyeGap:.86,mark:"bintik",brow:"lengkung",hair:"jambul",garment:"tee",shirt:"#68922f",shirt2:"#ebda35",pants:"#23353a",build:"normal"},
 {...base,face:"ricks",role:"warga",head:"lonjong",eyeForm:"bundar",lids:.09,eyeGap:1.17,mouthW:.87,mark:"lesung",brow:"pendek",hair:"undercut",garment:"jacket",shirt:"#2599b8",shirt2:"#d7eeee",pants:"#2b3747",build:"normal"},
 {...base,face:"ricks",role:"warga",head:"tegas",eyeForm:"pipih",eyeHigh:.67,lids:.05,eyeGap:.86,mouthW:1.28,brow:"garis",hair:"keriting",garment:"buttons",shirt:"#bc556c",shirt2:"#ffb74e",pants:"#524066",build:"normal"}
];
export const SOLIDS:Solid[]=[
 ...[P,D].map((x):Solid=>({id:"trestle",x:[x-.53,x+.53],z:[-.22,.34]})),
 {id:"sorting",x:[-4.65,3.45],z:[-3.5,-2.8]},
 {id:"pickup",x:[3.22,7.88],z:[-2.66,-.75]},
 ...[-3,3].map((x):Solid=>({id:"post",x:[x-.09,x+.09],z:[-1.69,-1.51]})),
];
export const FILLED=[{x:[-36,36],z:[-29,-3.5]},{x:[-36,36],z:[1,30]},{x:[-36,-2.5],z:[-3.6,2]}];
const op=(t:number,end:number,grip:(t:number)=>Pt,lean=0,carry=false):Beat=>({t:t-.36,dur:end-t+.65,operate:{grip,height:()=>1.08,stance:.34,lean:()=>lean,...(carry?{carry:true as const}:{})}});
const talk=(i:number,j:number):Beat=>({t:a(i)-.04,talk:WORDS.slice(i,j+1).map(x=>[x.a,x.b,x.w.replace(/[^a-z]/ig,"")]),accents:[a(i+1),a(j-1)],seed:j});
const hammer=(t:number)=>blow(t).grip;
const tracks:Record<string,Beat[]>={
 parman:[
 {t:-5,attend:[P-.22,.72,.09]},op(-5,a(7)-.3,hammer,-6,true),{t:-5,face:"focus",dur:8.2},
 {t:a(7),attend:"diko"},{t:a(12),stance:"hip"},{t:a(20),face:"doubt",dur:1.9},
 {t:a(27)-.3,attend:[P-.22,.78,.1]},op(a(27),a(32)-.19,hammer,-4,true),{t:a(32),attend:"tani"},{t:a(47),attend:"diko"},
 {t:a(71),face:"doubt",dur:2.8},op(a(78)-.15,a(84)-.12,hammer,-6),{t:a(78),attend:[P,.94,.02]},{t:a(84),attend:"diko"},{t:a(88),face:"smug",dur:1.7},
 {t:a(96),attend:"tani"},{t:a(111),face:"surprise",dur:1},{t:a(114)-.21,attend:"diko"},talk(116,118),{t:a(115),point:[.34,1.1,.01],hand:"r",lean:7,dur:2.6},
 {t:a(119),face:"laugh",dur:2},{t:a(120),hop:.06,dur:.46,laugh:true},
 {t:a(143),walk:[-.34,-.55],dur:.86},{t:a(144),attend:plank},op(a(144),a(149),plank,7,true),
 {t:a(154),attend:[xN,.7,.1]},{t:a(162),face:"proud",dur:1.2},
 {t:T.out-.8,walk:[P,-.55],dur:.79},{t:T.out,attend:"tani"},op(a(205),a(209)-.41,paper,4),
 {t:T.reset,attend:"diko"},{t:a(219),face:"laugh",dur:1}
 ],
 diko:[
 {t:-5,attend:"parman"},{t:1,stance:"chest"},{t:a(11),face:"smug",dur:2},
 {t:a(18)-1,hop:.11,dur:.85,laugh:true},{t:a(18)-.8,face:"laugh",dur:1.7},talk(20,26),{t:a(22),point:[P,.77,.03],hand:"l",lean:-7,dur:1.3},
 {t:a(32),attend:"tani"},{t:a(47)-.3,attend:[xN,.92,Z]},{t:a(48),face:"focus",dur:3},op(a(52)-.32,a(56)-.24,hammer,-8),
 {t:a(56),face:"worried",dur:3},op(a(62)-.12,a(66),t=>wrist(t,true),-10,true),op(a(69),a(74),sticker,-9,true),
 {t:a(84)-.25,attend:"parman"},{t:a(84),face:"smug",dur:2.2},{t:a(86),point:[xN,.94,Z],hand:"l",dur:1.97},talk(87,91),
 {t:a(92),attend:"tani"},{t:a(102),face:"proud",dur:1.7},{t:T.pick,attend:[6,.8,-1]},op(T.pick,a(131)-.45,t=>{const [x,y,z]=box(t);return [x-.374*lift(t),y+.106,z]},-4,true),
 {t:T.leave,walk:[2.41,-.55],dur:2.02},{t:a(114),attend:"parman"},{t:a(116),face:"doubt",dur:1.3},
 {t:a(119),attend:"tani"},{t:a(121),face:"panic",dur:2.2},{t:T.drop,body:"stoop",dur:1.6,lean:12},
 {t:a(131),walk:[D,-.55],dur:2.42},{t:T.second,face:"angry",dur:1.24},op(T.second,a(144)-.32,hammer,-7),{t:a(144),attend:plank},
 {t:a(154)-.23,attend:[xN,.72,Z]},op(a(154),a(163),hammer,-8),{t:a(162),face:"surprise",dur:1.2},
 {t:T.out,attend:"parman"},{t:a(201),face:"regret",dur:2.3},
 {t:T.reset,walk:[.34,-.55],dur:.78},op(a(210),LOOP_IN,parcel,-6,true),{t:a(212),face:"sheepish",dur:1.9},talk(217,222)
 ],
 tani:[{t:0,attend:"parman"},{t:a(32),face:"focus",dur:3.7},{t:a(41),stance:"chest"},{t:a(47),attend:"diko"},
 {t:a(92)-.45,walk:[.01,-.55],dur:1.57},{t:a(95),attend:thumb},op(a(95),a(126),wrist,6,true),
 {t:a(103),face:"proud",dur:1.6},{t:a(116),face:"doubt",dur:1.45},{t:a(121),face:"surprise",dur:2.2},
 {t:a(133),walk:[-.02,-1.58],dur:1.56},{t:a(140),attend:"diko"},{t:T.out-1.1,walk:[0,-.55],dur:1.05},{t:T.out,attend:"parman"},{t:a(201),face:"proud",dur:2},op(a(201),a(204),paper,-6),{t:a(207),walk:[0,-1.63],dur:1.21}]
};
const members:Member[]=[
 {name:"parman",at:[P,-.55],person:parman,W:.51},{name:"diko",at:[D,-.55],person:diko,W:.5},{name:"tani",at:[0,-1.77],person:boss,W:.46},
 ...workers.map((person,i):Member=>({name:"packer"+i,at:[-2.74+1.34*i,-2.42],person,W:.41}))
].map((m,i)=>({...m,lively:true,loose:true,seed:642+i*17,tempo:.91+i*.03})) as Member[];
workers.forEach((_,i)=>{const x=-2.74+i*1.34;tracks["packer"+i]=[{t:-4,attend:[x,.9,-3]},{t:3,walk:[x+1.17,-2.42],dur:4},{t:a(18)+i*.2,face:"laugh",dur:1.4},{t:a(42),walk:[x,-2.42],dur:4},{t:a(119),attend:"tani"},{t:a(125),face:"surprise",dur:1.52},{t:a(201),walk:[x+1.17,-2.42],dur:3.5}]});
export const MOVERS=workers.map((_,i)=>({id:"fruitBin"+i,at:(t:number):[number,number]=>[-4.38+((i*1.94+t*.59+78)%7.76),-3.14]}));
const raw=makeCast(members,tracks,SOLIDS);
export const cast={...raw,actors:(t:number,cam?:Cam)=>inside(t)?[]:raw.actors(t,cam)};
const cam=(x:number,y:number,z:number,u:number,v:number,w:number,fov:number):Cam=>({pos:V(x,y,z),look:V(u,v,w),fov});

export const shots: Shot[] = [
 { from: 0, target: "ujung paku di baja", size: "insert", a: cam(-1.21, 0.935, 0.965, -1.08, 0.79, 0.103, 40), b: dolly(cam(-1.21, 0.935, 0.965, -1.08, 0.79, 0.103, 40), 0.059), ease: "in" },
 { from: wa("delapan", 0) - 0.28, target: "delapan paku", size: "close", glide: 0.52, a: cam(-1.86, 1.65, 3.18, -0.9, 0.85, -0.12, 46), b: dolly(cam(-1.86, 1.65, 3.18, -0.9, 0.85, -0.12, 46), 0.043), ease: "io" },
 { from: wa("Parman", 1) - 0.29, target: "bangsal kebun jeruk", size: "aerial", a: cam(-1.42, 5.42, 9.05, 0, 0.9, -1.04, 55), b: dolly(cam(-1.42, 5.42, 9.05, 0, 0.9, -1.04, 55), 0.059), ease: "out" },
 { from: wa("pesanan", 0) - 0.19, target: "pesanan peti", size: "medium", a: cam(0.43, 1.54, 5.32, 0, 0.93, -0.35, 51), b: dolly(cam(0.43, 1.54, 5.32, 0, 0.93, -0.35, 51), 0.043), ease: "lin" },
 { from: wa("Diko", 1) - 0.95, target: "Diko tertawa", size: "close", glide: 0.74, a: cam(1.64, 1.58, 3, 0.92, 1.12, -0.5, 48), b: dolly(cam(1.64, 1.58, 3, 0.92, 1.12, -0.5, 48), 0.059), ease: "in" },
 { from: wa("peti", 1) - 0.32, target: "ejekan Diko", size: "medium", glide: 0.57, a: cam(-0.55, 1.27, 5.16, 0, 1, -0.34, 50), b: dolly(cam(-0.55, 1.27, 5.16, 0, 1, -0.34, 50), 0.043), ease: "io" },
 { from: wa("Parman", 2) - 0.51, target: "paku berikutnya", size: "insert", glide: 0.74, a: cam(-1.55, 1.29, 1.32, -1.08, 0.79, 0.1, 42), b: dolly(cam(-1.55, 1.29, 1.32, -1.08, 0.79, 0.1, 42), 0.059), ease: "out" },
 { from: wa("Pemilik", 0) - 0.46, target: "contoh peti", size: "medium", glide: 0.82, a: cam(0.58, 1.77, 5.1, 0, 0.98, -0.48, 51), b: dolly(cam(0.58, 1.77, 5.1, 0, 0.98, -0.48, 51), 0.043), ease: "lin" },
 { from: wa("Satu", 0) - 0.32, target: "syarat pemilik", size: "close", glide: 0.52, a: cam(-0.44, 1.94, 3.22, 0, 1.12, -1.68, 44), b: dolly(cam(-0.44, 1.94, 3.22, 0, 1.12, -1.68, 44), 0.059), ease: "in" },
 { from: wa("Diko", 2) - 0.68, target: "memilih paku", size: "medium", glide: 0.5, a: cam(1.91, 1.81, 4.21, 0.76, 0.94, -0.13, 48), b: dolly(cam(1.91, 1.81, 4.21, 0.76, 0.94, -0.13, 48), 0.043), ease: "io" },
 { from: wa("runcing.", 0) - 0.27, target: "paku runcing masuk", size: "insert", glide: 0.48, a: cam(0.25, 1.26, 0.92, 0.57, 0.985, 0.11, 39), b: dolly(cam(0.25, 1.26, 0.92, 0.57, 0.985, 0.11, 39), 0.059), ease: "out" },
 { from: wa("muncul", 0) - 0.16, target: "garis rambut", size: "insert", glide: 0.46, a: cam(0.49, 1.38, 0.281, 0.552, 0.916, 0.107, 37), b: dolly(cam(0.49, 1.38, 0.281, 0.552, 0.916, 0.107, 37), 0.043), ease: "lin" },
 { from: wa("jempol.", 0) - 0.41, target: "garis setelah digosok", size: "close", glide: 0.59, a: cam(0.42, 1.11, 0.88, 0.548, 0.92, 0.109, 38), b: dolly(cam(0.42, 1.11, 0.88, 0.548, 0.92, 0.109, 38), 0.059), ease: "in" },
 { from: wa("Dia", 0) - 0.12, target: "stiker jeruk", size: "insert", glide: 0.44, a: cam(0.36, 1.43, 0.44, 0.544, 0.931, 0.11, 36), b: dolly(cam(0.36, 1.43, 0.44, 0.544, 0.931, 0.11, 36), 0.043), ease: "io" },
 { from: wa("Satu", 1) - 0.25, target: "sudut stiker", size: "close", glide: 0.51, a: cam(0.24, 1.08, 0.61, 0.536, 0.91, 0.104, 32), b: dolly(cam(0.24, 1.08, 0.61, 0.536, 0.91, 0.104, 32), 0.059), ease: "out" },
 { from: wa("Saat", 0) - 0.5, target: "papan terakhir", size: "wide", a: cam(-1.63, 2.93, 7.36, 0, 0.9, -0.73, 51), b: dolly(cam(-1.63, 2.93, 7.36, 0, 0.9, -0.73, 51), 0.043), ease: "lin" },
 { from: wa("Diko", 4) - 0.55, target: "pamer peti", size: "medium", glide: 0.52, a: cam(-0.31, 0.63, 4.8, 0.44, 1, -0.4, 49), b: dolly(cam(-0.31, 0.63, 4.8, 0.44, 1, -0.4, 49), 0.059), ease: "in" },
 { from: wa("\"Punyaku", 0) - 0.37, target: "sudah berbuah", size: "close", glide: 0.52, a: cam(1.69, 1.69, 3.22, 0.82, 1.09, -0.33, 45), b: dolly(cam(1.69, 1.69, 3.22, 0.82, 1.09, -0.33, 45), 0.043), ease: "io" },
 { from: wa("Pemilik", 1) - 0.4, target: "pemilik mendekat", size: "medium", glide: 0.58, a: cam(-0.91, 2.06, 5.02, 0.33, 0.97, -0.49, 49), b: dolly(cam(-0.91, 2.06, 5.02, 0.33, 0.97, -0.49, 49), 0.059), ease: "out" },
 { from: wa("Dia", 1) - 0.27, target: "menyusuri tutup", size: "insert", glide: 0.65, a: cam(0.29, 1.94, 0.77, 0.523, 0.94, 0.1, 44), b: dolly(cam(0.29, 1.94, 0.77, 0.523, 0.94, 0.1, 44), 0.043), ease: "lin" },
 { from: wa("lalu", 0) - 0.16, target: "jempol terangkat", size: "close", glide: 0.56, a: cam(-0.29, 1.22, 3.07, 0.22, 1.07, -0.28, 47), b: dolly(cam(-0.29, 1.22, 3.07, 0.22, 1.07, -0.28, 47), 0.059), ease: "in" },
 { from: wa("Diko", 5) - 0.6, target: "angkut ke truk", size: "medium", glide: 0.56, a: cam(1.21, 1.55, 5.5, 1.37, 0.93, -0.5, 47), b: dolly(cam(1.21, 1.55, 5.5, 1.37, 0.93, -0.5, 47), 0.043), ease: "io" },
 { from: wa("ke", 0) - 0.14, target: "tiga langkah", size: "wide", glide: 0.75, a: cam(1.47, 2.47, 6.92, 1.82, 1, -0.56, 52), b: dolly(cam(1.47, 2.47, 6.92, 1.82, 1, -0.56, 52), 0.059), ease: "out" },
 { from: wa("\"Mas,", 0) - 0.83, target: "jeruk ketinggalan", size: "close", a: cam(-1.4, 0.49, 2.97, -0.76, 1.13, -0.47, 49), b: dolly(cam(-1.4, 0.49, 2.97, -0.76, 1.13, -0.47, 49), 0.043), ease: "lin" },
 { from: wa("Stiker", 0) - 0.38, target: "stiker di jempol", size: "insert", glide: 0.67, a: cam(0.413, 1.26, 0.6, 0.301, 1.153, -0.046, 37), b: dolly(cam(0.413, 1.26, 0.6, 0.301, 1.153, -0.046, 37), 0.059), ease: "in" },
 { from: wa("jempol", 0) - 0.27, target: "pemilik kaget", size: "close", glide: 0.45, a: cam(-0.58, 1.58, 3.1, 0.09, 1.13, -0.39, 47), b: dolly(cam(-0.58, 1.58, 3.1, 0.09, 1.13, -0.39, 47), 0.043), ease: "io" },
 { from: wa("Diko", 6) - 0.31, target: "peti diturunkan", size: "medium", glide: 0.54, a: cam(3.25, 1.52, 4.46, 2.3, 0.71, -0.27, 49), b: dolly(cam(3.25, 1.52, 4.46, 2.3, 0.71, -0.27, 49), 0.059), ease: "out" },
 { from: wa("Dari", 0) - 0.1, target: "lubang paku", size: "insert", a: cam(1.91, 0.95, 0.57, 2.07, 0.36, 0.1, 43), b: dolly(cam(1.91, 0.95, 0.57, 2.07, 0.36, 0.1, 43), 0.043), ease: "lin" },
 { from: wa("retakan", 0) - 0.17, target: "retak sampai ujung", size: "insert", glide: 0.49, a: cam(2.134, 0.74, 0.24, 2.04, 0.364, 0.107, 36), b: dolly(cam(2.134, 0.74, 0.24, 2.04, 0.364, 0.107, 36), 0.059), ease: "in" },
 { from: wa("Diko", 7) - 0.1, target: "salah palu", size: "close", a: cam(1.58, 1.36, 3.05, 0.89, 1.06, -0.39, 46), b: dolly(cam(1.58, 1.36, 3.05, 0.89, 1.06, -0.39, 46), 0.043), ease: "io" },
 { from: wa("Parman", 5) - 0.3, target: "sepotong papan", size: "medium", glide: 0.56, a: cam(-0.2, 1.69, 4.71, 0.32, 0.94, -0.33, 46), b: dolly(cam(-0.2, 1.69, 4.71, 0.32, 0.94, -0.33, 46), 0.059), ease: "out" },
 { from: wa("sebatang", 0) - 0.43, target: "paku tumpul", size: "insert", glide: 0.78, a: cam(0.19, 0.813, 0.85, 0.57, 0.725, 0.1, 38), b: dolly(cam(0.19, 0.813, 0.85, 0.57, 0.725, 0.1, 38), 0.043), ease: "lin" },
 { from: wa("Diko", 8) - 0.29, target: "palu sama", size: "close", glide: 0.4, a: cam(0.114, 1.59, 2.88, 0.762, 0.895, -0.218, 47), b: dolly(cam(0.114, 1.59, 2.88, 0.762, 0.895, -0.218, 47), 0.059), ease: "in" },
 { from: wa("pakai", 2) - 0.34, target: "papan tetap utuh", size: "insert", glide: 0.47, a: cam(0.788, 1.34, 0.479, 0.567, 0.656, 0.11, 38), b: dolly(cam(0.788, 1.34, 0.479, 0.567, 0.656, 0.11, 38), 0.043), ease: "io" },
 { from: wa("Ujung", 0) - 0.12, target: "ujung membuka serat", size: "insert", a: cam(-0.18, 0.23, 3.69, 0, 0, 0, 45), b: dolly(cam(-0.18, 0.23, 3.69, 0, 0, 0, 45), 0.059), ease: "out" },
 { from: wa("serat", 0) - 0.44, target: "serat terdorong", size: "close", glide: 0.61, a: cam(0.42, 0.39, 2.78, 0, -0.12, 0, 47), b: dolly(cam(0.42, 0.39, 2.78, 0, -0.12, 0, 47), 0.043), ease: "lin" },
 { from: wa("dekat", 1) - 0.4, target: "ujung kayu terbelah", size: "medium", glide: 0.6, a: cam(-0.56, 0.47, 4.23, -0.08, 0, 0, 44), b: dolly(cam(-0.56, 0.47, 4.23, -0.08, 0, 0, 44), 0.059), ease: "in" },
 { from: wa("Ujung", 1) - 0.07, target: "ujung tumpul", size: "insert", a: cam(0.14, 0.16, 3.17, 0, 0.07, 0, 45), b: dolly(cam(0.14, 0.16, 3.17, 0, 0.07, 0, 45), 0.043), ease: "io" },
 { from: wa("memutus", 0) - 0.34, target: "memutus serat", size: "close", glide: 0.53, a: cam(-0.37, 0.31, 2.71, 0, -0.14, 0, 44), b: dolly(cam(-0.37, 0.31, 2.71, 0, -0.14, 0, 44), 0.059), ease: "out" },
 { from: wa("Jadi,", 0) - 0.3, target: "serat tersisa", size: "medium", glide: 0.63, a: cam(0.51, 0.29, 4.04, 0, -0.03, 0, 45), b: dolly(cam(0.51, 0.29, 4.04, 0, -0.03, 0, 45), 0.043), ease: "lin" },
 { from: wa("Semua", 0) - 0.12, target: "contoh Parman", size: "wide", a: cam(1, 4.15, 6.94, 0, 0.84, -0.45, 50), b: dolly(cam(1, 4.15, 6.94, 0, 0.84, -0.45, 50), 0.059), ease: "in" },
 { from: wa("Pesanan", 0) - 0.49, target: "pesanan 37 peti", size: "medium", glide: 0.59, a: cam(-0.38, 1.52, 5.19, -0.15, 1, -0.29, 50), b: dolly(cam(-0.38, 1.52, 5.19, -0.15, 1, -0.29, 50), 0.043), ease: "io" },
 { from: wa("jatuh", 0) - 0.32, target: "Parman menang", size: "close", glide: 0.54, a: cam(-1.52, 1.45, 3.28, -0.77, 1.04, -0.38, 45), b: dolly(cam(-1.52, 1.45, 3.28, -0.77, 1.04, -0.38, 45), 0.059), ease: "out" },
 { from: wa("Besoknya,", 0) - 0.15, target: "besok pagi", size: "medium", a: cam(0.24, 1.59, 4.96, -0.16, 0.93, -0.46, 50), b: dolly(cam(0.24, 1.59, 4.96, -0.16, 0.93, -0.46, 50), 0.043), ease: "lin" },
 { from: wa("sekotak", 0) - 0.37, target: "sekotak paku", size: "insert", glide: 0.53, a: cam(0.25, 1.83, 1.19, -0.05, 0.852, -0.22, 42), b: dolly(cam(0.25, 1.83, 1.19, -0.05, 0.852, -0.22, 42), 0.059), ease: "in" },
 { from: wa("\"Bang,", 0) - 0.48, target: "tolong jadiin bekas", size: "close", glide: 0.55, a: cam(0.91, 1.37, 3.04, 0.27, 1.086, -0.51, 48), b: dolly(cam(0.91, 1.37, 3.04, 0.27, 1.086, -0.51, 48), 0.043), ease: "io" },
 { from: wa("paku", 7), target: "paku baru lagi", size: "insert", a: cam(-1.21, 0.935, 0.965, -1.08, 0.79, 0.103, 40) },
];
