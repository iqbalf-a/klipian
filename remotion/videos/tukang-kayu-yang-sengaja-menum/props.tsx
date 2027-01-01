import * as G from "three";
import {Made,lathe,rbox,tube,type MadeMat} from "../../src/ricks3/made.tsx";
import {Bevel,Blob,Lathe,Tube,Extrude} from "../../src/ricks3/shapes.tsx";
import type {Pt} from "../../src/ricks3/act.ts";
import {a,blow,box,brush,H,lift,hits,P,parcel,paper,peel,plank,sm,sticker,strikes,T,thumb,Z} from "./cast.ts";

export const timber=(color:string):MadeMat=>({color,ph:"wood",rep:[1.8,1]});
const steel:MadeMat={color:"#8795a6",fin:"brushed",rough:.31,metal:.6};
const ink={color:"#242339"};
const silver={color:"#c0d0db",metal:.58,rough:.33};
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
const both=[-1,1];
const pi=Math.PI;
const mallet=()=>({
 steel:[rbox(.092,.107,.089,.012).translate(-.292,.011,0),lathe([[0,-.099],[.044,-.099],[.048,-.095],[.048,-.079],[.034,-.066],[.031,-.054],[.04,-.03]],40).translate(-.292,0,0),
 ...both.map(i=>tube([[-.297,.039,i*.017],[-.283,.078,i*.019],[-.221,.108,i*.022],[-.17,.11,i*.027]],.018).scale(1,1,1))],
 rim:[lathe([[.048,-.094],[.049,-.092],[.049,-.081],[.047,-.079]],40).translate(-.292,0,0),new G.CylinderGeometry(.015,.015,.094,28).rotateX(pi/2).translate(-.29,.009,0)],
 shaft:[lathe([[.022,-.248],[.025,-.17],[.023,-.079],[.019,.02],[.023,.107]],32).rotateZ(-pi/2)],
 grip:[lathe([[.023,-.102],[.029,-.09],[.027,.072],[.035,.1],[.031,.114],[0,.114]],32).rotateZ(-pi/2)],
 band:seq(5).map(i=>new G.CylinderGeometry(.03,.03,.01,24).rotateZ(pi/2).translate(i*.035-.084,0,0))
});
function Hammer({t}:{t:number}){
 const b=blow(t);
 return <><Made id="orchard-claw" parts={mallet} pos={b.grip} rot={[0,0,-b.angle]} mat={{steel,rim:silver,shaft:timber("#fdb549"),grip:ink,band:{color:"#ff6d23"}}} stands={false}/>
 {t<a(32)&&<group position={b.grip} rotation={[0,0,-b.angle]}>
 {both.map(k=><Blob key={k} size={[.058,.08,.078]} pos={[k*.045,0,0]} color="#100f18" lumpy={0}/>)}
 </group>}</>;
}
// The point is the origin of the nail. Its crown always meets the striking face.
function Nail({p,angle=0,flat=0}:{p:Pt;angle?:number;flat?:number}){
 return <group position={p} rotation={[0,0,angle]}>
  <Lathe profile={[[0,0],[.007*flat+.00015,0],[.0084,.024-.017*flat],[.0084,.121],[.009,.124],[.018,.125],[.0185,.13],[.017,.132],[0,.132]]} {...silver}/>
  {[.106,.111,.116].map(y=><Lathe key={y} profile={[[.0084,y],[.0089,y+.0007],[.0084,y+.0013]]} color="#4b5567" metal={.4} seg={48}/>)}
 </group>;
}
function Anvil({t}:{t:number}){
 const flip=sm(t,a(29)-.22,a(30)-.22);
 const next=t>a(27)-.6;
 return <>
 <Bevel pos={[P,.6025,Z]} size={[.8,.095,.22]} r={.009} color="#4a5974" rough={.31} metal={.48}/>
 <Bevel pos={[P,.573,Z]} size={[.833,.029,.251]} r={.006} color="#253144" metal={.47}/>
 {seq(8).map(i=>{
 const u=i===0&&next?flip:1;
 return <group key={i} position={[P-.225+.073*i,.716+Math.sin(u*pi)*.061,Z]} rotation={[0,0,pi*u]}>
 <Nail p={[0,-.066,0]} flat={i===0?sm(t,strikes[next?2:0]-.03,strikes[next?2:0]+.01):0}/></group>})}
 </>;
}
const crateGeo=()=>({
 honey:[...both.flatMap(k=>[0,1,2].map(i=>rbox(.835,.092,.034,.003).translate(0,.058+.104*i,k*.175))),rbox(.84,.048,.248,.0028).translate(0,.336,.07),rbox(.84,.048,.136,.0028).translate(0,.336,-.126)],
 end:both.flatMap(k=>[...both.map(h=>rbox(.067,.312,.067,.004).translate(.382*k,.156,h*.125)),...seq(3).map(i=>rbox(.034,.097,.3,.003).translate(.4*k,.054+i*.105,0))]),
 trim:both.map(k=>rbox(.041,.308,.023,.003).translate(k*.378,.157,.197)),
 bolts:both.flatMap(k=>[.05,.156,.268].map(y=>new G.CylinderGeometry(.009,.01,.006,16).rotateX(pi/2).translate(k*.378,y,.211))),
 cleat:both.map(k=>rbox(.205,.022,.04,.005).translate(0,.268,k*.2)),
});
function Split({t}:{t:number}){
 const f=sm(t,a(55),a(58)),g=sm(t,a(134)-.09,a(138)+.15);
 const path=[[0,0],[.011,.006],[.026,.003],[.033,.008],[.049,.006],[.056,.011],[.064,.008],[.075,.013],[.086,.011]];
 const len=.048*f+.038*g;
 return <group position={[-.335,.361,Z-.045]}>
 {path.slice(1).map(([x,z],i)=>{
 const [px,pz]=path[i],u=Math.min(1,(len-px)/(x-px));
 if(u<=0)return null;
 const dx=(x-px)*u,dz=(z-pz)*u;
 return <Bevel key={i} size={[Math.hypot(dx,dz)+.0008,.0017,.00155+g*.005*(1-i/12)]} pos={[-px-dx/2,0,pz+dz/2]} color="#2f120d" r={.0001} rot={[0,Math.atan2(dz,dx),0]}/>})}
 {g>.47&&<Tube pts={[[-.048,0,.006],[-.057,0,0],[-.053-.019*g,0,-.014*g]]} r={.0014} color="#4d2717"/>}
 {g>.96&&<Tube pts={[[-.085,0,.011],[-.085,-.018,.015],[-.085,-.048,.006]]} r={.0023} color="#321420"/>}
 </group>;
}
// Narrow steel jaws support the point while it is being positioned.
// The tool leaves the swing area before the first stroke.
function Jaws({p,angle,release}:{p:Pt;angle:number;release:number}){
 if(release>=1)return null;
 return <group position={p} rotation={[0,0,angle]}>
 <group position={[.36*release,.076+.095*release,-.17*release]}>
 {both.map(k=><group key={k}>
 <Tube r={.011} color="#525c71" pts={[[-.012,0,k*(.018+.022*release)],[.054,0,k*(.021+.022*release)],[.09,0,0],[.17,0,-k*.022]]}/>
 <Tube r={.0165} color="#f05121" pts={[[.135,0,-k*.014],[.214,0,-k*.034],[.31,.011,-k*.04]]}/>
 </group>)}
 <Lathe pos={[.09,0,0]} profile={[[0,-.017],[.019,-.017],[.019,.017],[0,.017]]} {...silver}/>
 </group></group>;
}
function Case({t,left=false}:{t:number;left?:boolean}){
 const wait=left?a(78):a(48),before=left?a(81):a(54);
 const offset=left?-.225:-.335;
 const y=t<before-.5?.132:t>before+1?.005:blow(t).top-.915;
 const u=left?1:sm(t,a(50),a(52)-.15);
 return <group position={left?[P,H,.045]:box(t)}>
 <Made id="orange-slat-case" parts={crateGeo} mat={{honey:timber("#ffcd85"),end:timber("#c58242"),trim:{color:left?"#006f71":"#d5472d"},bolts:steel,cleat:timber("#ae5c2d")}}/>
 {t>wait&&<Nail p={[offset,.36+y-.132+.062*(1-u),Z-.045]} flat={left?1:0} angle={-.46*(1-u)}/>}
 {!left&&t>wait&&t<a(52)+.29&&<Jaws p={[offset,.36+y-.132+.062*(1-u),Z-.045]} angle={-.46*(1-u)} release={sm(t,a(52)-.13,a(52)+.28)}/>}
 {[-1,1].flatMap(k=>[-1,1].map(j=>k===-1&&j===1?null:<Lathe key={k+":"+j} pos={[k*.37,.36,j*.128]} profile={[[.013,0],[.012,.004],[0,.004]]} {...silver}/>))}
 {!left&&lift(t)>.01&&<group position={[-.419,.102,.154]} scale={lift(t)}>
 <Tube pts={[[.037,0,.051],[-.034,0,.024],[-.091,-.093,-.11],[-.16,-.052,-.289]]} r={.015} color="#0d0c14"/>
 <Blob size={[.065,.056,.039]} color="#100e16" lumpy={0} pos={[.037,0,.052]}/>
 </group>}
 {!left&&t>=a(55)&&<Split t={t}/>}
 </group>;
}

