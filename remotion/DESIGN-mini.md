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
| Place | One growing set in daylight. Use the painted Mini × Ricks treatment, option C (16 d) |
| Objects | Richest detail on the subject, readable supporting shapes, quieter distance (16 e) |
| Motion | Planted feet, shared grips, continuous changes of support, reactions after contact (16 c, e, i) |
| Scale | Always tiny men beside things of their real size, in a small and in a big topic (16 e2) |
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
1. A small wish and its trouble, said to "kamu" in one breath: "Kamu cuma mau beli bakso, tapi gerobaknya di seberang jurang." At most ten words. The word that names the trouble ends by 3 s, the first "Jadi kamu" starts by 4 s.
2. Problem > solution > problem. Every new problem is caused by the last solution or is what it left open. "Tapi" or "Eh" opens a problem, "Jadi kamu" opens a solution. A true event may prove a step ("Ini beneran dipakai di Niagara").
3. One thing in danger stays in the picture and gets worse at every problem: the ice shrinks, the bakso queue grows. Choose a visible measure of that change. Plan its initial, intermediate and last state before the reveal. Compare the three pictures at a similar scale. If the wide shot makes the change too small, cut back briefly at a natural pause. Restore the starting state at the loop.
4. "Padahal niatmu cuma …" names what it became; that word falls at 93 to 96 %.
5. One last, small, funny problem leads back to the first frame: one sentence of at most eight words, straight after the reveal. No sentence announces it ("Tinggal satu masalah" tells the viewer that the story is over).

The title, the hook, the tags and the script never say what it becomes before that sentence. A title has the shape "Niatnya Cuma …, Kok Malah Jadi Begini", or another shape of the profile.
Five to seven problems fit 60 to 80 s; at 40 s take three or four and keep the shape. About 2 words a second. From one problem to the next at most 10 s. A true event is one sentence. When a story is too long, take out the pauses first, then the step that changes the picture least.
Say only what a source says, and write down in `TREATMENT.md` what the picture simplifies. When the order of the story is not the real order of work, never say that it is.

### b. A topic that fits
Every part answers a problem the part before made, every problem is a movement (melt, snap, sag, lean, twist), and everybody knows the final shape. Take the structure of a reference, never its words, place or people. A topic that is only a list of parts does not fit.

### c. The men
- `builder("BALOK MAINAN", i, group, civil?)` from `src/mini/tukang.ts`. `i % 5 === 4` wears the white helmet: the foreman, "kamu", always the same man. The crew wear yellow. `civil` is the shirt colour of somebody who does not work there: hair in place of the helmet.
- The man is our own design. Never add studs, a logo or the face of a known toy brand. He stays as he is in the bridge video, also for a channel that uses the look regularly (ian 2026-12-28).
- His track is a list of `Key`: time, place, turn, act, hop. Acts: `up idle cheer push pull hug fly duck hold sit`.
- Keep the rigid joints. During a pull, carry or handover, drive both the hand and the held end from the same grip in world space. A bar across two claws can carry a line at its midpoint. Move the grip or the worker's footing to stay within reach. Keep the load attached through arrival, then release and react.
- When a worker changes support, end the old path where the new path begins. Match height, heading and speed at the join. Show feet touching, the body taking the weight, then the hands letting go. Check consecutive frames against nearby travel within the shot.
- For a seated figure, swing the straight legs from the hip while lowering the pelvis. Move the load from the sole to the hip. Apply the supporting part's rotation and translation to the complete pose. Check the level surface and both extremes of a tilt.
- Drive the stride from distance on the supporting surface. Hold the planted heel or toe fixed relative to that surface until it lifts. Include acceleration and braking. Cut between stretches if a full crossing would require sliding. Settle before the next scene. A camera cut may skip distance.
- Everybody reacts to a problem before anybody solves it. Give the closest witness time to look, recoil and hold. Try two to four frames of shoulder rotation for a sudden change of pose. Stagger followers by what they can see. Preserve the toy proportions and the punch of the joke.

### d. The place
A real place in the sun with things from daily life, not a grey studio. It stays one place. The last wide shot holds every solution.

**Mini × Ricks, option C.** Use a bright painted world with the Mini figures and camera. The morning market in `videos/penjual-nasi-goreng-yang-memba/` is the reference for light, material and construction. Use the fridge example for a small object in a room or on a terrace and the bridge example for a landscape. Choose scenery and colours that belong to the current place.

