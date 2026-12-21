import {LightPool,Glow,Dust} from "../../src/ricks3/alive.tsx";
import {Bevel as Box, Lathe, Tube, Blob} from "../../src/ricks3/shapes.tsx";
import {Ceiling, House, PHGround} from "../../src/ricks3/stage.tsx";
import {GATE, slide, sample, ease} from "../../src/ricks3/gate/path.ts";
import {enter,wa,bucket,pour,inCut} from "./cast.ts";
const tool=[.64,0,-3.55];
const cream="#ffedc5", iron="#263443", red="#d63b21", gold="#ffb925";
const row=(n:number)=>Array.from({length:n},(_,i)=>i);
function Core(){
  return <>
    <Lathe color="#8b4b24" profile={[[0,0],[.043,0],[.051,.15],[0,.15]]} seg={32}/>
    <Blob pos={[0,.15,0]} size={[.109,.032,.103]} color="#75ae32" seg={32}/>
    {row(9).map(i=><Box key={i} pos={[.032*Math.cos(4*i),.18,.031*Math.sin(4*i)]}
      size={[.008,.054,.009]} rot={[0,0,.38*Math.sin(i)]} color={i%2?"#438724":"#92c735"}/>)}
  </>;
}

function Workshop({t}:{t:number}){
  const half=GATE.half;
  return <>
    <Box pos={[0,-.06,2.6]} size={[6,.12,5.2]} ph="planks" color="#cb985b"/>
    <LightPool p={[-.86,.864,1.73]} r={.52} t={t}/><Glow p={[-.86,2.33,1.83]} r={.22} t={t}/><Dust box={[[-1,.8,.34],[1,2,2]]} t={t} n={19}/>
    <pointLight position={[-.86,2.33,1.83]} color="#ffdc95" intensity={3.4} distance={4.2}/>
    <Box pos={[0,-.032,-GATE.porch/2]} size={[2.8,.064,GATE.porch]} color="#aa785e" ph="tiles"/>
    <Box pos={[0,.013,0]} size={[1.18,.026,.21]} color="#ddb65c" metal={.42}/>
    <Box pos={[0,2.42,-.70]} size={[2.3,.19,1.44]} color="#246353" ph="planks"/>
    <Box pos={[0,2.31,-1.38]} size={[2.26,.12,.12]} color="#ffbf49"/>
    <Box pos={[0,2.39,.198]} size={[3.03,.10,.096]} color={iron}/>
    <Box pos={[0,2.39,.251]} size={[2.99,.021,.018]} color={gold}/>
    <Ceiling p={[0,3.16,2.6]} size={[6,5.2]}/>
    {[-1,1].map(d=><group key={d}>
      <group position={[d*(.32+slide(t)),0,.225]}>
        <Box pos={[0,1.18,0]} size={[.64,2.31,.074]} color="#135854" ph="planks"/>
        {[-1,1].map(side=><Box key={side} pos={[side*.28,1.18,.047]} size={[.066,2.28,.048]} color="#227367" ph="wood"/>)}
        {[.14,.84,1.96,2.24].map(h=><Box key={h} pos={[0,h,.046]} size={[.54,.085,.049]} color="#28796d" ph="wood"/>)}
        <Box pos={[0,1.40,.043]} size={[.063,1.16,.041]} rot={[0,0,d*.415]} color="#267364" ph="wood"/>
        <Box pos={[-d*.227,1.21,.078]} size={[.093,.39,.041]} color={iron}/>
        <Tube pts={[[-d*.227,1.08,.095],[-d*.227,1.08,.16],[-d*.227,1.34,.16],[-d*.227,1.34,.095]]} color={gold} r={.021}/>
      </group>
      <Box pos={[d*(half+.095),1.135,-1.38]} size={[.19,2.27,.19]} color="#985331" ph="wood"/>
      {[.13,2.13].map(h=><Box key={h} pos={[d*(half+.095),h,-1.38]} size={[.205,.085,.21]} color={gold}/>)}
      <Box pos={[d*.79,.33,-.72]} size={[.30,.66,1.1]} color="#bc613e" ph="brick"/>
      <Box pos={[d*.79,.69,-.72]} size={[.34,.078,1.1]} color={cream}/>
      <Box pos={[d*3,1.6,2.62]} size={[.16,3.2,5.24]} color="#fee3a1" ph="plaster"/>
      <Box pos={[d*(3+half)/2,1.6,0]} size={[3-half,3.2,GATE.depth]} color="#75c3bb" ph="plaster"/>
      <Box pos={[d*(half+.07),1.16,0]} size={[.14,2.32,.26]} color="#80432a" ph="wood"/>
      <Box pos={[d*1.91,.12,.13]} size={[2,.24,.08]} color="#1b6363" ph="planks"/>
    </group>)}
    <Box pos={[0,(3.2+GATE.height)/2,0]} size={[1.86,3.2-GATE.height,.24]} color="#834321" ph="wood"/>
    <Box pos={[-.84,.81,1.73]} size={[1.2,.10,.74]} ph="planks" color="#985532"/>
    {[-1.32,-.35].map(x=>[1.46,2].map(z=><Box key={x+"/"+z} pos={[x,.38,z]} size={[.09,.76,.09]} color={iron}/>))}
    <Box pos={[sample[0],.88,sample[2]]} size={[.55,.04,.39]} color={gold}/>
    {[-1,0,1].map(i=><group key={i} position={[sample[0]+.155*i,.90,sample[2]+.046*Math.sin(i)]}><Core/></group>)}
    <Lathe pos={[-1.19,.86,1.67]} color={red} profile={[[0,0],[.1,0],[.14,.26],[.12,.26],[.09,.02],[0,.02]]}/>
    {row(4).map(i=><Box key={i} pos={[-1.26+i*.043,1.12,1.67]} rot={[0,0,.17*(1-i)]}
      size={[.026,.34,.027]} color={cream} ph="wood"/>)}
    {row(3).map(i=><Box key={i} pos={[1.84,.19+i*.38,.78]} size={[.77,.37,.71]} color={i===1?gold:"#256864"} ph="planks"/>)}
  </>;
}

