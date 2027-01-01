import React,{useMemo} from "react";
import * as THREE from "three";
import {Craft,craft,block,type Piece} from "../../src/ricks3/craft.tsx";
import {Letters} from "../../src/ricks3/places.tsx";
import {PaintedSky} from "../../src/ricks3/yard.tsx";
import {PHGround} from "../../src/ricks3/stage.tsx";
import {Dust,Sway,LightPool,Glow} from "../../src/ricks3/alive.tsx";
import {Bevel,Blob,Lathe,Tube} from "../../src/ricks3/shapes.tsx";
import {a,T,sm,gate,D,Z,Y,H,COUNTER,MOVERS,wing,ball,packed,packet,blue,orange,lift,rubbing,rack,ticket,squash,inside} from "./cast.ts";
import type {Pt} from "../../src/ricks3/act.ts";

const TAU=2*Math.PI,UP=Math.PI/2,INK="#141d39",MILK="#fff2cf",GOLD="#ffb321",OCEAN="#068eed",FIRE="#ff5916";
const list=(n:number)=>Array.from({length:n},(_,i)=>i);
const circ=(rx:number,ry:number,z:number):Pt[]=>list(32).map(i=>[rx*Math.sin(TAU*i/32),ry*Math.cos(TAU*i/32),z]);
const seam:Pt[]=list(60).map(i=>{const u=i*TAU/60,v=.73*Math.sin(2*u);return [.054*Math.cos(v)*Math.sin(u),.054*Math.sin(v),.054*Math.cos(v)*Math.cos(u)]});

// Tennis felt with a raised continuous double-curved seam.
function Tennis({p,t}:{p:Pt;t:number}){
 return <group position={p} rotation={[.5+t,1.21+t*.3,.22-t*.6]}>
 <Blob size={[.108,.108,.108]} lumpy={0} color="#d8fb05" ph="fabric" seg={48}/><Tube pts={seam} closed r={.0049} color="#ffffe4"/>
 </group>;
}

