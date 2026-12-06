---
name: create
description: Runs for a message starting with `-create`. Make one klipian intip video from a topic, in a cloud session or in ian's own checkout, e.g. `-create gurita punya tiga jantung` or `-create 2.5d 45 noloop "gurita punya tiga jantung"`. Builds the brief itself, follows its steps, and pushes only the video's files to main.
---

# -create [options] <topic>

The message is `-create [2.5d|iso|2d|teks|ricks] [30|40|45|60|100|<15-180>] [noloop] [nointip] [langsung] [dongeng|kisah] [suara=voicestudio,googleai,elevenlabs] [musik=<id>] [catatan="..."] [wav="<path>"] "<topic>"`. Every look (iso, 2d, teks, ricks) is voice first (B88): without `wav=` it stops after the story and the voice text, with `wav=` it builds the picture. Every token before the topic is optional and may come in any order; the topic is the quoted text (any text after it is the notes, as `catatan=`), or, when nothing is quoted, all the text after the options (`-create gurita punya tiga jantung`, `-create 2d gurita punya tiga jantung`). One video per run. Nothing is asked of the person.

<!-- contract:options -->
| Token | Meaning |
|---|---|
| `iso` (or `2.5d`) / `2d` / `teks` (or `text`) / `ricks` | force the look. Missing: you choose iso, 2d or text from the topic (B28); you NEVER choose `ricks` (B46) |
| a number: `30` `40` `45` `60` `100`, or any whole number 15 to 180 | the duration in seconds, a plan the voice may miss by a few seconds (missing: 40; look `ricks`: 60 and never under 45; B50, B74) |
| `noloop` | no loop-back ending (missing: loop) |
| `nointip` | no "Intip yuk!" sting; the sting is optional, every check passes without it (missing: the voice-only sting). Look `ricks` never has it: not as a beat, not as words in the narration, the text or the title (B46 l) |
| `langsung` | the hook goes straight into the topic: a statement naming who did what, no "Kenapa ..." opener (missing: any hook B41 allows; `ricks` always goes straight in) |
| `dongeng` | a made-up everyday story carried by one true fact (B47; missing: the fact explained) |
| `kisah` | a real, sourced story with a twist and one true cause (B49; missing: the fact explained) |
| `suara=a,b` | the voice apps: `voicestudio`, `googleai`, `elevenlabs` (missing: all three) |
| `musik=<id>` | a music bed or `auto` (missing: the default) |
| `catatan="..."` | notes for you (missing: none). ANY text after the quoted topic is notes too. A note about a style (animation, camera, voice) never changes the look: the look is the one named, and its brief and rules decide |
| `wav` | the voice the person made from your stage 1 text (in the repo `wav="<path>"`, in an AI chat the wav file attached to the message): it starts stage 2, the picture |
<!-- /contract:options -->

The flags the brief CLI takes for them (this repo only): `--look iso|2d|text|ricks`, `--duration N`, `--no-loop`, `--no-sting`, `--direct`, `--dongeng`, `--kisah`, `--voice a,b`, `--music <id>`, `--notes "..."`. `wav` has no flag: it starts stage 2 (section 2b).

Work quietly: no progress narration between steps; only the final answer.

## 0. Check the checkout

Run `git log -1 --oneline origin/main`; `klipian/motion_brief_cli.py` must exist too. If any of that fails, stop and answer only: "checkout lama, buka sesi cloud baru".

