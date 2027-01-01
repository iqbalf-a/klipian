import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { RicksScene, type SceneDef } from "../../src/ricks3/Scene.tsx";
import { Captions, type CapWord } from "../../src/ricks3/Captions.tsx";
import { captionAt, captionGroups } from "../../src/ricks3/captionLogic.ts";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { LOOP_IN, T, TOTAL, cast, inside, shots, a } from "./cast.ts";
import { Cutaway } from "./cutaway.tsx";
import { World } from "./world.tsx";
import { sfx } from "./sfx.ts";

export const story = storyJson as unknown as StoryT;
const FPS = storyJson.fps, F = (s: number) => Math.round(s * FPS), HITS = sfx(story), READ: CapWord[] = WORDS.map(w=>({...w,w:w.w.replaceAll('"','')}));
const groups=captionGroups(READ);
// Leave 8% side margins even when the bold fallback font has unusually broad capitals.
function wordSize(t:number) {
  const word=captionAt(groups,t).toUpperCase();
  const width=Array.from(word).reduce((n,c)=>n+("MW".includes(c)?1.08:"I".includes(c)?.44:"JLT-".includes(c)?.67:.86),.14);
  return Math.min(96, Math.floor(904/width));
}
const common = { look: "ink", tone: "deep", cast, parts: [], hits: HITS, underfoot: [{ kind: "leaves", who: ["hiker0", "hiker4"] }], extras: (t: number) => <World t={t} /> } satisfies Partial<SceneDef>;
const mainDef: SceneDef = { ...common, seconds: TOTAL, shots };

/** the hook claim (B41): there at frame 0, gone after the first sentence, back before the end, whole on the last frame */
const HOOK = [["BOLA TENIS", "#ffffff"], ["DI PENGERING", "#ffd447"]];
const hookAlpha = (t: number) => t < a(7)+.29 + 0.1 ? 1 : t < a(7)+.29 + 0.4 ? 1 - (t - a(7)-.29 - 0.1) / 0.3 : t >= TOTAL - 0.6 ? Math.min(1, (t - TOTAL + 0.6) / 0.5) : 0;
/** the numbers, each 0.1 s before its word (B45) */
const PILLS: { text: (t: number) => string; a: number; b: number }[] = [
  {text:()=>"27 JAKET",a:a(15),b:a(19)+.65},
  {text:()=>"1 PER ORANG",a:a(33),b:a(37)-.21},
  {text:()=>"SUHU RENDAH",a:a(43),b:a(45)-.18},
  {text:()=>"1 JAM",a:a(45),b:a(47)+.24},
  {text:()=>"20 MENIT",a:a(63),b:a(67)+.23},
  {text:()=>"3 SAKU",a:a(120),b:a(127)+.1},
  {text:()=>"2 BOLA BERSIH",a:a(165),b:a(169)+.4},
];
const Pill: React.FC<{ t: number }> = ({ t }) => { const p = PILLS.find((q) => t >= q.a - 0.1 && t < q.b); if (!p) return null; const k = Math.min(1, (t - p.a + 0.1) / 0.18);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${0.6 + 0.4 * (1 - (1 - k) ** 3) + 0.05 * Math.sin(k * Math.PI)})` }}><div style={{ background: "#ffd447", border: "8px solid #000", borderRadius: 34, padding: "6px 38px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 83, color: "#000", lineHeight: 1.1 }}>{p.text(t)}</div></div>; };

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / FPS, end = useVideoConfig().durationInFrames, ha = hookAlpha(t);
  return <AbsoluteFill style={{ backgroundColor: "#cfe9fb" }}>
    <Sequence from={0} durationInFrames={F(LOOP_IN)}><RicksScene def={mainDef} /></Sequence>
    {/* the loop: the hook's dryer in the seconds before frame 0; the last frame is frame -1 */}
    <Sequence from={F(LOOP_IN)}><RicksScene def={{ ...mainDef, start: (F(LOOP_IN) - end) / FPS }} /></Sequence>
    {(inside(t)||t>=T.cut-.34&&t<T.cut) && <Cutaway t={t} />}
    {ha > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 190, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: ha }}>{HOOK.map(([text, color]) => <div key={text} style={{ background: "#000", padding: "8px 34px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: text.length>11?108:120, color, lineHeight: 1.05, whiteSpace: "nowrap" }}>{text}</div>)}</div>}
    <Pill t={t} />
    <Captions words={READ} t={t} size={wordSize(t)} />
  </AbsoluteFill>;
};
