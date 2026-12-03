/* Kenapa bau tanah setelah hujan terasa segar dan menenangkan — look 2d (B28), built to the voice (B88), 57 s. The fact: dry-season soil holds geosmin made by Streptomyces bacteria; a raindrop on
   porous soil traps air bubbles that burst into a fine mist carrying it (MIT, 2015); light rain makes more of it than heavy rain; the nose is very sensitive to geosmin; smell reaches the brain's
   emotion and memory centres directly, so the smell calls up memories.
   Places (B73, B75): the dry ground cut open (colonies of Streptomyces, pores, geosmin), the porous surface under one drop (bubble, burst, mist), a garden bed under light and heavy rain,
   a young man's head sniffing, the inside of that head (emotion and memory centres, a thought of rain), a three-step chain. A plain yellow hook frame with one soil clod; as the yellow fades
   the camera is already in the ground; for the loop (B41) the yellow and the clod return and the claim fades back in over the last 0.5 s. Objects have no faces (B44). Ambient motion runs on the
   loop clock (B29). Two tones per part, no outlines, tokens only, light from the top left. */
import React from "react";
import { CaptionLayer, G4, StoryVideo, TopText, YELLOW, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { HERO, PLACE, ambTime, camAt, hookAt } from "./plan.ts";
import { BrainPlace, ChainPlace, Clod, HeadPlace, HookText } from "./things.tsx";
import { Ground, Micro, Yard } from "./places.tsx";

export const story = storyJson as unknown as StoryT;

const WIDTH = 1080, HEIGHT = 1920;
const KICKER: Record<string, string> = { kering: "DI TANAH KERING", tetes: "SATU TETES", pecah: "GELEMBUNG PECAH", ringan: "HUJAN RINGAN", hidung: "HIDUNG KITA", otak: "KE OTAK", tutup: "JADI" };

const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props, now = props.clock;
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  const tw = ambTime(now), amb = loopClock(tw, total, 60) / 60;
  const cam = camAt(now), hook = hookAt(now);
  const outro = beat.kind === "outro", hookBeat = beat.kind === "hook";
  const tx = `translate(${WIDTH / 2} ${HEIGHT / 2}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`;
  const near = (x: number) => Math.abs(cam.x - (x + 540)) < 1700;
  // the hook's clod keeps the state of frame 0 in the outro, so the last frame is the first (B41)
  const hk = now < 20 ? now : 0;
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      <rect width={WIDTH} height={HEIGHT} fill={G4} />
      <g transform={tx}>
        {near(PLACE.ground) && <g transform={`translate(${PLACE.ground} 0)`}><Ground now={now} amb={amb} /></g>}
        {near(PLACE.micro) && <g transform={`translate(${PLACE.micro} 0)`}><Micro now={now} amb={amb} /></g>}
        {near(PLACE.yard) && <g transform={`translate(${PLACE.yard} 0)`}><Yard now={now} amb={amb} /></g>}
        {near(PLACE.head) && <g transform={`translate(${PLACE.head} 0)`}><HeadPlace now={now} amb={amb} /></g>}
        {near(PLACE.brain) && <g transform={`translate(${PLACE.brain} 0)`}><BrainPlace now={now} amb={amb} /></g>}
        {near(PLACE.chain) && <g transform={`translate(${PLACE.chain} 0)`}><ChainPlace now={now} amb={amb} /></g>}
      </g>
      {hook > 0 && (
        <g>
          <rect width={WIDTH} height={HEIGHT} fill={YELLOW} opacity={hook} />
          <g opacity={Math.min(1, hook * 6)} transform={`translate(${HERO.x} ${HERO.y}) scale(${HERO.s * (0.3 + 0.7 * hook)})`}><Clod amb={amb} hk={hk} /></g>
        </g>
      )}
      {(hookBeat || outro) && <HookText now={now} />}
      {!hookBeat && !outro && <TopText key={beat.id} kicker={KICKER[beat.id]} headline={beat.text} t={t} />}
      {!hookBeat && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
