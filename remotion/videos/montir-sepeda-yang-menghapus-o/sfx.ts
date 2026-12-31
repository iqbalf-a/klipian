import type {SfxEvent} from "../../src/sfx.ts";
import type {StoryT} from "../../src/schema.ts";
import {a,T,shots} from "./cast.ts";
export const music={track:"bed-glow",level:.52,loop:true} as const;
export const labels:[number,number,string][]=[
 [a(16),a(19)-.38,"17 SEPEDA"],[a(36),a(39),"2 RANTAI"],[a(45),a(48),"1 TETES"],[a(57),a(62),"4 PELANGGAN"],[a(67),a(69)+.73,"3 PUTARAN"],[a(75),a(80),"2 GARAPAN UCUP"],[a(81),a(87),"2 GARAPAN AJI"],[a(114),a(118)-.58,"4 TISU"],[a(126),a(133)+.46,"2 TIPIS"],[a(135),a(142)+.37,"2 PEKAT"],[a(161),a(167)+.26,"SELA RANTAI"],[a(171),a(176)+.22,"OLI BERLEBIH"],[a(187),a(191)-.32,"1 ROL = 1 TETES"],[a(209),a(213)-.17,"17 SEPEDA"],[a(217),a(221)-.38,"2 SEPEDA"]
];
export function sfx(_story:StoryT):SfxEvent[]{
 const out:SfxEvent[]=[];
 const add=(t:number,name:SfxEvent["name"],vol:number,why:string)=>{
 if(t>=a(126)-.6&&t<a(126))return;
 if(t>T.cut-.89&&t<T.cut)return;
 out.push({t:Math.round(t*60)/60,name,vol,why});
 };
 const cue=(i:number,name:SfxEvent["name"],why:string,v=.18)=>add(a(i),name,v,why);
 shots.slice(1).forEach(s=>add(s.from,s.glide?"whoosh-soft":"swish",s.glide?.068:.126,s.target!));
 labels.forEach(([t,,label])=>add(t-.06,"pop",.108,label));
 cue(2,"zipper-pull","wipe");cue(10,"tock","bet");cue(15,"water-pour","washing");cue(19,"spring-boing","laugh");
 cue(25,"leaf-rustle","rag");cue(29,"paper-slap","fold");cue(33,"plip-mid","lubricate");cue(38,"triangle-ding","shine");
 cue(45,"drip","suspended");cue(55,"rain-patter","dust",.09);cue(58,"bike-bell","rentals");cue(64,"bird-chirp","tea gardens");
 cue(72,"heartbeat","stakes");cue(79,"fan-whirr","freewheel");cue(84,"bike-bell","second pair");cue(87,"wave-wash","dust plume",.09);
 cue(92,"brake-squeal","return");cue(94,"punch-soft","pat");cue(99,"leaf-rustle","saddle dust");cue(102,"rubber-band-twang","sneeze");
 cue(105,"bongo-lo","pail");cue(111,"rimshot","joke");cue(113,"tape-rip","tissue");cue(121,"paper-slap","press");
 [126,128,135,138].forEach(i=>add(a(i)+.02,"paper-slap",i===126?.46:.19,"print"));cue(143,"dramatic-boom","black");cue(145,"tock","grit");
 cue(149,"plunger-pop","dab");cue(153,"squeak","smear");cue(157,"boing","moustache");cue(158,"reveal-chord","inside",.12);
 cue(162,"brick-clack-hi","pin");cue(168,"brick-click","reseat");cue(174,"rain-patter","grains",.105);
 cue(179,"plip-lo","tip");cue(183,"drip","roller");cue(190,"plip-mid","one drop");cue(193,"fan-whirr","backpedal",.11);
 [193,194,195,196,197,198,199].forEach(i=>cue(i,"castanets","links",.07));
 cue(204,"zipper-pull","wipe");cue(208,"water-pour","wash");cue(211,"stream-trickle","suds");cue(215,"bike-bell","return");cue(224,"paper-slap","cloth again");
 return out.sort((u,v)=>u.t-v.t);
}
