import {PaintedGround} from "../../src/ricks3/yard.tsx";
import {useMemo} from "react";
import * as THREE from "three";
import {Craft,bar,block,craft,round,type Piece,type Kind} from "../../src/ricks3/craft.tsx";
import {Letters} from "../../src/ricks3/places.tsx";
import {Bevel,Lathe,Tube,Blob,Extrude} from "../../src/ricks3/shapes.tsx";
import {LightPool,Dust,Glow,Sway} from "../../src/ricks3/alive.tsx";
import {painted,rnd,mod} from "../../src/ricks3/core.ts";
import {T,wa,phase,clock,rig,travel,sink,passX,shovel,tilt,gauge,MOVERS,cast,shots,TOTAL} from "./cast.ts";
import type {Pt} from "../../src/ricks3/act.ts";
import {camAt} from "../../src/ricks3/core.ts";
const pi=Math.PI,half=pi/2,ink="#182338",cream="#ffedc0",rubber="#222335",mint="#059da9",orange="#e65a21",gold="#ffb52d",steel="#b8c5cf";
const times=<A,>(n:number,f:(i:number)=>A)=>Array.from({length:n},(_,i)=>f(i));
const box=(w:number,h:number,d:number,at:Pt,color:string,kind:Kind="paint",r=.014,rot:Pt=[0,0,0]):Piece=>({geo:block(w,h,d,Math.min(w*.34,h*.34,d*.34,r),[4,4,4]),at,color,kind,rot,wear:.03,vary:.03});
const cyl=(r:number,h:number,at:Pt,color:string,rot:Pt=[0,0,0],r0=r,n=24):Piece=>({geo:round(r,r0,h,n),at,color,rot,kind:"metal",wear:.02,vary:.02});
const zAxis:Pt=[half,0,0],xAxis:Pt=[0,0,-half];
const arc=(x:number,y:number,z:number,r:number,angle:number):Pt=>[x+r*Math.cos(angle),y+r*Math.sin(angle),z];

