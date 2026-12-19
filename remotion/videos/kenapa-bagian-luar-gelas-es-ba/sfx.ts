import type {SfxEvent} from "../../src/sfx.ts";
import type {StoryT} from "../../src/schema.ts";
export const music={track:"bed-study",level:.55} as const;
export function sfx(_story:StoryT):SfxEvent[]{
 const rows:[number,SfxEvent['name'],number,string][]=[
 [.02,"bell-soft",.52,"rim"],[.73,"pop-soft",.36,"lift"],[1.44,"whoosh-soft",.24,"coaster"],[2.21,"plop",.28,"bead"],[3.18,"paper-slap",.21,"base"],
 [4.16,"marimba",.41,"room"],[5.3,"tick-soft",.21,"clock"],[6.39,"boing-small",.18,"laugh"],[7.22,"marimba-low",.36,"gesture"],[8.7,"rubber-squeak",.13,"doubt"],
 [9.76,"whoosh-soft",.28,"yesterday"],[10.68,"paper-slap",.2,"paper"],[11.55,"tick-soft",.18,"lower"],[12.16,"metal-ting-hi",.24,"base"],[13.14,"plop",.28,"spill"],
 [14.47,"paper-crumple",.2,"wet page"],[15.52,"bubble-pop",.22,"ring"],[16.39,"bonk",.21,"leak"],[17.3,"plop",.29,"ring"],
 [18.23,"music-box",.23,"clue"],[19.4,"marimba-low",.3,"syrup"],[20.98,"magnifier-ping",.23,"push"],[22.12,"chime-bright",.29,"clear"],
 [23.27,"whoosh-soft",.32,"return"],[24.49,"bell-soft",.3,"first"],[25.57,"metal-ting-hi",.22,"second"],[26.48,"shelf-wobble",.19,"shelf"],[27.72,"marimba",.26,"pan"],[28.41,"tick-soft",.22,"cold"],
 [29.68,"paper-slap",.25,"cloth"],[29.96,"eraser-rub",.24,"left"],[30.71,"eraser-rub",.24,"right"],[31.38,"tick-soft",.21,"hold"],
 [32.41,"pop-soft",.4,"first bead"],[33.45,"bubble-pop",.27,"drops"],[34.24,"reveal-chord",.32,"again"],[35.72,"whoosh-soft",.54,"macro"],
 [36.31,"music-box",.24,"air"],[37.24,"marimba",.34,"dew"],[38.2,"bubble-pop",.22,"surface"],[39.28,"plop",.34,"trail"],[40.8,"whoosh-soft",.27,"room"],
 [41.72,"marimba-low",.35,"panic"],[42.61,"tick-soft",.28,"turn"],[43.6,"boing-small",.2,"raise"],[44.59,"paper-slap",.27,"slide"],[45.46,"bell-soft",.25,"loop"]];
 return rows.map(([t,name,vol,why])=>({t:Math.round(t*30)/30,name,vol,why}));
}
