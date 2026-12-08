"""The briefs of the Motion page (split out of motion.py, no change of behaviour): what the AI is told for a video (build_brief), for the beats of rejected claims
(build_revise_brief) and when its answer was refused (build_fix_message). Import `klipian.motion`: it re-exports these names."""

from __future__ import annotations

from . import hashtags as hashtags_mod
from . import profiles
import json


class _Lazy:
    """The rest of motion.py, reached when a function runs (not when this module loads): `_m.options_of(...)`. motion.py imports this module, so a plain
    import here would be a cycle; and a test that patches `motion._catalog` reaches this code too."""

    def __getattr__(self, name):
        from . import motion
        return getattr(motion, name)


_m = _Lazy()


# --------------------------------------------------------------------------
# the briefs
# --------------------------------------------------------------------------

# What a video of each length is made of: (beat kind, seconds, what happens). The sum is the length. This is the channel's format
# (hook, "Intip yuk!", explanation, tips, outro), not a rule of the schema: the AI may adapt it as long as the total is exact.
STRUCTURE = {
    30: [("hook", 3, "an everyday hook: a question, a surprising statement or a myth"), ("sting", 1, 'the voice says "Intip yuk!" (no mascot or pill is drawn)'), ("lens or normal", 7, "step 1 of the cause (look inside through the lens only if the cause is inside the object)"),
         ("normal", 7, "step 2"), ("tips", 8, "what to do"), ("outro", 4, "loop-back: no mascot, no label, no voice; the scene of the first beat again")],
    40: [("hook", 3, "a claim or a stake, big text in frame 0, the first word at 0 s (B41)"), ("sting", 1, 'the voice says "Intip yuk!" (no mascot or pill is drawn)'), ("lens or normal", 6, "step 1: builds the question, the answer stays hidden"),
         ("normal", 8, "step 2"), ("normal", 8, "step 3, or the bad case: the main answer comes at about 70 % (28 s)"), ("tips", 10, "2 tips"),
         ("outro", 4, "loop-back: no mascot, no label, no voice; the scene of the first beat again")],
    45: [("hook", 3, "an everyday hook: a question, a surprising statement or a myth"), ("sting", 1, 'the voice says "Intip yuk!" (no mascot or pill is drawn)'), ("lens or normal", 6, "step 1 (the cutaway through the lens, if the cause is inside)"),
         ("normal", 7, "step 2"), ("loose / normal", 8, "step 3, or the bad case"), ("result", 7, "what happens in the end"), ("tips", 9, "2 tips"),
         ("outro", 4, "loop-back: no mascot, no label, no voice; the scene of the first beat again")],
    60: [("hook", 3, "an everyday hook: a question, a surprising statement or a myth"), ("sting", 1, 'the voice says "Intip yuk!" (no mascot or pill is drawn)'), ("lens or normal", 6, "step 1"), ("normal", 8, "step 2"), ("normal", 8, "step 3"),
         ("loose / normal", 8, "step 4, or the bad case"), ("result", 7, "what happens in the end"), ("normal", 6, "a fact that surprises"), ("tips", 9, "2-3 tips"),
         ("outro", 4, "loop-back: no mascot, no label, no voice; the scene of the first beat again")],
    100: [("hook", 3, "an everyday hook: a question, a surprising statement or a myth"), ("sting", 1, 'the voice says "Intip yuk!" (no mascot or pill is drawn)'), ("lens or normal", 8, "step 1"), ("normal", 10, "step 2"), ("normal", 10, "step 3"),
          ("normal", 10, "step 4"), ("loose / normal", 10, "step 5, or the bad case"), ("result", 10, "what happens in the end"), ("normal", 10, "a fact that surprises"), ("normal", 10, "a second turn or a closer look"),
          ("tips", 14, "2-3 tips"), ("outro", 4, "loop-back: no mascot, no label, no voice; the scene of the first beat again")],
}


CUSTOM_ITEMS = ("banner", "pill", "mascot", "label")      # what a Khusus story holds: storyboard data only, the video is drawn in code


def _items_text(cat: dict, kind: str = "template") -> str:
    custom = kind == "custom"
    rows = [f"- **{t}**: " + ", ".join(f"`{k}: {v}`" for k, v in fields.items()) for t, fields in cat["items"].items() if not custom or t in CUSTOM_ITEMS]
    if custom:
        return "\n".join(rows) + "\n\n(The other item types, and an item's enter, exit, actions and sfx, are for the template video; a Khusus story does not use them.)"
    motion = ", ".join(f"`{k}: {v}`" for k, v in cat["motionFields"].items())
    return "\n".join(rows) + f"\n\nEvery item also takes (all optional): {motion}"


def _stand_in(kind: str) -> str:
    if kind == "custom":
        return " Do not use a catalogue object as a stand-in."
    return " Do not use `socket` unless the topic is an electrical socket or plug. For any other topic use stack, label, arrow, badge, banner or source."


def _catalog_text(cat: dict, kind: str = "template") -> str:
    e, lim, mo = cat["enums"], cat["limits"], cat["motion"]
    fmt = cat["format"]
    sa = lim["safeArea"]
    story = "\n".join(f"- `{k}`: {v}" for k, v in cat["story"]["fields"].items())
    beat = "\n".join(f"- `{k}`: {v}" for k, v in cat["story"]["beat"].items())
    custom = kind == "custom"
    sockets = "" if custom else (f"**Sockets:** views {', '.join(e['socketViews'])}; outside variants {', '.join(e['outsideVariants'])}; cutaway variants {', '.join(e['cutawayVariants'])}; `heat` 0..1 glows red at the contact; `plug.route` is a list of 2-6 [x, y] points the cable follows (it is drawn as a smooth curve).\n"
                                 f"**Parts a label or arrow can follow** (`follow`): {', '.join(e['anchors'])}. Label colours: {', '.join(e['labelColors'])}; arrow colours: {', '.join(e['arrowColors'])}.\n")
    # a Khusus story names no sound (its sfx.ts does): the names are the keys of SFX in remotion/src/catalog.ts, grouped in SFX_FAMILIES, so they are not listed twice (the catalog grew to 100+ names, B48)
    sfx_names = (f"the {len(cat['sfx']['names'])} sounds are the keys of `SFX` in `remotion/src/catalog.ts` (the same ones for every video; `SFX_FAMILIES` groups the ones that do the same job)" if custom
                 else f"{', '.join(cat['sfx']['names'])}, or \"none\"")
    rules = [r for r in cat["rules"] if not custom or not any(w in r for w in ("socket", "exit before"))]      # Khusus: no socket or item motion in the story
    return f"""## Catalogue: the only things a video can contain

Use only what is listed here. If the story needs an object that is not in this catalogue, **do not invent it**: write what
is missing in `needs`.{_stand_in(kind)}

**Canvas:** {fmt['width']} x {fmt['height']} px, {fmt['fps']} fps, {fmt['unit']}. Keep text, the mascot and people inside x {sa['left']}..{sa['right']},
y {sa['top']}..{sa['bottom']} ({sa['note']}).

**The story** (`beats` are listed below; `item` is one of the items):
{story}

**A beat:**
{beat}

**Items** (`type` picks which; the fields after it belong to that type; `?` = optional):
{_items_text(cat, kind)}

**The mascot** (the yellow bubble with the magnifying glass, no body): expressions {', '.join(cat['mascot']['expressions'])}.
**Backgrounds:** {', '.join(e['backgrounds'])} (`brand` = the sky and the far back behind the set, with its yellow spot, never behind the top text; `lab` = the dark room inside the lens and for cutaways; `room`, `black` = plain).
**Beat kinds:** {', '.join(e['beatKinds'])}.
{sockets}**Motion words:** enter {', '.join(mo['enter'])}; exit {', '.join(mo['exit'])}; directions {', '.join(mo['directions'])}; actions {', '.join(mo['actions'])}; camera {', '.join(mo['camera'])}; transitions {', '.join(mo['transitions'])}. {mo['notes']}
**Sound effects:** {sfx_names}. {cat['sfx']['note']}.

**Rules the answer is checked against** (klipian refuses anything else and sends you a list of what to fix):
""" + "\n".join(f"- {r}" for r in rules) + f"""
- at most {lim['maxScreenWords']} words of screen text per piece of text; at most {lim['maxTransitions']} transitions other than a cut; {lim['beats']['min']}-{lim['beats']['max']} beats; at most {lim['itemsPerBeat']['max']} items per beat; narration at most {lim['narrationMaxChars']} characters per beat
"""


def _structure_text(duration: int, opts: dict | None = None) -> str:
    rows = list(STRUCTURE[min(STRUCTURE, key=lambda k: abs(k - duration))])    # the five plans; any other length gets the nearest one
    if opts and not opts["sting"]:                                             # no sting: its second goes to the first explain beat, the sum stays
        i = next(n for n, r in enumerate(rows) if r[0] == "sting")
        rows[i:i + 2] = [(rows[i + 1][0], rows[i + 1][1] + rows[i][1], rows[i + 1][2])]
    if opts and not opts["loop"]:
        rows[-1] = ("outro", rows[-1][1], "the ending: no mascot, no label, no voice (no loop-back: the option turns it off)")
    lines = [f"{i}. **{kind}** about {sec} s: {what}" for i, (kind, sec, what) in enumerate(rows, 1)]
    return "\n".join(lines) + f"\n\n(total {sum(r[1] for r in rows)} s, {len(rows)} beats)"


FACT_RULES = """- Every claim the video makes needs at least one source URL (a manufacturer, a safety agency, a standard, a university or a reputable reference). Search the web; do not rely on memory.
- If you are not sure about something, **leave it out**. A smaller true video is better than a bigger doubtful one.
- A claim is one checkable sentence. List each in `claims` with the ids of the beats that use it. A beat can use several claims; a claim can be used in several beats.
- Numbers (watts, degrees, amounts) must come from a source you list; otherwise do not state a number.
- A person will check every claim and its sources before the video is rendered, and any claim they reject comes back to you for a revision of the beats that use it."""


EX_BAD, EX_OK = '"Kenapa petugas SPBU selalu bilang mulai dari nol?"', '"Petugas SPBU ini nunjuk angka nol, dan itu bukan basa-basi."'      # the straight-into-the-topic hook (B46 l, the "direct" option)

DONGENG = ("- Story: dongeng + fakta (B47, the person asked for it). The characters and the events are made up, in an everyday Indonesian place "
           "(a gang, a warung, a pasar, a sawah); exactly ONE true fact carries the story, sourced and listed in `claims` like any fact, and only the "
           "explanation states it. The beats: the hook names a character and their oddity, straight in (\"Mbah Karti buta, tapi dia selalu tahu hujan "
           "turun setengah jam sebelum langit mendung.\"); the world that trusts it; a doubter (often the modern way: a phone, an app); clues planted "
           "as sensory details that point at the fact; the peak where the doubter is proven wrong; the science in one or two plain sentences at about "
           "70 % of the duration; a warm payoff that shows the change, no moral spoken. The story may exaggerate, the explanation may not, and "
           "nothing made up is said as a fact (no \"orang buta pasti penciumannya lebih tajam\"). Every person has their own name, look and voice; "
           "the dongeng beats replace the explain, look-closer and tips beats (the sting and the outro stay as the options say). "
           "The twist is the formula: the story must end against what its setup led the viewer to expect; the hook never gives it away, and it lands at about 70 to 75 % of the duration.")

