/* Tukang Cor yang Menyiram Lantai Barunya Tiap Pagi (look ricks on the ricks3 kit, B46): the characters and events are made up, the one fact is true: cement
   hardens by reacting with water, not by drying; concrete that loses its water early shrinks and cracks, and air-dried concrete reaches about half the strength
   of concrete kept wet (Penn State CE 584 on curing; NRMCA CIP 11). The picture follows the voice (words.json): a shot per thing the voice names (B86), one
   caption word at a time, the day and number pills on their words (B45), mouths move only on the three quoted lines (B46 n), the crowbar's two blows drawn the
   anime way (B115: impact frames, hit-stops, a camera punch, sparks and a ring on Sapto's slab, a shockwave of grit and flying chips on Rusdi's, focus lines),
   the set answers the sounds (B114), the last shot is the first shot's framing and the picture returns to the first moment on the loop cut.
   Places: the lane with the two new slabs, Sapto's yard (the tap, the calendar, the board), Rusdi's yard, the cut-away into the concrete. */
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { RicksScene, type SceneDef } from "../../src/ricks3/Scene.tsx";
import { Captions, type CapWord } from "../../src/ricks3/Captions.tsx";
import { ImpactFrame, SpeedLines } from "../../src/ricks3/hyper.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { J_AT, LOOP_AT, T, TOTAL, W1_END, W2_END, cast, cutawayAt, outroShots, shots } from "./cast.ts";
import { World } from "./world.tsx";
import { Cutaway } from "./cutaway.tsx";
import { sfx } from "./sfx.ts";

export const story = storyJson as unknown as StoryT;
const FPS = 30;
const READ = WORDS as CapWord[];
const HITS = sfx(story);
/** B119: a little gravel where the juragan and the two neighbours stand and watch (the lane's edges); none on the slabs (B125 b: a clean new floor gets nothing underfoot) */
const UNDERFOOT: SceneDef["underfoot"] = [{ kind: "gravel", at: [J_AT, W1_END, W2_END] }];

const parts: SceneDef["parts"] = [{ part: "sky" }];
const mainDef: SceneDef = {
  seconds: LOOP_AT, cast, shots, parts, hits: HITS, underfoot: UNDERFOOT, extras: (t) => <World t={t} />,
  hold: [{ t: T.denting, dur: 0.13 }, { t: T.gompal, dur: 0.12 }],
  shake: [{ t: T.denting, amp: 0.012, punch: 0.1, dur: 0.45 }, { t: T.gompal, amp: 0.016, punch: 0.13, dur: 0.5 }],
};
const outroDef: SceneDef = { seconds: TOTAL - LOOP_AT, cast, shots: outroShots, parts, hits: HITS, underfoot: UNDERFOOT, extras: (t) => <World t={t} /> };

// ---------- the hook claim at frame 0 (B41): 2 to 5 words, big, in the top third; it fades after the first sentence and comes back over the last 0.5 s (the loop) ----------
const HOOK_LINES = [{ text: "LANTAI COR", key: "", rest: "" }, { text: "", key: "DISIRAM", rest: "" }];
const hookAlpha = (t: number) => (t < T.di - 0.4 ? 1 : t < T.di ? 1 - (t - (T.di - 0.4)) / 0.4 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.5) : 0);

// ---------- the day and number pills on their words (B45): each comes in 0.1 s before its word (the 50 % is a bar inside the cut-away) ----------------------------
const PILLS = [
  { text: "7 HARI", a: T.tujuh, b: T.penuh + 0.3 }, { text: "HARI KE-2", a: T.hari2, b: T.lantaiR + 0.5 },
  { text: "HARI KE-3", a: T.hari3, b: T.garis + 0.3 }, { text: "HARI KE-8", a: T.hari8, b: T.juragan2 },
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
    <AbsoluteFill style={{ backgroundColor: "#cfeaff" }}>
      <Sequence from={0} durationInFrames={Math.round(LOOP_AT * FPS)}><ImpactFrame t={t} at={[T.denting, T.gompal]}><RicksScene def={mainDef} /></ImpactFrame></Sequence>
      <Sequence from={Math.round(LOOP_AT * FPS)}><RicksScene def={outroDef} /></Sequence>
      <SpeedLines t={t} from={T.denting + 0.1} to={T.denting + 0.7} cx={0.45} cy={0.6} />
      <SpeedLines t={t} from={T.gompal + 0.1} to={T.gompal + 0.75} cx={0.6} cy={0.6} />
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
