import {BLACK as K, WHITE as W, ISO, YELLOW as Y, THEMES} from "../../src/tokens.ts";
import {box,dot,line,txt,move,zoom,repeat,wall} from "../spidol-permanen-ditimpa-spidol/index.tsx";
import {ease as e,wipeY} from "../spidol-permanen-ditimpa-spidol/plan.ts";
import {title} from "../spidol-permanen-satu-menit/index.tsx";

const [sky,blue,sea]=ISO.water, [sil,steel,grey]=ISO.metal, [ash,char,coal]=ISO.dark;
const ice=THEMES.sky.wall;
// Grain is in object coordinates. Reusing the seed holds each fibre in place through a zoom.
export const noise=(i:number)=>{
 const f=Math.sin(i*73.241+7.971)*43758.545;
 return f-Math.floor(f);
};
export const paths=(n:number,recipe:(i:number)=>string)=>Array.from({length:n},(_,i)=>recipe(i)).join(" ");
export const shape=(d:string,fill:string,opacity=1)=><path {...{d,fill,opacity}}/>;
const penFelt=paths(32,i=>{
 const y=Math.round(noise(i)*59-30), x=Math.round(-26+noise(i+78)*38);
 return 'M'+x+' '+y+'q20 '+Math.round(10*noise(i+51)-5)+' 54 0';
});

export function pen(x:number,y:number,b:boolean,angle:number,z:number){
 const c=b?sea:coal,h=b?sky:ash;
 return <g transform={move(x,y,z,angle)}>
 {box(76,-55,861,157,54,K,.12)}
 {shape('M-29 -15 Q-16 -36 12 -34 L88 -35 V35 L5 33 Q-31 31 -29 -15',c)}
 {line(penFelt,h,2,.51)}
 {shape('M-29 -10 Q-23 18 -6 21 L58 22 V35 L-3 33 Q-33 29 -29 -10',K,.36)}
 {line('M-19 -19Q-6 -31 21 -28',W,4,.52)}
 {shape('M44 -46L91 -53 164 -76V76L91 53 44 46Z',char)}
 {shape('M44 12L164 24V76L44 46Z',K)}
 {shape('M46 -37L161 -63V-34L46 -20Z',ash)}
 {box(41,-46,10,92,3,coal)}
 {repeat(5,i=><g transform={move(85+i*14,0)}>
 {box(0,-55-3*i,10,110+6*i,4,K)}{box(1,-50-3*i,5,74+i*4,2,ash)}</g>)}
 {box(154,-85,669,170,26,steel)}
 {box(154,-85,664,156,25,sil)}
 {box(156,-80,658,130,20,W)}
 {box(157,-86,29,170,6,c)}{box(161,-76,19,31,3,h)}
 {box(190,-84,6,167,2,grey)}
 {box(207,-85,10,169,1,c)}
 {box(228,-54,395,99,12,c)}
 {shape('M238 -54H430L410 -43H228Q228 -53 238 -54',h)}
 {txt(425,15,47,b?'WHITEBOARD':'PERMANENT')}
 {box(228,52,395,7,2,c)}
 {repeat(5,i=>shape('M'+(239+i*17)+' 65h12l-9 12h-12Z',c))}
 {box(324,65,292,5,2,grey)}
 {repeat(20,i=>box(641+i*4.5,-29,1+Math.floor(noise(i)*3),56+(i%4===0?9:0),0,coal))}
 {line('M646 -48H686M692 -48H727 M648 47H722',grey,5)}
 {box(746,-94,212,188,32,c)}
 {box(747,-91,15,183,6,K,.58)}
 {box(766,-76,175,22,11,h)}{box(770,-73,110,5,2,W,.59)}
 {box(766,48,177,33,12,K,.27)}
 {repeat(11,i=><g>{box(777+13*i,-32,8,62,4,K,.4)}{box(777+13*i,-32,3,56,1,h,.72)}</g>)}
 {box(945,-71,19,142,9,c)}{box(948,-55,6,67,3,h)}
 {shape('M702 -95Q695 -105 708 -109L904 -114Q929 -114 934 -88H746L730 -80Z',c)}
 {line('M710 -103L904 -107',h,5)}
 </g>
}

// Pressed diamond border and short pulp fibres, grouped into paths for the renderer.
const diamonds=paths(24,i=>'M'+(-370+i*32)+' 0l11 -9 11 9 -11 9Z');
const flecks=paths(320,i=>'M'+Math.floor(noise(i)*735-370)+' '+Math.floor(noise(700+i)*204-110)
 +'q'+Math.round(noise(i+234)*8)+' 6 '+Math.round(noise(i+612)*31-15)+' '+Math.round(noise(i+5)*15-7));
