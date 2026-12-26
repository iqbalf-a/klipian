// signature-moment: jalur | one strip folds inward, the die rotates and a second strip spreads outward
import type {StoryT} from "../../src/schema.ts";
export const clamp=(x:number)=>Math.min(1,Math.max(0,x));
export function ease(t:number,a:number,b:number){
 const k=clamp((t-a)/(b-a));
 return k*k*(3-2*k);
}
export const bump=(t:number,a:number,b:number,c:number)=>ease(t,a,b)*(1-ease(t,b,c));
export function makePlan(s:StoryT){
 const starts=s.beats.map((_,i)=>Math.round(30*s.beats.slice(0,i).reduce((a,b)=>a+b.dur,0))/30);
 const words=s.beats.flatMap((b,i)=>(b.words??[]).map(w=>({...w,a:+(w.a+starts[i]).toFixed(2)})));
 const at=(i:number)=>words[i].a;
 return {starts,first:at(7)+.25,rotate:at(12),second:at(17)+.23,flip:at(28),other:at(41),
  pierce:at(67),bend:at(70),turn:at(78),out:at(87),ask:at(94),answer:at(106),remove:at(115)};
}
// The wire travels through a fixed entry, a quarter-circle and a flat run.
// Pay out the same length at both ends as is lost above the entry.
export const radius=64, run=105, entry=1080, length=326;
export const arc=radius*Math.PI/2;
export function fold(depth:number){
 const d=Math.min(depth,arc+run);
 const angle=clamp(d/arc)*Math.PI/2;
 const tail=Math.max(0,d-arc);
 return {y:entry-length+d,dx:radius*(1-Math.cos(angle)),dy:radius*Math.sin(angle),tail};
}
