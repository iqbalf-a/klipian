import {W,R,Y,sky,blue,light,tin,iron,dark,ash,gold,box,line,path,tr,zoom,rep,glint,pointer,bolt} from "./art.tsx";
import {ease as e,entry,arc,run,radius,fold,bump} from "./plan.ts";

// In section the staple centreline is 326 units down each side from the crown.
// Mirror each groove and leg as a unit. The two puncture positions do not move.
function die(){
 return <>
 {path('M-365 0 H-23 V6 Q-23 83 62 83 H197 Q224 83 224 55 V0 H390 V278 H-365Z',iron)}
 {path('M-365 0 H-23 Q-23 84 63 84 H201 Q230 84 230 51 V0 H390 V207 H-365Z',tin)}
 {path('M-365 0 H-23 Q-23 84 63 84 H201 Q230 84 230 51 V0 H390 V26 H255 Q255 111 201 111 H63 Q-42 111 -49 26 H-365Z',light)}
 {line('M-28 6 Q-21 91 63 91 H199',W,7)}
 {rep(15,i=>line('M'+(i*16-15)+' 130 l-48 57',iron,3,.27))}
 {box(-342,207,713,13,0,ash)}
 {box(-342,233,713,9,0,dark)}
 </>
}
function leg(depth:number){
 const {y,dx,dy,tail}=fold(depth);
 const d='M0 '+(y-entry)+' V'+Math.min(0,depth)
 + (depth>0?' A'+radius+' '+radius+' 0 0 0 '+dx+' '+dy+' h'+tail:'');
 return <>
 {line(d,dark,40)}{line(d,iron,34)}{line(d,light,24)}{line(d,W,8)}
 <g transform={tr(dx+tail,dy+Math.min(depth,0),1,-90*Math.min(1,Math.max(0,depth/arc)))}>
 {path('M-17 -12 L17 -12 L17 -1 L-17 17Z',iron)}{path('M-12 -12 H8 L-12 8Z',light)}
 </g></>
}
export function section(t:number,out:boolean){
 const span=out?194:234, impact=out?42.96:33.2;
 const pass=e(t,impact,impact+(out?.44:1.02));
 const approach=e(t,out?41.85:30.96,impact);
 const curl=e(t,out?43.4:34.27,out?45.34:37.06);
 const retract=e(t,out?45.35:37.12,out?46.12:37.93);
 const depth=-281+165*approach+116*pass+(arc+run)*curl;
 const y=fold(depth).y;
 const c=out?Y:sky,edge=out?gold:blue;
 const z=out?.86+.14*e(t,42,44.78):.9+.21*e(t,30.6,36.86);
 return <g transform={zoom(z,540,1025)}>
 <g transform={tr(0,bump(t,impact,impact+.1,impact+.22)*4)}>
 {box(-210,1080+135*retract,1500,233,2,tin)}{box(-210,1152+135*retract,1500,211,49,dark)}{box(-210,1300,1500,119,43,R)}
 {box(-140,1330,1360,9,4,W,.28)}
 {rep(2,i=><g transform={tr(540+(i?span:-span),entry)+' scale('+((out?1:-1)*(i?1:-1))+' 1)'}>
 <g transform={tr(0,135*retract)}><svg x={out?-span:-390} y={0} width={span+390} height={280} viewBox={(out?-span:-390)+' 0 '+(span+390)+' 280'}>{die()}</svg></g>
 </g>)}
 {rep(5,i=><g transform={tr(0,973+i*20)}>
 {box(-155,0,1390,21,0,edge)}{box(-155,1,1390,15,0,i%2?light:c)}
 {rep(39,j=>line('M'+(j*32-70+(i*17+j*7)%16)+' '+(6+(j*3+i)%6)+' l'+(4+(j*i)%16)+' '+((j*17+i)%9-5),i%2?ash:W,2.8,.56))}
 </g>)}
 {rep(2,i=><g transform={tr(540+(i?span:-span),entry)+' scale('+((out?1:-1)*(i?1:-1))+' 1)'}>
 {rep(5,j=><g opacity={e(pass,j*.17,j*.17+.15)} transform={tr(0,-107+20*j)}>
 {box(-29,-2,58,22,3,dark)}
 {rep(2,k=><g transform={'scale('+(k?-1:1)+' 1)'}>{rep(5,h=>line('M'+(46+h*4)+' '+h*3+' L19 '+(17+h*3),h%2?c:light,3))}</g>)}
 </g>)}
 {leg(depth)}
 {pointer(97+curl*63,158+7*Math.sin(t*6),0,1.09*e(curl,.08,.48)*(1-retract))}
 {glint(7,6,bump(pass,.7,.95,1))}
 </g>)}
 {box(540-span-19,y-20,span*2+38,39,16,dark)}
 {box(540-span-14,y-17,span*2+28,32,14,iron)}
 {box(540-span-12,y-15,span*2+24,19,9,light)}
 {box(540-span+3,y-11,span*2-6,6,3,W)}
 <g transform={tr(540,y-20-282*retract)}>
 {box(-span-37,-1168,span*2+74,1168,8,iron)}
 {box(-span-20,-1155,span*2+40,1141,1,tin)}
 {box(-span+12,-1155,span*2-24,1141,1,ash)}
 {box(-span+28,-1155,span*2-56,1141,1,light)}
 {box(-span-38,-1044,2*span+76,888,22,dark)}
 <g opacity={e(y-282*retract,570,648)}>{rep(2,i=>bolt(i?95:-95,-224,.78))}</g>
 {rep(3,i=>box(-128,-147+26*i,256,11,5,iron))}
 {box(-span-34,-26,span*2+68,11,4,W)}
 </g>
 </g>
 </g>
}
