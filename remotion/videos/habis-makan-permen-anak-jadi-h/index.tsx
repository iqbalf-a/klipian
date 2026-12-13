/* Habis makan permen anak jadi hiperaktif?: look 2d (B28), the fact told straight (no story), built to the voice (B88), 33.96 s, no sting (B132).
   Sourced: Medical News Today, "Medical myths: Does sugar make children hyperactive?" (the 1995 JAMA meta-analysis of 23 experiments in 16 papers, all
   placebo-controlled and blinded: sugar does not affect children's behaviour; at a party children are excitable whatever candy they eat) and Hoover &
   Milich (1994), "Effects of Sugar Ingestion Expectancies on Mother-Child Interactions" (35 boys aged 5 to 7, all given the placebo aspartame; the
   mothers told "sugar" rated their sons as more hyperactive and kept closer, watched and criticised them more).
   Places (B75): the birthday party, the test room, the playroom (plan.ts, places.tsx). The hook is a giant swirled lollipop on a texture of candy
   stripes and sugar crystals (B95); it hops on "lari-larian", stops and sparkles on "gara-gara gula?", fades into the party and comes back with the
   claim over the last 0.5 s (B41). One text at a time besides the caption: the top text shows at the start of a beat and leaves before a tag, the chip
   or the stamp. Objects have no faces (B44). Ambient motion runs on the loop phase (B29). Two tones per part, no outlines. */
import React from "react";
import { CaptionLayer, G1, G4, ISO, SKIN_A, SKIN_B, StoryVideo, TopText, WHITE, YELLOW, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { BREATH, HERO, PLACE, S, W, camAt, hookAt, hookClock } from "./plan.ts";
import { Chip, GulaBackdrop, HookText, Stamp, TAU, Whip, smooth, win } from "./bits.tsx";
import { MainPlace, PestaPlace, UjiPlace } from "./places.tsx";

export const story = storyJson as unknown as StoryT;

const WIDTH = 1080, HEIGHT = 1920;
/** When each beat's top text shows (seconds into the video): gone before a tag, the chip or the stamp comes (one text at a time). */
const TOP_WIN: Record<string, [number, number]> = {
  uji: [S.uji + 0.05, 6.3], hasil: [S.hasil + 0.05, 14.4], ibu: [S.ibu + 0.05, 16.8], nilai: [S.nilai + 0.05, 25.7], pesta: [S.pesta + 0.05, 31.5],
};
const PLACES = [{ x: PLACE.pesta, C: PestaPlace }, { x: PLACE.uji, C: UjiPlace }, { x: PLACE.main, C: MainPlace }];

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

/** The spiral of the lollipop: an Archimedean spiral from the centre to the rim, `turns` turns, starting at angle `a0`. */
const spiral = (r: number, turns: number, a0: number) => {
  const n = 160, pts: string[] = [];
  for (let i = 0; i <= n; i++) { const q = i / n, a = a0 + q * turns * TAU, rr = r * q; pts.push(`${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`); }
  return `M ${pts.join(" L ")}`;
};
/** The hook hero on the hook's own time (hc: the video time in the hook, a run-up from -0.7 to 0 in the outro): a giant swirled lollipop held up by a
 *  child's hand at the bottom; it turns slowly (still round frame 0, so the loop seam holds, B41), hops on "lari-larian" with bounce lines under it, stops
 *  and tilts on "Benar", and sugar sparkles pop round it on "gara-gara gula?". */
const HookHero: React.FC<{ hc: number }> = ({ hc }) => {
  const R = HERO.w / 2, cx = HERO.x, cy = HERO.y;
  const loncat = win(hc, W.lari - 0.05, W.benar - 0.2, 0.12), hop = loncat * Math.abs(Math.sin(hc * 11)) * 90;   // it hops like a running child
  const squash = 1 - loncat * 0.08 * (1 - Math.abs(Math.sin(hc * 11)));
  const tilt = smooth((hc - W.benar) / 0.3) * -8, spin = hc * 14;
  const spark = hc > W.gara - 0.05 ? smooth((hc - W.gara + 0.05) / 0.3) : 0;
  return (
    <g transform={`translate(0 ${-hop}) rotate(${tilt} ${cx} 1780) translate(${cx} 1920) scale(${1 / squash} ${squash}) translate(${-cx} -1920)`}>
      {/* the stick and the hand that holds it, its sleeve from the bottom */}
      <rect x={cx - 26} y={cy + R - 20} width={52} height={1920 - cy - R + 40} rx={20} fill={WHITE} />
      <rect x={cx + 6} y={cy + R - 20} width={20} height={1920 - cy - R + 40} rx={10} fill={G4} />
      {/* the child's arm from the bottom-right corner: the red sleeve, the forearm, the fist round the stick (fingers in front of it, B135) */}
      <line x1={cx + 420} y1={2060} x2={cx + 190} y2={1880} stroke={ISO.organ[1]} strokeWidth={150} strokeLinecap="round" />
      <line x1={cx + 190} y1={1880} x2={cx + 60} y2={1800} stroke={SKIN_B} strokeWidth={96} strokeLinecap="round" />
      <line x1={cx + 186} y1={1870} x2={cx + 56} y2={1792} stroke={SKIN_A} strokeWidth={70} strokeLinecap="round" />
      <ellipse cx={cx + 30} cy={1790} rx={92} ry={84} fill={SKIN_A} />
      {[0, 1, 2, 3].map((i) => <g key={i}><rect x={cx - 76} y={1724 + i * 34} width={116} height={32} rx={16} fill={SKIN_A} /><rect x={cx - 76} y={1748 + i * 34} width={110} height={8} rx={4} fill={SKIN_B} opacity={0.6} /></g>)}
      <ellipse cx={cx - 40} cy={1708} rx={46} ry={26} fill={SKIN_A} transform={`rotate(-20 ${cx - 40} 1708)`} />
      <ellipse cx={cx - 30} cy={1716} rx={30} ry={12} fill={SKIN_B} opacity={0.5} transform={`rotate(-20 ${cx - 30} 1716)`} />
      {/* the disc: base colour, two spirals, the rim, the gloss */}
      <g transform={`translate(${cx} ${cy}) rotate(${spin})`}>
        <circle r={R} fill={ISO.brain[0]} />
        <path d={spiral(R - 20, 3.2, 0)} fill="none" stroke={ISO.organ[1]} strokeWidth={58} strokeLinecap="round" />
        <path d={spiral(R - 20, 3.2, Math.PI)} fill="none" stroke={WHITE} strokeWidth={40} strokeLinecap="round" />
        <circle r={R} fill="none" stroke={ISO.organ[2]} strokeWidth={14} />
      </g>
      <ellipse cx={cx - R * 0.42} cy={cy - R * 0.45} rx={R * 0.22} ry={R * 0.11} fill={WHITE} opacity={0.6} transform={`rotate(-35 ${cx - R * 0.42} ${cy - R * 0.45})`} />
      {loncat > 0 && [0, 1, 2].map((i) => <rect key={i} x={cx - 180 + i * 150} y={cy + R + 40 + hop * 0.4} width={16} height={40 + hop * 0.6} rx={8} fill={WHITE} opacity={0.7 * loncat * Math.min(1, hop / 30)} />)}
      {spark > 0 && Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * TAU + 0.3, r = R + 40 + 60 * spark, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, s = 26 * Math.sin(Math.min(1, spark) * Math.PI * 0.5 + 0.6);
        return <path key={i} d={`M ${x} ${y - s} L ${x + s * 0.3} ${y - s * 0.3} L ${x + s} ${y} L ${x + s * 0.3} ${y + s * 0.3} L ${x} ${y + s} L ${x - s * 0.3} ${y + s * 0.3} L ${x - s} ${y} L ${x - s * 0.3} ${y - s * 0.3} Z`} fill={i % 2 ? WHITE : YELLOW} />;
      })}
    </g>
  );
};

