import {Dust,LightPool,Glow} from "../../src/ricks3/alive.tsx";
import {PHGround} from "../../src/ricks3/stage.tsx";
import * as THREE from "three";
import {Bevel as Box,Tube,Lathe} from "../../src/ricks3/shapes.tsx";
import {wa,wb,lx,kx,place,ease,gateY,crateY,boomY,boomZ,pumpY,netY} from "./cast.ts";

type P=[number,number,number];
type Item=[P,P,string,P?];
const pi=Math.PI,T=2*pi,sides=[-1,1],series=<T,>(n:number,fn:(i:number)=>T)=>Array.from({length:n},(_,i)=>fn(i));
const frac=(n:number)=>n-Math.floor(n),rand=(i:number)=>frac(9987.12*Math.sin(i*175.19+1.6));
const iron="#264355",gold="#ffb51a",cream="#fff0c5",teal="#029f9b",wood="#ac5729",red="#d90736",rubber="#252534";
const fruit=(i:number)=>["#cd0437","#fa1237","#ac0027","#f62b3c","#de133f"][i%5];
const Ball=({p,s,c}:{p:P,s:P,c:string})=><mesh position={p} scale={s} castShadow><sphereGeometry args={[1,32,20]}/><meshStandardMaterial color={c} roughness={.29}/></mesh>;
const Rim=({p,r,w,c,rot=[0,0,0]}:{p:P,r:number,w:number,c:string,rot?:P})=><mesh position={p} rotation={rot} castShadow><torusGeometry args={[r,w,8,48]}/><meshStandardMaterial color={c}/></mesh>;
function Batch({data,cubes=false,shadow=false}:{data:Item[],cubes?:boolean,shadow?:boolean}){
 const obj=new THREE.Object3D(),col=new THREE.Color();
 return <instancedMesh args={[undefined,undefined,data.length]} userData={{underfoot:true}} castShadow={shadow} receiveShadow frustumCulled={false} ref={o=>{
  if(!o)return;
  data.forEach(([p,s,c,a],i)=>{obj.position.set(...p);obj.scale.set(...s);obj.rotation.set(...(a??[0,0,0]));obj.updateMatrix();o.setMatrixAt(i,obj.matrix);o.setColorAt(i,col.set(c))});
  o.instanceMatrix.needsUpdate=true;if(o.instanceColor)o.instanceColor.needsUpdate=true;
 }}>{cubes?<boxGeometry/>:<sphereGeometry args={[1,32,16]}/>}<meshStandardMaterial roughness={.46}/></instancedMesh>;
}
function Farm({t,wet}:{t:number,wet:boolean}){
 const b:Item[]=[],g:Item[]=[];
 series(9,i=>{
  const x=(i-4)*5.7,z=-9-3*rand(i),h=2+rand(i);
  b.push([[x,h/2,z],[4,h,3],["#f7cf88","#be3929","#ffc551","#65b6ab"][i%4]],[[x+1.34,h+.3,z],[.4,1.65,.52],wood],[[x,.93,z+1.51],[1.24,1.86,.14],wood]);
  for(const s of sides){
   b.push([[x+.716*s,h-.106,z],[2.05,1,2.99],"#af422e",[0,0,-s*.44]],[[x+1.12*s,h+.48,z],[2.63,.22,3.7],i%2?"#244960":"#992e26",[0,0,-s*.44]],[[x+s*1.31,1.25,z+1.56],[.83,1.07,.12],cream],[[x+s*1.31,1.25,z+1.66],[.68,.9,.1],"#215b72"],[[x+s*1.31,1.25,z+1.75],[.067,1,.06],cream],[[x+s*1.31,1.25,z+1.74],[.76,.06,.06],cream],[[x+s*.6,.95,z+1.62],[.1,1.91,.08],cream],[[x,.91,z+1.62],[.093,2.06,.07],cream,[0,0,s*.54]]);
  }
  g.push([[x,-1,z-9],[9,3+rand(i+1)*4,6],"#6caa71"]);
 });
 series(25,i=>{
  const x=(i-12)*1.74,z=-6-rand(i)*1.8,h=1.45+rand(i+18)*2;
  if(Math.abs(x)<2)return;
  b.push([[x,h*.4,z],[.23,h,.23],"#7c4929"]);
  series(6,j=>g.push([[x+.65*Math.sin(j*2)+.075*Math.sin(t*1.8+i),h+.69*Math.cos(j*3),z+.45*Math.cos(j*2)],[.96,1.16,1],[["#9abf37","#599036"],["#ec7027","#ffc531"],["#3d8c48","#67a63d"]][i%3][j%2]]));
 });
 series(25,i=>{b.push([[(i-12)*.81,.38,-5.25],[.13,.86,.16],cream]);});
 for(const h of [.3,.64])b.push([[0,h,-5.28],[20,.094,.09],"#f6d790"]);
 b.push([[0,-.18,-13],[90,.4,18],"#a1bc55"]);
 for(const s of sides){
  b.push([[s*6,-.1,0],[5.9,.26,14],"#9fbb3a"],[[s*3.05,.018,0],[.19,.25,12],wood]);
  series(45,i=>g.push([[s*(3.3+rand(i)),.12,rand(i+55)*8-4],[.34,.1+rand(i+33)*.34,.33],i%2?"#7dac3a":"#579630"]));
 }
 if(!wet)series(180,i=>g.push([[rand(i)*6-3,.004,rand(i+32)*10-5],[.04+rand(i)*.095,.008,.04],i%2?"#efc187":"#bb875d"]));
 return <><Dust box={[[-3,.25,-5],[3,2.4,-2]]} t={t} n={32} size={.018}/>
 <LightPool p={[.7,.012,-.57]} r={1.94} color="#ffdf8a" strength={.24}/>
 <Glow p={[-1.3,1.23,-7.8]} r={.39} color="#ffe5a6" strength={.23}/>
 <PHGround ph="grass" y={-.64} color="#95b749"/><Batch cubes data={b} shadow/><Batch data={g}/><Box pos={[0,wet?-.47:-.11,0]} size={[50,.22,40]} color={wet?"#266e53":"#f5cf94"} ph={wet?"grass":"concrete"} rep={[10,10]}/></>;
}
function Water({t,y=.11}:{t:number,y?:number}){
 return <><Box pos={[0,y-.15,1]} size={[6.1,.3,12]} color="#21b9c1" rough={.21}/>
 <Batch data={series(264,i=>[[rand(i)*6-3,y+.001,rand(500+i)*9-3+.043*Math.sin(3*t+i)],[.032+.106*rand(i+100),.002+Math.sin(i+4*t)*.0018,.012],i%4?"#79e7db":"#eefff3"])}/></>
}
function Gate({t}:{t:number}){
 const y=gateY(t),u=ease(t,0,wa(4)),flow=ease(t,0,wa(3));
 return <><Water t={t} y={.016+.09*u}/><Box pos={[lx,.013,0]} size={[2.8,.19,.9]} color="#ddae6e" ph="planks"/>
 <Box pos={[lx,y-.36,.57]} size={[.84,.67,.095]} color="#bf6a32" ph="planks"/>
 {sides.map(s=><group key={s}>
 <Box pos={[lx+s*1.2,.27,.57]} size={[1.5,.68,.21]} color="#a77855" ph="brick"/>
 <Box pos={[lx+s*.47,.44,.59]} size={[.135,1.11,.19]} color={teal}/>
 <Box pos={[lx+s*.31,y-.31,.64]} size={[.072,.58,.04]} color={iron}/>
 <Box pos={[lx+s*.31,y,.43]} size={[.063,.069,.45]} color={gold}/>
 {[.18,.49].map(h=><Ball key={h} p={[lx+s*.31,y-h,.663]} s={[.029,.029,.016]} c={cream}/>)}</group>)}
 <Box pos={[lx,y,.22]} size={[.67,.053,.053]} r={.025} color={iron}/>
 <group position={[lx,.016+.09*u,.58]} scale={[1,Math.max(.004,flow),Math.max(.01,flow)]}>
 {series(9,i=><Tube key={i} r={.064} color={i%3?"#25cbd4":"#5adde1"} pts={[[(i-4)*.082,.048,-.11],[(i-4)*.087,.081+.022*Math.sin(6*t+i),.22],[(i-4)*.112,.03,.63],[(i-4)*.16,-.07,1.35]]}/>)}
 <Batch data={series(182,i=>{const k=frac(t*1.28+rand(i));return [[(rand(i+50)-.5)*(.69+.5*k),.012+.154*(1-k)+.066*Math.sin(pi*2*k)*rand(i+13),1.4*k],[.009,.008,.018+.081*rand(i+19)],i%3?"#9df8e9":"#f3fffd"]})}/>
 </group>
 <Batch data={series(220,i=>{const x=rand(i)*4-2,z=.8+rand(i+33)*3.4;return [[x,.05+rand(i+22)*.086,z],i%4?[.063,.09,.035]:[.041,.039,.041],i%4?i%2?"#71a730":"#1d8444":fruit(i),[0,0,Math.sin(2*t+i)]]})}/></>;
}
export function World({t}:{t:number}){
 const p=place(t);
 return <>{(p!=="slice"||t<wa(107))&&<Farm t={t} wet={["gate","harvest","boom"].includes(p)}/>}{p==="slice"&&<Slice t={t}/>}{p==="harvest"&&<Harvest t={t}/>}{p==="boom"&&<Boom t={t}/>}{p==="fill"&&<Fill t={t}/>}{p==="gate"&&<Gate t={t}/>}{(p==="yard"||p==="end")&&<Yard t={t}/>}{p==="cab"&&<Cab t={t}/>}</>
}
function Truck({x,z,fill,col}:{x:number,z:number,fill:number,col:string}){
 const b:Item[]=[[[0,.43,-.44],[1.6,.26,2.7],iron],[[0,1,-1.38],[1.73,1.38,.94],col],[[0,1.37,-.89],[1.33,.47,.08],iron],[[0,1.69,-1.38],[1.82,.13,1],cream],[[0,.59,.77],[1.82,.14,.17],iron],[[0,.8,.785],[1.72,.44,.1],col],[[0,1.06,.78],[1.78,.085,.16],cream]];
 for(const s of sides){
  b.push([[s*.82,.82,0],[.1,.49,1.58],col],[[s*.82,1.06,0],[.13,.085,1.58],cream],[[s*.67,.65,.87],[.25,.12,.06],red],[[s*.81,.87,.86],[.065,.49,.055],iron],[[s*.99,1.35,-1.14],[.16,.32,.2],iron]);
 }
 for(let j=0;j<4;j++)b.push([[0,.68+j*.097,.849],[1.56,.018,.02],cream]);
 return <group position={[x,0,z]}><Box pos={[0,.56,0]} size={[1.63,.08,1.55]} color={wood} ph="planks"/><Batch cubes data={b} shadow/>
 {sides.map(s=>[-1.37,.42].map(k=><group key={s+k} position={[s*.78,.31,k]} rotation={[0,pi/2,0]}><Rim p={[0,0,0]} r={.216} w={.1} c={rubber}/><Ball p={[0,0,0]} s={[.17,.17,.098]} c={cream}/><Ball p={[0,0,s*.081]} s={[.084,.084,.042]} c={iron}/></group>))}
 {fill>0&&<><Box pos={[0,.58+fill*.34,0]} size={[1.575,fill*.68,1.47]} color="#9f092a"/>
 <Batch data={series(485,i=>{const x=1.48*(rand(i)-.5),z=1.38*(rand(800+i)-.5);return [[x,.57+fill*(.68+.21*(1-x*x-z*z)+rand(900+i)*.046),z],[.054,.05,.054],fruit(i)]})}/></>}</group>
}
function Crate({t}:{t:number}){
 const y=crateY(t);
 return <group position={[kx,y,.39]}>
 <Box pos={[0,-.12,0]} size={[.58,.036,.28]} color={wood}/>
 {sides.map(s=><group key={s}>
 {series(3,i=><Box key={i} pos={[0,-.087+i*.076,s*.125]} size={[.56,.067,.025]} ph="wood" color="#ffb759"/>)}
 <Box pos={[s*.252,-.018,0]} size={[.035,.26,.27]} color="#b36929" ph="wood"/>
 <Box pos={[s*.303,0,-.081]} size={[.105,.039,.043]} color={iron}/></group>)}
 <Batch data={series(49,i=>[[(i%7-3)*.066,.074+rand(i)*.048,(Math.floor(i/7)-3)*.03],[.037,.036,.037],fruit(i)])}/></group>
}
function Yard({t}:{t:number}){
 const stage=place(t),end=stage==="end",d=ease(t,wa(6),wa(6)+1.65);
 return <><Truck col={teal} x={-1.56} z={-2.65} fill={end?1:0}/><Truck col={gold} x={1.56} z={-2.65} fill={end?.8:t<wa(33)?.24:.72}/>
 {t<wa(14)&&<group position={[0,0,5.48]}><Box pos={[0,2.19,1]} size={[6,.28,2.23]} color={wood} ph="planks"/>
 <Box pos={[0,2.02,.023]} size={[3.35,.12,.18]} ph="wood" color={gold}/>
 <Box pos={[0,.008,.89]} size={[6,.07,2.15]} color="#955328" ph="planks"/>
 {sides.map(s=><group key={s}>
 <Box pos={[s*1.47,1,0]} size={[.19,2.23,.2]} color="#542819" ph="wood"/>
 <group position={[s*(.94+.62*d),1.06,.06]}><Box size={[.98,2.12,.12]} color="#b52b1e" ph="planks"/>
 <Box pos={[0,0,.08]} size={[.107,2.19,.056]} color={cream} rot={[0,0,-s*.42]}/>
 <Box pos={[-s*.44,0,.085]} size={[.086,2.1,.06]} color={gold}/>
 <Box pos={[-s*.32,.03,.14]} size={[.044,.31,.083]} color={iron}/></group>
 </group>)}</group>}
 {t>=wa(28)&&t<wa(33)&&<Crate t={t}/>}
 {end&&<Net t={t}/>}</>
}
function Cab({t}:{t:number}){
 return <>
 <Box pos={[0,1,-.78]} size={[2.13,1.73,.19]} color={teal}/><Box pos={[0,1.18,-.62]} size={[1.83,.82,.1]} color="#294759"/>
 <Box pos={[0,.88,-.4]} size={[.88,1.11,.27]} r={.115} color="#a14e30" ph="fabric"/>
 <Box pos={[0,1.88,0]} size={[2.28,.16,1.53]} color={cream}/>
 <Box pos={[0,.375,.56]} size={[2.25,.62,.38]} color={teal} r={.09}/><Box pos={[0,.67,.51]} size={[2.27,.085,.32]} color={iron}/>
 <Rim p={[0,.665,.29]} r={.262} w={.032} c={rubber} rot={[-.5,0,0]}/>
 <Box pos={[0,.676,.28]} size={[.51,.06,.052]} color={rubber}/><Ball p={[0,.68,.28]} s={[.09,.085,.062]} c={gold}/>
 {sides.map(s=><group key={s}><Box pos={[1.04*s,1.22,.56]} size={[.117,1.3,.2]} rot={[-.11,0,0]} color={teal}/><Box pos={[.743*s,.44,.765]} size={[.43,.18,.04]} color={cream}/><Box pos={[1.21*s,1.11,.79]} size={[.21,.36,.13]} color={iron}/></group>)}
 {t<wa(95)&&series(3,i=>{const u=frac(t*.7+i/3);return <group key={i} position={[.29+.185*u,1.31+.44*u,.27]} scale={.49+.62*u} rotation={[0,0,.2*Math.sin(5*t+i)]}><Tube r={.016} color={gold} pts={[[-.06,.07,0],[.052,.07,0],[0,0,0],[-.052,-.07,0],[.06,-.07,0]]}/></group>})}</>
}
function Net({t}:{t:number}){
 return <group position={[kx,netY(t),.24]} rotation={[0,0,.464]}>
 <Box pos={[.066,0,0]} size={[.78,.045,.045]} r={.022} color={wood}/>
 <group position={[.746,0,0]} rotation={[0,.41,0]}>
 <Rim p={[0,0,0]} r={.298} w={.023} c={teal}/>
 {series(18,i=>{const a=i*T/18;return <Tube key={i} r={.005} color={iron} pts={[[.29*Math.cos(a),.29*Math.sin(a),0],[.22*Math.cos(a)-.05,.22*Math.sin(a)-.116,-.13],[-.12,-.46,-.17]]}/>})}
 {series(6,i=>{const u=i/6;return <Rim key={i} p={[-.05-.07*u,-.116-.344*u,-.13-.04*u]} r={.22*(1-u)} w={.006} c={teal}/>})}</group></group>
}
function Cran({p,r}:{p:P,r:number}){
 return <group position={p} scale={r}>
 <Ball p={[0,0,0]} s={[1,.94,1]} c={red}/><Rim p={[0,.82,.436]} rot={[-1.03,0,0]} r={.16} w={.048} c="#950e29"/>
 <Ball p={[0,.825,.446]} s={[.148,.066,.166]} c="#621221"/>
 <Ball p={[-.34,.47,.785]} s={[.127,.11,.045]} c="#ffc7b3"/>
 </group>
}
function Harvest({t}:{t:number}){
 const u=ease(t,wa(44),wa(49)-.25),a=1.55-2.9*u,bar=.86+.035*Math.sin(t*8),lift=ease(t,wa(49),wa(52));
 const bed=series<Item>(1250,i=>{
  const rho=Math.sqrt((i+.5)/1250),theta=2.39996*i+.013*Math.sin(i*31),x=1.97*rho*Math.sin(theta)+.018*Math.sin(t*2+i),z=1.25+2.18*rho*Math.cos(theta);
  const start=wa(56)+rho*2.93+rand(i)*.36,v=ease(t,start,start+.41);
  return [[x,.145+.009*Math.sin(t*6+i)-.27*(1-v),z+.029*Math.sin(2*t+i)],[.047,.044,.047],fruit(i)]
 });
 return <><Water t={t}/>
 {t<wa(49)&&<group position={[0,0,a]}>
 <group position={[0,.325,0]} rotation={[-t*5,0,0]}>
 {[-.72,0,.72].map(x=><group key={x}><Rim p={[x,0,0]} rot={[0,pi/2,0]} r={.318} w={.033} c={gold}/>
 {series(4,i=><Box key={i} pos={[x,0,0]} size={[.047,.63,.036]} rot={[pi*i/4,0,0]} color={teal}/>)}</group>)}
 {series(8,i=><Box key={i} pos={[0,.31*Math.cos(i*pi/4),.31*Math.sin(i*pi/4)]} size={[1.47,.056,.068]} color={i%2?cream:gold} rot={[i*pi/4,0,0]}/>)}
 </group>
 {sides.map(s=><group key={s}><Tube r={.048} color={iron} pts={[[s*.765,.32,0],[s*.765,.62,-.49],[lx+s*.289,bar,-1.32]]}/>
 <Ball p={[s*.77,.324,0]} s={[.095,.084,.084]} c={teal}/></group>)}
 <Box pos={[lx,bar,-1.32]} size={[.68,.052,.054]} color={rubber}/>
 <Box pos={[-.34,.592,-.86]} size={[.68,.29,.54]} color={red} r={.09}/>
 <Box pos={[-.34,.76,-.87]} size={[.43,.07,.32]} color={iron}/>
 <Batch data={series(112,i=>{const f=frac(2*t+i*.618);return [[rand(i)*1.44-.72,.11+Math.sin(f*pi)*.24*rand(i),.21+f*.45],[.012,.024,.014],i%3?cream:"#8cebec"]})}/>
 </group>}
 {t<wa(49)&&<Batch data={series(290,i=>[[rand(i)*2-1,.05+rand(430+i)*.094,rand(i+150)*2.73],[.032,.084,.034],i%4?"#67a11b":"#23682b",[0,0,.83*Math.sin(i+4*t)]])}/>}
 <Cran p={[-.14,.007+lift*.147+.005*Math.sin(6*t),.92]} r={.071}/>
 {t>wa(56)&&<Batch data={bed}/>}
 </>;
}
function Boom({t}:{t:number}){
 const r=1.52-.44*ease(t,wa(78),wb(82)),z=boomZ(t),y=pumpY(t);
 return <><Water t={t}/>
 <Batch data={series(451,i=>{const rho=(r-.13)*Math.sqrt(i/451),a=2.39996*i;return [[rho*Math.sin(a)+.008*Math.cos(i+3*t),.138+.009*Math.sin(t*5+i),1.92+rho*Math.cos(a)+.008*Math.sin(i+3*t)],[.043,.041,.043],fruit(i)]})}/>
 <Rim p={[0,.148,1.92]} r={r} rot={[pi/2,0,0]} w={.048} c={iron}/>
 <Batch cubes data={series(32,i=>{const a=i*T/32;return [[r*Math.sin(a),.169+.016*Math.sin(t*4+i),1.92+r*Math.cos(a)],[r*.18,.127,.121],i%4?gold:"#ff6726",[0,a,0]]})}/>
 {t<wa(83)?<><Box pos={[lx,boomY(t),z]} size={[.48,.051,.054]} color={wood}/>{sides.map(s=><Tube key={s} pts={[[lx+s*.213,boomY(t),z],[lx+s*.24,.43,z+.083],[lx+s*.16,.17,1.92-Math.sqrt(r*r-(lx+s*.16)**2)]]} r={.021} color={cream}/>)}</>:
 <group position={[lx,0,0]}>
 <Box pos={[0,.365,.42]} size={[.68,.48,.45]} r={.073} color={teal}/>
 <Box pos={[0,.55,.669]} size={[.4,.069,.04]} color={gold}/>
 <Box pos={[0,y,.23]} size={[.485,.055,.056]} color={red}/>
 <Box pos={[0,y-.22,.23]} size={[.062,.42,.06]} color={iron}/>
 <Tube pts={[[0,.318,.55],[0,.307,.95],[.641,.15,1.32]]} color={iron} r={.107}/>
 <Tube pts={[[.22,.31,.4],[.97,.61,.31],[2,.26,-1],[3,1.36,-2]]} color={teal} r={.1}/></group>}</>
}
function Fill({t}:{t:number}){
 const k=ease(t,wa(86)-.35,wa(94));
 return <><Truck col={teal} x={-1.12} z={-2} fill={.29+.71*k}/>
 <Tube pts={[[-3,.1,1],[-2.43,1.1,-1.61],[-2.22,2.49,-2],[-1.24,2.69,-2],[-1.12,2.34,-2]]} color={iron} r={.159}/>
 <Lathe pos={[-1.12,2.19,-2]} profile={[[.18,0],[.22,0],[.22,.074],[.19,.085],[.19,.34],[.145,.34]]} color={gold}/>
 {t<wa(97)&&<Batch data={series(173,i=>{const f=frac(1.85*t+rand(i));return [[-1.12+(.25+f*f*.63)*(rand(i+321)-.5),2.25-(1.36-.53*k)*f*f,-2+(.24+f*f*.6)*(rand(i+671)-.5)],[.045,.044,.045],fruit(i)]})}/>}</>
}
function Slice({t}:{t:number}){
 const a=ease(t,wa(101),wa(104)),k=ease(t,wa(110),wa(114)),y=-.265+k*.51+.01*Math.sin(6*t);
 if(t<wa(107))return <group position={[0,.76,0]} rotation={[.13*(1-a),pi*(1-a),.13*(1-a)]}>
 <mesh rotation={[0,pi,0]}><sphereGeometry args={[.512,64,48,0,pi]}/><meshStandardMaterial color={red} roughness={.26} side={THREE.DoubleSide}/></mesh>
 <Rim p={[0,0,0]} r={.481} w={.039} c={red}/><Ball p={[0,0,.003]} s={[.47,.467,.022]} c="#ffd3aa"/>
 <Rim p={[0,0,.016]} r={.433} w={.017} c="#ff876c"/>
 {series(4,i=><group key={i} rotation={[0,0,pi*.25+i*pi*.5]}>
 <Ball p={[.238,0,.024]} s={[.166,.146,.015]} c="#ec705c"/>
 <Ball p={[.246,0,.032]} s={[.145,.127,.015]} c="#921337"/>
 <Ball p={[.263,0,.042]} s={[.123,.103,.012]} c="#410c27"/>
 {[-1,1].map(s=><Ball key={s} p={[.135,.032*s,.052]} s={[.052,.019,.012]} c="#ffbb61"/>)}
 </group>)}
 <Ball p={[0,0,.024]} s={[.045,.045,.013]} c="#de7142"/></group>
 return <><PHGround ph="grass" y={-1.1} color="#185857"/><Box pos={[0,-.4,-2.85]} size={[24,1.24,.07]} color="#06888d"/>
 <Box pos={[0,-.9,0]} size={[8,.25,9]} color="#115c51"/>
 <mesh position={[0,.18,0]} rotation={[-pi/2,0,0]}><planeGeometry args={[46,36]}/><meshStandardMaterial side={THREE.DoubleSide} transparent opacity={.41} color="#4ce2e2" depthWrite={false}/></mesh>
 <Tube r={.022} color="#719419" pts={[[-.24,-.8,.11],[-.27,-.48,0],[-.13,-.414,0],[0,-.39,0]]}/>
 <Batch data={series(35,i=>[[rand(i)*2-1,-.6+.12*rand(i+26),-.5+rand(i+62)*.63],[.091,.21,.048],i%2?"#5d9926":"#9ac022",[0,0,Math.sin(i)]])}/>
 <Cran p={[0,y,0]} r={.155}/>
 {k>.71&&series(3,i=><Rim key={i} p={[0,.187,0]} rot={[pi/2,0,0]} r={.15+frac(t*.64+i/3)*.92} w={.006} c="#9dece6"/>)}
 <Batch data={series(82,i=>{const u=frac(t*.47+rand(i));return [[2*rand(i+63)-1,u-.83,-.82+.72*rand(391+i)],[.01,.014,.01],"#8efff8"]})}/>
 {t>wa(116)&&<Batch data={series(41,i=>{const a=i*2.4,r=.32+.14*(Math.sqrt(i+1)-1)+1.12*(1-ease(t,wa(116),wb(119)));return [[r*Math.sin(a),.222+.012*Math.cos(t*6+i),r*Math.cos(a)],[.113,.11,.113],fruit(i)]})}/>}</>
}
