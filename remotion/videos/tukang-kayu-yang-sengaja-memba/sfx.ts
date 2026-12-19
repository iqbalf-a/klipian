import {shots} from "./cast.ts";
import type {SfxEvent} from "../../src/sfx.ts";
export const music={track:"bed-funk",level:.38} as const;
export function sfx():SfxEvent[]{
const cues:SfxEvent[]=([[0,"fire-crackle"],[3,"finger-snap"],[5.9,"boing"],[9.7,"kentongan-knock"],[13.9,"wood-crack"],[15.4,"kentongan-knock"],[16.7,"woodblock-hi"],[17.7,"woodblock-hi"],[18.7,"woodblock-hi"],[20.4,"xylophone-c"],[21.5,"fire-crackle"],[23.55,"wood-crack"],[25,"wood-crack"],[27.5,"boing"],[29.8,"tape-rip"],[31.3,"xylophone-c"],[33,"finger-snap"],[37.4,"glass-clink"],[42.3,"xylophone-c"],[45,"fire-crackle"],[48.7,"wood-crack"],[53.6,"xylophone-c"],[54.8,"xylophone-c"],[56.4,"kentongan-knock"],[58.4,"boing"]] as const).map(([t,name])=>({t:Math.round(t*30)/30,name,why:"Aksi dan pergantian fokus",vol:.16}));
shots.slice(1).forEach((s,i)=>{if(i%3!==1&&!cues.some(e=>Math.abs(e.t-s.from)<.16)) cues.push({t:Math.round(s.from*30)/30,name:i%2?"finger-snap":"woodblock-hi",why:s.target??"cut",vol:.045})});return cues.sort((a,b)=>a.t-b.t)
}
