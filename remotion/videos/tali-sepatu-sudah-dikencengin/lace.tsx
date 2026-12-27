import {Y,W,D,lemon,steel,night,ink,ash,pearl,line,tr,box,arrow,many,dot} from "./art.tsx";
import {crossing,ease as e,slip,type Side} from "./plan.ts";
const pt=(x:number,y:number)=>x+' '+y+' ';
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
function cord(d:string,gold:boolean,w=37){
 return <>
 {line(d,night,w+12,.92)}{line(d,gold?D:steel,w+4)}
 {line(d,gold?Y:W,w-4)}
 <path d={d} stroke={gold?D:ash} strokeWidth={w-9} strokeDasharray="2 8" fill="none" opacity={.48}/>
 {line(d,gold?lemon:pearl,w*.27,.81)}
 </>
}
function tip(x:number,y:number,a:number,gold:boolean){
 return <g transform={tr(x,y,1,a)}>
 {box(-12,-18,80,36,11,ink)}{box(-9,-14,71,28,8,gold?D:steel)}
 {box(-6,-11,67,14,5,gold?lemon:W)}
 {many(3,i=>box(4+7*i,-14,3,28,1,ash))}
 {box(54,-13,7,26,3,night)}
 </g>
}
function wrap(gold:boolean,dir:number,y:number,scale:number){
 return <g transform={tr(0,y,scale,dir*18)}>
 {cord("M-26 -2 Q-3 -20 28 3",!gold,38)}
 {cord("M-19 -28 Q-4 1 -23 24",gold,35)}
 {cord("M22 -25 Q7 -2 18 25",!gold,32)}
 </g>
}
// The two initial ends leave their own eyelets. Draw the tucked end before
// the crossing, so its return path runs behind the other strand.
export function foundation(dir:Side,cross:number,tuck:number,tight:number,t:number){
 const top=crossing(dir,1).baseYellow;
 const part=(gold:boolean,tail:boolean)=>{
 const side=gold?-1:1;
 const lift=gold===top?tuck:0;
 const x=mix(296,-282,cross)*side;
 const y=195-148*tight+7*Math.sin(t*4+side);
 const join=side*(161-256*cross+51*tight);
 const h=132-124*tight;
 const d="M"+pt(side*134,-42)+"C"+pt(139*side,-11)+pt(join,h-29)+pt(join,h);
 const dx=join+side*84*lift*(1-tight);
 const dy=h-172*lift*(1-tight);
 const end="M"+pt(join,h)+"C"+pt(join+side*3,h+86*lift*(1-tight))+pt(dx+side*94*lift*(1-tight),dy)+pt(dx,dy)+"Q"+pt(x*.59,dy+72*(1-tight))+pt(x,y-176*lift*(1-tight));
 const angle=Math.atan2(y-176*lift*(1-tight)-dy-72*(1-tight),x*.41)*180/Math.PI;
 return tail?<>{cord(end,gold)}{tip(x,y-176*lift*(1-tight),angle,gold)}</>:cord(d,gold);
 };
 return <>
 {part(top,true)}{part(!top,false)}{part(!top,true)}{part(top,false)}
 {tight>.01&&<g opacity={tight}>{wrap(top,dir,0,.93)}</g>}
 </>;
}
export function shoestrings(dir:Side){
 const top=dir===-1;
 return <>
 {cord("M"+pt(-dir*134,-42)+" Q0 -13 "+pt(dir*41,10),!top)}
 {cord("M"+pt(dir*134,-42)+" Q0 -14 "+pt(-dir*41,10),top)}
 {wrap(top,dir,0,.9)}
 </>
}
// Interpolate the folded tips independently of the two free ends.
// The second crossing uses the current side, after the base has swapped colours.
export function ears(dir:Side,form:number,cross:number,through:number,pull:number,t:number){
 const goldTop=dir===1;
 function ear(gold:boolean,front:boolean){
 const s=gold?1:-1,over=gold===goldTop,swap=1-2*cross;
 const fx=mix(188,swap*(168+52*pull),form)*s;
 const fy=mix(43,-164+cross*344-221*pull,form);
 const root=s*(47+form*57*(1-pull));
 const ry=12+form*(55+18*cross)*(1-pull);
 const exit=s*(299-130*form+51*pull),ey=47+form*150-47*pull+6*Math.sin(t*4+s);
 const bend=through*(1-pull)*(over?1:0);
 const far=fx+s*89*bend;
 const ty=fy-186*bend;
 const dx=(118-49*cross)*s*form,dy=39*form+49*cross;
 const spread=s*form*(1-cross);
 const out="M"+pt(s*32,8)+"Q"+pt(s*64,12)+pt(root,ry)+
 "C"+pt(mix(root,root-s*50*cross,form)+123*spread,ry-85*form*(1-cross)-78*pull)+pt(far+dx+105*pull*s,ty-dy)+pt(far,ty);
 const back="M"+pt(far,ty)+"C"+pt(far-dx-53*pull*s,ty+dy)+pt(root-65*s*cross-66*spread,ry+75*form-202*Math.abs(spread))+pt(root,ry+form*22)+
 "Q"+pt(s*138,42+100*form)+pt(exit,ey);
 if(front)return cord(out,gold);
 return <>{cord(back,gold)}{tip(exit,ey,s===1?33:147,gold)}</>
 }
 return <>
 {ear(goldTop,false)}{ear(!goldTop,false)}{ear(!goldTop,true)}{ear(goldTop,true)}
 {pull>0&&<g opacity={pull}>{wrap(goldTop,dir,14,1.09)}</g>}
 </>;
}
export function bow(t:number,weak:boolean,loose=false,reverseThrows=false){
 const {fraction:u,reach,tail}=slip(loose?t:0);
 const twitch=loose?Math.sin(t*11)*13:Math.sin(t*4)*2;
 const r=weak?76+twitch*(loose?.77:.23):2*Math.sin(t*3);
 const gold=true;
 const off=loose?e(t,37.56,38.13):0;
 return <>
 {shoestrings(reverseThrows||weak?1:-1)}
 <g transform={tr(0,8,1,r)}>
 <g transform={tr(0,0,1,twitch)}>
 {cord("M-26 12 Q-95 45 -169 156",!gold)}
 {tip(-169,156,122,!gold)}
 </g>
 <g transform={tr(0,0,1,-twitch-.13*tail+25)}>
 {cord("M22 10 Q"+pt(tail*.54,10+87*u)+pt(tail*.83,105+tail*.23),gold)}
 {tip(tail*.83,105+tail*.23,27,gold)}
 </g>
 <g transform={tr(0,0,1,twitch*.35-17*off)}>
 {cord("M-12 9 C126 -143 270 -95 221 -21 C182 40 83 22 2 15",!gold)}
 </g>
 {reach>2&&<g transform={tr(-13,3,1,twitch*.5)}>
 {cord("M0 5 C"+pt(-reach*.54,-139*(1-u))+pt(-reach*1.23,-103*(1-u))+pt(-reach,-29*(1-u))+"C"+pt(-reach*.88,38*(1-u))+pt(-reach*.3,41*(1-u))+"0 10",gold)}
 </g>}
 {off<1&&<g opacity={1-off}>{wrap(weak||reverseThrows?false:gold,weak?-1:1,0,1.16)}</g>}
 </g>
 </>
}
export function direction(t:number,up:boolean){
 return <g transform={tr(up?156:-155,up?-206:212,1,up?-105:75)}>
 {arrow(9*Math.sin(t*7),0,0,.82)}
 {dot(-87,0,6,Y)}
 </g>
}
