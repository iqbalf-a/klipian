/* Bu Tini selalu mengupas tebal kentang yang kehijauan — look 2d (B28), a dongeng (klipian intip profile), built to the voice (B88), 64.56 s, no sting (the
   voice does not say it, B91). The story is made up; the fact is sourced (Purdue Extension, BfR, Health Canada): the green is chlorophyll and harmless, but the
   light that makes it also raises solanine (glycoalkaloids), most in the peel, the eyes and the sprouts; frying hardly lowers it; peel green parts generously and
   keep potatoes in the dark.
   Places (B73, B75): the back porch, the prep room, the front table, the lens into the skin (plan.ts, places.tsx). The hook is a potato being peeled thick on a
   texture of potato skin (B95), the knife already cutting on frame 0; it fades into the porch and comes back with the claim over the last 0.5 s for the loop (B41).
   One text at a time besides the caption (the latest Intip analysis): the top text shows at the start of a beat and leaves before a label comes.
   Objects have no faces (B44). Ambient motion runs on the loop clock (B29). Two tones per part, no outlines. */
import React from "react";
import { CaptionLayer, G4, SKIN_A, SKIN_B, StoryVideo, WHITE, TopText, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { HERO, LENS, PLACE, S, camAt, hookAt } from "./plan.ts";
import { HookText, KulitBackdrop, LensRing, Whip, Wipe, smooth, win } from "./bits.tsx";
import { Kentang, Pisau, Pita } from "./props.tsx";
import { LensaPlace, RacikPlace, TerasPlace, WarungPlace } from "./places.tsx";

export const story = storyJson as unknown as StoryT;

const WIDTH = 1080, HEIGHT = 1920;
const KICKER: Record<string, string> = {
  tantang: "PEGAWAI BARU", buang: "TIAP PAGI", coba: "SABTU", jendela: "PADAHAL", pahit: "SIANGNYA", fakta: "TERNYATA", senin: "SENIN PAGI",
};
/** When each beat's top text shows (seconds into the video): at the start of the beat, gone before a label or a quote comes (one text at a time). */
const TOP_WIN: Record<string, [number, number]> = {
  tantang: [S.tantang, 6.0], buang: [S.buang, 11.8], coba: [S.coba, 18.8], jendela: [S.jendela, 28.6], pahit: [S.pahit, 35.4], fakta: [47.86, 50.9], senin: [S.senin + 0.35, 60.8],
};
const PLACES = [{ x: PLACE.teras, C: TerasPlace }, { x: PLACE.racik, C: RacikPlace }, { x: PLACE.warung, C: WarungPlace }, { x: PLACE.lensa, C: LensaPlace }];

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

/** The hook hero: a big potato held in a left hand, the knife in a right fist cutting a thick ribbon down its right side, the green layer showing in the ribbon
 *  and on the potato; one stroke every 1.24 s on the loop clock, so frame 0 is mid-stroke and the last frame is frame 0 again. */
const HookKentang: React.FC<{ amb: number }> = ({ amb }) => {
  const p = (amb * 52 + 0.55) % 1;
  const ky = 950 + 300 * p, edge = 640;                          // the knife slides down the peel edge
  const fall = p < 0.3 ? smooth(p / 0.3) : 1;
  /** One finger: a capsule from its knuckle to its tip, a crease at the middle joint, a nail at the tip. */
  const jari = (x0: number, y0: number, x1: number, y1: number, w: number, key: string) => {
    const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI, L = Math.hypot(x1 - x0, y1 - y0);
    return (
      <g key={key} transform={`translate(${x0} ${y0}) rotate(${ang})`}>
        <rect x={-w / 2} y={-w / 2} width={L + w / 2} height={w} rx={w / 2} fill={SKIN_A} />
        <rect x={-w / 2} y={w * 0.12} width={L + w / 2} height={w * 0.38} rx={w * 0.19} fill={SKIN_B} opacity={0.55} />
        <rect x={L * 0.48} y={-w * 0.3} width={4} height={w * 0.6} rx={2} fill={SKIN_B} />
        <rect x={L - w * 0.62} y={-w * 0.32} width={w * 0.56} height={w * 0.5} rx={w * 0.2} fill={WHITE} opacity={0.5} />
      </g>
    );
  };
  return (
    <g>
      {/* the ribbon of the last stroke falling away, the left forearm and palm behind the potato */}
      <g opacity={1 - fall} transform={`translate(0 ${fall * 300})`}><Pita x={edge + 6} y={1266} len={440} thick green={1} w={84} /></g>
      <path d="M -80 1700 L 40 1800 L 250 1380 L 120 1300 Z" fill={SKIN_B} />
      <ellipse cx={160} cy={1210} rx={110} ry={160} fill={SKIN_B} />
      <Kentang x={440} y={1130} rx={350} ry={248} rot={-8} green={0.9} peel={0.22} seed={1} />
      {/* four fingers wrapped round the potato's left front (knuckle to nail), the thumb over its top */}
      {[0, 1, 2, 3].map((i) => jari(120 + i * 6, 1030 + i * 66, 292 - i * 14, 1050 + i * 70, 60 - i * 3, `j${i}`))}
      {[0, 1, 2, 3].map((i) => <circle key={`b${i}`} cx={122 + i * 6} cy={1030 + i * 66} r={30 - i * 1.5} fill={SKIN_B} />)}
      {jari(150, 990, 300, 900, 64, "jempol")}
      {/* the thick ribbon growing off the blade, the knife, the right fist round its handle and the forearm */}
      <Pita x={edge + 6} y={ky + 16} len={110 + 330 * p} thick green={1} w={84} />
      <path d={`M 950 ${ky + 50} L 1010 ${ky - 30} L 1200 ${ky + 230} L 1120 ${ky + 380} Z`} fill={SKIN_B} />
      <Pisau x={edge + 184 * 1.3} y={ky} ang={180} s={1.3} />
      <rect x={886} y={ky - 52} width={128} height={112} rx={46} fill={SKIN_A} />
      <rect x={886} y={ky + 8} width={128} height={52} rx={26} fill={SKIN_B} opacity={0.5} />
      {[0, 1, 2].map((i) => <rect key={i} x={914 + i * 32} y={ky + 2} width={4} height={50} rx={2} fill={SKIN_B} />)}
      {jari(960, ky - 44, 870, ky - 36, 46, "jempolKanan")}
      {[0, 1].map((i) => { const q = (amb * 104 + i / 2) % 1; return <circle key={i} cx={edge + 20 + q * 90} cy={ky - 20 - q * 70} r={9 * (1 - q)} fill={G4} opacity={1 - q} />; })}
    </g>
  );
};

const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props;
  const now = st.beats.slice(0, st.beats.findIndex((b) => b.id === beat.id)).reduce((a, b) => a + b.dur, 0) + t;   // the video's time
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  const amb = loopClock(now, total, 60) / 60;
  const cam = camAt(now), hook = hookAt(now);
  const outro = beat.kind === "outro", hookBeat = beat.kind === "hook";
  const lu = (now - LENS.at) / LENS.dur, opening = lu >= 0 && lu < 1, r = 20 + 1300 * smooth(lu);
  const tw = TOP_WIN[beat.id];
  const topO = tw ? win(now, tw[0], tw[1], 0.25) : 0;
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
          <g opacity={hook}><KulitBackdrop amb={amb} /></g>
          <g opacity={Math.min(1, hook * 1.6)} transform={`translate(${HERO.x} ${HERO.y}) scale(${1 + (1 - hook) * 0.35}) translate(${-HERO.x} ${-HERO.y})`}><HookKentang amb={amb} /></g>
        </g>
      )}
      <Whip now={now} />
      <Wipe now={now} />
      {(hookBeat || outro) && <HookText now={now} />}
      {tw && topO > 0 && <g opacity={topO}><TopText key={beat.id} kicker={KICKER[beat.id]} headline={beat.text} t={now - tw[0]} onDark={beat.id === "fakta"} /></g>}
      {!hookBeat && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
