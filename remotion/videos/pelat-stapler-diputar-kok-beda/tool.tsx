import {K,W,R,Y,sky,sea,light,steel,tin,iron,dark,ash,wine,rose,gold,box,dot,line,path,tr,zoom,rep,txt,bolt,glint,rays} from "./art.tsx";
import {bump,ease as e} from "./plan.ts";

// The same pivot carries the cover and the steel rail. In the cutaway the cover lifts independently.
function rail(t:number,open:number){
 const advance=e(t,23.25,24.3);
 const end=547+advance*23;
 return <>
 {box(-76,-26,825,160,28,dark)}
 {box(-46,-10,780,125,16,iron)}
 {box(10,5,680,92,9,K)}
 {box(8,45,680,12,5,steel)}
 {rep(15,i=><g transform={tr(94+i*(end-127)/15,50)}>
 {line('M-14 34 L5 -34',ash,11)}{line('M5 -34 L15 34',light,11)}{dot(6,-32,5,W)}
 </g>)}
 {box(end-42,-4,46,109,7,dark)}{box(end-42,1,29,93,6,gold)}
 {rep(7,i=><g transform={tr(end+23*i,0)}>
 {box(0,-3,21,111,4,steel)}{box(0,-2,9,110,3,W)}{box(1,1,18,11,3,light)}{box(0,70,20,21,0,ash,.5)}
 </g>)}
 {box(-34,95,777,39,9,steel)}{box(25,96,685,6,1,W)}
 {box(701,-17,47,148,6,light)}{box(713,-17,11,148,2,steel)}
 <g opacity={1-open}>
 {box(72,-5,626,114,8,tin)}{box(72,53,626,52,3,steel)}
 {box(115,19,460,33,15,iron)}{box(118,24,453,24,12,dark)}
 {rep(12,i=>box(490+i*6,24,4,23,1,light))}
 {rep(5,i=>box(592+18*i,13,10,53,5,iron))}
 {box(118,77,393,6,3,ash)}
 </g>
 </>;
}
function cover(t:number){
 return <>
 {box(654,-102,66,154,9,iron)}{box(662,-99,35,147,3,light)}
 {path('M-79 -35 Q-108 -131 7 -150 L467 -219 Q608 -242 738 -203 Q790 -190 787 -115 L781 -3 Q778 33 742 33 H45 Q-53 33 -79 -35',wine)}
 {path('M-79 -43 Q-100 -131 7 -150 L467 -219 Q608 -242 738 -203 Q784 -188 786 -130 L774 -48 Q772 -8 722 -8 H30 Q-53 -8 -79 -43',R)}
 {path('M-61 -95 Q-45 -135 15 -144 L450 -210 Q612 -239 722 -202 Q603 -222 475 -193 L35 -127 Q-36 -119 -61 -95',rose)}
 {path('M362 -191 Q598 -258 751 -194 L742 -177 Q604 -215 352 -170Z',wine)}
 {rep(11,i=>box(443+i*25,-214-15*Math.sin(i*.28),13,24,6,wine))}
 {box(103,-35,590,7,3,wine,.7)}
 {box(130,-100,91,13,6,W)}{box(150,-76,71,8,4,W)}
 {txt(317,-68,46,'INTIP',W)}
 {box(589,-125,140,58,23,wine)}{txt(659,-84,34,'24/6',light)}
 {glint(746,-164,bump(t,0,.31,.72)+bump(t,9.95,10.35,10.74))}
 </>
}
export function side(t:number,hit:number,mode:'hook'|'blue'|'yellow'|'rail'){
 const hook=mode==='hook',cut=mode==='rail',yellow=mode==='yellow';
 const push=e(t,hit-.27,hit)*(1-e(t,hit+.06,hit+.43));
 const open=cut?e(t,22.19,22.94):0;
 const angle=(hook?-14-5*e(t,0,1.55):-12)*(1-push);
 const slide=e(t,hit-1.15,hit-.22)-e(t,hit+.4,hit+1.23);
 const scale=cut?1.06+.24*e(t,22.62,25.8):hook?.935+.11*e(t,0,1.96):.93+.095*bump(t,hit-.8,hit+.06,hit+1.26);
 const face=yellow?Y:sky;
 return <g transform={zoom(scale,cut?667:540,1000)}>
 <g transform={tr(hook?0:-19,hook?7:24,1,hook?-5+5*e(t,.06,1.57):0)}>
 {box(55,1286,968,118,56,K,.3)}
 {rep(2,i=>box(118+i*663,1314,139,60,22,dark))}
 {box(67,1210,951,139,53,wine)}{box(66,1204,952,109,42,R)}
 {box(99,1206,881,31,11,rose)}{box(98,1254,870,9,4,wine)}
 {box(728,1190,233,25,8,iron)}{box(738,1185,213,14,6,light)}
 {rep(8,i=>box(285+i*39,1242,i%4?3:6,i%4?12:24,2,dark,.68))}
 {!hook&&!cut&&<g transform={tr(1450-884*slide,1158)}>
 {box(0,-13,825,40,3,face)}
 {rep(3,i=>box(i*4,-6+i*11,790,4,1,yellow?gold:sea))}
 {box(934-566,-19,64,7,1,iron,t>=hit?1:0)}
 </g>}
 {path("M82 1240 L92 1040 Q98 973 169 972 H249 Q307 980 323 1046 L381 1240 Z",wine)}
 <g transform={tr(184,1011,1,angle)}>
 {rail(t,open)}
 <g transform={tr(0,0,1,-15*open-3*(1-push))}>{cover(t)}</g>
 </g>
 {path("M77 1229 L81 1029 Q85 935 181 931 Q260 929 280 1011 L331 1229Z",R)}
 {path("M86 1179 L92 1024 Q94 972 142 952 Q106 979 108 1030 L107 1179Z",rose)}
 {box(122,1148,139,42,14,wine)}{rep(5,i=>box(137+24*i,1157,10,24,5,R))}
 {bolt(184,1011,1.55)}
 {rays(957,1087,bump(t,hit-.02,hit+.09,hit+.35),-42)}
 {hook&&<g transform={tr(822,1122-21*Math.sin(6*t))}>
 {path('M-15 -65 H15 V-36 H44 L0 10 L-44 -36 H-15Z',Y)}
 </g>}
 {cut&&<g transform={tr(670,958,1,-12)}>
 {rep(3,i=>box(i*28,0,14,60,5,Y,.25+.7*bump(t,22.92+i*.37,23.52+i*.37,24.49+i*.37)))}
 </g>}
 </g></g>
}