// A small two-row open safari 4x4. Rail cage, individual seats, seven
// recessed cooling slots, bonnet clips, tow shackles and a rear spare.
function coach(blue:boolean){
 const paint=blue?mint:orange, trim=blue?"#145375":"#902d24";
 const p:Piece[]=[box(3.72,.19,1.51,[0,.56,0],ink),box(3.48,.36,1.48,[0,.82,0],paint,"paint",.08),
 box(1.15,.36,1.39,[1.18,1.11,0],paint,"paint",.08),box(1.13,.085,1.45,[1.19,1.3,0],paint,"paint",.034),
 box(.21,.38,1.51,[-1.62,1.09,0],paint),box(.17,.16,1.86,[1.9,.62,0],ink),box(.13,.14,1.76,[-1.86,.63,0],ink),
 box(.066,.48,1.29,[1.759,1,0],paint),cyl(.39,.23,[-1.91,1.16,0],rubber,xAxis),cyl(.24,.24,[-1.92,1.16,0],steel,xAxis),
 box(2.18,.105,1.6,[-.30,2.41,0],trim,"paint",.04),box(2.23,.068,1.65,[-.30,2.48,0],cream),
 ...times(7,i=>box(.052,.36,.058,[1.797,1.04,(i-3)*.104],ink)),
 ...times(4,i=>cyl(.082,.07,[.81,2.45,(i-1.5)*.26],gold,xAxis))];
 for(const d of [-1,1]){
  p.push(cyl(.173,.1,[1.79,1.087,d*.549],ink,xAxis),cyl(.14,.108,[1.8,1.087,d*.549],cream,xAxis),
    box(.05,.1,.18,[1.8,.84,d*.53],gold),box(.08,.12,.22,[-1.75,.89,d*.5],"#cf3032"),
    box(1.25,.089,.24,[0,.48,d*.835],steel),box(1.28,.52,.061,[-.02,.971,d*.76],paint),
    box(1.22,.106,.076,[-.02,.817,d*.77],trim),box(.97,.048,.074,[.02,.91,d*.78],cream),
    box(.17,.046,.074,[-.12,1.137,d*.78],ink),box(.22,.14,.1,[.86,1.423,d*.91],ink),
    bar([.85,1.28,d*.72],[.73,2.4,d*.72],.073,ink),bar([-1.49,1.2,d*.72],[-1.26,2.4,d*.72],.086,ink),
    bar([-.31,1.2,d*.72],[-.31,2.4,d*.72],.058,ink),
    box(.1,.055,.45,[1.69,.72,.43*d],steel));
  for(const x of [-1.17,1.17]){
   p.push(box(1.11,.107,.405,[x,1.01,d*.822],trim,"paint",.043));
   for(const k of [-1,1])p.push(box(.4,.102,.36,[x+k*.585,.837,d*.821],ink,"paint",.02,[0,0,-k*1.09]));
  }
  for(const x of [-.81,.19]){
   p.push(box(.56,.16,.57,[x,1,d*.34],"#78443b","paint",.06),box(.125,.55,.53,[x-.268,1.31,d*.34],"#643c37","paint",.05,[0,0,.12]));
  }
 }
 p.push(cyl(.174,.045,[.6,1.379,.35],ink,[0,0,-1.14]));
 return craft(p,27);
}
function tyre(){
 const p:Piece[]=[cyl(.461,.347,[0,0,0],rubber,zAxis,.461,48)];
 for(const side of [-1,1]){
  p.push(cyl(.401,.037,[0,0,side*.174],"#313344",zAxis,.414,40),cyl(.288,.037,[0,0,side*.19],steel,zAxis,.288,36),
    cyl(.24,.04,[0,0,side*.2],ink,zAxis),cyl(.094,.075,[0,0,side*.212],gold,zAxis));
  for(let i=0;i<6;i++){
   let a=i*pi/3;
   p.push(box(.172,.061,.04,arc(0,0,side*.222,.164,a),steel,"metal",.015,[0,0,a]),
     cyl(.014,.034,arc(0,0,side*.244,.069,a),ink,zAxis,.014,8));
  }
 }
 for(let i=0;i<32;i++){
  const a=i*pi/16;
  p.push(box(.045,.069,.37,arc(0,0,0,.464,a),i%2?"#272a37":"#30323b","paint",.01,[0,0,a]));
 }
 return craft(p,502);
}
function Wheel({x=0,y=.455,z=0,spin=0,soft=0}:{x?:number;y?:number;z?:number;spin?:number;soft?:number}){
 // Keep the hub round. A stationary patch flattens independently of wheel spin.
 return <group position={[x,y,z]} scale={[1+soft*.026,1-soft*.055,1+soft*.03]}>
  <Craft id="dawn-tyre" kind="paint" parts={tyre} rot={[0,0,-spin]}/>
 </group>;
}
function Jeep({t,blue=false,x=0,z=0,drive=false,bog=0,flat=0}:{t:number;blue?:boolean;x?:number;z?:number;drive?:boolean;bog?:number;flat?:number}){
 const spin=drive?travel(t)/.46+Math.max(0,Math.min(T.stop,t)-T.bog)*4.8+Math.max(0,Math.min(T.stop,t)-T.gas)*4.25:blue&&z< -2?x/.46:blue&&z<0?(x+2.65)/.46:0;
 return <group position={[x,-bog,z]}>
  <LightPool p={[1.75,.014+bog,0]} r={.76} color="#ffc964" strength={.19} stretch={.79}/>
  <group position={[0,-flat*.029,0]} rotation={[0,0,drive?.01*Math.sin(14*t)*(1-phase(t,T.stop-.2,T.stop+.15)):0]}>
   {(drive&&t<T.exit||blue&&z<0)&&[.21,-.79].map(x=><Tube key={x} r={.034} color="#30303d" pts={[[x-.17,1.56,.51],[x,1.36,.53],[x+.15,1.14,.56]]}/>)}
   <Craft id={blue?"lagoon-body":"papaya-body"} kind="paint" parts={()=>coach(blue)}/>
   {[-1,1].map(d=><Glow key={d} p={[1.88,1.08,d*.55]} r={.29} color="#ffe49b" strength={.53} t={t}/>)}
  </group>
  {[-1,1].flatMap(a=>[-1,1].map(b=><Wheel key={a+":"+b} x={a*1.17} z={b*.81} y={.46-flat*.026} soft={flat} spin={spin}/>))}
 </group>;
}
// Dial with a stepped scale, needle and two brass fittings, no universal PSI.
function Meter({t,pump}:{t:number;pump:boolean}){
 const amount=pump?phase(t,wa(196),wa(201)):1-phase(t,wa(2),wa(7));
 return <group position={gauge}>
  <Tube pts={[[.13,-.105,-.073],[.17,-.14,.014],[.16,-.023,.055],[.08,.003,.043]]} r={.016} color={gold} metal={.59}/>
  <Lathe profile={[[0,-.04],[.117,-.04],[.134,-.01],[.134,.04],[.119,.063],[0,.063]]} rot={zAxis} color={ink} metal={.37}/>
  <Lathe profile={[[0,.063],[.114,.063],[.112,.069],[0,.069]]} rot={zAxis} color="#fff5c9"/>
  {times(13,i=>{const a=2.95-i*.231;return <Bevel key={i} pos={arc(0,0,.072,.09,a)} size={[.017,.005,.004]} color={i>10?orange:ink} rot={[0,0,a]}/>})}
  <Bevel pos={arc(0,0,.079,.036,2.33-1.54*amount)} size={[.107,.009,.005]} color="#e32921" rot={[0,0,2.33-1.54*amount]}/>
  {pump&&<Tube pts={[[.01,-.06,.02],[.09,-.45,.18],[.45,-.53,.33],[.83,-.42,.35],[.77,-.27,.34]]} color={ink} r={.019}/>}
 </group>;
}
const Shovel=({t}:{t:number})=><group position={shovel(t)} rotation={[0,.14,t<T.test?-.094:tilt(shovel(t)[0])]}>
 <Extrude outline={[[-.143,.36],[-.134,.085],[0,0],[.134,.085],[.143,.36]]} pos={[0,0,0]} depth={.043} bevel={.012} color="#758596" metal={.69}/>
 <Bevel pos={[0,.237,.046]} size={[.04,.247,.016]} color={steel}/>
 <Lathe profile={[[0,.29],[.052,.29],[.047,.44],[.029,.47],[.029,1.17],[0,1.17]]} pos={[0,0,0]} color="#a75c21" ph="wood"/>
 <Tube pts={[[-.118,1.27,0],[-.095,1.145,0],[0,1.08,0],[.095,1.145,0],[.118,1.27,0]]} color={gold} r={.028}/>
 <Bevel size={[.292,.056,.068]} pos={[0,1.27,0]} r={.02} color={ink}/>
