import type { StoryT } from "../../src/schema.ts";
// signature-moment: kontras | double shutter callback
export function makePlan(story:StoryT){
 const total=story.duration,sting=story.beats[0].dur,outro=total-story.beats.at(-1)!.dur;
 return {m:{sting,stingEnd:sting,react:NaN,outro,end:total},total,loopWeight:(t:number)=>Math.min(1,Math.max(0,(t-outro)/.5)),tops:[] as {b:number;headline?:string}[],labels:[] as {to:number;text:string}[]};
}
