import {mixTone} from "../../src/design/index.ts";
import {ink,W,D,Y,lemon,slate,chrome,sky,steel,pearl,blue,denim,night,ash,box,dot,tr,txt,line,many,shape} from "./art.tsx";
export const frost=mixTone(sky,W,.67),aqua=mixTone(sky,chrome,.54),smoke=mixTone(denim,night,.57);
const gold=mixTone(D,night,.31),cobalt=mixTone(blue,denim,.34);
export function ring(x:number,y:number,r:number,color:string,width:number,opacity=1){
 return <circle cx={x} cy={y} r={r} stroke={color} strokeWidth={width} fill="none" opacity={opacity}/>
}
export function fastener(x:number,y:number,size=1){
 return <g transform={tr(x,y,size,-27)}>
 {dot(1,3,32,night)}{dot(0,0,30,steel)}{dot(0,-2,26,pearl)}{dot(0,1,22,chrome)}
 {line("M-22 -11 Q-14 -28 8 -24",W,4)}
 {box(-18,-4,36,10,3,slate)}{box(-4,-16,9,34,2,slate)}
 {box(-17,-4,34,5,2,ink)}{box(-3,-15,5,29,2,ink)}
 </g>
}
export function hook(cool=false,front=false){
 const hi=cool?frost:lemon,body=cool?sky:Y,edge=cool?cobalt:D,low=cool?denim:gold;
 const path="M0 0 V190 C0 316 183 320 183 191 V152";
 return <g>
 <g transform={tr(9,11)}>{line(path,night,90,.45)}</g>
 {line(path,night,84)}{line(path,low,77)}{line("M-3 -2 V185 C-3 306 179 308 179 184 V149",edge,73)}
 {line("M-9 -6 V181 C-9 295 174 298 174 181 V148",body,60)}
 {line("M-26 35 V176 Q-26 242 31 267",hi,12)}
 {line("M121 265 Q160 239 160 183 V157",hi,10)}
 {line("M23 38 V184 Q22 225 59 238",low,4,.51)}
 {many(4,i=>line("M-21 "+(115+11*i)+" h34",edge,4))}
 {dot(182,150,41,ink)}{dot(182,148,38,low)}{dot(178,143,34,body)}
 {line("M155 142 Q159 120 183 121",hi,9)}
 {line("M167 168 Q192 177 204 149",edge,5)}
 {dot(0,0,84,night)}{dot(-2,-4,79,low)}{dot(-6,-9,73,body)}
 {ring(-6,-9,61,edge,6)}{line("M-67 -29 Q-54 -80 3 -74",hi,8)}
 {many(12,i=><g transform={tr(-6,-9,1,30*i)}>{box(-3,-68,6,9,2,low,.54)}</g>)}
 {front?<g>{dot(-5,-8,53,night)}{ring(-5,-8,46,slate,3)}{txt(-5,1,26,"INTIP",W)}{box(-25,13,40,4,2,Y)}</g>:fastener(-6,-9,1.35)}
 </g>
}
export function tab(){
 return <g>
 {shape("M-39 16 L-42 -61 Q-39 -98 0 -99 Q40 -97 42 -61 L39 16Z",smoke)}
 {shape("M-35 12 L-37 -62 Q-35 -93 0 -94 Q36 -92 37 -61 L32 12Z",chrome)}
 {shape("M-32 7 L-33 -62 Q-27 -90 0 -90 Q27 -88 30 -63 L26 7Z",frost)}
 {line("M-25 -60 Q-22 -82 1 -82",W,6)}
 {many(4,i=><g transform={tr(-23,-62+14*i)}>
 {box(0,0,45,8,4,ash)}{box(0,-2,45,5,2,W)}
 </g>)}
 </g>
}
export function frontCup(t:number,stretch:number){
 const dx=63*stretch+4*Math.sin(4*t);
 return <>
 <g transform={tr(23,28)}>{dot(0,0,298,night,.41)}{line("M0 50 V260 Q0 412 181 315",night,90,.34)}</g>
 <g transform={tr(0,0,1,52)}>{tabAtRim()}</g>
 {dot(0,0,300,night,.78)}{dot(0,0,292,aqua,.81)}
 {ring(0,0,290,W,7)}{ring(0,0,276,chrome,14)}{ring(0,0,264,smoke,5)}
 {dot(0,0,253,blue,.46)}{ring(0,0,250,frost,7)}
 {shape("M-243 49 Q-166 193 -36 192 Q158 196 245 -47 Q257 112 141 202 Q47 275 -76 232 Q-216 202 -243 49",smoke,.53)}
 {many(36,i=><g transform={tr(0,0,1,10*i)}>
 {box(-2,-281,4,i%3?9:14,2,W,.69)}</g>)}
 {ring(dx*.31,0,203,chrome,5)}{ring(dx*.31,3,195,smoke,5,.58)}
 {line("M-265 -69 A273 273 0 0 1 -51 -269",W,12)}
 {line("M-270 -14 L-272 20",W,11)}
 {line("M-207 -71 A220 220 0 0 1 -97 -194",frost,22,.84)}
 {line("M62 267 A274 274 0 0 0 268 52",frost,10)}
 {line("M78 -223 Q102 -220 125 -201",W,10,.72)}
 {line("M-6 0 H"+(dx+35),smoke,248)}{dot(dx+16,0,118,steel)}
 {ring(dx+16,0,100,pearl,15)}
 {many(12,i=><g transform={tr(dx+16,0,1,30*i)}>
 {box(-4,-115,8,17,2,ash,.7)}</g>)}
 <g transform={tr(dx+9,24,1.19,-5+3*Math.sin(t*5))}>{hook(false,true)}</g>
 </>;
}
function tabAtRim(){
 return <g transform={tr(0,-281,1.15)}>{tab()}</g>
}
export function neck(depth:number,extension:number,cool:boolean){
 const x=depth+extension;
 return <>
 {box(depth-1,-66,extension+88,132,28,smoke)}
 {box(depth+4,-59,extension+84,117,21,chrome)}
 {box(depth+2,14,extension+82,37,12,ash)}
 {box(depth+4,-47,extension+72,14,6,W)}
 {many(3,i=><g transform={tr(depth+9+i*(11+extension/4),0)}>
 {box(0,-61,6,122,3,slate,.65)}{box(-4,-53,4,67,2,pearl)}
 </g>)}
 <g transform={tr(x+52,0)}>
 {box(-10,-92,71,186,18,night)}{box(-5,-87,56,175,14,steel)}
 {box(-5,-81,46,21,7,pearl)}{box(-5,42,52,37,8,ash)}
 {many(9,i=>box(2,-61+15*i,35,5,2,slate,.72))}
 {box(42,-97,32,195,9,night)}{box(47,-94,17,185,7,slate)}
 {box(50,-87,8,95,3,chrome)}
 </g>
 <g transform={tr(x+149,0,.88)}>{hook(cool)}</g>
 </>
}
