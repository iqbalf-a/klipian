import {G1,G2,G3,G4,ISO,THEMES,WHITE} from "../../src/design/index.ts";
import {Person,Tangan} from "./cast.tsx";
import {bold,TAU,ramp,smooth,hash,type PlaceProps} from "./bits.tsx";
import {protest,closeTap,plateLift,speech,at} from "./plan.ts";
import {Chicken,Plate,Leaf} from "./food.tsx";

const list=(n:number)=>Array.from({length:n},(_,i)=>i);
const tr=(x:number,y:number,s=1,r=0)=>'translate('+x+' '+y+') rotate('+r+') scale('+s+')';
const {sin,cos,PI}=Math;
const top=-700,tall=4600;
function Floor({y}:{y:number}){
 return <g>
  <rect y={y} width="1080" height="2400" fill={ISO.floor[0]}/>
  <rect y={y-22} width="1080" height="22" fill={ISO.soil[2]}/>
  {list(9).map(i=><rect key={i} y={y+98+i*99} width="1080" height="4" fill={ISO.floor[1]}/>)}
  {list(8).map(i=><path key={i} d={`M${-78+i*181} ${y}l${(i-3)*188} 1100`} stroke={ISO.floor[1]} strokeWidth="4"/>)}
 </g>
}
function Steam({amb}:{amb:number}){
 return <>{list(5).map(i=>{
  const f=(amb*20+i/5)%1;
  return <ellipse key={i} cx={17*sin(f*6+i)+16*(i%3)} cy={-f*152} rx={12+f*8} ry={22+f*11} fill={WHITE} opacity={.62*sin(f*PI)}/>;
 })}</>
}
function Meal({amb}:{amb:number}){
 return <g>
  <ellipse rx="79" ry="14" fill={G3}/><ellipse cy="-9" rx="51" ry="34" fill={WHITE}/>
  <path d="M-83 -2H83Q65 20 28 20H-28Q-65 20 -83 -2" fill={G4}/>
  <g transform="translate(-7 -43)"><Steam amb={amb}/></g>
 </g>
}
export function Stall({now:t,amb}:PlaceProps){
 const th=THEMES.cream, phase=amb*TAU, tomorrow=t>34;
 const wave=at([[3.56,-18],[4.6,20],[5.8,39],[7.2,74],[8.6,26],[10,2]],t);
 const hurry=tomorrow?0:smooth((t-7.68)/1.54);
 const satpam=at([[36,79],[37,42],[38.3,18],[38.91,-19],[39.65,8],[40.21,-29],[40.9,12]],t);
 const ditoX=704+643*hurry;
 return <g>
  <rect y={top} width="1080" height={tall} fill={th.wall}/>
  {list(29).map(i=><rect key={i} x={i*39} y="412" width="15" height="1000" fill={th.ring} opacity=".6"/>)}
  <Floor y={1370}/>
  <rect y="405" width="1080" height="23" fill={ISO.soil[2]}/>
  <rect x="98" y="473" width="801" height="185" rx="9" fill={ISO.soil[2]}/>
  <rect x="111" y="485" width="775" height="159" rx="5" fill={ISO.leaf[2]}/>
  <text x="499" y="591" fontSize="78" fill={WHITE} textAnchor="middle" style={bold()}>WARUNG BU YATI</text>
  <rect x="41" y="720" width="452" height="593" fill={ISO.soil[2]}/>
  <rect x="54" y="736" width="426" height="556" fill={ISO.water[0]}/>
  {list(5).map(i=><circle key={i} cx={106+i*77} cy={898+26*sin(i+phase*5)} r="52" fill={ISO.leaf[i%2]}/>)}
  <rect x="55" y="902" width="425" height="403" fill={ISO.leaf[1]}/>
  <rect x="55" y="813" width="425" height="19" fill={ISO.soil[1]}/>
  <rect x="245" y="732" width="20" height="552" fill={ISO.soil[1]}/>
  <g transform={tr(991,871)}>
   <circle r="72" fill={G4}/><g transform={tr(0,0,1,amb*360*61)}>
   {[0,120,240].map(r=><ellipse key={r} cy="-30" rx="16" ry="31" fill={G3} transform={'rotate('+r+')'}/>)}</g><circle r="13" fill={G2}/>
  </g>
  <Person ibu x={292} floor={1393} H={295} amb={amb} f={{lirik:1,tilt:4*sin(phase*8),mulut:tomorrow?"senyum":t<7?"datar":"nyengir",mata:tomorrow&&t>39.6?"sipit":"buka"}} arms={[117,wave]}/>
  <Person x={ditoX} floor={1420} H={245} amb={amb} step={hurry*PI*6}
   f={{lirik:-1,alis:tomorrow?.32:1,mata:!tomorrow&&t>5.75?"curiga":"buka",mulut:speech(t,4.93,5.52)||speech(t,5.89,7.05)||speech(t,38.95,39.7)||speech(t,40.18,40.81)?"o":tomorrow?"nyengir":"datar",tilt:tomorrow?3*sin(t*4):at([[3.56,0],[4.94,-12],[5.33,0],[6.89,9],[7.3,0]],t)}}
   arms={[tomorrow?180-satpam:protest(t),tomorrow?70+13*sin(phase*13):73]}/>
  <rect x="0" y="1182" width="481" height="193" fill={ISO.soil[1]}/>
  {list(8).map(i=><rect key={i} x={i*59} y="1200" width="52" height="152" fill={ISO.soil[0]}/>)}
  <rect y="1168" width="503" height="36" rx="5" fill={ISO.soil[2]}/>
  <g transform={tr(100,1148)}><Meal amb={amb}/></g>
  <g transform={tr(306+85*hurry,1148)}><Meal amb={amb+.12}/></g>
  {!tomorrow&&[0,1,2].map(i=>{
   const f=smooth((t-7.92-i*.49)/1.22);
   return f>0&&<g key={i} transform={tr(1220-(656-i*174)*f,1472+17*sin(f*18),.87)}>
    <rect x="-61" y="-153" width="122" height="113" rx="31" fill={[ISO.water[2],ISO.brass[0],ISO.leaf[2]][i]}/>
    {[-1,1].map(k=><g key={k} transform={tr(29*k,0)}><rect x="-17" y="-54" width="34" height="47" fill={G2}/><rect x="-23" y="-20" width="47" height="20" rx="9" fill={G1}/></g>)}
    <ellipse cy="-210" rx="92" ry="88" fill={i===1?G2:G1}/>
    <path d="M-87 -215Q0 -281 86 -215L67 -173Q0 -210 -87 -163Z" fill={i===2?ISO.brass[1]:G2}/>
   </g>
  })}
 </g>
}
function Spray({t,from,dx,dy}:{t:number;from:number;dx:number;dy:number}){
 return <>{list(6).map(i=>{
 const u=(t-from-i*.078)/.67;
 if(u<=0||u>=1)return null;
 return <ellipse key={i} transform={tr(315+u*(dx+32*sin(i)),1110+u*(dy+20*cos(i))-(45+8*cos(i))*4*u*(1-u),sin(PI*u)**.4,78*(2*u-1))} rx="9" ry="16" fill={ISO.water[1]}/>;
 })}</>
}
export function Basin({now:t,amb}:PlaceProps){
 const phase=amb*TAU, rise=plateLift(t),close=smooth((t-23.87)/.52);
 const enter=smooth((t-21.64)/1.17),mx=1330-537*enter;
 const wet=smooth((t-15.62)/.92), wob=t<18.8?0:sin((t-18.8)*10)*17*Math.exp(-(t-18.8)*1.19);
 const moveChicken=sin(t*5)*betweenTimes(t,11.31,14)*19;
 const x=779+10*rise,y=1161-60*rise;
 return <g>
  <rect y={top} width="1080" height={tall} fill={THEMES.sky.wall}/>
  <rect y={top} width="1080" height={445-top} fill={THEMES.cream.wall}/>
  {list(14).map(i=><g key={i} fill={WHITE} opacity=".66">
   <rect y={452+i*87} width="1080" height="4"/><rect x={i*87} y="452" width="4" height="1134"/>
  </g>)}
  <Floor y={1428}/>
  <rect y="445" width="1080" height="14" fill={ISO.water[0]}/>
  <rect x="30" y="510" width="298" height="135" rx="10" fill={G4}/>
  {list(6).map(i=><g key={i} transform={tr(68+i*45,580,1,13)}>
   <ellipse rx="26" ry="68" fill={G3}/><ellipse cx="-5" cy="-3" rx="24" ry="66" fill={WHITE}/><ellipse rx="15" ry="46" fill={G4}/>
  </g>)}
  <rect x="21" y="625" width="336" height="24" rx="5" fill={G2}/>
  <rect x="869" y="475" width="174" height="19" fill={ISO.soil[2]}/>
  {list(3).map(i=><g key={i} transform={tr(889+61*i,487,1,4*sin(phase*15+i))}>
   <rect x="-6" width="12" height="126" fill={G2}/><ellipse cy="125" rx="25" ry="35" fill={G3}/><ellipse cy="120" rx="20" ry="29" fill={G4}/>
  </g>)}
  <Person x={454} floor={1318} H={272} amb={amb} wet={wet}
   arms={[closeTap(t),75+17*sin(t*3)]} f={{lirik:t<17?-1:1,liriky:t<21?1:0,mulut:t>15.1&&t<17.2||t>21.94&&t<23.2?"o":"datar",alis:wet,tilt:at([[11,2],[13,-6],[15,5],[16.6,11],[18,-4],[21.7,4],[22.6,-8],[24,-3],[27,6]],t)}}/>
  {enter>0&&<Person ibu x={mx} H={270} floor={1222} amb={amb} step={enter*PI*5}
   arms={[128+14*rise,52-40*rise]} carryTo={t>25.32?{x,y}:undefined}
   f={{lirik:-1,liriky:1-rise,tilt:-5+6*rise,alis:1,mulut:speech(t,28.29,29.12)?"o":"datar"}}/>}
  <rect y="1195" width="1080" height="245" fill={ISO.wall[1]}/>
  <rect y="1184" width="1080" height="32" fill={ISO.metal[2]}/>
  {list(3).map(i=><g key={i} transform={tr(i*360+9,1225)}>
   <rect width="339" height="196" rx="9" fill={ISO.wall[0]}/><rect x="124" y="18" width="94" height="15" rx="7" fill={G2}/>
  </g>)}
  <path d="M100 1175V930Q100 848 200 848Q313 848 313 960" stroke={G3} fill="none" strokeWidth="48"/>
  <path d="M90 1175V930Q90 838 200 838Q303 838 303 960" stroke={G4} fill="none" strokeWidth="20"/>
  <rect x="277" y="933" width="72" height="41" rx="5" fill={G2}/>
  <g transform={tr(218,1136,1,-25+74*close)}>
   <rect x="-14" y="-64" width="28" height="94" rx="10" fill={G2}/>
   <circle cy="-59" r="23" fill={ISO.water[2]}/>
  </g>
  <rect x="85" y="1128" width="159" height="51" rx="8" fill={G3}/>
  {t<24.41&&<g transform={tr(314,972,1)+' scale('+(1-close)+' 1)'}>
   <rect x="-17" width="34" height="197" fill={ISO.water[0]}/>
   {list(5).map(i=><rect key={i} x={-9+10*(i%2)} y={(t*316+i*36)%154} width="7" height="31" rx="3" fill={WHITE}/>)}
  </g>}
  <g transform={tr(361+moveChicken,1143,.51,-4+moveChicken*.3)}><Chicken/></g>
  <path d="M58 1171H599L568 1268Q556 1298 516 1298H143Q100 1298 93 1271Z" fill={G3}/>
  <rect x="50" y="1164" width="553" height="38" rx="12" fill={G4}/>
  <Spray t={t} from={15.18} dx={135} dy={-62}/><Spray t={t} from={18.13} dx={461} dy={-45}/>
  {t<24.2&&list(7).map(i=><circle key={i} cx={317+sin(phase*19+i)*61} cy={1111-24*cos(phase*37+i)} r={5+i%3} fill={ISO.water[0]}/>)}
  <g transform={tr(x,y,.87,-4*rise)}><Plate bend={wob} dew={smooth((t-18.85)/.35)}/></g>
  {t>25.32&&[-1,1].map(k=><g key={k} opacity={1}><Tangan at={{x:x+k*125,y:y-k*9}} u={137}/></g>)}
 </g>
}
function betweenTimes(t:number,a:number,b:number){return ramp(t,a)*ramp(b,t)}
export function Macro({now:t,amb}:PlaceProps){
 const z=smooth((t-30.64)/1.1),reveal=smooth((t-32.62)/.57);
 return <g>
  <rect width="1080" y={top} height={tall} fill={THEMES.mint.wall}/>
  <g transform={tr(555,1950,9+z+smooth((t-32.32)/.66),2*sin(amb*TAU*4))}><Leaf/></g>
  <g transform={tr(507,1049,.28+.72*z)}>
   <circle r="355" fill={ISO.water[1]}/><circle cx="-12" cy="-11" r="334" fill={ISO.water[0]}/>
   <ellipse cx="-158" cy="-211" rx="93" ry="30" transform="rotate(-36 -158 -211)" fill={WHITE} opacity=".72"/>
   {list(20).map(i=><circle key={i} cx={269*cos(amb*TAU+i)} cy={257*sin(amb*TAU+i)} r={6+6*hash(i)} fill={WHITE} opacity=".42"/>)}
   {list(7).map(i=><g key={i} transform={tr(i?184*cos(i*PI/3+t*.41):0,i?176*sin(i*PI/3+t*.41):0,reveal*(i?.69:1.05),25*sin(t*4+i)+i*33)}>
    <path d={'M48 0q23 '+(34*sin(t*10+i))+' 47 1t40 1'} fill="none" stroke={ISO.organ[2]} strokeWidth="7" strokeLinecap="round"/>
    <rect x="-75" y="-41" width="150" height="82" rx="41" fill={ISO.organ[2]}/>
    <rect x="-75" y="-41" width="142" height="72" rx="36" fill={ISO.organ[1]}/>
    {[-1,0,1].map(k=><ellipse key={k} cx={k*32} cy={-4+10*sin(k*2)} rx="11" ry="7" fill={ISO.organ[0]}/>)}
   </g>)}
  </g>
 </g>
}
