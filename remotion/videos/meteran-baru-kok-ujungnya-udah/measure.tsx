import {K,W,Y,D,ink,night,denim,lemon,slate,steel,ash,pearl,mint,box,dot,line,shape,tr,zoom,txt,many,rivet,glow,arrow,plank,wall} from "./paint.tsx";
import {blade,housing,pencil} from "./meter.tsx";
import {ease as e,pulse,contact,atMark} from "./plan.ts";

function mark(x:number,y:number,d:number){
 return d<=0?null:<g transform={tr(x,y)}>
 {box(-4,0,8,170*d,3,K,.87)}
 {many(6,i=>line('M'+(i-3)+' '+(21*i*d)+' l'+(i%3-1)+' '+(34*d),ink,2,.47))}
 {box(-7,3,14,3,1,ink)}
 </g>
}
// Side elevation of the full tape. Lift the hook clear of the board before sliding it to the wall.
export function workbench(t:number,second:boolean){
 const pull=e(t,7.67,9.12),land=e(t,4.78,6.25);
 const lift=second?e(t,13.21,13.98):0;
 const meet=e(t,14.39,15.88);
 const x=second?418-218*meet:145;
 const along=second?1:pull;
 const y=989-246*(1-land)-164*lift;
 const pitch=5.12;
 const body=x+272+370*along;
 return <g transform={zoom(.92+.074*e(t,second?13.22:4.5,second?16.5:8.6),461,1000)}>
 {second&&wall(200,474,1003)}
 {plank(x,1040,1090,339)}
 {second&&mark(x+100*pitch,1042,1)}
 <g transform={tr(x+lift*38,y)}>
 {blade(pitch,89,0,Math.ceil((body-x)/pitch)+8)}
 <g transform={tr(0,0)}>
 {box(-25,-53,25,168,5,slate)}{box(-25,-53,19,159,4,pearl)}
 {box(-25,-55,109,52,5,steel)}{box(-20,-53,92,6,2,W)}
 {rivet(11,-29,11)}{rivet(57,-29,11)}
 </g></g>
 <g transform={tr(body+lift*38,y-9,.79)}>{housing(t,e(t,8.82,9.27))}</g>
 {!second&&<>{arrow(x+114,1182,180,.82+.1*Math.sin(t*6),ink)}
 <g opacity={e(t,6.41,7.18)}>{arrow(body-139,y-167,0,1.17)}</g></>}
 {second&&<g opacity={1-e(t,15.63,16.12)}>{arrow(x+207,1202,180,1.26,ink)}</g>}
 {glow(x,1042,pulse(t,second?15.66:6.05,second?15.9:6.3,second?16.36:6.74))}
 </g>
}