KISAH = ("- Story: kisah nyata (B49, the person asked for it). ANY real event (history, news, everyday life) with a twist; nothing in it is made up. The twist is the formula: the story must end against what its setup led the viewer to expect, the hook never gives it away. "
         "Before writing, find it in at least one source with a date (a page you opened, not memory) and list it in `claims` with the beats that use it; "
         "no source found: stop, write nothing, say why. Private people are never named (\"seorang anak\", \"perangkat desa\"); public bodies, "
         "places and historical offices may be; never accuse an identifiable person; no deaths, injuries or tragedy as the payoff. Wording is "
         "\"dikabarkan\" or \"tercatat\", never a certainty the sources lack; where sources disagree on a number, say \"ribuan\" or leave it out. "
         "The beats: the hook goes straight to the event, no question (\"Kota ini membayar warga per ekor tikus, dan warganya mulai memotong ekor tikus hidup.\"); "
         "the setup; what was done; the turn; the twist at about 75 % of the duration; the cause or reason in one or two plain sentences when the sources give one "
         "(the science or the mechanism, sourced); a payoff that shows what changed, no moral spoken. Quotes are never invented: show "
         "action, not speech, or label it as illustration. The cast are anonymous stick people, each with its own outfit (B46 i). The description "
         "ends with the source names and \"kisah nyata, bersumber\"; these beats replace the explain, look-closer and tips beats.")


def _options_text(opts: dict) -> str:
    music = f"{_m.MUSIC_USE[opts['music']]} (story music track {_m.MUSIC_TRACKS[opts['music']]})"
    lines = [f"- Loop: {'yes (the ending returns to the scene of the first beat)' if opts['loop'] else 'no (the ending does not return to the first scene)'}",
             f"- Intip yuk!: {'yes (the voice-only sting right after the hook: nothing is drawn)' if opts['sting'] else 'no (no sting beat: off by default, B132; on only when the -create message gives `sting="intip yuk"`)'}",
             *([f"- Hook: straight into the topic (the person asked for it): the first sentence is a statement naming who did what, no lead-in and no question opener such as 'Kenapa ...', 'Tahukah kamu ...' or 'Pernah gak ...', in the narration, the frame-0 text and the title. Not {EX_BAD} but {EX_OK}"] if opts.get("direct") else []),
             *([DONGENG] if opts.get("story") == "dongeng" else []),
             *([KISAH] if opts.get("story") == "kisah" else []),
             f"- Music: {music}",
             f"- Target voice apps: {_m.voice_apps_text(opts['voiceTargets'])} (klipian writes the narration text in each app's own format; the voices are made outside klipian)",
             f"- Kind: {_m.KINDS[opts['kind']]}"]
    warn = _m.option_warnings(opts)
    if warn:
        lines.append("- Warning: " + " ".join(warn))
    return "## Pilihan video\n\n" + "\n".join(lines)


# The agent-neutral brief (PLAN-BRIEF-AGENTS): any AI can follow it, in chat or as an agent. The hard rules come first, the checklist is testable,
# the lists come from the catalogue (cat), and the examples are real stories that pass the validator.
LOOK_MARK = "{LOOK}"            # replaced in build_brief by the look rules (the chosen look, or the choice)
READ_MARK = "[[READ]]"          # replaced in build_brief by what to read per look (the design files)
LOOKS = ("iso", "2d", "text", "ricks")
AUTO_LOOKS = ("iso", "2d", "text")      # what the agent may choose itself; ricks (B46) only when the person forces it
LOOK_RULES = {
    "iso": "**Look iso (B28):** build a set, not a specimen: read `remotion/DESIGN.md` B27 and the Animation recipe first, then `remotion/DESIGN-iso.md` (the iso kit, depth order, nature kit, 3D objects, cables); open on a wide shot of the set, one scale per set, no overlap, hero in the centre third, then the establishing push to the main shot (hero 60 to 70 % of the width); 2 to 4 kinds of dressing at real scale, cut by the frame; the empty background at most 35 %. Every set and hero is drawn in the kit's 2.5D iso camera (`remotion/src/iso.ts`, VIEW [1,1,1], three tones, light from the top left) and reuses `remotion/src/design/index.ts`; a new asset is an iso kit piece (faces from `iso.ts`), never a flat side-view SVG. Copy from `kenapa-colokan-panas` (IsoWallSocket, IsoRoomWall). **B106: 3 to 4 places** (another room, the object cut in half, the object from behind, where the effect lands), listed in `set.json` as `\"places\": [...]`, each its own iso frame on one strip with a 0.4 to 0.6 s whip between them (pattern: `apa-yang-terjadi-di-dalam-kulk`); the hero in its REAL measures and parts (metres as named constants, nothing thinner than the real thing); a door, lid or drawer is a slab with a thickness on its hinge (`IsoTurned`), and an opened thing is a cavity with depth (`IsoCavity`: back wall, inner side wall, floor, the contents standing inside), never contents painted on a front face; furniture stands side by side with a real gap, boxes never intersect, and every object of a place is drawn through `isoOrder(things)` (each `{ id, a, b, node }` with the box that holds all of it), never in an order written by hand (a counter nearer the viewer drawn before the fridge makes the fridge pass through it); a container (bin, tray, shelf, drawer, pot) is its parts, never one solid box over its contents: floor, far walls, the contents standing ON the floor, near walls, a low or clear lip last, so every held thing shows its upper two thirds; a hinge pin sits on the door's OUTER corner (the hinge side stays flush with the body at every angle, shut edges line up), the parts of one object go through `isoOrder` too, and a state the story ends on (a door shut on \"tutup\") is held to the last frame and is the state of frame 0 (the loop seam), changing on the hook's own word; check both moves on a strip of frames. The style check FAILs a video with no iso geometry.",
    "2d": "**Look 2d (B28):** a flat 2D drawing (front or side view, no iso projection, no `iso.ts` helpers for the hero), palette tokens, two tones per part (base and shade), no outlines except the allow-listed marks, the same light direction. The B27 set rules still apply in 2D (own set, bleed, fill at most 35 %, one scale, no overlap, a camera move per beat). **B75: not one still set with one hero:** at least 3 places (another room, a cross section, another side, a zoom into a lens; a push over the same drawing is not a place), listed in `set.json` as `\"places\": [...]`; every beat draws at least 4 moving things, at least 2 of them not the hero (the cause, something alive in the background, the parts that appear on their word); no beat is only the hero and a caption. The style check FAILs iso helpers used for the hero.",
    "ricks": '**Look ricks (B46, only when the person asks for it; ian made the ricks3 kit THE ricks look on 2026-12-01):** a bright, lit three.js lane or room that is built entirely in code (B105: no downloaded asset, no texture file, no 3D model: props MADE with `<Made>` (B112; soft ones sculpted with `sculpt`, B113) or modelled from `Lathe` / `Tube` / `Bevel`, and real-looking materials made in code, B99), with flat 2D `Person` billboards standing in it, built on the ricks3 kit `remotion/src/ricks3/` (read `Scene.tsx`, `act.ts`, `core.ts`, `draw.ts`, `Set.tsx`, `Captions.tsx`). The approved worked example is `remotion/videos/penjual-berondong-yang-memangg/` (cast.ts, world.tsx, cutaway.tsx, index.tsx, sfx.ts, plan.ts, TREATMENT.md; made to every rule up to B125): copy its structure, never its set, people, props or words. The second example `tukang-cor-yang-menyiram-lanta` is the newest set made in code (B105, B112: every prop is `Made` parts): read its `world.tsx` for how. A video is these files: `cast.ts` (the `Person` objects, the word-time anchors `T` read from `words.json`, `makeCast(members, tracks, SOLIDS)` with a track of beats per person and the footprints nobody may walk through (B107), the `shots` list and `outroShots`), `world.tsx` (this video\'s own set: parts of the kit\'s `Set.tsx` plus its own props), `cutaway.tsx` (the one explain card), `index.tsx` (`RicksScene` for the main part up to the loop point plus a second `RicksScene` that replays the first moment as the outro, the hook lines, `Pills`, `Captions`), `sfx.ts`, `plan.ts` with the signature moment, `TREATMENT.md`. **Set and colour (B99, B100, B105: a rich, lit set MADE IN CODE: materials by kind from `src/ricks3/proctex.ts` via `ph=`, props MADE with `<Made>` from `src/ricks3/made.tsx` (B112: named parts built with `lathe`, `tube`, `ext`, `rbox`, each with a finish or a proctex kind; worked example `src/ricks3/madeExample.tsx`) or with `Lathe`, `Tube`, `Bevel`, `Extrude`, `Blob` from `src/ricks3/shapes.tsx`, no loaded file, a bright saturated palette; see RICKS FRAMING):** one scene with a clear key light (the sun, a lamp) and a cool fill; 2 to 4 hues with a strong value range, saturated and bright, never a grey fog; at least 3 kinds of props of the video\'s own, each at a FIXED world position (B85: never placed from the camera, no `cam.pos` or `cam.look` in the set), built of several rounded, textured parts; the frame edge may cut a prop, but the same blob in the same corner of every shot is a bug. **People:** every head is white (`skin: "#ffffff"`), the face is simple (dot or ring eyes, no nose, the mouth right under the eyes, a plain line for a brow), the cast is young and male, the lead always a man, at most one woman and only when the story needs her (B124; drawn with the approved design of B123: lashes, her own hair or a hijab, a skirt), and mixed in age and build, and fits the story\'s jobs (each a `role` from `src/ricks3/roles.ts` that decides the garment, hat, hair and job items, B120; `makeCast` refuses an off-role look; each with their own face, B121: `head` jaw, `eyeSize`, `eyeGap`, `eyeHigh`, `lids`, `mouthW`, `mark`, `stubble`, `brow` from `src/ricks3/faces.ts`, every two people 3 parts apart, hair and hat do not count, no nose), at most 1 person in 5 older or with a moustache, a beard or glasses (B82), no sample name (B83), a fresh face and clothes per video (B61, B70). **Acting is beats** (`act.ts`): `walk` (at most 1.1 m/s, a walk of 3 m needs 2.8 s, B64), `attend`, `glance`, `stance`, `point`, `operate`, `talk` (the mouth moves only on a line a person says as a quote, B46 n), `face`, `hop`, `lean`, `body` (crouch, sit on a chair or the ground, stoop, fall, drawn side-on, B118); people stand AMONG things: the scene sets `underfoot` (grass, gravel, soil, rubble or leaves round the feet, B119) and in each scene at least one person is partly behind a nearer thing; the kit adds anticipation, overshoot, follow-through, planted feet, and blinks and weight shifts when nothing else happens; every sentence gives someone an acted beat, a person with nothing to do just stands. **Camera:** a shot list `{ from, a, b?, ease }` (`ease` io, lin, out or in) with one shot per narrative target (B86, see RICKS FRAMING; a long place such as a road, a field or a yard gets a wide establishing shot with `lens(cam, 55 to 65)`, and its grass, trees and sky are made the B117 way, see `src/ricks3/RoadsideStudy.tsx`), active but smooth: at least 60 % of the shots move (0.06 m/s or more), none above 0.9 m/s, at least 2 kinds of easing, close-ups and wides alternate, hard cuts are normal, the last shot ends on the first shot\'s framing (the loop). **Framing:** a head is 20 to 33 % of the frame width in a medium group shot and 30 to 47 % in a close-up, people are 15 to 35 % of the frame height in a wide; nobody is cropped at an edge except while the voice names an object. **Text:** the hook claim (B41) of 2 to 5 words at frame 0 in the top third, white with a black stroke, key words yellow, gone after the first sentence and back over the last 0.5 s; `Captions` below: bold white, black stroke, ONE word at a time (ian 2026-12-01) at 70.8 % of the height, changing instantly (no pop, no fade); `Pills` for every number (B45); no TopText, CaptionLayer or Banner. **The hook goes straight into the story (B46 l):** the first sentence names who did what ("Petugas SPBU ini nunjuk angka nol, dan itu bukan basa-basi."), never a question (no "Kenapa ...", "Tahukah kamu ...", "Pernah gak ...") and no lead-in, in the narration, the frame-0 text and the title alike; no "Intip yuk!" unless the options ask for it. Objects have no faces (B44); only the cast does. Read the whole ricks3 section of `remotion/DESIGN.md`, run `node scripts/ricks3KitCheck.mts` and look at a still of every beat before you hand over.',
    "text": "**Look text (B28):** no objects: kinetic numbers and words in rounded cards like the caption (a counter that rolls, a number that grows, comparison bars, cards that stack or flip, a timeline). Outfit and DM Mono only (B17), palette tokens, the frame filled by type and boxes (empty at most 35 %), a camera move or a new card about every 3 to 4 s (B25). No set rules.",
}
LOOK_CHOICE = (
    "**Choose the look (B28)** from the topic, in this order, and write it as `\"look\"` in the story. 1. `iso` when the topic has a physical thing or place that can be drawn as an iso set (a socket, a room, the rain). 2. `2d` when it can be drawn but not sensibly in iso (a flat diagram, a map, a side-view process). 3. `text` when there is nothing to draw (a statistic, a probability, a date, a comparison of sizes). Say why in your answer: \"gaya: iso/2d/teks, karena ...\". "
    "Every look keeps the channel locks. The rules per look: "
    + " ".join(LOOK_RULES[k] for k in AUTO_LOOKS))


