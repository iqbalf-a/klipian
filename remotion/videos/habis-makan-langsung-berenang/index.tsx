/* Habis makan langsung berenang?: look 2d (B28), the fact told straight (no story), built to the voice (B88), 33.74 s, no sting (B132).
   Sourced: the American Red Cross Scientific Advisory Council review "Eating Before Swimming" (Chambers, Quan, Wernicke, Markenson; International
   Journal of Aquatic Research and Education, 2011): eating before swimming is not a contributing risk for drowning and can be dismissed as a myth;
   the Red Cross page on the myth (swimming within an hour of eating does not raise the risk of drowning, for adults or children; no major body
   advises waiting); The Conversation, "Monday's medical myth: wait 30 minutes after eating before you swim" (2012: we have enough blood for
   digestion and the muscles; cramps come with fatigue and too little fluid; a full stomach can feel uncomfortable or make you sick).
   Places (B75): the review room, the body map, the lane end, the family pool (plan.ts, places.tsx). The hook is the boy at the water's surface with
   a drumstick, on a texture of deep pool water (B95); it fades into the review room and comes back with the claim over the last 0.5 s (B41).
   One text at a time besides the caption: the top text shows at the start of a beat and leaves before a label or the tape (B179 a: no top text
   repeats a label's words). Objects have no faces (B44). Ambient motion runs on the loop phase (B29). Two tones per part, no outlines. */
import React from "react";
import { CaptionLayer, ISO, RED, SKIN_A, StoryVideo, THEMES, TopText, WHITE, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { BREATH, HERO, PLACE, S, W, camAt, hookAt, hookClock } from "./plan.ts";
import { DalamBackdrop, HookText, TAU, Whip, hash, lerp, smooth, win } from "./bits.tsx";
import { Kepala, PahaAyam, Tangan } from "./cast.tsx";
import { ArsipPlace, KolamPlace, LintasanPlace, TubuhPlace } from "./places.tsx";

export const story = storyJson as unknown as StoryT;

const WIDTH = 1080, HEIGHT = 1920;
/** When each beat's top text shows (seconds into the video): gone before a label or the tape comes (one text at a time), and while it shows the
 *  band behind it (screen y 150 to 560) stays plain (B170 a). */
const TOP_WIN: Record<string, [number, number]> = {
  kajian: [S.kajian + 0.05, 7.4], darah: [S.darah + 0.05, 15.0], kram: [S.kram + 0.05, 21.4], santai: [S.santai + 0.05, 29.9],
};
const PLACES = [{ x: PLACE.arsip, C: ArsipPlace }, { x: PLACE.tubuh, C: TubuhPlace }, { x: PLACE.lintasan, C: LintasanPlace }, { x: PLACE.kolam, C: KolamPlace }];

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
 *  B41): the boy at the surface, his drumstick raised; he bites it on "makan", chews and paddles; on "kram" he winces (red marks at his shoulder);
 *  on "tenggelam" he sinks to his nose with bubbles; on "Benar begitu?" he bobs back up and looks up, doubtful. */
