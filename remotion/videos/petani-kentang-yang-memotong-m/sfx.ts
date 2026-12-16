import type {SfxEvent} from "../../src/sfx.ts";
import type {SfxName} from "../../src/catalog.ts";
import type {StoryT} from "../../src/schema.ts";
import {wa,shots} from "./cast.ts";
export const music={track:"bed-bounce",level:.68} as const;
export function sfx(_story:StoryT):SfxEvent[]{
 const ev:SfxEvent[]=[];
 function add(t:number,name:SfxName,why:string,vol=.23){
 if(t>=wa(75)-.53&&t<wa(75))return;
 ev.push({t:Math.round(t*30)/30,name,why,vol})}
 shots.slice(1).forEach((s,i)=>add(s.from,i%2?"whoosh-soft":"zip",s.target??"cut",.135));
 const cues:[number,SfxName,string][]=[
 [2,"knife-chop","belah"],[4,"knife-chop","potong lagi"],[6,"pop-soft","empat bagian"],[12,"paper-slap","kontrak"],[18,"boing-small","Yudi ngakak"],[23,"slide-whistle-down","perkedel"],
 [27,"eraser-rub","putar umbi"],[31,"knife-chop","talenan"],[34,"marimba","dua puluh"],[39,"plop","tanam"],[41,"tick-soft","satu"],[44,"rattle","potongan"],[46,"chime","empat"],
 [48,"slowmo-tick","waktu berlalu"],[53,"bell-soft","tumbuh"],[57,"rubber-squeak","sama"],[61,"pop","baris kedua"],[64,"bubble-pop","daun"],[66,"stool-scrape","jongkok"],
 [69,"pop-soft","pucuk"],[71,"chime-bright","ketiga"],[74,"thread-pull","menoleh"],[75,"power-up","baris keempat"],[77,"boing-small","terkejut"],[79,"drum-roll","hitung"],
 [82,"marimba","dua puluh"],[86,"reveal-chord","tujuh puluh enam"],[92,"magnifier-ping","mata"],[95,"scan-sweep","putar"],[99,"pop","terpisah"],[105,"focus-beep","mata"],[109,"chime","tunas"],
 [112,"paper-crumple","kontrak"],[118,"metal-ting-hi","pisau"],[120,"rattle","keranjang"],[125,"ladle-tap","perkedel"]];
 cues.forEach(([i,n,why])=>add(wa(i),n,why,i===75?.36:.24));
 return ev.sort((a,b)=>a.t-b.t);
}
