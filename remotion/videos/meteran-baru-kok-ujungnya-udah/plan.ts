import type {StoryT} from "../../src/schema.ts";
// signature-moment: nol | the contact face switches beneath one fixed zero guide
export function ease(t:number,a:number,b:number) {
 const x=Math.max(0,Math.min(1,(t-a)/(b-a)));
 return x*x*(3-2*x);
}
export const pulse=(t:number,a:number,b:number,c:number)=>ease(t,a,b)*(1-ease(t,b,c));
export function makePlan(story:StoryT) {
 const starts=story.beats.map((_,i)=>Math.round(30*story.beats.slice(0,i).reduce((n,b)=>n+b.dur,0))/30);
 const words=story.beats.flatMap((b,i)=>(b.words??[]).map(w=>({...w,a:+(w.a+starts[i]).toFixed(2)})));
 const at=(i:number)=>words[i].a;
 return {starts,catch:at(7),pull:at(14),draw:at(18),push:at(32),move:at(38),side:at(49),
   inner:at(55),outer:at(67),ask:at(82),jam:at(90),answer:at(105),reading:at(108),end:starts.at(-1)!};
}
// Millimetres from the initial edge. The tape is always read at the same mark.
export function contact(pressed:boolean,jammed=false,thickness=1) {
 const shift=pressed&&!jammed?thickness:0;
 const outer=pressed?0:-thickness;
 const zero=outer+thickness-shift;
 return {outer,inner:outer+thickness,zero,reading:100-zero};
}
export const atMark=(pitch:number,zero:number)=>pitch*(100-zero);
