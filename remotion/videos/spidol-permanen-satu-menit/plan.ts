import type {StoryT} from "../../src/schema.ts";
// signature-moment: bukti | two left strokes come off to reveal a three
export const inserts = [
  {start:18.66, duration:12},
  {start:26.68, duration:6},
  {start:30.45, duration:10.85}
];
export const shifted=(time:number)=>inserts.reduce((t,cut)=>time>=cut.start?t+cut.duration:t,time);
export const startsOf=(story:StoryT)=>story.beats.map((_,i)=>+story.beats.slice(0,i).reduce((t,b)=>t+b.dur,0).toFixed(3));
export const makePlan=(story:StoryT)=>({starts:startsOf(story), compare:18.66, transfer:38.68, puzzle:48.45, end:59.3});