function Corer({t}:{t:number}){
  const down=t<wa(7)?ease(t,-.16,.92)-ease(t,1.32,2.4):ease(t,wa(40),wa(42))-ease(t,wa(44),wa(46));
  return <group position={[tool[0],0,tool[2]]}>
    <Box pos={[0,.56,0]} size={[.55,.20,.45]} color={red} r={.045}/>
    <Box pos={[0,.68,0]} size={[.53,.055,.44]} color={gold}/>
    <Box pos={[0,.805,-.04]} size={[.41,.20,.29]} color={iron} r={.042}/>
    {row(5).map(i=><Box key={i} pos={[(i-2)*.068,.807,.108]} size={[.024,.126,.018]} color="#708185"/>)}
    {[-1,1].map(d=><group key={d}>
      <Lathe pos={[d*.227,.22,-.16]} rot={[0,0,-d*Math.PI/2]} color={iron}
        profile={[[0,0],[.184,0],[.22,.022],[.22,.082],[.19,.103],[0,.103]]}/>
      <Lathe pos={[d*.329,.22,-.16]} rot={[0,0,-d*Math.PI/2]} color={gold} profile={[[0,0],[.105,0],[.105,.016],[0,.016]]}/>
      <Tube pts={[[d*.194,.55,-.05],[d*.224,.70,-.26],[d*.224,.81,-.51]]} color={iron} r={.023}/>
    </group>)}
    <Box pos={[0,.81,-.51]} size={[.52,.058,.06]} color={iron}/>
    <group position={[0,.18-.30*down,.15]}>
      <Box pos={[0,.313,0]} size={[.49,.062,.109]} color={iron}/>
      <Box pos={[0,.48,0]} size={[.086,.32,.086]} color="#c7d1d3" metal={.47}/>
      {[-1,0,1].map(i=><group key={i} position={[i*.155,0,0]}>
        <Lathe color="#c5d6da" metal={.52} profile={[[.041,0],[.046,0],[.046,.32],[.04,.32],[.041,0]]}/>
        {t>(t<wa(7)?1.32:wa(44))&&t<wa(46)&&<group position={[0,-.123*(1-down),0]} scale={.76}><Core/></group>}
      </group>)}
    </group>
    {(down>.6||t>=wa(44)||t>1&&t<wa(7))&&[-1,0,1].map(i=><Lathe key={i} pos={[i*.155,.001,.15]} color="#382612" profile={[[0,0],[.047,0],[.047,.006],[0,.006]]}/>)}
  </group>;
}

