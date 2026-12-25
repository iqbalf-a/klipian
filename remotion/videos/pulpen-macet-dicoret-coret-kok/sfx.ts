import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { timesOf } from "./plan.ts";
export const music = { track: "bed-bounce", level: .3 } as const;
export function sfx(story: StoryT): SfxEvent[] {
  const T = timesOf(story);
  const cues: [number, SfxEvent["name"], number, string][] = [
    [.05, "scribble-pen", .7, "dry scribble"], [1.3, "scribble-pen", .7, "dry scribble again"], [2.4, "maracas", .4, "last scratch"],
    [T.duga, "sticker-peel", .7, "to the mat"], [T.habisDuga, "note-flick", .8, "the empty ghost pen"], [T.padahal, "tail-flick", .9, "the ghost leaves"], [T.setengah, "xylophone-c", .5, "half full"],
    [T.uji, "zipper-pull", .35, "to the page"], [T.satu, "scribble-pen", .6, "first scribble"], [T.kosong1, "clay-pot-tap", .6, "nothing"], [T.dua, "scribble-pen", .6, "second scribble"], [T.kosong2, "clay-pot-tap", .6, "nothing again"],
    [T.kosong2 + .35, "hi-hat", .6, "third"], [T.eh - .05, "hi-hat", .7, "fourth"], [T.lima, "scribble-pen", .7, "fifth scribble"], [T.keluar - .1, "ukulele-strum", .7, "ink"],
    [T.tanya, "sticker-peel", .6, "to the mat"], [T.ulang, "claves", .4, "same level"], [T.kok, "thread-pull", .9, "push to the tip"],
    [T.ujung, "metal-ting-hi", .5, "the tip"], [T.bola, "tape-rip", .5, "the shell opens"], [T.logam, "coin-drop", .35, "the ball"], [T.putar, "bottle-roll", .9, "it spins"],
    [T.tulis, "zipper-pull", .3, "to the page"], [T.tulis + .4, "tail-flick", .7, "writing"], [T.roll, "thread-pull", .8, "into the tip"], [T.gelinding, "bottle-roll", .9, "rolling"], [T.dalam, "plop", .5, "ink comes down"], [T.dalam + .55, "bubble-pop", .5, "ink on the ball"], [T.bawa, "bubble-pop", .5, "carried round"], [T.kertas, "plop", .55, "onto the paper"],
    [T.lama, "sticker-peel", .6, "left on the mat"], [T.lama + .6, "hi-hat", .4, "a day"], [T.lama + 1.2, "hi-hat", .4, "another day"], [T.sekitar, "thread-pull", .8, "into the tip"], [T.kering, "balloon-rub", .8, "ink dries"], [T.sumbat, "brick-clack", .8, "blocked"], [T.keluarnya, "error-buzz", .6, "no way out"],
    [T.gesek + .03, "slap-hit", 1, "pen hits the page"], [T.coret, "scribble-pen", .8, "hard scribble"], [T.gesekan, "balloon-rub", .9, "paper rubs the ball"], [T.memutar, "bottle-roll", 1, "the ball gives"], [T.kerak, "egg-crack", .8, "first crack"], [T.kerak + .6, "egg-crack", .7, "more crust"], [T.kerak + 1.2, "brick-clack", .8, "pieces fall"], [T.lepas, "egg-crack", .8, "free"],
    [T.buka, "music-box", .6, "the way is open"], [T.belakang, "plop", .6, "ink follows"], [T.mengalir, "zipper-pull", .3, "to the page"], [T.mengalir + .25, "scribble-pen", .55, "a clean line"],
    [T.bandel, "maracas", .6, "dry again"], [T.coba, "tape-rip", .5, "cardboard slides in"], [T.diKardus, "scribble-pen", .7, "on cardboard"], [T.muka, "stapler", .4, "two surfaces"], [T.kasar, "brick-clack", .7, "rough"], [T.gampang, "bottle-roll", .9, "it turns easily"], [T.putar2, "xylophone-c", .5, "grip"],
    [T.habis, "sticker-peel", .6, "to the page"], [T.isi, "note-flick", .7, "the tube"], [T.kosong, "clay-pot-tap", .7, "empty"], [T.dicoret, "scribble-pen", .7, "scribble anyway"], [T.sobek, "paper-tear", .8, "the page tears"], [T.outro, "paper-crumple", .4, "page lifted off"],
  ];
  return cues.map(([t, name, vol, why]) => ({ t: Math.round(t * 30) / 30, name, vol, why }));
}
