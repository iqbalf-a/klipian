import {ISO,ISO_VIVID,WHITE,NAVY,RED,BLUSH,COFFEE,HOT1,HOT2,YELLOW,SKIN_A,SKIN_B,STEAM,mixTone,darken,lighten} from "../../src/design/index.ts";
import {move} from "./plan.ts";
export const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
export const tr=(x:number,y:number,s=1,r=0)=>'translate('+x+' '+y+') rotate('+r+') scale('+s+')';
export const ink=darken(NAVY,.38), teal=mixTone(ISO.water[2],ISO.leaf[2],.45),cream=lighten(HOT1,.78),pink=ISO.organ[0],leaf=ISO_VIVID.leaf[1],forest=darken(leaf,.58),aqua=ISO_VIVID.water[1],wood=mixTone(COFFEE,HOT2,.5);
export const {sin,cos,PI}=Math;
export function Hand({x,y,r=0,open=false}:{x:number;y:number;r?:number;open?:boolean}){
 return <g transform={tr(x,y,1,r)}>
 {open&&[-3,-1,1,3].map(k=><rect key={k} x={k*11-12} y={-110+5*Math.abs(k)} width="23" height="110" rx="12" fill={SKIN_A} transform={'rotate('+k*3+')'}/>)}
 <ellipse rx="51" ry="49" fill={SKIN_B}/><ellipse cy="-7" rx="49" ry="46" fill={SKIN_A}/>
 <ellipse cx="-44" cy="-15" rx="17" ry="33" fill={SKIN_A} transform="rotate(-33 -44 -15)"/>
 </g>
}
type Person={t:number;ibu?:boolean;say?:number;worry?:number;look?:number;tilt?:number;wet?:number;left?:[number,number];right?:[number,number];stop?:number};
export function Cast({t,ibu=false,say=0,worry=0,look=0,tilt=0,wet=0,left=[-157,415],right=[157,415],stop=0}:Person){
 const lift=5*sin(t*3),shirt=ibu?HOT2:teal,scarf=darken(RED,.79),blink=((t+(ibu?1.3:2.5))%3.7)<.125;
 return <g>
 <path d="M-173 597L-150 284Q-148 196 -62 185H62Q148 196 150 284L173 597Z" fill={shirt}/>
 <path d="M96 203Q150 214 150 300L173 597H100Z" fill={darken(shirt,.72)}/>
 <g transform={tr(0,lift)}>
 <rect x="-46" y="112" width="92" height="119" rx="45" fill={SKIN_B}/>
 {!ibu&&<><path d="M-115 566L-92 276H92L115 566Z M-89 282L-109 201H-78L-53 282M89 282L109 201H78L53 282" fill={YELLOW}/>
 {seq(7).map(k=><rect key={k} x={-84+k*26} y="278" width="10" height="271" fill={HOT1}/>)}
 <rect x="-66" y="385" width="132" height="93" rx="21" fill={HOT2}/>
 {seq(7).map(k=><ellipse key={k} cx={62*sin(k*31)} cy={316+15*k} rx={wet*(11+5*cos(k))} ry={wet*(14+6*cos(k))} fill={wood}/>)}</>}
 <g transform={tr(0,0,1,tilt)}>
 {ibu?<><path d="M-199 212Q-182 126 -179 -19C-180 -259 170 -272 177 -21Q184 148 210 206L59 287Q-50 255 -199 212" fill={scarf}/>
 <path d="M-198 211Q-117 216 79 159L-37 247Z" fill={RED}/>
 <path d="M-70 146Q68 220 181 171L206 211L58 288Z" fill={darken(scarf,.68)}/>
 <circle cx="83" cy="219" r="18" fill={YELLOW}/><circle cx="78" cy="214" r="7" fill={WHITE}/></>:
 <>{[-1,1].map(k=><g key={k}><circle cx={k*143} cy="47" r="38" fill={SKIN_A}/><circle cx={k*148} cy="50" r="17" fill={SKIN_B}/></g>)}</>}
 <rect x="-148" y="-119" width="296" height="295" rx={ibu?145:125} fill={SKIN_B}/>
 <rect x="-148" y="-122" width="281" height="282" rx={ibu?137:119} fill={SKIN_A}/>
 {ibu?<path d="M-159 10Q-160 -178 0 -160Q165 -163 151 12Q47 -27 -1 -101Q-56 -25 -159 10" fill={scarf}/>:
 <><path d="M-146 34L-166 -41Q-184 -105 -130 -119Q-140 -188 -43 -169Q10 -230 56 -166Q149 -200 137 -132Q203 -103 146 25L110 -52Q41 -25 -69 -56L-120 -40Z" fill={ink}/>
 <path d="M-119 -115Q-95 -156 -34 -137Q-1 -189 43 -151Q-13 -155 -18 -116Q-65 -139 -119 -115" fill={NAVY}/></>}
 {[-1,1].map(k=><g key={k} transform={tr(k*65,32)}>
 <ellipse cx={k*32} cy="54" rx="25" ry="13" fill={BLUSH}/>
 <g transform={tr(0,-47-worry*10,1,k*(ibu?18:-17)*worry)}><rect x="-34" y="-7" width="68" height={ibu?12:18} rx="9" fill={ink}/></g>
 <g transform={tr(look*9,4)+' scale(1 '+(blink?.12:1)+')'}>
 <ellipse rx="29" ry="37" fill={ink}/><circle cx="-9" cy="-14" r="9" fill={WHITE}/><circle cx="10" cy="11" r="4" fill={WHITE}/>
 </g></g>)}
 <ellipse cy="74" rx="13" ry="8" fill={SKIN_B}/>
 <g transform={tr(0,113,1,0)}>
 {say>.04?<><ellipse rx={19+13*say} ry={7+25*say} fill={ink}/><ellipse cy={4+14*say} rx={11+7*say} ry={3+6*say} fill={BLUSH}/></>:<path d={worry>.45?'M-30 9Q0 -25 30 9Q0 -3 -30 9':'M-35 -8Q0 7 35 -8Q0 43 -35 -8'} fill={ink}/>}</g>
 </g></g>
 {[left,right].map(([x,y],i)=>{
 const k=i*2-1, elbow=k*(185+Math.max(0,284-y)*.24);
 const path='M'+k*112+' '+(257+lift)+' Q'+elbow+' '+(y<240?385:297)+' '+x+' '+y;
 return <g key={i}><path d={path} stroke={SKIN_B} strokeWidth="66" strokeLinecap="round" fill="none"/>
 <path d={path} stroke={SKIN_A} strokeWidth="56" strokeLinecap="round" fill="none"/>
 <ellipse cx={k*133} cy={271+lift} rx="54" ry="65" fill={shirt} transform={'rotate('+(-k*31)+' '+k*133+' 271)'}/>
 <Hand x={x} y={y} r={k*13} open={stop===k}/></g>
 })}
 </g>
}
export function Chicken(){
 return <g>
 <path d="M54 15L163 -98C143 -133 192 -166 213 -125C258 -134 266 -77 218 -78L125 61Z" fill={WHITE}/>
 <path d="M-197 -89Q-136 -165 -31 -106Q53 -65 122 -86Q164 -96 187 -28Q210 12 166 33C44 62 53 156 -111 139C-238 122 -266 -25 -197 -89" fill={pink}/>
 <path d="M-227 32Q-65 126 57 24Q117 -16 194 -12Q206 23 166 33C44 62 53 156 -111 139Q-205 128 -227 32" fill={BLUSH}/>
 <ellipse cx="-114" cy="-69" rx="64" ry="17" transform="rotate(-14 -114 -69)" fill={lighten(pink,.42)}/>
 {seq(12).map(k=><ellipse key={k} cx={-146+k%6*46} cy={-21+33*Math.floor(k/6)+12*sin(k)} rx="8" ry="5" fill={BLUSH}/>)}
 </g>
}
export function Herb(){
 return <g><path d="M0 0Q-104 -68 -8 -226Q102 -131 0 0" fill={leaf}/>
 <path d="M0 0L-8 -226Q102 -131 0 0" fill={forest}/>
 <path d="M-4 7L-3 -70L-43 -112L-3 -81L-4 -123L-32 -157L-4 -134L-7 -203L1 -150L27 -174L2 -141L4 -92L38 -122L4 -83L4 7" fill={ISO.leaf[0]}/></g>
}
export function Bowl({salad=false,sway=0}:{salad?:boolean;sway?:number}){
 return <g>
 <ellipse cy="-18" rx="283" ry="81" fill={lighten(teal,.6)}/>
 {salad?<>{[-67,-34,0,39,63].map((r,i)=><g key={r} transform={tr((i-2)*42,-6,.92+.16*sin(i),r+sway*(1+i*.12))}><Herb/></g>)}
 {[-1,1].map(k=><g key={k}><circle cx={k*106} cy="-32" r="54" fill={RED}/><ellipse cx={k*106-13} cy="-58" rx="21" ry="9" fill={lighten(RED,.56)}/></g>)}</>:
 <g transform={tr(-18,-83,.96,-9)}><Chicken/></g>}
 <path d="M-283 -21Q0 51 283 -21Q234 132 72 132H-72Q-234 132 -283 -21" fill={WHITE}/>
 <path d="M283 -21Q234 132 72 132H-42Q146 111 178 0Z" fill={STEAM}/>
 <path d="M-275 2Q0 76 275 2L262 26Q0 98 -262 26Z" fill={teal}/>
 </g>
}
export function Splash({t,x,y,toX,toY}:{t:number;x:number;y:number;toX:number;toY:number}){
 return <>{seq(9).map(k=>{
 const p=move(t,k*.05,.69+k*.05);
 return <ellipse key={k} cx={x+p*(toX-x+58*sin(k))} cy={y+(toY-y)*p-(187+42*cos(k))*sin(PI*p)} rx={13*sin(PI*p)} ry={21*sin(PI*p)} fill={aqua}/>
 })}</>
}
