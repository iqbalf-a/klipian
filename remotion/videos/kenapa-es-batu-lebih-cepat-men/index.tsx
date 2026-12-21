import React from "react";
import { CaptionLayer, G1, ISO, StoryVideo, TopText, WHITE, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { BREATH, HERO, PLACE, camAt, hookAt, hookClock,at } from "./plan.ts";
import { Tag, HookText, Whip, win,hash } from "./bits.tsx";
import { Veranda,Race,Heat,Ice,Base } from "./places.tsx";


export const story = storyJson as unknown as StoryT;
const WIDTH = 1080, HEIGHT = 1920;
const TOP_WIN: Record<string, [number, number]> = {
 bantah:[3.56,4.66],taruhan:[8.16,9.42],uji:[13.41,14.9],yakin:[20.39,21.15],
 balik:[23.55,24.65],akhir:[35.33,36.4]
};
const PLACES=[{x:PLACE.veranda,C:Veranda},{x:PLACE.race,C:Race},{x:PLACE.heat,C:Heat}];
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

// B44, B95. The tray and the cube share the hook timing.
function HookHero({hc:t}:{hc:number}){
 const u=Math.max(0,t),rise=at([[0,0],[.38,0],[1.21,278],[1.52,278],[2.29,0],[2.41,34],[2.57,0]],u);
 return <g transform="translate(540 1310)">
   <g transform="scale(1.82)"><Base metal/></g>
   <g transform={`translate(0 ${-rise}) rotate(${rise*.042}) scale(2.43)`}><Ice t={u}/></g>
 </g>
}
function Ripple({hc}:{hc:number}){
 return <g>
  <rect width="1080" height="1920" fill={ISO.water[2]}/>
  {Array.from({length:42},(_,i)=><rect key={i} transform={`translate(${hash(i)*1080} ${hash(40+i)*1920+16*Math.sin(hc*4+i)}) rotate(${i*127+hc*14})`} width="90" height="90" rx="16" fill="none" stroke={WHITE} strokeWidth="8" opacity=".12"/>)}
 </g>
}
const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props;
  const now = st.beats.slice(0, st.beats.findIndex((b) => b.id === beat.id)).reduce((a, b) => a + b.dur, 0) + t;   // the video's time
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  // the breath before the turn (B71 b): hold the puddle before tracing the heat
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
      <Tag now={now} text="kayu" x={116} y={788} tx={275} ty={1114} a={15.27} out={16.08}/>
      <Tag now={now} text="aluminium" x={676} y={788} tx={797} ty={1114} a={15.27} out={16.08}/>
      <Tag now={now} text="aluminium" x={155} y={644} tx={540+(369-1080-cam.x)*cam.z} ty={960+(1168-cam.y)*cam.z} a={27.26} out={29.9} fs={49}/>
      <Tag now={now} text="panas" x={402} y={538} tx={540+(265-1080-cam.x)*cam.z} ty={960+(1120-cam.y)*cam.z} a={31.29} out={32.42} fs={55}/>
      <Tag now={now} text="panas" x={426} y={566} tx={540+(704-1080-cam.x)*cam.z} ty={960+(1098-cam.y)*cam.z} a={33.22} out={34.66} fs={55}/>
      <Whip now={now}/>
      {(hookBeat||outro)&&<HookText now={now}/>}
      {tw&&topO>0&&<g opacity={topO}><TopText kicker={beat.kicker} headline={beat.headline??beat.text} t={now-tw[0]}/></g>}
      {!hookBeat&&!outro&&<CaptionLayer beat={beat} t={t}/>}
    </svg>
  );
};
export const Video:React.FC<{story:StoryT;layoutDebug?:boolean}>=(p)=><StoryVideo {...p} scene={Scene}/>;
