import React,{useMemo} from "react";
import {Bevel,Lathe,Tube,Blob,Extrude} from "../../src/ricks3/shapes.tsx";
import {Made,lathe,tube,type MadeMat} from "../../src/ricks3/made.tsx";
import {PHGround,House} from "../../src/ricks3/stage.tsx";
import {Dust,Glow,LightPool} from "../../src/ricks3/alive.tsx";
import {Twinkle,Burst} from "../../src/ricks3/hyper.tsx";
import {painted} from "../../src/ricks3/core.ts";
import {wa,unit,torch,cut,lift,offer,sample,MOVERS} from "./cast.ts";
const seq=(n:number)=>Array.from({length:n},(_,i)=>i),pi=Math.PI,iron="#253246",teal="#057770",brass="#ffb332";
const torchParts=()=>({
 tank:lathe([[0,0],[.052,0],[.057,.011],[.057,.171],[.05,.19],[.027,.199],[0,.199]]),
 neck:lathe([[0,.198],[.035,.198],[.035,.227],[.014,.232],[.014,.26],[0,.26]]),
 pipe:tube([[0,.25,0],[0,.29,.05],[0,.235,.122],[0,.152,.168]],.014),
 nozzle:lathe([[0,0],[.027,0],[.027,.076],[.022,.08],[0,.08]]).rotateX(-.49).translate(0,.107,.192),
 ring:lathe([[0,.021],[.058,.021],[.058,.047],[0,.047]])});
const mat:Record<string,MadeMat>={tank:{color:"#d23725",fin:"paint",clear:.75},neck:{color:brass,metal:.7},pipe:{color:"#cad6df",metal:.85},nozzle:{color:iron,metal:.84},ring:{color:"#fff3cc"}};
const Yard=React.memo(function Yard(){
 const sign=useMemo(()=>painted(768,144,c=>{c.fillStyle="#113f46";c.fillRect(0,0,768,144);c.fillStyle="#ffe395";c.font="bold 92px sans-serif";c.textAlign="center";c.fillText("HOTEL NAGA",384,106)}),[]);
 return <>
 <PHGround ph="tiles" color="#e9ceab" y={-.012}/>
 <House p={[0,0,-8]} size={[9,5,5]} wall="#ffe3a1" roof="#bf4124" windows={5} tile={.26} storeys={2} kind="minimalis"/>
 <House p={[-7,0,-7]} size={[4.7,3,4]} wall="#83d8ca" windows={3} tile={.23}/>
 <House p={[7,0,-7]} size={[4.7,4,4]} wall="#ffb446" windows={3} tile={.25}/>
 <House p={[-6,0,1]} size={[5,3,4]} rot={1.57} wall="#9acbbb" windows={3} tile={.23}/>
 <House p={[6,0,1]} size={[5,3.3,4]} rot={-1.57} wall="#f5ad5e" windows={3} tile={.24}/>
 <Bevel size={[2.91,.61,.1]} pos={[0,2.69,-5.22]} color={teal}/>
 <mesh position={[0,2.69,-5.161]}><planeGeometry args={[2.82,.53]}/><meshBasicMaterial map={sign}/></mesh>
 <Bevel pos={[0,-.014,-3.16]} size={[42,.038,3.34]} color="#68717b" ph="concrete"/>
 {seq(21).map(i=><Bevel key={i} size={[.7,.004,.06]} pos={[(i-10)*1.4,.009,-3.16]} color="#fff4c8"/>)}
 <Bevel pos={[0,-.019,3.45]} size={[12,.03,3.85]} ph="brick" color="#d5916b"/>
 {[-1,1].map(d=><group key={d}>
 <Bevel size={[1.19,.44,2.65]} pos={[d*2.47,.22,-.05]} color={teal} ph="planks"/>
 {seq(6).map(i=><group key={i} position={[d*(2.12+.55*(i%2)),.48,-1+Math.floor(i/2)*.93]}>
 <Blob pos={[0,.09,0]} size={[.72,.58,.91]} color={i%2?"#499543":"#83b83f"} seed={i}/>
 <Blob pos={[0,.37,.12]} size={[.17,.2,.2]} color={i%2?"#ff8144":"#ffd648"}/>
 </group>)}
 <Lathe pos={[d*1.78,0,-1.32]} profile={[[0,0],[.185,0],[.203,.05],[.14,.28],[.068,.35],[.061,2.33],[.147,2.41],[0,2.43]]} color={iron}/>
 <Lathe pos={[d*1.78,2.4,-1.32]} profile={[[0,0],[.14,0],[.18,.31],[0,.31]]} color="#ffe392"/>
 <Lathe pos={[d*1.78,2.71,-1.32]} profile={[[0,0],[.23,0],[.04,.15],[0,.19]]} color={iron}/>
 {seq(6).map(i=><Bevel key={i} size={[.91,.068,.19]} pos={[d*1.46,.04+.069*i,.86]} color={i%2?"#be7641":"#f3ba70"} ph="wood"/>)}
 {[-1,1].map(j=><Bevel key={j} size={[.112,.717,.11]} pos={[d*1.1,.358,.63+j*.29]} color={teal} ph="wood"/>)}
 </group>)}
 <Bevel size={[2.64,.087,.73]} pos={[0,.74,.63]} ph="planks" color="#855038"/>
 <Bevel size={[2.45,.145,.046]} pos={[0,.64,.939]} ph="wood" color="#165952"/>
 {seq(9).map(i=><Lathe key={i} pos={[(i-4)*.28,.66,.967]} rot={[1.57,0,0]} profile={[[0,0],[.018,0],[.018,.012],[0,.015]]} color={brass} metal={.76}/>)}
 </>});
