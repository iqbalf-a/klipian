---
name: klipian-video
description: Make a klipian intip video from the klipian brief the person pastes into this session, or from a brief file whose path they give. Use when the person asks to build a klipian video, or pastes a klipian brief. Writes the story JSON, the custom video folder under remotion/videos, and prints the narration text for their voice app. Never writes to workspace/, never needs an API key, never calls a voice or other service.
---

# klipian-video: from the brief to a custom video folder

You are the coding agent on this computer (Claude Code, Codex or another). The person copied a brief from the `/remotion` page and pastes it here, or gives you the path of a downloaded brief file, and asks you to make the video. klipian does not keep a brief file on disk: never assume one is saved. Work from the repository root (on ian's PC `D:\github-repos\klipian`; elsewhere the root of your checkout).

**The brief is the instruction.** It is written so that any agent can follow it: numbered hard rules first, the exact files to produce, then numbered steps, each with the command to run and the result to expect, a fallback, and the common mistakes. Do the brief's steps in its order and use its exact paths and names (its slug). This file only adds what holds for you.

## Rules (hold for every step)

Before writing a story, timing a voice, building, reviewing or revising, read `remotion/DESIGN.md`, then exactly one full look guide in `remotion/` (`DESIGN-2d.md`, `DESIGN-text.md`, `DESIGN-iso.md`, `DESIGN-ricks.md`, `DESIGN-blocky.md`, `DESIGN-horor.md` or `DESIGN-mini.md`). Map teks to text and 2.5d to iso. Use the selected look, defaulting to 2d for new requests without one. Read `remotion/profiles/<profile-id>.md` in full for the profile selected in the request or existing project, when available. Keep both selections through the WAV and revision stages. Never infer either from the other. With no matching profile guide, apply the shared and look rules only. For Ricks inspect the referenced Ricks3 examples. For Blocky also read `remotion/docs/BLOCKY-CAMERA.md`.

- Never write to `workspace/`. Never read or print secrets (`client_secret*.json`, tokens, keys).
- No API key, no service call. Web search for facts is yours to do; no voice service, no upload.
- The channel's musts (DESIGN.md section 0b, B16): the small "Intip yuk!" sting right after the hook, optional and off by default (B91, B132; draw it, when the brief asks for it, with `StingMark`, `remotion/src/components/StingMark.tsx`, B31: the pose comes from the slug; never hardcode the mascot and pill position), the loop-back ending (no mascot, label, pill or voice in the outro), and a consistent object style and animation. The brief's options (loop, sting, music, voice target, kind) stay as the brief says.
- The look is the brief's (B138: `iso`, `2d`, `text`, `ricks`, `blocky`, `horor` or `mini`; use the brief’s selection) and its hard rule on the look says what to draw with. Looks iso and 2d build a set, not a specimen: read `remotion/DESIGN.md` B27 and the Animation recipe first; open on a wide shot of the set, one scale per set, no overlap, hero in the centre third. Look text has no set.
- The text format is the channel's in every look: `TopText` (kicker + headline), `CaptionLayer` (bottom caption), no banner box. The style check FAILs a video without them, a look `iso` video with no iso geometry, and a look `2d` video whose hero is drawn with iso helpers.
- Give each fact a source URL, as the brief asks. Leave out what you cannot check.
- Never say a command passed without its output.

## Steps

1. **Get the brief.** Use the text the person pasted into this session. If they give a path, read that file. If they give only a name such as `<id>-brief.md`, ask for its path before you go on; do not search for it. Find its sections: `## 1. Hard rules`, `## 2. What you must produce`, `## 3. Steps`, the fallback, the common mistakes, `## Pilihan video` (the options), and `## Answer format`.
2. **Do the brief's Steps 1 to 8.** In short: research and write the story to `remotion/stories/<slug>.json`; `node remotion/validate.mjs remotion/stories/<slug>.json` until it says `"ok":true`; from `remotion`, `npm run new-video <slug> stories/<slug>.json`; draw the beats in `videos/<slug>/index.tsx` and `plan.ts` (DESIGN.md first; give the video its own set, B27.15, picked from the free kinds in `remotion/src/sets.ts` and declared in `videos/<slug>/set.json`; draw a thing in its real form, B27.16; reuse single pieces only when they are the same thing; at most three new loose supporting pieces); `npm run style-check -- <slug>` must print no FAIL; render one still (`node render.mjs out/<slug>/job.json`) and `npm run style-report -- <slug>`.
3. **Print the narration text for every voice app the brief lists** (`Target voice apps:`), with the brief's command (it uses `motion.narration_export(story, target)['text']`; `<target>` is `voicestudio`, `elevenlabs` or `googleai`). Paste each output as it is. What the export gives is exactly what the person copies:
   - `voicestudio`: plain narration only, one line per beat. Nothing else is in it: VoiceStudio reads every character aloud.
   - `elevenlabs`: one script; tags only from ElevenLabs' own list.
   - `googleai`: the script with expression tags from the verified list in `klipian/motion_voice.py` (`EXPRESSION_TAGS`), at most one per beat and six in all; the style description is a separate value. The tags are only in this export, never in the story JSON.
   The same texts are in the page: `/remotion`, step "Voice script", with a copy button each.
4. **Tell the person the next steps for `/remotion`**, in plain words: in step 3 ("Load the story from the Claude Code folder"), choose the folder `remotion/videos/<slug>` and show its full path; press **Load the story from the folder**. They do not need to paste the JSON. Then make the voice outside klipian; step 6 imports the audio file and matches it; look at the preview; then Render.
5. **If you cannot run commands or write files**, use the brief's fallback: the first line `FALLBACK: story only, no video folder`, the story JSON, the narration as plain text. Do not claim a folder, a validation or a style check.

## Your answer

Keep it short: the story file path, the video folder path, the style-check result (FAIL, FLAG lines), the still picture's path, the narration text, and the steps for the page. Say plainly what you could not check (for example a full render, which needs ian's run).
