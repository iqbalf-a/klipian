/* The story: what the AI fills in (as JSON, never as code) and what klipian validates before anything is rendered.
   Coordinates are in 1080 x 1920 video units. The rules of the channel are enforced here: only components, expressions
   and poses of the catalogue, at most 6 words of screen text, every claim with a source. */
import { z } from "zod";
import { CAPTION_STYLE_NAMES, PLATFORM_NAMES, THEME_NAMES } from "./tokens.ts";
import { STAGE_SHAPES } from "./stageShapes.ts";
import {
  ANCHOR_NAMES, MUSIC_NAMES, ARROW_COLORS, BACKGROUNDS, BEAT_KINDS, CAMERA_KINDS, CUTAWAY_VARIANTS, DIRECTIONS,
  ENTER_KINDS, EXIT_KINDS, LABEL_COLORS, MASCOT_EXPRESSIONS, MODELS, OUTSIDE_VARIANTS, SFX_NAMES, SOCKET_VIEWS, TRANSITION_KINDS,
} from "./catalog.ts";

export const MAX_SCREEN_WORDS = 6;
export const MAX_MASCOT_REACTIONS = 2;                                    // outside the sting and the outro
export const MAX_MASCOT_REACTION_S = 1.5;                                 // how long such a reaction stays
export const MAX_TRANSITIONS = 3;                                        // style bible
export const wordCount = (text: string): number => text.trim().split(/\s+/).filter(Boolean).length;

const screenText = z.string().max(120).refine((t) => wordCount(t) <= MAX_SCREEN_WORDS, {
  message: `screen text is at most ${MAX_SCREEN_WORDS} words`,
});
const num = z.number().finite();
const pos = { x: num.min(-400).max(1480), y: num.min(-400).max(2320) };
const url = z.string().url();

/* Motion (P28-A2): the fixed vocabulary an item may ask for. All optional: an item with none still enters, idles and moves. */
const Enter = z.object({
  kind: z.enum(ENTER_KINDS), dir: z.enum(DIRECTIONS).optional(),
  delay: num.min(0).max(60).optional(),                                  // seconds into the beat; default: 4 frames per item before it
  dur: num.min(0.1).max(3).optional(),
}).strict();
const Exit = z.object({ kind: z.enum(EXIT_KINDS), dir: z.enum(DIRECTIONS).optional(), at: num.min(0).max(60), dur: num.min(0.1).max(3).optional() }).strict();
const at = num.min(0).max(60);                                           // seconds into the beat
const EXPRESSIONS = [...MASCOT_EXPRESSIONS] as [string, ...string[]];
export const Action = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("highlight"), at }).strict(),                                   // a pulse
  z.object({ kind: z.literal("shake"), at, danger: z.literal(true) }).strict(),              // only to say danger
  z.object({ kind: z.literal("look"), at, x: num, y: num, snap: z.boolean().optional() }).strict(),   // snap: already looking from the first frame                        // the mascot's lens looks at a point
  z.object({ kind: z.literal("expr"), at, expr: z.enum(EXPRESSIONS) }).strict(),            // another face
]);
// `sfx` changes the sound of the item's entrance (one name of the closed list), or silences it ("none")
const motion = { enter: Enter.optional(), exit: Exit.optional(), actions: z.array(Action).max(8).optional(), sfx: z.enum([...SFX_NAMES, "none"]).optional() };
const highlight = z.array(z.string().min(1).max(30)).max(6).optional();   // keywords of the text that turn yellow
// a label or an arrow can follow a part of a 3D item of the same beat (it is placed as usual for the resting pose and then moves with that part as the object turns)
const follow = z.object({ item: z.string().min(1).max(24), anchor: z.enum(ANCHOR_NAMES) }).strict().optional();
const itemId = z.string().regex(/^[a-z0-9-]{1,24}$/).optional();

const Mascot = z.object({
  type: z.literal("mascot"), ...pos, ...motion, w: num.min(20).max(1200),
  expr: z.enum(MASCOT_EXPRESSIONS), sparks: z.boolean().optional(), rot: num.min(-45).max(45).optional(),
  pop: z.boolean().optional(),                       // the "pop" entrance (squash, stretch, settle)
  persist: z.boolean().optional(),                   // the same mascot as in the beat before: no entrance, its idles carry on from the video's own clock
  body: z.enum(["yellow", "black"]).optional(),
}).strict();

