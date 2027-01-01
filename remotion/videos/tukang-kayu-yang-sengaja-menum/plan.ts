import type {StoryT} from "../../src/schema.ts";
// signature-moment: lupa | jeruk di jempol
export function makePlan(story:StoryT){
 const total=story.duration, sting=story.beats[0].dur,outro=total-story.beats.at(-1)!.dur;
 return {m:{sting,stingEnd:sting,react:NaN,outro,end:total},total,loopWeight:(t:number)=>Math.max(0,Math.min(1,(t-outro)/.5)),tops:[] as {b:number;headline?:string}[],labels:[] as {to:number;text:string}[]};
}
export const HERO_BOX_AT=(_t:number)=>({x:540,y:960,w:0,h:0});
