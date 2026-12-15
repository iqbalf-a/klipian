import {painted,rnd} from "../../src/ricks3/core.ts";
import React from "react";
import {Bevel,Lathe,Tube,Extrude} from "../../src/ricks3/shapes.tsx";
import {House,PHGround} from "../../src/ricks3/stage.tsx";
import {Dust,LightPool} from "../../src/ricks3/alive.tsx";
import {wa,T,fade,grip,saw,MOVERS} from "./cast.ts";
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
const iron="#263645",brass="#eea839",wax="#fff4c1";
const Table=({x,z}:{x:number,z:number})=><group position={[x,0,z]}>
 <Bevel size={[2.3,.1,.9]} pos={[0,.78,0]} ph="wood"/>
 {[-1,1].flatMap(i=>[-1,1].map(j=><Bevel key={i*3+j} pos={[i*.95,.36,j*.32]} size={[.105,.75,.105]} ph="wood" color="#895943"/>))}
</group>;
const Yard=React.memo(()=><>
 <House p={[-5.8,0,-11]} size={[10,4,5]} wall="#8dd4cd" tile={0.45} windows={4}/>
 <House p={[5.8,0,-11]} size={[10,4,5]} wall="#ffce88" tile={0.45} windows={4}/>
 <House p={[0,0,-18]} size={[16,5,5]} wall="#edba8a" tile={0.45} windows={6}/>
 <House p={[-8,0,-1]} size={[4,3.5,7]} wall="#fcdfab" tile={0.45} windows={2}/>
 <House p={[8,0,-1]} size={[4,3.5,7]} wall="#fcdfab" tile={0.45} windows={2}/>
 <PHGround ph="concrete" color="#efe1d4" y={-.012}/>
 {[-1,1].map(d=><group key={d}>
  <Table x={d*3.7} z={-.5}/>
  {seq(6).map(i=><Table key={i} x={d*3.8} z={1.2+i*1.75}/>)}
  {[-1,1].map(i=><Bevel key={i} pos={[d*2.32,.34,.74+i*.19]} size={[.12,.68,.12]} color={iron}/>)}
  {seq(11).map(i=><Bevel key={i} pos={[d*4.08,.09+i*.14,-2.18]} size={[2.68-i%3*.12,.12,.63]} ph="wood" color={i%2?"#bd7743":"#ebb476"}/>)}
  {seq(6).map(i=><Bevel key={i} pos={[d*(2.95+i*.38),1.27,-3]} size={[.35,2.55,.14]} rot={[0,.11,d*.11]} ph="wood"/>)}
 </group>)}
 <Bevel pos={[0,-.022,-5.29]} size={[30,.05,4.54]} ph="concrete" color="#63717a"/>
 {seq(12).map(i=><Bevel key={i} pos={[i*2-11,.011,-5.31]} size={[1.2,.012,.066]} color="#fef1c9"/>)}
 {seq(5).map(i=><Bevel key={i} pos={[0,.07+.125*i,7.63]} size={[4.6,.1,1.28]} ph="wood"/>)}
 <Bevel pos={[0,.657,.75]} size={[5.25,.094,.58]} ph="planks" color="#905438"/>
 {[-1,0,1].map(x=><Bevel key={x} pos={[x*1.1,.334,.73]} size={[.1,.67,.4]} color={iron}/>)}
 <LightPool p={[-.65,.005,0]} r={2.2} strength={.24}/>
</>);
function Trolley({x,z}:{x:number,z:number}){return <group position={[x,0,z]}>
 <Bevel size={[1.75,.14,.75]} pos={[0,.38,0]} color="#d84323"/>
 {[-.58,.58].map(a=><Lathe key={a} pos={[a,.18,.41]} rot={[Math.PI/2,0,0]} profile={[[0,0],[.17,0],[.18,.02],[.18,.09],[0,.09]]} color={iron}/>)}
 {seq(4).map(i=><Bevel key={i} size={[1.81,.115,.68]} pos={[0,.51+.12*i,0]} ph="wood"/>)}
 <Tube pts={[[-.83,.39,.3],[-1.08,.97,.29],[-1.08,.97,-.29],[-.83,.39,-.3]]} color={iron} r={.033}/>
 </group>}
function Tin(){return <group position={[-.91,.858,.7]}>
 <Lathe profile={[[0,0],[.136,0],[.14,.012],[.14,.215],[.15,.22],[.15,.23],[.132,.23],[.132,.19],[0,.19]]} metal={.57} color="#ccd5d9"/>
 <Lathe profile={[[.142,.025],[.142,.198]]} color="#068384"/>
 <Lathe profile={[[0,.213],[.131,.213]]} color={wax}/>
 <Tube pts={[[-.14,.17,0],[-.152,.1,.1],[0,.06,.15],[.152,.1,.1],[.14,.17,0]]} color={iron} r={.007}/>
 </group>}
