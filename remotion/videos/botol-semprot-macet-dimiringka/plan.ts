import type {StoryT} from "../../src/schema.ts";
// signature-moment: pompa | the intake opens only as the spring returns the piston
export function ease(t:number,a:number,b:number){
 const u=Math.max(0,Math.min(1,(t-a)/(b-a)));
 return u*u*(3-2*u);
}
export const pulse=(t:number,a:number,b:number,c:number)=>ease(t,a,b)*(1-ease(t,b,c));
export const rad=(a:number)=>a*Math.PI/180;
export function makePlan(story:StoryT){
 const starts=story.beats.map((_,i)=>Math.round(30*story.beats.slice(0,i).reduce((n,b)=>n+b.dur,0))/30);
 const words=story.beats.flatMap((b,i)=>(b.words??[]).map(w=>({...w,a:+(w.a+starts[i]).toFixed(2)})));
 return {starts,tilt:words[11].a,prime:words[16].a,wet:words[20].a,release:words[53].a,press:words[69].a,refill:words[79].a,quiz:words[93].a,answer:words[101].a,end:starts.at(-1)!};
}
// Height of a horizontal surface above the centre of a tilted flat base.
// Once one corner is dry the water cross section becomes triangular.
export function depth(degrees:number,volume:number){
 const slope=Math.abs(Math.tan(rad(degrees))),half=192;
 return volume>=half*slope?volume:Math.sqrt(4*half*volume*slope)-half*slope;
}
export const level=(a:number,v:number,x:number)=>633-depth(a,v)-Math.tan(rad(a))*x;
export const squeezes=[.14,1.93,2.74,4.15,4.72,5.28,9.48,10.16,11.34,51.66];
export function motion(t:number){
 const e=(a:number,b:number)=>ease(t,a,b);
 const angle=-18+37*e(7.63,9.09)-37*e(17.44,19.39)+37*e(22.15,23.65)-37*e(44,46.12)+37*e(56.73,58.92);
 const press=squeezes.reduce((n,a)=>Math.max(n,pulse(t,a,a+.25,a+.54)),0);
 const slow=e(26.15,27.1)-.27*e(28.83,29.67)-.49*e(30.09,33.5)-.24*e(34.08,36.31)+e(37.45,40.56)-e(41.3,43.12);
 const volume=42-2*e(11.34,11.79)-2*e(39,40.67)-2*e(51.66,52.02);
 return {angle,volume,stroke:Math.max(press,slow),inlet:e(28.77,29.05)-e(36.39,36.77)+e(41.26,41.53)-e(43,43.32),
 outlet:e(37.63,38.03)-e(40.55,40.84),cut:e(23.28,24.35)-e(43.39,43.99)+e(52.47,53.09)-e(54.79,55.33)};
}
