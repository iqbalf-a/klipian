import type {SfxEvent} from "../../src/sfx.ts";
import type {StoryT} from "../../src/schema.ts";
export const music={track:"bed-sunny",level:.62} as const;
export function sfx(_story:StoryT):SfxEvent[]{
 const rows:[number,SfxEvent['name'],number,string][]=[
 [0,"marimba-low",.35,"Yati"],[.74,"finger-snap",.43,"palm"],[1.83,"kalimba-a",.34,"bowl"],[3.13,"shaker-tick",.32,"kitchen"],
 [4.93,"rubber-band-twang",.22,"raised hand"],[5.83,"kalimba-e",.28,"look down"],[6.72,"woodblock-hi",.23,"brow"],
 [7.98,"broom-sweep",.15,"travel"],[8.55,"glass-clink",.19,"dishes"],[9.39,"tiny-step",.32,"queue"],[10.03,"claves",.19,"customer"],
 [11.54,"water-splash",.38,"tap"],[12.49,"water-drip-echo",.29,"chicken"],[13.56,"shaker-tick",.22,"pour"],
 [15.24,"water-splash",.46,"apron"],[16.23,"kalimba-a",.3,"wet spot"],[17.44,"broom-sweep",.14,"follow"],
 [18.96,"water-drip-echo",.43,"basil"],[19.82,"kalimba-e",.31,"leaf nod"],[21.64,"tiny-step",.46,"return"],
 [22.48,"woodblock-hi",.38,"mother"],[23.91,"switch",.43,"tap closed"],[24.69,"water-drip-echo",.26,"last drop"],
 [25.5,"shaker-tick",.19,"pass"],[26.9,"glass-clink",.4,"dish"],[28.32,"finger-snap",.39,"stop"],
 [30.42,"vibraphone",.72,"enter drop"],[31.73,"soda-fizz",.18,"liquid"],[33.22,"xylophone-c",.41,"bacteria"],
 [34.44,"kalimba-a",.22,"drift"],[35.7,"shaker-tick",.25,"morning"],[36.25,"ukulele-strum",.24,"daylight"],
 [37.83,"water-splash",.29,"hand wash"],[38.94,"kalimba-e",.3,"palm"],[40.26,"woodblock-hi",.36,"no chicken"],[40.97,"marimba-low",.2,"return"]];
 return rows.map(([t,name,vol,why])=>({t:Math.round(t*30)/30,name,vol,why}));
}
