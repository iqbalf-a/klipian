import {pin} from "./drive.ts";
import {makeCast,type Pt,type Beat,type Member,type Solid,type Actor} from "../../src/ricks3/act.ts";
import type {Person,Leg} from "../../src/ricks3/draw.ts";
import {V,dolly,type Cam,type Shot} from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const wa=(w:string,n=0)=>WORDS.filter(x=>x.w===w)[n].a;
export const wb=(w:string,n=0)=>WORDS.filter(x=>x.w===w)[n].b;
export const a=(i:number)=>WORDS[i].a;
export const TOTAL=WORDS.at(-1)!.b+.7, LOOP_IN=a(225);
export const T={road:a(57)-.1,back:a(90)-.1,paper:a(126)-.2,grab:a(148)-.55,cut:a(158)-.1,demo:a(177)-.1,wash:a(205)-.8,again:a(213)-.12};
export const onRoad=(t:number)=>t>=T.road&&t<T.back;
export const paper=(t:number)=>t>=T.paper&&t<T.grab;
export const cut=(t:number)=>t>=T.cut&&t<T.demo;
export const sat=(u:number)=>Math.min(1,Math.max(0,u));
export const sm=(t:number,l:number,r:number)=>{const u=sat((t-l)/(r-l));return u*u*(3-2*u)};
export const turn=(t:number)=>Math.PI*6*sm(t,a(193)-.16,a(199)+.37);
export const WASH=(t:number)=>t>=T.wash&&t<T.again;
const base={shoe:"#322232",skin:"#ffffff",face:"ricks",detail:true} as const;
export const AJI:Person={...base,face:"ricks",role:"montir",head:"berlian",eyeForm:"tinggi",eyeSize:1.18,eyeGap:.89,lids:.17,eyeHigh:.5,brow:"pendek",mark:"bintik",mouthW:.86,hair:"sapuan",hairColor:"#251925",hat:"bandana",hatColor:"#ffad29",garment:"overall",shirt:"#fff3be",shirt2:"#107677",pants:"#164957",rag:"#ffe160",build:"slim"};
export const UCUP:Person={...base,face:"ricks",role:"montir",head:"pir",eyeForm:"bundar",eyeGap:1.18,eyeSize:.93,lids:.31,eyeHigh:-.42,mark:"lesung",mouthW:1.22,brow:"tebal",hair:"jambul",hairColor:"#231721",garment:"overall",shirt:"#fff4d7",shirt2:"#ce4327",pants:"#69203c",patch:"UC",build:"round"};
const riders:Person[]=[
{...base,face:"ricks",role:"ojek",head:"tegas",eyeForm:"pipih",eyeSize:1.2,lids:0.25,mark:"tahi",brow:"kacang",hair:"cepak",hairColor:"#291828",hat:"helmet",hatColor:"#f97d2c",garment:"jacket",shirt:"#ef5028",shirt2:"#fff0ca",pants:"#313054",build:"normal"},
{...base,face:"ricks",role:"ojek",head:"lebar",eyeForm:"oval",eyeSize:0.85,lids:0.1,mark:"codet",brow:"lengkung",hair:"short",hairColor:"#291828",hat:"helmet",hatColor:"#fcce37",garment:"jacket",shirt:"#cf335c",shirt2:"#fff0ca",pants:"#313054",build:"normal"},
{...base,face:"ricks",role:"ojek",head:"hati",eyeForm:"tinggi",eyeSize:0.99,lids:0.38,mark:"lesung",brow:"lurus",hair:"ikal",hairColor:"#291828",hat:"helmet",hatColor:"#46eac5",garment:"jacket",shirt:"#037276",shirt2:"#fff0ca",pants:"#313054",build:"normal"},
{...base,face:"ricks",role:"ojek",head:"lonjong",eyeForm:"bundar",eyeSize:1.15,lids:0.03,mark:"bintik",brow:"garis",hair:"acak",hairColor:"#291828",hat:"helmet",hatColor:"#77baff",garment:"jacket",shirt:"#0662c7",shirt2:"#fff0ca",pants:"#313054",build:"normal"},
];
const bystanders:Person[]=[
{...base,face:"ricks",role:"warga",head:"kotak",eyeForm:"bundar",eyeSize:0.98,lids:0.15,eyeHigh:0.8,mouthW:0.84,brow:"garis",hair:"belah",hairColor:"#382131",garment:"buttons",shirt:"#f49436",shirt2:"#ffc657",pants:"#342950",build:"normal"},
{...base,face:"ricks",role:"warga",head:"lancip",eyeForm:"tinggi",eyeSize:0.85,lids:0.28,eyeHigh:-0.66,mouthW:1.12,brow:"tebal",hair:"keriting",hairColor:"#382131",garment:"tee",shirt:"#5c62be",shirt2:"#ffc657",pants:"#342950",build:"normal"},
{...base,face:"ricks",role:"warga",head:"bulat",eyeForm:"pipih",eyeSize:1.12,lids:0.05,eyeHigh:0.09,mouthW:0.99,brow:"lurus",hair:"puncak",hairColor:"#382131",garment:"jacket",shirt:"#e7565a",shirt2:"#ffc657",pants:"#342950",build:"normal"},
{...base,face:"ricks",role:"warga",head:"lebar",eyeForm:"oval",eyeSize:1.08,lids:0.35,eyeHigh:0.42,mouthW:1.25,brow:"pendek",hair:"tirai",hairColor:"#382131",garment:"vest",shirt:"#697824",shirt2:"#ffc657",pants:"#342950",build:"normal"},
];
export const X=-.94,Y=.94;
export const wipe=(t:number):Pt=>[X-.24+.136*Math.sin(7*t),.612,.126];
export const oil=(x:number,t:number):Pt=>[x+(x===X?pin(7+Math.min(8,Math.max(0,Math.floor((t-a(179))/.52)+sm((t-a(179))%.52,.38,.51))),0)[0]:-.22+.082*Math.cos(t*4)),.812,.106];
export const tap=(t:number):Pt=>[Y-.18,1.026+.067*(1-sm(t,a(94)-.15,a(94)+.11))+.055*sm(t,a(95),a(95)+.13)*(1-sm(t,a(95)+.13,a(95)+.27)),.04];
// Keep the handle and the full radius of the tub on the mechanic's side of the stand.
export const pail=(t:number):Pt=>{
 const u=sm(t,a(103)-.18,a(105)+.17);
 return [.57-.54*u,.77+.062*u+.042*Math.sin(Math.PI*u),-.395];
};
export const fold=(t:number):Pt=>[X-.1,.76+.07*Math.sin(t*4),.16];
export const rub=(t:number):Pt=>[Y-.2+.12*Math.sin(t*11),.64+.085*Math.cos(t*11),.13];
export const tissue=(t:number):Pt=>[X-.11-.17*sm(t,a(118),a(121)),.89-.29*sm(t,a(118),a(121)),.135];
export const smear=(t:number)=>sm(t,a(152)-.24,a(154));
export const touch=(t:number):Pt=>[Y-.29+.214*smear(t),.61+.493*smear(t),.13-.64*smear(t)];
export const crank=(t:number):Pt=>[X+.13*Math.cos(turn(t)),.52+.13*Math.sin(turn(t)),.18];
const op=(t:number,end:number,grip:(t:number)=>Pt,lean=0):Beat=>({t:t-.33,dur:end-t+.68,operate:{grip,height:()=>1,stance:.34,lean:()=>lean}});
const talk=(i:number,j:number):Beat=>({t:a(i)-.04,talk:WORDS.slice(i,j+1).map(x=>[x.a,x.b,x.w.replace(/[^a-z]/ig,"")]),accents:[a(i+1),a(j-1)],seed:i});
const tracks:Record<string,Beat[]>={
 aji:[
 {t:-4,attend:[X-.28,.62,.1]},op(-4,a(8)+.1,wipe,-7),{t:-4,face:"focus",dur:6.7},
 {t:a(8),attend:"ucup"},{t:a(12),stance:"hip"},{t:a(15),face:"proud",dur:2.1},{t:a(20),face:"doubt",dur:2.7},
 {t:a(27)-.4,attend:[X,.7,.1]},op(a(27)-.3,a(31),fold),{t:a(29),face:"smug",dur:1.5},{t:a(31),attend:"ucup"},{t:a(37),glance:[.72,.55,.1],dur:4},
 {t:T.back,face:"surprise",dur:1.6},{t:a(98),face:"worried",dur:2.6},{t:a(105),stance:"chest"},{t:a(108),face:"doubt",dur:1.5},{t:a(111),face:"smug",dur:1.4},
 {t:a(112)-.5,attend:tissue},op(a(112)-.35,T.paper,tissue,-6),{t:a(118),body:"stoop",dur:3.1,lean:-9},
 {t:T.grab-.3,attend:"ucup"},{t:a(154),face:"laugh",dur:2.7},{t:a(155),hop:.1,dur:.63,laugh:true},
 {t:T.demo-.3,attend:[X-.23,.61,.13]},op(T.demo,a(191)-.6,t=>oil(X,t),-5),op(a(191)-.15,a(200)-.4,crank),op(a(200)+.2,T.wash,wipe,-7),
 {t:T.again,attend:"ucup"},{t:a(217),stance:"listen"},{t:a(221),face:"laugh",dur:1.5}],
 ucup:[
 {t:-4,attend:"aji"},{t:-4,stance:"hip"},{t:a(10),face:"smug",dur:2.6},{t:a(18)+.78,hop:.14,dur:.92,laugh:true},
 {t:a(19),face:"laugh",dur:.8},talk(21,26),{t:a(22),point:[X-.18,.55,.1],hand:"l",dur:1.4,lean:9},{t:a(26)+.6,face:"laugh",dur:1.22},
 {t:a(31)-.35,attend:[Y-.27,.56,.11]},op(a(31),a(39),t=>oil(Y,t),-4),{t:a(36),face:"proud",dur:2.2},
 {t:T.back,attend:[Y-.21,1,.05]},op(a(93),a(98)-.41,tap),{t:a(95),face:"smug",dur:1.42},{t:a(99),face:"surprise",dur:.89},{t:a(101),body:"stoop",lean:-18,dur:1.03},{t:a(102),hop:.11,dur:.52,laugh:false},
 {t:a(102)+.5,walk:[.401,-.62],dur:.92},{t:a(103)-.25,attend:"aji"},op(a(103),a(112)-.6,pail,-7),{t:a(107),face:"smug",dur:2.4},talk(108,111),{t:a(111)+.5,face:"laugh",dur:.92},
 {t:a(112)-.5,walk:[Y+.016,-.62],dur:.94},{t:a(114),face:"doubt",dur:2},{t:a(121),attend:tissue},
 {t:T.grab-.4,attend:touch},{t:T.grab,dur:a(154)-T.grab+.53,operate:{grip:()=>[Y+.28,.71,-.47],gripL:touch,lean:()=>-3,height:()=>1,stance:.32}},{t:a(149),face:"worried",dur:1.72},{t:a(154),attend:"aji"},{t:a(154),face:"surprise",dur:1.47},{t:a(155),face:"sheepish",dur:2.5},
 {t:T.wash-.7,attend:rub},op(T.wash,T.again-.23,rub,-9),{t:T.wash,face:"regret",dur:3.6},
 {t:T.again,attend:"aji"},{t:a(216),point:[.01,.74,.1],hand:"l",dur:1.8},{t:a(220),face:"sheepish",dur:3.62},talk(221,226)]
};

