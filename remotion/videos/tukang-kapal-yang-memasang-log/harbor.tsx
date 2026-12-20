import React from "react";
import {Bevel as Box,Lathe,Tube,Extrude} from "../../src/ricks3/shapes.tsx";
import {PHGround,House} from "../../src/ricks3/stage.tsx";
import {flat,MOVERS} from "./cast.ts";
const cream="#fff3d3",ink="#15344d",red="#ea4231",gold="#ffb626",seq=(n:number)=>Array.from({length:n},(_,i)=>i);
function Boat({t,i,x,z}:{t:number;i:number;x:number;z:number}){
 const paint=i%2?"#008a91":"#224c89";
 return <group position={[x,-.09+.04*Math.sin(3*t+i),z]} rotation={[0,i%2?Math.PI:0,.035*Math.sin(2*t+i)]}>
 <Extrude outline={[[-1.39,.62],[-1.08,0],[.87,0],[1.48,.73],[.8,.6]]} depth={.88} color={paint} bevel={.045}/>
 <Box pos={[0,.58,0]} size={[2.79,.085,.99]} color={cream}/>
 <Box pos={[-.26,.9,0]} size={[1.22,.62,.83]} color={cream}/>
 <Box pos={[-.26,1.25,0]} size={[1.44,.12,1.02]} color={red}/>
 <Lathe pos={[-.52,1.31,0]} profile={[[0,0],[.029,0],[.024,.75],[0,.75]]} color={ink}/>
 {[-1,1].map(d=><group key={d}>
 <Box pos={[0,.24,d*.449]} size={[2.27,.08,.024]} color={red}/>
 {[-1,0,1].map(j=><Box key={j} pos={[-.26+j*.38,.98,d*.417]} size={[.31,.29,.024]} color={ink}/>)}
 {[-.92,.67].map(j=><mesh key={j} position={[j,.43,d*.505]}><torusGeometry args={[.141,.048,8,22]}/><meshStandardMaterial color="#232531"/></mesh>)}
 </group>)}
 <group position={[-.52,1.95,0]} rotation={[0,.23*Math.sin(t*5),0]}>{[red,cream].map((c,j)=><Box key={j} color={c} pos={[-.21,-j*.13,0]} size={[.42,.13,.026]}/>)}</group>
 </group>
}
const Dock=React.memo(function Dock(){return <>
 <PHGround ph="tiles" color="#19b5c9" y={-.15}/>
 <Box pos={[0,-.165,2.7]} size={[19,.32,10.6]} color="#cc9969" ph="planks"/>
 <Box pos={[0,-.14,-10]} size={[30,.38,6]} color="#d6b783" ph="tiles"/>
 <House p={[0,0,-10]} size={[5,4.7,4]} wall="#ffc361" windows={3} tile={.26} storeys={2}/>
 <House p={[-5.1,0,-10]} size={[4.6,3.8,4]} wall="#53c3c2" windows={3} tile={.25}/>
 <House p={[5.1,0,-10]} size={[4.6,4,4]} wall="#f27850" windows={3} tile={.23}/>
 <House p={[-6,0,1]} size={[5,4,4]} rot={1.57} wall="#8bd3ba" windows={3} tile={.23}/>
 <House p={[6,0,1]} size={[5,3,4]} rot={-1.57} wall="#ffae43" windows={3} tile={.23}/>
 {[-1,1].map(d=><group key={d}>
 <Box pos={[d*3.45,2.7,-7.49]} size={[.34,5.4,.4]} color={gold}/>
 <Box pos={[d*2.4,5.31,-7.49]} size={[3.45,.25,.33]} color={gold}/>
 <Tube pts={[[d*.85,5.22,-7.49],[d*.85,3.4,-7.49]]} r={.021} color={ink}/>
 <Box pos={[d*.85,3.28,-7.49]} size={[.22,.26,.23]} color={ink}/>
 {seq(3).map(i=><group key={i} position={[d*(1.94+i*.64),.32,.33]}>
 <Box size={[.59,.64,.8]} color={i%2?red:"#218599"} ph="planks"/>
 <Box size={[.63,.08,.85]} pos={[0,.29,0]} color={cream}/>
 </group>)}
 {seq(4).map(i=><Lathe key={i} pos={[d*(.94+1.68*i),0,-2.48]} profile={[[0,0],[.142,0],[.125,.37],[.158,.38],[.158,.46],[0,.46]]} color={ink}/>)}
 {[-1,1].map(j=><Box key={j} pos={[d*1.09,.218,.6+j*.24]} size={[.1,.436,.11]} color={ink}/>)}
 <Box pos={[d*2.48,.24,2.61]} size={[1.43,.49,1.42]} color="#99562e" ph="planks"/>
 </group>)}
 <Box pos={[0,.45,.6]} size={[2.68,.105,.68]} color="#91542d" ph="planks"/>
 <Box pos={[0,.372,.88]} size={[2.56,.073,.053]} color={gold}/>
 </>});
export function Harbor({t}:{t:number}){return <><Dock/>
 {flat(t)&&<Box pos={[0,.611,.6]} size={[2.54,.215,.65]} ph="planks" color="#af632c"/>}
 {MOVERS.map((m,i)=><Boat key={i} i={i} t={t} x={m.at(t)[0]} z={m.at(t)[1]}/>)}
 {seq(5).map(i=><Boat key={i} i={i} t={t} x={[-8,-4.95,5,8,11][i]} z={-4.5}/>)}
 {seq(50).map(i=><mesh key={i} position={[(i*7.34)%16-8,-.138,-2.72-i%12*.34]} scale={[.31+.21*Math.sin(i+t*2),.008,.049]}><boxGeometry/><meshBasicMaterial color="#97f1ed"/></mesh>)}
 </>}
