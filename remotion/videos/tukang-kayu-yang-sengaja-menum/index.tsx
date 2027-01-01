import React from "react";
import {AbsoluteFill,Sequence,useCurrentFrame,useVideoConfig} from "remotion";
import {RicksScene,type SceneDef} from "../../src/ricks3/Scene.tsx";
import {Captions} from "../../src/ricks3/Captions.tsx";
import {a,cast,TOTAL,LOOP_IN,shots,sm} from "./cast.ts";
import {sfx,labels} from "./sfx.ts";
import type {StoryT} from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import {World} from "./world.tsx";

export const story=storyJson as unknown as StoryT;
const FPS = storyJson.fps, F=(s:number)=>Math.round(s*FPS);
// A single timeline drives all three contacts: the hammer swing, the moving
// nail and the impact sound. The return runs from negative time up to
// the opening frame, keeping the hammer in the same place across repeats.
const mainDef:SceneDef={cast,seconds:TOTAL,
  shots,
  look:"ink",
  tone:"deep",
  hits:sfx(story),
  parts:[{part:"sky"}],
  px:238,
  underfoot:[{kind:"gravel",at:[[-2.05,.36],[2.03,.32]]}],
  extras:t=><World t={t}/>};
// The long second line stays inside the safe margin on both sides.
const HOOK=[["PAKU BARU","#ffffff"],["DITUMPULKAN!","#ffd447"]];
const hookAlpha=(t:number)=>1-sm(t,a(3)+.22,a(4)-.12)+sm(t,TOTAL-.62,TOTAL-.11);
// Keep the original word boundaries, including the last spoken phrase
// over the return to the anvil.
const READ=WORDS;
const PILLS=labels.map(([a,b,text])=>({a,b,text:(_t:number)=>text}));
const Pill: React.FC<{ t: number }> = ({ t }) => { const p = PILLS.find((q) => t >= q.a - 0.1 && t < q.b); if (!p) return null; const k = Math.min(1, (t - p.a + 0.1) / 0.18);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${0.6 + 0.4 * (1 - (1 - k) ** 3) + 0.05 * Math.sin(k * Math.PI)})` }}><div style={{ background: "#ffd447", border: "8px solid #000", borderRadius: 34, padding: "6px 38px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 88, color: "#000", lineHeight: 1.1 }}>{p.text(t)}</div></div>; };

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / FPS, end = useVideoConfig().durationInFrames, ha = hookAlpha(t);
  return <AbsoluteFill style={{ backgroundColor: "#cfe9fb" }}>
    <Sequence from={0} durationInFrames={F(LOOP_IN)}><RicksScene def={mainDef} /></Sequence>
    <Sequence from={F(LOOP_IN)}><RicksScene def={{ ...mainDef, start: (F(LOOP_IN) - end) / FPS }} /></Sequence>
    {ha > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 190, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: ha }}>{HOOK.map(([text, color]) => <div key={text} style={{ background: "#000", padding: "8px 34px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 102, color, lineHeight: 1.05, whiteSpace: "nowrap" }}>{text}</div>)}</div>}

    <Pill t={t} />
    <Captions words={READ} t={t} size={96} />
  </AbsoluteFill>;
};
