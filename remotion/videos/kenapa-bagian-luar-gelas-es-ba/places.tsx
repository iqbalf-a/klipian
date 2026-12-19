import {G1,G2,G4,ISO,THEMES,WHITE} from "../../src/design/index.ts";

const list=(n:number)=>Array.from({length:n},(_,i)=>i);
const tr=(x:number,y:number,s=1,r=0)=>'translate('+x+' '+y+') rotate('+r+') scale('+s+')';
const {sin,cos}=Math;
const top=-700,tall=4600;
import {Actor,Tangan} from "./cast.tsx";
import {TAU,ramp,smooth,hash,win,type PlaceProps} from "./bits.tsx";
import {at} from "./plan.ts";

function Drop({x,y,r}:{x:number;y:number;r:number}){
 return <g transform={tr(x,y,r)}>
  <ellipse rx="1" ry="1.14" fill={ISO.water[1]}/><ellipse cy="-.14" rx=".89" ry=".89" fill={ISO.water[0]}/>
  <ellipse cx="-.32" cy="-.45" rx=".33" ry=".19" transform="rotate(-30)" fill={WHITE}/>
 </g>
}
// B44. Tapered tumbler construction from the candy episode, with a thick foot and an open rim.
export function Glass({t,x,y,s,wet=0,syrup=false}:{t:number;x:number;y:number;s:number;wet?:number;syrup?:boolean}){
 return <g transform={tr(x,y,s)}>
  <ellipse cy="-2" rx="137" ry="20" fill={G2} opacity=".18"/>
  <path d="M-160 -424L160 -424L131 -13Q130 8 0 8Q-130 8 -131 -13Z" fill={ISO.water[1]} opacity=".78"/>
  <path d="M-151 -424H151L122 -28Q0 -9 -122 -28Z" fill={G4}/>
  <path d="M-112 -422H100L82 -33H-86Z" fill={ISO.water[0]} opacity=".39"/>
  <ellipse cy="-424" rx="160" ry="26" fill={WHITE}/>
  <ellipse cy="-424" rx="147" ry="19" fill={ISO.water[0]}/>
  <ellipse cy="-420" rx="131" ry="13" fill={G4}/>
  {syrup&&<g>
    <path d="M-142 -329H142L121 -28Q0 -9 -121 -28Z" fill={ISO.organ[1]}/>
    <ellipse cy="-329" rx="142" ry="19" fill={ISO.organ[0]}/>
    {[-1,0,1].map(i=><g key={i} transform={tr(i*77,-341+7*sin(i+t*4),1,18*sin(i+t))}><rect x="-32" y="-32" width="64" height="68" rx="11" fill={G4}/><rect x="-32" y="-32" width="58" height="55" rx="11" fill={WHITE}/></g>)}
  </g>}
  <path d="M-138 -388L-111 -382L-92 -53L-114 -56Z" fill={WHITE} opacity=".76"/>
  <path d="M112 -377L131 -381L113 -116L99 -115Z" fill={WHITE} opacity=".55"/>
  <path d="M-101 -17Q0 -5 101 -17" fill="none" stroke={WHITE} strokeWidth="5"/>
  {wet>0&&list(26).map(i=><Drop key={i} x={-93+i%5*44+hash(i)*16} y={-378+Math.floor(i/5)*55+hash(52+i)*26+sin(i+t*2)*3+wet*19} r={(6+hash(i+71)*9)*ramp(wet,hash(i+20)*.63,.36)}/>)}
  {wet>0&&<Drop x={27} y={-262+wet*221} r={21*wet}/>}
 </g>
}
export function Coaster({x,y,s}:{x:number;y:number;s:number}){
 return <g transform={tr(x,y,s)}>
  <ellipse cy="11" rx="183" ry="38" fill={ISO.soil[2]}/><ellipse rx="183" ry="38" fill={ISO.brass[0]}/>
  <ellipse rx="162" ry="30" stroke={ISO.brass[2]} strokeWidth="4" fill="none"/>
 </g>
}
function Book({wet}:{wet:number}){
 return <g transform="translate(737 1202) rotate(-9)">
  <rect x="-253" y="-145" width="506" height="302" rx="18" fill={ISO.brass[2]}/>
  {[-1,1].map(k=><g key={k} transform={`scale(${k} 1)`}>
   <path d="M2 -126 Q123 -150 239 -130 V137 Q135 117 2 140Z" fill={WHITE}/>
  </g>)}
  <path d="M-208 60L-118 -60L-20 60ZM29 48L105 -24L204 48Z" fill={ISO.leaf[0]}/>
  <circle cx="161" cy="-68" r="34" fill={ISO.brass[0]}/>
  {[-1,1].map(k=><rect key={k} x={k*112-89} y="78" width="169" height="10" rx="5" fill={ISO.water[0]}/>)}
  <ellipse cx="-206" cy="56" rx={93*wet} ry={65*wet} fill={ISO.water[1]} opacity=".44"/>
 </g>
}
export function Paper({now:t}:PlaceProps){
 const wet=smooth((t-12.2)/2.8),y=at([[10.11,907],[11.56,907],[12.17,1175],[12.29,1167],[12.46,1175]],t);
 return <g>
  <rect width="1080" y={top} height={tall} fill={THEMES.cream.wall}/>
  <rect y="930" width="1080" height="2300" fill={ISO.soil[0]}/>
  {list(13).map(i=><rect key={i} y={956+i*136} width="1080" height="5" fill={ISO.soil[1]} opacity=".42"/>)}
  <ellipse cx={350+wet*49} cy="1197" rx={wet*184} ry={wet*45} fill={ISO.water[0]}/>
  <Book wet={smooth((t-13.8)/1.49)}/>
  <Glass t={t} x={284} y={y} s={1.07} wet={.65+.34*sin(t*3)} syrup/>
  <g transform={tr(61,y-128+smooth((t-12.27)/.4)*460,1,-8)} opacity={1-smooth((t-12.29)/.28)}>
    <rect x="-220" y="-64" width="270" height="128" rx="60" fill={ISO.brass[0]}/>
    <Tangan at={{x:71,y:0}} u={347}/>
  </g>
  {t>14&&list(3).map(i=><ellipse key={i} cx={326+i*26} cy="1198" rx={10+((t+i*.37)%1)*63} ry={4+((t+i*.37)%1)*18} stroke={WHITE} fill="none" strokeWidth="4" opacity={1-((t+i*.37)%1)}/>)}
 </g>
}

