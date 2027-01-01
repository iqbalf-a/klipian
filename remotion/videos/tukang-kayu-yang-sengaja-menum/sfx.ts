import type {SfxEvent} from "../../src/sfx.ts";
import type {StoryT} from "../../src/schema.ts";
import {a,T,shots,strikes,peel} from "./cast.ts";
export const music={track:"bed-funk",level:.55,loop:true} as const;
export const labels:[number,number,string][]=[
 [a(4),a(7)-.39,"8 PAKU"],[a(13),a(18)-1.22,"37 PETI"],[a(35),a(39)+.31,"1 PETI"],[a(41),a(46)+.35,"1 PAPAN RETAK"],
 [a(74),a(77)+.81,"1 SUDUT"],[a(112),a(114)+.18,"3 LANGKAH"],[a(165),a(173)-.16,"UJUNG RUNCING"],[a(181),a(186)+.33,"UJUNG TUMPUL"],[a(202),a(208)+.49,"37 PETI"]
];
export function sfx(_story:StoryT):SfxEvent[]{
 const out:SfxEvent[]=[];
 function add(t:number,name:SfxEvent["name"],vol:number,why:string){
 if(t>=a(119)-.9&&t<a(119)||t>T.cut-.89&&t<T.cut)return;
 out.push({t:Math.round(t*60)/60,name,vol,why});
 }
 const cue=(i:number,name:SfxEvent["name"],why:string,v=.18)=>add(a(i),name,v,why);
 shots.slice(1).forEach(s=>add(s.from,s.glide?"hi-hat":"tail-flick",s.glide?.035:.092,s.target!));
 labels.forEach(([t,,label])=>add(t-.06,"pop-wood",.105,label));
 strikes.forEach((t,i)=>add(t,i<3?i===1?"mug-clink":"metal-clang":i%2?"bamboo-clack":"door-knock",.33,"palu"));
 cue(0,"lighter-flick","paku");cue(7,"wheel-squeak","kebun");cue(11,"kentongan-knock","saingan");
 cue(18,"shelf-wobble","tawa");cue(23,"paw-pat","ejekan");cue(29,"coin-drop","balik paku",.095);
 cue(32,"engine-rev","kebun",.085);cue(43,"door-creak","retak");cue(46,"sack-thud","gugur");
 cue(49,"mug-clink","memilih");cue(56,"door-creak","garis");cue(63,"balloon-squeak","gosok");
 cue(68,"lighter-flick","masih ada");cue(72,"velcro-rip","tempel");cue(77,"paw-pat","lipatan");
 cue(86,"saron-hit","pamer",.14);cue(90,"tambourine","berbuah",.135);
 cue(94,"tiny-step","datang");cue(96,"balloon-squeak","raba");add(peel,"velcro-rip",.09,"tersangkut");cue(103,"ding-long","jempol");
 cue(106,"sack-thud","panggul");[0,.62,1.26].forEach(o=>add(T.leave+o,"tiny-step",.133,"langkah"));
 cue(115,"kentongan-knock","panggil");cue(119,"crowd-ooh","jeruk di jempol",.38);cue(121,"mug-clink","putar",.245);
 cue(125,"sad-trombone","kaget",.127);cue(128,"slap-hit","turun");add(a(131)-.38,"sack-thud",.31,"peti mendarat");
 cue(134,"door-creak","belah");cue(138,"egg-crack","ujung");cue(142,"metal-clang","palu");cue(145,"door-knock","papan");
 cue(153,"lighter-flick","tumpul");cue(164,"ding-long","utuh");
 cue(165,"sonar-ping","serat",.19);cue(169,"door-creak","geser");cue(180,"egg-crack","terbelah",.33);
 cue(184,"mug-clink","rata");[186,187,188].forEach(i=>cue(i,"knife-chop","potong",.105));
 cue(195,"log-drum-hi","risiko");cue(200,"saron-hit","utuh");cue(206,"applause-small","dapat pesanan",.157);
 cue(209,"yawn","pagi",.133);cue(212,"coin-jar-shake","sekotak paku",.16);cue(217,"paw-pat","permintaan");
 return out.sort((u,v)=>u.t-v.t);
}