</group>;
function Camera({p,rot=0,cap=0}:{p:Pt;rot?:number;cap?:number}){
 return <group position={p} rotation={[0,rot,0]}>
  <Bevel size={[.34,.2,.14]} pos={[0,0,0]} color={ink} r={.036}/><Bevel size={[.31,.04,.13]} pos={[0,.073,0]} color={steel}/>
  <Bevel size={[.117,.064,.099]} pos={[0,.108,0]} color="#222235"/>
  <Lathe profile={[[0,0],[.095,0],[.1,.102],[.087,.109],[.092,.189],[.105,.195],[.105,.222],[.077,.218],[.069,.18],[0,.176]]} rot={zAxis} color="#2b2a35"/>
  <Lathe profile={[[0,.184],[.07,.19],[.072,.202],[0,.207]]} rot={zAxis} color="#155798" metal={.73}/>
  <Lathe pos={[0,-cap*.28,.04*cap]} profile={[[0,.222],[.106,.222],[.107,.24],[0,.24]]} rot={zAxis} color={rubber}/>
 </group>;
}

// The coast has a curved dawn gradient, banks of stretched cloud and a lane
// of broken reflections leading back to the disk of the rising sun.
function Sea({t,open}:{t:number;open:boolean}){
 const day=t>=T.pump&&t<T.next, u=phase(t,T.sun,T.click);
 const sky=useMemo(()=>painted(1024,1024,c=>{
  const g=c.createLinearGradient(0,310,0,550);
  g.addColorStop(0,day?"#247fc8":"#273c80");g.addColorStop(.53,day?"#62c3fa":"#7563ab");
  g.addColorStop(.75,day?"#a1dcff":"#f58d83");g.addColorStop(.86,"#ffcf83");g.addColorStop(1,"#fff2b1");
  c.fillStyle=g;c.fillRect(0,0,1024,1024);
  for(let i=0;i<90;i++){
   c.fillStyle=i%3?"#ffbc9844":"#ffedb76b";c.beginPath();c.ellipse(rnd(i)*1024,437+rnd(i+31)*63,1+24*rnd(i+1),.4+1.25*rnd(i+9),0,0,pi*2);c.fill();
  }
 }),[day]);
 const waves=useMemo(()=>painted(512,512,c=>{
  c.fillStyle="#087394";c.fillRect(0,0,512,512);
  for(let i=0;i<670;i++){c.fillStyle=["#36c6c6","#a3efe0","#4ba1bb","#154673"][i%4];c.fillRect(rnd(i)*512,rnd(i+2)*512,3+rnd(i+7)*47,1+2*rnd(i+13))}
 },13,8),[]);
 const y=open?-2.03+7.2*u:-4;
 return <>
  <mesh><sphereGeometry args={[130,40,36]}/><meshBasicMaterial fog={false} map={sky} side={THREE.BackSide} toneMapped={false}/></mesh>
  <mesh position={[0,-.045,open?-40:-46.5]} rotation={[-half,0,0]} receiveShadow><planeGeometry args={[160,80]}/><meshBasicMaterial map={waves} fog={false}/></mesh>
  {open&&<>
   <mesh position={[0,y,-65]}><circleGeometry args={[4.6,80]}/><meshBasicMaterial fog={false} color="#fff6b0" toneMapped={false}/></mesh>
   <Glow p={[0,y,-64.8]} r={12} strength={.62} color="#ffb045"/>
   {times(58,i=><mesh key={i} position={[Math.sin(i*78+t)*.57,.012,-1-i*.91]} rotation={[-half,0,0]}>
    <planeGeometry args={[(.54+3*rnd(i))*(.69+.3*Math.sin(i+3*t)),.11+.39*rnd(i+6)]}/><meshBasicMaterial color={i%3?"#ffcb77":"#fff3ae"} transparent opacity={.13+u*.73}/></mesh>)}
   {times(4,i=><group key={i} position={[3.86-1.04*i-(t-T.sun)*.54,7.3+.64*Math.sin(i*5.2),-19-i]}>
    {[-1,1].map(d=><Bevel key={d} pos={[.145*d,.034,0]} size={[.32,.042,.054]} rot={[0,0,d*(.31+.28*Math.sin(i+t*4))]} color="#31304a"/>)}
   </group>)}
   <group position={[-1.12,2.29,.22]}><Craft id="dawn-rail" kind="wood" parts={()=>craft([box(6,.13,.15,[0,.75,0],"#563345","wood"),...times(12,i=>box(.085,1.5,.09,[i*.45-2.1,0,0],ink))])}/></group>
  </>}
  {MOVERS.map(m=>{const [x,z]=m.at(t);return <group key={m.id} position={[x,.06+.055*Math.sin(3*t+x),z]} rotation={[0,.1,.05*Math.cos(2*t)]}>
   <Craft id="dawn-boat" kind="wood" parts={()=>craft([box(1.93,.31,.55,[0,.08,0],ink,"wood",.14),box(1.99,.081,.59,[0,.23,0],cream),box(.04,1.92,.05,[0,1.15,0],ink)])}/>
   <Extrude outline={[[.04,.37],[.84,.37],[.04,2.03]]} depth={.04} color={m.id==="sail0"?orange:cream}/></group>})}
 </>;
}
function tower(){
 const p:Piece[]=[];
 for(let i=0;i<5;i++)p.push(cyl(1.22-.1*i,1.02,[0,.5+i,0],i%2?"#cc402b":cream,[0,0,0],1.32-.1*i,32),
 box(.26,.49,.09,[0,.5+i,1.28-.1*i],ink));
 p.push(cyl(1.12,.21,[0,5,0],ink),cyl(.68,1.05,[0,5.61,0],gold),cyl(.08,.65,[0,6.46,0],"#b83928",[0,0,0],1.02),cyl(.055,.56,[0,7,0],ink));
 for(let i=0;i<12;i++)p.push(cyl(.031,1.16,[.694*Math.cos(i*pi/6),5.66,.694*Math.sin(i*pi/6)],ink));
 return craft(p);
}
function Palm({x,z,t,size=1}:{x:number;z:number;t:number;size?:number}){
 return <group position={[x,0,z]} scale={size}>
 <Craft id="dawn-trunk" kind="wood" parts={()=>craft(times(11,i=>cyl(.128-i*.005,.31,[.19*Math.sin(i*.28),.145+i*.287,0],"#925833",[0,0,-.18*Math.cos(i*.28)],.163-i*.005,10)))}/>
 <Sway t={t} phase={x} p={[.05,3.07,0]} amp={.07}>
 <Craft id="dawn-fronds" kind="leaf" parts={()=>craft(times(11,i=>{
  const a=i*2.4,k=Math.cos(a),j=Math.sin(a),y=.32+.63*rnd(i);
  const p:Pt=[.87*k,y,.87*j];
  return [bar([0,0,0],p,.133,i%2?"#368545":"#479f38","leaf",.37),bar(p,[1.64*k,y-.47-.5*rnd(i+4),1.64*j],.1,i%2?"#21704c":"#4e962a","leaf",.33)]
 }).flat())}/>
 </Sway></group>
}
function inn(){
 const p:Piece[]=[box(6.8,4.19,3,[0,2.09,0],"#dda264","plaster"),box(7.36,.23,3.52,[0,4.21,0],cream),
 box(7.47,.14,3.7,[0,4.35,0],mint),box(6.95,.19,3.82,[0,2.15,0],cream)];
 for(const y of [1,3.16])for(const x of [-2.45,-1.21,0,1.21,2.45]){
  p.push(box(1.02,1.67,.19,[x,y,1.54],cream),box(.88,1.5,.18,[x,y,1.58],"#214562"),
   box(.06,1.56,.094,[x,y,1.666],cream),box(1.06,.14,.62,[x,y+.84,1.73],mint),
   box(.85,.079,.17,[x,y+.37,1.61],gold));
 }
 for(let i=0;i<27;i++)p.push(box(.042,.57,.048,[-3.2+i*.246,2.5,1.85],ink));
 return craft([...p,box(6.57,.07,.08,[0,2.8,1.85],ink)]);
}
const salt=()=>painted(768,768,c=>{
 c.fillStyle="#ce9964";c.fillRect(0,0,768,768);
 for(let i=0;i<14500;i++){
  c.fillStyle=["#a16c4c66","#fbe0a455","#82543344","#f2ba7655"][i%4];const x=rnd(i)*768;
  c.fillRect(x,rnd(i+175)*768+3*Math.sin(x/18),i<340?rnd(i+724)*53:1+3*rnd(i+15),i<340?3:1.55);
 }
},18,9);
function Shore({t,ride,depot}:{t:number;ride:boolean;depot:boolean}){
 const d=ride?travel(t):0, sand=useMemo(salt,[]);
 sand.offset.x=d/5;
 return <>
 <PaintedGround size={[150,90]} at={[0,-.34,37]} tones={["#cd9355","#9e6942","#e6b87c"]}/>
 <mesh position={[0,-.007,16]} rotation={[-half,0,0]} receiveShadow geometry={useMemo(()=>{
 const ruts=rig(t)==="ruts", g=new THREE.PlaneGeometry(90,45,ruts?1200:1,1);
 if(ruts){ const a=g.attributes.position;
 for(let i=0;i<a.count;i++){
 const x=a.getX(i),depth=(c:number)=>Math.max(0,1-(Math.abs(x-c)/.21)**4);
 a.setZ(i,-.225*depth(-.1)-.041*depth(.57));
 }g.computeVertexNormals();}
 return g;
 },[rig(t)==="ruts"])}><meshStandardMaterial map={sand} roughness={.94}/></mesh>
 <group position={[-mod(d,8),0,0]}>
 <Craft id="dawn-edge" kind="stone" parts={()=>craft(times(96,i=>box(.18+.3*rnd(i),.07+.21*rnd(i+4),.24,[-24+i*.5,.012,-5.73-.58*rnd(i+3)],i%2?"#865a4b":"#ae7a53","stone",.07)))}/>
 {[-13,-5,2,11,19].map((x,i)=><Palm key={x} t={t} x={x} z={-4.97} size={.83+(i%2)*.22}/>)}
 <Craft id="dawn-flags" kind="wood" parts={()=>craft(times(12,i=>{const x=-20+4*i;return [box(.076,1.45,.08,[x,.72,-3.7],cream,"wood"),box(.44,.35,.065,[x+.18,1.244,-3.7],i%2?orange:mint)]}).flat())}/>
 </group>
 <Craft id="dawn-boardwalk" kind="wood" parts={()=>craft(times(15,i=>box(32,.105,.31,[0,.01,5.32+i*.32],i%2?"#ab7642":"#905d35","wood")))}/>
 <Craft id="dawn-pier" kind="wood" parts={()=>craft(times(64,i=>box(.48,.12,1.14,[-14+i*.495,.05,-3.75],i%2?"#ab7454":"#a06d47","wood")))}/>
 {depot&&<>
  <Craft id="dawn-inn" kind="plaster" parts={inn} pos={[-4.29,0,-7.12]}/><Letters text="HOTEL  •  TELUK" at={[-4.29,3.61,-5.07]} size={[4.6,.75]} bg="#085373"/>
  <Craft id="dawn-tower" kind="plaster" parts={tower} pos={[6.7,0,-5.8]}/>
  <Glow p={[6.7,5.6,-5.07]} r={1.17} color="#ffe66c" t={t}/>
  <Bevel size={[1.07,.98,.63]} pos={[-1.965,.49,-2.26]} color="#794431" ph="planks"/>
  <Letters text="TUR JIP" size={[.99,.33]} at={[-1.965,.72,-1.93]} bg="#14557d"/>
  <Craft id="dawn-hut" kind="wood" parts={()=>craft([-1,1].map(d=>box(.1,2.17,.11,[-1.965+d*.55,1.09,-2.51],cream,"wood")).concat(times(9,i=>box(.175,.14,1.18,[-2.68+i*.18,2.11,-2.31],i%2?orange:cream,"paint",.035,[.22,0,0]))))}/>
  <Palm x={-3.23} z={.28} t={t} size={1.16}/><Palm x={4.11} z={1.33} size={.61} t={t}/>
 </>}
 <Dust t={t} box={[[-5,.05,-3],[5,2.9,3]]} n={23} size={.013} color="#ffeeae"/>
 </>;
}
function Track({z,deep=false,end=5,move=0}:{z:number;deep?:boolean;end?:number;move?:number}){
 return <group position={[end,.002,z]}>
  <Craft id={deep?"deep-track":"soft-track"} kind="clay" cast={false} parts={()=>craft([
   box(22,.017,.41,[-11,0,0],deep?"#70412c":"#ae784a","clay"),
   ...[-1,1].map(i=>box(22,deep?.096:.035,.098,[-11,.005,.236*i],deep?"#b27343":"#dcac6d","clay",.03))])}/>
  <Craft id="treads" kind="clay" cast={false} pos={[-mod(move,.137),.013,0]} parts={()=>craft(times(94,i=>[-1,1].map(k=>box(.039,.008,.172,[-.08-.137*i,0,k*.094],"#98633f","clay",.002,[0,k*.53,0]))).flat())}/>
 </group>
}
// Sand is thrown from the rear contact patch. Each grain follows a ballistic arc.
function Spray({t}:{t:number}){
 const amp=phase(t,T.bog-.28,T.bog+.34)*(1-phase(t,T.stop-.52,T.stop)), power=.44+.56*phase(t,T.gas-.16,wa(73));
 const geo=useMemo(()=>new THREE.IcosahedronGeometry(1,0),[]);
 if(!amp)return null;
 return <group>{times(61,i=>{
  const u=mod(t*1.49+rnd(i),1), x=-1.32-u*(1.24+1.51*rnd(87+i))*power;
  return <mesh key={i} geometry={geo} position={[x,.06+4*u*(1-u)*power*amp*(.51+1.04*rnd(i+22)),.9+.45*u*(rnd(i+3)-.5)]} scale={.015+.055*amp*(1-u)*rnd(i+9)} rotation={[u*9,i,0]}><meshStandardMaterial color={["#9d5b2c","#e7ab5d","#ffda88"][i%3]}/></mesh>
 })}</group>
}

