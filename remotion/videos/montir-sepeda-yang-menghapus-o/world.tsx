import {ratio} from "./drive.ts";
import React from "react";
import * as G from "three";
import {Made,lathe} from "../../src/ricks3/made.tsx";
import {Bevel,Blob,Lathe,Tube} from "../../src/ricks3/shapes.tsx";
import {PHGround} from "../../src/ricks3/stage.tsx";
import {Dust,Glow,LightPool,Sway} from "../../src/ricks3/alive.tsx";
import {Cycle,Service,bar,many,ring,teal,orange} from "./bikes.tsx";
import {a,sat,roll,T,bikeAt,cut,paper,onRoad,WASH} from "./cast.ts";
import {Twinkle,Sweat,Burst} from "../../src/ricks3/hyper.tsx";
import {Prints,Inside} from "./cutaway.tsx";

const wood={color:"#a85a39",ph:"wood",rep:[2,4] as [number,number]},dark={color:"#263048",fin:"paint" as const};
const rack=()=>({
 tyres:many(15,i=>ring(.289,.031).rotateY(1.12).translate(.5*i-3.5,.32,0)),
 rims:many(15,i=>ring(.26,.008).rotateY(1.12).translate(.5*i-3.5,.32,0)),
 body:many(15,i=>bar([i*.5-3.5,.32,0],[i*.5-3.46,.87,-.27],.023)),
 bars:many(15,i=>bar([i*.5-3.67,.87,-.22],[i*.5-3.25,.87,-.27],.025)),
 grips:many(15,i=>bar([i*.5-3.67,.87,-.22],[i*.5-3.58,.87,-.23],.031)),
 spokes:many(15,i=>many(7,j=>bar([0,0,0],[Math.sin(j*.898)*.27,Math.cos(j*.898)*.27,0],.004).rotateY(1.12).translate(i*.5-3.5,.32,0))).flat()
});
const tools=()=>({
 peg:many(9,i=>ring(.061,.012,i*.21-.84,.17,.02,12)),
 shaft:many(9,i=>bar([i*.21-.84,.1,0],[i*.21-.84,-.18+(i%3)*.048,0],.022)),
 caps:many(9,i=>bar([i*.21-.84,-.065+(i%3)*.048,0],[i*.21-.84,-.195+(i%3)*.048,0],.028))
});
const canopy=()=>({
 shade:many(13,i=>new G.BoxGeometry(.57,.085,4.08).rotateX(.105).translate((i-6)*.57,2.95,-1.45)).filter((_,i)=>!(i%2)),
 cream:many(6,i=>new G.BoxGeometry(.57,.085,4.08).rotateX(.105).translate((i-2.5)*1.14,2.95,-1.45)),
 edge:many(13,i=>new G.CylinderGeometry(.28,.28,.08,32,1,false,0,Math.PI).rotateY(Math.PI/2).rotateX(-Math.PI/2).translate((i-6)*.57,2.73,.56)),
 beams:[bar([-3.72,2.69,.1],[3.72,2.69,.1],.055),...[-2.35,2.35].map(x=>bar([x,0,-.12],[x,2.78,-.12],.085))]
});
const fern=()=>({
 vase:lathe([[0,0],[.16,0],[.22,.31],[.24,.33],[.24,.37],[0,.37]],36),
 leaves:many(18,i=>new G.SphereGeometry(1,7,6).scale(.083,.26,.034).translate(0,.18,0).rotateZ(.38+i%5*.24).rotateY(i*2.4).translate(0,.36,0))
});
const Shop=React.memo(function Shop(){
 return <>
 <PHGround ph="concrete" color="#ccad8b" y={-.005}/>
 <Bevel pos={[0,1.48,-3.4]} size={[9,3,.21]} ph="plaster" rep={[4,2]} color="#52bcb7"/>
 <Bevel pos={[0,.54,-3.22]} size={[9,1.08,.15]} ph="planks" rep={[6,1]} color="#20516b"/>
 <Bevel pos={[0,1.11,-3.19]} size={[9,.11,.29]} ph="wood" color="#e99c4a"/>
 <Made id="awning" parts={canopy} mat={{shade:{color:"#df4926",ph:"fabric"},cream:{color:"#ffedbe",ph:"fabric"},edge:{color:"#ffa01a",fin:"paint"},beams:wood}} blob={false}/>
 <Made id="spareRentals" parts={rack} pos={[0,0,-2.78]} mat={{tyres:dark,rims:{color:"#e5e8ef"},body:{color:"#ffac27"},grips:{color:"#ff6439"},bars:dark,spokes:dark}}/>
 {[-1,1].map(s=><group key={s}><Bevel size={[2.08,.76,.095]} pos={[s*1.41,1.74,-3.15]} ph="wood" rep={[2,1]} color="#905128"/>
 <Made id="handTools" parts={tools} pos={[s*1.41,1.74,-3.05]} stands={false} mat={{peg:{color:"#e9e8ce",metal:.44},shaft:{color:"#b6c0d1"},caps:{color:"#e74c25"}}}/>
 <Made id="potHerb" parts={fern} pos={[s*2.36,0,.58]} mat={{vase:{color:"#c7502e",ph:"plaster"},leaves:{color:"#579431"}}}/>
 <Bevel color="#ffecbb" ph="plaster" size={[.35,2.53,2.66]} pos={[s*4.28,1.25,-2.01]}/>
 {many(3,i=><group key={i} position={[s*(2.82+.39*i),2.27,-2.92]}><mesh castShadow><torusGeometry args={[.325,.05,9,36]}/><meshStandardMaterial color="#222739"/></mesh></group>)}
 <Tube pts={[[s*2.3,2.68,.06],[s*1.48,2.53,-.15],[0,2.42,-.25]]} color="#3b2a28" r={.011}/>
 </group>)}
 {many(7,i=><group key={i} position={[(i-3)*.63,2.41+.022*(i-3)**2,-.17]}><Lathe profile={[[.01,0],[.042,0],[.043,.078],[.018,.083]]} color="#382229"/><Blob size={[.078,.102,.078]} pos={[0,-.037,0]} color="#fff4ab" lumpy={0} seg={32}/><Glow p={[0,-.04,.04]} r={.123} strength={.57}/></group>)}
 <LightPool p={[0,.012,-.59]} r={2.53} color="#ffcf8a" strength={.32}/>
 </>;
});
const field=()=>Object.fromEntries(["sprout","light","base"].map((k,j)=>[k,many(105,i=>{
 const x=(i%21-10)*1.1,z=-Math.floor(i/21)*1.44,h=-z*.13;
 return new G.DodecahedronGeometry(1,1).scale(.86,.45,.69).rotateY((i%2)*3.76).translate(x+.27*Math.cos(i%2+j),h+.26+.13*j+.074*Math.sin((i%2)*5),z+j*.147)
})]));
const hill=()=>({mountain:many(9,i=>new G.SphereGeometry(1,28,12).scale(9,5+3*Math.sin(i*68),6).translate(i*7-29,0,-23)),mist:many(20,i=>new G.SphereGeometry(1,20,10).scale(3,1.2,1.4).translate(i*2.6-23,8+2*Math.sin(i),-25))});
const grove=()=>({
 trunks:many(10,i=>bar([i*2.8-13.8,0,0],[i*2.8-13.8,2.9+.38*Math.cos((i%2)*8),0],.105)),
 leaf:many(10,i=>many(6,j=>new G.DodecahedronGeometry(.96,1).translate(i*2.8-13.8+.62*Math.cos(j*4),2.93+.4*Math.sin(j)+.38*Math.cos((i%2)*8),.53*Math.cos(j)))).flat()
});
function GritPlume({p,u,r}:{p:[number,number,number];u:number;r:number}){
 return <group position={p}>{many(12,i=><mesh key={i} position={[Math.sin(i*24)*r*u,(.16+i*.06)*r*u,Math.cos(i*4)*r*.52*u]} scale={r*(.11+.38*u)}><sphereGeometry args={[1,32,16]}/><meshBasicMaterial transparent depthWrite={false} opacity={Math.min(.8,Math.sin(Math.PI*sat(u))*.54)} color="#f6d397"/></mesh>)}</group>
}
function Trail({t}:{t:number}){
 const time=t-T.road,slide=-(time*3.8)%2.2;
 return <>
 <PHGround ph="concrete" tile={3} p={[-time*3.8,0]} color="#d19c62" y={-.006}/>
 <Made id="estatePeaks" parts={hill} mat={{mountain:{color:"#469290"},mist:{color:"#eefeff"}}} pos={[-time*.36,0,0]} stands={false}/>
 <Made id="estateGrove" parts={grove} mat={{trunks:wood,leaf:{color:"#207649"}}} pos={[-time*.38,0,-8]} blob={false}/>
 {(t<a(66)-.1?[-1,1]:[-1]).map(s=><group key={s} rotation={[0,s>0?Math.PI:0,0]} position={[slide,0,s*3.45]}>
 <Made id="teaRows" parts={field} mat={{sprout:{color:"#197151"},light:{color:"#79a626"},base:{color:"#9cc629"}}} blob={false}/>
 {many(10,i=><group position={[i*2.2-9.9,0,.72]} key={i}>
 <Bevel size={[.11,.56,.11]} pos={[0,.23,0]} color="#ffe3af" ph="wood"/><Bevel size={[.12,.115,.12]} pos={[0,.401,0]} color="#ef5626"/>
 <Blob pos={[.68,.022,.8]} size={[.25,.09,.13]} color="#a7714e" seg={32}/>
 </group>)}
 </group>)}
 {many(4,i=>{const [x,z]=bikeAt(i,t),k=roll(i,t);return <group key={i}>
 <Cycle x={x} z={z} col={i<2?orange:teal} k={k} w={k*ratio}/>
 <LightPool p={[x,.01,z]} r={.91} strength={.55} color="#431918" stretch={.36}/>
 <GritPlume p={[x-.94,.18,z]} u={.52+.14*Math.sin(t*8+i)} r={.71}/>
 </group>})}
 {/* The larger dust cloud is composited over both depth layers in index.tsx. */}
 <Dust box={[[-4,.02,-1],[5,1.6,1.56]]} t={t} n={46} size={.032}/>
 </>;
}
export function World({t}:{t:number}){
 if(onRoad(t))return <Trail t={t}/>;
 if(paper(t))return <Prints t={t}/>;
 if(cut(t))return <Inside t={t}/>;
 return <>
 <Shop/>
 <Service t={t}/>
 <Twinkle p={[.71,.64,.2]} t={t} at={a(38)} size={.45}/><Sweat p={[1.18,1.53,-.42]} t={t} from={a(154)} to={a(157)+.47}/><Burst p={[1.01,1.08,-.28]} t={t} at={a(102)} size={.87}/>
 <Sway p={[0,2.18,-2.88]} t={t} amp={6}><Tube pts={[[0,.44,0],[0,.22,0],[0,0,0]]} color="#383245" r={.009}/><Lathe color="#f18a17" profile={[[.19,0],[.16,.08],[.05,.14],[0,.15]]}/><Glow p={[0,-.01,0]} r={.21}/></Sway>
 {t>=a(98)-.11&&t<a(103)&&<GritPlume p={[.77,1.02,.19]} u={sat((t-a(98)+.11)/2.07)} r={.76}/>}
 <Dust box={[[-2,.04,-2],[2,2,.22]]} t={t} size={.011} n={29}/>
 {WASH(t)&&<LightPool p={[1,.01,0]} r={2.34} color="#ff9f49" strength={.7}/>}
 </>;
}
