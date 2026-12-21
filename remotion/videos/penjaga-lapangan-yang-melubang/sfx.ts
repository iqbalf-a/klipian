import type {SfxEvent} from "../../src/sfx.ts";
import {wa} from "./cast.ts";
export const music={track:"bed-train",level:.27} as const;
export function sfx():SfxEvent[]{
 return ([[0,"brick-clack-hi"],[3,"cork-pop"],[9,"drawer-slide"],[13,"wood-tap-hi"],[17,"spring-boing"],[20,"woodblock-lo"],[25,"wood-tap-hi"],[28,"xylophone-g"],[31,"woodblock-lo"],[34,"drawer-slide"],[36,"drawer-slide"],[40,"brick-clack-hi"],[42,"anvil-ting"],[44,"cork-pop"],[46,"drip"],[48,"cork-pop"],[52,"cork-pop"],[56,"bath-bubbles"],[59,"water-pour"],[62,"bath-bubbles"],[65,"bath-bubbles"],[71,"drip"],[73,"drip"],[75,"wood-tap-hi"],[78,"woodblock-lo"],[83,"bath-bubbles"],[86,"spring-boing"],[88,"xylophone-g"],[90,"applause-small"],[93,"woodblock-lo"],[95,"woodblock-lo"],[98,"cork-pop"],[102,"anvil-ting"],[105,"brick-clack-hi"],[108,"drip"],[113,"cork-pop"],[115,"drip"],[118,"wood-tap-hi"],[120,"wood-tap-hi"],[122,"woodblock-lo"],[124,"xylophone-g"],[126,"spring-boing"]] as const).map(([i,name])=>({t:Math.ceil(wa(i)*30)/30,name,why:"gerak alat, reaksi dan uji resapan",vol:i===62?.36:.16}))
}
