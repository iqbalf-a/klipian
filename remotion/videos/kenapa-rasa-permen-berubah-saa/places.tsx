import {G1,G2,G4,ISO,SKIN_A,SKIN_B,THEMES,WHITE,YELLOW} from "../../src/design/index.ts";
import {Person,YUDA,RANGGA,REST_A,REST_B,mix,TAU} from "./cast.tsx";
import {ramp,smooth,hash,win,type PlaceProps} from "./bits.tsx";
import {at} from "./plan.ts";
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
const tr=(x:number,y:number,s=1,a=0)=>'translate('+x+' '+y+') rotate('+a+') scale('+s+')';
const {sin,cos,PI}=Math;
const top=-700,tall=4600;
// The wrapped sweet from habis-makan-permen, with the twist and the unwrapped centre separated.
export function Sweet({t=0,wrap=1}:{t?:number;wrap?:number}){
 return <g>
  {[-1,1].map(k=><g key={k} transform={`scale(${k} 1) translate(${(1-wrap)*27} 0) rotate(${sin(t*7)*6} 23 0)`} opacity={wrap}>
    <path d="M20 0L40 -14L36 0L40 14Z" fill={G4}/>
    <path d="M20 0L36 0L40 14Z" fill={ISO.water[0]}/>
    <rect x="23" y="-5" width="4" height="10" rx="2" fill={ISO.water[2]}/>
  </g>)}
  <ellipse rx="25" ry="18" fill={ISO.organ[2]}/><ellipse cy="-2" rx="24" ry="15" fill={ISO.organ[1]}/>
  <ellipse cx="-8" cy="-10" rx="9" ry="3" transform="rotate(-14)" fill={ISO.organ[0]}/>
  <circle cx="6" cy="-11" r="2" fill={WHITE}/>
  <g opacity={wrap}>
    <path d="M-13 -14Q-3 1 -9 16 M6 -17Q17 -3 9 17" stroke={WHITE} strokeWidth="4" opacity=".79" fill="none"/>
  </g>
 </g>
}
function Lapangan({amb,close=false}:{amb:number;close?:boolean}){
 const p=amb*TAU, line=close?561:562, sag=close?24:39;
 return <g>
  <rect y={top} width="1080" height={tall} fill={THEMES.sky.wall}/>
  {[0,1,2].map(i=><g key={i} transform={tr(111+441*i+34*sin(p*4+i),660+60*cos(i*3),.93)}>
    <ellipse rx="112" ry="27" fill={WHITE}/><circle cy="-23" r="53" fill={WHITE}/><circle cx="49" cy="-12" r="34" fill={WHITE}/>
  </g>)}
  {seq(10).map(i=><g key={i} transform={tr(i*122,1050+sin(i*23)*54,1,3*sin(p*9+i))}>
    <rect x="-16" width="32" height="400" fill={ISO.soil[1]}/>
    <ellipse rx="108" ry="155" fill={ISO.leaf[1]}/>
    <ellipse cx="-27" cy="-45" rx="82" ry="112" fill={ISO.leaf[0]}/>
  </g>)}
  <rect y="1194" width="1080" height="1800" fill={ISO.leaf[2]}/>
  <rect y="1260" width="1080" height="1800" fill={ISO.floor[0]}/>
  {seq(6).map(i=><rect key={i} y={1280+103*i} width="1080" height="6" fill={ISO.floor[1]}/>)}
  {seq(8).map(i=><path key={i} d={`M${i*159} 1260l${(i-3)*126} 830`} stroke={ISO.floor[1]} strokeWidth="5"/>)}
  <path d={`M0 ${line}Q540 ${line+2*sag} 1080 ${line}`} fill="none" stroke={G2} strokeWidth="5"/>
  {seq(13).map(i=>{
   const x=42+i*83,q=x/1080;
   return <g key={i} transform={tr(x,line+sag*4*q*(1-q),1,8*sin(9*p+i))}>
     <path d="M-36 0H36L0 66Z" fill={i%2?WHITE:ISO.organ[1]}/>
   </g>
  })}
 </g>
}
function Peserta({t,amb,close=false}:{t:number;amb:number;close?:boolean}){
 const h=close?1540:568,u=h/7.4;
 const pinch=smooth((t-12.44)/.68)*(1-smooth((t-21.38)/.86));
 const mask=smooth((t-10.23)/.74)*(1-smooth((t-22.38)/.7));
 const taste=at([[9,0],[10,.59],[13.17,.59],[13.86,1],[14.05,1],[14.79,0]],t);
 const protest=win(t,4.41,5.96,.31),ask=win(t,35.1,36.32,.28);
 const eating=win(t,13.8,15.65,.21),shocked=win(t,22.43,25.41,.35);
 const talks=[[4.66,6.26],[15.8,16.55],[17.21,17.99],[23.62,23.8],[24.21,24.85],[35.45,36.22]].some(([a,b])=>t>=a&&t<=b);
 const laugh=t>33.24&&t<34.1;
 const a=mix(mix(REST_A,{x:-1.5,y:-5.27},protest),{x:-.37,y:-5.89},taste);
 const b=mix(mix(REST_B,{x:.27,y:-6.22},pinch),{x:.55,y:-6.06},ask);
 const nod=.38*win(t,15.84,16.63,.34)-.36*win(t,17.06,17.88,.26)+eating*.22*sin(t*18)-shocked*.38;
 return <g transform={tr(close?540:746,close?2324:1430)}>
  <Person o={RANGGA} amb={amb} seed={.36} H={h}
   f={{mask,eye:1+shocked*.3,squeeze:laugh?1:0,brow:shocked-.65*protest,look:close?0:-1,
     puff:eating*(.6+.4*sin(18*t)),mouth:talks?"smile":laugh?"grin":shocked>.3?"o":eating>.1?"press":mask>.2?"flat":"smile",talk:talks?t:0}}
   p={{a,b,nod,turn:pinch>0?.18*sin(t*3):.29*sin(t*4),bob:laugh?-.12*Math.abs(sin(t*16)):0}}/>
  {t<14.21&&<g transform={tr((a.x+.27)*u,(a.y-.19)*u,.011*u*(1-smooth((t-13.85)/.3)),-16)}>
    <Sweet t={t} wrap={1-smooth((t-9.38)/.87)}/>
  </g>}
 </g>
}
export function Stage({now:t,amb}:PlaceProps){
 const shake=win(t,18.58,19.44,.16),final=t>32,signal=win(t,7.36,9.74,.46)+win(t,18.54,20.17,.4);
 return <g>
  <Lapangan amb={amb}/>
  {[295,746].map(x=><ellipse key={x} cx={x} cy="1433" rx="143" ry="20" fill={G2} opacity=".16"/>)}
  <g transform={tr(295,1430)}>
   <Person o={YUDA} H={636} seed={.2} amb={amb}
    p={{a:mix(REST_A,{x:-1.62,y:-4.1},.4+.12*sin(t*4)),b:mix({x:1.39,y:-3.36},{x:1.96,y:-6.37},signal),
       nod:.36*sin(t*5),turn:.18*sin(t*2)+shake*.87*sin(t*19)}}
    f={{look:1,brow:shake,mouth:final?"grin":shake>.1?"flat":"smile",squeeze:final&&t<34? .9 : 0}}/>
  </g>
  <Peserta t={t} amb={amb}/>
  {t>19.6&&t<20.77&&[0,1,2].map(i=>{
    const f=((t-19.6)*2+i/3)%1;
    return <path key={i} d={`M${496+f*122} 809 q46 55 0 110`} fill="none" stroke={G2} strokeWidth={9*(1-f)} opacity={1-f} strokeLinecap="round"/>
  })}
 </g>
}
export function Taste({now:t,amb}:PlaceProps){
 return <g>
  <Lapangan amb={amb} close/>
  <Peserta t={t} amb={amb} close/>
 </g>
}
const PROFILE = "M 60 -420 C -120 -430 -230 -340 -240 -220 C -244 -170 -250 -150 -262 -120 L -330 -40 L -262 -20 C -270 10 -268 30 -262 40 L -272 60 C -266 80 -262 100 -250 120 C -240 150 -200 165 -150 170 C -110 175 -100 200 -100 260 L -110 440 L 180 440 L 160 200 C 260 120 300 0 300 -140 C 300 -320 200 -420 60 -420 Z";
const NOSE_WAY = "M -300 -42 C -200 -96 -50 -112 64 -92 L 78 -52 C -40 -64 -180 -44 -286 -18 Z";
const MOUTH_WAY = "M -252 44 C -150 30 -20 30 44 50 L 52 96 C -20 112 -150 104 -252 72 Z";
const THROAT = "M 48 -96 L 112 -96 C 122 0 112 100 104 200 L 104 440 L 34 440 L 42 200 C 52 100 50 0 48 -96 Z";
/** Where the air goes: up the throat, then forward through the mouth or the nose (lens units). */
const PATH: [number, number][] = [[-167,64],[-45,60],[45,69],[77,53],[79,-46],[51,-76],[-72,-72],[-172,-52]];
const along = (q: number) => {
  const segs = PATH.slice(1).map((p, i) => Math.hypot(p[0] - PATH[i][0], p[1] - PATH[i][1])), tot = segs.reduce((a, b) => a + b, 0);
  let d = q * tot;
  for (let i = 0; i < segs.length; i++) { if (d <= segs[i]) { const f = d / segs[i]; return [PATH[i][0] + (PATH[i + 1][0] - PATH[i][0]) * f, PATH[i][1] + (PATH[i + 1][1] - PATH[i][1]) * f]; } d -= segs[i]; }
  return PATH[PATH.length - 1];
};

