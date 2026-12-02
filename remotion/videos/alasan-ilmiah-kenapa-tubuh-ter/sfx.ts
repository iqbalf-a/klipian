/* The sound of "Bang Tigor bangun, mata terbuka, badan terkunci" (58.46 s), written by hand against the scenes and the words of the voice: a sound on the frame of every headline,
   bubble, pill, lock, chip, switch and whip between the places. Names only from the locked catalog (src/catalog.ts).
   B60: the 10 most recent videos use all but 18 of the 284 names, so every name here is one of those 18 (plus the channel jingle of the outro); no name has more than a quarter of the events.
   B71 a: no event in the 0.5 s before the turn (the "sains" beat starts at 38.38) and the first sound after it (thunder-rumble, volume 1) is the strongest of the video. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { makePlan } from "./plan.ts";

export const music = { track: "bed-sleepy", level: 0.8 } as const;

export function sfx(story: StoryT): SfxEvent[] {
  const P = makePlan(story), ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  const TH = "thunder-rumble", CS = "camera-shutter", KC = "keyboard-clack", FW = "fan-whirr", ED = "elevator-ding", MC = "mouse-click", BB = "bike-bell", SN = "snore", ER = "eraser-rub",
    CO = "coin", AR = "alarm-ring", SP = "sonar-ping", PC = "paper-crumple", FS = "finger-snap", PB = "phone-buzz", BS = "brake-squeal", SF = "success-fanfare";
  // hook
  add(0.05, TH, "the claim lands on frame 0", 0.45); add(1.0, CS, "the padlock clicks shut", 0.4); add(2.2, KC, "the lock shivers", 0.3); add(4.0, FW, "the camera comes out of the yellow", 0.4);
  // warnet
  add(4.85, ED, "headline of warnet", 0.35); add(5.6, MC, "Tigor yawns", 0.35); add(6.9, BB, "tiap begadang", 0.3); add(7.5, SN, "his head nods", 0.3); add(8.3, ER, "he drops onto the bench", 0.35);
  add(9.0, CO, "he lands", 0.3); add(9.6, SN, "he snores", 0.35); add(10.5, AR, "his eyes snap open", 0.35); add(11.0, CS, "the padlock pops over him", 0.5); add(11.6, SP, "a sweat drop", 0.3);
  // garam
  add(12.2, ED, "headline of garam", 0.35); add(12.9, KC, "Asep walks in", 0.3); add(13.5, KC, "Asep walks in", 0.3); add(13.95, MC, "Asep stops", 0.35); add(14.8, SP, "the ghost cloud", 0.4);
  add(15.66, FS, "Asep's bubble pops", 0.45); add(17.0, PC, "the salt jar", 0.4); add(17.4, CO, "the jar sits under the pillow", 0.3); add(18.0, ER, "the cloud goes", 0.3);
  // klue
  add(18.4, FW, "the camera whips to the close-up", 0.4); add(18.95, ED, "headline of klue", 0.35); add(20.0, KC, "Tigor frowns", 0.3); add(22.04, MC, "the eyes pill", 0.4); add(23.5, BB, "the breath pill", 0.35);
  add(24.9, FS, "the finger pill", 0.4); add(25.6, PB, "the finger tries", 0.3); add(26.3, CS, "the lock on the hand", 0.5);
  // giliran
  add(26.9, FW, "the camera whips back to the warnet", 0.4); add(27.5, ED, "headline of giliran", 0.35); add(28.4, ER, "Asep lies down", 0.3); add(29.2, CO, "he lands", 0.3); add(29.6, SN, "he snores", 0.3);
  add(30.56, AR, "Asep jolts", 0.45); add(31.3, CS, "the lock over Asep", 0.4); add(31.8, SP, "his eyes bulge", 0.35); add(33.0, MC, "his mouth stiffens", 0.3); add(34.54, BB, "Tigor whispers", 0.3);
  add(35.7, BS, "the padlock starts to turn", 0.4); add(36.3, PB, "the switch pops up", 0.35);
  // sains: silence from 37.88 to 38.38, then the strongest sound of the video
  add(38.4, TH, "the padlock flies into the head", 1.0); add(38.6, ED, "headline of sains", 0.35); add(39.0, ER, "the brain opens", 0.3); add(39.9, CS, "the switch is on", 0.4);
  add(40.68, KC, "the GABA chip", 0.35); add(41.62, MC, "the glisin chip", 0.35); add(42.26, SP, "the dots start to run", 0.35); add(43.3, CO, "the dots reach the muscle", 0.3);
  add(44.06, FS, "the dream cloud", 0.4); add(45.4, PB, "the dream runner", 0.3); add(46.78, SF, "the brain lights up", 0.5); add(47.5, BB, "rays of the awake brain", 0.3);
  add(49.34, AR, "the switch stays on", 0.4); add(50.3, BS, "the muscle stays limp", 0.3);
  // akhir
  add(51.2, FW, "the camera whips back to the warnet", 0.4); add(51.65, ED, "headline of akhir", 0.35); add(52.4, PC, "Asep sprinkles the salt over the pan", 0.4); add(53.54, PC, "the fish sizzles", 0.4);
  add(54.1, PC, "the fish sizzles", 0.3); add(54.4, SN, "Tigor sleeps again", 0.3); add(55.5, CS, "the padlock pops over him", 0.5); add(56.9, AR, "his eyes open", 0.4); add(57.1, SP, "he stares", 0.35);
  add(P.m.outro, "jingle-outro", "the loop-back outro", 0.7); add(58.0, TH, "the yellow frame comes back", 0.4);
  return ev;
}
