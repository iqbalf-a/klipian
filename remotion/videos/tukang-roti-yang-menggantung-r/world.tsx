import React,{useMemo} from "react";
import * as THREE from "three";
import {Bevel,Lathe,Tube} from "../../src/ricks3/shapes.tsx";
import {PHGround} from "../../src/ricks3/stage.tsx";
import {Dust,LightPool,Glow} from "../../src/ricks3/alive.tsx";
import {wa,unit,bx,knife,MOVERS} from "./cast.ts";
const seq=(n:number)=>Array.from({length:n},(_,i)=>i),pi=Math.PI;
type P=[number,number,number];
const brass="#d49a50",wood="#99552f",steel="#35414a",jade="#186762",paper="#943d21";
function Oval({p,s,c}:{p:P;s:P;c:string}){return <mesh position={p} scale={s} castShadow receiveShadow><sphereGeometry args={[1,36,20]}/><meshStandardMaterial color={c} roughness={.68}/></mesh>}
function Jar({x,z,y,c}:{x:number;z:number;y:number;c:string}){return <group position={[x,y,z]}><Lathe profile={[[0,0],[.112,.01],[.11,.22],[.079,.26],[.079,.29],[0,.29]]} color={c}/><Bevel pos={[0,.15,.106]} size={[.112,.083,.012]} color="#fff2c4"/><Lathe profile={[[0,.279],[.09,.28],[.09,.315],[0,.315]]} color={brass} metal={.5}/></group>}
const Bakery=React.memo(()=> <group>
<Bevel pos={[0,-.007,6.09]} size={[9.8,.021,9.82]} color="#af5539" ph="planks"/>
{[-1,1].flatMap(d=>[0,.12].map(u=><Bevel key={d+":"+u} pos={[d*(4.69-u),.006,6.09]} size={[.042,.006,9.76]} color="#f2b55e"/>))}
{seq(9).map(i=><Bevel key={i} pos={[(i-4)*1.02,.006,1.4]} size={[.19,.006,.19]} rot={[0,.785,0]} color="#f6b875"/>)}
<PHGround ph="tiles" color="#dde4cb" y={-.012}/>
<Bevel pos={[0,2.2,-2.61]} size={[23,4.43,.19]} color="#ffdfa6" ph="plaster"/>
<Bevel pos={[0,.65,-2.49]} size={[21,1.3,.038]} color={jade} ph="tiles" rep={[11,2]}/>
{[-5.5,5.5].map(x=><group key={x} position={[x,0,0]}><Bevel pos={[0,2,0]} size={[.1,4.1,12]} color="#f5bd8a" ph="brick"/><Bevel pos={[-x*.08,.52,0]} size={[.77,1,7]} color={jade}/></group>)}
{[-4,0,4].map(x=><group key={x} position={[x,2.1,-2.43]}><Bevel size={[1.53,1.93,.09]} color={wood}/>{[-1,1].flatMap(a=>[-1,1].map(b=><Bevel key={a+":"+b} pos={[.345*a,.44*b,.055]} size={[.635,.81,.04]} color="#a4ddea"/>))}<Bevel pos={[0,-.99,.12]} size={[1.74,.1,.33]} color="#79442a"/>{seq(7).map(i=><Bevel key={i} pos={[(i-3)*.24,.87,.18]} rot={[.5,0,0]} size={[.24,.36,.35]} color={i%2?"#c95636":"#fff0c2"}/>)}</group>)}
<group position={[-2.32,0,-2.05]}><Bevel pos={[0,.94,0]} size={[1.54,1.87,.89]} color={steel} r={.07}/>{[.48,1.31].map(y=><group key={y} position={[0,y,.446]}><Bevel size={[1.37,.76,.055]} color="#8c969b" metal={.48}/><Bevel size={[1.09,.49,.062]} pos={[-.073,-.05,.016]} color="#43222a"/><Bevel size={[1,.37,.03]} pos={[-.073,-.065,.04]} color="#f79335"/>{[-.4,-.08,.24].map(x=><Oval key={x} p={[x,-.165,.057]} s={[.141,.083,.056]} c="#b44923"/>)}<Tube pts={[[-.57,.27,.03],[-.55,.27,.104],[.37,.27,.104],[.4,.27,.03]]} r={.027} color={steel}/>{[.19,0,-.19].map(h=><Oval key={h} p={[.57,h,.046]} s={[.06,.06,.043]} c={h===0?"#df3322":steel}/>)}</group>)}</group>
{[.85,3.24].map(x=><Bevel key={x} pos={[x,1.16,-2.1]} size={[.095,2.32,.57]} ph="wood" color={wood}/>)}
{[.33,.77,1.21,1.65,2.09].map((y,j)=><group key={j} position={[2.045,y,-2.1]}><Bevel size={[2.4,.075,.61]} color={wood} ph="wood"/>{seq(6).map(i=><group key={i} position={[(i-2.5)*.37,.04,0]}>{j===4?<Jar x={0} y={0} z={0} c={i%2?"#e1ba7b":jade}/>:<><Lathe color={paper} profile={[[0,0],[.144,0],[.15,.18],[0,.18]]} seg={32}/><Oval p={[0,.18,0]} s={[.15,.126,.15]} c={i%2?"#e3882a":"#d66c23"}/>{[-1,0,1].map(k=><Oval key={k} p={[k*.063,.258,.081]} s={[.021,.021,.021]} c="#802e1b"/>)}</>}</group>)}</group>)}
<Bevel pos={[0,.352,.685]} size={[2.81,.7,.594]} color={jade}/>
<Bevel pos={[0,.732,.675]} size={[2.9,.084,.63]} ph="wood" color="#e6ad68"/>
{[-1,0,1].map(x=><group key={x}><Bevel pos={[x*.9,.372,.99]} size={[.84,.53,.023]} color="#23867a"/><Bevel pos={[x*.9,.536,1.022]} size={[.22,.035,.041]} color={brass}/></group>)}
<Jar x={-1.283} z={.69} y={.775} c="#fdf0d3"/><Jar x={1.29} z={.62} y={.775} c="#bb491f"/>
{[-1,1].map(d=><group key={d} position={[-.72+d*.322,.777,.65]}>{[-1,1].map(k=><Bevel key={k} pos={[0,.249,k*.194]} size={[.034,.498,.034]} color={steel}/>)}<Bevel pos={[0,.5,0]} size={[.047,.034,.462]} color={brass} metal={.54}/></group>)}
{seq(11).map(i=><Bevel key={i} pos={[.72+(i-5)*.066,.793,.65]} size={[.018,.035,.495]} color={steel}/>)}
</group>);
const height=(r:number,k:number)=>.233+(.143-.254*k)*Math.cos(Math.min(1,r/.19)*pi/2)+.015*(1-k);
function Half({d,k,gap}:{d:number;k:number;gap:number}){
const geo=useMemo(()=>{
const points=[new THREE.Vector2(-.188,.004),new THREE.Vector2(.188,.004),...seq(29).map(i=>new THREE.Vector2((14-i)*.01343,height(Math.abs(14-i)*.01343,k)))];
return new THREE.ShapeGeometry(new THREE.Shape(points))
},[k]);
const profile=seq(21).map(i=>[.0094*i,height(.0094*i,k)] as [number,number]).reverse();
return <group position={[gap*d,0,0]} rotation={[0,d===1?0:pi,0]}>
<mesh castShadow receiveShadow><latheGeometry args={[[new THREE.Vector2(0,0),new THREE.Vector2(.18,0),new THREE.Vector2(.19,.233),...profile.map(([r,y])=>new THREE.Vector2(r,y))],38,0,pi]}/><meshStandardMaterial color="#c76720" side={THREE.DoubleSide}/></mesh>
<mesh rotation={[0,pi/2,0]}><primitive object={geo} attach="geometry"/><meshStandardMaterial side={THREE.DoubleSide} color="#ffce68"/></mesh>
{seq(27).map(i=>{const a=(i+.5)*pi/27;return <Bevel key={i} pos={[.187*Math.sin(a),.119,.187*Math.cos(a)]} rot={[0,a,0]} size={[.022,.236,.012]} r={.002} color={i%2?paper:"#b95a2a"}/>})}
{seq(13).map(i=>{const a=.15+(i*1.71)%2.81,r=.081+(i*31%88)/1000;return <Oval key={i} p={[r*Math.sin(a),height(r,k),r*Math.cos(a)]} s={[.012,.009,.014]} c={i%3?"#85330f":"#ffb333"}/>})}
{gap>0&&seq(24).map(i=><Oval key={i} p={[0,.025+(i*37%83)/1000,(i*19%328)/1000-.158]} s={[.006,.01,.012]} c={i%5?"#dfa03d":"#531e19"}/>)}
</group>}
function Bread({k=0,gap=0}:{k?:number;gap?:number}){return <><Half d={-1} k={k} gap={gap}/><Half d={1} k={k} gap={gap}/><Oval p={[gap+.019,height(.019,k)+.016,.002]} s={[.031,.028,.027]} c="#431726"/><Oval p={[gap+.025,height(.019,k)+.033,.015]} s={[.014,.009,.009]} c="#864139"/></>}
function Steam({t}:{t:number}){return <>{[0,1,2].map(i=>{const f=(t*1.4+i*.33)%1;return <Tube key={i} pts={seq(7).map(j=>[(i-1)*.092+.018*Math.sin(j+t*7),f*.19+j*.019,0])} r={.008*(1-f)} color="#fff7d5"/>})}</>}
export function World({t}:{t:number}){
const turn=t<wa(24)?1:unit(t,wa(34),1.28)-unit(t,wa(69),1.19),lift=Math.sin(turn*pi);
const sink=.53*unit(t,wa(53),3.41)+.47*unit(t,wa(59),2.31),gap=.091*unit(t,wa(79),1.08);
return <><Bakery/>
<LightPool p={[0,.005,-1.58]} r={1.39} strength={.28}/><Glow p={[-2.3,1.21,-1.48]} r={.42} t={t} flicker strength={.21}/>
{MOVERS.map(m=>{const [x,z]=m.at(t);return <group key={m.id} position={[x,0,z]}>
{[.19,.81].map(y=><Bevel key={y} pos={[0,y,0]} size={[.72,.05,.47]} color={steel}/>)}
{[-1,1].flatMap(i=>[-1,1].map(j=><group key={i+":"+j} position={[.31*i,0,.19*j]}><Bevel pos={[0,.48,0]} size={[.03,.7,.03]} color={brass}/><Oval p={[0,.082,0]} s={[.081,.081,.03]} c={steel}/></group>))}
{[-1,0,1].map(i=><Oval key={i} p={[i*.215,.9,0]} s={[.1,.1,.19]} c="#cf7027"/>)}</group>})}<Dust t={t} box={[[-2,.25,-1.6],[2,2.4,.1]]} n={19} size={.007}/>
<group position={[-.72,.844+.47*turn+.23*lift,.65]} rotation={[pi*turn,0,0]}>
<group position={[0,-.063,0]}><Bread/></group>
{t<wa(71)&&[-1,1].map(d=><Bevel key={d} size={[.91,.019,.019]} pos={[t<wa(24)?0:.66*(1-unit(t,wa(26),1)),0,d*.103]} color="#efbc65"/>)}
</group>
{t>=wa(37)&&t<wa(110)&&<group position={[.72,.812+.238*(1-unit(t,wa(38),.77)),.65]}><Bread k={sink} gap={gap}/>{t<wa(46)&&<group position={[0,.4,0]}><Steam t={t}/></group>}</group>}
{t>=wa(74)&&t<wa(80)&&<group position={[.72,knife(t),.37]}><Bevel size={[.046,.057,.255]} color={wood}/><Bevel pos={[0,.043,.327]} size={[.012,.131,.434]} color="#c3dbdc" metal={.48}/></group>}
{t>=wa(113)&&<group position={[bx(t),.91+.012*Math.sin(t*11),.576]}><Bevel size={[.561,.027,.519]} color="#63392e"/><group position={[0,.015,0]}><Bread/></group><group position={[0,.42,0]}><Steam t={t}/></group></group>}
</>}