def read_text(look: str | None) -> str:
    """What the step 4 reading line adds per look: the iso-only sections and the rule log are in their own files, so a 2d or text video never reads them."""
    if look == "iso":
        return " Also read `remotion/DESIGN-iso.md` (the 2.5D iso look: kit, depth order, nature kit, 3D objects, cables) and the kit `remotion/src/components/Iso*.tsx`. Do not read `remotion/docs/RULE-LOG.md` (history, not needed)."
    if look == "ricks":
        return " Read `remotion/DESIGN.md` (the ricks3 section and B46 are this look), the kit `remotion/src/ricks3/` and its worked examples `remotion/videos/penjual-berondong-yang-memangg/` (camera, acting, words, structure) and `remotion/videos/tukang-cor-yang-menyiram-lanta/` (the set: modelled props and materials made in code, B105, B112; learn HOW its hose gun, crowbar, tap and calendar are modelled, never reuse them, B42/B89); do not read `remotion/DESIGN-iso.md` or `remotion/docs/RULE-LOG.md`."
    if look in LOOKS:
        return " `remotion/DESIGN.md` is all there is to read for this look: do not read `remotion/DESIGN-iso.md` or `remotion/docs/RULE-LOG.md`."
    return " Read `remotion/DESIGN.md` first, choose the look, then read `remotion/DESIGN-iso.md` and the kit `remotion/src/components/Iso*.tsx` only if it is iso; never read `remotion/docs/RULE-LOG.md`."


def look_text(look: str | None) -> str:
    """The look rules of the brief: the person's chosen look alone, or the choice with the rules of all three (the agent picks after reading)."""
    return LOOK_RULES[look] + " (The look was chosen for you; write it as `\"look\"` in the story.)" if look in LOOKS else LOOK_CHOICE


HARD_RULES = [
    "The beats' seconds add up to the `duration` you write in the story (the duration of the story is the sum of its beats). The length the person chose is only an estimate: a story that ends up shorter or longer is fine, never pad or cut a good story to hit it.",
    "**The narration fits its beat:** a voice app reads about 2 words a second, pauses included, so aim each beat's narration at about 2 words for each of its seconds (a 7 s beat: 14 words; 80 % to 110 % is fine; the hook may be shorter) and the whole video at about 110 words for 60 s, 80 for 45 s, 70 for 40 s, 50 for 30 s (the sting and the outro are not counted). **Look ricks reads faster, about 2.3 words a second:** 130 words for 60 s, 100 for 45 s (B50). Count the words before you save. The chosen length is an estimate: let the story take the length it needs, and the voice decides the real length of the video.",
    'The first beat is `hook`; the second is `sting` with the narration exactly "Intip yuk!"; the last is `outro`.',
    "**The hook (B41):** frame 0 already shows the hook claim as big, high-contrast text over the subject (no scene-setting shot, no explanation text in frame 0); the first spoken word starts at 0 s; the hook is a claim or a stake about the viewer's own body or home (\"Kakimu bukan tidur. Sarafnya kejepit.\"), not a bare \"Kenapa X?\"; the main answer stays hidden until about 70 % of the duration and the earlier beats build the question; the YouTube title never starts with \"Intip\"; the looping ending stays, and to make the last frame equal frame 0 the hook text fades back in over the last 0.5 s of the outro (the one text B12 allows there).",
    "The outro has an empty narration and no mascot, label or pill; its scene repeats the first beat's scene so the video loops.",
    "Every screen text (banner, pill, label, text) is at most 6 words.",
    "Every claim has at least one source URL that you opened yourself.",
    'The story has `"bible": 1`.',
    "The hero is the topic's object. Use `socket` only when the topic is an electrical socket or plug.",
    LOOK_MARK,
    "**No reuse in the short term (B42):** use no backdrop, set, hook hero, supporting object or prop that appears in any of the 10 most recent videos (order `remotion/videos/*` by the commit date that first added each `index.tsx`: `git log --diff-filter=A --format=%ct -- remotion/videos/<slug>/index.tsx`); grep those videos' `index.tsx` and `set.json` first, not even a \"same thing\" piece that B27.15(c) would allow, and draw your own pieces. Say in the answer which pieces you avoided and which video each came from. **B48 widens this to every asset:** also no effect, sound effect choice, music track, colour set, icon, texture or font treatment of those 10 videos; run `node scripts/styleCheck.mjs <slug> --b48` (from `remotion`) before you draw and fix every FLAG (the music and sound lines bind only once the catalog has 30 beds and 100 sounds, until then INFO), and say in the answer what it found.",
    "**People (B43, ian 2026-11-29):** there is no fixed character in the repo. Each video draws its own people inside its own `index.tsx`, and a new video draws NEW ones (body shape, hair, clothes, face extras differ from the last 10 videos, B70); only the style stays: flat, two tones, no outlines, light from the top left, colours from the tokens. A body part per B36 is fine, but B56: drawn whole, a hand with a palm, a thumb, four fingers with joints and nails and a wrist, in a sensible pose, never one finger alone; check its flat silhouette and a 2x close-up on the stills).",
    "**The feed look (B44):** frame 0 is the thumbnail: a hook text of 2 to 5 words at about 120 to 150 px (a black box per line, the key words yellow, the rest white, in the top third) on a textured hook background, never plain (B95: the hero's own material as a flat low-contrast texture, crumbs, grain, fibres or cracks, in the hero's own colour family; never YELLOW unless the hero is yellow); the hero fills 70 to 80 % of the width at frame 0 (this overrides 60 to 70 % for the hook beat only); the set comes in only after the hook as the camera pulls back and goes out again at the loop end; objects never get faces (only the mascot and the people you draw have faces); look at a 200 px wide still of frame 0 before you answer.",
    "**Words and picture split the work (B45):** the narration never says what the picture already shows (it says why or how); every number the narration says is on screen as a label or pill, with an everyday comparison when the number is big (a comparison is from a source or plain arithmetic on sourced numbers); an element that illustrates a word comes in 0 to 3 frames before that word (use the beat's `words` timings).",
    "**Own set per video (B27.15; looks iso and 2d, text needs no set):** read `remotion/src/sets.ts` (the set kinds); each `remotion/videos/*/set.json` names the kind a video stands in, and a kind with a set.json is taken (the nature diorama belongs to `cara-kerja-hujan-buatan`). Pick the kind where the topic really happens, not where its weather is (a rainbow: a sky over a horizon). Never reuse another video's scene or set as a background, the far layer included. Reuse a single piece only when it is the same thing (a cloud in a lightning video), adapted in size, colour or state; never bend the topic around an asset. Declare `remotion/videos/<slug>/set.json` (`{\"kind\": \"<id>\"}`, or a new kind with `name` and `fits`); never edit `src/sets.ts`. The style check FAILs a taken set and FLAGs a missing set.json.",
    "**A shape with a real form is drawn in that form (B27.16):** check from a source the real shape and draw that, not the postcard version (a rainbow is a ring cut by the horizon). Where the picture shows part of a shape, something in the set cuts it. Say in the answer which shapes you checked.",
    "**The sound is written by hand:** write `sfx.ts` against the scenes (see `remotion/videos/kenapa-colokan-panas/sfx.ts`): a sound on every object entering, camera move, label, card and state change, on the frame of its picture, at most 3 at once, about 1 event a second (60 s: 55 to 60; 45 s: 44; 30 s: 30), only names from `remotion/src/catalog.ts` (B15). Vary them: spread each family of equivalent sounds (`SFX_FAMILIES` there) over its names, no name on more than a quarter of the events, a topical sound where the picture has one (`page-flip`, `stamp`, `coin`, `switch`, `key-blip`); the bed is the one in the options. **B60: every sound name must be one that none of the 10 most recent videos uses** (read their `sfx.ts`; only `jingle-sting` and `jingle-outro` may repeat); never start from the stock UI sounds (whoosh-soft, swish, swish-soft, pop, pop-soft, tick, tick-soft, tock, click-soft, thump, pop-wood, swoop, zoom-whoosh), camera moves included; the style check FLAGs a shared name; if the free pool is too short, say so and stop short of reusing. The style check FLAGs the default or under 0.7 a second, and FAILs an unknown name.",
    "**The text format is the channel's:** a kicker (DM Mono) and a headline (Outfit) at the top with `TopText`, a bottom caption with `CaptionLayer` (the spoken word yellow, `\"captions\": true`), and no big black banner box at the top. The style check FAILs a video without `TopText` or `CaptionLayer`, or one that draws `<Banner`.",
    "Explaining how the body or money works is allowed (why we hiccup, why banknotes do not tear). Never give medical advice, a diagnosis, a cure, a dose or a treatment, and never investment or financial advice (what to buy, what will rise). Never teach anything dangerous.",
    "Never write to `workspace/`, never read or print secrets or API keys.",
    "Never say a check passed unless you ran it and pasted its output.",
    "Write only the files listed in section 2: `remotion/videos/<slug>/`, `remotion/stories/<slug>.json`, `remotion/tests/<slug>.test.ts` (made by `new-video`) and `remotion/out/<slug>/`. No notes, outputs, logs or scratch files anywhere else, never at the repository root.",
    "Every beat's `dur` is from 0.5 to 30 seconds, the silent outro included (never 0): give the outro at least 0.5 s and set the duration to the sum.",
    "`sfx.ts` exports `music` and the function `sfx(story)` that returns the events (never only a plain array), and every font in `index.tsx` is `FONT_BOLD` or `FONT_MONO` from the design index (never a literal font name like \"sans-serif\").",
]

CHECKLIST = [
    "Every beat except the sting and the outro has a top text (kicker + headline from the beat's `text`) and a bottom caption; no banner box.",
    "At most 3 transitions that are not a cut.",
    "Every claim lists existing beat ids and has at least one URL you opened.",
    "`music.track` is one of the tracks listed under Answer.",
    "Exactly 3 titles, each at most 100 characters; the hashtags follow the profile's rule.",
    "At most one `lens` beat.",
    "The JSON is plain: no comments, no trailing commas, no code.",
]

CHANNEL_RULES = """- Language: casual Indonesian, easy to follow, as if talking to a friend. The narration is what a person says aloud; the screen text is short and carries the key point.
- Hook: an everyday hook of about 3 seconds: a question, a surprising statement or a myth. It does not have to start with "kenapa".
- The look inside (`lens`, B27.6): only when the narration itself looks inside a part or names something too small to see (a body included), and at most once per video. Every other beat is a camera move inside the set (a push, or a pan to another place in it), never a lens by habit.
- Colour: red only for danger or heat, never decoration; yellow is the accent. For an electrical topic: yellow = current, red or orange = heat, grey = the object's material, light grey = metal.
- Safety (the hard rule on advice above): if the topic asks for such advice, say so in `needs` and stop. For an electrical topic: no instructions to open, modify or bypass mains equipment; the tips are "stop using it, unplug it, ask a technician".
- One idea per beat; every narration makes sense heard alone.
- Theme (one for the whole video, the story's `theme`): `cream` (the default), `sky` (a gadget, electricity, a process), `mint` (nature, plants, water), `peach` (food, the home). Do not repeat the theme of the video before.
- Stage (the story's `stage`, default `slab`): `slab` (the usual block), `round` (a round object), `strip` (a flow along it), `steps` (cause, effect, result), `island` (an idea or gadget that stands alone). Do not repeat the stage of the video before."""