const Socket = z.object({
  type: z.literal("socket"), ...pos, ...motion, s: num.min(0.1).max(4), id: itemId, model: z.enum(MODELS).optional(),            // s = 1 is the size on the reference sheet
  view: z.enum(SOCKET_VIEWS),
  variant: z.enum([...OUTSIDE_VARIANTS, ...CUTAWAY_VARIANTS]),
  heat: num.min(0).max(1).optional(),                                    // cutaway: the glow at the contact
  dots: z.boolean().optional(),                                          // cutaway: the current's dots
  // outside: a plug in the socket. Its cable goes to (cableX, cableY) in a straight line (the first stories), or follows `route`
  // (points in video units, 2-6 of them: drop to the floor, run along it, leave the frame, or end behind an object)
  plug: z.object({ cableX: num.optional(), cableY: num.optional(), route: z.array(z.tuple([num, num])).min(2).max(6).optional() }).strict()
    .refine((p) => p.route !== undefined || (p.cableX !== undefined && p.cableY !== undefined), { message: "a plug needs a route or cableX and cableY" }).optional(),
  waves: z.boolean().optional(),                                         // outside: heat waves above
  smoke: z.boolean().optional(),                                         // outside: smoke above
}).strict();

const Lens = z.object({
  type: z.literal("lens"), ...pos, ...motion, id: itemId, model: z.enum(MODELS).optional(), r: num.min(30).max(700),             // the centre of the circle and its radius
  variant: z.enum(CUTAWAY_VARIANTS), heat: num.min(0).max(1).optional(),
  reveal: z.object({ from: num.min(0), dur: num.min(0.1) }).strict().optional(),   // seconds into the beat: the circle opens
}).strict();

const Banner = z.object({ type: z.literal("banner"), text: screenText, ...motion, highlight, y: num.optional(), fs: num.min(20).max(160).optional() }).strict();
const Pill = z.object({ type: z.literal("pill"), text: screenText, ...pos, ...motion, highlight, fs: num.min(20).max(200) }).strict();
const Label = z.object({
  type: z.literal("label"), text: screenText, ...pos, ...motion, highlight, follow, fs: num.min(20).max(160),
  color: z.enum(LABEL_COLORS).optional(), align: z.enum(["start", "middle"]).optional(),
  lines: z.array(screenText).max(4).optional(),                          // extra lines under the text
}).strict();
const Stack = z.object({ type: z.literal("stack"), ...pos, ...motion, s: num.min(0.1).max(4) }).strict();   // plugs piled on one socket, crossed out
// Supporting elements that fill a screen without a new fact: an arrow from (x, y) to (x2, y2), a numbered badge.
const Arrow = z.object({ type: z.literal("arrow"), ...pos, ...motion, follow, x2: num.min(-400).max(1480), y2: num.min(-400).max(2320),
  color: z.enum(ARROW_COLORS).optional(), w: num.min(4).max(40).optional() }).strict();
const Badge = z.object({ type: z.literal("badge"), text: z.string().min(1).max(3), ...pos, ...motion, r: num.min(20).max(120).optional(),
  color: z.enum(["yellow", "red", "white"]).optional() }).strict();

// A source card (P28-P): one of the story's claims shown with where it comes from: the claim's text (or a shorter `quote`), the organisation, the date and the domain of its first source URL.
const Source = z.object({ type: z.literal("source"), ...pos, ...motion, claim: z.number().int().min(1).max(40), org: z.string().min(1).max(50), date: z.string().max(20).optional(),
  quote: z.string().min(3).max(160).optional(), w: num.min(400).max(960).optional() }).strict();

export const Item = z.discriminatedUnion("type", [Mascot, Socket, Lens, Banner, Pill, Label, Stack, Arrow, Badge, Source]);

/** The words of a beat's narration with their times (seconds into the beat), from the voice track (klipian aligns it with faster-whisper): they drive the karaoke captions. */
export const BeatWord = z.object({ w: z.string().min(1).max(60), a: num.min(0), b: num.min(0) }).strict();

