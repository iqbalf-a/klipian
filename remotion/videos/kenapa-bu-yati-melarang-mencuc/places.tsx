import {WHITE,SKIN_A,YELLOW,HOT1,HOT2,RED,STEAM,ISO,NAVY,lighten,darken} from "../../src/design/index.ts";
import {Cast,Hand,Herb,Chicken,Bowl,Splash,ink,teal,cream,leaf,forest,aqua,wood,seq,tr,sin,cos,PI} from "./art.tsx";
import {arms,move,between,talk} from "./plan.ts";

function Table({y=1340}:{y?:number}){
 return <g transform={tr(0,y)}>
 <rect width="1080" height="780" fill={wood}/><rect width="1080" height="107" fill={HOT1}/>
 <rect y="107" width="1080" height="35" fill={darken(wood,.65)}/>
 {seq(9).map(k=><rect key={k} x={k*144-80} y="142" width="129" height="600" fill={lighten(wood,.17)}/>)}
 </g>
}
function SpiceWall({t,sun=false}:{t:number;sun?:boolean}){
 return <g>
 <rect width="1080" height="1920" fill={sun?cream:lighten(teal,.74)}/>
 {seq(9).map(k=><g key={k}><rect x={k*139} width="4" height="1600" fill={WHITE} opacity=".44"/>
 <rect y={k*139} width="1080" height="4" fill={WHITE} opacity=".44"/></g>)}
 <rect x="46" y="432" width="547" height="648" rx="29" fill={teal}/>
 <rect x="69" y="455" width="501" height="602" rx="14" fill={STEAM}/>
 <circle cx={181+6*sin(t)} cy={606+9*cos(t)} r="83" fill={YELLOW}/>
 {seq(5).map(k=><circle key={k} cx={138+87*k} cy={920+46*sin(t*2+k)} r="68" fill={ISO.leaf[1]}/>)}
 <rect x="307" y="438" width="25" height="605" fill={teal}/><rect x="56" y="739" width="534" height="29" fill={teal}/>
 {seq(3).map(i=><g key={i} transform={tr(702+128*i,641)}>
 <rect x="-47" y={-101-30*i} width="94" height={101+30*i} rx="18" fill={WHITE}/>
 <rect x="-47" y={-76-20*i} width="94" height={76+20*i} rx="14" fill={[HOT2,leaf,YELLOW][i]}/>
 <rect x="-48" y={-120-30*i} width="96" height="27" rx="8" fill={wood}/>
 <rect x="-30" y="-74" width="13" height="51" rx="6" fill={WHITE} opacity=".6"/></g>)}
 <rect x="610" y="641" width="470" height="40" rx="10" fill={wood}/>
 {seq(4).map(i=><g key={i} transform={tr(913+47*sin(t*2+i),1100-((t*77+i*91)%370))}><ellipse rx="38" ry="62" fill={WHITE} opacity=".38"/></g>)}
 <rect x="799" y="1065" width="303" height="282" rx="44" fill={NAVY}/><rect x="776" y="1050" width="337" height="55" rx="17" fill={teal}/>
 </g>
}
function Tap({t,on,turn}:{t:number;on:number;turn:number}){
 return <g>
 <rect x="-36" y="694" width="231" height="622" rx="52" fill={teal}/>
 <rect x="-36" y="703" width="205" height="592" rx="39" fill={lighten(teal,.33)}/>
 <rect x="-39" y="666" width="247" height="66" rx="22" fill={NAVY}/>
 {seq(3).map(k=><rect key={k} x="-20" y={779+k*59} width="164" height="23" rx="10" fill={teal}/>)}
 <path d="M168 1040H312Q341 1040 341 1069V1102" fill="none" stroke={NAVY} strokeWidth="62"/>
 <path d="M168 1030H312Q334 1030 334 1069V1102" fill="none" stroke={teal} strokeWidth="36"/>
 <rect x="297" y="1076" width="94" height="60" rx="11" fill={NAVY}/>
 <g transform={tr(222,1021,.75,-90+turn*90)}><rect x="-25" y="-25" width="166" height="50" rx="25" fill={RED}/><circle r="33" fill={HOT2}/></g>
 {on>0&&<g transform={'translate(345 1136) scale('+on+' 1)'}><rect x="-22" width="44" height="165" fill={aqua}/>
 {seq(4).map(i=><rect key={i} x="-11" y={(t*442+i*75)%117} width="11" height="39" rx="5" fill={WHITE}/>)}</g>}
 </g>
}
function Counter({t}:{t:number}){
 return <g>
 <rect width="1080" height="1920" fill={cream}/>
 <rect y="550" width="1080" height="800" fill={STEAM}/>
 {seq(9).map(k=><path key={k} transform={tr(k*142,730+76*cos(k))} fill={lighten(teal,.28)} d="M-150 400V0L0 -90L150 0V400Z"/>)}
 {seq(10).map(k=><g key={k} transform={tr(k*112,0)}>
 <rect width="113" height={477+10*sin(t*4+k)} rx="52" fill={k%2?RED:WHITE}/></g>)}
 {seq(4).map(k=><g key={k} transform={tr(87+153*k,870+32*sin(k*4+t*4),.409+.016*k,6*sin(t+k))}>
 <rect x="-160" y="110" width="320" height="650" rx="144" fill={[teal,HOT2,YELLOW,RED][k]}/>
 <rect x="-140" y="-149" height="314" width="280" rx="124" fill={SKIN_A}/>
 <path d="M-145 12V-70Q-140 -224 10 -179Q170 -165 145 8Q56 -16 29 -82Q-43 -19 -145 12" fill={ink}/>
 {[-1,1].map(x=><g key={x}><ellipse cx={x*58} cy="49" rx="23" ry="31" fill={ink}/><circle cx={x*58-6} cy="39" r="7" fill={WHITE}/><ellipse cx={x*95} cy="89" rx="20" ry="10" fill={ISO.organ[0]}/></g>)}
 <path d="M-28 100Q0 111 28 100Q0 143 -28 100" fill={ink}/>
 </g>)}
 <g transform={tr(830,787,.99,2*sin(t*4))}><Cast ibu t={t} look={-1} left={[-229,322+32*sin(6*t)]}/></g>
 <g transform={tr(288,595,.9)}>
 <rect x="-10" y="-216" width="20" height="224" fill={NAVY}/>
 <circle r="110" fill={teal}/><circle r="95" fill={cream}/>
 <g transform={tr(0,0,1,t*320)}>{seq(3).map(k=><ellipse key={k} transform={tr(0,0,1,k*120)} cy="-48" rx="21" ry="45" fill={HOT2}/>)}</g><circle r="22" fill={NAVY}/></g>
 <Table y={1190}/>
 <g transform={tr(534-194*move(t,8.5,10.26),1143,.68)}><Bowl salad sway={3*sin(7*t)}/></g>
 <path d={'M-60 1300L'+(117+65*move(t,8.5,9.85))+' 1190'} stroke={SKIN_A} strokeWidth="72" strokeLinecap="round"/>
 <Hand x={117+65*move(t,8.5,9.85)} y={1190}/>
 </g>
}
function WashStation({t,day}:{t:number;day:boolean}){
 const reach=arms.shut(t),enter=move(t,21.54,22.58),close=move(t,23.94,24.35);
 const morning=between(t,37.09,40.43),stop=move(t,38.58,39.17);
 const x=day?442:510-128*enter,y=734+29*enter;
 const right=day?([225,265-309*stop] as [number,number]):([129,455] as [number,number]);
 return <g><SpiceWall t={t} sun={day}/>
 <g transform={tr(x,y,1-.14*enter)}>
 <Cast t={t} wet={day?0:move(t,15.49,16.6)} tilt={day?-7*stop:9*sin(t*3)+7*enter}
 worry={day?0:move(t,15,16)} look={day?-1:sin(2*t)}
 left={day?[-109,499]:[-139-28*reach,443-148*reach]} right={right} stop={day&&stop>.55?1:0}
 say={day?talk(t,38.94,39.73)+talk(t,40.15,40.79):0}/>
 </g>
 {day&&<g transform={tr(846,853,.74,-4+4*sin(t*4))}><Cast ibu t={t} look={-1} tilt={-8}/></g>}
 {!day&&enter>0&&<g transform={tr(1350-546*enter,818,.88,-6*enter)}><Cast ibu t={t} look={-1} worry={1} left={[-184,289]}/></g>}
 <Table y={1290}/><Tap t={t} turn={day?1-morning:close} on={day?morning:1-close}/>
 {!day?<g transform={tr(362,1259,.79,4*sin(t*6))}><Chicken/></g>:<Hand x={350+10*sin(t*9)} y={1193} r={-40}/>}
 <rect x="27" y="1307" width="619" height="246" rx="64" fill={teal}/><rect x="1" y="1281" width="682" height="62" rx="27" fill={lighten(teal,.45)}/>
 {!day&&<g transform={tr(864,1268,.66)}><Bowl salad sway={3*sin(t*5)}/></g>}
 {!day&&<><Splash t={t-14.98} x={336} y={1207} toX={481} toY={1113}/>
 <Splash t={t-17.59} x={343} y={1203} toX={864} toY={1150}/></>}
 {seq(7).map(k=><circle key={k} cx={350+119*sin(k*7)} cy={1260-50*(1+sin(t*11+k))} r={9*(day?morning:1-close)} fill={aqua}/>)}
 </g>
}
export function Dew({t}:{t:number}){
 const grow=move(t,30.45,32.38),reveal=move(t,32.67,33.28);
 return <g>
 <rect width="1080" height="1920" fill={forest}/>
 <g transform={tr(470,1978,10.2,3*sin(t))}><Herb/></g>
 <g transform={tr(510,982,1+grow*1.65)}>
 <circle r="197" fill={NAVY}/><circle cy="-8" r="190" fill={aqua}/>
 <circle cx="-16" cy="-24" r="163" fill={lighten(aqua,.43)}/>
 <ellipse cx="-105" cy="-111" rx="46" ry="14" transform="rotate(-28 -105 -111)" fill={WHITE}/>
 {seq(13).map(i=><circle key={i} cx={132*sin(i*3+t*.86)} cy={134*cos(i*3+t*.86)} r={3+2*sin(i+t*4)} fill={WHITE}/>)}
 {seq(7).map(k=><g key={k} transform={tr(k?104*sin(k*PI/3+t*.4):0,k?99*cos(k*PI/3+t*.4):0,reveal*(k?.68:1.26),k*60+19*sin(4*t+k))}>
 <path d={'M-23 0 q-18 '+(26*sin(t*9+k))+' -35 1t-23 1'} stroke={ink} strokeWidth="4" fill="none"/>
 <rect x="-38" y="-19" rx="19" width="76" height="38" fill={darken(RED,.35)}/><rect x="-38" y="-19" rx="17" width="72" height="32" fill={RED}/>
 {[-1,0,1].map(n=><ellipse key={n} cx={n*18} cy={-2+4*cos(k+n)} rx="6" ry="4" fill={HOT1}/>)}</g>)}</g></g>
}
export function Place({i,t}:{i:number;t:number}){
 if(i===2)return <Counter t={t}/>;
 if(i===3||i===5||i===8)return <WashStation t={t} day={i===8}/>;
 if(i===7)return <Dew t={t}/>;
 if(i===4){
 const hit=move(t,18.44,19.09),nod=hit*14*sin((t-18.72)*9)*Math.exp(-Math.max(0,t-19)*.61);
 return <g><SpiceWall t={t}/><Table/>
 <g transform={tr(514,1173,1.58)}><Bowl salad sway={nod}/></g>
 <g transform={tr(94+413*hit,602+321*hit*hit+nod*2,.96)}>
 <ellipse rx="43" ry={59-18*hit} fill={aqua}/><circle cx="-17" cy="-10" r="12" fill={WHITE}/></g></g>
 }
 const grab=arms.pull(t),stop=move(t,27.58,28.27);
 if(i===6)return <g>
 <rect width="1080" height="1920" fill={lighten(HOT1,.63)}/>
 {seq(11).map(k=><rect key={k} x={103*k} y="385" width="92" height={150+10*sin(t*3+k)} rx="44" fill={k%2?HOT2:RED}/>)}
 <rect x="27" y="612" width="408" height="478" rx="20" fill={wood}/>
 <rect x="44" y="629" width="374" height="444" rx="10" fill={forest}/>
 {seq(3).map(k=><g key={k} transform={tr(127,744+123*k,.34,10*sin(t+k))}><Herb/>
 <rect x="239" y="-130" width={468-k*72} height="32" rx="16" fill={cream}/>
 <rect x="239" y="-54" width={379-k*78} height="26" rx="13" fill={YELLOW}/></g>)}
 <g transform={tr(666,796,1.09,-5+5*stop)}><Cast ibu t={t} look={-1+stop} worry={1} say={talk(t,28.27,29.16)} left={[-205+148*grab,449]} right={[231,241-174*stop]} stop={1}/></g>
 <Table/><g transform={tr(293+140*grab,1264-49*grab,.9)}>
 <Bowl salad sway={5*sin(t*7)}/><Hand x={186} y={55} r={-69}/></g></g>;
 return <g><SpiceWall t={t}/>
 <g transform={tr(760,808,.91,-3)}><Cast ibu t={t} look={-1} worry={.76} right={[234,127]} stop={1}/></g>
 <g transform={tr(292,807,1.03,7*sin(t*3))}><Cast t={t} say={talk(t,4.9,5.51)+talk(t,5.88,7.06)} worry={1} look={1} right={[211,arms.protest(t)]} stop={1}/></g>
 <Table/><g transform={tr(526,1275-move(t,6.2,7.5)*33,.86)}><Bowl/></g></g>
}