COMPOSITION = """- Every beat except the sting and the outro shows the top text (a kicker and a headline from the beat's `text`, drawn with `TopText`) and the bottom caption (`CaptionLayer`, the spoken word yellow). No black banner box.
- Backgrounds: the set fills the frame; `brand` shows only in the sky or far back, never behind the top text; `lab` only inside the lens and in cutaway beats.
- **One hero:** one main object for the whole video, big (about 60 to 70 % of the width at the main shot, x about 540). The other things are simple supporting elements: parts, arrows, short labels, numbered badges. Empty space is filled by the object, never by people.
- **Kinds of fact:** an object is opened up (the lens, only if the narration goes inside); a process follows its flow; a cause is a chain of arrows; a myth check ends with `MITOS`, `FAKTA` or `SEBAGIAN` in the text of the `result` or `tips` beat (the verdict stamp is not drawn yet).
- **People are optional:** a person only when a person is the point; a custom video draws its own.
- **The mascot is rare:** the sting is voice-only (B31): the narration "Intip yuk!" and its sound, and no mascot or pill is drawn for it; at most two short reactions. **The outro has no mascot.** In a custom video the sting beat keeps the `StingMark` line (`remotion/src/components/StingMark.tsx`, B31); it draws nothing, so never draw a mascot and a pill for the sting yourself.
- **Source cards** (`source`): one claim with its source for 2 to 3 seconds, only for a fact that needs to be seen.
- Optional: a `headline` (2 to 4 bold words, with a small `kicker`), `"captions": true`, and `music` (`{"track": ...}`)."""


def _beat_kinds_text(cat: dict) -> str:
    meaning = cat["beatKindMeaning"]
    return "\n".join(f"- `{k}`: {meaning[k]}" for k in cat["enums"]["beatKinds"])


def _kind_text(kind: str) -> str:
    if kind == "custom":
        return ("**Kind Khusus:** the video is drawn in code from this story's texts, timing, claims and music. A beat's scene items only need the "
                "`banner` (the sting has no items: it is voice-only, B31). These items are data for klipian's storyboard only: the video itself draws the beat's text "
                "with `TopText` and the sting beat keeps its `StingMark` line (it draws nothing), never a `<Banner` box and never a mascot and pill. Do not fill a "
                "scene with catalogue objects to look busy. List every object the video must show in `needs`; section 3 (Steps) tells how the video folder is built.")
    return ("**Kind Otomatis:** the template draws only what the catalogue lists. Use `socket` and `lens` only for a topic about an electrical socket or "
            "plug. For any other topic prefer `stack`, `label`, `arrow`, `badge`, `banner`, `source` . List "
            "the objects the topic needs in `needs`; expect a plain result.")


def _examples_text(cat: dict, d: int, kind: str = "template") -> str:
    def compact(story: dict) -> str:
        return json.dumps(story, ensure_ascii=False, separators=(",", ":"))
    if kind == "custom":
        return (f"An example of a valid story, to show the shape (it is 30 seconds; yours is {d} seconds and follows the structure above). "
                f"Do not copy its content. It passes the validator with zero errors and zero warnings.\n\n```json\n{compact(cat['example'])}\n```")
    return (f"Two examples of a valid story, to show the shape (both are 30 seconds; yours is {d} seconds and follows the structure above). "
            "Do not copy their content. Both pass the validator with zero errors and zero warnings.\n\n"
            f"Example 1, an object with an inside (the look inside, once):\n```json\n{compact(cat['example'])}\n```\n\n"
            f"Example 2, a habit (no object, no socket, no lens):\n```json\n{compact(cat['exampleHabit'])}\n```")


STEP_MARK = "### Step "


def video_slug(topic: str) -> str:
    """The folder name the brief tells the agent to use: lowercase letters, digits and hyphens, at most 30 characters (new-video accepts 2 to 39), and one
    that no video folder, story file or test of remotion/ uses yet (a number is added when the name is taken)."""
    base = _m._slug(topic)[:30].strip("-")
    base = base if len(base) >= 2 else "video-baru"
    root = _m.videos_root().parent

    def taken(name: str) -> bool:
        return (root / "videos" / name).exists() or (root / "stories" / f"{name}.json").exists() or (root / "tests" / f"{name}.test.ts").exists()
    name, n = base, 1
    while taken(name):
        n += 1
        name = f"{base[:30 - len(str(n)) - 1].strip('-')}-{n}"
    return name


# What goes wrong most often when an agent follows the brief (each line is one mistake and its cure).
MISTAKES = [
    "A claim without a source URL.",
    "An `sfx.ts` that is only the default.",
    'The sting\'s narration is not exactly "Intip yuk!", or the outro has narration, a mascot, a label or a pill.',
    'The story lacks `"bible": 1`, or has comments, trailing commas or code in the JSON.',
    "The story is saved somewhere else than `remotion/stories/<slug>.json` (never in `workspace/`), or the folder's `story.json` was edited without the same change in `remotion/stories/<slug>.json`: keep the two identical.",
    "`npm run new-video` run from the repository root (it must run inside `remotion`, and the story path is `stories/<slug>.json`, not `remotion/stories/...`).",
    "`node remotion/validate.mjs` run from inside `remotion` (it runs from the repository root).",
    "Writing \"it passed\" without the command's output. Paste the output, or say you did not run it.",
    "Rendering the whole video, editing `package.json`, or pushing anything: none of these is asked.",
]

FALLBACK = """## If you cannot run commands or save files (fallback)

Some assistants only chat. If you cannot run a command or write a file, do **only** this, and do not pretend to do more:
1. The first line of your reply is exactly: `FALLBACK: story only, no video folder`
2. Then one fenced `json` block with the story (the Answer format below).
3. Then one fenced `text` block with the narration: each beat's narration on its own line, plain words only, no tags, no headings, no timings.
4. Do not say that a folder, a validation or a style check exists. Say what you could not do.
The person pastes the story into klipian's `/create-motion` page (step 3, "The agent cannot run commands?"). klipian then shows that the video is not made yet until the folder is made in a session that can run commands."""

# The smallest custom video: the scene of a video is only this much code. `StoryVideo` plays the story, `Scene` draws one beat.
MINIMAL_VIDEO = """```tsx
// remotion/videos/<slug>/index.tsx: the smallest working video (npm run new-video writes a longer one; start from that file)
import React from "react";
import { Brand, CaptionLayer, Label, StoryVideo, TopText, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";

export const story = storyJson as unknown as StoryT;

const Scene = ({ beat, t, clock }: SceneProps) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <Brand clock={clock} />
    <TopText kicker="INTIP" headline={beat.text} t={t} />
    <CaptionLayer beat={beat} t={t} />
    <Label text={beat.id} x={540} y={1400} fs={64} t={t} start={0.3} />
  </svg>
);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
```
This one draws no object, so it only proves the wiring. A real video draws the hero object and its parts in `Scene` from the kit (`remotion/src/components/Iso*.tsx`, the marks of `remotion/src/dictionary.ts`)."""


def _for_options(items: list[str], opts: dict) -> list[str]:
    """HARD_RULES or MISTAKES with the lines on the sting and the loop rewritten for a video whose options turn one off, so the brief never asks for
    what its own options forbid. The sting is optional (B91), so the style check passes with or without it."""
    sting, loop = opts["sting"], opts["loop"]
    if sting and loop:
        return items
    order = ('The first beat is `hook`; the second is `sting` with the narration exactly "Intip yuk!"; the last is `outro`.' if sting else
             "The first beat is `hook` and the last is `outro`; there is no `sting` beat (off by default, B132) and the words `Intip yuk` appear nowhere: not in a narration, a text, a title or a label. The style check passes without a sting (it is optional, B91). Only when the `-create` message gives `sting=\"intip yuk\"` is the second beat a `sting` with the narration exactly \"Intip yuk!\".")
    outro = "The outro has an empty narration and no mascot, label or pill" + ("; its scene repeats the first beat's scene so the video loops." if loop else
                                                                                "; it does not return to the first beat's scene (the option turns the loop off).")
    mistake = ("The sting's narration is not exactly \"Intip yuk!\", or the" if sting else "A `sting` beat although the option turns it off, or the") + " outro has narration, a mascot, a label or a pill."
    swap = {HARD_RULES[2]: order, HARD_RULES[4]: outro, MISTAKES[2]: mistake}
    return [swap.get(i, i) for i in items]


def _numbered(items: list[str]) -> str:
    return "\n".join(f"{i}. {item}" for i, item in enumerate(items, 1))


REPO_ROOT = "the repository root (on ian's PC `D:\\github-repos\\klipian`; elsewhere the root of your checkout)"


def _produce_text(slug: str, stage: int | None = None) -> str:
    if stage == 1:
        return f"""## 2. What you must produce (stage 1: the story and the narration text only)

| What | Exact path (from {REPO_ROOT}) |
| --- | --- |
| The story | `remotion/stories/{slug}.json`, and the same JSON in your reply as one fenced `json` block |
| The narration text | printed in your reply, one block per target voice app |

**The only file you may write is `remotion/stories/{slug}.json`.** No video folder, no stills, no code, nothing in `workspace/`, no push."""
    if stage == 4:
        return f"""## 2. What you must produce (one zip)

| What | Where |
| --- | --- |
| The video | `{slug}.zip`: one top folder `{slug}/` with `index.tsx`, `plan.ts`, `sfx.ts`, `meta.json`, `story.json` (+ `set.json`, `words.json` as the example has) |
| The story | the `story.json` inside the folder (narration, claims with sources, titles, post): the whole story |

Write nothing else: no note, log or scratch file, nothing of `src/`, no narration text in your reply. (`{slug}` is a suggested name; keep the same name everywhere.)"""
    if stage == 3:
        return f"""## 2. What you must produce (two parts)

| What | Where |
| --- | --- |
| Part A: the story | the whole story JSON in your reply as one fenced `json` block |
| Part A: the narration text | in your reply, one block per target voice app |
| Part B (after the person attaches the wav): the video | `{slug}.zip`: one top folder `{slug}/` with `index.tsx`, `plan.ts`, `sfx.ts`, `meta.json`, `story.json` (+ `set.json`, `words.json` as the example has) |

Write nothing else: no note, log or scratch file, nothing of `src/`. (`{slug}` is a suggested name; keep the same name everywhere.)"""
    return f"""## 2. What you must produce (exact files)

| What | Exact path (from {REPO_ROOT}) |
| --- | --- |
| The story | `remotion/stories/{slug}.json` |
| The video folder | `remotion/videos/{slug}/` with `index.tsx`, `plan.ts`, `sfx.ts`, `meta.json`, `story.json` |
| The style report | `remotion/out/{slug}/style-report.md` |
| The test of the video | `remotion/tests/{slug}.test.ts` (made by `npm run new-video`; leave it as it is) |
| The still pictures | `remotion/out/{slug}/hook.png`, `remotion/out/{slug}/wide.png` and one per beat in `remotion/out/{slug}/beats/` |
| The narration text | printed in your reply, one block per target voice app |

**The files you may write are exactly these and no others:** `remotion/videos/{slug}/`, `remotion/stories/{slug}.json`, `remotion/tests/{slug}.test.ts` (made by the command in step 3) and `remotion/out/{slug}/`. Never a note, an output, a log or a scratch file at the repository root or anywhere else (no `story-output.json`, no `narration-output.txt`: the narration goes in your reply). Nothing in `workspace/`, no full render, no push. (`{slug}` is a suggested name; keep the same name everywhere.)"""


