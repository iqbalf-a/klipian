/* The sound of "Bayi digundul biar rambutnya tebal?" (31.96 s), written by hand against the scenes (B13): the razor on the baby's head and the
   falling fuzz, the fingertip on the stubs, the cut hair tumbling, the bulbs glowing and the razor on the skin, the men popping onto the seat and
   shaving, the week sheet flipping, the three cards and their "=", the shin growing back, the stamp, the photos, the rattle, the bald head and the
   hair growing back. Names only from the locked catalog (src/catalog.ts) and none that the 10 most recent videos use (B60), and none of the stock UI
   sounds; no name on more than a quarter of the events (B15).
   B71 a: nothing in the 0.5 s before the turn ("Jadi", 23.26 s), then the strongest sound of the video (bedug-boom, 0.9) lands on it.
   Imported from plain .ts modules only (B26). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { S, W, WHIPS } from "./plan.ts";

export const music = { track: "bed-sunny", level: 0.7 } as const;

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, vol: number, why: string) => ev.push({ t: Math.ceil(Math.max(0, t) * FPS - 1e-6) / FPS, name, vol, why });
  const top = (t: number, why: string) => add(t, "pencil-tap", 0.22, why);
  const tag = (t: number, why: string) => add(t, "xylophone-g", 0.3, why);

  // hook: the razor glides over the baby's head, the fuzz falls, the head gleams
  add(0, "cloth-rustle", 0.22, "frame 0: the baby in his romper, the razor ready");
  add(W.digundul, "zipper-pull", 0.3, "digundul: the razor starts over his head");
  add(1.2, "broom-sweep", 0.22, "the fuzz falls behind the razor");
  add(W.benar, "magic-twinkle", 0.3, "Benar: the bald head gleams");
  add(W.begitu, "hiccup", 0.25, "begitu: he tips his head with an o");
  add(3.6, "swish-down", 0.25, "the hook fades into the giant hair");
  WHIPS.forEach((t) => add(t, "scooter-pass", 0.3, "whip to the next place"));
  // kasar: the fingertip rubs the stubs, the tip, the razor cuts, the top tumbles
  top(S.kasar + 0.05, "top text: KENAPA TERASA KASAR");
  add(W.terasa - 0.2, "sticker-peel", 0.25, "terasa: the fingertip comes down on the stubs");
  add(W.kasar, "scribble-pen", 0.3, "kasar: the fingertip rubs the rough stubs");
  tag(W.runcing - 0.05, "label: runcing");
  add(W.dicukur + 0.25, "scissors-snip", 0.4, "dicukur: the razor cuts the hair");
  add(W.dicukur + 0.4, "slide-whistle-up", 0.18, "the cut top tumbles away");
  tag(W.tumpul - 0.05, "label: tumpul");
  // akar: the roots, the bulbs glow, the razor on the surface, the gap
  top(S.akar + 0.05, "top text: DI BAWAH KULIT");
  add(W.tumbuh, "bath-bubbles", 0.25, "tumbuh: the hairs climb from the bulbs");
  tag(W.akarnya - 0.05, "label: akar");
  tag(W.kulit - 0.05, "label: kulit");
  add(W.cukur + 0.1, "paper-tear", 0.3, "Pisau cukur: the razor cuts along the surface");
  add(W.menyentuh, "sonar-ping", 0.3, "menyentuhnya: the yellow gap line drops to the roots");
  // uji: the researcher, the men pop on, they shave, the sheet flips, the cards
  top(S.uji + 0.05, "top text: DIUJI");
  add(W.menyuruh, "sniff", 0.22, "menyuruh: the researcher lifts his magnifier");
  [0, 1, 2, 3, 4].forEach((i) => add(W.lima + i * 0.09, i % 2 ? "bongo-lo" : "bongo-hi", 0.28, `lima pria: man ${i + 1} pops onto the seat`));
  add(W.mencukur, "zipper-pull", 0.28, "mencukur: the five razors run down the shins");
  add(W.minggu - 0.25, "page-flip", 0.3, "tiap minggu: the week sheet flips");
  add(W.lebar, "toy-piano", 0.3, "Lebar: the first card rises");
  add(W.kasar2, "toy-piano", 0.3, "kasar: the second card rises");
  add(W.cepat, "toy-piano", 0.3, "cepat: the third card rises");
  add(W.tetap, "triangle-ding", 0.35, "tetap sama: the three = turn yellow");
  // hasil: silence 22.76 to 23.26, then the loudest sound as the shaved shin grows back level; the stamp
  add(S.hasil, "bedug-boom", 0.9, "the turn: the camera dives to the shaved shin");
  add(23.95, "slide-whistle-up", 0.3, "the shaved hairs grow back");
  add(24.85, "glockenspiel", 0.3, "the hairs stand level with the other shin");
  add(W.tidak2 - 0.03, "stamp", 0.5, "tidak: the MITOS stamp lands");
  // bawaan: the living room, the rattle, the photos, the arrows, the bald head, the hair back
  top(S.bawaan + 0.05, "top text: YANG SEBENARNYA");
  add(S.bawaan + 0.4, "castanets", 0.22, "the baby shakes his rattle");
  add(W.bawaan - 0.05, "ukulele-strum", 0.3, "bawaan: the dotted arrows run from the photos");
  add(W.orang, "photo-flash", 0.25, "orang tuanya: the photo frames light up");
  add(W.gundul + 0.2, "broom-sweep", 0.25, "Gundul: his hair goes, the bits fall");
  add(W.hasilnya, "magic-twinkle", 0.28, "hasilnya: his hair grows back as thick");
  add(W.sama2, "clap-hands", 0.25, "sama: the baby laughs");
  add(S.outro + 0.05, "cloth-rustle", 0.2, "the baby and the razor come back for the loop");
  return ev.sort((a, b) => a.t - b.t);
}
