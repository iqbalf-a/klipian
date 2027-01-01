import {a,T,sm} from "./cast.ts";
import {rnd} from "../../src/ricks3/core.ts";

// One opened channel, unrolled from the orange coat. Vanes rotate and pack into the wet knot.
export function Cutaway({t}:{t:number}){
 const wet=sm(t,a(155)-.4,a(156)+.24), shrink=sm(t,a(156),a(159)+.34),zoom=sm(t,a(159),a(160)+.44);
 const h=265-148*shrink,ink="#22192b";
 return <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{position:"absolute",inset:0,clipPath:"circle("+sm(t,T.cut-.34,T.cut)*120+"% at 50% 50%)"}}>
 <defs>
  <radialGradient id="inside"><stop stopColor="#30899d"/><stop offset="1" stopColor="#082c4b"/></radialGradient>
  <linearGradient id="shell" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffbc57"/><stop offset=".45" stopColor="#ff6617"/><stop offset="1" stopColor="#be3221"/></linearGradient>
 </defs>
 <rect width="1080" height="1920" fill="url(#inside)"/>
 <g transform={"translate(540 933) scale("+(1+.39*zoom)+")"}>
 {[1,-1].map(k=><g key={k} transform={"scale(1 "+k+")"}>
 <path d={`M-447 0 Q-425 ${h+46} -90 ${h+35} T447 0 Q399 ${h-21} -90 ${h-25} Q-371 ${h-15} -447 0`} fill="url(#shell)" stroke={ink} strokeWidth={9}/>
 <path d={`M-432 0 Q-425 ${h} -90 ${h+5} T432 0`} fill="none" stroke="#fff1ba" strokeWidth={6} strokeDasharray="16 11"/>
 </g>)}
 {Array.from({length:32},(_,i)=>{
 const v=i*2.4,r=Math.sqrt((i+1)/32), x=r*(325-246*shrink)*Math.cos(v), y=r*(147-84*shrink)*Math.sin(v)+6*Math.cos(t*5+i);
 return <g key={i} transform={`translate(${x} ${y}) rotate(${i*71+23*Math.sin(t*3+i)+shrink*150}) scale(${1-.43*shrink})`}>
 <path d="M0 55 Q-28 24 -27 -3 L-13 3 Q-35 -32 1 -69 Q32 -43 22 -9 L10 2 L29 -5 Q24 28 0 55" fill={i%2?"#fffde0":"#ecf7ff"} stroke={ink} strokeWidth="4"/>
 <path d="M0 71 Q-6 28 4 -39 M-1 18 L14 5 M0 5 L-13 -12" fill="none" stroke="#718197" strokeWidth="4" strokeLinecap="round"/>
 </g>})}
 {Array.from({length:9},(_,i)=><g key={i} transform={`translate(${(rnd(i+8)-.5)*(543-375*shrink)} ${(rnd(i)-.5)*109+14*Math.sin(4*t+i)}) scale(${wet*.82})`}><path d="M0 -48 C-12 -23 -39 3 -18 21 C12 44 45 10 0 -48" fill="#29caff" stroke="#153459" strokeWidth={6}/><ellipse cx={-9} cy={1} rx={5} ry={10} fill="white"/></g>)}
 </g>
 <g fontFamily="Outfit, Arial Black, sans-serif" fontSize={73} fontWeight={900} textAnchor="middle" fill={ink}>
 <rect x="153" y="320" width="774" height="124" rx="28" fill="#fff3ce" stroke={ink} strokeWidth={9}/>
 <text x="540" y="410">{t<a(156)?"ISI SATU RUAS":"MASIH LEMBAP"}</text>
 {shrink>.5&&<g opacity={2*shrink-1}><rect x="169" y="1487" width="742" height="120" rx="29" fill="#ffd03e" stroke={ink} strokeWidth={9}/><text x="540" y="1573">MENGGUMPAL</text></g>}
 </g></svg>;
}
