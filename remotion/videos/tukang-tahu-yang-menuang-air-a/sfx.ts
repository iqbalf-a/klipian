/* The sound of "Tukang tahu dan air asam", written by hand against the shots (B13): a sound on every cut (swish-soft, whoosh-soft, swoop in turn: B60 b), the pours and
   the tap, the dippers on the buckets, the curd clouds, the smell, the laughs, the pickup and its horn, the trays, the pills, the cut-away. Names only from the locked set
   (src/catalog.ts) and none of the 10 recent videos' (B60): the free pool was 33 names, these use 23 of them. B71 a: no event in the 0.5 s before the turn (the beat
   "rahasia" starts at 35.82 s), then the strongest sound of the video (steel-drum, 0.85) lands on it. Chosen new for this topic (B89). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";

export const music = { track: "bed-campfire", level: 0.8 } as const;

// the shot cuts of cast.ts (shots[1..].from); the turn at 35.82 s and the cut-away's entry at 36.74 s have their own sounds
const CUTS = [1.0, 2.89, 5.08, 6.42, 9.38, 10.36, 11.81, 13.8, 15.09, 17.06, 18.46, 19.58, 20.71, 23.66, 26.97, 28.0, 29.1, 31.08, 32.16, 47.6, 48.92, 50.14, 52.31, 53.61, 54.68];
const CUT_NAMES: SfxName[] = ["swish-soft", "whoosh-soft", "swoop"];

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  CUTS.forEach((t, i) => add(t, CUT_NAMES[i % CUT_NAMES.length], "a cut to the next shot", 0.24));
  // ---- the hook: the sour whey poured into the milk ----
  add(0.1, "spray-can", "the whey pours into the milk", 0.22);
  add(1.6, "pop-soft", "a first white wisp of curd", 0.26);
  // ---- Bayu, the tap, the bet ----
  add(3.3, "door-creak", "Bayu turns the tap", 0.22);
  add(3.6, "spray-can", "tap water into his dipper", 0.2);
  add(4.95, "tock", "the dipper knocks the pot's rim", 0.28);
  add(7.15, "glass-ting", "pill: 300 potong", 0.3);
  add(7.5, "boing", "Bayu hops at the bet", 0.2);
  add(9.6, "train-whistle", "far off, the market road wakes", 0.1);
  // ---- Bayu holds his nose; the quote; Sarmin pours again ----
  add(11.15, "cat-hiss", "Bayu sniffs and pulls a face", 0.2);
  add(12.1, "tick-soft", "Bayu points", 0.24);
  add(14.55, "click-soft", "Sarmin says nothing", 0.2);
  add(15.25, "pop-wood", "the dipper out of the bucket", 0.28);
  add(15.62, "glass-ting", "pill: 1 gayung", 0.28);
  add(15.95, "spray-can", "the second pour", 0.22);
  // ---- the smell to the lane, the laugh, the second quote ----
  add(17.3, "whoosh", "the sour smell drifts out", 0.16);
  add(18.6, "boing", "the passer-by recoils", 0.22);
  add(20.3, "clap-hands", "Bayu ngakak", 0.3);
  add(21.0, "tick", "Bayu points at the pot", 0.22);
  // ---- the clue: the clouds bloom, the whey turns yellow ----
  add(24.95, "pop-soft", "a white cloud blooms", 0.28);
  add(25.5, "pop", "another cloud", 0.22);
  add(26.2, "pop-soft", "the clouds float", 0.24);
  add(27.2, "glass-ting", "air kuning bening", 0.22);
  // ---- four o'clock: the pickup and its horn; Bayu's pot is still milk ----
  add(28.15, "glass-ting", "pill: jam 4", 0.3);
  add(28.6, "zoom-whoosh", "the pickup comes up the lane", 0.26);
  add(30.15, "train-whistle", "klakson", 0.34);
  add(31.2, "tock", "Bayu's pot from above", 0.2);
  add(32.3, "slide-whistle-down", "masih susu cair", 0.28);
  add(33.0, "cutlery-clatter", "the paddle rattles in the pot", 0.22);
  add(33.6, "glass-ting", "pill: 0 gumpalan", 0.28);
  add(34.5, "cutlery-clatter", "he stirs harder", 0.2);
  // ---- the turn (B71 a: silence from 35.32 s), the curd lifted, the cut-away ----
  add(35.83, "steel-drum", "the turn: rahasianya, the dipper of curd", 0.85);
  add(36.75, "zoom-whoosh", "into the milk (the cut-away)", 0.26);
  add(37.95, "laser-zap", "saling tolak: the push arrows", 0.2);
  add(40.5, "pop-wood", "the sour drop falls in", 0.28);
  add(41.4, "tick", "the plus dots arrive", 0.22);
  add(42.65, "tick-soft", "tolakan redam", 0.24);
  add(44.2, "scribble-pen", "the beads slide together", 0.2);
  add(45.85, "thump", "saling nempel", 0.3);
  add(46.5, "pop-wood", "jadi tahu: the tofu block", 0.32);
  // ---- three hundred pieces into the pickup; the bucket; the new morning ----
  add(47.75, "glass-ting", "pill: 300 potong", 0.3);
  add(48.5, "door-knock", "a tray goes in the bed", 0.26);
  add(49.5, "door-knock", "another tray", 0.24);
  add(50.3, "click-soft", "the bucket of whey", 0.22);
  add(51.6, "clap-hands", "kuncinya", 0.2);
  add(52.5, "door-creak", "besok subuhnya: the workshop opens", 0.22);
  add(54.35, "spray-can", "Bayu pours sour whey this time", 0.2);
  add(54.9, "pop-soft", "the first wisp of curd, again", 0.2);
  return ev.sort((a, b) => a.t - b.t);
}
