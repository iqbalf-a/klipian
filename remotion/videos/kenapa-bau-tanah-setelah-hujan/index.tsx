/* Kenapa bau tanah setelah hujan terasa segar dan menenangkan — look 2d (B28), built to the voice (B88), 57 s. The fact: dry-season soil holds geosmin made by Streptomyces bacteria; a raindrop on
   porous soil traps air bubbles that burst into a fine mist carrying it (MIT, 2015); light rain makes more of it than heavy rain; the nose is very sensitive to geosmin; smell reaches the brain's
   emotion and memory centres directly, so the smell calls up memories.
   Places (B73, B75): the dry ground cut open (colonies of Streptomyces, pores, geosmin), the porous surface under one drop (bubble, burst, mist), a garden bed under light and heavy rain,
   a young man's head sniffing, the inside of that head (emotion and memory centres, a thought of rain), a three-step chain. A textured soil hook frame (B95) with one soil clod; as the backdrop fades
   the camera is already in the ground; for the loop (B41) the backdrop and the clod return and the claim fades back in over the last 0.5 s. Objects have no faces (B44). Ambient motion runs on the
   loop clock (B29). Two tones per part, no outlines, tokens only, light from the top left. */
import React from "react";
import { BLACK, CaptionLayer, G4, ISO, StoryVideo, TopText, WHITE, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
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
          <g opacity={hook}><SoilBackdrop /></g>
          <g opacity={Math.min(1, hook * 6)} transform={`translate(${HERO.x} ${HERO.y}) scale(${HERO.s * (0.3 + 0.7 * hook)})`}><Clod amb={amb} hk={hk} /></g>
        </g>
      )}
      {(hookBeat || outro) && <HookText now={now} />}
      {!hookBeat && !outro && <TopText key={beat.id} kicker={KICKER[beat.id]} headline={beat.text} t={t} />}
      {!hookBeat && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

// the hook backdrop (B95): the hero's own material, soil, as a texture: a light soil ground, crumbs and pebbles in its darker shades, a few dry cracks;
// low contrast so the dark clod and the black text boxes still read at 200 px
const hash = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const CRUMBS = Array.from({ length: 260 }, (_, i) => ({ x: hash(i) * WIDTH, y: hash(i + 500) * HEIGHT, r: 4 + hash(i + 900) * 16, k: i % 3 }));
const CRACKS = ["M 60 1500 l 90 -40 l 60 30 l 110 -70", "M 760 1640 l 70 50 l 120 -20 l 60 60", "M 820 520 l -60 70 l 30 80", "M 120 760 l 80 30 l 40 -60"];
const SoilBackdrop: React.FC = () => (
  <g>
    <rect width={WIDTH} height={HEIGHT} fill={ISO.soil[0]} />
    {CRUMBS.map((c, i) => <ellipse key={i} cx={c.x} cy={c.y} rx={c.r} ry={c.r * 0.7} fill={c.k === 2 ? WHITE : ISO.soil[c.k + 1]} opacity={c.k === 2 ? 0.35 : 0.55} />)}
    {CRACKS.map((d, i) => <path key={i} d={d} fill="none" stroke={BLACK} strokeOpacity={0.14} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />)}
  </g>
);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
