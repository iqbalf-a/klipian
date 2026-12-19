import React,{useMemo} from "react";
import {Bevel,Lathe,Tube,Blob} from "../../src/ricks3/shapes.tsx";
import {Sway,Steam} from "../../src/ricks3/alive.tsx";
import {painted} from "../../src/ricks3/core.ts";
import {House} from "../../src/ricks3/stage.tsx";
const seq=(n:number)=>Array.from({length:n},(_,i)=>i), sides=[-1,1], cream="#fff0c6",pine="#145058";
function Shop({d}:{d:number}){
 const color=d<0?"#b73f29":"#147567";
 const sign=useMemo(()=>painted(640,128,c=>{
 c.fillStyle=color;c.fillRect(0,0,640,128);c.font="900 79px sans-serif";c.textAlign="center";c.fillStyle=cream;c.fillText(d<0?"KEDAI KOPI":"TOKO BUAH",320,92)}),[d,color]);
 return <group position={[4.75*d,0,-6.48]}>
 <mesh position={[-d*1.07,2.67,.11]}><planeGeometry args={[1.74,.42]}/><meshBasicMaterial map={sign}/></mesh>
 {seq(11).map(i=><group key={i} position={[(i-5)*.32,2.23,0]}>
 <Bevel size={[.322,.056,1.19]} pos={[0,0,.37]} rot={[.29,0,0]} color={i%2?cream:color} ph="fabric"/>
 <Bevel size={[.321,.18,.05]} pos={[0,-.246,.939]} r={.024} color={i%2?cream:color}/></group>)}
 <Bevel pos={[0,.406,.33]} size={[3.26,.81,.68]} ph="planks" color={color}/>
 <Bevel pos={[0,.837,.33]} size={[3.39,.064,.78]} ph="wood" color="#dda969"/>
 {d<0?seq(4).map(i=><Lathe key={i} pos={[-1.21+i*.64,.87,.31]} color={i%2?cream:"#8097a1"} profile={[[0,0],[.16,.008],[.17,.28],[.12,.35],[.17,.37],[.06,.39],[.04,.45],[0,.45]]}/>):seq(15).map(i=><Blob key={i} pos={[-1.38+i%8*.37,.995+Math.floor(i/8)*.22,.34]} size={[.32,.31,.32]} color={i%3?"#ffa524":"#76b733"} seed={i}/>)}
 </group>
}
const Block=React.memo(function Block(){
 return <>
 <House p={[-9.7,0,-9]} size={[5,5,4]} windows={3} tile={.23} wall="#e87955" storeys={2}/>
 <House p={[9.8,0,-9]} size={[5,3.7,4]} windows={3} tile={.23} wall="#7bbacb"/>
 <House p={[0,0,-16]} size={[10,6,5]} windows={5} tile={.25} wall="#ffe7b5" storeys={2}/>
 <Bevel pos={[0,.017,-5.82]} size={[24,.04,1.88]} color="#dcc7ab" ph="tiles"/>
 <Bevel pos={[0,2.44,-6.26]} size={[5.32,.16,1.19]} color={pine}/>
 <Bevel pos={[0,2.35,-5.68]} size={[5.28,.07,.05]} color="#ffc659"/>
 {sides.map(d=><group key={d}>
 <Shop d={d}/>
 <Bevel pos={[d*2.38,1.19,-5.92]} size={[.2,2.34,.23]} color={pine} ph="wood"/>
 <Bevel pos={[d*1.75,3.34,-6.41]} size={[1.41,.23,.44]} color="#974731" ph="terracotta"/>
 {seq(6).map(i=><group key={i} position={[d*1.75-.54+i*.22,3.53,-6.37]}><Blob size={[.32,.29,.35]} color="#36804c" seed={i}/><Blob size={[.14,.14,.13]} pos={[0,.114,.098]} color={i%2?"#ff5478":"#ffc633"}/></group>)}
 <Bevel pos={[d*1.94,.31,-6.07]} size={[.62,.58,.63]} color="#ad4d2e" ph="terracotta"/>
 <Lathe pos={[d*1.94,.56,-6.07]} color="#86502a" ph="wood" profile={[[0,0],[.088,0],[.054,1.09],[0,1.12]]}/>
 <Bevel pos={[d*2.4,.16,2.61]} size={[1.02,.3,2.34]} color="#bd6848" ph="brick"/>
 {seq(4).map(i=><Blob key={i} pos={[d*2.4,.43,1.81+i*.54]} size={[.87,.63,.76]} color={i%2?"#548e37":"#327641"} seed={i}/>)}
 <Tube r={.039} pts={[[d*2.4,2.09,-5.91],[d*2.38,2.1,-5.66],[d*2.34,1.93,-5.65]]} color="#ca963b"/>
 </group>)}
 {seq(8).map(i=><Bevel key={i} pos={[-3.1,.012,-4.52+i*.396]} size={[1.25,.009,.207]} color="#f6e8c7"/>)}
 <Tube pts={[[-6,4.56,-5.26],[0,4.01,-5.26],[6,4.56,-5.26]]} color="#4d3930" r={.014}/>
 </>
});
export function Street({t}:{t:number}){return <>
 <group position={[0,0,3.26]}>
 {sides.map(d=><Bevel key={d} pos={[d*1.32,.002,0]} size={[.052,.01,3.42]} color={cream}/>)}
 {seq(5).map(i=><group key={i} position={[0,.004,(i-2)*.59]} rotation={[0,.785,0]}><Bevel size={[.376,.012,.376]} color={cream}/><Bevel pos={[0,.011,0]} size={[.241,.009,.241]} color={pine}/></group>)}
 </group>
 <Block/><Steam p={[-4.67,1.32,-6.14]} t={t} h={.61} n={5}/>
 {sides.map(d=><group key={d}>
 <Sway t={t} p={[d*1.94,1.22,-6.07]} amp={4} phase={d}>
 {seq(5).map(i=><Blob key={i} pos={[.24*Math.sin(i*3),.29+.19*Math.cos(i*2.6),.16*Math.sin(i*2)]} size={[.66,.59,.61]} seed={i+5} color={i%2?"#7aae35":"#338254"}/>)}</Sway>
 <Sway t={t} p={[d*2.34,1.94,-5.65]} amp={5} phase={d}><Lathe pos={[0,-.43,0]} profile={[[0,0],[.1,0],[.144,.17],[.13,.3],[.084,.42],[0,.43]]} color="#eb4826"/><Lathe pos={[0,-.5,0]} profile={[[0,0],[.053,.01],[.08,.09],[0,.1]]} color="#ffba27"/></Sway>
 </group>)}
 {seq(15).map(i=><Sway key={i} t={t} p={[(i-7)*.74,4.01+.0084*(i-7)**2,-5.26]} axis="x" phase={i*.42} amp={15}><Lathe pos={[0,-.29,0]} profile={[[0,0],[.125,.29],[0,.29]]} seg={32} color={["#ffaf1b","#e33e28","#158879"][i%3]}/></Sway>)}
 </>}