const blue="#13aef5", grass="#70ba36", white="#fffbee";
function Section({t}:{t:number}){
 const press=ease(t,wa(91),wa(96)),cut=ease(t,wa(101),wa(104)),up=ease(t,wa(104),wa(108)),flow=ease(t,wa(108),wa(115));
 return <>
 <Box pos={[0,0,-.46]} size={[8,6,.14]} color="#58c8da"/>
 <Box pos={[0,-.94,-.1]} size={[6,1.25,.4]} color="#883e23"/>
 {[-1,1].map(d=><group key={d} position={[d*1.06,.1*(1-press),0]}>
 <Box pos={[0,.04,-.12]} size={[1.94,.79,.39]} color="#ba622c"/>
 <Box pos={[0,.46,-.12]} size={[1.94,.07,.39]} color={grass}/>
 {row(25).map(i=><group key={i} position={[(i-12)*.077,0,0]}>
 <Box pos={[0,.54,0]} rot={[0,0,Math.sin(i)*.48]} size={[.032,.12+.05*Math.sin(i*3),.031]} color={i%2?grass:"#acd52b"}/>
 <Blob pos={[.02*Math.sin(i),.27-(i%6)*.105,.075]} size={[.072,.055,.028]} color={i%3?"#803e22":"#e59246"}/>
 {i%2===0&&<Tube pts={[[0,.43,.091],[.041,.27,.116],[-.032,.19,.11],[.042,.09,.1],[-.057,-.06+.083*Math.cos(i),.114]]} color={cream} r={.009}/>}
 </group>)}
 </group>)}
 <group position={[0,.1*(1-press)+up*.98,0]}>
 <Box pos={[0,.04,-.12]} size={[.18,.79,.39]} color="#af5627"/>
 <Box pos={[0,.46,-.12]} size={[.18,.07,.39]} color={grass}/>
 </group>
 <group position={[0,1.62-1.13*cut+up*.98,0]}>
 {[-1,1].map(d=><Box key={d} pos={[.107*d,-.38,.112]} size={[.036,.83,.06]} color="#bcceda" metal={.44}/>)}
 <Box pos={[0,.28,.09]} size={[.25,.59,.09]} color={iron}/>
 </group>
 <group position={[0,1.57-1.04*ease(t,wa(90),wa(94))+ease(t,wa(95),wa(97)),0]}>
 <Box pos={[0,.052,0]} size={[.91,.12,.39]} color={white}/>
 <Box pos={[-.04,.19,0]} size={[.84,.23,.37]} color={red} r={.094}/>
 <Box pos={[.188,.476,0]} size={[.34,.49,.3]} color={white}/>
 {row(5).map(i=><Box key={i} pos={[(i-2)*.17,-.02,0]} size={[.069,.06,.2]} color={iron}/>)}
 </group>
 {t>=wa(97)&&<Blob pos={[0,.51,.14]} size={[.86*ease(t,wa(97),wa(100))*(1-flow)+.001,.094,.17]} color={blue}/>}
 {row(15).map(i=>{const f=Math.min(1,Math.max(0,flow*1.65-i*.057));return f>0&&<Blob key={i} pos={[Math.sin(5*i)*(.033+f*f*.27),.51-.78*f,.14]} size={[.046,.078,.05]} color={i%3?blue:white}/>})}
 </>
}
function Test({t,d}:{t:number,d:number}){
 const p=pour(t),[x,y,z]=bucket(t,d);
 const start=wa(56),fill=ease(t,start,wa(61)),wet=fill*(d>0?1-ease(t,wa(70),wa(75)):1);
 const splash=(t-wa(83)-.34)/.85;
 return <>
 {t>=wa(55)&&t<wa(62)&&<group position={[x,y,z]} rotation={[0,0,d*1.83*p]}>
 <Lathe pos={[0,-.44,0]} color={d>0?gold:red} profile={[[0,0],[.124,0],[.17,.32],[.15,.32],[.103,.02],[0,.02]]}/>
 <Tube pts={[[-.16,-.14,0],[-.12,0,0],[.12,0,0],[.16,-.14,0]]} color={iron} r={.015}/>
 <Lathe pos={[0,-.16,0]} color={blue} profile={[[0,0],[.147,0],[.147,.01],[0,.01]]}/>
 </group>}
 {t>start&&t<wa(62)&&row(21).map(i=>{const f=(t*2.7+i/21)%1;return <Blob key={i} pos={[d*(.61+.041*Math.sin(i*8)*f),.81*(1-f*f),-3.36+.31*f+.04*Math.cos(i)]} size={[.072*p,.16*p,.061*p]} color={i%5?blue:"#92ecff"}/>})}
 {wet>.001&&<group position={[d*.64,.017,-3.05]} scale={[wet*(d>0?.82:.87+.29*ease(t,wa(65),wa(70))),1,wet]}>
 <Blob size={[1.1,.021,.96]} color={blue}/>
 {row(7).map(i=><Blob key={i} pos={[.39*Math.sin(i*5),.002,.33*Math.cos(i*5)]} size={[.44,.021,.35]} color={blue}/>)}
 {row(4).map(i=><Blob key={i} pos={[.27*Math.sin(i*10),.014,.22*Math.cos(i*10)]} size={[.153+.045*Math.sin(8*t+i),.005,.038]} color="#a9f5ff"/>)}
 </group>}
 {d<0&&splash>0&&splash<1&&row(27).map(i=><Blob key={i} pos={[-.61+Math.cos(5*i)*(.14+.36*splash),.025+4*splash*(1-splash)*(.16+.23*(i%4)/3),-2.96+.25*Math.sin(i*5)*splash]} size={[.045,.077,.04]} color={i%4?blue:white}/>)}
 </>
}
export function World({t}:{t:number}){
 if(inCut(t))return <Section t={t}/>;
 const a=enter(t), lift=ease(t,wa(46),wa(49)),mow=ease(t,wa(34),wa(39));
 return <>
 <PHGround ph="grass" color="#9fca60" y={-.004}/>
 {a>=0&&a<=13&&<Workshop t={a}/>}
 <Box pos={[0,.005,-6.1]} size={[18,.012,.086]} color={white}/>
 <Box pos={[0,.005,-2.52]} size={[7,.012,.075]} color={white}/>
 <Box pos={[0,.005,-3.14]} size={[.05,.01,1.2]} color={white}/>
 <Tube pts={[[-2.46,0,-6.1],[-2.46,2.43,-6.1],[2.46,2.43,-6.1],[2.46,0,-6.1]]} color={white} r={.058}/>
 {row(21).map(i=><Box key={i} pos={[(i-10)*.24,1.21,-6.55]} rot={[-.33,0,0]} size={[.009,2.56,.009]} color={white}/>)}
 {row(11).map(i=><Box key={i} pos={[0,i*.24,-6.96+i*.08]} size={[4.89,.009,.009]} color={white}/>)}
 <Box pos={[0,0,-8.55]} size={[34,.04,1.93]} color="#caa775" ph="tiles"/>
 <House p={[-5.25,0,-12]} size={[5,3.7,4]} windows={3} wall="#f3a452" tile={.24} storeys={1}/>
 <House p={[0,0,-12]} size={[5,4.5,4]} windows={3} wall="#63bfc0" tile={.24} storeys={2}/>
 <House p={[5.25,0,-12]} size={[5,3.7,4]} windows={3} wall="#ffdfad" tile={.24} storeys={1}/>
 {[-1,1].map(d=><group key={d}>
 <Lathe pos={[d*1.43,0,-3.7]} color={red} profile={[[0,0],[.16,0],[.04,.43],[0,.43]]}/>
 <Lathe pos={[d*1.43,.18,-3.7]} color={cream} profile={[[.111,0],[.092,.07],[0,.07]]}/>
 <Test t={t} d={d}/>
 </group>)}
 {t<wa(55)&&<>
 <Corer t={t}/>
 <group position={[-.64,0,-3.65+.23*mow]}>
 <Box pos={[0,.14,0]} size={[.58,.14,.42]} color="#2038ad" r={.044}/>
 <Box pos={[0,.267,0]} size={[.4,.15,.3]} color={red}/>
 {[-1,1].map(d=><group key={d}>
 <Tube pts={[[d*.2,.16,0],[d*.21,.74,-.37-.23*mow]]} color={iron} r={.022}/>
 {[-1,1].map(i=><Lathe key={i} pos={[d*.28,.104,i*.14]} rot={[0,0,-d*1.57]} color={iron} profile={[[0,0],[.107,0],[.107,.069],[0,.069]]}/>)}
 </group>)}
 <Box pos={[0,.74,-.37-.23*mow]} size={[.51,.05,.05]} color={gold}/>
 </group>
 {row(30).map(i=><Box key={i} pos={[-.64+.294*Math.sin(i*9),.03,-3.3+.08*Math.cos(i)]} size={[.023,.17-.14*mow,.02]} rot={[0,0,.33*Math.sin(i)]} color={grass}/>)}
 </>}
 {t>=wa(46)&&t<wa(55)&&row(12).map(i=><group key={i} position={[.64+(i%3-1)*.15+.088*Math.sin(i)*lift,.053+.139*(1-lift)+.13*Math.sin(lift*Math.PI),-3.4+(.10+.15*Math.floor(i/3))*lift]} rotation={[1.55*lift,Math.sin(i)*1.28,0]} scale={.69}><Core/></group>)}
 {t>=wa(46)&&row(12).map(i=><Blob key={i} pos={[.64+(i%3-1)*.155,.008,-3.4+Math.floor(i/3)*.175]} size={[.089,.009,.089]} color="#452312"/>)}
 </>
}
