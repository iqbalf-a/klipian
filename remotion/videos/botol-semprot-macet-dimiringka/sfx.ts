import type {SfxEvent} from "../../src/sfx.ts";
import type {StoryT} from "../../src/schema.ts";
import {makePlan,squeezes} from "./plan.ts";
export const music={track:"bed-picnic",level:.19} as const;
export function sfx(story:StoryT):SfxEvent[]{
 const p=makePlan(story);
 const events:[number,SfxEvent["name"],string,number?][]=[
 [1.64,"swish","nozzle"],[3.75,"cloth-rustle","first tissue",.12],[5.86,"radar-blip","dry paper"],
 [p.tilt,"water-pour","tilt to the right",.14],[8.84,"drip","inlet submerged"],
 [9.85,"stream-trickle","prime tube"],[10.55,"plip-lo","fill chamber"],
 [p.wet,"water-splash","wet paper",.14],[12.14,"magic-twinkle","wet mark"],
 [13.04,"swish","compare water level"],[14.77,"whoosh","follow hose"],
 [15.52,"plip-hi","tip"],[16.8,"shaker-tick","right side"],
 [17.69,"water-pour","tilt left",.15],[19.31,"brick-clack-hi","air gap"],
 [20.51,"plip-lo","air"],[21.28,"plip-mid","air entering tube"],
 [22.23,"water-pour","reset",.13],[23.43,"xray-scan","cutaway",.31],[24.61,"shaker-tick","pump closeup"],
 [25.97,"radar-blip","two options"],[26.21,"tick","compress piston"],
 [27.02,"brick-click-lo","stop"],[p.release,"toggle-on","valve opens"],
 [29.38,"stream-trickle","suction"],[30.24,"swish","spring expands"],[31.46,"tick","rod"],
 [32.55,"whoosh","zoom out"],[33.89,"plip-lo","pressure drops"],[35.14,"water-pour","inflow",.18],
 [36.64,"tick","inlet seals"],[p.press,"brick-click","piston advances"],[38.53,"brick-clack-hi","valve seated"],
 [39.44,"swish","follow discharge"],[39.96,"spray-can","spray",.25],[p.refill,"tick","release"],
 [41.85,"stream-trickle","refill"],[43.13,"brick-clack-hi","valve reseats"],[44.08,"water-pour","tip back",.12],
 [45.96,"swish","expose inlet"],[46.58,"shaker-tick","gap"],[47.71,"cloth-rustle","new tissue",.16],
 [49.17,"radar-blip","quiz"],[50.16,"shaker-tick","countdown"],[50.94,"shaker-tick","last tick"],
 [p.answer+.34,"notify-ding","wet again"],[52.71,"whoosh","reveal chamber"],[53.67,"plip-hi","stored water"],
 [55.04,"swish","pull back"],[56.88,"water-pour","tip right",.15],[58.32,"drip","tip submerged"],
 [59.3,"swish","return"]
 ];
 for(const t of squeezes){
 events.push([t,"tick","trigger",.24]);
 if(t!==4.72&&t!==10.16)events.push([t+.08,t<11?"steam-hiss":"spray-can","nozzle",t<11?.085:.29]);
 }
 return events.map(([t,name,why,vol])=>({t:Math.round(t*30)/30,name,why,vol:vol??.19})).sort((a,b)=>a.t-b.t);
}
