import type {StoryT} from "../../src/schema.ts";
// signature-moment: jawab | inside the dew
export const ease=(v:number)=>v<=0?0:v>=1?1:v*v*(3-2*v);
export const move=(t:number,a:number,b:number)=>ease((t-a)/(b-a));
export const between=(t:number,a:number,b:number)=>move(t,a,a+.18)*(1-move(t,b-.16,b));
export const talk=(t:number,a:number,b:number)=>between(t,a,b)*(.25+.75*Math.abs(Math.sin(17*t)));
export const arms={
 stop: (t:number)=>-55-23*Math.sin(t*4),
 protest:(t:number)=>260-119*between(t,4.75,7.52),
 shut:(t:number)=>move(t,23.42,23.99)*(1-move(t,24.51,25.2)),
 pull:(t:number)=>move(t,26.58,27.58)
};
// Camera arrives just before the line. The next view is already moving on entry.
export const cuts=[0,3.56,8.44,11.63,17.72,21.92,25.61,30.42,36.15,40.85];
export const HERO_BOX_AT=(_t:number)=>({x:502,y:1050,w:820,h:1050});
export function makePlan(story:StoryT){
 let total=0;
 const starts=story.beats.map(b=>{const t=total;total=Math.round((t+b.dur)*100)/100;return t});
 const outro=starts[starts.length-1],sting=starts[1];
 return {total,starts,m:{outro,end:total,sting,stingEnd:sting,react:NaN},
 loopWeight:(t:number)=>move(t,outro,outro+.52),labels:[],tops:story.beats.slice(1,-1).map((b,i)=>({b:starts[i+2],headline:b.headline}))};
}
