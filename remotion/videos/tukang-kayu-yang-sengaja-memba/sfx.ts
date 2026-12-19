import type {SfxEvent} from "../../src/sfx.ts";
export const music={track:"bed-campfire",level:.38} as const;
export function sfx():SfxEvent[]{
return ([[0,"fire-crackle"],[3,"swish-soft"],[5.9,"bubble-pop"],[9.7,"pop-wood"],[13.9,"click-crack"],[15.4,"wood-tap-lo"],[16.7,"wood-tap-hi"],[17.7,"wood-tap-hi"],[18.7,"wood-tap-hi"],[20.4,"bell-soft"],[21.5,"fire-crackle"],[23.55,"wood-crack"],[25,"click-crack"],[27.5,"bubble-pop"],[29.8,"swish"],[31.3,"sparkle"],[33,"swish-soft"],[37.4,"pop-soft"],[42.3,"magic-twinkle"],[45,"fire-crackle"],[48.7,"wood-crack"],[53.6,"bell-soft"],[54.8,"sparkle"],[56.4,"pop-wood"],[58.4,"bubble-pop"]] as const).map(([t,name])=>({t:Math.round(t*30)/30,name,why:"Aksi dan pergantian fokus",vol:.16}));
}