function Cart({p,i}:{p:[number,number];i:number}){return <group position={[p[0],0,p[1]]}>
 <Bevel pos={[0,.4,0]} size={[1.3,.21,.66]} color={i?teal:"#db4524"}/>
 {seq(4).map(j=><Bevel key={j} pos={[0,.55+j*.092,0]} size={[1.54,.088,.59]} ph="wood" color="#eda965"/>)}
 {[-.44,.44].flatMap(x=>[-.3,.3].map(z=><Lathe key={x+":"+z} pos={[x,.2,z]} rot={[1.57,0,0]} color={iron} profile={[[0,0],[.194,0],[.2,.02],[.2,.08],[.18,.1],[0,.1]]}/>))}
 <Tube pts={[[.59,.35,.27],[.84,1,.27],[.84,1,-.27],[.59,.35,-.27]]} r={.024} color={iron}/></group>}
const pattern=seq(36).map(i=>{const j=i%12,k=Math.floor(i/12),x=(j-5.5)*.072,z=(k-1)*.098;
 const outline:[number,number][]= [[-.034,-.046],[.034,-.046],[.034,.021],[.013,.044],[-.009,.046],[-.034,.023]];
 return {x,z,outline,shade:["#242531","#393641","#383539","#22212a"][(j+k*3)%4]}});
function Char({p,g}:{p:number;g:number}){return <group position={[-.434,.036,0]} scale={[Math.max(.0001,p),1,1]}>
 <Bevel pos={[.434,0,0]} size={[.868,.008,.295]} color="#100d14" r={.002}/>
 {pattern.map(({x,z,outline,shade},i)=><group key={i} position={[x+.434,.005,z]} scale={[1-.08*g,1,1-.07*g]}>
 <Extrude outline={outline} depth={.007+.004*Math.sin(i*7)} bevel={.0014} rot={[-pi/2,0,0]} color={shade} rough={.69}/>
 </group>)}</group>}
