import React from "react";
import {BLACK,WHITE,YELLOW,ISO,NAVY,mixTone,FONT_BOLD} from "../../src/design/index.ts";
export const K=BLACK,W=WHITE,Y=YELLOW,R=mixTone(ISO.organ[1],ISO.organ[2],.33),N=NAVY;
export const [sky,blue,sea]=ISO.water,[light,steel,ash]=ISO.metal,[sand,gold,ochre]=ISO.brass;
export const dark=mixTone(K,N,.57),iron=mixTone(N,steel,.45),tin=mixTone(steel,sky,.25),
 wine=mixTone(R,K,.37),rose=mixTone(R,W,.36),mat=mixTone(N,sea,.28);
export const rep=(n:number,f:(i:number)=>React.ReactNode)=>Array.from({length:n},(_,i)=><React.Fragment key={i}>{f(i)}</React.Fragment>);
export const box=(x:number,y:number,w:number,h:number,r:number,fill:string,opacity=1)=><rect x={x} y={y} width={w} height={h} rx={r} fill={fill} opacity={opacity}/>;
export const dot=(cx:number,cy:number,r:number,fill:string,opacity=1)=><circle {...{cx,cy,r,fill,opacity}}/>;
export const path=(d:string,fill:string,opacity=1)=><path {...{d,fill,opacity}}/>;
export const line=(d:string,stroke:string,strokeWidth:number,opacity=1)=><path {...{d,stroke,strokeWidth,opacity}} strokeLinecap="round" strokeLinejoin="round" fill="none"/>;
export const tr=(x:number,y:number,z=1,r=0)=>'translate('+x+' '+y+') rotate('+r+') scale('+z+')';
export const zoom=(z:number,x=540,y=965)=>tr(x,y,z)+' translate('+-x+' '+-y+')';
export const txt=(x:number,y:number,size:number,label:string,fill=W)=><text {...{x,y,fill}} textAnchor="middle" fontFamily={FONT_BOLD} fontWeight={800} fontSize={size}>{label}</text>;
export function bolt(x:number,y:number,z=1){
 return <g transform={tr(x,y,z,-25)}>
 {dot(0,0,43,dark)}{dot(0,0,37,iron)}{dot(0,-4,33,tin)}{dot(0,-6,28,light)}
 {box(-19,-9,38,10,3,N)}{box(-5,-23,10,38,3,N)}
 </g>
}
export function glint(x:number,y:number,z:number){
 return z>0?<g transform={tr(x,y,z)}>{path('M0 -36 Q4 -4 28 0 Q4 4 0 36 Q-4 4 -28 0 Q-4 -4 0 -36',W)}</g>:null;
}
export const rays=(x:number,y:number,z:number,angle=0)=><g transform={tr(x,y,z,angle)}>
 {rep(3,i=><g transform={tr(0,0,1,33*(i-1))}>{box(25, -7, i===1?72:44,14,7,Y)}</g>)}
</g>;
export function desk(t:number){
 const q=7*Math.sin(t*1.8);
 const clip='M0 12 V-83 A28 28 0 0 1 56 -83 V46 A37 37 0 0 1 -18 46 V-88 A19 19 0 0 1 20 -88 V28';
 return <>{box(0,0,1080,1920,0,mat)}
 <g transform={tr(540+q,960+q,1,-12)}>
 {rep(28,i=><g opacity={i%5===0?.18:.077}>
 {box(i*94-1260,-1360,3,2720,1,sky)}{box(-1320,i*94-1260,2640,3,1,sky)}</g>)}
 {rep(5,i=>rep(5,j=><g transform={tr(i*470-790,j*470-790)} opacity={.24}>{box(-16,-1,32,3,1,sky)}{box(-1,-16,3,32,1,sky)}</g>))}
 </g>
 <g opacity={.47} transform={tr(0,q)}>
 {rep(82,i=>box(0,i*24-12,i%5?14:31,3,1,sky))}
 {rep(2,i=><g transform={i?tr(1020,296,1,30):tr(77,1562,1,-30)}>
 <g transform={tr(6,9)}>{line(clip,dark,13)}</g>{line(clip,sky,10)}{line(clip,light,3)}</g>)}
 </g></>
}
export function pointer(x:number,y:number,dir:number,k:number,fill=Y){
 return k<=0?null:<g transform={tr(x,y,k,dir)}>{path('M-62 -12 H6 V-36 L54 0 L6 36 V12 H-62Z',fill)}</g>
}
