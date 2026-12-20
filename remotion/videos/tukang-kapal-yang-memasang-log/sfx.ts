import {shots} from "./cast.ts";
import type {SfxEvent} from "../../src/sfx.ts";
export const music={track:"bed-breeze",level:.38} as const;
export function sfx():SfxEvent[]{
const cues:SfxEvent[]=([[0,"metal-ting-hi"],[1.04,"ratchet"],[4.05,"wave-wash"],[7,"metal-ting-hi"],[8.4,"boing-small"],[11.7,"tick-soft"],[14,"eraser-rub"],[15.7,"eraser-rub"],[18,"ratchet"],[20.8,"metal-ting-hi"],[21.7,"metal-ting-hi"],[22.6,"wave-wash"],[24.5,"wave-wash"],[26.6,"wave-wash"],[28.9,"plop"],[30,"chime-bright"],[32.3,"boing-small"],[34.7,"marimba-low"],[36.8,"rain-patter"],[38.2,"rain-patter"],[39.9,"plop"],[41.4,"metal-ting-hi"],[43.7,"reveal-chord"],[46,"wave-wash"],[48,"bubble-pop"],[49,"bubble-pop"],[50.6,"metal-ting-hi"],[52,"bubble-pop"],[54,"wave-wash"],[56.7,"wave-wash"],[59.8,"boing-small"],[61.6,"metal-ting-hi"]] as const).map(([t,name])=>({t:Math.round(t*30)/30,name,why:"Aksi dan pergantian fokus",vol:.16}));
shots.slice(1).forEach((s,i)=>{if(i%3!==1&&!cues.some(e=>Math.abs(e.t-s.from)<.16)) cues.push({t:Math.round(s.from*30)/30,name:i%2?"tick-soft":"marimba-low",why:s.target??"cut",vol:.045})});return cues.sort((a,b)=>a.t-b.t)
}