function bracket(x:number,y:number,w:number,colour:string){
 return <g transform={tr(x,y)}>
 {box(0,-3,w,6,1,colour)}{box(-3,-20,6,40,2,colour)}{box(w-3,-20,6,40,2,colour)}
 </g>
}
export function readMark(t:number,stage:'pencil'|'check'|'quiz'|'answer'){
 const write=stage==='pencil',ask=stage==='quiz',final=stage==='answer';
 const local=t-(write?9.25:ask||final?49:21.09);
 const pitch=(write?25:ask||final?46:32)+6*e(local,.13,2.25);
 const target=540+(write?240:ask||final?32:-298)*(1-e(local,0,1.08));
 const y=982+(ask?103*(1-e(local,.1,1.43))-80*pulse(local,1.47,2.59,4.31):0),progress=write?e(t,10.18,11.14):1;
 const state=contact(!write,ask||final);
 const distance=atMark(pitch,state.zero);
 const h=ask||final?352:308;
 const pan=(pitch*100-distance);
 const vis=ask||final?e(t,53.53,54.18):1;
 const markY=y+h/2;
 return <>
 {plank(-85,564,1310,922)}
 <g transform={tr(target+pan,y)}>
 <g opacity={vis}><g transform={tr(-100*pitch,0)}>{blade(pitch,h,69,138)}</g></g>
 {vis<1&&<g opacity={1-vis}>
 {box(-1054,-h/2,2012,h,1,D)}{box(-1054,9-h/2,2012,h-24,1,Y)}
 {many(15,i=>box(-692+90*i,-h/2,38,h,0,lemon,.44))}
 </g>}</g>
 {mark(target,markY,progress)}
 {write&&<g opacity={e(t,9.41,9.81)*(1-e(t,11.37,11.94))}>
 {pencil(target+350*(1-e(t,9.42,10.17))+411*e(t,11.15,11.95),markY+progress*170+197*(1-e(t,9.47,10.17))+119*e(t,11.17,11.89),pulse(t,9.9,10.11,10.4))}
 </g>}
 {(!write||t>=11.17)&&!ask&&<g opacity={write?e(t,11.17,11.62):final?vis:e(t,21.69,22.25)}>
 {arrow(target,y-h/2-73-12*Math.sin(6*t),90,1.12,ink)}
 {box(target-6,markY-82,12,87,2,denim)}
 {box(target-207,1314,414,125,34,night)}
 {txt(target,1401,74,final?'99 mm':'10 cm',W)}
 {glow(target+176,1327,pulse(local,2.14,2.5,2.87))}
 </g>}
 {ask&&<g opacity={1-e(t,53.28,53.64)}>
 <g transform={tr(540,y,1+.07*Math.cos(t*6))}>{dot(0,0,125,night)}
 <circle r={112} fill="none" stroke={W} strokeWidth={12} strokeDasharray={224*Math.PI} strokeDashoffset={224*Math.PI*e(t,49.24,52.44)} transform="rotate(-90)"/>
 {txt(0,57,160,'?',Y)}</g>
 {many(2,i=>{
 const p=pulse(t,i?50.6:49.84,i?51.12:50.24,i?51.76:50.73);
 return <g opacity={e(t,i?49.86:49.34,i?50.22:49.79)} transform={tr(i?781:299,1360+72*(1-e(t,i?49.85:49.34,i?50.28:49.84)),1+.105*p)}>
 {box(-198,-70,396,137,28,night)}{txt(0,21,53,i?'Lebih kecil':'Lebih besar',i&&t>=52.77?Y:W)}
 </g>})}
 </g>}
 </>
}

// x is the edge of the board. In pull mode the lip ends at x.
// In push mode its outer face begins at x and the tape slides one lip width left.
type View={pressed:number;distance:number;lift:number;gap:number;dimension:number;guide:number;jam:boolean};
export function profile(t:number,v:View){
 const unit=78;
 const edge=361;
 const start=edge+v.gap;
 const lip=start-unit+v.pressed*unit;
 const zero=lip+unit-v.distance*unit;
 const height=989-143*v.lift;
 const point=lip+(1-v.pressed)*unit;
 const guide=v.guide;
 return <>
 {plank(edge,1057,1062,354)}
 {wall(edge-(1-v.pressed)*765,483,932)}
 <g transform={tr(zero,height)}>
 {blade(unit,126,0,17)}
 {box(0,-71,1104,11,3,lemon)}
 {box(0,45,1000,6,2,D)}
 </g>
 <g transform={tr(lip,height)}>
 {shape('M0 179 V-96 Q0 -164 81 -164 H519 L589 -124 V-71 H78 V179 Q39 196 0 179',slate)}
 {shape('M0 172 V-101 Q0 -161 84 -161 H511 L574 -124 V-84 H63 V172Z',steel)}
 {shape('M0 -89 Q0 -161 75 -161 H511 L558 -137 H62 Q13 -137 0 -89',W)}
 {box(9,-83,17,245,6,pearl)}
 {box(37,72,17,76,7,slate)}
 {many(2,i=><g transform={tr(154+i*206,-111)}>
 {box(-46,-37,172,62,29,ash)}
 {box(-43,-30,166,50,25,night)}
 {box(-36,-25,152,39,18,D)}
 {rivet(78*(1-v.distance),-3,39)}
 </g>)}
 {many(8,i=>line('M'+(59+i*48)+' -153 l13 5',ash,2,.72))}
 {v.jam&&<g transform={tr(251,-248)}>
 {line('M-24 -14 V-34 A24 26 0 0 1 24 -34 V-14',W,13)}
 {box(-46,-19,92,71,13,Y)}{dot(0,9,10,ink)}{box(-5,10,10,23,4,ink)}
 </g>}
 </g>
 {v.dimension>0&&<g opacity={v.dimension}>
 {bracket(lip,height+252,unit,ink)}
 {line('M'+(lip+unit/2)+' '+(height+252)+' v49 h105',ink,5)}
 {box(lip+130,height+256,201,90,24,night)}
 {txt(lip+230,height+318,49,'1 mm',W)}
 </g>}
 {guide>0&&<g opacity={guide}>
 {box(point-7,height-18,14,187,5,mint)}
 <path d={'M'+zero+' 571 V1396'} stroke={night} strokeWidth={12} strokeDasharray="17 12"/>
 <path d={'M'+zero+' 571 V1396'} stroke={W} strokeWidth={6} strokeDasharray="17 12"/>
 {dot(zero,551,60,night)}{txt(zero,572,60,'0',Y)}
 {arrow(point+(v.pressed>.5?152:130)+10*Math.sin(6*t),height+108,180,.88,v.pressed>.5?Y:ink)}
 </g>}
 </>
}

