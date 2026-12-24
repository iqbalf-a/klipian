import type { StoryT } from "../../src/schema.ts";
export function makePlan(story: StoryT) {
 const starts=story.beats.map((_,i)=>+story.beats.slice(0,i).reduce((a,b)=>a+b.dur,0).toFixed(3));
 const total=story.duration, outro=total-story.beats.at(-1)!.dur;
 return {starts,total,m:{sting:starts[1],stingEnd:starts[1],react:NaN,outro,end:total},
 loopWeight:(t:number)=>Math.min(1,Math.max(0,(t-outro)/.5)),
 tops:[] as {b:number;headline?:string}[],labels:[] as {to:number;text:string}[]};
}
export function ease(t:number,a:number,b:number){
 const u=Math.max(0,Math.min(1,(t-a)/(b-a)));
 return u*u*(3-2*u);
}
// signature-moment: hasil | the second timer runs past the first
export const HERO_BOX_AT=()=>({x:540,y:1000,w:806,h:420});
export const transition=[5.29,9.57,13,16.9,36.28,46.29];
export const current=(t:number)=>1-.9*ease(t,26.4,35.55);
export const voltage=(t:number)=>ease(t,19.15,26.4);
// 16 equal increments from 20% to cutoff. PyBaMM Chen2020, values in seconds.
export const seconds=[364.83,1500.4];
export function elapsed(t:number){
 return 365*ease(t,37.3,40.53)+1136*ease(t,41.8,45.57);
}
