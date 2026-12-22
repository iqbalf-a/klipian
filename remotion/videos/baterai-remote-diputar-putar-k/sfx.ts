import type {SfxEvent} from "../../src/sfx.ts";
import type {StoryT} from "../../src/schema.ts";
export const music={track:"bed-circuit",level:.32} as const;
export function sfx(_story:StoryT):SfxEvent[]{
 const cues:[number,SfxEvent["name"],string][]=[
 [.19,"tin-roll","roll"],[1.42,"shaker-tick","spin"],[2.5,"zip","recall"],[3.04,"click-soft","press"],[3.97,"click-soft","retry"],[5.25,"tin-roll","quarter turn"],[6.41,"click-soft","volume"],[6.66,"notify-ding","display"],[9.18,"zip","spring"],[10.45,"metal-clang","contact"],[11.63,"zip","macro"],[12.54,"low-battery","dirt"],[14.2,"static-burst","loss"],[15.92,"tin-roll","moving cap"],[17.65,"notify-ding","clean contact"],[19.7,"power-up","path"],[20.5,"click-soft","working"],[20.78,"notify-ding","volume"],[22.7,"shaker-tick","loop"]];
 return cues.map(([t,name,why])=>({t:Math.round(t*30)/30,name,vol:why==="clean contact"?.38:.19,why}));
}
