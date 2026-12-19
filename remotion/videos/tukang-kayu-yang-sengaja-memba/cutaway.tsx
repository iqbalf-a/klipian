import {wa,unit} from "./cast.ts";
export function Cutaway({t}:{t:number}){
 const burn=unit(t,wa(98),2.42),gap=unit(t,wa(105),2.13)*10;
 return <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,background:"#103942"}}>
 <text x="540" y="405" textAnchor="middle" fill="#ffd348" fontSize="94" fontWeight="900" fontFamily="Outfit, sans-serif">YAKISUGI</text>
 <rect x="110" y="815" width="860" height="302" fill="#f1ab58" rx="9"/>
 {Array.from({length:10},(_,i)=><path key={i} d={'M110 '+(858+i*26)+'q230 -37 443 0t417 0'} stroke="#ce7532" strokeWidth={7} fill="none"/>)}
 <rect x="110" y="814" width={860*burn} height="66" fill="#111321"/>
 {Array.from({length:12},(_,i)=>burn*12>i&&<rect key={i} x={110+i*71.66+gap*.5} y={815+gap} rx={5} width={71.66-gap} height={60-gap} fill="#504951"/>)}
 {burn>0&&burn<1&&<g transform={'translate('+(110+860*burn)+',810)'}><path d="M-47 0 Q-67 -62 0 -186 Q110 -35 47 0Z" fill="#fa5d24"/><path d="M-27 0 Q-31 -44 6 -101 L30 0Z" fill="#ffdb3a"/></g>}
 <text x="540" y="1019" textAnchor="middle" fontSize="63" fontWeight="900" fill="#623014">KAYU SUGI</text>
 {burn===1&&<><path d="M540 830V690" stroke="white" strokeWidth="7"/><text x="540" y="654" textAnchor="middle" fill="white" fontSize="62" fontWeight="900">{gap>6?"RETAKAN":"ARANG"}</text></>}
 </svg>}