def _steps_text(slug: str, opts: dict, agent: bool = False) -> str:
    text = _all_steps_text(slug, opts)
    return text[:text.index(f"\n\n{STEP_MARK}7")] if agent else text


def _all_steps_text(slug: str, opts: dict) -> str:
    targets = ", ".join(f"`{t}`" for t in opts["voiceTargets"]) or "`voicestudio`"
    return f"""## 3. Steps (do them in order; run each command, compare with Expected, stop and report if it fails)

{STEP_MARK}1: write the story
Do: research the topic with web search and open every source. Write the story as the Answer format below says. Save it as `remotion/stories/{slug}.json`.
Expected: the file exists and is plain JSON.

{STEP_MARK}2: validate the story
Run, from the repository root: `node remotion/validate.mjs remotion/stories/{slug}.json`
Expected: the output contains `"ok":true`. If it says `"ok":false`, fix every item of `errors`, save, run it again. A `warnings` entry about the narration (too many words for a beat, or for the video) must be fixed too: cut or add words until it is gone. Any other `warnings` entry is advice.

{STEP_MARK}3: make the video folder
Run: `cd remotion` then `npm run new-video {slug} stories/{slug}.json`
Expected: a line `made videos/{slug} and tests/{slug}.test.ts`, then the folder `remotion/videos/{slug}/` holds `index.tsx`, `plan.ts`, `sfx.ts`, `meta.json` and `story.json`.

{STEP_MARK}4: draw the beats
Do: read `remotion/DESIGN.md` (section 0b and every rule B1 up to the last one) and `remotion/src/dictionary.ts` first.{READ_MARK} Read the "Animation recipe" section of `remotion/DESIGN.md` (what moves, when, how, per beat). The two finished videos to copy the structure from (copy their structure and style, not their set) are `remotion/videos/kenapa-colokan-panas` and `remotion/videos/cara-kerja-hujan-buatan`. Edit `remotion/videos/{slug}/index.tsx`, `plan.ts` and `sfx.ts` (sfx.ts by hand, with the density of the hard rule on sound): one hero object in its own new set (Own set per video, B27.15), at most three new loose supporting pieces, the story's `theme`, `stage` and `music`. Rule B25 of DESIGN.md: something moves about every second (`IsoLife.tsx` and `alive.ts` move a little all the time), something new comes about every 3 to 4 seconds, and each explain beat is a camera move inside the set (a push, or a pan to another place in it), as the Animation recipe says, not one framing for the whole video; the lens only when the narration goes inside (B27.6), at most one.
Keep `sfx.ts` and `plan.ts` importing only plain `.ts` modules (`../../src/sfx.ts`, `../../src/schema.ts`, `../../src/layout.ts`...), never `../../src/design/index.ts`: render.mjs loads them in plain Node (rule B26). Only `index.tsx` may import the design index, and in `index.tsx` import components ONLY from `../../src/design/index.ts`: never from a file path such as `../../src/components/IsoNature.ts` (a wrong extension passes `npm run check`, the render fails).
**Before you say an object is missing (`needs`):** search the library for the same single piece (never a whole scene or set): `remotion/src/dictionary.ts`, `remotion/out/assets-sheet*.png` (`npm run assets-sheet`), `node remotion/catalog-export.mjs`, `remotion/src/components/Iso*.tsx`. List in `needs` only what you searched for and did not find.
Expected: both files exist and are edited (step 5 checks that they compile).

{STEP_MARK}5: type check and style check
Run, from `remotion`: `npm run check`
Expected: the only output is the line `> tsc --noEmit` and nothing after it (no `error TS` line). Fix every error (an unused import or variable is an error) and run it again until it is clean.
Run, from `remotion`: `npm run style-check -- {slug}` (it also checks that every relative import points at a file that exists with exactly that path and extension)
Expected: no output line starts with `FAIL`. A line `<file> tidak ada; maksudnya <other file>?` is a wrong import: fix it, run it again. Copy the `summary:` line and every `FLAG` line into your report.

{STEP_MARK}6: one still picture
Create the folder `remotion/out/{slug}` if it does not exist, then write the file `remotion/out/{slug}/job.json` with this content: `{{"mode":"still","story":"stories/{slug}.json","composition":"video-{slug}","beat":"hook","out":"{slug}/hook.png"}}`
Run, from `remotion`: `node render.mjs out/{slug}/job.json`
Expected: the last output line is `{{"type":"done", ...}}` and `remotion/out/{slug}/hook.png` exists.
Then render the rest of the stills with the same pattern. One picture per beat (the middle of each beat): write `remotion/out/{slug}/beats.json` with `{{"mode":"stills","story":"stories/{slug}.json","composition":"video-{slug}","out":"{slug}/beats","at":0.5}}` and run `node render.mjs out/{slug}/beats.json` (it writes `remotion/out/{slug}/beats/<beat id>.png`). One picture of the wide shot: write `remotion/out/{slug}/wide.json` with `{{"mode":"still","story":"stories/{slug}.json","composition":"video-{slug}","time":0.5,"out":"{slug}/wide.png"}}` and run `node render.mjs out/{slug}/wide.json` (t 0.5 is the hook's wide shot). Look at every picture against B27: the set fills the frame, real scale, no overlap, nothing yellow behind the top text, the hero in the centre third in the wide shot. Measure the fill: `npm run fill -- {slug}` reads a rendered video, so run it only when a rendered video of this slug already exists and list every beat over 35 % empty brand background in your report; without a video (the usual case: this brief asks for no full render), judge each still by eye against the same 35 % and say so. The establishing push (the wide shot to the main shot) must be in `plan.ts` as the first beat's camera keys, not only in the picture. **Object check (DESIGN.md B35 to B39):** list every drawn object with the real thing it shows; run the flat silhouette test (one flat colour, a stranger names it) on the hook hero and on every object a beat is about; render stills with this video's own composition `video-{slug}` (never the default one) at the hook, each beat, the in-between frames of every camera move and fade, and the last frame; open them and fix any object that does not read as what the narration names. Fix what is wrong and render again. Then run `npm run style-report -- {slug}`; expected: `remotion/out/{slug}/style-report.md`. Do not render the full video.

{STEP_MARK}7: narration text
Target voice apps: {targets}. For each one run, from the repository root (`<target>` is `voicestudio`, `elevenlabs` or `googleai`):
`python -c "import json,sys; sys.path.insert(0,'.'); from klipian import motion; print(motion.narration_export(json.load(open(sys.argv[1],encoding='utf-8')), sys.argv[2])['text'])" remotion/stories/{slug}.json <target>`
Expected: the text to copy into that app. Paste it in your reply as it is, one block per app.

{STEP_MARK}8: tell the person
In plain words: open `/create-motion`, choose the folder `remotion/videos/{slug}` of the repository (on ian's PC `D:\\github-repos\\klipian\\remotion\\videos\\{slug}`), press "Load the story from the folder", make the voice in their own voice app, choose the audio file, press "Match with the narration", look at the preview, then Render.
Expected: your reply ends with these instructions."""


def brief_stage(p: dict, opts: dict) -> int | None:
    """Voice first (the option "flow"): stage 1 is the story and the narration text only, stage 2 (once the voice is matched in klipian) builds the picture
    to the voice. None for picture first, where one brief does everything."""
    if opts.get("maker") == "zip":                                      # another AI outside the repo, ONE brief: two parts (it waits for the wav, attached in its chat, in between); 4 = one shot, only a zip project made before B88 (flow "picture")
        return 3 if opts.get("flow") == "voice" else 4
    if opts.get("flow") != "voice":
        return None
    return 2 if (p.get("voice") or {}).get("aligned") else 1


def _stage_steps(text: str, slug: str, stage: int, p: dict) -> str:
    """The steps of the one-stage brief cut to this stage and renumbered. Stage 1: write and validate the story, print the narration (no folder, no
    pictures). Stage 2: the story and the voice-timed story are given; make the folder and draw the beats to the voice (no new narration)."""
    head, *parts = text.split("\n\n" + STEP_MARK)
    sec = {int(x.split(":", 1)[0]): x for x in parts}
    pdir = _m.project_dir(p["id"]) if stage == 2 else None
    if stage == 3:
        return _zip_steps(head, sec, slug)
    if stage == 4:
        return _zip_shot_steps(head, sec, slug)
    if stage == 1:
        sec[1] = sec[1].replace("Save it as", "Print the whole story JSON as one fenced `json` block in your reply (the person pastes it into klipian) and save it as", 1)
        sec[8] = ("8: tell the person\nIn plain words: open `/create-motion`, go to the step \"The AI's answer and the storyboard\", paste the story JSON, check the claims and choose a title, "
                  "then make the voice from the narration text in their own voice app and import it in the step \"Import the voice and match it\". The picture is built after the voice: "
                  "klipian then gives a second brief for it. Do not make the video folder, the pictures or any code now.\nExpected: your reply ends with these instructions.")
        keep = (1, 2, 7, 8)
    else:
        try:                                                          # the timed story goes INTO the brief, so a session without klipian's workspace can use it too
            voiced = json.loads((pdir / "story.voiced.json").read_text(encoding="utf-8"))
        except (OSError, ValueError):
            raise _m.MotionError("brief", "The matched voice has no timed story: match the voice again, then copy the build brief.") from None
        blob = json.dumps(voiced, ensure_ascii=False, separators=(",", ":"))
        sec[1] = ("1: write the voice-timed story\nDo: the story was written first and its voice is already made and matched in klipian, so the narration is FINAL and every beat already has "
                  f"its time from the voice. Save the JSON below exactly as `remotion/stories/{slug}.json` (never change a narration, a beat, a time or a claim: a change would make the voice not fit) "
                  f"and build the picture to these times.\n```json\n{blob}\n```\n"
                  f"Expected: the file `remotion/stories/{slug}.json` exists and is plain JSON.")
        sec[4] = sec[4].replace("Do: read", "Do: build every beat to the times of the voice-timed story. Read", 1)
        sec[8] = (f"8: tell the person\nIn plain words: open `/create-motion`, choose the folder `remotion/videos/{slug}` of the repository, press \"Load the story from the folder\", "
                  "press \"Match with the narration\" again (the story file changed), look at the preview, then Render.\nExpected: your reply ends with these instructions.")
        keep = (1, 2, 3, 4, 5, 6, 8)
    out = [head]
    for n, k in enumerate(keep, 1):
        out.append(f"{STEP_MARK}{n}:{sec[k].split(':', 1)[1]}")
    return "\n\n".join(out)


def _zip_steps(head: str, sec: dict, slug: str) -> str:
    """The zip route (stage 3): ONE brief for the whole conversation. Part A (now): the story and the narration text, then stop. Part B (after the person attaches the wav: it times the story to it with the kit): build the folder to the voice and hand it back as one zip. The person never pastes a second brief."""
    a1 = sec[1].replace("Save it as", "Print the whole story JSON as one fenced `json` block in your reply (you read it again in part B; the person does not paste it anywhere) and save it as", 1)
    a_stop = ("A4: stop and wait\n"
              "Do: end your reply with these words to the person: make the voice (a wav) from the narration text in your own voice app (Google AI Studio, Generate speech) and attach the wav "
              "to this same chat. Nothing to import or download first. "
              "Make nothing else until it arrives: no video folder, no pictures, no code.\n"
              "Expected: your reply ends with that request.")
    b1 = ("B1: time the story to the voice\n"
          "Do: the person attaches the voice, a wav. Run `python kit/timewav.py <the story json file> <the wav> <out-folder>` (the kit is in the pack and needs only Python): "
          "`<out-folder>/story.voiced.json` is the voice-timed story, so the narration is FINAL and every beat has its time from the voice. "
          f"Save it exactly as `remotion/stories/{slug}.json` (never change a narration, a beat, a time or a claim: a change would make the voice not fit), `<out-folder>/words.json` as the video's `words.json`, and build the picture to "
          "these times. You cannot hear the wav and do not need to: the times are how you know it. Cannot run Python? Spread each beat's words over the wav's length by hand in proportion to the words' lengths, and list that under \"Not checked\".\n"
          f"Expected: the file `remotion/stories/{slug}.json` exists and is plain JSON.")
    b4 = sec[4].replace("Do: read", "Do: build every beat to the times of the voice-timed story. Read", 1)
    b_last = (f"B7: hand back the zip\n"
              f"Do: zip the folder `{slug}/` as `{slug}.zip` (one top folder, no other file) and give it to the person. In plain words: in klipian press "
              "\"Import the zip\" (the story, the claims and the video come from it), import your wav in the Voice step and press \"Match with the narration\", look at the preview, then Render.\n"
              f"Expected: `{slug}.zip` exists and your reply lists what you could not check.")
    steps = [("A1", a1), ("A2", sec[2]), ("A3", sec[7]), ("A4", a_stop), ("B1", b1), ("B2", sec[2]), ("B3", sec[3]), ("B4", b4), ("B5", sec[5]), ("B6", sec[6]), ("B7", b_last)]
    out = [head, "## PART A: now (story and narration text)"]
    for label, text in steps:
        if label == "B1":
            out.append("## PART B: after the person attaches the voice, a wav (build the picture)")
        out.append(f"{STEP_MARK}{label}:{text.split(':', 1)[1]}")
    return "\n\n".join(out)


