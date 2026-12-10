/* The sound of "Cabut satu uban, tumbuh tujuh" (42.34 s), written by hand against the scenes (B13): the tweezers' tugs and the hairs snapping out, the
   ghost hairs sprouting and popping, the camera's pushes and whips, the tags and the chips, the lens opening, the melanin grains, the pigment cells
   stopping, the hair turning white, the photos dropping onto their nails and the radio, the surprise in the mirror, the stamp, the sore follicle.
   Names only from the locked catalog (src/catalog.ts) and none that the 10 most recent videos use (B60), and none of the stock UI sounds; no name on
   more than a quarter of the events (B15).
   B71 a: nothing in the 0.5 s before the turn (the pluck at 25.42 s), then the strongest sound of the video (punch-soft, 0.9) lands on it.
   Imported from plain .ts modules only (B26). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { FOTO, PLUCK_SORE, S, W, WHIPS, WHITE_AT } from "./plan.ts";

export const music = { track: "bed-sparkle", level: 0.7 } as const;

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, vol: number, why: string) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  const top = (t: number, why: string) => add(t, "scribble-pen", 0.2, why);
  const tag = (t: number, why: string) => add(t, "tail-flick", 0.3, why);
  const chip = (t: number, why: string) => add(t, "steel-drum", 0.38, why);
  const push = (t: number, why: string) => add(t, "door-creak", 0.18, why);

  // hook: frame 0 catches the tweezers mid-tug; the hair snaps out; seven ghost hairs sprout on "tumbuh tujuh" and pop on "cuma mitos"
  add(0, "hi-hat", 0.35, "frame 0: the tweezers tug the grey hair");
  add(0.4, "knife-chop", 0.3, "the hair snaps out of the scalp");
  add(W.tumbuh, "laser-zap", 0.25, "tumbuh: seven ghost hairs sprout");
  add(W.tujuh, "train-whistle", 0.18, "tujuh: the ghosts stand up");
  add(W.cuma, "hiccup", 0.3, "cuma mitos: the ghosts pop");
  // folikel: the bedroom, the push to his head, the whip into the scalp, the follicle, the skin, the two chips
  add(3.6, "broom-sweep", 0.3, "the hook fades into the bedroom");
  top(S.folikel + 0.05, "top text: AKAR RAMBUT");
  push(4.75, "the camera pushes to his head and the tweezers");
  WHIPS.forEach((t) => add(t, "broom-sweep", 0.34, "whip to the next place"));
  tag(W.folikel, "tag: folikel");
  add(W.kantong, "steel-drum", 0.22, "kantong kecil: the follicle's tube lights up");
  tag(W.kulit, "tag: kulit kepala");
  push(8.5, "the camera pushes to the follicle");
  chip(W.satuF, "chip: 1 folikel");
  chip(W.satuH, "chip: 1 helai");
  // pigmen: the lens opens on the bulb, the grains of melanin, the cells stop, the hair grows on white
  add(S.pigmen, "water-splash", 0.45, "the lens opens into the bulb");
  top(11.65, "top text: DI DALAM FOLIKEL");
  add(12.3, "fire-crackle", 0.22, "the pigment cells feed grains into the hair");
  tag(W.sel, "tag: sel pigmen");
  add(W.begitu, "rain-patter", 0.22, "the grains ride up the hair");
  add(W.berhenti, "hiccup", 0.35, "berhenti: the cells go grey and stop");
  tag(W.melanin, "tag: melanin");
  add(W.rambutnya, "spray-can", 0.3, "the hair grows on white");
  tag(W.putih, "tag: tumbuh putih");
  // umur: the wall of photos, one by one, the radio; the follicles in the scalp going grey; the surprise in the mirror
  top(S.umur + 0.08, "top text: SEIRING UMUR");
  FOTO.at.forEach((t, i) => add(t, i % 2 ? "door-knock" : "page-flip", 0.3, `photo ${i + 1} drops onto its nail`));
  add(18.45, "ukulele-strum", 0.14, "the radio on the sideboard");
  push(19.4, "the camera pushes to the oldest photo");
  WHITE_AT.filter((t) => t > 20 && t < 22).forEach((t) => add(t, "spray-can", 0.22, "a follicle stops: its hair turns white from the root"));
  add(W.sebabnya, "yawn", 0.2, "he looks into the mirror");
  add(W.bertambah, "kettle-whistle", 0.28, "bertambah: more white hairs, his brows go up");
  // hasil: silence 24.92 to 25.42, then the pluck with the loudest sound; the neighbours unchanged; the ghosts and the one white hair; the stamp
  add(S.hasil, "punch-soft", 0.9, "the turn: the tweezers pluck the grey hair");
  add(S.hasil + 0.18, "knife-chop", 0.32, "the hair snaps out");
  top(26.35, "top text: MITOS");
  push(26.4, "the camera settles on the empty follicle");
  add(W.mengusik + 0.3, "steel-drum", 0.2, "the two neighbours glow");
  tag(W.sebelahnya, "tag: sebelahnya");
  add(W.yang, "laser-zap", 0.28, "seven ghost hairs sprout again");
  add(W.tumbuh3, "ukulele-strum", 0.4, "tumbuh: the one real hair grows back, white");
  add(W.cuma2, "hiccup", 0.3, "cuma: the ghosts pop");
  chip(W.satu3, "chip: 1 helai");
  add(W.putih2, "door-slam", 0.5, "the MITOS stamp");
  // tips: the tweezers come up and stop on "jangan"; the sore follicle plucked three times, red, thin, gone; the last pluck and the one hair back
  top(S.tips + 0.1, "top text: TAPI INGAT");
  add(32.75, "cutlery-clatter", 0.2, "the tweezers come up to the hair");
  add(W.jangan, "door-knock", 0.3, "jangan: the hand stops and goes back");
  PLUCK_SORE.forEach((t, i) => add(t, "hi-hat", 0.32, `pluck ${i + 1} of the sore follicle`));
  add(W.rusak, "cat-hiss", 0.26, "rusak: the follicle turns red");
  tag(W.rusak + 0.05, "tag: rusak");
  add(36.75, "fire-crackle", 0.18, "the thin hair creeps out");
  tag(W.menipis, "tag: menipis");
  add(W.tak, "egg-crack", 0.3, "tak tumbuh: the thin hair falls and the follicle shrinks");
  tag(38.26, "tag: tak tumbuh");
  add(39.5, "cutlery-clatter", 0.2, "the tweezers come up again");
  add(W.satu4, "knife-chop", 0.34, "satu: one hair plucked");
  chip(W.satu4 + 0.03, "chip: 1 dicabut");
  add(W.tumbuhnya, "ukulele-strum", 0.3, "tumbuhnya: one white hair grows back");
  chip(W.satu5, "chip: 1 tumbuh");
  // outro: the hook frame comes back, the tweezers on the hair again (the loop)
  add(S.outro + 0.05, "kettle-boil", 0.2, "the hair texture and the big head come back");
  return ev.sort((a, b) => a.t - b.t);
}