const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props;
  const now = st.beats.slice(0, st.beats.findIndex((b) => b.id === beat.id)).reduce((a, b) => a + b.dur, 0) + t;   // the video's time
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  // the breath before the turn (B71 b): the shuffled cups stop and the picture holds until "Hasilnya"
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
          <g opacity={hook}><GulaBackdrop amb={amb} /></g>
          <g opacity={Math.min(1, hook * 1.6)} transform={`translate(${HERO.x} ${HERO.y}) scale(${1 + (1 - hook) * 0.35}) translate(${-HERO.x} ${-HERO.y})`}><HookHero hc={hookClock(now)} /></g>
        </g>
      )}
      {/* the spoken number (B45), the verdict (B9) and the closing phrase */}
      <Chip x={660} y={880} key1="23" rest="percobaan" a={W.puluhan - 0.03} out={7.75} now={now} fs={64} />
      <Stamp x={540} y={330} a={W.tidak - 0.03} out={16.0} now={now} />
      <Chip x={540} y={860} key1="pesta," rest="bukan gula" a={W.pestanya - 0.05} out={S.outro + 0.01} now={now} />
      <Whip now={now} />
      {(hookBeat || outro) && <HookText now={now} />}
      {tw && topO > 0 && <g opacity={topO}><TopText key={beat.id} kicker={beat.kicker} headline={beat.headline ?? beat.text} t={now - tw[0]} /></g>}
      {!hookBeat && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
