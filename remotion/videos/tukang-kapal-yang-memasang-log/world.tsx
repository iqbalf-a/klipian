import type {ReactElement} from "react";
import {Bevel as Box,Tube,Lathe,Blob,Extrude} from "../../src/ricks3/shapes.tsx";
import {Twinkle,Burst} from "../../src/ricks3/hyper.tsx";
import {wa,unit,flat,lift,roller,inCut} from "./cast.ts";
import {Harbor} from "./harbor.tsx";
const seq=(n:number)=>Array.from({length:n},(_,i)=>i),steel="#bcccd2",ink="#192c41",sun="#ffbb23",rust="#ad3f14",blue="#0579ae";
function Plate({t,d}:{t:number;d:number}){
 const j=d<0, painting=t>=wa(26)&&t<wa(35),p=painting?roller(t):1;
 const test=t>=wa(48)&&t<wa(58),science=inCut(t),sea=test||science;
 const aged=science?unit(t,wa(107),1.76):unit(t,wa(52),1.64);
 const groove=unit(t,wa(j?43:45),.55),scored=groove>.001;
 const rinse=unit(t,wa(76),.73),brown=j?0:aged*(science?1:rinse);
 const y=test?1.27-1.31*unit(t,wa(48),1.2)+1.4*unit(t,wa(55),1.31):0;
 const mounting=j&&(t<wa(7)||t>=wa(35)&&t<wa(41));
 const up=mounting?lift(t):0;
 return <group position={[d*.56,(sea?1:flat(t)?.745:.758)+y,sea?6:flat(t)?.54:.46]} rotation={[flat(t)?-Math.PI/2:0,0,0]}>
 <Box size={[.63,.505,.052]} color={ink} r={.024}/>
 <Box size={[.603,.48,.045]} pos={[0,0,.009]} color={steel} metal={.45}/>
 {p>.005&&<Box size={[.602,.478*p,.009]} pos={[0,(1-p)*.239,.035]} r={.004} color={blue} rough={.18}/>}
 {[-1,1].map(k=><group key={k}>
 <Box size={[.045,.071,.04]} color={ink} pos={[k*.238,.241,0]}/>
 {test&&<Tube pts={[[k*.238,.24,0],[k*.238,3,0]]} color="#e4bc74" r={.009}/>}
 <Box pos={[k*.263,-.2,.041]} size={[.043,.023,.007]} color={j?sun:"#ff7545"}/>
 </group>)}
 {j&&!painting&&<group position={[0,.102,.052+up]}>
 <Box size={[.48,.064,.031]} color={ink}/>
 <Extrude outline={[[-.169,-.058],[.156,-.058],[.17,-.029],[.162,.049],[.134,.06],[-.146,.06],[-.17,.033]]} depth={.063} color={aged>.45?"#8d9c90":"#e8eff0"} pos={[0,0,.033]} scale={[1-aged*.21,1-aged*.18,1]} bevel={.009} metal={.31}/>
 {[-1,1].map(k=><Lathe key={k} pos={[k*.202,0,.016]} rot={[Math.PI/2,0,0]} profile={[[0,0],[.019,0],[.019,.017],[0,.017]]} seg={6} color="#edf3f8"/>)}
 {aged>.01&&seq(24).map(i=><Blob key={i} seed={i} seg={8} pos={[.133*Math.sin(i*8),.042*Math.cos(i*3.31),.066]} size={[.013+i%4*.007,.012+i%3*.009,.013]} scale={aged} color={i%3?"#536258":"#d2dbbe"}/>)}
 </group>}
 {scored&&<group position={[-.188,-.105,.047]} rotation={[0,0,.174]}>
 <Box pos={[.19*groove,0,0]} size={[.38*groove,.022,.008]} color={brown>.1?rust:"#dbe4e8"}/>
 {brown>.001&&seq(19).map(i=><group key={i} position={[i*.021,0,.008]}>
 <Blob color={i%2?rust:"#e26d26"} size={[.042,.031+i%3*.014,.015]} scale={brown} seg={8}/>
 {i%3===1&&<Tube pts={[[0,0,0],[-.012,-.069,0],[.004,-.125-(i%4)*.021,0]]} color={rust} r={.008*brown}/>}
 </group>)}
 {groove<1&&<group position={[.38*groove,0,.003]} rotation={[.81,0,.18]}>
 <Lathe profile={[[0,0],[.011,.052],[.011,.27],[.03,.27],[.03,.288],[0,.288]]} color={steel} metal={.65}/>
 <Blob pos={[0,.204,0]} size={[.068,.076,.066]} color="#171721"/>
 <Tube pts={[[0,.208,0],[-.13,.53,.09],[-.22,1.15,.14]]} r={.017} color={ink}/>
 </group>}</group>}
 {painting&&<group position={[0,.206-.412*p,.083]}>
 <Lathe rot={[0,0,-Math.PI/2]} pos={[-.302,0,0]} profile={[[0,0],[.043,0],[.043,.604],[0,.604]]} color="#28b6de"/>
 <Tube pts={[[-.315,0,0],[-.338,0,.032],[-.30,.044,.139],[.30,.044,.139],[.338,0,.032],[.315,0,0]]} r={.012} color={steel}/>
 {[-1,1].map(k=><Box key={k} pos={[k*.195,.044,.139]} size={[.153,.042,.042]} color={sun}/>)}
 </group>}
 {t>=wa(76)&&t<wa(85)&&seq(18).map(i=><Blob key={i} seg={8} pos={[.196*Math.sin(i*4.5),.72-((t*1.98+i*.137)%1.1),.086+.018*Math.cos(i)]} size={[.024,.145,.02]} color={!j&&brown>.1&&((t*1.98+i*.137)%1.1)>.8?rust:"#9ff8ff"}/>)}
 {science&&j&&t>wa(96)&&seq(6).map(i=>{
 const u=(t*1.17+i/6)%1;return <mesh key={i} position={[-.14+.29*u,.101-.175*u+.024*Math.sin(6*u),.142]}><sphereGeometry args={[.012,12,8]}/><meshBasicMaterial color="#fff534"/></mesh>})}
 </group>
}
export function World({t}:{t:number}):ReactElement{
 const sea=inCut(t)||(t>=wa(48)&&t<wa(58));
 return <>
 {sea?<><Box pos={[0,1,5.48]} size={[12,13,.07]} color="#07627d"/>
 {seq(42).map(i=><mesh key={i} position={[1.8*Math.sin(i*73),((t*.35+i*.71)%4)-1,5.7]}><torusGeometry args={[.01+.009*(i%4),.004,6,14]}/><meshBasicMaterial color="#77dfdc"/></mesh>)}</>:<Harbor t={t}/>}
 {[-1,1].map(d=><Plate key={d} d={d} t={t}/>)}
 {!sea&&<><Twinkle p={[.66,.85,.54]} t={t} at={wa(65)} size={.22}/><Burst p={[-.56,1.42,.16]} t={t} at={wa(89)} size={.65}/></>}
 </>
}
