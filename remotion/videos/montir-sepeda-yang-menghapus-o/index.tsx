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
const mainDef:SceneDef={cast,seconds:TOTAL,shots,look:"ink",tone:"deep",hits:sfx(story),parts:[{part:"sky"}],shake:[{t:a(102),punch:.028,dur:.23},{t:a(143),punch:.013,dur:.18}],hold:[{t:a(102),dur:.054}],px:238,underfoot:[{kind:"gravel",at:[[-2.05,.36],[2.03,.32]]}],extras:t=><World t={t}/>};
const HOOK=[["OLI BARU","#ffffff"],["MALAH DILAP!","#ffd447"]];
const hookAlpha=(t:number)=>1-sm(t,a(3)+.02,a(4)+.08)+sm(t,TOTAL-.62,TOTAL-.11);
const READ=WORDS;
const PILLS=labels.map(([a,b,text])=>({a,b,text:(_t:number)=>text}));
const Pill: React.FC<{ t: number }> = ({ t }) => { const p = PILLS.find((q) => t >= q.a - 0.1 && t < q.b); if (!p) return null; const k = Math.min(1, (t - p.a + 0.1) / 0.18);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${0.6 + 0.4 * (1 - (1 - k) ** 3) + 0.05 * Math.sin(k * Math.PI)})` }}><div style={{ background: "#ffd447", border: "8px solid #000", borderRadius: 34, padding: "6px 38px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 88, color: "#000", lineHeight: 1.1 }}>{p.text(t)}</div></div>; };

// The foreground puff passes over the bike AND its rider, which live on different depth layers.
const PassingDust = ({t}:{t:number}) => {
  if (t < a(85) || t >= a(90)-.1) return null;
  const u=sm(t,a(85),a(89)+.4);
  return <AbsoluteFill style={{pointerEvents:"none",opacity:Math.min(1,u*1.85)}}>
    {Array.from({length:14},(_,i)=>{
      const left=24+Math.sin(i*2.7)*28+(1-u)*25;
      const top=55+Math.cos(i*4.3)*6-u*10;
      const size=(275+u*485)*(1+.2*Math.sin(i*8));
      return <div key={i} style={{position:"absolute",left:left+"%",top:top+"%",transform:"translate(-50%,-50%)",width:size,height:size,borderRadius:"50%",background:"radial-gradient(ellipse,rgba(251,221,174,.83) 0%,rgba(249,216,163,.56) 44%,rgba(248,212,151,0) 72%)"}}/>;
    })}
  </AbsoluteFill>;
};
export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / FPS, end = useVideoConfig().durationInFrames, ha = hookAlpha(t);
  return <AbsoluteFill style={{ backgroundColor: "#cfe9fb" }}>
    <Sequence from={0} durationInFrames={F(LOOP_IN)}><RicksScene def={mainDef} /></Sequence>
    <Sequence from={F(LOOP_IN)}><RicksScene def={{ ...mainDef, start: (F(LOOP_IN) - end) / FPS }} /></Sequence>
    {ha > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 190, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: ha }}>{HOOK.map(([text, color]) => <div key={text} style={{ background: "#000", padding: "8px 34px", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: 115, color, lineHeight: 1.05, whiteSpace: "nowrap" }}>{text}</div>)}</div>}
    <PassingDust t={t} />
    <Pill t={t} />
    <Captions words={READ} t={t} size={96} />
  </AbsoluteFill>;
};
