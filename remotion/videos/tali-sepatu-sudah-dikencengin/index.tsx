import React from "react";
import {CaptionLayer,StoryVideo,TopText,type StoryT,type SceneProps} from "../../src/design/index.ts";
import {K,W,Y,night,tr,txt,arrow,dot,box,glow,many} from "./art.tsx";
import {makePlan,ease as e,pulse} from "./plan.ts";
import {track,sneaker,stride} from "./shoe.tsx";
import {foundation,shoestrings,ears,bow,direction} from "./lace.tsx";
import json from "./story.json";
export const story=json as unknown as StoryT;
const p=makePlan(story);
const titles:[number,string,string][]=[
 [3.23,"Cek arah pita","Memanjang?"],[5.78,"Dari atas","Depan dan belakang"],[7.45,"Urai dulu","Silangan awal"],
 [8.87,"Sebelumnya","Kanan di atas"],[10.9,"Sekarang balik","Mulai dari kiri"],[13.61,"Silangan pertama","Kiri di atas"],
 [15.65,"Lewat celah","Selipkan"],[16.94,"Kencangkan","Tarik kedua ujung"],[18.38,"Lipat talinya","Dua kuping kelinci"],
 [20.69,"Silangan kedua","Ikat seperti biasa"],[21.98,"Kedua kuping","Kanan di atas"],
 [24.48,"Lihat bedanya","Melintang!"],[26.46,"Satu langkah diubah","Bandingkan pitanya"],
 [28.45,"Ikatan awal","Saat menapak"],[30.15,"Gerak lambat","Simpul melonggar"],
 [32.38,"Kaki mengayun","Perhatikan ujungnya"],
 [39.01,"Dua silangan","Berlawanan arah"],[41.74,"Pita melintang","Lebih tahan"],
 [44,"Sekarang tebak","Kalau dibalik?"],[45.67,"Silangan pertama","Kanan di atas"],[47.08,"Kedua kuping","Kiri di atas"],
 [49.42,"Arah pitanya","Mana yang benar?"],[p.answer,"Jawaban","Melintang!"],
 [53.9,"Arah silangan","Tetap berlawanan"],[56.05,"Kalau memanjang","Coba cara ini"],[57.58,"Cukup satu","Balik yang pertama"]
];
function heading(t:number){
 if(t<3.23)return <g opacity={1-e(t,2.79,3.19)}>
 {txt(540,246,112,"Kok lepas")}{box(299,274,482,146,33,Y)}{txt(540,386,126,"lagi?",K)}
 </g>;
 const [a,kicker,headline]=titles.reduce((prev,row)=>row[0]<=t?row:prev,titles[0]);
 const visible=1-e(t,33.53,33.87)+e(t,38.95,39.2)-e(t,58.95,59.28);
 return <g opacity={visible}><TopText kicker={kicker} headline={headline} t={t-a+.05} onDark/></g>;
}
const fitZoom=(zoom:number)=>1.14+(zoom-1.19)*.39;
function top(t:number,zoom:number,cy:number,strings:React.ReactNode){
 // The stitched toe extends 576 units above the knot. Keep the whole
 // curve below the headline except in the title-free slow motion shot.
 const close=t>=33.89&&t<38.95;
 const choices=e(t,48.5,49.3)-e(t,p.answer,p.answer+.46);
 const z=close?zoom*.84:fitZoom(zoom)-.26*choices;
 const clearance=335+125*(1-e(t,2.79,3.23));
 const y=close?cy:Math.max(cy-85*choices,clearance+576*z);
 return <g transform={tr(540,y+Math.sin(t*4)*6,z)}>{sneaker()}{strings}</g>
}
function pair(t:number,highlight:boolean){
 const slide=e(t,26.3,26.98);
 return <>{many(2,i=>{
 const focus=highlight&&i?e(t,41.65,42.8):0;
 const x=i?803:277;
 const cx=i?540+263*slide:x-472*(1-slide);
 const scale=.9+.04*Math.sin(t*2+i)+.08*focus;
 const startZoom=fitZoom(1.26);
 return <g transform={tr(cx,1017+slide*(33+10*Math.sin(t*3+i)),i?startZoom+(scale-startZoom)*slide:scale)}>
 {sneaker()}{bow(t,i===0)}
 <g opacity={slide}>{box(-213,423,426,99,30,focus>.35?Y:night)}
 {txt(0,492,58,i?'Melintang':'Memanjang',focus>.35?K:W)}</g>
 </g>
 })}</>
}
function lesson(t:number){
 if(t<7.51){
 const u=e(t,0,1.08),v=e(t,1.43,2.05),w=e(t,3.03,4.54);
 const loose=t>1.14&&t<3.25;
 const slipTime=loose?33.4+4.7*pulse(t,1.14,2.31,3.25):t;
 return top(t,1.3+.07*u+.32*v+.13*w-.44*e(t,6.66,7.49),1172-245*v,<>
 {bow(slipTime,true,loose)}
 {t<1.25&&many(2,i=>arrow((i?1:-1)*(252+39*u),42,i?0:180,.78))}
 {t>=4.4&&t<5.94&&direction(t,true)}{t>=5.94&&t<7.29&&direction(t,false)}
 </>)
 }
 if(t<10.88)return top(t,1.19+.18*e(t,8.05,9.87),863,<>
 {foundation(1,1-e(t,7.6,8.31)+e(t,8.81,9.68),0,0,t)}
 {t>9.35&&arrow(0,-111+7*Math.sin(t*8),90,.88)}
 </>);
 if(t<18.25){
 const u=e(t,12.19,13.82),tight=e(t,16.88,17.59);
 return top(t,1.24+.05*Math.sin(t*2)+.13*pulse(t,14.6,15.82,16.98),910,<>
 {foundation(-1,u,e(t,15.58,16.66),tight,t)}
 {t<12.36&&arrow(-255,25,0,.71)}
 {t>13.44&&t<15.56&&arrow(-36,-133+8*Math.sin(6*t),90,.76)}
 {t>16.84&&many(2,i=>arrow((i?1:-1)*(202+66*tight),-83,i?0:180,.8))}
 </>)
 }
 if(t<24.49)return top(t,1.43+.07*e(t,18.49,20.18)-.15*e(t,21.63,22.79),916,<>
 {shoestrings(-1)}
 {ears(1,e(t,18.42,19.72),e(t,21.7,22.62),e(t,22.79,23.49),e(t,23.57,24.49),t)}
 {t>20.35&&t<21.72&&arrow(166,-266+7*Math.sin(5*t),90,.73)}
 </>)
 if(t<26.3)return top(t,1.52-.26*e(t,24.51,25.94),1017,<>
 {bow(t,false)}{many(2,i=>arrow((i?1:-1)*(299+11*Math.sin(t*6)),-30,i?0:180,.73))}
 {glow(221,-122,pulse(t,24.58,24.93,25.56)*1.07)}
 </>)
 if(t<28.4)return pair(t,false);
 if(t<33.89)return stride(t);
 if(t<38.95)return top(t,1.59+.23*e(t,34.69,36.49)-.53*e(t,37.01,38.36),923-140*e(t,36.92,37.98),<>
 {bow(t,true,true)}
 {t>35.38&&t<37.66&&arrow(123,-196+135*e(t,35.68,37.6),154,.78)}
 {glow(-22,-37,pulse(t,37.53,37.83,38.36))}
 </>);
 if(t<41.39)return <>{many(2,i=><g transform={tr(540+(i?1:-1)*336*(1-e(t,38.91+i*.38,39.48+i*.38)),i?1209:656,1.06+.08*Math.sin(t*4+i))}>
 {box(-417,-212,834,437,42,night,.85)}
 {i?ears(1,1,1,0,0,t):foundation(-1,1,0,0,t)}
 {arrow(i?213:-213,-111,i?180:0,.9)}
 </g>)}</>
 if(t<44.06)return pair(t,true);
 if(t<47.27)return top(t,1.22+.14*e(t,44.38,46.18),882,<>
 {foundation(1,e(t,45.51,46.35),e(t,46.32,46.83),e(t,46.8,47.26),t)}
 {t>=45.4&&t<46.42&&arrow(210,-103,180,.86)}
 </>);
 if(t<p.answer)return <>
 {top(t,1.37+.16*e(t,48.41,50.84),871,<>
 {shoestrings(1)}{ears(-1,1,e(t,47.57,48.37),e(t,48.37,49.09),0,t)}
 {t<47.98&&arrow(-155,-268,90,.73)}
 </>)}
 {t>=49.3&&<g transform={tr(540,1352,1+.035*Math.sin(t*7))}>
 {many(2,i=><g transform={tr(i?272:-272,0)}>
 {box(-167,-58,334,116,24,night)}{txt(0,18,46,i?"Melintang":"Memanjang")}</g>)}
 {dot(0,0,83,night)}{txt(0,33,94,"?",Y)}
 <circle r={72} stroke={W} strokeWidth={9} fill="none" strokeDasharray={144*Math.PI} strokeDashoffset={e(t,49.37,52.54)*144*Math.PI} transform="rotate(-90)"/>
 </g>}
 </>
 if(t<56.04)return top(t,1.43-.22*e(t,53.01,55.46),980,<>
 {t<53.09?<>{shoestrings(1)}{ears(-1,1,1,1,e(t,p.answer,53.09),t)}</>:bow(t,false,false,true)}
 {t>53.08&&many(2,i=>arrow((i?1:-1)*(274+17*Math.cos(t*5)),-30,i?0:180,.55))}
 </>)
 if(t<57.57)return top(t,1.27+.24*e(t,56,57.49),959,bow(t,true));
 return top(t,1.35-.13*e(t,57.59,59.21),863,foundation(t<58.24?1:-1,1-pulse(t,57.56,58.24,59.06),0,0,t));
}
function Scene({index,t,beat}:SceneProps){
 const now=p.starts[index]+t,loop=now>=p.end,time=loop?0:now;
 return <svg width={1080} height={1920} viewBox="0 0 1080 1920">
 {track(time)}
 <g opacity={loop?e(now,59.3,59.66):1-e(now,59.08,59.3)}>{lesson(time)}</g>
 {loop?<g opacity={e(now,59.32,59.75)}>{heading(0)}</g>:heading(time)}
 {index!==0&&!loop&&beat.words&&t>=beat.words[0].a&&<CaptionLayer beat={beat} t={t}/>}
 </svg>
}
export const Video:React.FC<{story:StoryT;layoutDebug?:boolean}>=props=><StoryVideo {...props} scene={Scene}/>;
