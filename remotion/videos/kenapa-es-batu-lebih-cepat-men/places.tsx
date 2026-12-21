import {G1,G2,G3,G4,ISO,SKIN_A,SKIN_B,THEMES,WHITE,HeatRise,Lab,RED} from "../../src/design/index.ts";
import {Person,DAMAR,ADIT,REST_A,REST_B,mix,TAU,type Hand} from "./cast.tsx";
import {ramp,smooth,hash,win,type PlaceProps} from "./bits.tsx";
import {at,melt} from "./plan.ts";
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
const tr=(x:number,y:number,s=1,a=0)=>'translate('+x+' '+y+') rotate('+a+') scale('+s+')';
const {sin,cos,PI}=Math;
const top=-700,tall=4600;

// The ice in the iced-drink example, enlarged for the two melting fronts.
// The origin stays at the point of contact as the corners round off.
export function Ice({t,size=1}:{t:number;size?:number}){
 const r=20+47*(1-size);
 if(size<=0)return null;
 return <g transform={`scale(${size})`}>
  <rect x="-91" y="-175" width="182" height="175" rx={r} fill={ISO.water[1]}/>
  <rect x="-91" y="-175" width="166" height="158" rx={r} fill={ISO.water[0]}/>
  <rect x="-87" y="-173" width="152" height="139" rx={r} fill={THEMES.sky.wall}/>
  <path d="M-67 -103V-128Q-67 -154 -42 -154H-16" stroke={WHITE} strokeWidth="14" strokeLinecap="round" fill="none"/>
  <g opacity={.58+.3*sin(t*6)}>
   <circle cx="27" cy="-69" r="13" fill={WHITE}/><circle cx="5" cy="-91" r="6" fill={WHITE}/>
   <rect x="-62" y="-98" width="110" height="13" rx="7" transform="rotate(-39 -9 -91)" fill={WHITE}/>
  </g>
 </g>
}
export function Base({metal}:{metal:boolean}){
 return metal?<g>
  <rect x="-212" y="-78" width="424" height="176" rx="30" fill={ISO.metal[2]}/>
  <rect x="-212" y="-78" width="424" height="142" rx="30" fill={G4}/>
  <rect x="-191" y="-59" width="382" height="106" rx="20" fill={G2}/>
  <rect x="-189" y="-38" width="378" height="85" rx="17" fill={ISO.metal[1]}/>
  <rect x="-174" y="52" width="348" height="8" rx="4" fill={WHITE}/>
  {[-1,1].map(k=><rect key={k} x={k*210-16} y="-21" width="32" height="61" rx="8" fill={ISO.metal[1]}/>)}
 </g>:<g>
  <rect x="-204" y="-62" width="396" height="158" rx="28" fill={ISO.soil[2]}/>
  <rect x="-204" y="-62" width="396" height="135" rx="28" fill={ISO.brass[0]}/>
  {seq(5).map(i=><path key={i} d={`M-130 ${-42+i*23}q78 ${15*sin(i)} 152 0t147 0`} stroke={ISO.brass[1]} strokeWidth="6" fill="none" opacity=".79"/>)}
  <rect x="-185" y="-34" width="29" height="82" rx="14" fill={ISO.brass[2]}/>
  <rect x="-182" y="-22" width="23" height="70" rx="11" fill={ISO.soil[1]}/>
 </g>
}
function Puddle({t,w}:{t:number;w:number}){
 if(w<=0)return null;
 return <g transform={`scale(${Math.sqrt(w)})`}>
  <ellipse cy="9" rx="163" ry="36" fill={ISO.water[1]}/>
  <ellipse cy="4" rx="160" ry="32" fill={ISO.water[0]}/>
  {seq(3).map(i=><ellipse key={i} cx={93*cos(i*2+t)} cy={12*sin(i+t)} rx={16+6*cos(i*4+5*t)} ry="3.7" fill={WHITE}/>)}
 </g>
}
function Pair({t,metal,x,y,s,lift=0}:{t:number;metal:boolean;x:number;y:number;s:number;lift?:number}){
 const w=melt(t,metal);
 return <g transform={tr(x,y,s)}>
  <Base metal={metal}/>
  <Puddle t={t} w={w}/>
  {t>=16.38&&<g transform={tr(0,-lift)} opacity={ramp(t,16.38,.25)}><Ice t={t} size={1-w}/></g>}
 </g>
}
// Sponge construction from the veranda test in hp-basah, dry side up.
function Sponge({x,y}:{x:number;y:number}){
 return <g transform={tr(x,y)}>
  <rect x="-64" y="-41" width="128" height="86" rx="14" fill={ISO.leaf[2]}/>
  <rect x="-64" y="-41" width="128" height="66" rx="14" fill={ISO.sun[0]}/>
  {seq(13).map(i=><circle key={i} cx={hash(i+3)*100-50} cy={hash(i+7)*49-31} r={3+hash(43+i)*4} fill={ISO.sun[2]} opacity=".68"/>)}
 </g>
}
function Wall({amb}:{amb:number}){
 return <g>
  <rect width="1080" y={top} height={tall} fill={THEMES.cream.wall}/>
  <rect width="1080" y="600" height="800" fill={THEMES.mint.wall}/>
  {seq(14).map(i=><rect key={i} x={80*i} y="600" width="5" height="800" fill={WHITE}/>)}
  <rect y="579" width="1080" height="27" fill={ISO.soil[2]}/>
  <rect x="410" y="617" width="260" height="205" rx="7" fill={ISO.soil[1]}/>
  <rect x="425" y="632" width="230" height="175" fill={THEMES.sky.wall}/>
  {[0,1].map(i=><g key={i} transform={tr(485+i*98+18*sin(amb*TAU*4+i),675+i*56)}>
    <ellipse rx="39" ry="11" fill={WHITE}/><circle cy="-8" r="15" fill={WHITE}/>
  </g>)}
  <rect x="533" y="623" width="14" height="190" fill={ISO.soil[1]}/>
 </g>
}
export function Veranda({now:t,amb}:PlaceProps){
 const handOff=at([[0,0],[20.35,0],[21.63,.5],[21.98,.5],[22.52,1],[35.33,1],[36,.5],[36.46,.5],[37.07,0]],t);
 const x=695-310*handOff,y=1079-77*sin(handOff*PI);
 const reachD=smooth((handOff-.12)/.36),reachA=smooth((.88-handOff)/.36);
 const pass=t>20;
 const h1=670,h2=600,feet=1402,left=304,right=766;
 const target=(cx:number,h:number,k:number):Hand=>({x:(x+k*62-cx)*7.4/h,y:(y-feet)*7.4/h});
 const pro=win(t,4.42,6.74,.37),bet=win(t,8.41,12.86,.34),last=win(t,37,38.45,.33);
 const dTalk=(t>=10.65&&t<12.82)||(t>=37.12&&t<=38.53);
 const aTalk=t>=4.62&&t<7.12;
 return <g>
  <Wall amb={amb}/>
  <g transform={tr(left,feet)}>
    <Person o={DAMAR} H={h1} amb={amb} seed={.43}
     f={{look:1,brow:bet,mouth:dTalk?"smile":t<8?"flat":"grin",talk:dTalk?t:0,squeeze:last*.74}}
     p={{turn:.36*sin(3*t),nod:.28*sin(t*5),
       a:mix(REST_A,{x:-1.51,y:-5.88},bet+last),
       b:pass?mix(REST_B,target(left,h1,-1),reachD):mix({x:1.32,y:-3.74},{x:1.91,y:-5.32},.52+.38*sin(3*t))}}/>
  </g>
  <g transform={tr(right,feet)}>
    <Person o={ADIT} H={h2} amb={amb} seed={.88}
     f={{look:-1,brow:pro,mouth:aTalk?"smile":t>34?"worry":t>18?"grin":"flat",talk:aTalk?t:0,squeeze:win(t,20.35,22.34,.4)*.45}}
     p={{turn:-.31*sin(3*t),nod:.32*sin(t*4.7),
       a:pass?mix(REST_A,target(right,h2,1),reachA):mix(REST_A,{x:-1.82,y:-5.43},pro),
       b:mix(REST_B,{x:1.73,y:-5.61},pro+last)}}/>
  </g>
  {pass&&<Sponge x={x} y={y}/>}
  <rect y="1150" width="1080" height="1900" fill={ISO.soil[0]}/>
  <rect y="1340" width="1080" height="1900" fill={ISO.soil[1]}/>
  <rect y="1332" width="1080" height="27" fill={ISO.soil[2]}/>
  {seq(6).map(i=><rect key={i} y={1370+i*118} width="1080" height="110" fill={ISO.soil[0]}/>)}
  <Pair x={264} y={1240} s={.78} metal={false} t={t}/>
  <Pair x={815} y={1240} s={.78} metal t={t}/>
  {seq(4).map(i=><g key={i} transform={tr(532,1292-i*19)}>
   <path d="M-91 -14H91L72 8H-72Z" fill={G3}/>
   <ellipse cy="-15" rx="91" ry="19" fill={WHITE}/><ellipse cy="-15" rx="66" ry="11" fill={G4}/>
  </g>)}
 </g>
}
export function Race({now:t,amb}:PlaceProps){
 const drop=at([[16.4,287],[17.7,200],[18.35,185],[18.94,0]],t);
 const night=win(t,13.77,14.97,.53);
 return <g>
  <Wall amb={amb}/>
  <rect x="425" y="632" width="230" height="175" fill={G1} opacity={night*.84}/>
  <rect y="943" width="1080" height="1900" fill={ISO.soil[1]}/>
  {seq(9).map(i=><rect key={i} y={948+i*124} width="1080" height="116" fill={ISO.soil[0]}/>)}
  {[0,1].map(i=><g key={i}>
   <Pair t={t} metal={!!i} x={283+i*514} y={1147} s={1.05} lift={drop}/>
   {t>16.38&&t<19.6&&<g transform={tr(283+i*514+(i?1:-1)*(133+354*smooth((t-18.91)/.58)),1052-drop*1.05)} opacity={ramp(t,16.38,.25)}>
    <rect x={i?0:-520} y="-42" width="520" height="84" rx="41" fill={SKIN_B}/>
    <rect x={i?0:-520} y="-44" width="520" height="65" rx="31" fill={SKIN_A}/>
    <circle r="58" fill={SKIN_A}/><ellipse cx={i?-25:25} cy="19" rx="28" ry="19" fill={SKIN_B}/>
   </g>}
  </g>)}
  {night>0&&<rect width="1080" height="1920" fill={G1} opacity={.48*night}/>}
 </g>
}