export const Beat = z.object({
  id: z.string().regex(/^[a-z0-9-]{1,24}$/),
  kind: z.enum(BEAT_KINDS),
  dur: num.min(0.5).max(30),                                              // seconds
  narration: z.string().max(600),                                         // may be empty on the outro (the loop-back has no voice); Story checks the rest
  // the top text layer: a small mono kicker over a bold headline that changes per sentence (instead of a banner)
  kicker: z.string().max(40).refine((t) => wordCount(t) <= 5, { message: "a kicker is at most 5 words" }).optional(),
  headline: screenText.optional(),
  words: z.array(BeatWord).max(250).optional(),
  text: screenText,                                                       // the screen text of the beat
  // bg: brand = story scenes (lens rings + a yellow spotlight; `spot` places it, default behind the middle), lab = inside the lens
  scene: z.object({ bg: z.enum(BACKGROUNDS), spot: z.object({ x: num, y: num, r: num.min(100).max(900).optional() }).strict().optional(), items: z.array(Item).max(14) }).strict(),
  sfx: z.string().max(80),
  // the camera: push (a slow zoom 1.00 -> 1.08), pan (starts offset by dx, dy and settles) or still; default push
  camera: z.object({ kind: z.enum(CAMERA_KINDS), dx: num.min(-600).max(600).optional(), dy: num.min(-600).max(600).optional(), zoom: num.min(0.8).max(1.6).optional(), dur: num.min(0.2).max(10).optional() }).strict().optional(),
  // the transition INTO this beat; "lens" grows a circle from (x, y) of radius r over the whole screen, the beat is inside it
  transition: z.object({ kind: z.enum(TRANSITION_KINDS), dur: num.min(0.1).max(2).optional(), dir: z.enum(DIRECTIONS).optional(),
    x: num.optional(), y: num.optional(), r: num.min(30).max(900).optional() }).strict().optional(),
  blur: z.boolean().optional(),                                           // a thin motion blur for a fast beat (costs render time)
}).strict();

export const Claim = z.object({
  text: z.string().min(3).max(400),
  beats: z.array(z.string()).min(1),
  sources: z.array(url).min(1),
}).strict();

/** The Style Bible's warnings (DESIGN.md section 0b): not blocking, so an older story still validates, and shown in the Storyboard. A story with
 *  `bible: 1` turns each one into an error (Story below). The sting and the loop-back outro are the two musts (B16). */
export const BIBLE_STING_MAX_W = 260;
/** The sting says its own words (the video's choice, never fixed to one channel, audit-005 #15): 1 to 4 words, and the voice says the same. */
const stingNorm = (t?: string): string => (t ?? "").toLowerCase().replace(/[^\p{L}\p{N} ]+/gu, " ").replace(/\s+/g, " ").trim();
export const stingOk = (b: { text?: string; narration?: string }): boolean => {
  const words = stingNorm(b.text);
  return words.length > 0 && words.split(" ").length <= 4 && stingNorm(b.narration) === words;
};
export const bibleWarnings = (s: { beats: z.infer<typeof Beat>[]; look?: string }): { path: (string | number)[]; message: string }[] => {
  const out: { path: (string | number)[]; message: string }[] = [];
  const first = s.beats[0], second = s.beats[1], last = s.beats[s.beats.length - 1];
  if (!first || first.kind !== "hook") out.push({ path: ["beats"], message: "the first beat should be the hook (kind hook): an everyday question, a surprising statement or a myth" });
  if (s.look !== "ricks" && second?.kind === "sting" && !stingOk(second)) { // the sting is optional (B91): a story may go straight on; one that has it says its words
    out.push({ path: ["beats"], message: "the sting beat (the second beat, kind sting) has the sting words as its text (1 to 4 words) and its narration says the same words; the sting is optional, a story may leave it out (B91)" });
  }
  if (!last || last.kind !== "outro") out.push({ path: ["beats"], message: "the video needs a loop-back outro as its last beat (B16 must 2)" });
  s.beats.forEach((b, bi) => b.scene.items.forEach((item, ii) => {
    if (item.type === "mascot" && b.kind === "sting" && item.w > BIBLE_STING_MAX_W) {
      out.push({ path: ["beats", bi, "scene", "items", ii, "w"], message: `the sting's mascot is about 220 px wide (B3, B11): this one is ${item.w}, make it smaller` });
    }
  }));
  if (last && last.kind === "outro") {
    const loud = last.scene.items.filter((i) => i.type === "mascot" || i.type === "label" || i.type === "pill");
    const li = s.beats.length - 1;
    if (loud.length > 0) out.push({ path: ["beats", li, "scene", "items"], message: "the outro is a loop-back: no mascot, label or pill in it (B12)" });
    if (last.narration.trim() !== "") out.push({ path: ["beats", li, "narration"], message: "the outro is a loop-back: its narration must be empty (no voice, B12)" });
  }
  if (s.beats.filter((b) => b.kind === "lens").length > 1) out.push({ path: ["beats"], message: "more than one lens beat: the look inside happens at most once per video (B8)" });
  s.beats.forEach((b, bi) => {
    if (b.kind !== "result") return;
    b.scene.items.forEach((item, ii) => {
      if (item.type === "source") out.push({ path: ["beats", bi, "scene", "items", ii], message: "a source card in a result beat: put it in an explain beat next to the object (B10)" });
    });
  });
  return out;
};

