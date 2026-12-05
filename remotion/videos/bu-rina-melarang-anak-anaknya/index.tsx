/* Bu Rina melarang anak-anaknya menahan bersin — look 2d (B28), a dongeng (klipian intip profile), built to the voice (B88), 143 s. The story is made up; the fact is a real case
   report (BMJ Case Reports 2018, via EurekAlert): a 34-year-old man pinched his nose and shut his mouth to hold a strong sneeze, tore the back of his throat, could hardly
   swallow or speak, was fed through a tube for seven days; the doctors call it a dangerous manoeuvre, and it is rare.
   Places (B73, B75): Yoga's head close up, a three-panel comic strip, Bu Rina's kitchen, the school field, the UKS room, a cut-away lens of a throat, a hospital room. The hook
   is Yoga's bust holding a sneeze on a texture of his school shirt (B95); as it fades the camera is already on the kulkas door; for the loop (B41) the bust and the shirt
   come back and the claim fades back in over the last 0.5 s. Objects have no faces (B44). Ambient motion runs on the loop clock (B29). Two tones per part, no outlines. */
import React from "react";
import { CaptionLayer, G4, StoryVideo, TopText, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { HERO, PLACE, ambTime, camAt, hookAt } from "./plan.ts";
import { HookText, ShirtBackdrop, Wipe } from "./bits.tsx";
import { PINCH_B, Person, YOGA } from "./cast.tsx";
import { Dapur, Kepala, Panel } from "./home.tsx";
import { Lapangan, Uks } from "./school.tsx";
import { Rs, Tenggorokan } from "./case.tsx";

export const story = storyJson as unknown as StoryT;

const WIDTH = 1080, HEIGHT = 1920;
const KICKER: Record<string, string> = {
  kulkas: "ATURAN RUMAH", yoga: "SI SULUNG", diam: "TIAP HARI", tanda: "TANDA ANEH", tantang: "TANTANGAN", tasya: "SI BUNGSU", upacara: "SENIN PAGI",
  tahan: "SEKUAT TENAGA", hp: "DI UKS", fakta: "KASUS NYATA", rawat: "DI RUMAH SAKIT", siku: "SENIN BERIKUTNYA",
};
const PLACES = [
  { x: PLACE.kepala, C: Kepala }, { x: PLACE.panel, C: Panel }, { x: PLACE.dapur, C: Dapur }, { x: PLACE.lapangan, C: Lapangan },
  { x: PLACE.uks, C: Uks }, { x: PLACE.tenggorokan, C: Tenggorokan }, { x: PLACE.rs, C: Rs },
];

/** The hook hero: Yoga's bust holding a sneeze in, about 800 px wide. `hk` is the hook's own time, the same at frame 0 and in the outro (the loop). */
const Bust: React.FC<{ hk: number; amb: number }> = ({ hk, amb }) => {
  const H = 2600, u = H / 7.4, beat = 0.5 + 0.5 * Math.sin(hk * 5.2);
  return (
    <g transform={`translate(${2 * Math.sin(hk * 61) * beat} ${1150 + 6.55 * u})`}>
      <Person o={YOGA} H={H} amb={amb} seed={8} f={{ squeeze: 1, puff: 0.65 + 0.25 * beat, strain: 0.45 + 0.2 * beat, mouth: "press" }} p={{ b: PINCH_B }} />
      {[-1, 1].map((s) => [0, 1].map((i) => { const q = (hk * 1.4 + i / 2) % 1; return <path key={`${s}${i}`} d={`M ${s * (360 + q * 80)} ${-6.55 * u - 60 - q * 30} q ${s * 30} ${60 + q * 30} 0 ${120 + q * 60}`} fill="none" stroke={G4} strokeWidth={14} strokeLinecap="round" opacity={(1 - q) * 0.9} />; }))}
    </g>
  );
};

const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props, now = props.clock;
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  const tw = ambTime(now), amb = loopClock(tw, total, 60) / 60;
  const cam = camAt(now), hook = hookAt(now);
  const outro = beat.kind === "outro", hookBeat = beat.kind === "hook", sting = beat.kind === "sting";
  const tx = `translate(${WIDTH / 2} ${HEIGHT / 2}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`;
  const half = 540 / cam.z + 560;
  const near = (x: number) => Math.abs(cam.x - (x + 540)) < half;
  const hk = now < 20 ? now : 0;                                   // the hook's bust keeps the state of frame 0 in the outro (B41)
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      <rect width={WIDTH} height={HEIGHT} fill={G4} />
      <clipPath id="ruangBuRina"><rect x={0} y={-600} width={1080} height={3200} /></clipPath>
      <g transform={tx}>
        {PLACES.map(({ x, C }, i) => near(x) && <g key={i} transform={`translate(${x} 0)`} clipPath="url(#ruangBuRina)"><C now={now} amb={amb} camX={cam.x} /></g>)}
      </g>
      {hook > 0 && (
        <g>
          <g opacity={hook}><ShirtBackdrop amb={amb} /></g>
          <g opacity={Math.min(1, hook * 1.6)} transform={`translate(${HERO.x} 0) scale(${1 + (1 - hook) * 0.35}) translate(0 ${(1 - hook) * -120})`}><Bust hk={hk} amb={amb} /></g>
        </g>
      )}
      <Wipe now={now} />
      {(hookBeat || outro) && <HookText now={now} />}
      {!hookBeat && !outro && !sting && <TopText key={beat.id} kicker={KICKER[beat.id]} headline={beat.text} t={t} />}
      {!hookBeat && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
