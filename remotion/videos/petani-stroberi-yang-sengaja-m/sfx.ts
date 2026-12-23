import type {SfxEvent} from "../../src/sfx.ts";
import {shots,wa} from "./cast.ts";
export const music={track:"bed-wonder",level:.22} as const;
export function sfx():SfxEvent[]{
 const hits: [number,string][]=[[0,"water-splash"],[4,"water-drip-echo"],[16,"rubber-band-twang"],[25,"wheel-squeak"],[40,"door-knock"],[50,"kalimba-e"],[58,"water-drip-echo"],[63,"water-drip-echo"],[69,"log-drum-lo"],[81,"door-knock"],[92,"chain-rattle"],[97,"wheel-squeak"],[109,"water-splash"],[119,"water-drip-echo"],[130,"kalimba-e"],[145,"log-drum-lo"],[159,"water-drip-echo"],[165,"glockenspiel"],[179,"kalimba-e"],[193,"success-fanfare"],[205,"door-knock"],[206,"door-knock"],[214,"rubber-band-twang"]];
 return [...shots.filter(s=>s.from<wa(141)||s.from>=wa(146)).map(s=>({t:s.from,name:"whoosh",why:s.target,vol:.055})),...hits.map(([i,name])=>({t:wa(i),name,why:"kebun dan reaksi",vol:.18}))] as SfxEvent[];
}
