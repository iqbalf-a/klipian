/* The sound of "Minum air es habis makan bikin gemuk?" (100 s), written by hand against the scenes: a sound on the frame of every headline, bubble, card, board number, sugar cube and the ring
   that jumps to the jar. Names only from the locked catalog (src/catalog.ts).
   B60: the free pool is nearly empty: the 10 most recent videos use 211 of the 216 names, so only wind-gust, error-buzz, brick-click-lo, brick-clack-hi and quindar-tone are free. Every
   name here is one of them (plus the two channel jingles); the whips between the three places (B75) are wind-gust; no name has more than a quarter of the events. ian: the pool needs new catalog sounds (B60 c); this file is rewritten against them.
   B71 a: no event in the 0.5 s before the turn (the "sains" beat starts at 69.0) and the first sound after it (brick-clack-hi, volume 1) is the strongest of the video. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { BOARD, BUBBLES, CARDS, CUBES, MORE_GLASSES, WATER, makePlan } from "./plan.ts";

export const music = { track: "bed-march", level: 0.8 } as const;

export function sfx(story: StoryT): SfxEvent[] {
  const P = makePlan(story), m = P.m, ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.5) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  const S = P.starts;
  const Q = "quindar-tone", CL = "brick-click-lo", CK = "brick-clack-hi", WG = "wind-gust", EB = "error-buzz";

  // hook: the claim lands on frame 0, the ring clacks, the glass flies to the wall
  add(0.05, Q, "the claim lands on frame 0", 0.5);
  add(0.9, CK, "the ban ring clacks on the glass", 0.5);
  add(1.9, CL, "ice tinkles in the glass", 0.4);
  add(3.0, WG, "the glass and the ring fly onto the sign", 0.5);
  add(m.sting, "jingle-sting", "Intip yuk!", 0.7);
  // aturan: the rule of the warung
  add(S[2] + 0.05, Q, "headline of aturan", 0.35);
  add(6.6, WG, "the camera comes in on Bu Sumi", 0.45);
  add(8.0, CL, "the sign board on the wall", 0.4);
  add(9.4, CK, "steam rises from Pak Joko's glass", 0.35);
  add(11.0, CL, "the sugar jar on the table", 0.35);
  add(CARDS.teh.a + 0.02, CK, "the card: sweet hot tea", 0.5);
  add(14.0, Q, "Pak Joko sips", 0.3);
  add(15.5, WG, "the camera pans to the street side", 0.4);
  // ragu: Dimas walks in and doubts
  add(S[3] + 0.05, Q, "headline of ragu", 0.35);
  add(17.2, WG, "Dimas walks in", 0.45);
  add(18.2, CL, "his first step", 0.4);
  add(BUBBLES.dimas.a + 0.02, CK, "Dimas's bubble pops", 0.5);
  add(20.0, EB, "doubt", 0.22);
  add(21.0, CL, "Dimas grins", 0.35);
  add(BUBBLES.sumi.a + 0.02, CK, "Bu Sumi's bubble pops", 0.5);
  add(24.2, CL, "Bu Sumi points", 0.4);
  add(25.5, Q, "the bet is on", 0.3);
  add(26.5, WG, "the camera settles on the board", 0.35);
  // pekan: a month of weigh-ins
  add(S[4] + 0.05, Q, "headline of pekan", 0.35);
  add(BOARD.a + 0.05, CK, "the chalkboard comes on", 0.5);
  add(BOARD.awal + 0.05, CL, "the first weights", 0.4);
  add(CARDS.minggu.a + 0.02, CK, "the month card", 0.5);
  add(BOARD.dots[0] + 0.02, CL, "week one", 0.35);
  add(33.0, Q, "Mbak Tari lifts her glass", 0.3);
  add(BOARD.dots[1] + 0.02, CL, "week two", 0.35);
  add(BOARD.dots[2] + 0.02, CL, "week three", 0.35);
  add(BOARD.dots[3] + 0.02, CL, "week four", 0.4);
  // puncak: the result
  add(S[5] + 0.05, Q, "headline of puncak", 0.35);
  add(42.5, WG, "the camera pushes toward the board", 0.35);
  add(BOARD.m4 + 0.02, CK, "the week-four weights", 0.6);
  add(44.7, EB, "the warung goes quiet", 0.25);
  add(BOARD.plus2 + 0.02, CK, "+2 kg for Pak Joko", 0.6);
  add(BOARD.zero + 0.02, CL, "0 kg for Mbak Tari", 0.4);
  add(CARDS.tari.a + 0.05, CK, "the second card", 0.5);
  add(49.0, Q, "Dimas cheers", 0.3);
  add(51.0, CL, "Bu Sumi stares", 0.35);
  add(54.0, WG, "the camera whips to the tea counter", 0.45);
  // gula: counting the sugar
  add(S[6] + 0.05, Q, "headline of gula", 0.35);
    add(56.2, CL, "the arm with the spoon comes in", 0.4);
  add(CARDS.gula.a + 0.02, CK, "the sugar card", 0.5);
  add(CUBES[0], CL, "cube one", 0.4);
  add(CUBES[1], CL, "cube two", 0.4);
  add(CUBES[2], CL, "cube three", 0.4);
  add(MORE_GLASSES, CK, "three glasses a day", 0.5);
  add(64.6, Q, "the sum sinks in", 0.3);
  add(66.0, EB, "the sugar sinks in", 0.22);
  add(67.3, CL, "the jar on the table", 0.3);
  // sains: the turn; nothing in 68.5 to 69.0
  add(S[7] + 0.05, CK, "the turn: headline of sains, the strongest sound", 1.0);
  add(CARDS.nol.a + 0.02, Q, "the card: zero calories", 0.5);
  add(69.4, WG, "the camera whips into the belly", 0.4);
  add(WATER.pour, CL, "the iced water pours in", 0.4);
  add(WATER.ice[1], CL, "ice drops into the stomach", 0.35);
  add(CARDS.suhu.a + 0.02, CL, "the card: 37 degrees", 0.45);
  add(WATER.snow, CK, "the fat stays soft: the snowflake is banned", 0.45);
  add(78.2, CL, "a drop of tea", 0.35);
  add(79.6, WG, "the camera whips back to the warung", 0.4);
  add(CARDS.kalori.a + 0.02, CK, "the card: too many calories", 0.5);
  add(81.6, WG, "the ban ring lifts off the glass", 0.55);
  add(82.5, CK, "the ring lands on the sugar jar", 0.7);
  add(83.1, Q, "it holds", 0.4);
  // akhir: the next day
  add(S[8] + 0.05, Q, "headline of akhir", 0.35);
  add(85.0, WG, "the camera eases back", 0.4);
  add(86.1, CL, "Bu Sumi cheers", 0.4);
  add(CARDS.akhir.a + 0.02, CK, "the card: one spoon", 0.5);
  add(89.0, CL, "ice goes into the glasses", 0.35);
  add(91.0, Q, "Pak Joko smiles", 0.3);
  add(93.0, CL, "a sip", 0.3);
  add(95.0, WG, "the ring flies back to the glass", 0.5);
  // the loop-back to the plain first frame
  add(96.5, CL, "the warung fades out", 0.35);
  add(97.2, WG, "the ring grows", 0.4);
  add(98.4, CK, "the plain frame returns", 0.4);
  add(m.outro + 0.1, "jingle-outro", "loop-back jingle", 0.8);
  return ev;
}
