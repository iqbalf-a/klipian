import React from "react";
import {CaptionLayer,StoryVideo,TopText,type StoryT,type SceneProps,mixTone} from "../../src/design/index.ts";
import {W,Y,K,night,ink,chrome,slate,denim,sky,mint,steel,box,tr,txt,shape,dot,many,arrow,glow} from "./art.tsx";
import {frontCup,ring,frost} from "./hardware.tsx";
import {peelDemo,demonstration,twins} from "./seal.tsx";
import {makePlan,ease as e,pulse} from "./plan.ts";
import json from "./story.json";
export const story=json as unknown as StoryT;
const p=makePlan(story);
const titles:[number,string,string][]=[
 [3.45,"Tes pertama","Tarik kaitnya"],[6.1,"Karet melar","Tetap nempel"],[9.37,"Coba lihat","Ada tonjolan kecil"],
 [15.89,"Satu sentuhan","Copot!"],[17.31,"Kecil sekali","Apa fungsinya?"],
 [21.4,"Dari samping","Di balik karet"],[23.89,"Tekan ke kaca","Karet pipih"],
 [25.42,"Cek tepinya","Udara keluar"],[28.46,"Lepas tekanan","Melengkung"],[31.02,"Tepi karet","Masih rapat"],
 [36.86,"Bandingkan","Tekanan luar"],[38.98,"Tekanan dari luar","Tetap nempel"],
 [41.09,"Buka celah","Tepi terangkat"],[42.65,"Lewat celah","Udara masuk"],[44.14,"Tekanan sama","Karet lepas"],
 [45.6,"Sekarang tebak","Tanpa kaca?"],[47.93,"Dua gantungan","Tekan berhadapan"],[50.12,"Kalau dilepas","Bisa nempel?"],
 [p.answer,"Jawaban","Bisa!"],[53.71,"Bibir bertemu","Tertutup rapat"],[55.99,"Buka satu sisi","Angkat tepinya"],
 [58.41,"Udara masuk","Terpisah!"]
];
function sideView(t:number){
 return (t>=3.4&&t<9.37)||(t>=12.55&&t<17.31)||(t>=21.4&&t<45.6);
}
function heading(t:number){
 if(t<3.45)return <g opacity={1-e(t,3.09,3.41)}>
 {txt(540,233,113,"Kok susah")}{box(155,266,770,149,38,Y)}{txt(540,381,127,"dicabut?",K)}
 </g>;
 const [a,kicker,headline]=titles.reduce((prev,row)=>row[0]<=t?row:prev,titles[0]);
 // Keep type to the right of the pane. Give the fingertip and pressure
 // close-ups the entire frame while they cross the title area.
 const visible=1-e(t,12.19,12.53)+e(t,15.87,16.17)
   -e(t,32.43,32.71)+e(t,36.86,37.29)-e(t,59.04,59.3);
 return <g transform={sideView(t)?tr(379,35,.85):undefined} opacity={visible}>
 <TopText kicker={kicker} headline={headline} t={t-a+.05} onDark/></g>;
}
const topColor=mixTone(denim,night,.71),mid=mixTone(denim,slate,.48),dusk=mixTone(denim,mint,.36);
function windowView(t:number,glass:boolean){
 return <>
 {box(0,0,1080,1920,1,mixTone(topColor,mid,.52))}
 <g transform={tr(-14+12*Math.cos(t*1.3),0)}>
 {many(8,i=>{
 const y=1180+(i*173)%340;
 return <g transform={tr(i*145,y)}>
 {box(0,0,137,900,2,dusk,.26)}{box(19,-29,88,29,1,dusk,.21)}
 {many(12,j=>box((j%3)*40+15,22+Math.floor(j/3)*58,24,29,2,(i+j)%7?night:chrome,.18))}
 </g>
 })}
 {many(5,i=>{
 const y=1420+(i*147)%280;
 return <g transform={tr(218*i,y)}>
 {box(-10,-9,241,670,0,night,.47)}{box(23,-38,95,32,2,night,.34)}
 {many(4,j=>box(j*51+8,24,40,29,2,steel,.15))}
 </g>
 })}
 </g>
 {glass&&<>
 {box(0,0,1080,1920,0,sky,.17)}
 {many(2,i=><g transform={tr(i?1030:0,0)}>
 {box(0,0,51,1920,0,ink)}{box(9,0,30,1920,0,slate)}{box(30,0,6,1920,0,chrome)}{box(7,0,4,1920,0,night)}
 </g>)}
 <g transform={tr(0,17*Math.sin(t*2))}>
 {many(3,i=>shape("M51 "+(870+317*i)+" l977 -827 v"+(i?58:202)+" l-977 827Z",frost,i===2?.07:.12))}
 </g>
 </>}
 </>;
}
type Shot=[number,number,number,number];
function lens(t:number,keys:Shot[]){
 const i=keys.reduce((n,k,j)=>k[0]<=t?j:n,0);
 const a=keys[i],b=keys[i+1]??a;
 const u=a===b?0:e(t,a[0],b[0]);
 const [,x,y,z]=a.map((v,j)=>v+(b[j]-v)*u);
 return tr(540,936+Math.sin(t*3.4)*6,z)+' translate('+-x+' '+-y+')';
}
const keys:Shot[]=[
 [0,12,28,1.17],[1.21,56,38,1.26],[2.17,18,32,1.17],[3.38,45,17,1.28],
 [3.4,200,0,1.26],[4.89,251,0,1.22],[5.71,285,8,1.2],[6.86,227,-18,1.52],[7.54,195,-16,1.76],[8.97,207,0,1.37],
 [9.37,68,-45,1.27],[10.43,222,-174,2.15],[11.73,264,-191,3.09],[12.52,238,-179,2.9],
 [12.55,119,-167,2.08],[13.5,105,-213,2.57],[14.34,118,-187,2.81],[15.49,113,-143,2.49],
 [16.21,196,-36,1.43],[16.77,293,-22,1.1],[17.28,294,-15,1.14],
 [17.31,267,-195,2.91],[18.37,219,-175,2.23],[19.23,74,-31,1.37],[20.67,35,23,1.26],[21.39,37,14,1.32],
 [21.4,267,10,1.07],[22.36,279,-16,1.13],[23.76,195,4,1.32],[24.86,136,-33,1.61],[25.69,97,-161,2.04],
 [26.73,57,-197,2.63],[27.99,95,-173,2.09],[29.03,184,0,1.36],[30.68,151,5,1.64],
 [31.69,36,-194,2.96],[32.71,53,-181,2.82],[33.74,111,-27,2.16],[34.52,76,0,2.68],[35.98,91,0,2.38],
 [37.54,141,-49,1.82],[38.88,139,0,1.65],[40.46,209,0,1.34],[41.59,101,-179,2.49],[42.63,91,-207,2.72],
 [43.55,103,-126,2.03],[44.52,167,0,1.44],[45.57,282,0,1.12],
 [45.6,0,-30,.68],[46.68,0,4,.735],[48.5,0,7,.96],[49.94,0,0,1.11],[50.69,0,-39,.97],[52.48,0,-48,1.09],
 [53.24,0,0,.86],[54.23,0,-25,1.29],[55.39,0,-67,1.62],[56.72,0,-219,2.28],[57.44,22,-158,1.95],
 [58.23,0,-43,1.22],[59.17,0,0,.624]
];
function front(t:number){
 const highlight=pulse(t,9.39,10.32,12.81)+pulse(t,17.2,18.03,20.1);
 return <>
 {frontCup(t,pulse(t,.39,1.58,2.28)+pulse(t,2.38,2.86,3.39))}
 {t<3.32&&<g opacity={1-e(t,2.9,3.27)}>{arrow(314+19*Math.sin(t*6),64,0,1.05)}</g>}
 {highlight>0&&<g opacity={highlight}>
 {ring(268,-209,73+4*Math.cos(t*6),Y,6)}
 {arrow(128+8*Math.sin(t*6),-300,34,.74)}
 </g>}
 {t>19.37&&glow(249,-211,pulse(t,19.41,19.84,20.41)*1.43)}
 </>
}
function sceneObjects(t:number){
 if(t<3.4||(t>=9.37&&t<12.55)||(t>=17.31&&t<21.4))return front(t);
 if(t<17.31)return <>
 {peelDemo(t)}
 {t<8.67&&<g opacity={pulse(t,3.42,4.52,8.67)}>{arrow(426+111*e(t,3.74,6.87),-149,0,1.12)}</g>}
 {t>7.24&&t<9.34&&many(2,i=><g opacity={pulse(t,7.25,7.92,9.31)}>{arrow(128,i?245:-245,180,.81)}</g>)}
 {t>15.64&&glow(62,-23,pulse(t,16.1,16.41,16.78)*1.7)}
 </>;
 if(t<45.6)return demonstration(t);
 return twins(t);
}
function Scene({index,t,beat}:SceneProps){
 const now=p.starts[index]+t,loop=now>=p.end,time=loop?0:now;
 const glass=time<45.6&&!sideView(time);
 return <svg width={1080} height={1920} viewBox="0 0 1080 1920">
 {windowView(time,glass)}
 <g opacity={loop?e(now,59.3,59.61):1-e(now,59.11,59.3)}>
 <g transform={lens(time,keys)}>{sceneObjects(time)}</g></g>
 {loop?<g opacity={e(now,59.31,59.72)}>{heading(0)}</g>:heading(time)}
 {now>50.12&&now<52.6&&<g transform={tr(540,1410,1+.026*Math.sin(t*8))} opacity={e(now,50.12,50.46)-e(now,52.39,52.57)}>
 {dot(0,0,88,night)}{txt(0,37,111,"?",Y)}
 <circle r={77} stroke={W} strokeWidth={10} strokeDasharray={154*Math.PI} strokeDashoffset={e(now,50.18,52.52)*154*Math.PI} fill="none" transform="rotate(-90)"/>
 </g>}
 {index!==0&&!loop&&beat.words&&t>=beat.words[0].a&&<CaptionLayer beat={beat} t={t}/>}
 </svg>
}
export const Video:React.FC<{story:StoryT;layoutDebug?:boolean}>=props=><StoryVideo {...props} scene={Scene}/>;
