# DESIGN-horor.md: the horror look (bodycam, first person)

Read with DESIGN.md for a horror video only. The selected profile says who the character is, what the stories are about and how long they run. This file says how the picture and the sound are made.

**Status (2026-12-25).** The look was chosen from four stills and two 10 s tests and approved by ian on one 10 s video: the look, the camera ("sudah pas"), the subtitle and the voice ("cocok"). A 36 s story followed on 2026-12-26. It is a `-create` look (B201): 15 t says how a video is built.

How to read the marks: **[approved]** ian saw it and agreed. **[measured]** taken from the code or the render of the approved video. **[proposal]** the builder's advice, not tried in a longer video yet; change it when a video shows better.

Contents: [Current spec](#current-spec-by-topic) · [Shared rules that change](#shared-rules-that-change-here) · [15. The look](#15-the-horror-look) · [The worked example](#the-worked-example-sandal-10-s) · [Mistakes already made](#mistakes-already-made) · [Before you hand it back](#before-you-hand-it-back)

## Current spec by topic

| Topic | In force |
|---|---|
| Point of view | One person films with a camera on the head. Only their hands and feet are ever seen (15 a) |
| Body | Neck, shoulders, elbows, hips and knees are real joints. Nothing is glued to the lens (15 b, c, d) |
| Camera | Head first, body after, torch last. No cuts (15 b, e) |
| Light | The torch is the only light you control. Red is far away or danger (15 f) |
| Speech | No narrator. The character whispers now and then, and is silent when the thing appears (15 h) |
| Text | One small line under the torch light, only what is spoken. Never a title at the top (15 i) |
| Sound | Made in code per video, on the same times as the picture (15 j) |
| Fear | The story leads. The ghost shows only in parts, never a clear face or a whole body (15 k) |
| Loop | The picture resets in the dark (15 l) |
| Safety | At most 3 flashes in any second. No gore, no real victims (15 m) |

## Shared rules that change here

The shared guide was written for fact videos. For this look read these lines so:

| Shared rule | In a horror video |
|---|---|
| B7, B8 beat formula, B9 verdict, B10 sources, B27.16 source check | Do not apply. The story is fiction: `claims` is `[]`, no source card, no number presented as true (as B148 for blocky) |
| B12, B29 outro of about 4 s that eases home | Replaced by the reset in the dark, under half a second (15 l). The story JSON still ends with a short `outro` beat with no words: it holds the reset and the seconds after the last line |
| B13, B15, B48, B60 sound names and music beds of the catalogue | The catalogue mood is "nothing dark or harsh", so nothing is taken from it. Sound is synthesised per video (15 j). Its density target does not apply: quiet is part of the look |
| B17, B22, B23 caption box, yellow spoken word, box at y 1720 | Replaced by the subtitle of 15 i. Font stays Outfit, the overlay DM Mono |
| B27.8, B44 wide opening, hero at 70 to 80 % of the width, huge hook text | Replaced by 15 g and 15 i. The hook is the place, the whisper and the wrong detail |
| B33, B40 words per second | Do not fill the time with words. Speech follows 15 h |
| B41 claim as big text in frame 0 | Frame 0 carries the first subtitle line and the voice starts at 0 s. The rest of B41 (a stake, the answer kept back, the loop) holds |
| B71 b one still breath | The breath is made with darkness or a held stare, never a frozen camera: a living head always moves a little |
| B71 a silence before the turn | Holds, and is stricter: see 15 j. The approved test does not follow it yet |

Still binding as written: B24 (safe area), B42, B61, B70 and B89 (nothing taken from the last 10 videos; the kit of 15 n is not an asset), B56 (a hand and a foot are whole and correct), B88 (voice first), B105 (everything made in code, no downloaded model, texture or sound), B135 (the action the voice names is on screen), B136 and B137 (a logical place, built to a person of 1.7 m), B138 (the look comes from the command, not from a profile), B72 (review before the render).

## 15. The horror look

### a. What it is

(ian 2026-12-25: "saya ingin membuat konten horor, bukan edukasi lagi. tapi camera pov jadi hanya kelihatan tangan dan kaki seperti game FPS. lalu bagian yang paling penting style animasinya".)

- Found footage from a camera worn on the head: a wide lens, sensor noise, dark corners, one torch. The viewer **is** the person.
- The person is seen only as two hands and forearms, two legs and feet. Never a face, a mirror image, a shoulder or a chest. Never a cut to a view from outside.
- The place is ordinary and Indonesian, lived in, a little worn. The fear comes from one wrong thing in a normal place, not from a haunted-house set.
- Motion is the look. When time is short, spend it on the camera, the hands and the feet before the props.

### b. The camera is a head on a body

(ian 2026-12-25: "buat kamera lebih natural. perhatikan posisi tangan dan kaki. agar POV lebih akurat"; then "Sudah pas".) **[approved]** The code is `drive()` in `src/horor/gerak.ts`. Keep these values as the reference; 1 unit = 1 m.

1. **The eye turns about the neck, not about itself.** Neck pivot at height 1.43; the eye sits 0.12 above and 0.09 in front of it, so standing eye height is 1.55. Looking down therefore moves the lens forward and down.
2. **Goals, not keyframes.** Write where the person wants to look and when: `[time, speed, yaw, pitch]` in `GAZE`. `follow()` moves a mass to that goal: it starts softly, passes it a little and settles. Never ease a camera straight between two angles.
3. **Order of a turn:** head first, trunk 0.07 s later at 0.6 of the speed and only 55 % of the angle, torch 0.05 s later with more overshoot. A turn where all three arrive together looks like a game.
4. **Speeds.** 6 to 7 for a calm look round, 8 to 9 for a glance, 11 to 14 for a fright. The fastest turn in the approved video is 145 degrees a second **[measured]**. A turn above 320 fails the test.
5. **React late.** After a sound the head starts about 0.15 s later (knock at 2.62, turn at 2.76). A camera that turns with the sound knew it was coming.
6. **Walking** (0.76 m/s, one step every 0.72 s): the head goes 1.8 cm up and down, lowest just after each heel lands, and 2.4 cm over the standing foot. A small jolt on every heel. The head holds its aim while the trunk bobs, so the picture sways and does not nod.
7. **Standing is never still.** Breath, a slow drift (`noise`, 0.4 to 0.7 a second), and a faint shiver that grows with fear. Use smooth noise. Sums of sines have a beat the eye learns.
8. **Fear is one number** (`fear`: 0.35 calm, 1 after the first sign, 1.9 at the end). It scales the shiver of head and fingers and never the size of the turns.
9. **Looking down leans the trunk forward,** or your own feet stay out of the frame.
10. **Fright:** the neck drops about 2 cm and the body goes 5 to 9 cm back. No random shaking.
11. **The lens.** Vertical field of view 97 degrees, barrel distortion, slight colour fringe, noise stronger in the dark, black corners. The shutter is open for half a frame: `Shutter` averages 4 to 14 moments, more when the head turns fast. Without it a fast turn strobes.
12. The camera is level within a few degrees. A turn tips it slightly into the turn. A lasting tilt is only for a person who fell.
13. **The noise decides the file size (B219, ian 2026-12-28).** It is new on every frame, so the encoder can reuse nothing: four videos of 57 s came out at 350 to 481 MB. A horor video is therefore encoded at CRF 23, every other look stays at 18 (`render.mjs` does it by the look; a script of your own passes `crf: 23`). A 6 s sample went from 52 to 14 Mbps with the noise still there **[measured]**; at 26 and 28 it is smeared away and the walls turn smooth. Do not make the noise stronger or finer, and do not remove it to save space: it is part of the approved look. A finished video is not rendered again only for its size.

### c. The hands

1. **They hang from the shoulders** (0.18 m to each side, a little below the neck pivot). Upper arm 0.30 m, forearm 0.265 m; `elbows()` finds the elbow, which points down, out and slightly back. When a goal is too far the hand is pulled in, the arm never stretches.
2. **They belong to the trunk, not to the head.** When the head turns or tips, the hands move through the frame and may leave it. Hands that stay on the same spot of the screen are the first sign of a fake.
3. **Wrists** bend at most 65 degrees on the left and 60 on the right (approved video: 34 and 56 **[measured]**). If a pose needs more, move the hand, not the limit.
4. **The left hand is free.** At rest: half raised, thumb a little up (roll about 0.5), fingers loosely curled. It swings against the walk, comes up open towards a threat, closes when frightened. Every finger moves on its own, a little.
5. **The right hand holds the torch.** It aims at the point the eyes look at, a moment late, and the whole hand travels round the elbow to do so. The beam runs along the barrel.
6. **A touch really touches.** Bring both hands to meet in front of the body, then check the frame of the contact (the palm on the torch head at 6.57 s).
7. Whole hands, always: five fingers with nails, knuckles, a sleeve at the wrist (B56). At rest both hands sit in the lower half at the sides and leave the middle free for the story.
8. **Never an empty fist** (ian 2026-12-26: "bentuk tangan kanan aneh"). `fist()` is cast round a torch: with nothing round in it the fingers show holes and claw. Without a torch use `badan()` and `pose()` of `src/horor/badan.ts`: the right hand is a mirrored open hand whose fingers bend, `jepit: 1` closes thumb and index on paper or cloth (the thing goes at `PINCH.at`), and the same hand with `curlR` about 1.45 closes on a handle (an iron), so the hand never changes shape in the picture; `fist: true` is only for a torch. Look at a close-up of each hand before showing a still. **The same for everybody else in the picture** (ian 2026-12-26: "tangan tukang nasi goreng bentuknya aneh"): another person never gets a hand of one lump. Give them `openHand` and `rigHand` of `lorong.ts` too, mirrored for the other side; every thing they hold hangs on the point between thumb and index (`PINCH.at`) or in the closed fingers, and the test measures their wrists and reach as well. Worked example: `reach` and `SIKAP` in `videos/beli-nasi-goreng-satu-dibikini/cast.ts`.
9. **What a lit place needs** (Seragam, 2026-12-26). In the dark a thing can change unseen; in daylight it may change only while it is outside the picture, and the test proves it by projecting the place at that moment (`shown()` in `tests/bu-ini-seragam-siapa.test.ts`). A thing that is carried moves between places given as functions (hands, board, nail, basket) and the hands are bound to it, never the other way round. When somebody deals with a person who is not there, keep the empty spot in the picture: Ibu first stood too close to the door frame and nobody could see that nobody was there. A person whose face must stay hidden (the seller of Nasi goreng, behind the banner) stays hidden from every spot the camera goes to, also when it leans in: look at the closest frame, a smooth head without a face turns an ordinary person into the ghost.
10. **Lettering in the picture holds still** (ian 2026-12-26: "banner teks nasi goreng kenapa bergerak besar kecil"). A sign painted on a canvas before its font has loaded keeps another font, and because a render uses several pages at once the letters then change size from frame to frame. `Rekam` builds the world only when `useFonts()` says true; keep it that way, and look at 12 frames in a row of every sign or calendar, in the finished file, never only at single stills.
11. **Something big and heavy is held by two flat hands** (Ganti galon, 2026-12-26). The thing has a middle, and the palms sit on both sides of that middle; to turn it over it pivots between the palms and the wrists stay put. To lift from the floor the neck goes down 0.82 m and 0.33 m forward, before the hands arrive and after they let go, or the arms are too short. Weight is shown by a try that fails, a tremble and a breath; lightness by a rise without them. Worked example: `botol` and `side` in `videos/ganti-galon-kok-tiba-tiba-ente/cast.ts`.
12. **A thumb is a thumb** (ian 2026-12-26: "harusnya jari jempol lebih pendek, sekarang telunjuk malah di posisi jempol"). What sticks out of the palm is two bones, about two thirds of the index (50 against 75 mm), thicker than any finger, and open it ends at the knuckle of the index. Its first bone stays inside the ball of the hand. It bends across the palm towards the index, never straight down and never as a stiff rod to the side. `badan()` gives this thumb (`"pendek"`); `"lama"` in `lorong.ts` is only for Adik and the older samples, and `openHand()` for another person gets `"pendek"` as its fourth value. Round something big the thumbs open (`renggang`); something wide is held with the tips on both sides of it (`cubit`, worked example `TUTUP` in Ganti galon), never with fingers that sink in. `node scripts/hororJempol.test.mjs` measures it. Look at every grip from close by: free, knocking, holding, pinching, startled.
13. **Glass and water shaders never give NaN.** `pow()` of a number a hair below zero is not a number, and the blur spreads that one pixel into a black frame, only now and then. Clamp before every `pow`, and look at one still for every second of the whole film.

### d. The feet

1. **They are under the body.** Standing, one foot about 0.27 m in front of the hip line and the other beside it. The first test had them 0.56 to 0.87 m ahead of the eye: that is a person on a chair.
2. **They are mostly out of sight.** Looking ahead (pitch about -0.4) no foot shows, or only a toe for a moment in a step. They appear when the person looks down: about -0.66 while walking, -0.84 while standing. **Do not push them into the frame to prove they exist.** Plan a reason to look down instead: about two or three times in 10 s.
3. **The step:** the heel lands first with the toes up, the foot stays planted on the floor, the heel lifts and rolls over the ball, the leg swings through. A planted foot does not slide (0.000 m **[measured]**, limit 0.02).
4. Knees bend forward, hips at 0.96 m. Trousers end above the ankle and no skin comes through the hem.
5. The step sounds and the planted feet use the same times.

### e. Shots without cuts

- The video is one take. A new "shot" is a new place to look. Aim for a new look or event every 0.7 to 1.5 s, and one held look of about a second before the last fright.
- Hide every change of the set (a thing appears, moves, vanishes) while it is out of frame or dark. Nothing pops in while the viewer looks at it.
- **Two ways to change the world:** look away and back, or lose the light. Use each at most twice in a short video.
- The way back shows the change first in the edge of the frame, then the eyes go to it.

### f. Light and colour

1. **The torch** is a narrow cone with a fairly hard edge, warm white. Outside it things are nearly black but not empty: a weak blue night fill, a small bounce on the hands, a small light on the own legs. If the viewer cannot tell where the walls are, the fill is too low.
2. **Things close to the torch get less power** (a wall beside you, the floor at your feet, pale skin). Otherwise they burn out to white and the noise and texture vanish. Handled in `drive()` with `s.power`.
3. **Light that comes back glares** for about a quarter of a second (`glare`), as a camera needs time to adapt.
4. **Red** is for one far lamp and for danger, never decoration. Eyes and pale skin are the only other bright accents.
5. Everyday colours elsewhere: green oil paint below, cream wall above, brown doors, checked tiles. Saturated enough to read on a phone.
6. **A part of the ghost must be readable in one second:** a pale hand on a dark ground, a dark shape in front of something lighter.

### g. The place and the first second

1. A real floor plan: doors lead to rooms, the corridor ends somewhere, cables run along the ceiling, things stand where people leave them (sandals by the door, a broom, a water jug, a calendar). B136 and B137 bind.
2. **Three depths in the first frame:** the own hand near, the objects of the rule in the middle, something unclear far away.
3. **Frame 0 is already lit and moving,** with the first words of the whisper.
4. Every object the story needs is seen once in its normal state before it changes. The viewer must be able to say what is different.
5. Each video has its own place, own colours, own objects and own apparition. The corridor with sandals is taken.

### h. The character speaks, there is no narrator

(ian 2026-12-25: "oke jadi tidak ada narasi. adanya si karakter tersebut yang berbicara sesekali sesuai keadaan".) **[approved]**

1. **They speak to themselves,** in the moment, in a whisper. Never to the viewer, never about the past in full sentences, never explaining the story.
2. **Never say what is on screen.** "Tadi... nggak ada." works because it says what is *wrong*. "Ada sandal di depan pintu" does not.
3. **Four kinds of line:** the rule ("Kata Ibu kos, jangan hitung sandalnya"), the doubt ("Tadi... nggak ada"), the plea ("Nyala, dong"), and breath without words.
4. **How much.** The approved 10 s has 11 words and 4.6 s of speech **[measured]**. Treat that as the ceiling, about one word a second. In a longer video at least half of the time has no speech **[proposal]**.
5. **Silent when it appears.** The last words end at least one second before the apparition. No scream, no line on it.
6. **Lines finish before a loud event,** or are cut by it on purpose. The rule ends at 2.55 s, the knock comes at 2.62 s.
7. A line may be answered by the world: "Nyala, dong" ends and the torch comes on.
8. Everyday spoken Indonesian: "nggak", "dong", short, unfinished. The profile sets the person, the age and the dialect.
9. **Other people may talk with them** in a story of 30 s and more. Each speaker is a separate take, has a place in the room (side, distance, echo) and is heard from there. Subtitles stay the same for everybody; who speaks is clear from the picture or the sound. The one who films speaks normally at first and whispers only with a reason. **[proposal]**

**The voice text** (voice first, B88) goes out as separate copy blocks, each with its label above it. The voice comes from the profile; the test used `Enceladus` in Google AI Studio. Style instructions that worked:

```
Speak Indonesian as a frightened young man alone in a dark boarding-house corridor at night, whispering to himself while he films. Not a narrator, not reading aloud. Very quiet, close to the microphone, breathy and hesitant, with uneven pauses. Leave about two seconds of silence between the lines.
```

Change the person and the place for each story, and add one short note per line about its feeling. No tags in the script. Ask for a new take when it sounds read aloud.

**When the wav arrives:** keep it outside `src/` (the test: `docs/horor/ucapan.wav`; a wav in `src/` ends up in the skill zips). Find the words with faster-whisper, cut the recording into lines, and give each line its moment in the story (`SAID` in `gerak.ts`: cut, time, level, words, end). The pauses of the recording are not kept. Keep real breaths: the same person's breath is better than a made one. Where the time of a line and an event clash, move the event. Say in the report when a line was left out.

### i. Text on screen

(ian 2026-12-25 on big capitals at the top: "subtitle diatas kurang cocok"; on the version below: "Cocok".) **[approved]**

1. **Only what is spoken,** at the time it is spoken. No title, no hook text, no label, no "part 2". The hook line for the feed belongs in the upload title.
2. One line, Outfit 600, 62 px, off-white `#f4f1e6`, a soft black glow, no box and no coloured word. Sentence case with the pauses written: "Kata Ibu kos..." then "jangan hitung sandalnya."
3. **Place:** centred at y 1420, in the dark just under the torch circle and between the hands. It stays there for the whole video. At most about 24 characters; a longer line is split in time, not in two rows.
4. The line leaves when the next one starts or within 0.2 s of its last word. **No text while a part of the ghost is the subject of the shot,** unless someone speaks.
5. **The camera overlay** (a blinking REC, a date and a running clock) is DM Mono 34 px and stays inside the safe area (B24: x 60 to 930, y 120 to 1730). It never carries story text. The clock runs in real seconds and starts again with the loop.
6. Check the subtitle on a still of every line: it must not lie on a finger, the torch or the bright floor.

### j. Sound

Half of the fear is here. The kit `src/horor/suara.ts` makes everything from noise and sines; the times come from `AT` in the video's `cast.ts`, so picture and sound cannot drift apart.

1. **Layers:** the room (air that never holds one note), the own body (steps, breath, heart), the world (knock, rattle, hinge, wet feet), the dread (low tones that beat against each other) and one hit at the apparition.
2. **Sound tells it before the picture does.** Knock, then the turn. Creak, then the door. Wet steps in the dark, then the footprints.
3. **Everything has a side.** The right door is on the right, the left door on the left, the steps come nearer from the left. The own sounds are in the middle and dry; far things have more echo.
4. **No music.** The dread rises after the first sign and **stops dead** when the light goes.
5. **One loudest moment,** the apparition. In the approved mix the hit and the knocks are both about -13.5 dB on average and the whisper about -20 to -23 dB **[measured]**. Knocks slightly under the hit is better.
6. **Before that hit, half a second with no new event** (B71 a) **[proposal]**. The test still has two torch clicks and a breath there. In the next video let the bed fall away in the black and let one breath stop.
7. **The whisper is close:** cleaned below 90 Hz, compressed, almost no echo. The corridor drops a little under it, about 3 to 1 with a slow release. After the mix run faster-whisper on the final sound: every line must be recognised. "Tadi" was lost under the creak until it was raised by 4 dB.
8. A person does not breathe in while they speak. Remove made breaths that overlap a line.
9. **Level:** the render brings the whole video to about -14 LUFS, its peak as in ricks and blocky (measured -14.2 LUFS, -0.5 dBTP on Mati lampu, B201); the mix itself is about -16. The approved file measures -16.5 LUFS and -1.3 dBFS **[measured]**. It must also work on a phone speaker: a low tone alone is not heard there, so every fright has a part above 500 Hz.
10. No sound rings over the loop as a click; tails that pass the end continue at the start.

### k. How the fear is built

(ian 2026-12-25: "konten horor nantinya tidak melihatkan hantu yang jelas depan muka, tapi lebih ke cerita dengan hantu muncul sedikit sedikit ... jadi viewer lebih mengikuti ceritanya".) **This binds every new video:**
- **The viewer follows a small story:** a chore, a question, a talk between two people. The fear is in what does not fit, not in a figure that jumps up.
- **The ghost is seen only in parts:** a hand, a back, feet, a shadow, a reflection, a voice. Never a clear face to the camera, never the whole body in the light. The whole outline at the end of the 10 s test is the past, not the model.
- **Each part has an excuse at first** ("tangan Ibu dingin banget"). The excuse breaks later.
- **The turn is a sentence or a detail** that changes the first scene, about 65 to 80 % in, followed by two or three seconds of near silence. A loud hit is optional.
- **Play fair:** at least two signs are on screen or in the sound from the start, and a second viewing finds them. The side a voice comes from is a sign too.

Two shapes work. *The talk* (the first choice): a normal line, a sign with an excuse, a sign without one, the sentence that turns it, silence, the loop. *The rule* (the 10 s test):

1. **The rule.** One short, odd, everyday prohibition in the first 2.5 s. It names the object to watch.
2. **A normal look** at that object, without comment.
3. **A distraction** (a sound on the other side), and the world changes behind the viewer's back.
4. **The first sign:** the object is wrong. The character doubts, does not explain.
5. **It comes closer** while the light is gone: only sound.
6. **Partial view:** a hand, two eyes, footprints. Wrong but not whole.
7. **The consequence,** using the same object: the sandals are filled. (The test then looked up at the whole outline; a new video stops before that.)
8. **Dark, and round again.** Nothing is solved, nothing is explained.

Rules for both:
- One idea per video. All signs belong to the one oddity.
- A part of the ghost stays about a second, moves slowly or not at all, and never runs at the camera.
- Each sign is a little nearer than the one before.
- For 30 to 60 s use the same shape with two or three signs between steps 4 and 6, each in a new part of the place, and a quieter stretch before the end **[proposal]**. Do not stretch the 10 s events.
- The person acts as a person would: turns to a sound, hits a dead torch, steps back. If a viewer asks "why does he not just leave", the story needs a reason in the picture.

### l. The loop

1. The last look ends as the torch dies. In the dark the whole world returns to the first state (`CUT`, 9.72 s in the test) and the torch comes on just before the last frame, so frame 0 follows the last frame.
2. All state is a pure function of `story(t)`; time after `CUT` is already the next round (-0.28 to 0).
3. The first subtitle is already on in that last quarter second, the voice starts on frame 0.
4. Check: last frame and frame 0 side by side, and the sound across the seam.

### m. What is not allowed

1. **At most 3 flashes in any one second,** counted as drops of the picture's brightness, taps on the torch included. Fast flashes can harm viewers with light-sensitive epilepsy. The approved test has 4 between 5.97 and 6.92 s **[measured]**: use one flicker fewer in the next video.
2. No blood, wounds, bodies, self-harm or harm to children and animals.
3. No real case, victim, address or named place; no claim that it really happened. The overlay is a style, the description says it is fiction.
4. No religion or ethnic group as the source of the fear. A folk belief may be a rule in the story, told without mockery.
5. No loud hit without a build-up. A fright that the story did not earn is noise.

### n. The kit and what belongs to one video

| File | What it is | For a new video |
|---|---|---|
| `src/horor/gerak.ts` | `follow`, `noise`, `drive` (body, camera, hands, gait); `AT`, `GAZE`, `LEFT`, `RIGHT`, `SAID` | Keep the body. Write new times, looks and hand poses |
| `src/horor/lorong.ts` | `NECK`, `openHand`, `fist`, `foot`, `rigHand`, `step`, `elbows`, the torch and the `ps1`, `bodycam`, `tinta`, `lempung` materials, **and** the corridor, sandals and apparition | Keep the body parts. The place, objects and apparition are new |
| `src/horor/badan.ts` | `badan(sleeve, trousers)`, `pose`, `jepit`: the body for a lit place without a torch | Use for every scene without a torch |
| `src/horor/Rekam.tsx` | the bodycam lens, the overlay, the subtitle (`Shutter` and the lens shader are in `Horor.tsx`) | Keep |
| `src/horor/suara.ts` | filters, `alat()` (the effects and their echo), `campur()` (the voices and the mix) | Keep; write new events in the video's `sfx.ts` |
| `src/horor/ibu.ts`, `ibuGerak.ts`, `genggam.ts` | the house, Ibu as an outline, `you()` (the body that films), the solved grip | Keep the people and the grip; the place is new |
| `scripts/hororSuara.mjs` | the sounds of the 10 s test | Example only |
| `scripts/hororVideo.mjs` | renders the 10 s test | Example only |
| `scripts/hororTubuh.test.mjs` | the body check | Run after every change of movement |

The body kit and the test's place sit in the same files today. The first work of the second video is to separate them, so that a new place does not mean a copy of the body.

The left hand's sleeve, the trousers and the footwear may stay the same for one recurring character when the profile says so. Otherwise they change (B70).

### o. Commands (from `remotion/`)

```bash
node scripts/hororTubuh.test.mjs                      # wrists, reach, planted feet, speed of the head (about 1 s)
node scripts/hororVideo.mjs bodycam sheet 0,40,142    # stills of these frames on one sheet
node scripts/hororVideo.mjs bodycam audio             # the mix only
node scripts/hororIbu.test.mjs; node scripts/hororGenggam.test.mjs   # Ibu's body, the grip
node scripts/hororIbu.mjs [genggam] sheet 60 120 5 420:760:330:430   # frames from, to, step, crop; then: video (no sound yet)
node scripts/hororVideo.mjs bodycam video             # sound and picture: out/horor/bodycam/horor-bodycam.mp4
```

Look at stills first; the full render takes minutes because every frame is drawn 4 to 14 times.

### p. Not done yet

- `-create horor` is wired (15 t), but no video was made with it from the start yet. Outside the repository (the skill zips) it was never tried.
- One living person exists (Ibu, 15 q), only as an outline from about 2.5 m. Closer, her toes, hair from the front and grip on a candle are not good enough yet.
- Approved at 10 s and at 36 s with two speakers. Longer videos, stairs, outdoors and a phone light in place of the torch are untested.
- The skin still looks slightly like a game. Pores and small creases are the next thing to improve.
- The subtitle's place is inside the measured YouTube area. TikTok and Instagram are not checked on a phone.
- PS1 + VHS, ink and clay were tried and not chosen. Their materials stay in the code as samples. Do not mix them into this look.

### q. Another living person on screen

(ian 2026-12-25, choosing the outline from three versions of Ibu, then on its 8 s motion test: "Sudah pas".) **[approved]** Code: `src/horor/ibu.ts`, `src/horor/ibuGerak.ts`, composition `gerak`.

1. **A living person is a dark outline in front of a lit room.** A candle or lamp stands behind them, so hair, shoulders and sleeves get a bright edge and the face stays unreadable. They must feel safe and real: the wrong thing is somewhere else.
2. **Keep the other two versions for other uses [proposal]:** a lit body with the face lost in the dark reads as the ghost itself, so use it only when the person is not who they seem. A soft visible face looks most like a doll: under a second, never the main shot.
3. **The body tells what the face cannot.** Stopping, a head that turns to one spot and stays, a hand to the chest, half a step back.
4. **Order of a turn:** eyes and head, then the chest, then the hips; the feet step one at a time and the skirt trails behind. Never spin a figure on the spot.
5. **Feet first.** Write the footfalls (`FALLS`); the hips follow from them, the knees and elbows are solved. One foot is always on the floor, a planted foot does not slide, a swinging foot goes round the other one.
6. A raised arm shows its elbow outside the outline. A forearm folded in front of a dark body looks cut off.
7. Standing is not still: breath, weight on one leg, a small drift of the head.
8. Everyday details make the outline a person: a crooked bun, loose hairs, a sloping shoulder, a house dress with folds.
9. The flame answers the body: it leans when someone passes, and a light goes out once, not in flickers.

### r. A touch out of the dark

(ian 2026-12-25 on the second 9 s test: "Sudah pas".) **[approved]** Code: `src/horor/genggam.ts`, composition `genggam`.

1. **The grip is solved, not posed.** The palm comes up until it touches, then every finger joint closes until it touches (about 1 mm deep). Your own fingers close together while they are held.
2. **The arm needs a dark place to come from,** such as the open door of an unlit room. An arm that ends in the air or goes into a wall is the first thing people see.
3. Contact first, fright 0.15 s later: the hand is pulled, then the head turns to it.
4. The held hand comes nearer to the eyes for the second look. A tug that does not get free says more than a squeeze.
5. Cold skin: grey-green, wet shine, dark nails, no sleeve. It needs its own soft light, or it turns black beside warm skin. Light the side that faces the camera too, or the thumb goes dark.
6. A small gesture must read on a phone: the stroking thumb crosses the back of the hand in about 0.8 s, starts only when the eyes have arrived, and is solved again along the way so it never leaves the skin.
7. In a dark room nothing glows by itself. An unlit candle gets no light of its own.

### s. Found while building the first 36 s story

(ian 2026-12-26 on the finished video: "Sudah pas".) **[approved]** Code: `videos/mati-lampu-tangan-ibu-dingin-b/cast.ts`.

1. **The light must not find somebody before the story does.** Look at every still in which the torch passes a place where a person waits.
2. **A hand that wants something shows the hold.** Raka reaches for a drawer and is stopped; a tug without a goal says less.
3. **A mark on the body beats an empty place.** When the lamp comes on, four wet stripes on his hand prove what the darkness hid. Draw such marks in the skin itself; drops laid on top look like burns or lumps.
4. **Silence is part of the mix.** After the sentence that turns the story nothing sounds for about 0.7 s (only the heart follows). That sentence is louder than everything until the lamp.
5. **Measure the bed without the voices** for every half second. One bad value made all effects silent while the voices played on; `done()` in `suara.ts` now stops with an error.

### t. How a `-create horor` video is built

(B201, ian 2026-12-26: "Ya, sambungkan".) The command is `-create horor "<topic>"`, first without and then with the voices: `-create horor wav="<path>, <path>" "<topic>"`. The worked example is `videos/mati-lampu-tangan-ibu-dingin-b/`.

**Stage 1, the story and the voice texts.**
1. Write the story by 15 h and 15 k and the profile. First a table (seconds, picture, sound, line) with the signs a second viewing finds; it goes into `docs/horor/<topic>.md`, committed with the story.
2. The story JSON: `"look": "horor"`, `"music": {"track": "none"}`, `claims` `[]`. A beat is one step of the story. Its `narration` holds the spoken lines, one per row, each with the name of who says it: `Raka: Bu? Mati lampu, ya?`. The name is one word. Every beat but the outro has a line; a silent stretch belongs to the beat before it. The beat of the turn has kind `result`, the last is the `outro` (the reset, 15 l).
3. The answer holds one section per person: voice, style instructions, script (SKILL stage 1).

**Stage 2, the picture to the voices.**
1. `new-video` makes the folder; delete its `plan.ts` (the times are in `cast.ts`) and write the test of step 7 in place of the made one. Save each wav as `videos/<slug>/<name>.wav`, the name in lower case. They are committed: `sfx.ts` cuts the lines out of them at every render.
2. Find the words of each wav with `scripts/ricksWords.py`, once per person, with only that person's lines as the text. Outside the repository: `kit/timewav.py` with a small story of that person's lines. If the recognised words belong to another person, the files were given in another order: swap them and say so.
3. `cast.ts`: `PANJANG` (whole seconds), `AT` (the moments picture and sound share), `SAID` (who, cut, at, level, words, until), the world and one function that puts everything at the second t. The recording's own pauses are not kept (15 h). Then give the beats of story.json these times, in both copies.
4. `sfx.ts`: `sfx` returns `[]`, `own` makes the effects with `alat()` and mixes the voices with `campur()` of `src/horor/suara.ts`. `DEKAT` is the one who films, `jauh(left, right)` is somebody in another room.
5. `index.tsx`: `<Rekam make said start>`. It draws the lens, the overlay and the subtitle. Nothing else is written on the screen.
6. No `set.json`: the place is built in the video's own files. B42 still applies.
7. A test like the example's: wrists, reach, head speed, contact, the lines of the story are the lines that are heard, no FAIL in the style check.
8. Look at it in the order of "Before you hand it back". `node scripts/ricksRender.mjs <slug>` (no wav) makes the quick look at about -14 LUFS; the Motion page gives the same. Outside the repository: `node scripts/instant.mjs <your-folder>` (no wav), and the zip you hand back holds the wavs in the video's folder.

**On the Motion page** a horror video has no voice to import or match: the voices are in its folder, and the page refuses a wav.

## The worked example: sandal, 10 s

`src/horor/`, composition `bodycam`. Copy its craft (timing, body, light, mix), never its place, objects, words or apparition.

| Time | Picture | Sound | Whisper |
|---|---|---|---|
| 0 to 2.6 | Walks, looks at the floor, then up; sandals by the doors, a white cloth far away | Steps, room | "Kata Ibu kos... jangan hitung sandalnya." |
| 2.62 to 3.8 | Turns right; the handle rattles | Three knocks, rattle | |
| 3.95 to 5.2 | Turns back; a pair of sandals that was not there, toes to the camera | Hinge on the left, dread starts | "Tadi..." |
| 5.2 to 6.3 | Looks left; a door opens slowly | Creak, buzz of the torch | "nggak ada." |
| 6.3 to 7 | Dark; hits the torch twice | Dread stops, wet steps, heart | "Nyala, dong..." |
| 7 to 8.1 | Light: a pale hand and two eyes at the door, footprints, the sandals nearer | Breath, fingers on wood | (a shaking breath) |
| 8.1 to 8.8 | A blink of dark; looks down: feet stand in the sandals | The hit at 8.45 | none |
| 8.8 to 9.4 | Looks up: a black outline, two eyes; the cloth at the end is gone | Strings, breath | none |
| 9.4 to 10 | Dark; the world resets; the torch comes on | Click, room | first line again |

## Mistakes already made

| Seen | Rule now |
|---|---|
| Feet far in front, as if sitting | 15 d 1 |
| Arms turned with the head, glued to the screen | 15 c 2 |
| Camera turned about the lens and stopped dead | 15 b 1, 2 |
| Thumb pointing down in the resting hand | 15 c 4 |
| Palm waved beside the torch instead of hitting it | 15 c 6 |
| Near floor and wall burnt to white; a white spot of the leg light on the floor | 15 f 2; keep the leg light close to the body, out of the mirror angle |
| Own feet too dark after that was fixed | 15 f 1: check a still that looks down |
| The left hand hid the pale hand at the door | 15 c 7: check the hands on every still that shows a sign |
| Big capitals at the top covered the corridor and read as a title | 15 i |
| Text told the next event before it was seen ("BERTAMBAH SEPASANG") | 15 i 1, 15 h 2 |
| The scare was quieter than the knocks | 15 j 5 |
| A word lost under the creak | 15 j 7 |
| REC and the clock outside the safe area | 15 i 5 |

## Before you hand it back

1. `hororTubuh.test.mjs` passes, `npx tsc --noEmit` shows nothing in `src/horor`, and the video's own test passes.
2. One sheet with a frame every third of a second, opened and read as a story without sound: is it clear what is wrong and when?
3. A strip of every frame through each fast turn, the torch hit, the blink before the apparition, and the loop (last five and first five frames).
4. On stills: every subtitle, every sign, every look down. Hands whole, feet planted, no skin through cloth.
5. Flashes counted (15 m 1). Text and overlay inside the safe area.
6. The mix: loudness and peak measured, every line recognised by faster-whisper, the hit louder than anything else.
7. File: 1080 by 1920, 30 fps, AAC sound, the planned length.
8. Say in the report what cannot be judged from stills and numbers: the feel of the movement and of the sound. ian watches it once on a phone with earphones and once on the phone's speaker.
9. Every revision ian asks for becomes a rule here, or in the profile when it is about the character or the story.
