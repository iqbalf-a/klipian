import React from "react";
import {CaptionLayer,StoryVideo,TopText,mixTone,type StoryT,type SceneProps} from "../../src/design/index.ts";
import {box,line,arrow,glow,many,shape,tr,txt,dot,night,pine,shade,mint,denim,ink,sky,W,K,Y} from "./art.tsx";
import {head} from "./pump.tsx";
import {paper,vessel,jet} from "./bottle.tsx";
import {makePlan,motion,ease as e,pulse,squeezes} from "./plan.ts";
import json from "./story.json";
export const story=json as unknown as StoryT;
const p=makePlan(story);
const titles:[number,string,string][]=[
 [4,"Tes pertama","Masih kering"],[p.tilt,"Coba lagi","Miringkan ke kanan"],[9.53,"Isi pompa","Pencet beberapa kali"],
 [p.wet,"Tes kedua","Tisunya basah!"],[13.29,"Air yang sama","Apa bedanya?"],[15.09,"Dasar botol","Ujung selang"],
 [17.65,"Posisi awal","Air di kiri"],[20.07,"Selang di kanan","Cuma udara"],[23.38,"Di dalam pompa","Kapan air naik?"],
 [25.91,"Coba tebak","Tekan atau lepas?"],[p.release,"Air masuk","Saat dilepas!"],[30.08,"Pegas mengembang","Piston mundur"],
 [32.3,"Ruang membesar","Tekanan turun"],[35,"Dari botol","Air naik"],[37.22,"Sekarang tekan","Katup masuk menutup"],
 [39.53,"Piston maju","Air keluar"],[41.31,"Lepas lagi","Pompa terisi"],[44.06,"Uji terakhir","Miringkan ke kiri"],
 [46.13,"Perhatikan","Selang di udara"],[p.quiz,"Tisu baru","Sekali pencet"],[49.44,"Coba tebak","Basah atau kering?"],
 [p.answer,"Hasil tes","Basah!"],[52.76,"Di kepala botol","Air tersimpan"],[55.28,"Air tinggal sedikit?","Cari ujung selang"],
 [57.44,"Miringkan botol","Sampai terendam"]
];
function heading(t:number){
 if(t<4)return <g opacity={1-e(t,3.54,3.94)}>
 {txt(540,245,112,"Kok cuma")}{box(212,281,656,153,36,Y)}{txt(540,396,132,"angin?",K)}
 </g>;
 const [a,kicker,headline]=titles.reduce((prev,row)=>row[0]<=t?row:prev,titles[0]);
 return <g opacity={1-e(t,59.02,59.29)}><TopText kicker={kicker} headline={headline} t={t-a+.04} onDark/></g>;
}
const tile=mixTone(denim,pine,.64),grout=mixTone(tile,night,.44);
function room(t:number){
 return <>{box(0,0,1080,1920,1,grout)}
 <g transform={tr(-205+13*Math.sin(t*.81),-187+10*Math.sin(t*.66))}>
 {many(24,i=><g transform={tr(i%4*394,Math.floor(i/4)*399)}>
 {box(0,0,387,392,19,tile)}{line("M8 358 V21 Q9 8 25 8 H359",sky,5,.21)}
 {line("M28 385 H368 Q380 384 380 372 V38",night,7,.18)}
 </g>)}</g>
 {shape("M-50 643 L832 0 H1080 L-50 839Z",mint,.08)}
 {shape("M-50 918 L1080 83 V367 L-50 1200Z",mint,.07)}
 {box(0,0,1080,1920,0,ink,.26)}
 {many(2,i=><g transform={tr(i?1144:-45,i?1767:1422,1,i?-57:71)}>
 {many(5,j=><g transform={tr(0,0,1,-49+24*j+2*Math.sin(t*1.6+j))}>
 {shape("M0 0 Q-75 -88 -21 -269 Q40 -171 0 0",shade)}
 {shape("M0 0 Q12 -116 -21 -269 Q-65 -102 0 0",pine)}
 {line("M0 0 Q-17 -77 -17 -184",mint,4,.23)}
 </g>)}</g>)}
 </>
}
// Each key gives the local focal point, scale and fraction of bottle tilt.
type Key=[number,number,number,number,number];
const keys:Key[]=[
 [0,-56,231,1.2,1],[1.31,-69,273,1.18,1],[2.45,-106,115,1.3,1],[3.39,-104,115,1.39,1],
 [4.16,-218,184,.89,1],[5.22,-219,168,.9,1],[5.94,-451,-58,1.72,1],[6.89,-455,-70,1.84,1],
 [7.57,-219,208,.89,1],[9.32,-184,191,.94,1],[10.23,-220,124,1.04,1],[11.21,-427,-71,1.64,1],
 [12.56,-466,-72,1.72,1],[13.32,-172,161,.95,1],[14.47,-176,210,.94,1],
 [15.27,5,467,2.02,1],[16.9,74,542,2.8,1],[17.6,0,480,2.05,1],[19.51,0,480,2.18,1],
 [20.46,96,558,3.36,1],[21.94,108,547,3.66,1],[22.72,0,298,1.29,1],
 [23.79,-51,55,1.69,0],[25.44,-65,12,1.89,0],[26.34,-99,-23,1.81,0],[27.64,-91,-9,1.84,0],
 [28.64,-30,35,3.06,0],[29.87,-30,34,3.22,0],[30.74,-53,5,4.11,0],[31.94,-59,0,4.37,0],
 [32.87,-38,28,3.07,0],[34.22,-34,38,3.24,0],[35.14,-13,139,2.27,0],[36.61,-20,81,2.57,0],
 [37.74,-45,12,3.04,0],[38.67,-11,53,3.76,0],[39.29,-4,64,4.1,0],[39.97,-196,-55,2.03,0],
 [40.79,-284,-78,1.77,0],[41.51,-42,28,2.52,0],[43.09,-27,19,3.1,0],
 [44,-38,207,1.19,1],[45,-5,302,1.12,1],[46.58,53,523,2.61,1],[47.24,65,540,2.84,1],
 [48.05,-214,192,.89,1],[49.13,-215,160,.9,1],[50.07,-447,-53,1.58,1],
 [51.52,-459,-64,1.63,1],[52.23,-464,-73,1.69,1],[53.12,-45,17,2.87,0],[54.57,-43,4,3.36,0],
 [55.43,-15,330,1.23,1],[56.56,0,474,1.94,1],[57.84,12,501,2.14,1],[59.28,66,531,2.75,1]
];
function camera(t:number){
 const i=keys.reduce((prev,k,j)=>k[0]<=t?j:prev,0),a=keys[i],b=keys[i+1]??a;
 const u=a===b?0:e(t,a[0],b[0]);
 const [_,x,y,z,tilt]=a.map((n,j)=>n+(b[j]-n)*u);
 return tr(540,937+6*Math.sin(4*t),z,tilt*motion(t).angle)+' translate('+-x+' '+-y+')';
}
function props(t:number){
 const air=t<7;
 return <g transform={camera(t)}>
 {t>3.48&&t<14.99&&<g opacity={e(t,3.5,4.1)-e(t,14.11,14.74)}>{paper(t,11.79)}</g>}
 {t>=47.41&&t<53&&<g transform={tr(-500*(1-e(t,47.42,48.2)),0)}>{paper(t,51.7)}</g>}
 {vessel(t)}{head(t)}
 {squeezes.map((a,i)=><React.Fragment key={i}>{jet(t,a+.03,a===11.34?.55:.37,!air&&a>10.9)}</React.Fragment>)}
 {jet(t,39.89,1.04,true)}
 {t<3.53&&<g opacity={1-e(t,2.91,3.53)}>{arrow(-307,-184+9*Math.sin(t*6),90,.93)}</g>}
 {t>5.71&&t<7.33&&<g opacity={pulse(t,5.71,6.26,7.33)}>{arrow(-578,-289+8*Math.sin(t*7),90,.73)}</g>}
 {t>11.69&&t<13&&glow(-532,-140,pulse(t,11.7,12.03,12.52)*.74)}
 {t>29.83&&t<32.21&&<g opacity={pulse(t,29.83,30.68,32.21)}>{arrow(-61+8*Math.sin(t*4),79,180,.46)}</g>}
 </g>
}
function quiz(t:number){
 const until=e(t,49.09,51.51);
 return <g opacity={e(t,48.76,49.17)-e(t,51.47,51.64)} transform={tr(540,1341,1+.035*Math.sin(t*7))}>
 {dot(0,0,89,night)}{txt(0,39,106,"?",Y)}
 <circle r={77} stroke={W} strokeWidth={10} strokeDasharray={154*Math.PI} strokeDashoffset={until*154*Math.PI} fill="none" transform="rotate(-90)"/>
 </g>
}
function Scene({index,t,beat}:SceneProps){
 const now=p.starts[index]+t,loop=now>=p.end;
 const time=loop?0:now;
 return <svg width={1080} height={1920} viewBox="0 0 1080 1920">
 {room(time)}
 <defs><clipPath id="action"><rect x={0} y={time>4?355:0} width={1080} height={1920}/></clipPath></defs>
 <g clipPath="url(#action)" opacity={loop?e(now,59.3,59.62):1-e(now,59.09,59.3)}>{props(time)}</g>
 {loop?<g opacity={e(now,59.31,59.72)}>{heading(0)}</g>:heading(time)}
 {now>48.75&&now<51.66&&quiz(now)}
 {index!==0&&!loop&&beat.words&&t>=beat.words[0].a&&<CaptionLayer beat={beat} t={t}/>}
 </svg>
}
export const Video:React.FC<{story:StoryT;layoutDebug?:boolean}>=props=><StoryVideo {...props} scene={Scene}/>;
