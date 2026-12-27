# Klipian: how any AI agent works here

One file for every agent. Codex, Cursor, Copilot and others load `AGENTS.md` by themselves; `CLAUDE.md` and `GEMINI.md` import it. Change a rule here, never in a copy.

Klipian makes vertical videos in two ways: **Motion** (explainer videos drawn in code, `remotion/`) and **Clips** (cut from long videos, `klipian/` and `ui/`). The details are in the files named below. Open them: do not work from memory.

## Any agent, any tool

- A "skill" here is a plain Markdown file under `.claude/skills/<name>/SKILL.md`. Your tool does not list it? Open the file and follow it. Where it names a tool you do not have, use your own for the same result.
- Commands are for the repository root. Python is `.venv/Scripts/python.exe` when that exists, else `python`; use `-X utf8` on Windows.
- Something you cannot do (see an image, search the web, run a render): say so in the answer. Never report a check you did not run.
- Answer the person in their language, in plain words. Text in the app is English.

## Motion videos

### A new topic is a new job

A request to make a video or to put a topic on the Motion page, in any words ("buat topik ini", "lanjut topik berikutnya"), is `-create <look> <topic>`, also without `-create` in front and also when this conversation already made other videos. Follow `.claude/skills/create/SKILL.md` from its step 0, whole. Take the look, the length and the profile from the message; with no look it is 2d. Never infer the look from the profile, or the profile from the look.

A pasted brief from the app: `.claude/skills/klipian-video/SKILL.md`.

### The looks

| Look | In `-create` | Its guide in `remotion/` | Read too |
|---|---|---|---|
| `2d` | `2d` | `DESIGN-2d.md` | |
| `iso` | `iso` or `2.5d` | `DESIGN-iso.md` | |
| `text` | `teks` | `DESIGN-text.md` | |
| `ricks` | `ricks` | `DESIGN-ricks.md` | the Ricks3 examples it names |
| `blocky` | `blocky` | `DESIGN-blocky.md` | `remotion/docs/BLOCKY-CAMERA.md` |
| `horor` | `horor` | `DESIGN-horor.md` | one wav per person who speaks |
| `mini` | `mini` | `DESIGN-mini.md` | its two example videos |

A draft style on the Styles page has no guide yet: it is not a look, so say that and stop.

### Read before you work

Open the files again, in this turn, at each of these moments. What you read for an earlier topic, or before the conversation was compacted, does not count.

| Moment | Open |
|---|---|
| New topic | SKILL.md steps 0 to 2b, `remotion/DESIGN.md`, the guide of the one look, `remotion/profiles/<profile-id>.md` if there is one |
| A WAV arrives | SKILL.md from "Stage 2" to step 5 and the same design files, before any code |
| A revision | `remotion/AGENTS.md` and the rule about that point. It exists: follow it. It does not: say so |

Read a file whole, in parts when it is long. A search result or a cut line is not the rule.

### Stage 1 ends with the text for the voice

A valid story, or a topic on the Motion page, is not the end of stage 1. The same answer gives the narration ready to copy, without being asked: one section per voice app, each field in its own code block. Print the exact format and follow it:

```
python -X utf8 -c "from klipian.create_contract import STAGE1_ANSWER; print(STAGE1_ANSWER)"
```

The same goes for every rewrite of a narration.

### Rules come from the files, not from the last video

- An earlier video is an example of craft, not a rule. A habit in it that no file asks for is not carried into the next one.
- An idea of your own that would show in the video is told to the person as your own idea, never slipped in.
- When a rule and a wish of the person disagree, the person decides and you name the rule.

### Before you say a video is done

Run the checklist of SKILL.md step 3b and look at the rendered frames: the last frame against frame 0 (the loop), and every title at the start, middle and end of its time (nothing cut or covered). In the answer, list the rule files you opened in this turn and what you did not check.

## The app: where each feature lives

`python -m klipian selftest --only <names>` runs the checks in the last column. `README.md` explains each feature.

| Feature | Code | Checks |
|---|---|---|
| Edit: transcript, framing, captions, preview | `ui/index.html`, `ui/js/editor/`, `klipian/transcribe.py`, `klipian/facebox.py` | `migrate captions shotframe` |
| Find clips with AI, rubrics | `klipian/roundtrip.py`, `klipian/claude_api.py`, `klipian/gemini_api.py`, `prompts/rubrik/` | `brief claude geminibrief rubrics` |
| Autopilot | `ui/autopilot.html`, `klipian/autopilot.py` | `autopilot autopilotrun autopilotresult` |
| Sources, Add from YouTube | `ui/sources.html`, `klipian/ytdl.py`, `klipian/credits.py` | `ytdl credits` |
| Render of clips | `klipian/render.py`, `klipian/compose.py`, `klipian/jobs.py` | `render renderreq` |
| Motion page: new motion, videos, styles, skill | `ui/remotion.html`, `ui/js/remotion/`, `klipian/motion.py`, `klipian/motion_brief.py` | `motion motionbrief motionopts skill` |
| Motion voice | `klipian/motion_voice.py`, `klipian/motion_voice_export.py`, `klipian/tts.py` | `voice voiceparts voicefit` |
| Motion pack for a chat AI, import of its zip | `klipian/motion_pack.py`, `klipian/motion_skill.py`, `klipian/motion_import.py`, `klipian/pack_check.py` | `skill` |
| Library, schedule, upload | `ui/workspace.html`, `klipian/schedule.py`, `klipian/youtube.py`, `klipian/social.py` | `schedule upload youtube` |
| Profiles, Guest | `ui/profiles.html`, `klipian/profiles.py` | `profiles` |
| Admin, Guide | `ui/admin.html`, `ui/guide/`, `klipian/guide.py` | `adminmodel guide` |
| Server, routes, menu | `klipian/server.py`, `ui/js/shared/topbar.js` | `http` |

- Unit tests: `python -m unittest tests.<name>` and `node --test tests/<name>.test.js`; the video kit: `npm test` in `remotion`. Run the ones for what you changed.
- UI work: read `docs/ui-design.md` first. Plain JavaScript, no build step. A change in `klipian/*.py` needs a server restart, a change in `ui/` a reload.
- The tool is for anyone: no channel, person or PC path in code or in a look guide. What belongs to one channel goes in its `remotion/profiles/<profile-id>.md`.
- A new look or feature gets its row in this file in the same change (`tests/test_agents.py`).

## Never

- Read out, print or commit secrets: `workspace/**/secrets/`, `.env`, `client_secret*.json`, tokens.
- Write in `workspace/` by hand: it is the person's own data. The app and `python -m klipian.motion_register` write there. Test on a temporary workspace (`KLIPIAN_WORKSPACE`) and another port than 5177.
- Upload, publish or schedule anything unless the person asked for that one.
- Force-push, reset, stash, or commit files you did not make: other sessions work in this checkout too. `git add` by name, never `git add -A`. Outside `-create`, commit and push only when asked.
