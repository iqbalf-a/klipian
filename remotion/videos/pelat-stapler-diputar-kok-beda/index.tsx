import React from "react";
import {CaptionLayer,TopText,StoryVideo,type SceneProps,type StoryT} from "../../src/design/index.ts";
import {K,Y,box,desk,tr,txt} from "./art.tsx";
import {side,plate} from "./tool.tsx";
import {section} from "./section.tsx";
import {papers} from "./paper.tsx";
import {ease as e,makePlan} from "./plan.ts";
import json from "./story.json";

export const story=json as unknown as StoryT;
const p=makePlan(story);
const hook=(t:number)=><>{side(t,-5,'hook')}</>;
function pictures(t:number){
 const shots:[number,number,()=>React.ReactNode][]=[
 [0,0,()=>hook(t)],
 [1.13,.4,()=>plate(t,'hook')],
 [3.22,.47,()=>side(t,p.first,'blue')],
 [5.72,.44,()=>plate(t,'first')],
 [8.53,.41,()=>side(t,p.second,'yellow')],
 [10.94,.46,()=>papers(t)],
 [22.05,.47,()=>side(t,-5,'rail')],
 [25.71,.51,()=>plate(t,'inspect')],
 [30.12,.45,()=>section(t,false)],
 [37.57,.43,()=>plate(t,'swap')],
 [41.81,.4,()=>section(t,true)],
 [45.86,.41,()=>papers(t,true)],
 [59.32,.48,()=>hook(0)]
 ];
 const i=shots.reduce((k,[a],j)=>t>=a?j:k,0);
 const [start,len,draw]=shots[i];
 if(t>=start+len)return draw();
 const x=1220*e(t,start,start+len);
 return <><g transform={tr(-x,0)}>{shots[i-1][2]()}</g><g transform={tr(1220-x,0)}>{draw()}</g></>;
}
const labels:[number,string,string][]=[
 [3.74,'Jepretan pertama','Kertas biru'],
 [6.16,'Pelat logam','Setengah putaran'],
 [8.86,'Jepretan kedua','Kertas kuning'],
 [11.35,'Tampak depan','Sama persis?'],
 [14.68,'Balik kertas','Lihat ujungnya'],
 [18.93,'Kertas biru','Ke dalam'],
 [21.27,'Kertas kuning','Ke luar!'],
 [22.52,'Rel kawat','Isinya sama'],
 [26.19,'Pelat putar','Coba perhatikan'],
 [29.02,'Pelat putar','Dua pasang alur'],
 [30.64,'Gerak lambat','Ujung kawat'],
 [34.31,'Alur pertama','Ke tengah'],
 [38.03,'Setengah putaran','Alurnya bertukar'],
 [42.23,'Alur kedua','Ikuti kawatnya'],
 [44.86,'Alur kedua','Ke luar'],
 [46.24,'Mana yang mudah dilepas?','Biru atau kuning?'],
 [51.83,'Jawabannya','Kuning!'],
 [54.42,'Tekukan ke luar','Mudah dilepas'],
 [56.58,'Cocok untuk','Jepitan sementara']
];
function heading(t:number){
 if(t<3.74)return <g opacity={1-e(t,3.1,3.54)}>
 {txt(540,238,101,'Pelat stapler')}
 {box(91,275,898,150,39,Y)}{txt(540,385,96,'Buat apa diputar?',K)}
 </g>;
 const [a,kicker,headline]=labels.reduce((v,row)=>row[0]<=t?row:v,labels[0]);
 return <g opacity={1-e(t,59.05,59.35)}>
 <TopText kicker={kicker} headline={headline} onDark t={t-a+.04}/></g>;
}
function Scene({beat,t,index}:SceneProps){
 const now=p.starts[index]+t;
 const loop=now>=59.32;
 return <svg width={1080} height={1920} viewBox="0 0 1080 1920">
 {desk(now<59.3?now:0)}
 {pictures(now)}
 {heading(now)}
 {loop&&<g opacity={e(now,59.35,59.82)}>{heading(0)}</g>}
 {index>0&&!loop&&now>=p.starts[index]+(beat.words?.[0]?.a??0)&&beat.words&&<CaptionLayer beat={beat} t={t}/>}
 </svg>
}
export const Video:React.FC<{story:StoryT;layoutDebug?:boolean}>=props=><StoryVideo {...props} scene={Scene}/>;
