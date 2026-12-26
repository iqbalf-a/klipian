import {BLACK as K, WHITE as W, ISO, THEMES, YELLOW as Y} from "../../src/tokens.ts";
import {box,dot,line,txt,move,zoom,repeat,wall} from "../spidol-permanen-ditimpa-spidol/index.tsx";
import {ease as e} from "../spidol-permanen-ditimpa-spidol/plan.ts";
import {title} from "../spidol-permanen-satu-menit/index.tsx";
import {paper,shape,noise,paths} from "./objects.tsx";
const [sky,blue,sea]=ISO.water, [sil,steel,grey]=ISO.metal, [ash,char,coal]=ISO.dark;
const ice=THEMES.sky.wall;

// The felt is compressed along the pen axis. Its rounded contact face has
// short loose strands and pores, distinct from the larger reservoir wadding.
const felt='M-129 -738H129V-114Q129 -7 41 -3L-42 -3Q-128 -7 -129 -119Z';
const tufts=Array.from({length:5},(_,layer)=>paths(72,i=>{
 const seed=layer*97+i, x=Math.round(noise(seed)*272-136), y=-Math.floor(noise(seed+456)*740);
 const bend=Math.round(noise(seed+52)*46-23);
 return 'M'+x+' '+y+'q'+bend+' -44 4 -98t-5 -103';
}));
const pores=Array.from({length:3},(_,j)=>paths(91,i=>{
 const n=i+103*j, x=Math.round(noise(n)*259-130), y=-Math.round(noise(n+45)**2*340);
 return 'M'+x+' '+y+'l'+Math.floor(noise(n+619)*7-3)+' '+(3+n%8);
}));
const reservoir=paths(88,i=>'M'+Math.round(noise(i+3)*348-174)+' -1540q'+Math.floor(noise(i)*49-23)+' 150 0 294t0 268t0 '+(276+i%59));
function nib(t:number,contact:number){
 const open=e(t,20.12,20.9);
 return <>
 <defs><clipPath id="felt-tip"><path d={felt}/></clipPath></defs>
 {box(-263,-1800,526,1250,23,sil)}
 {box(-214,-1800,428,1247,17,char)}
 {box(-186,-1800,372,1270,32,sea)}
 {line(reservoir,sky,6,.65)}
 {line(reservoir,ice,1.6,.4)}
 {repeat(2,i=><g transform={'scale('+(i?1:-1)+' 1)'}>
 {box(211,-1580,26,1004,6,i?steel:W)}
 {box(244,-1530,10,956,4,i?grey:W)}
 {shape('M129 -692H185V-528H129Z',blue)}
 {shape('M130 -540H249L186 -290 163 -229H130Z',i?coal:char)}
 {shape('M144 -535H175L153 -256H144Z',i?char:ash)}
 {repeat(5,j=><g transform={move(135,-520+j*42)}>
 {box(0,0,127-10*j,31,8,K)}
 {box(0,1,119-10*j,16,6,i?char:ash)}
 {box(4,2,65-9*j,5,2,steel,.57)}</g>)}
 {box(128,-281,60,53,8,K)}{box(130,-275,47,25,5,char)}
 {box(139,-278,33,6,3,grey)}
 {box(132,-600,155,78,12,coal)}
 {box(142,-595,139,48,9,i?char:ash)}
 {box(145,-586,124,9,4,sil)}
 {repeat(6,j=>line('M'+(197+j*11)+' -638l-27 27',grey,4))}
 </g>)}
 <g clipPath="url(#felt-tip)">
 {shape(felt,sea)}
 {tufts.map((d,j)=><g key={j}>{line(d,[K,blue,sky,ice,coal][j], [10,10,6,3,3][j], [.31,1,.64,.48,.48][j])}</g>)}
 {shape('M-140 -230 Q-91 -179 -89 -113T-43 0H-140Z',sky,.36)}
 {shape('M130 -535 Q81 -317 86 -121T31 0H130Z',K,.24)}
 {pores.map((d,j)=><g key={j}>{line(d,[K,W,coal][j],j===0?6:3,.56)}</g>)}
 {repeat(21,i=>{
 const phase=(t*.58+noise(i*4))%1,x=-103+207*noise(i+77)+6*Math.sin(phase*25+i);
 return <g opacity={open*Math.sin(Math.PI*phase)}>
 {line('M'+x+' '+(-740+670*phase)+'q8 24 -2 45',sky,9,.73)}
 {dot(x,-697+670*phase,4+i%6,ice,.92)}</g>
 })}
 </g>
 {repeat(33,i=>{
 const x=177*noise(i+77)-88;
 return line('M'+x+' '+(-21-x*x/340)+'q6 8 '+(noise(i+98)*17-8)+' '+(15+i%9),i%2?sea:sky,3.5,.93);
 })}
 <g opacity={1-open}>
 {box(-262,-1800,524,1213,30,W)}
 {box(-257,-1750,32,1127,15,sil)}{box(213,-1800,49,1203,8,steel)}
 {box(-261,-855,522,164,5,sea)}{txt(0,-753,61,'WHITEBOARD')}
 {box(-260,-666,520,26,3,blue)}
 </g>
 <g transform={move(0,-9,e(t,21.15,22.93)*(1-contact))}>
 {shape('M-62 -1Q-26 18 -28 38C-28 90 27 90 29 39Q26 15 62 -1Z',blue)}
 {line('M-11 22Q-27 49 -10 57',ice,6)}
 </g>
 </>
}