function groove(out:boolean,side:number,lightUp:number){
 // Mirror the entire recess, including the offset under the two wire tips.
 const d=side*(out?1:-1);
 return <g transform={'translate('+side*137+' '+(out?-107:107)+') scale('+d+' 1)'}>
 {box(-31,-42,157,88,39,W)}{box(-31,-47,157,86,39,iron)}
 {box(-28,-40,151,72,35,dark)}{box(10,-29,103,56,26,iron)}
 {box(29,-19,78,38,18,ash)}{box(60,-15,39,30,15,tin)}
 {box(-21,-29,135,59,26,Y,lightUp*.89)}
 <g opacity={lightUp}>{path('M-2 -5 H57 V-20 L86 0 L57 20 V5 H-2Z',dark)}</g>
 </g>
}
export function plate(t:number,mode:'hook'|'first'|'inspect'|'swap'){
 const intro=mode==='hook',inspect=mode==='inspect',swap=mode==='swap';
 const start=intro?1.48:swap?38.9:6.5;
 const p=inspect?0:e(t,start,start+(intro?1.22:1.72));
 const up=inspect?0:bump(t,start-.29,start+.52,start+1.93);
 const turns=intro?180*(p-1):180*p;
 const z=intro?.75+.115*e(t,1,3.7):inspect?.78+.21*e(t,25.75,30.38):.93+.055*Math.sin((t-start)*2.3);
 const bright=inspect?e(t,28.57,29.11):swap?e(t,40.07,40.98):0;
 return <g transform={tr(540,intro?985:953,z)}>
 {box(-424,-602,848,1204,157,wine)}{box(-424,-627,848,1204,157,R)}
 {box(-399,-589,798,1140,132,rose)}{box(-387,-578,774,1119,128,wine)}
 {box(-368,-558,736,1080,113,dark)}
 {box(-317,-545,634,216,35,iron)}{box(-316,-518,632,142,22,steel)}
 {rep(22,i=>box(-288+i*27,-505,11,109,4,ash))}
 {bolt(-286,-419,.77)}{bolt(286,-419,.77)}
 {dot(0,0,355,K)}{dot(0,0,337,iron)}{dot(0,0,312,dark)}
 {box(-240,378,480,86,36,K)}
 {rep(13,i=>box(-207+i*34,390,15,57,7,iron))}
 <g transform={tr(0,-18*up,1+.035*up,turns)}>
 {dot(0,8,309,iron)}{dot(0,0,309,light)}{dot(0,0,293,steel)}
 {path('M-288 -52 Q-250 -243 -80 -282 L-146 -92 L-265 124 Q-291 66 -288 -52',W,.36)}
 {path('M-237 171 L-10 -292 Q26 -295 57 -286 L-183 228Z',light,.57)}
 {path('M61 286 L256 -143 Q277 -102 284 -75 L134 260Z',W,.48)}
 {rep(13,i=>line('M'+(-109+i*17)+' -217 l'+(12+i%4*6)+' -9',ash,2,.54))}
 {box(-114,-22,228,45,22,ash)}{box(-114,-26,228,45,22,tin)}
 {rep(7,i=>box(i*25-80,-16,11,25,4,iron))}
 {rep(2,i=><>{groove(false,i?1:-1,bright)}{groove(true,i?1:-1,inspect?e(t,29.23,29.74):0)}</>)}
 {dot(0,-250,16,iron)}{dot(0,-253,10,R)}
 </g>
 {rep(2,i=><g transform={tr(0,0,1,i*180)}>
 {!inspect&&<g transform={tr(0,0,1,turns*.5)}>
 {line('M-260 -252 A362 362 0 0 1 193 -306',Y,18)}
 {path('M173 -346 L243 -268 L142 -286Z',Y)}</g>}
 </g>)}
 {inspect&&rep(2,i=><g transform={tr(0,i?-107:107)}>{rep(2,j=>dot(j?137:-137,0,16,R,.49+.43*Math.sin(t*6+i)))}</g>)}
 {glint(224,-188,bump(t,start+.4,start+1.15,start+1.6))}
 </g>
}
