/* The sound of "Masuk ruangan lupa tujuan: salahkan pintunya?" (60 s), written by hand against the scenes: a sound on the frame of every headline, bubble, card, mark, footstep and
   camera whip. Names only from the locked catalog (src/catalog.ts). B60: none of the 10 most recent videos uses these names (only the two channel jingles repeat); the camera moves get
   their own names (teleport, swipe, zip), no whoosh or swish. B71 a: no event in the 0.5 s before the turn (the "jawab" beat starts at 35.0) and the first sound after it (stamp, volume 1) is the strongest of the video. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { ARM, BUBBLE, CARDS, HEAD, LAB, makePlan } from "./plan.ts";

export const music = { track: "bed-picnic", level: 0.8 } as const;

export function sfx(story: StoryT): SfxEvent[] {
  const P = makePlan(story), m = P.m, ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.5) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  const S = P.starts;

  // hook: the claim lands on frame 0, the doorway creaks, it shrinks into the wall
  add(0.05, "pop", "the claim lands on frame 0", 0.5);
  add(0.9, "door-creak", "the doorway settles", 0.4);
  add(2.3, "swoop", "the doorway shrinks into the wall", 0.45);
  add(m.sting, "jingle-sting", "Intip yuk!", 0.7);
  // niat: five steps, a door, a blank
  add(S[2] + 0.05, "key-blip", "headline of niat", 0.35);
  add(BUBBLE.scissors.a + 0.02, "pop-soft", "the scissors cloud pops", 0.4);
  add(6.5, "tick-soft", "step one", 0.3);
  add(CARDS.langkah.a + 0.02, "glass-ting", "the card: five steps", 0.5);
  add(7.6, "tick-soft", "step two", 0.3);
  add(8.2, "tick-soft", "step three, in the doorway", 0.3);
  add(8.8, "tick-soft", "step four", 0.3);
  add(9.4, "tick-soft", "step five", 0.3);
  add(BUBBLE.question.a + 0.05, "slide-whistle-down", "the errand is gone", 0.45);
  add(10.6, "zoom-whoosh", "the camera whips to the lab", 0.5);
  // uji: the test
  add(S[3] + 0.05, "scribble-pen", "headline of uji", 0.3);
  add(CARDS.nd.a + 0.02, "steel-drum", "the card: Notre Dame", 0.5);
  add(LAB.walkA, "click-soft", "both volunteers set off", 0.35);
  add(13.4, "tick-soft", "walking", 0.25);
  add(14.4, "tick-soft", "walking", 0.25);
  add(15.4, "tick-soft", "walking", 0.25);
  add(LAB.q + 0.02, "tick", "which box was it?", 0.35);
  add(LAB.tickA + 0.02, "clap-hands", "the first volunteer remembers", 0.5);
  add(LAB.crossB + 0.02, "thump", "the second forgets", 0.4);
  // jarak: the same distance, only the door differs, then an imagined walk
  add(S[4] + 0.05, "key-blip", "headline of jarak", 0.35);
  add(CARDS.sama.a + 0.02, "glass-ting", "the card: same distance", 0.5);
  add(LAB.ruler + 0.02, "spray-can", "the rulers are drawn", 0.4);
  add(21.1, "pop-wood", "the pill: jarak sama", 0.3);
  add(LAB.glowDoor + 0.02, "glass-ting", "the door glows: the only difference", 0.45);
  add(LAB.imagine, "swish-soft", "the lanes give way to an imagined walk", 0.45);
  add(LAB.imagine + 0.3, "pop-soft", "the thought cloud pops", 0.4);
  add(CARDS.bayang.a + 0.02, "steel-drum", "the card: only imagining", 0.45);
  add(LAB.imaginedX + 0.02, "boing", "forgotten again", 0.4);
  add(26.6, "swish", "the camera whips into the head", 0.5);
  // adegan: the film strip
  add(S[5] + 0.05, "scribble-pen", "headline of adegan", 0.3);
  add(HEAD.open + 0.02, "click-soft", "the memory strip unrolls", 0.35);
  add(CARDS.adegan.a + 0.02, "glass-ting", "the card: a door is a scene border", 0.5);
  add(HEAD.door + 0.02, "door-knock", "the door passes", 0.45);
  add(HEAD.slide + 0.02, "whoosh-soft", "the strip slides one frame", 0.4);
  add(HEAD.grey + 0.02, "tock", "the old frame goes grey", 0.3);
  add(HEAD.q + 0.02, "pop", "a question mark in the new frame", 0.35);
  add(33.7, "tick-soft", "the held breath", 0.2);
  // jawab: the turn; nothing in 34.5 to 35.0
  add(S[6] + 0.05, "door-slam", "the turn: the answer lands, the strongest sound", 1.0);
  add(HEAD.glow + 0.02, "cutlery-clatter", "the scissors stay lit in the old frame", 0.5);
  add(HEAD.arrow + 0.02, "spray-can", "the dashed arrow back to the old frame", 0.4);
  add(CARDS.efek.a + 0.02, "steel-drum", "the card: the errand stays behind", 0.5);
  add(HEAD.name + 0.02, "knife-chop", "the name: efek pintu", 0.5);
  add(HEAD.pill + 0.02, "pop-wood", "the English name", 0.3);
  add(41.2, "tick", "a spark leaves the head", 0.25);
  add(42.5, "whoosh", "the camera whips back to the house", 0.5);
  // ragu: a 2021 study finds nothing
  add(S[7] + 0.05, "key-blip", "headline of ragu", 0.3);
  add(CARDS.studi.a + 0.02, "glass-ting", "the card: study 2021", 0.5);
  add(44.2, "egg-crack", "the note is pinned on the wall", 0.4);
  add(46.2, "tick-soft", "Wulan walks back", 0.3);
  add(46.9, "tick-soft", "walking back", 0.3);
  add(47.6, "tick-soft", "walking back", 0.3);
  add(48.7, "tock", "she stops", 0.3);
  // trik: say it at the door, note it on the phone
  add(S[8] + 0.05, "key-blip", "headline of trik", 0.3);
  add(BUBBLE.gunting.a + 0.02, "pop-wood", "she says the goal aloud", 0.45);
  add(CARDS.ucap.a + 0.02, "steel-drum", "the card: say it", 0.5);
  add(52.7, "tick-soft", "she steps to the door", 0.3);
  add(CARDS.catat.a + 0.02, "click-soft", "the phone note", 0.4);
  add(ARM.drawer, "glass-ting", "the note is saved", 0.35);
  // the loop-back to the plain first frame
  add(56.4, "swish-soft", "the camera pulls back", 0.45);
  add(57.5, "door-creak", "the doorway grows", 0.4);
  add(58.7, "tock", "the plain frame returns", 0.4);
  add(m.outro + 0.1, "jingle-outro", "loop-back jingle", 0.8);
  return ev;
}
