import type {SfxEvent} from "../../src/sfx.ts";
import type {SfxName} from "../../src/catalog.ts";
import type {StoryT} from "../../src/schema.ts";
import {wa,shots} from "./cast.ts";
export const music={track:"bed-picnic",level:.53} as const;
export function sfx(_story:StoryT):SfxEvent[]{
const ev:SfxEvent[]=[];
function add(t:number,name:SfxName,why:string,vol=.22){if(t>wa(86)-.56&&t<wa(86))return;ev.push({t:Math.round(t*30)/30,name,why,vol})}
shots.slice(1).forEach((s,i)=>add(s.from,i%2?"swish-soft":"swish-down",s.target??"cut",.09));
const cues:[number,SfxName,string][]=[
[2,"bamboo-clack","palang"],[5,"glass-ting","Doni"],[9,"click-soft","rebut"],[11,"notify-ding","seratus"],[16,"balloon-squeak","tawa"],[18,"bongo-hi","kelelawar"],[22,"bongo-lo","diam"],[24,"bamboo-clack","dua"],[27,"bamboo-clack","tusuk"],[33,"microwave-ding","oven"],[36,"glass-ting","rak"],[41,"cutlery-clatter","taruh"],[44,"triangle-ding","tinggi"],[51,"glockenspiel","satu"],[53,"pizzicato","turun"],[56,"balloon-rub","runtuh"],[59,"bongo-lo","jongkok"],[61,"click-soft","hilang"],[66,"rooster-crow","pagi"],[70,"bamboo-clack","putar"],[73,"glass-ting","bulat"],[76,"scissors-snip","iris"],[81,"notify-ding","ketemu"],[84,"bongo-lo","dasar"],[86,"triangle-ding","rahasia"],[91,"glockenspiel","mentega"],[97,"balloon-rub","rapuh"],[101,"bamboo-clack","terbalik"],[105,"glass-ting","dingin"],[110,"notify-ding","menang"],[114,"pizzicato","datang"],[119,"glockenspiel","panas"],[124,"bongo-hi","tempat"]];
cues.forEach(([i,n,w])=>add(wa(i),n,w));return ev.sort((a,b)=>a.t-b.t)
}
