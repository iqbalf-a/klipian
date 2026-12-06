/* Bang Ucok tukang gorengan mengganti minyaknya tiap tiga kali goreng — look 2d (B28), a dongeng (klipian intip profile), built to the voice (B88), 59.28 s.
   The story is made up; the fact is sourced (Foods, MDPI, 2025): long frying at 170 to 190 °C, water from the food and oxygen from the air break the oil down
   (hydrolysis, oxidation, polymerisation); the polar compounds pile up, so the oil thickens, foams, darkens and smokes at a lower temperature.
   Places (B73, B75): Ucok's cart, Jefri's cart across the road, a side cut of Jefri's wajan, the lens into the hot oil (plan.ts, places.tsx). The hook is Ucok's
   wajan of clear oil on a texture of frying oil (B95); it fades into Ucok's cart and comes back with the claim over the last 0.5 s for the loop (B41).
   Objects have no faces (B44). Ambient motion runs on the loop clock (B29). Two tones per part, no outlines. */
import React from "react";
import { CaptionLayer, G4, StoryVideo, TopText, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { HERO, LENS, PLACE, camAt, hookAt } from "./plan.ts";
import { HookText, LensRing, OilBackdrop, TAU, Whip, Wipe, smooth } from "./bits.tsx";
import { Flames, Piece, Wajan, Wisps } from "./props.tsx";
import { JefriPlace, LensaPlace, UcokPlace, WajanPlace } from "./places.tsx";

export const story = storyJson as unknown as StoryT;

const WIDTH = 1080, HEIGHT = 1920;
const KICKER: Record<string, string> = {
  tantang: "DI SEBERANG JALAN", hemat: "WAJAN JEFRI", ramai: "TIAP HARI", tanda: "HARI DEMI HARI", asap: "SABTU SORE", fakta: "TERNYATA", senin: "SENIN PAGI",
};
const PLACES = [{ x: PLACE.ucok, C: UcokPlace }, { x: PLACE.jefri, C: JefriPlace }, { x: PLACE.wajan, C: WajanPlace }, { x: PLACE.lensa, C: LensaPlace }];

type Cam = { z: number; x: number; y: number };
/** The world through a camera: only the places near the frame are drawn, each clipped to its own 1080 px. */
const World: React.FC<{ cam: Cam; now: number; amb: number; id: string }> = ({ cam, now, amb, id }) => {
  const half = 540 / cam.z + 560;
  return (
    <g transform={`translate(${WIDTH / 2} ${HEIGHT / 2}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>
      <clipPath id={id}><rect x={0} y={-700} width={1080} height={4000} /></clipPath>
      {PLACES.map(({ x, C }, i) => Math.abs(cam.x - (x + 540)) < half && <g key={i} transform={`translate(${x} 0)`} clipPath={`url(#${id})`}><C now={now} amb={amb} camX={cam.x} /></g>)}
    </g>
  );
};

/** The hook hero: Ucok's wajan of clear oil, 820 px wide, three pieces bobbing, the flames under it and the heat over it. */
const HookWajan: React.FC<{ amb: number }> = ({ amb }) => (
  <g>
    <Flames cx={HERO.x} y={1318} w={420} amb={amb} n={9} size={1.3} />
    <Wajan cx={HERO.x} rimY={1055} w={HERO.w} amb={amb} seed={4}>
      {(["tahu", "pisang", "bakwan"] as const).map((k, i) => <Piece key={k} kind={k} x={400 + i * 145} y={1080 + (i % 2) * 12 + 4 * Math.sin(amb * TAU * 20 + i)} s={2} rot={i * 35 - 20} />)}
    </Wajan>
    <Wisps x={HERO.x} y={990} w={620} amb={amb} o={0.45} />
  </g>
);

const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props;
  const now = st.beats.slice(0, st.beats.findIndex((b) => b.id === beat.id)).reduce((a, b) => a + b.dur, 0) + t;   // the video's time
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  const amb = loopClock(now, total, 60) / 60;
  const cam = camAt(now), hook = hookAt(now);
  const outro = beat.kind === "outro", hookBeat = beat.kind === "hook", sting = beat.kind === "sting";
  const lu = (now - LENS.at) / LENS.dur, opening = lu >= 0 && lu < 1, r = 20 + 1300 * smooth(lu);
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      <rect width={WIDTH} height={HEIGHT} fill={G4} />
      {opening ? (
        <>
          <World cam={camAt(LENS.at - 0.01)} now={now} amb={amb} id="tempatLuar" />
          <clipPath id="lensaBuka"><circle cx={LENS.x} cy={LENS.y} r={r} /></clipPath>
          <g clipPath="url(#lensaBuka)"><World cam={cam} now={now} amb={amb} id="tempatDalam" /></g>
          <LensRing x={LENS.x} y={LENS.y} r={r} o={1 - smooth((lu - 0.6) / 0.4)} />
        </>
      ) : <World cam={cam} now={now} amb={amb} id="tempatLuar" />}
      {hook > 0 && (
        <g>
          <g opacity={hook}><OilBackdrop amb={amb} /></g>
          <g opacity={Math.min(1, hook * 1.6)} transform={`translate(${HERO.x} ${HERO.y}) scale(${1 + (1 - hook) * 0.35}) translate(${-HERO.x} ${-HERO.y})`}><HookWajan amb={amb} /></g>
        </g>
      )}
      <Whip now={now} />
      <Wipe now={now} />
      {(hookBeat || outro) && <HookText now={now} />}
      {!hookBeat && !outro && !sting && <TopText key={beat.id} kicker={KICKER[beat.id]} headline={beat.text} t={beat.id === "fakta" ? t - LENS.dur : t} onDark={beat.id === "fakta"} />}
      {!hookBeat && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