function surface(y:number){
 return <g transform={move(0,y)}>
 {box(-20,0,1120,770,0,ISO.labPlastic[1])}
 {box(-20,8,1120,101,0,ice)}
 {box(-20,0,1120,32,0,W)}
 {box(-20,102,1120,14,0,grey)}
 {box(-20,116,1120,8,0,sil)}
 {line(paths(49,i=>'M'+(i*26)+' 133l-128 166'),grey,5,.5)}
 {line(paths(31,i=>'M'+Math.floor(noise(i)*1050)+' '+(37+i*13%52)+'l'+(9+i%26)+' -2'),sea,4,.12)}
 </g>
}

// A wet front crosses the film from the point of contact. Pigment can only
// leave the board where the advancing wash has reached it.
export function macro(t:number){
 const wet=e(t,24.04,25.49),press=e(t,23.32,24.04),lift=e(t,24.52,25.43);
 const y=1133+144*press-445*lift;
 const reach=wet*464;
 const pool='M-464 0 Q-437 -72 -347 -80 C-224 -89 -182 -145 -86 -136 Q20 -124 91 -154 C197 -168 222 -86 347 -89 Q441 -90 464 0Z';
 const wash='translate(540 1330) scale('+wet+' '+(.48+.52*wet)+')';
 const tipScale=1+.25*e(t,22.9,24.04);
 return <>{wall(t)}{box(0,0,1080,1920,0,K,.28)}
 <g transform={zoom(tipScale,540,1240)}>
 {surface(1330)}
 <g transform={move(540,y)}>{nib(t,press)}</g>
 <defs><clipPath id="wet-ink"><path d={pool} transform={wash}/></clipPath></defs>
 {wet>0&&<g transform={wash}>
 {shape(pool,sky)}
 {shape('M-464 0 Q-395 -82 -302 -62 C-169 -50 -151 -146 -71 -104 Q-21 -79 90 -128 Q145 -155 229 -92 Q276 -64 364 -68 Q435 -68 464 0Z',blue)}
 {line('M-352 -70Q-247 -79 -191 -113M-174 -121l23 -8M91 -139Q146 -151 196 -127',ice,6)}
 </g>}
 {repeat(92,i=>{
 const x=128+i*8.9,d=Math.abs(x-540),h=56+12*noise(i)+8*Math.sin(i*.26);
 const dissolve=e(reach,d,d+50)*e(t,24.17,25.05);
 return <g>
 {box(x,1330-h*(1-dissolve),11,h*(1-dissolve),3,K)}
 {dot(x+4,1330-(h-13)*(1-dissolve),4,ash,.48*(1-dissolve))}
 </g>
 })}
 <g clipPath="url(#wet-ink)">
 {repeat(92,i=>{
 const x=128+i*8.9,d=Math.abs(x-540);
 const dissolve=e(reach,d,d+50)*e(t,24.17,25.05);
 return <>
 {repeat(3,j=>{
 const n=i*3+j, f=dissolve*(.18+noise(n+310)*.82);
 const bend=38*Math.sin(n+3*t)*f;
 const dy=(87-d*.13)*f;
 return <g transform={move(x+5+bend,1318-16*j-dy,1,n%2?23:-18)}>
 {dot(0,0,3+noise(n+92)*4,j===0?K:char,.86)}
 {f>.15&&line('M-2 3q-12 7 -25 1',coal,4,.22)}
 </g>
 })}
 </>
 })}
 {repeat(16,i=>dot(233+noise(i)*640,1313-noise(i+46)*49,wet*(3+i%6),ice,.63))}
 </g>
 </g>
 {t>20.42&&t<23.28&&<g opacity={e(t,20.42,20.82)*(1-e(t,22.79,23.28))}>
 {line('M566 1011L786 923',W,5)}{dot(566,1011,11,Y)}
 {box(720,850,275,94,47,K)}{txt(857,914,48,'Pelarut')}</g>}
 {t>23.34&&<g opacity={e(t,23.34,23.84)*(1-e(t,25.41,25.9))}>
 {line('M206 1312L153 1115',W,5)}{dot(206,1312,11,Y)}
 {box(31,1035,345,94,47,K)}{txt(204,1099,46,'Tinta hitam')}</g>}
 </>

}