export function Heat({now:t,amb}:PlaceProps){
 const touch=smooth((t-30.22)/.69),release=smooth((t-32.52)/.67);
 const x=265-450*(1-touch+release);
 const hand=win(t,30.8,32.64,.38),ice=win(t,27.71,29.96,.37)+win(t,32.82,34.95,.34);
 const w=at([[27,.01],[29.85,.16],[32.9,.17],[34.74,.76]],t);
 return <g>
  <Lab clock={amb*40}/>
  <g transform={tr(540,1156,1.58)}><Base metal/></g>
  <g transform={tr(705,1156,1.74)}>
    <g transform="translate(-42 0) scale(.68 1)"><Puddle t={t} w={w}/></g><Ice t={t} size={1-w}/>
  </g>
  <g transform={tr(x,1027+33*touch)}>
   <rect x="-580" y="-45" width="576" height="96" rx="43" fill={SKIN_B}/>
   <rect x="-580" y="-51" width="576" height="81" rx="38" fill={SKIN_A}/>
   <circle r="96" fill={SKIN_A}/><circle cx="20" cy="26" r="48" fill={SKIN_B} opacity=".56"/>
  </g>
  {[{x:265,k:hand,d:-1},{x:704,k:ice,d:1}].map(({x,k,d})=><g key={x} transform={`translate(${x} 1155) scale(1 ${d})`}>
   <ellipse rx={102+7*sin(t*10)} ry="27" fill={RED} opacity={.28*k}/>
   <HeatRise x={0} y={d===1?25:153} k={k} t={t} scale={.72}/>
  </g>)}
 </g>
}
