import {ISO,WHITE,G4,G3} from "../../src/design/index.ts";
export const Chicken=()=> <g>
 <path fill={WHITE} d="M25 6L141 -78C124 -129 180 -147 196 -109C247 -114 246 -53 203 -57L83 60Z"/>
 <path fill={G4} d="M61 47L195 -70Q237 -62 225 -99Q252 -58 203 -57L83 60Z"/>
 <path fill={ISO.brain[0]} d="M-219 4C-219 -99 -119 -139 -25 -93Q33 -56 92 -73C125 -88 158 -15 149 13Q143 31 112 36C27 47 4 124 -108 124Q-211 120 -219 4"/>
 <path fill={ISO.brain[1]} d="M-215 34Q-139 132 -6 43Q32 15 148 -3Q159 25 112 36C27 47 4 124 -108 124Q-196 117 -215 34"/>
 <ellipse cx="-125" cy="-63" rx="45" ry="10" transform="rotate(-16 -125 -63)" fill={WHITE} opacity=".45"/>
 {Array.from({length:18},(_,i)=><ellipse key={i} cx={-146+(i%6)*43+7*Math.sin(i)} cy={-30+Math.floor(i/6)*26+7*Math.cos(i)} rx="4" ry="3" fill={ISO.brain[1]}/>)}
</g>;
export const Leaf=()=> <g>
 <path d="M0 0Q-88 -60 0 -159Q92 -91 0 0" fill={ISO.leaf[0]}/>
 <path d="M0 0V-159Q92 -91 0 0" fill={ISO.leaf[1]}/>
 <path d="M-3 5L-2 -42L-35 -78L-2 -51V-84L-29 -112L-2 -91L0 -143L3 -91L29 -112L3 -84V-51L34 -78L3 -42L3 5Z" fill={ISO.leaf[2]}/>
</g>;
export function Plate({bend=0,dew=0}:{bend?:number;dew?:number}){
 return <g>
  <ellipse rx="157" ry="26" fill={G3}/>
  {[-1,1].map(k=><g key={k} transform={`translate(${k*90} -24) rotate(${k*18})`}>
   <ellipse rx="43" ry="32" fill={ISO.leaf[2]}/><ellipse rx="35" ry="26" fill={ISO.leaf[0]}/>
   {[-1,0,1].map(j=><ellipse key={j} cx={j*17} rx="4" ry="9" fill={WHITE}/>)}
  </g>)}
  {[-61,48,18,-23,0].map((a,i)=><g key={i} transform={`rotate(${a+bend}) scale(${.75+i*.063})`}><Leaf/></g>)}
  <circle cx={-6} cy={-101+bend} r={13*dew} fill={ISO.water[1]}/><circle cx={-10} cy={-105+bend} r={4*dew} fill={WHITE}/>
  <path d="M-157 -3Q0 19 157 -3Q127 34 81 34H-81Q-127 34 -157 -3" fill={WHITE}/>
  <path d="M-143 10Q0 32 143 10L132 20Q0 40 -132 20Z" fill={ISO.water[1]}/>
 </g>
}
