# DESIGN-iso.md: the 2.5D iso look (B28 look iso). Read with DESIGN.md for an iso video only.

## 2.5D isometrik (the main style, ian 2026-10-26)

Every topic is drawn as **2.5D isometric SVG**: no 3D engine, the same tone rule everywhere, quick to render. Reference mock: `workspace/channel-art/klipian-intip/hujan-25d.png`.
Look at `out/assets-sheet-iso.png` (`npm run assets-sheet`) and the `IsoDemo` composition first; the pilot `videos/kenapa-colokan-panas/` uses all of it.

- **Axes** (`src/iso.ts`): x runs to the screen's lower right, y to its lower left, z up; `u` px per world unit, `o` = the screen px of the world origin. `iso(p, u)` / `isoAt(p, u, o)` give a screen point.
- **The tone rule**: three tones per material, light from the top-left: a face looking **up = light**, looking **lower-left (+y) = mid**, looking **lower-right (+x) = dark**. A face is seen when it looks towards (1, 1, 1).
  The tone sets are `ISO` in `tokens.ts` (`plastic, wall, floor, dark, metal, brass, labPlastic`; nature topics may add blue water, green plants, brown soil, three tones each). Never pick a tone by hand.
- **A block**: `<IsoBlock a={[x0,y0,z0]} b={[x1,y1,z1]} u o tones={ISO.wall} />` (right, left, top faces, back to front). Draw back to front: lower z first, then larger x, then larger y.
- **Anything flat on a face** (a socket plate, a recess, a cut face's content): draw it in that plane's own 2D coordinates inside `<OnPlane y={y0} u o>` (the plane y = y0, coordinates (x, z), z up; `planeYZ` for an x-face). Keep text out of planes (it comes out flipped).
- **An extruded outline**: `extrudeXZ(outline, y0, y1, u, o)` for a convex outline (`roundRectPts`, `circlePts`), `extrudeAnyXZ` for thin bent shapes (a spring leaf); draw with `<Polys polys tones />`.
- **A round thing**: `cylinder(a, b, ra, rb, e1, e2, u, o)` (a plug, a pin, a cable end, a screw): tone bands along the body, then the cap that faces you.
- **A hole or recess** (round 4, rule 3): the recess is **shallow** (its floor sits within about a third of the radius of the plate, so every hole and clip inside it is visible at the video's camera angle); its inner wall is a ring of faces **graded by the tone rule** (each face takes the tone of the way it looks, the far side of the hole is the one seen); the holes are darker than the floor with a **lighter rim**; the floor is one tone darker than the plate. `IsoWallSocket` is the model.
- **A cutaway**: cut along a vertical plane (y = 0, facing lower-left), hatch the cut faces (`<Hatch>` pattern over the block's mid face), cut the part above the cavity further back (a stepped cut) so what is inside is seen from above; the current runs as dashed paths on the cut plane (`smoothPath` + an animated `strokeDashoffset`), heat as a radial glow at the contact. See `IsoCutaway` (`loose` 0..1, `heat`, `current`).
- **The 2D camera and parallax**: `cam2At(keys, t)` (keys `{ t, x, y, zoom }`, eased, zoom in log space) and `<g transform={layerTransform(cam, p)}>` per layer: `p = 1` the scene, `p ≈ 0.3` the background (it moves and grows less), `p > 1` a near layer (dust: `Motes`). `toScreen(cam, pt, p)` is where a world px point is now (labels follow parts with it).
- **Through the lens**: the lab world is a second scene with its own camera, drawn clipped to a circle that grows from the part (the magnifier) until it covers the frame; on the way out the circle shrinks back to the part while the outside camera pulls back. Anchor the lab camera so the inside detail stays in the circle's middle.
- **Particles and motion lines**: `HeatRise`, `SmokePuffs` (three greys), `Sparks`, `Motes`, the current's dashes. Labels: `NumberLabel` (number disc, white pill, leader line, `red` for heat, `ring` to circle the point).
- 3D (section 4) is **optional**, for one hero shot where an object must turn or come apart; not the default.

### Places, real objects, doors and cavities (B106)

- **3 to 4 places** per video (`set.json` `"places"`), each its own iso frame on one strip (`PLACE` offsets in `plan.ts`, clipped to its span), travelled with a 0.4 to 0.6 s whip. Pattern: `videos/apa-yang-terjadi-di-dalam-kulk/` (`Place`, `PLACE`, `placeOf`).
- **Real measures and parts** in metres as named constants; nothing thinner than the real thing.
- **A door, lid or drawer front**: `<IsoTurned c={hinge} th={angle} a={[0, 0, z0]} b={[width, thickness, z1]} u o tones />`; its inner face carries what is really there (liner, gasket, bins), drawn with more `IsoTurned` boxes on the same hinge (`turnedAt` maps a local point).
- **Paint order** (B106 g): the shell first, then `isoOrder(things)` over every object of the place (`{ id, a, b, node }`, the box holds all of the object, a swung door included), then only air and light. Boxes never intersect; a thing on a top starts where the top ends. Never order objects by hand. B127: `isoOrder` throws when two boxes share volume; a person's box is `PERSON_R` (0.25 m) around the feet, up to the head; a sitter lists its seat in `with` (`{ ..., with: ["kursi"] }`); `allowOverlap` only for the two videos made before B127.
- **A container** (B106 h): a bin, tray, shelf, drawer, basket, pot is its parts, never one solid box over its contents: floor, far walls, the contents standing ON the floor (far to near), near walls, a low or clear front lip last. Only a closed thing is one solid box (and nothing inside it is drawn). Pattern: the door bins of `Door` in the kulkas video.
- **A hinge** (B106 i): the pin is on the door's OUTER corner (`c = [x, frontY + thickness, 0]`, parts written from the inner face and shifted back by the thickness), so the hinge side stays flush at every angle; shut, its edges line up with the body and the next door. The parts of one object go through `isoOrder` too (a lower door before the door above it).
- **The end state** (B106 j): what changes on the last sentence holds that state to the last frame (at least 0.5 s); frame 0 starts in it and changes on the hook's word. Check both moves with a `--strip` of frames 0.1 s apart.
- **An opened object**: `<IsoCavity id a={inner min} b={[x1, frontY, z1]} u o tones>contents</IsoCavity>`: back wall, left inner wall and floor through the opening, a soft shade, the contents inside the same clip, drawn bottom up and back to front.

### Depth order, holes and joints (round 6, section E of the plan)

**Standing rule (ian, 2026-10-28): every revision of a motion video adds its rule here.** Each round's report lists the rules it added, or says why none applies.

- **0. Depth order (occlusion).** An object that is behind another object, or behind a surface (a pin in a hole, a cable behind the plate or the caption box, a part inside a body, a thing behind the wall), is hidden by it: draw it before the nearer object, or clip it to the opening it is seen through. Never draw a hidden part over the thing that hides it. For every pair of objects that touch or overlap, write down which one is in front, and check it in the transition frames, not only in the resting pose.
- **1. A part that goes into a hole is drawn in two pieces**: the part in the air as normal, the part behind the face clipped to the hole and stopped at the floor of the hole. Nothing hidden behind a surface is drawn over that surface. (`src/socket.ts` `pinPieces`; the plug's pins in `IsoPlug`.)
- **2. Check every in-between state**, not only the resting poses: any moving part (a plug going in or out, a lid, a spring) gets a strip of intermediate values (gap 0, 0.05, 0.1, 0.2, 0.4, 0.75, 1.6 for the plug) and a contact sheet of the real frames around its move.
- **3. A joint has one diameter, one tangent and no visible cap**: where a cable, pipe or strap leaves a part, the stroke starts inside the part, a collar hides the joint, the diameters match (the boot ends at the cable's radius) and the first bend is gentle (a radius of at least 0.6 units; the chain turns at most seg / 0.6 per node there, `tests/colokan.test.ts`).
- **4. A cable reads as a part with volume**: a tube with a base, a body narrowed toward the lit side, a light stripe on the lit side and a rim light on the shaded edge; a boot that tapers from the back cap to the cable's diameter with flex grooves; a cable a third of the back cap's diameter.


## Nature kit (pilot 2, phase 1: the water cycle in the 2.5D style)

The nature parts are in `src/components/IsoNature.tsx`; their geometry (pure, tested) in `src/natureGeometry.ts`; the demo in `src/NatureDemo.tsx`; the asset sheet in `src/NatureSheet.tsx`. Reference: `workspace/channel-art/klipian-intip/hujan-25d.png` (read only).

- **Meaning colours** (the only ones besides the brand and the yellow of the sun, the current and the highlights): **blue = water** (`ISO.water`), **green = plants** (`ISO.grass` top, `ISO.leaf` trees), **brown = soil** (`ISO.soil`), **white and grey = cloud** (`ISO.cloudWhite`, `ISO.cloudGrey`), **yellow = sun** (`ISO.sun`). Each has three tones: light on top, mid on the lower left, dark on the lower right. The nature tones are used only by the nature parts (a test checks it).
- **Depth order** (back to front, the table in the header of `IsoNature.tsx` and `DEPTH_ORDER`): sea; ripples and splash on the sea's top face; vapour; land; trees and runoff on the land's top face; sun; rain; droplets; cloud. The demo draws in that order and a test reads its source.
- **Clipped parts stay inside their face**: a ripple, a splash ring, a runoff stream or a tree base is clipped to the face it lies on (a test checks the geometry). Nothing is drawn over what hides it.
- **Vapour starts inside the water** (below the sea's top face) and fades out toward the cloud. **Rain starts behind the cloud's lower edge** (drawn before the cloud, so the cloud hides its start). **Splash rings lie on the sea's top face**, not in the air.
- **Loops**: every moving part is periodic in its phase (0..1 over the loop), so the loop's last frame equals its first. A state (the cloud's `dark` 0..1, `grow`) is a plain number the plan drives.
- **Sounds**: `rain-patter`, `drip` and `bubble-rise` (synthesised in `sfx/synth.mjs`, CC0, in `sfx/LICENSES.md` and the `SFX` table). The rain sound is low-passed like the other sounds (at most 12 % above 9 kHz).
- Check the **in-between states** (the cloud at dark 0 to 1, the rain's start, the vapour entering the cloud, the splash rings) with strips and 3x crops at the edges before a video uses a part (`out/nature/`).
- **Phase 1b rules** (the polish round): a natural shape needs **variety**: no repeated equal circles, at least three sizes, and a flatter base than top (the cloud: seven puffs and a row of belly ellipses along its bottom). **Object sizes follow the reference's ratios** (a cloud about twice as wide as high and 60 to 85 % of the sea's width; a tree about a quarter of the land's width). Each is compared with the reference side by side before a report. Where a plan's numeric range and the ratio disagree, the ratio wins and the deviation is written in the report (the trees are 0.5 to 0.95 world units, not the plan's 0.9 to 1.3). **A sheet tile is fitted by its bounding box** (about 80 % of its drawing area, centred, the bottom 70 px kept for the label), and nothing overlaps its label. **A stream or any path passes beside or under** the things in its way, never over them: the runoff runs beside the trees, and the land stands higher than the sea so the water runs down into it.

- **Phase 1c rules** (the detail round, ian's verdict: the assets were far below the colokan). A **hero asset must reach 80 % of the colokan's detail budget** (shapes, tone regions, quantised colours on at least 0.5 % of its area), measured with `node scripts/detailBudget.mjs`; the numbers are reported per asset, and an asset that misses says so. **Flat tones only**: depth comes from layers (the sea's three side layers, the land's strata), crescents (a billow's dark base shows at its lower right), shadows (the cloud's on the sea, the tree shadows on the grass) and overlaps, never from gradients or filters (a test checks it). **Crescent-shaded volumes**: a cloud billow is a dark base, a mid body set up and left, a light cap and a rim, never a disc with one dot. **Variety**: the parts of natural things differ in size and spacing (two tree kinds, three pine tiers, a bush of three lobes, puddles of two sizes), and every new part is kept clear of the stream and the trees (tests). The **nature tone sets** stay as they are; the sand and stone sets are new for the land's strata and rocks only, and shades of the water tone are mixed for the sea's deeper layers.

## 4. 3D objects (optional: one hero shot only; semi-realistic, P28-P)

- The hero is a real 3D model (`src/three/`): `WallSocket3D`, `Plug3D` (+ `PlugHeat`), `Cutaway3D`, `Cable3D`, `Smoke3D`, and the charger in `Dissect3D`. The default **look is semi-realistic**: standard materials (matte plastic, brass-like metal, rubber), small bevels, a soft key light from the top-left plus a fill, soft self-shadows, a dim room environment so metal reflects something. `look="toon"` keeps the old flat shading.
- **The palette stays the guide**: models use palette colours through `Mat` (the palette's `METAL` colour becomes metal). Do not introduce colours.
- Light from the **top-left**, always. **Depth rule for holes**: recesses, pin holes and cavities are real depth (a darker floor and a crescent of shade on the top-left inner edge), nothing else gets a shadow.
- Build new models from primitives in the house style: rounded boxes (`roundedRect` + `extrude` with a small bevel), cylinders, spheres, tubes; ~2–10 parts; the main object is 60–70 % of the screen width; no photographic textures.
- Units: models are in *object units* (a socket plate is 2.4 wide). `Placed` puts a model at a video pixel with a story scale `s`; `projectToScreen` gives the screen position of a part (`ANCHORS`) so labels follow it.
- Colour code on a 3D object: yellow dots = current (always flowing), red/orange glow = heat at the contact, grey material, light grey metal.
- Cost: semi-realistic is about **+25 % render time** over toon (colokan, 42 s: about 80 s → 100 s on ian's machine).

## 5. Cables

A cable is a **smooth curve**: `cablePath(route)` rounds every corner (a cubic bezier through the route points, a slight sag on long horizontals, round caps and joins, constant thickness). Never draw a polyline with sharp bends.
2D: `<path d={cablePath(route)}>`, drawn with `evolvePath`. 3D: `Cable3D route=… radiusPx=…` (a tube along the same curve).

**Cables are never rigid** (round 4, rule 2). A cable that hangs from a plug or lies on a floor:
- has a **fixed length with slack** (longer than the straight distance between its ends), and is **simulated or solved deterministically per frame** (`src/cableSim.ts`: a chain of nodes, the same on every render), never a fixed polyline;
- **follows the plug** when it moves (it drags, swings and settles with a little delay) and **leaves the plug along its axis** for about the strain relief, then bends smoothly (minimum bend radius about 0.45 world units, never a hook);
- is drawn with **three tones** along the tube (a light stripe on the top side, the mid body, the dark underside, by the tone rule) and a **soft contact shadow** wherever it lies on the floor or the plate;
- **never ends in a straight run** to the edge of the screen; where it lies, it curls.

**A cable or a background object may pass behind the caption box; it never covers the text** (ian, round 5): the caption box is opaque, and the caption layer is drawn after the picture.

**The world's down axis** (round 5, rule 5.1). In the 2.5D scenes z is up, the wall is the plane y = 0.3 (the plate front, the plug sticks out along +y) and the floor is the plane z = -2.05. Gravity pulls a cable **down the z axis**; the floor is a height in z; the wall and the plug's body are **obstacles** (a cable never passes into them); the cable hangs from the plug toward the floor and lies on it. `simulateCable` takes these as `floorZ`, `wall` and `body(t)`.

**How to check a cable** (round 5): with the plug in the socket, the cable never rises above the plug's top; with the plug pulled out, it follows the plug and falls back to the floor in a soft curve, with no hook and no loop over the plug. Check it on a contact sheet of frames every 3 frames across the pull-out, not on single frames.

## 6. Overlays and the camera over a big place (intip Iso, the parcel video, 2026-12-12)

**An info card sits on its own panel.** A bar, a price card or any number box is drawn on a white panel with a G3 outline, never straight over the scene; an empty bar track is light (G4), never G1. The parcel video's first cost bar was grey on a grey pavement and could not be read. Check: the still at the card's middle, the card's numbers read at a glance.

**A card never covers the moving subject.** When the subject (the courier's motorbike, the truck) rides in the lower half, the card goes to the upper half, under the top text; the card may change place between beats. The price card first sat at y 1150 and hid the motorbike; it moved to y 500. Check: every still over the card's time shows the subject whole.

**A big floor is filmed close and along the hero's move.** A wide floor (a sorting hall, a warehouse) is shown at zoom 0.8 or more, and the camera rides along with the viewer's own thing (keys from its start to its end), instead of a still wide frame the hero crosses and leaves. At zoom 0.5 the sorting floor read as an empty grey floor with holes and the yellow parcel left the frame. Check: the viewer's thing is in frame on every still of the beat.

## 7. Moving traffic and things that span a road (intip Iso, the toll-jam video, 2026-12-13)

**A turned object is ordered by the box round its turned footprint.** A car on a curve (a ring road) is drawn with `turnedBox` and enters `isoOrder` with the axis-aligned box round its turned footprint; on a curve those boxes of two nose-to-tail cars can share volume while the cars do not, so each lists its neighbours in `with` (and only its neighbours).

**A thing that spans a road is split into its parts.** A sign gantry, a bridge or a barrier arm is its posts and its beam as separate things, the beam's box starting above the tallest vehicle: one box round the whole frame would wrap every car that drives under it and `isoOrder` throws (B127).

**A light that tells the story faces the camera.** Traffic in a fixed view drives away from the viewer (towards -x or -y) when the brake lights carry the fact, so the rear faces, and their lights, are the visible faces.

**The loop's subject has stopped before the outro.** When the last frame is frame 0 again, the subject's own move (a car braking, a parcel landing) ends at least 0.5 s before the outro starts; check it with the plan's numbers (its position at the outro and at the end are the same) before rendering.

**A follow camera reads its subject every frame.** A camera that rides with a moving thing is the subject's own position each frame (a follow window blended in and out of the keyed camera), never keys every 0.25 s: `cam2At` eases in and out between keys, so dense keys stutter.

**A comment never sits inside a list line.** A `//` comment in the middle of a one-line list of camera keys (or of things) silently drops everything after it on that line: the parcel video lost its close push on the chute that way (a981254 to c21102a). Put the comment on its own line above the list, and check a changed camera on the stills of the beat it moves.

## 8. Cut-open ground, houses and number cards (intip Iso, the PDAM water video, 2026-12-14)

**A house's box holds its roof, so what goes into its wall sits "with" it.** A house drawn with an overhanging roof enters `isoOrder` with the box round the roof, which reaches past the wall; a pipe, a cable or a line that runs into that wall then shares volume with the house and `isoOrder` throws (B127). Each such line lists its house in `with`. A small yard prop (a meter riser, a tap stub) stands at least 0.1 m clear of a fence's box instead: three throws of this kind were found only by the 0.25 s sweep, never by the type check.

**A pipe that rises from a box starts on its lid.** A pipe up a wall from a meter box starts at the box's top (z of the lid plus a hair), not inside it, or the two share volume.

**A number card counts up on the words of the number, not before.** The card may come in on the first word of the sentence (the year), but its count starts on the word that opens the number's phrase ("rata-rata ... tiga puluh tiga koma sembilan persen") and lands on the unit ("persen"); a card that holds "0,0 %" for two seconds reads as a wrong number.

**A card's small line and its icons never share space.** When icons sit on the same row as a mono subline, the subline is at most 30 px (at 40 px the PDAM card's "BOCOR, RATA-RATA" ran under its bucket icons); measure with `textWidthEstimate` against the icons' left edge.

**Ground cut open along the camera's near side.** To show what runs under a street (a pipe, a cable), cut the ground on the plane facing the camera (the +y side) and draw the cut face (soil, the pavement's slab, the pipe lengthwise, its branches up to each house); the pipe's flow is dashes running along it, and a loss is dashes missing past the leak (one in three for 33,9 %), so the number is seen, not only said.

## 9. A machine that runs all video long (intip Iso, the escalator video, 2026-12-14)

**A conveyor's speed closes the loop by itself.** A chain of parts that runs the whole video (escalator steps, a belt, a chain) moves at a speed set so a whole number of part spacings passes in the video's length: `V = round(v * total / spacing) * spacing / total` on the raw frame clock (`frame / FPS`), not the warped scene clock. The last frame is then the first one moved by one frame's travel, so the loop seam needs no fade of the machine and the speed stays the source's (0.50 m/s asked, 0.502 m/s drawn).

**One machine is one Thing, painted inside by its own sort.** A machine whose parts pass through each other in depth (steps over their return run, wheels on rails, the chain through the wheels) enters `isoOrder` as one box; inside it the parts are painted by layer (far panel, steps sorted by x + z, rails, wheels, chain, near sprocket) so `isoOrder` never meets two moving parts that share volume.

**A cut-away is cut on the camera's side, and the cut line is shown.** The near skirt panel is left out and a dashed G2 outline marks where it would be, so the viewer reads "this is the inside" without a label; the far panel stays solid behind the steps.

**One drawing, three places.** The close places of B106 can be the same machine drawn at a larger UNIT with more detail (lod: wheels and rails at the rails place, the tread grooves and the comb at the comb place); the detail is drawn only where the place shows it, so the whole-machine place stays light.

## 10. The textured look, a busy set, no empty backdrop (ian 2026-12-15, the escalator video)

ian on the first escalator stills: "jangan terlalu terlihat sepi", "warnanya terlihat pastel pucat kurang menarik", "tambahkan outline", "masih ada kosong di belakangnya", "objek dibuat lebih bertekstur" (with two isometric factory illustrations as references: learnt from, never copied, they are stock images). He chose look 4 + backdrop A + texture out of 4 colour looks, 3 backdrops and a flat/textured pair. From now on an intip Iso video is built this way:

**The textured look (src/isoShade.tsx).** Colours come from `ISO_VIVID`, not `ISO`: the tokens repainted vivid (saturation x2.1, contrast x1.2), the room's greys a warm cream, the walls orange, the base and accents a dark navy (`NAVY`). Every solid face is filled with its colour's gradient (`makeShade(colors)`: lighter at the top-left of the face, darker at the bottom-right), its top face carries a light bevel line, and every face a thin line of a darker shade of its own colour (2.4 px on screen: divide by the camera zoom). Shop and building glass is dark navy in a grid with a light diagonal reflection, never light translucent blue. All of it is made in code from the tokens (B105, must 3 a): a video never writes `rgb(`, `hsl(` or a gradient itself.

**Soft contact shadows.** What stands on a floor (a shop, a kiosk, a machine, a column) gets its footprint, pushed toward the lower right and blurred (`url(#lembut)`), painted just before it; people keep their own small ellipse.

**A busy set.** A place people use has people: standing at the windows, leaning at railings, walking in lanes across each floor, riding the machine itself (they stand on a step and move with it). Every moving person, like every conveyor (section 9), moves a whole number of its gaps in the video so the loop closes. Small props fill the floor (a kiosk, drink machines, queue posts), each kind new against the last 10 videos (B42: the recent towns used benches and plant pots).

**No empty backdrop.** Nothing white shows behind or under the set: a cut floor stands on a deep foundation block (dark navy) that runs off the bottom of the frame, and an indoor set has its back wall rising out of the top of the frame (the escalator's atrium: three storeys, a third-floor balcony on columns, shops and people on it, a long clerestory window). The screen behind the world is the darkest wall tone, so a gap reads as wall, not paper.

**Things on a walking lane.** Columns, posts and machines stand at least 0.1 m clear of every lane a person walks, as of fences (section 8): the 0.25 s sweep found two lanes through balcony columns and a queue post in a column.

**The loop number of a textured moving machine.** With outlines and gradients on 68 moving steps, the style report's loop PSNR (frame 0.04 s against the last) sits near 27 dB (a FLAG) though the seam is right: what differs is the 4 cm the steps move between those two frames, drawn now with hard edges. Judge such a FLAG by the difference image of the two frames: only the moving machine's edges may light up; text, people and the set must be black.

**A cut-away machine has the room it stands in.** A part inside a cut-open machine (the escalator's motor under its top landing) sits on a drawn floor with a drawn wall behind it (the machine pit: the truss's bottom and its end wall, a dark tone, painted before the moving parts that pass over it), and the floor of the building runs on beside the machine's ends so a landing plate is flush with a floor. Without them the part stands in the air over the floor below: ian 2026-12-15, "objek box hijau dan papan di depan frame?". A panel that frames a machine never takes a room tone (cream on cream hides it): the escalator's far skirt panel is a metal grey.

**A revision checks its sounds again.** The B60 check compares a video with the 10 newest others, whichever was built first: videos pushed by other sessions after this one can take its sound names (two did, 27 names, within a day), so a revision re-runs styleCheck and swaps any reused name for a free one before it is pushed.

## 11. A cut at a big scale, the story's own cars, a hook that moves (intip Iso, the parking barrier video, 2026-12-16)

**A cut-away at a large unit is a small chunk.** A place drawn at a big scale (2400 px per metre for an 8 mm slot) shows its cut as a block only when the chunk is hand-sized: 24 × 30 cm and 22 cm deep (asphalt over the gravel base), its whole top and both cut faces in the frame. The first try cut 2.2 m of road at that scale: the screen filled with flat walls of one tone and the slot read as a stray line. Size the chunk from the frame: its width at the place's main zoom is 70 to 80 % of the screen.

**The story's cars keep their colours.** When the story follows one or two vehicles among traffic (the viewer's blue car, the green car that stops on the loop), no other vehicle in the set takes those colours: the traffic and the parked cars use the plastic, brass, dark, organ, sand, metal and wall tones. The first stills had a second blue car in the exit lane, and the eye followed the wrong one.

**Nothing tall between the camera and the hero's working part.** In a close shot of a machine at a road (the barrier's housing, the ticket machine, the loops), a cabin or post on the camera's side (+x, +y) of it moves out of that line: the guard post stood at x 4.4 and covered the front loop and the ticket machine; at x 7.4 it frames the shot instead.

**The hook moves from frame 0.** A hook that shows the hero still for 3 s reads as a poster (B25). The hero's working part shows what it does from the first frame: the safety loop under the car pulses yellow, ring outside ring. Anything periodic that is on screen at frame 0 (a pulse, walking legs) runs a whole number of cycles over the video, `t * TAU * Math.round(f * total) / total`, so the loop-back still meets frame 0.

**B42 words hide in helper names.** A car's headlight helper named `lamp` failed the prop-kind check: name a helper after what it draws in the story (`beam`), never after a word in the KINDS list.

**A card under a two-line headline starts at y 440.** The TopText headline on two lines ends near y 400; a white info card placed at y 380 touched it.

## 12. Things that leave a moving machine, the floor against the machine, a counted part in sight (intip Iso, the airport baggage video, 2026-12-16)

**A thing that leaves a moving run leaves at once, and is drawn after what it slides over.** The suitcase sliding off its tilted tray into the chute first eased in (`k * k`): for a few frames it still sat inside the next tray's box and isoOrder threw B127. It now slides at a steady speed from the tilt's end, starts 5 cm past the tray's edge, and is added after the chutes, the run's frame and the dolly, listing every one of them in `with`. The same for the unread bag on its side chute. A slide is drawn by moving the thing along the chute's slope, not by tilting the chute's copy of it.

**The floor is not the machine's colour.** The sorter's trays are blue; the first floor (the stone tone, which renders blue-grey in the vivid set) swallowed the run and the trays read as holes. When the machine's moving parts take a strong colour, the floor under them is the plain light grey (G4) with a faint grid; the walls keep the set's wall tone.

**A part the voice counts faces the camera.** The drive's counted wheel stood first on the far side of the run (y < 0): the run covered it and the wheel's face pointed away. A part the story counts, reads or turns sits on the camera's side (+x or +y of what it drives), its face on a visible plane (normal with a positive x or y), with its number display on that same face.

**Readers' light reads at 0.4.** Yellow fans from a scanner's eyes over a white arch vanish at 0.2 opacity; fill 0.4 and an edge line at 0.8 read on a phone.

**The hook's texture backdrop stays under the hero.** Ribs of the suitcase shell at half opacity fought the hero (the same pink) in the 200 px copy; at 0.28 the backdrop is texture and the suitcase is the subject.

**The render's timing is not the stills' timing.** The Motion render reads the project's `story.voiced.json` (the baggage video: 60.0 s there, 59.4 s in the folder's story), so every number the plan derives from word times (which tray is the viewer's, which one passes next, where a chute stands) can shift by one between the stills and the render. The unread bag listed only its own tray in `with`; at the render's timing its neighbour passed and the render failed on B127 while every still had passed. A thing that leaves a repeated row (trays, buckets, cars in a queue) lists every member of the row in `with`, and is added before the row when it sits behind it (the passing members then cover it). Check the order on every frame, not on 0.25 s stills, and for both stories: render each place with `renderToString` for each frame (an esbuild bundle of the video with its places exported) and fail on any throw.

**Check the sound names again after the rebase.** A video pushed between the brief and the push can take the same free names (the baggage video and habis-makan-langsung-berenang shared 16): rerun styleCheck after `git rebase origin/main` and before `git push`.

## 13. A hero that hovers, a lid that opens, a queue at a gate (intip Iso, the toll card video, 2026-12-17)

**The hook camera does not follow the hero's bob.** The hook framed the hovering card through `cardZ(t)`, bob included, so the whole frame moved about 1 px a frame, and the loop's last frame missed frame 0 (PSNR 26.9 dB, a FLAG). The hook camera aims at the hover height without the bob; only the hero moves in the frame. A bob, a sway or any small idle cycle that is on screen at both ends of the video uses a cosine (`cos(2π k t / total)`): it is still at t = 0 and t = total, so the seam has no motion (40.4 dB after both fixes). A backdrop that scrolls behind the hook moves at most about 2 px a frame (`round(0.4 · total)` periods of 150 px), not 6.

**A lid that opens flips right over and lies flat.** The reader's lid stood open at 100° as a white slab that covered a third of every reader frame. A lid, a flap or a cover that only has to show what is under it hinges on its top edge (the axis at the lid's top surface, not its bottom) and turns 180° to lie flat on the body beside the opening. It shuts again only while the camera is in another place, and anything that hovers over the opening moves away first (the card hovered while the lid shut, and B127 failed on that frame).

**A queue moves up only when the car ahead is a full slot away.** The cars in a lane stepped up as soon as the front car left, and two lanes failed B127: the next car drove into the leaving one. Each car starts its step when the car ahead has gone more than one slot (the step starts at `go + 1.0 s` behind a car that accelerates away, `(c + k - 0.3) / 0.4` in the cycle of the other lanes). Probe every frame after any change to queue timing.

**The top text on a dark place reads white.** The headline over the plaza's asphalt was black on near-black. `TopText` takes `onDark`: set it while the camera is at a place whose top third is dark (asphalt, night, a dark machine), and plain otherwise. A beat that opens on a place its headline does not name (the card's insides over the toll plaza) shows its top line only from the shot it names.

**The checker reads the code's words.** A constant named `CART` matched the B42 prop word "cart", and one `// MOVE:` comment made the six-axes check see the same opening and ending as two earlier videos. Name constants so they are not prop words (`MYCAR`), and write the camera path as one shot comment per shot (`// HOLD+PULL: …`, `// WHIP+PUSH: …`, `// DROP+PUSH: …`), as B59/B66 ask; then the axes describe the real moves.

**The push stops on the re-check's FAIL.** The toll card video's push loop printed styleCheck's lines through `grep`, and grep's success let the push go on although the line was a B60 FAIL (a 2d video pushed in between had taken 21 of its sound names); a fix commit followed. After the rebase, the push runs only when `styleCheck <slug> --b48` has no `^FAIL` line: `node scripts/styleCheck.mjs <slug> --b48 | grep -q "^FAIL" && exit 1`, then `git push`.

**Probe shifted timings when the voiced story is not there yet.** Right after `motion_register` the project has no `story.voiced.json` (the app makes it at the voice step), so section 12's second story cannot be probed. Probe the folder story and three copies of it instead: every beat but the outro ×1.03, ×0.97, and ±0.3 s alternating per beat, with the word times scaled the same. The ×0.97 copy found what the voice's own timing hid: the toll card still hovered over the reader for 1 s after the camera arrived (the lid's opening caught it at 0.97, and at 1.00 the card vanished with a pop). A thing that has to be gone from a place when its next action starts leaves while the camera is away, not by a fixed delay after the camera comes back.
