import React from "react";
import {AbsoluteFill,Sequence,useCurrentFrame,useVideoConfig} from "remotion";
import {RicksScene,type SceneDef} from "../../src/ricks3/Scene.tsx";
import {Captions} from "../../src/ricks3/Captions.tsx";
import type {StoryT} from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import {cast,shots,TOTAL,LOOP_IN,wa,wb,phase,T} from "./cast.ts";
import {World} from "./world.tsx";
import {sfx} from "./sfx.ts";

export const story=storyJson as unknown as StoryT;
const FPS = storyJson.fps, F=(s:number)=>Math.round(FPS*s);
const mainDef:SceneDef={look:"ink",tone:"deep",cast,seconds:TOTAL,shots,parts:[],hits:sfx(story),underfoot:[{kind:"gravel",at:[[3.9,1.46],[-3.22,.6]]}],extras:t=><World t={t}/>};
const HOOK=[["4 BAN","#ffffff"],["DIKEMPISKAN!","#ffd447"]];
const labels:[number,number,string][]=[
 [wa(42),T.start,"11 MENIT"],[wa(59),wa(61),"3 TIKUNGAN"],[wa(117),wa(123)-.2,"1 MENIT"],
 [wa(164),wa(170),"TEKANAN TURUN"],[wa(171),wa(176),"TAPAK MEMANJANG"],[wa(179),wa(185),"BEBAN TERSEBAR"],[wa(200),T.win,"TEKANAN JALAN"],[wa(204),T.next,"KONTRAK TUR"]
];
function Pill({t}:{t:number}){
 const item=labels.find(([a,b])=>t>=a-.08&&t<b);
 if(!item)return null;
 const k=phase(t,item[0]-.08,item[0]+.1);
 return <div style={{position:"absolute",width:"100%",display:"flex",justifyContent:"center",top:272,transform:"scale("+(k+.09*Math.sin(k*Math.PI))+")"}}>
  <div style={{background:"#ffd447",color:"#111",font:"900 82px/1.13 Outfit, Arial Black, sans-serif",border:"8px solid black",borderRadius:33,padding:"5px 31px"}}>{item[2]}</div>
 </div>
}
function Prints({t}:{t:number}){
 const second=t>=T.joke,u=phase(t,second?T.joke:T.phone,(second?T.joke:T.phone)+.26);
 return <AbsoluteFill style={{boxShadow:"inset 0 0 0 46px #122136, inset 0 0 0 66px #fff7e7",backgroundColor:"rgba(255,255,255,"+(1-u)*.73+")"}}>
  <div style={{position:"absolute",top:213,alignSelf:"center",borderRadius:70,background:"#112336e6",color:"white",padding:"17px 52px",font:"900 56px Arial"}}>{second?"2 / 2":"1 / 2"}</div>
 </AbsoluteFill>
}
export const Video:React.FC<{story:StoryT;layoutDebug?:boolean}>=()=>{
 const t=useCurrentFrame()/FPS,end=Math.round(TOTAL*useVideoConfig().fps);
 const alpha=1-phase(t,wb(7)+.14,wb(7)+.49)+phase(t,TOTAL-.59,TOTAL-.08);
 const flash=Math.max(0,1-Math.abs(t-T.click)*7,1-Math.abs(t-wa(97)-.57)*7);
 return <AbsoluteFill style={{background:"#335d88"}}>
  <Sequence from={0} durationInFrames={F(LOOP_IN)}><RicksScene def={mainDef}/></Sequence>
  <Sequence from={F(LOOP_IN)}><RicksScene def={{...mainDef,start:(F(LOOP_IN)-end)/FPS}}/></Sequence>
  {flash>0&&<AbsoluteFill style={{background:"white",opacity:flash*.78}}/>}
  {t>=T.phone&&t<T.explain&&<Prints t={t}/>}
  {alpha>0&&<div style={{position:"absolute",left:0,right:0,top:192,display:"flex",flexDirection:"column",alignItems:"center",gap:11,opacity:alpha}}>
   {HOOK.map(([text,color])=><div key={text} style={{background:"#000",padding:"8px 31px",color,font:"900 112px/1.05 Outfit, Arial Black, sans-serif",whiteSpace:"nowrap"}}>{text}</div>)}
  </div>}
  <Pill t={t}/><Captions words={WORDS} t={t} size={96}/>
 </AbsoluteFill>;
};
