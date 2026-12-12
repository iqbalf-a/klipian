/* Baca di tempat gelap bikin mata minus?: look 2d (B28), the fact told straight (no story), built to the voice (B88), 31.64 s, no sting (B132). Sourced:
   ZEISS (no evidence that reading in dim light damages the eyes; the ciliary muscle works harder, the eyes tire, go red, the head aches; they recover
   with rest), University of Utah Health (dim light will not hurt the eyes), Harvard Health (dim light tires the eyes), National Eye Institute (myopia:
   the eyeball grows too long and light focuses in front of the retina; children who spend more time outdoors are less often nearsighted).
   Places (B75): the blanket tent with the flashlight, the lens into the eye, the eye-test room with the eyeball model, the football field (plan.ts,
   places.tsx). The hook is the boy's face over a big open book in the dark on a texture of faint printed letters (B95); he squints on "minus" and
   lowers the book with one brow up on "Kata siapa?"; it fades into the tent and comes back with the claim over the last 0.5 s (B41).
   One text at a time besides the caption: the top text shows at the start of a beat, on a plain dark board in the tent and the lens (B37, B57), and
   leaves before a tag, the chip or the stamp. Objects have no faces (B44). Ambient motion runs on the loop phase (B29). Two tones per part, no outlines. */
import React from "react";
import { BLACK, CaptionLayer, G1, ISO, LAB, SKIN_A, SKIN_B, StoryVideo, TopText, WHITE, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { BREATH, HERO, LENS, PLACE, S, W, camAt, hookAt, hookClock } from "./plan.ts";
import { Chip, HookText, HurufBackdrop, IrisRing, Stamp, Whip, smooth, win } from "./bits.tsx";
import { LapanganPlace, MataPlace, PeriksaPlace, TendaPlace } from "./places.tsx";
import { Buku, KepalaAnak, blinkAt, type Wajah } from "./cast.tsx";

export const story = storyJson as unknown as StoryT;

const WIDTH = 1080, HEIGHT = 1920;
/** When each beat's top text shows (seconds into the video) and whether it sits on the dark board: gone before a tag, the chip or the stamp comes. */
const TOP_WIN: Record<string, [number, number, boolean]> = {
  otot: [S.otot + 0.05, 6.7, true], lelah: [S.lelah + 0.1, 13.5, true], hasil: [16.35, 18.2, true], minus: [S.minus + 0.05, 24.45, false], luar: [S.luar + 0.05, 30.35, false],
};
const PLACES = [{ x: PLACE.tenda, C: TendaPlace }, { x: PLACE.mata, C: MataPlace }, { x: PLACE.periksa, C: PeriksaPlace }, { x: PLACE.lapangan, C: LapanganPlace }];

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

/** The hook hero on the hook's own time (hc: the video time in the hook, a run-up from -0.7 to 0 in the outro): the boy's big head over a big open book
 *  held by both hands, lit from below by the flashlight; he reads (still round frame 0, so the loop seam holds, B41), squints on "minus" and on
 *  "Kata siapa?" lowers the book, one brow up, a crooked mouth, eyes on the camera. */
const HH = 600, HX = HERO.x, HY = 930;
const HookHero: React.FC<{ hc: number; amb: number }> = ({ hc, amb }) => {
  const down = smooth((hc - W.kata) / 0.3), lean = smooth((hc - W.minus0) / 0.25) * (1 - down);
  const f: Wajah = hc < W.minus0 ? { mata: "buka", liriky: 0.9, mulut: "datar" } : hc < W.kata ? { mata: "sipit", alis: -0.8, mulut: "datar" } : { mata: "buka", satuAlis: 1, mulut: "miring", lirik: 0.2 };
  const by = HERO.y + 170 * down - 12 * lean, flick = 0.2 + 0.04 * Math.sin(amb * Math.PI * 2 * 37);
  return (
    <g>
      {/* his pyjama shoulders behind the book, cut by the bottom of the frame */}
      <path d={`M ${HX - 360} 1920 Q ${HX - 350} ${HY + 300} ${HX - 180} ${HY + 280} L ${HX + 180} ${HY + 280} Q ${HX + 350} ${HY + 300} ${HX + 360} 1920 Z`} fill={ISO.water[0]} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={HX - 360} y={HY + 360 + i * 110} width={720} height={26} fill={WHITE} opacity={0.75} />)}
      <g transform={`translate(${HX} ${HY + 8 * lean})`}><KepalaAnak H={HH} f={f} blink={hc > 0.6 && blinkAt(amb)} amb={amb} /></g>
      {/* the flashlight's glow from under the book on his face */}
      <ellipse cx={HX} cy={by - 180} rx={380} ry={220} fill={ISO.sun[0]} opacity={flick} />
      <g transform={`translate(${HX} ${by})`}><Buku w={HERO.w} /></g>
      {[-1, 1].map((sd) => <g key={`h${sd}`}><circle cx={HX + sd * (HERO.w / 2 - 14)} cy={by + 40} r={46} fill={SKIN_A} /><circle cx={HX + sd * (HERO.w / 2 - 4)} cy={by + 52} r={26} fill={SKIN_B} opacity={0.45} /></g>)}
    </g>
  );
};

