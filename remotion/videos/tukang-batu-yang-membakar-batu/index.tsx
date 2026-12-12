/* Tukang Batu yang Membakar Batu Bata Berhari-hari Tanpa Henti (look ricks on the ricks3 kit, B46): the characters and events are made up, the fact is true:
   sun-dried clay softens again in water; fired above about 550 degrees the water bound in the clay's crystals is driven out, and at about 800 degrees (a
   traditional clamp) the grains fuse at their surfaces (sintering), so the brick rings and stands rain; Kolam Segaran's mortarless brick walls from Majapahit
   still stand. The picture follows the voice (words.json): a shot per thing the voice names (B86), one caption word at a time, the number pills on their words
   (B45), mouths move only on Somad's two quoted lines (B46 n), the slump of Somad's stack drawn the anime way (B115: an impact frame, a hit-stop, focus lines),
   the night of rain in its own night SceneDef (B126), the set answers the sounds (B114), the last shot is the first shot's framing and the picture returns to
   the first moment on the loop cut.
   Places: the two brick yards with the mosque behind, the cut-away into the clay, Kolam Segaran. */
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { RicksScene, type SceneDef } from "../../src/ricks3/Scene.tsx";
import { Captions, type CapWord } from "../../src/ricks3/Captions.tsx";
import { ImpactFrame, SpeedLines } from "../../src/ricks3/hyper.tsx";
import { rnd } from "../../src/ricks3/core.ts";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { LOOP_AT, NIGHT, SLUMP, T, TOTAL, cast, cutawayAt, outroShots, shots } from "./cast.ts";
import { World } from "./world.tsx";
import { Cutaway } from "./cutaway.tsx";
import { sfx } from "./sfx.ts";

export const story = storyJson as unknown as StoryT;
const FPS = 30;
const READ = WORDS as CapWord[];
const HITS = sfx(story);
/** B119: soil round the people in the yards, gravel on the lane and the road verge, grass at Kolam Segaran */
const UNDERFOOT: SceneDef["underfoot"] = [{ kind: "soil", who: ["mardi", "somad"] }, { kind: "gravel", who: ["anak", "warga1", "takmir", "tukang3"] }, { kind: "grass", who: ["pelajar", "pengunjung"] }];

const parts: SceneDef["parts"] = [{ part: "sky" }];
const dayDef: SceneDef = { seconds: LOOP_AT, cast, shots, parts, hits: HITS, underfoot: UNDERFOOT, extras: (t) => <World t={t} />, hold: [{ t: SLUMP, dur: 0.14 }] };
/** B126: "Malamnya hujan deras turun": the night of rain is its own SceneDef, a dark sky, the clamp's fire and the mosque lamp light it */
const nightDef: SceneDef = { ...dayDef, time: "night", extras: (t) => <World t={t} night /> };
const outroDef: SceneDef = { seconds: TOTAL - LOOP_AT, cast, shots: outroShots, parts, hits: HITS, underfoot: UNDERFOOT, extras: (t) => <World t={t} /> };
const F = (s: number) => Math.round(s * FPS);
/** a stretch of the main scene that keeps the video's own clock (the inner Sequence shifts the frame back) */
const Span: React.FC<{ a: number; b: number; def: SceneDef }> = ({ a, b, def }) => (
  <Sequence from={F(a)} durationInFrames={F(b) - F(a)}><Sequence from={-F(a)}><RicksScene def={def} /></Sequence></Sequence>
);

// ---------- the hook claim at frame 0 (B41): 2 to 5 words, big, in the top third; it fades after the first sentence and comes back over the last 0.5 s (the loop) ----------
const HOOK_LINES = [{ text: "BATA DIBAKAR", key: "" }, { text: "", key: "3 HARI" }];
const hookAlpha = (t: number) => (t < T.tetangga - 0.4 ? 1 : t < T.tetangga ? 1 - (t - (T.tetangga - 0.4)) / 0.4 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.5) : 0);

// ---------- the number pills on their words (B45): each comes in 0.1 s before its word ----------------------------------------------------------------
const PILLS = [{ text: "8.000 BATA", a: T.delapan, b: T.bang1 }, { text: "1 TRUK KAYU", a: T.satu, b: T.pak1 }, { text: "HARI KE-3", a: T.hari, b: T.ditumpuk }];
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

// ---------- the rain over the night (streaks falling, a lightning flash on "deras"), drawn over the picture ------------------------------------------------
const DROPS = 120;
const Rain: React.FC<{ t: number }> = ({ t }) => {
  const u = t - NIGHT[0], k = Math.min(1, u / 0.3, (NIGHT[1] - t) / 0.25), flash = Math.max(0, 1 - Math.abs(t - T.deras - 0.1) / 0.12);
  return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: k }}>
    {Array.from({ length: DROPS }, (_, i) => { const x = rnd(i) * 1180 - 50, sp = 1900 + 700 * rnd(i + 3), y = ((rnd(i + 7) * 2100 + u * sp) % 2100) - 120, l = 60 + 50 * rnd(i + 11);
      return <line key={i} x1={x} y1={y} x2={x - l * 0.18} y2={y + l} stroke="#cfe2ff" strokeWidth={3 + 2 * rnd(i + 5)} strokeLinecap="round" opacity={0.45 + 0.35 * rnd(i + 9)} />; })}
    {flash > 0 && <rect width={1080} height={1920} fill="#eef4ff" opacity={0.55 * flash} />}
  </svg>;
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const f = useCurrentFrame(), t = f / FPS, ha = hookAlpha(t), cut = t >= cutawayAt[0] && t < cutawayAt[1], rain = t >= NIGHT[0] && t < NIGHT[1];
  return (
    <AbsoluteFill style={{ backgroundColor: "#cfeaff" }}>
      <ImpactFrame t={t} at={[SLUMP]}>
        <AbsoluteFill>
          <Span a={0} b={NIGHT[0]} def={dayDef} />
          <Span a={NIGHT[0]} b={NIGHT[1]} def={nightDef} />
          <Span a={NIGHT[1]} b={LOOP_AT} def={dayDef} />
        </AbsoluteFill>
      </ImpactFrame>
      <Sequence from={F(LOOP_AT)}><RicksScene def={outroDef} /></Sequence>
      {rain && <Rain t={t} />}
      <SpeedLines t={t} from={SLUMP + 0.1} to={SLUMP + 0.75} cx={0.6} cy={0.55} />
      {cut && <Cutaway u={t - cutawayAt[0]} />}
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
