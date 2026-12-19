import {drawPerson,FACES,type Person,type Pose} from '../../src/ricks3/draw.ts';
const base={skin:"#ffffff",face:"ricks",hairColor:"#231828",pants:"#25395a",shoe:"#382637"} as const;
const cast:Person[]=[
 {...base,role:"tukang",build:"slim",hair:"acak",hat:"bandana",hatColor:"#e44029",shirt:"#ffb627",shirt2:"#196568",garment:"vest",head:"kotak",eyeGap:1.11,mark:"codet"},
 {...base,role:"tukang",build:"round",hair:"keriting",hat:"hardhat",hatColor:"#ffba16",shirt:"#268dd2",shirt2:"#133e78",garment:"tee",head:"lebar",eyeSize:.91,lids:.21,mark:"bintik"},
 {...base,role:"warga",build:"normal",hair:"jambul",shirt:"#873b74",shirt2:"#edaf35",garment:"jacket",head:"lonjong",mustache:true,eyeSize:1.12,eyeGap:.86}
];
export function actor(c:CanvasRenderingContext2D,t:number,i:number,x:number,y:number,w:number,mood:string,dx:number,dy:number,side=1){
 const p=cast[i],f=FACES[mood],say=i===1&&(t>6.67&&t<9||t>28&&t<29.1||t>58.3&&t<60.23)||i===2&&t>54.7&&t<55.74;
 const blink=(t+i*.81)%3.7<.094&&t>.1;
 const a:Pose['lArm']=[side*.25,.38,dx,dy],b:Pose['lArm']=[.33,.41,-.04,.59];
 const pose:Pose={legs:"wide",lArm:side<0?a:b,rArm:side>0?a:b,turn:side*.42};
 drawPerson(c,x,y,w,p,{...f,turn:side*.42,tilt:(say?6*Math.sin(13*t):mood==='skeptical'?-7:3)*side,look:{x:.62*side,y:dy*.47},...(blink?{eyeL:'line',eyeR:'line'} as const:{}),mouth:say?{shape:Math.sin(28*t)>.1?'talk':'E',x:0}:f.mouth},pose,{x:-.58,y:-.82});
 return [x+w*side*((i===0?.2:i===1?.264:.224)+dx),y+w*(.56+dy)]
}