// A continuous slope rising out of the fabric, losing height as the hand presses.
function Bulge({t}:{t:number}){
 const k=squash(t);
 const geo=useMemo(()=>{
  const g=new THREE.PlaneGeometry(.445,.091,116,32),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
    const u=p.getX(i), v=p.getY(i);
    const x=(u-.123)/(.057+.013*k), y=v/.044;
    const edge=Math.max(Math.abs(u)/.2225,Math.abs(v)/.0455);
    const z=.03-.02*Math.pow(edge,6)+.053*(1-k)*Math.pow(Math.max(0,1-x*x-y*y),1.6);
    p.setZ(i,z);
  }
  g.computeVertexNormals();return g;
 },[k]);
 return <mesh geometry={geo} castShadow receiveShadow>
  <meshStandardMaterial color={FIRE} roughness={.53}/>
 </mesh>;
}
// One panel per sewn channel. The zipper, cuffs, pocket linings and bulge share the garment's transform.
function Jacket({t,good,loft,display=false}:{t:number;good:boolean;loft:number;display?:boolean}){
 const main=good?OCEAN:FIRE, edge=good?"#073d89":"#ac2c19", mid=good?"#19aaff":"#ff712b";
 const deep=.059+.141*loft,front=deep/2, knead=good&&display?rubbing(t):0;
 const swing=display?(good?gate(t,a(70)-.33,a(73)+.4):lift(t)):0;
 return <group>
 {display&&((good&&t>a(176))||(!good&&(t<a(62)||lift(t)>.05)))&&[-1,1].map(d=><group key={d} position={[d*.251,.126,front*.8]}>
 {list(3).map(j=><mesh key={j} position={[0,-j*.021,0]} scale={[.027,.013,.015]}><sphereGeometry args={[1,32,12]}/><meshBasicMaterial color="#050508"/></mesh>)}</group>)}
 <Bevel size={[.422,.526,.052]} r={.024} color={edge}/>
 {list(6).map(i=><group key={i} position={[0,.214-i*.086,0]} scale={[1,1,1-(i===3?.34:0)*knead*(.56+.42*Math.sin(15*t))]}>
 {i===3&&!good&&display?<Bulge t={t}/>:<Bevel size={[.446+.024*Math.sin(i*1.06),.091,deep]} r={.04} color={i%2?main:mid} rough={.53}/>}
 </group>)}
 {[-1,1].map(dir=><group key={dir} position={[dir*.216,.206,0]} rotation={[0,0,dir*(.25+.13*swing*Math.sin(t*13-.7))]}>
 <Bevel pos={[0,-.204,0]} size={[.084,.47,.043]} color={edge}/>
 {list(5).map(i=><Bevel key={i} pos={[0,-.091*i,0]} size={[.115-i*.004,.105,deep*.84]} color={i%2?mid:main} r={.038} ph="fabric"/>)}
 <Bevel pos={[0,-.436,0]} size={[.093,.055,deep*.79]} color={edge}/>
 </group>)}
 <Bevel size={[.234,.096,deep*1.13]} pos={[0,.279,0]} r={.042} color={edge}/>
 <Bevel size={[.178,.052,deep]} pos={[0,.302,.009]} color={main}/>
 <Bevel size={[.022,.568,.012]} pos={[0,.02,front+.002]} color={INK}/>
 <Bevel size={[.005,.558,.003]} pos={[0,.02,front+.009]} color="#dad8c6"/>
 <Bevel pos={[.005,.245,front+.018]} size={[.019,.057,.012]} rot={[0,0,.21]} color={GOLD} metal={.44}/>
 {[[-.138,-.132],[.138,-.132],[-.138,.117]].map(([x,y],i)=>{
 const u=display&&!good?sm(t,T.pockets[i],T.pockets[i]+.37):0;
 return <group key={i} position={[x,y,front+.003]} rotation={[0,0,i===2?0:x*2.53]}>
 <Bevel size={[.122,.022,.012]} color={edge}/>
 <Bevel pos={[0,0,.007]} size={[.107,.008,.007]} color={INK}/>
 {u>0&&<group rotation={[0,0,.092*Math.sin(t*14+i)*swing]} scale={[.63+.37*u,u,u]}>
 <Bevel pos={[0,-.048,.032]} size={[.102,.12,.031]} r={.015} rot={[-.34,0,0]} color="#f5e6c9" ph="fabric"/>
 <Tube pts={[[-.043,-.016,.028],[-.035,-.095,.06],[.034,-.094,.06],[.043,-.017,.029]]} r={.0024} color="#a98774" seg={64}/>
 </group>}</group>})}

 </group>
}
// Integrate a trapezoidal speed profile. Each drying cycle finishes on a whole turn.
function rotationAt(t:number,start:number,end:number,turns:number){
 const ramp=.54, length=end-start, x=Math.min(length, Math.max(0,t-start));
 const travelled=x<ramp?x*x/(2*ramp):x>length-ramp?length-ramp-(length-x)**2/(2*ramp):x-ramp*.5;
 return TAU*turns*travelled/(length-ramp);
}
// Round opening cut out of the enamel front panel, deep metal barrel, three lifters, hinged glazed hatch.
function Panel(){
 const geo=useMemo(()=>{
 const s=new THREE.Shape();s.moveTo(-.527,-.424);s.lineTo(.527,-.424);s.lineTo(.527,.424);s.lineTo(-.527,.424);s.closePath();
 const h=new THREE.Path();h.absarc(0,0,.369,0,TAU,true);s.holes.push(h);
 return new THREE.ExtrudeGeometry(s,{depth:.035,bevelEnabled:true,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:34});
 },[]);
 return <mesh geometry={geo} position={[0,0,-.043]} receiveShadow><meshStandardMaterial color="#e2ecf1" metalness={.28} roughness={.31}/></mesh>;
}
function Dryer({t,left}:{t:number;left:boolean}){
 const col=left?"#058bc8":"#ee531b",active=left?gate(t,a(43),a(66)-.41,.68)+gate(t,a(79),a(176)-1.1,.66):gate(t,a(43),a(51)-1,.59);
 const show=left?(t<a(67)-.25||t>a(78)&&t<a(176)-.53):(t<a(51)-.9);
 const open=left?wing(t):gate(t,a(51)-1,a(62)-.25,.55);
 const ang=left?rotationAt(t,a(43),a(66)-.53,4)+rotationAt(t,a(79),a(176)-1.21,21):rotationAt(t,a(43),a(51)-1.04,1), dial=sm(t,a(41)-.3,a(43)+.16);
 return <group position={[left?-D:D,Y,Z]}>
 <Bevel pos={[0,-.098,-.94]} size={[1.08,1.606,.109]} color={INK} r={.046}/>
 {[-1,1].map(k=><Bevel key={k} pos={[.516*k,-.1,-.481]} size={[.052,1.617,.93]} color={col}/>)}
 <Bevel size={[1.085,.494,.96]} pos={[0,-.668,-.477]} r={.041} color={col}/>
 <Bevel size={[1.076,.323,.95]} pos={[0,.58,-.47]} r={.038} color={MILK}/>
 <Panel/>
 <Bevel pos={[0,.51,.01]} size={[.949,.16,.042]} color={INK}/>
 {list(5).map(i=><Bevel key={i} pos={[-.363+i*.078,.512,.037]} size={[.05,.051+i*.014,.014]} color={i<2?"#71f6c0":"#35586d"}/>)}
 <group position={[.235,.506,.05]} rotation={[0,0,.95-1.78*dial]}>
 <Lathe rot={[UP,0,0]} profile={[[0,-.019],[.075,-.018],[.07,.021],[.06,.034],[0,.034]]} color="#d2e4ee" metal={.66}/>
 <Bevel size={[.015,.056,.009]} pos={[0,.026,.036]} color={FIRE}/></group>
 <Blob pos={[.398,.51,.039]} size={[.047,.047,.023]} seg={48} color={active?"#94ff4a":GOLD}/>
 {left&&t>a(31)&&t<a(45)&&<group position={[-.216,.522,.112]} rotation={[0,0,-.108]}>
 <Bevel size={[.42,.246,.013]} color={MILK}/><Letters at={[0,-.064,.009]} text="SUHU RENDAH" size={[.355,.075]} bg={MILK} ink={INK}/>
 <Bevel size={[.118,.111,.009]} pos={[0,.048,.009]} color={INK}/><Bevel size={[.1,.093,.009]} pos={[0,.048,.015]} color={MILK}/>
 <Tube pts={circ(.04,.04,.021)} pos={[0,.048,0]} closed r={.005} color={INK}/><Blob size={[.024,.024,.012]} pos={[0,.048,.024]} seg={64} color={INK}/>
 </group>}
 <Bevel size={[.836,.184,.028]} pos={[0,-.602,.004]} color={INK}/>
 {list(5).map(i=><Bevel key={i} size={[.789,.012,.012]} pos={[0,-.663+i*.03,.022]} color="#a5bfd2"/>)}
 <Bevel pos={[0,-.84,.001]} size={[1.007,.082,.031]} color={INK}/>
 <Lathe rot={[UP,0,0]} profile={[[.437,-.03],[.431,.006],[.391,.04],[.367,.025],[.36,-.027],[.356,-.78],[.27,-.83],[0,-.83]]} color="#7e92ac" metal={.68} rough={.38} seg={68}/>
 <group rotation={[0,0,ang]}>
 <Tube pts={circ(.303,.303,-.793)} closed r={.021} color={INK}/>
 {list(3).map(i=><group key={i} rotation={[0,0,i*TAU/3]}><Bevel size={[.048,.044,.64]} pos={[0,.335,-.421]} color="#415c7d"/></group>)}
 </group>
 {show&&<group position={[active*.052*Math.sin(ang),-.083+.072*active*Math.cos(ang),-.30]} rotation={[0,0,-.22+ang+.28*active*Math.sin(ang*2)]} scale={[.595+.073*(left?sm(t,a(47),a(50)+.26):0),.605+.037*active*Math.cos(ang*2),.66]}>
 <Jacket t={t} loft={left?.08+.47*sm(t,a(47),a(50)+.26)+.45*sm(t,a(169),a(175)):0} good={left}/>
 </group>}
 {left&&t>a(2)&&t<T.tomorrow&&[0,1].map(i=>{
 if(t<T.throw+.27*i+.84)return null;
 const u=(t*1.31+i*.47)%1, hit=4*u*(1-u),k=active;
 return <Tennis key={i} t={ang+i+4} p={[(i?.11:-.12)+k*.105*Math.sin(t*6+i),-.155-.116*(1-k)*sm(t,a(67)-.36,a(67)) +k*(.435*hit-.07),-.155-.054*active*(1-hit)+.014*active*Math.cos(4*t+i)]}/>
 })}
 <group position={[left?.407:-.407,0,.046]} rotation={[0,(left?1:-1)*open*1.42,0]}><group position={[left?-.407:.407,0,0]}>
 <Lathe profile={[[.417,0],[.429,.023],[.419,.055],[.331,.068],[.316,.033],[.325,0],[.417,0]]} color={INK} rot={[UP,0,0]} seg={72}/>
 <Tube pts={circ(.384,.384,.064)} closed r={.024} color="#cedbe2" metal={.75} rough={.25}/>
 <mesh position={[0,0,.038]}><circleGeometry args={[.331,64]}/><meshStandardMaterial color="#7acdec" transparent opacity={.11} depthWrite={false} side={THREE.DoubleSide}/></mesh>
 <Tube pts={[[-.26,.105,.045],[-.215,.174,.047],[-.145,.222,.045]]} r={.011} color="#deffff"/>
 <Bevel size={[.083,.207,.054]} pos={[left?-.38:.38,0,.068]} r={.023} color={col}/>
 </group></group>
 </group>;
}