// The printed side of the label faces into the thumb after it catches.
function Orange({fold=0}:{fold?:number}){
 return <>
 <Extrude outline={[[-.06,-.025],[-.029,-.056],[.06,-.056],[.06,.056],[-.06,.056]]} depth={.002} bevel={.0004} color="#fff8d8"/>
 <Blob lumpy={0} size={[.084,.079,.0034]} pos={[0,-.008,.002]} color="#fa6607"/>
 <Blob lumpy={0} size={[.032,.014,.002]} pos={[.016,.034,.003]} rot={[0,0,.45]} color="#138448"/>
 <Blob lumpy={0} size={[.013,.007,.002]} pos={[-.02,.009,.004]} rot={[0,0,.64]} color="#ffd87a"/>
 <group position={[-.0445,-.0405,.0003]} rotation={[0,0,-pi/4]}>
 <Extrude outline={[[-.02192,0],[0,-.02192],[.02192,0]]} rot={[-fold*1.97,0,0]} depth={.002} bevel={.0004} color={fold>.15?"#eec480":"#fff8d8"}/>
 </group>
 </>;
}
function Glove({t,rub=false}:{t:number;rub?:boolean}){
 const f=rub?0:sm(t,peel,a(103)),turn=rub?0:sm(t,a(119)-.18,a(121));
 const pos=rub?brush(t):thumb(t);
 const c="#fff8e9";
 return <group position={pos} rotation={[0,(1-turn)*pi*f,0]}>
 <group rotation={[pi/2*(1-f),0,0]}>
 <Blob size={[.102,.189,.097]} color={c} lumpy={0} pos={[0,-.04,0]}/>
 <Blob size={[.073,.08,.011]} color="#ebd9c8" lumpy={0} pos={[0,.002,-.044]}/>
 <Blob size={[.193,.153,.117]} color={c} lumpy={0} pos={[.04,-.15,0]}/>
 {seq(4).map(i=><Blob key={i} size={[.115-i*.008,.043,.08]} pos={[.09,-.094-i*.034,.033]} lumpy={0} color={c}/>)}
 <Bevel size={[.13,.051,.108]} pos={[.02,-.225,0]} r={.019} color={rub?"#ac2924":"#44318a"}/>
 {!rub&&t>=peel&&<group position={[0,-.016,.051]} scale={.89}><Orange fold={.22}/></group>}
 </group></group>;
}
const parcelGeo=()=>({
 tray:[rbox(.355,.02,.248,.005),...both.flatMap(i=>[rbox(.35,.108,.012,.004).translate(0,.055,i*.12),rbox(.012,.108,.23,.004).translate(i*.171,.055,0)])],
 tape:[rbox(.32,.032,.005,.002).translate(0,.056,.127)],
 nails:seq(44).map(i=>lathe([[0,0],[.008,.02],[.008,.12],[.019,.122],[.019,.129],[0,.129]],48).translate(0,-.065,0).rotateZ(1.22+.31*Math.sin(i)).rotateY(i*1.37).translate(Math.sin(i*47)*.093,.027+i*.0023,.046*Math.cos(i*5.3)))
});
export function Action({t}:{t:number}){
 const early=t<a(47)-.48,off=t>=T.second&&t<T.out;
 const [x,y,z]=plank(t);
 return <>
 {early?<Anvil t={t}/>:t<T.reset&&<Case t={t} left/>}
 {t>=a(27)&&t<T.reset&&<Case t={t}/>}
 {hits(t)&&<Hammer t={t}/>}
 {t>=a(62)-.11&&t<a(66)-.18&&<Glove t={t} rub/>}
 {t>a(69)&&t<peel&&<group position={sticker(t)} rotation={[-pi/2,0,0]}><Orange fold={sm(t,a(76),a(77)+.21)}/>
 {t<a(73)+.25&&<Tube pts={[[.047,.023,.009+.25*sm(t,a(73),a(73)+.25)],[.147,.168,.051],[.3,.46,.077]]} r={.016} color="#100e16"/>}</group>}
 {t>=a(95)-.17&&t<a(127)-.24&&<Glove t={t}/>}
 {off&&t>=a(144)-.35&&<group position={[x,y,z]}>
 <Bevel size={[.84,.09,.364]} r={.003} ph="wood" color="#ffca88"/>
 <Nail p={[-.335,blow(t).top-.132-.6+.045*(1-sm(t,a(152),a(154)-.24)),Z+.02]} flat={1}/>
 <Jaws p={[-.335,.045+.045*(1-sm(t,a(152),a(154)-.24)),Z+.02]} angle={0} release={sm(t,a(154)-.24,a(154)+.07)}/>
 </group>}
 {t>=a(201)&&t<T.reset&&<group position={paper(t)} rotation={[-.3,-.17,.21]}>
 <Bevel size={[.259,.328,.005]} r={.002} color="#fffade"/>
 {seq(5).map(i=><Bevel key={i} size={[i===0?.132:.205,.009,.003]} r={.001} pos={[0,.119-i*.034,.004]} color="#554d49"/>)}
 <group position={[.04,-.087,.005]} scale={.89}><Orange/></group></group>}
 {t>=T.reset&&<Made id="parcel-of-nails" parts={parcelGeo} mat={{nails:silver,tray:{color:"#e44725"},tape:{color:"#ffce3f"}}} pos={parcel(t)} stands={false}/>}
 </>;
}