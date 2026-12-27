import React from "react";
import {CaptionLayer,StoryVideo,TopText,type SceneProps,type StoryT} from "../../src/design/index.ts";
import {Y,K,box,txt,tr,arrow,line,many,glow} from "./art.tsx";
import {tiles,shelf,bottle,assembly,grip} from "./bottle.tsx";
import {overhead,cutaway} from "./lock.tsx";
import {ease as e,makePlan,pulse,pump} from "./plan.ts";
import json from "./story.json";
export const story=json as unknown as StoryT;
const p=makePlan(story);
const titles:[number,string,string][]=[
 [3.6,"Pegang botol","Putar ke kiri"],[8.7,"Sudah diputar","Masih mentok"],
 [11,"Dari atas","Perhatikan tandanya"],[14.58,"Titik pertama","Kepala pompa"],
 [16.58,"Titik kedua","Cincin bergerigi"],[19.46,"Saat diputar","Tetap sejajar"],
 [23.21,"Lihat cincinnya","Ikut muter!"],[27.1,"Dari samping","Di dalam pompa"],
 [29.06,"Pegas tertekan","Mendorong ke atas"],[41.1,"Coba lagi","Tahan cincinnya"],
 [43.22,"Cincin ditahan","Putar kepalanya"],[45.9,"Titik bawah","Tetap diam"],
 [47.72,"Titik atas","Bergerak sendiri"],[51.66,"Pengunci lepas","Pompa naik!"],
 [54,"Kalau ikut muter","Ubah pegangan"],[56.74,"Dari botol","Ke cincin"]
];
function heading(t:number){
 if(t<3.6)return <g opacity={1-e(t,3.1,3.53)}>
 {txt(540,248,119,"Kok nggak")}{box(310,275,460,155,37,Y)}{txt(540,393,137,"naik?",K)}
 </g>;
 const [a,k,h]=titles.reduce((v,row)=>row[0]<=t?row:v,titles[0]);
 const opacity=1-e(t,29.83,30.19)+e(t,41.1,41.35)-e(t,48.85,49.23)
    +e(t,51.79,52.32)-e(t,58.98,59.28);
 return <g opacity={opacity}><TopText kicker={k} headline={h} t={t-a+.05} onDark/></g>;
}
type Key=[number,number,number,number];
// Camera coordinates for each continuous take, relative to the cap axis.
function lens(t:number,keys:Key[]){
 const i=keys.reduce((n,k,j)=>k[0]<=t?j:n,0);
 const a=keys[i],b=keys[i+1]??a;
 const u=a===b?0:e(t,a[0],b[0]);
 const [,x,y,z]=a.map((v,j)=>v+(b[j]-v)*u);
 // The top edge of the shoulder is at local y = -346.
 const centre=keys===planView?Math.max(941,344+(346+y)*z):941;
 const drift=p.hookClock(t);
 return tr(540+4*Math.sin(drift*3),centre+7*Math.sin(drift*4),z)+' translate('+-x+' '+-y+')';
}
const opening:Key=[0,34,173,1.32];
const side:Key[]=[
 opening,[1.27,-26,126,1.46],[2.26,-61,49,1.58],[3.4,-2,148,1.34],
 [4.46,4,208,1.12],[5.47,0,131,1.31],[6.53,23,-24,1.6],[7.78,75,-45,1.49],
 [8.58,9,22,1.56],[9.66,51,-1,1.86],[10.95,2,149,1.21],
 [54,34,108,1.26],[55.57,-24,164,1.24],[56.7,-38,213,1.1],[57.53,-39,159,1.21],
 [58.63,24,11,1.46],[59.12,26,16,1.45],[p.last,opening[1],opening[2],opening[3]]
];
const planView:Key[]=[
 [11,0,0,1.23],[12.77,0,0,1.39],[14.03,0,14,1.31],[15.4,0,27,1.58],[16.16,0,42,1.49],
 [17.61,0,39,1.61],[18.95,0,33,1.52],[20.43,25,0,1.29],[21.87,26,-14,1.45],
 [22.79,58,-25,1.42],[24.2,0,-48,1.45],[25.33,-28,-26,1.4],[26.97,0,0,1.22],
 [41.1,0,0,1.2],[42.32,0,21,1.32],[43.21,0,-8,1.23],[44.84,37,23,1.41],
 [45.68,0,3,1.33],[47.25,0,40,1.55],[48.78,39,24,1.39],[49.35,0,5,1.29]
];
const section:Key[]=[
 [27.1,36,115,1.47],[28.14,3,93,1.72],[29.1,0,133,1.79],[30.18,0,128,1.88],
 [30.98,0,213,3.21],[31.98,0,156,2.76],[32.78,3,48,2.65],[33.99,38,4,3.83],
 [34.74,30,5,3.32],[35.84,56,17,4.21],[36.96,0,9,2.86],[38.5,0,-9,2.57],
 [39.75,21,6,3.19],[41.1,4,45,1.92],[49.37,47,2,3.75],[50.32,26,5,3.05],
 [51.19,0,56,2.19],[51.89,-20,20,1.56],[52.32,-72,35,1.53],[53.93,-27,58,1.33]
];
function front(t:number){
 const replay=t>=54;
 const hand=replay?e(t,54.32,55.04)-e(t,59.04,59.35):e(t,3.57,4.33)-e(t,7.8,8.62);
 const move=e(t,56.82,58.69);
 const turn=p.pumpClock(t);
 const {lift}=pump(turn);
 const arrows=t>=p.end?e(t,p.last-.44,p.last-.05):1-e(t,2.91,3.38);
 return <>
 {shelf()}{bottle()}{assembly(turn)}
 {grip(259-115*move+49*Math.sin(Math.PI*move),305-273*move,1.25-.4*move,hand)}
 {arrows>0&&many(2,i=><g opacity={arrows}>
 {arrow(i?183:-183,38,i?180:0,.62+.07*Math.sin(turn*6))}</g>)}
 {t>=5.42&&t<8.45&&<g opacity={pulse(t,5.42,7.1,8.45)}>
 {line("M156 -215 Q36 -281 -109 -217",Y,16)}
 {arrow(-111,-217,153,.94)}
 </g>}
 {t>8.5&&t<10.92&&many(2,i=><g opacity={pulse(t,8.55,9.26,10.92)}>
 {arrow((i?1:-1)*(192+12*Math.cos(t*7)),-27-lift,i?180:0,.66)}
 </g>)}
 {t>58.36&&glow(142,-12,pulse(t,58.4,58.75,59.12))}
 </>
}
function Scene({index,t,beat}:SceneProps){
 const time=p.starts[index]+t,loop=time>=p.end;
 const top=(time>=11&&time<27.1)||(time>=41.1&&time<49.37);
 const inside=(time>=27.1&&time<41.1)||(time>=49.37&&time<54);
 return <svg width={1080} height={1920} viewBox="0 0 1080 1920">
 {tiles(p.hookClock(time),top)}
 <g transform={lens(time,top?planView:inside?section:side)}>
 {top?overhead(time):inside?cutaway(time):front(time)}
 </g>
 {loop?<g opacity={e(time,p.last-.5,p.last)}>{heading(0)}</g>:heading(time)}
 {index!==0&&!loop&&beat.words&&t>=beat.words[0].a&&<CaptionLayer beat={beat} t={t}/>}
 </svg>
}
export const Video:React.FC<{story:StoryT;layoutDebug?:boolean}>=props=><StoryVideo {...props} scene={Scene}/>;
