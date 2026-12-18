
import {wa,unit} from "./cast.ts";
export function Cutaway({t}:{t:number}){
const turn=unit(t,wa(100),1.06),sag=unit(t,wa(95),1.6)*(1-unit(t,wa(100),1.06));
const label=t<wa(91)?"PANETTONE":t<wa(95)?"MENTEGA + GULA":t<wa(100)?"RAPUH SAAT PANAS":t<wa(105)?"DINGINKAN TERBALIK":"TETAP MENGEMBANG";
const path="M-309 265V-82Q-274 "+(-493+sag*366)+" 0 "+(-493+sag*366)+"Q274 "+(-493+sag*366)+" 309 -82V265Z";
return <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,width:"100%",height:"100%",background:"#103e42"}}>
<defs><clipPath id="crumb"><path d={path}/></clipPath><linearGradient id="honey" x2="0" y2="1"><stop stopColor="#ffab32"/><stop offset="1" stopColor="#ffe997"/></linearGradient></defs>
<text x={540} y={360} textAnchor="middle" fontFamily="Arial" fontWeight="900" fontSize={75} fill="#fff5c5">{label}</text>
<g transform={`translate(540 970) rotate(${turn*180})`}>
<path d={path} stroke="#ac4a20" strokeWidth={42} fill="url(#honey)"/>
<g clipPath="url(#crumb)">{Array.from({length:135},(_,i)=><ellipse key={i} cx={-281+i*127%568} cy={-463+i*173%703+sag*122} rx={8+i%15} ry={(13+i%20)*(1-sag*.6)*(1+.09*Math.sin(i+4*t))} fill={i%11?"#df8d32":"#60252b"}/>)}</g>
{[-1,1].map(d=><path key={d} d={`M${320*d} 280v-407`} stroke="#893420" strokeWidth={32}/>)}
{turn>0&&<path d="M-449 209H449" stroke="#deaa68" strokeWidth={25} strokeLinecap="round"/>}
</g>
{t>=wa(95)&&t<wa(105)&&[-1,0,1].map(i=><path key={i} transform={`translate(${540+i*138} ${510+32*Math.sin(5*t)})`} d="M0 0V106m-36 -39L0 106L36 67" stroke="#fff8d8" fill="none" strokeWidth={16} strokeLinecap="round" opacity={1-turn}/>)}
</svg>}