export function side(t:number){
 const push=e(t,30.54,31.33);
 const gap=-187*(1-e(t,26.41,27.93))+182*pulse(t,30.59,31.13,31.98);
 const clear=e(t,30.04,30.59);
 const g=e(t,28.22,28.69)-e(t,30.02,30.3)+e(t,32.34,32.9);
 const magnify=.86+.36*e(t,26.3,28.64)-.29*e(t,29.83,30.59)+.25*e(t,32.2,34.31);
 return <g transform={zoom(magnify,391,927)}>
 {profile(t,{pressed:push,distance:e(t,31.94,32.36),lift:clear,gap,dimension:0,guide:g,jam:false})}
 {g<.5&&arrow(742+(push>.5?-1:1)*42*Math.sin(4*t),523,push>.5?180:0,1.45)}
 </g>
}
export function split(t:number){
 return <>{many(2,i=>{
 const enter=e(t,38.42+i*.4,38.96+i*.4);
 return <g transform={tr(167+(i?1:-1)*1122*(1-enter),i?760:237,.55)}>
 {profile(t,{pressed:i,distance:i,lift:i,gap:0,dimension:0,guide:e(t,39.43,39.89),jam:false})}
 {box(951,487,360,142,43,night)}{txt(1131,588,76,i?'Dorong':'Tarik',W)}
 </g>})}
 <g opacity={e(t,40.17,40.6)}>
 {line("M366 995 V1027",Y,9)}{arrow(367,1483+11*Math.sin(t*6),-90,.88)}
 </g></>
}
export function jammed(t:number,end=false){
 const lock=e(t,45.45,45.8);
 const gap=end?0:173*(1-e(t,47.31,48.53));
 const w=contact(true,true);
 const z=end?1.05+.174*e(t,56.49,58.76):.8+.42*pulse(t,42.51,45.12,47.45)+.23*e(t,47.55,48.89);
 return <g transform={zoom(z,435,960)}>
 {profile(t,{pressed:1,distance:0,lift:1,gap,dimension:end?0:e(t,43.48,44.11),guide:end?1:0,jam:end||lock>.5})}
 {!end&&t>=46.03&&arrow(899-152*e(t,47.08,48.65),601,180,1.18)}
 {end&&<g opacity={e(t,56.18,56.74)}>
 {box(361,919,78*w.zero,416,2,Y,.52)}
 {bracket(361,1196,78*w.zero,ink)}
 {box(465,1158,225,87,21,night)}
 {txt(578,1219,49,'−1 mm',Y)}
 </g>}
 </g>
}
