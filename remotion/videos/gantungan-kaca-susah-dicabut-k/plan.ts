import type {StoryT} from "../../src/schema.ts";
// signature-moment: udara | a single opening in the rim admits air to the entire cavity
export function ease(t:number,a:number,b:number){
 const u=Math.max(0,Math.min(1,(t-a)/(b-a)));
 return u*u*(3-2*u);
}
export const pulse=(t:number,a:number,b:number,c:number)=>ease(t,a,b)*(1-ease(t,b,c));
export function makePlan(story:StoryT){
 const starts=story.beats.map((_,i)=>Math.round(30*story.beats.slice(0,i).reduce((n,b)=>n+b.dur,0))/30);
 const words=story.beats.flatMap((b,i)=>(b.words??[]).map(w=>({...w,a:+(w.a+starts[i]).toFixed(2)})));
 const at=(i:number)=>words[i].a;
 return {starts,pull:at(7),tab:at(21),lift:at(27),pop:at(34),press:at(49),out:at(57),letGo:at(60),
 expand:at(69),admit:at(85),equal:at(90),quiz:at(91),answer:at(104),apart:at(117),end:starts.at(-1)!};
}
export function section(t:number){
 const e=(a:number,b:number)=>ease(t,a,b);
 const press=e(23.85,27.39),seal=e(26.95,27.62);
 const recover=.65*e(28.82,30.92)+.35*e(33.26,34.46);
 const peel=e(41.62,42.49),refill=e(42.43,44.43);
 const depth=174-116*press+62*recover+54*refill;
 return {depth,peel,gap:140*(1-e(22.45,23.97))+13*(1-seal)+177*e(44.57,45.47),seal,press,
 ratio:(58/(58+62*recover))*(1-refill)+refill,refill};
}
export function pairState(t:number){
 const e=(a:number,b:number)=>ease(t,a,b);
 const squash=e(48.37,49.64),open=e(56.54,57.37),vent=e(57.12,57.98);
 return {gap:182*(1-e(46.98,48.37))+245*e(58.43,59.19),open,vent,
 depth:172-99*squash+41*e(52.54,53.2)+58*vent,
 pull:pulse(t,52.56,53.29,54.07)};
}