// Wrapped parcel, crossing satin ribbons and a pair of looped bows.
function Package({t}:{t:number}){
 const k=packed(t),r=gate(t,a(88)-.29,T.open+.24,.4);
 return k<=0?null:<group position={packet(t)} scale={[.6+.4*k,k,k]}>
 <Bevel size={[.615,.219,.372]} color="#af426d" ph="fabric" r={.045}/>
 <Bevel size={[.633,.064,.389]} color="#f78a9b" pos={[0,.075,0]} />
 <Bevel size={[.455,.082,.014]} pos={[0,-.025,.19]} color={MILK}/>
 <Letters text="IKIN" at={[-.128,-.025,.2]} size={[.147,.062]} bg={MILK} ink="#932a53"/>
 {r>0&&<group scale={r}>
 <Bevel size={[.062,.232,.397]} color={GOLD} metal={.27}/>
 <Bevel size={[.642,.226,.061]} color={GOLD} metal={.27}/>
 {[-1,1].map(k=><Tube key={k} pts={[[0,.13,0],[k*.12,.216,-.045],[k*.147,.154,-.013],[0,.13,.01],[k*.092,.129,.128]]} r={.021} color="#ffc21a" metal={.36}/>)}
 <Blob size={[.083,.072,.079]} pos={[0,.148,0]} color="#ffdd35"/></group>}
 </group>;
}