const emboss=paths(22,i=>'M'+(-342+i*32)+' -3v3');
export function paper(){
 return <>
 {box(-389,-140,797,334,18,K,.15)}
 {shape('M-399 -149 L387 -157 401 147 390 172 -390 164Z',grey)}
 {shape('M-396 -156 L392 -159 398 156 294 162 97 155 -397 157Z',steel)}
 {shape('M-398 -161L387 -172 391 145 97 149 -393 151Z',sil)}
 {shape('M-391 -177Q-232 -168 -80 -177L223 -174 388 -181 393 71 321 142 112 134Q-147 146 -390 138Z',W)}
 {line(flecks,grey,2.2,.24)}
 {line('M-369 8Q-137 -14 -4 0T367 -3 M-51 -132Q-33 -19 -42 105',steel,4,.19)}
 {repeat(2,i=><g transform={move(0,i?111:-147)}>
 {line(diamonds,steel,3,.73)}{line(emboss,steel,5,.72)}
 {line('M-380 -16H373 M-380 16H373',steel,2,.68)}</g>)}
 {shape('M305 140L325 73 392 68 331 142Z',steel)}
 {shape('M319 140Q338 104 323 73Q356 87 391 69Z',sil)}
 {line('M-385 -172Q-126 -161 109 -173M-389 -168L-387 131',steel,3,.62)}
 </>
}

const wipeMarks=paths(26,i=>'M'+(161+Math.floor(noise(i)*540))+' '+(103+Math.floor(noise(i+82)*692))
 +'q74 -16 147 -17');
function magnet(x:number,y:number,b:boolean){
 return <g transform={move(x,y)}>
 {dot(6,11,42,K,.19)}{dot(0,4,41,char)}{dot(0,0,41,b?sea:ISO.sun[2])}
 {dot(-2,-5,37,b?blue:Y)}{dot(-2,-5,29,b?sea:ISO.sun[2],.53)}
 {dot(-3,-7,25,b?blue:Y)}{line('M-29 -19Q-16 -39 5 -35',W,6,.85)}
 {dot(-13,-19,6,W,.72)}
 </g>
}
export function slate(main=false){
 const y=main?520:480;
 return <g transform={move(0,y)}>
 {box(50,19,1006,949,45,K,.19)}
 {box(40,0,1000,947,40,grey)}
 {box(40,0,1000,933,36,steel)}
 {box(67,27,946,881,10,ice)}
 {box(73,37,934,866,3,W)}
 {line(wipeMarks,grey,5,.084)}
 {shape('M76 331L372 37H515L76 475ZM76 537L575 37H616L76 577ZM633 902L1007 528V585L690 902Z',ice,.45)}
 {repeat(2,i=><g>
 {box(i?1014:44,34,6,860,3,W)}{box(i?1029:61,38,5,853,2,grey)}
 {box(83,i?911:4,919,6,3,W)}{box(83,i?925:19,916,5,2,grey)}
 </g>)}
 {repeat(4,i=><g transform={move(i%2?998:82,i<2?41:896,1,i%2?90:0)}>
 {box(-43,-41,86,86,17,coal)}{box(-43,-41,84,78,17,char)}
 {line('M-34 18V-19Q-34 -32 -20 -32H24',ash,5)}
 {dot(0,0,22,K)}{dot(-1,-2,16,steel)}{dot(-1,1,13,grey)}
 {line('M-8 -7L6 7M-8 7L6 -7',coal,5)}
 </g>)}
 {box(142,917,796,49,9,char)}{box(142,916,796,37,8,grey)}
 {box(159,916,762,9,3,sil)}{box(175,932,730,6,3,steel)}
 {main&&<>
 {magnet(163,124,false)}{magnet(912,795,true)}
 {box(151,897,166,19,6,coal)}{box(147,852,174,53,15,char)}
 {box(150,852,167,13,6,ash)}
 {repeat(7,i=><g>{box(168+i*20,863,10,32,5,K)}{box(168+i*20,862,5,30,2,ash)}</g>)}
 {repeat(20,i=>box(155+8*i,907,3,7,1,ash))}
 </>}
 </g>
}

