import {SKIN_A,SKIN_B,mixTone} from "../../src/design/index.ts";
import {W,chrome,night,ink,pearl,steel,slate,pine,mint,shade,tr,box,shape,line,dot,txt,many,
 cream,teal,aqua,dark,gold,glass,honey,amber,bronze,ring,lemon} from "./art.tsx";
import {rad,pump} from "./plan.ts";

export function tiles(t:number,above=false){
 const w=above?403:267;
 return <>
 {box(0,0,1080,1920,0,dark)}
 <g transform={tr(above?-64:-112+10*Math.cos(t*1.3),-178)}>
 {many(above?24:30,i=>{
 const n=above?4:6;
 return <g transform={tr(i%n*w,Math.floor(i/n)*460)}>
 {box(0,0,w-7,453,18,shade)}
 {box(3,4,w-15,440,16,i%3===1?teal:pine,.59)}
 {line("M12 425 V24 Q12 11 24 11 H"+(w-29),mint,5,.15)}
 {line("M23 438 h"+(w-60)+" q15 0 15 -15 v-384",night,6,.28)}
 </g>
 })}
 </g>
 {shape("M-60 782 L918 0 H1080 L0 913Z",aqua,.07)}
 {shape("M0 973 L1080 58 V148 L0 1038Z",aqua,.045)}
 {!above&&many(5,i=><g transform={tr(1135+8*Math.cos(t*1.5+i),1182+i*82,1,-44-i*16)}>
 {shape("M0 0 C-102 -103 -50 -226 -2 -311 C66 -202 66 -93 0 0",dark)}
 {shape("M0 0 Q-25 -146 -2 -311 C66 -202 66 -93 0 0",mint,.18)}
 {line("M0 9 Q-15 -131 -5 -235",mint,4,.19)}
 </g>)}
 </>
}
export function shelf(){
 return <>
 {box(-950,697,1900,244,6,pearl)}
 {box(-950,768,1900,56,1,steel)}
 {box(-950,825,1900,1656,0,shade)}
 {box(-950,825,1900,53,0,dark,.52)}
 {many(49,i=>dot((i*137)%1450-725,701+i*37%59,1+i%4,slate,.21))}
 <ellipse cx={17} cy={714} rx={303} ry={27} fill={ink} opacity={.29}/>
 <ellipse cy={711} rx={235} ry={17} fill={ink} opacity={.56}/>
 </>
}
export function bottle(open=false){
 const outline="M-108 62 H108 V135 C108 177 263 149 263 283 V637 Q263 712 184 712 H-184 Q-263 712 -263 637 V283 C-263 149 -108 177 -108 135Z";
 return <>
 {line(outline,night,13)}{shape(outline,bronze)}
 {shape("M-99 108 H95 V143 C95 182 246 161 246 289 V635 Q246 691 183 691 H-182 Q-247 691 -247 635 V288 C-247 164 -99 183 -99 143Z",glass)}
 {shape("M-243 279 Q-249 195 -99 156 H105 Q235 190 244 279 Q147 238 54 251 Q-115 224 -243 279",honey)}
 {shape("M152 183 Q245 202 247 303 V622 Q247 686 183 690 H106 Q192 680 203 604 V272 Q202 215 152 183",gold,.68)}
 {box(-230,286,27,331,14,lemon,.87)}{box(-221,310,8,192,4,W,.86)}
 {box(206,276,13,332,6,honey,.62)}
 {line("M-227 251 Q-221 211 -137 193",cream,17)}
 {line("M-205 658 Q-197 677 -125 675",lemon,11)}
 {box(-98,122,196,19,8,bronze)}{box(-105,134,210,13,6,honey)}
 {many(14,i=>box(-183+i*27,687,15,10,4,gold,.76))}
 {open?<>{box(-184,256,368,381,65,amber)}{box(-167,272,334,346,54,honey)}{box(-24,319,48,283,7,bronze)}{box(-18,324,36,271,5,cream)}{box(-11,326,8,264,4,W)}</>:<>
 {box(-186,272,372,371,75,gold)}
 {box(-186,263,372,368,75,cream)}
 {box(-169,280,338,334,63,cream)}
 <rect x={-170} y={279} width={340} height={336} rx={60} fill="none" stroke={amber} strokeWidth={4}/>
 <g transform={tr(0,369)}>
 {ring(0,0,60,amber,4)}{dot(0,0,52,pine)}
 {shape("M-18 32 Q-36 -16 26 -35 Q39 21 -18 32",mint)}
 {line("M-22 38 Q-9 10 13 -15",cream,5)}
 {line("M-1 7 L18 4 M-9 17 L-12 0",cream,3)}
 </g>
 {txt(0,502,76,"INTIP",dark)}{box(-94,520,188,5,2,amber)}
 {txt(0,575,37,"SAMPO",teal)}
 {many(2,i=>dot(i?122:-122,563,5,amber))}</>}
 </>
}
export function collar(angle:number){
 return <>
 {box(-150,-32,300,153,22,night)}
 {box(-144,-25,288,136,18,teal)}
 {box(-140,-11,280,106,10,pine)}
 {box(73,-12,66,111,9,dark)}
 {box(-134,-8,34,100,6,mint,.2)}
 {many(64,i=>{
 const a=rad(i*360/64+angle),c=Math.cos(a);
 if(c<=0)return null;
 const x=138*Math.sin(a);
 return <g transform={tr(x,0)}>
 {box(-5*c,-9,8*c,103,3,dark)}
 {box(-2*c,-7,4*c,98,2,aqua,.44)}
 </g>
 })}
 {box(-137,-22,274,8,4,mint,.69)}
 {box(-140,95,280,8,3,night)}
 {box(-135,104,270,5,2,aqua,.54)}
 </>
}
// The outlet moves around the axle. Its end face appears only on the near half of the turn.
function nozzle(angle:number){
 const a=rad(angle),x=Math.cos(a)*287,y=26*Math.sin(a);
 const mouth=<g transform={tr(x,y*.37)}>
 {box(-37,-117,74,74,12,night)}
 {box(-32,-112,64,64,10,steel)}
 {box(-32,-107,64,45,8,cream)}
 {box(-27,-60,54,12,5,dark)}
 {box(-19,-59,38,5,2,teal)}
 </g>;
 const spout=<g transform={'scale('+Math.cos(a)+' 1)'}>
 {shape("M0 -158 Q193 -165 305 -126 Q324 -119 322 -96 L315 -60 H254 Q248 -98 0 -64Z",night)}
 {shape("M0 -151 Q177 -158 301 -121 Q320 -116 315 -96 L310 -67 H263 Q251 -105 0 -70Z",steel)}
 {shape("M0 -151 Q177 -158 301 -121 Q312 -118 315 -103 Q138 -131 0 -107Z",cream)}
 {line("M89 -141 Q190 -145 262 -123",W,7)}
 </g>;
 const arm=<g transform={tr(0,y*.63)}>{spout}{mouth}</g>;
 return <>
 {Math.sin(a)<0&&arm}
 {box(-103,-167,206,144,26,night)}
 {box(-96,-160,192,129,21,steel)}
 {box(-96,-154,169,115,18,cream)}
 {box(-82,-136,17,79,7,W)}
 {box(-91,-49,182,10,4,slate)}
 {box(-69,-160,138,6,3,W)}{line("M-60 -63 H35",chrome,4)}
 {Math.sin(a)>=0&&arm}
 {Math.sin(a)>=0&&<g transform={tr(0,y*.63)}>
 {box(-28,-147,56,67,10,cream)}
 {Math.abs(x)<71&&mouth}
 </g>}
 </>
}
export function assembly(t:number){
 const {lift,head,collar:angle}=pump(t);
 return <>
 {box(-43,-149,86,211,6,night)}{box(-37,-149,74,211,5,steel)}
 {box(-28,-149,28,211,6,W)}
 {collar(angle)}
 <g transform={tr(0,-lift)}>{nozzle(head)}</g>
 </>
}
// Fingers extend off the sides of the shot. The nail and pad move together.
export function grip(x:number,y:number,z:number,amount:number){
 return amount>0&&many(2,i=><g transform={'translate(0 '+(y+13*i)+') scale('+(i?-1:1)+' 1)'}>
 <g transform={tr(x+670*(1-amount),0,z)}>
 {shape("M0 4 Q-4 -63 85 -64 L924 -69 V72 L79 72 Q-1 71 0 4",SKIN_B)}
 {shape("M3 -5 Q10 -59 82 -59 L925 -64 V54 H81 Q7 53 3 -5",SKIN_A)}
 {box(21,-47,104,87,28,SKIN_B)}{box(23,-44,98,79,25,mixTone(W,SKIN_A,.49))}
 {line("M36 16 Q23 -31 55 -32",W,6,.81)}
 {line("M175 -39 Q161 3 176 35 M187 -33 Q176 4 188 30",SKIN_B,5)}
 </g></g>)
}
