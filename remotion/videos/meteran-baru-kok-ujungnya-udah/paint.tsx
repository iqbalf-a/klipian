import React from "react";
import {BLACK,WHITE,YELLOW,YELLOW_D,NAVY,ISO,mixTone,FONT_BOLD} from "../../src/design/index.ts";
export const W=WHITE,K=BLACK,Y=YELLOW,D=YELLOW_D,lemon=ISO.sun[0],night=mixTone(NAVY,K,.56);
export const [pearl,steel,ash]=ISO.metal,[sand,honey,tan]=ISO.brass,[sky,blue,denim]=ISO.water;
export const ink=mixTone(K,NAVY,.36),slate=mixTone(steel,NAVY,.77),chrome=mixTone(steel,sky,.42),
 pine=mixTone(NAVY,ISO.leaf[2],.39),shade=mixTone(pine,K,.33),mint=mixTone(ISO.leaf[0],sky,.27),
 oak=mixTone(honey,ISO.sand[0],.44),wood=mixTone(ISO.sand[2],tan,.6),umber=mixTone(wood,K,.44);
export const tr=(x:number,y:number,z=1,r=0)=>'translate('+x+' '+y+') rotate('+r+') scale('+z+')';
export const zoom=(z:number,x=540,y=978)=>tr(x,y,z)+' translate('+-x+' '+-y+')';
export const many=(n:number,f:(i:number)=>React.ReactNode)=>Array.from({length:n},(_,i)=><React.Fragment key={i}>{f(i)}</React.Fragment>);
export const box=(x:number,y:number,w:number,h:number,r:number,fill:string,opacity=1)=><rect {...{x,y,width:w,height:h,rx:r,fill,opacity}}/>;
export const dot=(cx:number,cy:number,r:number,fill:string,opacity=1)=><circle {...{cx,cy,r,fill,opacity}}/>;
export const shape=(d:string,fill:string,opacity=1)=><path {...{d,fill,opacity}}/>;
export const line=(d:string,stroke:string,strokeWidth:number,opacity=1)=><path {...{d,stroke,strokeWidth,opacity}} strokeLinecap="round" strokeLinejoin="round" fill="none"/>;
export const txt=(x:number,y:number,fontSize:number,label:string,fill=W)=><text {...{x,y,fontSize,fill}} fontFamily={FONT_BOLD} fontWeight={800} textAnchor="middle">{label}</text>;
export const glow=(x:number,y:number,z:number)=><g transform={tr(x,y,z)}>{shape('M0 -42 Q5 -5 35 0 Q5 5 0 42 Q-5 5 -35 0 Q-5 -5 0 -42',W)}</g>;
export const arrow=(x:number,y:number,r:number,z=1,fill=Y)=><g transform={tr(x,y,z,r)}>{shape('M-74 -13 H0 V-39 L53 0 L0 39 V13 H-74Z',fill)}</g>;
export function rivet(x:number,y:number,r:number,screw=false) {
 return <g transform={tr(x,y,r/32,-28)}>
 {dot(-3,5,35,night,.44)}{dot(0,0,32,slate)}{dot(0,-3,29,steel)}{dot(0,-6,24,pearl)}
 {line("M-19 -12 Q-14 -27 5 -25",W,4)}
 {screw?<>{box(-16,-10,32,9,2,ink)}{box(-4,-21,9,31,2,ink)}</>:<>{dot(0,-4,12,ash)}{dot(1,-2,8,slate)}</>}
 </g>
}
export function bench(t:number) {
 return <>{box(0,0,1080,1920,0,shade)}
 <g transform={tr(510+8*Math.sin(t*1.6),900+5*Math.cos(t),1,-14)}>
 {many(9,i=><g transform={tr(-1190,-1360+i*306)}>
 {box(0,0,2380,300,1,pine)}{box(0,0,2380,5,1,mint,.12)}
 {many(8,j=><g transform={tr(229*j+(i*79+j*99)%210,30+(j*57+i*43)%227)} opacity={.19}>
 {line('M0 0 q95 -12 206 -1 t168 1',shade,j%3+2)}
 {line('M-60 9 q98 -6 155 -3',mint,2,.26)}
 </g>)}
 </g>)}
 </g>
 {many(2,i=><g transform={tr(i?1041:69,i?1501:405,1,i?36:-42)} opacity={.38}>
 {many(4,j=>line('M'+(j*48-103)+' '+(j*15)+' l74 -17',mint,4,.4))}
 </g>)}
 </>
}
// Knots and grain remain in board coordinates when it slides to the wall.
export function plank(x:number,y:number,w:number,h:number) {
 return <g transform={tr(x,y)}>
 {box(11,20,w,h,10,K,.33)}{box(0,0,w,h,5,wood)}{box(0,0,w,h-17,5,oak)}
 {box(0,0,w,9,3,sand)}
 {many(18,i=>{
  const dx=14+(i*109)%Math.floor(w*.48);
  const len=Math.min(w-dx-10,108+(i*247)%690);
  return <g transform={tr(dx,19+i*(h-59)/18)}>
  {line('M0 0 q'+len*.24+' -11 '+len*.42+' 0 t'+len*.58+' -2',i%4?wood:W,i%3+2,.3)}
  {line('M20 7 h'+len*.56,umber,2,.14)}
  </g>
 })}
 {many(3,i=><g transform={tr(w*(.12+.29*i),h*(i===1?.24:.71),.68+i*.11,-3)}>
 {many(4,j=><ellipse cx={0} cy={0} rx={17+19*j} ry={8+7*j} fill="none" stroke={wood} strokeWidth={3} opacity={.58}/>)}
 {shape('M-22 -1 Q-5 -20 27 0 Q6 16 -22 -1',tan)}
 </g>)}
 {many(18,i=>line('M2 '+(17+i*(h-40)/18)+' h'+(5+i*17%19),umber,2,.35))}
 </g>
}
export function wall(x:number,y:number,h:number){
 return <g transform={tr(x,y)}>
 {box(-1140,0,1140,h,3,slate)}{box(-1140,0,1124,h,5,chrome)}
 {box(-36,0,19,h,3,pearl)}
 {many(6,i=><g transform={tr(0,i*h/6)}>
 {box(-1100,0,1084,7,1,slate,.6)}
 {many(8,j=>dot(-63-(j*59+i*27)%279,17+(j*39+i*53)%(h/6-29),2+j%5,slate,.4))}
 </g>)}</g>
}
