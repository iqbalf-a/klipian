/* Tukang Bambu yang Merendam Bambunya Berbulan-bulan di Kolam (look ricks on the ricks3 kit, B46): the characters and events are made up, the one fact is true:
   fresh bamboo stores starch, the food of the powder-post beetle; two to three months in water the starch breaks down and washes out, so soaked bamboo is rarely
   attacked (Subyanto & Sulthoni 1979, AGRIS; UGM Jurnal Ilmu Kehutanan; BioResources). The picture follows the voice (words.json): a shot per thing the voice
   names (B86), one caption word at a time, the number and month pills on their words (B45), mouths move only on the two quoted lines (B46 n), the chair giving
   way drawn the anime way (B115: an impact frame, a hit-stop, a camera punch, a burst and a cloud of yellow powder, focus lines), the set answers the sounds
   (B114), the last shot is the first shot's framing and the picture returns to the first moment on the loop cut.
   Places: Narto's pond, Ipul's shed and its rack, the sample chair, the warung at the back, the cut-away into the bamboo wall. */
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { RicksScene, type SceneDef } from "../../src/ricks3/Scene.tsx";
import { Captions, type CapWord } from "../../src/ricks3/Captions.tsx";
import { ImpactFrame, SpeedLines } from "../../src/ricks3/hyper.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { LOOP_AT, T, TOTAL, cast, cutawayAt, outroShots, shots } from "./cast.ts";
import { World } from "./world.tsx";
import { Cutaway } from "./cutaway.tsx";
import { sfx } from "./sfx.ts";

export const story = storyJson as unknown as StoryT;
const FPS = 30;
const READ = WORDS as CapWord[];
const HITS = sfx(story);
/** B119: grass round everyone's feet (a village yard) */
const UNDERFOOT: SceneDef["underfoot"] = "grass";

const parts: SceneDef["parts"] = [{ part: "sky" }];
const mainDef: SceneDef = {
  seconds: LOOP_AT, cast, shots, parts, hits: HITS, underfoot: UNDERFOOT, extras: (t) => <World t={t} />,
  hold: [{ t: T.patah, dur: 0.14 }],
  shake: [{ t: T.patah, amp: 0.015, punch: 0.12, dur: 0.5 }],
};
const outroDef: SceneDef = { seconds: TOTAL - LOOP_AT, cast, shots: outroShots, parts, hits: HITS, underfoot: UNDERFOOT, extras: (t) => <World t={t} /> };

// ---------- the hook claim at frame 0 (B41): 2 to 5 words, big, in the top third; it fades after the first sentence and comes back over the last 0.5 s (the loop) ----------
const HOOK_LINES = [{ text: "BAMBU", key: "", rest: "" }, { text: "", key: "DIRENDAM", rest: "" }, { text: "3 BULAN", key: "", rest: "" }];
const hookAlpha = (t: number) => (t < T.di - 0.4 ? 1 : t < T.di ? 1 - (t - (T.di - 0.4)) / 0.4 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.5) : 0);

// ---------- the number and month pills on their words (B45): each comes in 0.1 s before its word ----------------------------------------------------------------
const PILLS = [
  { text: "23 KURSI", a: T.dua, b: T.baru + 0.3 }, { text: "1 BULAN", a: T.sebulan, b: T.keruh + 0.4 },
  { text: "BULAN KE-3", a: T.bulan3, b: T.mengangkat }, { text: "23 KURSI", a: T.dua2, b: T.narto3 + 0.3 },
];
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
  const f = useCurrentFrame(), t = f / FPS, ha = hookAlpha(t), cut = t >= cutawayAt[0] && t < cutawayAt[1];
  return (
    <AbsoluteFill style={{ backgroundColor: "#cfeaff" }}>
      <Sequence from={0} durationInFrames={Math.round(LOOP_AT * FPS)}><ImpactFrame t={t} at={[T.patah]}><RicksScene def={mainDef} /></ImpactFrame></Sequence>
      <Sequence from={Math.round(LOOP_AT * FPS)}><RicksScene def={outroDef} /></Sequence>
      <SpeedLines t={t} from={T.patah + 0.1} to={T.patah + 0.75} cx={0.45} cy={0.62} />
      {cut && <Cutaway u={t - cutawayAt[0]} />}
      {ha > 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 190, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: ha }}>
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
