import type {StoryT} from "../../src/schema.ts";
// signature-moment: langkah | a whipping tail pulls one loop through the knot
export function ease(t:number,a:number,b:number){
 const u=Math.max(0,Math.min(1,(t-a)/(b-a)));
 return u*u*(3-2*u);
}
export const pulse=(t:number,a:number,b:number,c:number)=>ease(t,a,b)*(1-ease(t,b,c));
export function makePlan(story:StoryT){
 const starts=story.beats.map((_,i)=>Math.round(30*story.beats.slice(0,i).reduce((n,b)=>n+b.dur,0))/30);
 const words=story.beats.flatMap((b,i)=>(b.words??[]).map(w=>({...w,a:+(w.a+starts[i]).toFixed(2)})));
 const at=(i:number)=>words[i].a;
 return {starts,open:at(17),reverse:at(27),cross:at(28),thread:at(35),tight:at(39),ears:at(40),top:at(47),show:at(53),step:at(59),jerk:at(70),slip:at(74),free:at(77),quiz:at(89),answer:at(104),end:starts.at(-1)!};
}
export type Side=-1|1;
export function crossing(base:Side,loops:Side){
 // Sides are read at each stage. The free ends switch sides after the first throw.
 return {baseYellow:base===-1,loopYellow:loops===1,across:base!==loops};
}
export function slip(t:number){
 const fraction=.16*ease(t,34.32,35.04)+.28*ease(t,35.84,36.74)+.56*ease(t,36.86,37.82);
 return {fraction,reach:224*(1-fraction),tail:186+448*fraction};
}
