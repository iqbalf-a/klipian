/* Penjual Nasi Goreng yang Membakar Wajan Barunya (look ricks, ricks3 kit): the picture is built to the voice (words.json). cast.ts = people, acting, shots;
   world.tsx = the night market; cutaway.tsx = the explain card; sfx.ts = the sounds. */
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { RicksScene, type SceneDef } from "../../src/ricks3/Scene.tsx";
import { Captions, type CapWord } from "../../src/ricks3/Captions.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { DAWN, DROP, IRIS, LATE, LOOP_IN, NEXT, T, TOTAL, cast, inCut, shots } from "./cast.ts";
import { Cutaway } from "./cutaway.tsx";
import { World } from "./world.tsx";
import { sfx } from "./sfx.ts";

export const story = storyJson as unknown as StoryT;
const FPS = storyJson.fps, F = (s: number) => Math.round(s * FPS), HITS = sfx(story), READ = WORDS as CapWord[];
const common = { look: "ink", tone: "deep", cast, hits: HITS, shots, seconds: TOTAL, extras: (t: number) => <World t={t} /> } satisfies Partial<SceneDef>;
const dayDef: SceneDef = { ...common, parts: [], underfoot: [{ kind: "leaves", who: ["warga"] }] };
const nightDef: SceneDef = { ...common, parts: [{ part: "sky" }], time: "night", shake: [{ t: T.api + 0.05, amp: 0.012, dur: 0.6 }, { t: DROP, amp: 0.022, dur: 0.45 }] };
/** the evening, the late night, the morning, the next evening, each its own scene on the one clock */
const SCENES: [number, number, SceneDef][] = [[0, LATE, nightDef], [LATE, DAWN, nightDef], [DAWN, NEXT, dayDef], [NEXT, LOOP_IN, nightDef]];

/** the hook claim (B41): there at frame 0, gone after the first sentence, back before the end, whole on the last frame */
const HOOK = [["WAJAN BARU", "#ffffff"], ["DIBAKAR!", "#ffd447"]];
const hookAlpha = (t: number) => t < T.di - 0.4 ? 1 : t < T.di - 0.1 ? 1 - (t - T.di + 0.4) / 0.3 : t >= TOTAL - 0.6 ? Math.min(1, (t - TOTAL + 0.6) / 0.5) : 0;
/** the number, counted fire by fire (B45) */
const PILLS = [{ text: (t: number) => `${t < T.lagi + 0.62 ? 1 : t < T.tiga - 0.05 ? 2 : 3} KALI`, a: T.lagi + 0.05, b: T.wajanD - 0.15 }];
const Pill: React.FC<{ t: number }> = ({ t }) => { const p = PILLS.find((q) => t >= q.a - 0.1 && t < q.b); if (!p) return null; const k = Math.min(1, (t - p.a + 0.1) / 0.18);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${0.6 + 0.4 * (1 - (1 - k) ** 3) + 0.05 * Math.sin(k * Math.PI)})` }}><div style={{ background: "#ffd447", border: "8px solid #000", borderRadius: 34, padding: "6px 38px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 88, color: "#000", lineHeight: 1.1 }}>{p.text(t)}</div></div>; };
/** where Imron's black wok stands in the picture when the card opens */
const EYE = [440, 1290] as const;

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / FPS, end = useVideoConfig().durationInFrames, ha = hookAlpha(t), u = Math.min(1, Math.max(0, (t - IRIS[0]) / (IRIS[1] - IRIS[0]))), hole = 1700 * u ** 1.7;
  return <AbsoluteFill style={{ backgroundColor: "#0e1334" }}>
    {SCENES.map(([a, b, def]) => <Sequence key={a} from={F(a)} durationInFrames={F(b) - F(a)}><RicksScene def={{ ...def, start: F(a) / FPS }} /></Sequence>)}
    {/* the loop: the hook's place in the seconds before frame 0; the last frame is frame -1 */}
    <Sequence from={F(LOOP_IN)}><RicksScene def={{ ...nightDef, start: (F(LOOP_IN) - end) / FPS }} /></Sequence>
    {inCut(t) && <div style={{ position: "absolute", inset: 0, clipPath: u < 1 ? `circle(${hole}px at ${EYE[0]}px ${EYE[1]}px)` : undefined }}><Cutaway t={t} /></div>}
    {ha > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 190, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: ha }}>{HOOK.map(([text, color]) => <div key={text} style={{ background: "#000", padding: "8px 34px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 124, color, lineHeight: 1.05, whiteSpace: "nowrap" }}>{text}</div>)}</div>}
    <Pill t={t} />
    {/* the one word of 15 letters is wider than the kit reckons */}<Captions words={READ} t={t} size={t >= T.tinggal - 0.1 && t < T.basah ? 80 : 96} />
  </AbsoluteFill>;
};