export const SOLIDS:Solid[]=[
 {id:"rental stand",x:[-1.82,1.82],z:[-.13,.19]},
 {id:"tool wall",x:[-4.5,4.5],z:[-3.64,-3.12]},
 {id:"rack",x:[-4.15,4.15],z:[-3.1,-2.48]},
 ...[-2.35,2.35].map((x):Solid=>({id:"column",x:[x-.09,x+.09],z:[-.22,.03]})),
];
export const FILLED=[{x:[-50,50],z:[-38,-1.95]},{x:[-50,50],z:[1.9,36]}];
const members:Member[]=[
 {name:"aji",at:[X-.055,-.62],W:.5,person:AJI},
 {name:"ucup",at:[Y+.016,-.62],W:.51,person:UCUP},
 ...riders.map((person,i):Member=>({name:"r"+i,person,at:[i*1.25-1.88,3.4],W:.475})),
 ...bystanders.map((person,i):Member=>({name:"visitor"+i,person,at:[-2.16+1.38*i,-1.8],W:.435}))
].map((m,i)=>({...m,lively:true,loose:true,seed:144+i*13,tempo:.88+.073*(i%4)})) as Member[];
bystanders.forEach((_,i)=>{

 tracks["visitor"+i]=[{t:0,attend:"aji"},{t:a(14)+.16*i,face:"surprise",dur:1.5},{t:a(21)+.12*i,face:"laugh",dur:1.5},{t:a(29),attend:"ucup"},{t:T.back,attend:"ucup"},{t:a(102),face:"laugh",dur:1.4},{t:a(114),attend:"aji"},{t:T.grab,attend:"ucup"},{t:a(154)+.1*i,face:"laugh",dur:3},{t:T.demo,attend:"aji"},{t:T.wash,attend:"ucup"}];
 tracks["r"+i]=[{t:T.road-.5,attend:[24,1,4],amt:1},{t:a(79),face:i<2?"proud":"surprise",dur:2.7},{t:a(86),face:"focus",dur:2.8}];
});
const raw=makeCast(members,tracks,SOLIDS);
// In the moving shot the trail travels left. Riders keep their real spacing in the tracking frame.
export function bikeAt(i:number,t:number):[number,number]{
 const advance=.49*(t-a(65))-.49*Math.max(0,t-a(70));
 return [(i<2?1.14:-1.18)+advance+(i%2?-.24:.2)+(i<2?1.3:-.32)*sm(t,a(78),a(88)),i%2?.73:-.62];
}
export const MOVERS=riders.map((_,i)=>({id:"rental"+i,at:(t:number):[number,number]=>onRoad(t)?bikeAt(i,t):[25+i*3,-12]}));
export const roll=(i:number,t:number)=>-(t-T.road)*7.1+i*1.65-(i<2?3:0)*sm(t,a(78),a(87));
function rider(actor:Actor,t:number,i:number):Actor{
 const [x,z]=bikeAt(i,t),W=actor.W,phase=roll(i,t),bob=.018*Math.cos(2*phase);
 const leg=(k:number):Leg=>{
   const dx=(.17+.133*Math.cos(k))/W,dy=(.465+bob-.133*Math.sin(k))/W;
   const d=Math.hypot(dx,dy),h=Math.sqrt(Math.max(.001,.692**2-d*d/4))/d;
   return [dx*.5+dy*h,dy*.5-dx*h,dx,dy];
 };
 return {...actor,x:x-.17,y:.795+bob-1.2*W,z:z+.09,drop:0,pose:{...actor.pose,hip:0,turn:.9,footTurn:1,lean:18+2*Math.sin(phase),bend:.9,leg:[leg(phase+Math.PI),leg(phase)],lArm:[-.44,.42,-1.06,.45],rArm:[.27,.42,.66,.43]}};
}
export const cast={...raw,actors:(t:number,cam?:Cam)=>{
 if(cut(t)||paper(t))return [];
 const actors=raw.actors(t,cam);
 if(onRoad(t))return actors.slice(2,6).map((m,i)=>rider(m,t,i));
 if(t>=a(154)-.03&&t<T.cut)actors[1].person={...UCUP,mustache:true};
 return [...actors.slice(WASH(t)?1:0,2),...actors.slice(6).map((m,i)=>({...m,x:[-3.24,-2.21,2.19,3.23][i]}))];
}};
const cam=(px:number,py:number,pz:number,lx:number,ly:number,lz:number,fov=40):Cam=>({pos:V(px,py,pz),look:V(lx,ly,lz),fov});

