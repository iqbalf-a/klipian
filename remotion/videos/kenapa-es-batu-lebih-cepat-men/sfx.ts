import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
export const music={track:"bed-curious",level:.48} as const;
export function sfx(_story:StoryT):SfxEvent[]{
 const rows:[number,SfxEvent["name"],number,string][]=[
 [.03,"can-tap",.33,"tray"],[.68,"slide-whistle-up",.17,"lift"],[1.55,"wind-chime",.16,"frost"],[2.29,"mug-clink",.34,"landing"],
 [3.22,"swipe",.26,"veranda"],[4.62,"huh",.2,"protest"],[5.46,"fabric-flap",.22,"arms"],[6.3,"can-tap",.27,"aluminium"],
 [7.22,"plip-hi",.16,"cold"],[8.18,"wood-tap-lo",.32,"board"],[9.17,"wood-tap-hi",.24,"choice"],[10.65,"castanets",.25,"bet"],
 [11.58,"puff",.18,"gesture"],[12.48,"mug-clink",.24,"plates"],[13.06,"swoop",.25,"nightfall"],[14.1,"owl-hoot",.18,"night"],
 [15.32,"bird-chirp",.22,"morning"],[16.56,"sweep-pop",.24,"pair"],[17.44,"glass-tap",.24,"ice"],[18.25,"swipe",.17,"lower"],
 [18.94,"wood-tap-lo",.26,"left"],[18.94,"can-tap",.29,"right"],[19.96,"swoop",.23,"return"],[20.84,"cloth-rustle",.21,"reach"],
 [21.63,"cloth-snap",.29,"sponge"],[22.52,"plunger-pop",.18,"grip"],[23.2,"zoom-whoosh",.24,"result"],
 [24.07,"plip-hi",.27,"melt"],[24.67,"plip-mid",.27,"shrink"],[25.59,"plip-lo",.33,"last drop"],
 [27.23,"saron-hit",.53,"heat reveal"],[28.2,"steam-hiss",.14,"heat"],[29.35,"plip-mid",.22,"water"],
 [30.8,"paw-pat",.25,"contact"],[31.64,"puff",.18,"heat loss"],[32.75,"swipe",.18,"release"],[33.65,"plip-hi",.22,"melt"],
 [34.44,"plip-lo",.24,"pool"],[35.08,"swoop",.23,"veranda"],[36.3,"cloth-snap",.26,"handoff"],[37.83,"rimshot",.23,"tray too"],[38.68,"swipe",.22,"loop"]];
 return rows.map(([t,name,vol,why])=>({t:Math.round(t*30)/30,name,vol,why}));
}