// Cross section of the loaded tyre. Hub and bead dimensions stay fixed as
// the casing meets the ground. The illuminated strip marks longitudinal reach.
function Contact({t}:{t:number}){
 const u=phase(t,wa(165),wa(175)),rise=phase(t,wa(176),wa(179))*(1-phase(t,wa(185),wa(187)));
 const h=.465-.089*u,span=Math.sqrt(.487**2-h*h);
 const casing=useMemo(()=>new THREE.LatheGeometry([[.29,-.12],[.34,-.184],[.41,-.191],[.469,-.153],[.487,-.095],[.487,.095],[.469,.153],[.41,.191],[.34,.184],[.29,.12]].map(([x,y])=>new THREE.Vector2(x,y)),84).rotateX(half),[]);
 const rubberSkin=useMemo(()=>casing.clone(),[casing]);
 const a=rubberSkin.attributes.position; for(let i=0;i<a.count;i++)a.setY(i,Math.max(-h,casing.attributes.position.getY(i)));a.needsUpdate=true;rubberSkin.computeVertexNormals();
 return <group>
  <group position={[0,h+rise*.79,0]}>
   <mesh geometry={rubberSkin} castShadow><meshStandardMaterial color="#272939" side={THREE.DoubleSide}/></mesh>
   <Craft id="rim" kind="metal" parts={()=>craft([{...cyl(.307,.322,[0,0,0],"#6f7f8c",zAxis),kind:"paint"},cyl(.264,.34,[0,0,0],ink,zAxis),
    ...times(6,i=>box(.21,.053,.04,arc(0,0,.185,.165,i*pi/3),cream,"metal",.01,[0,0,i*pi/3])),cyl(.1,.44,[0,0,0],gold,zAxis)])}/>
   {times(36,i=>{const a=i*pi/18;return <Bevel key={i} size={[.025,.049,.296]} pos={[.472*Math.cos(a),Math.max(.015-h,.472*Math.sin(a)),0]} rot={[0,0,.472*Math.sin(a)<-h?half:a]} color="#373747"/>})}
   <Bevel pos={[0,.83,0]} size={[1.78,.31,.74]} color={mint} ph="plaster" r={.08}/>
   <Bevel pos={[0,.542,0]} size={[.111,.38,.122]} color={steel} metal={.71}/>
  </group>
  <Bevel size={[span*2,.021,.414]} pos={[0,.013,0]} color="#ffb000"/>
  {[-1,1].map(i=><Bevel key={i} pos={[span*i,.023,.034]} size={[.021,.039,.66]} color="#fff6b4"/>)}
  {times(7,i=><Bevel key={i} size={[.025,.008,.35]} pos={[span*(i-3)*.265,.026,0]} color="#664125"/>)}
 </group>;
}
function Steps(){
 return <Craft id="steps" kind="wood" parts={()=>craft([
 ...times(12,i=>box(.32,.15*(i+1),1.22,[-1.54+.32*i,.075*(i+1),1.93],"#936343","wood")),
 ...times(12,i=>box(.328,.03,1.28,[-1.54+.32*i,.15*(i+1),1.93],cream,"wood")),
 box(1.65,1.8,1.3,[2.96,.9,1.93],"#a06748","wood"),...times(5,i=>box(.065,.95,.06,[-1.52+i*.96,.595+i*.45,1.38],cream)),
 bar([-1.52,1.07,1.38],[2.32,2.87,1.38],.082,ink)])}/>
}
export function World({t:now}:{t:number}){
 const t=clock(now),mode=rig(t), depot=mode==="depot", ride=mode==="ride",pose=mode==="pose",measure=mode==="ruts";
 const pump=t>=T.pump&&t<T.win;
 if(mode==="sun")return <Sea t={t} open/>;
 return <>
  <Sea t={t} open={false}/><Shore t={t} ride={ride} depot={depot||mode==="hotel"}/>
  {(mode==="depot"||mode==="pose"||ride)&&<><Track z={2.91} move={travel(t)} end={13}/><Track z={3.64} move={travel(t)} end={13}/></>}
  {depot&&<>
   <Jeep t={t} blue={t<T.next} flat={pump?1-phase(t,wa(196),wa(201)):phase(t,wa(2),wa(7))}/>
   <Jeep t={t} blue={t>=T.next} x={3.58} z={-2.11}/>
   {(pump||t<T.start)&&<Meter t={t} pump={pump}/>}
   {pump&&<><Bevel size={[.49,.303,.32]} pos={[1.88,.187,1.46]} r={.08} color="#045274"/><Tube pts={[[1.7,.29,1.46],[1.77,.43,1.46],[2,.43,1.46],[2.05,.29,1.46]]} color={ink} r={.021}/></>}
   {t<T.start&&<><Camera p={[-.89,.83,2.11]} rot={.31}/>{(t<wa(18)-.24||t>=wa(25)-.3)&&<Camera p={[3.11,.82,.44]}/>}</>}
  </>}
  {(ride||pose)&&<>
   <Jeep t={t} drive bog={sink(t)}/><Track z={.81} deep={t>T.bog} end={-1.16} move={travel(t)}/>
   {t>T.bog&&<group position={[-1.68,0,.81]} scale={.02+sink(t)*3.5}>
    {times(9,i=><Blob key={i} pos={[-rnd(i)*.7,.03,(rnd(i+3)-.5)*.69]} size={[.26,.13+.14*rnd(i+9),.27]} color="#ba7442" seed={i} seg={8}/>)}
   </group>}
   {ride&&t<wa(61)&&times(3,i=><group key={i} position={[18.3+2.66*i-travel(t),0,-1.66]}>
   <Bevel pos={[0,.86,0]} size={[.068,1.72,.069]} color={ink}/><Letters text="❯" at={[0,1.67,.04]} size={[.66,.69]} ink={ink} bg={gold}/>
  </group>)}
   {ride&&<Spray t={t}/>}
   {pose&&<><Shovel t={t}/>{t>=wa(87)-.44&&t<=wa(92)-.13&&<Camera p={[1.29,.99,2.22]} rot={-2.32} cap={1}/>}
    {t>=T.pass&&<><Jeep t={t} x={passX(t)} z={-2.45} flat={1} blue/><Track end={passX(t)-1.13} z={-1.64}/></>}
   </>}
  </>}
  {measure&&<>
   {[-.1,.57].map((x,i)=><group key={x} position={[x,i?-.045:-.228,0]} rotation={[0,-half,0]}><Track z={0} deep={!i} end={8}/></group>)}
   <Craft id="edges" kind="clay" parts={()=>craft(times(102,i=>box(.051+rnd(i)*.12,.03+rnd(i+4)*.055,.097,[[-.337,.126,.361,.81][i%4]+.058*rnd(i+2),.003,-2+.07*i],i%2?"#b88155":"#d4a16a","clay",.016,[.06,i*.77,0])))}/>
   <Shovel t={t}/><Jeep t={t} x={3.16} z={-1.64} bog={.28}/>
  </>}
  {mode==="tower"&&<>
    <Craft id="dawn-tower" kind="plaster" parts={tower} pos={[2.72,0,-.05]}/><Steps/>
    <Glow p={[2.72,5.65,.67]} r={1.47} color="#ffee96" t={t}/>
    <Jeep t={t} x={-2.65+.8*phase(t,T.tower,T.run)} z={-.64} blue flat={1}/>
    {t>=T.run&&<RunnerCamera t={t}/>}
  </>}
  {mode==="hotel"&&<>
   <Bevel size={[4,1.08,.74]} pos={[0,.54,-.59]} color="#255978" ph="planks"/>
   <Bevel size={[.189,.31,.028]} pos={[.25,.846,.85]} rot={[-.3,0,.12]} color="#3b2c53"/>
   <Letters text="HOTEL TELUK" size={[1.86,.36]} at={[.02,1.99,-.85]} bg="#0b4861"/>
  </>}
  {mode==="demo"&&<Contact t={t}/>}
 </>;
}
function RunnerCamera({t}:{t:number}){
 const a=cast.actors(t,camAt(shots,t,TOTAL))[0];
 return <Camera p={[a.x+.24,a.y+.78,2.17]} rot={.62} cap={phase(t,wa(128),wa(130))}/>;
}
