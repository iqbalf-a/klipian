/* The sound of "Tukang tahu dan air asam", written by hand against the shots (B13): a sound on every cut (swish-soft, whoosh-soft, swoop in turn: B60 b), the pours and
   the tap, the dippers on the buckets, the curd clouds, the smell, the laughs, the pickup and its horn, the trays, the pills, the cut-away. Names only from the locked set
   (src/catalog.ts) and none of the 10 recent videos' (B60): the free pool was 33 names, these use 23 of them. B71 a: no event in the 0.5 s before the turn (the beat
   "rahasia" starts at 36.62 s), then the strongest sound of the video (steel-drum, 0.85) lands on it. Chosen new for this topic (B89). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { T, cutawayAt, shots } from "./cast.ts";

export const music = { track: "bed-campfire", level: 0.8 } as const;

// the shot cuts of cast.ts (shots[1..].from); the turn at 36.62 s and the cut-away's entry at 37.52 s have their own sounds
const CUTS = shots.slice(1).map((s) => s.from).filter((t) => Math.abs(t - T.rahasia) > 0.05 && Math.abs(t - cutawayAt[0]) > 0.05);   // B111: every time from the voice (cast.ts), none written as a number
const CUT_NAMES: SfxName[] = ["swish-soft", "whoosh-soft", "swoop"];

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  CUTS.forEach((t, i) => add(t, CUT_NAMES[i % CUT_NAMES.length], "a cut to the next shot", 0.24));
  // ---- the hook: the sour whey poured into the milk ----
  add(T.menuang - 0.45, "spray-can", "the whey pours into the milk", 0.22);
  add(T.susu - 0.24, "pop-soft", "a first white wisp of curd", 0.26);
  // ---- Bayu, the tap, the bet ----
  add(T.bayu + 0.25, "door-creak", "Bayu turns the tap", 0.22);
  add(T.pegawai - 0.06, "spray-can", "tap water into his dipper", 0.2);
  add(T.pakai + 0.18, "tock", "the dipper knocks the pot's rim", 0.28);
  add(T.tiga + 0.01, "glass-ting", "pill: 300 potong", 0.3);
  add(T.tiga + 0.19, "boing", "Bayu hops at the bet", 0.2);
  add(T.pasar + 0.10, "train-whistle", "far off, the market road wakes", 0.1);
  // ---- Bayu holds his nose; the quote; Karyo pours again ----
  add(T.menutup + 0.05, "cat-hiss", "Bayu sniffs and pulls a face", 0.2);
  add(T.q1 + 0.10, "tick-soft", "Bayu points", 0.24);
  add(T.diam + 0.05, "click-soft", "Karyo says nothing", 0.2);
  add(T.menuang2 + 0.01, "pop-wood", "the dipper out of the bucket", 0.28);
  add(T.satu + 0.02, "glass-ting", "pill: 1 gayung", 0.28);
  add(T.gayung + 0.01, "spray-can", "the second pour", 0.22);
  // ---- the smell to the lane, the laugh, the second quote ----
  add(T.dapur + 0.17, "whoosh", "the sour smell drifts out", 0.16);
  add(T.sampai + 0.03, "boing", "the passer-by recoils", 0.22);
  add(T.ngakak - 0.02, "clap-hands", "Bayu ngakak", 0.3);
  add(T.q2 + 0.07, "tick", "Bayu points at the pot", 0.22);
  // ---- the clue: the clouds bloom, the whey turns yellow ----
  add(T.awan - 0.01, "pop-soft", "a white cloud blooms", 0.28);
  add(T.mengambang - 0.55, "pop", "another cloud", 0.22);
  add(T.mengambang - 0.02, "pop-soft", "the clouds float", 0.24);
  add(T.kuning + 0.09, "glass-ting", "air kuning bening", 0.22);
  // ---- four o'clock: the pickup and its horn; Bayu's pot is still milk ----
  add(T.jam + 0.08, "glass-ting", "pill: jam 4", 0.3);
  add(T.empat + 0.11, "zoom-whoosh", "the pickup comes up the lane", 0.26);
  add(T.klakson - 0.01, "train-whistle", "klakson", 0.34);
  add(T.panciB + 0.01, "tock", "Bayu's pot from above", 0.2);
  add(T.masih + 0.06, "slide-whistle-down", "masih susu cair", 0.28);
  add(T.cair + 0.03, "cutlery-clatter", "the paddle rattles in the pot", 0.22);
  add(T.tanpa + 0.02, "glass-ting", "pill: 0 gumpalan", 0.28);
  add(T.gumpalan - 0.23, "cutlery-clatter", "he stirs harder", 0.2);
  // ---- the turn (B71 a: silence from 36.18 s), the curd lifted, the cut-away ----
  add(T.rahasia + 0.01, "steel-drum", "the turn: rahasianya, the dipper of curd", 0.85);
  add(T.protein - 0.09, "zoom-whoosh", "into the milk (the cut-away)", 0.26);
  add(T.tolak - 0.01, "laser-zap", "saling tolak: the push arrows", 0.2);
  add(T.airSisa + 0.55, "pop-wood", "the sour drop falls in", 0.28);
  add(T.asamW + 0.04, "tick", "the plus dots arrive", 0.22);
  add(T.meredam + 0.03, "tick-soft", "tolakan redam", 0.24);
  add(T.proteinnya + 0.03, "scribble-pen", "the beads slide together", 0.2);
  add(T.nempel + 0.01, "thump", "saling nempel", 0.3);
  add(T.jadiTahu - 0.02, "pop-wood", "jadi tahu: the tofu block", 0.32);
  // ---- three hundred pieces into the pickup; the bucket; the new morning ----
  add(T.tiga2 + 0.06, "glass-ting", "pill: 300 potong", 0.3);
  add(T.pak5 - 0.12, "door-knock", "a tray goes in the bed", 0.26);
  add(T.mobil2 + 0.04, "door-knock", "another tray", 0.24);
  add(T.airBasi + 0.04, "click-soft", "the bucket of whey", 0.22);
  add(T.kunci, "clap-hands", "kuncinya", 0.2);
  add(T.besok + 0.16, "door-creak", "besok subuhnya: the workshop opens", 0.22);
  add(T.menuang3 + 0.04, "spray-can", "Bayu pours sour whey this time", 0.2);
  add(T.asam3 + 0.10, "pop-soft", "the first wisp of curd, again", 0.2);
  return ev.sort((a, b) => a.t - b.t);
}
