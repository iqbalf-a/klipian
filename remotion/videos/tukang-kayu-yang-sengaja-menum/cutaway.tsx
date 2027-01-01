import {Bevel,Lathe,Tube} from "../../src/ricks3/shapes.tsx";
import {a,sm} from "./cast.ts";

const fibers=Array.from({length:15},(_,i)=>i);
const tones=["#f7b95d","#ca7a3d","#ffcd7e","#db9149"];
// A slice through a board. Track the two sides of each fibre separately so
// that a cut can leave its middle underneath the flattened point.
export function Grain({t}:{t:number}){
 const flat=t>=a(181)-.07;
 const tip=flat?.59- .91*sm(t,a(183),a(190)+.45):.64-1.035*sm(t,a(166),a(173)+.5);
 const split=flat?0:sm(t,a(178),a(180)+.4);
 return <>
 <Bevel pos={[0,0,-1]} size={[12,9,.12]} ph="concrete" color="#237078"/>
 <Lathe pos={[0,tip,0]} profile={[[0,0],[flat?.108:.001,0],[.144,flat?.088:.49],[.144,1.33],[.16,1.36],[.282,1.37],[.287,1.428],[.26,1.44],[0,1.44]]} color="#a4b8cb" rough={.29} metal={.62} seg={64}/>
 {fibers.map(i=>{
 const y=.252-i*.077,depth=y-tip,hit=flat?sm(depth,-.035,.025):Math.max(0,Math.min(1,(depth+.04)/.51));
 const half=flat?.146:.156;
 const gap=half*hit+split*(.043+.08*i/14);
 return <group key={i}>
 {[-1,1].map(side=>{
 const start=side*gap;
 const end=side*(1.29+gap),offset=side*split*.082;
 const dip=flat?.012*hit:.046*Math.sin(Math.PI*hit);
 return <group key={side}>
 <Bevel size={[1.29,.076,.397]} r={.006} pos={[(start+end)/2,y,-.16]} color={tones[i%4]} ph="wood"/>
 <Tube pts={[[start,y-dip,.143],[start+side*.15,y-dip*.54,.154],[side*.59+offset,y+.009*Math.sin(4*i),.165],[end,y,.154]]} r={.036} color={tones[(i+1)%4]} seg={64}/>
 </group>})}
 {flat&&depth>0&&depth<.29&&<Bevel pos={[0,tip-.037-depth*.25,.179]} size={[.21,.016,.076]} r={.005} ph="wood" color={tones[i%4]}/>}
 </group>})}
 </>;
}