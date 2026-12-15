/* The sound of "Separuh anak tangga eskalator selalu jalan pulang di bawah lantai": about one event a second, each on the frame of its picture (plan.ts,
   the voice's own word times). B60: every name is one that none of the 10 most recent videos uses. B71 a: no event in the 0.5 s before the turn (the
   "lingkaran" beat: the whole chain loop lights), and the first sound after it is the strongest of the video. B12: nothing in the outro. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { makePlan } from "./plan.ts";

export const music = { track: "bed-minimal", level: 0.8 } as const;

export function sfx(story: StoryT): SfxEvent[] {
  const P = makePlan(story), m = P.m, ev: SfxEvent[] = [];
  const turn = m.lingkaran;
  const add = (t: number, name: SfxName, why: string, vol = 0.6) => {
    const tt = Math.round(Math.max(0, t) * FPS) / FPS;
    if (tt > turn - 0.5 && tt < turn) return;                         // the silence before the turn
    if (tt >= m.outro) return;                                        // the outro is silent (B12)
    ev.push({ t: tt, name, vol, why });
  };
  // the hook: the text lands on the moving steps, the return run, the pull-back into the mall
  add(0.1, "rimshot", "the hook text lands", 0.55);
  add(m.separuh, "pencil-tap", "separuh: the eye goes to the steps under", 0.35);
  add(1.6, "tin-roll", "the steps roll on", 0.25);
  add(m.pulang, "wheel-squeak", "pulang: the return run", 0.35);
  add(m.bawahH, "shutter-roll", "the pull-back: the mall comes in", 0.45);
  // lingkaran (the turn): the whole chain loop lights, the motor, the sprocket, the mark that runs round
  add(turn + 0.03, "chain-rattle", "the whole chain loop lights (the turn, the strongest sound)", 1.0);
  add(m.dirantai, "key-jingle", "dirantai", 0.45);
  add(m.lingkaranW, "sonar-ping", "satu lingkaran: the loop framed whole", 0.4);
  add(m.ujung, "drawer-slide", "the push onto the top end", 0.4);
  add(m.motor, "fan-whirr", "the motor hums", 0.5);
  add(m.roda, "glockenspiel", "the label: roda gigi", 0.4);
  add(m.menarik, "zipper-pull", "the sprocket pulls the chain", 0.4);
  add(m.anak, "magic-twinkle", "the lit mark appears at the top", 0.45);
  add(m.masuk, "slide-whistle-up", "masuk ke bawah lantai: round the sprocket", 0.35);
  add(m.turun, "bongo-lo", "turun: down the underside", 0.45);
  add(m.perut, "bongo-hi", "lewat perut eskalator", 0.4);
  add(m.muncul, "pickup-8bit", "muncul lagi di bawah", 0.45);
  // rata: the whip to the rails, the wheels, the two rails apart on the slope, together at the landing
  add(m.rata + 0.02, "swipe", "the whip to the rails", 0.55);
  add(m.roda2, "castanets", "dua pasang roda", 0.45);
  add(m.rel, "triangle-ding", "dua rel lit", 0.45);
  add(m.miring, "hi-hat", "the slope", 0.35);
  add(m.jauh, "xylophone-g", "berjauhan", 0.45);
  add(m.tingkat, "toy-piano", "berdiri bertingkat", 0.4);
  add(m.ujungR, "gate-squeak", "the pan to the landing", 0.3);
  add(m.rapat, "kick-soft", "merapat", 0.5);
  add(m.rebah, "sticker-peel", "rebah rata", 0.4);
  // sisir: the whip to the comb, the teeth in the grooves, the small gap
  add(m.sisir + 0.02, "swipe", "the whip to the comb", 0.5);
  add(m.sisirW, "scissors-snip", "the label: sisir", 0.45);
  add(m.giginya, "stapler", "the teeth", 0.4);
  add(m.alur, "pizzicato", "the push in: the grooves", 0.45);
  add(m.celah, "mouse-click", "celah sekecil mungkin", 0.45);
  // pegangan: the handrail, its drive, the two marks together, the speed, the push back into the hook
  add(m.pegangan + 0.02, "swipe", "the whip back to the mall", 0.5);
  add(m.pegangan + 0.3, "tape-rip", "the handrail lit", 0.35);
  add(m.ditarik, "usb-plug", "ditarik: the drive line", 0.4);
  add(m.sama, "steel-drum", "roda gigi yang sama", 0.45);
  add(m.seiring, "footstep", "the two marks move together", 0.4);
  add(m.setengah, "coin-drop", "the pill: 0,5 m/detik", 0.5);
  add(m.jadi, "shelf-wobble", "the push back into the hook framing", 0.35);
  add(m.ingat, "quindar-tone", "ingat: the loop comes round", 0.3);
  return ev.sort((a, b) => a.t - b.t);
}
