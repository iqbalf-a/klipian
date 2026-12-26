import {K,W,Y,sky,sea,light,tin,iron,dark,gold,box,dot,line,path,tr,rep,glint,pointer,rays} from "./art.tsx";
import {bump,ease as e} from "./plan.ts";

function wire(d:string){
 return <><g transform={tr(4,11)}>{line(d,K,39,.24)}</g>
 {line(d,dark,39)}{line(d,iron,33)}{line(d,tin,27)}{line(d,light,18)}{line(d,W,7)}</>
}
function face(yellow:boolean,back:boolean,shine:number,hint:number,release:number){
 const c=yellow?Y:sky,ink=yellow?gold:sea;
 return <>
 {box(-404,-200,823,440,18,K,.26)}
 {rep(4,i=><g transform={tr(-410+i*3,-198-i*6)}>
 {box(-3,0,813,415,13,ink)}{box(-3,-3,813,411,13,light)}</g>)}
 {box(-410,-223,820,421,13,c)}
 {box(-404,-220,808,6,3,W,.65)}
 {path("M316 198 L410 104 V198Z",ink,.62)}
 {path("M314 198 V126 Q314 102 338 102 H410Z",W,.78)}
 {rep(16,i=>line('M'+(-377+(i*131)%702)+' '+(-205+(i*83)%312)+' l'+(8+i%4*3)+' -3',W,3,.25))}
 {rep(2,i=>dot(-352,52+i*86,15,ink))}
 {rep(3,i=>box(-300,41+i*55,i===2?341:540,9,4,ink,.31))}
 <g transform={tr(0,-78)}>
 {rep(2,i=><g transform={tr(i?161:-161,0)}>
 {rep(11,j=><g transform={tr(0,0,1,j*33)}>{line('M12 0 L'+(24+(j*17)%13)+' 2',j%3===0?W:ink,3,.78)}</g>)}
 {dot(0,0,23,ink)}{dot(0,0,17,dark)}
 </g>)}
 {back?rep(2,i=>{
 const dir=(yellow?1:-1)*(i?1:-1),x=i?161:-161;
 return <g transform={tr(x,0)}>
 {wire('M0 0 Q'+dir*4+' 4 '+dir*20+' 4 H'+dir*133)}
 {box(dir*128-5,-6,9,22,3,iron)}
 {pointer(dir*(71+19*shine),67,dir>0?0:180,hint,dark)}
 {glint(dir*(19+101*shine),-5,.8*Math.sin(shine*Math.PI))}
 </g>})
 :<g transform={tr(0,-190*release,1+release*.2,-12*release)} opacity={1-e(release,.74,1)}>
 {rep(2,i=>{const x=i?161:-161;return <g transform={tr(x,0)}>{line("M0 0 v"+(60*release),iron,25)}{line("M0 0 v"+(60*release),light,12)}</g>})}{wire('M-161 0 H161')}{glint(-149+shine*291,-7,Math.sin(shine*Math.PI))}
 </g>}
 </g></>
}
function stack(t:number,yellow:boolean,quiz:boolean){
 const flip=quiz?1-e(t,52.18,52.84):e(t,yellow?20.24:14.82,yellow?20.88:15.56);
 const highlight=quiz?e(t,51.83,52.25):yellow?e(t,20.44,21.14):e(t,16.21,17.4);
 const focus=quiz?e(t,51.79,52.38):yellow?bump(t,20.13,20.94,22.76):bump(t,15.8,17.82,20.48);
 const shrink=quiz?e(t,51.91,52.66):0;
 const appear=quiz?1:e(t,yellow?11.29:11.04,yellow?11.84:11.59);
 const removal=quiz&&yellow?e(t,54.21,55.42):0;
 const spread=quiz&&yellow?e(t,55.52,57.57):0;
 const apart=quiz?e(t,47.36,48.18)*(1-e(t,48.84,49.55)):0;
 const x=540+(yellow?1:-1)*((1-appear)*1040+8*Math.sin(2.23*t)+140*apart)-spread*42;
 const inspect=quiz?0:e(t,16.78,17.66)*(1-e(t,19.44,20.19));
 const y=yellow?1204-shrink*240+26*apart:681-shrink*1080-26*apart+245*inspect;
 const s=.94+.087*focus+(yellow?.16*shrink-.19*spread:0)+.016*Math.sin(3.12*t)-.15*apart+(yellow?0:.15*inspect);
 const angle=(yellow?1:-1)*(2.9-focus*2+1.15*Math.sin(t*1.71)+4*apart)+spread*7;
 const shine=(1+Math.sin(3*t+(yellow?.4:0)))/2;
 const hint=quiz?(yellow?highlight:0):highlight;
 return <g transform={tr(x+(yellow?1080*inspect:0),y,s,angle)}>
 {quiz&&yellow&&spread>0&&rep(2,i=><g transform={tr((i+1)*spread*53,-(i+1)*spread*111,1,-(i+1)*spread*8)}>
 {box(-399,-210,798,419,12,i?light:W)}
 {rep(2,j=>dot(j?161:-161,-78,13,dark))}
 {rep(4,j=>box(-311,-154+j*42,599,6,2,iron,.18))}
 </g>)}
 <g transform={'scale('+Math.max(.036,Math.abs(Math.cos(flip*Math.PI)))+' 1)'}>
 {face(yellow,flip>.5,shine,hint,removal)}
 </g>
 {quiz&&yellow&&<>{rays(353,-213,bump(t,51.8,52.01,52.42),-42)}
 {rays(-231,-125,bump(t,55,55.29,55.88),-136)}</>}
 </g>
}
export function papers(t:number,quiz=false){
 return <>{stack(t,false,quiz)}{stack(t,true,quiz)}
 {quiz&&t<51.83&&<g transform={tr(540,947,1+.07*Math.sin(6*t)+.52*bump(t,47.6,48.52,49.51))}>
 {dot(0,0,81,dark)}{dot(0,0,65,light)}{txtQ()}
 <circle r={77} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={e(t,48.91,51.81)} transform="rotate(-90)" stroke={Y} strokeWidth={11}/>
 </g>}
 </>
}
function txtQ(){
 return <>{line("M-23 -19 C-22 -49 30 -48 25 -16 C23 -2 0 -3 0 14",dark,15)}{dot(0,37,8,dark)}</>
}
