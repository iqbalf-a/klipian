import React from "react";
import { CaptionLayer, G1, ISO, StoryVideo, TopText, WHITE, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { BREATH, HERO, PLACE, camAt, hookAt, hookClock,at } from "./plan.ts";
import { Tag, HookText, Whip, win,hash } from "./bits.tsx";
import { Desk,Paper,Dew,Glass,Coaster } from "./places.tsx";


export const story = storyJson as unknown as StoryT;
const WIDTH = 1080, HEIGHT = 1920;
const TOP_WIN: Record<string, [number, number]> = {
 bantah:[4.61,5.48],sirup:[10.11,11.77],petunjuk:[18.17,19.32],
 uji:[23.62,25.34],jawab:[35.69,36.97],akhir:[41.15,42.62]
};
const PLACES=[{x:PLACE.desk,C:Desk},{x:PLACE.paper,C:Paper},{x:PLACE.dew,C:Dew}];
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

// B44. The hook and its reflection both use the loop clock.
function HookHero({hc:t}:{hc:number}){
 const u=Math.max(0,t),fall=at([[0,0],[1.25,.24],[2.4,.65],[3.55,1]],u);
 return <g>
  <Coaster x={at([[0,540],[.65,540],[1.75,1600],[2.38,1600],[3.31,540]],u)} y={1650} s={2.34}/>
  <Glass x={HERO.x-at([[0,0],[1.5,156],[2.4,156],[3.5,0]],u)} y={HERO.y-at([[0,0],[1.45,234],[2.4,234],[3.41,0]],u)} s={at([[0,2.37],[.48,2.37],[1.6,1.74],[2.25,1.74],[3.43,2.37]],u)} t={t} wet={.29+.71*fall}/>
 </g>
}
function Ripple({hc}:{hc:number}){
 return <g>
  <rect width="1080" height="1920" fill={ISO.water[1]}/>
  <rect y="1550" width="1080" height="380" fill={ISO.soil[0]}/>
  {Array.from({length:10},(_,i)=><ellipse key={i} cx={hash(i)*1080} cy={1610+hash(i+5)*326}
    rx={70+12*Math.sin(hc*5+i)} ry={7} fill="none" stroke={WHITE} strokeWidth="5" opacity=".28"/>)}
 </g>
}
const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props;
  const now = st.beats.slice(0, st.beats.findIndex((b) => b.id === beat.id)).reduce((a, b) => a + b.dur, 0) + t;   // the video's time
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  // the breath before the turn (B71 b): both glasses are dry just before the first bead forms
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
      <Tag now={now} text="bening" x={748} y={810} tx={548} ty={1245} a={21.94} out={22.92} fs={52}/>
      <Tag now={now} text="rak" x={535} y={733} tx={486} ty={1074} a={26.29} out={27.13}/>
      <Tag now={now} text="kulkas" x={418} y={712} tx={570} ty={1087} a={27.97} out={28.98}/>
      <Whip now={now}/>
      {(hookBeat||outro)&&<HookText now={now}/>}
      {tw&&topO>0&&<g opacity={topO}><TopText kicker={beat.kicker} headline={beat.headline??beat.text} t={now-tw[0]}/></g>}
      {!hookBeat&&!outro&&<CaptionLayer beat={beat} t={t}/>}
    </svg>
  );
};
export const Video:React.FC<{story:StoryT;layoutDebug?:boolean}>=(p)=><StoryVideo {...p} scene={Scene}/>;
