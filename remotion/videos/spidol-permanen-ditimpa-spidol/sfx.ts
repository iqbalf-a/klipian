import type {SfxEvent} from "../../src/sfx.ts";
import type {StoryT} from "../../src/schema.ts";
import {makePlan} from "./plan.ts";
export const music={track:"bed-sunny",level:.25} as const;
export function sfx(story:StoryT):SfxEvent[]{
 const p=makePlan(story);
 const cues:[number,SfxEvent["name"],string][]=[
 [.06,"scribble-pen","final stroke"],[1.68,"swoop","lift"],[p.rub,"page-flip","scrub"],[3.76,"page-flip","return"],[4.23,"page-flip","last pass"],[5.84,"click-soft","still there"],[7.74,"swoop","blue pen"],[p.draw,"scribble-pen","overdraw"],[9.56,"scribble-pen","return pass"],[p.wipe,"paper-crumple","fold"],[12.65,"swish-down","single sweep"],[p.reveal,"chime","missing stroke"],[p.zero,"bubble-pop","zero"],[17.36,"click-soft","trace"],[p.inside-.32,"swoop","section"],[20.42,"click-soft","open barrel"],[p.fluid,"bubble-rise","solvent"],[p.wet,"bubble-pop","wet"],[p.dissolve,"bubble-rise","mix"],[p.tissue-.24,"paper-crumple","unfold"],[28.16,"click-soft","black"],[29.76,"click-soft","blue"],[p.end,"swoop","loop"]];
 return cues.map(([t,name,why])=>({t:Math.round(t*30)/30,name,vol:why==="fold"?.29:name==="chime"?.26:.16,why}));
}
