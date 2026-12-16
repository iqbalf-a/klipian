import React,{useMemo} from "react";
import * as THREE from "three";
import {Bevel,Blob,Lathe,Tube,Extrude} from "../../src/ricks3/shapes.tsx";
import {Bedengan,Gubuk} from "../../src/ricks3/fields.tsx";
import {House,PHGround} from "../../src/ricks3/stage.tsx";
import {Dust,Sway} from "../../src/ricks3/alive.tsx";
import {painted,rnd} from "../../src/ricks3/core.ts";
import {wa,hand,unit,ease,arrive,rows,missing,MOVERS} from "./cast.ts";
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
const pi=Math.PI, peel="#cf863d",flesh="#ffe399",soil="#844728";
const Yard=React.memo(()=>{
 // Rounded clods, free of the grout seams in the tiled ground material.
 const earth=useMemo(()=>painted(256,512,c=>{
 c.fillStyle="#965630";c.fillRect(0,0,256,512);
 for(let i=0;i<56;i++){
 const x=rnd(i*7)*256,y=rnd(i*9+2)*512;
 c.fillStyle=i%3?"#7c452a":"#b87548";c.beginPath();c.ellipse(x,y,1+rnd(i+1)*6,2+rnd(i+81)*6,i,0,pi*2);c.fill();
 }
 },1,6),[]);
 return <>
 <PHGround ph="grass" color="#cfdd83" y={-.035}/>
 <Bevel pos={[-.74,-.13,-3.5]} size={[5.88,.22,10.5]} map={earth} color="#f3d9b8"/>
 <Bevel pos={[0,-.06,-10.08]} size={[45,.09,2.69]} ph="concrete" color="#92836f"/>
 <House p={[-4,0,-15]} size={[6,3.4,4.4]} windows={3} wall="#ffe1aa" tile={0.45}/>
 <House p={[3,0,-15]} size={[5.6,3.2,4.6]} windows={3} wall="#a3ddce" tile={0.45}/>
 <House p={[9,0,-14]} size={[5,4.5,5]} windows={2} wall="#ebc58f" tile={0.45}/>
 <House p={[-10,0,-14]} size={[4.8,4,5]} windows={2} wall="#ef8155" tile={0.45}/>
 <Bedengan area={{x:[-14,-4.3],z:[-8.7,4]}} crop="#9dcd45"/>
 <Bedengan area={{x:[2.46,12],z:[-8.7,4]}} crop="#5a9a33"/>
 <Bedengan area={{x:[-5,5],z:[6.1,11]}}/>
 <Gubuk p={[-5.4,0,-3.8]} rot={.64}/>
 <Gubuk p={[5.5,0,-6.2]} rot={-.36}/>
 {[-1,1].flatMap(d=>seq(5).map(i=><group key={d*10+i} position={[d*(4.4+3*i),0,-18-rnd(i)*5]}>
  <Blob size={[14,7+rnd(i)*6,10]} color={i%2?"#76a679":"#699e89"} lumpy={.18} seed={i+1}/>
 </group>))}
 {[-3.97,2.16].map(x=><group key={x}>
 {seq(8).map(i=><Lathe key={i} pos={[x,0,-i*1.27]} color="#b07d39" profile={[[.04,0],[.042,.62],[.055,.64],[.041,.68],[.04,.91],[0,.94]]}/>)}
 {[.3,.7].map(y=><Tube key={y} pts={[[x,y,0],[x,y+.012,-4.5],[x,y,-8.92]]} r={.037} color="#c5944a"/>)}
 <Sway p={[x,0,-1.85]} t={0}><Blob pos={[0,.55,0]} size={[.53,1.56,.59]} color="#72932a"/></Sway>
 </group>)}
 {rows.map((x,i)=><group key={i} position={[x,0,0]}>
 <Bevel size={[.56,.27,7.48]} pos={[0,.012,-4.57]} r={.128} map={earth}/>
 {seq(20).map(j=><Blob key={j} pos={[.17*Math.sin(j*28),.114,-1.27-.35*j]} size={[.115,.074,.11]} color={j%2?"#985827":soil} seed={j+2} seg={8}/>)}
 </group>)}
 <Lathe pos={[-.56,0,.8]} profile={[[0,0],[.35,0],[.29,.19],[.247,.53],[.285,.665],[.316,.698],[.31,.73],[0,.73]]} ph="wood" color="#94572c"/>
 <Lathe pos={[-.56,.73,.8]} color="#f4bd76" profile={[[0,0],[.308,0],[.31,.023],[.305,.03],[0,.03]]}/>
 {seq(5).map(i=><Lathe key={i} pos={[-.56,.761,.8]} color="#b47337" profile={[[.055*i+.03,0],[.055*i+.031,.001],[.055*i+.034,.001]]}/>)}

 <Basket x={-1.46} y={0} z={.54} full/>
</>});
function Basket({x,y,z,full}:{x:number,y:number,z:number,full:boolean}){
 return <group position={[x,y,z]}>
 <Lathe color="#aa6628" profile={[[0,.01],[.208,.01],[.28,.265],[.27,.29],[.25,.29],[.2,.05],[0,.05]]}/>
 {seq(9).map(i=><Lathe key={i} color={i%2?"#da9346":"#f2bb6d"} profile={[[.212+i*.008,i*.03],[.222+i*.008,i*.03+.015],[.217+i*.008,i*.03+.026]]}/>)}
 <Tube pts={[[-.272,.22,0],[-.216,.48,0],[0,.58,0],[.216,.48,0],[.272,.22,0]]} r={.016} color="#6c3819"/>
 {full&&seq(20).map(i=><Blob key={i} pos={[.182*Math.cos(i*2.4)*(1-i%3*.29),.131+.011*i,.18*Math.sin(i*2.4)*(1-i%3*.29)]} rot={[.13*i,i,.1*i]} size={[.179,.117,.136]} lumpy={.085} seed={i+3} seg={12} color={["#eba851","#d78c39","#e7ae63"][i%3]}/>)}
 </group>}
