import type {SfxEvent} from "../../src/sfx.ts";
import type {SfxName} from "../../src/catalog.ts";
import type {StoryT} from "../../src/schema.ts";
import {wa,shots,T} from "./cast.ts";
export const music={track:"bed-clockwork",level:.72} as const;
export function sfx(_story:StoryT):SfxEvent[]{
 const ev:SfxEvent[]=[];
 const add=(t:number,name:SfxName,why:string,vol=.26)=>{
 if(t>T.short-.55&&t<T.short)return;
 ev.push({t:Math.round(t*30)/30,name,why,vol})};
 shots.slice(1).forEach((s,i)=>add(s.from,i%2?"swish":"swoop",s.target??"cut",.14));
 const cues:[number,SfxName,string][]=[
 [1,"mug-clink","kaleng"],[2,"fabric-flap","kuas"],[14,"log-drum-hi","pesanan"],[20,"cork-pop","loncat"],[25,"spring-boing","lelucon"],[31,"fabric-flap","oles"],[38,"tock","waktu"],[41,"log-drum-mid","ketuk"],[42,"woodblock-lo","ketuk"],[51,"stick-creak","retakan"],[57,"wood-crack","belah"],[65,"sparkle","mulus"],[70,"crunch","gergaji"],[73,"pop-wood","jatuh"],[76,"zoom-whoosh","meteran"],[79,"tick","dua meter"],[82,"low-battery","kurang"],[86,"switch","pas"],[90,"plip-hi","air"],[99,"sweep-pop","susut"],[103,"wood-crack","retak"],[105,"puff","lilin"],[110,"coin","pesanan"],[115,"woodblock-lo","papan"],[121,"plunger-pop","ulang tahun"]];
 cues.forEach(([i,n,why])=>add(wa(i),n,why,i===82?.46:.25));
 return ev.sort((a,b)=>a.t-b.t);
}
