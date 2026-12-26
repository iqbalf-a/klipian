/* Tukang Jalan yang Menggergaji Jalan Beton Barunya (look ricks, ricks3 kit): the picture is built to the voice (words.json). cast.ts = people, acting, shots;
   world.tsx = the street; cutaway.tsx = the explain card; sfx.ts = the sounds. */
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { RicksScene, type SceneDef } from "../../src/ricks3/Scene.tsx";
import { Captions, type CapWord } from "../../src/ricks3/Captions.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { CUT, LOOP_IN, RIFT, T, TOTAL, cast, cutCount, inCut, shots } from "./cast.ts";
import { Cutaway } from "./cutaway.tsx";
import { World } from "./world.tsx";
import { sfx } from "./sfx.ts";

export const story = storyJson as unknown as StoryT;
const FPS = 30, F = (s: number) => Math.round(s * FPS), HITS = sfx(story), READ = WORDS as CapWord[];
const common = { look: "ink", tone: "deep", cast, parts: [], hits: HITS, underfoot: [{ kind: "leaves", who: ["pedagang", "kakek"] }], extras: (t: number) => <World t={t} /> } satisfies Partial<SceneDef>;
const mainDef: SceneDef = { ...common, seconds: TOTAL, shots };

/** the hook claim (B41): there at frame 0, gone after the first sentence, back before the end, whole on the last frame */
const HOOK = [["JALAN BARU", "#ffffff"], ["DIGERGAJI!", "#ffd447"]];
const hookAlpha = (t: number) => t < T.baru + 0.1 ? 1 : t < T.baru + 0.4 ? 1 - (t - T.baru - 0.1) / 0.3 : t >= TOTAL - 0.6 ? Math.min(1, (t - TOTAL + 0.6) / 0.5) : 0;
/** the numbers, each 0.1 s before its word (B45) */
const PILLS: { text: (t: number) => string; a: number; b: number }[] = [
  { text: (t) => `${cutCount(t)} ALUR`, a: T.sebelas, b: T.dalam - 0.1 }, { text: () => "1/3 TEBAL", a: T.dalam + 0.32, b: T.betonE + 0.4 }, { text: () => "2 HARI", a: T.dua, b: T.garis - 0.1 },
];
const Pill: React.FC<{ t: number }> = ({ t }) => { const p = PILLS.find((q) => t >= q.a - 0.1 && t < q.b); if (!p) return null; const k = Math.min(1, (t - p.a + 0.1) / 0.18);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${0.6 + 0.4 * (1 - (1 - k) ** 3) + 0.05 * Math.sin(k * Math.PI)})` }}><div style={{ background: "#ffd447", border: "8px solid #000", borderRadius: 34, padding: "6px 38px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 88, color: "#000", lineHeight: 1.1 }}>{p.text(t)}</div></div>; };

/** the way into the card: a jagged split along the crack in the picture (x -40..1120, y 60..1990) that widens until it is the whole frame, u 0..1 */
const rift = (u: number) => {
  const r = u * u * (3 - 2 * u), n = 14, q = (i: number, side: number) => {
    const v = i / n, wide = (6 + 1500 * r ** 1.7) * (r > 0.55 ? 1 : 0.25 + 0.75 * Math.sin(Math.PI * v) ** 0.5), off = side * wide + (i % 2 ? 26 : -26) * (1 - r), along = 0.5 + (v - 0.5) * (0.5 + 2.2 * r);
    return `${-40 + 1160 * along + 0.857 * off}px ${60 + 1930 * along - 0.515 * off}px`; };
  return `polygon(${[...Array.from({ length: n + 1 }, (_, i) => q(i, 1)), ...Array.from({ length: n + 1 }, (_, i) => q(n - i, -1))].join(",")})`;
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / FPS, end = useVideoConfig().durationInFrames, ha = hookAlpha(t);
  return <AbsoluteFill style={{ backgroundColor: "#cfe9fb" }}>
    <Sequence from={0} durationInFrames={F(LOOP_IN)}><RicksScene def={mainDef} /></Sequence>
    {/* the loop: the hook's street in the seconds before frame 0; the last frame is frame -1 */}
    <Sequence from={F(LOOP_IN)}><RicksScene def={{ ...mainDef, start: (F(LOOP_IN) - end) / FPS }} /></Sequence>
    {inCut(t) && <div style={{ position: "absolute", inset: 0, clipPath: t < RIFT[1] ? rift((t - RIFT[0]) / (RIFT[1] - RIFT[0])) : undefined }}><Cutaway t={Math.max(t, CUT[0] + 0.4)} /></div>}
    {ha > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 190, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: ha }}>{HOOK.map(([text, color]) => <div key={text} style={{ background: "#000", padding: "8px 34px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 124, color, lineHeight: 1.05, whiteSpace: "nowrap" }}>{text}</div>)}</div>}
    <Pill t={t} />
    <Captions words={READ} t={t} size={96} />
  </AbsoluteFill>;
};
