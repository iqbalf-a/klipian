import {actor} from './cast.ts';
import {captionAt,captionGroups} from '../../src/ricks3/captionLogic.ts';
import words from './words.json';
const caps=captionGroups(words),{sin,cos,PI}=Math,ink='#1b1926',gold='#ffcf39';
export function paint(c:CanvasRenderingContext2D,time:number){
 const t=time>=60.83?0:time,u=(a:number,d:number)=>.5-.5*cos(PI*Math.min(1,Math.max(0,(t-a)/d)));
 c.save();c.scale(c.canvas.width/540,c.canvas.height/960);c.lineJoin=c.lineCap='round';
 function rect(x:number,y:number,w:number,h:number,col:string,r=0){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function dot(x:number,y:number,r:number,col:string,h=r){c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.fill()}
 function line(a:number[],col:string,w:number){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 function label(s:string,x:number,y:number,z:number,col='white',stroke=0){
 c.font='900 '+z+'px Outfit, DejaVu Sans, sans-serif';c.textAlign='center';c.textBaseline='middle';if(stroke){c.strokeStyle='#100e19';c.lineWidth=stroke;c.strokeText(s,x,y,494)}c.fillStyle=col;c.fillText(s,x,y,494)}
 function plaque(s:string,y:number,z=32,col=gold){let w=Math.min(503,z*.72*s.length+40);rect(270-w/2,y-z*.78,w,z*1.62,ink,11);label(s,270,y+1,z,col)}
 function board(x:number,y:number,w:number,h:number,fire=0,fiss=0){
 c.save();c.translate(x,y);rect(-3,-3,w+6,h+21,ink,6);rect(0,5,w,h+10,'#9d502b',4);rect(0,0,w,h,'#f4b765',3);
 c.beginPath();c.rect(0,0,w,h);c.clip();
 for(let j=0;j<h/6;j++){let a=[];for(let k=0;k<=24;k++){let b=k*w/24;a.push(b,j*6+sin(k*.48+j*.32)*3+cos(j)*3)}line(a,j%3?'#db8f49':'#ffda8a',1.7)}
 for(let k=1;k<4;k++){let a=(k*.28-.09)*w,b=(.5+.22*sin(4*k))*h;dot(a,b,21,'#cc7838',7);dot(a,b,15,'#f9bb66',5);dot(a,b,9,'#b66631',3)}
 if(fire>0){c.beginPath();c.rect(0,0,w*fire,h);c.clip();rect(0,0,w,h,'#151321');
 for(let j=-1;j<h/31+1;j++)for(let k=-1;k<w/47+1;k++){
 let a=k*47+(j%2)*23,b=j*31+3*sin(k*7+j),g=1+4*Math.min(1,Math.max(0,(fiss-a/w)*6));
 c.beginPath();c.moveTo(a+g,b+g);c.lineTo(a+44,b+g);c.lineTo(a+45-g,b+20);c.quadraticCurveTo(a+29,b+44-g,a+21,b+38-g);c.lineTo(a+g,b+24);c.closePath();c.fillStyle=['#34333d','#46444c','#2d2d39','#393843'][Math.abs(3*k+j)%4];c.fill();line([a+g+2,b+g+2,a+33,b+g+2],'#6a6263',2);
 if(a/w<fiss)line([a+13,b+3,a+18,b+11,a+16,b+15],ink,2)
 }}
 c.restore()}
 function flame(x:number,y:number,w:number,h:number){
 for(let j=0;j<23;j++){let a=x+w*((j*7%23)/23),b=y-((t*135+j*77)%(h*1.38));dot(a+sin(j+t*7)*8,b,2+j%3,j%2?gold:'#ff6727')}
 for(let j=0;j<11;j++){let a=x+j*w/10,b=h*(.54+.23*sin(10*t+j*8)+.23*sin(j*.32));for(let k=0;k<3;k++){c.beginPath();let r=w*(.11-k*.023),d=b*(1-k*.27);c.moveTo(a-r,y);c.bezierCurveTo(a-r*1.6,y-d*.4,a+r,y-d*.4,a+sin(t*9+j)*24,y-d);c.quadraticCurveTo(a+r*1.6,y-d*.3,a+r,y);c.fillStyle=['#fc4420','#ff9718','#ffe852'][k];c.fill()}}
 }
 function yard(){
 let grad=c.createLinearGradient(0,0,0,540);grad.addColorStop(0,'#50bfed');grad.addColorStop(1,'#fff4c6');c.fillStyle=grad;c.fillRect(-500,-500,1600,1900);
 for(let j=0;j<9;j++){let a=j*174-430+18*sin(t*.32);dot(a,95+j%3*40,80,'#fff9ed',23);dot(a+12,82+j%3*40,39,'#fff9ed',34)}
 rect(-400,440,1500,1150,'#eaba80');
 for(let j=-4;j<9;j++){let x=j*120;rect(x,250+sin(j)*48,118,254,'#98bbbd');for(let k=0;k<3;k++)rect(x+14+34*k,315,21,98,'#618899')}
 for(let j=-3;j<7;j++){let x=j*138;rect(x,336,25,234,'#855038');for(let k=0;k<6;k++){dot(x+sin(k*4)*51,360+cos(k*4)*46,59,'#32815a');dot(x+sin(k*4)*51-7,344+cos(k*4)*46,51,'#7ebf50')}}
 rect(94,204,352,340,'#ce7d51');rect(103,211,334,314,'#ffdf98');rect(79,192,382,32,'#844031',5);rect(88,183,364,22,'#cf4932',6);
 rect(180,122,180,73,'#174051',12);label('HOTEL',270,160,35,gold);
 for(let j=0;j<4;j++)for(let k=0;k<2;k++){let a=120+j*81,b=244+k*99;rect(a,b,55,76,'#fff6dc',9);rect(a+4,b+5,47,65,'#31586a',7);rect(a+8,b+9,38,25,'#69b8c5',5);rect(a-5,b+65,65,11,'#ba6a42')}
 for(let j=-18;j<41;j++){let a=j*27;rect(a,456,25,114,'#93513b',8);rect(a,456,22,108,'#c57746',8);dot(a+11,473,2,ink)}
 for(let j=0;j<50;j++)dot(j*131%850-150,586+(j*71)%372,4+j%12,'#d79f69',3);
 }
 function bench(){rect(-200,568,940,92,'#613329');rect(-200,557,940,65,'#d38a4e');rect(-200,612,940,9,'#ffc271');for(let i=-2;i<8;i++){let x=i*86;rect(x,652,82,400,'#ad603e');rect(x+4,654,6,400,'#c87947');dot(x+42,694,6,'#5c3730')}}
 function shine(x:number,y:number){for(let j=0;j<6;j++){let a=j*PI/3+t*.6,r=54+12*sin(t*10+j);line([x+cos(a)*r,y+sin(a)*r,x+cos(a)*(r+19),y+sin(a)*(r+19)],gold,7)}}
 function zoom(z:number,x=270,y=480){c.translate(270,480);c.scale(z,z);c.translate(-x,-y)}
 c.save();
 if(t<2.974||t>=21.5&&t<23.48){
 zoom(1+.065*sin(t*1.1),270,435);yard();let [x,y]=actor(c,t,0,186,363,183,'skeptical',.5+.14*sin(t*4),.03);
 bench();let q=t<3?.41+.46*u(0,2.8):.18+.82*u(21.5,1.9);
 board(44,520,452,90,q,q*.55);rect(x-22,y-31,44,77,'#245a72',10);rect(x-15,y-42,30,15,ink,3);line([x,y-40,x+43,y-40,x+67,y-8],ink,14);line([x+66,y-7,x+77,y+14],'#57e5ff',11);dot(x-12,y,12,ink);flame(88,530,290,130+25*sin(t*6));
 }else if(t<5.887||t>=52&&t<54.5){
 zoom(t<6?.91+.12*u(3,3):.97+.08*u(52,2.5),270,430);yard();
 actor(c,t,2,270,326,113,'deadpan',.28+.32*u(52.6,.6),.28,-1);
 actor(c,t,0,102,405,139,t<6?'skeptical':'grin',.36,.27);
 actor(c,t,1,434,407,144,t<6?'grin':'shocked',.39,.21,-1);
 bench();board(17,501,228,85,t<6?0:1,1);board(285,501,231,85);if(t>52)shine(122,521);
 }else if(t<9.7||t>=26.2&&t<29.48||t>=58.3){
 let end=t>=58.3;zoom(1+.11*u(end?58.3:t<10?6:26.2,2),270,418);yard();
 let [x,y]=actor(c,t,1,306,367+(!end&&t<6.8?8*sin(24*t):0),226,end?'shocked':t<6.7||t>26&&t<28?'grin':'skeptical',.45+.1*sin(8*t),-.05+.18*sin(t*6),-1);
 bench();if(end)board(24,510,390,80);else{line([x,y,x-37,y-14],ink,13);if(t<9.7&&t>7.8){c.save();c.translate(x-99,y-457);line([82,510,149,304],'#603325',9);for(let j=0;j<4;j++){rect(94+j*10,410-j*31,47,31,'#813b24',9);rect(98+j*10,410-j*31,36,19,'#c5682c',7)}c.restore()}}
 }else if(t<11||t>=54.5&&t<56.23){
 zoom(1.05+.06*sin(t*3),270,418);yard();actor(c,t,2,291,373,203,t<11?'deadpan':'grin',.55,.12*sin(t*6),-1);bench();board(8,531,381,71,t<11?0:1,1);if(t>54)shine(115,483)
 }else if(t<15.35){
 yard();zoom(.95+.07*u(11,2));rect(38,224,464,410,ink,18);rect(46,232,448,392,'#15505c',12);label('PAGAR HOTEL',270,282,32,gold);
 for(let i=0;i<7;i++){let x=77+i*56;board(x,354-28*sin(i*.52),49,166+28*sin(i*.52),1,1)}
 label('SISIK NAGA',270,579,36);if(t>=13.35)plaque('TANPA CAT',164,40)
 }else if(t<16.5){
 yard();let [x,y]=actor(c,t,1,331,341,194,'skeptical',.29,.47-.49*u(15.35,.73),-1);bench();board(37,539,441,66);rect(x-9,y,18,87,'#becdd3');rect(x-17,y-40,34,69,'#822e24',11);dot(x,y,11,ink);
 }else if(t<21.5){
 bench();rect(-10,-10,560,980,'#81462c');for(let j=0;j<12;j++)rect(0,84*j,540,78,'#a06037');zoom(1.24-.24*u(16.5,4));board(35,332,470,206);
 for(let j=0;j<3;j++){let p=u(16.5+j,.82),x=74+j*132;let a=[];for(let k=0;k<=24;k++){let b=p*k/24;a.push(x+115*b,380+81*sin(PI*b))}line(a,'#71391c',12);line(a,'#ffdb90',5);if(p>0&&p<1){let b=a[48],d=a[49];line([b,d,b+42,d-99],ink,25);line([b,d,b+42,d-99],'#cee3e9',16);line([b+34,d-80,b+80,d-190],'#97372a',36);dot(b+50,d-120,27,ink)}}
 if(t>20.23)plaque('3 SISIK',248,44)
 }else if(t<26.2||t>=42.09&&t<52){
 let reveal=t>42,a=reveal?44.79:23.48;rect(0,0,540,960,'#102f3e');for(let j=0;j<25;j++){line([0,j*44,540,j*44],'#1a4050',2);line([j*44,0,j*44,960],'#1a4050',2)}
 c.save();zoom(1+.14*u(a,2.5));c.translate(270,455);c.rotate(-.22+.15*u(a,2));board(-218,-115,436,230,reveal&&t<44.79?1:reveal?u(a,2):1,reveal&&t<44.79?1:u(reveal?47.5:a,2.1)*1.2);if(reveal&&t>=44.79&&t<47.5)flame(-218+354*u(a,2),-48,85,135);c.restore();
 if(reveal){if(t<44.79){dot(270,140,60,'#fff8ec');dot(270,140,31,'#d32136')}plaque(t<44.79?'YAKISUGI':t<47.5?'KAYU SUGI': 'POLA SISIK',248,39)}
 }else if(t<32.47){
 yard();actor(c,t,0,270,301,165,'grin',.6,.5);bench();let p=u(29.55,1.25);c.save();c.translate(270,487);c.scale(1,Math.max(.09,Math.abs(cos(PI*p))));board(-210,-67,420,134,p<.5?1:0,1);c.restore();dot(408,491,14,ink);if(p===1)shine(111,499)
 }else if(t<36){
 yard();actor(c,t,1,389,373,172,'shocked',.16,.4,-1);let q=u(32.47,1.37);let [x,y]=actor(c,t,0,104,384,141,'grin',.27+.22*q,.58-.79*q);bench();board(x-28,y-29,153,49,1,1);dot(x,y,11,ink)
 }else if(t<42.09){
 rect(0,0,540,960,'#204450');zoom(.95+.13*u(36,5));board(53,390,434,139);board(53,357,434,25,1,1);
 if(t>37.2){line([160,362,160,276,210,276],gold,5);dot(160,362,8,gold);label('ARANG',300,276,36,gold)}
 if(t>39){line([359,459,359,602,320,602],'white',5);dot(359,459,8,'white');label('KAYU',248,602,34)}
 }else{
 yard();let p=u(56.3,1);actor(c,t,0,115,360,159,'skeptical',.37,.35);actor(c,t,1,407,360,160,'grin',.21+.54*p,.39,-1);bench();board(225-140*p,488,277,85);dot(327-86*p,513,12,ink);
 }
 c.restore();
 if(time<2.974||time>=61.03){c.save();c.globalAlpha=time>=61.03?Math.min(1,(time-61.03)*2):1-u(2.54,.43);plaque('PAPAN MAHAL',116,43,'white');plaque('DIBAKAR?!',192,48);c.restore()}
 const word=captionAt(caps,t).replace(/[“”?!.,]/g,'').toUpperCase();label(word,270,680,Math.min(51,748/(word.length+.1)),'white',10);c.restore()
}