// A loose, crossing web of cellulose. Bundles share the same paper coordinates
// before and after wetting, so the stain travels along the visible fibres.
const fibres=Array.from({length:6},(_,layer)=>paths(57,i=>{
 const n=layer*61+i, x=Math.floor(noise(n)*1280-97), y=-12-Math.floor(noise(670+n)*293);
 const span=Math.floor(noise(n+83)*190+87),dy=Math.floor(noise(n+409)*188-94);
 return 'M'+x+' '+y+'q'+(span/4)+' '+(dy-59)+' '+(span/2)+' '+dy+'t'+(span/2)+' '+dy;
}));
const lip='M-60 -317Q96 -301 241 -315T552 -307T871 -319L1150 -320V-4Q1007 -17 903 -6T697 -5T443 -4T218 -7T-60 -3Z';
function web(y:number,wet:number){
 const spread=138+wet*412, rise=wet*283;
 return <g transform={move(0,y)}>
 <defs>
 <clipPath id="tissue-web"><path d={lip}/></clipPath>
 <clipPath id="wick-front">
 <path d={'M'+(540-spread)+' 4q65 '+(-rise*.58)+' '+(spread*.67)+' '+(-rise*.71)
 +'q'+(spread*.26)+' '+(-rise*.49)+' '+(spread*.63)+' '+(-rise*.12)
 +'q'+(spread*.45)+' '+(-rise*.09)+' '+(spread*.70)+' '+(rise*.83)+'Z'}/>
 </clipPath>
 </defs>
 {shape(lip,steel)}
 <g clipPath="url(#tissue-web)">
 {fibres.map((d,j)=><g key={j}>
 {line(d,grey,17-j*1.2,.48)}
 {line(d,j%2?W:sil,12-j,1)}
 </g>)}
 {wet>0&&<g clipPath="url(#wick-front)">
 {shape(lip,sky,.46)}
 {fibres.map((d,j)=><g key={j}>
 {line(d,[sea,blue,char,blue,K,sea][j],11-j,.87)}
 {line(d,j%2?sky:steel,3,.55)}
 </g>)}
 {repeat(85,i=>dot(117+841*noise(i),-14-201*noise(i+243),2+noise(i+26)*6,i%3?K:sea,.8))}
 </g>}
 </g>
 {line('M-30 -317Q219 -304 381 -315T728 -318T1130 -325',W,12)}
 {line('M-30 -333Q219 -320 381 -331T728 -334T1130 -341',steel,12)}
 {repeat(35,i=>{
 const x=14+i*31,depth=noise(i)*12;
 return line('M'+x+' -18q16 '+(18+depth)+' 38 4',wet>.3&&Math.abs(x-540)<spread-12?sea:sil,5);
 })}
 </g>
}

