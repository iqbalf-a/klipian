import type { StoryT } from "../../src/schema.ts";
export function makePlan(story: StoryT) {
 const starts=story.beats.map((_,i)=>+story.beats.slice(0,i).reduce((a,b)=>a+b.dur,0).toFixed(3));
 const total=story.duration, outro=total-story.beats.at(-1)!.dur;
 return {starts,total,m:{sting:starts[1],stingEnd:starts[1],react:NaN,outro,end:total},
 loopWeight:(t:number)=>Math.min(1,Math.max(0,(t-outro)/.5)),
 tops:[] as {b:number;headline?:string}[],labels:[] as {to:number;text:string}[]};
}
export const HERO_BOX_AT=(t:number)=>({x:540,y:960,w:t<2.5?660:740,h:840});
export function ease(t:number,a:number,b:number){
 const u=Math.max(0,Math.min(1,(t-a)/(b-a)));
 return u*u*(3-2*u);
}
export const press=(t:number)=>[2.94,3.87,6.31,20.4].reduce((n,a)=>n+ease(t,a,a+.1)-ease(t,a+.16,a+.32),0);
// signature-moment: geser | sliding contact footprint
