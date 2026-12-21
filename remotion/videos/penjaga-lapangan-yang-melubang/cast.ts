import type {Person} from "../../src/ricks3/draw.ts";
import type {Solid} from "../../src/ricks3/act.ts";
import {makeCast,type Member,type Beat,type Pt} from "../../src/ricks3/act.ts";
import {V,type Cam,type Shot} from "../../src/ricks3/core.ts";
import {track,ease} from "../../src/ricks3/gate/path.ts";
import words from "./words.json";
export const wa=(i:number)=>words[i].a,wb=(i:number)=>words[i].b,LOOP_AT=wb(128)+.01,TOTAL=LOOP_AT+.7;
export const enter=(t:number)=>13*(t-wa(7))/(wa(17)-wa(7));
export const inCut=(t:number)=>t>=wa(90)&&t<wa(118);
const beni:Person={role:"tukang",face:"ricks",skin:"#ffffff",hair:"cepak",hairColor:"#241611",hat:"bandana",hatColor:"#ef3822",shirt:"#ffcb36",shirt2:"#11765e",garment:"vest",pants:"#314e57",shoe:"#432517",build:"normal",head:"bulat",eyeGap:.9,eyeHigh:.26,brow:"lengkung"};
const jalu:Person={role:"warga",face:"ricks",skin:"#ffffff",hair:"keriting",hairColor:"#3b2016",shirt:"#334abc",shirt2:"#ff7942",garment:"jacket",pants:"#232248",shoe:"#fd502b",build:"slim",head:"lonjong",eyeGap:1.2,eyeSize:1.12,lids:.19,mark:"bintik",brow:"pendek"};
const pelatih:Person={role:"warga",face:"ricks",skin:"#ffffff",hair:"belah",hairColor:"#151531",shirt:"#d62442",shirt2:"#fff1c8",garment:"tee",pants:"#162339",shoe:"#ffffff",build:"round",head:"kotak",eyeHigh:-.45,eyeGap:1.04,eyeSize:.86,mouthW:1.23,brow:"tebal"};
const members:Member[]=[
{name:"beni",at:[.64,-4.26],W:.485,seed:79,person:beni},
{name:"jalu",at:[-.64,-4.26],W:.47,seed:125,person:jalu},
{name:"pelatih",at:[0,-5.37],W:.50,seed:36,person:pelatih}];
const say=(i:number,j:number):Beat[]=>[{t:wa(i),face:"talk",dur:wb(j)-wa(i)},{t:wa(i),talk:words.slice(i,j+1).map(w=>[w.a,w.b,w.w])}];
function work(t:number,end:number,r:Pt,l:Pt):Beat{return {t,dur:end-t,operate:{grip:()=>r,gripL:()=>l,lean:()=>3,height:()=>1,stance:.24}}}
const machine=(t:number,end:number)=>work(t,end,[.85,.81,-4.06],[.43,.81,-4.06]);
export const pour=(t:number)=>ease(t,wa(55),wa(57))-ease(t,wa(61),wa(62));
export const bucket=(t:number,d:number):Pt=>[d*.424,.83+.13*pour(t),-3.36];
export const SOLIDS:Solid[]=[
{id:"corer",x:[.31,.97],z:[-3.88,-3.29],t:[0,wa(55)]},
{id:"mower",x:[-.98,-.3],z:[-3.88,-3.18],t:[0,wa(55)]},
{id:"goal",x:[-2.53,2.53],z:[-7,-6.04]},
{id:"room",x:[-3,3],z:[-1.4,5.2]}];
const tracks:Record<string,Beat[]>={
 beni:[{t:0,attend:[.64,.4,-3.4]},machine(0,wa(7)),{t:wa(9),attend:"jalu"},{t:wa(18),stance:"hip"},{t:wa(24),face:"laugh",dur:.66},{t:wa(28),attend:"pelatih"},{t:wa(38),attend:[.64,.2,-3.4]},machine(wa(38),wa(49)),{t:wa(68),stance:"chest"},{t:wa(88),hop:.15,dur:.61},{t:wa(118),attend:"jalu"},{t:wa(124),face:"laugh",dur:.78},...say(126,128)],
 jalu:[{t:0,attend:"beni"},{t:wa(9),stance:"chest"},{t:wa(17),face:"laugh",dur:2.3},{t:wa(18),hop:.091,dur:.72,laugh:true},...say(19,24),{t:wa(20),point:[.64,.3,-3.45],dur:1.46},{t:wa(30),attend:[-.64,0,-3.42]},work(wa(33),wa(40),[-.43,.74,-4.02],[-.85,.74,-4.02]),{t:wa(48),face:"surprise",dur:1.43},{t:wa(66),body:"stoop",dur:1.74},{t:wa(83),face:"surprise",dur:1.72},{t:wa(118),walk:[-.29,-4.26],dur:1.06},{t:wa(119),attend:"beni"},...say(120,123),{t:wa(121),point:"beni",dur:1.02},{t:wa(128),face:"surprise",dur:.81}],
 pelatih:[{t:0,attend:"beni"},{t:wa(12),stance:"chest"},{t:wa(26),point:[-.61,.1,-3.46],dur:1.32},{t:wa(29),point:[.61,.1,-3.46],dur:1.34},{t:wa(46),walk:[0,-3.67],dur:2.42},{t:wa(54),attend:[0,0,-3.1]},{t:wa(54),dur:wa(62)-wa(54)+.27,operate:{grip:t=>bucket(t,1),gripL:t=>bucket(t,-1),lean:()=>0,height:()=>1}},{t:wa(64),walk:[.61,-3.05],dur:1.08},{t:wa(75),walk:[-.61,-3.05],dur:wa(83)-wa(75)},{t:wa(83),hop:.11,dur:.49},{t:wa(85),face:"surprise",dur:1.08},{t:wa(87),point:"beni",dur:1.54},{t:wa(97),walk:[0,-3.14],dur:.84},{t:wa(101),walk:[0,-5.37],dur:2.8}]
};
const base=makeCast(members,tracks,SOLIDS);
export const cast:typeof base={...base,actors(t,c){return inCut(t)?[]:base.actors(t,c)}};
const lens=(x:number,y:number,z:number,w:number,h=.14,side=0):Cam=>({pos:V(x+side*w,y+h*w,z+1.85*w),look:V(x,y,z),fov:51});
function shot(i:number,target:string,a:Cam,b?:Cam):Shot{return {from:wa(i),target,a,b:b??{...a,pos:a.pos.clone().lerp(a.look,.085)},ease:"io"}}
const face=(x:number)=>lens(x,1.15,-4.26,1.06,.11,-.25*x);
const pair=lens(0,.85,-4.22,2.3,.33);
const feet=(x:number)=>lens(x,.14,-3.05,.92,.77);
const drill=lens(.64,.24,-3.4,.78,.36,-.44);
const door=Array.from({length:145},(_,i)=>{const {x,y,z,tx,ty,tz,fov}=track(i*13/144);return {pos:V(x,y,z),look:V(tx+.29*ease(i,76,141)-.35*ease(i,80,132),ty+.16*ease(i,80,142),tz),fov:fov+12*ease(i,40,109)+10*ease(i,80,132)}});
const doorShots=door.slice(0,-1).map((a,i):Shot=>({from:wa(7)+(wa(17)-wa(7))*i/144,target:"ruang alat ke gawang",a,b:door[i+1],ease:"lin"}));
export const shots:Shot[]=[
shot(0,"Beni melubangi rumput",lens(.64,.84,-3.97,1.63,.31,-.35),lens(.64,.76,-3.65,1.52,.15,-.27)),shot(3,"tabung",drill),
...doorShots,
shot(17,"Jalu",face(-.64)),shot(19,"ejekan",pair),shot(22,"kelereng",face(-.64)),shot(25,"pelatih",lens(0,1.15,-5.37,.91)),shot(28,"dua petak",lens(0,.21,-4.1,2.71,2.42)),shot(31,"tanah",lens(0,.14,-3.43,2.02,.69)),
shot(34,"mesin potong",lens(-.64,.61,-3.91,1.38,.21,.49)),shot(36,"rata",lens(-.64,.21,-3.52,.92,.49)),shot(39,"Beni",face(.64)),shot(40,"tabung kecil",drill),shot(44,"angkat",lens(.64,.19,-3.37,.67,.31,.3)),shot(46,"inti",lens(.64,.13,-3.23,.85,.68)),shot(49,"sosis",lens(.62,.112,-3.2,.68,.25,-.61)),shot(52,"kaki",lens(.64,.25,-3.64,1.21,1.25,.46)),
shot(55,"ember",lens(0,.86,-3.68,2.52,.37)),shot(59,"air",lens(0,.37,-3.07,2.52,.5)),shot(62,"Jalu",feet(-.64)),shot(65,"genangan",lens(-.63,.05,-3.05,1.28,1.74,-.26)),shot(70,"Beni",feet(.64)),shot(73,"meresap",lens(.64,.05,-3.02,.73,1.58)),
shot(75,"uji sepatu",lens(0,.36,-3.11,2.03,.59)),shot(79,"injak",feet(-.61)),shot(83,"cipratan",lens(-.61,.23,-3.01,.88,.19,.3)),shot(86,"kaget",lens(-.61,1.16,-3.05,1.01)),shot(88,"pemenang",face(.64)),
shot(90,"akar",lens(0,.13,0,1.99)),shot(94,"tekanan",lens(0,.22,0,1.55)),shot(97,"air",lens(.06,.37,0,1.06)),shot(101,"rongga",lens(0,.24,0,1.25)),shot(105,"inti tercabut",lens(0,.33,0,.99)),shot(108,"jalan air",lens(0,.19,0,1.25)),shot(113,"akar",lens(.03,-.09,0,.91)),
shot(118,"mendekat",pair),shot(120,"pinjam",face(-.29)),shot(124,"senyum",face(.64)),shot(126,"balasan",lens(.17,.93,-4.26,1.99))];
export const outroShots:Shot[]=[{from:0,target:"loop",a:shots[0].a}];
