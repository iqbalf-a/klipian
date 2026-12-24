/* Tukang Jalan yang Menggergaji Jalan Beton Barunya (look ricks, ricks3 kit): the picture is built to the voice (words.json). cast.ts = people, acting, shots;
   world.tsx = the street; cutaway.tsx = the explain card; sfx.ts = the sounds. */
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { RicksScene, type SceneDef } from "../../src/ricks3/Scene.tsx";
import { Captions, type CapWord } from "../../src/ricks3/Captions.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { LOOP_AT, T, TOTAL, cast, cutCount, inCut, outroShots, shots } from "./cast.ts";
import { Cutaway } from "./cutaway.tsx";
import { World } from "./world.tsx";
import { sfx } from "./sfx.ts";

export const story = storyJson as unknown as StoryT;
const FPS = 30, F = (s: number) => Math.round(s * FPS), HITS = sfx(story), READ = WORDS as CapWord[];
const common = { cast, parts: [], hits: HITS, underfoot: [{ kind: "leaves", who: ["pedagang", "kakek"] }], extras: (t: number) => <World t={t} /> } satisfies Partial<SceneDef>;
const mainDef: SceneDef = { ...common, seconds: LOOP_AT, shots }, outroDef: SceneDef = { ...common, seconds: TOTAL - LOOP_AT, shots: outroShots };

/** the hook claim (B41): there at frame 0, gone after the first sentence, back over the last half second for the loop */
const HOOK = [["JALAN BARU", "#ffffff"], ["DIGERGAJI!", "#ffd447"]];
const hookAlpha = (t: number) => t < T.baru + 0.1 ? 1 : t < T.baru + 0.4 ? 1 - (t - T.baru - 0.1) / 0.3 : t >= TOTAL - 0.5 ? Math.min(1, (t - TOTAL + 0.5) / 0.5) : 0;
/** the numbers, each 0.1 s before its word (B45) */
const PILLS: { text: (t: number) => string; a: number; b: number }[] = [
  { text: (t) => `${cutCount(t)} ALUR`, a: T.sebelas, b: T.dalam - 0.1 }, { text: () => "1/3 TEBAL", a: T.dalam + 0.32, b: T.betonE + 0.4 }, { text: () => "2 HARI", a: T.dua, b: T.garis - 0.1 },
];
const Pill: React.FC<{ t: number }> = ({ t }) => { const p = PILLS.find((q) => t >= q.a - 0.1 && t < q.b); if (!p) return null; const k = Math.min(1, (t - p.a + 0.1) / 0.18);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${0.6 + 0.4 * (1 - (1 - k) ** 3) + 0.05 * Math.sin(k * Math.PI)})` }}><div style={{ background: "#ffd447", border: "8px solid #000", borderRadius: 34, padding: "6px 38px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 88, color: "#000", lineHeight: 1.1 }}>{p.text(t)}</div></div>; };

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / FPS, ha = hookAlpha(t);
  return <AbsoluteFill style={{ backgroundColor: "#cfe9fb" }}>
    <Sequence from={0} durationInFrames={F(LOOP_AT)}><RicksScene def={mainDef} /></Sequence>
    <Sequence from={F(LOOP_AT)}><RicksScene def={outroDef} /></Sequence>
    {inCut(t) && <Cutaway t={t} />}
    {ha > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 190, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: ha }}>{HOOK.map(([text, color]) => <div key={text} style={{ background: "#000", padding: "8px 34px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 124, color, lineHeight: 1.05, whiteSpace: "nowrap" }}>{text}</div>)}</div>}
    <Pill t={t} />
    <Captions words={READ} t={t >= LOOP_AT ? t - LOOP_AT : t} size={96} />
  </AbsoluteFill>;
};
