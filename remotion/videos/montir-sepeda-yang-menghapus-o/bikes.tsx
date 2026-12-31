import {pin,pitch,count,ratio} from "./drive.ts";

import * as G from "three";
import {Made,lathe,tube} from "../../src/ricks3/made.tsx";
import {Bevel,Blob,Lathe} from "../../src/ricks3/shapes.tsx";
import {a,turn,sm,X,Y,T,WASH,oil,wipe,fold,tissue,rub,pail} from "./cast.ts";

export const many=<T,>(n:number,f:(i:number)=>T)=>Array.from({length:n},(_,i)=>f(i));
const pi=Math.PI;
type P=[number,number,number];
export const ring=(r:number,d:number,x=0,y=0,z=0,n=40)=>new G.TorusGeometry(r,d,6,n).translate(x,y,z);
export const bar=(p:P,q:P,r:number)=>{
 const u=new G.Vector3(...p),v=new G.Vector3(...q),d=v.clone().sub(u);
 return new G.CylinderGeometry(r,r,d.length(),14).applyQuaternion(new G.Quaternion().setFromUnitVectors(new G.Vector3(0,1,0),d.normalize())).translate(...u.lerp(v,.5).toArray());
};
const saddle=()=>new G.SphereGeometry(1,22,12).scale(.126,.036,.078).translate(-.18,.8,0);
const chassis=()=>({
 paint:[bar([-.5,.32,0],[-.18,.76,0],.015),bar([-.5,.32,0],[0,.33,0],.017),bar([-.19,.76,0],[0,.33,0],.027),bar([-.155,.677,0],[.334,.731,0],.024),bar([0,.33,0],[.371,.634,0],.032),bar([.32,.773,0],[.388,.592,0],.033),...[-1,1].map(s=>bar([.38,.61,.03*s],[.5,.32,.045*s],.022))],
 chrome:[bar([-.148,.65,0],[-.2,.81,0],.017),bar([.337,.73,0],[.289,.853,0],.018),bar([.28,.851,0],[.396,.849,0],.018),tube([[.396,.85,-.21],[.38,.86,0],[.396,.85,.21]],.014,false,14),tube([[.37,.819,.14],[.35,.63,.08],[.45,.46,.04]],.005,false,14)],
 rubber:[saddle(),...[-1,1].map(s=>bar([.393,.85,s*.13],[.4,.85,s*.26],.021))],
 trim:[bar([.145,.449,0],[.2,.499,0],.033),bar([-.113,.59,0],[-.1,.56,0],.029)]
});
const black={color:"#171a29",fin:"rubber" as const},metal={color:"#bac5d0",fin:"brushed" as const,metal:.62}, gold={color:"#fbb51c",fin:"paint" as const};
const wheel=()=>({
 tire:[ring(.29,.03),ring(.312,.01),ring(.276,.016)],
 rim:[ring(.265,.008),bar([0,0,-.061],[0,0,.061],.03)],
 wire:many(20,i=>bar([0,0,i%2?.038:-.038],[.263*Math.cos(i*pi/10),.263*Math.sin(i*pi/10),0],.0036)),
 reflector:[bar([0,.155,.01],[0,.22,.01],.012)]
});
const sprocket=(x:number,r:number,n:number)=>[ring(r,.013,x,0,0),...many(n,i=>new G.BoxGeometry(.012,.021,.016).translate(0,r+.007,0).rotateZ(i*2*pi/n).translate(x,0,0)),...many(5,i=>bar([x,0,0],[x+r*Math.cos(i*1.257),r*Math.sin(i*1.257),0],.01))];
const gears=()=>({steel:sprocket(0,.08,24),arms:[bar([-.13,0,-.19],[-.001,0,-.19],.014),bar([0,0,.021],[.13,0,.021],.014),bar([0,0,-.19],[0,0,.025],.021)]});
const rearCog=()=>({iron:sprocket(0,.043,14)});
function Drive({k}:{k:number}){
 const pins=many(count,i=>pin(i,k));
 const place=(rivets:boolean)=>(mesh:G.InstancedMesh|null)=>{
  if(!mesh)return;
  const m=new G.Matrix4();
  pins.forEach(([x,y],i)=>{
   const [u,v]=pins[(i+1)%count];
   if(rivets)m.makeRotationX(pi/2).setPosition(x,y,.006);
   else m.makeRotationZ(Math.atan2(v-y,u-x)).setPosition((x+u)/2,(y+v)/2,.003);
   mesh.setMatrixAt(i,m);
  });
  mesh.instanceMatrix.needsUpdate=true;
 };
 return <>
  <Made id="freewheel" parts={rearCog} mat={{iron:black}} pos={[-.5,0,0]} rot={[0,0,k*ratio]} stands={false}/>
  <instancedMesh args={[undefined,undefined,count]} ref={place(false)} frustumCulled={false}>
   <boxGeometry args={[pitch+.001,.014,.012]}/><meshPhongMaterial color="#343447"/>
  </instancedMesh>
  <instancedMesh args={[undefined,undefined,count]} ref={place(true)} frustumCulled={false}>
   <cylinderGeometry args={[.0053,.0053,.019,12]}/><meshPhongMaterial color="#c8d6dc"/>
  </instancedMesh>
 </>;
}
const links=()=>({
 iron:[...sprocket(-.5,.043,12),...[-1,1].flatMap(s=>many(20,i=>new G.BoxGeometry(.027,.013,.012).rotateZ(.08*s).translate(-.503+i*.025,(.055+i*.002)*s,.004)))],
 rivets:[...[-1,1].flatMap(s=>many(21,i=>bar([-.513+i*.025,(.055+i*.002)*s,-.012],[-.513+i*.025,(.055+i*.002)*s,.014],.005)))],
 end:[ring(.095,.005,0,0,0),ring(.055,.005,-.5,0,0)]
});
export const teal="#00b4ba",orange="#ff5220";
const stand=()=>({iron:[bar([-.5,.02,-.08],[-.5,.51,-.08],.024),bar([.5,.02,-.08],[.5,.51,-.08],.024),...[-.5,.5].map(x=>bar([x,.03,-.29],[x,.03,.26],.023)),bar([-.5,.086,-.08],[.5,.086,-.08],.025)]});
export function Cycle({x,y=0,z=0,col,w=0,k=0,onStand=false,dirty=0,driven=false}:{x:number;y?:number;z?:number;col:string;w?:number;k?:number;onStand?:boolean;dirty?:number;driven?:boolean}){
 return <group position={[x,y,z]}>
 {onStand&&<Made id="truingFork" parts={stand} mat={{iron:black}} pos={[0,-y,0]}/>}
 {[-.5,.5].map(cx=><Made key={cx} id="valleyRim" stands={false} parts={wheel} mat={{tire:black,rim:metal,wire:metal,reflector:gold}} pos={[cx,.32,0]} rot={[0,0,w]}/>)}
 <Made id="teaRentals" parts={chassis} mat={{rubber:black,chrome:metal,paint:{color:col,fin:"paint",clear:.36},trim:gold}} tint={{paint:col}} stands={false}/>
 <group position={[0,.33,.091]}>
 <Made id="rentalCrank" parts={gears} mat={{steel:black,arms:metal}} rot={[0,0,k]} stands={false}/>
 {[-1,1].map(s=><Bevel key={s} size={[.094,.031,.085]} r={.007} pos={[s*.13*Math.cos(k),s*.13*Math.sin(k),s*.157-.091]} color="#292134"/>)}
 {!onStand||driven?<Drive k={k}/>:<Made id="rollerPlates" parts={links} mat={{iron:{...metal,color:"#343446"},rivets:metal,end:black}} tint={{iron:dirty>.5?"#392215":"#47485a"}} stands={false}/>}
 {dirty>0&&<group scale={[1,dirty,1]}>{many(14,i=><Blob key={i} pos={[-.49+i*.032,.055+i*.0026,.017]} size={[.03,.015,.008]} color={i%2?"#4d301f":"#291e1c"} seg={32}/>)}</group>}
 </group>
 </group>;
}
const flask=()=>({body:lathe([[0,.09],[.032,.09],[.054,.117],[.054,.219],[.047,.23],[0,.23]],40),nose:lathe([[0,0],[.009,0],[.019,.06],[.035,.065],[.035,.096],[0,.096]],40),label:lathe([[.055,.13],[.055,.191]],40)});
export const pinOiler=(x:number,t:number)=>{
 const p=oil(x,t);
 return <Made id="pinOiler" parts={flask} mat={{body:gold,nose:black,label:{color:"#087681",fin:"paint"}}} pos={[p[0],.659,.1]} stands={false}/>;
};
export function Rag({p,folded=false,c="#ffe895"}:{p:P;folded?:boolean;c?:string}){
 return <group position={p} rotation={[0,0,-.14]}>{many(3,i=><Bevel key={i} size={[.205-i*.014,(folded?.12:.19)+.015*i,.022]} r={.01} pos={[i*.011,0,.012*i]} rot={[.04*i,0,.06*i]} ph="fabric" color={c}/>)}
 <Bevel pos={[-.042,0,.041]} size={[.018,folded?.13:.201,.006]} r={.002} color="#e76d30"/></group>
}
const tub=()=>({shell:lathe([[0,0],[.132,0],[.178,.27],[.19,.278],[.18,.29],[.16,.29],[.118,.025],[0,.025]],32),handle:tube([[-.17,.24,0],[-.108,.41,0],[0,.46,0],[.108,.41,0],[.17,.24,0]],.009),rim:ring(.181,.01).rotateX(pi/2).translate(0,.282,0)});
export function Tub({p}:{p:P}){return <Made id="washPail" pos={p} parts={tub} mat={{shell:{color:"#139fd7",fin:"plastic"},handle:metal,rim:gold}}/>}
// A pendant drop grows from the bottom edge of one plate. The same surface
// carries the dirt, so the specks stay attached as the oil stretches.
const contour=new G.CubicBezierCurve(
 new G.Vector2(0,-.044),new G.Vector2(.009,-.044),
 new G.Vector2(.015,-.038),new G.Vector2(.015,-.030));