def _zip_shot_steps(head: str, sec: dict, slug: str) -> str:
    """The zip route, one shot (every look but ricks): the story, its claims, the video folder and the zip, all now. The narration text is not printed: klipian makes it
    from the story, and the voice is made and matched in klipian afterwards, so the beats are written to the length of their seconds."""
    last = (f"8: hand back the zip\n"
            f"Do: zip the folder `{slug}/` as `{slug}.zip` (one top folder, no other file) and give it to the person. In plain words: in klipian press 'Import the zip', then check the claims, "
            f"make the voice from the Script step, import it and match it, look at the preview, then Render.\n"
            f"Expected: `{slug}.zip` exists and your reply lists what you could not check.")
    out = [head]
    for n, text in enumerate([sec[1], sec[2], sec[3], sec[4], sec[5], sec[6], last], 1):
        out.append(f"{STEP_MARK}{n}:{text.split(':', 1)[1]}")
    return "\n\n".join(out)


ZIP_NOTE = """**Zip mode: you work outside klipian's repository.** The person gave you `klipian-motion-pack.zip`: unzip it and read `HOW-TO.md` first: it says which rules files this pack holds and what to read (read as little as it allows, every token costs the person). Where this brief says `remotion/X`, read it as `X` of the pack. You probably cannot run `npm`, a render or the checkers (there is no `node_modules` in the pack): do every step that needs only files, skip the ones that need a render or `npm`, and list each skipped check under "Not checked" in your reply. Never invent a command's output.

**Step budget (an assistant can run out of steps before the zip exists):** read the pack once, write ALL the files of the folder in as few steps as you can (index.tsx is the biggest: write it in one go, not piece by piece), and zip right after. Do not retry a command that failed or try the checkers. If you run short, still zip what you have and say which file is missing: a zip with a gap is better than none.
"""


def _zip_note(opts: dict, stage: int | None) -> str:
    if opts.get("maker") != "zip":
        return ""
    if stage == 4:
        return ZIP_NOTE + ("**One shot, one zip:** do the whole video now. Deliver **one zip** named `{slug}.zip` with exactly one top folder `{slug}/` holding the video's files (index.tsx, story.json, meta.json, "
                           "plus plan.ts, sfx.ts, set.json, words.json as the example of your look has). Its story.json is the WHOLE story (the narration of every beat, the claims with their sources, "
                           "titles, post, music): klipian reads the facts and the narration text from it. The voice is made afterwards in klipian and the beats are fitted to it, so write every beat's narration "
                           "to the length of its seconds. Put nothing of `src/` in it.\n\n")
    return ZIP_NOTE + ("**One conversation, two parts, one brief:** this is the only brief you get. Part A now: the story JSON and the narration texts in your reply, then stop and wait. "
                       "Part B once the person attaches the voice (a wav): time the story to it with `kit/timewav.py`, build the picture to the voice and deliver **one zip** named `{slug}.zip` with exactly one top folder `{slug}/` holding the video's files "
                       "(index.tsx, story.json, meta.json, plus plan.ts, sfx.ts, set.json, words.json as the example of your look has). Its story.json is the voice-timed story that `kit/timewav.py` made from the wav, unchanged. "
                       "Put nothing of `src/` in it. The person imports the zip in klipian.\n\n")


def _stage_note(stage: int | None) -> str:
    if stage == 4:
        return "**One shot (picture first):** write the story and build the video folder now, in this one reply. The voice comes later in klipian, which fits the beats to it.\n\n"
    if stage == 1:
        return "**This is stage 1 of 2 (voice first):** write the story and the narration text only. The picture is built in stage 2, after the voice is made. Do not make the video folder, the stills or any code in this stage.\n\n"
    if stage == 3:
        return "**Two parts (voice first):** part A now writes the story and the narration text; part B starts only when the person attaches the voice (a wav). Do not make the video folder, the stills or any code before it.\n\n"
    if stage == 2:
        return "**This is stage 2 of 2 (voice first):** the story and its voice already exist. Build the video folder and the picture to the voice; the narration is final.\n\n"
    return ""


def _steps_for(p: dict, slug: str, opts: dict, stage: int | None) -> str:
    if stage is None:
        return _steps_text(slug, opts, bool(p.get("agent")))
    return _stage_steps(_all_steps_text(slug, opts), slug, stage, p)


def _reference(cat: dict, p: dict, d: int, kind: str) -> str:
    """The long part both briefs share: the structure, the beat kinds, the rules, the checklist, the catalogue and the answer format."""
    rule = hashtags_mod.brief_rule(profiles.hashtag_settings())
    music = ", ".join(f"`{t}`" for t in _m.MUSIC_TRACKS.values())
    checklist = _numbered(CHECKLIST)
    slug = video_slug(p["topic"])
    save = (f"**Agent mode:** save the same JSON to `remotion/stories/{slug}.json` (save nowhere else). Run `node remotion/validate.mjs remotion/stories/{slug}.json` from the repository root and fix every error until it prints `\"ok\":true`. Then print the JSON in a fenced `json` block in your reply too."
            if kind == "custom" else
            "**Agent mode:** save the same JSON to `remotion/stories/<slug>.json` (the slug is the topic in lowercase with hyphens; save nowhere else). Run `node remotion/validate.mjs remotion/stories/<slug>.json` from the repository root and fix every error until it prints `\"ok\":true`. Then print the JSON in a fenced `json` block in your reply too.")
    return f"""## Structure for {d} seconds

{_structure_text(d, _m.options_of(p))}

Adapt the kinds and seconds to the topic if needed, and let the beats add up to about {d} seconds (an estimate, any length the story needs is fine; write the sum in `duration`); each beat has 2 to 4 moments of movement. {d} seconds is the plan: the voice and the render decide the real length, so a few seconds more or less in the final video is fine.

## Beat kinds

{_beat_kinds_text(cat)}

## Channel rules

{CHANNEL_RULES}

## Composition

{COMPOSITION}

## Checklist (tick each item with evidence before you answer)

{checklist}

## Fact rules

{FACT_RULES}

{_catalog_text(cat, _m.kind_of(p))}
## Title, description and hashtags

Give three title options in `titles` (each at most 100 characters). Put the post description in `post.description` (no hashtags in it, no URLs; klipian adds the source links itself) and the hashtags in `post.hashtags`. Also give `thumb`: the 3 to 8 word text of the thumbnail card, a curiosity-gap question or surprising claim the video really answers (no clickbait, keep the key detail out, a number when the topic has one, not the title word for word), with its one key word or number between `*...*` for yellow, e.g. `Gurita punya *3 jantung*?`. **Hashtags for this profile:** {rule}

## Answer format

Music tracks: {music}.

Fields: `question`, `titles` (exactly 3), `duration` ({d}), `beats`, `claims`, `post`, `needs`, `bible` (1), `music` (`{{"track": ...}}`), and the optional `theme` and `stage`. Beat fields: `id`, `kind`, `dur`, `narration`, `text` (at most 6 words), `scene` (`bg`, `items`), `sfx`, and optionally `camera` and `transition`. The examples below show the shape.

**Chat mode:** reply with one fenced `json` block and nothing else.
{save}
Plain JSON only: no code, comments or trailing commas.

{_examples_text(cat, d, kind)}
"""


def _report_text() -> str:
    return """
## Report (agent mode: fill every line, with pasted evidence)
- Story file: the path you saved.
- Validator output: the whole output of `node remotion/validate.mjs`, and any warning left, with why.
- Folder: the full path. Style check: the summary line and the FLAG lines. The still picture: its path. Narration texts: pasted.
- Objects checked: each drawn object and the real thing it shows (silhouette test and stills opened).
- Not done or not checked: list it."""


