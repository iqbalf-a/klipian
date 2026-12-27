import {W,Y,night,ink,steel,slate,pearl,chrome,pine,mint,tr,box,shape,line,dot,txt,many,
 cream,teal,aqua,dark,gold,glass,honey,bronze,ring,lemon,arrow,glow} from "./art.tsx";
import {ease as e,pump,pulse,rad} from "./plan.ts";
import {grip,bottle,assembly} from "./bottle.tsx";

function pip(y:number,t:number,start:number,show:number){
 const z=e(t,start,start+.24)+.27*pulse(t,start+.09,start+.23,start+.42);
 return z>0&&<g transform={tr(0,y,z)}>
 {ring(0,0,23+13*show,W,4,show)}
 {dot(0,0,21,night)}{dot(0,0,16,Y)}{dot(-4,-5,5,lemon)}
 </g>
}
export function overhead(t:number){
 const {head,collar}=pump(t);
 const mark1=pulse(t,14.62,15.3,16.12)+pulse(t,47.72,48.19,48.86);
 const mark2=pulse(t,16.6,17.55,18.84)+pulse(t,23.24,23.96,25.68)+pulse(t,46.34,47.07,47.69);
 const held=e(t,41.3,41.98);
 return <>
 {box(-321,-330,660,667,225,night,.5)}
 {box(-333,-346,666,669,218,night)}{box(-325,-338,650,653,213,bronze)}
 {box(-314,-328,628,632,207,glass)}{box(-302,-318,601,595,198,honey)}
 {line("M-285 -134 Q-274 -294 -125 -297",cream,15)}
 {line("M-282 -80 V36",cream,9)}
 {line("M245 223 Q198 275 106 276",gold,16)}
 {ring(0,0,265,bronze,11)}{ring(0,0,251,lemon,7)}
 {dot(0,0,241,night)}{dot(0,0,233,pine)}
 <g transform={tr(0,0,1,collar)}>
 {many(64,i=><g transform={tr(0,0,1,i*360/64)}>
 {box(-7,-234,14,32,4,dark)}{box(-4,-233,7,29,3,mint,.72)}
 </g>)}
 {ring(0,0,201,teal,7)}{ring(0,0,197,mint,3)}
 {ring(0,0,153,night,10)}{ring(0,0,160,teal,4)}
 {pip(178,t,16.77,mark2)}
 </g>
 <g transform={tr(0,0,1,head)}>
 {box(6,-43,343,114,38,night,.36)}
 {box(0,-54,350,108,32,night)}{box(0,-48,343,96,28,steel)}
 {box(0,-45,337,80,27,cream)}
 {box(170,-33,125,8,4,W)}
 {box(312,-32,9,64,4,chrome)}
 {dot(0,0,150,ink)}{dot(0,0,143,steel)}{dot(-3,-6,137,cream)}
 {ring(0,0,128,chrome,4)}
 {line("M-92 -78 Q-56 -125 15 -120",W,8)}
 {line("M73 -49 A87 87 0 0 0 -63 -61",teal,9)}
 {shape("M-87 -39 L-72 -88 L-43 -60Z",teal)}
 {txt(0,24,49,"INTIP",dark)}
 {many(3,i=>box(-42,38+9*i,84,4,2,chrome))}
 {pip(100,t,15.02,mark1)}
 </g>
 {t>18.5&&t<26.5&&<g transform={tr(0,0,1,head)} opacity={e(t,18.5,19.19)-e(t,25.7,26.5)}>
 {line("M0 122 V156",Y,6)}
 {line("M-28 99 h-17 v80 h17",W,4)}
 </g>}
 {held>0&&grip(238,84,.85,held)}
 {t>42.86&&t<45.72&&<g opacity={pulse(t,42.86,44.12,45.72)}>
 {line("M-134 -241 A274 274 0 0 0 -267 -48",Y,13)}
 {arrow(-270,-50,97,.68)}
 </g>}
 {t>46.2&&t<47.64&&<g opacity={pulse(t,46.2,46.79,47.64)}>{arrow(0,263,270,.68)}</g>}
 </>
}
// Section model. The stem slides inside a fixed cylinder. The spring bears on
// its piston, so the spring's lower seat never moves with the dispenser.
function coil(top:number,base:number){
 const step=(base-top)/6;
 return <>
 {many(6,i=><g transform={tr(0,top+i*step)}>
 {line("M52 0 L-52 "+step*.52,ink,16)}
 {line("M52 0 L-52 "+step*.52,slate,11)}
 </g>)}
 {box(-18,top,36,base-top,4,teal)}
 {box(-11,top,8,base-top,3,aqua,.64)}
 {many(6,i=><g transform={tr(0,top+i*step)}>
 {line("M-52 "+step*.52+" L52 "+step,ink,17)}
 {line("M-52 "+step*.52+" L52 "+step,steel,12)}
 {line("M-38 "+(step*.59-2)+" L28 "+(step*.89-2),W,5)}
 </g>)}
 </>
}
function thread(x:number,y:number,flip:number,lit:number){
 return <g transform={'translate('+x+' '+y+') scale('+flip+' 1)'}>
 {shape("M-2 -11 L19 -11 L27 -2 L27 5 L19 10 H-2Z",night)}
 {shape("M-3 -7 H17 L22 -1 V4 L17 6 H-3Z",flip===1?steel:teal)}
 {box(-1,-6,17,4,1,W,.75)}
 <g opacity={lit}>{shape("M-3 -7 H17 L22 -1 V4 L17 6 H-3Z",Y)}</g>
 </g>
}
export function cutaway(t:number){
 const {lift,head,release:turn}=pump(t);
 const bottom=317,top=149-lift;
 const lit=pulse(t,32.62,33.52,34.79),outer=pulse(t,34.9,35.87,37.11);
 // A pair of interrupted helical ridges slides past two fixed lugs.
 const release=e(t,49.42,50.37);
 const phase=t<41.1?Math.sin(rad(head))*9:0;
 const threadY=24-3*release-(lift-24*turn);
 const helix=(y:number)=>"M-52 "+(y+phase)+" Q0 "+(y+phase+3)+" 52 "+(y+phase-19);
 return <>
 {bottle(true)}{assembly(t)}
 {box(-132,173,264,277,44,bronze)}
 {box(-123,180,246,258,40,honey)}
 {box(-26,335,52,126,9,night)}{box(-18,335,36,126,7,chrome)}
 {box(-84,40,168,318,31,ink)}
 {box(-75,59,150,285,24,teal)}
 {box(-63,73,126,252,16,dark)}
 {box(-61,314,122,20,6,steel)}{box(-46,315,92,7,3,W)}
 {coil(top,bottom)}
 <g transform={tr(0,-lift)}>
 {box(-44,-94,88,232,9,ink)}{box(-38,-90,76,222,6,pearl)}
 {box(-22,-92,44,220,5,slate)}{box(-13,-95,26,230,5,night)}
 {box(-68,103,136,48,9,night)}{box(-63,109,126,35,5,steel)}
 {box(-57,114,114,10,3,pearl)}{box(-68,129,136,9,3,ink)}
 </g>
 {many(2,i=><g transform={'scale('+(i?1:-1)+' 1)'}>
 {box(76,-25,45,112,6,night)}{box(83,-20,31,103,5,teal)}
 {box(91,-18,7,96,3,mint)}
 {many(4,j=>box(102,-9+j*23,9,9,2,dark))}
 {thread(80,0,-1,outer)}
 <g transform={tr(0,threadY-24)}>
 {box(35,-66,11,102,4,steel)}
 <g transform={"translate(41 24) scale("+(1-release*.66)+" 1) translate(-41 -24)"}>{thread(41,24,1,lit)}</g>
 </g>
 {line("M123 168 V150 L89 135 V89",cream,6)}
 {many(2,j=>box(107,117+j*14,15,6,2,bronze))}
 </g>)}
 <g transform={tr(0,threadY-24)}>
 {many(3,i=><g>
 {line(helix(28-26*i),night,19)}
 {line(helix(27-26*i),i===0&&lit>.25?Y:steel,12)}
 {line(helix(24-26*i),W,4)}
 </g>)}
 </g>
 {t>29&&t<32.28&&many(2,i=><g opacity={pulse(t,29,30.14,32.28)}>
 {arrow(i?108:-108,238-93*e(t,29.67,31.52),-90,.77)}
 </g>)}
 {t>=32.42&&t<37.14&&<g opacity={lit+outer}>
 {arrow(104+7*Math.sin(t*7),25-23*outer,180,.49)}
 </g>}
 {t>=37.2&&t<41.1&&many(2,i=><g opacity={pulse(t,37.2,38.46,40.89)}>
 {dot((i?104:57)+10*Math.sin(rad(head)),i?52:-46,10,Y)}
 {arrow(136,i?55:-50,180,.37)}
 </g>)}
 {t>50.15&&glow(72,-13,pulse(t,50.19,50.43,50.83)*.75)}
 {t>50.52&&t<53.24&&many(2,i=><g opacity={pulse(t,50.52,51.26,53.24)}>
 {arrow(i?167:-167,84-142*e(t,50.6,52.88),-90,.83)}
 </g>)}
 </>
}
