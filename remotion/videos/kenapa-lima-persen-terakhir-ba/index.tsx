import React from "react";
import { CaptionLayer,TopText,StoryVideo,BLACK,WHITE,ISO,FONT_BOLD,YELLOW, type SceneProps,type StoryT } from "../../src/design/index.ts";
import json from "./story.json";
import {makePlan,ease as e,current,voltage,elapsed,seconds,transition} from "./plan.ts";
export const story=json as unknown as StoryT;
const plan=makePlan(story);
const ink=BLACK,w=WHITE,gold=YELLOW,[sky,blue,sea]=ISO.water,[silver,tin,steel]=ISO.metal,[,grey,dark]=ISO.cloudGrey;
const times=(n:number,f:(i:number)=>React.ReactNode)=>Array.from({length:n},(_,i)=><React.Fragment key={i}>{f(i)}</React.Fragment>);
function box(x:number,y:number,width:number,height:number,r:number,fill:string,o=1){
 return <rect {...{x,y,width,height,rx:r,fill,opacity:o}}/>;
}
function dot(x:number,y:number,r:number,fill:string,o=1){
 return <circle cx={x} cy={y} {...{r,fill,opacity:o}}/>;
}
function txt(x:number,y:number,size:number,label:string,fill:string=w){
 return <text x={x} y={y} textAnchor="middle" fontFamily={FONT_BOLD} fontWeight={800} fontSize={size} fill={fill}>{label}</text>;
}
function wire(d:string,c:string,width:number){
 return <path d={d} fill="none" stroke={c} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"/>;
}
function focus(x:number,y:number,z:number,cx=540,cy=960){
 return 'translate('+cx+' '+cy+') scale('+z+') translate('+(-x)+' '+(-y+')');
}
const [lime,leaf,pine]=ISO.leaf,[sand,brass]=ISO.brass;
const {sin,cos}=Math;
const tr=(x:number,y:number,s=1)=>'translate('+x+' '+y+') scale('+s+')';
const pulse=(t:number,a:number)=>e(t,a,a+.16)-e(t,a+.16,a+.45);
function backdrop(t:number,c:string){
 return <>{box(-50,-50,1180,2020,0,c)}
  {times(32,i=><g transform={tr(80+i%4*300+(i%8<4?0:120),i/4*260+20*sin(t*2+i))+' rotate(-30)'} opacity=".09">
  {box(-55,-24,110,48,10,w)}{box(56,-10,7,20,2,w)}{box(-47,-16,94,32,5,c)}{box(-40,-10,32+34*(.5+.5*sin(t*3+i)),20,3,w)}</g>)}</>
}
function cell(t:number,p:number){
 const width=342*p/100;
 return <g>
 {box(-184,-80,368,178,27,ink)}{box(182,-33,24,83,8,tin)}
 {box(-184,-89,368,178,27,w)}{box(-175,-79,350,158,21,ink)}
 {box(-171,-75,width,150,18,pine)}{box(-171,-75,width,134,17,leaf)}
 {box(-160,-65,width-22,19,9,lime)}
 {times(5,i=>box(-112+i*56,-73,4,145,2,ink,.09))}
 <g transform={tr(-4,0,1+.062*sin(t*7))}>
 <path d="M9 -67L-48 9H-13L-27 71L47 -11H11L28 -67Z" fill={ink}/>
 <path d="M5 -72L-52 4H-17L-31 66L43 -16H7L24 -72Z" fill={gold}/></g>
 </g>
}
// Same front elevation, island, side keys and two-tone glass as the HP basah study.
function handset(t:number,p:number){
 return <>
 {box(-239,-482,506,1025,80,ink,.28)}
 {box(231,-292,32,122,12,steel)}{box(231,-150,32,83,12,steel)}
 {box(-250,-512,500,1025,80,dark)}{box(-250,-512,489,1014,80,ink)}
 {box(-225,-487,450,955,58,sea)}
 <path d="M-225 215 Q-90 105 35 200T225 172V410Q225 468 167 468H-167Q-225 468 -225 410Z" fill={blue}/>
 {box(-60,-470,120,35,18,ink)}{dot(34,-452,10,sea)}{dot(31,-455,4,sky)}
 {times(10,i=>box(-36+i*8,-456,4,7,2,grey))}
 <g opacity={e(t,2.32,2.69)}>{times(4,i=>box(-183+i*12,-425-i*5,8,9+i*5,2,w))}
 {box(117,-439,52,24,6,w)}{box(122,-434,42*p/100,14,3,leaf)}{box(170,-433,5,12,2,w)}</g>
 {box(-181,-372,23,706,10,w,.07)}
 {txt(0,-201,96,Math.floor(p)+'%')}
 {cell(t,p)}
 <g opacity={t<46?1-e(t,14.5,15.08):1}>{txt(0,310,38,p>=100?'Penuh':'Mengisi daya')}
 {times(3,i=>dot(i*36-36,354,7+3*sin(t*6-i),w,.68))}</g>
 {box(-73,435,146,9,5,w)}
 {times(2,i=>times(6,j=>dot((i?1:-1)*(100+j*18),486,6,steel)))}
 {box(-72,481,144,32,10,steel)}{box(-62,489,124,22,9,ink)}
 {box(-25,548,50,1300,15,tin)}{box(-23,548,34,1300,12,w)}
 {box(-51,498,102,82,12,silver)}{box(-71,515,142,124,21,tin)}{box(-71,515,129,115,21,w)}
 {times(4,i=>box(-34,634+i*10,68,8,4,silver))}
 {dot(0,568,12,leaf,.7+.3*sin(t*7))}
 </>
}
function display(t:number){
 const hook=1-e(t,2.1,2.94),detail=e(t,4.75,5.68)-e(t,12.84,13.68);
 const cable=e(t,13.68,15.76)-e(t,45.9,46.47),end=e(t,46.55,47.2);
 const zoom=.82+hook*1.25+detail*.91+cable*1.92+.045*sin(t*2.56)+end*.05;
 const p=t<5.47?95:t<9.75?50+5*e(t,6.29,8.24):t<13.18?95+4*e(t,10,12.8):t<46?99:99+e(t,46.78,48.58);
 return <>{backdrop(t,sea)}
 <g transform={focus(0,495*cable-91*detail,zoom,540,997+16*sin(t*3)+50*(1-hook)*(1-cable)*(1-detail))}>
 {handset(t,p)}</g></>
}
// Section through the connector. The two tracks join the same control IC.
function board(t:number){
 const a=current(t),u=voltage(t),z=e(t,17.07,18.58),inspect=e(t,28.87,31.73)-e(t,34.42,36.4);
 const window=(from:number,to:number)=>e(t,from,from+.68)-e(t,to-.68,to);
 const onCell=window(19.32,21.4),onVolts=window(22.52,27.78),onAmps=window(29.35,32.9);
 const close=onVolts+onAmps;
 const zoom=1.87-1.01*z+.042*cos(t*2.8)+.08*inspect+.38*onCell+.69*close+.12*sin(t*2.3)*close;
 const tick=t<26.4?t*2.3:26.4*2.3+(t-26.4)*.87;
 return <>
 {box(0,0,1080,1920,0,ISO.grass[2])}
 <g transform={focus((onAmps-onVolts)*162,365*(1-z)-50*inspect-262*onCell,zoom,540,972)}>
 {box(-700,-1050,1400,2130,90,pine)}
 {times(2,i=><g transform={'scale('+(i?1:-1)+' 1)'}>
 {times(7,j=><>{wire('M'+(146+j*17)+' 184 v'+(106+j*20)+' l96 96 H760',leaf,8)}
 {dot(146+j*17,184,8,sand)}{dot(290+j*39,386+j*20,10,brass)}</>)}
 {times(8,j=>box(30+15*j,78,9,128,3,sand))}
 {times(5,j=><g transform={tr(354+j%2*90,253+108*Math.floor(j/2))}>
 {box(-35,-25,70,50,7,tin)}{box(-22,-26,44,49,3,ISO.dark[1])}{box(-22,-26,44,8,2,dark)}</g>)}
 {times(3,j=>dot(258+j*75,613,20,ink))}
 {box(93,-334,50,168,6,brass)}{box(93,-334,35,156,6,sand)}
 </g>)}
 {box(-339,-580,678,328,37,steel)}{box(-339,-590,667,325,37,silver)}
 {box(-310,-558,620,265,20,ink)}{box(-286,-525,572,193,10,pine)}
 {box(-286,-525,322+220*u,193,10,leaf)}
 {times(12,j=>box(-270+j*46,-520,8,183,4,lime,.46))}
 {box(-136,-481,272,86,19,ink)}{txt(0,-419,51,'Li-ion')}
 {box(-104,-34,208,556,12,ISO.grass[1])}
 {box(-50,-290,100,822,14,brass)}{box(-35,-290,70,823,14,sand)}
 {box(-25,-290,50,804,8,ink)}
 {times(9,i=>{
 // Advance successive equal packets through the visible wire. Thin the train as current falls.
 const phase=(t*.87+i/9)%1;
 return <g opacity={e(a,i/9-.065,i/9+.045)}>{dot(0,514-799*phase,16,gold)}{dot(-4,510-799*phase,6,w)}</g>
 })}
 {box(-157,17,314,162,18,ISO.dark[1])}{box(-157,9,304,158,18,ink)}
 {dot(-123,35,8,silver)}{txt(0,105,39,'PENGATUR',w)}
 {times(5,j=>dot(-52+j*26,139,6,gold,.6+.4*sin(t*9-j)))}
 {box(-246,500,492,167,80,tin)}{box(-238,500,476,151,74,silver)}
 {box(-206,522,412,106,54,ink)}{box(-154,547,308,58,27,dark)}
 {times(8,i=><>{box(-138+i*37,550,18,50,4,brass)}{box(-138+i*37,550,13,38,4,gold,.64+.36*sin(tick*6+i))}</>)}
 {box(-133,662,266,440,26,tin)}{box(-128,665,240,440,22,w)}
 {times(2,i=>{
  const value=i?a:.26+.74*u;
  return <g transform={tr(i?311:-311,-32,.93+.045*sin(t*3+i))} opacity={e(t,18.68+i*.28,19.2+i*.28)}>
  {box(-112,-174,224,374,29,ink)}
  {txt(0,-111,39,i?'Arus':'Tegangan')}
  {times(10,j=>box(-78,151-j*26,156,18,5,j===9&&!i?brass:dark))}
  {times(10,j=>box(-78,151-j*26,156,18,5,i?gold:sky,e(value,j*.1,(j+1)*.1)))}
  {i===0&&u>.99&&dot(0,-82,9+4*sin(t*8),w)}
  </g>
 })}
 </g></>
}
function comparison(t:number){
 const now=elapsed(t);
 return <>{backdrop(t,sea)}
 <g transform={focus(540,980,.94+.035*sin(t*2.7),540,1035)}>
 {box(90,510,900,912,55,ISO.dark[1])}{box(90,500,900,905,55,ink)}
 {times(4,i=>dot(128+824*(i%2),540+821*Math.floor(i/2),11,steel))}
 {txt(540,616,50,'Waktu pengisian',w)}
 {times(6,j=><>{box(183+j*141,778,4,479,2,grey,.36)}{txt(185+j*141,1320,35,String(j*5),silver)}</>)}
 {txt(540,1373,32,'menit',silver)}
 {seconds.map((limit,i)=>{
  const at=Math.min(now,limit),p=at/limit;
  const width=at*705/1500.4;
  const hit=pulse(t,i?45.57:40.53);
  return <g key={i} transform={tr(185,808+i*315)}>
  <g transform={tr(51,-91,.255)}>{cell(t,50+i*45+5*p)}</g>
  {txt(275,-72,50,i?'95–100%':'50–55%')}
  <g transform={tr(597,-92,1+.09*hit)}>{txt(0,24,58,Math.round(at/60)+" mnt",i?gold:sky)}</g>
  {box(0,0,705,77,14,dark,.7)}
  {box(0,0,width,77,12,i?brass:blue)}
  {box(0,0,width,59,12,i?gold:sky)}
  {dot(width,38,12+hit*10,w)}

  </g>
 })}
 </g></>
}
function frame(t:number){
 const page=t<17.08||t>=46.47?display(t):t<36.46?board(t):comparison(t);
 const change=transition.find(a=>t>=a&&t<a+.36);
 if(change===undefined)return page;
 const k=e(t,change,change+.36);
 return <>{page}<g transform={tr(2560*k-1280,0)}>
 {box(-80,0,1210,1920,0,blue)}
 {times(14,i=>box(-360+i%3*143,i*161,1560,17,8,i%2?sky:gold,.52))}
 </g></>
}
// B170: use the scene itself for the title area. Let close-ups fill the frame.
const titleWindows:Record<string,[number,number]>={
 duga:[2.98,4.73],uji:[36.69,41.73],hasil:[41.8,46.28],tips:[46.77,49.95]
};
function Scene({beat,t}:SceneProps){
 const i=story.beats.findIndex(b=>b.id===beat.id),now=plan.starts[i]+t;
 const loop=beat.kind==='outro',intro=loop||i===0;
 const time=loop?0:now;
 const title=titleWindows[beat.id];
 const wipe=loop?e(t,0,.53):1;
 return <svg width={1080} height={1920} viewBox="0 0 1080 1920">
 {loop&&frame(now)}
 <g transform={'translate(0 '+(1-wipe)*1920+')'}>
 {frame(time>=41.23&&time<41.8?41.23:time)}
 {intro?<g opacity={1-e(time,1.92,2.1)}>
 {txt(540,221,98,'5% terakhir')}
 {box(222,269,636,140,35,gold)}{txt(540,373,103,'kok lama?',ink)}
 </g>:title&&now>=title[0]&&now<title[1]&&<g opacity={1-e(now,title[1]-.18,title[1])}>
 <TopText onDark kicker={beat.kicker} headline={beat.headline??beat.text} t={now-title[0]}/>
 </g>}
 </g>
 {!intro&&<CaptionLayer beat={beat} t={t}/>}
 </svg>
}
export const Video:React.FC<{story:StoryT;layoutDebug?:boolean}>=p=><StoryVideo {...p} scene={Scene}/>;
