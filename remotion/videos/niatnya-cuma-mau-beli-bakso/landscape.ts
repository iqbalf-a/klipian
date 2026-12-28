import * as T from "three";
import {canvasTex,hash} from "../../src/blocky/lowpoly.ts";
import {TAU} from "../../src/mini/alat.ts";

// Tiled washes of pigment. The last row and column wrap to the first.
function washes(g: CanvasRenderingContext2D, scales: number[][], seed: number) {
  const {width:w,height:h} = g.canvas;
  for (const [nx,ny,alpha] of scales) {
    const layer = document.createElement("canvas");
    layer.width=nx+2; layer.height=ny+2;
    const b=layer.getContext("2d")!;
    for(let y=0;y<ny+2;y++) for(let x=0;x<nx+2;x++){
      const v=hash(x%nx,y%ny,seed+nx);
      b.fillStyle=v<0.45?"#463426":v>0.74?"#fff9df":"#bca68a";
      b.fillRect(x,y,1,1);
    }
    g.globalAlpha=alpha*.68;
    g.drawImage(layer,1,1,nx,ny,0,0,w,h);
  }
  g.globalAlpha=1;
}

export function landscape() {
  const cliff=canvasTex(2048,1024,g=>{
    g.fillStyle="#efece4"; g.fillRect(0,0,2048,1024);
    washes(g,[[12,10,.28],[32,28,.18],[69,104,.12]],13);
    // Sedimentary beds taper along the rock. Short joints break up horizontal seams.
    for(let i=0;i<260;i++){
      const x=hash(i,1,8)*2048,y=hash(i,2,8)*1024;
      const length=65+hash(i,4,8)*410, depth=1+hash(i,5,8)**3*22;
      const slope=22*(hash(i,6,8)-.5);
      for(const off of [0,-2048]){
        g.beginPath();
        for(let k=0;k<=16;k++){
          const u=k/16;
          g.lineTo(x+off+length*u,y+slope*u+4*Math.sin(u*7+i)+5*hash(i,k,83));
        }
        g.lineTo(x+off+length*.4,y+depth+slope*.4);
        g.closePath();
        g.fillStyle=i%3?"rgba(77,49,33,.17)":"rgba(255,245,212,.32)";g.fill();
        if(i%4)continue;
        let a=x+off,b=y;
        g.beginPath();g.moveTo(a,b);
        for(let k=0;k<7;k++){a+=23*(hash(i,k,98)-.53); b+=hash(i,k,24)*19;g.lineTo(a,b);}
        g.strokeStyle="rgba(75,51,40,.27)";g.lineWidth=1+hash(i,1,74)*3;g.stroke();
      }
    }
    for(let i=0;i<210;i++){
      const x=hash(i,41,1)*2048,y=hash(i,7,1)**3*160;
      g.fillStyle="rgba(72,115,61,.20)";
      g.beginPath();g.ellipse(x,y,4+hash(i,22,2)*40,3+hash(i,7,22)*9,.1,0,TAU);g.fill();
    }
  },[1,1]);
  cliff.wrapT=T.ClampToEdgeWrapping;
  const soil=canvasTex(1536,1536,g=>{
    g.fillStyle="#f7f3ea";g.fillRect(0,0,1536,1536);
    washes(g,[[12,10,.2],[48,36,.13],[135,144,.06]],71);
    for(let i=0;i<1500;i++){
      const x=hash(i,14,1)*1536,y=hash(i,15,2)*1536,r=.8+hash(i,51,2)**4*5;
      g.fillStyle=i%3?"rgba(105,70,39,.16)":"rgba(255,252,212,.75)";
      g.beginPath();g.ellipse(x,y,r,r*.63,i,0,TAU);g.fill();
    }
  },[1,1]);
  const water=canvasTex(512,1024,g=>{
    const river=g.createLinearGradient(0,0,512,0);
    for(const [x,c] of [[0,"#6ab7a8"],[.21,"#238994"],[.52,"#125e89"],[.8,"#1e8799"],[1,"#70b6a1"]] as const) river.addColorStop(x,c);
    g.fillStyle=river;g.fillRect(0,0,512,1024);
    for(let i=0;i<500;i++){
      const x=hash(i,3,21)*512,y=hash(i,4,21)*1024,h=30+hash(i,5,21)*220;
      g.fillStyle=i%2?"rgba(211,244,217,.05)":"rgba(9,64,84,.05)";
      for(const dy of [0,-1024]){
        g.beginPath();g.moveTo(x,y+dy);
        g.bezierCurveTo(x-15,y+dy+h*.42,x+9,y+dy+h*.6,x-6,y+dy+h);
        g.quadraticCurveTo(x+6,y+dy+h*.32,x,y+dy);g.fill();
      }
    }
  },[1,3]);
  return {soil,cliff,water};
}