function Fire({t,x}:{t:number;x:number}){return <group position={[x,.868,.523]}>
 {seq(11).map(i=><group key={i} position={[.015*(i-5),0,.036*Math.sin(6*t+i)]} rotation={[0,0,.24*Math.sin(i+t*9)]} scale={[1,.7+.34*Math.sin(14*t+i*2),1]}>
 <Lathe profile={[[0,0],[.032,.009],[.036,.046],[.019,.088],[0,.162]]} color="#ff4e0d"/>
 <Lathe pos={[0,.004,.018]} profile={[[0,0],[.029,.016],[.025,.044],[0,.096]]} color="#ffcf18"/>
 </group>)}
 <Glow p={[0,.064,.052]} t={t} r={.24} strength={.66} flicker/>
 <pointLight color="#ff8530" intensity={.78} distance={.78} position={[0,.13,0]}/>
 </group>}
export function World({t}:{t:number}){
 const burning=t<wa(6)||t>=wa(48)&&t<wa(54),h=torch(t),c=cut(t),p=t<wa(6)?.38+.47*unit(t,0,3):unit(t,wa(48),2.63),f=unit(t,wa(66),1.03)-unit(t,wa(95),.7);
 const up=unit(t,wa(123),.8),piece=sample(t);
 return <>
 <Yard/>{MOVERS.map((m,i)=><Cart key={i} p={m.at(t)} i={i}/>)}
 <Dust box={[[-1.6,.3,-1.1],[1.6,2.28,.42]]} t={t} n={24} size={.006}/><LightPool p={[0,.008,1.32]} r={1.3} strength={.29}/>
 <group position={[-.56,.82+.21*lift(t),.516]} rotation={[pi*f,0,0]}>
 <Bevel size={[.88,.069,.303]} color="#f9c382" ph="wood" r={.005}/>
 {p>.001&&<Char p={p} g={unit(t,wa(53),2.21)}/>}</group>
 {burning&&<><Made id="sugi-burner" parts={torchParts} mat={mat} pos={[h[0],h[1]-.103,h[2]]} blob={false}/>
 <Fire t={t} x={h[0]}/></>}
 <group position={[offer(t),.82+.15*up,.516]}>
 <Bevel size={[.88,.069,.303]} color="#ffdfab" ph="wood" r={.005}/>
 {seq(3).map(i=>{const a=unit(t,wa(36)+i*.91,.82);return a>0&&<Tube key={i} pts={seq(12).map(j=>[-.19+i*.123+j*.009*a,.035,.06*Math.sin(pi*j*a/11)-.049])} r={.006} color="#4c220f"/>})}</group>
 {t>=wa(33)&&t<wa(44)&&<group position={c} rotation={[-.49,0,.08]}>
 <Lathe profile={[[0,-.052],[.019,-.052],[.024,.011],[.02,.082],[0,.086]]} color="#9b3020" ph="wood"/>
 <Lathe profile={[[0,-.07],[.018,-.07],[.019,-.047],[0,-.047]]} color={brass} metal={.8}/>
 <Bevel pos={[0,-.114,.0]} size={[.037,.095,.012]} color="#697887" metal={.85} rough={.35}/></group>}
 {t>=wa(72)&&t<wa(92)&&<group position={piece}><Bevel pos={[.153,0,0]} size={[.406,.102,.126]} color="#ffca87" ph="wood" r={.003}/><Bevel pos={[.153,.059,0]} size={[.406,.016,.127]} color="#262329" r={.002}/></group>}
 {t>=wa(24)&&t<wa(30)&&<group position={[0,1.28,-.49]}><Bevel size={[.84,.44,.028]} color="#ffe4a7"/>{seq(7).map(i=><group key={i} position={[(i-3)*.105,0,.03]}><Bevel size={[.098,.31,.02]} color={iron}/>{seq(4).map(j=><Tube key={j} pts={[[-.04,.14-.072*j,.014],[0,.09-.072*j,.014],[.04,.14-.072*j,.014]]} color={brass} r={.004}/>)}</group>)}</group>}
 <Twinkle p={[-.28,.91,.58]} t={t} at={wa(71)} size={.28}/><Burst p={[.31,1.52,.15]} t={t} at={wa(78)} size={.33}/>
 </>}