Where you run decides step 1: **cloud** when there is no `workspace/` folder at the repository root; **local** when `workspace/` exists (ian's own folder).

## 1. Branch: main, detached

The video is saved on `main`, so the rules, the design and the checker are the latest ones by construction.

**Cloud** (no `workspace/`): check out `origin/main` detached (no branch is created, so there is nothing to delete afterwards):

```bash
git fetch origin
git checkout -q --detach origin/main
```

**Local** (`workspace/` exists): never check out, switch branches, stash or reset in ian's checkout, and write to `workspace/` only through step 4b. Work in a throwaway worktree of `origin/main` instead, and run every later command from inside it:

```bash
git fetch origin
WT="$(mktemp -d)/klipian-create"            # a temp folder outside the checkout (the slug is not known yet)
git worktree add --detach "$WT" origin/main
cd "$WT/remotion" && npm ci                       # node_modules is not shared with ian's checkout
```

Remove the worktree ONLY after a successful push (step 4) and the Motion registration (step 4b): `git worktree remove --force "$WT"`, from ian's checkout. On any failure (a step, or the push refused three times) keep it: its detached HEAD holds the only reference to the video commit and the half-done work. Then answer with its path, in line 5 of the answer: "worktree tersimpan di <path>; hapus dengan git worktree remove --force <path> setelah dicek".

Never create a branch such as `work/create`.

## 1b. Read the design rules (mandatory, ian 2026-11-25)

After step 1 and BEFORE anything else (the brief, the story, a single line of the video), read `remotion/DESIGN.md` of the fresh checkout in full, starting with its "Current spec by topic" table (which rules are in force, B71) and then every B rule, not only the ones the brief quotes (new rules land on `main` at any time: B60 arrived while a video was being built). Then list for yourself the rules that bind this video's look (for ricks at least B41, B42, B46 i to n, B48, B53 to B60) and keep them open while building. Skipping this read is the failure that produced videos with reused people, props and sounds. In step 5 line 4 add "rules dibaca: <the B numbers that bound this video>".

## 2. The brief

From the repository root (no `workspace/` is needed; the profile settings fall back to the defaults and nothing is written):

```bash
python3 -m klipian.motion_brief_cli "<topic>"   # `python` if python3 is missing
```

Read the options off the message as in the table above and pass each as its flag, before the topic. The look (B28) is chosen by you from the topic, as the brief says (iso, else 2d, else text), unless the message forces it with `2.5d`/`iso`, `2d` or `teks`, which become `--look iso`, `--look 2d` or `--look text`:

```bash
python3 -m klipian.motion_brief_cli --look text --duration 45 --no-loop "<topic>"
```

With no option it prints the Khusus brief with the defaults: custom video, 40 s, loop yes, the voice-only "Intip yuk!" sting yes (the narration says it, nothing is drawn), the voice apps elevenlabs + googleai + voicestudio, the default music. A wrong value (an unknown voice app or music) is refused with a message: stop and answer only that message. The slug in it is checked against the folders of `main`, so it is free.

Body and money topics are fine as explanations (why we hiccup, why banknotes do not tear). If the topic asks for medical advice, a diagnosis, a cure, a dose or a treatment, for investment or financial advice (e.g. "obat cegukan paling ampuh", "saham yang pasti naik"), or for anything dangerous: stop, write nothing, say why.

## 2b. Every look: the voice comes first (B88, ian 2026-12-01; ricks since B46)

<!-- contract:voicefirst -->
Every look and every route is VOICE FIRST (B88): the picture is built to the voice, never before it, so every shot, face, move and caption word lands on a word. A TTS voice's pace cannot be guessed. So one video is two stages, with the same topic and slug in both:
- **Stage 1 (no wav): the story and the text for the voice.** Research, write the story JSON, validate it. Do NOT make the video folder, a still, any code or a picture.
- **Stage 2 (a wav): the picture to the voice.** Time the story to the wav, then build.
<!-- /contract:voicefirst -->

In this repo the rest of this section is written for ricks (its story craft and build); for iso, 2d and text read "ricks" as "the look", use the brief's own story rules (B41, B47, B49) in place of B54 and B46 l, and see the end of stage 2 for what differs. Iso, 2d and text are the klipian intip profile: first read `remotion/profiles/klipian-intip.md`, that profile's own look, story shape and hook rules (look 2d or iso, never chosen text; every story a dongeng unless the message says `kisah`), which bind no other profile.

**Stage 1, no `wav=`: the story and the text for the voice.** Steps 0 to 2 as usual (`--look <the look>`), then only brief steps 1 and 2: research, write `remotion/stories/<slug>.json` following the B54 story craft (look ricks, i.e. the Sebatang Cerita profile: first read `remotion/profiles/sebatang-cerita.md`, that profile's own topic and hook rules, which bind no other profile; hook, both sides and the prize, DOUBT/ESCALATE/TURN/REVEAL/BUTTON, everything seeable, one sentence per shot) (narration per beat, energetic and punchy like a storyteller telling a friend a crazy fact: short sentences, numbers written as words, the hook goes straight into the story at word one, a statement naming who did what, never a question such as "Kenapa ...", "Tahukah kamu ..." or "Pernah gak ..." (B46 l: not "Kenapa petugas SPBU selalu bilang mulai dari nol?" but "Petugas SPBU ini nunjuk angka nol, dan itu bukan basa-basi."), never the words "Intip yuk" (the ricks channel has no sting, B46 l, ian 2026-12-02), the last sentence leading back into the hook, and two to four short quoted lines (at most 8 words) that a named person says inside the narration, e.g. Mang Udin bilang, "Mi instan lagi, Mas?": only those lines are lip-synced in stage 2, everything else is the narrator, B46 n), validate it, then run `node scripts/storyNames.mjs <slug>` (from `remotion/`) and rename every person it FAILs (B111: a name spoken in the voice is only changed by voicing again). Commit and push only that story (step 4, message `Story: <title> (<look>, waiting for the voice)`). Do not build the folder. Answer, in place of step 5, with exactly this (in the repo add `main` + the commit hash after the first line, and write the last line as `-create <look> wav="<path>" "<topic>"`):

<!-- contract:stage1 -->
Stage 1 ends with these, in this order. The narration is the story's own narration, word for word; only the tags, the pauses and the settings differ per voice app:
1. the slug and the look
2. ONE section per voice app of `suara=` (missing: all three), each with a heading line and fenced blocks, never a bare paragraph of text. In every section the narration is one paragraph per beat in story order (the outro has none), the tags exist only in this text and never in the story.
   - **Google AI Studio** (Generate speech, single-speaker): a block `Voice: Puck (or Fenrir)`; a block `Style instructions` (English, in its own field, not inside the script): `Narrate in Indonesian like an energetic YouTube Shorts storyteller: fast, punchy, playful and a bit dramatic, as if telling a friend a crazy fact. Smile while talking. Hit the first line hard. Short beat pauses at "...". Rise in excitement on the numbers, and slow down slightly with suspense on the last sentence.` (add one sentence for this story's tone, e.g. who laughs or shrieks); a block `Script`: the narration with tags in angle brackets from this list only: `<short pause>` before every beat after the first, `<long pause>` before the reveal (the turn that gives the fact), and at most 6 expression tags (`<chuckle>`, `<gasp>`, `<laugh>`, `<sigh>`, `<whispers>`, `<shout>`), each at the start of a sentence, none inside a quote's words, none after the last sentence.
   - **ElevenLabs**: a block `Settings`: `Model: Eleven v4 (Eleven v3 if v4 is not there). Stability: low to medium. Similarity: medium. Test without tags first.`; a block `Script`: the narration with tags in square brackets from this list only: `[curious]`, `[laughs]`, `[sighs]`, `[excited]`, `[exhales]`, `[pause]`, at most 6, each at the start of a sentence; pauses are made with `...` (a beat's last full stop becomes `...`) and `[pause]` once before the reveal, never `<break>`.
   - **VoiceStudio** (the voice lab): a block `Script`, plain narration only: no tag, no marker, no header, no bracket, because it reads every character aloud; one paragraph per beat.
3. one line: tags on Indonesian text are not verified, so if a voice app reads a tag aloud, delete the expression tags and keep the pauses
4. one line: make the voice in the app(s) above and send the wav, in the same conversation
<!-- /contract:stage1 -->

**Stage 2, with `wav=`: the picture to the voice.** Only in ian's own checkout (the WAV is on his PC); in the cloud answer only "wav hanya bisa di PC ian" and stop. Steps 0 and 1 (the worktree), then read `remotion/stories/<slug>.json` from `origin/main` (missing: answer "jalankan tahap 1 dulu" and stop); its `look` is the look. <!-- contract:stage2 -->
Stage 2 starts by timing the story to the wav: every word gets its time, each beat runs from its first word to the next beat's first word (the hook from 0), the outro ends 0.7 s after the last word, `duration` is their sum, and the story is validated again. Then every beat, move, caption and sound is built to those times. The narration is FINAL in stage 2: never change a narration, a beat, a time or a claim, a change would make the voice not fit.
<!-- /contract:stage2 -->

Follow the brief from step 3 (`new-video`) on, with these steps added before the build (1, 2 and the end of 3 for every look; the ricks3 build and render are ricks only):
1. The word timings, with the `.venv` of ian's checkout (a worktree has none): `"<ian checkout>/.venv/Scripts/python.exe" -I remotion/scripts/ricksWords.py "<wav>" remotion/videos/<slug>/words.json <a text file with the narration>`. faster-whisper missing: say so and stop.
2. Retime the story to the voice: each beat runs from its first word to the next beat's first word (the hook from 0), the outro is 0.7 s after the last word, `duration` is their sum; validate again.
3. Build the video (look iso, 2d, text: the brief's own build steps, with every beat, hero move and caption landing on the times of `words.json`; no ricks3 kit, and `words.json` is committed as the video's timing). Look ricks: build the video on the ricks3 kit `src/ricks3/` (DESIGN.md section 13 is the look, the approved video `videos/telur-baru-dibeli-kok-malah-di/` is the worked example: copy its structure, never its set, people, props, words or sounds). `cast.ts`: each person a `Person` object (all `skin: "#ffffff"`, young, male (B124: the lead is a man, at most one woman and only when the story needs her, made like `WOMAN_SAMPLES` of `src/ricks3/roles.ts`: `lashes: true`, her own hair or a hijab), mixed, each with a `role` from `src/ricks3/roles.ts` that decides the garment, hat, hair and job items (B120: `makeCast` refuses an off-role look; one worked example per role in `ROLE_SAMPLES`), each with their own face (B121, `src/ricks3/faces.ts`: `head` jaw, `eyeSize`, `eyeGap`, `eyeHigh`, `lids`, `mouthW`, `mark`, `stubble`, `brow`; every two people of the video 3 parts apart, 2 from the recent videos, hair and hat do not count, no nose), at most 1 person in 5 older or with a moustache, a beard or glasses, a fresh face and clothes: B46 i, B61, B70, B82), the word-time anchors `T` read from `words.json` with `wa`/`wb`, `makeCast(members, tracks, SOLIDS)` (B107: `SOLIDS` is the ground footprint of every bench, post, bucket, vehicle and wall, from the same constants `world.tsx` uses; nobody may stand in or walk through one or another person, `node scripts/ricks3Paths.mts <slug>` checks it) with beats (`walk` at most 1.1 m/s, `attend`, `glance`, `stance`, `point`, `operate`, `talk`, `face`, `hop`, `lean`, `body`: crouch, sit on a chair or the ground, stoop, fall, B118) so that every sentence gives someone an acted beat (B46 m) and the mouths move only on the quoted lines (B46 n, `talk` windows from `words.json`), and the `shots` list `{ from, target, a, b?, ease }`: FIRST write the target list from `words.json` (every word the voice uses for a person, an object, a group, a place, an action, a number, with its time), THEN one shot per target written with `frame(target, size, angle)`, `orbit`, `tiltTo`, `dolly` from `src/ricks3/core.ts` (B86, DESIGN.md section 13 e2: size by what the voice names, at least one top-down or steep high insert, one aerial, one low angle, never 3 cuts in a row at one size, people only small in a shot steeper than 30 degrees; at least 60 % moving, none above 0.9 m/s, at least 2 easings, the last shot closing on the first one's framing). `world.tsx`: this video's own set from the parts of `Set.tsx` and its own props, as a RICH set with no off-stage (B99, B100, DESIGN.md section 13 a2): everything MADE IN CODE (B105: no downloaded texture, model or HDRI, nothing loaded with `staticFile`, `useTexture`, `useGLTF` or a loader): real-looking materials from `src/ricks3/proctex.ts` on every floor, wall, wooden thing, ground and roof, by kind (`wood`, `planks`, `plaster`, `tiles`, `terracotta`, `grass`, `concrete`, `roof`, `brick`, `fabric`): `RBox ph=<kind> phRep=[x, y]`, `<PBRMat ph=<kind> rep=[x, y] color=<tint> />` on your own meshes, `<PHGround ph=<kind> />`; clean, bright, saturated, tinted to the video's colours (never dirty, weathered or muddy). EVERY PROP IS MADE (B112, the default; forma is optional): a prop, and a big object such as a stove, a wall or a house, is a few named parts, each a three.js geometry written in code with the builders of `src/ricks3/made.tsx` (`lathe` a profile [radius, height][] turned round, `tube` through points, `ext` a Shape outline with holes given a depth, `rbox` a rounded box, `archPts` and `rect` for outlines, several geometries in one part as an array, `flip` for a tunnel's inside, `sculpt` from `src/ricks3/sdf.ts` for a soft one (B113: fruit, bread, a sack, a cushion, an animal's body: balls, eggs and bent tubes melted into one skin with `SU`, cut with `SUB`, a second colour with `paint`; worked example `src/ricks3/sculptExample.ts`)), drawn with `<Made id="pot" parts={POT} mat={POT_MAT} pos={[x, 0, z]} />` (foot at y 0; `blob={false}` for a pot sunk in a stove, stacked trays, a wall). Each part has a material (`MadeMat`): a proctex kind `ph` (wood, fabric, concrete, brick, roof, plaster) or a finish `fin` from `src/ricks3/finish.ts` (brushed, chrome, plastic, rubber, paint, enamel, cord), `rep` repeats per metre, `metal`, `clear` (clear coat 0.35 to 1 for paint, enamel, plastic), `env` (2.4 to 3 for metals); the kit shades every part (cavity and foot occlusion, creased normals, box UVs, a contact shadow) and drops zero-area triangles. The worked example is `src/ricks3/madeExample.tsx` (a steel pot with a rolled rim, band, loop handles and rivets; a brick stove with arched fire mouths, a cap with pot holes, iron frames, soot). Small props may also use the shapes of `src/ricks3/shapes.tsx`; never stack a prop from plain boxes and cylinders: `Lathe` (a profile turned round: pots, kettles, jars, bowls, cups, bottles, lamp shades, knobs), `Tube` (handles, spouts, cords, bars, frames), `Bevel` (rounded boxes: counters, doors, drawers, boards, phones), `Extrude` (a flat silhouette with a thickness: knives, keys, sandals, chair backs, signs, leaves), `Blob` (fruit, vegetables, rocks, bread, cushions, bags); metal pots `metal 0.85 rough 0.25`, ceramics `0 / 0.25`, plastic `0 / 0.45`; write a parts comment over each prop (which shape makes which part). `pack_check` FAILs a world with no modelled prop, more plain primitives (`Cyl`, a cylinder, sphere or cone, a box up to 1.5 m) than modelled shapes, or a loaded file. The second ricks example `videos/ibu-kos-yang-selalu-memasukkan/world.tsx` is the B105 set to read for this. `RicksScene` lights it by default (sun, sky light, a room environment for reflections, a warm grade), so write NO `look` in the `SceneDef` (`toon-line` and `v1` are only for older videos). NO OFF-STAGE (B100): the world never ends inside a frame: a `PHGround` that runs past every frame edge, buildings (`House` from `src/ricks3/stage.tsx`: plaster walls, tiled roofs) behind and beside the set, a lane or a fence in front, a `Ceiling` over a room (seen from inside only); open the aerial and high shots and fix any empty sky or bare edge. THE SET LIVES (B98): `LightPool`, `Glow`, `Dust`, `Steam`, `Sway` from `src/ricks3/alive.tsx` (at least 3). THE TIME OF DAY (B126): the picture shows the hour the narration says; a night story (malam, dini hari, subuh, "jam empat subuh") sets `time: "night"` in every `SceneDef` (a navy sky with stars and a moon, dim moonlight, the cards warm) and its own lamps, fires and headlights are point lights in `world.tsx`. Pass the video's sounds to both scenes (`hits: sfx(story)` in the main and the outro `SceneDef`, B114): the lamps, steam and hanging things answer them. HYPERBOLE (B115): where a line exaggerates (melesat, meledak, kaget setengah mati, terbang ke langit), exaggerate the picture on that word with `src/ricks3/hyper.tsx` the anime way (B115 d: `<ImpactFrame>` round the scene in `index.tsx` on the hit, `SceneDef.hold` a hit-stop, `SceneDef.shake` with a `punch`, a `fly` beat in `act.ts` or `flight` for a prop, `Burst`, `DustCloud`, `Shockwave`, `Trail`, `Streaks`, `Twinkle`, `SpeedLines` over the scene; all drawn on twos), one or two per video, each with its own sound in `sfx.ts`. REACH AND WORDS (B116): a held prop stays within reach (a raised tool beside the head, never above it), two hands at two places use `operate.gripL` so no arm crosses the face, a close-up on a spoken line frames the speaker where he already stands, a walker is tracked, an insert shows the action its word names and an idea that cannot be seen gets an object that shows it (a sign, a gauge's needle climbing). NATURE AND LENS (B117): a long place (a road, a field, a yard) gets a wide establishing shot with `lens(cam, 55 to 65)`; grass is instanced blades in clumps, a tree a crown of overlapping leaf clumps, the sky pale with soft clouds; the worked study is `src/ricks3/RoadsideStudy.tsx`. PEOPLE IN THE SET (B118): the kit grades, fogs and shades every person by the set and gives them a contact shadow; you give them `body` beats where the story bends them (crouch to pick or plant, sit on a chair or the ground, stoop, fall when knocked back), a sitter in a side-on chair with its near arm in front of the body, and things at their feet: every scene sets `underfoot` (B119, `src/ricks3/underfoot.ts`: "grass", "gravel", "soil", "rubble" or "leaves" from its ground, or patches `[{ kind, who?, at? }]` per person and at a hole or a chair), and in each scene at least one person is partly behind a nearer thing. The worked example's camera, acting, words and structure count, but its SET LOOK is pre-B87 (v1): follow B99, B100 and B105 (as `ibu-kos-yang-selalu-memasukkan` does), not its textures; props (3 kinds at least, each at a fixed world position, B85: never placed from `cam.pos`/`cam.look`, B42/B46 k; every shot busy in three depths, B46 j). `cutaway.tsx`, the hook lines, `Pills`, the outro `RicksScene` that replays the first moment (the loop) and the `Captions` size are copied from the worked example's `index.tsx` and `cutaway.tsx` (they are not in the kit). `sfx.ts` exports `sfx(story)` and `music` (a whoosh on every cut, a sound on every state change and pill, B71 a silence before the turn; names and the music track not in the last 10 videos). `plan.ts` carries the `signature-moment:` line. Run `node scripts/styleCheck.mjs <slug>` (its ricks3 branch also reads the camera and the walks) and `python -m klipian.pack_check remotion/videos/<slug>` and fix every FAIL.
4. After the stills and the checklist (3b), look ricks: render `node scripts/ricksRender.mjs <slug> "<wav>"` (from `remotion/`), which mixes and sets about -14 LUFS; paste its line. (`ricksRender.mjs` renders through `render.mjs`, which uses `gl: "angle"` and Remotion's default concurrency: the es balok video rendered correctly like that.) Copy `out/<slug>/<slug>.mp4` next to the WAV (the worktree is removed after the push). That mp4 is a quick look only: the Render button on the Motion page (step 4b makes the project) gives the same picture and the same -14 LUFS sound (`motion.shorts_loudness`) and is the one that lands in the workspace.
Look iso, 2d, text: no render here; step 4b (`--wav`) imports the voice and the Render button on the Motion page gives the video. The WAV and `out/` are never committed; `words.json` is (it is the video's timing).

## 2c. Treatment first (B71, from lemo-opuscar's DIRECTOR.md)

Before any code, and after reading the last 10 videos' `index.tsx` and `plan.ts`, write `remotion/videos/<slug>/TREATMENT.md` (committed with the video, step 4). `styleCheck.mjs` FLAGs a missing one. Exactly these headings:

```
## Benchmark
Learn: <one or two reference works for THIS topic: what to learn (composition, pace, camera, colour, sound)>
Do not take: <their characters, designs, melodies, shots, logos>
## Structures
1. <opening image, the turn, the ending: a few lines>
2. <a different shape>
3. <a third shape>
## Choice
<the number and why; the first idea that comes to mind is usually the cliche>
signature-moment: <beat id> | <the move only this video does, 2 to 4 words>
```

Rules: the three structures differ in opening image, turn and ending (not only in wording); the chosen one differs from each of the last 10 videos on at least 4 of the 6 axes (structure, opening, signature move, camera path, music, ending: `styleCheck.mjs` prints the B71 six-axes line). Copy the `signature-moment:` line into a comment of `plan.ts` (the checker reads it there). In look ricks stage 1 the treatment is written with the story; stage 2 keeps it.

## 3. Build

<!-- contract:rules -->
Design rules that break most often (the import and the style check refuse all of them): NO literal colour (`#hex`, `rgb(`, gradients) in looks iso, 2d and text: only the tokens of the design API (look ricks paints its own colours); EVERY token or component you use must be imported from `"../../src/design/index.ts"`; top text is `TopText`, bottom caption is `CaptionLayer`, never `<Banner>` (look ricks: the hook lines and `Captions` of its example); story.json beats: the first is kind `hook`, a beat of kind `sting`, when there is one, is the SECOND and has the text "Intip yuk!" (optional, B91; never for ricks, and not when `nointip`), the LAST is kind `outro`; a beat's `kicker` needs a `headline` (or leave both out); sound names only from the catalogue and none from the 10 most recent videos; `index.tsx` is a real scene (at least 3 KB), never a stub. Look 2d (B75): NOT one still set with one hero: at least 3 places (another room, a cross section, another side, a zoom; a push over the same drawing is not a place) listed in `set.json` as `"places": [...]`, every beat draws at least 4 moving things (2 not the hero). Look iso (B106): 3 to 4 places too (`set.json` `"places"`, one strip, a whip between them), the hero in its real measures and parts, a door or lid a slab with a thickness (`IsoTurned`), an opened thing a cavity with depth (`IsoCavity`), never contents painted on a front face, objects that never intersect, drawn in the order `isoOrder(things)` computes, never by hand, and a container (bin, tray, drawer, pot) built as floor, walls, contents standing on the floor, a low or clear lip, never one solid box over what it holds, a hinge pin on the door's outer corner (flush at every angle), the end state held to the last frame and the same at frame 0. People: there is no shared character, draw the cast of THIS video yourself (own body shape, hair, clothes, face extras, differing from the examples; same flat two-tone style, B43; look ricks: as `Person` objects in `cast.ts`). Read the example(s) of the look (both, when there are two) and copy none's set, hero, props or people. Assets are generated fresh for each video (B89): draw this video's people, props, set, cut-aways and sounds from the topic alone, never from another video's files; a coincidental match (the same hair style or colour) is fine, taking an existing asset (a person, a prop, a set, a cut-away, a sound) from another video or from the example is not. Look ricks (B90): every `Person` sets `face: "ricks"` (a head wider than tall with a flat top, big oval eyes and a thick brow lying on them, the expression carried by the brow angle, the lid, the eye shape and the mouth).
<!-- /contract:rules -->

Follow the printed brief, steps 1 to 6, as written: it is the instruction, and its hard rules already say how to choose the set, draw the real form, write `sfx.ts` by hand and write the story's `thumb`. Run `npm ci` in `remotion` first when `remotion/node_modules` is missing. If Chrome or the render cannot run, say so and continue without the stills. Its "no push" line is overridden by step 4 below, and its report by step 5 (the brief has no narration or page steps: -create needs neither); everything else stands (write to `workspace/` only through step 4b, never claim a check you did not run).

## 3b. Before you push: the checklist

Tick each with evidence (a command output or a still you opened); fix, then push. A topic that needs people draws its own cast inside the video's `index.tsx` (B43: no shared character, each video new ones, same flat two-tone style); in look `ricks` the cast is `Person` objects in `cast.ts`, and item 3 below reads B46 and DESIGN.md section 13 instead of B44's plain background and 70 to 80 % hero. **Look ricks, add:** (r1) the framing numbers of section 13 f hold in the stills you opened (a head 20 to 33 % of the width in a medium group, 30 to 47 % in a close-up, people 15 to 35 % of the height in a wide, nobody cropped at an edge except on a named object; `node scripts/ricks3Frame.mjs`); (r2) `node scripts/ricks3KitCheck.mts` passes; (r3) the captions are bold white with a black stroke, ONE word at a time, at 70.8 % of the height, instant; (r4) 2 to 4 hues per frame, every head white.

1. **B41 (the hook wins the first second):** the hook claim is big text at frame 0, the first word at 0 s, the main answer held to about 70 % of the duration, the title does not start with "Intip", and the hook text fades back in over the last 0.5 s of the outro so the loop holds (`npm run style-report`: loop PSNR about 35 dB or more).
2. **B42 and B48 (no reuse in the last 10 videos, now for EVERY asset: also effects, sfx choice, music track, colour set, icon, texture, font treatment):** before drawing run `node scripts/styleCheck.mjs <slug> --b48` from `remotion` and fix every FLAG (the set kind, the effects; the music track and the sounds shared above 90 % only bind once the catalog has 30 beds and 100 sound names, until then they print as INFO); then you listed the 10 most recent videos by the commit date that first added each `index.tsx`, grepped their `index.tsx` and `set.json`, and drew every backdrop, set, hook hero, supporting object and prop yourself; the answer lists what you avoided and which video each came from (nothing is reused on purpose now: B43 has no shared cast).
3. **B44 (the feed look):** the hook text is 2 to 5 words at about 120 to 150 px (a black box per line, key words yellow, in the top third); the hook background is a flat low-contrast texture of the hero's own material in the hero's colour family, never plain and never YELLOW unless the hero is yellow (B95), and the set comes in after it; the hero is 70 to 80 % of the width at frame 0 (`style-report` line `hero0`); objects have no faces (only the mascot and the people you draw do); you rendered frame 0 and a 200 px wide copy of it and looked at both.
4. **B36 and B39 (body parts and real proportions):** a body part is drawn in its most recognisable pose, every object is the real thing it names (flat silhouette test), proportions are real, and nothing is drawn inside something solid. **B56 (a whole body part):** a hand is a whole hand (palm or back, thumb, four fingers with joints and nails, wrist), a foot or a face the same, in a sensible pose; you filled the silhouette flat at 200 px for frame 0 and the main beats, rendered a 2x close-up of the part and opened it.
5. **B71 (the review loop, from lemo-opuscar):** (a) one contact sheet of the whole video, a frame every 1.5 s: `node scripts/frames.mjs video-<slug> sheet-<slug> <seconds...> --sheet`, opened as one image (`out/sheet-<slug>/sheet.png`); (b) a 0.2 s strip of the signature moment and of every key action (a fall, a hand-over, a hit, a transition: B68 d asks 0.04 s): `... --strip 12.0:14.0 --sheet`; (c) on the rendered mp4 `node scripts/videoQa.mjs <mp4>` (blank frames, still stretches, loudness, true peak): fix every FLAG or name why; (d) the B71 lines of `styleCheck.mjs` (signature moment, silence before the turn, treatment, six axes) have no FLAG left.

## 4. Commit and push to main (the same rules in the cloud and in the local worktree)

1. `git add` only the video's own files: `remotion/stories/<slug>.json`, `remotion/videos/<slug>/` (it includes `set.json`), `remotion/tests/<slug>.test.ts`. Never `remotion/out/`, never `workspace/`, and never a change to a rule, design or code file that is not the video's own.
2. One commit, message `Video: <title>`.
3. Push, up to 3 tries, because other sessions push to `main` in parallel (their files never overlap):
   ```bash
   git fetch origin main && git rebase origin/main && git push origin HEAD:main
   ```
   Never force-push, never open a PR. If the push is refused three times, say so and leave the commit as it is.

## 4b. Put it on the Motion page (local only)

A video that is not on the Motion page (`/create-motion`) is lost to ian, so after a successful push register it, from ian's checkout (where `workspace/` is), reading the folder from the worktree:

```bash
cd "<ian checkout>" && python -m klipian.motion_register <slug> --videos "$WT/remotion/videos" [--wav "<wav>"]
```

It creates the project (story taken, folder chosen, channel `sebatang-cerita` for look ricks, else `klipian-intip`; `--profile` overrides) and, with `--wav` (stage 2, any look), imports the voice as the narration. It reuses a project that already has the slug. It also works INSIDE a project ian made by hand for the same topic (no folder yet, a draft or a story, not rendered) instead of making a second one, found by the topic text or by the topic the slug was made from, so a story that renames the topic still lands in it (B94), and makes a new project when the topic has none (ian 2026-11-29, B76); the output says "made" or "found", and the check below must show exactly ONE project for the topic. Say in line 6 which: "proyek <id> dipakai (topik sudah ada)" or "proyek <id> dibuat baru". Run it BEFORE removing the worktree (the folder is read from it); the render then needs `git pull` in ian's checkout. Cloud (no `workspace/`): skip it. A failure is reported in line 5 of the answer, never hidden.

**Verify it (ian 2026-11-25: "pastikan sudah masuk ke motion"):** registering is not done until you have SEEN the project. Right after `motion_register`, from ian's checkout, list the projects and confirm one has the slug (print its id and title), e.g. `python -c "from klipian import motion; print([(p['id'], p.get('title')) for p in motion.list_projects() if (p.get('composition') or p.get('slug')) == '<slug>' or slug_of_topic(p.get('topic', ''), '<slug>')])"` (import `slug_of_topic` from `klipian.motion_register`). More than one project listed is a duplicate (B94): say so in line 5, never leave it silent (with `KLIPIAN_PROFILE` set to the profile used, `klipian-intip` unless `--profile` said otherwise). An empty list is a failure: say so in line 5, never claim the video is on the Motion page.

**The pull is ian's, and you say so plainly.** You never pull, checkout or reset in ian's checkout, so the new folder is NOT on his PC until he runs `git pull` himself, and until then the Motion page shows "folder incomplete" and the video is missing from its folder list. Whenever you cannot pull, the answer must tell him in plain Indonesian that you have no access to pull and that he has to (step 5, line 6), with the command in its own code block. Never bury it in a clause.

## 5. Answer

Answer in Indonesian, at most 6 short lines plus the one pull code block, nothing else:
1. `slug` and "gaya: iso/2d/teks, karena ..."
2. `main` + hash
3. the style-check summary line
4. each FAIL/FLAG line (or "tanpa FAIL/FLAG"), and the pieces as "baru: ... / pakai ulang: ..."
5. at most 2 one-line points ian must decide
6. the Motion check and the pull, always in plain words: cloud: "sudah di main; saya tidak punya akses pull di PC ian, jadi kamu harus git pull sendiri"; local: "proyek Motion <id> sudah ada (sudah saya cek di daftar proyek)" and then: "Saya TIDAK bisa pull di checkout kamu (tidak boleh saya sentuh), jadi kamu harus menjalankan sendiri:" followed by a fenced `powershell` block with `git -C D:\github-repos\klipian pull`, and "tanpa pull, halaman Motion bilang folder incomplete dan Load the story / Render tidak menemukan folder"; stage 2: "video jadi: <path of the mp4 next to the WAV>; proyek Motion <id> sudah ada (dicek)" plus the same pull sentence and block. If the Motion check found nothing, say "BELUM masuk Motion: <reason>" instead.

Do NOT print the narration texts (they are in the story; /create-motion step "Voice script" shows them), no /create-motion steps, no file lists, no source lists, no recap of the video.