// B152. Same side profile and airway geometry as the repo's sneeze lens.
// Trace food aroma retronasally, from the oral cavity around the soft palate.
export function Nose({now:t,amb}:PlaceProps){
 const phase=amb*TAU,flow=smooth((t-28.14)/2.1);
 return <g>
  <rect y={top} width="1080" height={tall} fill={THEMES.cream.wall}/>
  <g transform={tr(540,1040)}>
   <circle r="465" fill={ISO.water[1]}/><circle r="443" fill={G4}/>
   <clipPath id="profile"><circle r="442"/></clipPath>
   <g clipPath="url(#profile)">
    <g transform={tr(28,12,1.11)}>
     <path d={PROFILE} fill={SKIN_B}/><path d={PROFILE} transform="translate(-6 -4)" fill={SKIN_A}/>
     <ellipse cx="30" cy="-243" rx="197" ry="114" fill={ISO.brain[0]}/>
     {seq(5).map(i=><path key={i} d={`M${-90+i*52} -299q-36 45 0 97`} stroke={ISO.brain[1]} strokeWidth="17" fill="none" strokeLinecap="round"/>)}
     <ellipse cx="-197" cy="-148" rx="10" ry="15" fill={G1}/>
     {seq(7).map(i=><rect key={i} x={148} y={-21+i*64} width="58" height="52" rx="14" fill={WHITE}/>)}
     <path d={THROAT} fill={ISO.organ[1]}/><path d={NOSE_WAY} fill={ISO.organ[1]}/><path d={MOUTH_WAY} fill={ISO.organ[2]}/>
     <ellipse cx="-129" cy="87" rx="84" ry="14" fill={ISO.organ[0]}/>
     <g transform={tr(-174,66,.86+.1*sin(t*14))}><Sweet wrap={0}/></g>
     {seq(20).map(i=>{
       const q=flow*((i*.05+t*.49)%1),[x,y]=along(q);
       return <circle key={i} cx={x} cy={y+5*sin(i+phase*24)} r={5+hash(i)*5} fill={i%3?YELLOW:WHITE} opacity={ramp(t,28,.34)*sin(q*PI)}/>
     })}
     <ellipse cx="-103" cy="-82" rx={54+7*cos(t*11)} ry="10" opacity={flow} fill={YELLOW}/>
    </g>
   </g>
  </g>
 </g>
}
