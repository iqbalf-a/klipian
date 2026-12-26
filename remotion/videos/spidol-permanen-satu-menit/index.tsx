import React from "react";
import {StoryVideo,BLACK as K,WHITE as W,ISO,YELLOW as Y,type SceneProps,type StoryT} from "../../src/design/index.ts";
import {Scene as Original,story as original,wall,pen,paper,box,dot,line,txt,move,zoom,repeat,macro,proof} from "../spidol-permanen-ditimpa-spidol/index.tsx";
import {ease as e} from "../spidol-permanen-ditimpa-spidol/plan.ts";
import {makePlan} from "./plan.ts";
import json from "./story.json";

export const story=json as unknown as StoryT;
const plan=makePlan(story);
const [sky,blue,sea]=ISO.water,[silver,steel,grey]=ISO.metal;
const title=(a:string,b:string)=> <>{txt(540,238,86,a)}{txt(540,346,86,b,Y)}</>;
const note=(s:string)=> <g>{box(540-s.length*15-45,1514,s.length*30+90,112,42,K)}{txt(540,1588,52,s)}</g>;
function slate(){
 return <>
 {box(54,505,995,945,46,K,.16)}
 {box(40,486,1000,942,42,grey)}
 {box(40,480,1000,932,42,steel)}
 {box(66,508,948,876,15,W)}
 {box(66,508,948,12,5,silver)}
 {repeat(4,i=><g transform={move(i%2?1001:79,i<2?518:1375)}>
 {box(-39,-38,78,77,20,ISO.dark[1])}{dot(0,0,14,grey)}{line("M-6 6L6 -6",K,4)}</g>)}
 {box(185,1393,710,37,8,grey)}{box(185,1393,710,12,6,silver)}
 </>
}
export function inkTest(t:number, voiced=false){
 const down=e(t,4.15,5.72),y=819+546*down;
 const lift=e(t,5.35,6.08);
 const z=1+.05*e(t,.6,3.8)-.05*e(t,3.8,4.8)+.08*e(t,5.5,7.1);
 return <>{wall(t)}
 <g transform={zoom(z)}>
 {slate()}
 {repeat(2,i=>{
   const start=.76+i*1.39,d=e(t,start,start+.94),gone=e(t,start+.96,start+1.38);
   const x=311+458*i,c=i?sea:K;
   const bottom=i?Math.max(805,Math.min(1210,y)):805;
   return <g>
   {box(x-183,594,366,98,48,c)}{txt(x,659,45,i?'Papan tulis':'Permanen')}
   {d>0&&bottom<1210&&<g>
   {box(x-50,bottom,100,Math.max(0,805+405*d-bottom),36,c)}
   {repeat(6,j=>box(x-37+j*14,bottom+14,4,Math.max(0,405*d+777-bottom),2,W,.13))}
   </g>}
   {t>start-.38&&gone<1&&<g opacity={e(t,start-.38,start)*(1-gone)}>{pen(x+425*gone,829+355*d-150*gone,!!i,9-16*d,.74)}</g>}
   </g>
 })}
 {down<1&&<g opacity={e(t,3.82,4.14)*(1-lift)} transform={move(540,y,1.07)+' scale(1 .55)'}>{paper(t)}</g>}
 <g opacity={e(t,5.5,6.06)}>
 {line("M705 1002 l54 51 95 -116",sea,30)}
 {txt(770,1178,49,'Terhapus',sea)}
 </g>
 </g>
 {t<3.62?title('Dua spidol','Satu papan'):t<5.64?title('Sudah kering?','Usap bersamaan'):title('Kenapa hitam','masih menempel?')}
 {!voiced&&t>5.86&&note('Lihat lebih dekat')}
 </>
}
export function layers(t:number, voiced=false){
 const touch=e(t,.45,1.62),lift=e(t,1.96,3.45),y=687+386*touch-348*lift;
 return <>{wall(t)}
 {title('Saat tinta kering',t<2.1?(voiced?'Pengikat menahan tinta':'Tisu menyentuh tinta'):'Yang biru terangkat')}
 <g transform={zoom(1+.09*e(t,.45,4.58))}>
 {box(-10,1141,1100,296,0,steel)}{box(-10,1141,1100,107,0,W)}
 {repeat(42,i=>line('M'+(i*30)+' 1280l-96 155',grey,4,.48))}
 {repeat(2,i=>{
 const x=89+502*i,c=i?sea:K;
 return <g>
 {box(x,1066-i*348*lift,400,75,33,i?blue:c)}
 {repeat(24,j=>dot(x+20+j*15.2,1095+Math.sin(j)*12-i*348*lift,8+j%5,i?sky:ISO.dark[0],.65))}
 {!i&&repeat(13,j=>box(108+j*29,1122,13,29,6,K))}
 {box(x+13,1270,374,103,50,c)}
 {txt(x+200,1338,44,i?'Papan tulis':'Permanen')}
 </g>
 })}
 <g transform={move(540,y-87,1.49)+' scale(1 .44)'}>{paper(t)}
 {repeat(52,i=>line('M'+(-349+i*13.5)+' 110q-5 27 9 24',steel,3,.65))}
 </g></g>
 {!voiced&&note(t<2.35?'Keduanya diusap':'Pengikat menahan tinta hitam')}
 </>
}
export function transfer(t:number, voiced=false){
 const touch=e(t,.51,1.95),lift=e(t,2.46,4.51),y=730+420*touch-410*lift;
 const soak=e(t,1.87,3.66);
 return <>{wall(t)}
 {title(t<2?'Tinta sudah larut':'Serat tisu',t<2?'Ke mana perginya?':'menyerap campuran')}
 <g transform={zoom(1+.12*e(t,.8,3.18)-.12*e(t,3.7,5.6))}>
 {box(0,1200,1080,231,0,silver)}{box(0,1200,1080,59,0,W)}
 {repeat(32,i=>box(i*41,1288+i%4*24,22,4,2,steel))}
 <g transform={move(540,y-103,1.47)+' scale(1 .51)'}>{paper(t)}</g>
 {box(148+376*soak,1101+99*soak,784*(1-soak),99*(1-soak),50,blue)}
 {repeat(78,i=>{
   const x=143+i*73%780,sy=y-55-i*31%158;
   const a=e(t,1.8+i%9*.065,2.75+i%7*.1);
   const base=1120+i*13%63;
   return <g>
    {line('M'+x+' '+(y+18)+'q-29 -48 4 -105t-4 -143',steel,9,.65)}
    {a>0&&line('M'+x+' '+(y+18)+'q-22 -40 4 '+(-a*147),i%3?sky:ISO.dark[0],9,a*.7)}
    {dot(x+(1-a)*13*Math.sin(t*6+i),base+(sy-base)*a,8+i%8,i%3?sea:K,.83)}
   </g>
 })}
 </g>
 {!voiced&&t>3.42&&note('Papan kembali bersih')}
 </>
}
function puzzle(t:number){
 const pass=e(t,7.68,9.05),wipe=582+864*pass;
 const z=1+.061*e(t,.3,2)-.061*e(t,3.8,4.8)+.093*e(t,4.8,7.55)-.093*e(t,7.55,8.8)+.065*e(t,8.85,10.34);
 const count=Math.max(1,3-Math.floor(t-4.6));
 return <>{wall(t)}
 <g transform={zoom(z)}>
 {slate()}
 {repeat(3,i=>box(348,594+317*i,384,73,24,K))}
 {repeat(2,i=>{
   const y=681+i*317,d=e(t,1.64+i*1.05,2.56+i*1.05);
   return <g>
   {box(738,y,76,213,23,K)}
   {wipe<y+107&&<>
   {box(266,y,76,213,23,K)}
   {d>0&&<>{box(261,y-2,86,217*d,22,sea)}{repeat(5,j=>box(269+j*15,y+5,4,203*d,2,sky,.54))}</>}
   </>}
   </g>
 })}
 {t>1&&t<4.37&&<g opacity={e(t,1,1.6)*(1-e(t,3.7,4.37))}>
 {pen(304+652*e(t,3.7,4.37),697+181*e(t,1.64,2.56)+136*e(t,2.56,2.69)+181*e(t,2.69,3.61)-411*e(t,3.7,4.37),true,-23,.92)}
 </g>}
 {t>7.38&&t<9.18&&<g transform={move(540,wipe,1,-3)} opacity={e(t,7.38,7.68)*(1-e(t,8.84,9.18))}>{paper(t)}</g>}
 {t>9&&repeat(12,i=><g transform={move(540,950,1,30*i)} opacity={1-e(t,9.31,10.44)}>
 {box(-10,-358-112*e(t,9,10.13),20,69,10,Y)}</g>)}
 </g>
 {t<1.45?title('Sekarang','giliran kamu!'):t<4.58?title('Timpa dua garis','sebelah kiri'):t<9?title('Setelah diusap','jadi angka berapa?'):title('Betul!','Angka tiga')}
 {t>=4.6&&t<7.6&&<g transform={move(540,1560,1+.1*Math.sin((t-4.6)*Math.PI*2))}>
 {dot(0,0,86,Y)}{txt(0,31,92,String(count),K)}</g>}
 </>
}