export function Shuttle({p,i,t}:{p:[number,number];i:number;t:number}){
 const paint=i?"#148ba1":"#ec9225";
 return <group position={[p[0],.008,p[1]]} rotation={[0,i?Math.PI:0,0]}>
 <Bevel pos={[0,.43,0]} size={[2.12,.46,1.01]} r={.14} color={paint}/>
 <Bevel pos={[-.18,.86,0]} size={[1.54,.66,.96]} r={.16} color="#264455" metal={.32}/>
 <Bevel pos={[-.18,1.19,0]} size={[1.56,.11,1.01]} r={.051} color={cream}/>
 {sides.map(d=><group key={d}>
 <Bevel pos={[-.24,.886,d*.48]} size={[.062,.51,.025]} color={cream}/>
 <Bevel pos={[.99,.482,d*.32]} size={[.15,.114,.18]} color="#ffefb6"/>
 <Bevel pos={[-1.02,.51,d*.32]} size={[.09,.18,.12]} color="#d72620"/>
 {sides.map(j=><group key={j} position={[j*.669,.217,d*.48]} rotation={[0,0,-t*13]}>
 <Lathe rot={[Math.PI/2,0,0]} pos={[0,0,-.075]} color="#212431" profile={[[0,0],[.194,0],[.215,.03],[.215,.12],[.194,.15],[0,.15]]}/>
 <Bevel pos={[0,0,d*.079]} size={[.23,.092,.015]} color="#cbdbdb"/></group>)}
 </group>)}</group>}
