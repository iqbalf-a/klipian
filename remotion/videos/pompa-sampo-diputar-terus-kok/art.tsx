import React from "react";
import {BLACK,WHITE,YELLOW,YELLOW_D,NAVY,ISO,mixTone,FONT_BOLD} from "../../src/design/index.ts";
export const W=WHITE,K=BLACK,Y=YELLOW,D=YELLOW_D,lemon=ISO.sun[0],night=mixTone(NAVY,K,.56);
export const [pearl,steel,ash]=ISO.metal,[sky,blue,denim]=ISO.water;
export const ink=mixTone(K,NAVY,.36),slate=mixTone(steel,NAVY,.77),chrome=mixTone(steel,sky,.42),
 pine=mixTone(NAVY,ISO.leaf[2],.39),shade=mixTone(pine,K,.33),mint=mixTone(ISO.leaf[0],sky,.27);
export const tr=(x:number,y:number,z=1,r=0)=>'translate('+x+' '+y+') rotate('+r+') scale('+z+')';
export const many=(n:number,f:(i:number)=>React.ReactNode)=>Array.from({length:n},(_,i)=><React.Fragment key={i}>{f(i)}</React.Fragment>);
export const box=(x:number,y:number,w:number,h:number,r:number,fill:string,opacity=1)=><rect {...{x,y,width:w,height:h,rx:r,fill,opacity}}/>;
export const dot=(cx:number,cy:number,r:number,fill:string,opacity=1)=><circle {...{cx,cy,r,fill,opacity}}/>;
export const shape=(d:string,fill:string,opacity=1)=><path {...{d,fill,opacity}}/>;
export const line=(d:string,stroke:string,strokeWidth:number,opacity=1)=><path {...{d,stroke,strokeWidth,opacity}} strokeLinecap="round" strokeLinejoin="round" fill="none"/>;
export const txt=(x:number,y:number,fontSize:number,label:string,fill=W)=><text {...{x,y,fontSize,fill}} fontFamily={FONT_BOLD} fontWeight={800} textAnchor="middle">{label}</text>;
export const glow=(x:number,y:number,z:number)=><g transform={tr(x,y,z)}>{shape('M0 -42 Q5 -5 35 0 Q5 5 0 42 Q-5 5 -35 0 Q-5 -5 0 -42',W)}</g>;
export const arrow=(x:number,y:number,r:number,z=1,fill=Y)=><g transform={tr(x,y,z,r)}>{shape('M-74 -13 H0 V-39 L53 0 L0 39 V13 H-74Z',fill)}</g>;
export const [honey,amber,bronze]=ISO.brass,cream=mixTone(W,honey,.14),teal=mixTone(pine,blue,.28),
 aqua=mixTone(mint,W,.28),dark=mixTone(pine,night,.59),gold=mixTone(D,bronze,.43),glass=mixTone(Y,amber,.47);
export const ring=(x:number,y:number,r:number,stroke:string,strokeWidth:number,opacity=1)=><circle {...{cx:x,cy:y,r,stroke,strokeWidth,opacity}} fill="none"/>;
