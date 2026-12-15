import React from "react";
import {wa,fade} from "./cast.ts";
export function Cutaway({t}:{t:number}){
 const coat=t>=wa(104),shrink=coat?0:fade(t,wa(98),.67);
 return <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,width:"100%",height:"100%",background:"#10353c"}}>
 <defs><linearGradient id="grain" x2="0" y2="1"><stop stopColor="#ffc47c"/><stop offset="1" stopColor="#ac5726"/></linearGradient></defs>
 <text x="540" y="445" textAnchor="middle" fill="#fff7df" fontFamily="Arial" fontWeight="900" fontSize="76">{coat?"DILAPISI LILIN":"UJUNG PAPAN"}</text>
 <g transform="translate(85 690)">
 <path d={`M0 0 L650 ${35*shrink} V${480-35*shrink} L0 480Z`} fill="url(#grain)" stroke="#492211" strokeWidth={12}/>
 {Array.from({length:9},(_,i)=>{
 const y=42+i*49,k=((t-wa(90))*(coat?.29:1.08)+i*.37+10)%1;
 return <g key={i} transform={`translate(0 ${y})`}>
 <path d={`M8 0 Q180 ${i%2?24:-19} 336 0 T646 ${(4-i)*7*shrink}`} stroke="#693416" strokeWidth="23" fill="none" strokeLinecap="round"/>
 <ellipse cx={coat?610*k:908*k} cy={Math.sin(k*6.28)*8} rx={21} ry={12} fill="#69eaff" opacity={k>.92?(.999-k)*12:1}/></g>})}
 {!coat&&<path d="M650 213L530 244L502 221L318 258L490 248L530 276L650 250Z" fill="#10353c" transform={`translate(650 0) scale(${fade(t,wa(102),.37)} 1) translate(-650 0)`}/>}
 {coat&&<rect x={637} y={-10} width={50} height={500} rx={14} fill="#fff3ae"/>}
 </g>
 <text x="540" y="1280" textAnchor="middle" fontSize="62" fontFamily="Arial" fontWeight="bold" fill="#ffdb59">{coat?"Air keluar lebih lambat":shrink?"Ujung menyusut duluan":"Air cepat keluar"}</text>
 </svg>}