// Slide full canvases so that no captions from a spoken shot persist over a test.
export {slate, title};
export function slide(q:number,a:React.ReactNode,b:React.ReactNode){
 const x=Math.round(1080*q);
 return <>{q<1&&<svg x={-x} width={1080} height={1920} overflow="hidden">{a}</svg>}
 {q>0&&<svg x={1080-x} width={1080} height={1920} overflow="hidden">{b}</svg>}</>
}
function Scene(props:SceneProps){
 const {index,t}=props;
 const now=plan.starts[index]+t;
 // Original renders TopText and CaptionLayer. Keep both on its local clock so
 // a caption cannot linger across the additional, unvoiced demonstrations.
 const take=(i:number,local:number)=><Original {...props} index={i} story={original} beat={original.beats[i]} t={local}/>;
 let frame:React.ReactNode;
 if(index===8) frame=slide(e(t,0,.55),puzzle(10.85),take(0,0));
 else if(now>=plan.puzzle){
   const a=now-plan.puzzle;
   frame=a<.46?slide(e(a,0,.46),proof(30.45),puzzle(a)):puzzle(a);
 }else if(now>=plan.transfer&&index===6){
   const a=now-plan.transfer;
   frame=a<.42?slide(e(a,0,.42),macro(26.48),transfer(a)):
     a>5.68?slide(e(a,5.68,6.21),transfer(a),proof(26.92)):transfer(a);
 }else if(now>=plan.compare&&index===4){
   const a=now-plan.compare;
   frame=a<.48?slide(e(a,0,.48),take(4,1.74),inkTest(a)):
     a<6.68?inkTest(a):a<7.22?slide(e(a,6.68,7.22),inkTest(a),layers(a-6.68)):
     a<11.94?layers(a-6.68):slide(e(a,11.94,12.8),layers(a-6.68),macro(19.53));
 }else frame=take(index,t);
 return <svg width={1080} height={1920} viewBox="0 0 1080 1920">{box(0,0,1080,1920,0,sea)}{frame}</svg>
}
export const Video:React.FC<{story:StoryT;layoutDebug?:boolean}>=props=><StoryVideo {...props} scene={Scene}/>;