export const shots: Shot[] = [
 { from: 0, target: "Aji mengelap rantai", size: "close", a: cam(-2.02, 1.51, 3.25, -1.1, 0.86, 0, 44), b: dolly(cam(-2.02, 1.51, 3.25, -1.1, 0.86, 0, 44), 0.067), ease: "io" },
 { from: wa("di",0) - 0.28, target: "oli di dua rantai", size: "insert", glide: 0.42, a: cam(-1.36, 0.76, 1.06, -1.18, 0.605, 0.103, 47), b: dolly(cam(-1.36, 0.76, 1.06, -1.18, 0.605, 0.103, 47), 0.042), ease: "lin" },
 { from: wa("Aji",1) - 0.40, target: "Aji dan Ucup bertaruh", size: "medium", glide: 0.59, a: cam(-0.21, 1.45, 5.56, -0.12, 0.94, -0.4, 51), b: dolly(cam(-0.21, 1.45, 5.56, -0.12, 0.94, -0.4, 51), 0.067), ease: "out" },
 { from: wa("nyuci",0) - 0.54, target: "barisan sepeda sewaan", size: "wide", glide: 0.8, a: cam(1.65, 3.6, 7.66, 0, 0.85, -1.34, 56), b: dolly(cam(1.65, 3.6, 7.66, 0, 0.85, -1.34, 56), 0.042), ease: "in" },
 { from: wa("Ucup",1) - 0.1, target: "Ucup ngakak", size: "close", a: cam(1.72, 1.83, 3.21, 0.92, 1.2, -0.58, 45), b: dolly(cam(1.72, 1.83, 3.21, 0.92, 1.2, -0.58, 45), 0.067), ease: "io" },
 { from: wa("apa",0) - 0.47, target: "ejekan tentang lap", size: "medium", glide: 0.7, a: cam(0.16, 1.5, 5.26, 0, 1, -0.5, 52), b: dolly(cam(0.16, 1.5, 5.26, 0, 1, -0.5, 52), 0.042), ease: "lin" },
 { from: wa("Aji",2) - 0.40, target: "Aji melipat lap", size: "close", glide: 0.6, a: cam(-1.88, 1.3, 3.32, -1.08, 0.94, -0.32, 46), b: dolly(cam(-1.88, 1.3, 3.32, -1.08, 0.94, -0.32, 46), 0.067), ease: "out" },
 { from: wa("Ucup",2) - 0.57, target: "Ucup menambah oli", size: "medium", glide: 0.85, a: cam(1.84, 1.82, 4.58, 0.75, 0.9, -0.24, 48), b: dolly(cam(1.84, 1.82, 4.58, 0.75, 0.9, -0.24, 48), 0.042), ease: "in" },
 { from: wa("kedua",0) - 0.47, target: "oli mengilap", size: "close", glide: 0.7, a: cam(1.65, 1.68, 3.27, 0.85, 0.92, -0.2, 44), b: dolly(cam(1.65, 1.68, 3.27, 0.85, 0.92, -0.2, 44), 0.067), ease: "io" },
 { from: wa("mata",0) - 0.45, target: "setetes menggantung", size: "insert", glide: 0.67, a: cam(0.74, 0.505, 0.48, 0.7, 0.57, 0.11, 44), b: dolly(cam(0.74, 0.505, 0.48, 0.7, 0.57, 0.11, 44), 0.042), ease: "lin" },
 { from: wa("berbintik",0) - 0.30, target: "bintik cokelat", size: "insert", glide: 0.45, a: cam(0.715, 0.599, 0.315, 0.7, 0.57, 0.115, 39), b: dolly(cam(0.715, 0.599, 0.315, 0.7, 0.57, 0.115, 39), 0.067), ease: "out" },
 { from: wa("Empat",0) - 0.1, target: "empat pelanggan di perkebunan", size: "aerial", a: cam(-1.8, 7.9, 10.6, 0.05, 0.6, -0.8, 59), b: dolly(cam(-1.8, 7.9, 10.6, 0.05, 0.6, -0.8, 59), 0.042), ease: "in" },
 { from: wa("Setelah",0) - 0.1, target: "tiga putaran", size: "wide", a: cam(2.27, 2.15, 8.85, 0.87, 0.79, -0.12, 55), b: dolly(cam(2.27, 2.15, 8.85, 0.87, 0.79, -0.12, 55), 0.067), ease: "io" },
 { from: wa("rantainya",1) - 0.60, target: "dua warna rantai dan rangka", size: "medium", glide: 0.92, a: cam(0.3, 0.28, 5.8, 0.85, 0.91, 0, 57), b: dolly(cam(0.3, 0.28, 5.8, 0.85, 0.91, 0, 57), 0.042), ease: "lin" },
 { from: wa("Dua",0) - 0.52, target: "dua sepeda Ucup memimpin", size: "close", glide: 0.77, a: cam(3.25, 0.16, 4.42, 2.67, 0.94, 0.16, 52), b: dolly(cam(3.25, 0.16, 4.42, 2.67, 0.94, 0.16, 52), 0.067), ease: "out" },
 { from: wa("Dua",1) - 0.56, target: "dua sepeda Aji", size: "medium", glide: 0.84, a: cam(0.25, 1.48, 5.63, -0.35, 0.86, -0.06, 49), b: dolly(cam(0.25, 1.48, 5.63, -0.35, 0.86, -0.06, 49), 0.042), ease: "in" },
 { from: wa("hilang",0) - 0.39, target: "hilang ditelan debu", size: "wide", glide: 0.58, a: cam(-1.26, 2.87, 8.5, 1.03, 0.89, 0, 56), b: dolly(cam(-1.26, 2.87, 8.5, 1.03, 0.89, 0, 56), 0.067), ease: "io" },
 { from: wa("Begitu",0) - 0.1, target: "sepeda kembali", size: "medium", a: cam(0.44, 1.75, 5.6, 0, 0.9, -0.3, 54), b: dolly(cam(0.44, 1.75, 5.6, 0, 0.9, -0.3, 54), 0.042), ease: "lin" },
 { from: wa("menepuk",0) - 0.41, target: "telapak menepuk sadel", size: "insert", glide: 0.61, a: cam(1.12, 1.61, 2.06, 0.83, 1.02, 0, 41), b: dolly(cam(1.12, 1.61, 2.06, 0.83, 1.02, 0, 41), 0.067), ease: "out" },
 { from: wa("Debunya",0) - 0.40, target: "debu mengepul", size: "close", glide: 0.59, a: cam(1.56, 1.65, 3.14, 0.81, 1.19, -0.44, 47), b: dolly(cam(1.56, 1.65, 3.14, 0.81, 1.19, -0.44, 47), 0.042), ease: "in" },
 { from: wa("bersin.",0) - 0.38, target: "Ucup bersin", size: "medium", glide: 0.57, a: cam(1.71, 0.73, 4.71, 0.86, 1, -0.42, 48), b: dolly(cam(1.71, 0.73, 4.71, 0.86, 1, -0.42, 48), 0.067), ease: "io" },
 { from: wa("menyodorkan",0) - 0.45, target: "ember disodorkan", size: "close", glide: 0.67, a: cam(-0.31, 1.15, 3.22, 0.52, 0.83, -0.11, 49), b: dolly(cam(-0.31, 1.15, 3.22, 0.52, 0.83, -0.11, 49), 0.042), ease: "lin" },
 { from: wa("\"Nih,",0) - 0.44, target: "sekalian mandiin", size: "medium", glide: 0.65, a: cam(0.78, 1.75, 5.42, -0.1, 0.98, -0.35, 51), b: dolly(cam(0.78, 1.75, 5.42, -0.1, 0.98, -0.35, 51), 0.067), ease: "out" },
 { from: wa("empat",0) - 0.36, target: "empat tisu di tangan Aji", size: "close", glide: 0.54, a: cam(-1.98, 1.5, 3.4, -1.08, 1, -0.35, 44), b: dolly(cam(-1.98, 1.5, 3.4, -1.08, 1, -0.35, 44), 0.042), ease: "in" },
 { from: wa("Tiap",0) - 0.58, target: "tisu menekan pelat", size: "insert", glide: 0.86, a: cam(-1.39, 0.84, 1.19, -1.2, 0.62, 0.13, 44), b: dolly(cam(-1.39, 0.84, 1.19, -1.2, 0.62, 0.13, 44), 0.067), ease: "io" },
 { from: wa("Dua",2) - 0.2, target: "dua cap tipis", size: "insert", a: cam(-0.22, 1.86, 0.18, -0.19, 0.025, 0, 40), b: dolly(cam(-0.22, 1.86, 0.18, -0.19, 0.025, 0, 40), 0.042), ease: "lin" },
 { from: wa("Di",1) - 0.47, target: "dua cap lainnya", size: "medium", glide: 0.7, a: cam(0.02, 1.11, 2.16, 0.01, 0.075, 0, 45), b: dolly(cam(0.02, 1.11, 2.16, 0.01, 0.075, 0, 45), 0.067), ease: "out" },
 { from: wa("mata",1) - 0.40, target: "mata rantai tercetak", size: "close", glide: 0.6, a: cam(0.27, 0.295, 1.19, 0.135, -0.059, 0.13, 44), b: dolly(cam(0.27, 0.295, 1.19, 0.135, -0.059, 0.13, 44), 0.042), ease: "in" },
 { from: wa("tebal,",0) - 0.46, target: "butiran di tepi cap", size: "insert", glide: 0.69, a: cam(0.17, 0.78, 0.21, 0.178, 0.04, 0.156, 40), b: dolly(cam(0.17, 0.78, 0.21, 0.178, 0.04, 0.156, 40), 0.067), ease: "io" },
 { from: wa("Ucup",7) - 0.55, target: "ujung jari Ucup", size: "insert", a: cam(0.60, 0.641, 0.684, 0.65, 0.608, 0.13, 38), b: dolly(cam(0.60, 0.641, 0.684, 0.65, 0.608, 0.13, 38), 0.042), ease: "lin" },
 { from: wa("lalu",0) - 0.55, target: "mengusap hidung", size: "medium", glide: 0.82, a: cam(2.01, 2.16, 4.35, 0.95, 1.12, -0.28, 46), b: dolly(cam(2.01, 2.16, 4.35, 0.95, 1.12, -0.28, 46), 0.067), ease: "out" },
 { from: wa("Sekarang",0) - 0.47, target: "kumis dan reaksi Aji", size: "close", glide: 0.7, a: cam(1.46, 1.94, 3.05, 0.9, 1.26, -0.51, 45), b: dolly(cam(1.46, 1.94, 3.05, 0.9, 1.26, -0.51, 45), 0.042), ease: "in" },
 { from: wa("Rahasianya,",0) - 0.1, target: "sela rol dan pin", size: "insert", a: cam(-0.64, 0.64, 3.44, 0, 0, 0, 48), b: dolly(cam(-0.64, 0.64, 3.44, 0, 0, 0, 48), 0.067), ease: "io" },
 { from: wa("di",2) - 0.58, target: "lapisan oli", size: "close", glide: 0.87, a: cam(0.95, 0.59, 3.55, 0.12, 0, 0, 43), b: dolly(cam(0.95, 0.59, 3.55, 0.12, 0, 0, 43), 0.042), ease: "lin" },
 { from: wa("Sisa",0) - 0.58, target: "sisi luar rantai", size: "medium", glide: 0.87, a: cam(0.33, 1.01, 4.58, 0, 0, 0, 47), b: dolly(cam(0.33, 1.01, 4.58, 0, 0, 0, 47), 0.067), ease: "out" },
 { from: wa("debu",0) - 0.43, target: "butiran menempel", size: "insert", glide: 0.64, a: cam(-0.43, 0.42, 2.56, 0.02, 0.04, 0.4, 48), b: dolly(cam(-0.43, 0.42, 2.56, 0.02, 0.04, 0.4, 48), 0.042), ease: "in" },
 { from: wa("Tadi,",0) - 0.1, target: "Aji meneteskan oli", size: "medium", a: cam(-0.36, 1.72, 4.65, -1.12, 0.96, -0.15, 49), b: dolly(cam(-0.36, 1.72, 4.65, -1.12, 0.96, -0.15, 49), 0.067), ease: "io" },
 { from: wa("ke",1) - 0.54, target: "rol kecil", size: "insert", glide: 0.81, a: cam(-.95, .93, .70, -1.17, .692, .13, 41), b: dolly(cam(-.95, .93, .70, -1.17, .692, .13, 41), 0.042), ease: "lin" },
 { from: wa("Satu",0) - 0.38, target: "satu rol satu tetes", size: "close", glide: 0.56, a: cam(-1.17, 0.79, 0.61, -1.16, 0.66, 0.11, 43), b: dolly(cam(-1.17, 0.79, 0.61, -1.16, 0.66, 0.11, 43), 0.067), ease: "out" },
 { from: wa("Pedalnya",0) - 0.42, target: "putar pedal mundur", size: "insert", glide: 0.62, a: cam(-0.58, 0.62, 1.59, -0.94, 0.513, 0.12, 44), b: dolly(cam(-0.58, 0.62, 1.59, -0.94, 0.513, 0.12, 44), 0.042), ease: "in" },
 { from: wa("supaya",0) - 0.46, target: "oli masuk", size: "close", glide: 0.68, a: cam(-0.43, 1.49, 3.39, -1, 0.81, 0, 46), b: dolly(cam(-0.43, 1.49, 3.39, -1, 0.81, 0, 46), 0.067), ease: "io" },
 { from: wa("Baru",1) - 0.33, target: "lap sisi luar", size: "medium", glide: 0.49, a: cam(-1.94, 1.58, 4.56, -1.11, 0.87, -0.1, 48), b: dolly(cam(-1.94, 1.58, 4.56, -1.11, 0.87, -0.1, 48), 0.042), ease: "lin" },
 { from: wa("Sore",0) - 0.8, target: "sore mencuci sepeda", size: "wide", a: cam(2.84, 2.37, 7.85, 0.6, 0.95, -0.85, 54), b: dolly(cam(2.84, 2.37, 7.85, 0.6, 0.95, -0.85, 54), 0.067), ease: "out" },
 { from: wa("tujuh",1) - 0.60, target: "Ucup sendirian", size: "close", glide: 0.9, a: cam(1.77, 1.87, 3.61, 0.94, 0.86, -0.38, 46), b: dolly(cam(1.77, 1.87, 3.61, 0.94, 0.86, -0.38, 46), 0.042), ease: "in" },
 { from: wa("Besok",0) - 0.12, target: "pagi berikutnya", size: "medium", a: cam(0.34, 1.67, 5.52, 0, 0.94, -0.18, 50), b: dolly(cam(0.34, 1.67, 5.52, 0, 0.94, -0.18, 50), 0.067), ease: "io" },
 { from: wa("dua",2) - 0.46, target: "menyerahkan dua sepeda", size: "medium", glide: 0.69, a: cam(-1.68, 1.52, 5.03, -0.08, 1.04, -0.44, 51), b: dolly(cam(-1.68, 1.52, 5.03, -0.08, 1.04, -0.44, 51), 0.042), ease: "lin" },
 { from: wa("\"Mas,",0) - 0.41, target: "jangan lupa servis", size: "close", glide: 0.61, a: cam(1.75, 1.64, 3.05, 0.94, 1.15, -0.54, 44), b: dolly(cam(1.75, 1.64, 3.05, 0.94, 1.15, -0.54, 44), 0.067), ease: "out" },
 { from: wa("kain",1) - 0.1, target: "kembali ke Aji", size: "close", a: cam(-2.02, 1.51, 3.25, -1.1, 0.86, 0, 44) },
];
