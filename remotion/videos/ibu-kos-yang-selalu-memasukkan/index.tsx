/* Juragan Kos Ini Benerin Sup Keasinan Pakai Satu Sendok (look ricks on the ricks3 kit, B46 + B47 dongeng): the characters and events are made up, the one fact is true:
   salt dissolves evenly through the broth; a spoon or a potato cannot pull it out; only plain water lowers the salt in each spoonful (Tasting Table, Food Republic).
   The picture follows the voice (words.json): a shot per thing the voice names (B86), one caption word at a time, number pills on their word (B45), mouths move only on the three
   quoted lines (B46 n), the last shot is the first shot's framing and the picture returns to the first moment on the loop cut.
   Places: the shared kitchen of a boarding house (island, hob, soup pot, kettle), its dining table with six tenants, the cut-away of the pot. */
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { RicksScene, type SceneDef } from "../../src/ricks3/Scene.tsx";
import { Captions, type CapWord } from "../../src/ricks3/Captions.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { LOOP_AT, T, TOTAL, cast, cutawayAt, outroShots, shots } from "./cast.ts";
import { World } from "./world.tsx";
import { Cutaway } from "./cutaway.tsx";

export const story = storyJson as unknown as StoryT;
const FPS = 30;
const READ = WORDS as CapWord[];

const parts: SceneDef["parts"] = [{ part: "sky" }];
const mainDef: SceneDef = { seconds: LOOP_AT, cast, shots, parts, extras: (t) => <World t={t} /> };
const outroDef: SceneDef = { seconds: TOTAL - LOOP_AT, cast, shots: outroShots, parts, extras: (t) => <World t={t} /> };

// ---------- the hook claim at frame 0 (B41): 2 to 5 words, big, in the top third; it fades after the first sentence and comes back over the last 0.5 s (the loop) ----------
const HOOK_LINES = [{ text: "", key: "1", rest: " SENDOK," }, { text: "SUP ", key: "BERES", rest: "" }];
const hookAlpha = (t: number) => (t < T.tiap - 0.4 ? 1 : t < T.tiap ? 1 - (t - (T.tiap - 0.4)) / 0.4 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.5) : 0);

// ---------- number pills, each on its word (B45): the pill comes in 0.1 s before the word ----------------------------------------------------------------------
const PILLS = [
  { text: "6 ANAK KOS", a: T.enam, b: T.panci - 0.3 }, { text: "3 MENIT", a: T.tiga, b: T.arya2 - 0.1 },
  { text: "2 SENDOK GARAM", a: T.dua, b: T.dia - 0.15 }, { text: "5 SENDOK", a: T.lima, b: T.q3 - 0.3 }, { text: "1 SENDOK", a: T.satu2, b: T.diam - 0.35 },
];
const Pills: React.FC<{ t: number }> = ({ t }) => (
  <>
    {PILLS.filter((p) => t >= p.a - 0.1 && t < p.b).map((p) => {
      const k = Math.min(1, (t - (p.a - 0.1)) / 0.18), s = 0.6 + 0.4 * (1 - (1 - k) ** 3) + 0.05 * Math.sin(k * Math.PI);
      return <div key={p.text} style={{ position: "absolute", left: 0, right: 0, top: 430, display: "flex", justifyContent: "center", transform: `scale(${s})`, opacity: k }}>
        <div style={{ background: "#ffd447", border: "8px solid #000", borderRadius: 34, padding: "6px 36px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 96, color: "#000", lineHeight: 1.1 }}>{p.text}</div>
      </div>;
    })}
  </>
);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const f = useCurrentFrame(), t = f / FPS, ha = hookAlpha(t), cut = t >= cutawayAt[0] && t < cutawayAt[1];
  return (
    <AbsoluteFill style={{ backgroundColor: "#d4ebfb" }}>
      <Sequence from={0} durationInFrames={Math.round(LOOP_AT * FPS)}><RicksScene def={mainDef} /></Sequence>
      <Sequence from={Math.round(LOOP_AT * FPS)}><RicksScene def={outroDef} /></Sequence>
      {cut && <Cutaway u={t - cutawayAt[0]} />}
      {ha > 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: ha }}>
          {HOOK_LINES.map((l) => (
            <div key={l.text + l.key + l.rest} style={{ background: "#000", padding: "8px 34px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 132, color: "#fff", lineHeight: 1.05 }}>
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
