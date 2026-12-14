/* Bayi digundul biar rambutnya tebal?: look 2d (B28), the fact told straight (no story), built to the voice (B88), 31.96 s, no sting (B132).
   Sourced: Scientific American, "Fact or Fiction?: If You Shave or Wax, Your Hair Will Come Back Thicker" (the tapered tip; the 1970 study of five men
   who shaved one leg every week: no difference in width, coarseness or rate of growth), UT Austin Think Twice (a razor cuts at the surface, the
   follicle is untouched, the cut end is blunt) and University of Utah Health (shaving a baby does not make the hair thicker; genetics decide).
   Places (B75): the giant hair, the skin cut open, the lab, the living room (plan.ts, places.tsx). The hook is a baby's head filling the frame, a
   razor gliding over it, on a texture of baby skin with falling fine hairs (B95); it fades into the giant hair and comes back with the claim over the
   last 0.5 s (B41). One text at a time besides the caption: the top text shows at the start of a beat and leaves before a label, a card or the stamp.
   Objects have no faces (B44). Ambient motion runs on the loop phase (B29). Two tones per part, no outlines. */
import React from "react";
import { CaptionLayer, G1, ISO, SKIN_A, SKIN_B, StoryVideo, TopText, WHITE, YELLOW, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { BREATH, HERO, PLACE, S, W, camAt, hookAt, hookClock } from "./plan.ts";
import { Card, HookText, KulitBackdrop, Stamp, Whip, hash, smooth, win } from "./bits.tsx";
import { Kepala, Pisau, Tangan } from "./cast.tsx";
import { HelaiPlace, KulitPlace, LabPlace, RumahPlace } from "./places.tsx";

export const story = storyJson as unknown as StoryT;

const WIDTH = 1080, HEIGHT = 1920;
/** When each beat's top text shows (seconds into the video): gone before a label, a card or the stamp comes (one text at a time). */
const TOP_WIN: Record<string, [number, number]> = {
  kasar: [S.kasar + 0.05, 5.45], akar: [S.akar + 0.05, 11.25], uji: [S.uji + 0.05, 16.85], bawaan: [S.bawaan + 0.05, 27.8],
};
const PLACES = [{ x: PLACE.helai, C: HelaiPlace }, { x: PLACE.kulit, C: KulitPlace }, { x: PLACE.lab, C: LabPlace }, { x: PLACE.rumah, C: RumahPlace }];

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
 *  B41): the baby's head filling the frame with fine fuzz, his yellow romper below; from "digundul" a razor held by a grown-up's hand (the arm from
 *  the right edge, the whole hand round the handle, B166) glides over the top of his head from right to left, the fuzz behind it gone, the bits
 *  falling; he looks up at it; on "Benar begitu?" the bald head gleams and he tips his head with an "o". */
