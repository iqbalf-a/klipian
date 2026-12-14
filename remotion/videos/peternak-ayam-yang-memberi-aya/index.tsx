/* Peternak Ayam yang Memberi Ayamnya Makan Kerikil (look ricks on the ricks3 kit, B46): the characters and events are made up, the fact is true: chickens
   have no teeth; the muscular gizzard grinds grain with the grit the bird swallows; free-range chickens pick grit up themselves, penned chickens fed whole
   grain without it digest it poorly and can get their crop impacted. The picture follows the voice (words.json): a shot per thing the voice names (B86),
   one caption word at a time, the number pills on their words (B45), mouths move only on the four quoted lines (B46 n: Darmo twice, the officer, Rohim),
   the crops of Darmo's hens swelling on the tenth day (the signature), the two-part cut-away of the gizzard, the set answers the sounds (B114), the last shot
   is the first shot's framing and the picture returns to the first moment on the loop cut. */
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { RicksScene, type SceneDef } from "../../src/ricks3/Scene.tsx";
import { Captions, type CapWord } from "../../src/ricks3/Captions.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { LOOP_AT, T, TOTAL, cast, inCut, outroShots, shots } from "./cast.ts";
import { World } from "./world.tsx";
import { Cutaway } from "./cutaway.tsx";
import { sfx } from "./sfx.ts";

export const story = storyJson as unknown as StoryT;
const FPS = 30;
const READ = WORDS as CapWord[];
const HITS = sfx(story);
/** B119: earth round the farmers in their runs, gravel on the lane, grass on the road verges */
const UNDERFOOT: SceneDef["underfoot"] = [{ kind: "soil", who: ["rohim", "darmo"] }, { kind: "gravel", who: ["juragan", "mantri", "warga1", "anak2", "kakek"] }, { kind: "grass", who: ["warga2", "warga3", "anak"] }];

const parts: SceneDef["parts"] = [{ part: "sky" }];
const mainDef: SceneDef = { seconds: LOOP_AT, cast, shots, parts, hits: HITS, underfoot: UNDERFOOT, extras: (t) => <World t={t} /> };
const outroDef: SceneDef = { seconds: TOTAL - LOOP_AT, cast, shots: outroShots, parts, hits: HITS, underfoot: UNDERFOOT, extras: (t) => <World t={t} /> };
const F = (s: number) => Math.round(s * FPS);

// ---------- the hook claim at frame 0 (B41): 2 to 5 words, big, in the top third; it fades after the first sentence and comes back over the last 0.5 s (the loop) ----------
const HOOK_LINES = [{ text: "AYAM DIKASIH", key: "" }, { text: "", key: "KERIKIL" }];
const hookAlpha = (t: number) => (t < T.kandang - 0.4 ? 1 : t < T.kandang ? 1 - (t - (T.kandang - 0.4)) / 0.4 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.5) : 0);

// ---------- the number pills on their words (B45): each comes in 0.1 s before its word ----------------------------------------------------------------
const PILLS = [{ text: "2 KANDANG", a: T.dua, b: T.jagung0 }, { text: "HARI KE-10", a: T.hari10, b: T.tembolok0 }, { text: "HARI KE-15", a: T.hari15, b: T.juragan1 }, { text: "50 AYAM", a: T.lima, b: T.rohim3 }];
const Pills: React.FC<{ t: number }> = ({ t }) => (
  <>
    {PILLS.filter((p) => t >= p.a - 0.1 && t < p.b).map((p) => {
      const k = Math.min(1, (t - (p.a - 0.1)) / 0.18), s = 0.6 + 0.4 * (1 - (1 - k) ** 3) + 0.05 * Math.sin(k * Math.PI);
      return <div key={p.text + p.a} style={{ position: "absolute", left: 0, right: 0, top: 430, display: "flex", justifyContent: "center", transform: `scale(${s})`, opacity: k }}>
        <div style={{ background: "#ffd447", border: "8px solid #000", borderRadius: 34, padding: "6px 36px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 96, color: "#000", lineHeight: 1.1 }}>{p.text}</div>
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
