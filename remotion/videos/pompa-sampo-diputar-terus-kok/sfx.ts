import type {StoryT} from "../../src/schema.ts";
import type {SfxEvent} from "../../src/sfx.ts";
import {makePlan} from "./plan.ts";

export const music={track:"bed-curious",level:.18} as const;
export function sfx(story:StoryT):SfxEvent[]{
 const {at}=makePlan(story);
 const events:[number,SfxEvent["name"],string,number?][]=[
 [.14,"fan-switch","first twist"],[1.06,"wheel-squeak","plastic rub",.075],
 [2.14,"shutter-roll","second twist",.08],[2.94,"keyboard-clack","stuck"],
 [at[8],"slap-hit","grip bottle",.09],[4.74,"brick-clack","steady base",.11],
 [at[11],"wheel-squeak","turn left",.08],[6.54,"shutter-roll","rotating ring",.09],
 [7.55,"keyboard-clack","direction arrow"],[8.79,"fan-switch","at rest"],
 [at[19],"brick-clack","still down"],[10.47,"shelf-wobble","pull back",.06],
 [11.07,"photo-flash","look from above",.09],[12.92,"keyboard-clack","marker cue",.1],
 [13.67,"coin","yellow markers",.08],[15.04,"coin-drop","inner dot",.14],
 [15.93,"keyboard-clack","cap ridge"],[16.84,"coin-drop","outer dot",.15],
 [17.55,"shutter-roll","rib detail",.08],[18.83,"usb-plug","join points",.11],
 [19.72,"wheel-squeak","spin together",.09],[20.92,"keyboard-clack","pause"],
 [21.4,"shutter-roll","same angle",.09],[at[47],"usb-plug","still aligned",.12],
 [23.6,"fan-switch","collar follows"],[24.61,"wheel-squeak","plastic thread",.08],
 [25.68,"shutter-roll","finish turn",.08],[27.22,"brick-clack","cutaway",.21],
 [28.27,"photo-flash","focus inside",.085],[at[55],"metal-clang","spring",.07],
 [30.26,"zip-up","upward force",.1],[31.53,"keyboard-clack","upper seat"],
 [32.66,"shutter-roll","thread closeup",.09],[33.49,"coin","male thread",.08],
 [34.43,"brick-clack","overlap"],[35.42,"fan-switch","female thread"],
 [36.38,"keyboard-clack","collar"],[37.61,"shutter-roll","locked pair",.09],
 [38.49,"wheel-squeak","turn together",.07],[39.75,"usb-plug","lock holds"],
 [41.2,"brick-clack","switch to plan view",.32],[41.96,"slap-hit","hold collar",.13],
 [43.51,"fan-switch","head alone",.23],[44.5,"wheel-squeak","first part turn",.08],
 [45.91,"coin","attention",.09],[46.76,"keyboard-clack","fixed point"],
 [47.94,"shutter-roll","moving point",.11],[48.68,"coin-drop","offset",.11],
 [49.54,"fan-switch","last turn"],[50.37,"usb-plug","thread frees",.23],
 [50.88,"toaster-pop","spring extends",.19],[51.87,"metal-clang","stop",.065],
 [52.84,"coin","head up",.11],[54.13,"brick-clack","reset"],
 [55.24,"wheel-squeak","spinning",.08],[56.51,"keyboard-clack","stop"],
 [57.26,"zip-up","move fingers",.085],[58.66,"fan-switch","grip ring"],
 [59.43,"bath-bubbles","loop",.06]
 ];
 return events.map(([t,name,why,vol])=>({t:Math.round(t*30)/30,name,why,vol:vol??.15}));
}
