/* Petani Semangka yang Membuang Buah Mudanya (look ricks on the ricks3 kit, B46): the characters and events are made up, the one fact is true: the leaves
   make the plant's food; seven fruits on a vine share it and stay small, one fruit gets all of it (Undip, J. Agro Complex 2019: thinned watermelons weighed
   3.70 to 4.05 kg a fruit against 2.67 kg unthinned). The picture follows the voice (words.json): a shot per thing the voice names (B86), one caption word at
   a time, the number pills on their words (B45), mouths move only on Feri's three quoted lines (B46 n), Wiryo's giant melon slamming onto the scale drawn the
   anime way (B115: an impact frame, a hit-stop, a burst, focus lines), the set answers the sounds (B114), the last shot is the first shot's framing and the
   picture returns to the first moment on the loop cut.
   Places: the two watermelon plots, the balai desa behind them with the scale, the cut-away into the leaves and the fruits. */
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { RicksScene, type SceneDef } from "../../src/ricks3/Scene.tsx";
import { Captions, type CapWord } from "../../src/ricks3/Captions.tsx";
import { ImpactFrame, SpeedLines } from "../../src/ricks3/hyper.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { LOOP_AT, SLAM, T, TOTAL, cast, cutawayAt, outroShots, shots } from "./cast.ts";
import { World } from "./world.tsx";
import { Cutaway } from "./cutaway.tsx";
import { sfx } from "./sfx.ts";

export const story = storyJson as unknown as StoryT;
const FPS = 30;
const READ = WORDS as CapWord[];
const HITS = sfx(story);
/** B119: dug soil round the farmers in the plots, grass round everyone else on the yard and the verge (the hall's tiled floor has none) */
const UNDERFOOT: SceneDef["underfoot"] = [{ kind: "soil", who: ["wiryo", "feri", "petani3"] }, { kind: "grass", who: ["anak", "warga1", "warga2"] }];

const parts: SceneDef["parts"] = [{ part: "sky" }];
const mainDef: SceneDef = {
  seconds: LOOP_AT, cast, shots, parts, hits: HITS, underfoot: UNDERFOOT, extras: (t) => <World t={t} />,
  hold: [{ t: SLAM, dur: 0.14 }],
};
const outroDef: SceneDef = { seconds: TOTAL - LOOP_AT, cast, shots: outroShots, parts, hits: HITS, underfoot: UNDERFOOT, extras: (t) => <World t={t} /> };

// ---------- the hook claim at frame 0 (B41): 2 to 5 words, big, in the top third; it fades after the first sentence and comes back over the last 0.5 s (the loop) ----------
const HOOK_LINES = [{ text: "BUAH SEMANGKA", key: "", rest: "" }, { text: "", key: "DIBUANG", rest: "" }];
const hookAlpha = (t: number) => (t < T.eh - 0.4 ? 1 : t < T.eh ? 1 - (t - (T.eh - 0.4)) / 0.4 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.5) : 0);

// ---------- the number pills on their words (B45): each comes in 0.1 s before its word ----------------------------------------------------------------
const PILLS = [{ text: "1 BUAH", a: T.satu0, b: T.batang }, { text: "7 BUAH", a: T.tujuh0, b: T.q2 }, { text: "3 KILO", a: T.tiga, b: T.semW }, { text: "6 KILO", a: T.enam, b: cutawayAt[0] }];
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
      <Sequence from={0} durationInFrames={Math.round(LOOP_AT * FPS)}><ImpactFrame t={t} at={[SLAM]}><RicksScene def={mainDef} /></ImpactFrame></Sequence>
      <Sequence from={Math.round(LOOP_AT * FPS)}><RicksScene def={outroDef} /></Sequence>
      <SpeedLines t={t} from={SLAM + 0.1} to={SLAM + 0.75} cx={0.5} cy={0.55} />
      {cut && <Cutaway u={t - cutawayAt[0]} />}
      {ha > 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 190, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: ha }}>
          {HOOK_LINES.map((l) => (
            <div key={l.text + l.key + l.rest} style={{ background: "#000", padding: "8px 34px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 92, color: "#fff", lineHeight: 1.05, whiteSpace: "nowrap" }}>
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