const HookHero: React.FC<{ hc: number; amb: number }> = ({ hc, amb }) => {
  const h = Math.max(0, hc), surf = 1260;
  const gigit = smooth((h - W.makan0) / 0.2), bawa = win(h, W.makan0 - 0.1, 1.3, 0.12);
  const turun = smooth((h - W.tenggelam0) / 0.45) * (1 - smooth((h - W.benar) / 0.3)), dy = turun * 230 + Math.sin(amb * TAU * 9) * 6;
  const f = h >= W.benar ? { mulut: "ragu" as const, liriky: -1, lirik: 0.6 } : h >= W.kram0 ? { mulut: "meringis" as const, mata: "sipit" as const } : h >= 1.15 && h < 2.3 ? { mulut: "kunyah" as const } : { mulut: "senyum" as const };
  const tangan = { x: lerp(860, 660, bawa), y: lerp(860, 1020, bawa) + dy }, kayuh = h > W.langsung && h < W.kram0 ? Math.sin((h - W.langsung) * 14) * 40 : 0;
  return (
    <g>
      <g transform={`translate(0 ${dy})`}>
        <rect x={HERO.x - 290} y={surf - 40} width={580} height={500} rx={160} fill={SKIN_A} />
        <line x1={HERO.x - 260} y1={surf + 120} x2={200} y2={surf - 40 + kayuh} stroke={SKIN_A} strokeWidth={90} strokeLinecap="round" />
        <Tangan at={{ x: 190, y: surf - 60 + kayuh }} u={340} dir={-120} />
        <g transform={`translate(${HERO.x} ${HERO.y})`}><Kepala H={600} rambut="keriting" kacamata f={f} blink={((amb * 31 + 0.5) % 1) < 0.02} /></g>
      </g>
      <line x1={HERO.x + 250} y1={surf + 120 + dy} x2={tangan.x} y2={tangan.y + 60} stroke={SKIN_A} strokeWidth={90} strokeLinecap="round" />
      <g transform={`translate(${tangan.x + 60} ${tangan.y - 150}) rotate(${-10 - 30 * bawa})`}><PahaAyam w={330} gigit={gigit} /></g>
      <Tangan at={tangan} u={340} dir={-80} />
      {h >= W.kram0 && h < W.tenggelam0 + 0.3 && [0, 1, 2].map((i) => { const x = 250 + i * 34, y = 1130 + i * 26, o = 0.5 + 0.5 * Math.sin(h * 18 + i); return <path key={i} d={`M ${x} ${y} l 22 -24 l 14 24 l 22 -24`} fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={o} />; })}
      {/* the water over him: lighter than the deep backdrop, with its wavy surface */}
      <path d={`M 0 ${surf} ${Array.from({ length: 10 }, (_, i) => `Q ${i * 120 + 60} ${surf + (i % 2 ? 18 : -18) + Math.sin(amb * TAU * 7 + i) * 6} ${(i + 1) * 120} ${surf}`).join(" ")} L 1080 1920 L 0 1920 Z`} fill={ISO.water[0]} opacity={0.85} />
      {turun > 0.05 && Array.from({ length: 10 }, (_, i) => { const q = ((h - W.tenggelam0) * 1.4 + hash(i)) % 1; return <circle key={i} cx={HERO.x - 140 + hash(i + 3) * 280} cy={surf + 40 - q * 300} r={10 + hash(i + 7) * 16} fill="none" stroke={WHITE} strokeWidth={5} opacity={turun * (1 - q)} />; })}
    </g>
  );
};

const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props;
  const now = st.beats.slice(0, st.beats.findIndex((b) => b.id === beat.id)).reduce((a, b) => a + b.dur, 0) + t;   // the video's time
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  // the breath before the turn (B71 b): the pool holds still from the whip's landing until "Jadi"
  const held = now >= BREATH[0] && now < BREATH[1] ? BREATH[0] : now;
  const amb = loopClock(held, total, 42) / 42;
  const cam = camAt(held), hook = hookAt(now);
  const outro = beat.kind === "outro", hookBeat = beat.kind === "hook";
  const tw = TOP_WIN[beat.id];
  const topO = tw ? win(now, tw[0], tw[1], 0.25) : 0;
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      <rect width={WIDTH} height={HEIGHT} fill={THEMES.mint.wall} />
      <World cam={cam} now={held} amb={amb} id="tempat" />
      {hook > 0 && (
        <g>
          <g opacity={hook}><DalamBackdrop amb={amb} /></g>
          <g opacity={Math.min(1, hook * 1.6)} transform={`translate(${HERO.x} ${HERO.y}) scale(${1 + (1 - hook) * 0.35}) translate(${-HERO.x} ${-HERO.y})`}><HookHero hc={hookClock(now)} amb={amb} /></g>
        </g>
      )}
      <Whip now={now} />
      {(hookBeat || outro) && <HookText now={now} />}
      {tw && topO > 0 && <g opacity={topO}><TopText key={beat.id} kicker={beat.kicker} headline={beat.headline ?? beat.text} t={now - tw[0]} /></g>}
      {!hookBeat && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
