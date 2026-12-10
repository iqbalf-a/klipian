/* Cabut satu uban, tumbuh tujuh: look 2d (B28), the fact told straight (no story), built to the voice (B88), 42.34 s, no sting (B132). Sourced: UAMS
   Health (one hair grows per follicle; pulling a grey hair only gets a new grey hair in its place, not ten; plucking can traumatise the follicle),
   UT Austin Think Twice (plucking one grey hair does not affect the follicles round it; the plucked follicle may grow back thinner or not at all),
   Cleveland Clinic (hair turns grey as the follicles' melanocytes make less melanin).
   Places (B75): the bedroom with the hand mirror, the cut through the scalp, the lens into one follicle's bulb, the living-room wall of photos (plan.ts,
   places.tsx). The hook is the father's head, big, a grey hair pulled out by tweezers, seven ghost hairs sprouting round it on "tumbuh tujuh" and
   popping on "cuma mitos", on a pale texture of hair strands (B95); it fades into the bedroom and comes back with the claim over the last 0.5 s (B41).
   One text at a time besides the caption: the top text shows at the start of a beat and leaves before a tag or a chip comes. Objects have no faces
   (B44). Ambient motion runs on the loop clock (B29). Two tones per part, no outlines. */
import React from "react";
import { CaptionLayer, G1, G3, G4, LAB, SKIN_A, SKIN_B, StoryVideo, TopText, WHITE, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { BREATH, HERO, LENS, PLACE, S, W, camAt, hookAt, hookClock } from "./plan.ts";
import { Chip, HairBackdrop, Helai, HookText, LensRing, Stamp, Whip, smooth, win } from "./bits.tsx";
import { CerminPlace, FotoPlace, KulitPlace, LensaPlace } from "./places.tsx";
import { Kepala, Pinset, ubanRoot, type Wajah } from "./cast.tsx";

export const story = storyJson as unknown as StoryT;

const WIDTH = 1080, HEIGHT = 1920;
/** When each beat's top text shows (seconds into the video): gone before a tag, a chip or the stamp comes (one text at a time). */
const TOP_WIN: Record<string, [number, number]> = {
  folikel: [S.folikel + 0.05, 6.2], pigmen: [11.65, 12.75], umur: [S.umur + 0.08, 20.0], hasil: [26.35, 27.65], tips: [S.tips + 0.1, 34.4],
};
const PLACES = [{ x: PLACE.cermin, C: CerminPlace }, { x: PLACE.kulit, C: KulitPlace }, { x: PLACE.lensa, C: LensaPlace }, { x: PLACE.foto, C: FotoPlace }];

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

/** The hook hero on the hook's own clock (hc: the video time in the hook, a run-up from -0.7 to 0 in the outro): the father's head, big; the tweezers
 *  come in from the left and pull the grey hair at his temple (frame 0 catches it mid-pull, stretched); it snaps out at 0.4 and is carried off; on
 *  "tumbuh tujuh" seven dashed ghost hairs sprout along his hairline, they wobble and pop on "cuma mitos". */
const HH = 660, CX = HERO.x, CY = HERO.y;
const HookHero: React.FC<{ hc: number }> = ({ hc }) => {
  const pull = smooth((hc + 1.0) / 1.6), gone = hc >= 0.4;   // slow round frame 0, so the loop seam holds (B41)
  const root = { x: CX + ubanRoot(HH).x, y: CY + ubanRoot(HH).y }, out = smooth((hc - 0.4) / 0.8);
  const t1 = { x: root.x - 30 - 40 * pull, y: root.y - 170 - 170 * Math.min(1, pull) };      // the hair stretched up and out toward the tweezers
  const tip = gone ? { x: t1.x - 220 * out, y: t1.y - 260 * out } : t1;
  const hand = { x: tip.x - 110, y: tip.y + 190 };
  const ghosts = hc > W.tumbuh - 0.05 && hc < W.cuma + 0.35;
  const gone2 = smooth((hc - W.cuma) / 0.3);
  const f: Wajah = hc < 0.6 ? { mulut: "meringis", alis: 1, lirik: -1 } : ghosts ? { mulut: "o", mata: "kaget", alis: 1.3, liriky: -1 } : { mulut: "senyum", lirik: -0.5 };
  const R = HH / 2, rx = R * 1.1;
  return (
    <g>
      {/* his shoulders in the white vest, cut by the bottom of the frame */}
      <path d={`M ${CX - 470} 1920 Q ${CX - 460} ${CY + 330} ${CX - 230} ${CY + 300} L ${CX + 230} ${CY + 300} Q ${CX + 460} ${CY + 330} ${CX + 470} 1920 Z`} fill={WHITE} />
      <path d={`M ${CX + 120} ${CY + 300} L ${CX + 230} ${CY + 300} Q ${CX + 460} ${CY + 330} ${CX + 470} 1920 L ${CX + 260} 1920 Z`} fill={G4} />
      <g transform={`translate(${CX} ${CY})`}><Kepala H={HH} f={f} grey={0.12} umur={0.6} /></g>
      {!gone && <g strokeLinecap="round" fill="none"><path d={`M ${root.x} ${root.y} Q ${root.x + 30} ${(root.y + t1.y) / 2} ${t1.x} ${t1.y}`} stroke={G3} strokeWidth={15} /><path d={`M ${root.x} ${root.y} Q ${root.x + 30} ${(root.y + t1.y) / 2} ${t1.x} ${t1.y}`} stroke={WHITE} strokeWidth={10} /></g>}
      {ghosts && [0.1, 0.2, 0.3, 0.45, 0.6, 0.72, 0.84].map((q, i) => {
        const a = -Math.PI * (0.92 - q * 0.84), x = CX + Math.cos(a) * rx * 0.98, y = CY + Math.sin(a) * R * 1.06 - R * 0.06;
        const g = smooth((hc - (W.tumbuh + i * 0.05)) / 0.3);
        return (
          <g key={i} opacity={1 - gone2} transform={`translate(${x} ${y}) scale(${1 - 0.5 * gone2}) translate(${-x} ${-y})`}>
            <Helai x={x} y={y} len={150 * g} lean={Math.cos(a) * 80} bend={18 * Math.sin(hc * 9 + i)} w={13} c={WHITE} dash />
            {gone2 > 0 && <circle cx={x + Math.cos(a) * 60} cy={y - 90} r={18 + 26 * gone2} fill={WHITE} opacity={0.7 * (1 - gone2)} />}
          </g>
        );
      })}
      <Pinset hand={hand} tip={tip} shut={1} s={2.1} />
      {gone && <g><Helai x={tip.x} y={tip.y + 6} len={110} lean={-30} bend={16} w={11} c={WHITE} shade={G1} /><circle cx={tip.x} cy={tip.y + 6} r={10} fill={G4} /></g>}
      {/* his forearm and hand on the tweezers, coming in from the left edge */}
      <line x1={hand.x - 420} y1={hand.y + 330} x2={hand.x - 10} y2={hand.y + 12} stroke={SKIN_B} strokeWidth={96} strokeLinecap="round" />
      <line x1={hand.x - 430} y1={hand.y + 318} x2={hand.x - 22} y2={hand.y} stroke={SKIN_A} strokeWidth={70} strokeLinecap="round" />
      <circle cx={hand.x} cy={hand.y} r={56} fill={SKIN_A} />
      <circle cx={hand.x + 16} cy={hand.y + 16} r={32} fill={SKIN_B} opacity={0.45} />
    </g>
  );
};

const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props;
  const now = st.beats.slice(0, st.beats.findIndex((b) => b.id === beat.id)).reduce((a, b) => a + b.dur, 0) + t;   // the video's time
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  // the breath before the turn (B71 b): the picture holds still on the man at the mirror until the pluck
  const held = now >= BREATH[0] && now < BREATH[1] ? BREATH[0] : now;
  const amb = loopClock(held, total, 42) / 42;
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
          <World cam={camAt(LENS.at - 0.01)} now={LENS.at - 0.01} amb={amb} id="tempatLuar" />
          <clipPath id="lensaBuka"><circle cx={LENS.x} cy={LENS.y} r={r} /></clipPath>
          <g clipPath="url(#lensaBuka)"><World cam={cam} now={held} amb={amb} id="tempatDalam" /></g>
          <LensRing x={LENS.x} y={LENS.y} r={r} o={1 - smooth((lu - 0.6) / 0.4)} />
        </>
      ) : <World cam={cam} now={held} amb={amb} id="tempatLuar" />}
      {/* in the lens the hair runs up off the frame: it goes behind a plain board under the top text (B37, B57) */}
      {now > 11.45 && now < 17.95 && <g opacity={win(now, 11.45, 17.8, 0.15)}><rect width={WIDTH} height={420} fill={LAB.slate} /><rect y={408} width={WIDTH} height={14} fill={G1} /></g>}
      {hook > 0 && (
        <g>
          <g opacity={hook}><HairBackdrop amb={amb} /></g>
          <g opacity={Math.min(1, hook * 1.6)} transform={`translate(${HERO.x} ${HERO.y}) scale(${1 + (1 - hook) * 0.35}) translate(${-HERO.x} ${-HERO.y})`}><HookHero hc={hookClock(now)} /></g>
        </g>
      )}
      {/* the spoken numbers (B45) and the verdict */}
      <Chip x={290} y={1450} num="1" word="folikel" a={W.satuF} out={10.85} now={now} />
      <Chip x={790} y={1450} num="1" word="helai" a={W.satuH} out={10.85} now={now} />
      <Chip x={790} y={560} num="1" word="helai" a={W.satu3} out={31.55} now={now} />
      <Stamp x={540} y={620} a={W.putih2} out={32.3} now={now} />
      <Chip x={300} y={470} num="1" word="dicabut" a={W.satu4} out={41.5} now={now} />
      <Chip x={780} y={470} num="1" word="tumbuh" a={W.satu5} out={41.55} now={now} />
      <Whip now={now} />
      {(hookBeat || outro) && <HookText now={now} />}
      {tw && topO > 0 && <g opacity={topO}><TopText key={beat.id} kicker={beat.kicker} headline={beat.headline ?? beat.text} t={now - tw[0]} onDark={beat.id === "pigmen"} /></g>}
      {!hookBeat && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
