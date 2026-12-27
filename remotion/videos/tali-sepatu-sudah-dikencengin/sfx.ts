import type {StoryT} from "../../src/schema.ts";
import type {SfxEvent} from "../../src/sfx.ts";
import {makePlan} from "./plan.ts";
export const music={track:"bed-minimal",level:.21} as const;
export function sfx(story:StoryT):SfxEvent[]{
 const p=makePlan(story);
 const events:[number,SfxEvent["name"],string,number?][]=[
 [.12,"cloth-snap","tension"],[1.39,"fabric-flap","loose end"],[2.05,"pop","release"],[2.56,"tape-stop","rewind",.1],
 [3.42,"scan-sweep","bow closeup",.13],[4.46,"bongo-hi","toe"],[6.06,"bongo-lo","heel"],
 [p.open,"fabric-flap","untie"],[8.84,"bag-rustle","first crossing",.1],[9.47,"paw-pat","right over left"],
 [p.reverse,"cloth-snap","reverse"],[p.cross,"fabric-flap","cross from left"],[13.65,"knuckle-knock","over"],
 [p.thread,"zipper-pull","under",.11],[p.tight,"cloth-snap","pull tight",.27],
 [p.ears,"pizzicato","first loop"],[19.16,"kalimba-a","second loop"],
 [20.89,"finger-snap","folded ends"],[p.top,"fabric-flap","second crossing"],
 [22.78,"bag-rustle","loop through opening",.13],[23.74,"cloth-snap","snug knot"],
 [p.show,"xylophone-c","settle"],[25.62,"harp-gliss","across",.11],[26.6,"scan-sweep","comparison",.14],
 [28.48,"stomp","return to original knot",.34],[29.32,"thump","foot lands",.28],
 [30.22,"fabric-flap","bounce"],[31.04,"stomp","second impact",.28],
 [32.43,"sandal-flap","swing"],[33.69,"scan-sweep","magnify",.13],[p.jerk,"cloth-snap","whipping end"],
 [35.49,"sonar-ping","point to loop",.11],[p.slip,"zipper-pull","shrinking bight",.12],
 [p.free,"pop","release"],[38.02,"fabric-flap","tail flies out"],
 [39.18,"bongo-lo","first throw"],[39.75,"bongo-hi","second throw"],[41.45,"cloth-snap","comparison"],
 [42.61,"kalimba-a","stronger knot"],[p.quiz,"blip-alert","quiz",.12],
 [45.79,"fabric-flap","base from right"],[46.88,"cloth-snap","base snug"],[47.75,"pizzicato","left loop"],
 [48.62,"bag-rustle","through centre",.09],[49.57,"bongo-lo","first choice"],[50.54,"bongo-hi","second choice"],
 [51.47,"countdown-beep","time to guess",.12],[p.answer+.13,"reveal-chord","second solution",.14],
 [53.14,"cloth-snap","pull bow tight"],[54.67,"kalimba-a","opposite directions"],
 [56.14,"fabric-flap","initial bow"],[57.8,"bongo-lo","uncross"],[58.62,"bongo-hi","reverse"],[59.41,"cloth-snap","loop"]
 ];
 return events.map(([t,name,why,vol])=>({t:Math.round(t*30)/30,name,why,vol:vol??.17}));
}