// The marker leaves fine parallel skips along the direction of the stroke.
export function streak(x:number,y:number,width:number,height:number,b=false){
 if(width<=0||height<=0)return null;
 return <g transform={move(x,y)}>
 {box(0,0,width,height,Math.min(26,width*.4,height*.4),b?sea:K)}
 {repeat(8,i=>{
 const indent=width*(.06+.13*noise(i));
 return box(indent,height*(.1+i*.11),width-indent-width*(.06+.09*noise(i+20)),i%3===0?3:1.6,1,b?sky:grey,.15+.15*noise(i));
 })}
 </g>
}
export function board(t:number){
 const rub=e(t,2.72,3.2)-e(t,4.37,4.94),wipe=wipeY(t,12,13.48);
 const u=e(t,8.62,9.53),back=e(t,9.64,10.3),lift=e(t,10.5,11.52);
 const draw=e(t,0,1.34),leave=e(t,1.51,2.57),enter=e(t,7.38,8.31);
 const x=376+328*u-328*back;
 const pulse=Math.sin(Math.PI*e(t,15.24,15.8));
 const z=1+.045*e(t,4.6,6.4)+.055*e(t,7.5,8.6)-.10*e(t,10.62,11.7)+.035*pulse+.105*e(t,13.26,14.92)-.105*e(t,15.6,16.96)+.25*e(t,16.92,18.4);
 return <>{wall(t)}
 <g transform={zoom(z,540,1180)}>
 {slate(true)}
 <rect x={307} y={662} width={466} height={661} rx={96} fill="none" stroke={K} strokeWidth={78}/>
 {repeat(7,i=>{
 const d=-31+10*i;
 return <rect x={307+d} y={662+d} width={466-2*d} height={661-2*d} rx={96-d} fill="none" stroke={ash}
 strokeWidth={i%2?2:4} opacity={.33} strokeDasharray={(89+i*37)+' '+(60+i*83)}/>
 })}
 {wipe<996&&<>
 {streak(348,963,61+324*draw,66)}
 {u>0&&streak(344,950,70+328*u,91,true)}
 {back>0&&box(x-20,966,328*back+43,52,16,blue,.59)}
 </>}
 {t<2.58&&pen(378+324*draw+550*leave,996-345*leave,false,-33-8*leave,1.12)}
 {rub>0&&<g transform={move(540+880*(1-rub)+87*Math.sin(11*t)*rub,1000+Math.sin(t*6)*125,.9,Math.sin(t*8)*6)}>{paper()}</g>}
 {enter>0&&lift<1&&pen(x+950*(1-enter)+887*lift,996-300*(1-enter)-360*lift,true,-33+4*Math.sin(t*4),1.06)}
 {t>11.54&&t<13.49&&<g transform={move(540,wipe,1,-3)} opacity={e(t,11.99,12.32)*(1-e(t,12.91,13.13))}>{paper()}</g>}
 {repeat(8,i=><g transform={move(540,996,1,i*45)} opacity={pulse}>{box(0,-244-40*pulse,15,57,7,Y)}</g>)}
 {t>16.9&&<g opacity={e(t,17,17.46)*(1-e(t,18.55,19.16))}>
 {repeat(10,i=>box(358+i*37,981,23,26,6,blue,.36+.27*Math.sin(t*7-i*.32)))}
 {txt(540,915,85,'?',sea)}</g>}
 </g></>
}

export function inkTest(t:number){
 const down=e(t,4.15,5.72),y=819+546*down;
 const lift=e(t,5.35,6.08);
 const z=1+.05*e(t,.6,3.8)-.05*e(t,3.8,4.8)+.08*e(t,5.5,7.1);
 return <>{wall(t)}
 <g transform={zoom(z)}>
 {slate()}
 {repeat(2,i=>{
   const start=.76+i*1.39,d=e(t,start,start+.94),gone=e(t,start+.96,start+1.38);
   const x=311+458*i,c=i?sea:K;
   const bottom=i?Math.max(805,Math.min(1210,y)):805;
   return <g>
   {box(x-183,594,366,98,48,c)}{txt(x,659,45,i?'Papan tulis':'Permanen')}
   <g transform={move(x,bottom,1,90)}>{streak(0,-50,805+405*d-bottom,100,!!i)}</g>
   {t>start-.38&&gone<1&&<g opacity={e(t,start-.38,start)*(1-gone)}>{pen(x+425*gone,829+355*d-150*gone,!!i,9-16*d,.74)}</g>}
   </g>
 })}
 {down<1&&<g opacity={e(t,3.82,4.14)*(1-lift)} transform={move(540,y,1.07)+' scale(1 .55)'}>{paper()}</g>}
 <g opacity={e(t,5.5,6.06)}>
 {line("M705 1002 l54 51 95 -116",sea,30)}
 {txt(770,1178,49,'Terhapus',sea)}
 </g>
 </g>
 {t<3.62?title('Dua spidol','Satu papan'):t<5.64?title('Sudah kering?','Usap bersamaan'):title('Kenapa hitam','masih menempel?')}
 </>
}
