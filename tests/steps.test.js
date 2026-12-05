/* The steps of a video on the /remotion page (ui/js/remotion/steps.js): node tests/steps.test.js */
const assert = require("assert");
const S = require("../ui/js/remotion/steps.js");
const { narrationFile, narrationCopyText } = require("../ui/js/remotion/narration.js");

let n = 0;
const eq = (got, want, what) => { n++; assert.deepStrictEqual(got, want, `${what}: got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`); };

// the order: video baru, brief, story (the folder, or the AI's answer), facts, title, the voice script, the voice, the preview, the render
eq(S.stepsFor("custom").map((s) => s.id), ["new", "brief", "story", "facts", "title", "script", "voice", "preview", "render"], "Khusus: the steps in order");
eq(S.stepsFor("template").map((s) => s.id), ["new", "brief", "answer", "facts", "title", "script", "voice", "preview", "render"], "Otomatis: the AI's answer takes the place of the folder");
eq(S.stepsFor("custom").map((s) => s.num), [1, 2, 3, 4, 5, 6, 7, 8, 9], "numbered 1 to 9");
eq(S.stepNum("custom", "render"), 9, "the render is step 9");
eq(S.stepNum("custom", "title"), S.stepNum("custom", "facts") + 1, "the title is its own step, right after the facts");
eq(S.stepNum("custom", "script") < S.stepNum("custom", "voice"), true, "the script for the voice app comes before the voice is imported");
eq(S.stepNum("custom", "preview") < S.stepNum("custom", "render"), true, "the preview comes before the final render");
eq(S.stepNum("custom", "answer"), "", "Khusus has no answer step");

// voice first (options.flow = "voice"): the story is pasted, the voice comes before the picture is built
eq(S.stepsFor("custom", "voice").map((s) => s.id), ["new", "brief", "answer", "facts", "title", "script", "voice", "build", "preview", "render"], "voice first: the build comes after the voice");
eq(S.stepsFor("custom", "picture").map((s) => s.id), S.stepsFor("custom").map((s) => s.id), "picture first is the order every video had before");
eq(S.stepsFor("template", "voice").map((s) => s.id), S.stepsFor("template").map((s) => s.id), "a template video has no voice-first order");
eq(S.stepNum("custom", "build", "voice") < S.stepNum("custom", "render", "voice"), true, "voice first: the build comes before the render");
{
  const v = (key, over = {}) => ({ kind: "custom", options: { flow: "voice" }, next: { key }, briefAt: 1, renderBlock: { state: "waiting", reasons: [] }, ...over });
  eq(S.activeStepFor(v("brief")), "brief", "voice first: the brief");
  eq(S.activeStepFor(v("paste")), "answer", "voice first: the story is pasted");
  eq(S.activeStepFor(v("voice")), "voice", "voice first: make the voice");
  eq(S.activeStepFor(v("align")), "voice", "voice first: match the voice");
  eq(["folder", "take", "retake"].map((k) => S.activeStepFor(v(k))), ["build", "build", "build"], "voice first: the folder is the last build step");
  eq(S.activeStepFor(v("blocked", { renderBlock: { reasons: ["The story in the folder changed: load it again first."] } })), "build", "voice first, blocked by the folder: the build step");
  eq(S.stepState("build", v("voice", { voice: null })), "waiting", "the build waits for the matched voice");
  eq(S.stepState("answer", v("voice", { story: { beats: [] }, folder: { state: "changed" } })), "done", "voice first: a changed folder does not make the pasted story stale");
}

// the active step follows the server's next step
const d = (key, over = {}) => ({ kind: "custom", next: { key }, briefAt: 1, renderBlock: { state: "waiting", reasons: [] }, ...over });
eq(S.activeStepFor(d("folder", { briefAt: null })), "brief", "no brief copied yet: the brief");
eq(S.activeStepFor(d("folder")), "story", "the brief copied: the folder");
eq(S.activeStepFor(d("take")), "story", "take the story");
eq(S.activeStepFor(d("retake")), "story", "take it again");
eq(S.activeStepFor(d("take", { kind: "template" })), "answer", "Otomatis: the answer");
eq(S.activeStepFor(d("paste", { kind: "template" })), "answer", "paste the answer");
eq(["fix", "facts", "title"].map((k) => S.activeStepFor(d(k))), ["facts", "facts", "title"], "claims: the facts step; the title: its own step");
eq(S.activeStepFor(d("align")), "voice", "match the voice");
eq(S.activeStepFor(d("render")), "render", "render");
eq(S.activeStepFor(d("clips")), "render", "a current render: the render step");
eq(S.activeStepFor(d("blocked", { renderBlock: { reasons: ["The story in the folder changed: load it again first."] } })), "story", "blocked by a changed folder: the story step");
eq(S.activeStepFor(d("blocked", { renderBlock: { reasons: ["The voice is not matched with the narration yet: match it first."] } })), "voice", "blocked by the voice: the voice step");
eq(S.activeStepFor(d("blocked", { renderBlock: { reasons: ["Claim 2 is not checked yet."] } })), "facts", "blocked by a claim: the facts step");
eq(S.activeStepFor(d("blocked", { renderBlock: { reasons: ["No title is chosen yet."] } })), "title", "blocked by the title: the title step");

