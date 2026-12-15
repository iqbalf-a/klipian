/* Makanan jatuh, belum lima menit?: look 2d (B28), the fact told straight (no story), built to the voice (B88), 37.5 s, no sting (B132).
   Sourced: Rutgers University news, "Rutgers Researchers Debunk 'Five-Second Rule'" (Sept 2016; Schaffner and Miranda, Applied and Environmental
   Microbiology): four foods (watermelon, bread, buttered bread, gummy candy) dropped on four surfaces (stainless steel, ceramic tile, wood, carpet)
   for under 1, 5, 30 and 300 seconds, 2,560 measurements; transfer begins in under a second and longer contact usually moves more; watermelon took
   the most, gummy candy the least, "bacteria don't have legs, they move with the moisture"; carpet moved very little; the food and the surface
   matter as much as or more than the time.
   Places (B75): the test bench, the slice up close, the wet and the dry, the kitchen, the floor samples (plan.ts, places.tsx). The hook is a
   watermelon wedge falling onto a tile on a texture of watermelon flesh (B95); it fades into the bench and comes back with the claim over the last
   0.5 s (B41). One text at a time besides the caption: the top text shows at the start of a beat and leaves before a pill, a label or the badge.
   Objects have no faces (B44). Ambient motion runs on the loop phase (B29). Two tones per part, no outlines. */
import React from "react";
import { CaptionLayer, ISO, StoryVideo, THEMES, TopText, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { BREATH, HERO, PLACE, S, W, camAt, hookAt, hookClock } from "./plan.ts";
import { Badge, DagingBackdrop, HookText, Kuman, Pill, Whip, hash, smooth, win } from "./bits.tsx";
import { Semangka } from "./cast.tsx";
import { BasahPlace, DapurPlace, LabPlace, LantaiPlace, MikroPlace } from "./places.tsx";

export const story = storyJson as unknown as StoryT;

const WIDTH = 1080, HEIGHT = 1920;
/** When each beat's top text shows (seconds into the video): gone before a pill, a label or the badge comes (one text at a time), and while it
 *  shows the band behind it (screen y 150 to 560) stays plain (B170 a). No top text where a pill says the same words a second later (detik). */
const TOP_WIN: Record<string, [number, number]> = {
  uji: [S.uji + 0.05, 7.0], basah: [S.basah + 0.05, 21.45], lantai: [S.lantai + 0.05, 31.1],
};
const PLACES = [{ x: PLACE.lab, C: LabPlace }, { x: PLACE.mikro, C: MikroPlace }, { x: PLACE.basah, C: BasahPlace }, { x: PLACE.dapur, C: DapurPlace }, { x: PLACE.lantai, C: LantaiPlace }];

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

/** The hook hero on the hook's own time (hc: the video time in the hook, a run-up from -0.7 to 0 in the outro, held at 0 so the loop seam holds,
 *  B41): a wet watermelon wedge just above a white tile floor at frame 0; it drops and lands with a squash on "jatuh"; the germs on the tile hop
 *  onto it on "aman"; on "Benar begitu?" it rocks once and the germs on it wriggle. */
const HookHero: React.FC<{ hc: number; amb: number }> = ({ hc, amb }) => {
  const h = Math.max(0, hc), floor = 1400, land = 0.45;
  const fall = smooth(h / land) ** 2, sq = h > land ? Math.exp(-(h - land) * 7) * Math.sin((h - land) * 22) * 0.1 : 0;
  const y = HERO.y - 150 * (1 - fall), rot = -10 * (1 - fall) + (h > W.benar ? 5 * Math.sin((h - W.benar) * 9) * Math.exp(-(h - W.benar) * 2) : 0);
  return (
    <g>
      <rect x={0} y={floor} width={WIDTH} height={HEIGHT - floor} fill={ISO.plastic[0]} />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={i * 270} y1={floor} x2={i * 270 - 120} y2={HEIGHT} stroke={ISO.plastic[2]} strokeWidth={6} />)}
      <line x1={0} y1={floor + 260} x2={WIDTH} y2={floor + 260} stroke={ISO.plastic[2]} strokeWidth={6} />
      <rect x={0} y={floor} width={WIDTH} height={12} fill={ISO.plastic[2]} />
      <g transform={`translate(${HERO.x} ${y + 392}) scale(${1 + sq} ${1 - sq}) rotate(${rot}) translate(0 -392)`}><Semangka w={HERO.w} basah={1} /></g>
      {Array.from({ length: 9 }, (_, i) => {
        const x0 = 120 + i * 105, u = smooth((h - W.aman - i * 0.05) / 0.3), tx = HERO.x + (hash(i + 2) - 0.5) * 520, ty = HERO.y + 80 + hash(i + 4) * 180;
        return <Kuman key={i} x={x0 + (tx - x0) * u} y={floor - 16 + (ty - floor + 16) * u - Math.sin(u * Math.PI) * 120} s={52} a={i * 37} amb={amb} seed={i + 300} />;
      })}
    </g>
  );
};

const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props;
  const now = st.beats.slice(0, st.beats.findIndex((b) => b.id === beat.id)).reduce((a, b) => a + b.dur, 0) + t;   // the video's time
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  // the breath before the turn (B71 b): the kitchen holds still from the whip's landing until "Jadi"
  const held = now >= BREATH[0] && now < BREATH[1] ? BREATH[0] : now;
  const amb = loopClock(held, total, 42) / 42;
  const cam = camAt(held), hook = hookAt(now);
  const outro = beat.kind === "outro", hookBeat = beat.kind === "hook";
  const tw = TOP_WIN[beat.id];
  const topO = tw ? win(now, tw[0], tw[1], 0.25) : 0;
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      <rect width={WIDTH} height={HEIGHT} fill={THEMES.peach.wall} />
      <World cam={cam} now={held} amb={amb} id="tempat" />
      {hook > 0 && (
        <g>
          <g opacity={hook}><DagingBackdrop amb={amb} /></g>
          <g opacity={Math.min(1, hook * 1.6)} transform={`translate(${HERO.x} ${HERO.y}) scale(${1 + (1 - hook) * 0.35}) translate(${-HERO.x} ${-HERO.y})`}><HookHero hc={hookClock(now)} amb={amb} /></g>
        </g>
      )}
      {/* the spoken numbers (B45), the verdict (B9) and the closing phrase */}
      <Pill x={540} y={420} key1="2.560" rest="kali dijatuhkan" a={W.dua - 0.05} out={12.3} now={now} />
      <Pill x={540} y={420} key1="< 1" rest="detik" a={W.kurang - 0.05} out={16.6} now={now} fs={90} />
      <Pill x={540} y={420} key1="0" rest="kaki" a={W.kaki - 0.03} out={25.3} now={now} fs={90} />
      <Badge x={200} y={300} a={W.mitos - 0.03} out={29.4} now={now} />
      <Whip now={now} />
      {(hookBeat || outro) && <HookText now={now} />}
      {tw && topO > 0 && <g opacity={topO}><TopText key={beat.id} kicker={beat.kicker} headline={beat.headline ?? beat.text} t={now - tw[0]} /></g>}
      {!hookBeat && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
