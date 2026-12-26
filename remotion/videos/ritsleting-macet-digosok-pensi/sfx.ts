import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { timesOf } from "./plan.ts";
export const music = { track: "bed-groove", level: .3 } as const;
export function sfx(story: StoryT): SfxEvent[] {
  const T = timesOf(story);
  const cues: [number, SfxEvent["name"], number, string][] = [
    [.04, "pencil-tap", .8, "the pencil rubs the teeth"], [T.macet, "can-tap", .7, "the slider jams"], [T.gosok, "sizzle", .3, "graphite on brass"], [T.pensil, "pencil-tap", .7, "another stroke"],
    [T.duga, "fabric-flap", .6, "to the sewing pad"], [T.gigi, "drawer-slide", .5, "push to the teeth"], [T.rusak, "stick-creak", .8, "teeth bend"], [T.padahal, "cloth-snap", .7, "they snap back"], [T.rapi, "harp-gliss", .4, "the check runs along"], [T.semua, "xylophone-g", .5, "all in line"], [T.semua + .7, "key-jingle", .3, "the tab swings"],
    [T.uji - .1, "fabric-flap", .5, "to the jacket"], [T.uji + .1, "can-tap", .8, "first pull"], [T.seret1, "gate-squeak", .4, "second pull sticks"], [T.usap, "pencil-tap", .8, "left row"], [T.gosok2 + .1, "sizzle", .3, "right row"], [T.eh, "tiny-step", .6, "it gives"], [T.luncur, "shutter-roll", .8, "it glides"], [T.lagi + .3, "xylophone-g", .5, "all the way up"],
    [T.tanya, "cloth-rustle", .6, "to the pad"], [T.tanya + .25, "wood-tap-hi", .6, "slider the same"], [T.tanya + .55, "wood-tap-hi", .6, "teeth the same"], [T.tanya + .85, "wood-tap-lo", .6, "cloth the same"], [T.kok + .1, "drawer-slide", .6, "push to the slider"],
    [T.kep, "key-jingle", .4, "the slider"], [T.dalam, "spray-can", .4, "the front plate opens"], [T.jalur, "pizzicato", .5, "the Y is drawn"], [T.y, "glass-tap", .5, "Y"], [T.rapat, "castanets", .6, "teeth mesh"], [T.gigi2, "castanets", .5, "and mesh"],
    [T.tarik, "can-tap", .7, "a pull"], [T.logam - .1, "drawer-slide", .6, "into the gap"], [T.gesek, "gate-squeak", .4, "metal on metal"], [T.logam2, "anvil-ting", .5, "the teeth"], [T.karat, "fire-crackle", .5, "rust grows"], [T.kotor, "brick-tumble", .5, "grit falls in"], [T.makin, "stick-creak", .8, "it sticks"], [T.seretEnd - .15, "door-slam", .4, "stopped"],
    [T.nah + .02, "gong-soft", .9, "the pencil arrives"], [T.isi, "cork-pop", .6, "the wood opens"], [T.grafit, "glass-tap", .6, "graphite"], [T.lapis - .15, "teleport", .3, "into the core"], [T.tipis, "pizzicato", .5, "one sheet"], [T.gampang, "swipe", .6, "sheets slide"], [T.geser + .25, "swipe", .5, "and back"], [T.lain, "swipe", .5, "and again"],
    [T.licin, "cloth-rustle", .5, "to the jacket"], [T.digosok, "pencil-tap", .8, "rub"], [T.graf - .1, "drawer-slide", .5, "into the gap"], [T.tempel, "sizzle", .3, "flakes settle"], [T.digigi, "paw-pat", .6, "a film"], [T.jadi, "shutter-roll", .5, "the teeth run"], [T.pelumas, "magic-twinkle", .4, "slippery"],
    [T.cocok, "fabric-flap", .5, "to the pad"], [T.buat, "xylophone-g", .5, "metal wins"], [T.logam3, "wood-tap-lo", .6, "plastic"], [T.awas, "cloth-rustle", .6, "to the canvas"], [T.awas + .3, "pencil-tap", .7, "rub"], [T.terang + .1, "plip-lo", .5, "the first stain"], [T.noda, "plip-lo", .6, "it spreads"],
    [T.jepit, "fabric-flap", .5, "to the jacket"], [T.jepit2, "can-tap", .7, "caught"], [T.lepas + .1, "cloth-snap", .7, "the cloth is pulled free"], [T.kain3 + .05, "glass-tap", .5, "free"], [T.outro, "cloth-rustle", .5, "the cloth wipes back"],
  ];
  return cues.map(([t, name, vol, why]) => ({ t: Math.round(t * 30) / 30, name, vol, why }));
}