// Oval head, yoke, overgrip, grommet band and two interlaced string directions.
function Racket({t}:{t:number}){
 return <group position={rack(t)}>
 <group rotation={[-UP,0,0]}>
 <Tube pts={circ(.209,.158,0)} r={.02} closed color="#f73843"/>
 <Tube pts={circ(.195,.146,.011)} r={.006} closed color={INK}/>
 {[-1,1].map(k=><Tube key={k} pts={[[.146,.11*k,0],[.22,.069*k,0],[.317,.019*k,0],[.39,.008*k,0]]} color="#bf1539" r={.016}/>)}
 {list(15).map(i=>{const x=(i-7)/8,h=.149*Math.sqrt(1-x*x);return <Bevel key={i} size={[.0036,2*h,.0035]} pos={[.199*x,0,0]} color={MILK}/>})}
 {list(11).map(i=>{const y=(i-5)/6,h=.199*Math.sqrt(1-y*y);return <Bevel key={i} size={[2*h,.0039,.0036]} pos={[0,.149*y,.002]} color={MILK}/>})}
 <Lathe profile={[[0,0],[.029,0],[.029,.17],[.036,.18],[.036,.197],[0,.197]]} pos={[.311,0,0]} rot={[0,0,-UP]} color={INK}/>
 <Bevel size={[.031,.062,.062]} pos={[.459,0,0]} color={GOLD}/>
 </group>
 <Tennis p={[-.061,.059,.018]} t={.33}/><Tennis p={[.059,.059,-.016]} t={1.68}/>
 </group>;
}
// Pine counter on trestles, stacked towels and a moving rail behind the pickup counter.
const wood=()=>{const p:Piece[]=[];
 const b=(x:number,y:number,z:number,w:number,h:number,d:number,color:string)=>p.push({at:[x,y,z],geo:block(w,h,d,.008,[4,3,4]),color,kind:"wood",wear:.19});
 for(const k of [-1,1]){
   for(const q of [-1,1]){
    b(COUNTER+k*.681,.19,.68+.259*q,.074,.38,.087,"#672c1e");
    b(k*2.945+q*.663,.96,-.96,.088,1.92,.46,"#763c25");
   }
   for(let j=0;j<5;j++)b(2.945*k,.08+.431*j,-.94,1.41,.078,.55,"#bb6634");
   b(k*3.95,1.66,-.71,.21,3.33,.21,"#914519");
 }
 for(let i=0;i<4;i++)b(COUNTER,H-.042,.417+i*.176,1.58,.08,.175,i%2?"#be6734":"#d98138");
 b(COUNTER,.26,.933,1.43,.155,.058,"#954022");
 return craft(p)};
