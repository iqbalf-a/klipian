import React from "react";
import { CaptionLayer, TopText, StoryVideo, BLACK, WHITE, ISO, FONT_BOLD, YELLOW, type SceneProps,type StoryT } from "../../src/design/index.ts";
import json from "./story.json";
import {makePlan,ease as e,wipeY} from "./plan.ts";
export const story=json as unknown as StoryT;
const p=makePlan(story);
const K=BLACK,W=WHITE,Y=YELLOW,[sky,blue,sea]=ISO.water,[sil,steel,grey]=ISO.metal,[ash,char,coal]=ISO.dark;
const repeat=(n:number,f:(i:number)=>React.ReactNode)=>Array.from({length:n},(_,i)=><React.Fragment key={i}>{f(i)}</React.Fragment>);
const box=(x:number,y:number,w:number,h:number,r:number,fill:string,o=1)=><rect {...{x,y,width:w,height:h,rx:r,fill,opacity:o}}/>;
const dot=(x:number,y:number,r:number,fill:string,o=1)=><circle cx={x} cy={y} {...{r,fill,opacity:o}}/>;
const line=(d:string,stroke:string,strokeWidth:number,opacity=1)=><path {...{d,stroke,strokeWidth,opacity}} strokeLinecap="round" fill="none"/>;
const txt=(x:number,y:number,size:number,label:string,fill=W)=><text {...{x,y,fill}} textAnchor="middle" fontFamily={FONT_BOLD} fontWeight={800} fontSize={size}>{label}</text>;
const move=(x:number,y:number,z=1,r=0)=>'translate('+x+' '+y+') rotate('+r+') scale('+z+')';
const zoom=(z:number,x=540,y=1000)=>move(x,y,z)+' translate('+-x+' '+-y+')';
function wall(t:number){
 return <>{box(0,0,1080,1920,0,sea)}
 <g opacity={.085} transform={move(0,9*Math.sin(t))}>
 {repeat(18,i=>box(i*68,-10,2,1950,0,W))}
 {repeat(30,i=>box(0,i*68,1080,2,0,W))}
 {repeat(9,i=><g transform={move(40+i%3*390,120+Math.floor(i/3)*790,1,-36)}>
 {box(-100,-15,260,32,16,sky)}{box(-75,32,172,9,4,sky)}</g>)}</g></>
}
function pen(x:number,y:number,b:boolean,angle:number,z:number){
 const c=b?sea:coal,h=b?sky:ash;
 return <g transform={move(x,y,z,angle)}>
 {box(76,-65,802,153,55,K,.14)}
 {box(-30,-32,130,64,27,c)}
 {repeat(6,i=>box(-13,-25+i*9,86-i*4,3,2,h,.65))}
 <path d="M52 -49 L165 -71 V71 L52 49Z" fill={char}/>
 {box(61,-44,111,17,8,ash)}
 {repeat(5,i=>box(107+i*11,-61,6,122,3,K))}
 {box(154,-79,668,158,32,W)}{box(160,30,657,42,18,sil)}
 {box(165,-79,25,158,4,c)}{box(202,-79,7,158,2,c)}
 {box(230,-46,389,87,14,c)}
 {txt(425,14,46,b?'WHITEBOARD':'PERMANENT')}
 {box(235,50,374,5,2,grey)}
 {repeat(14,i=>box(639+i*6,-34,2+i%3,68,0,K))}
 {box(746,-87,200,174,28,c)}{box(758,-72,173,22,10,h)}
 {box(757,49,176,27,11,K,.23)}
 {box(704,-103,212,25,12,c)}{box(706,-101,195,7,3,h)}
 {repeat(6,i=>box(776+i*10,-31,4,62,2,h,.6))}
 {box(937,-66,19,132,8,c)}
 </g>
}
function paper(t:number,stained=false){
 return <g>
 {box(-386,-145,792,335,22,K,.15)}
 {box(-399,-164,792,332,17,grey)}
 {box(-394,-170,788,328,14,sil)}
 {box(-391,-178,779,320,13,W)}
 {repeat(2,j=>repeat(31,i=><g transform={move(-369+24.5*i,j?114:-151,1,45)}>
 {box(-6,-6,13,13,3,steel,.45)}{box(-4,-4,10,10,2,sil)}</g>))}
 {repeat(120,i=><g transform={move(-372+i*127%738,-123+i*67%218,1,i*79%180)}>
 {box(0,0,5+i%11,2,1,steel,.34)}</g>)}
 <path d="M320 142L388 74V142Z" fill={sil}/><path d="M320 142L329 82L388 74Z" fill={ISO.wall[1]}/>
 {stained&&<>
 {repeat(28,i=>line("M-242 "+(-50+i*3)+" q160 13 306 -2 t182 5",i%3?blue:coal,4+i%9,.23))}
 {repeat(196,i=>{
 const x=-255+i*73%500,y=-14+Math.sin(i*82)*32;
 return <g transform={move(x,y,1,-5+i%12)}>{box(0,0,27+i%26,4+i%12,8,i%3===0?K:blue,.42+i%6*.09)}</g>
 })}
 {repeat(34,i=>dot(-267+i*67%538,Math.sin(i*19)*67,2+i%5,i%2?sea:coal,.55))}
 </>}
 </g>
}
function board(t:number){
 const rub=e(t,2.72,3.2)-e(t,4.37,4.94),wipe=wipeY(t,p.wipe,13.48);
 const u=e(t,p.draw,9.53),back=e(t,9.64,10.3),lift=e(t,10.5,11.52);
 const draw=e(t,0,1.34),leave=e(t,1.51,2.57),enter=e(t,7.38,8.31);
 const x=376+328*u-328*back;
 const pulse=Math.sin(Math.PI*e(t,p.zero-.1,p.zero+.46));
 const z=1+.045*e(t,4.6,6.4)+.055*e(t,7.5,8.6)-.10*e(t,10.62,11.7)+.035*pulse+.105*e(t,13.26,14.92)-.105*e(t,15.6,16.96)+.25*e(t,16.92,18.4);
 return <>{wall(t)}
 <g transform={zoom(z,540,1180)}>
 {box(51,550,1000,962,47,K,.19)}
 {box(40,521,1000,968,46,char)}
 {box(44,520,992,950,42,steel)}
 {box(48,520,984,18,9,sil)}
 {box(75,554,930,876,14,W)}
 {box(75,554,930,9,3,sil)}
 {repeat(4,i=><g transform={move(i%2?999:81,i<2?553:1434)}>
 {box(-39,-33,78,75,19,char)}{dot(0,0,14,grey)}{line('M-7 5L7 -5',coal,4)}</g>)}
 {repeat(2,i=><g transform={move(161+i*753,636+i*684)}>
 {dot(3,7,37,char,.26)}{dot(0,0,36,i?sea:ISO.sun[2])}{dot(-2,-6,32,i?blue:Y)}{dot(-12,-17,8,W,.44)}</g>)}
 {box(150,1443,780,39,10,grey)}{box(150,1439,780,16,6,sil)}
 {box(155,1378,153,61,14,coal)}{box(158,1378,146,41,11,ash)}
 {repeat(6,i=>box(173+i*21,1382,6,32,3,grey,.6))}
 <rect x={307} y={662} width={466} height={661} rx={96} fill="none" stroke={K} strokeWidth={78}/>
 <rect x={288} y={642} width={503} height={702} rx={110} fill="none" stroke={ash} strokeWidth={4} opacity={.35}/>
 {wipe<996&&<>
 {box(348,963,61+324*draw,66,30,K)}
 {repeat(4,i=>box(365,969+i*15,25+324*draw,2,1,char,.7))}
 {u>0&&<>{box(339,949,76+328*u,94,36,sea,.87)}
 {repeat(7,i=>box(355,954+i*13,44+328*u,3,1,sky,.45))}
 {box(x-24,970,328*back+48,47,19,blue,.52)}</>}
 </>}
 {t<2.58&&pen(378+324*draw+550*leave,996-345*leave,false,-33-8*leave,1.12)}
 {rub>0&&<g transform={move(540+880*(1-rub)+87*Math.sin(11*t)*rub,1000+Math.sin(t*6)*125,.9,Math.sin(t*8)*6)}>{paper(t)}</g>}
 {enter>0&&lift<1&&pen(x+950*(1-enter)+887*lift,996-300*(1-enter)-360*lift,true,-33+4*Math.sin(t*4),1.06)}
 {t>11.54&&t<13.49&&<g transform={move(540,wipe,1,-3)} opacity={e(t,11.99,12.32)*(1-e(t,12.91,13.13))}>{paper(t)}</g>}
 {repeat(8,i=><g transform={move(540,996,1,i*45)} opacity={pulse}>{box(0,-244-40*pulse,15,57,7,Y)}</g>)}
 {t>16.9&&<g opacity={e(t,17,17.46)*(1-e(t,18.55,19.16))}>
 {repeat(10,i=>box(358+i*37,981,23,26,6,blue,.36+.27*Math.sin(t*7-i*.32)))}
 {txt(540,915,85,'?',sea)}</g>}
 </g></>
}
function macro(t:number){
 const open=e(t,20.19,20.92),flow=e(t,p.fluid-.18,22.58),wet=e(t,p.wet,24.48),mix=e(t,25.32,26.34);
 const y=1190+109*wet-480*e(t,24.45,25.22);
 return <>{wall(t)}
 <g transform={zoom(1+.38*e(t,22.76,23.42),540,1240)}>
 <g transform={move(540,y)}>
 {box(-248,-1560,496,1160,46,sil)}
 {box(-224,-1560,415,1140,38,W)}
 {box(-178,-1480,356,1110,32,char)}
 {box(-147,-1390,294,1080,24,blue)}
 {repeat(17,i=>box(-130+i*16,-1250,6,810+i%5*16,3,i%2?sea:sky,.65))}
 {box(-107,-650,214,650,56,sea)}
 {repeat(21,i=>box(-99+i*9.5,-595+i%4*12,6,557-i%3*6,3,i%3?blue:sky))}
 {repeat(49,i=>dot(-83+i*61%166,-35-i*73%481,2+i%5,i%3?sea:sky,.74))}
 {repeat(2,j=><g transform={'scale('+(j?1:-1)+' 1)'}>
 <path d="M105 -515H246L157 -206H105Z" fill={j?coal:char}/>
 {box(111,-518,170,46,10,coal)}{box(111,-513,165,10,5,ash)}
 {repeat(5,i=>box(110,-439+37*i,129-i*10,17,6,j?char:ash))}
 {box(108,-233,63,33,9,coal)}
 </g>)}
 <g opacity={1-open}>{box(-245,-1500,490,990,24,W)}{box(-233,-770,465,156,14,sea)}{txt(0,-677,55,'WHITEBOARD')}{box(-245,-586,490,30,2,blue)}</g>
 {repeat(14,i=>{
 const a=(t*.55+i*.137)%1;
 return <g opacity={open*Math.sin(Math.PI*a)}>{dot(-74+i*61%148,-770+720*a,7+i%10,sky)}{dot(-77+i*61%148,-774+720*a,3,W)}</g>
 })}
 {dot(0,-17+flow*24,flow*38*(1-wet),sky,.86)}
 </g>
 {box(-10,1392,1100,600,0,sil)}{box(-10,1352,1100,56,0,W)}
 {repeat(17,i=>box(i*68,1432,42,4,2,steel,.56))}
 {box(130,1294,820,58,29,K,1-mix)}
 {box(540-wet*395,1352-wet*161,790*wet,161*wet,78,blue,.68)}
 {repeat(112,i=>{
 const x=155+i*71%757,dy=(i*43%111)*mix;
 return <g transform={move(x+mix*Math.sin(i+t*5)*23,1299+i*53%39-dy,1,mix*(i*67%160))}>
 {box(0,0,26-14*mix,14-6*mix,7,i%3?K:char,.95-.34*mix)}
 </g>
 })}
 {repeat(16,i=>dot(210+i*113%655,1272+Math.sin(t*5+i)*47,wet*(4+i%7),sky,.85))}
 </g>
 {t>21.3&&t<22.91&&<g opacity={e(t,21.3,21.68)*(1-e(t,22.55,22.91))}>
 {line('M563 1064L759 953',W,5)}{dot(563,1064,10,Y)}{box(716,889,273,94,47,K)}{txt(852,952,47,'Pelarut')}</g>}
 {t>23.4&&<g opacity={e(t,23.4,23.93)*(1-e(t,26.2,26.68))}>
 {line('M281 1348L186 1129',K,5)}{dot(281,1348,10,Y)}
 {box(38,1054,358,90,45,K)}{txt(217,1116,44,'Tinta hitam')}</g>}
 </>
}
function proof(t:number){
 const q=e(t,26.56,27.62),z=e(t,27.68,29.9);
 return <>{wall(t)}
 <g transform={move(540,1000+250*(1-q),.92+.29*q+.39*z,-26+18*q+5*z)}>
 {paper(t,true)}
 </g>
 {repeat(2,i=>{
 const f=e(t,i?29.46:27.92,i?29.84:28.28);
 const x=i?770:294;
 return <g opacity={f}>
 {line(i?'M770 1320L692 979':'M294 690L374 1020',W,6)}
 {dot(i?692:374,i?979:1020,17,Y)}
 {box(x-138,i?1304:594,276,97,48,K)}
 {txt(x,i?1369:660,52,i?'Biru':'Hitam')}</g>
 })}
 </>
}
function Scene({beat,t}:SceneProps){
 const i=story.beats.findIndex(b=>b.id===beat.id),loop=beat.kind==='outro';
 const now=loop?0:p.starts[i]+t;
 const hook=i===0||loop;
 const first=Math.round(1920*e(now,19.06,p.inside+.07)),second=Math.round(1920*e(now,26.49,p.tissue+.12));
 const shift=loop?Math.round(1920*(1-e(t,0,.56))):0;
 const titles=['','Masih utuh','Cuma garis tengah','Sekali usap','Ke mana tintanya?','Di dalam spidol','Tinta lama larut','Bukti di tisu'];
 const kicks=['','SPIDOL PERMANEN','SPIDOL PAPAN TULIS','COBA LIHAT','GARIS TENGAH','UJUNG BERSERAT','PERMUKAAN PAPAN','DUA WARNA'];
 return <svg width={1080} height={1920} viewBox="0 0 1080 1920">
 {box(0,0,1080,1920,0,sea)}
 {loop&&<g transform={move(0,shift-1920)}>{proof(p.end)}</g>}
 <g transform={move(0,shift)}>
 {first<1920&&<g transform={move(0,-first)}>{board(now)}</g>}
 {first>0&&second<1920&&<svg y={1920-first-second} width={1080} height={1920} overflow="hidden">{macro(now)}</svg>}
 {second>0&&<svg y={1920-second} width={1080} height={1920} overflow="hidden">{proof(now)}</svg>}
 {hook?<g>{txt(540,245,115,'Dicoret lagi,')}{box(108,281,864,152,43,Y)}{txt(540,394,115,'malah hilang?',K)}</g>:
 <g opacity={(1-e(t,beat.dur-.44,beat.dur-.16))*(i===3?e(t,1.36,1.62):i===5||i===6?0:1)}>
 <TopText onDark kicker={kicks[i]} headline={titles[i]} t={t}/></g>}
 </g>
 {!hook&&<CaptionLayer beat={beat} t={t}/>}
 </svg>
}
export const Video:React.FC<{story:StoryT;layoutDebug?:boolean}>=props=><StoryVideo {...props} scene={Scene}/>;
// The one-minute edition shares the original drawings and spoken scenes.
export {Scene, wall, pen, paper, box, dot, line, txt, move, zoom, repeat, board, macro, proof};
