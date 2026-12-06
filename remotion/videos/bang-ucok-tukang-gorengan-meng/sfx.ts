/* The sound of "Bang Ucok tukang gorengan" (59.28 s), written by hand against the scenes (B13): a sound on every whip and the wipe, every pill and tag, the sizzle of
   each piece going in, the bottle cap, the nights passing, the thick drip, the foam, the smoke, the queue, the cuts in the lens, the four cards, the chalk strokes.
   Names only from the locked catalog (src/catalog.ts) and none that the 10 most recent videos use (B60); the stock UI sounds are not used; no name on more than a
   quarter of the events (B15). B71 a: nothing in the 0.5 s before the turn (the lens opens at 37.44 s), then the strongest sound of the video (sonar-ping, 0.9)
   lands on it. Imported from plain .ts modules only (B26). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { S, W } from "./plan.ts";

export const music = { track: "bed-waltz", level: 0.7 } as const;

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, vol: number, why: string) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  const whip = (t: number, why: string) => add(t, "shutter-roll", 0.35, why);
  const tag = (t: number, why: string) => add(t, "mouse-click", 0.3, why);
  const sizzle = (t: number, why: string) => add(t, "static-burst", 0.3, why);

  // hook: Ucok's wajan of clear oil, the claim on frame 0
  add(0.03, "static-burst", 0.5, "the oil sizzles as the claim lands on frame 0");
  add(1.1, "pizzicato", 0.3, "a piece of tahu bobs up in the clear oil");
  add(W.tiga, "glockenspiel", 0.4, "tiga: the 3 of the claim");
  add(3.15, "fan-whirr", 0.2, "the oil texture opens onto Ucok's cart");
  // sting: the camera pushes in on Ucok stirring
  add(3.9, "bike-bell", 0.2, "a bicycle rings in the street");
  // tantang: Jefri across the road
  whip(4.62, "whip to Jefri's cart");
  add(5.4, "meow", 0.15, "the cat on the far pavement");
  tag(W.seberang, "tag: Gerobak Ucok across the road");
  add(W.tertawa, "toy-piano", 0.35, "Jefri bursts out laughing");
  add(7.7, "camera-shutter", 0.22, "the camera pushes in on Jefri");
  add(W.masih, "sticker-peel", 0.3, "the speech bubble pops up");
  add(W.dibuang, "finger-snap", 0.3, "he points across at Ucok's cart");
  // hemat: the oil is only topped up
  add(10.6, "camera-shutter", 0.2, "the camera drops to Jefri's wajan");
  tag(W.wajanJ, "tag: minyak lama");
  sizzle(W.tidak, "the old oil sizzles on");
  add(12.6, "lock-click", 0.3, "the bottle cap clicks open");
  add(W.ditambah + 0.2, "music-box", 0.25, "a thin stream of oil runs in");
  add(13.95, "lock-click", 0.22, "the cap goes back on");
  add(W.pagi, "glockenspiel", 0.4, "pill: tiap pagi");
  // ramai: piece after piece
  add(W.tahu, "pizzicato", 0.4, "the tahu drops into the oil");
  sizzle(W.tahu + 0.3, "it sizzles");
  add(W.pisang, "pizzicato", 0.38, "the pisang drops in");
  add(W.bakwan, "pizzicato", 0.4, "the bakwan drops in");
  sizzle(W.bakwan + 0.3, "it sizzles");
  add(W.ratusan, "glockenspiel", 0.45, "pill: ratusan potong");
  add(W.masuk, "keyboard-clack", 0.3, "the stream of pieces rattles in");
  add(18.6, "coin", 0.3, "a pupil walks up with his money");
  add(W.sama, "keyboard-clack", 0.25, "more pieces pour in");
  add(20.2, "paper-crumple", 0.22, "the glass case fills up");
  whip(20.85, "whip to the cut of the wajan");
  // tanda: the days of the wajan
  add(W.ketiga, "sticker-peel", 0.35, "a night passes: day 3");
  add(W.ketiga + 0.05, "glockenspiel", 0.35, "pill: Hari ke-3");
  add(W.menggelap, "heartbeat", 0.3, "the oil darkens");
  add(W.kelima, "sticker-peel", 0.35, "a night passes: day 5");
  add(W.kelima + 0.05, "toy-piano", 0.35, "pill: Hari ke-5");
  add(24.4, "eraser-rub", 0.3, "the sutil drags through thick oil");
  add(25.0, "sticker-peel", 0.28, "the thick drip stretches off the sutil");
  add(W.tahu2 + 0.32, "pizzicato", 0.4, "the tahu drops in");
  add(W.tahu2 + 0.36, "static-burst", 0.4, "splash and sizzle");
  add(W.busa, "fan-whirr", 0.3, "the foam starts to climb");
  tag(W.bibir, "tag: bibir wajan");
  whip(28.1, "whip back to Jefri's cart");
  // asap: Saturday dusk, the queue, the smoke, the queue leaves
  add(28.6, "bike-bell", 0.2, "Saturday dusk: a bicycle rings");
  add(W.antrean, "coin-drop", 0.3, "a coin drops on the counter: the queue");
  add(W.panjang, "coin", 0.25, "another buyer pays");
  add(31.4, "dog-bark", 0.12, "a dog barks down the street");
  add(32.0, "camera-shutter", 0.2, "the camera leans in");
  add(W.tiba, "thunder-rumble", 0.6, "the smoke bursts out of the wajan");
  add(W.tebal, "fan-whirr", 0.35, "the smoke thickens");
  add(W.batuk, "sigh", 0.3, "the pupil splutters in the smoke");
  add(W.batuk + 0.35, "sigh", 0.25, "the next buyer splutters");
  add(35.6, "paper-crumple", 0.3, "the queue turns away");
  add(36.6, "elevator-ding", 0.25, "the buyers reach Ucok's cart");
  // fakta: the lens (0.5 s of silence before it, B71 a)
  add(S.fakta + 0.02, "sonar-ping", 0.9, "the lens opens into the hot oil: the strongest sound");
  add(W.air, "music-box", 0.3, "water drops leave the batter");
  tag(W.air + 0.05, "tag: air");
  tag(W.udara, "tag: udara");
  add(W.memecah, "finger-snap", 0.4, "water snips a chain off the backbone");
  add(W.memecah + 0.3, "finger-snap", 0.35, "water snips a second chain");
  add(W.memecah + 0.6, "finger-snap", 0.35, "water snips a third chain");
  add(W.panas, "fan-whirr", 0.3, "the heat ripples rise");
  add(41.5, "finger-snap", 0.35, "oxygen cuts a chain in the middle");
  add(41.75, "finger-snap", 0.33, "oxygen cuts another chain");
  add(W.menggoreng, "finger-snap", 0.35, "oxygen cuts another chain");
  add(42.35, "finger-snap", 0.33, "oxygen cuts another chain");
  tag(W.pecahan, "tag: pecahan");
  add(W.pecahan + 0.2, "coin-drop", 0.3, "the pieces fall");
  add(W.menumpuk, "paper-crumple", 0.3, "they pile up at the bottom");
  whip(43.9, "the camera drops to the four signs");
  add(W.kental, "toy-piano", 0.35, "card: KENTAL");
  add(W.berbusa, "toy-piano", 0.35, "card: BERBUSA");
  add(W.berbusa + 0.3, "static-burst", 0.2, "the foam hisses");
  add(W.gelap, "toy-piano", 0.35, "card: GELAP");
  add(W.berasap2, "toy-piano", 0.35, "card: BERASAP");
  add(W.suhu, "heartbeat", 0.3, "the smoke point slides down the thermometer");
  add(W.rendah + 0.05, "fan-whirr", 0.3, "it reaches the frying band: smoke rises");
  // senin: the wipe, Jefri's new jeriken, Ucok counts
  add(S.senin - 0.3, "sticker-peel", 0.3, "the awning cloth drops over the frame");
  add(S.senin + 0.2, "alarm-ring", 0.25, "Monday morning");
  add(W.jeriken, "lock-click", 0.3, "the jeriken of new oil swings into view");
  add(W.baru, "glockenspiel", 0.3, "Jefri lifts the new oil");
  add(W.ucok + 0.1, "music-box", 0.3, "Ucok smiles");
  add(W.hitung, "eraser-rub", 0.22, "Ucok takes up the chalk");
  add(W.satu, "elevator-ding", 0.4, "satu: pill 1");
  add(W.satu + 0.03, "eraser-rub", 0.25, "the first chalk stroke");
  add(W.dua, "elevator-ding", 0.42, "dua: pill 2");
  add(W.dua + 0.03, "eraser-rub", 0.25, "the second chalk stroke");
  add(W.tiga2, "elevator-ding", 0.45, "tiga: pill 3");
  add(W.tiga2 + 0.03, "eraser-rub", 0.25, "the third chalk stroke");
  add(S.outro + 0.1, "success-fanfare", 0.3, "the clear wajan and the claim come back (the loop)");
  return ev.sort((a, b) => a.t - b.t);
}
