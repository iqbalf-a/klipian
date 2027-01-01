import {makeCast,type Beat,type Member,type Pt,type Solid} from "../../src/ricks3/act.ts";
import type {Person} from "../../src/ricks3/draw.ts";
import {V,type Shot,type Cam} from "../../src/ricks3/core.ts";
import WORDS from "./words.json";

export const a=(i:number)=>WORDS[i].a, wa=(w:string,n=0)=>WORDS.filter(q=>q.w===w)[n].a;
export const LOOP_AT=WORDS.at(-1)!.b, TOTAL=LOOP_AT+.7, LOOP_IN=a(208)+.32;
export const T={cut:a(147)-.13,out:a(161)-.1,press:a(141),flat:a(146),throw:a(3)-.07,close:a(28),pack:a(86),give:a(97),open:a(106),pockets:[a(119),a(121)+.06,a(124)+.13],tomorrow:a(189)-.18};
export const inside=(t:number)=>t>=T.cut && t<T.out;
export const sm=(t:number,l:number,r:number)=>{const u=Math.min(1,Math.max(0,(t-l)/(r-l)));return u*u*(3-2*u)};
export const gate=(t:number,l:number,r:number,d=.29)=>sm(t,l,l+d)*(1-sm(t,r-d,r));
export const W=-1.34,I=1.34,K=2.42, D=.553, Y=.93, Z=-.28, COUNTER=1.86, H=.415;
export const wing=(t:number)=>1-sm(t,T.close-.27,T.close+.5)+gate(t,a(66)-.52,a(78)+.6,.65)+sm(t,a(176)-1.2,a(176)-.45);
export const doorGrip=(t:number):Pt=>[-D+.407-.77*Math.cos(1.42*wing(t)),Y,Z+.046+.77*Math.sin(1.42*wing(t))];
export const throwHand=(t:number):Pt=>{
 const back=gate(t,a(1)-.21,T.throw,.38), out=sm(t,a(2)+.12,T.throw+.08);
 return [W+.376-.164*back+.116*out,.74-.13*back+.115*out,.31-.18*out];
};
export const ball=(t:number,i:number):Pt=>{
 const r=T.throw+.27*i, p=throwHand(Math.min(t,r)), u=Math.min(1,Math.max(0,(t-r)/.55)),v=sm(t,r+.55,r+.84);
 return [(p[0]+(i?-.061:.061))*(1-u)+(-D+(i?-.1:.12))*u,p[1]+.077+u*(.81-p[1]-.077)+1.04*u*(1-u)+.061*Math.sin(v*Math.PI)-.035*v,p[2]-(.43+p[2])*u];
};
export const blue=(t:number):Pt=>{
 const pull=t<a(100)?sm(t,a(67)-.25,a(68)+.4):sm(t,a(176)-.53,a(177)+.08);
 const fluffAmount=gate(t,a(70)-.29,a(73)+.14);
 return [-D+(W+D)*sm(pull,.25,1)+.048*fluffAmount*Math.sin(t*13),.854-.174*pull+.055*fluffAmount*Math.cos(12*t)+.022*Math.cos(6*t),-.58+.965*sm(pull,0,.37)+.19*gate(pull,.12,.97,.25)];
};
export const rubbing=(t:number)=>gate(t,a(73),a(78)-.26);
export const lift= (t:number)=>gate(t,a(129)-.24,a(135)+.36,.42);
export const squash=(t:number)=>sm(t,T.flat-.41,T.flat+.09);
export const packed=(t:number)=>gate(t,T.pack-.38,T.open+.63,.78);
export const packet=(t:number):Pt=>[1.61+.52*sm(t,T.give-.33,T.give+.74),H+.109+.22*gate(t,T.give-.62,T.give+1.02,.46),.61];
export function orange(t:number):Pt{
 const liftAmount=lift(t), fold=packed(t),p=packet(t), x=1.43+.48*sm(t,T.pack,T.open)-.17*gate(t,a(118)-.9,a(139),.83)-.32*gate(t,a(129)-.91,a(139)-.37,.63);
 return [x*(1-fold)+p[0]*fold+.061*liftAmount*Math.sin(15*t),.707+.009*Math.sin(5*t)-.132*fold+liftAmount*(.063+.054*Math.cos(t*13)),.44+.17*fold];
}
export const bump=(t:number):Pt=>{const [x,y,z]=orange(t);return [x+.123,y-.044,z+.085-.048*squash(t)]};
export const pressHand=(t:number):Pt=>{
 const [x,y,z]=bump(t),away=sm(t,T.flat+.12,T.flat+.47);
 const feel=gate(t,a(108),a(112))*.025*Math.sin(t*10);
 return [x+.027+.051*away+feel,y+.008+.126*away+feel*.5,z+.013];
};
export const pocketAt=(t:number):Pt=>{
 const [x,y,z]=orange(t),b=sm(t,T.pockets[1]-.21,T.pockets[1]),c=sm(t,T.pockets[2]-.23,T.pockets[2]);
 return [x-.145+.29*b-.29*c,y-.135+.26*c+.082*Math.sin(t*10),z+.104];
};
export const ticket=(t:number):Pt=>[-.28-.57*sm(t,a(186)-.22,a(188)+.21),.89+.14*Math.cos(4*(t-a(187))),.59];
export const rack=(t:number):Pt=>[raw.place("ikin",t)[0]-.58,.87+.027*Math.sin(t*6),1.13];
export const MOVERS=[0,1,2,3,4,5,6].map(i=>({id:"gantung"+i,at:(t:number):[number,number]=>[-6+((i*1.72+t*.55+12)%12),-3.2]}));
export const SOLIDS:Solid[]=[
 {id:"pengering",x:[-2*D,2*D],z:[Z-1,Z]}, {id:"meja",x:[COUNTER-.79,COUNTER+.79],z:[.32,1.03]},
 {id:"rak",x:[-3.7,-2.2],z:[-1.28,-.47]},{id:"rak2",x:[2.23,3.65],z:[-1.25,-.49]},
 {id:"rel",x:[-6.1,6.1],z:[-3.4,-3.04]},{id:"belakang",x:[-6,6],z:[-4.2,-4]},
];
export const FILLED=[{x:[-65,65],z:[-102,-3.2]},{x:[-12,12],z:[1.35,15]},{x:[-16,-3.3],z:[-4,2]},{x:[3.3,16],z:[-4,2]}];