function KitchenKnife(){return <group>
 <Bevel size={[.044,.064,.235]} r={.019} color="#58321c"/>
 {[-.048,.049].map(z=><Blob key={z} size={[.048,.014,.014]} pos={[0,0,z]} color="#beb6a8" lumpy={0}/>)}
 <Extrude outline={[[0,0],[.435,0],[.39,-.065],[.302,-.101],[0,-.105]]} rot={[0,-pi/2,0]} pos={[.006,.027,.113]} color="#d3e5ea" metal={.36} bevel={.002} depth={.012}/>
 </group>}
function Quarters({t}:{t:number}){
 const a=t<wa(25)?ease(unit(t,wa(2),.47)):ease(unit(t,wa(31),.37));
 const b=t<wa(25)?ease(unit(t,wa(4),.49)):0;
 const twist=t<wa(25)?ease(unit(t,wa(3)-.18,.44))*pi/2:ease(unit(t,wa(27),1.15))*pi;
 return <group position={[-.56,.858,.8]} rotation={[0,twist,0]}>
 {seq(4).map(i=>{
 const sx=i<2?1:-1,sz=i%2?1:-1;
 return <group key={i} position={[sx*a*.054,-.014*b,sz*b*.057]} rotation={[0,0,-sx*.16*a]}>
 <group scale={[sx*.164,.108,sz*.127]}>
 <mesh><sphereGeometry args={[1,32,32,pi/2,pi/2]}/><meshStandardMaterial color={peel} roughness={.77}/></mesh>
 <mesh rotation={[0,-pi/2,0]}><circleGeometry args={[1,48,-pi/2,pi]}/><meshStandardMaterial color={flesh} side={THREE.DoubleSide}/></mesh>
 <mesh><circleGeometry args={[1,48,-pi/2,pi]}/><meshStandardMaterial color={flesh} side={THREE.DoubleSide}/></mesh>
 <Blob pos={[.45,.758,.47]} size={[.18,.124,.175]} color="#703816" lumpy={.11}/>
 <Blob pos={[.45,.825,.47]} size={[.105,.139,.096]} color="#aac94d"/>
 {seq(6).map(j=><Blob key={j} pos={[.7*Math.cos(.18*j+.17),.716,.7*Math.sin(.18*j+.17)]} size={[.033,.034,.043]} color="#965322" seg={8}/>)}
 </group></group>})}</group>}
