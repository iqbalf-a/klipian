/* Nonton TV terlalu dekat?: look 2d (B28), the fact told straight (no story), built to the voice (B88), 37.46 s, no sting (B132).
   Sourced: Scientific American, "You'll Go Blind: Does Watching Television Close-Up Really Harm Eyesight?" (EarthTalk, 2010: the myth dates from
   the 1960s, when General Electric sold colour sets that gave off far more radiation than was safe, and recalled and repaired them; sets made
   after 1968 have no such problem; close viewing causes no physical damage, only strain and tiredness; a child who sits close may be short-
   sighted); the American Academy of Ophthalmology's vision myths page (sitting close may strain the eyes but does not damage vision; children
   focus up close better than adults; sitting close can be a sign of short sight); the National Eye Institute as quoted by CBS News (2020: no
   scientific evidence that sitting close to the set is bad for the eyes).
   Places (B75): the 1960s shop, the clinic waiting room, the living room, the eye check room (plan.ts, places.tsx). The hook is the boy's face
   lit by a set at night (B95); it fades into the shop and comes back with the claim over the last 0.5 s (B41).
   One text at a time besides the caption: the top text shows at the start of a beat and leaves before a label or the stamp (B179 a). Objects
   have no faces (B44). Ambient motion runs on the loop phase (B29). Two tones per part, no outlines. */
import React from "react";
import { CaptionLayer, ISO, SKIN_A, StoryVideo, WHITE, THEMES, TopText, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { BREATH, HERO, PLACE, S, W, camAt, hookAt, hookClock } from "./plan.ts";
import { HookText, MalamBackdrop, TAU, Whip, smooth, win } from "./bits.tsx";
import { Kepala, TvDatar } from "./cast.tsx";
import { KlinikPlace, PeriksaPlace, RuangPlace, TokoPlace } from "./places.tsx";

export const story = storyJson as unknown as StoryT;

const WIDTH = 1080, HEIGHT = 1920;
/** When each beat's top text shows (seconds into the video): gone before a label or the stamp comes (one text at a time), and while it shows
 *  the band behind it (screen y 150 to 560) stays plain (B170 a). */
const TOP_WIN: Record<string, [number, number]> = {
  asal: [S.asal + 0.05, 6.9], layar: [S.layar + 0.05, 15.2], anak: [S.anak + 0.05, 21.9], periksa: [34.3, 35.2],
};
const PLACES = [{ x: PLACE.toko, C: TokoPlace }, { x: PLACE.klinik, C: KlinikPlace }, { x: PLACE.ruang, C: RuangPlace }, { x: PLACE.periksa, C: PeriksaPlace }];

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
 *  B41): the boy's face right at the edge of a lit set at night, smiling at the picture; on "terlalu dekat" he leans in closer; on "matanya" thick
 *  glasses drop onto his nose and his eyes shrink behind them; on "Benar begitu?" he turns to us, doubtful. */
const HookHero: React.FC<{ hc: number; amb: number }> = ({ hc, amb }) => {
  const h = Math.max(0, hc);
  const condong = smooth((h - W.terlalu0) / 0.4) * (1 - smooth((h - W.benar) / 0.35)), kaca = smooth((h - W.matanya0) / 0.25);
  const toleh = smooth((h - W.benar) / 0.3);
  const f = toleh > 0.5 ? { mulut: "ragu" as const, alis: 1 } : kaca > 0.5 ? { mulut: "o" as const, lirik: 1, alis: 0.6 } : { mulut: "lebar" as const, lirik: 1, liriky: -0.2 };
  const x = HERO.x - 20 + 60 * condong, y = HERO.y;
  return (
    <g>
      <TvDatar x={740} y={600} w={620} h={820} amb={amb} id="hook-gambar" kaki={false} />
      <g transform={`translate(0 ${Math.sin(amb * TAU * 11) * 5})`}>
        <path d={`M ${x - 330} 1920 L ${x - 300} 1500 Q ${x - 290} 1400 ${x - 180} 1390 L ${x + 180} 1390 Q ${x + 290} 1400 ${x + 300} 1500 L ${x + 330} 1920 Z`} fill={ISO.brass[0]} />
        {[1530, 1660, 1790].map((yy) => <rect key={yy} x={x - 330} y={yy} width={660} height={50} fill={ISO.leaf[1]} />)}
        <rect x={x - 70} y={1300} width={140} height={110} fill={SKIN_A} />
        <g transform={`translate(${x} ${y}) scale(${1 + 0.06 * condong})`}>
          <Kepala H={560} siapa="bocah" f={f} blink={(((amb * 29 + 0.5) % 1) < 0.025)} kacamata={kaca} />
        </g>
      </g>
      <rect x={740} y={600} width={340} height={820} fill={WHITE} opacity={0.06 + 0.05 * Math.sin(amb * TAU * 17)} />
    </g>
  );
};

const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props;
  const now = st.beats.slice(0, st.beats.findIndex((b) => b.id === beat.id)).reduce((a, b) => a + b.dur, 0) + t;   // the video's time
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  // the breath before the turn (B71 b): the warning sign holds still from the camera's landing until "Jadi"
  const held = now >= BREATH[0] && now < BREATH[1] ? BREATH[0] : now;
  const amb = loopClock(held, total, 42) / 42;
  const cam = camAt(held), hook = hookAt(now);
  // the hook's own ambient phase: from the hook clock, so the first and the last frame are the same picture (B41 loop seam)
  const hamb = Math.max(0, hookClock(now)) / 40;
  const outro = beat.kind === "outro", hookBeat = beat.kind === "hook";
  const tw = TOP_WIN[beat.id];
  const topO = tw ? win(now, tw[0], tw[1], 0.25) : 0;
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      <rect width={WIDTH} height={HEIGHT} fill={THEMES.cream.wall} />
      <World cam={cam} now={held} amb={amb} id="tempat" />
      {hook > 0 && (
        <g>
          <g opacity={hook}><MalamBackdrop amb={hamb} /></g>
          <g opacity={Math.min(1, hook * 1.6)} transform={`translate(${HERO.x} ${HERO.y}) scale(${1 + (1 - hook) * 0.35}) translate(${-HERO.x} ${-HERO.y})`}><HookHero hc={hookClock(now)} amb={hamb} /></g>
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
