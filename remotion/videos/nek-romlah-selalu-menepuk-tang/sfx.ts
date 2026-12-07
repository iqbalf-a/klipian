/* The sound of "Nek Romlah menepuk tangan" (66.36 s), written by hand against the scenes (B13): the taps on the hand, the knuckles rubbing, the rocking chair,
   the kite string, the gust of dust, the snore, the itch, the cells bursting in the lens, the vessels swelling, the germs, the water from the clay jar, the
   cold cloth, the brother's "Plak!", the laugh.
   Names only from the locked catalog (src/catalog.ts) and none that the 10 most recent videos use (B60); no name on more than a quarter of the events (B15).
   B71 a: nothing in the 0.5 s before the turn (the lens opens at 41.74 s), then the strongest sound of the video (gong-soft, 0.9) lands on it.
   Imported from plain .ts modules only (B26). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { S, SLAPS, W } from "./plan.ts";

export const music = { track: "bed-sunny", level: 0.7 } as const;

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, vol: number, why: string) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  const whip = (t: number, why: string) => add(t, "wind-gust", 0.36, why);
  const top = (t: number, why: string) => add(t, "chime", 0.24, why);
  const rub = (t: number, why: string) => add(t, "ratchet", 0.32, why);
  const step = (ts: number[], why: string) => ts.forEach((t) => add(t, "brick-click-lo", 0.22, why));

  // hook: Bima's hand already rising on frame 0, her hand taps it away, he rubs, she taps again
  add(0.03, "switch", 0.3, "his hand is already rising to his eye as the claim lands on frame 0");
  add(0.9, "brick-clack-hi", 0.6, "menepuk: her palm taps the back of his hand");
  add(1.35, "error-buzz", 0.22, "he pouts");
  rub(W.mengucek, "mengucek: his knuckles rub the eye");
  add(2.95, "brick-clack-hi", 0.5, "the second tap as the hook ends");
  whip(3.0, "the batik opens onto the veranda");
  // tantang: Bima pouts and protests face to face
  top(S.tantang + 0.1, "top text: CUCUNYA");
  add(W.cemberut, "error-buzz", 0.3, "cemberut: Bima pouts");
  add(W.cuma, "countdown-beep", 0.28, "Cuma gatal: he protests to her face");
  add(8.5, "ratchet", 0.2, "the rocking chair creaks as she shakes her head");
  // aturan: the hand rises, plak!, twice more, faster
  top(S.aturan, "top text: TIAP KALI");
  add(W.naik, "switch", 0.25, "naik: his hand creeps up to his eye");
  add(SLAPS[0], "brick-clack-hi", 0.65, "plak!: her hand is there first");
  add(SLAPS[0] + 0.02, "mug-clink", 0.22, "the tap rings");
  add(SLAPS[1], "brick-clack-hi", 0.45, "the second, quicker tap");
  add(SLAPS[2], "brick-clack-hi", 0.45, "the third, quicker still");
  add(14.4, "balloon-pop", 0.2, "Nek Romlah smiles");
  whip(15.47, "whip to the field");
  // coba: the kite all day, the gust of dust, home to the sleeping grandmother
  top(S.coba + 0.05, "top text: MINGGU");
  add(W.main, "switch", 0.35, "main: he tugs the kite string");
  add(W.seharian, "quindar-tone", 0.3, "seharian: the sun crosses the sky");
  add(17.9, "switch", 0.25, "another tug");
  add(W.berdebu, "wind-gust", 0.45, "berdebu: the gust throws dust in his face");
  rub(18.8, "he rubs one eye");
  whip(19.23, "whip back to the veranda");
  step([19.7, 20.1, 20.5], "Bima walks in, dusty");
  add(W.tidur, "slurp", 0.4, "tidur siang: she snores in the rocking chair");
  add(21.6, "ratchet", 0.18, "the chair creaks");
  // kucek: the rubbing, redder each time, the snore behind
  top(S.kucek + 0.05, "top text: PULANG MAIN");
  add(W.gatal2, "bee-buzz", 0.3, "gatal: the itch");
  rub(W.kucek, "kucek: both fists on his eyes");
  rub(25.3, "rubbing hard");
  add(26.0, "slurp", 0.35, "she sleeps on");
  rub(W.dikucek, "dikucek");
  add(W.gatal3, "bee-buzz", 0.35, "makin gatal");
  rub(29.0, "rubbing more");
  rub(W.kucek2, "kucek lagi");
  add(31.0, "slurp", 0.3, "she sleeps on");
  // merah: she wakes, his eyes are red, swollen and wet, her question; then the silence before the turn
  add(W.bangun, "mug-clink", 0.35, "bangun: she wakes with a start");
  add(33.2, "ratchet", 0.25, "the chair stops");
  top(34.95, "top text: SAAT NENEK BANGUN");
  add(W.merah, "error-buzz", 0.4, "merah: the red, swollen eyes close up");
  add(W.berair, "stream-trickle", 0.35, "berair: a tear runs");
  add(W.lho, "countdown-beep", 0.3, "Lho: she leans in to ask");
  // fakta: the lens (the turn), the fingertip rubs, cells burst histamine, the nerves itch, the vessels redden, the dirty finger drops germs
  add(S.fakta + 0.02, "gong-soft", 0.9, "the lens opens on his eye: the turn");
  rub(W.mengucek2, "mengucek: the giant fingertip rubs the lining");
  add(W.sel, "chime-bright", 0.28, "tag: sel");
  add(W.melepas, "pickup-8bit", 0.35, "melepas: the first cell bursts");
  add(44.78, "jump-8bit", 0.3, "the next cells burst");
  add(W.histamin + 0.06, "chime-bright", 0.28, "tag: histamin");
  add(W.gatal4, "bee-buzz", 0.4, "gatal: the nerves fire");
  add(W.merah2, "power-up", 0.35, "merah: the vessels widen and redden");
  top(49.95, "top text: TERNYATA");
  rub(W.dikucek2, "dikucek again");
  add(48.7, "pickup-8bit", 0.3, "more cells burst");
  add(48.95, "jump-8bit", 0.3, "and more");
  add(49.2, "pickup-8bit", 0.3, "and more");
  add(W.banyak, "power-up", 0.3, "banyak: more histamine");
  add(W.kotor, "robot-chirp", 0.25, "kotor: dirt on the fingertip");
  add(W.membawa, "stream-trickle", 0.3, "membawa: the germs drop onto the lining");
  add(W.kuman + 0.05, "chime-bright", 0.28, "tag: kuman");
  add(53.4, "robot-chirp", 0.22, "the germs wriggle");
  // besok: the wet cloth wipe, the clay jar, the cold cloth; the next day the brother and Bima's "Plak!"
  whip(S.besok, "the wet cloth wipes out of the lens");
  step([55.15, 55.5], "Bima walks to the jar");
  add(W.menyuruh, "countdown-beep", 0.25, "menyuruh: she points at the jar");
  add(55.55, "stream-trickle", 0.25, "the spout runs");
  add(W.cuci, "stream-trickle", 0.3, "cuci tangan: hands under the stream");
  add(56.35, "stream-trickle", 0.25, "splashing");
  step([56.95, 57.2], "she steps to him");
  add(W.kain, "stream-trickle", 0.28, "kain basah: the cloth drips");
  add(W.dingin, "quindar-tone", 0.4, "dingin: the cold rises off the cloth");
  add(W.matanya2 + 0.1, "error-buzz", 0.22, "he relaxes");
  whip(59.73, "whip to the veranda, the next day");
  add(W.besoknya + 0.05, "chime-bright", 0.25, "the next day");
  rub(W.mengucek3, "the brother rubs his eye");
  add(W.plak2, "brick-clack-hi", 0.65, "Plak!: Bima's hand is there first");
  add(W.plak2 + 0.02, "mug-clink", 0.25, "the tap rings");
  add(63.0, "error-buzz", 0.22, "the brother pouts");
  top(63.6, "top text: BESOKNYA");
  add(W.kali + 0.06, "balloon-pop", 0.3, "Nek Romlah laughs");
  add(W.tangan4, "switch", 0.3, "tangan Bima");
  add(W.cepat2, "balloon-pop", 0.25, "lebih cepat: the laugh");
  // outro: back to the hook (the loop)
  whip(65.7, "the batik comes back");
  add(66.1, "switch", 0.25, "his hand rising again");
  return ev;
}
