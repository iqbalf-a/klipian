import type {StoryT} from "../../src/schema.ts";
import {pictureOf} from "../../src/timeline.ts";
// signature-moment: lepas | the inner dot leaves the stationary outer dot before the spring lifts the head
export function ease(t:number,a:number,b:number){
 const u=Math.min(1,Math.max(0,(t-a)/(b-a)));
 return u*u*(3-2*u);
}
export const pulse=(t:number,a:number,b:number,c:number)=>ease(t,a,b)*(1-ease(t,b,c));
export const rad=(n:number)=>n*Math.PI/180;
export function makePlan(story:StoryT){
 const starts=story.beats.map((_,i)=>Math.round(story.beats.slice(0,i).reduce((n,b)=>n+b.dur,0)*30)/30);
 const at=story.beats.flatMap((b,i)=>(b.words??[]).map(w=>+(w.a+starts[i]).toFixed(2)));
 const {fps,durationInFrames}=pictureOf(story);
 const last=(durationInFrames-1)/fps,end=starts.at(-1)!;
 // The replay and opening are the same shot. Run the closing frames
 // as negative time on the opening turn, reaching zero on the last frame.
 const hookClock=(t:number)=>t>=starts.at(-2)!?Math.min(0,t-last):t;
 const pumpClock=(t:number)=>t>=end?hookClock(t):t;
 return {starts,at,end,last,hookClock,pumpClock};
}
// Angles in screen coordinates. The two moving parts have separate references.
export function pump(t:number){
 const e=(a:number,b:number)=>ease(t,a,b);
 const shared=62-208*e(-.62,1.83)-87*e(2.11,2.93)-127*e(5.41,7.84)
   -107*e(19.59,21.07)-46*e(21.29,22.6)-76*e(23.61,25.08)-131*e(25.58,26.97)
   -360*e(37.72,39.63);
 const release=.25*e(43.44,44.94)+.33*e(47.88,48.94)+.42*e(49.42,50.42);
 const rise=e(50.6,51.92)+.044*pulse(t,51.9,52.05,52.29);
 const replay=t>=54;
 const collar=replay?360-298*e(54.83,56.42):shared;
 const head=collar-(replay?0:180*release);
 const lift=replay?0:24*release+124*rise;
 return {head,collar,lift,release:replay?0:release,spring:168+lift};
}
