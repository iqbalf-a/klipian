import type {Person} from "../../src/ricks3/draw.ts";
import {makeCast,type Beat,type Member,type Pt,type Solid} from "../../src/ricks3/act.ts";
import {V,dolly,frame,type Shot,type Angle} from "../../src/ricks3/core.ts";
import words from "./words.json";
export const wa=(i:number)=>words[i].a,wb=(i:number)=>words[i].b,TOTAL=61.53,LOOP_AT=60.83,inCut=(t:number)=>t>=wa(92)&&t<wa(114);
export const unit=(t:number,a:number,d:number)=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,(t-a)/d)));
const raka:Person={role:"tukang",face:"ricks",skin:"#ffffff",hair:"jabrik",hairColor:"#24191a",hat:"bandana",hatColor:"#e73324",shirt:"#ffb927",shirt2:"#14505c",garment:"vest",pants:"#275269",shoe:"#5f291b",build:"slim",head:"kotak",mark:"codet",eyeGap:1.15,eyeSize:1.06,brow:"tebal"};
const yus:Person={role:"tukang",face:"ricks",skin:"#ffffff",hair:"keriting",hairColor:"#27161d",hat:"hardhat",hatColor:"#ffc126",shirt:"#2874c4",shirt2:"#ed861f",garment:"tee",pants:"#32334b",shoe:"#402725",build:"round",head:"lebar",lids:.17,eyeGap:.89,eyeSize:.95,mark:"bintik",brow:"pendek"};
const bos:Person={role:"warga",face:"ricks",skin:"#ffffff",hair:"jambul",hairColor:"#211922",shirt:"#773663",shirt2:"#fcc045",garment:"jacket",pants:"#20304a",shoe:"#2a1622",build:"normal",head:"lonjong",eyeGap:1.03,eyeSize:1.09,mustache:true,brow:"lurus"};
const members:Member[]=[{name:"raka",person:raka,at:[-.56,0],W:.49,seed:424},{name:"yus",person:yus,at:[.56,0],W:.5,seed:611},{name:"bos",person:bos,at:[0,-.86],W:.51,seed:81},
 ...["#ee5142","#299878","#efbe32","#6073b7"].map((shirt,i):Member=>({name:"crew"+i,person:{...bos,shirt,mustache:false,hair:i%2?"cepak":"belah",garment:"buttons",head:i%2?"bulat":"kotak",eyeGap:.83+.13*i,eyeHigh:-.8+.5*i,lids:.13*i,mouthW:.8+.18*i,brow:(["garis","tebal","lengkung","kacang"] as const)[i]},at:[[-6.1,-4.48,5.7,6.83][i],[-5.1,-5.1,-1.56,-1.56][i]],seed:13+i*9}))];
export const SOLIDS:Solid[]=[{id:"bench",x:[-1.32,1.32],z:[.27,.99]}];
export const FILLED=[{x:[-5,5],z:[-4,-1.5]},{x:[-5,5],z:[1.5,5.6]},{x:[-5,-1.45],z:[-2,1.5]},{x:[1.45,5],z:[-2,1.5]}];
export const MOVERS=[{id:"gerobak",at:(t:number):[number,number]=>[((t+1.48)%11)*2.75-15,-2.53]},{id:"troli",at:(t:number):[number,number]=>[15-((t+1.25)%11.6)*3,-3.94]}];
const say=(a:number,b:number):Beat[]=>[{t:wa(a),face:"talk",dur:wb(b)-wa(a)},{t:wa(a),talk:words.slice(a,b+1).map(w=>[w.a,w.b,w.w])}];
const work=(a:number,b:number,grip:(t:number)=>Pt,gripL?:(t:number)=>Pt):Beat=>({t:wa(a)-.4,dur:wa(b)-wa(a)+.4,operate:{grip,gripL,lean:()=>4,height:()=>1,stance:.3}});
export const torch=(t:number):Pt=>[-.24+.044*Math.sin(t*3),.995,.33];
export const cut=(t:number):Pt=>[.41+.3*unit(t,wa(36),2.65),.997+.13*(1-unit(t,wa(34),.8))+.006*Math.cos((t-wa(36))*7),.415];
export const lift=(t:number)=>unit(t,wa(66),.42)-unit(t,wa(68),.54);
export const sample=(t:number):Pt=>[-.28+.106*unit(t,wa(73),1.65),.83+.32*unit(t,wa(73),1.65),.33];
export const offer=(t:number)=>.56-.18*unit(t,wa(123),1.08);
const tracks:Record<string,Beat[]>={
 raka:[{t:0,attend:[-.55,.81,.55]},work(0,6,torch,()=>[-.74,.86,.34]),{t:wa(6),attend:"bos"},{t:wa(8),stance:"chest"},{t:wa(13),attend:"yus"},{t:wa(19),face:"surprise",dur:.75},{t:wa(21),attend:"bos"},{t:wa(33),attend:[.55,.8,.45]},{t:wa(45),attend:[-.55,.8,.48]},work(48,54,torch,()=>[-.74,.86,.34]),{t:wa(59),attend:"yus"},work(65,72,t=>[-.34,.825+.21*lift(t),.36],t=>[-.78,.825+.21*lift(t),.36]),work(72,92,sample,()=>[-.78,.88,.32]),{t:wa(114),attend:"bos"},{t:wa(119),hop:.076,dur:.52},{t:wa(120),face:"laugh",dur:1.1},{t:wa(122),attend:"yus"},{t:wa(128),stance:"hip"}],
 yus:[{t:0,attend:"raka"},{t:wa(8),stance:"hip"},{t:wa(13),face:"laugh",dur:.78},{t:wa(13),hop:.07,dur:.43,laugh:false},...say(15,20),{t:wa(16),point:[-.51,.78,.52],dur:1.72},{t:wa(21),attend:"bos"},{t:wa(33),attend:[.53,.78,.44]},work(33,44,cut),{t:wa(44),stance:"chest"},{t:wa(49),attend:"raka"},{t:wa(59),face:"laugh",dur:.9},...say(62,64),{t:wa(62),point:[-.55,.8,.42],dur:.74},{t:wa(68),face:"surprise",dur:1.76},{t:wa(73),attend:[0,1.16,.32]},{t:wa(78),lean:-6},{t:wa(82),lean:0},{t:wa(114),attend:"bos"},{t:wa(119),face:"surprise",dur:1.45},{t:wa(122),attend:"raka"},work(122,130,t=>[offer(t)+.23,.82+.15*unit(t,wa(123),.8),.36],t=>[offer(t)-.14,.82+.15*unit(t,wa(123),.8),.36]),...say(125,130)],
 bos:[{t:0,attend:"raka"},{t:wa(9),stance:"hip"},{t:wa(21),attend:"yus"},{t:wa(24),point:[0,.87,.5],dur:2.21},{t:wa(30),stance:"chest"},{t:wa(45),attend:"raka"},{t:wa(59),walk:[-1.43,-.86],dur:1.95},{t:wa(95),walk:[0,-.86],dur:2.6},{t:wa(69),face:"surprise",dur:1.12},{t:wa(116),point:[-.56,.85,.52],dur:2.5},...say(119,121)]};
