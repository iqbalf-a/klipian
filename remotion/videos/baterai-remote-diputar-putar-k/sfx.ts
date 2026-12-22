import type {SfxEvent} from "../../src/sfx.ts";
import type {StoryT} from "../../src/schema.ts";
export const music={track:"bed-circuit",level:.32} as const;
export function sfx(_story:StoryT):SfxEvent[]{
 const cues:[number,SfxEvent["name"],string][]=[
 [.19,"rattle","roll"],[1.42,"swish-soft","spin"],[2.5,"swish","recall"],[3.04,"click-soft","press"],[3.97,"click-soft","retry"],[5.25,"rattle","quarter turn"],[6.41,"click-soft","volume"],[6.66,"notify-ding","display"],[9.18,"zip","spring"],[10.45,"metal-clang","contact"],[11.63,"swish","macro"],[12.54,"low-battery","dirt"],[14.2,"static-burst","loss"],[15.92,"rattle","moving cap"],[17.65,"chime","clean contact"],[19.7,"power-up","path"],[20.5,"click-soft","working"],[20.78,"notify-ding","volume"],[22.7,"swish-soft","loop"]];
 return cues.map(([t,name,why])=>({t:Math.round(t*30)/30,name,vol:name==="chime"?.38:.19,why}));
}
