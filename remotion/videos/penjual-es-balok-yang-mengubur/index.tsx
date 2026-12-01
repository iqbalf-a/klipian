/* Penjual es balok yang mengubur esnya di serbuk gergaji (look ricks on the ricks3 flat-2D kit, B46 + B47): a made-up pasar story (dongeng) carried by one true fact.
   Mas Bagas buries twelve ice blocks under 20 cm of sawdust; Bang Yoga across the lane laughs and keeps his ice under a fan; at dusk Bagas's block comes out hard and clear,
   Yoga is left with a bucket of water. The true fact: sawdust is full of tiny air pockets, air conducts heat badly and in a pocket that small it can hardly circulate
   (Wikipedia: Thermal insulation); 19th-century ice ships to India were packed in sawdust and about 100 of 180 tons arrived (Wikipedia: Frederic Tudor, Ice house).
   Invented: Bagas, Yoga, Bimo, the customer and their talk. The picture follows the voice (words.json): one shot per sentence, one caption word at a time, number pills on their word
   (B45), mouths move only on the four quoted lines (B46 n), the last shot is the first shot's framing and the picture returns to the first moment on the loop cut.
   Places (B75 spirit): the pasar lane (two stalls), the cut-away of the bin (heat and air pockets), the sea with the ice ship.
   This video's own pieces: the sawdust bin with 12 blocks, the striped tarps, the sack, the stand fan with its puddle and bucket, the bunting and fence, the cart and parasol, the ship, the cut-away.
   TREATMENT.md has the benchmark, the three structures and the choice. */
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

const parts: SceneDef["parts"] = [{ part: "sky" }, { part: "ground" }, { part: "far" }];
const mainDef: SceneDef = { seconds: LOOP_AT, cast, shots, parts, extras: (t, cam) => <World t={t} cam={cam} />, ao: 0.15, look: "v1" };
const outroDef: SceneDef = { seconds: TOTAL - LOOP_AT, cast, shots: outroShots, parts, extras: (t, cam) => <World t={t} cam={cam} />, ao: 0.15, look: "v1" };

// ---------- the hook claim at frame 0 (B41): 2 to 5 words, big, in the top third; it fades after 2.6 s and comes back over the last 0.5 s (the loop) ----------
const HOOK_LINES = [{ text: "ES DIKUBUR", key: "" }, { text: "DI SERBUK", key: "" }, { text: "", key: "GERGAJI" }];
const hookAlpha = (t: number) => (t < T.dunia - 0.4 ? 1 : t < T.dunia ? 1 - (t - (T.dunia - 0.4)) / 0.4 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.5) : 0);

// ---------- number pills, each on its word (B45): the pill comes in 0.1 s before the word ----------------------------------------------------------------------
const PILLS = [{ text: "12 BALOK", a: T.dunia + 0.56, b: T.dunia + 2.5 }, { text: "20 CM", a: T.dunia + 2.6, b: T.laugh - 0.1 }, { text: "180 TON", a: T.t180, b: T.t100 - 0.1 }, { text: "100 TON", a: T.t100, b: T.akhir - 0.1 }];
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
  const f = useCurrentFrame(), t = f / FPS, ha = hookAlpha(t), cu = t >= cutawayAt[0] && t < cutawayAt[1];
  return (
    <AbsoluteFill style={{ backgroundColor: "#d4ebfb" }}>
      <Sequence from={0} durationInFrames={Math.round(LOOP_AT * FPS)}><RicksScene def={mainDef} /></Sequence>
      <Sequence from={Math.round(LOOP_AT * FPS)}><RicksScene def={outroDef} /></Sequence>
      {cu && <Cutaway u={t - cutawayAt[0]} />}
      {ha > 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: ha }}>
          {HOOK_LINES.map((l) => (
            <div key={l.text + l.key} style={{ background: "#000", padding: "8px 34px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 128, color: "#fff", lineHeight: 1.05 }}>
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
