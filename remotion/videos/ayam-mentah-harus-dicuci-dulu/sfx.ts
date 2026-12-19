import type {SfxEvent} from "../../src/sfx.ts";
export const music={track:"bed-sunny",level:.54} as const;
export function sfx():SfxEvent[]{
 const cues:[number,SfxEvent['name'],number,string][]=[
 [1.24,"water-drip-echo",.22,"tap drip"],[9.4,"kalimba-a",.24,"arc crest"],[16,"pan-clang",.21,"pan"],[23.75,"xylophone-c",.18,"germs"],[29.62,"pan-clang",.25,"pan return"],
 [.18,"water-splash",.48,"tap"],[2.54,"kalimba-e",.4,"question"],[3.8,"vibraphone",.28,"macro"],
 [4.54,"water-drip-echo",.41,"drop"],[6.91,"water-splash",.52,"impact"],[8.12,"shaker-tick",.32,"arc"],[11.02,"water-drip-echo",.59,"landing"],
 [11.9,"glass-clink",.34,"plate"],[13.35,"woodblock-hi",.4,"slices"],[14.87,"kalimba-a",.55,"dip"],
 [15.74,"fire-crackle",.58,"pan"],[17.74,"shaker-tick",.29,"cut"],[19.6,"finger-snap",.5,"bite"],
 [21,"vibraphone",.62,"reveal"],[22.38,"kalimba-e",.5,"microbes"],[26.42,"marimba-low",.31,"separate"],[28.15,"woodblock-hi",.44,"divider"],[29.5,"fire-crackle",.42,"cook"]];
 return cues.map(([t,name,vol,why])=>({t:Math.round(t*30)/30,name,vol,why}));
}
