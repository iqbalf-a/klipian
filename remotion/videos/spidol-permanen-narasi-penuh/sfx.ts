import type {SfxEvent} from "../../src/sfx.ts";
import type {StoryT} from "../../src/schema.ts";
import {makePlan} from "./plan.ts";
export const music={track:"bed-study",level:.28} as const;
export function sfx(s:StoryT):SfxEvent[]{
 const p=makePlan(s);
 const cues:[number,SfxEvent["name"],string][]=[
 [.12,"marker-squeak","finish eight"],[1.7,"zip","pen up"],[3.17,"eraser-rub","wipe"],[4.14,"eraser-rub","last rub"],
 [6.93,"zip","blue enters"],[7.7,"marker-squeak","blue stroke"],[8.75,"marker-squeak","return"],[11.17,"puff","pick up"],[p.wipe+.46,"sweep-pop","wipe eight"],
 [13.37,"bell-soft","surprise"],[p.zero,"pop-soft","zero"],[16.23,"tick-soft","missing line"],
 [17.45,"zip","two pens"],[19.42,"tick-soft","tip ready"],[p.black,"marker-squeak","black"],[p.blue,"marker-squeak","blue"],[p.both,"eraser-rub","together"],[26.41,"pop-soft","gone"],
 [27.42,"zip","section"],[p.binder,"tick-soft","bond"],[30.92,"puff","contact"],[33.98,"eraser-rub","lifting"],[p.up,"pop-soft","released"],
 [35.47,"zip","rewind"],[37,"marker-squeak","replay"],[38.03,"zip","dive"],[39.23,"water-drip-echo","fluid"],[p.mix,"pop-soft","dissolve"],
 [42.28,"puff","absorb"],[43.27,"water-drip-echo","wicking"],[p.proof,"eraser-rub","show tissue"],[45.76,"screen-tap","both colours"],
 [47.23,"zip","challenge"],[p.left-.17,"marker-squeak","upper left"],[p.left+.81,"marker-squeak","lower left"],[p.lastWipe,"puff","cover"],
 ...[0,1,2].map((i):[number,SfxEvent["name"],string]=>[p.answer-3.84+i,"tick-soft","count"]),
 [p.ask,"pop-soft","question"],[p.answer-.09,"eraser-rub","uncover"],[p.answer,"bell-soft","three"],[p.end+.17,"zip","loop"]
 ];
 return cues.map(([t,name,why])=>({t:Math.round(t*30)/30,name,why,vol:why==="pick up"?.31:name==="bell-soft"?.24:.16}));
}
