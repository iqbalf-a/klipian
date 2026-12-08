/* Bu Yanti selalu menjemur kasur tiap Minggu — look 2d (B28), a dongeng (klipian intip profile), built to the voice (B88), 49.42 s, no sting (B132: the
   message has no sting="intip yuk"; the "Intip yuk" the voice said was cut out of the wav). The story is made up; the fact is sourced (Harvard Health
   Publishing; J Allergy Clin Immunol; Exp Appl Acarol): house dust mites live in mattresses, too small to see, eat the skin flakes we shed and depend on
   damp; in one laboratory study, mite eggs in direct sunlight for three hours did not hatch.
   Places (B75): Raka's bedroom, the yard with the jemuran, the lens inside the mattress (plan.ts, places.tsx). The hook is the hung mattress being beaten,
   on a pale texture of its own ticking (B95), the beater already moving on frame 0; it fades into the bedroom and comes back with the claim over the last
   0.5 s for the loop (B41).
   People are built like the es video's cast (B131). One text at a time besides the caption: the top text shows at the start of a beat and leaves before a
   tag or a pill comes. Objects have no faces (B44). Ambient motion runs on the loop clock (B29). Two tones per part, no outlines. */
import React from "react";
import { CaptionLayer, G4, ISO, SKIN_A, SKIN_B, StoryVideo, TopText, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { BREATH, HERO, HOOK_HITS, LENS, PLACE, S, camAt, hookAt, hookClock } from "./plan.ts";
import { HookText, Kepul, LensRing, TAU, TickingBackdrop, Whip, lerp, smooth, win } from "./bits.tsx";
import { YANTI } from "./cast.tsx";
import { Burung, KasurGantung, Penebah } from "./props.tsx";
import { HalamanPlace, KamarPlace, LensaPlace } from "./places.tsx";

export const story = storyJson as unknown as StoryT;

const WIDTH = 1080, HEIGHT = 1920;
const KICKER: Record<string, string> = {
  tantang: "ANAKNYA", ritual: "TIAP MINGGU PAGI", lupa: "LALU", bersin: "TIAP PAGI", fakta: "TERNYATA", minggu: "MINGGU BERIKUTNYA",
};
/** When each beat's top text shows (seconds into the video): gone before a quote, a pill or a tag comes (one text at a time). */
const TOP_WIN: Record<string, [number, number]> = {
  tantang: [S.tantang + 0.1, 7.3], ritual: [10.7, 12.4], lupa: [S.lupa + 0.05, 17.35], bersin: [S.bersin + 0.05, 24.3], fakta: [42.95, 44.15], minggu: [45.6, 48.45],
};
const PLACES = [{ x: PLACE.kamar, C: KamarPlace }, { x: PLACE.halaman, C: HalamanPlace }, { x: PLACE.lensa, C: LensaPlace }];

type Cam = { z: number; x: number; y: number };
/** The world through a camera: only the places near the frame are drawn, each clipped to its own 1080 px. */
const World: React.FC<{ cam: Cam; now: number; amb: number; id: string }> = ({ cam, now, amb, id }) => {
  const half = 540 / cam.z + 560;
  return (
    <g transform={`translate(${WIDTH / 2} ${HEIGHT / 2}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>
      <clipPath id={id}><rect x={0} y={-700} width={1080} height={4600} /></clipPath>
      {PLACES.map(({ x, C }, i) => Math.abs(cam.x - (x + 540)) < half && <g key={i} transform={`translate(${x} 0)`} clipPath={`url(#${id})`}><C now={now} amb={amb} camX={cam.x} /></g>)}
    </g>
  );
};

/** The hook hero on the hook's own clock (hc: the video time in the hook, a run-up from -0.7 to 0 in the outro): the mattress hanging over the bamboo pole,
 *  Bu Yanti's arm in its rolled mustard sleeve from the bottom right swinging the rattan beater; it lands on "menjemur" (1.32) and "Minggu" (2.58), and once
 *  at -0.25 in the outro, so frame 0 catches the beater coming back up (it moves from the first frame). Dust flies off each hit; a sparrow on the pole. */
const HOOK_SWINGS = [-0.25, ...HOOK_HITS];
const hookSwing = (hc: number) => {
  for (const h of HOOK_SWINGS) {
    if (hc >= h - 0.42 && hc < h) { const u = (hc - (h - 0.42)) / 0.42; return u < 0.55 ? lerp(0, -1, smooth(u / 0.55)) : lerp(-1, 1, smooth((u - 0.55) / 0.45)); }
    if (hc >= h && hc < h + 0.4) return lerp(1, 0, smooth((hc - h) / 0.4));
  }
  return 0.06 * Math.sin(hc * 3);
};
const HookKasur: React.FC<{ hc: number; amb: number }> = ({ hc, amb }) => {
  const s = hookSwing(hc);                                         // -1 raised back, 0 at rest, 1 on the mattress
  const hand = { x: lerp(lerp(860, 990, Math.max(0, -s)), 780, Math.max(0, s)), y: lerp(lerp(1560, 1250, Math.max(0, -s)), 1430, Math.max(0, s)) };
  const ang = lerp(lerp(-140, -75, Math.max(0, -s)), -172, Math.max(0, s));
  const hit = HOOK_SWINGS.reduce((a, h) => Math.max(a, hc >= h && hc < h + 0.45 ? 1 - (hc - h) / 0.45 : 0), 0);
  const elbow = { x: 1180, y: 2060 };
  const cuff = { x: lerp(elbow.x, hand.x, 0.45), y: lerp(elbow.y, hand.y, 0.45) };
  return (
    <g>
      {/* the bamboo pole across the frame and its rope ties */}
      <rect x={-20} y={762} width={1120} height={36} rx={18} fill={ISO.sand[1]} />
      <rect x={-20} y={762} width={1120} height={12} rx={6} fill={ISO.sand[0]} />
      {[120, 520, 960].map((x) => <rect key={x} x={x} y={760} width={14} height={40} rx={4} fill={ISO.sand[2]} />)}
      <KasurGantung id="hookKasur" x0={130} x1={950} top={800} bottom={1500} dent={hit} dentX={470} sway={8 * Math.sin(amb * TAU * 9) + 14 * hit} />
      {HOOK_SWINGS.map((h, i) => <Kepul key={i} x={470} y={1150} at={h} now={hc} dur={0.9} s={2.4} dir={i % 2 ? 1 : -1} />)}
      <Burung x={1000} y={764} hop={Math.max(0, Math.sin(hc * 6)) * 10} peck={hit > 0.6 ? 0 : 1 * (Math.sin(hc * 4) > 0.7 ? 1 : 0)} />
      {/* her forearm from the bottom right: the rolled mustard sleeve, the skin, the round hand gripping the beater */}
      <line x1={elbow.x} y1={elbow.y} x2={hand.x} y2={hand.y} stroke={SKIN_B} strokeWidth={96} strokeLinecap="round" />
      <line x1={elbow.x} y1={elbow.y} x2={hand.x} y2={hand.y} stroke={SKIN_A} strokeWidth={70} strokeLinecap="round" />
      <line x1={elbow.x + 60} y1={elbow.y + 60} x2={cuff.x} y2={cuff.y} stroke={YANTI.topC[0]} strokeWidth={130} strokeLinecap="round" />
      <circle cx={cuff.x} cy={cuff.y} r={70} fill={YANTI.topC[1]} />
      <g transform={`translate(${hand.x} ${hand.y}) rotate(${ang})`}><Penebah s={2.3} /></g>
      <circle cx={hand.x} cy={hand.y} r={56} fill={SKIN_A} />
      <circle cx={hand.x + 14} cy={hand.y + 14} r={30} fill={SKIN_B} opacity={0.35} />
    </g>
  );
};

const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props;
  const now = st.beats.slice(0, st.beats.findIndex((b) => b.id === beat.id)).reduce((a, b) => a + b.dur, 0) + t;   // the video's time
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  // the breath before the turn (B71 b): the picture holds still from the end of "diganti" to the lens
  const held = now >= BREATH[0] && now < BREATH[1] ? BREATH[0] : now;
  const amb = loopClock(held, total, 60) / 60;
  const cam = camAt(held), hook = hookAt(now);
  const outro = beat.kind === "outro", hookBeat = beat.kind === "hook";
  const lu = (now - LENS.at) / LENS.dur, opening = lu >= 0 && lu < 1, r = 20 + 1300 * smooth(lu);
  const tw = TOP_WIN[beat.id];
  const topO = tw ? win(now, tw[0], tw[1], 0.25) : 0;
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      <rect width={WIDTH} height={HEIGHT} fill={G4} />
      {opening ? (
        <>
          <World cam={camAt(LENS.at - 0.01)} now={BREATH[0]} amb={loopClock(BREATH[0], total, 60) / 60} id="tempatLuar" />
          <clipPath id="lensaBuka"><circle cx={LENS.x} cy={LENS.y} r={r} /></clipPath>
          <g clipPath="url(#lensaBuka)"><World cam={cam} now={held} amb={amb} id="tempatDalam" /></g>
          <LensRing x={LENS.x} y={LENS.y} r={r} o={1 - smooth((lu - 0.6) / 0.4)} />
        </>
      ) : <World cam={cam} now={held} amb={amb} id="tempatLuar" />}
      {hook > 0 && (
        <g>
          <g opacity={hook}><TickingBackdrop amb={amb} /></g>
          <g opacity={Math.min(1, hook * 1.6)} transform={`translate(${HERO.x} ${HERO.y}) scale(${1 + (1 - hook) * 0.35}) translate(${-HERO.x} ${-HERO.y})`}><HookKasur hc={hookClock(now)} amb={amb} /></g>
        </g>
      )}
      <Whip now={now} />
      {(hookBeat || outro) && <HookText now={now} />}
      {tw && topO > 0 && <g opacity={topO}><TopText key={beat.id} kicker={KICKER[beat.id]} headline={beat.text} t={now - tw[0]} /></g>}
      {!hookBeat && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
