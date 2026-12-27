import {mixTone} from "../../src/design/index.ts";
import {W,Y,sky,blue,denim,ink,slate,chrome,mint,night,pearl,steel,box,line,tr,dot,many,txt,shape,arrow} from "./art.tsx";
import {motion,ease as e,level,pulse} from "./plan.ts";
const glass=mixTone(mint,sky,.51),aqua=mixTone(sky,W,.59);
const outline="M-79 123 H79 V179 C79 230 189 213 203 329 Q211 454 204 590 Q202 650 163 650 H-163 Q-202 650 -204 590 Q-211 454 -203 329 C-189 213 -79 230 -79 179Z";
const inside="M-192 320 H192 V597 Q192 633 162 633 H-162 Q-192 633 -192 597Z";
const tube="M17 103 V330 C17 509 116 512 152 610";
export function vessel(t:number){
 const {angle:raw,volume}=motion(t);
 const angle=raw*(1-e(t,22.72,23.79)+e(t,43.09,44));
 const surface=(x:number)=>level(angle,volume,x);
 const edge='M-216 '+surface(-216)+' L216 '+surface(216);
 const ready=e(t,9.68,9.99)*.46+e(t,10.45,10.78)*.54-e(t,17.2,17.6)+e(t,22.53,23.57)-e(t,51.95,52.34)*.38;
 const mark=pulse(t,15.1,15.62,17.54)+pulse(t,18.95,19.72,22.2)+pulse(t,45.59,46.48,47.58)+pulse(t,57.37,58.39,59.4);
 return <>
 <defs><clipPath id="reservoir"><path d={inside}/></clipPath></defs>
 <g transform={tr(10,13)}>{shape(outline,night,.5)}</g>
 {shape(outline,glass,.84)}{line(outline,aqua,7)}
 {line("M-71 159 V184 C-71 233 -184 222 -192 335 V596 Q-192 639 -156 639 H156 Q192 639 192 596 V334 C184 225 71 233 71 184 V159",denim,5,.57)}
 {shape("M72 208 Q198 241 196 351 V591 Q195 634 166 637 H119 Q151 610 150 577 V335 Q149 266 72 208",denim,.23)}
 <g clipPath="url(#reservoir)">
 {shape(edge+" V670 H-216Z",denim)}
 {shape(edge+" V657 H-216Z",blue,.95)}
 {line(edge,aqua,9)}
 {many(14,i=>{
 const x=-176+i*27,room=626-surface(x);
 return room>15?<g transform={tr(x,surface(x)+room*(.45+.26*Math.sin(t*3+i*4)))}>
 {dot(0,0,2+i%4,W,.56)}{dot(-4,9,2,sky)}</g>:null
 })}
 </g>
 <g>
 {line(tube,slate,31,.9)}{line(tube,pearl,25)}
 <path d={tube} stroke={blue} fill="none" strokeWidth={16} strokeDasharray="555 555" strokeDashoffset={-531*(1-ready)}/>
 {line("M10 140 V327 C10 495 111 525 145 607",W,4,.78)}
 <g transform={tr(152,609,1,-21)}>
 {box(-18,-34,36,37,5,slate)}{many(3,i=>box(-18,-31+8*i,36,4,2,chrome))}
 <ellipse rx={17} ry={6} fill={ink}/><ellipse rx={10} ry={3} fill={sky}/></g>
 {t>19.5&&t<22.7&&many(5,i=>{
 const u=((t-19.5)*1.23+i*.2)%1;
 return <g opacity={Math.sin(Math.PI*u)}>{dot(153-31*u,624-75*u,4,W)}</g>
 })}
 </g>
 <g>
 {many(15,i=><g transform={tr(-159,330+16*i)}>
 {box(0,0,i%5?17:36,3,1,slate,.69)}
 {i%5===0&&txt(63,7,16,String(300-i*10),slate)}
 </g>)}
 {txt(-142,313,16,"ml",slate)}
 {line("M-106 245 Q-168 268 -171 341 L-172 471",W,13,.66)}
 {line("M-172 499 V556",W,12,.53)}
 {line("M-165 611 Q-158 621 -137 621 H24",aqua,5,.7)}
 {line("M173 351 V468",aqua,6,.6)}
 {many(3,i=>line("M"+(92+i*15)+" "+(292+i*10)+" l14 14",W,4,.45))}
 {box(-50,177,98,9,4,slate,.56)}{box(-54,195,108,5,2,slate,.46)}
 </g>
 {mark>0&&<g opacity={mark} transform={tr(152,607,1,-angle)}>
 <circle r={38+5*Math.sin(7*t)} stroke={Y} strokeWidth={6} fill="none"/>
 {arrow(-46,-88+8*Math.sin(6*t),61,.65,night)}
 </g>}
 </>;
}
export function paper(t:number,wet:number){
 const u=e(t,wet,wet+.44);
 return <g transform={tr(-585,-73+Math.sin(4*t)*3,1,-2)}>
 {box(-103,-156,225,332,8,night,.48)}
 {box(-113,-166,225,332,6,steel)}
 <g transform={tr(-5,-6,1,3)}>{box(-113,-165,226,330,5,pearl)}</g>
 {box(-113,-169,221,327,5,W)}
 {many(2,j=><g transform={tr(0,j?142:-153)}>
 {many(13,i=>dot(i*15-94,0,3,steel,.54))}
 </g>)}
 {many(2,j=><g transform={tr(j?93:-99,0)}>
 {many(19,i=>dot(0,i*15-140,3,steel,.49))}
 </g>)}
 {many(7,i=>line("M-85 "+(i*40-119)+" l47 -11 l62 6 l44 -8",chrome,2,.36))}
 {shape("M-113 112 L-62 158 H-113Z",chrome)}
 {shape("M-113 112 L-63 108 L-62 158Z",pearl)}
 {u>0&&<g transform={tr(1,4,u)}>
 {many(42,i=>{
 const r=24+(i*19)%57;
 return dot(Math.sin(i*6.91)*r*.91,Math.cos(i*6.91)*r*1.45,3+(i*7)%22,sky,.57)
 })}
 <ellipse rx={61} ry={76} fill={blue} opacity={.58}/>
 {many(6,i=>dot(46*Math.sin(i*4),57*Math.cos(i*4),3+i%4,W,.71))}
 </g>}
 </g>
}
export function jet(t:number,start:number,duration:number,wet:boolean){
 const u=(t-start)/duration;
 if(u<0||u>1)return null;
 return <g transform={tr(-328,-76)} opacity={Math.sin(Math.PI*u)}>
 {wet?many(57,i=>{
 const p=(u*1.65+i*.391)%1;
 return <g transform={tr(-p*220,(i*41%139-69)*p,1,(69-i*41%139)*.21)}>
 {box(-8,-2,6+i%15,3+i%5,3,i%3?aqua:W)}
 </g>
 }):many(3,i=>line("M"+(-4-u*57)+" "+((i-1)*14)+" q-48 "+((i-1)*15)+" -92 "+((i-1)*18),pearl,4,.7))}
 </g>
}