- Use warm sun, cooler fill, broad steps of light and shade, contact shadows and a thin contour on useful edges. Keep the faces, claws, fine wires, particles and translucent surfaces clear of extra outlines. Mark changing tube geometry with `userData.noLine` before the first draw. A stale outline can remain behind a moving rope.
- Build the nearest supporting objects in readable pieces. Give a cart its frame, trim, wheels and glass, a building recessed windows and awnings, a road staggered pavers with small variations in tone. Set paving on the ground, including along the edges.
- Use broad painted patches with restrained grain. Follow material structure with strata and short cracks in rock, worn patches on soil, ripples along the current and foam around obstacles. Reduce the contrast of distant shapes and soften them with air and focus. Check that the sky and the horizon stay continuous through camera moves.
- The fridge and bridge use the optional `dressing` component of `Mini` for `DeepCtx`, `Inkify` and `Richify`. The geometry and procedural maps live in the episode. Keep text and captions outside the colour treatment. Check old-photo inserts separately.

### e. Objects (ian: "perdetail lagi bentuk objek-objeknya")
- Give the subject of the current action the strongest light–dark separation, colour contrast and sharpest material edges. In a wide shot, clear a space around its silhouette. In close shots, reveal joints, fasteners, wear and restrained reflections. A supporting prop can take focus when the voice names it. Return focus to the build for the reveal. Check at 200 px wide.
- For a fall or collision, choose a contact frame and point on the actual surface. Solve for the first touching edge including rotation and deformation. Start the material response there and let the object settle continuously.
- No plain shape. Each object shows how it is made: screws and washers, rust below them, clips, ticks on a dial, cracks and air needles in ice, wires in a cable.
- No smooth plain colour on a near thing. Wood shows grain and knots along its length, concrete joints, stains and cracks, metal brushing and rust, paint chips. One painted sheet with four fields does it for a whole set: `videos/niatnya-cuma-mau-jualan-es-teh/bahan.ts`. Compare with frames of the fridge and the bridge **before** the full render.
- Leaves are facetted lumps with a light top and a deep green underside, in layers: bushes, broad trees, tall narrow trees, blue hills. Flat round discs and pale grass look unfinished.
- A drink in a glass: the liquid runs from light at the top to dark at the bottom, the glass is a thin clear shell with a bright rim and one narrow highlight. An even, opaque colour reads as a plastic cup; a white shell washes the drink out.
- Bolts and other tiny parts get no ink contour (`userData.noLine`): the line is wider than the bolt and turns it into a black dot.
- `src/mini/rinci.ts` has worn zinc, foam, an ice block, printed plates, plaster, leaves and what lies round a building site; `derek.ts` the site's materials and a crane. Add new parts to the video's own folder.
- Printed words are measured and fitted inside their plate (`plate`), and a plate on a round thing is curved with it.
- **Printed words never tremble (ian 2026-12-28: "teks bakso di gerobak sepanjang video bergetar").** A texture is painted once, so the font must be there first. The render works in several browser tabs; a tab that paints too early keeps another font, and the letters change shape and size from frame to frame. `<Mini>` and `<View>` build the world only when the fonts are loaded, and `plate` and `dialMap` stop with an error when they are not. Lettering a video paints itself goes through `plate`, or is made inside the world that `<View>` builds.
- **A thing that carries words does not shake.** A running machine shows it is alive with its handle, needle, smoke or drops, never by trembling its body under a printed plate.
- A see-through hero needs more colour once something yellow stands behind it. Check its silhouette against each new background as the build grows.
- In a cutaway, remove the foreground parts that hide the action, including low sills. Where a clipping plane or a moving paint edge reveals a surface, exclude that surface from the extra outline pass or clip the outline too. Check the first, middle and last frames of the reveal for stray edges.
- For repeated contacts like dripping or pumping, share a list of contact times or a cycle between the picture and sound. Put the ripple and plop at contact and the pressure beat at the bottom of the stroke. Let the last impact settle before the witness celebrates.
- Things that stand behind the scene are hidden when the camera goes round to the back.
- Flat glossy faces turn white in the sun: half-matt plastic, `clearcoat` low.

