/* The sound of "Kartu tolmu nggak punya baterai, listriknya dikirim gerbang tol": about one event a second, each on the frame of its picture (plan.ts,
   the voice's own word times). B60: every name is one that none of the 10 most recent videos uses. B71 a: no event in the 0.5 s before the turn (the
   "nyala" beat: the card comes down into the field), and the first sound after it is the strongest of the video. B12: nothing in the outro. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { makePlan } from "./plan.ts";

export const music = { track: "bed-boot", level: 0.8 } as const;

export function sfx(story: StoryT): SfxEvent[] {
  const P = makePlan(story), m = P.m, ev: SfxEvent[] = [];
  const turn = m.nyala;
  const add = (t: number, name: SfxName, why: string, vol = 0.6) => {
    const tt = Math.round(Math.max(0, t) * FPS) / FPS;
    if (tt > turn - 0.5 && tt < turn) return;                         // the silence before the turn
    if (tt >= m.outro) return;                                        // the outro is silent (B12)
    ev.push({ t: tt, name, vol, why });
  };
  // the hook: the text lands on the hovering card, the waves rise, the pull-back onto the reader, the chip's glimpse
  add(0.1, "sonar-ping", "the hook text lands on the card", 0.45);
  add(m.baterai, "glass-ting", "tanpa baterai", 0.3);
  add(m.listriknya, "radar-blip", "the waves rise from the reader", 0.35);
  add(m.gerbangH, "swish-soft", "the pull-back onto the reader", 0.35);
  add(m.udara, "magic-twinkle", "the chip glimmers", 0.35);
  // isi: whip to the plaza, the year, the lanes, a tap, an arm; whip to the dashboard, the layers apart, the chip, the turns traced
  add(P.toGate - 0.15, "swish-down", "the whip to the toll plaza", 0.4);
  add(m.oktober, "stamp", "Okt 2017: 100% nontunai", 0.4);
  add(m.oktober + 1.2, "hum", "the queue moves up", 0.25);
  add(m.uang, "glockenspiel", "the viewer's card taps the reader", 0.3);
  add(m.elektronik + 0.4, "gate-squeak", "an arm opens in the next lane", 0.25);
  add(P.toCard - 0.15, "swish-down", "the whip to the dashboard", 0.4);
  add(m.dalam + 0.05, "page-flip", "the card's layers come apart", 0.4);
  add(m.chipI, "pencil-tap", "the chip", 0.35);
  add(m.kawat, "zipper-pull", "the tracer runs along the turns", 0.3);
  add(m.tepinya, "triangle-ding", "round its edge", 0.3);
  // mati: the saldo card, the layers together, into the wallet, the chip dead, the question
  add(m.saldomu, "cash-register", "the saldo card", 0.3);
  add(m.tersimpan + 0.2, "xylophone-g", "kept in the chip's cells", 0.25);
  add(m.tapi, "cloth-rustle", "the layers come together", 0.3);
  add(m.dompet, "swipe", "the card slides into the wallet", 0.35);
  add(m.chipnyaM + 0.2, "note-run-down", "the chip is dead", 0.3);
  add(m.lalu, "huh", "the question", 0.3);
  // medan: whip to the reader, the lid, the coil, the field, its flips, the count
  add(P.toReader - 0.15, "swish-down", "the whip to the reader", 0.4);
  add(m.kumparan - 0.4, "bamboo-clack", "the lid opens on the coil", 0.3);
  add(m.memancarkan, "hum", "the field rises", 0.35);
  add(m.bolak, "slide-whistle-up", "it flips", 0.3);
  add(m.tiga, "toy-piano", "the count starts", 0.25);
  add(m.juta, "xylophone-g", "juta", 0.25);
  add(m.detik, "rimshot", "per detik", 0.3);
  // nyala (the turn): the card comes down (the strongest sound), the ruler, 10 cm, in, the field through the turns, the current, the chip lights
  add(turn + 0.03, "bedug-boom", "the card comes down into the field (the turn, the strongest sound)", 1.0);
  add(m.paling, "pencil-tap", "the ruler", 0.3);
  add(m.sepuluh, "triangle-ding", "10 cm", 0.35);
  add(m.jarak, "swish-soft", "the card in to the hover height", 0.3);
  add(m.menembus, "sonar-ping", "the field threads the card's turns", 0.35);
  add(m.membangkitkan, "pan-sizzle", "the current runs round the turns", 0.3);
  add(m.chipnya, "magic-twinkle", "Chipnya hidup!", 0.5);
  add(m.hidup + 0.2, "glass-ting", "the chip lit", 0.3);
  // hasil: the saldo cut and written, whip to the plaza, the arm, the car leaves, the card away; whip into the hook framing
  add(m.saldo, "pencil-tap", "the saldo card again", 0.3);
  add(m.dipotong, "scissors-snip", "dipotong", 0.35);
  add(m.ditulis, "scribble-pen", "ditulis ulang", 0.35);
  add(m.ditulis + 0.65, "glockenspiel", "written: the green light", 0.3);
  add(P.toGate2 - 0.15, "swish-down", "the whip to the plaza", 0.4);
  add(m.terbuka, "gate-squeak", "the arm opens", 0.4);
  add(m.terbuka + 0.5, "hum", "the car pulls away", 0.3);
  add(m.menjauh, "swipe", "the card is drawn back in", 0.25);
  add(P.toHook - 0.15, "swish-down", "the whip back to the card over the reader", 0.4);
  add(m.kembali + 0.3, "note-run-down", "the chip dead again", 0.3);
  add(m.tanpa, "radar-blip", "tanpa baterai", 0.25);
  return ev.sort((a, b) => a.t - b.t);
}
