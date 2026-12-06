/* Penjual Berondong yang Memanggang Beras di Tabung Besi (look ricks on the ricks3 kit, B46): the characters and events are made up, the one fact is true: the water in
   every rice grain, heated in the locked drum, becomes steam at about twelve times the air's pressure; the lid knocked open at once lets it expand and puff the grain
   (Wikipedia Puffed rice; Popular Science on rice-puffing guns). The picture follows the voice (words.json): a shot per thing the voice names (B86), one caption word
   at a time, the number pill on its word (B45), mouths move only on Tegar's two quoted lines (B46 n), the bang drawn the anime way (B115: impact frame, hit-stop,
   a camera punch, a burst, a shockwave, the geyser of puffed rice into the sky, focus lines), the set answers the sounds (B114), the last shot is the first shot's
   framing and the picture returns to the first moment on the loop cut.
   Places: the puffing machine at the edge of the field, Tegar's chip stand, the field and the houses round it, the cut-away into the drum. */
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { RicksScene, type SceneDef } from "../../src/ricks3/Scene.tsx";
import { Captions, type CapWord } from "../../src/ricks3/Captions.tsx";
import { ImpactFrame, SpeedLines } from "../../src/ricks3/hyper.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { LOOP_AT, Q, T, TOTAL, cast, cutawayAt, outroShots, shots } from "./cast.ts";
import { World } from "./world.tsx";
import { Cutaway } from "./cutaway.tsx";
import { sfx } from "./sfx.ts";

export const story = storyJson as unknown as StoryT;
const FPS = 30;
const READ = WORDS as CapWord[];
const HITS = sfx(story);
const LAND = T.terpental + 1.1;   // Tegar lands from his flight
/** B119: dug earth round the machine's worn dirt patch where everyone stands; tall grass where the queue stands at the patch's edge */
const UNDERFOOT: SceneDef["underfoot"] = [{ kind: "soil" }, { kind: "grass", at: [Q[1], Q[2], Q[3]] }];

const parts: SceneDef["parts"] = [{ part: "sky" }];
const mainDef: SceneDef = {
  seconds: LOOP_AT, cast, shots, parts, hits: HITS, underfoot: UNDERFOOT, extras: (t) => <World t={t} />,
  hold: [{ t: T.dor, dur: 0.13 }, { t: T.terpental + 0.05, dur: 0.1 }],
  shake: [{ t: T.dor, amp: 0.015, punch: 0.12, dur: 0.5 }, { t: LAND, amp: 0.01, punch: 0.06, dur: 0.35 }],
};
const outroDef: SceneDef = { seconds: TOTAL - LOOP_AT, cast, shots: outroShots, parts, hits: HITS, underfoot: UNDERFOOT, extras: (t) => <World t={t} /> };

// ---------- the hook claim at frame 0 (B41): 2 to 5 words, big, in the top third; it fades after the first sentence and comes back over the last 0.5 s (the loop) ----------
const HOOK_LINES = [{ text: "BERAS DI", key: "", rest: "" }, { text: "", key: "TABUNG BESI", rest: "" }];
const hookAlpha = (t: number) => (t < T.tabungnya - 0.4 ? 1 : t < T.tabungnya ? 1 - (t - (T.tabungnya - 0.4)) / 0.4 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.5) : 0);

// ---------- the number pill on its word (B45): it comes in 0.1 s before the word (the 12x is a tag inside the cut-away) ----------------------------------------------------
const PILLS = [{ text: "10 MENIT", a: T.sepuluh, b: T.penuh + 0.3 }];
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
    <AbsoluteFill style={{ backgroundColor: "#cfeaff" }}>
      <Sequence from={0} durationInFrames={Math.round(LOOP_AT * FPS)}><ImpactFrame t={t} at={[T.dor, LAND]}><RicksScene def={mainDef} /></ImpactFrame></Sequence>
      <Sequence from={Math.round(LOOP_AT * FPS)}><RicksScene def={outroDef} /></Sequence>
      <SpeedLines t={t} from={T.dor + 0.1} to={T.dor + 0.75} cx={0.6} cy={0.45} />
      <SpeedLines t={t} from={T.terpental} to={T.terpental + 0.9} cx={0.4} cy={0.35} />
      {cut && <Cutaway u={t - cutawayAt[0]} />}
      {ha > 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: ha }}>
          {HOOK_LINES.map((l) => (
            <div key={l.text + l.key + l.rest} style={{ background: "#000", padding: "8px 34px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 112, color: "#fff", lineHeight: 1.05, whiteSpace: "nowrap" }}>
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
