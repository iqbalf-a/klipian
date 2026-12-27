import type {StoryT} from "../../src/schema.ts";
import type {SfxEvent} from "../../src/sfx.ts";
import {makePlan} from "./plan.ts";

export const music={track:"bed-breeze",level:.2} as const;
export function sfx(story:StoryT):SfxEvent[]{
 const p=makePlan(story);
 const events:[number,SfxEvent["name"],string,number?][]=[
 [.14,"balloon-squeak","pull on rubber",.14],[1.51,"kick-soft","tension"],[2.67,"spring-boing","spring back",.11],
 [3.52,"mug-clink","glass",.1],[p.pull,"balloon-squeak","pull"],[5.1,"punch-soft","limit"],
 [6.26,"balloon-squeak","stretch"],[7.62,"kick-soft","rim holds"],[8.7,"spring-boing","relax",.11],
 [9.51,"log-drum-hi","focus"],[p.tab,"music-box","tab glint",.12],[11.42,"tiny-step","rim"],
 [p.lift,"tiptoe-plucks","finger approaches",.12],[14.28,"tiny-step","touch"],[15.08,"balloon-squeak","edge flexes",.12],
 [p.pop,"cork-pop","break seal",.29],[17.55,"marimba-low","replay"],[18.54,"tiny-step","tab"],
 [19.75,"log-drum-hi","whole hook"],
 [21.52,"punch-soft","cut to air cavity",.34],[22.57,"mug-clink","glass section",.13],
 [p.press,"kick-soft","press"],[24.81,"balloon-squeak","flatten",.13],
 [25.71,"soda-fizz","vent",.09],[p.out,"fan-whirr","last air escapes",.1],[27.69,"tiny-step","rim seals"],
 [p.letGo,"spring-boing","recover",.11],[30.12,"balloon-squeak","dome curves",.12],
 [31.19,"kick-soft","contact"],[32.45,"log-drum-hi","closed lower rim"],
 [p.expand,"marimba-low","cavity grows"],[35.14,"note-run-down","lower pressure",.1],
 [36.93,"punch-soft","external pressure"],[38.14,"kick-soft","inward arrows"],[39.35,"log-drum-hi","holds"],
 [41.67,"balloon-squeak","peel",.13],[p.admit+.13,"soda-fizz","incoming air",.1],
 [43.39,"tiny-step","cavity refills"],[p.equal,"mug-clink","balanced",.11],[44.89,"cork-pop","release",.2],
 [p.quiz,"double-beat","question",.12],[47.07,"marimba-low","left cup"],[47.75,"log-drum-hi","right cup"],
 [48.53,"punch-soft","rims meet"],[49.15,"balloon-squeak","squeeze",.12],
 [50.36,"slowmo-tick","guess",.12],[51.35,"slowmo-tick","hold",.12],[p.answer,"elevator-ding","answer",.13],
 [53.24,"kick-soft","tension"],[54.12,"tiny-step","upper contact"],[55.17,"tiny-step","lower contact"],
 [56.64,"balloon-squeak","lift one lip",.14],[57.31,"soda-fizz","air enters both cups",.08],
 [p.apart,"cork-pop","separate",.27],[59.49,"mug-clink","back on glass",.1]
 ];
 return events.map(([t,name,why,vol])=>({t:Math.round(t*30)/30,name,why,vol:vol??.17}));
}