export const Story = z.object({
  bible: z.literal(1).optional(),                                         // the Style Bible marker: its warnings become errors (bibleWarnings)
  question: z.string().min(3).max(140),
  titles: z.tuple([z.string().min(1).max(100), z.string().min(1).max(100), z.string().min(1).max(100)]),
  duration: num.min(1).max(180),                                         // a Short is at most 3 minutes (klipian/motion.py MAX_DURATION, B74, B92)
  beats: z.array(Beat).min(1).max(16),
  claims: z.array(Claim),
  post: z.object({ description: z.string().max(2000), hashtags: z.array(z.string().regex(/^#\S+$/)).max(10) }).strict(),
  thumb: z.string().min(3).max(60).optional(),                           // the thumbnail card's text (3-8 words, `*key words*` in yellow); missing = the title (B32)
  needs: z.array(z.string()),
  stage: z.enum(STAGE_SHAPES).optional(),                              // the stage shape the hero stands on (missing = slab; PLAN-VARIETY stage 3)
  theme: z.enum(THEME_NAMES).optional(),                                 // the background theme of the whole video (missing = cream; PLAN-VARIETY stage 2)
  look: z.enum(["iso", "2d", "text", "ricks", "blocky", "horor", "mini"]).optional(),                        // the look of the video: iso (missing = the 2.5D iso kit, B27), 2d (flat drawing) or text (kinetic numbers and words); set from the command, 2d when none is named (B138); ricks (three.js diorama + stick cast, B46) only when the person asks for it
  fps: z.literal(60).optional(),                                         // look ricks only, the standard of its new videos: 60 pictures a second (missing = 30, B216)
  captions: z.boolean().optional(),                                       // the karaoke caption layer at the bottom (the words come from `words`, else an even estimate)
  platforms: z.array(z.enum(PLATFORM_NAMES)).min(1).optional(),            // where the video is posted (missing = youtube): with several, the layout obeys the strictest safe area (PLAN-SAFE-AREA, B24)
  captionStyle: z.enum(CAPTION_STYLE_NAMES).optional(),                   // the caption look: classic (missing = classic), wide or punch (PLAN-CAPTION-OPTIONS, B23)
  music: z.object({ track: z.enum([...MUSIC_NAMES, "none"]), level: num.min(0).max(1.5).optional() }).strict().optional(),   // the bed under the voice; level scales it
}).strict().superRefine((s, ctx) => {
  const ids = s.beats.map((b) => b.id);
  const dup = ids.find((id, i) => ids.indexOf(id) !== i);
  if (dup) ctx.addIssue({ code: "custom", message: `two beats are called "${dup}"`, path: ["beats"] });
  s.beats.forEach((b, bi) => { if (b.kind !== "outro" && b.narration.trim() === "") ctx.addIssue({ code: "custom", message: `beat "${b.id}" needs a narration (only the outro may be empty)`, path: ["beats", bi, "narration"] }); });
  if (s.fps && s.look !== "ricks") ctx.addIssue({ code: "custom", message: "fps 60 is for look ricks only (B216): the other looks count their frames at 30", path: ["fps"] });
  // look horor has no narrator (B201): every line says who speaks, because each person is a separate voice
  if (s.look === "horor") s.beats.forEach((b, bi) => b.narration.split("\n").filter((l) => l.trim()).forEach((l) => { if (!/^\p{L}+: \S/u.test(l)) ctx.addIssue({ code: "custom", message: `look horor: "${l}" does not say who speaks; write one line per person, e.g. "Raka: Bu?"`, path: ["beats", bi, "narration"] }); }));
  const total = s.beats.reduce((a, b) => a + b.dur, 0);
  if (Math.abs(total - s.duration) > 0.01) ctx.addIssue({ code: "custom", message: `the beats last ${total} s but duration says ${s.duration}`, path: ["duration"] });
  s.beats.forEach((b, bi) => b.scene.items.forEach((item, ii) => {
    if (item.type !== "socket") return;
    const allowed: readonly string[] = item.view === "outside" ? OUTSIDE_VARIANTS : CUTAWAY_VARIANTS;
    if (!allowed.includes(item.variant)) {
      ctx.addIssue({ code: "custom", message: `the ${item.view} view of a socket has no "${item.variant}" variant`, path: ["beats", bi, "scene", "items", ii, "variant"] });
    }
  }));
  // a label or an arrow that follows a part names a 3D item (a socket or a lens with an id) of its own beat
  s.beats.forEach((b, bi) => b.scene.items.forEach((item, ii) => {
    if ((item.type !== "label" && item.type !== "arrow") || !item.follow) return;
    const target = b.scene.items.find((o) => (o.type === "socket" || o.type === "lens") && o.id === item.follow!.item);
    if (!target) ctx.addIssue({ code: "custom", message: `follows the item "${item.follow.item}", which this beat does not have (a socket or a lens with that id)`, path: ["beats", bi, "scene", "items", ii, "follow"] });
    else if ((target as { model?: string }).model === "flat") ctx.addIssue({ code: "custom", message: `"${item.follow.item}" is drawn flat: only 3D models have parts to follow`, path: ["beats", bi, "scene", "items", ii, "follow"] });
  }));
  // a source card names a claim of the story
  s.beats.forEach((b, bi) => b.scene.items.forEach((item, ii) => {
    if (item.type === "source" && item.claim > s.claims.length) ctx.addIssue({ code: "custom", message: `a source card shows claim ${item.claim}, but the story has ${s.claims.length} claims`, path: ["beats", bi, "scene", "items", ii, "claim"] });
  }));
  // the top text layer replaces the banner; the word times lie inside the beat
  s.beats.forEach((b, bi) => {
    if ((b.kicker || b.headline) && b.scene.items.some((i) => i.type === "banner")) ctx.addIssue({ code: "custom", message: "a beat with a kicker or a headline has no banner: the top text layer takes its place", path: ["beats", bi, "scene", "items"] });
    if (b.kicker && !b.headline) ctx.addIssue({ code: "custom", message: "a kicker goes over a headline: give the beat a headline too", path: ["beats", bi, "headline"] });
    (b.words ?? []).forEach((w, wi) => {
      if (w.b < w.a || w.b > b.dur + 0.05) ctx.addIssue({ code: "custom", message: `word ${wi + 1} ("${w.w}") must end after it starts and inside the beat (${b.dur} s)`, path: ["beats", bi, "words", wi] });
    });
  });
  // the mascot is rare (ian 2026-10-26): the sting and the outro, plus at most MAX_MASCOT_REACTIONS short reactions in the beats between; never parked in a corner
  let reactions = 0;
  s.beats.forEach((b, bi) => b.scene.items.forEach((item, ii) => {
    if (item.type !== "mascot" || b.kind === "sting" || b.kind === "outro") return;
    const where = ["beats", bi, "scene", "items", ii];
    reactions += 1;
    if (reactions > MAX_MASCOT_REACTIONS) ctx.addIssue({ code: "custom", message: `the mascot appears in a ${b.kind} beat: apart from the sting and the outro it may react at most ${MAX_MASCOT_REACTIONS} times in the whole video (this is reaction ${reactions}); show the object, its parts, labels and arrows instead`, path: where });
    if (item.persist) ctx.addIssue({ code: "custom", message: "the mascot is not parked in a corner: persist is only for the sting and the outro", path: [...where, "persist"] });
    const from = item.enter?.delay ?? 0, to = item.exit?.at ?? b.dur;
    if (to - from > MAX_MASCOT_REACTION_S + 1e-9) ctx.addIssue({ code: "custom", message: `a mascot reaction in a ${b.kind} beat lasts at most ${MAX_MASCOT_REACTION_S} s (this one lasts ${(to - from).toFixed(1)} s): give it an enter delay and an exit (exit.at minus enter.delay)`, path: [...where, "exit"] });
  }));
  // motion: times inside the beat, actions only on the things they make sense for, at most 3 transitions, lens needs a circle
  let moving = 0;
  s.beats.forEach((b, bi) => {
    const base = ["beats", bi] as (string | number)[];
    const t = b.transition;
    if (t && t.kind !== "cut") {
      moving += 1;
      if (bi === 0) ctx.addIssue({ code: "custom", message: "the first beat has nothing to transition from", path: [...base, "transition"] });
      const limit = 0.8 * Math.min(b.dur, s.beats[Math.max(0, bi - 1)].dur);
      if ((t.dur ?? 0.5) > limit + 1e-9) ctx.addIssue({ code: "custom", message: `a transition lasts at most 80% of the shorter beat (${limit.toFixed(2)} s)`, path: [...base, "transition", "dur"] });
      if (t.kind === "lens" && (t.x === undefined || t.y === undefined || t.r === undefined)) ctx.addIssue({ code: "custom", message: "a lens transition needs x, y and r", path: [...base, "transition"] });
    }
    b.scene.items.forEach((item, ii) => {
      const where = [...base, "scene", "items", ii] as (string | number)[];
      const late = (sec: number | undefined, what: string) => {
        if (sec !== undefined && sec > b.dur + 1e-9) ctx.addIssue({ code: "custom", message: `${what} at ${sec} s is outside the beat (${b.dur} s)`, path: where });
      };
      late(item.enter?.delay, "enter");
      late(item.exit?.at, "exit");
      (item.actions ?? []).forEach((a, ai) => {
        late(a.at, `action ${ai + 1}`);
        const bad = (message: string) => ctx.addIssue({ code: "custom", message, path: [...where, "actions", ai] });
        if (a.kind === "look" && item.type !== "mascot") bad("only a mascot can look at a point");
        if (a.kind === "expr") {
          const list: readonly string[] | null = item.type === "mascot" ? MASCOT_EXPRESSIONS : null;
          if (!list) bad("only a mascot has expressions");
          else if (!list.includes(a.expr)) bad(`a ${item.type} has no "${a.expr}" expression`);
        }
      });
      if (item.exit && item.enter?.delay !== undefined && item.exit.at <= item.enter.delay) {
        ctx.addIssue({ code: "custom", message: "an item cannot leave before it has entered", path: [...where, "exit"] });
      }
    });
  });
  if (moving > MAX_TRANSITIONS) ctx.addIssue({ code: "custom", message: `at most ${MAX_TRANSITIONS} transitions other than a cut`, path: ["beats"] });
  s.claims.forEach((c, i) => c.beats.forEach((id) => {
    if (!ids.includes(id)) ctx.addIssue({ code: "custom", message: `claim ${i + 1} names the unknown beat "${id}"`, path: ["claims", i, "beats"] });
  }));
  // the Style Bible: a story that says `bible: 1` (the new brief asks for it) must keep every rule; any other story gets them as warnings only (validate.mjs)
  if (s.bible === 1) for (const w of bibleWarnings(s)) ctx.addIssue({ code: "custom", message: w.message, path: w.path });
});

/** How fast a voice app reads the narration, in words a second, pauses included. Measured on the first voiced render checked for it (Google AI Studio,
 *  syarat-jadi-anggota-dpr-ternya: 134 words in 67 s of voiced beats, 1.6 to 2.2 per beat); ElevenLabs and VoiceStudio are not measured yet. */
export const NARRATION_WPS = 2.0;
const DEFAULT_WPS = NARRATION_WPS;
/** Look ricks (B50): the energetic storyteller voice (Google AI Studio, Puck) reads faster: 69 words came out as about 30 s (2.3 words a second). */
export const RICKS_WPS = 2.3;
/** Look blocky (B147, ian 2026-12-12: "tempo vidio cepat, bicara cepat, scene juga cepat"): the voice is asked to talk fast, about 2.9 words a second. */
export const BLOCKY_WPS = 2.9;
/** The pace warnings: a narration too long for its beat makes the voice, and so the video, longer than planned (a length is only an estimate and never blocks a render). Advice only, never an error, so the older stories still validate; the brief tells the agent to fix them. The sting is not counted
 *  (its two words are fixed). Per beat: more than 10 % over the beat. In all: the speech over the voiced beats by more than 5 %. A narration too SHORT is just as
 *  wrong (the voice, and so the video, ends early): a beat with a narration (the hook excepted) under
 *  80 % of its floor(dur x WPS) words, and a total under 90 % of the voiced seconds x WPS (the hook counts in the total). */
export const paceWarnings = (s: { look?: string; beats: { kind: string; dur: number; narration: string }[] }): { path: (string | number)[]; message: string }[] => {
  if (s.look === "horor") return [];                            // about one word a second and long silences on purpose (B201)
  const NARRATION_WPS = s.look === "ricks" ? RICKS_WPS : s.look === "blocky" ? BLOCKY_WPS : DEFAULT_WPS;
  const out: { path: (string | number)[]; message: string }[] = [];
  let words = 0, seconds = 0;
  s.beats.forEach((b, bi) => {
    const w = wordCount(b.narration);
    if (b.kind === "sting" || w === 0) return;
    words += w; seconds += b.dur;
    const max = Math.floor(b.dur * NARRATION_WPS);
    if (b.kind !== "hook" && w < max * 0.8) out.push({ path: ["beats", bi, "narration"], message: `the narration has only ${w} words for a ${b.dur} s beat: a voice reads about ${NARRATION_WPS} words a second, so it lasts about ${(w / NARRATION_WPS).toFixed(1)} s; add about ${max - w} words (aim for ${max}) or make the beat shorter` });
    if (w > max * 1.1) out.push({ path: ["beats", bi, "narration"], message: `the narration has ${w} words for a ${b.dur} s beat: a voice reads about ${NARRATION_WPS} words a second, so it lasts about ${(w / NARRATION_WPS).toFixed(1)} s; cut it to at most ${max} words or make the beat longer` });
  });
  const speech = words / NARRATION_WPS;
  if (seconds > 0 && speech > seconds * 1.05) out.push({ path: ["beats"], message: `the narration is about ${speech.toFixed(0)} s of speech for ${seconds} s of voiced beats (+${Math.round((speech / seconds - 1) * 100)} %): the beats will be stretched by the voice; cut about ${Math.ceil(words - seconds * NARRATION_WPS)} words (at most ${Math.floor(seconds * NARRATION_WPS)} in all)` });
  if (seconds > 0 && speech < seconds * 0.9) out.push({ path: ["beats"], message: `the narration is only about ${speech.toFixed(0)} s of speech for ${seconds} s of voiced beats (${Math.round((speech / seconds - 1) * 100)} %): the voice would end before the beats do; add about ${Math.ceil(seconds * NARRATION_WPS - words)} words (about ${Math.floor(seconds * NARRATION_WPS)} in all)` });
  return out;
};

export type StoryT = z.infer<typeof Story>;
export type BeatT = z.infer<typeof Beat>;
export type ItemT = z.infer<typeof Item>;

/** Validate a story coming from outside: { ok, story } or { ok: false, errors: ["path: message", ...] }. */
export function validateStory(raw: unknown): { ok: true; story: StoryT } | { ok: false; errors: string[] } {
  const r = Story.safeParse(raw);
  if (r.success) return { ok: true, story: r.data };
  return { ok: false, errors: r.error.issues.map((i) => `${i.path.join(".") || "(story)"}: ${i.message}`) };
}
