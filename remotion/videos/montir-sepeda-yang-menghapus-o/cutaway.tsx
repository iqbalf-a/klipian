
import * as G from "three";
import {Made} from "../../src/ricks3/made.tsx";
import {Bevel,Blob,Extrude,Lathe} from "../../src/ricks3/shapes.tsx";
import {Glow,Dust} from "../../src/ricks3/alive.tsx";
import {a,sm,sat,T} from "./cast.ts";
import {many,bar} from "./bikes.tsx";

const stamp=()=>({
 plates:many(5,i=>new G.SphereGeometry(1,14,6).scale(.033,.001,.022).translate((i-2)*.059,.001,0)),
 pins:many(5,i=>bar([(i-2)*.059,.001,0],[(i-2)*.059,.002,0],.009)),
 grains:many(82,i=>new G.DodecahedronGeometry(.0013+i%5*.00052).scale(1,.38,1).translate(.139*Math.sin(i*63.6),.002,.034*Math.cos(i*27.6)))
});
export function Prints({t}:{t:number}){
 const pitch=sm(t,a(134)-.45,a(134)+.28)-sm(t,a(144)-.44,a(144)+.22);
 return <group rotation={[pitch*1.07,0,0]}>
 <Bevel pos={[0,-.074,0]} size={[5,.14,5]} r={.03} ph="wood" rep={[6,6]} color="#ba6640"/>
 {many(4,i=>{
 const dark=i>1, u=sm(t,[T.paper,a(128),a(135),a(138)][i],[a(127),a(130),a(137),a(141)][i]);
 return <group key={i} position={[(i%2?1:-1)*.178,.005,(i<2?-.17:.17)*1]} rotation={[0,.065*Math.sin(i*32),0]}>
 <Bevel size={[.337,.009,.318]} color={dark?"#f45a22":"#05a9a5"}/>
 <group position={[0,.008,-.135]} rotation={[-(1-u)*1.42,0,0]}>
 <Bevel pos={[0,0,.135]} size={[.301,.007,.275]} color="#fffef1" ph="fabric"/>
 <Made id="chainStamp" parts={stamp} stands={false} pos={[0,.005,.135]} rot={[0,-.32,0]} mat={{plates:{color:"#27191e"},pins:{color:"#9a6337"},grains:{color:"#4a3024"}}} tint={dark?{}:{plates:"#e2d3bd",pins:"#eee4d6",grains:"#efe3cf"}}/>
 </group></group>})}
 </group>
}
const plate=many(42,i=>{const d=i*Math.PI/21,x=Math.cos(d);return [.62*x,Math.sin(d)*(.165+.19*Math.abs(x))] as [number,number]});
const sleeve=(r:number,h:number,ri:number):[number,number][]=>[[ri,-h],[r-.009,-h],[r,-h+.01],[r,h-.01],[r-.009,h],[ri,h],[ri,-h]];
export function Inside({t}:{t:number}){
 const open=sm(t,a(159)-.7,a(162)+.34)-sm(t,a(168)-.79,a(168)+.25),b=sm(t,a(159),a(165)),dust=sm(t,a(173),a(176)+.4);
 return <>
 <Bevel pos={[0,0,-1.95]} size={[12,12,.16]} color="#17485d" ph="plaster" rep={[2,2]}/>
 <Dust box={[[-2,-2,-1.8],[2,2,-1.2]]} n={50} t={t} size={.016}/>
 <group rotation={[.22+.09*Math.sin(t*2),-.36+.21*open,.13*Math.sin(t*2)]}>
 {[-1,1].map(s=><group key={s}>
 {[-1,1].map(q=><Extrude key={q} outline={plate} pos={[s*.826,0,q*.254]} depth={.057} bevel={.01} color="#859cae" metal={.55}/>)}
 <Lathe profile={sleeve(.171,.206,.094)} pos={[s*.413,0,0]} rot={[Math.PI/2,0,t*2]} color="#b9c7cf" metal={.63}/>
 <Lathe profile={sleeve(.094,.263,.066)} pos={[s*.413,0,.16*open]} rot={[Math.PI/2,0,0]} color="#ffac0f" metal={.15}/>
 <Lathe profile={sleeve(.065,.377,.001)} pos={[s*.413,0,.31*open]} rot={[Math.PI/2,0,0]} color="#405165" metal={.47}/>
 {b>0&&<Lathe profile={sleeve(.106,.224*b,.084)} pos={[s*.413,0,.323-.2*b]} rot={[Math.PI/2,0,0]} color="#ff9100" rough={.12}/>}
 </group>)}
 <Extrude outline={plate} depth={.062} pos={[0,0,-.33]} color="#236a7b" metal={.44}/>
 <group position={[0,.68*open,.305+.31*open]}>
 <Extrude outline={plate} depth={.052} color="#428aa1" metal={.57} bevel={.014}/>
 {[-1,1].map(s=><Lathe profile={sleeve(.098,.019,.061)} key={s} pos={[s*.413,0,.066]} rot={[Math.PI/2,0,0]} color="#becfdb" metal={.52}/>)}
 {t>a(168)&&<group scale={.01+.99*sm(t,a(168),a(171))}>
 <Blob size={[.634,.244,.068]} pos={[-.018,.01,.079]} lumpy={.18} color="#cb6904" rough={.1}/>
 {many(49,i=>{const u=sat(dust*1.5-i*.011);return <Blob key={i} size={[.034,.028,.029]} seed={i} pos={[.268*Math.cos(i*8)+(1-u)*.5,.084*Math.sin(i*3)+(1-u)*2.49,.105+.11*(1-u)]} seg={32} color={i%2?"#4c2a21":"#673925"}/>})}
 </group>}
 </group></group>
 <Glow p={[-.41,.01,.41]} strength={open*.49} color="#ffba25" r={.27}/></>;
}