const base={skin:"#ffffff",hairColor:"#251622",shoe:"#171425",detail:true,face:"ricks",pants:"#252043",build:"normal"} as const;
const wulan:Person={...base,face:"ricks",role:"penjual",shirt:"#ffda77",shirt2:"#026fa8",garment:"apron",lashes:true,hair:"cepol",brow:"lengkung",eyeForm:"bundar",head:"hati",eyeGap:1.13,eyeHigh:-.4,eyeSize:1.19,mouthW:.89,mark:"lesung",sleeve:true};
const ikin:Person={...base,face:"ricks",role:"penjual",shirt:"#fff1ac",shirt2:"#fa4818",garment:"apron",hair:"puncak",hat:"bandana",hatColor:"#fb6516",brow:"tebal",head:"pir",eyeForm:"pipih",eyeGap:.89,lids:.15,eyeHigh:.48,mouthW:1.3,mark:"tahi",build:"round"};
const chief:Person={...base,face:"ricks",role:"mahasiswa",garment:"jacket",shirt:"#6236ae",shirt2:"#e9b514",backpack:"#283747",hat:"beanie",hatColor:"#661faf",hair:"ikal",head:"berlian",brow:"pendek",eyeSize:.88,eyeForm:"tinggi",eyeGap:1.22,mark:"bintik",headAspect:1.05};
const hikers:Person[]=[
 {...base,role:"mahasiswa",shirt:"#e51f63",shirt2:"#eec379",garment:"jacket",backpack:"#075e66",hair:"tirai",head:"tegas",eyeForm:"bundar",eyeHigh:.95,lids:.34,mouthW:.8,brow:"kacang"},
 {...base,role:"mahasiswa",shirt:"#19876b",shirt2:"#91dfc4",garment:"tee",backpack:"#e66321",hair:"belah",head:"kotak",eyeForm:"tinggi",eyeSize:1.24,eyeGap:.84,headAspect:.86,brow:"lurus"},
 {...base,role:"mahasiswa",shirt:"#f6bd30",shirt2:"#175479",garment:"jacket",backpack:"#623498",hair:"keriting",head:"lebar",eyeHigh:-.84,mark:"codet",mouthW:1.23,brow:"tebal"},
 {...base,role:"mahasiswa",shirt:"#df3744",shirt2:"#eae7bf",garment:"tee",backpack:"#23378a",hair:"jabrik",head:"lonjong",eyeGap:1.23,eyeSize:.79,eyeForm:"pipih",brow:"pendek",lids:.26},
 {...base,role:"mahasiswa",shirt:"#533cb2",shirt2:"#ffdf5c",garment:"jacket",backpack:"#edb21e",hair:"sapuan",head:"lancip",eyeGap:.85,mark:"lesung",eyeHigh:.8,brow:"lengkung",mouthW:.82},
];
const members:Member[]=[
 {name:"wulan",person:wulan,at:[W,0],W:.49},{name:"ikin",person:ikin,at:[I,0],W:.508},{name:"ketua",person:chief,at:[4.63,.02],W:.5},
 ...hikers.map((person,i):Member=>({name:"hiker"+i,person,at:[-4.7+1.42*i,-2.09],W:.43}))
];
const say=(i:number,j:number):Beat=>({t:a(i)-.04,talk:WORDS.slice(i,j+1).map(w=>[w.a,w.b,w.w.replace(/["!?.,]/g,"")] as [number,number,string]),accents:[a(i+1),a(j-1)],seed:i});
type Grip=(t:number)=>Pt;
const op=(t:number,end:number,grip:Grip,gripL?:Grip,lean=0,carry=false):Beat=>({t,dur:end-t,operate:{grip,gripL,lean:()=>lean,height:()=>1,stance:.28,...(carry?{carry:true as const}:{})}});
const shoulder=(p:Grip,k:number):Grip=>t=>{const [x,y,z]=p(t);return [x+k*.188,y+.197,z+.04]};
const blueGrip:Grip=t=>{const [x,y,z]=shoulder(blue,1)(t);return [Math.min(W+.55,x)-.06*rubbing(t),y-rubbing(t)*(.23+.062*Math.sin(t*15)),z+.061*rubbing(t)]};
const hip=(x:number):Grip=>()=>[x,.69,.09];
const wdoor:Pt=[-D,Y,Z];
const tracks:Record<string,Beat[]>={
 wulan:[{t:-2,attend:wdoor},{t:-2,stance:"hip",hand:"l"},op(-1.6,2.1,throwHand,hip(W-.19),9),{t:-1,face:"focus",dur:2.35},{t:1.46,face:"proud",dur:2.1},{t:a(9),attend:"ikin"},{t:a(15),point:wdoor,dur:1.2,lean:12},{t:a(21),face:"doubt",dur:2.07},
 {t:9.03,walk:[-.855,.448],dur:1.19},{t:a(26)-.38,attend:wdoor},op(a(26)-.51,a(31)+.06,doorGrip,hip(-1.048),11),{t:a(31)+.15,walk:[W,0],dur:1.06},{t:a(26),face:"smug",dur:2.7},
 {t:a(33),point:[-.71,1.43,Z],dur:1.92,lean:9,dip:0},{t:a(45),body:"stoop",dur:1.95,lean:13},
 {t:a(62)-.37,face:"focus",dur:3.36},{t:25.98,walk:[-1.02,.465],dur:.96},{t:27.75,walk:[W,0],dur:.83},op(a(66)-1.12,a(67)-.23,doorGrip,hip(-1.01),11),op(a(67)-.24,a(78)+.42,blueGrip,t=>[Math.min(W-.09,blue(t)[0]-.188),blue(t)[1]+.197,blue(t)[2]+.04],4),{t:a(68),attend:blue},{t:a(71),face:"proud",dur:1.22},{t:a(74),face:"focus",dur:1.65},
 {t:a(79),attend:wdoor},{t:a(85),point:wdoor,dur:1.5},{t:a(93),attend:"ketua"},{t:a(100)-.5,attend:wdoor},{t:a(101),face:"focus",dur:2},{t:a(109),attend:"ikin"},{t:a(115),face:"doubt",dur:2.1},{t:a(144),face:"surprise",dur:1.2},
 {t:a(161)-.42,attend:wdoor},{t:a(162),body:"stoop",dur:1.2,lean:12},{t:a(171),face:"proud",dur:1.26},
 op(a(176)-.01,a(186)+.15,blueGrip,shoulder(blue,-1),1,true),{t:a(176),attend:blue},{t:a(182),face:"proud",dur:2.6},
 {t:a(186)-.17,attend:"ketua"},op(a(187)-.2,a(189),ticket,hip(W-.19),13),{t:a(187),face:"laugh",dur:1.58},
 {t:T.tomorrow,attend:"ikin"},{t:a(193),face:"surprise",dur:1.61},{t:a(195),glance:rack,dur:2.2},{t:a(204),face:"laugh",dur:1.78}],
 ikin:[{t:-1,attend:"wulan"},{t:-1,stance:"hip"},{t:1.59,face:"doubt",dur:3.7},{t:a(15),point:[D,Y,Z],hand:"l",dur:1.44,lean:12},
 {t:a(20)-.39,hop:2,dur:1.36},{t:a(22)-.19,face:"smug",dur:2.05},say(22,25),{t:a(23)-.16,point:"wulan",hand:"l",dur:1.24,lean:11},
 {t:a(31),attend:[D,Y,Z]},{t:a(34),body:"stoop",dur:1.94,lean:-13},{t:a(41),point:[.79,1.41,-.25],hand:"l",dur:1.34,lean:6,dip:0},
 {t:a(50),attend:orange},{t:a(51),face:"doubt",dur:1.57},op(a(51)-.91,a(62)+.51,shoulder(orange,1),shoulder(orange,-1),0,true),
 {t:a(78)-.4,face:"focus",dur:2},op(a(78)-1,a(84),t=>[1.55+.055*Math.sin(11*t),.85+.075*Math.cos(8*t),.54],shoulder(orange,-1),4),{t:a(83)-.21,face:"smug",dur:1.39},
 op(a(84),a(91),t=>[1.72+.11*Math.cos(7*t),.78,.61],hip(1.2),15),
 {t:a(91),attend:"ketua"},{t:a(92),face:"proud",dur:3.4},op(a(96)-.75,a(99)+.55,t=>{const [x,y,z]=packet(t);return [x-.24,y,z]},hip(1.19),14),
 op(a(106)-.37,a(118)-.6,shoulder(orange,-1),hip(1.16),10,true),{t:a(105),attend:orange},{t:a(110),face:"doubt",dur:1.44},{t:a(112)-.35,attend:"ketua"},{t:a(112)-.19,face:"smug",dur:3.13},say(114,117),
 {t:a(118)-.4,attend:orange},op(a(118)-.56,a(129)-.34,pocketAt,hip(1.21),16),{t:a(119),face:"focus",dur:2.09},{t:a(127)-.21,face:"surprise",dur:1.18},
 op(a(129)-.32,a(139)-.39,shoulder(orange,1),shoulder(orange,-1),14,true),{t:a(130),face:"worried",dur:2.1},{t:a(135),glance:[1.8,H,.8],dur:1.24},op(a(139)-.38,T.cut+.31,shoulder(orange,-1),hip(1.16),13,true),{t:a(139),attend:bump},{t:a(141),lean:13},{t:a(144),face:"surprise",dur:1.8},{t:a(147),lean:0},
 {t:a(161),attend:"wulan"},{t:a(180),face:"regret",dur:4.83},{t:a(187),stance:"chest"},
 {t:a(188)-.35,walk:[.53,.01],dur:1.11},{t:T.tomorrow,walk:[-.18,.89],dur:1.7},{t:T.tomorrow,face:"sheepish",dur:2.21},op(T.tomorrow-.55,TOTAL+.45,t=>{const [x,y,z]=rack(t);return [x+.33,y,z]},undefined,-7),
 {t:a(194),glance:rack,dur:2.23},{t:a(202),face:"sheepish",dur:3.29},say(204,208)],
 ketua:[{t:-1,attend:"ikin"},{t:-1,stance:"chest"},{t:a(91)-.86,walk:[K,.02],dur:2.54},{t:a(96),attend:packet},op(a(96)-.08,a(100),hip(K+.17),t=>{const [x,y,z]=packet(t);return [x+.23,y,z]},-9),
 {t:a(104)-.37,attend:bump},op(a(104)-.55,a(112),hip(K+.16),t=>t<T.open+.66?[2.12,.74+.19*sm(t,T.open,T.open+.65),.62]:pressHand(t),-14),{t:a(108),face:"doubt",dur:2.34},{t:a(112),attend:"ikin"},{t:a(115),face:"doubt",dur:2.73},
 {t:a(118),attend:orange},op(a(118)-.36,a(129),hip(K+.15),shoulder(orange,1),-13),{t:a(127),face:"worried",dur:2.4},{t:a(135),body:"stoop",dur:1.31,lean:-14},
 {t:a(139)-.25,attend:bump},op(a(139)-.19,T.cut+.4,hip(K+.17),pressHand,-13),{t:a(144),face:"surprise",dur:1.86},
 {t:a(158),walk:[3.09,.02],dur:1.05},{t:a(161),walk:[3.09,1.65],dur:1.88},{t:a(167),walk:[-.19,1.58],dur:3.78},{t:a(177),walk:[-.18,.55],dur:1.44},{t:a(176),attend:"wulan"},{t:a(179),face:"proud",dur:2.1},op(a(185),a(188)+.55,hip(.01),ticket,-12),
 {t:a(188),walk:[-.14,1.93],dur:1.62},{t:a(190),walk:[4.21,2.03],dur:4.9}],
};
hikers.forEach((_,i)=>{tracks["hiker"+i]=[{t:.3,walk:[-2.03+i*1.39,-2.09],dur:7.88},{t:8.3,attend:"wulan"},{t:22,glance:"ikin",dur:4},{t:41,attend:"ketua"},{t:58,face:"doubt",dur:2.5},{t:77,attend:"wulan"},{t:81.2,hop:1,dur:1.1}]});
const team=members.map((m,i)=>({...m,lively:true,loose:true,seed:71+29*i}));
const raw=makeCast(team, tracks, SOLIDS);
export const cast={...raw,actors:(t:number,cam?:Cam)=>inside(t)?[]:raw.actors(t>=LOOP_IN?t-TOTAL:t,cam).filter(p=>p.key!=="ketua"||t<T.tomorrow).map(actor=>{
 // The leader handles the jacket with his left hand, so the foreground layer follows that grip.
 if(actor.key==="ketua"&&actor.near) actor.near=t>T.cut?ticket(t):t>a(104)-.5?pressHand(t):packet(t);
 return actor;
})};

const cam = (x:number,y:number,z:number,lx:number,ly:number,lz:number,fov:number):Cam => ({pos:V(x,y,z), look:V(lx,ly,lz), fov});
export const shots: Shot[] = [
  { from: 0, target: "Wulan melempar dua bola", size: "close", a: cam(-1, 1.32, 3.31, -1, 0.88, 0, 46), b: cam(-0.74, 1.28, 3.06, -0.961, 0.8752, 0, 46), ease: "io" },
  { from: wa("bola", 0) - 0.16, target: "bola ke pengering", size: "insert", glide: 0.55, a: cam(-0.9, 1.13, 2.1, -0.65, 0.93, -0.24, 44), b: cam(-0.74, 1.09, 1.73, -0.626, 0.9252, -0.24, 44), ease: "lin" },
  { from: wa("Wulan", 1) - 0.12, target: "dua penatu dan rombongan pendaki", size: "aerial", a: cam(-0.72, 6.8, 10, 0.1, 0.85, -1.7, 56), b: cam(0.13, 6.21, 9.48, 0.2275, 0.7792, -1.7, 56), ease: "out" },
  { from: wa("Ikin", 1) - 0.48, target: "Ikin ngakak", size: "medium", a: cam(0.78, 1.4, 4.61, 1.15, 0.84, 0, 46), b: cam(1.1, 1.26, 4.36, 1.198, 0.8232, 0, 46), ease: "lin" },
  { from: wa("\"Sekalian", 0) - 0.28, target: "ejekan raket", size: "close", glide: 0.51, a: cam(0.86, 0.44, 3.45, 1.29, 1.02, 0, 45), b: cam(1.08, 0.53, 3.33, 1.323, 1.0308, 0, 45), ease: "io" },
  { from: wa("Wulan", 2) - 0.42, target: "Wulan menutup pintu", size: "medium", glide: 0.56, a: cam(-0.62, 1.4, 4.55, -1, 0.88, -0.06, 46), b: cam(-0.83, 1.44, 4.36, -1.0315, 0.8848, -0.06, 46), ease: "lin" },
  { from: wa("Masing-masing", 0) - 0.1, target: "masing-masing satu jaket", size: "wide", glide: 0.65, a: cam(0.72, 2.12, 7.18, 0, 0.95, -0.4, 47), b: cam(0.11, 2.36, 6.88, -0.0915, 0.9788, -0.4, 47), ease: "out" },
  { from: wa("Sesuai", 0) - 0.4, target: "label jaket dan petunjuk", size: "insert", a: cam(-.87, 1.654, 1.22, -.77, 1.47, -.14, 42), b: cam(-.74, 1.59, 1.16, -.766, 1.45, -.14, 42), ease: "lin" },
  { from: wa("keduanya", 0) - 0.28, target: "pemilih suhu rendah", size: "insert", glide: 0.43, a: cam(-0.41, 1.5, 0.94, -0.31, 1.41, -0.19, 42), b: cam(-0.3, 1.46, 0.87, -0.2935, 1.4052, -0.19, 42), ease: "io" },
  { from: wa("Sejam", 0) - 0.12, target: "sejam kemudian", size: "medium", a: cam(-0.06, 2.4, 4.55, -0.45, 0.97, -0.15, 47), b: cam(-0.29, 2.16, 4.3, -0.4845, 0.9412, -0.15, 47), ease: "lin" },
  { from: wa("jaket", 2) - 0.36, target: "ruas biru menggembung", size: "insert", glide: 0.58, a: cam(-0.93, 1.21, 1.89, -0.53, 0.92, -0.31, 45), b: cam(-0.75, 1.1, 1.79, -0.503, 0.9068, -0.31, 45), ease: "out" },
  { from: wa("Punya", 0) - 0.36, target: "Ikin menunjukkan jaket kempis", size: "close", glide: 0.65, a: cam(1.89, 1.5, 3.4, 1.4, 0.94, 0, 46), b: cam(1.68, 1.47, 3.22, 1.3685, 0.9364, 0, 46), ease: "lin" },
  { from: wa("kecuali", 0) - 0.45, target: "benjolan di sisi saku", size: "insert", glide: 0.77, a: cam(1.76,.91,1.51,1.549,.655,.43,42), b: cam(1.92,.767,1.012,1.55,.656,.433,42), ease: "io" },
  { from: wa("Tiap", 0) - 0.36, target: "setiap dua puluh menit", size: "medium", a: cam(-1.81, 1.68, 4.58, -1.02, 0.9, -0.18, 46), b: cam(-1.59, 1.53, 4.37, -0.987, 0.882, -0.18, 46), ease: "lin" },
  { from: wa("mengeluarkan", 0) - 0.46, target: "jaket keluar lalu diguncang", size: "close", glide: 0.56, a: cam(-1.05, 1.38, 3.58, -1.23, 0.89, 0, 45), b: cam(-1.44, 1.1, 3.42, -1.2885, 0.8564, 0, 45), ease: "out" },
  { from: wa("lalu", 0) - 0.29, target: "Wulan memijat ruas", size: "insert", glide: 0.57, a: cam(-1.6, 1.06, 1.94, -1.31, 0.79, 0.35, 47), b: cam(-1.44, 1, 1.73, -1.286, 0.7828, 0.35, 47), ease: "lin" },
  { from: wa("Ikin", 3) - 0.38, target: "Ikin meraba kain", size: "medium", glide: 0.68, a: cam(0.71, 1.55, 4.59, 1.48, 0.8, 0.18, 46), b: cam(1.2, 1.33, 4.18, 1.5535, 0.7736, 0.18, 46), ease: "io" },
  { from: wa("Kering.", 0) - 0.59, target: "merasa menang", size: "close", glide: 0.4, a: cam(1.6, 0.57, 3.45, 1.32, 1.03, 0, 45), b: cam(1.71, 0.62, 3.4, 1.3365, 1.036, 0, 45), ease: "lin" },
  { from: wa("Dia", 1) - 0.09, target: "bungkus dan pita emas", size: "insert", glide: 0.65, a: cam(1.97, 1.85, 2.09, 1.66, 0.64, 0.57, 44), b: cam(1.43, 1.36, 2.3, 1.6225, 0.592, 0.57, 44), ease: "out" },
  { from: wa("Begitu", 0) - 0.35, target: "ketua klub tiba", size: "wide", a: cam(2.91, 2.13, 7.28, 1.62, 0.77, -0.24, 49), b: cam(2.34, 1.94, 7.07, 1.5345, 0.7472, -0.24, 49), ease: "lin" },
  { from: wa("Ikin", 4) - 0.54, target: "serah terima di meja", size: "medium", glide: 0.62, a: cam(1.77, 1.64, 4.69, 1.89, 0.87, 0.09, 46), b: cam(2.11, 1.51, 4.55, 1.941, 0.8544, 0.09, 46), ease: "io" },
  { from: wa("Mesin", 0) - 0.35, target: "tabung Wulan masih berputar", size: "insert", glide: 0.74, a: cam(-0.21, 1.18, 2.37, -0.55, 0.94, -0.3, 45), b: cam(-0.68, 0.99, 2.11, -0.6205, 0.9172, -0.3, 45), ease: "lin" },
  { from: wa("Ketua", 0) - 0.31, target: "ketua membuka bungkusan", size: "medium", glide: 0.7, a: cam(2.48, 1.8, 4.65, 1.96, 0.8, 0.16, 46), b: cam(2.2, 1.57, 4.43, 1.918, 0.7724, 0.16, 46), ease: "out" },
  { from: wa("dan", 1) - 0.34, target: "raba benjolan", size: "insert", glide: 0.63, a: cam(2.33, 1, 1.64, 2.06, 0.71, 0.47, 46), b: cam(2.14, 0.84, 1.43, 2.0315, 0.6908, 0.47, 46), ease: "lin" },
  { from: wa("Ikin", 5) - 0.48, target: "kelerengnya ikut kecuci", size: "close", glide: 0.67, a: cam(0.86, 0.95, 3.51, 1.33, 0.99, 0, 44), b: cam(1.41, 1.33, 3.45, 1.4125, 1.0356, 0, 44), ease: "io" },
  { from: wa("Ikin", 6) - 0.54, target: "tiga saku terbalik", size: "insert", glide: 0.64, a: cam(1.49,1.02,2.14,1.752,.7,.44,44), b: cam(1.76,.87,1.78,1.744,.7,.44,44), ease: "lin" },
  { from: wa("Kosong", 0) - 0.36, target: "saku kosong", size: "medium", glide: 0.48, a: cam(1.52, 1.27, 4.45, 1.84, 0.84, 0.14, 47), b: cam(1.68, 1.31, 4.37, 1.864, 0.8448, 0.14, 47), ease: "out" },
  { from: wa("Dia", 2) - 0.21, target: "goyang di atas meja", size: "close", glide: 0.52, a: cam(2.02, 1.26, 3.48, 1.62, 0.86, 0.24, 47), b: cam(1.68, 1.38, 3.4, 1.569, 0.8744, 0.24, 47), ease: "lin" },
  { from: wa("Tak", 0) - 0.4, target: "permukaan meja kosong", size: "insert", glide: 0.51, a: cam(1.91, 1.68, 1.94, 1.72, 0.47, 0.84, 44), b: cam(1.79, 1.49, 1.88, 1.702, 0.4472, 0.84, 44), ease: "io" },
  { from: wa("Ketua", 1) - 0.45, target: "ketua menekan", size: "medium", glide: 0.65, a: cam(2.53, 1.31, 4.66, 1.97, 0.86, 0.17, 46), b: cam(2.24, 1.18, 4.42, 1.9265, 0.8444, 0.17, 46), ease: "lin" },
  { from: wa("Kelerengnya", 0) - 0.75, target: "kelereng gepeng", size: "insert", glide: 0.72, a: cam(2.38, .845, 1.29, 2.051, .665, .48, 43), b: cam(2.29, .772, 1.07, 2.034, .665, .48, 43), ease: "out" },
  { from: wa("Ternyata,", 0) - 0.13, target: "isi ruas jaket", size: "insert", a: cam(0.12, 0.99, 1.5, 0, 0.92, 0, 42), b: cam(-0.09, 0.99, 1.25, -0.0315, 0.92, 0, 42), ease: "lin" },
  { from: wa("masih", 2) - 0.3, target: "bulu lembap menggumpal", size: "close", a: cam(0, 1.2, 3.45, 0, 0.94, 0, 46), b: cam(0.26, 0.95, 3.28, 0.039, 0.91, 0, 46), ease: "io" },
  { from: wa("Di", 0) - 0.1, target: "tabung Wulan", size: "medium", a: cam(-1.33, 1.31, 4.55, -0.95, 0.94, 0, 46), b: cam(-1.12, 1.22, 4.44, -0.9185, 0.9292, 0, 46), ease: "lin" },
  { from: wa("benturan", 0) - 0.23, target: "bola bersih mengenai kain", size: "insert", glide: 0.56, a: cam(-0.73, 1.09, 1.91, -0.55, 0.92, -0.46, 45), b: cam(-0.31, 0.96, 1.44, -0.487, 0.9044, -0.46, 45), ease: "out" },
  { from: wa("supaya", 0) - 0.37, target: "bulu mengembang", size: "close", glide: 0.55, a: cam(-1.22, 1.45, 3.4, -0.98, 0.87, -0.14, 46), b: cam(-0.99, 1.34, 3.25, -0.9455, 0.8568, -0.14, 46), ease: "lin" },
  { from: wa("Jaket", 0) - 0.4, target: "periksa sampai dalam", size: "medium", glide: 0.58, a: cam(-1.9, 1.4, 5.64, -1.01, 0.9, 0.05, 49), b: cam(-1.37, 1.21, 5.31, -0.9305, 0.8772, 0.05, 49), ease: "io" },
  { from: wa("dan", 3) - 0.49, target: "ruas penuh dan merata", size: "insert", glide: 0.57, a: cam(-1.08, 1.1, 2.22, -1.34, 0.81, 0.35, 45), b: cam(-1.42, 0.88, 2.32, -1.391, 0.7836, 0.35, 45), ease: "lin" },
  { from: wa("Wulan", 7) - 0.42, target: "nota pesanan untuk Wulan", size: "wide", a: cam(-0.94, 2.61, 6.98, -0.15, 0.83, -0.05, 50), b: cam(-0.58, 2.18, 7.1, -0.096, 0.7784, -0.05, 50), ease: "out" },
  { from: wa("Besoknya,", 0) - 0.18, target: "Ikin membawa raket", size: "medium", a: cam(0.59, 1.72, 5.26, -0.55, 0.89, 0.9, 46), b: cam(0.04, 1.43, 5.17, -0.6325, 0.8552, 0.9, 46), ease: "lin" },
  { from: wa("Di", 1) - 0.34, target: "dua bola di senar", size: "insert", glide: 0.63, a: cam(-0.49, 1.95, 2.06, -0.76, 0.92, 1.15, 42), b: cam(-0.93, 1.74, 2.14, -0.826, 0.8948, 1.15, 42), ease: "io" },
  { from: wa("Ikin", 8) - 0.36, target: "bisikan main ganda", size: "close", glide: 0.71, a: cam(0.34, 1.2, 4.28, -0.53, 1.01, 0.78, 47), b: cam(-0.14, 1.32, 4.1, -0.602, 1.0244, 0.78, 47), ease: "lin" },
  { from: wa("ganda?\"", 0) + 0.32, target: "kembali ke Wulan", size: "close", a: cam(-1, 1.32, 3.31, -1, 0.88, 0, 46), b: cam(-1, 1.32, 3.31, -1, 0.88, 0, 46), ease: "out" },
];