const HookHero: React.FC<{ hc: number }> = ({ hc }) => {
  const h = Math.max(0, hc), cx = HERO.x, cy = HERO.y, Hh = HERO.w / 1.1, R = Hh / 2, rx = R * 1.1;
  const sweep = smooth((h - W.digundul) / 1.55);                     // 0 at the right edge of the head, 1 at the left
  const leave = smooth((h - 2.1) / 0.4);
  const dxr = lerpN(rx * 0.92, -rx * 0.92, sweep), ry = -R * Math.sqrt(Math.max(0, 1 - (dxr / rx) ** 2)) * 0.98;
  const razor = { x: cx + dxr + leave * 700, y: cy + ry - 4 - leave * 300 };
  const ang = (Math.atan2(R * dxr / rx, rx * Math.sqrt(Math.max(0.0001, 1 - (dxr / rx) ** 2))) * 180) / Math.PI;   // the tangent of the head's top
  const hand = { x: razor.x + 114, y: razor.y - 152 };
  const tip = smooth((h - W.benar) / 0.3), gleam = win(h, W.benar, 3.6, 0.15);
  const f = h >= W.benar ? { mulut: "o" as const, mata: "bulat" as const, liriky: 0 } : h >= W.digundul ? { mulut: "manyun" as const, liriky: -1.4, lirik: (cx + dxr - cx) / rx * 0.8 } : { mulut: "senyum" as const };
  return (
    <g transform={`rotate(${tip * -6} ${cx} 1900)`}>
      {/* the romper and shoulders under the head */}
      <ellipse cx={cx} cy={1980} rx={470} ry={430} fill={YELLOW} />
      <ellipse cx={cx + 160} cy={2000} rx={260} ry={400} fill={ISO.sun[2]} opacity={0.3} />
      <ellipse cx={cx} cy={cy + R * 0.98} rx={R * 0.4} ry={R * 0.12} fill={SKIN_B} />
      <g transform={`translate(${cx} ${cy})`}><Kepala H={Hh} rambut="gundul" bayi f={f} /></g>
      {/* the fuzz: fine strokes over the top of the head, only where the razor has not been yet */}
      {Array.from({ length: 90 }, (_, i) => {
        const a = -Math.PI * (0.06 + 0.88 * hash(i + 3)), rr = 0.8 + hash(i + 9) * 0.17, x = Math.cos(a) * rx * rr, y = Math.sin(a) * R * rr;
        if (x > dxr && sweep > 0) return null;
        return <line key={i} x1={cx + x} y1={cy + y} x2={cx + x * 1.07} y2={cy + y * 1.07 - 6} stroke={G1} strokeWidth={5} strokeLinecap="round" opacity={0.55} />;
      })}
      {gleam > 0 && <g opacity={gleam}>{[0, 1].map((k) => { const x = cx - rx * 0.35 + k * 90, y = cy - R * 0.7 + k * 40, s = 34 - k * 12; return <path key={k} d={`M ${x} ${y - s} Q ${x} ${y} ${x + s} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s} ${y} Q ${x} ${y} ${x} ${y - s} Z`} fill={WHITE} />; })}</g>}
      {/* the falling bits behind the razor */}
      {sweep > 0 && sweep < 1 && Array.from({ length: 12 }, (_, i) => { const q = ((h * 2.4 + hash(i + 5)) % 1), x = razor.x + 30 + hash(i) * 80, y = razor.y + q * 420; return <line key={i} x1={x} y1={y} x2={x + 16} y2={y + 6} stroke={G1} strokeWidth={5} strokeLinecap="round" opacity={1 - q} transform={`rotate(${q * 300 + i * 30} ${x} ${y})`} />; })}
      {/* the razor and the grown-up's arm and hand */}
      {leave < 1 && <g opacity={1 - leave}>
        <line x1={hand.x} y1={hand.y} x2={1300} y2={hand.y - 260} stroke={ISO.water[1]} strokeWidth={110} strokeLinecap="round" />
        <line x1={hand.x + 10} y1={hand.y - 10} x2={1300} y2={hand.y - 270} stroke={ISO.water[2]} strokeWidth={40} strokeLinecap="round" opacity={0.5} />
        <g transform={`translate(${razor.x} ${razor.y}) rotate(${ang * 0.5})`}><Pisau w={200} a={-143} /></g>
        <Tangan at={hand} u={200} dir={-130} />
      </g>}
    </g>
  );
};
const lerpN = (a: number, b: number, u: number) => a + (b - a) * u;

const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props;
  const now = st.beats.slice(0, st.beats.findIndex((b) => b.id === beat.id)).reduce((a, b) => a + b.dur, 0) + t;   // the video's time
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  // the breath before the turn (B71 b): the cards and the men hold from the end of "sama." until "Jadi"
  const held = now >= BREATH[0] && now < BREATH[1] ? BREATH[0] : now;
  const amb = loopClock(held, total, 42) / 42;
  const cam = camAt(held), hook = hookAt(now);
  const outro = beat.kind === "outro", hookBeat = beat.kind === "hook";
  const tw = TOP_WIN[beat.id];
  const topO = tw ? win(now, tw[0], tw[1], 0.25) : 0;
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      <rect width={WIDTH} height={HEIGHT} fill={SKIN_A} />
      <World cam={cam} now={held} amb={amb} id="tempat" />
      {hook > 0 && (
        <g>
          <g opacity={hook}><KulitBackdrop amb={amb} /></g>
          <g opacity={Math.min(1, hook * 1.6)} transform={`translate(${HERO.x} ${HERO.y}) scale(${1 + (1 - hook) * 0.35}) translate(${-HERO.x} ${-HERO.y})`}><HookHero hc={hookClock(now)} /></g>
        </g>
      )}
      {/* the spoken number (B45), the verdict (B9) and the closing phrases */}
      <Card x={400} y={760} key1="5" rest="pria" a={W.lima - 0.03} out={19.5} now={now} />
      <Stamp x={540} y={270} a={W.tidak2 - 0.03} out={26.0} now={now} />
      <Card x={540} y={560} key1="bawaan" rest="orang tua" a={W.bawaan - 0.05} out={W.gundul - 0.05} now={now} fs={64} />
      <Card x={540} y={760} key1="hasilnya" rest="sama" a={W.hasilnya - 0.05} out={S.outro} now={now} />
      <Whip now={now} />
      {(hookBeat || outro) && <HookText now={now} />}
      {tw && topO > 0 && <g opacity={topO}><TopText key={beat.id} kicker={beat.kicker} headline={beat.headline ?? beat.text} t={now - tw[0]} /></g>}
      {!hookBeat && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
