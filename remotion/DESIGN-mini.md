# DESIGN-mini.md: the mini look (tiny builders, problem > solution)

Read with DESIGN.md for a mini video only. A narrator tells "kamu" one small wish. Toy-brick builders build it, and every fix brings the next problem, until something everybody knows stands there. The picture is a sunny, detailed 3D world in three.js, drawn in code.

**Status (2026-12-26).** ian approved two whole videos: a fridge built round one ice cube (74 s) and a suspension bridge for one bowl of bakso (101 s, "Sudah pas"). A `-create` look since B207.

Contents: [Current spec](#current-spec-by-topic) · [Shared rules that change](#shared-rules-that-change-here) · [16. The look](#16-the-mini-look) · [How a -create mini video is built](#k-how-a--create-mini-video-is-built) · [Mistakes already made](#mistakes-already-made) · [Before you hand it back](#before-you-hand-it-back)

## Current spec by topic

| Topic | In force |
|---|---|
| Story | One small wish to "kamu", then problem > solution > problem (16 a). True facts with sources |
| Topic | Something whose parts each answer a problem the part before made (16 b) |
| Men | `builder("BALOK MAINAN", …)`: toy-brick, half-matt plastic, stiff joints, claw hands. "Kamu" is the foreman in the white helmet (16 c) |
| Place | One place that grows. Nothing built is taken away (16 d) |
| Objects | Very detailed, no plain shapes (16 e) |
| Scale | Small thing: the men are thumb-sized. Big thing: the men are as big as a person (16 f) |
| Camera | Follows the voice, cuts on words, the picture sits 120 px above the middle (16 g) |
| Text | One small tag: yellow problem, green solution, 1.3 s. The spoken caption below (16 h) |
| Sound | Made in code, a plucked bed that goes silent for each big turn (16 i) |
| Loop | The last problem leads back to the first frame (16 j) |

## Shared rules that change here

| Shared rule | In a mini video |
|---|---|
| B7 beat formula, B8 lens beat | The chain of 16 a. The camera goes inside a part only when the answer is too small to see. Beat kinds: `hook`, `normal` for every step, `result` for the reveal, `normal` for the last problem, `outro` |
| B13, B15, B48, B60 catalogue sounds and beds | Sound is synthesised per video (16 i); `sfx()` returns `[]`, the story's `music` is `{"track": "none"}` |
| B16 must 3 (a) colours from the tokens, B27 iso kit, B75 and B106 places, `set.json` | Do not apply: one 3D place with its own colours, and it grows |
| B41, B44 big hook text, `TopText` | Replaced by the first tag (16 h). Frame 0 shows the thing in danger and the voice starts at 0 s |
| B43 people, B70 and B121 unique faces | The men are the look's own cast, the same in every video. Passers-by (`civil`) change shirt and hair |

Still binding as written: sources for every claim (the look is **not** fiction, B148 does not apply), B24 (safe area), B42 and B89 (no place, hero or prop from the last 10 videos; the kit of 16 k is not a prop), B88 (voice first), B105 (all in code), B132 (no sting unless asked), B135 (what the voice names is on screen), B138 (the look comes from the command), B71 (treatment, signature moment, silence before the turn), B72 (review before the render).

## 16. The mini look

### a. The story
1. A small wish and one job, said to "kamu", in at most two sentences.
2. Problem > solution > problem. Every new problem is caused by the last solution or is what it left open. "Tapi" or "Eh" opens a problem, "Jadi kamu" opens a solution. A true event may prove a step ("Ini beneran dipakai di Niagara").
3. One thing in danger stays in the picture and gets worse at every problem: the ice shrinks, the bakso queue grows.
4. "Padahal niatmu cuma …" names what it became, at 85 to 93 %.
5. One last, small, funny problem leads back to the first frame.

The title, the hook, the tags and the script never say what it becomes before that sentence. A title has the shape "Niatnya Cuma …, Kok Malah Jadi Begini".
Six to nine problems fit 70 to 100 s; at 40 s take three or four and keep the shape. About 2 words a second.
Say only what a source says, and write down in `TREATMENT.md` what the picture simplifies. When the order of the story is not the real order of work, never say that it is.

### b. A topic that fits
Every part answers a problem the part before made, every problem is a movement (melt, snap, sag, lean, twist), and everybody knows the final shape. Take the structure of a reference, never its words, place or people. A topic that is only a list of parts does not fit.

### c. The men
- `builder("BALOK MAINAN", i, group, civil?)` from `src/mini/tukang.ts`. `i % 5 === 4` wears the white helmet: the foreman, "kamu", always the same man. The crew wear yellow. `civil` is the shirt colour of somebody who does not work there: hair in place of the helmet.
- The man is our own design. Never add studs, a logo or the face of a known toy brand. He stays as he is in the bridge video, also for a channel that uses the look regularly (ian 2026-12-28).
- His track is a list of `Key`: time, place, turn, act, hop. Acts: `up idle cheer push pull hug fly duck hold sit`.
- Men reach what they work: hands on the bar, feet on something. Nobody walks in the last second of a shot; positions change on the cut. At rest they sit with straight legs.
- Everybody reacts to a problem before anybody solves it.

### d. The place
A real place in the sun with things from daily life, not a grey studio. It stays one place. The last wide shot holds every solution.

### e. Objects (ian: "perdetail lagi bentuk objek-objeknya")
- No plain shape. Each object shows how it is made: screws and washers, rust below them, clips, ticks on a dial, cracks and air needles in ice, wires in a cable.
- `src/mini/rinci.ts` has worn zinc, foam, an ice block, printed plates, plaster, leaves and what lies round a building site; `derek.ts` the site's materials and a crane. Add new parts to the video's own folder.
- Printed words are measured and fitted inside their plate (`plate`), and a plate on a round thing is curved with it.
- **Printed words never tremble (ian 2026-12-28: "teks bakso di gerobak sepanjang video bergetar").** A texture is painted once, so the font must be there first. The render works in several browser tabs; a tab that paints too early keeps another font, and the letters change shape and size from frame to frame. `<Mini>` and `<View>` build the world only when the fonts are loaded, and `plate` and `dialMap` stop with an error when they are not. Lettering a video paints itself goes through `plate`, or is made inside the world that `<View>` builds.
- **A thing that carries words does not shake.** A running machine shows it is alive with its handle, needle, smoke or drops, never by trembling its body under a printed plate.
- A see-through hero needs more colour once something yellow stands behind it.
- Things that stand behind the scene are hidden when the camera goes round to the back.
- Flat glossy faces turn white in the sun: half-matt plastic, `clearcoat` low.

### f. A big thing (bridge, tower, dam)
- A readable man stands in the same picture. The widest shots show the men only as dots, so a close shot of them follows.
- A true event gets its own old photo: a frame, sepia or grey, and `Plate` with "PLACE, YEAR". Never the story's own men in it.
- A camera that runs along the thing stays between its cables or beams, so nothing crosses the man.
- The sun's shadow box follows each shot. One box for a whole valley makes the men's shadows vanish.

### g. Camera and picture
- The picture sits 120 px above the middle: `cam.setViewOffset(1080, 1920, 0, 120, 1080, 1920)`. No man in the lowest 30 %, where the caption is.
- One shot per sentence or half sentence. A cut lies on a word, not on a musical beat. A slow move inside every shot.

### h. Text
- `TAGS` in `jam.ts`: `[second, "WORDS", true]`; `true` is green, a solution ("+ ATAP"). Yellow names the problem ("KEPANASAN!"). At most three words.
- The tag has 60 px letters and leaves after 1.3 s (ian found the first one too large and too long on screen). The first one stands from frame 0, the last one is the same and stays, so the loop joins.
- One thing at the top at a time: a count or a place name (`Plate`) hides the tag (`tag={false}`).
- A count keeps the width of its longest number from the first frame (`minWidth`, `tabular-nums`), so its plate does not jump when a digit is added.
- The caption is the shared `CaptionLayer`; `<Mini>` draws it.

### i. Sound
- `sfx.ts` places effects on the clock of `jam.ts` and returns `mixOwn(seconds, effects(), bed(seconds, roots, minors, quiet))` from `own`. The kit is `src/mini/suara.ts`; the primitives are `src/blocky/synth.ts`.
- Every landing, creak, tool and drop has a sound on the frame of its picture.
- `quiet` empties the bed for the snap, the "Aman? Belum." and every old photo. The silence sells the next problem.
- Choose other roots than the last mini video.

### j. The loop
The last problem ends in the first frame: same camera, same place, same tag, the men where they began. Compare the first and last frame.

### k. How a -create mini video is built
Voice first, one narrator, one wav, matched on the Motion page as for blocky.
1. `TREATMENT.md`: the chain as a table (problem, solution, spoken words, picture, what the thing in danger looks like), then the script, then the voice.
2. With the wav: `words.json` (the word times) and the retimed `story.json`.
3. `jam.ts`: `TOTAL` (the story's `duration`), one named second per hit, each on a word of `words.json`, and `TAGS`. Picture and sound both read it; no other file holds a time of its own that is not derived from a hit.
4. `scene.ts`: `create…(gl): World`, built with `studio`, `site`, `builder` and the parts. `update(t, camera)` sets everything from `t` alone, so any frame can be drawn on its own.
5. `index.tsx`: `<Mini make words tags total>` from `src/mini/Layar.tsx`. Keep it small; what lies over the picture is its children.
6. `plan.ts`, `sfx.ts`, `meta.json`, the test from `new-video`. No `set.json`.
7. Look at stills of every shot, then a row of pictures about every second, before the render: `node scripts/ricksRender.mjs <slug> "<wav>"`.

Worked examples, in reading order: `videos/niatnya-cuma-jaga-es-batu/` (a small thing), `videos/niatnya-cuma-mau-beli-bakso/` (a big thing: `alam.ts` the gorge, `rinci.ts` the bridge's parts). Copy how they are made, never their place, objects, words or sounds.

## Mistakes already made

| Seen | Rule |
|---|---|
| The board filled the top and stayed for seconds | 16 h |
| "POMPA" ran out of its label | 16 e |
| Round, plain men that fit no world | 16 c |
| Men cropped or standing under the caption | 16 g |
| A hanger crossed the running foreman | 16 f |
| "BAKSO", "1 KABEL" and "PINDAH KE SEBERANG" trembled: some frames had another font | 16 e: fonts first, then the world |
| "POMPA" trembled 7 times a second with the body of the pump | 16 e: a thing with words does not shake |
| The plate of the wire count grew 6 px at the fifth digit | 16 h |
| Old photos too bright to read as old | 16 f: brightness about 0.72 |
| The rhythm version (a cut on every beat, no voice) | "kurang cocok": the voice leads |

## Before you hand it back
- [ ] Each problem comes from the solution before it, and the reveal word appears nowhere before its sentence, title and tags included.
- [ ] Every claim has a source that was opened, and `TREATMENT.md` says what is simplified.
- [ ] The thing in danger is in every wide shot and worse each time.
- [ ] No man under the caption, none walking at a cut, hands on what they work.
- [ ] Every object close to the camera shows how it is made; every printed word is inside its plate.
- [ ] Every printed word is the same in 8 frames in a row of the **rendered mp4**, not only in a still: one still cannot show a tremble.
- [ ] The last wide shot holds everything they built. First and last frame match.
- [ ] The bed is silent at each big turn, and the voice is clear over the effects.
