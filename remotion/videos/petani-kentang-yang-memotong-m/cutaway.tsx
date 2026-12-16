import React from "react";
import {wa,ease,unit} from "./cast.ts";
export function Cutaway({t}:{t:number}){
 const apart=ease(unit(t,wa(99),.78)),sprout=ease(unit(t,wa(107),.86)),turn=ease(unit(t,wa(95),1.08));
 const label=t<wa(99)?"MATA KENTANG":t<wa(105)?"SEUKURAN TELUR":"SATU MATA ATAU LEBIH";
 return <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,width:"100%",height:"100%",background:"#143f35"}}>
 <defs><radialGradient id="skin" cx=".36" cy=".2" r=".83"><stop stopColor="#ffd681"/><stop offset="1" stopColor="#c47734"/></radialGradient></defs>
 <text x={540} y={423} textAnchor="middle" fontFamily="Arial" fontWeight="900" fontSize={label.length>17?66:84} fill="#fff5c5">{label}</text>
 <g transform={`translate(540 904) rotate(${turn*90})`}>
 {[0,90,180,270].map((deg,i)=><g key={i} transform={`rotate(${deg}) translate(${apart*73} ${-apart*73})`}>
 <path d="M0 0V-318C202 -323 324 -197 318 0Z" fill="url(#skin)" stroke={apart?"#ffde8a":"#c98b45"} strokeWidth={apart*17+2}/>
 {Array.from({length:13},(_,j)=><circle key={j} cx={30+(j*53+i*15)%176} cy={-25-(j*73+i*16)%182} r={3+j%4} fill="#a55b2d" opacity={.49}/>)}
 <ellipse cx="149" cy="-146" rx={35} ry={24} fill="#673619"/>
 <ellipse cx="150" cy="-152" rx={19} ry={13} fill="#bad251"/>
 {t>=wa(92)&&<circle cx={148} cy={-148} r={56+6*Math.sin(9*t)} fill="none" stroke="#fffbcb" strokeWidth={7}/>}
 <g transform={`translate(150 -152) scale(${sprout}) rotate(39)`}>
 <path d="M0 0Q-26 -82 9 -181" stroke="#3f8424" strokeWidth="21" fill="none"/>
 <path d="M0 -126Q-91 -119 -98 -222Q2 -215 0 -126M6 -152Q19 -242 111 -238Q96 -144 6 -152" fill="#95dd48" stroke="#235b33" strokeWidth={6}/>
 </g></g>)}</g></svg>}
