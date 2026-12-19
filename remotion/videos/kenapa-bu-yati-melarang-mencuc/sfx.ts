import type {SfxEvent} from "../../src/sfx.ts";
import type {StoryT} from "../../src/schema.ts";
export const music={track:"bed-sunny",level:.56} as const;
export function sfx(_story:StoryT):SfxEvent[]{
 const rows:[number,SfxEvent['name'],number,string][]=[
 [.04,"water-drip-echo",.34,"drop"],[.76,"rubber-band-twang",.38,"ban"],[1.57,"water-splash",.27,"splash"],
 [3.18,"shaker-tick",.32,"stall"],[4.97,"kalimba-e",.35,"protest"],[5.95,"woodblock-hi",.27,"eyes"],[6.8,"kalimba-a",.22,"tilt"],
 [7.91,"tiny-step",.32,"Dito runs"],[8.64,"glass-clink",.23,"order"],[9.37,"tiny-step",.4,"queue"],[10.03,"claves",.22,"serving"],
 [10.56,"broom-sweep",.17,"pan"],[11.65,"water-splash",.45,"tap"],[12.52,"water-drip-echo",.27,"chicken"],
 [13.63,"shaker-tick",.16,"pour"],[15.18,"water-splash",.53,"apron"],[16.2,"kalimba-a",.3,"spots"],
 [17.77,"shaker-tick",.22,"track"],[18.85,"water-drip-echo",.41,"dew"],[19.8,"kalimba-e",.26,"basil"],
 [21.83,"tiny-step",.4,"Yati returns"],[22.6,"woodblock-hi",.27,"glance"],[24.21,"switch",.41,"tap closed"],
 [24.63,"water-drip-echo",.28,"last drop"],[26.85,"glass-clink",.49,"dish lifts"],[28.32,"finger-snap",.49,"order stopped"],
 [30.42,"vibraphone",.73,"inside"],[31.29,"soda-fizz",.23,"expand"],[33.22,"xylophone-c",.43,"microbes"],
 [34.5,"kalimba-a",.2,"drift"],[35.82,"broom-sweep",.17,"return"],[36.23,"ukulele-strum",.21,"morning"],
 [37.41,"glass-clink",.17,"plates"],[38.99,"kalimba-e",.32,"hand"],[40.2,"woodblock-hi",.3,"ban"],[40.92,"shaker-tick",.25,"loop"]];
 return rows.map(([t,name,vol,why])=>({t:Math.round(t*30)/30,name,vol,why}));
}
