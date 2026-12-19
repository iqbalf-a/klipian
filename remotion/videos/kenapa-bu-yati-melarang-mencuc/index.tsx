import React from "react";
import { CaptionLayer, G1, ISO, RED, StoryVideo, TopText, WHITE, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { BREATH, HERO, PLACE, camAt, hookAt, hookClock,at } from "./plan.ts";
import { Tag, HookText, TAU, Whip, win,hash } from "./bits.tsx";
import { Stall, Basin, Macro } from "./places.tsx";
import {Chicken} from "./food.tsx";

export const story = storyJson as unknown as StoryT;
const WIDTH = 1080, HEIGHT = 1920;
const TOP_WIN: Record<string, [number, number]> = {
 bantah:[3.56,5.69],warung:[8.44,10.25],titik:[15.2,17.22],
 tahan:[21.92,24.1],jawab:[30.42,32.32],besok:[36.15,38.55]
};
const PLACES=[{x:PLACE.stall,C:Stall},{x:PLACE.basin,C:Basin},{x:PLACE.leaf,C:Macro}];
type Cam = { z: number; x: number; y: number };
/** The world through a camera: only the places near the frame are drawn, each clipped to its own 1080 px. */
const World: React.FC<{ cam: Cam; now: number; amb: number; id: string }> = ({ cam, now, amb, id }) => {
  const half = 540 / cam.z + 560;
  return (
    <g transform={`translate(${WIDTH / 2} ${HEIGHT / 2}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>
      <clipPath id={id}><rect x={0} y={-700} width={1080} height={4600} /></clipPath>
      {PLACES.map(({ x, C }, i) => Math.abs(cam.x - (x + 540)) < half && <g key={i} transform={`translate(${x} 0)`} clipPath={`url(#${id})`}><C now={now} amb={amb} /></g>)}
    </g>
  );
};

// B44 and B95: water ripples, the raw drumstick, and the prohibition.
function HookHero({hc:t}:{hc:number}){
 const a=Math.max(0,t),tilt=at([[0,0],[.67,0],[.91,-10],[1.19,3],[1.37,0]],a);
 return <g transform={`translate(${HERO.x} ${HERO.y})`}>
  <g transform={`translate(0 ${9*Math.sin(a*TAU)}) rotate(${-14+4*Math.sin(4*a)}) scale(1.39)`}><Chicken/></g>
  {[-1,0,1].map(i=>{
    const f=(a*1.6+(i+1)*.3)%1;
    return <path key={i} transform={`translate(${-119+68*i} ${-289+152*f}) scale(${.87*(1-f*f)})`}
      d="M0 -38Q-45 13 0 21Q45 13 0 -38" fill={ISO.water[2]}/>;
  })}
  <g transform={'rotate('+tilt+')'} stroke={RED} strokeWidth="55" fill="none">
   <circle r="372"/><path d="M-262 -262L262 262"/>
  </g>
 </g>
}
function Ripple({hc}:{hc:number}){
 return <g>
  <rect width="1080" height="1920" fill={ISO.water[0]}/>
  {Array.from({length:38},(_,i)=><ellipse key={i} cx={hash(i)*1190} cy={hash(i+67)*1980}
    rx={46+18*Math.sin(i+hc*3)} ry={13+5*Math.sin(i+hc*3)} fill="none" stroke={WHITE} strokeWidth="5" opacity=".19"/>)}
 </g>
}
const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props;
  const now = st.beats.slice(0, st.beats.findIndex((b) => b.id === beat.id)).reduce((a, b) => a + b.dur, 0) + t;   // the video's time
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  // the breath before the turn (B71 b): Yati holds the plate before the camera follows the splash
  const held = now >= BREATH[0] && now < BREATH[1] ? BREATH[0] : now;
  const amb = loopClock(held, total, 42) / 42;
  const cam = camAt(held), hook = hookAt(now);
  const outro = beat.kind === "outro", hookBeat = beat.kind === "hook";
  const tw = TOP_WIN[beat.id];
  const topO = tw ? win(now, tw[0], tw[1], 0.25) : 0;
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      <rect width={WIDTH} height={HEIGHT} fill={G1} />
      <World cam={cam} now={held} amb={amb} id="tempat" />
      {hook > 0 && (
        <g>
          <g opacity={hook}><Ripple hc={hookClock(now)} /></g>
          <g opacity={Math.min(1, hook * 1.6)} transform={`translate(${HERO.x} ${HERO.y}) scale(${1 + (1 - hook) * 0.35}) translate(${-HERO.x} ${-HERO.y})`}><HookHero hc={hookClock(now)} /></g>
        </g>
      )}
      <Tag now={now} text="kemangi" x={653} y={601} tx={765} ty={991} a={18.97} out={20.47} fs={47}/>
      <Whip now={now}/>
      {(hookBeat||outro)&&<HookText now={now}/>}
      {tw&&topO>0&&<g opacity={topO}><TopText kicker={beat.kicker} headline={beat.headline??beat.text} t={now-tw[0]}/></g>}
      {!hookBeat&&!outro&&<CaptionLayer beat={beat} t={t}/>}
    </svg>
  );
};
export const Video:React.FC<{story:StoryT;layoutDebug?:boolean}>=(p)=><StoryVideo {...p} scene={Scene}/>;