RICKS_DROP = ("**A body or a jointed hero (B43", "**Own set per video (B27.15", "**The text format is the channel's:**", "**The feed look (B44):**", "**People (B43")
RICKS_CHECKS = ('RICKS CHECKS (klipian refuses the zip on these, so build to them): (1) NO `sting` beat unless the person asked for "intip" (B46 l): the beats are hook, the story beats, outro. (2) The camera (B67, B69 for ricks3): in `shots: Shot[] = [ { from, a, b?, ease } ... ]` at least 60 % of the shots move (the camera or the look-at travels 0.06 m/s or more), none above 0.9 m/s, at least 2 kinds of easing among the moving shots (io, lin, out, in), and the last shot ends on the first shot\'s framing within 5 cm (the loop); write `from` as a number, `T.x` or a word time and each camera as `frame(...)`, `cam(x, y, z, lx, ly, lz)` or `{ pos: V(..), look: V(..) }` with numbers so the check can read it. The camera follows the narrative (B86): every shot has a `target` (the word or thing the voice names), never 3 shots in a row at one size, at least one top or steep high shot (45 degrees or more down), one aerial (camera 4 m or more up) and one low angle, a small detail followed by a wide at least once, and no close or medium shot steeper than 30 degrees. (3) Colours and fonts: the ricks look paints its own colours and names its own caption font (B46), so literal colours and `fontFamily` are fine here (the token rule is for the other looks). (4) Walks (B64): every `{ t, walk: [x, z], dur }` beat is at most 1.1 m/s from the person\'s `at` or last walk target (distance divided by `dur`); the render throws above that. Give every member an `at: [x, z]` and write the walks with numbers. (5) The set look (B99, B100, B105): no `look` pin (`v1`, `toon-line`), at least one real material (`ph=<kind>`), a `PHGround`, at least one modelled prop and more modelled shapes (`Lathe`, `Tube`, `Bevel`, `Extrude`, `Blob`) than plain primitives (`Cyl`, a cylinder, sphere or cone, a box up to 1.5 m), and no loaded file (`staticFile`, `useTexture`, `useGLTF`, a loader, an image or model file) (each a FAIL); a `painted()` drawing that loops more than about 60 times is noise (a WARN): use a `ph` kind. (6) People (B120, B124): every `Person` gives a `role` from `src/ricks3/roles.ts`, and at most one of them is a woman (`lashes: true`), with at least two men beside her (a FAIL). (7) The time of day (B126): a narration that names a night time (subuh, dini hari, malam, maghrib, isya, jam satu to empat pagi; not "semalam") sets `time: "night"` in the main and the outro `SceneDef` (a WARN: fix it, or say under "Not checked" why the word only names a thing, as "pasar subuh"). Run `python check.py <folder>` before you zip: for ricks3 it checks the camera, the walks, the set look, the people and the time of day.')
RICKS_CAST = ('RICKS CAST (ian 2026-11-29, 2026-12-01): every head is white (`skin: "#ffffff"`), the faces are SIMPLE (dot or ring eyes, NO nose, the mouth right under the eyes, a plain line for a brow), the cast is YOUNG and fits the story: costume and props come from each person\'s job (an apron and a cap for a seller, a beanie for a boy, a vest for a rival), and at most ONE person in five is older or has a moustache, a beard or glasses (B82). The sample videos and briefs of this pack are SAMPLES: never reuse their faces, names, clothes, sets or props, not even the exact look of one (a sample name such as Juned, Tegar, Sapto, Rusdi, Pak Darto, Tono, Mbah Karti, Mang Udin, Mbak Dewi, Bang Jaka, Mas Bagas, Bang Yoga or Dek Bimo is forbidden). The cast is male (B124, as in RicksClips: the main person is a man, at most one woman is shown and only when the story needs her, most stories have none; no old woman) and MIXED in age, build and job (a student, a driver, a seller, a clerk, a teen, a child ...). The main person is NOT called Pak ... or Bapak by default: pick a different, fitting name and title for every video (Kak, Dek, Mas, Mbak, Teh, Bu, a plain first name, a nickname). Write each person as a `Person` object in `cast.ts` (the fields of `src/ricks3/draw.ts`) and give each a face that differs from the last 10 videos in at least 2 face parts (B61).')
RICKS_MOVE = ("RICKS MOTION (ian 2026-11-29, 2026-12-01): the channel's soul is expressive, fluid acting, written as BEATS per person in `cast.ts` (`makeCast(members, tracks, SOLIDS)`, see `src/ricks3/act.ts`): `walk`, `attend` (the listener turns to the speaker), `glance`, `stance` (chest, listen, hip: a hand never hangs straight in an acted line), `point`, `operate` (a repeating job with both hands on a moving point: give the prop's REAL world path as the grip; B116: the grip stays within reach (about 0.5 m from the shoulder; a raised tool is held beside the head, never above it), and a job with the hands at two places, or a one-handed job's free hand, gives the left hand its own point with `gripL`, so no arm crosses the face, the same function the prop in `world.tsx` follows; the kit aims the hands at it through the camera and draws the arms in front of a nearer pot or counter, B102; a held prop turns about that grip point, never about its base or a corner, so its group sits at the grip and its parts around it, and salt or water leaves from the cap or spout in that turned frame, B103), `talk`, `face`, `hop`, `lean`. The kit already gives anticipation, overshoot, follow-through, planted feet, arcs and a head that leads the body: you give the beats, on the word times of the voice (`T` anchors from `words.json`). Every sentence gives someone an acted beat; gestures are BIG and the hands DO something (point, hold, grip a prop); the face changes at least once per beat; each person moves at their own rhythm. The mouth moves (`talk`) only on a line a person says as a quote inside the narration, never on the narrator's words (B46 n). Nobody sways or bounces without an acted beat (B80): a blink, a rare glance and a small weight shift come from the kit and are fine; stiffness is cured by acting well, not by shaking.")
RICKS_WALKS = ('RICKS WALKS (B64, the render THROWS on a breach: \'B64: a walk of 1.36 m/s\'): a `{ t, walk: [x, z], dur }` beat moves a person in a straight line at distance divided by `dur` metres a second, at most 1.1 m/s (`WALK_MAX` in `act.ts`). A 3 m walk needs at least 2.8 s, a 6 m walk 5.5 s. Work it out BEFORE you write the track; when the narration gives less time, shorten the distance (start closer, come in from the edge of the frame) or cut the shot, never speed the walk up. `python check.py <folder>` checks every walk beat.')
RICKS_FEED = ("**The feed look in ricks (B44, B46):** frame 0 is the thumbnail: the hook shot with the cast big (a head 30 to 47 % of the width in a close-up, 20 to 33 % in a medium group shot), the hook "
              "claim in 2 to 5 words as big white text with a black stroke in the top third (key words yellow), high contrast and saturated colour; objects never get faces "
              "(only the cast has one); look at a 200 px wide still of frame 0 before you answer.")
RICKS_FRAMING = ("RICKS FRAMING AND TEXT (ricks3): THE SET IS RICH (B99) AND MADE IN CODE (B105: no downloaded asset, no texture file, no 3D model, so the video builds anywhere): every floor, wall, wooden thing, ground and roof gets a real-looking material made in code (`src/ricks3/proctex.ts`): `RBox ph=<kind> phRep=[x, y]`, `<PBRMat ph=<kind> rep=[x, y] color=<tint> />` on your own meshes, `<PHGround ph=<kind> />`; kinds wood, planks, plaster, tiles, terracotta, grass, concrete, roof, brick, fabric; clean, bright, saturated, tinted to the video's colours. EVERY PROP IS MADE (B112, the default; forma is optional): a prop, and a big object such as a stove, a wall or a house, is a few named parts, each a three.js geometry written in code with the builders of `src/ricks3/made.tsx` (`lathe` a profile [radius, height][] turned round, `tube` through points, `ext` a Shape outline with holes given a depth, `rbox` a rounded box, `archPts` and `rect` for outlines, several geometries in one part as an array, `flip` for a tunnel's inside, `sculpt` from `src/ricks3/sdf.ts` for a soft one (B113: fruit, bread, a sack, a cushion, an animal's body: balls, eggs and bent tubes melted into one skin with `SU`, cut with `SUB`, a second colour with `paint`; worked example `src/ricks3/sculptExample.ts`)), drawn with `<Made id=\"pot\" parts={POT} mat={POT_MAT} pos={[x, 0, z]} />` (foot at y 0; `blob={false}` for a pot sunk in a stove, stacked trays, a wall). Each part has a material (`MadeMat`): a proctex kind `ph` (wood, fabric, concrete, brick, roof, plaster) or a finish `fin` from `src/ricks3/finish.ts` (brushed, chrome, plastic, rubber, paint, enamel, cord), `rep` repeats per metre, `metal`, `clear` (clear coat 0.35 to 1 for paint, enamel, plastic), `env` (2.4 to 3 for metals); the kit shades every part (cavity and foot occlusion, creased normals, box UVs, a contact shadow) and drops zero-area triangles. The worked example is `src/ricks3/madeExample.tsx` (a steel pot with a rolled rim, band, loop handles and rivets; a brick stove with arched fire mouths, a cap with pot holes, iron frames, soot). Small props may also be MODELLED (B105, the RicksClips3000 look: a rolled rim, a bulging belly, a curved handle, a spout, bolts, knobs, wheels) with `src/ricks3/shapes.tsx`: `Lathe` (a profile [radius, height][] turned round: pots, kettles, jars, bottles, bowls, cups, lamp shades, stools, knobs), `Tube` (a smooth tube through points: handles, spouts, cords, bars, pipes, frames), `Bevel` (a box with rounded edges: counters, doors, boards, phones), `Extrude` (a flat silhouette [x, y][] given a thickness and rounded edges: knives, scissors, keys, sandals, chair backs, sign boards, leaves), `Blob` (a lumpy, stretched sphere, seeded: fruit, vegetables, rocks, bread, cushions, bags, bushes), `Beam` (a light shaft from a window); each takes `ph` for a material made in code; never a plain box or cylinder for a thing a person holds or the camera shows close (the check FAILs a world with more plain primitives than modelled shapes: `Cyl`, cylinders, spheres, cones and boxes of at most 1.5 m count as plain; walls, floors and ground stay `RBox` and are not counted). Before you write a prop's profile, write its parts in a comment: rim, belly, neck, shoulder, handle, spout, foot, lid, knob, bolts (the RicksClips3000 objects always have them), then model each part; the worked example `tukang-cor-yang-menyiram-lanta/world.tsx` shows how (a hose gun of barrel, collar, grip, trigger and tip; a crowbar turned from a profile with a flattened chisel; a tap; a sculpted sand heap with a shovel; a calendar painted in code); metal props metal 0.85 rough 0.25, ceramics 0 / 0.22, plastic 0 / 0.42. A held prop turns about the point the hand holds (B103). `RicksScene` lights it by default (sun, sky light, a room environment for reflections, a warm grade), so write NO `look` in the `SceneDef` (`toon-line` and `v1` are only for older videos). NO OFF-STAGE (B100): the world never ends inside a frame: a `PHGround` that runs past every frame edge, buildings (`House` from `src/ricks3/stage.tsx`: plaster walls, tiled roofs) behind and beside the set, a lane or a fence in front, a `Ceiling` over a room (seen from inside only); open the aerial and high shots and fix any empty sky or bare edge. THE SET LIVES (B98): `LightPool`, `Glow`, `Dust`, `Steam`, `Sway` from `src/ricks3/alive.tsx` (at least 3). THE TIME OF DAY (B126): the picture shows the hour the narration says; a night story (malam, dini hari, subuh, \"jam empat subuh\") sets `time: \"night\"` in every `SceneDef` (a navy sky with stars and a moon, dim moonlight, the cards warm) and its own lamps, fires and headlights are point lights in `world.tsx`. Pass the video's sounds to both scenes (`hits: sfx(story)` in the main and the outro `SceneDef`, B114): the lamps, steam and hanging things answer them. HYPERBOLE (B115): where a line exaggerates (melesat, meledak, kaget setengah mati, terbang ke langit), exaggerate the picture on that word with `src/ricks3/hyper.tsx` the anime way (B115 d: `<ImpactFrame>` round the scene in `index.tsx` on the hit, `SceneDef.hold` a hit-stop, `SceneDef.shake` with a `punch`, a `fly` beat in `act.ts` or `flight` for a prop, `Burst`, `DustCloud`, `Shockwave`, `Trail`, `Streaks`, `Twinkle`, `SpeedLines` over the scene; all drawn on twos), one or two per video, each with its own sound in `sfx.ts`. THE CAMERA PICKS THE SUBJECT OF THE WORD (B86). Before the shot list write a target list from `words.json`: for each word or phrase the voice names (a person, an object, a group, a place, an action, a number) the target and its time; a cut comes when the target changes (a sentence with two targets gets two shots) and every named object that exists in the set gets its own shot within 0.3 s of the word. Shot size by information: a person = medium, an emotion or reaction = close, an object = insert, how it works or what is inside = high angle or top-down insert, a group = wide, a place or scale = aerial or establishing wide, a number or sign = a frontal static insert held long enough to read, a consequence = wide then a reaction close. Every video has at least one top-down or steep high insert, one aerial and one low angle; never 3 cuts in a row at one size; a detail then a wide at least once. People are flat cards that turn by yaw only (the kit stretches them in height against a high or low camera up to 60 degrees, so they are never squashed, B104, and gives them room for a tall hat, B102), and a shot steeper than 30 degrees still shows people only small (wide, aerial) or not at all: top-down is for props, contents and layouts, and a person's close-up stays within 20 degrees of level. Moves have a motive: push-in = reveal or emotion, pull-back = scale or consequence, `tiltTo` from a person to the object next to them inside one shot, a side track for a moving subject, `orbit` of 30 degrees at most, a static hold for an insert to read; interior to exterior and small to large are cuts. Write each shot as intent with `frame(target, size, angle, { side?, w? })` (`src/ricks3/core.ts`: target = a point or `{ pos, h }`; size aerial, wide, medium, close or insert; angle eye, low, high, top or threeq) plus `orbit`, `tiltTo`, `dolly`; every shot carries a `target` string. The worked example `penjual-berondong-yang-memangg` is made with the B86 camera: copy its way of framing. a head is 20 to 33 % of the frame width in a medium group shot and 30 to 47 % in a close-up; people are 15 to 35 % of the frame height in a wide; nobody is cropped at an edge except while the voice names an object. `Captions` are bold white with a black stroke, ONE word at a time (ian 2026-12-01, his choice over the reference's 1 to 3), centred at 70.8 % of the height, changing instantly (no pop, no fade); a `Pill` comes in 0.1 s before each number's word (B45). The hook claim is gone after the first sentence and fades back in over the last 0.5 s; the outro is a second `RicksScene` that replays the first moment, so the last frame equals frame 0 (the loop). The hook text, `Pills`, the explain card and the outro scene are not in the kit: copy them from the worked example `penjual-berondong-yang-memangg` (`index.tsx`, `cutaway.tsx`) and change what the story needs. Run `node scripts/ricks3KitCheck.mts` and `node scripts/ricks3Frame.mjs` before you hand over.")
RICKS_TEXTS = (RICKS_CHECKS, RICKS_CAST, RICKS_MOVE, RICKS_WALKS, RICKS_FRAMING)         # the one source: motion_pack and motion_skill import this


