// Sebatang Cerita / Ricks3 • Penjaga Lapangan yang Melubangi Rumputnya Sendiri.
// Silent camera study only. One persistent scene, no edit at the threshold.
import {useCurrentFrame} from "remotion";
import {RicksScene, type SceneDef} from "../Scene.tsx";
import {makeCast} from "../act.ts";
import {V} from "../core.ts";
import {Bevel as Box, Lathe, Tube, Blob} from "../shapes.tsx";
import {Ceiling, House, PHGround} from "../stage.tsx";
import {FPS, FRAMES, GATE, slide, keeper, sample, tool, track, ease} from "./path.ts";

const cream="#ffedc5", iron="#263443", red="#d63b21", gold="#ffb925";
const row=(n:number)=>Array.from({length:n},(_,i)=>i);
const actor=makeCast([
  {name:"danu",at:[keeper.x,keeper.z],seed:63,person:{
    role:"tukang",face:"ricks",skin:"#ffffff",hair:"jabrik",hairColor:"#201719",
    hat:"bandana",hatColor:"#e93721",shirt:"#ffbf25",shirt2:"#207959",
    garment:"vest",pants:"#31505e",shoe:"#4d2819",build:"normal",head:"kotak",brow:"tebal"}},
  {name:"runner",at:[-1.38,-6.9],seed:85,W:.46,person:{
    role:"warga",face:"ricks",skin:"#ffffff",hair:"keriting",hairColor:"#2d1c10",
    shirt:"#146eca",shirt2:"#ffdf54",garment:"tee",pants:"#192239",shoe:"#ffffff",build:"slim",eyeGap:1.19,lids:.23,brow:"kacang",mark:"bintik"}}
],{
  danu:[{t:0,attend:[tool[0],.41,tool[2]]},{t:2,stance:"hip"},{t:5.25,point:[tool[0],.48,tool[2]],dur:1.66},{t:7.7,stance:"chest"}],
  runner:[{t:4.2,walk:[-4.7,-6.9],dur:4.8}]
});

function Core(){
  return <>
    <Lathe color="#8b4b24" profile={[[0,0],[.043,0],[.051,.15],[0,.15]]} seg={18}/>
    <Blob pos={[0,.15,0]} size={[.109,.032,.103]} color="#75ae32" seg={12}/>
    {row(9).map(i=><Box key={i} pos={[.032*Math.cos(4*i),.18,.031*Math.sin(4*i)]}
      size={[.008,.054,.009]} rot={[0,0,.38*Math.sin(i)]} color={i%2?"#438724":"#92c735"}/>)}
  </>;
}

function Workshop({t}:{t:number}){
  const half=GATE.half;
  return <>
    <Box pos={[0,-.06,2.6]} size={[6,.12,5.2]} ph="planks" color="#cb985b"/>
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
  const down=ease(t,9.1,10.05)-ease(t,10.54,11.8);
  return <group position={[tool[0],0,tool[2]]}>
    <Box pos={[0,.56,0]} size={[.55,.20,.45]} color={red} r={.045}/>
    <Box pos={[0,.68,0]} size={[.53,.055,.44]} color={gold}/>
    <Box pos={[0,.805,-.04]} size={[.41,.20,.29]} color={iron} r={.042}/>
    {row(5).map(i=><Box key={i} pos={[(i-2)*.068,.807,.108]} size={[.024,.126,.018]} color="#708185"/>)}
    {[-1,1].map(d=><group key={d}>
      <Lathe pos={[d*.227,.22,-.16]} rot={[0,0,-d*Math.PI/2]} color={iron}
        profile={[[0,0],[.184,0],[.22,.022],[.22,.082],[.19,.103],[0,.103]]}/>
      <Lathe pos={[d*.329,.22,-.16]} rot={[0,0,-d*Math.PI/2]} color={gold} profile={[[0,0],[.105,0],[.105,.016],[0,.016]]}/>
      <Tube pts={[[d*.194,.55,-.05],[d*.224,.81,-.26],[d*.224,1.06,-.51]]} color={iron} r={.023}/>
    </group>)}
    <Box pos={[0,1.06,-.51]} size={[.52,.058,.06]} color={iron}/>
    <group position={[0,.18-.30*down,.15]}>
      <Box pos={[0,.313,0]} size={[.49,.062,.109]} color={iron}/>
      <Box pos={[0,.48,0]} size={[.086,.32,.086]} color="#c7d1d3" metal={.47}/>
      {[-1,0,1].map(i=><group key={i} position={[i*.155,0,0]}>
        <Lathe color="#c5d6da" metal={.52} profile={[[.041,0],[.046,0],[.046,.32],[.04,.32],[.041,0]]}/>
        {t>10.54&&<group position={[0,-.123*ease(t,10.54,11.87),0]} scale={.76}><Core/></group>}
      </group>)}
    </group>
    {t>=10.05&&[-1,0,1].map(i=><Lathe key={i} pos={[i*.155,.001,.15]} color="#382612" profile={[[0,0],[.047,0],[.047,.006],[0,.006]]}/>)}
  </group>;
}

function Grounds({t}:{t:number}){
  return <>
    <PHGround ph="grass" color="#9fca60" y={-.004}/>
    <Workshop t={t}/>
    <Corer t={t}/>
    <Box pos={[0,.007,-5.6]} size={[30,.01,.093]} color="#fffcec"/>
    <Box pos={[0,0,-8.55]} size={[34,.04,1.93]} color="#caa775" ph="tiles"/>
    <House p={[-4.4,0,-12]} size={[5,3.8,4]} windows={3} wall="#f3a452" tile={.24}/>
    <House p={[.86,0,-12]} size={[5,4.5,4]} windows={3} wall="#63bfc0" tile={.24} storeys={2}/>
    <House p={[6.09,0,-12]} size={[5,3.55,4]} windows={3} wall="#ffdfad" tile={.24}/>
    {[-1,1].map(d=><group key={d} position={[d*1.64,0,-5]}>
      <Lathe color={red} profile={[[0,0],[.16,0],[.04,.43],[0,.43]]}/>
      <Lathe color={cream} profile={[[.111,.18],[.092,.25],[0,.25]]}/>
    </group>)}
  </>;
}
const set: Omit<SceneDef,"shots">={
  seconds:FRAMES/FPS, cast:actor, parts:[{part:"sky"},{part:"far"},{part:"plant",at:[-1.55,-1.7]},{part:"plant",at:[2.1,-2.8]}],
  extras:t=><Grounds t={t}/>
};

export function GateStudy(){
  const {x,y,z,tx,ty,tz,fov}=track(useCurrentFrame()/FPS);
  // camAt receives a single pose for this frame, independent of playback order.
  const a={pos:V(x,y,z),look:V(tx,ty,tz),fov};
  return <RicksScene def={{...set,shots:[{from:0,a,target:"sampel tanah → mesin aerasi"}]}}/>;
}
