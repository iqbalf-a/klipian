import {BLACK,WHITE,YELLOW,FONT_BOLD,StoryVideo,CaptionLayer,TopText,lighten,type StoryT,type SceneProps} from "../../src/design/index.ts";
import raw from "./story.json";
import {arms,cuts,move,between} from "./plan.ts";
import {Bowl,Cast,seq,tr,teal,cream,sin} from "./art.tsx";
import {Place} from "./places.tsx";
export const story=raw as unknown as StoryT;

function Opening({h}:{h:number}){
 const palm=arms.stop(h);
 return <g>
 <rect width="1080" height="1920" fill={lighten(teal,.54)}/>
 {seq(11).map(i=><g key={i} transform={tr(i*126-100+5*sin(h+i),0)}>
 <rect width="14" height="1920" fill={WHITE} opacity=".17"/>
 {seq(16).map(j=><path key={j} transform={tr(43,j*128,1,45)} d="M0 0H34V34H0Z" fill={teal} opacity=".09"/>)}</g>)}
 <g transform={tr(573,923,1.79,1.7*sin(h*3))}>
 <Cast ibu t={h} worry={1} tilt={4*sin(h*4)} stop={-1} left={[-226,palm+132]} right={[151,386]}/></g>
 <g transform={tr(514,1535+12*sin(5*h),1.33,-4+2*sin(h*4))}><Bowl/></g>
 <g fontFamily={FONT_BOLD} textAnchor="middle" fontWeight="900">
 <rect x="218" y="193" width="570" height="149" rx="20" fill={BLACK}/>
 <text x="503" y="302" fontSize="127" fill={WHITE}>AYAM</text>
 <rect x="67" y="354" width="873" height="153" rx="20" fill={BLACK}/>
 <text x="503" y="465" fontSize="121" fill={YELLOW}>Jangan cuci!</text>
 </g></g>
}
function panel(i:number,t:number){
 if(i===0||i===9)return <Opening h={i===9?t-story.duration+1/30:t}/>;
 const dt=t-cuts[i];
 const z=i===3?1+.19*between(t,14.64,17.58):i===6?1+.11*move(dt,1.6,2.8):1+.051*move(dt,0,3);
 const cx=i===3?449:530;
 return <g><g transform={tr(cx,1000,z)+' translate('+(-cx)+' -1000)'}><Place i={i} t={t}/></g>
 <rect width="1080" height="370" fill={cream}/></g>
}
function Scene({beat,index,t}:SceneProps){
 const now=+(story.beats.slice(0,index).reduce((a,b)=>a+b.dur,0)+t).toFixed(5);
 const incoming=cuts.findIndex(x=>x>now);
 const i=incoming<0?9:incoming-1;
 const p=i===9?0:move(now,cuts[i+1]-.49,cuts[i+1]);
 const dx=Math.round(1080*p);
 return <svg width="1080" height="1920" viewBox="0 0 1080 1920">
 <defs><clipPath id={'panel'+index}><rect width="1080" height="1920"/></clipPath></defs>
 {[i,...(dx?[i+1]:[])].map((j,k)=><g key={j} transform={tr(1080*k-dx,0)} clipPath={'url(#panel'+index+')'}>{panel(j,now)}</g>)}
 {index!==0&&index!==7&&<g opacity={1-move(t,beat.dur-.64,beat.dur-.5)}>
 <TopText kicker={beat.kicker} headline={beat.headline??beat.text} t={t}/>
 </g>}
 {index!==0&&index!==7&&<CaptionLayer beat={beat} t={t}/>}
 </svg>
}
export const Video=(p:{story:StoryT;layoutDebug?:boolean})=><StoryVideo {...p} scene={Scene}/>;