def _rules_for_look(rules: list[str], look: str | None) -> list[str]:
    """The hard rules for a look: ricks (B46) has its own cast, text and set, so the B43, B44, B27.15 set-kind and TopText rules are swapped for its own."""
    if look != "ricks":
        return rules
    return [r for r in rules if not r.startswith(RICKS_DROP)] + [RICKS_FEED, *RICKS_TEXTS]


def build_brief(p: dict) -> str:
    """The brief any agent can follow. Kind Khusus: the hard rules first (numbered), the exact files, the steps with each command and its expected result, the
    fallback for an assistant that cannot run commands, the common mistakes, then the options and the reference. Kind Otomatis: the story only (chat or file)."""
    cat = _m._catalog()
    d = p["duration"]
    opts = _m.options_of(p)
    kind = "custom" if _m.kind_of(p) == "custom" else "template"
    notes = f"\n\n**Notes from the person making the video:** {p['notes']}" if p.get("notes") else ""
    look = opts["look"] if opts["look"] in LOOKS else (p.get("look") if p.get("look") in LOOKS else None)     # the option; a top-level look (the brief CLI) is the fallback; auto = the agent chooses
    rules = _numbered(_for_options(_rules_for_look(HARD_RULES, look), opts)).replace(LOOK_MARK, look_text(look))
    if kind == "custom":
        slug = video_slug(p["topic"])
        mistakes = _numbered(_for_options(MISTAKES, opts))
        text = _custom_brief(p, cat, d, opts, kind, notes, look, rules, slug, mistakes)
        if p.get("agent") and brief_stage(p, opts) is None:                      # (a voice-first stage keeps the narration in the reply and has its own steps) the reader is an agent with a shell: drop what only a chat assistant or the page's person needs
            for old, new in ((f"\n\n{FALLBACK}", ""), (", then the fallback, the common mistakes,", ", then the common mistakes,"), (" Without them, use the fallback.", ""),
                             ("**Chat mode:** reply with one fenced `json` block and nothing else.\n", ""), ("| The narration text | printed in your reply, one block per target voice app |\n", ""),
                             (": the narration goes in your reply)", ")"), (" Narration texts: pasted.", "")):
                if old not in text:
                    raise _m.MotionError("brief", f"the agent brief lost a part it trims: {old[:40]}")
                text = text.replace(old, new)
        return text
    return _template_brief(p, cat, d, opts, kind, notes, rules)


def _custom_brief(p, cat, d, opts, kind, notes, look, rules, slug, mistakes) -> str:
    stage = brief_stage(p, opts)
    if True:
        return f"""# klipian intip: one short vertical explainer video (about {d} seconds)

You are an AI that makes one short vertical animated explainer for the channel klipian intip. **Topic:** {p['topic']}{notes}

Work in this order: 1 the rules, 2 the files you must produce, 3 the steps, then the fallback, the common mistakes, the options and the reference. With file access and a shell in the repository ({REPO_ROOT}), do all the steps. Without them, use the fallback.

## 1. Hard rules (never break these)

{rules}

**Stop rule:** if a step fails, report it and stop; claim only what you saw.

{_produce_text(slug, stage)}

{_stage_note(stage)}{_zip_note(opts, stage).replace("{slug}", slug)}{_steps_for(p, slug, opts, stage).replace(READ_MARK, read_text(look))}

{FALLBACK}

## Common mistakes (check before you answer)

{mistakes}

{_options_text(opts)}

{_kind_text(kind)}

# Reference (the details the steps above point to)

{_reference(cat, p, d, kind)}
## The smallest custom video file

{MINIMAL_VIDEO}
{_report_text()}

If something is unclear, choose the safest option, write the choice in `needs` or in your report, and continue.
"""


def _template_brief(p, cat, d, opts, kind, notes, rules) -> str:
    return f"""# klipian intip: one short vertical explainer video (about {d} seconds)

## Read this first

You are an AI. You make one short vertical animated explainer for the channel klipian intip, from the topic below. The video is made from one JSON story.

**Mode.** With file access to the repository ({REPO_ROOT}), do the story and save it as the Answer format says. In chat only, print the JSON in your reply.

**Topic:** {p['topic']}{notes}

**Hard rules (never break these):**
{rules}

**Definition of done:** the story JSON, checked (agent mode: validated; chat mode: checked against the checklist). **Stop rule:** if a step fails, report it and stop; claim only what you saw.

{_options_text(opts)}

{_kind_text(kind)}

## The story

1. Find the hook: an everyday hook of about 3 seconds (see the channel rules).
2. Research the facts with web search. Open each source yourself; every claim needs a URL.
3. Write the beats (see the beat kinds): the sting right after the hook only when the options ask for it (B132), then two or three beats, one claim each.
4. Choose each beat's scene as the kind above says.
5. Give three titles, a description, hashtags, `music`, and the optional `theme` and `stage`.
6. Check the story against the checklist, then answer as the mode says.

{_reference(cat, p, d, kind)}
If something is unclear, choose the safest option, write the choice in `needs` or in your report, and continue.
"""


def build_revise_brief(p: dict, beat_ids: list[str], note: str = "") -> str:
    """For rejected claims: only the beats that use them go back to the AI, with what was rejected and why."""
    story = _m.story_of(p["id"])
    if story is None:
        raise _m.MotionError("no_story", "There is no story to revise yet.")
    known = [b["id"] for b in story["beats"]]
    beat_ids = [b for b in dict.fromkeys(beat_ids or []) if b in known]
    facts = _m.facts_of(p["id"])
    rejected = [(i, f) for i, f in enumerate(facts, 1) if f.get("status") == "rejected"]
    if not beat_ids:                                        # by default: the beats that use a rejected claim
        beat_ids = [b for b in known if any(b in f["beats"] for _, f in rejected)]
    if not beat_ids:
        raise _m.MotionError("nothing", "Reject a claim first (or choose the beats to revise).")
    cat = _m._catalog()
    parts = [b for b in story["beats"] if b["id"] in beat_ids]
    bad = "\n".join(f"- Claim {i}: {f['text']}\n  Sources given: {', '.join(f['sources'])}" + (f"\n  Why it was rejected: {f['note']}" if f.get("note") else "") for i, f in rejected) \
        or "- (no claim was rejected: the person chose these beats to revise)"
    keep = "\n".join(f"- Claim {i}: {f['text']} [{f.get('status', 'pending')}]" for i, f in enumerate(facts, 1))
    note_text = f"\n**Note from the person:** {note.strip()}\n" if str(note or "").strip() else ""
    return f"""# Revise some beats: {p['topic']}

Hello. A fun-fact motion video for the channel "klipian intip" was planned from your JSON, and a person checked its facts.
Some claims were **rejected**. Please revise **only the beats listed below**; every other beat stays as it is.
{note_text}
## What was rejected

{bad}

## All claims now (the ones marked [checked] stay true: do not change them)

{keep}

## The beats to revise (current JSON)

```json
{json.dumps(parts, ensure_ascii=False, indent=1)}
```

## What to do

- Search the web again. Replace what was rejected with something you can back with a source URL; if you cannot, **leave it out** and
  make the beat about something that is certain.
- Keep each beat's `id` and `dur` the same (the video must keep its {p['duration']} seconds), and the same channel rules and catalogue as before.
- Keep the hook rules (B41): the claim as big text in frame 0, the first word at 0 s, the answer held back to about 70 %.
- Keep the loop-back ending (no mascot, label, pill or voice in the outro), and the "Intip yuk!" sting (voice only, right after the hook) only when the options have it (B132).
- Keep the options of this video: loop {'yes' if _m.options_of(p)['loop'] else 'no'}, Intip yuk! {'yes' if _m.options_of(p)['sting'] else 'no'}, music {_m.MUSIC_TRACKS[_m.options_of(p)['music']]}, voice apps {_m.voice_apps_text(_m.options_of(p)['voiceTargets'])}.
- Give the **complete list of claims** again in `claims` (the checked ones unchanged, the revised ones with sources), with the beats that use them.

## Reply format

Reply with **a single JSON block** and nothing else, plain JSON only:

```json
{{
  "beats": [ ...only the revised beats, each complete, with the same id and dur... ],
  "claims": [ {{ "text": "...", "beats": ["beat-id"], "sources": ["https://..."] }} ]
}}
```

{_catalog_text(cat, _m.kind_of(p))}"""


def build_fix_message(errors: list[dict], kind: str = "main", options: dict | None = None) -> str:
    """What to paste back to the AI when its answer was not accepted: every problem with where it is."""
    lines = []
    for e in errors:
        where = f"`{e['path']}`: " if e.get("path") else ""
        lines.append(f"- {where}{e['message']}")
    what = ("only the replaced beats and the full claims list, as before" if kind == "revise" else "the whole JSON story")
    keep = ""
    if options is not None:                                  # the options stay as the person chose them
        keep = (f"\n\nThe options of this video stay as they are: loop {'yes' if options['loop'] else 'no'}, Intip yuk! {'yes' if options['sting'] else 'no'}, "
                f"music {_m.MUSIC_TRACKS[options['music']]}, voice apps {_m.voice_apps_text(options['voiceTargets'])}.")
    return ("klipian could not accept your answer. These are the problems, with where each one is:\n\n"
            + "\n".join(lines)
            + f"\n\nPlease fix them and reply with {what} again: a single JSON block, plain JSON only (no code, comments or trailing commas), "
              "and nothing outside the block. Change only what is needed; keep everything else exactly as it was." + keep)


# --------------------------------------------------------------------------
# the short command (-create) the page offers next to the full brief
# --------------------------------------------------------------------------

LOOK_TOKEN = {"iso": "2.5d", "2d": "2d", "text": "teks", "ricks": "ricks"}


def short_command(p: dict) -> str:
    """The `-create` command for a project (.claude/skills/create/SKILL.md): the duration always, every other token only when it differs from the
    defaults (loop on, sting off (B132), all three voice apps, the default music, no notes, the look left to the agent). A `"` inside the topic or the notes becomes `'`."""
    opts = _m.options_of(p)
    quote = lambda s: '"' + " ".join(str(s).replace('"', "'").split()) + '"'
    parts = ["-create"]
    look = opts["look"] if opts["look"] in LOOK_TOKEN else p.get("look")
    if look in LOOK_TOKEN:
        parts.append(LOOK_TOKEN[look])
    parts.append(str(p["duration"]))
    if not opts["loop"]:
        parts.append("noloop")
    if opts.get("story") in ("dongeng", "kisah"):
        parts.append(opts["story"])
    if opts.get("direct") and look != "ricks":                       # ricks always goes straight in (B46 l)
        parts.append("langsung")
    if look != "ricks" and opts["sting"]:                              # the sting is opt-in (B132); ricks never has it, so it has no token (B46 l)
        parts.append('sting="intip yuk"')
    if opts["voiceTargets"] != list(_m.VOICE_TARGETS):
        parts.append("suara=" + ",".join(opts["voiceTargets"]))
    if opts["music"] != _m.suggest_music(p["topic"]):                 # the CLI suggests the same bed from the topic when the token is missing
        parts.append("musik=" + opts["music"])
    if p.get("notes"):
        parts.append("catatan=" + quote(p["notes"]))
    parts.append(quote(p["topic"]))
    return " ".join(parts)