function Sprouts({t}:{t:number}){
 const mesh=useMemo(()=>{
 const geo=new THREE.SphereGeometry(1,12,8);
 const m=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({roughness:.82}),96*9);
 m.frustumCulled=false;m.castShadow=true;m.receiveShadow=true;return m;
 },[]);
 const obj=new THREE.Object3D();
 let n=0;
 rows.forEach((x,i)=>seq(20).forEach(j=>{
 if(j===missing[i])return;
 const p=unit(t,[wa(48),wa(60)+.32,wa(67),wa(75),wa(48)][i]+.045*j,.74);
 const h=ease(p)*(.37+.082*rnd(31*i+j));
 for(let k=0;k<9;k++){
 const stem=k===0,theta=k*2.4+j*1.71,r=stem?0:h*(.35-k*.012);
 obj.position.set(x+Math.cos(theta)*r,.146+h*(stem?.47:.38+k*.074),-1.27-.35*j+Math.sin(theta)*r);
 obj.rotation.set(0,-theta,stem?0:.13+.055*k,"YXZ");
 obj.scale.set(stem?.018:.29*h,stem?.5*h:.048*h,stem?.018:.145*h);
 obj.updateMatrix();mesh.setMatrixAt(n,obj.matrix);
 mesh.setColorAt(n++,new THREE.Color(stem?"#347228":["#539c20","#7eb928","#428421","#99cc32"][k%4]));
 }
 }));
 mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;
 return <primitive object={mesh} visible={t>=wa(48)}/>}
function Shuttle({x,z}:{x:number,z:number}){return <group position={[x,0,z]}>
 <Bevel size={[2.16,.54,.92]} pos={[0,.48,0]} r={.12} color="#e64224"/>
 <Bevel size={[1.91,.64,.864]} pos={[0,.92,0]} r={.15} color="#fff0ca"/>
 {[-.61,0,.61].map(dx=><Bevel key={dx} size={[.526,.375,.872]} pos={[dx,.939,0]} color="#254b53" r={.062}/>)}
 {[-.69,.69].map(dx=><Lathe key={dx} pos={[dx,.224,.405]} rot={[pi/2,0,0]} profile={[[0,0],[.23,0],[.23,.103],[.115,.108],[0,.108]]} color="#2c2530"/>)}
 </group>}
export function World({t}:{t:number}){
 const x=arrive(t);
 return <>
 <Yard/>{t<wa(48)&&<Basket x={.97} y={0} z={.77} full/>}<Sprouts t={t}/>
 {MOVERS.map(m=>{const [xx,z]=m.at(t);return Math.abs(xx)>14?null:<Shuttle key={m.id} x={xx} z={z}/>})}
 <Dust t={t} box={[[-2,.25,-3],[2,1.95,.1]]} n={19} size={.008}/>
 {t<wa(32)&&<Quarters t={t}/>}
 {(t<wa(7)||t>=wa(30)&&t<wa(32))&&<group position={hand(t)}><KitchenKnife/></group>}
 {t>=wa(38)&&t<wa(48)&&rows.map((xx,i)=><group key={i}>{seq(20).map(j=>{
 const p=unit(t,(i===4?wa(39):wa(43)+i*.29)+j*.044,.31);
 return p>0?<Blob key={j} pos={[xx,.192+.29*(1-p*p),-1.27-.35*j]} color={i===4?peel:flesh} size={i===4?[.195,.12,.14]:[.108,.086,.094]} seg={10}/>:null
 })}</group>)}
 {t>=wa(111)&&t<wa(115)&&<group position={[-.96,.84,.22]} rotation={[0,0,.14]}>
 <Bevel size={[.38,.48,.019]} color="#fff7d7" r={.007}/>
 {seq(4).map(i=><Bevel key={i} size={[.235,.012,.006]} pos={[-.01,.143-i*.055,.012]} color="#4d5a62"/>)}
 <Lathe pos={[.087,-.121,.011]} rot={[pi/2,0,0]} color="#ce2f27" profile={[[0,0],[.05,0],[.053,.012],[0,.015]]}/>
 </group>}
 {t>=wa(115)&&<group position={[x,.31+.025*Math.sin(t*12),.395]}>
 <Basket x={0} y={0} z={0} full/>
 <group position={[.2,.47,.13]} rotation={[pi/2,0,-.28]}><KitchenKnife/></group>
 </group>}
 </>}
