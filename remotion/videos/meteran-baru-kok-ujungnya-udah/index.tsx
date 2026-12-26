import React from "react";
import {CaptionLayer,StoryVideo,TopText,type StoryT,type SceneProps} from "../../src/design/index.ts";
import {bench,box,K,txt,Y,tr,zoom} from "./paint.tsx";
import {hero,slots} from "./meter.tsx";
import {jammed,side,readMark,split,workbench,profile} from "./measure.tsx";
import {makePlan,ease as e} from "./plan.ts";
import json from "./story.json";
export const story=json as unknown as StoryT;
const p=makePlan(story);
const titles:[number,string,string][]=[
 [4.39,'Pengukuran pertama','Kaitkan ke papan'],[7.72,'Pita baja','Tarik sampai lurus'],
 [9.61,'Tanda pensil','Tepat di 10 cm'],[13.55,'Pengukuran kedua','Rapatkan ke tembok'],
 [16.78,'Sekarang dorong','Perhatikan kaitnya'],[19.45,'Ujung meteran','Kaitnya bergeser!'],
 [21.49,'Cek garis pensil','Berubah nggak?'],[23.45,'Garis yang sama','Tetap 10 cm!'],
 [25.69,'Tampak samping','Cari titik nol'],[27.36,'Saat ditarik','Sisi dalam'],
 [30.85,'Saat didorong','Sisi luar'],[34.88,'Lihat celahnya','Sejauh apa?'],
 [36.56,'Jarak geser','Setebal pengait'],[38.92,'Dua cara mengukur','Nolnya sama'],
 [42.28,'Sekarang tebak','Kalau macet?'],[44.59,'Simulasi','Tebal kait 1 mm'],
 [47.6,'Posisi tertarik','Dorong ke tembok'],[49.29,'Garis yang sama','Mana hasilnya?'],
 [52.75,'Jawaban','Lebih kecil!'],[54.38,'Satu garis sebelum 10','99 milimeter'],
 [56.54,'Jarak yang terlewat','100 − 1 = 99 mm']
];
function heading(t:number){
 if(t<4.39)return <g opacity={1-e(t,3.94,4.32)}>
 {txt(540,248,110,'Baru beli,')}
 {box(147,280,786,149,36,Y)}{txt(540,394,119,'kok oblak?',K)}
 </g>;
 const [a,kicker,headline]=titles.reduce((prev,row)=>row[0]<=t?row:prev,titles[0]);
 return <g opacity={1-e(t,59,59.29)}><TopText kicker={kicker} headline={headline} t={t-a+.05} onDark/></g>;
}
function picture(t:number){
 const push=e(t,17.02,18.26);
 const shots:[number,number,()=>React.ReactNode][]=[
 [0,0,()=>hero(t)],[1.35,.42,()=>slots(t)],
 [4.02,.48,()=>workbench(t,false)],
 [9.12,.43,()=>readMark(t,'pencil')],[13.04,.49,()=>workbench(t,true)],
 [16.39,.47,()=><g transform={zoom(.87+.32*e(t,17.63,19.7),422,934)}>{profile(t,{pressed:1,distance:e(t,18.24,18.86),lift:1,gap:190*(1-push),dimension:0,guide:e(t,19.43,20.41),jam:false})}</g>],
 [21.05,.42,()=>readMark(t,'check')],[25.13,.49,()=>side(t)],
 [34.48,.44,()=>slots(t,true)],[38.23,.48,()=>split(t)],
 [41.79,.46,()=>jammed(t)],[48.88,.4,()=>readMark(t,'quiz')],
 [53.48,.35,()=>readMark(t,'answer')],[55.92,.41,()=>jammed(t,true)],
 [59.31,.48,()=>hero(0)]
 ];
 const i=shots.reduce((prev,row,j)=>t>=row[0]?j:prev,0);
 const [start,len,draw]=shots[i];
 if(t>=start+len)return draw();
 const x=e(t,start,start+len);
 return <><g opacity={1-e(x,.08,.67)} transform={tr(-510*x,0)}>{shots[i-1][2]()}</g>
 <g opacity={e(x,.27,.91)} transform={tr(608*(1-x),0)}>{draw()}</g></>;
}
function Scene({index,t,beat}:SceneProps){
 const now=p.starts[index]+t;
 const loop=now>=p.end;
 return <svg width={1080} height={1920} viewBox="0 0 1080 1920">
 {bench(loop?0:now)}{picture(now)}{heading(now)}
 {loop&&<g opacity={e(now,p.end+.03,p.end+.51)}>{heading(0)}</g>}
 {index!==0&&!loop&&beat.words&&t>=beat.words[0].a&&<CaptionLayer beat={beat} t={t}/>}
 </svg>
}
export const Video:React.FC<{story:StoryT;layoutDebug?:boolean}>=props=><StoryVideo {...props} scene={Scene}/>;
