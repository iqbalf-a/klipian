import React from "react";
import { CaptionLayer, G1, ISO, StoryVideo, TopText, WHITE, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { BREATH, HERO, PLACE, camAt, hookAt, hookClock,at } from "./plan.ts";
import { Tag, HookText, Whip, win,hash } from "./bits.tsx";
import { Stage,Taste,Nose,Sweet } from "./places.tsx";


export const story = storyJson as unknown as StoryT;
const WIDTH = 1080, HEIGHT = 1920;
const TOP_WIN: Record<string, [number, number]> = {
 bantah:[3.4,4.62],lomba:[7.08,8.74],tebak:[11.14,12.36],
 jawab:[27.24,28.54],akhir:[33.99,35.1]
};
const PLACES=[{x:PLACE.stage,C:Stage},{x:PLACE.taste,C:Taste},{x:PLACE.nose,C:Nose}];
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

// B44. One candy, two twists. All its movement is on the hook clock.
function HookHero({hc:t}:{hc:number}){
 const u=Math.max(0,t),angle=at([[0,-13],[.58,12],[1.18,-21],[1.74,15],[2.34,-8],[2.9,0]],u);
 return <g transform={`translate(540 ${1120+47*Math.sin(u*6)}) rotate(${angle}) scale(${10.1+.39*Math.sin(u*7)})`}>
   <Sweet t={Math.max(0,u)} wrap={at([[0,1],[1.25,1],[1.7,.1],[2.45,.1],[2.83,1]],u)}/>
 </g>
}
function Ripple({hc}:{hc:number}){
 return <g>
  <rect width="1080" height="1920" fill={ISO.water[1]}/>
  {Array.from({length:48},(_,i)=><rect key={i} transform={`translate(${hash(i)*1080} ${hash(40+i)*1920+18*Math.sin(hc*4+i)}) rotate(${i*127+hc*40})`} width="12" height="49" rx="5" fill={i%2?WHITE:ISO.brass[0]} opacity=".32"/>)}
 </g>
}
const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props;
  const now = st.beats.slice(0, st.beats.findIndex((b) => b.id === beat.id)).reduce((a, b) => a + b.dur, 0) + t;   // the video's time
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  // the breath before the turn (B71 b): Rangga recognises the jelly before the cutaway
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
      <Tag now={now} text="aroma" x={726} y={378} tx={540+cam.z*(-1080+655-cam.x)} ty={960+cam.z*(1030-cam.y)} a={29.48} out={31.92} fs={52}/>
      <Whip now={now}/>
      {(hookBeat||outro)&&<HookText now={now}/>}
      {tw&&topO>0&&<g opacity={topO}><TopText kicker={beat.kicker} headline={beat.headline??beat.text} t={now-tw[0]}/></g>}
      {!hookBeat&&!outro&&<CaptionLayer beat={beat} t={t}/>}
    </svg>
  );
};
export const Video:React.FC<{story:StoryT;layoutDebug?:boolean}>=(p)=><StoryVideo {...p} scene={Scene}/>;
