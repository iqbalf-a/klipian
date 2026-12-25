import React from "react";
import { CaptionLayer,TopText,StoryVideo,BLACK,WHITE,ISO,FONT_BOLD,YELLOW, type SceneProps,type StoryT } from "../../src/design/index.ts";
import json from "./story.json";
import {makePlan,ease as e,press} from "./plan.ts";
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
function txt(x:number,y:number,size:number,label:string,fill=w){
 return <text x={x} y={y} textAnchor="middle" fontFamily={FONT_BOLD} fontWeight={800} fontSize={size} fill={fill}>{label}</text>;
}
function wire(d:string,c:string,width:number){
 return <path d={d} fill="none" stroke={c} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"/>;
}
function focus(x:number,y:number,z:number,cx=540,cy=960){
 return 'translate('+cx+' '+cy+') scale('+z+') translate('+(-x)+' '+(-y+')');
}
// A tapered coil viewed edge-on. Rear arcs are darker than the front wire.
function coil(width:number,h:number){
 return <g>{times(4,i=>{
  const y=h*i/4,r=width*(.5-i*.045),q=r-width*.045;
  const back='M'+(-r)+' '+y+' L'+r+' '+(y+h/6);
  const front='M'+r+' '+(y+h/6)+' L'+(-q)+' '+(y+h/4);
  return <>{wire(back,dark,14)}{wire(front,steel,16)}{wire(front,silver,9)}</>;
 })}{box(-width*.32,h-6,width*.64,12,6,tin)}</g>
}
function cell(angle:number){
 return <g>
 {box(-106,-326,212,652,27,ink)}
 {box(-38,-333,76,29,8,tin)}{box(-30,-333,22,29,6,w)}
 {box(-96,-309,192,624,16,steel)}{box(-84,288,168,27,8,silver)}
 {box(-99,-302,198,603,11,gold)}
 {box(-99,-203,198,421,0,ISO.dark[1])}
 {box(-99,-190,198,396,0,ink)}
 {box(-99,-181,198,8,0,tin)}
 {times(8,i=>{
 const a=angle+i*Math.PI/4,c=Math.cos(a);
 return c<=0?null:<g transform={'translate('+94*Math.sin(a)+' 0) scale('+c+' 1)'}>
 {i%2===0?<>{txt(0,-231,82,'+',ink)}{txt(0,274,75,'−',ink)}
 <path d="M12 -126 L-36 -20 H-7 L-22 45 L36 -51 H8 Z" fill={gold}/>{txt(0,130,44,'AA')}</>:
 <>{times(13,j=>box(-21,-140+12*j,42,j%3===0?8:3,1,tin))}{times(4,j=>box(-19,50+j*21,38,6,2,dark))}</>}
 </g>})}
 {box(-99,-302,22,603,10,ink,.23)}{box(56,-301,43,601,9,ink,.3)}
 {box(-54,-301,19,601,9,w,.19)}{box(-30,-301,7,601,4,w,.12)}
 {box(-90,-309,175,6,3,w)}{box(-84,304,165,5,3,w)}
 </g>
}
function well(t:number){
 const angle=(2*Math.PI)*(e(t,.16,1.22)+e(t,1.38,2.23))+2*Math.PI*e(t,5.11,5.77);
 return <g>
 {box(-331,-700,662,1470,123,ink,.32)}
 {box(-324,-720,648,1440,117,dark)}
 {box(-324,-703,648,1423,116,ISO.dark[1])}
 {times(9,i=>box(-114,-614+i*15,228,7,4,ink))}
 {box(-267,-443,534,900,48,dark)}{box(-267,-448,534,892,48,ink)}
 {box(-62,-477,124,43,12,ink)}
 {[-1,1].map(side=><g key={side} transform={'translate('+side*124+' 0) rotate('+(side<0?180:0)+')'}>
 {box(-115,-415,230,830,25,ISO.dark[1])}
 {box(-81,-401,162,17,6,tin)}{box(-55,-388,110,18,6,steel)}
 <g transform="translate(0 -37)">{cell(side>0?angle:0)}</g>
 <g transform="translate(0 397) rotate(180)">{coil(165,114)}</g>
 {box(-96,393,192,12,4,steel)}
 </g>)}
 {times(2,i=><g transform={'translate('+(i?238:-238)+' 524)'}>{dot(0,0,26,ink)}{dot(0,0,17,dark)}{box(-12,-3,24,6,2,ink)}{box(-3,-12,6,24,2,ink)}</g>)}
 {times(4,i=>box(-77,520+i*19,154,7,3,ink))}
 </g>
}
function tv(t:number){
 const volume=e(t,6.5,6.78)*(1-e(t,8.52,8.93))+e(t,20.52,20.82),push=press(t);
 return <g transform={focus(540,970,1+.016*Math.sin(t*2))}>
 {box(-40,1000,1160,980,0,ISO.soil[1])}
 {times(9,i=>box(-40,1010+i*143,1160,5,0,ISO.soil[2],.45))}
 {box(207,975,666,39,20,ink,.22)}
 {[-1,1].map(i=><g key={i}>{wire('M'+(540+265*i)+' 894 l'+i*65+' 98',ink,25)}</g>)}
 {box(92,420,896,514,38,ink)}{box(114,441,852,451,17,sky)}
 <clipPath id="screen"><rect x="114" y="441" width="852" height="451" rx="17"/></clipPath>
 <g clipPath="url(#screen)">
 {dot(726,607,105,ISO.sun[0])}
 {times(3,i=><g transform={'translate('+(190+259*i+47*Math.sin(t*.57+i))+' '+(522+i%2*47)+')'}>{dot(0,0,29,w)}{dot(32,6,22,w)}{box(-49,0,116,23,12,w)}</g>)}
 <path d="M112 755 L112 646 L254 545 L365 663 L428 606 L594 742 L978 644 V820Z" fill={sea}/>
 <path d="M112 750 L112 652 L246 605 L405 739 L750 739 L920 617 L999 674 V820Z" fill={ISO.grass[2]}/>
 {box(110,712,870,196,0,blue)}
 {times(13,i=>box(140+(i*137)%760+28*Math.sin(i+t*2),724+i*13,75,6,3,sky))}
 <g transform={'translate('+(300+((t*25)%362))+' '+(737+6*Math.sin(t*4))+') rotate('+4*Math.sin(t*2)+')'}>
 <path d="M-76 0 H76 L48 30 H-46Z" fill={ink}/><path d="M-8 -137 V-9 H-80Z" fill={w}/><path d="M1 -112 V-9 H66Z" fill={gold}/>
 </g>
 {volume>0&&<g opacity={Math.min(1,volume*2)}>{box(236,785,608,80,40,ink,.89)}<path d="M274 817 h12 l18 -14 v44 l-18 -14 h-12Z" fill={w}/>{wire('M315 812 Q329 825 315 838',w,5)}{times(16,i=>box(357+i*28,809,19,32,5,i<7+Math.round(volume)?gold:dark))}</g>}
 </g>{dot(916,912,7,volume?gold:dark)}
 <g transform={'translate(540 1070) rotate('+(-6+2*Math.sin(t*3))+')'}>
 {box(-189,16,378,910,63,ink,.24)}{box(-188,0,376,900,59,ink)}{box(-177,6,354,887,55,ISO.dark[1])}
 {dot(-108,71,37,ISO.organ[1])}{wire('M-120 58 A19 19 0 1 0 -96 58',w,5)}{box(-111,45,6,23,3,w)}
 {times(5,i=>box(25+i*21,65,10,14,5,tin))}
 {box(-151,130,133,262,59,ink)}{box(-145,133+push*15,121,121-push*12,49,gold)}{txt(-84,218+push*12,78,'+',ink)}
 {box(-145,262,121,118,49,grey)}{txt(-84,348,78,'−',ink)}
 {box(18,130,133,262,59,ink)}{box(25,135,119,240,53,dark)}{txt(85,229,48,'CH')}{txt(85,327,52,'⌄')}
 {times(12,i=>box(-138+i%3*100,425+Math.floor(i/3)*80,78,56,24,dark))}
 </g></g>
}
// Side section through the negative end cap. Dirt travels with the cap, not the coil.
function contact(t:number){
 const shift=e(t,15.91,17.74),dx=-329*shift;
 const flex=6*Math.sin(Math.PI*shift),gap=22*(1-e(t,16.32,16.65));
 const z=1+.11*e(t,11.63,14.7)+.05*e(t,16.3,18.4)-.24*e(t,19.68,20.26);
 const x=540+dx;
 return <g transform={focus(540,940,z)}>
 {box(84,395,912,445,44,ISO.dark[1])}
 {box(84,501,912,301,24,gold)}
 {box(84,511,88,278,12,ink,.18)}{box(823,510,147,285,18,ink,.23)}
 {box(212,500,50,284,9,w,.28)}
 <clipPath id="wrap"><rect x="92" y="504" width="895" height="278"/></clipPath>
 <g clipPath="url(#wrap)" transform="translate(0 0)">
 <g transform={'translate('+dx+' 0)'}>{txt(540,710,201,'−',ink)}
 {times(17,i=>box(836+i*13,570,6+i%3,135,1,ink))}
 {times(24,i=>box(135+i*55,745,25,9,2,ink,.5))}</g></g>
 {box(120,802,840,67,23,steel)}{box(123,806,834,29,12,silver)}
 {box(176,857,728,44,15,tin)}{box(196,883,688,15,6,steel)}
 {times(15,i=>box(194+((i*47+720+dx)%675),865,17,8,3,silver))}
 <g transform={'translate('+x+' 901)'}>
 {times(24,i=>dot(-62+(i*23)%124,i*11%14,6+i%10,i%3?ISO.brass[2]:ISO.soil[1]))}
 </g>
 <g transform={'translate('+(540+flex)+' '+(901+gap)+')'}>
 {wire('M0 24 C-296 24 -284 86 56 131 S430 223 20 268 S-383 365 0 408 S406 500 -28 553',ink,61)}
 {wire('M0 24 C-296 24 -284 86 56 131 S430 223 20 268 S-383 365 0 408 S406 500 -28 553',steel,49)}
 {wire('M0 17 C-296 17 -284 79 56 124 S430 216 20 261 S-383 358 0 401 S406 493 -28 546',silver,15)}
 {dot(0,24,23,tin)}{dot(0,24,14,silver)}
 </g>
 {box(154,1480,772,144,24,ISO.grass[2])}{box(264,1453,552,47,20,ISO.brass[0])}
 {times(6,i=>box(250+i*110,1510,48,32,6,ISO.brass[1]))}
 {times(2,i=><circle cx={540} cy={914} r={66+(t*74+i*61)%122} stroke={shift>.56?gold:w} strokeWidth={6} fill="none" opacity={1-((t*74+i*61)%122)/122}/>)}
 {t<16.38&&<g opacity={e(t,11.74,12.1)*(1-e(t,15.84,16.38))}>
 {wire('M'+(x+57)+' 910 L757 1032 H823',w,5)}{dot(x+57,910,9,w)}
 {box(681,1000,238,78,35,w)}{txt(800,1054,42,'Kotoran',ink)}</g>}
 {t>17.05&&<g opacity={e(t,17.05,17.5)}>{wire('M540 886 V914 C245 914 256 993 596 1038 S970 1130 560 1175 S157 1272 540 1315 S946 1407 512 1460',gold,9)}
 <path d="M540 886 V914 C245 914 256 993 596 1038 S970 1130 560 1175 S157 1272 540 1315 S946 1407 512 1460" stroke={w} strokeWidth={15} strokeLinecap="round" fill="none" strokeDasharray="13 69" strokeDashoffset={t*242}/></g>}
 </g>
}
// B170: the title sits on the scene itself, so every place is dark behind it and the zoom waits until the title is gone.
function frame(t:number){
 const macro=t>=11.63&&t<20.3,screen=(t>=2.5&&t<5.07)||(t>=5.83&&t<9.17)||t>=20.3;
 const zoom=e(t,10.05,11.57);
 return <>
 {box(0,0,1080,1920,0,macro?ISO.dark[1]:sea)}
 {times(19,i=>box(0,i*114-60,1080,3,0,w,.09))}
 {times(17,i=>box(i*72,0,3,1920,0,w,.09))}
 {screen?tv(t):macro?contact(t):<g transform={focus(124*zoom,310*zoom,.96+.035*Math.sin(t*3)+2.15*zoom,540,1108-168*zoom)}>
 {well(t)}
 {t>=9.17&&<circle cx={124} cy={310} r={79+8*Math.sin(t*8)} fill="none" stroke={gold} strokeWidth={6} opacity={e(t,9.41,9.84)}/>}
 </g>}
 </>;
}
function Scene({beat,t}:SceneProps){
 const i=story.beats.findIndex(b=>b.id===beat.id),now=plan.starts[i]+t;
 const loop=beat.kind==='outro',intro=loop||i===0;
 const time=loop?0:now;
 const wipe=loop?e(t,0,.53):1;
 return <svg width={1080} height={1920} viewBox="0 0 1080 1920">
 {loop&&frame(now)}
 <g transform={'translate(0 '+(1-wipe)*1920+')'}>
 {frame(time)}
 {intro?<g>
 {txt(540,243,99,'Baterai diputar,')}
 {box(149,277,782,145,44,gold)}{txt(540,385,106,'hidup lagi?',ink)}
 </g>:<g transform={'translate(0 '+(-18*(1-e(t,0,.2)))+')'} opacity={now<11.63?1-e(now,9.95,10.15):1}>
 <TopText onDark kicker={beat.kicker} headline={beat.headline??beat.text} t={t}/>
 </g>}
 </g>
 {!intro&&<CaptionLayer beat={beat} t={t}/>}
 </svg>
}
export const Video:React.FC<{story:StoryT;layoutDebug?:boolean}>=p=><StoryVideo {...p} scene={Scene}/>;
