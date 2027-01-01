import * as G from "three";
import {Made,rbox,type MadeParts} from "../../src/ricks3/made.tsx";
import {Bevel,Blob} from "../../src/ricks3/shapes.tsx";
import {PHGround} from "../../src/ricks3/stage.tsx";
import {Dust,LightPool,Sway} from "../../src/ricks3/alive.tsx";
import {P,D,MOVERS,inside} from "./cast.ts";
import {Action,timber} from "./props.tsx";
import {Grain} from "./cutaway.tsx";

const range=(n:number)=>Array.from({length:n},(_,i)=>i),both=[-1,1];
const cube=(w:number,h:number,d:number,x:number,y:number,z:number)=>new G.BoxGeometry(w,h,d).translate(x,y,z);
const leaf=(x:number,y:number,z:number,w:number,h:number,d:number)=>new G.IcosahedronGeometry(1,1).scale(w,h,d).translate(x,y,z);
const orange=(x:number,y:number,z:number,r:number)=>new G.SphereGeometry(r,10,7).translate(x,y,z);
const fruit={color:"#ff8008",rough:.41};
const trestle=()=>({
 plank:range(4).map(i=>rbox(1.06,.078,.138,.005).translate(0,.516,-.15+.14*i)),
 apron:both.flatMap(i=>[rbox(.977,.115,.039,.006).translate(0,.423,.06+.233*i),rbox(.07,.063,.5,.004).translate(i*.436,.143,.06)]),
 legs:both.flatMap(k=>both.map(i=>rbox(.082,.49,.081,.004).translate(i*.436,.245,.06+k*.16))),
 iron:both.flatMap(k=>both.map(i=>new G.CylinderGeometry(.012,.013,.008,16).rotateX(Math.PI/2).translate(i*.437,.42,.06+k*.254)))
});
function yard():MadeParts{
 const post=[],canvas:G.BufferGeometry[]=[],stripe:G.BufferGeometry[]=[],rail=[],wall=[],beam=[],tile=[],trim=[];
 for(const k of both){
 post.push(cube(.18,3.9,.18,3*k,1.95,-1.6),cube(.21,3.8,.21,3*k,1.9,-4.3));
 beam.push(new G.BoxGeometry(1.45,.139,.131).rotateZ(k*.82).translate(2.55*k,3.07,-1.6));
 rail.push(cube(.28,.38,.28,3*k,.19,-1.6),cube(.22,.22,.22,3*k,2.6,-1.6));
 }
 beam.push(cube(7.65,.27,.22,0,3.59,-1.6),cube(7.64,.22,.21,0,3.52,-4.3));
 for(let i=0;i<19;i++){
 const x=(i-9)*.4;
 (i%2?stripe:canvas).push(new G.BoxGeometry(.398,.07,3.58).rotateX(.121).translate(x,3.88,-2.91),cube(.396,.22,.06,x,3.56,-1.16),new G.CylinderGeometry(.198,.198,.065,18).rotateX(Math.PI/2).translate(x,3.463,-1.16));
 }
 for(let i=-9;i<=9;i++){
 wall.push(cube(.61,.81,.08,.616*i,.41,-4.25));
 tile.push(cube(1.9,.025,3.82,1.916*i,-.014,-.88));
 trim.push(cube(.79,.004,.058,i,0,.97));
 }
 rail.push(cube(11.8,.074,.18,0,.83,-4.25),cube(8.1,.15,.71,-.6,.604,-3.14));
 post.push(...range(8).map(i=>cube(.093,.56,.56,i*1.11-4.48,.28,-3.15)));
 const rollers=range(54).map(i=>new G.CylinderGeometry(.069,.069,.675,10).rotateX(Math.PI/2).translate(i*.15-4.57,.678,-3.14));
 return {post,canvas,stripe,rail,wall,beam,rollers,tile,trim};
}
function orchard():MadeParts{
 const trunk=[],shade=[],lime=[],mandarins=[],hills=[];
 for(let i=-9;i<=9;i++){
 const x=i*2.17,z=-6.2+Math.sin(4*i)*.72,y=1.88+.45*Math.sin(32*i);
 hills.push(leaf(i*4,-.62,-14,6,4.6+1.9*Math.cos(i*2),4));
 trunk.push(new G.CylinderGeometry(.1,.2,y,8).translate(x,y/2,z));
 shade.push(leaf(x,y,z,1.27,1.03,1.22),leaf(x-.65,y-.26,z+.422,.81,.72,.75));
 lime.push(leaf(x+.53,y+.53,z+.51,.94,.8,.81),leaf(x-.4,y+.9,z,.93,.64,.88));
 for(let j=0;j<12;j++){
 const theta=j*2.4;
 mandarins.push(orange(x+.93*Math.sin(theta),y+.58*Math.cos(theta)+.17*Math.sin(i+j),z+1.1-.22*Math.sin(theta)**2,.103+.04*Math.cos(j)));
 }
 }
 return {trunk,shade,lime,mandarins,hills};
}
const bin=()=>({
 rim:[cube(.753,.055,.505,0,.024,0),...both.flatMap(i=>[cube(.764,.221,.029,0,.121,.235*i),cube(.029,.22,.45,.364*i,.12,0)])],
 trim:both.map(i=>cube(.79,.041,.046,0,.225,.235*i)),
 oranges:range(24).map(i=>orange((i%6-2.5)*.117,.227+.056*Math.cos(2*i),(Math.floor(i/6)-1.5)*.115,.073))
});
const truck=()=>({
 chassis:[rbox(4.38,.28,1.74,.06).translate(0,.62,0),rbox(1.44,1.66,1.62,.14).translate(1.35,1.45,0),rbox(1.09,.81,1.68,.17).translate(1.78,1.06,0)],
 glass:[rbox(1.21,.667,1.656,.11).translate(1.35,1.83,0)],
 panels:[...range(3).map(i=>cube(2.75,.198,1.71,-.829,.882+i*.228,0)),cube(.08,.74,1.77,-2.17,1.09,0)],
 fixtures:[...range(4).map(i=>cube(.085,.828,1.75,-2.134+i*.838,1.11,0)),cube(4.67,.13,1.83,.032,.53,0)],
 rubber:both.flatMap(k=>both.map(j=>new G.TorusGeometry(.319,.133,11,32).translate(k*1.415,.46,j*.81))),
 hubs:both.flatMap(k=>both.map(j=>new G.CylinderGeometry(.217,.217,.159,24).rotateX(Math.PI/2).translate(k*1.415,.46,j*.83))),
 tail:both.map(j=>cube(.12,.28,.21,-2.176,.79,j*.77))
});
export function World({t}:{t:number}){
 if(inside(t))return <Grain t={t}/>;
 return <>
 <PHGround ph="grass" tile={3.5} y={-.033} color="#a5c454"/>
 <Made id="packing-yard" parts={yard} blob={false} mat={{post:timber("#80482c"),beam:timber("#ad5e33"),rail:{color:"#215361"},wall:timber("#288b80"),canvas:{color:"#fb6533"},stripe:{color:"#fff1b8"},rollers:{color:"#758e98",metal:.42},tile:{color:"#cd9968",ph:"concrete",rep:[9,1]},trim:{color:"#ffe7a4"}}}/>
 <Made id="citrus-grove" parts={orchard} blob={false} mat={{trunk:timber("#a15936"),shade:{color:"#207349"},lime:{color:"#69b33f"},mandarins:fruit,hills:{color:"#4ca095"}}}/>
 <Made id="harvest-truck" pos={[5.5,0,-1.72]} parts={truck} mat={{chassis:{color:"#008ba8"},panels:timber("#ffc751"),glass:{color:"#1b445b"},fixtures:{color:"#3c4560"},rubber:{color:"#231e33"},hubs:{color:"#94a3ad",metal:.38},tail:{color:"#ec3025"}}}/>
 {MOVERS.map(m=><Made key={m.id} id="orange-harvest" parts={bin} pos={[m.at(t)[0],.747,-3.14]} mat={{rim:{color:"#057c7a"},trim:{color:"#f4c35a"},oranges:fruit}}/>)}
 {[P,D].map(x=><Made key={x} id="joiner-trestle" parts={trestle} pos={[x,0,0]} mat={{plank:timber("#e69c55"),apron:timber("#995130"),legs:timber("#754231"),iron:{color:"#665967",metal:.46}}}/>)}
 {both.map(i=><Sway key={i} p={[i*2.48,3.56,-1.64]} t={t} phase={i} amp={3.2}>
 <Bevel size={[.017,.53,.017]} r={.006} color="#4b3731" pos={[0,-.25,0]}/>
 <Blob pos={[0,-.565,0]} size={[.39,.362,.36]} color="#ff8717" lumpy={.016}/>
 <Blob pos={[.089,-.383,0]} size={[.225,.079,.151]} color="#368431" lumpy={.04} rot={[0,0,.24]}/>
 </Sway>)}
 <LightPool p={[-.41,.002,.21]} r={1.74} color="#ffc670" strength={.21} stretch={1.6}/>
 <Dust t={t} box={[[-3,.22,-2.25],[3,2.82,-.83]]} n={39} size={.013}/>
 <Action t={t}/>
 </>;
}