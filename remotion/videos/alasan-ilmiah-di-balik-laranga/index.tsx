/* Alasan ilmiah di balik larangan membuka payung di dalam rumah (look ricks on the ricks3 flat-2D kit, B46 + B49 + B87): a made-up everyday story carried by one true fact (B47). Rafi opens a spring
   umbrella in the living room, Farel cries "pamali", Rizal laughs it off and then slips on the three puddles the dripping umbrella made; the real cause is a metal-ribbed spring umbrella that can
   hit people and break things in a narrow room, and wet floors are slippery. The origin of the pamali is hedged ("konon"). The names and the scene are invented, the explanation is not.
   The picture follows the voice (words.json): a shot per thing the voice names (B86), one caption word at a time, number pills on their word (B45), mouths move only on the two quoted
   lines (B46 n), the last shot is the first shot's framing and the picture returns to the first moment on the loop cut.
   Places: the living room and porch (cast.ts blocking), the cut-away of the umbrella frame, the cut-away of the narrow room. */
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { RicksScene, type SceneDef } from "../../src/ricks3/Scene.tsx";
import { Captions, type CapWord } from "../../src/ricks3/Captions.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { LOOP_AT, T, TOTAL, cast, cutawayAt, outroShots, shots } from "./cast.ts";
import { World } from "./world.tsx";
import { CutawayFrame, CutawayRoom } from "./cutaway.tsx";

export const story = storyJson as unknown as StoryT;
const FPS = 30;
const READ = WORDS as CapWord[];
const HOOK_END = story.beats[0].dur;

const parts: SceneDef["parts"] = [{ part: "sky" }];
const mainDef: SceneDef = { seconds: LOOP_AT, cast, shots, parts, look: "toon-line", extras: (t) => <World t={t} /> };
const outroDef: SceneDef = { seconds: TOTAL - LOOP_AT, cast, shots: outroShots, parts, look: "toon-line", extras: (t) => <World t={t} /> };

// ---------- the hook claim at frame 0 (B41): 2 to 5 words, big, in the top third; it fades after the first sentence and comes back over the last 0.5 s (the loop) ----------
const HOOK_LINES = [{ text: "", key: "PAYUNG", rest: " DIBUKA" }, { text: "DI DALAM", key: "", rest: "" }, { text: "RUMAH", key: "", rest: "" }];
const hookAlpha = (t: number) => (t < HOOK_END - 0.4 ? 1 : t < HOOK_END ? 1 - (t - (HOOK_END - 0.4)) / 0.4 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.5) : 0);

// ---------- number pills, each on its word (B45): the pill comes in 0.1 s before the word ----------------------------------------------------------------------
const PILLS = [
  { text: "16 JARI-JARI", a: T.enam, b: T.di1 - 0.05 }, { text: "3 GENANGAN", a: T.tiga, b: T.kecil + 0.05 },
  { text: "7 HARI", a: T.seminggu1 - 0.45, b: T.rafi2 - 0.2 }, { text: "7 HARI", a: T.seminggu2 - 0.45, b: T.rafi5 - 0.1 },
];
const Pills: React.FC<{ t: number }> = ({ t }) => (
  <>
    {PILLS.filter((p) => t >= p.a - 0.1 && t < p.b).map((p) => {
      const k = Math.min(1, (t - (p.a - 0.1)) / 0.18), s = 0.6 + 0.4 * (1 - (1 - k) ** 3) + 0.05 * Math.sin(k * Math.PI);
      return <div key={p.text} style={{ position: "absolute", left: 0, right: 0, top: 1010, display: "flex", justifyContent: "center", transform: `scale(${s})`, opacity: k }}>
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
      {c1 && <CutawayFrame u={t - cutawayAt[0][0]} />}
      {c2 && <CutawayRoom u={t - cutawayAt[1][0]} />}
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