// the length: the voiced one when there is a voice, with one decimal
eq(S.fmtSeconds(53.3), "53.3", "one decimal");
eq(S.fmtSeconds(45), "45", "a whole number has no decimals");
eq(S.lengthText({ planned: 45, voiced: 53.3, seconds: 53.3 }), "53.3 s (voice)", "the voiced length is shown, marked as the voice's");
eq(S.lengthText({ planned: 45, voiced: null, seconds: 45 }), "45 s", "the planned length when there is no voice");

// the names the page shows for the story's words
eq(["hook", "sting", "loose", "result", "tips", "normal"].map(S.kindLabel), ["Hook", "Intip yuk!", "Loose case", "Result", "Tips", "Explanation"], "the beat kinds");
eq(["banner", "badge", "pill", "label"].map(S.itemLabel), ["Banner", "Badge", "Pill", "Label"], "the item types");
eq(S.kindLabel("nonsense"), "nonsense", "an unknown word is shown as it is");
for (const raw of ["banner", "badge", "pill", "hook", "sting", "loose", "result"]) eq([...Object.values(S.BEAT_KIND_LABEL), ...Object.values(S.ITEM_LABEL)].includes(raw), false, `the raw word ${raw} is not a label`);

// the summary of a folded step is one line; the states
const full = { kind: "custom", duration: 45, options: { loop: true, sting: true, music: "sunny", voiceTargets: ["voicestudio", "elevenlabs"] }, briefAt: 1790000000,
  story: { beats: new Array(8).fill({}) }, facts: [{ status: "checked" }, { status: "checked" }], title: "Judul", folder: { state: "loaded" },
  length: { planned: 45, voiced: 53.3, seconds: 53.3 }, voice: { name: "suara.wav", duration: 53.3, aligned: true }, preview: { stale: false }, next: { key: "clips" }, renderBlock: { state: "done" } };
eq(S.stepSummary("story", full), "8 beats · 53.3 s (voice)", "the story step shows the voiced length");
eq(S.stepSummary("facts", full), "2 claims checked", "the facts step");
eq(S.stepSummary("title", full), "Judul", "the title step shows the chosen title");
eq(S.stepSummary("title", { ...full, title: "" }), "no title chosen", "no title yet");
eq(S.stepSummary("voice", full), "suara.wav · 53.3 s · matched", "the voice step");
eq(S.stepSummary("render", full), "rendered", "the render step");
eq(S.stepSummary("script", full), "voicestudio, elevenlabs", "the script step lists the apps");
eq(S.stepSummary("facts", { ...full, facts: [{ status: "checked" }, { status: "pending" }] }), "1 of 2 claims not checked", "claims waiting");
eq(S.stepSummary("brief", full).includes("loop") && S.stepSummary("brief", full).includes("2 voice apps"), true, "the brief step names the options");
eq(S.stepState("render", full), "active", "the render is the active step");
eq(S.stepState("facts", full), "done", "the facts are done");
eq([S.stepState("title", full), S.stepState("title", { ...full, title: "" }), S.stepState("facts", { ...full, title: "" })], ["done", "waiting", "done"], "the title has its own state; checked claims are done without a title");
eq(S.stepState("voice", { ...full, voice: null }), "optional", "no voice: optional");
eq(S.stepState("story", { ...full, folder: { state: "changed" }, next: { key: "retake" } }), "active", "a changed folder: the story step is the active one");
eq(S.stepState("story", { ...full, folder: { state: "changed" } }), "stale", "a changed folder: the story is stale when it is not the active step");

// the voice texts: file names, and the copied text is the export's text only
eq(S.folderChip("changed"), "changed", "a changed folder shows its chip");
eq(S.folderChip("nonsense"), "not-chosen", "an unknown state is the not-chosen id");
eq([S.folderLabel("changed"), S.folderLabel("nonsense"), S.stateLabel("done"), S.stateLabel("x")], ["folder changed", "not chosen", "done", "x"], "the page shows a label for a state id");
eq(narrationFile("v1", "voicestudio"), "v1-script-voicestudio.txt", "the whole text file");
eq([1, 2].map((p) => narrationFile("v1", "voicestudio", p)), ["v1-script-voicestudio_1.txt", "v1-script-voicestudio_2.txt"], "the parts: _1.txt, _2.txt");
eq(narrationCopyText({ text: "Kalimat satu.\nKalimat dua.", info: "Total sekitar 14 detik" }), "Kalimat satu.\nKalimat dua.", "the copied text is the text, never the info");
eq(narrationCopyText(null), "", "nothing loaded: nothing to copy");

console.log(`steps: ${n} checks ok`);
