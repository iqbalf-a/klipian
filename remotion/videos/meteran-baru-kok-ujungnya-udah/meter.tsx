import {W,K,Y,D,lemon,night,ink,slate,pearl,steel,ash,chrome,wood,denim,sky,box,dot,line,shape,many,tr,txt,glow,rivet,arrow} from "./paint.tsx";
import {ease as e,pulse} from "./plan.ts";

// Local x=0 is the scale origin, even when it lies under the folded hook.
export function blade(mm:number,h:number,lo:number,hi:number){
 const start=Math.max(0,lo);
 return <g>
 {box(start*mm,-h/2,(hi-start)*mm,h,1,Y)}
 {box(start*mm,-h/2,(hi-start)*mm,h*.06,1,lemon)}
 {box(start*mm,h*.36,(hi-start)*mm,h*.14,1,D)}
 {box(start*mm,h*.36,(hi-start)*mm,h*.026,1,lemon)}
 {many(hi-start,i=>{
  const n=start+i, major=n%10===0;
  const a=major?.25:n%5===0?.167:.092;
  const w=major?Math.max(3,mm*.19):Math.max(1.4,mm*.11);
  return <g transform={tr(mm*n,0)}>
  {box(-w/2,-h/2,w,h*a,0,ink)}
  {box(-w/2,h*(.5-a),w,h*a,0,ink)}
  {major&&n>0&&txt(0,Math.min(h*.15,mm*1.59),Math.min(h*.41,mm*4.5),String(n/10),n%100===0?denim:K)}
  </g>
 })}
 </g>
}
export function housing(t:number,lock:number){
 return <>
 <g transform={tr(567,-114,1,10*Math.sin(t*3))}>
 {line('M-40 0 Q65 18 49 147 C36 273 -56 320 -57 229 S5 151 -6 83 L-22 16',ink,32)}
 {line('M-40 0 Q65 18 49 147 C36 273 -56 320 -57 229 S5 151 -6 83 L-22 16',slate,5)}
 {box(-35,-14,78,58,9,night)}{box(-20,-3,51,10,3,slate)}
 </g>
 {shape('M-16 31 L7 -337 Q56 -513 204 -536 H391 Q567 -524 589 -318 L596 -92 Q588 49 472 55 L33 61 Q-13 61 -16 31',ink)}
 {shape('M-3 -39 L22 -342 Q90 -508 211 -520 H386 Q547 -510 576 -347 L577 -129 Q565 7 470 24 L12 25Z',slate)}
 {shape('M-8 -11 V-179 L93 -416 Q140 -500 211 -510 H383 Q553 -476 566 -306 L563 -170 Q557 24 423 23 H34Z',D)}
 {shape('M-4 -24 V-177 L102 -414 Q149 -493 216 -497 H377 Q542 -469 552 -306 L548 -162 Q517 4 420 5 H42Z',Y)}
 {line('M29 -167 L115 -389 Q147 -456 211 -471',lemon,14)}
 {shape('M103 -438 Q149 -529 247 -542 H391 Q539 -517 580 -372 L542 -323 L452 -388 L382 -439 L221 -441 L137 -406Z',night)}
 {many(9,i=><g transform={tr(188+i*34,-476-(i<3?i*8:22)+Math.max(0,i-6)*11,1,-15)}>
 {box(-8,-21,19,57,8,ink)}{box(-5,-20,6,52,4,slate)}
 </g>)}
 <g transform={tr(44,-305,1,24)}>
 {box(-34,-106,86,225,32,ink)}{box(-21,-88,46,192,17,K)}
 <g transform={tr(-18,-46+94*lock)}>
 {box(-42,-47,106,106,25,slate)}{box(-42,-48,95,91,20,night)}
 {many(4,i=>box(-24,-31+i*17,59,8,3,ash))}</g></g>
 {dot(313,-222,207,D)}{dot(313,-227,202,lemon)}{dot(313,-221,191,ink)}
 {dot(313,-221,172,slate)}{dot(313,-218,166,night)}
 {many(23,i=><g transform={tr(313,-220,1,-67+i*6)}>
 {box(-3,-153,6,i%5?14:23,2,i%5?steel:Y)}</g>)}
 {txt(313,-287,41,'INTIP',W)}
 {txt(313,-159,143,'5 m',Y)}
 {box(235,-138,156,39,13,slate)}{txt(313,-108,29,'19 mm',W)}
 {rivet(112,-81,21,true)}{rivet(492,-382,21,true)}
 {shape('M537 -308 L596 -285 L582 -80 Q574 9 478 43 L450 -20 L507 -86Z',night)}
 {many(5,i=>box(537-i*3,-254+32*i,46,12,4,slate))}
 {box(-27,-109,94,159,19,night)}{box(-31,-93,49,125,11,steel)}
 {box(-32,-71,31,100,6,slate)}{box(-32,-51,24,66,2,ink)}
 {box(98,21,307,13,6,slate)}{many(8,i=>box(136+i*32,24,6,18,3,K))}
 {glow(171,-332,pulse(t,.19,.44,.76))}
 </>
}
export function hookPlate(shift:number){
 return <>
 <g transform={tr(shift,0)}>
 {shape('M-50 -174 H36 L80 -111 H378 L434 -58 V58 L378 111 H80 L36 174 H-50Z',slate)}
 {shape('M-50 -179 H35 L80 -125 H374 L431 -69 V43 L374 99 H80 L35 164 H-50Z',steel)}
 {shape('M-50 -179 H35 L80 -125 H374 L431 -69 L420 -28 H-48Z',pearl)}
 {shape('M47 99 L123 -125 H184 L109 99Z',W,.48)}
 {shape('M303 99 L371 -125 L403 -93 L348 98Z',W,.45)}
 {box(-54,-181,54,351,8,slate)}{box(-50,-179,39,339,7,chrome)}
 {box(-51,-175,10,330,4,W)}
 {many(2,i=><g transform={tr(117+i*171,-8)}>
 {box(-72,-49,144,98,48,ash)}{box(-69,-45,138,88,44,night)}
 {box(-65,-38,130,74,37,D)}
 </g>)}
 {many(10,i=>line('M'+(48+31*i)+' '+(65+(i*3)%22)+' l'+(13+i%4*4)+' -4',slate,2,.46))}
 </g>
 {many(2,i=>rivet(144+i*171,-9,39))}
 </>
}
export function hero(t:number){
 const k=e(t,0,1.6),jig=.5-.5*Math.cos(t*12);
 return <g transform={tr(540,1081,1+.03*k,-7-3*k)}>
 {box(-107,64,564,56,28,K,.25)}
 <g transform={tr(-393-32*k,0)}>
 {blade(4.8,89,0,Math.ceil((236+100*k)/4.8))}
 <g transform={tr(-19+18*jig,0)}>
 {box(-28,-63,31,176,5,slate)}{box(-28,-63,22,159,4,pearl)}
 {box(-28,-55,103,72,5,chrome)}{box(-28,15,107,16,4,ash)}
 {box(-18,43,13,38,6,night)}
 </g>
 {rivet(15,-19,12)}{rivet(54,-19,12)}
 {arrow(-8,-155+13*Math.sin(7*t),90,.98)}
 </g>
 <g transform={tr(-157+68*k,-12,.95)}>{housing(t,e(t,.46,.88))}</g></g>
}
export function slots(t:number,measuring=false){
 const a=measuring?t-34.56:t-1.62;
 const k=measuring?e(a,.12,.86)-e(a,1.14,1.8)+e(a,2.06,2.89):e(a,.24,.68)-e(a,.79,1.05)+e(a,1.19,1.48)-e(a,1.6,1.98)+e(a,2.22,2.6);
 const z=1.18+.21*e(a,0,2.8);
 return <g transform={tr(253-24*k,925,z,measuring?0:-6+6*e(a,.18,2.4))}>
 {box(-47,-205,1130,441,14,K,.22)}
 {blade(29,393,0,33)}
 {hookPlate(54*k)}
 {arrow(88+54*k,-284,0,.9)}
 {arrow(-104+54*k,-284,180,.9)}
 {glow(353+54*k,-95,pulse(a,.41,.86,1.22))}
 {measuring?<g transform={tr(-54+54*k,297)}>
 {box(0,-13,54,8,3,Y)}{box(-3,-38,6,58,2,Y)}{box(51,-38,6,58,2,Y)}
 {line('M27 0 v44 h86',Y,5)}{txt(274,62,43,'Tebal kait',W)}
 </g>:<g transform={tr(178,350)}>
 {line('M-28 -58 h122 l35 -248',W,5)}{dot(129,-306,8,Y)}
 {txt(0,3,46,'Paku keling',W)}
 </g>}
 </g>
}
export function pencil(x:number,y:number,k:number){
 return <g transform={tr(x,y,1,32)}>
 {shape('M0 0 L-42 154 H42Z',wood)}
 {shape('M0 0 L-42 154 H13Z',lemon)}
 {shape('M0 0 L-9 37 L11 42Z',K)}
 {shape('M-43 140 Q-31 116 -18 139 Q-4 111 14 137 Q32 116 43 143 V968 H-43Z',denim)}
 {box(-16,143,33,749,6,sky)}
 {box(23,143,10,542,5,night,.36)}
 {box(-30,174,5,126,2,pearl,.5)}
 {many(4,i=>box(-42,377+i*15,83,6,1,lemon))}
 {glow(-12,162,k)}
 </g>
}
