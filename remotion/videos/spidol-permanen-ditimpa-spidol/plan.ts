import type {StoryT} from "../../src/schema.ts";
// signature-moment: usap | eight becomes zero behind one moving fold
export const ease=(t:number,a:number,b:number)=>{
 const p=Math.max(0,Math.min(1,(t-a)/(b-a)));
 return p*p*(3-2*p);
};
export function makePlan(story:StoryT){
 const starts=story.beats.map((_,i)=>+story.beats.slice(0,i).reduce((s,b)=>s+b.dur,0).toFixed(3));
 const at=(i:number,j=0)=>starts[i]+story.beats[i].words![j].a;
 return {starts, rub:at(1),draw:at(2,1),wipe:at(3), reveal:at(3,3), zero:at(3,6), question:at(4), inside:at(5),fluid:at(5,7),wet:at(6), dissolve:at(6,7), tissue:at(7), end:starts[8]};
}
export function wipeY(t:number,start:number,end:number){
 return 445+1010*ease(t,start,end);
}
