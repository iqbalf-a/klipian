import React from "react";
import {CaptionLayer, TopText, StoryVideo, BLACK as K, WHITE as W, YELLOW as Y, ISO, type SceneProps, type StoryT} from "../../src/design/index.ts";
import {wall,box,dot,txt,move,zoom,repeat} from "../spidol-permanen-ditimpa-spidol/index.tsx";
import {ease as e} from "../spidol-permanen-ditimpa-spidol/plan.ts";
import {slide,title} from "../spidol-permanen-satu-menit/index.tsx";
import {inkTest,board,slate,streak,pen,paper} from "./objects.tsx";
import {layers,macro,transfer,proof} from "./closeups.tsx";
import {makePlan,sample} from "./plan.ts";
import json from "./story.json";
export const story=json as unknown as StoryT;
const p=makePlan(story);
const sea=ISO.water[2];

function quiz(now:number){
 const a=now-p.puzzle;
 const first=e(now,p.left-.22,p.left+.59),second=e(now,p.left+.8,p.left+1.62);
 const leave=e(now,p.left+1.69,p.lastWipe-.43);
 const cover=e(now,p.lastWipe-.38,p.lastWipe+.55);
 const reveal=e(now,p.answer-.09,p.answer+.11);
 const scale=1+.057*e(a,.3,2.8)-.057*e(a,3.65,5.2)+.062*e(now,p.ask,p.answer-.3);
 const countdown=now-(p.answer-3.84);
 return <>{wall(now)}
 <g transform={zoom(scale)}>
 {slate()}
 {repeat(3,i=>streak(348,594+317*i,384,73))}
 {repeat(2,i=>{
   const y=681+i*317,d=i?second:first;
   return <g><g transform={move(814,y,1,90)}>{streak(0,0,213,76)}</g>
   {cover<.99&&<>
    <g transform={move(342,y,1,90)}>{streak(0,0,213,76)}{streak(-2,-5,217*d,86,true)}</g>
   </>}</g>
 })}
 {now>p.left-.89&&leave<1&&<g opacity={e(now,p.left-.89,p.left-.25)*(1-leave)}>
 {pen(304+668*leave,697+181*first+136*e(now,p.left+.59,p.left+.8)+181*second-330*leave,true,-17,.88)}
 </g>}
 {cover>0&&reveal<1&&<g transform={move(540+960*(1-cover)-1060*reveal,954+14*Math.sin(3*a),1,-1.7)}>
   {repeat(3,i=><g transform={move(0,270*(i-1))}>{paper()}</g>)}
   <g opacity={e(now,p.lastWipe+.39,p.ask)}>
    {dot(0,0,191,sea)}{dot(0,0,173,ISO.water[1])}
    <circle r={183} fill="none" stroke={Y} strokeWidth={16} pathLength={1}
      strokeDasharray="1 1" strokeDashoffset={e(countdown,0,3)} transform="rotate(-90)"/>
    {txt(0,94,278,'?',W)}
    {repeat(3,i=><g transform={move((i-1)*123,311)}>
     {dot(0,0,37,K)}{dot(0,0,29,countdown<i?Y:ISO.metal[1])}
    </g>)}
   </g>
 </g>}
 </g>
 {a<1.56?title('Sekarang','giliran kamu!'):now<p.lastWipe-.42?title('Timpa dua garis','sebelah kiri'):now<p.answer?title('Setelah diusap','jadi angka berapa?'):title('Betul!','Angka tiga')}
 </>
}
function intro(now:number){
 return <>{board(sample(now,p.tracks.first))}
 {now<3.18&&<g opacity={1-e(now,2.79,3.13)}>
 {txt(540,245,115,'Dicoret lagi,')}{box(108,281,864,152,43,Y)}{txt(540,394,115,'malah hilang?',K)}</g>}
 </>
}
function picture(now:number){
 const k=(name:string)=>sample(now,p.tracks[name]);
 // Each cut slides the complete drawing, while the captions remain anchored.
 const shots:[number,number,()=>React.ReactNode][]=[
  [0,0,()=>intro(now)],
  [17.42,.48,()=>inkTest(k("compare"))],
  [27.38,.54,()=>layers(k("dry"))],
  [35.44,.48,()=>board(k("recall"))],
  [37.92,.52,()=>macro(k("tip"))],
  [42.27,.43,()=>transfer(k("fibres"))],
  [44.23,.45,()=>proof(k("stain"))],
  [47.16,.45,()=>quiz(now)],
  [p.end+.17,.45,()=>intro(0)]
 ];
 for(let i=shots.length-1;i>=0;i--){
  const [start,duration,draw]=shots[i];
  if(now<start)continue;
  if(now>=start+duration)return draw();
  return slide(e(now,start,start+duration),shots[i-1][2](),draw());
 }
 return null;
}
function Scene({beat,index,t}:SceneProps){
 const now=p.starts[index]+t;
 const header:Record<string,[string,string]>={
  hapus:['SPIDOL PERMANEN','Masih utuh'],garis:['SPIDOL PAPAN TULIS','Cuma garis tengah'],
  usap:['COBA LIHAT','Sekali usap'],tanya:['GARIS TENGAH','Ke mana tintanya?'],
  pelarut:['PUTAR ULANG','Di garis tengah'],bukti:['DUA WARNA','Bukti di tisu']
 };
 const h=header[beat.id];
 const showAt=beat.id==='usap'?1.55:0;
 // Split the question from the answer so karaoke never previews the solution.
 const question=beat.id==='jawab';
 const part=question?beat.words!.filter((_,j)=>now<p.ask+3.81?j<3:now<p.answer?j===3:j===4):beat.words;
 const caption=question?{...beat,words:part,narration:part!.map(w=>w.w).join(' ')}:beat;
 return <svg width={1080} height={1920} viewBox="0 0 1080 1920">
 {box(0,0,1080,1920,0,sea)}
 {picture(now)}
 {h&&t>=showAt&&<g opacity={1-e(t,beat.dur-.55,beat.dur-.29)}>
 <TopText onDark kicker={h[0]} headline={h[1]} t={t-showAt}/></g>}
 {beat.kind!=='hook'&&beat.kind!=='outro'&&<CaptionLayer beat={caption} t={t}/>}
 </svg>
}
export const Video:React.FC<{story:StoryT;layoutDebug?:boolean}>=props=><StoryVideo {...props} scene={Scene}/>;