const neck=new G.CubicBezierCurve(
 new G.Vector2(.015,-.030),new G.Vector2(.015,-.019),
 new G.Vector2(.004,-.012),new G.Vector2(.005,.003));
const profile:[number,number][]=[...contour.getPoints(18),...neck.getPoints(24).slice(1)].map(p=>[p.x,p.y]);
function Pendant({growth,grit}:{growth:number;grit:number}){
 return <group position={[.7,.5905,.095]} scale={.44*growth}>
  <Lathe color="#dc7908" rough={.22} profile={profile} seg={72}/>
  {many(14,i=>{
    const u=(i*5%14)/14, noise=Math.sin(337*i+43)*927.31;
    const angle=2.72*(noise-Math.floor(noise)-.5);
    const [r,y]=profile[6+Math.floor(26*u)];
    const size=.00053+.00076*(i%4)/3;
    return <mesh key={i} position={[r*Math.sin(angle),y,r*Math.cos(angle)]} scale={size*sm(grit,i/17,i/17+.16)}>
      <icosahedronGeometry args={[1,1]}/><meshPhongMaterial color={i%2?"#502b1a":"#81411b"}/>
    </mesh>;
  })}
 </group>;
}
export function Service({t}:{t:number}){
 const home=t<T.road, repeat=t>=T.demo&&t<T.wash, back=t>=T.back&&t<T.cut, end=t>=T.again;
 const f=sm(t,a(33),a(38)), grit=sm(t,a(54),a(56)), b=pail(t);
 const swapped=back&&t<T.paper;
 return <>
 {[-1,1].map((s,i)=>{
 const isLeft=s<0,good=swapped?!isLeft:isLeft;
 const shift=end?-.19*(1-sm(t,a(215),a(219))):0;
 return <Cycle key={s} x={s*Y-shift} y={.19} col={good?teal:orange} driven={isLeft&&repeat&&t>=a(179)} k={isLeft&&repeat?turn(t):0} onStand dirty={back&&!good?1:0}/>;
 })}
 {(t<a(8)+.14||(repeat&&t>=a(200)))&&<Rag p={wipe(t)}/>}
 {t>=a(27)-.4&&t<a(31)&&<Rag p={fold(t)} folded={t>=a(29)+.26}/>}
 {((t>=a(31)-.22&&t<a(39))||(repeat&&t<a(191)-.32))&&pinOiler(home?Y:X,t)}
 {((home&&t>a(33)&&t<a(39))||(repeat&&t>=a(179)&&t<a(179)+9*.52))&&<group position={[oil(home?Y:X,t)[0],.651-.054*(home?(t*3)%1:sm((t-a(179))%.52,.01,.34)),.107]}><Blob size={[.016,.031,.016]} color="#ff9918" lumpy={0} seg={32}/></group>}
 {repeat&&t>=a(179)&&t<a(204)&&many(9,i=>{const [x,y]=pin(7+i,turn(t));return <Blob key={i} size={[.021,.013,.011]} seg={32} color="#ff9b00" scale={sm(t,a(179)+.27+i*.52,a(179)+.36+i*.52)*(1-sm(t,a(198),a(200)))} pos={[X+x,.52+y,.108]}/>})}
 {home&&t>a(34)&&<Pendant growth={f} grit={grit}/>}
 {back&&t<a(98)&&<Blob size={[.202,.019,.11]} seg={32} color="#c99758" pos={[Y-.18,1.028,0]}/>}
 {back&&t>=a(103)-.38&&t<a(112)-.34&&<Tub p={[b[0],b[1]-.455,b[2]]}/>}
 {back&&t>a(112)-.3&&t<T.paper&&<group position={tissue(t)}>{many(4,i=><Bevel key={i} size={[.183,.178,.004]} r={.002} pos={[i*.005,0,.006*i]} rot={[0,0,(i-2)*.09*(1-sm(t,a(118),a(120)))]} color="#fffaf2" ph="fabric"/>)}</group>}
 {WASH(t)&&<><Rag p={rub(t)} c="#92f6f0"/><Tub p={[.19,0,.34]}/>{many(21,i=><Blob key={i} pos={[.8+.24*Math.sin(i*7),.69-((i*.32+t*.87)%.65),.17+.05*Math.sin(i)]} size={[.061,.051,.061]} lumpy={.1} color={i%3?"#d6f6ff":"#fbffff"} seg={32}/>)}</>}
 </>;
}