function Cabin(){
 const towels=[MILK,"#ef7d29","#089598","#e84b49","#7b45a8","#4daddb"];
 const bins=useMemo(()=>()=>craft([-1,1].flatMap(k=>list(24).map((i):Piece=>({
 geo:block(.51,.114,.445,.034,[6,4,5]),kind:"paint",at:[2.94*k+(i%2?.293:-.295),.19+.43*Math.floor(i/6)+.108*(Math.floor(i/2)%3),-.916],color:towels[(Math.floor(i/2)+i)%6],wear:.25
 })))),[]);
 return <>
 <PHGround ph="tiles" color="#bb835a" tile={3.25} y={-.009}/>
 <Bevel size={[15,3.81,.18]} pos={[0,1.84,-4.03]} color="#0c7584" ph="plaster" rep={[5,2]}/>
 <Bevel size={[15,1,.16]} pos={[0,.54,-3.87]} color="#0d465b" ph="planks" rep={[5,1]}/>
 <Bevel size={[15,.127,.26]} pos={[0,1.03,-3.89]} color={GOLD}/>
 <Craft id="laundry-wood" kind="wood" parts={wood}/>
 <Craft id="bundles-of-towels" kind="paint" parts={bins}/>
 <Bevel pos={[0,2.42,-3.23]} size={[13,.079,.081]} color={INK} metal={.5}/>
 <Bevel pos={[0,2.99,-3.6]} size={[4.31,.676,.218]} color={GOLD} r={.084}/>
 <Bevel pos={[0,2.992,-3.484]} size={[4.12,.565,.034]} color="#124363"/>
 {list(9).map(i=><group key={i} position={[(i-4)*.449,2.99,-3.445]}><Tube pts={circ(.143,.143,0)} r={.019} closed color="#85dcff"/><Tube pts={[[-.08,.021,0],[-.052,.068,0],[.004,.09,0]]} r={.014} color={MILK}/></group>)}
 {[-1,1].map(k=><group key={k}>
 <Bevel size={[4,2.31,.095]} pos={[k*4.78,2.28,-3.881]} color="#19435a"/>
 <Bevel size={[3.77,2.14,.093]} pos={[k*4.78,2.28,-3.81]} color="#53c8eb"/>
 {list(5).map(i=><Blob key={i} size={[.96,1.07+.32*Math.sin(i),.15]} seg={48} pos={[4.78*k+(i-2)*.684,1.63,-3.718]} color={i%2?"#0f8272":"#5aaf53"}/>)}
 <Bevel size={[.098,2.24,.19]} pos={[k*4.78,2.28,-3.63]} color="#23344f"/>
 <Bevel size={[4,.088,.19]} pos={[k*4.78,2.59,-3.63]} color="#23344f"/>
 <Bevel size={[1.59,.325,.279]} pos={[k*2.96,1.979,-.94]} color="#163453"/>
 <Tube pts={[[-.64,-.02,0],[-.27,.06,0],[0,-.02,0],[.27,.06,0],[.64,-.02,0]]} pos={[k*2.96,1.976,-.789]} r={.03} color={GOLD}/>
 </group>)}
 {list(13).map(i=><Bevel key={i} pos={[(i-6)*.73,3.603,-2.876]} size={[.73,.164,2.21]} color={i%2?"#e75329":"#ffe19b"} rot={[.189,0,0]} r={.045}/>)}
 {list(9).map(i=><Blob key={i} seg={48} size={[16,10+5*Math.sin(i*9),14]} pos={[(i-4)*9,-.31,-18-i%3*6]} color={i%2?"#157976":"#4da245"}/>)}
 <Bevel size={[10,.043,.334]} pos={[0,.012,3.21]} ph="concrete" color="#9d4a34"/>
 </>;
}
const Room=React.memo(Cabin);
export function World({t}:{t:number}){
 if(inside(t))return null;
 const b=t>=a(67)-.25&&t<a(78)||t>=a(176)-.53&&t<T.tomorrow;
 const o=t>=a(51)-.9&&t<T.cut;
 const fold=packed(t),uniform=sm(t,a(178),a(184)+.55);
 return <>
 <PaintedSky t={t}/><Room/>
 {MOVERS.map((m,i)=>{const [x,z]=m.at(t);
 return <group key={i} position={[x,2.41,z]}>
 <Sway t={t} phase={i} amp={3}>
 <Tube pts={[[-.286,-.253,0],[0,-.144,0],[.283,-.253,0],[0,-.27,0],[0,.034,0],[-.058,.039,0]]} r={.016} color="#d0d8db" metal={.61} seg={64}/>
 <Bevel size={[.539,.761,.195]} pos={[0,-.576,0]} color={["#20489e","#ffd445","#eb6843","#109266"][i%4]} r={.092} ph="fabric"/>
 <Bevel size={[.029,.718,.012]} pos={[0,-.576,.1]} color="#253451"/>
 <Bevel size={[.158,.092,.01]} pos={[.117,-.427,.103]} color={MILK}/>
 </Sway></group>})}
 {[-1,1].map(i=><group position={[i*1.72,2.52,-1.32]} key={i}>
 <Tube pts={[[0,0,0],[0,1.56,0]]} r={.017} color={INK} seg={64}/>
 <Lathe profile={[[0,.21],[.089,.18],[.12,.088],[.247,.008],[.241,-.039],[0,-.04]]} color={GOLD}/>
 <Blob size={[.24,.131,.234]} color="#fffdd8" pos={[0,-.06,0]} seg={48}/>
 <Glow p={[0,-.084,.028]} r={.38} strength={.56}/>
 <LightPool p={[0,-2.516,1.47]} r={1.3} strength={.32}/>
 </group>)}
 <Dust t={t} n={36} box={[[-3,.46,-1.77],[3,2.87,1.32]]}/>
 <Dryer t={t} left={true}/><Dryer t={t} left={false}/>
 {[0,1].map(i=>t<T.throw+.84+i*.27?<Tennis key={i} p={ball(t,i)} t={i+sm(t,T.throw,T.throw+.57)*4}/>:null)}
 {b&&<group position={blue(t)} rotation={[0,.16*Math.sin(4*t),.06*Math.sin(11*t)]} scale={.65+.35*sm(t,t<a(100)?a(67):a(176)-.45,t<a(100)?a(68)+.3:a(177))}>
 <Jacket good t={t} loft={.53+.47*uniform} display/></group>}
 {o&&fold<.94&&<group position={orange(t)} rotation={[-1.48*fold,0,lift(t)*.168*Math.sin(t*15+.8)]} scale={[1-.23*fold,1-.51*fold,1-.5*fold]}>
 <Jacket good={false} t={t} loft={0} display/></group>}
 <Package t={t}/>
 {t>a(185)-.32&&t<T.tomorrow&&<group position={ticket(t)} rotation={[0,0,-.15]}>
 <Bevel size={[.289,.379,.015]} color={MILK}/>
 <Letters at={[0,.062,.011]} text="27" size={[.225,.139]} bg={MILK} ink="#0c3761"/>
 <Letters at={[0,-.077,.011]} text="JAKET" size={[.211,.076]} bg={MILK} ink="#1f6d48"/>
 </group>}
 {t>=T.tomorrow&&<Racket t={t}/>}
 </>;
}
