import { lensStart, panCut } from "./plan.ts";
import { TopText, CaptionLayer, StoryVideo, FONT_BOLD, NAVY, WHITE, YELLOW, RED, HOT2, ISO, STEAM, SKIN_A, BLUSH, THEMES, mixTone, type SceneProps, type StoryT } from "../../src/design/index.ts";
import source from "./story.json";
export const story = source as unknown as StoryT;
const mint=THEMES.mint, green=mixTone(ISO.leaf[2],NAVY,.32), blue=ISO.water[1];
const pen={stroke:NAVY,strokeWidth:10,strokeLinejoin:"round",strokeLinecap:"round"} as const;
const range=(n:number)=>Array.from({length:n},(_,i)=>i);
const ease=(x:number)=>x<=0?0:x>=1?1:x*x*(3-2*x);
const at=(x:number,y:number,z=1,r=0)=>'translate('+x+' '+y+') rotate('+r+') scale('+z+')';

function Leg({heat=0}){
 return <g {...pen}>
  <path fill={WHITE} d="M58 0L216 -99C215 -148 278 -155 281 -112C330 -111 327 -35 263 -54L99 71Z"/>
  <path fill={mixTone(ISO.organ[0],HOT2,heat)} d="M-190 -125C-77 -198 5 -68 141 -102Q182 -106 190 -66L217 -5Q227 33 181 45C55 69 25 195 -134 149C-274 114 -294 -59 -190 -125Z"/>
  <path d="M-245 32Q-131 177 29 62L208 -13Q230 28 181 40C47 67 10 195 -143 140Q-220 115 -245 32" stroke="none" fill={mixTone(BLUSH,ISO.brass[2],heat)}/>
  <path d="M-204 -52Q-169 -118 -91 -97" stroke={WHITE} opacity=".64" fill="none" strokeWidth="20"/>
  {range(11).map(i=><ellipse key={i} cx={-155+65*(i%5)+20*Math.floor(i/5)} cy={-26+44*Math.floor(i/5)-10*(i%5)} rx="9" ry="6" fill={NAVY} opacity=".22" stroke="none"/>)}
 </g>
}
function Slice(){
 return <g {...pen}>
 <circle cy="21" r="125" fill={green}/><circle r="125" fill={ISO.leaf[1]}/>
 <circle r="103" fill={mixTone(WHITE,ISO.leaf[0],.6)} stroke="none"/>
 {range(3).map(i=><g key={i} transform={at(0,0,1,i*120)} stroke="none"><ellipse cy="-42" rx="29" ry="48" fill={ISO.leaf[0]}/>{[-1,1].map(k=><ellipse key={k} cx={k*12} cy="-51" rx="6" ry="18" fill={WHITE}/>)}</g>)}
 </g>
}
function Drop({size=1}){
 return <g transform={at(0,0,size)} {...pen}><path d="M0 -100Q24 -58 55 -14A64 64 0 1 1 -55 -14Z" fill={blue}/><path d="M-29 -2Q-45 22 -23 42" stroke={WHITE} strokeWidth="13" fill="none"/></g>
}
function Tap(){
 return <g {...pen}><path d="M-325 442V-30Q-325 -210 -165 -210Q0 -210 0 -36" fill="none" strokeWidth="80"/>
 <path d="M-325 442V-30Q-325 -210 -165 -210Q0 -210 0 -36" fill="none" stroke={STEAM} strokeWidth="58"/>
 <rect x="-58" y="-75" width="116" height="74" rx="15" fill={WHITE}/><rect x="-378" y="330" width="106" height="112" rx="18" fill={ISO.metal[1]}/></g>
}
function Sink(){
 return <g {...pen}><path d="M-540 0H390L329 288Q316 340 254 340H-540" fill={STEAM}/><rect x="-560" y="-30" width="985" height="70" rx="26" fill={WHITE}/><path d="M-232 109H221" stroke={WHITE} strokeWidth="22"/></g>
}
function Dish(){
 return <g {...pen}><ellipse cy="18" rx="368" ry="234" fill={STEAM}/><ellipse rx="368" ry="234" fill={WHITE}/><ellipse rx="302" ry="179" stroke={blue} strokeWidth="6" fill={mint.wall}/></g>
}
function Germ({t}:{t:number}){
 return <g transform={at(0,0,1,18*Math.sin(t*5))} {...pen}>
 {[-1,1].map(i=><path key={i} d={'M'+i*60+' 0 q'+i*41+' -46 '+i*70+' 0'} fill="none"/>)}
 <rect x="-85" y="-51" width="170" height="102" rx="51" fill={RED}/>
 <path d="M-39 -13l18 8m60 -8l-18 8M-17 23Q0 11 17 23" fill="none"/></g>
}
function Pan({t}:{t:number}){
 return <g {...pen}><path d="M236 34L558 -98" strokeWidth="76"/><path d="M236 34L558 -98" strokeWidth="45" stroke={HOT2}/>
 <ellipse cy="65" rx="334" ry="154" fill={NAVY}/><ellipse rx="341" ry="168" fill={ISO.dark[0]}/><ellipse rx="306" ry="134" fill={YELLOW}/>
 {range(14).map(i=><circle key={i} cx={260*Math.sin(i*1.8)} cy={86*Math.cos(i*1.8)} r={10+6*Math.sin(i+t*15)} fill={WHITE} stroke="none"/>)}
 <g transform={at(-12,-52+4*Math.sin(21*t),.91,-7)}><Leg heat={ease(t)}/></g>
 {range(3).map(i=><path key={i} d="M0 0q-46 -38 0 -83t0 -85" transform={at(i*109-170,-213-18*Math.sin(t*6+i))} stroke={WHITE} strokeWidth="17" fill="none"/>)}</g>
}
const headings=[['AYAM MENTAH','Wajib dicuci?'],['DI BAK CUCI','Ikuti tetesnya'],['PERCIKAN','Lewat tepi bak'],['LALAPAN','Siap disantap'],['DUA TUJUAN','Masuk wajan'],['DIPERBESAR','Bakteri ikut!'],['DI DAPUR','Pisahkan dulu']];
function Scene({index:i,t,beat}:SceneProps){
 const hook=i===0||i===7, h=i===7?t-1.3:t;
 const u=ease((t-.31)/3.17), fall=ease((t-.55)/2.55), zoom=ease((t-lensStart)/1.05);
 const [label,title]=headings[hook?0:i];
 const dip=ease((t-2.33)/.59)-ease((t-3.07)/.55);
 const heat=ease((t-2.83)/.4);
 const bite=ease((t-3.31)/.64);
 const intro=i===7?ease(t/.49):1;
 return <svg width="1080" height="1920" viewBox="0 0 1080 1920">
 <rect width="1080" height="1920" fill={mint.wall}/>
 <g stroke={mint.ring} strokeWidth="7">{range(13).map(k=><path key={k} d={'M0 '+k*156+'h1080 M'+k*156+' 0v1920'}/>)}</g>
 <rect width="1080" y="1230" height="690" fill={ISO.brass[0]}/>
 {range(7).map(k=><rect key={k} y={1230+k*110} width="1080" height="6" fill={ISO.brass[1]}/>)}
 <g opacity={intro}>
 {hook&&<g transform={at(552,795,1.09)}>
 <Tap/><g transform={at(0,388,1.16,-13+3*Math.sin(h*3))}><Leg/></g>
 {range(3).map(k=><g key={k} transform={at(0,36+((h+2.08+k*.18)%.54)*370,.32)}><Drop/></g>)}
 <g transform={at(0,513)}><Sink/></g>
 <g transform={at(213,59,1+.13*Math.sin(4*h),10)}><circle r="99" fill={YELLOW} {...pen}/><text textAnchor="middle" y="55" fontFamily={FONT_BOLD} fontWeight="900" fontSize="157" fill={NAVY}>?</text></g>
 </g>}
 {i===1&&<g transform={at(515,768-191*fall,1.03+fall*.18)}><Tap/><g transform={at(40,557,1.34,-10)}><Leg/></g>
 <g transform={at(0,16+322*fall*fall,1.04*ease(t/.58)*(1-ease((t-3.12)/.18)))}><Drop/></g>
 {range(7).map(k=><circle key={k} cx={(k-3)*65*ease((t-3.12)/.55)} cy={348-(150+k%3*58)*Math.sin(Math.PI*ease((t-3.1)/.83))} r={15*ease((t-3.1)/.12)} fill={blue} {...pen}/>)}</g>}
 {i===2&&<g transform={at(382-946*u,0)}>
 <g transform={at(0,1174,1,-12)}><Leg/></g><g transform={at(0,1270)}><Sink/></g>
 <g transform={at(1110,1199)}><Dish/><Slice/></g>
 <path d="M0 1010Q555 145 1110 1160" stroke={blue} strokeDasharray="12 34" strokeLinecap="round" strokeWidth="11" fill="none" opacity=".45"/>
 <g transform={at(1110*u,1010-1730*u+1880*u*u,.83-.51*ease((u-.93)/.07),-46+91*u)}><Drop/></g></g>}
 {i===3&&<g transform={at(506,1004,1.17, -8+3*t)}><Dish/>
 <circle cx="140" r="121" fill={RED} {...pen}/>{range(20).map(k=><ellipse key={k} cx={140+Math.sin(45*k)*(49+k*2)} cy={Math.cos(45*k)*(49+k*2)} rx="8" ry="5" fill={YELLOW}/>)}
 {range(3).map(k=><g key={k} transform={at(-143+90*k*dip,-86+81*k-44*dip,.78,25*k)}><Slice/></g>)}
 <g transform={at(-148+210*dip,-65-107*Math.sin(Math.PI*dip),.85,32*dip)}><Slice/><g transform={at(8,-38,.36)}><Drop/></g></g></g>}
 {i===4&&(t<panCut?<g transform={at(464,1070,1.15)}><Pan t={t}/></g>:<g transform={at(540,970)}>
 <circle cx="360" r="368" fill={SKIN_A} {...pen}/><path d="M52 -199Q75 -402 383 -392L560 -280V-76Q355 -87 309 -240Q183 -164 52 -199" fill={NAVY}/><ellipse cx="312" cy="-35" rx="52" ry="29" fill={BLUSH}/><circle cx="176" cy="-145" r="44" fill={WHITE} {...pen}/><circle cx="159" cy="-138" r="26" fill={NAVY}/><circle cx="164" cy="-151" r="8" fill={WHITE}/><path d="M122 -201q38 -22 89 -9" {...pen} fill="none"/>
 <ellipse cx="152" cy="80" rx="125" ry={20+125*Math.sin(Math.PI*ease((t-2.82)/1.45))} fill={NAVY}/>
 <g transform={at(-289+449*bite,67-60*Math.sin(Math.PI*bite),1.12*(1-ease((bite-.68)/.32)),90*bite)}><Slice/></g></g>)}
 {i===5&&<g transform={at(505,995,2.48+zoom*.55)}><Slice/><g transform={at(0,0,1.03)}><Drop/></g>
 <g transform={at(0,-12,zoom)}><path d="M72 72L176 176" stroke={NAVY} strokeWidth="30" strokeLinecap="round"/><circle r="111" fill={STEAM} stroke={NAVY} strokeWidth="9"/>
 {range(5).map(k=><g key={k} transform={at(63*Math.sin(k*2.51),62*Math.cos(k*2.51)+6*Math.sin(t*4+k),.27,k*66)}><Germ t={t+k}/></g>)}<g transform={at(0,0,.49)}><Germ t={t}/></g></g></g>}
 {i===6&&<g transform={at(528,1000)}>
 <g transform={at(0,-192-16*heat,.76)}>{heat>.5?<Pan t={t}/>:<><Dish/><Leg/></>}</g>
 <g transform={at(0,242,.83)}><Dish/>{[-1,0,1].map(k=><g key={k} transform={at(k*157,0,.85,10*k)}><Slice/></g>)}</g>
 <path d="M-366 31H366" stroke={NAVY} strokeWidth="12" strokeDasharray="31 19" opacity={ease((t-1.6)/.3)}/></g>}
 {!hook&&<rect width="1080" height="485" fill={mint.wall}/>}
 {hook?<>
 <g transform={at(507,309,hook?1.1:1)} fontFamily={FONT_BOLD} textAnchor="middle" fontWeight="900">
 <rect x="-327" y="-83" width="654" height="104" rx="52" fill={NAVY}/>
 <text y="-10" fontSize="62" letterSpacing="3" fill={YELLOW}>{label}</text>
 <text y="145" fontSize={hook?111:92} fill={NAVY} stroke={mint.wall} strokeWidth="20" paintOrder="stroke">{title}</text></g></>:<TopText kicker={label} headline={i===4&&t>=panCut?'Masuk mulut':i===6&&heat>.5?'Masak matang':title} t={t}/>}
 </g>
 {!hook&&<CaptionLayer beat={beat} t={t}/>}
 </svg>
}
export const Video=({story:input,layoutDebug}:{story:StoryT;layoutDebug?:boolean})=><StoryVideo story={input} scene={Scene} layoutDebug={layoutDebug}/>;
