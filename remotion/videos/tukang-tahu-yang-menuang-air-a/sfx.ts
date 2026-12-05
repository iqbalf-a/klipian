/* The sound of "Tukang tahu dan air asam", written by hand against the shots (B13): a sound on every cut (swish-soft, whoosh-soft, swoop in turn: B60 b), the pours and
   the tap, the dippers on the buckets, the curd clouds, the smell, the laughs, the pickup and its horn, the trays, the pills, the cut-away. Names only from the locked set
   (src/catalog.ts) and none of the 10 recent videos' (B60): the free pool was 33 names, these use 23 of them. B71 a: no event in the 0.5 s before the turn (the beat
   "rahasia" starts at 36.62 s), then the strongest sound of the video (steel-drum, 0.85) lands on it. Chosen new for this topic (B89). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";

export const music = { track: "bed-campfire", level: 0.8 } as const;

// the shot cuts of cast.ts (shots[1..].from); the turn at 36.62 s and the cut-away's entry at 37.52 s have their own sounds
const CUTS = [1.08, 3.07, 4.98, 6.24, 8.56, 10.32, 11.73, 14.12, 15.37, 17.38, 18.44, 19.68, 20.75, 24.36, 27.83, 29.1, 30.3, 32.34, 33.02, 48.12, 49.62, 50.62, 52.89, 54.19, 55.02];
const CUT_NAMES: SfxName[] = ["swish-soft", "whoosh-soft", "swoop"];

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  CUTS.forEach((t, i) => add(t, CUT_NAMES[i % CUT_NAMES.length], "a cut to the next shot", 0.24));
  // ---- the hook: the sour whey poured into the milk ----
  add(0.17, "spray-can", "the whey pours into the milk", 0.22);
  add(1.74, "pop-soft", "a first white wisp of curd", 0.26);
  // ---- Bayu, the tap, the bet ----
  add(3.37, "door-creak", "Bayu turns the tap", 0.22);
  add(3.58, "spray-can", "tap water into his dipper", 0.2);
  add(4.92, "tock", "the dipper knocks the pot's rim", 0.28);
  add(7.29, "glass-ting", "pill: 300 potong", 0.3);
  add(7.47, "boing", "Bayu hops at the bet", 0.2);
  add(8.76, "train-whistle", "far off, the market road wakes", 0.1);
  // ---- Bayu holds his nose; the quote; Karyo pours again ----
  add(11.11, "cat-hiss", "Bayu sniffs and pulls a face", 0.2);
  add(12.08, "tick-soft", "Bayu points", 0.24);
  add(14.87, "click-soft", "Karyo says nothing", 0.2);
  add(15.53, "pop-wood", "the dipper out of the bucket", 0.28);
  add(15.98, "glass-ting", "pill: 1 gayung", 0.28);
  add(16.25, "spray-can", "the second pour", 0.22);
  // ---- the smell to the lane, the laugh, the second quote ----
  add(17.65, "whoosh", "the sour smell drifts out", 0.16);
  add(18.57, "boing", "the passer-by recoils", 0.22);
  add(20.40, "clap-hands", "Bayu ngakak", 0.3);
  add(21.07, "tick", "Bayu points at the pot", 0.22);
  // ---- the clue: the clouds bloom, the whey turns yellow ----
  add(25.91, "pop-soft", "a white cloud blooms", 0.28);
  add(26.51, "pop", "another cloud", 0.22);
  add(27.04, "pop-soft", "the clouds float", 0.24);
  add(28.07, "glass-ting", "air kuning bening", 0.22);
  // ---- four o'clock: the pickup and its horn; Bayu's pot is still milk ----
  add(29.28, "glass-ting", "pill: jam 4", 0.3);
  add(29.91, "zoom-whoosh", "the pickup comes up the lane", 0.26);
  add(31.39, "train-whistle", "klakson", 0.34);
  add(32.45, "tock", "Bayu's pot from above", 0.2);
  add(33.18, "slide-whistle-down", "masih susu cair", 0.28);
  add(34.05, "cutlery-clatter", "the paddle rattles in the pot", 0.22);
  add(34.58, "glass-ting", "pill: 0 gumpalan", 0.28);
  add(35.45, "cutlery-clatter", "he stirs harder", 0.2);
  // ---- the turn (B71 a: silence from 36.18 s), the curd lifted, the cut-away ----
  add(36.63, "steel-drum", "the turn: rahasianya, the dipper of curd", 0.85);
  add(37.53, "zoom-whoosh", "into the milk (the cut-away)", 0.26);
  add(38.81, "laser-zap", "saling tolak: the push arrows", 0.2);
  add(41.31, "pop-wood", "the sour drop falls in", 0.28);
  add(42.24, "tick", "the plus dots arrive", 0.22);
  add(43.55, "tick-soft", "tolakan redam", 0.24);
  add(45.11, "scribble-pen", "the beads slide together", 0.2);
  add(46.37, "thump", "saling nempel", 0.3);
  add(47.08, "pop-wood", "jadi tahu: the tofu block", 0.32);
  // ---- three hundred pieces into the pickup; the bucket; the new morning ----
  add(48.28, "glass-ting", "pill: 300 potong", 0.3);
  add(49.14, "door-knock", "a tray goes in the bed", 0.26);
  add(50.18, "door-knock", "another tray", 0.24);
  add(50.76, "click-soft", "the bucket of whey", 0.22);
  add(52.16, "clap-hands", "kuncinya", 0.2);
  add(53.10, "door-creak", "besok subuhnya: the workshop opens", 0.22);
  add(54.74, "spray-can", "Bayu pours sour whey this time", 0.2);
  add(55.22, "pop-soft", "the first wisp of curd, again", 0.2);
  return ev.sort((a, b) => a.t - b.t);
}
