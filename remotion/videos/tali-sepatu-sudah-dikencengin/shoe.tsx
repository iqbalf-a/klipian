import {mixTone} from "../../src/design/index.ts";
import {K,W,Y,D,night,ink,slate,pearl,ash,steel,chrome,sky,blue,denim,mint,pine,box,dot,line,shape,tr,txt,many} from "./art.tsx";
import {ease as e,pulse} from "./plan.ts";
const face=mixTone(denim,ink,.49),deep=mixTone(denim,night,.71),mesh=mixTone(blue,slate,.55);
export const floor=mixTone(pine,night,.32);
export function track(t:number){
 return <>
 {box(0,0,1080,1920,0,floor)}
 <g transform={tr(540+8*Math.sin(t*2),900+7*Math.cos(t*1.3),1,24)}>
 {many(3,i=><g transform={tr(-650+i*650,0)}>
 {box(-292,-1550,602,3120,0,pine,.45)}
 {many(7,j=>box(-290+j*80,-1550,4,3040,1,mint,.05))}
 {box(-325,-1550,21,3140,0,mint,.24)}
 {many(3,j=>line("M-360 "+(-460+i*417+j*49)+" h94",mint,11,.26))}
 </g>)}
 </g>
 {many(5,i=>line("M"+(884+37*i)+" 1519 l-32 57",W,11,.11))}
 </>;
}
function seam(d:string,width=3,color=steel){
 return <path {...{d}} stroke={color} fill="none" strokeWidth={width} strokeDasharray="7 7" opacity={.77}/>;
}
function eyelet(x:number,y:number){
 return <g transform={tr(x,y)}>
 {dot(2,4,26,ink)}{dot(0,0,24,ash)}{dot(0,-2,22,pearl)}
 {dot(0,0,19,slate)}{dot(0,0,16,K)}{line("M-19 -8 Q-14 -20 0 -21",W,3)}
 </g>
}
export function sneaker(){
 const sole="M0 -570 C182 -570 242 -441 226 -237 L193 236 Q178 377 0 380 Q-178 377 -193 236 L-226 -237 C-242 -441 -182 -570 0 -570Z";
 return <>
 <g transform={tr(8,21)}>{shape(sole,night,.53)}</g>
 {line(sole,night,11)}{shape(sole,steel)}
 <g transform={tr(0,-5,.985)}>{shape(sole,W)}</g>
 <g transform={tr(0,-4,.935)}>{shape(sole,deep)}{line(sole,ink,5)}</g>
 {shape("M-182 -267 C-217 -618 217 -618 182 -267 Q0 -301 -182 -267",mesh)}
 {many(12,j=>{
 const w=87+Math.min(j,6)*11;
 return <path d={'M'+(-w)+' '+(-476+j*13)+' q'+w+' -17 '+2*w+' 0'} stroke={ink} opacity={.61} strokeDasharray="5 8" strokeWidth={6} fill="none"/>
 })}
 {line("M-190 -349 C-163 -565 163 -565 190 -349",face,29)}
 {seam("M-189 -364 C-158 -563 158 -563 189 -364")}
 {seam("M-181 -345 C-151 -546 151 -546 181 -345")}
 {shape("M-164 -285 Q0 -372 164 -285 L133 229 Q0 410 -133 229Z",night)}
 {line("M-132 85 C-200 395 200 395 132 85",face,49)}
 {line("M-117 104 C-169 355 169 355 117 104",slate,17)}
 {shape("M-111 -316 Q0 -340 111 -316 L140 139 Q124 188 0 181 Q-124 188 -140 139Z",face)}
 {seam("M-103 -297 L-120 136 Q0 206 120 136 L103 -297")}
 {many(9,i=>line("M-83 "+(35+i*13)+" h166",sky,3,.19))}
 {box(-71,80,142,59,9,night)}{box(-65,86,130,47,6,Y)}
 {txt(0,119,29,"INTIP",ink)}
 {many(2,i=><g transform={'scale('+(i?1:-1)+' 1)'}>
 {shape("M193 -412 Q221 -311 189 -54 L166 183 L124 217 L145 -154Z",mesh)}
 {shape("M129 -289 L177 -396 L199 -289 L175 46 L145 91 L93 38 L95 -221Z",deep)}
 {shape("M125 -331 L173 -359 L177 -278 L159 13 L133 47 L90 17 L93 -232Z",denim)}
 {seam("M118 -298 L164 -336 L148 11 L133 32 L102 13 L103 -217")}
 {many(4,j=>shape("M181 "+(-251+48*j)+" l23 -24 l-3 27 l-22 22Z",j===2?Y:chrome))}
 {many(14,j=>line("M"+(225-j*2.45)+" "+(-289+31*j)+" l-7 2",ash,4,.76))}
 {line("M171 91 L166 148",Y,8)}
 {many(5,j=>eyelet(134-j*3,-42-j*64))}
 </g>)}
 {many(4,j=>many(2,i=>{
 const y=-298+j*64,x=122+j*3,d="M"+(i?x:-x)+" "+y+" l"+(i?-1:1)*(2*x+3)+" 64";
 return <>{line(d,night,29)}{line(d,i?steel:pearl,22)}{seam(d,4,i?ash:chrome)}</>
 }))}
 {line("M-122 -298 H122",chrome,21)}{seam("M-119 -298 H119",4,W)}
 </>
}
export function stride(t:number){
 const k=pulse(t,28.46,29.32,30.13)+pulse(t,30.29,31.05,31.86);
 const hit=pulse(t,29.07,29.32,29.59)+pulse(t,30.8,31.05,31.34);
 const swing=e(t,31.93,33.86);
 return <>
 {box(0,1165,1080,18,8,steel)}{many(9,i=>box(i*146-145*e(t,28,34),1203,90,13,4,mint,.55))}
 <ellipse cx={532} cy={1159} rx={270+141*k} ry={25} fill={K} opacity={.14+.39*k}/>
 <g transform={tr(591-117*swing,1012+14*hit-214*(1-k)-32*swing,1,-10*(1-k)+23*swing)}>
 <g transform={'scale(1 '+(1-.09*hit)+')'}>
 {shape("M-425 31 Q-439 -40 -317 -70 Q-200 -95 -58 -232 L39 -266 Q199 -143 303 -225 Q371 -252 386 79 Q-138 133 -425 31",face)}
 {shape("M-407 -9 Q-345 -63 -224 -76 L-120 44 H-409Z",mesh)}
 {many(6,i=>seam('M-344 '+(-27+11*i)+' l103 -23',4,deep))}
 {shape("M197 -177 Q297 -198 331 -206 Q381 -162 378 47 H107Z",deep)}
 {line("M30 -250 Q200 -135 305 -216",ink,25)}
 {line("M31 -254 Q200 -145 304 -219",steel,10)}
 {seam("M55 -209 Q208 -93 330 -184")}
 {many(4,i=>shape("M"+(8+42*i)+" -128 l29 9 l-88 144 h-37Z",i===1?Y:blue))}
 {many(5,i=><g transform={tr(-235+47*i,-48-33*i,.74)}>
 {eyelet(0,0)}{line("M0 0 l-31 -54",W,19)}</g>)}
 {shape("M-436 -5 Q-242 80 44 42 L389 4 L401 133 Q240 157 81 131 Q-331 196 -436 56Z",night)}
 {shape("M-437 -17 Q-242 68 44 30 L389 -6 L394 112 Q181 138 83 110 Q-284 179 -437 44Z",W)}
 {many(18,i=>line('M'+(-333+i*40)+' '+(78+21*Math.cos((i-7)*.22))+' l14 -24',steel,8))}
 {box(193,40,166,45,18,slate)}{box(202,47,148,25,11,blue)}
 {many(9,i=>box(-299+81*i,129-12*Math.cos((i+1)*.8),47,13,4,ink))}
 {txt(298,-76,39,"INTIP",W)}
 <g transform={tr(-51,-240,1,-14+14*Math.sin(t*9)+39*swing)}>
 {line("M0 0 C-272 -199 -264 -5 -5 0 C126 -234 226 -68 3 0",night,36)}
 {line("M0 0 C-272 -199 -264 -5 -5 0",W,24)}
 {line("M-2 2 C126 -234 226 -68 3 0",Y,24)}
 {line("M0 0 Q26 -40 156 "+(115-172*swing+36*Math.sin(t*8)),Y,22)}
 {line("M0 0 Q-55 -35 -176 "+(86+45*Math.sin(t*11)),W,21)}
 {dot(0,0,28,D)}{box(-24,-24,46,51,14,Y)}
 </g>
 </g></g>
 {hit>0&&many(5,i=><g transform={tr(300+i*113,1163,hit,-22+i*11)}>
 {shape("M-13 10 H13 L0 103Z",Y)}
 </g>)}
 </>
}