members.slice(3).forEach((m,i)=>{
 const start=m.at[0],end=start+(i<2?11:-11);
 tracks[m.name]=Array.from({length:5},(_,j)=>({t:j*12,walk:[j%2?start:end,m.at[1]] as [number,number],dur:11.2}));
});
export const cast=makeCast(members,tracks,SOLIDS);
const man=(x:number,z=0,side=0,close=false)=>frame({pos:V(x,.12,z),h:1.53},close?"close":"medium","threeq",{side,w:close?1:1.32});
const obj=(x:number,y:number,z:number,w:number,angle:Angle="high",side=0)=>frame({pos:V(x,y-.1,z),h:.2},"insert",angle,{w,side});
const pair=frame({pos:V(0,.11,.12),h:1.58},"medium","eye",{w:1.99});
const aerial=frame({pos:V(0,0,-2.45),h:1.94},"aerial","high",{side:0});
const hook=frame({pos:V(-.47,.13,.12),h:1.46},"medium","threeq",{side:9,w:1.15}),R=man(-.56,0,15,true),Y=man(.56,0,-16,true),B=man(0,-.86,0,true);
const shot=(i:number,target:string,a:ReturnType<typeof frame>,speed=.13):Shot=>({from:wa(i),target,a,b:dolly(a,speed*Math.min(1.55,Math.max(.65,wb(i)-wa(i)+.56))/a.pos.distanceTo(a.look)),ease:i%2?"io":"lin"});
export const shots:Shot[]=[
shot(0,"Raka membakar",hook),shot(3,"papan mahal",obj(-.56,.87,.52,1.01,"threeq",-14),-.15),shot(6,"Raka dan Yus",pair),shot(8,"Yus",Y),
shot(10,"proyek hotel",aerial,-.15),shot(13,"tawa Yus",Y),shot(15,"ejekan",pair),shot(19,"sate",man(.56,0,-17,true)),
shot(21,"pemilik",B),shot(24,"pagar contoh",obj(0,1.28,-.49,.85,"eye")),shot(30,"syarat",B,-.14),
shot(33,"Yus",man(.56,.21,-18)),shot(35,"pahat",obj(.51,.94,.44,.69,"threeq",19)),shot(39,"ukiran",obj(.56,.82,.51,.74,"high")),
shot(42,"fokus Yus",Y),shot(44,"tiga sisik",obj(.56,.82,.51,.61,"high",-15),-.13),shot(48,"Raka",hook),shot(51,"menghitam",obj(-.56,.83,.52,.94,"high",13)),shot(54,"retak",obj(-.61,.81,.58,.38,"top")),shot(56,"ujung",man(-.56,.36,21)),
shot(59,"Yus",Y),shot(62,"tuding",pair),shot(65,"Raka membalik",man(-.56,.21,17)),shot(68,"sisi mulus",obj(-.56,.84,.51,.95,"high")),
shot(72,"angkat",man(-.51,.12,14)),shot(75,"potongan",pair),shot(78,"Yus kaget",man(.39,.1,-10,true)),shot(80,"samping",obj(-.006,1.19,.37,.64,"eye")),shot(83,"lapisan hitam",obj(.04,1.23,.36,.42,"threeq",14),-.1),shot(86,"Raka",R),shot(87,"kayu terang",obj(.03,1.18,.38,.55,"low",0)),
shot(92,"Jepang",pair),shot(98,"panas",hook),shot(105,"retakan",obj(-.56,.82,.5,.9,"high")),shot(110,"pola",pair),
shot(114,"pemilik",B),shot(116,"menunjuk",pair),shot(117,"papan Raka",obj(-.56,.83,.52,.91,"high")),shot(119,"naga",B,-.16),shot(122,"menyodorkan",pair),shot(125,"permintaan",Y),shot(129,"reaksi Raka",R)];
export const outroShots:Shot[]=[{from:0,target:"kembali ke api",a:hook}];
