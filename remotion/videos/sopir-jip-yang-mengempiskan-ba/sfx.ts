import type {SfxEvent} from "../../src/sfx.ts";
import type {StoryT} from "../../src/schema.ts";
import {T,wa,shots} from "./cast.ts";
export const music={track:"bed-train",level:.56,loop:true} as const;
const QUIET=[T.explain-.56,T.explain];
export function sfx(_story:StoryT):SfxEvent[]{
 const out:SfxEvent[]=[];
 function add(t:number,name:SfxEvent["name"],vol:number,why:string){
  if(t>wa(146)-.75&&t<wa(146))return;
  if(t>QUIET[0]-.26&&t<QUIET[1])return;
  out.push({t:Math.round(t*60)/60,name,vol,why});
 }
 const cue=(i:number,name:SfxEvent["name"],why:string,vol=.19)=>add(wa(i),name,vol,why);
 cue(0,"key-jingle","bleed valve",.15);cue(2,"steam-hiss","air escapes",.28);cue(6,"toggle-on","dial");
 cue(11,"sandal-flap","drivers");cue(13,"stamp","contract");cue(15,"water-splash","bay",.12);
 cue(18,"boing-small","two hops");cue(23,"balloon-rub","Bram jokes");cue(27,"knuckle-knock","check");cue(28,"spray-can","valve",.14);
 cue(32,"cloth-rustle","camera vests");cue(36,"wind-chime","beacon");cue(39,"crow-caw","morning bird",.09);
 cue(42,"countdown-beep","deadline");cue(44,"deep-rumble","ignition",.29);cue(47,"crunch","tread");cue(50,"chain-rattle","axle",.11);
 cue(54,"wind-gust","coast",.18);cue(59,"log-drum-mid","three turns");cue(61,"crunch","soft shoulder");cue(64,"shaker-tick","granules");
 cue(66,"balloon-rub","slip");cue(68,"deep-rumble","engine surges",.37);cue(71,"spray-can","flying sand");
 cue(74,"crunch","wheels dig");cue(77,"bag-rustle","sand piles");cue(80,"tape-stop","stuck");cue(83,"stomp","boots land");cue(86,"pan-clang","spade",.13);
 cue(88,"toggle-on","camera up");cue(92,"finger-snap","smile");add(wa(97)+.57,"scissors-snip",.36,"portrait shutter");
 cue(100,"deep-rumble","second engine",.26);cue(103,"wind-gust","passing");cue(106,"crunch","deep rut");
 cue(110,"brick-click-lo","tip");cue(113,"log-drum-lo","shallow rut");cue(117,"countdown-beep","one minute");cue(120,"chain-rattle","arrival",.12);
 for(let i=0;i<10;i++) add(T.run+i*.319,"footstep",.095,"steps");
 cue(129,"toggle-on","lens cap");cue(132,"water-splash","waves",.13);cue(134,"wind-chime","sun",.11);cue(138,"scissors-snip","shutter",.36);
 cue(141,"notify-ding","photos");cue(145,"radar-blip","inbox");cue(146,"sticker-peel","first print",.43);cue(153,"cloth-snap","second print");cue(156,"boing-small","shovel");
 cue(159,"xray-scan","inside the patch",.16);cue(164,"steam-hiss","air",.23);cue(167,"log-drum-lo","load");cue(171,"scan-sweep","contact grows");cue(175,"kalimba-a","longer");
 cue(179,"maracas","spreading");cue(183,"vibraphone","support",.12);cue(188,"wind-gust","float",.12);cue(192,"key-jingle","road");
 cue(196,"deep-rumble","pump",.23);cue(198,"spray-can","air flows");cue(201,"toggle-on","gauge stops");cue(204,"stamp","deal",.26);
 cue(207,"wind-chime","next dawn",.13);cue(213,"finger-snap","point");cue(217,"cloth-rustle","sheepish");cue(221,"plip-hi","please");
 shots.slice(1).forEach((q,i)=>add(q.from,i%2?"fabric-flap":"cloth-rustle",q.glide?.052:.088,"camera whoosh"));
 return out.sort((a,b)=>a.t-b.t);
}
