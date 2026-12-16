import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { RicksScene, type SceneDef } from "../../src/ricks3/Scene.tsx";
import { Captions, type CapWord } from "../../src/ricks3/Captions.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { LOOP_AT, wa, TOTAL, cast, inCut, outroShots, shots } from "./cast.ts";
import { World } from "./world.tsx";
import { Cutaway } from "./cutaway.tsx";
import { sfx } from "./sfx.ts";

export const story = storyJson as unknown as StoryT;
const FPS = 30;
const READ = WORDS as CapWord[];
const HITS = sfx(story);
const UNDERFOOT: SceneDef["underfoot"] = [{kind:"soil"}];

const parts: SceneDef["parts"] = [{ part: "sky" }];
const mainDef: SceneDef = { seconds: LOOP_AT, cast, shots, parts, hits: HITS, underfoot: UNDERFOOT, extras: (t) => <World t={t} /> };
const outroDef: SceneDef = { seconds: TOTAL - LOOP_AT, cast, shots: outroShots, parts, hits: HITS, underfoot: UNDERFOOT, extras: (t) => <World t={t} /> };
const F = (s: number) => Math.round(s * FPS);

// ---------- the hook claim at frame 0 (B41): 2 to 5 words, big, in the top third; it fades after the first sentence and comes back over the last 0.5 s (the loop) ----------
const HOOK_LINES = [{ text: "BIBIT KENTANG", key: "" }, { text: "", key: "DIPOTONG?!" }];
const hookAlpha = (t: number) => (t < wa(7) - 0.4 ? 1 : t < wa(7) ? 1 - (t - (wa(7) - 0.4)) / 0.4 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.5) : 0);

// ---------- the number pills on their words (B45): each comes in 0.1 s before its word ----------------------------------------------------------------
const PILLS = [
  {text:"20 UMBI",a:wa(34),b:wa(38)}, {text:"1 BARIS",a:wa(41),b:wa(43)},
  {text:"4 BARIS",a:wa(46),b:wa(48)-.2}, {text:"2 MINGGU",a:wa(48),b:wa(51)},
  {text:"BARIS KE-2",a:wa(61),b:wa(65)}, {text:"BARIS KE-3",a:wa(71),b:wa(73)},
  {text:"BARIS KE-4",a:wa(75),b:wa(78)}, {text:"20 RUMPUN",a:wa(82),b:wa(85)},
  {text:"76 RUMPUN",a:wa(86),b:wa(89)}
];
const Pills: React.FC<{ t: number }> = ({ t }) => (
  <>
    {PILLS.filter((p) => t >= p.a - 0.1 && t < p.b).map((p) => {
      const k = Math.min(1, (t - (p.a - 0.1)) / 0.18), s = 0.6 + 0.4 * (1 - (1 - k) ** 3) + 0.05 * Math.sin(k * Math.PI);
      return <div key={p.text + p.a} style={{ position: "absolute", left: 0, right: 0, top: 334, display: "flex", justifyContent: "center", transform: `scale(${s})`, opacity: k }}>
        <div style={{ background: "#ffd447", border: "8px solid #000", borderRadius: 34, padding: "6px 36px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 81, color: "#000", lineHeight: 1.1 }}>{p.text}</div>
      </div>;
    })}
  </>
);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const f = useCurrentFrame(), t = f / FPS, ha = hookAlpha(t);
  return (
    <AbsoluteFill style={{ backgroundColor: "#cfeaff" }}>
      <Sequence from={0} durationInFrames={F(LOOP_AT)}><RicksScene def={mainDef} /></Sequence>
      <Sequence from={F(LOOP_AT)}><RicksScene def={outroDef} /></Sequence>
      {inCut(t) && <Cutaway t={t} />}
      {ha > 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 190, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: ha }}>
          {HOOK_LINES.map((l) => (
            <div key={l.text + l.key} style={{ background: "#000", padding: "8px 34px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 92, color: "#fff", lineHeight: 1.05, whiteSpace: "nowrap" }}>
              {l.text}<span style={{ color: "#ffd447" }}>{l.key}</span>
            </div>
          ))}
        </div>
      )}
      <Pills t={t} />
      <Captions words={READ} t={t >= LOOP_AT ? t - LOOP_AT : t} size={96} />
    </AbsoluteFill>
  );
};