function Brush({t}:{t:number}){const [x,y,z]=grip(t);return <group position={[x,y,z]} rotation={[0,0,-.62]}>
 <Lathe profile={[[0,-.08],[.032,-.08],[.024,.03],[.04,.116],[.026,.14],[0,.14]]} color="#ba3721"/>
 <Bevel pos={[0,-.092,0]} size={[.044,.087,.132]} color="#becbd9" metal={.68} r={.005}/>
 {seq(9).map(i=><Bevel key={i} pos={[0,-.18,i*.014-.056]} size={[.044,.1+i%3*.004,.013]} color={i%2?"#e9c27b":"#cca769"} r={.003}/>)}
 <Bevel pos={[0,-.221,0]} size={[.049,.043,.133]} color={wax} r={.008}/>
 </group>}
const Plank=React.memo(({len}:{len:number})=>{
 const grain=React.useMemo(()=>painted(1024,256,c=>{
 c.fillStyle="#dfa264";c.fillRect(0,0,1024,256);
 for(let i=0;i<52;i++){
 const y=i*5,offset=18*Math.sin(i*.18);
 c.beginPath();c.moveTo(0,y);c.bezierCurveTo(310,y+offset,575,y-offset,1024,y);
 c.strokeStyle=i%3?"rgba(119,49,9,0.24)":"rgba(255,228,138,.36)";
 c.lineWidth=.8+3*rnd(i);c.stroke()}
 }),[]);
 return <Bevel pos={[len/2,.78,.74]} size={[len,.15,.45]} map={grain} r={.003}/>
});
function Tape({t,left}:{t:number,left:boolean}){
 const length=left?2:Math.max(.005,2*fade(t,wa(75),1.48));
 return <group position={[left?-2.28:2.28,.872,.855]} scale={[left?1:-1,1,1]}>
 <Bevel pos={[length/2,0,0]} size={[length,.012,.104]} color="#ffd32b" r={.002}/>
 {seq(101).filter(i=>i*.02<=length).map(i=><Bevel key={i} pos={[i*.02,.009,-.019]} size={[.004,.004,i%5?.033:.066]} r={.001} color={i%10?iron:"#cc2717"}/>)}
 <Bevel pos={[length,.04,0]} size={[.101,.13,.14]} color={iron} r={.024}/>
 <Bevel pos={[length,.04,.066]} size={[.072,.077,.02]} color="#f44420" r={.01}/>
 </group>}
export function World({t}:{t:number}){
 const fall=fade(t,wa(73),.52), grow=fade(t,T.split,.75)*(.28+.72*fade(t,wa(56),1.64));
 const coat=.22+.78*fade(t,0,1.76);
 const [sx,sy,sz]=saw(t);
 return <>
 <Yard/>
 {MOVERS.map(m=>{const [x,z]=m.at(t);return Math.abs(x)<12?<Trolley key={m.id} x={x} z={z}/>:null})}
 <Dust t={t} box={[[-2,.1,-1.8],[2,2,.34]]} n={34} size={.009}/>
 <group position={[-2.28,0,0]}><Plank len={2}/></group>
 <Bevel pos={[-.28,.777,.517+.225*coat]} size={[.014,.15,.45*coat+.003]} color={wax} r={.002}/>
 <Bevel pos={[-.3,.856,.517+.225*coat]} size={[.052,.007,.45*coat+.003]} color={wax} r={.002}/>
 <Bevel pos={[-2.28,.78,.74]} size={[.012,.149,.448]} color={wax} r={.002}/>
 <Tin/>{(t<T.setup||t>=wa(30)&&t<wa(34))&&<Brush t={t}/>}
 <group position={[.48,0,0]}><Plank len={1.8}/></group>
 {fall<1&&<group position={[.28-.14*fall,-.73*fall*fall,.53*fall]} rotation={[0,0,fall*.45]}>
 <Plank len={.2}/>
 {grow>0&&<group position={[0,.857,.705]} scale={[grow,1,.65+grow*.35]}>
 <Extrude outline={[[0,-.014],[.05,.002],[.087,-.019],[.103,-.012],[.18,-.032],[.103,-.004],[.091,-.011],[.051,.016],[0,.015]]} depth={.003} bevel={0} rot={[Math.PI/2,0,0]} color="#200e08"/>
 <Tube pts={[[0,0,0],[-.003,-.046,.015],[-.003,-.107,-.003]]} r={.007} color="#260f08"/>
 </group>}</group>}
 {t>=wa(69)&&t<wa(74)&&<group position={[sx,sy,sz]}>
 <Bevel size={[.062,.12,.16]} color="#bf4324"/>
 <Bevel pos={[0,-.058,.33]} size={[.013,.147,.57]} metal={.63} color="#9eadb5" r={.002}/>
 {seq(22).map(i=><Bevel key={i} pos={[0,-.128,.067+i*.025]} size={[.013,.022,.022]} rot={[.78,0,0]} r={.001} color={iron}/>)}
 </group>}
 {t>=wa(75)&&t<T.cut&&<Tape t={t} left={t>=T.pass}/>}
 {t>=wa(112)&&<group position={[2.25-1.64*fade(t,wa(112),2.23),.97,.32]} rotation={[0,0,-.17]}><Bevel size={[1.16,.19,.12]} ph="wood"/></group>}
 </>}

