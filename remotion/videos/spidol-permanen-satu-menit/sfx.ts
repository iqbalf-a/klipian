import type {SfxEvent} from "../../src/sfx.ts";
import type {StoryT} from "../../src/schema.ts";
import {shifted} from "./plan.ts";
import {sfx as originalCues} from "../spidol-permanen-ditimpa-spidol/sfx.ts";
import original from "../spidol-permanen-ditimpa-spidol/story.json" with {type:"json"};
export const music={track:"bed-curious",level:.32} as const;
export function sfx(_story:StoryT):SfxEvent[]{
 const originalEvents=originalCues(original as unknown as StoryT).filter(c=>c.why!=="loop"&&c.why!=="unfold").map(c=>({...c,t:shifted(c.t)}));
 const added:[number,SfxEvent["name"],string][]=[
 [18.68,"whoosh-soft","two inks"],[19.4,"rubber-squeak","black line"],[20.82,"rubber-squeak","blue line"],
 [22.57,"paper-slap","dry wipe"],[23.52,"paper-slap","release"],[24.29,"glass-clink","clear side"],
 [25.36,"whoosh-soft","inside surface"],[26.96,"paper-slap","touch"],[27.58,"thread-pull","peel"],
 [28.89,"magnifier-ping","binder"],[30.66,"whoosh-soft","inside pen"],
 [38.7,"whoosh-soft","fibres"],[40.56,"paper-slap","absorb"],[41.22,"thread-pull","soak"],[42.52,"triangle-ding","clear"],[44.93,"paper-slap","unfold"],
 [48.51,"whoosh-soft","quiz"],[50.13,"rubber-squeak","top left"],[51.17,"rubber-squeak","bottom left"],
 [53.05,"tock","three"],[54.05,"tock","two"],[55.05,"tock","one"],
 [56.27,"paper-slap","final wipe"],[57.45,"triangle-ding","three revealed"],[59.3,"whoosh-soft","loop"]];
 return [...originalEvents,...added.map(([t,name,why])=>({t:Math.round(t*30)/30,name,why,vol:why==="unfold"?.30:.24}))].sort((a,b)=>a.t-b.t);
}
