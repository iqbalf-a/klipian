import {Bevel,Tube,Lathe} from "../../src/ricks3/shapes.tsx";
import {House,PHGround} from "../../src/ricks3/stage.tsx";
import {angle,ramp,wa} from "./cast.ts";
type P=[number,number,number];
const list=(n:number)=>Array.from({length:n},(_,i)=>i);
const tau=Math.PI*2,green="#479635",gold="#ffb41c",ice="#89eaff",red="#ec2442",wood="#ac5728",iron="#244253";
function box(p:P,s:P,c:string){return <mesh position={p} receiveShadow castShadow><boxGeometry args={s}/><meshStandardMaterial color={c}/></mesh>}
function ball(p:P,s:P,c:string,o=1){return <mesh position={p} scale={s}><sphereGeometry args={[1,32,16]}/><meshStandardMaterial color={c} transparent={o<1} opacity={o} depthWrite={o===1} roughness={.32}/></mesh>}
function ring(p:P,r:number,d:number,c:string){return <mesh position={p}><torusGeometry args={[r,d,12,48]}/><meshStandardMaterial color={c}/></mesh>}
function Berry(){return <>{ball([0,0,0],[.072,.094,.071],red)}{list(12).map(i=><group key={i} rotation-y={i*2.4}>{ball([0,(i%4-1.5)*.032,.069-(i%4===0||i%4===3?.009:0)],[.005,.009,.005],"#ffe195")}</group>)}{ball([0,.084,0],[.064,.018,.054],green)}</>}
function Bloom({t,x}:{t:number;x:number}){
 const flash=t>=wa(157)&&t<wa(190),a=x>0?(flash?ramp(t,161,165)-ramp(t,181,186):t<wa(7)?.85:ramp(t,56,65)-ramp(t,117,121)):0;
 const bend=x>0&&!flash?.32*(ramp(t,65,71)-ramp(t,117,123)):0;
 const dead=x<0&&t>wa(116);
 return <group position={[x,.15,1]}>
 {list(7).map(i=><group key={i} rotation-y={i*.9}><group rotation-x={-.36}>{ball([0,.016,.135],[.091,.027,.165],i%2?green:"#24804c")}{ball([0,.04,.14],[.005,.006,.14],"#98c643")}</group></group>)}
 <group rotation-z={bend}>{box([0,.17,0],[.018,.34,.018],green)}
 <group position={[0,.34,0]} rotation-x={-.56+bend}>
 {list(5).map(i=><group key={i} rotation-z={i*tau/5}>
 {ball([0,.082,0],[.077,.096,.028],"#fffef2")}
 {list(3).map(j=><group key={j} rotation-z={(j-1)*.23}>{ball([0,.087,.026],[.003,.052,.002],"#e4dfe6")}</group>)}
 {a>0&&<>{ball([0,.09,.014],[.084*a,.101*a,.046*a],ice,.51)}{list(6).map(j=><group key={j} rotation-z={(j-2.5)*.118}>{ball([0,.155-j%2*.009,.034],[a*.019,a*.024,a*.019],j%2?ice:"#dcfcff",.79)}</group>)}</>}
 </group>)}
 {ball([0,0,.035],[.061,.061,.037],dead?"#261224":gold)}
 {list(26).map(i=><group key={i} rotation-z={i*2.4}>{ball([0,.013+i*.00195,.072-i*.00092],[.007,.009,.007],dead?"#51282b":i%2?"#ffda31":"#ff9224")}</group>)}
 {flash&&t>=wa(165)&&t<wa(181)&&list(3).map(i=>{const u=(t*1.6+i/3)%1;return <mesh key={i} position={[0,0,.08]}><torusGeometry args={[.065+u*.16,.004,6,48]}/><meshBasicMaterial color="#ff6c10" transparent opacity={1-u}/></mesh>})}
 </group></group></group>
}
function Crate({full}:{full:boolean}){return <>
 {box([0,.025,0],[.67,.05,.46],wood)}
 {[-1,1].map(d=><group key={d}>{box([d*.318,.135,0],[.034,.27,.45],"#cc7840")}{[.08,.2].map(y=><group key={y}>{box([0,y,d*.22],[.66,.09,.022],"#eea85a")}</group>)}</group>)}
 {full&&list(8).map(i=><group key={i} position={[(i%4-1.5)*.15,.24,i<4?.1:-.1]}><Berry/></group>)}</>}