const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props;
  const now = st.beats.slice(0, st.beats.findIndex((b) => b.id === beat.id)).reduce((a, b) => a + b.dur, 0) + t;   // the video's time
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  // the breath before the turn (B71 b): the picture holds still on the dizzy boy until the book slams
  const held = now >= BREATH[0] && now < BREATH[1] ? BREATH[0] : now;
  const amb = loopClock(held, total, 42) / 42;
  const cam = camAt(held), hook = hookAt(now);
  const outro = beat.kind === "outro", hookBeat = beat.kind === "hook";
  const lu = (now - LENS.at) / LENS.dur, opening = lu >= 0 && lu < 1, r = 20 + 1300 * smooth(lu);
  const tw = TOP_WIN[beat.id];
  const topO = tw ? win(now, tw[0], tw[1], 0.25) : 0;
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      <rect width={WIDTH} height={HEIGHT} fill={G1} />
      {opening ? (
        <>
          <World cam={camAt(LENS.at - 0.01)} now={LENS.at - 0.01} amb={amb} id="tempatLuar" />
          <clipPath id="lensaBuka"><circle cx={LENS.x} cy={LENS.y} r={r} /></clipPath>
          <g clipPath="url(#lensaBuka)"><World cam={cam} now={held} amb={amb} id="tempatDalam" /></g>
          <IrisRing x={LENS.x} y={LENS.y} r={r} o={1 - smooth((lu - 0.6) / 0.4)} />
        </>
      ) : <World cam={cam} now={held} amb={amb} id="tempatLuar" />}
      {/* the plain dark board under the top text in the tent (B37, B57) */}
      {tw && tw[2] && topO > 0 && <g opacity={topO}><rect width={WIDTH} height={420} fill={LAB.slate} /><rect y={408} width={WIDTH} height={14} fill={BLACK} /></g>}
      {hook > 0 && (
        <g>
          <g opacity={hook}><HurufBackdrop amb={amb} /></g>
          <g opacity={Math.min(1, hook * 1.6)} transform={`translate(${HERO.x} ${HERO.y}) scale(${1 + (1 - hook) * 0.35}) translate(${-HERO.x} ${-HERO.y})`}><HookHero hc={hookClock(now)} amb={amb} /></g>
        </g>
      )}
      {/* the verdict and the one phrase on screen (B9, B45) */}
      <Stamp x={540} y={330} a={W.tidak - 0.03} out={22.85} now={now} />
      <Chip x={540} y={800} key1="jarang" rest="minus" a={W.jarang - 0.05} out={S.outro + 0.01} now={now} />
      <Whip now={now} />
      {(hookBeat || outro) && <HookText now={now} />}
      {tw && topO > 0 && <g opacity={topO}><TopText key={beat.id} kicker={beat.kicker} headline={beat.headline ?? beat.text} t={now - tw[0]} onDark={tw[2]} /></g>}
      {!hookBeat && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
