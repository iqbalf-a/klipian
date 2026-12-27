import {SKIN_A,SKIN_B,mixTone} from "../../src/design/index.ts";
import {Y,W,sky,blue,chrome,steel,pearl,slate,night,box,dot,shape,line,tr,arrow,many} from "./art.tsx";
import {neck,smoke,frost,aqua} from "./hardware.tsx";
import {ease as e,pulse,section,pairState} from "./plan.ts";
export function pane(){
 return <g>
 {box(-112,-1700,112,3400,0,night)}
 {box(-105,-1700,99,3400,0,sky)}
 {box(-89,-1700,64,3400,0,aqua)}
 {box(-15,-1700,9,3400,0,W)}
 {many(10,i=><g transform={tr(-102,-1570+308*i)}>
 {shape("M0 0 L77 -99 V-27 L0 72Z",W,.53)}
 {line("M4 99 L72 12",W,6,.7)}
 </g>)}
 </g>
}
// A section through the raised tab. Keep the lower lip at the glass
// until the seal has opened and the pressures have equalised.
export function profile(d:number,peel:number,extend:number,cool=false){
 const lift=peel*92;
 const h=-264+peel*29;
 const outside="M"+lift+" "+h+" q14 -15 43 3 C"+(lift+60)+" -216 "+(d+44)+" -183 "+(d+46)+" -49 V46 C"+(d+38)+" 147 84 182 57 240 Q40 272 1 265";
 const inside="L0 216 C"+(d*.55)+" 170 "+d+" 135 "+d+" 31 V-31 C"+d+" -140 "+(lift+d*.38)+" -162 "+lift+" "+(h+46)+"Z";
 return <>
 <g transform={tr(lift+14,h+10,1,16+peel*34)}>
 {box(-14,-86,38,102,15,smoke)}
 {box(-9,-81,27,92,11,chrome)}
 {box(-8,-76,8,77,4,W)}
 {many(4,i=>box(9,-69+13*i,14,7,3,steel))}
 </g>
 {shape(outside+inside,aqua)}
 {line(outside+inside,night,6)}
 {line("M"+(lift+27)+" "+(h+14)+" C"+(lift+41)+" -196 "+(d+28)+" -172 "+(d+24)+" -52 V45 C"+(d+16)+" 154 62 166 32 241",blue,15,.55)}
 {line("M"+(lift+34)+" "+(h+10)+" C"+(lift+64)+" -202 "+(d+40)+" -178 "+(d+35)+" -57",W,8)}
 {line("M"+(d+37)+" 63 Q"+(d+33)+" 98 "+(d+12)+" 122",frost,8)}
 {many(2,i=><g transform={tr(i?0:lift,i?211:h-2)}>
 {box(0,0,19,56,5,smoke)}{box(3,4,11,44,4,pearl)}
 {box(16,10,17,6,3,slate)}
 {box(16,23,22,6,3,slate)}
 </g>)}
 {neck(d+29,extend,cool)}
 </>
}
function finger(){
 return <g>
 {shape("M-31 -388 Q-12 -450 54 -414 L52 -56 Q52 -9 18 0 Q-28 6 -33 -49Z",SKIN_B)}
 {shape("M-30 -375 H43 L39 -55 Q38 -12 8 -8 Q-23 -9 -26 -49Z",SKIN_A)}
 {box(-23,-84,52,62,21,SKIN_B)}
 {box(-21,-81,49,57,19,mixTone(SKIN_A,W,.45))}
 {line("M-13 -44 Q-11 -27 12 -32",W,5,.7)}
 {line("M-17 -129 Q4 -121 28 -130 M-17 -140 Q1 -134 23 -140",SKIN_B,4)}
 </g>
}
export function peelDemo(t:number){
 const lift=e(t,13.26,14.65),pop=e(t,16.13,16.58);
 const x=lift*(1-e(t,16.24,16.59)),pull=pulse(t,3.73,6.97,8.84);
 const gap=pop*(206+17*Math.sin(t*14));
 const hand=e(t,12.35,13.36)-e(t,14.78,15.32);
 return <>
 {pane()}
 <g transform={tr(gap,-29*pop,1,9*pop)}>
 {profile(113+pull*45+55*pop,x,18+99*pull)}
 </g>
 {hand>0&&<g transform={tr(9+96*x,-292+39*x-358*(1-hand),.68,2*x)}>{finger()}</g>}
 {t>14.06&&t<16.26&&many(10,i=>{
 const u=(t*1.18+i*.17)%1;
 return <g opacity={Math.sin(Math.PI*u)}>{dot(10+39*x*seed(i),-358+271*u,6,frost)}</g>
 })}
 {pop>0&&pop<1&&many(5,i=><g transform={tr(22,0,1,-66+33*i)}>
 {line("M"+(20+65*pop)+" 0 h"+(52*(1-pop)),Y,9)}
 </g>)}
 </>;
}
const seed=(i:number)=>((i*29)%41+4)/50;
// A fixed number of marks remains in the sealed space during rebound.
// Open-air marks move through the edge clearance, never through glass.
export function particles(t:number){
 const {depth:d,press,peel,gap,refill}=section(t);
 const alpha=e(t,22.14,22.96)-e(t,44.69,45.52);
 const amount=gap+Math.max(0,peel*92);
 return <g opacity={alpha}>
 {many(13,i=>{
 const y=(i-6)*25+5*Math.cos(i+t*4);
 const x=(gap+d*(1-.62*(y/171)**2))*(seed(i)+.04*Math.sin(t*6+i));
 return dot(x,y,4.6+1.1*(i%3),W,.91)
 })}
 {many(18,i=>{
 const s=i%2?1:-1,part=Math.floor(i/2);
 const u=e(t,24+part*.24,24.91+part*.24),travel=Math.min(1,u*1.43);
 const x=gap+d*.62*seed(i);
 const y=52+seed(i+1)*64;
 return <g opacity={1-e(u,.8,1)}>
 {dot(x*(1-e(u,0,.25))+gap*.5*e(u,0,.25),s*(y+(398-y)*travel),5.1,W)}
 </g>
 })}
 {press>.9&&refill<1&&t<41.42&&many(6,i=>{
 const y=i%2?303:-308;
 return dot(61+i*23+8*Math.sin(i+t*5),y+Math.cos(t*3+i)*21,5,chrome,.78)
 })}
 {t>=42.07&&many(19,i=>{
 const u=e(t,42.07+i*.058,43.15+i*.058);
 const y=-394+(281+227*seed(i+1))*u;
 const x=amount*(.16+.54*seed(i))+(d*.66*seed(i+7)-amount*.4)*e(u,.72,1)+6*Math.sin(t*4+i)*u;
 return <g opacity={e(u,0,.21)}>{dot(x,y,5.4,W)}</g>
 })}
 </g>
}
export function pressure(t:number){
 const {depth:d,ratio}=section(t);
 const on=e(t,34.55,35.5)-e(t,44.76,45.15);
 return on>0?<g opacity={on}>
 {many(2,i=>{
 const y=i?-126:126;
 const length=1+.055*Math.sin(t*5);
 return <g>
 <g transform={tr(8,y)}><g transform={'scale('+ratio*length+' .83)'}>{arrow(32,0,0,.84,W)}</g></g>
 <g transform={tr(d+44,y)}><g transform={'scale('+length+' .83)'}>{arrow(48,0,180,.84,Y)}</g></g>
 </g>
 })}
 </g>:null;
}
export function demonstration(t:number){
 const {depth,peel,gap,press}=section(t);
 return <>
 {pane()}{particles(t)}
 <g transform={tr(gap,0)}>{profile(depth,peel,17)}</g>
 {pressure(t)}
 {t>23.33&&t<27.36&&<g opacity={1-press}>{arrow(610-163*press,0,180,.98)}</g>}
 {t>25&&t<27.64&&many(2,i=><g transform={tr(2,i?302:-313,1,i?90:-90)} opacity={pulse(t,25.01,26.59,27.64)}>
 {arrow(36*Math.sin(6*t),i?-26:26,0,.6,Y)}
 </g>)}
 {t>30.79&&t<32.84&&many(2,i=><g opacity={pulse(t,30.79,31.5,32.84)}>
 {arrow(119+7*Math.cos(t*7),i?242:-242,180,.78)}
 </g>)}
 {t>33.29&&t<34.87&&<g opacity={pulse(t,33.29,34.11,34.87)}>
 {line("M9 -26 V26 M9 0 H"+(depth-4)+" M"+(depth-4)+" -26 V26",Y,5)}
 </g>}
 {t>42.23&&t<44.18&&<g opacity={pulse(t,42.23,43,44.18)}>{arrow(38,-280+69*e(t,42.28,44.1),90,.66)}</g>}
 </>
}
export function twins(t:number){
 const {gap,open,depth:d,pull,vent}=pairState(t);
 const visible=e(t,53.13,53.73)-e(t,58.33,58.76);
 return <>
 {many(2,i=><g transform={'scale('+(i?-1:1)+' 1)'}>
 <g transform={tr(gap,0)}>{profile(d,i?0:open*(1-e(t,58.41,58.91)),12+pull*69,!!i)}</g>
 {t>47.29&&t<49.44&&<g opacity={pulse(t,47.29,48.15,49.43)}>{arrow(469+gap,-151,180,1.13)}</g>}
 {pull>0&&<g opacity={pull}>{arrow(405+pull*122,-151,0,1.02)}</g>}
 </g>)}
 {visible>0&&<g opacity={visible}>
 {many(22,i=>dot((d-21)*(.85*Math.cos(i*7.29)+.07*Math.cos(3*t+i)),-131+(i*97)%273+8*Math.sin(i+4*t),6,W))}
 {many(2,i=><g transform={tr(i?-1:1,0,1,i?180:0)} opacity={1-vent}>
 {arrow(d+118,138,180,.94)}
 </g>)}
 {t>56&&<g opacity={pulse(t,56,56.68,57.75)}>{arrow(160,-339,146,.85)}</g>}
 {t>57&&many(10,i=>{
 const u=e(t,57+i*.062,57.95+i*.062);
 return <g opacity={e(u,0,.17)}>{dot(10+43*seed(i),-406+u*(266+i*21),6,frost)}</g>
 })}
 </g>}
 </>
}
