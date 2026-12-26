import type {StoryT} from "../../src/schema.ts";
import type {SfxEvent} from "../../src/sfx.ts";
import {makePlan} from "./plan.ts";
export const music={track:"bed-clockwork",level:.22} as const;
export function sfx(story:StoryT):SfxEvent[]{
 const p=makePlan(story);
 const hits:[number,SfxEvent["name"],string,number?][]=[
 [.16,"rattle","loose hook"],[1.41,"swish-soft","macro"],[2.26,"ratchet","rivet travel"],
 [3.02,"glass-tap","slot stop"],[4.12,"swipe","pull back"],[p.catch,"rattle","move down"],[6.26,"wood-tap-lo","board edge",.34],
 [7.86,"ratchet","extend"],[8.68,"ratchet","extend again"],[9.32,"swish-soft","zoom to pencil"],
 [p.draw,"stick-creak","graphite",.1],[11.15,"wood-tap-hi","mark"],[12.14,"sparkle","ten centimetres"],
 [13.21,"swipe","wide"],[13.98,"rattle","lift hook"],[14.58,"drawer-slide","push board"],[15.9,"box-thump","wall contact",.26],
 [p.push,"swish-soft","press"],[18.29,"glass-tap","lip touches wall"],[18.64,"ratchet","blade moves"],
 [p.move,"glass-ting","zero"],[21.11,"swipe","find mark"],[22.3,"wood-tap-lo","mark"],[23.72,"sparkle","still ten"],
 [25.72,"anvil-ting","section",.39],[27.51,"ratchet","pull"],[27.94,"wood-tap-hi","seat"],[p.inner,"glass-tap","inner"],
 [29.79,"key-blip","zero"],[30.54,"swish-soft","move wall"],[31.99,"wood-tap-lo","press"],[p.outer,"glass-tap","outer"],
 [34.69,"swipe","rivet inspection"],[35.42,"ratchet","slide forward"],[36.32,"glass-tap","slide back"],[37.36,"ratchet","full width"],
 [38.81,"swish-soft","two methods"],[39.91,"key-blip","same zero"],[p.ask,"focus-beep","challenge"],
 [44.28,"wood-tap-hi","thickness"],[p.jam,"ratchet","lock"],[46.58,"glass-tap","stuck"],[48.53,"box-thump","hit wall"],
 [49.32,"swipe","question"],[50.16,"woodblock-hi","greater"],[51,"woodblock-lo","less"],
 [p.answer+.31,"chime-bright","answer"],[p.reading,"glass-ting","read scale"],[56.13,"swish-soft","lost distance"],[57.16,"key-blip","missing millimetre"],[59.37,"swipe","loop"]
 ];
 return hits.map(([t,name,why,vol])=>({t:Math.round(t*30)/30,name,why,vol:vol??.18}));
}