### e2. Scale: tiny men, real things (ian 2026-12-30: "skala kuli kecil dibanding objek")
- Things keep their real size, everybody is a toy: the crew, "kamu", the sellers and the crowd, all with one factor. Never a man at 1:1 with the thing he builds. This holds for a building or a street too, not only for a block of ice.
- Measures that were approved in the look: a table is as high as a man, a drinking glass is more than half a man, a jar or a motorbike is higher than he is, a storey is about five men.
- A man who would vanish behind a counter stands **on** it, beside the goods. Leave a gap between the goods for him.
- Smaller men need more of them and a closer camera. Three to four times as many people fill the same floor. After each wide shot comes a shot in which a man is at least a tenth of the picture's height.
- Scale the man, his stride, his hop and what he carries together. Give his places in the size of the world, never in his own.
- A vehicle or machine that a man would steer alone is worked by the crew together: one on the seat, one on each pedal, two on the lever, the rest on the rack. That keeps the real size and gives every man a task.
- The kit's man is 0.48 high with his helmet. In a world of one unit = one metre with storeys of 1.6, scale the whole crew and the crowd by 0.7 (one constant for both).
- Test: put one frame beside a frame of the fridge and of the bridge video. The man must look as small as there.

### f. A big thing (bridge, tower, dam)
- A readable man stands in the same picture. The widest shots show the men only as dots, so a close shot of them follows.
- A true event gets its own old photo: a frame, sepia or grey, and `Plate` with "PLACE, YEAR". Never the story's own men in it. At most 4 s, and something new happens within 2 s. A camera that only keeps pace with a man looks still: go nearer to his face, or cut to what he looks at.
- A camera that runs along the thing stays between its cables or beams, so nothing crosses the man.
- Keep the main witness and the cause visible together from just before impact through the reaction. Check cables, rails and foreground parts against the face at the extremes. Size droplets and debris against the nearest head.
- A vehicle that rolls: the wheels, pedals and chain turn from the distance on the road, never from the time. A mark on the rim (a red patch) lets the viewer count the turns the voice names.
- On something that sways, a close shot of a man rides along with the sway (`geser` added to the eye and the look-at); in the wide shots the camera stands still, so the lean is seen.
- A look down from a great height stands almost straight above the man, a little to the far side of him: then he and the thing far below are both in the picture, and a big bright thing (a striped parasol) marks the place down there.
- The sun's shadow box follows each shot. One box for a whole valley makes the men's shadows vanish.

### g. Camera and picture
- The picture sits 120 px above the middle: `cam.setViewOffset(1080, 1920, 0, 120, 1080, 1920)`. No man in the lowest 30 %, where the caption is.
- Mark the action verb and the point that explains it. Bring both sides of the action into view before the word begins. Carry the direction of travel across a cut. Verify with captions covered.
- A rider sits **in** the seat: check the seat, the post and the man together from the side. On a pedal he stands; the sitting pose is only for a seat. The pedal is right under his soles through one whole turn, and never lower than the road: look at the pedal itself, not only at the man (ian 2026-12-30).
- In a close-up of a mechanism the men stand behind it or on the far side, and both parts the voice names (both gears, both brake pads) are whole in the frame.
- Check the last three seconds every 0.2 s: the man who walks back to the first place stays in the picture the whole way, and the camera never passes through a kerb, a step or a wall.
- **The first two seconds:** in frame 0 something already moves or goes wrong, and the foreman is near, seen from the front or the side. Never a small man from behind before a far, pale view. When the trouble is far away, a long lens (about 18 degrees) puts his face and the far thing in one picture, both large. The picture changes (a hit, a cut, a big move) by 1.5 s.
- **No empty shot.** The man or the thing that is acted on fills at least half the width or a third of the height; bare road, ground and sky take at most 35 % of the picture above the caption (B25). When the emptiness is the trouble ("sepi"), the man stands large in front and the empty road runs behind him. When a thing is still to come, cut so that it lands within 0.5 s.
- **The background lives (ian 2027-01-01: the background was "sangat sepi").** In every outdoor shot at least three things of daily life stand in the middle distance and one of them moves: washing in the wind, a seller, a cat, a neighbour who looks up. Set them out in slots along the whole road, so that no camera finds a gap (`kampung.ts` of `videos/niatnya-cuma-mau-ke-warung-v2/`), and mute the colours of the houses. They stay quieter in detail and contrast than the subject, and clear of its silhouette (16 e).
- One shot per sentence or half sentence. A cut lies on a word, not on a musical beat. A slow move inside every shot.

