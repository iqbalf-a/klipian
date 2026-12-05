/* The sound of "Pak RT melarang warga bawa HP ke WC masjid" (68 s), written by hand against the scenes (B13): a sound on every whip and the wipe, every step, the door,
   the bubbles, the phone's video, the drip, the clock, the pen, the pills, the stopwatch, the wince, the study card and its bars, the lens, the rack and the tape.
   Names only from the locked catalog (src/catalog.ts) and none that the 10 most recent videos use (B60). B71 a: nothing starts in the 0.5 s before the turn (the beat
   "wasir" begins at 52.68 s: the 46 % and the lens), then the strongest sound of the video lands on it; the panel wipe that hides the cut sounds with it. Imported from plain .ts modules only (B26). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { makePlan } from "./plan.ts";

export const music = { track: "bed-bounce", level: 0.7 } as const;

export function sfx(story: StoryT): SfxEvent[] {
  const { m } = makePlan(story);
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, vol: number, why: string) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  const whip = (t: number) => add(t, "puff", 0.4, "a whip to the next place");
  const steps = (a: number, b: number, why: string) => { for (let t = a; t < b; t += 0.55) add(t, "footstep", 0.22, why); };
  const pill = (t: number, why: string) => add(t, "cork-pop", 0.45, why);

  // hook: the door with the sign, the claim on frame 0
  add(0.03, "snare-hit", 0.5, "the claim lands on frame 0");
  add(1.0, "paper-tear", 0.3, "the sign's tape on the door");
  add(2.5, "castanets", 0.3, "the crossed-out phone on the sign");
  add(3.2, "gate-squeak", 0.2, "the PVC door's hinge as the camera pulls back");
  add(4.0, "drip", 0.25, "the wudhu tap drips in the corridor");
  // sting and protes: Fikri walks in, protests, goes in with the phone
  add(m.sting + 0.05, "sparkle", 0.35, "Intip yuk");
  steps(m.fikriIn, m.protesW + 0.4, "Fikri walks to the door");
  add(m.protesW, "huh", 0.35, "he protests");
  add(m.cuma, "toaster-pop", 0.3, "he turns to Pak Sarmin");
  add(m.hpnya, "modem-chirp", 0.3, "the phone goes up");
  add(m.masuk - 0.45, "gate-squeak", 0.35, "the door swings in");
  add(m.masuk + 0.6, "kick-soft", 0.45, "the door shuts behind him");
  add(m.masuk + 0.9, "rattle", 0.25, "the lock slides: TERISI");
  // kira: the jamaah wonder
  steps(m.kira, m.kira + 1.6, "two jamaah walk up");
  add(m.adab, "toaster-pop", 0.35, "the bubble: adab?");
  add(m.cemplung, "toaster-pop", 0.35, "the bubble: the phone falls");
  add(m.cemplung + 0.45, "plop", 0.5, "into the kloset");
  add(m.senyum, "marimba", 0.3, "Pak Sarmin only smiles");
  // antre: the queue after Isya, then behind the door
  add(m.antre + 0.1, "owl-hoot", 0.18, "night after Isya");
  steps(m.antrean, m.antrean + 2.0, "the queue forms");
  add(m.antrean + 2.4, "drip", 0.25, "the tap drips");
  whip(m.dari - 0.1);
  add(m.dari + 0.6, "rattle", 0.3, "the stopwatch comes up");
  add(m.video - 0.2, "coin-8bit", 0.3, "a video on his phone");
  add(m.video + 0.3, "modem-chirp", 0.25, "another video");
  add(m.video + 0.75, "coin-8bit", 0.25, "and another");
  add(m.sunyi, "powerdown-8bit", 0.3, "the sound stops: sunyi");
  add(m.sunyi + 0.8, "drip", 0.3, "only the tap");
  add(m.sunyi + 1.6, "drip", 0.25, "only the tap again");
  // catat: the clock, the pen, the fifteen minutes, the door
  whip(m.catat);
  add(m.tulis, "marker-squeak", 0.4, "Pak Sarmin writes the time");
  add(m.tulis + 0.8, "marker-squeak", 0.3, "and the next line");
  add(m.masuk2, "maracas", 0.3, "the minute hand starts to sweep");
  add(m.keluar - 0.2, "gate-squeak", 0.35, "the door opens");
  add(m.keluar + 0.4, "footstep", 0.25, "Fikri steps out");
  pill(m.lima, "the pill: 15 menit");
  add(m.menit + 0.2, "microwave-ding", 0.35, "a quarter turn of the clock");
  add(m.menit + 1.0, "kick-soft", 0.3, "the door shuts");
  // meringis: the hall
  whip(m.meringis);
  add(m.miring, "squeak", 0.25, "he sits down crooked on the cushion");
  add(m.ringis, "squeak", 0.4, "the wince");
  add(m.ringis + 0.2, "snare-hit", 0.25, "the pain marks");
  add(m.nggak, "huh", 0.25, "nggak apa-apa, pak");
  add(m.fakta, "marimba", 0.35, "Pak Sarmin holds out the study");
  add(m.sodor + 0.1, "drawer-slide", 0.3, "the phone slides across");
  add(m.riset, "drawer-slide", 0.35, "the study card comes up");
  add(m.pemain, "castanets", 0.25, "the card's first line");
  add(m.lebih, "marimba", 0.4, "the bars grow");
  add(m.lebih + 0.5, "gulp", 0.35, "Fikri swallows");
  pill(m.lima5, "the pill: lebih dari 5 menit");
  // wasir: the wipe, the 46 %, the lens
  // B71 a: silence from 52.18 to 52.68 s, then the turn
  add(m.wasir + 0.04, "gong-wobble", 0.75, "the turn: the wipe lands on the stall, risiko wasir");
  add(m.wasir + 0.3, "rattle", 0.25, "the stall again");
  pill(m.empat, "the pill: risiko wasir +46 %");
  add(m.empat + 0.6, "cymbal-crash", 0.25, "46 percent");
  add(m.duduk, "rattle", 0.3, "the stopwatch comes back");
  add(m.duduk + 0.9, "tin-roll", 0.25, "it runs past five minutes");
  add(m.tekan - 0.3, "bath-bubbles", 0.35, "the lens grows from the seat");
  add(m.tekan + 0.1, "sizzle", 0.25, "the seat presses down");
  add(m.pembuluh, "hum", 0.3, "the vessels swell");
  add(m.pembuluh + 1.0, "squeak", 0.3, "Fikri winces on the seat");
  add(m.rak - 0.6, "bath-bubbles", 0.25, "the lens closes");
  // rak: the corridor, the phones in the rack, the second sign
  whip(m.rak);
  add(m.rakW, "castanets", 0.35, "a phone into the rack");
  add(m.rakW + 0.65, "castanets", 0.3, "another phone");
  add(m.rakW + 1.3, "castanets", 0.3, "another phone");
  add(m.tempel, "paper-tear", 0.45, "the tape of the second sign");
  add(m.tempel + 0.2, "kick-soft", 0.35, "the sign is slapped on the wall");
  add(m.tulisan + 0.2, "sparkle", 0.3, "TITIP HP DI SINI");
  add(m.outro + 0.05, "gate-squeak", 0.2, "back to the door");
  return ev.filter((e) => e.t < m.wasir - 0.5 || e.t >= m.wasir - 0.001);
}