export function layers(t:number){
 const touch=e(t,.45,1.62),lift=e(t,1.96,3.45),y=848+238*touch-260*lift;
 const highlight=e(t,.58,1.03)*(1-e(t,1.85,2.26));
 return <>{wall(t)}{box(0,0,1080,1920,0,K,.23)}
 <g transform={zoom(1+.083*e(t,.45,4.58))}>
 {surface(1141)}
 {repeat(2,i=>{
 const x=89+502*i,c=i?sea:K;
 return <g>
 <g transform={move(x,1066-i*260*lift)}>
 {shape('M0 75Q-8 7 38 5Q120 -5 208 4T364 3Q403 3 400 75Z',i?sky:char)}
 {shape('M0 75Q-4 26 38 27Q120 12 210 33T364 22Q400 15 400 75Z',c)}
 {repeat(63,j=>dot(18+364*noise(j),12+51*noise(67+j),3+noise(j+243)*6,i?(j%2?ice:blue):(j%2?ash:K),.76))}
 {line('M25 15Q97 5 168 13M299 17Q335 9 370 13',W,5,.54)}
 {!i&&<>
 {line('M8 67Q80 60 122 66T271 66T393 67',Y,10,highlight)}
 {repeat(18,j=>dot(18+j*21,70,4,Y,highlight))}
 </>}
 </g>
 {box(x+13,1270,374,103,50,c)}
 {txt(x+200,1338,44,i?'Papan tulis':'Permanen')}
 </g>
 })}
 {web(y,0)}
 </g>
 {title('Saat tinta kering',t<2.1?'Pengikat menahan tinta':'Yang biru terangkat')}
 </>
}
export function transfer(t:number){
 const touch=e(t,.37,1.95),lift=e(t,3.48,5.18),soak=e(t,1.92,3.53);
 const y=899+239*touch+68*soak-315*lift;
 return <>{wall(t)}{box(0,0,1080,1920,0,K,.23)}
 <g transform={zoom(1+.11*e(t,.8,3.18)-.11*e(t,3.7,5.6))}>
 {surface(1200)}
 {soak<1&&<g transform={'translate(540 1200) scale('+(1-soak*.57)+' '+(1-soak)+')'}>
 {shape('M-436 0Q-432 -44 -321 -57T-111 -74Q-8 -91 95 -69T283 -66Q412 -62 436 0Z',sky)}
 {shape('M-433 0Q-411 -41 -296 -42T-152 -57Q-49 -84 68 -51T268 -56Q382 -57 433 0Z',blue)}
 {line('M-304 -51Q-212 -56 -159 -64M119 -62Q171 -52 218 -58',W,6,.78)}
 </g>}
 {repeat(113,i=>{
 const a=e(t,1.88+.49*noise(i),2.62+noise(i+248)*.95);
 const x=540+(noise(i+179)-.5)*708*(1-soak*.57);
 const base=1200-(11+noise(i+59)*34)*(1-soak);
 return dot(x+23*Math.sin(i+t*5)*a,base+(y-41-base)*a,3+noise(i+71)*6,i%3?K:coal,1-a*.48);
 })}
 {web(y,soak)}
 </g>
 {title(t<2?'Tinta sudah larut':'Serat tisu',t<2?'Ke mana perginya?':'menyerap campuran')}
 </>
}

// A broad blue wash with feathered edges and a streak of black at the centre.
const stain=paths(145,i=>{
 const x=Math.floor(noise(i)*472-244),y=Math.floor((noise(297+i)-.5)*(116-Math.abs(x)*.19));
 return 'M'+x+' '+y+'q'+Math.floor(noise(i+312)*19)+' '+Math.floor(noise(i+844)*32-16)+' '+(16+i%39)+' '+(i%16-8);
});
export function proof(t:number){
 const q=e(t,26.56,27.62),z=e(t,27.68,29.9);
 return <>{wall(t)}
 <g transform={move(540,1000+250*(1-q),.92+.29*q+.39*z,-26+18*q+5*z)}>
 {paper()}
 <g transform={move(0,-10,1+.05*z)}>
 {shape('M-269 -9Q-244 -59 -131 -51T87 -58Q198 -69 264 -28L254 32Q184 71 92 48T-97 53Q-254 72 -269 -9',sky,.64)}
 {line(stain,sky,11,.78)}
 {line(stain,sea,5,.78)}
 {line('M-227 0Q-180 -18 -119 4T-12 -4T90 6T190 -4',K,24,.66)}
 {repeat(21,i=>line('M'+(-253+i%4*21)+' '+(i*3-30)+'q120 '+(noise(i)*46-23)+' 222 -2t'+(121+i%7*12)+' -8',i%3===0?K:sea,2+i%5,.6))}
 {repeat(120,i=>dot(-267+530*noise(80+i),(noise(i)-.5)*146,1+noise(i+42)*3,i%3?blue:K,.75))}
 {line(fineThreads,W,1.7,.43)}
 </g></g>
 {repeat(2,i=>{
 const a=e(t,i?29.46:27.92,i?29.84:28.28);
 const x=i?770:294;
 return <g opacity={a}>
 {line(i?'M770 1320L692 1031':'M294 690L374 999',K,10,.65)}
 {line(i?'M770 1320L692 1031':'M294 690L374 999',W,5)}
 {dot(i?692:374,i?1031:999,16,Y)}
 {box(x-138,i?1304:594,276,97,48,K)}
 {txt(x,i?1369:660,52,i?'Biru':'Hitam')}</g>
 })}
 </>
}
const fineThreads=paths(98,i=>'M'+Math.floor(noise(i)*522-266)+' '+Math.floor(noise(i+45)*96-48)+'q9 -4 17 '+(i%19-9));
