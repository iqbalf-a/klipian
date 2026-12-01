/* Telur baru dibeli, kok malah disimpan dulu sebelum direbus? (look ricks on the ricks3 flat-2D kit, B46 + B49): a kisah nyata, nothing made up. America's Test Kitchen (2016) cooked 18 fresh and
   18 month-old eggs the same way and peeled them: many fresh ones were hard and a few impossible, but some old ones were hard too, so age was not the answer; of five ways to cook (cold start,
   straight into boiling water, steaming, pressure cooker, baking) the hot starts (boiling water, steam) peeled best, nine of ten smooth. Sudden heat hardens the outermost white before it
   bonds to the membrane. Illustrated, not invented facts: the cook and the colleague are anonymous; the two quoted lines are labelled as illustration in the description (B49 5).
   The picture follows the voice (words.json): a shot per thing the voice names (B86), one caption word at a time, number pills on their word (B45), mouths move only on the two
   quoted lines (B46 n), the last shot is the first shot's framing and the picture returns to the first moment on the loop cut.
   Places: the test kitchen counter with its five stations, the cut-away egg (the theory), the cut-away strips (the cause). */
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { RicksScene, type SceneDef } from "../../src/ricks3/Scene.tsx";
import { Captions, type CapWord } from "../../src/ricks3/Captions.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { LOOP_AT, T, TOTAL, cast, cutawayAt, outroShots, shots } from "./cast.ts";
import { World } from "./world.tsx";
import { CutawayCause, CutawayTheory } from "./cutaway.tsx";

export const story = storyJson as unknown as StoryT;
const FPS = 30;
const READ = WORDS as CapWord[];

const parts: SceneDef["parts"] = [{ part: "sky" }];
const mainDef: SceneDef = { seconds: LOOP_AT, cast, shots, parts, extras: (t) => <World t={t} />, ao: 0.15, look: "v1" };
const outroDef: SceneDef = { seconds: TOTAL - LOOP_AT, cast, shots: outroShots, parts, extras: (t) => <World t={t} />, ao: 0.15, look: "v1" };

// ---------- the hook claim at frame 0 (B41): 2 to 5 words, big, in the top third; it fades after the first sentence and comes back over the last 0.5 s (the loop) ----------
const HOOK_LINES = [{ text: "", key: "36", rest: " TELUR" }, { text: "DIKUPAS", key: "", rest: "" }, { text: "SEMUA", key: "", rest: "" }];
const hookAlpha = (t: number) => (t < T.seorang - 0.4 ? 1 : t < T.seorang ? 1 - (t - (T.seorang - 0.4)) / 0.4 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.5) : 0);

// ---------- number pills, each on its word (B45): the pill comes in 0.1 s before the word ----------------------------------------------------------------------
const PILLS = [
  { text: "18 SEGAR", a: T.uji, b: T.uji2 - 0.05 }, { text: "18 SEBULAN", a: T.uji2, b: T.semua - 0.1 },
  { text: "5 CARA", a: T.lima, b: T.masing - 0.05 }, { text: "10 TELUR", a: T.sepuluh, b: T.dari - 0.05 }, { text: "9 DARI 10", a: T.sembilan, b: T.alasan - 0.2 }, { text: "NILAI C", a: T.nilai, b: T.sang - 0.1 },
];
const Pills: React.FC<{ t: number }> = ({ t }) => (
  <>
    {PILLS.filter((p) => t >= p.a - 0.1 && t < p.b).map((p) => {
      const k = Math.min(1, (t - (p.a - 0.1)) / 0.18), s = 0.6 + 0.4 * (1 - (1 - k) ** 3) + 0.05 * Math.sin(k * Math.PI);
      return <div key={p.text} style={{ position: "absolute", left: 0, right: 0, top: 440, display: "flex", justifyContent: "center", transform: `scale(${s})`, opacity: k }}>
        <div style={{ background: "#ffd447", border: "8px solid #000", borderRadius: 34, padding: "6px 36px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 104, color: "#000", lineHeight: 1.1 }}>{p.text}</div>
      </div>;
    })}
  </>
);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const f = useCurrentFrame(), t = f / FPS, ha = hookAlpha(t), c1 = t >= cutawayAt[0][0] && t < cutawayAt[0][1], c2 = t >= cutawayAt[1][0] && t < cutawayAt[1][1];
  return (
    <AbsoluteFill style={{ backgroundColor: "#d4ebfb" }}>
      <Sequence from={0} durationInFrames={Math.round(LOOP_AT * FPS)}><RicksScene def={mainDef} /></Sequence>
      <Sequence from={Math.round(LOOP_AT * FPS)}><RicksScene def={outroDef} /></Sequence>
      {c1 && <CutawayTheory u={t - cutawayAt[0][0]} />}
      {c2 && <CutawayCause u={t - cutawayAt[1][0]} />}
      {ha > 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: ha }}>
          {HOOK_LINES.map((l) => (
            <div key={l.text + l.key + l.rest} style={{ background: "#000", padding: "8px 34px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 128, color: "#fff", lineHeight: 1.05 }}>
              {l.text}<span style={{ color: "#ffd447" }}>{l.key}</span>{l.rest}
            </div>
          ))}
        </div>
      )}
      <Pills t={t} />
      <Captions words={READ} t={t >= LOOP_AT ? t - LOOP_AT : t} size={96} />
    </AbsoluteFill>
  );
};