### h. Text
- `TAGS` in `jam.ts`: `[second, "WORDS", true]`; `true` is green, a solution ("+ ATAP"). Yellow names the problem ("KEPANASAN!"). At most three words.
- The tag has 60 px letters and leaves after 1.3 s (ian found the first one too large and too long on screen). The first one stands from frame 0 and names the trouble ("KEBURU TUTUP!"), not the wish, which the caption already says. The last one is the same and stays, so the loop joins.
- One thing at the top at a time: a count or a place name (`Plate`) hides the tag (`tag={false}`).
- A count keeps the width of its longest number from the first frame (`minWidth`, `tabular-nums`), so its plate does not jump when a digit is added.
- Spell a word as people see it on the real sign ("mall", not the dictionary's "mal", ian 2026-12-30), the same on the sign, in the tag, in the caption (`words.json`) and in the story.
- The caption is the shared `CaptionLayer`; `<Mini>` draws it with `steady`: its box is solid in every frame and never fades between two sentences.

### i. Sound
- `sfx.ts` places effects on the clock of `jam.ts` and returns `mixOwn(seconds, effects(), bed(seconds, roots, minors, quiet))` from `own`. The kit is `src/mini/suara.ts`; the primitives are `src/blocky/synth.ts`.
- Every landing, creak, tool and drop has a sound on the frame of its picture. Picture, splash or dust, and impact sound read one hit time. Derive footsteps from the first grounded frame of each step.
- `quiet` empties the bed for the snap, the "Aman? Belum." and every old photo. The silence sells the next problem.
- Choose other roots than the last mini video.

### j. The loop
The last problem ends in the first frame: same camera, same place, same tag, the men where they began. Compare the first and last frame. From the end of the reveal word to the end of the file at most 4 s, and the last sentence is spoken while the picture goes back.

### k. How a -create mini video is built
Voice first, one narrator, one wav, matched on the Motion page as for blocky.
1. `TREATMENT.md`: the chain as a table (problem, solution, spoken words, picture, what the thing in danger looks like), then the script, then the voice.
   In the voice text a `<short pause>` stands only before "Aman? Belum." and a `<long pause>` nowhere. This replaces the pause tags of the shared voice text.
2. With the wav: first measure its pauses. Cut each one over 0.6 s to 0.35 s in a copy of the file, except at most two that the picture needs (a snap, "Aman? Belum."). All pauses over 0.5 s together stay under 8 % of the length. Use the copy from here on, also for the Motion page, and leave the original as it is. Then `words.json` (the word times) and the retimed `story.json`.
3. `jam.ts`: `TOTAL` (the story's `duration`), one named second per hit, each on a word of `words.json`, and `TAGS`. Picture and sound both read it; no other file holds a time of its own that is not derived from a hit.
4. `scene.ts`: `create…(gl): World`, built with `studio`, `site`, `builder` and the parts. `update(t, camera)` sets everything from `t` alone, so any frame can be drawn on its own.
5. `index.tsx`: `<Mini make words tags total>` from `src/mini/Layar.tsx`. Keep it small; what lies over the picture is its children.
6. `plan.ts`, `sfx.ts`, `meta.json`, the test from `new-video`. No `set.json`.
7. Inspect each shot and a contact sheet at one-second intervals. For fast contacts, inspect every frame from 0.2 s before through 0.2 s after the change, extending through settling and across both sides of a cut. Check a run against fixed marks with a stationary camera and again with the story camera.
8. Render with the existing voice using `node scripts/ricksRender.mjs <slug> "<wav>"`.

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
| Men and the things of the mall almost 1:1, so it was a doll's house and not a tiny crew | 16 e2 |
| Plain walls, flat round trees and pale grass beside two richly painted videos | 16 e |
| Iced tea like a brown plastic cup, then washed out behind a white glass | 16 e |
| Bolts as black dots | 16 e: no ink contour on tiny parts |
| Blocks dug out of the ground flew at the camera and hid the whole building | They come out a hand's breadth and drop: thin slabs, never as deep as the hole |
| Stones of the roadside hung in the air when the ground was cut open | 16 e: what lies on the ground belongs to the group that is hidden with it |
| In the old photo a handrail and a hat brim hid the nervous face, and the waiter was cut off at the edge | 16 e: take the foreground rail away; both people of a joke are whole in the picture when the voice says it |
| A saddle floated above the frame, and the rider above the seat | 16 g: check seat, post and man from the side |
| Men on the pedals with their legs stretched out as on a chair | 16 g: on a pedal he stands |
| A man in front of the gears hid the very part the voice explained; the big gear was cut off | 16 g: men behind the mechanism, both parts whole |
| Pale stones with dark cracks made the road look like giraffe skin | Small soft stones, no outline on the ground's own pattern |
| The sign "TUTUP" landed 0.1 s before the cut and half outside the frame | A thing with words is whole in the frame at least 0.5 s before the cut |
| The last walk back to the start left the frame for half a second | 16 g: check the last three seconds every 0.2 s |
| A camera that rides along went through a wall and a counter for 0.2 s; the sheet of one frame a second did not show it | List the picture jumps of the mp4 (`ffmpeg`, `select='gt(scene,0.12)'`): every big jump is a cut of the shot table |
| "Pedal roda depan ada di bawah tanah": the drop animation wrote over the height of the axle, while the men stood where the pedals should be | A part that drops in adds its drop to its resting place: `rest + drop`, never `drop` alone. Compare it with what stands on it after the landing |
| A heap of sand for a later shot appeared in the middle of a shot, with the machine rolling through it | Things of a later shot are switched on at a cut of the shot table, never between two cuts |
| A third of the bridge video was silence between sentences (31 of 101 s) | 16 k: no pause tags, cut the pauses in a copy of the wav |
| After "jembatan gantung" came 6.4 s more, 2.2 s of them silent on a picture of the start: the curve fell from 51 to 39 % there | 16 j: at most 4 s after the reveal word |
| The bridge video opened on a small man from behind before a pale gorge, and the trouble was said at 5 s: 47 of 100 swiped away | 16 a 1 and 16 g: the trouble by 3 s, something moves in frame 0 |
| "Jalannya sepi" was mostly bare road with the stall in a corner, then two small men stood on bare ground for 1.5 s before the stall fell | 16 g: no empty shot |
| The old photo of the moving stairs lasted 6 s with the camera beside the man | 16 f: at most 4 s, something new within 2 s |
| The box of the caption was gone for a frame or two and half clear for another at every new sentence | 16 h: `steady` |
| The crew stood beside the giant wheel, but all outside the frame: only half a foreman at the edge | Count the men in the still, not in the list of places: a camera that looks in from the side shows less of the near ground |
| "Karetnya jepit roda" showed the lamp and one pad: on the slope the machine leans and the camera did not | 16 g: a close-up on a slope turns with the machine; look along the wheel, so both pads are seen |
| A neighbour in the foreground stood behind the caption | 16 g: bystanders stand behind the action, never between it and the camera |
| A heap of round, evenly coloured vegetables looked like a ball pit | 16 e: each kind has its own shape and leaves |
| The crack was named, but the bricks that bulge hid it, and then it stood outside the frame | Draw a crack a hand in front of the wall and in the middle of the close shot; look at the still of the very word |
| "Kamu mabuk!" left the frame on both sides, because the roof swayed and the camera did not | 16 f: a close shot rides along |
| "Casannya di bawah" showed a corner of the roof and no charger, no man | 16 f: look down from straight above him |
| The phone on the helmet hid behind the helmet's brim | What a man holds up stands above his helmet, whole, with its screen to the camera |
| "SINYAL PENUH!" lay over the bars on the phone it was about | 16 h: the tag never covers the part it names; keep that part under y 0.18 of the picture |
| The picture turned dark in one frame when the rain began | A change of light inside a shot takes about a second; a jump only at a cut |
| The rhythm version (a cut on every beat, no voice) | "kurang cocok": the voice leads |

## Before you hand it back
- [ ] Each problem comes from the solution before it, and the reveal word appears nowhere before its sentence, title and tags included.
- [ ] Every claim has a source that was opened, and `TREATMENT.md` says what is simplified.
- [ ] The thing in danger is in every wide shot and worse each time.
- [ ] At the spoken verb, the working end, support and witness read at phone size. Faces stay clear of cables, particles and captions.
- [ ] Check the landing, grip, release, seat and step in adjacent frames. Verify the support point and the timing of the response and sound. Compare the beginning, middle and late state of the thing in danger without captions.
- [ ] Play the action at normal speed muted and with sound. Record the times checked and any limits of the review.
- [ ] The men are as small beside the things as in the fridge and the bridge video, in every shot (16 e2).
- [ ] Every object close to the camera shows how it is made; every printed word is inside its plate.
- [ ] Every printed word is the same in 8 frames in a row of the **rendered mp4**, not only in a still: one still cannot show a tremble.
- [ ] Measured from `words.json`: the trouble word ends by 3 s, no step is over 10 s, pauses are under 8 %, at most 4 s follow the reveal word.
- [ ] The last wide shot holds everything they built. First and last frame match.
- [ ] The bed is silent at each big turn, and the voice is clear over the effects.
