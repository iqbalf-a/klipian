/* Petani Kastuba yang Mengurung Bunganya di Tempat Gelap (look ricks, ricks3 kit): the picture is built to the voice (words.json). cast.ts = people, acting, shots;
   world.tsx = the two flower plots; cutaway.tsx = the explain card; sfx.ts = the sounds. */
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { RicksScene, type SceneDef } from "../../src/ricks3/Scene.tsx";
import { Captions, type CapWord } from "../../src/ricks3/Captions.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { IRIS, LOOP_IN, NIGHTS, T, TOTAL, dayCast, inCut, nightCast, shots } from "./cast.ts";
import { Cutaway } from "./cutaway.tsx";
import { World } from "./world.tsx";
import { sfx } from "./sfx.ts";

export const story = storyJson as unknown as StoryT;
const FPS = 30, F = (s: number) => Math.round(s * FPS), HITS = sfx(story), READ = WORDS as CapWord[];
const common = { look: "ink", hits: HITS, shots, seconds: TOTAL, extras: (t: number) => <World t={t} /> } satisfies Partial<SceneDef>;
const mainDef: SceneDef = { ...common, cast: dayCast, parts: [], underfoot: [{ kind: "leaves", who: ["kakek", "mahasiswa"] }] };
const nightDef: SceneDef = { ...common, cast: nightCast, parts: [{ part: "sky" }], time: "night", shake: [{ t: T.lompat + 0.62, amp: 0.02, dur: 0.5 }] };
/** day and night by turns, each its own scene on the one clock */
const SCENES = [0, ...NIGHTS.flat(), LOOP_IN].slice(0, -1).map((a, i, l) => ({ a, b: l[i + 1] ?? LOOP_IN, def: i % 2 ? nightDef : mainDef }));

/** the hook claim (B41): there at frame 0, gone after the first sentence, back before the end, whole on the last frame */
const HOOK = [["BUNGA NATAL", "#ffffff"], ["DIKURUNG!", "#ffd447"]];
const hookAlpha = (t: number) => t < T.tigor1 - 0.35 ? 1 : t < T.tigor1 - 0.05 ? 1 - (t - T.tigor1 + 0.35) / 0.3 : t >= TOTAL - 0.6 ? Math.min(1, (t - TOTAL + 0.6) / 0.5) : 0;
/** the numbers, each 0.1 s before its word (B45) */
const PILLS = [{ text: "14 JAM", a: T.empat, b: T.baru - 0.1 }, { text: "1 BULAN", a: T.sebulan, b: T.pucuk - 0.1 }];
const Pill: React.FC<{ t: number }> = ({ t }) => { const p = PILLS.find((q) => t >= q.a - 0.1 && t < q.b); if (!p) return null; const k = Math.min(1, (t - p.a + 0.1) / 0.18);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${0.6 + 0.4 * (1 - (1 - k) ** 3) + 0.05 * Math.sin(k * Math.PI)})` }}><div style={{ background: "#ffd447", border: "8px solid #000", borderRadius: 34, padding: "6px 38px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 88, color: "#000", lineHeight: 1.1 }}>{p.text}</div></div>; };

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / FPS, end = useVideoConfig().durationInFrames, ha = hookAlpha(t);
  /** the way into the card: the torch's own light (602, 1088 in the picture) swells to the whole frame, the card opens inside it */
  const u = Math.min(1, Math.max(0, (t - IRIS[0]) / (IRIS[1] - IRIS[0]))), light = 1500 * u ** 1.6;
  return <AbsoluteFill style={{ backgroundColor: "#cfe9fb" }}>
    {SCENES.map(({ a, b, def }) => <Sequence key={a} from={F(a)} durationInFrames={F(b) - F(a)}><RicksScene def={{ ...def, start: F(a) / FPS }} /></Sequence>)}
    {/* the loop: the hook's place in the seconds before frame 0; the last frame is frame -1 */}
    <Sequence from={F(LOOP_IN)}><RicksScene def={{ ...mainDef, start: (F(LOOP_IN) - end) / FPS }} /></Sequence>
    {inCut(t) && <>{u < 1 && <div style={{ position: "absolute", inset: 0, clipPath: `circle(${light}px at 602px 1088px)`, background: "#fff4c4" }} />}<div style={{ position: "absolute", inset: 0, clipPath: u < 1 ? `circle(${Math.max(0, light * 1.25 - 330)}px at 602px 1088px)` : undefined }}><Cutaway t={t} /></div></>}
    {ha > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 190, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: ha }}>{HOOK.map(([text, color]) => <div key={text} style={{ background: "#000", padding: "8px 34px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 124, color, lineHeight: 1.05, whiteSpace: "nowrap" }}>{text}</div>)}</div>}
    <Pill t={t} />
    <Captions words={READ} t={t} size={96} />
  </AbsoluteFill>;
};