function Studio({amb}:{amb:number}){
 const p=amb*TAU;
 return <g>
  <rect width="1080" y={top} height={tall} fill={THEMES.mint.wall}/>
  <rect x="67" y="442" width="406" height="383" rx="15" fill={ISO.soil[1]}/>
  <rect x="86" y="461" width="368" height="345" fill={THEMES.sky.wall}/>
  {list(4).map(i=><g key={i} transform={tr(150+i*72+35*sin(p*4+i),529+i%2*132)}>
    <ellipse rx="50" ry="17" fill={WHITE}/><circle cy="-9" r="23" fill={WHITE}/>
  </g>)}
  <rect x="261" y="450" width="17" height="364" fill={ISO.soil[1]}/>
  <rect x="67" y="616" width="406" height="16" fill={ISO.soil[1]}/>
  <rect x="641" y="704" width="360" height="21" rx="6" fill={ISO.soil[1]}/>
  {list(7).map(i=>{
    const h=116+hash(i+6)*89;
    return <g key={i} transform={tr(655+i*31,704-h)}>
     <rect width="30" height={h} rx="4" fill={[ISO.water[1],ISO.brass[0],ISO.leaf[1],ISO.soil[1]][i%4]}/>
     <rect x="3" y="24" width="24" height="11" fill={WHITE}/>
    </g>
  })}
  <g transform="translate(930 642)">
   <circle r="62" fill={G2}/><circle r="53" fill={WHITE}/>
   <path d="M-27 -12L0 0V-39" strokeWidth="8" stroke={G1} fill="none"/>
   <path d="M0 6V-46" strokeWidth="4" stroke={ISO.water[1]} transform={`rotate(${p*48})`}/>
  </g>
 </g>
}
export function Desk({now:t,amb}:PlaceProps){
 const p=amb*TAU,end=t>=40,early=t<14,laugh=t>=4.62&&t<6.88;
 const speak=(t>6.9&&t<9.21||t>43.56&&t<43.97||t>44.4&&t<45.34)&&sin(22*t)>-.42;
 const reach=win(t,24.28,25.3,.45)+win(t,27.55,28.53,.45);
 const wipe=win(t,29.45,31.34,.3);
 const point=win(t,6.86,9,.44)+win(t,43.49,45.36,.36);
 const z=at([[3,0],[5,.8],[6.7,0],[7.9,-1],[8.3,0],[25,0],[26,1],[28,-1],[29,0],[32,0],[33,1],[34,0],[41,0],[42,1],[43,0]],t);
 return <g>
  <Studio amb={amb}/>
  <Actor bram x={297} y={921+5*sin(p*16)} h={304} arms={[2+.12*sin(p*8),.99-.7*reach+.13*cos(p*15)]}
    f={{lirik:1,liriky:early?0:1,mata:end&&t>44?"sipit":"buka",tilt:5*sin(p*11),mulut:early?"nyengir":"senyum"}}/>
  <Actor x={786+z*13-wipe*at([[29.45,0],[29.97,153],[30.29,153],[30.69,15],[31.2,15],[31.65,0]],t)} y={974+6*sin(p*17)+(laugh?14*sin(t*17):0)-(end?18*point:0)} h={244}
    arms={[wipe>0?NaN:2.07+1.11*point+.7*wipe+.15*sin(p*17),1.05-(end?point*1.68:0)+.2*cos(p*13)]}
    f={{lirik:-1,liriky:early?0:1,mata:laugh?"sipit":end||t>32.4?"cerah":early&&t>7?"curiga":"buka",tilt:z*8+4*sin(t*3),alis:point,mulut:laugh?"tawa":speak||t>32.37&&t<34.6||end&&t<43?"o":early?"senyum":"datar"}}/>
  <rect y="1195" width="1080" height="1700" fill={ISO.soil[0]}/>
  <rect y="1338" width="1080" height="1650" fill={ISO.soil[1]}/>
  {list(7).map(i=><rect key={i} x={36+i*160} y="1370" width="6" height="700" fill={ISO.soil[2]} opacity=".37"/>)}
  <rect y="1333" width="1080" height="24" fill={ISO.soil[2]}/>
  {early?<g>
    <Coaster x={542} y={1253} s={.47}/><Glass t={t} x={542} y={1250} s={.43}/>
  </g>:<g>
   {[0,1].map(i=>{
     const a=24.2+i*.74,u=smooth((t-a)/.72),x=411+242*i;
     return <g key={i} opacity={ramp(t,a,.16)}>
      <Glass t={t} x={x-102*(1-u)} y={1257-(1-u)*112} s={.46} wet={i?(.5*(1-ramp(t,30.5,.35))+smooth((t-32.37)/2.1)):0}/>
     </g>
   })}
   {wipe>0&&<g transform={tr(at([[29.45,723],[29.97,408],[30.29,418],[30.69,649],[31.2,650],[31.65,712]],t),1156+sin(t*19)*39,wipe,3*sin(t*12))}>
    <rect x="0" y="-20" width={at([[29.45,0],[29.97,161],[30.29,152],[30.69,63],[31.2,62],[31.65,0]],t)} height="52" rx="23" fill={ISO.brass[0]}/>
    <rect x="-76" y="-94" width="152" height="190" rx="19" fill={WHITE}/>
    <rect x="-60" y="-94" width="14" height="190" fill={ISO.water[0]}/>
    <Tangan at={{x:35,y:0}} u={234}/>
   </g>}
   {end&&<Coaster x={at([[41,208],[44.4,208],[45.35,472]],t)} y={1282} s={.5}/>}
  </g>}
 </g>
}
export function Dew({now:t,amb}:PlaceProps){
 const wet=smooth((t-37)/2.46);
 return <g>
  <rect width="1080" y={top} height={tall} fill={THEMES.mint.wall}/>
  <rect width="1080" y="1430" height="1650" fill={ISO.soil[0]}/>
  <Glass x={550} y={1462} t={t} s={2.14} wet={wet}/>
  {list(24).map(i=>{
    const u=smooth((t-35.68-hash(i)*1.52)/1.75),k=i%2?1:-1;
    return <g opacity={1-u*u} key={i}><Drop x={540+k*(556-413*u)} y={653+hash(i+4)*629+sin(i+amb*TAU*25)*26} r={6+u*7}/></g>
  })}
 </g>
}
