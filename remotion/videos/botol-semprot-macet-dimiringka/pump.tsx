import React from "react";
import {mixTone} from "../../src/design/index.ts";
import {Y,W,D,night,ink,pearl,slate,steel,ash,lemon,sky,blue,denim,chrome,K,box,dot,many,shape,line,rivet,tr,txt,arrow} from "./art.tsx";
import {motion,ease as e} from "./plan.ts";
const casePath="M-253 -112 L-112 -138 Q-44 -154 65 -135 Q142 -126 183 -63 L209 -14 Q218 9 193 9 H140 Q92 10 70 76 H-71 L-103 24 H-174 V-34 L-253 -39Z";
const yellowDeep=mixTone(D,ink,.25);
function collar(){
 return <g>
 {box(-88,70,176,93,19,slate)}{box(-96,85,192,69,10,ink)}
 {box(-92,85,184,57,9,slate)}
 {many(21,i=><g transform={tr(-88+i*8.6,93)}>
 {box(0,0,4,47,2,i<7?steel:ash)}{box(4,0,3,47,1,night)}
 </g>)}
 {box(-89,146,178,6,3,night)}{box(-85,157,170,8,3,chrome)}
 {box(-83,62,166,22,8,yellowDeep)}{box(-79,62,158,14,6,Y)}
 </g>
}
function nozzle(){
 return <g>
 {box(-275,-110,39,68,8,slate)}{box(-264,-105,11,58,4,night)}
 {box(-320,-122,57,92,10,night)}{box(-319,-120,49,84,8,slate)}
 {box(-326,-99,12,46,4,ash)}{box(-330,-84,8,16,3,K)}
 {many(7,i=><g transform={tr(-315,-113+i*11)}>
 {box(0,0,42,6,3,night)}{box(1,0,39,2,1,i<4?steel:ash)}
 </g>)}
 {box(-269,-115,7,78,2,Y)}
 </g>
}
function trigger(p:number){
 return <g transform={tr(-165,-56,1,-29*p)}>
 {shape("M-29 3 Q-14 75 -82 175 Q-91 192 -62 189 Q13 141 28 18 L24 -12 H-27Z",night)}
 {shape("M-27 0 Q-11 80 -79 173 Q-82 186 -63 180 Q2 124 21 4Z",slate)}
 {shape("M-22 25 Q-15 81 -70 166 Q-21 117 -14 54Z",chrome)}
 {many(7,i=><g transform={tr(-33-i*5-i*i*.45,104+i*10,1,25+i*3)}>{box(0,0,19,4,2,night)}</g>)}
 {box(-7,36,12,35,6,ink)}
 </g>
}
function jacket(){
 return <g>
 {shape(casePath,yellowDeep)}
 {shape("M-253 -112 L-112 -138 Q-44 -154 65 -135 Q142 -126 183 -63 L203 -20 H125 Q64 -15 50 57 H-65 L-94 8 H-165 V-40 L-253 -46Z",Y)}
 {shape("M-253 -112 L-112 -138 Q-44 -154 65 -135 Q120 -127 152 -98 Q68 -137 -62 -121 L-253 -90Z",lemon)}
 {line("M-231 -106 L-94 -131 Q-53 -137 -5 -134",W,5,.83)}
 {line("M-243 -50 L-133 -47 L-81 6 H-65 L-41 47 H43",yellowDeep,5)}
 {shape("M66 -127 Q147 -116 179 -60 L198 -24 H124 L105 -28Z",ink)}
 {many(6,i=><g transform={tr(91+9*i,-108+6*i,1,-23)}>
 {box(0,0,6,78-i*8,3,slate)}
 </g>)}
 {box(-119,-106,171,57,27,night)}{box(-114,-102,161,49,24,slate)}
 {box(-109,-99,153,44,22,ink)}{txt(-32,-66,29,"INTIP",W)}
 {many(3,i=>box(-58+30*i,-29,21,7,3,yellowDeep))}
 {rivet(77,-64,11,true)}{rivet(-211,-80,10,true)}
 {rivet(-165,-56,26)}{rivet(6,28,12,true)}
 {line("M131 -9 L184 -9",lemon,4)}
 </g>
}
function valve(y:number,open:number){
 return <g transform={tr(17,y)}>
 {many(2,i=><g transform={'scale('+(i?-1:1)+' 1)'}>
 {shape("M10 0 H24 V-12 H20 L10 -3Z",ink)}
 {line("M12 -2 L21 -10",steel,3)}
 </g>)}
 <g transform={tr(0,-12-17*open)}>
 {dot(0,0,14,slate)}{dot(0,-1,12,steel)}{dot(-2,-3,9,pearl)}{dot(-5,-6,4,W)}
 </g></g>
}
function inside(t:number){
 const {stroke:p,inlet,outlet}=motion(t),x=-107+88*p;
 const flow=t>37&&t<41?outlet:0;
 const sx=t>52?e(t,52.71,54.07):1;
 const stream=(distance:number)=>Array.from({length:9},(_,i)=>(i/9+t*1.13)%1*distance);
 return <g>
 {shape(casePath,ink)}
 {box(-148,-48,206,104,9,steel)}{box(-139,-40,190,88,6,night)}
 {line("M17 185 V-76 H-321",ink,42)}
 {line("M17 185 V-76 H-321",chrome,31)}
 {line("M17 185 V-76 H-321",blue,23)}
 {box(-6,61,46,49,7,denim)}{box(-6,-93,46,52,8,denim)}
 {box(x,-36,48-x,80,3,blue)}
 {box(x,-34,46-x,9,2,sky)}
 {many(8,i=>dot(x+(46-x)*((i*27)%85+6)/100,9+22*Math.sin(t*2+i*7),1.5+i%3,chrome,.62))}
 {box(-170,-9,171+x,27,6,ash)}{box(-170,-7,171+x,9,4,pearl)}
 {line("M-165 -56 L"+(-165+32*p)+" 5",slate,19)}{rivet(-165+32*p,5,9)}
 <g transform={tr(x,4)}>
 {box(-31,-43,28,86,3,steel)}
 {box(-18,-42,7,84,2,pearl)}
 {box(-8,-43,10,86,3,ink)}
 {box(-35,-43,7,86,2,night)}
 </g>
 <g>
 {many(7,i=>{
 const step=(-3-x)/7,left=x+2+i*step;
 return <g>
 {line("M"+left+" 26 l"+step*.46+" -43",slate,5)}
 {line("M"+(left+.46*step)+" -17 l"+step*.54+" 43",pearl,5)}
 </g>
 })}
 </g>
 {valve(105,inlet)}{valve(-42,outlet)}
 <g opacity={inlet}>
 {stream(58).map((d,i)=><React.Fragment key={i}>{dot(17,167-d,4,W)}</React.Fragment>)}
 {arrow(17,169-22*Math.sin(t*5),-90,.57)}
 </g>
 <g opacity={flow}>
 {stream(305).map((d,i)=><React.Fragment key={i}>{box(2-d,-80,11,7,3,W)}</React.Fragment>)}
 {arrow(-106-127*e(t,38.92,40.52),-76,180,.53)}
 </g>
 {t>52&&<g opacity={sx}>
 <rect x={x} y={-36} width={48-x} height={80} fill="none" rx={4} stroke={Y} strokeWidth={5}/>
 {arrow(-41,-72+5*Math.sin(t*6),90,.52)}
 </g>}
 {rivet(-165,-56,19)}
 </g>
}
export function head(t:number){
 const {stroke,cut}=motion(t);
 return <>{trigger(stroke)}{collar()}{nozzle()}{jacket()}
 {cut>0&&<g opacity={cut}>{inside(t)}</g>}</>
}