export function World({t}:{t:number}){
 const fall=ramp(t,159,163);
 const night=t<wa(116)||t>=wa(201),wet=t<wa(116)?t<wa(92)||t>=wa(109):t>=wa(157)&&t<wa(183);
 return <>
 <PHGround ph="grass" color="#81af61" y={-.004}/>
 {night&&<><directionalLight position={[3,6,4]} intensity={.82} color="#b0cfff"/><pointLight position={[.2,2.1,1.55]} intensity={7} color="#ffdeb2"/><pointLight position={[-2,2,1]} intensity={4} color="#ffbf70"/><pointLight position={[4,2,1]} intensity={5} color="#ffe2a2"/></>}
 <House p={[.2,0,-6]} size={[5,3.4,3]} windows={3} wall="#bf4841" tile={.23}/>
 <House p={[4.6,0,-5]} size={[3.6,3,3]} windows={2} wall="#ffcb80" tile={.24}/>
 <House p={[-5,0,-7]} size={[5,3,3]} windows={3} wall="#39857c" tile={.25}/>
 {t>=wa(44)&&t<wa(50)&&[-1,1].map(d=><group key={d}>
 {list(4).map(j=><group key={j} position={[d*(2.1+j*.89),0,3.75]}>
 <Bevel size={[.72,.16,4.6]} pos={[0,.08,0]} color="#793820"/>
 {list(8).map(i=><group key={i} position={[0,.17,i*.55-1.91]}>
 {ball([0,.08,0],[.33,.16,.29],(i+j)%2?"#338140":"#74a939")}
 {ball([.08,.22,.08],[.08,.045,.08],"#fffbe4")}
 {ball([.08,.26,.08],[.03,.017,.03],gold)}
 </group>)}</group>)}</group>)}
 {list(20).map(i=><group key={i} position={[i*.54-5,.48,-1.93]}>{box([0,0,0],[.1,.96,.12],wood)}{box([0,.22,.03],[.55,.11,.09],"#e9a24b")}{box([0,-.1,.03],[.55,.11,.09],"#dd8943")}</group>)}
 {t<wa(201)&&<>
 {[-.71,.69].map(x=><group key={x}>{box([x,.074,1],[.97,.15,.67],"#663423")}{box([x,.078,1.34],[1,.16,.04],wood)}<Bloom t={t} x={x}/></group>)}
 {[-1,1].map(d=><group key={d}>{list(10).map(i=><group key={i} position={[d*(1.46+i*.5),0,1.1]}>{ball([0,.15,0],[.33,.18,.27],i%2?"#347e39":green)}{ball([0,.32,.02],[.075,.064,.06],"#fffbee")}{ball([0,.35,.067],[.036,.032,.032],gold)}</group>)}</group>)}
 <Tube pts={[[.69,0,.46],[.69,.63,.46],[.69,.77,.44],[.69,.8,.33]]} r={.046} color={iron}/><Bevel pos={[.69,.8,.33]} size={[.106,.106,.07]} color={gold}/>
 <group position={[.69,.8,.29]} rotation-z={angle(t)}>{ring([0,0,0],.15,.022,red)}{box([0,0,0],[.3,.032,.026],red)}{box([0,0,0],[.03,.3,.03],red)}
 {t>=wa(96)&&t<wa(112)&&<>{ring([0,0,.04],.05,.016,iron)}{box([.119,0,.04],[.16,.033,.025],"#cedae9")}</>}</group>
 <Lathe pos={[.98,0,.57]} profile={[[0,0],[.06,0],[.04,.1],[.023,.13],[.023,.59],[.04,.61],[.04,.65],[0,.65]]} color={iron}/>
 <group position={[.98,.665,.57]} rotation-y={wet?t*5:0}><Bevel size={[.22,.062,.07]} color={gold}/>{box([0,.05,0],[.07,.048,.07],red)}</group>
 {t>=wa(159)&&t<wa(165)&&<group position={[.79-.1*fall,.8-.19*fall*fall,.82+.14*fall]}>
 {ball([0,0,0],[.034,.047-.018*fall,.034],ice,.9)}
 {ball([.009,.012,.028],[.007,.01,.006],"#ffffff")}
 </group>}
 {wet&&(t<wa(159)||t>=wa(165))&&list(54).map(i=>{const u=(t*1.64+i/54)%1;return <group key={i}>{ball([.98-u*(.29+.145*Math.sin(i*7)),.69+.86*u-1.06*u*u,.57+u*(.43+.11*Math.cos(i*3))],[.012,.021,.012],ice,.84)}</group>})}
 <group position={[-2.45,0,-1.04]}>{box([0,.71,0],[2.5,.56,1.03],"#11758d")}{box([-.83,1.26,0],[.84,.61,1],"#78ceea")}{box([-.83,1.6,0],[.97,.1,1.13],gold)}
 {[-.81,.8].map(x=><group key={x}>{ball([x,.34,.53],[.33,.33,.12],"#251f38")}{ball([x,.34,.63],[.16,.16,.048],"#ced8e1")}</group>)}</group>
 {list(10).map(i=><group key={i} position={[-2.45+(i%2-.5)*.7,Math.floor(i/2)*.273,.11]}><Crate full={t>=wa(190)&&i>=8}/></group>)}
 <group position={[4,0,.3]}>{box([0,.4,0],[1.6,.8,1.06],"#1d9188")}
 {list(3).map(i=><mesh key={i} position={[0,.89+i*.18,0]}><cylinderGeometry args={[.49-.115*i,.49-.115*i,.18,36]}/><meshStandardMaterial color={i===1?"#ff96ae":"#fff3dc"}/></mesh>)}
 {list(6).map(i=><group key={i} rotation-y={i*1.047}><group position={[0,1.4,.16]}><Berry/></group></group>)}</group>
 </>}
 {t>=wa(201)&&<group position={[0,0,-.28]}>
 {box([.23,-.037,0],[2.76,.09,1.26],"#ae704a")}
 {[-.25,.71].map(x=><group key={x}>{box([x,.99,0],[.092,1.98,.15],"#582d21")}</group>)}
 {[-1,1].map(d=><group key={d} position={[.23+d*1.6,0,-.06]}>
 {box([0,1,0],[2.25,2,.1],"#bd5743")}
 {box([0,1.27,.06],[.84,.83,.08],"#402832")}
 {[-1,1].map(k=><group key={k}>{box([k*.192,1.27,.11],[.35,.74,.028],"#ffce86")}</group>)}
 </group>)}
 {box([.23,1.95,0],[1.12,.15,.21],"#733622")}
 {box([.23,2.13,.1],[5.7,.18,1.85],"#8b291d")}
 <pointLight position={[.03,1.88,.44]} intensity={1.8} color="#ffcd84"/>
 </group>}
 {t>=wa(201)&&<group position={[-.2,0,-.28]} rotation-y={1.53*ramp(t,206,208)}><group position={[.43,0,0]}>{box([0,.94,0],[.86,1.88,.09],wood)}{box([0,1.28,.051],[.67,.86,.04],"#ffb358")}{ball([-.32,.86,.09],[.06,.06,.06],gold)}</group></group>}
 </>
}
