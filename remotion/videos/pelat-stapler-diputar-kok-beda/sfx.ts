import type {StoryT} from "../../src/schema.ts";
import type {SfxEvent} from "../../src/sfx.ts";
import {makePlan} from "./plan.ts";
export const music={track:"bed-groove",level:.23} as const;
export function sfx(story:StoryT):SfxEvent[]{
 const p=makePlan(story);
 const hits:[number,SfxEvent["name"],string,number?][]=[
 [.12,"mouse-click","open jaw"],[1.2,"zoom-whoosh","die"],[2.67,"lock-click","detent"],
 [3.36,"note-flick","insert blue"],[p.first,"stapler","first strike",.54],[5.25,"note-flick","release"],
 [p.rotate,"mouse-click","lift"],[7.29,"switch","turn"],[8.25,"lock-click","latch"],
 [8.86,"note-flick","insert yellow"],[p.second,"stapler","second strike",.54],
 [11.15,"note-flick","compare"],[13.24,"pencil-tap","same"],[p.flip,"note-flick","see blue back",.38],
 [18.93,"claves","inside"],[p.other-.47,"note-flick","see yellow back",.38],[21.6,"glockenspiel","outside"],
 [22.28,"switch","expose magazine"],[23.86,"click-crack","advance"],[24.99,"pencil-tap","question"],[26.36,"metal-ting-hi","inspect",.55],
 [28.72,"claves","first channel"],[29.38,"claves","second channel"],
 [30.34,"zoom-whoosh","section"],[31.53,"mouse-click","driver"],[p.pierce,"paper-tear","pierce",.095],
 [34.36,"can-tap","contact",.12],[p.bend,"mouse-click","start fold"],[37.05,"stapler","closed",.35],
 [p.turn,"switch","turn die"],[40.69,"lock-click","seat"],
 [42.77,"paper-tear","second pierce",.085],[p.out,"can-tap","contact",.12],[45.32,"stapler","open fold",.36],
 [46.09,"note-flick","quiz"],[49.56,"claves","blue"],[50.19,"claves","yellow"],[p.answer+.3,"glockenspiel","answer",.35],
 [52.49,"note-flick","face up"],[p.remove,"mouse-click","wire free"],[56.5,"note-flick","separate"],[57.48,"note-flick","last sheet",.13],[59.4,"zoom-whoosh","return"]
 ];
 return hits.map(([t,name,why,vol])=>({t:Math.round(t*30)/30,name,why,vol:vol??.205}));
}
