/* Nek Romlah selalu menepuk tangan cucunya tiap ia mengucek mata — look 2d (B28), a dongeng (klipian intip profile), built to the voice (B88), 66.36 s, no
   sting (the voice does not say it, B91). The story is made up; the fact is sourced (Harvard Health Publishing, Cleveland Clinic, CDC): rubbing makes the
   mast cells in the lining of the eye release histamine, which makes the itch and the redness worse, and unwashed hands bring germs to the eye; a cool wet
   compress soothes it.
   Places (B75): the dusty field, the veranda, the side yard with the clay jar, the lens into the eyelid (plan.ts, places.tsx). The hook is Bima's face close
   up on a texture of Nek Romlah's kawung batik (B95), his hand already rising to his eye on frame 0 and her hand tapping it away; it fades into the veranda
   and comes back with the claim over the last 0.5 s for the loop (B41).
   People are built like the es video's cast (B131): a big round head, a small body, one-stick arms with round hands; the close-up hands are whole (B56).
   One text at a time besides the caption (the latest Intip analysis): the top text shows at the start of a beat and leaves before a tag or a slap word.
   Objects have no faces (B44). Ambient motion runs on the loop clock (B29). Two tones per part, no outlines. */
import React from "react";
import { CaptionLayer, COFFEE, COFFEE_LIGHT, G4, ISO, SKIN_B, StoryVideo, TopText, WHITE, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { BREATH, HERO, LENS, PLACE, S, camAt, hookAt, hookClock } from "./plan.ts";
import { HookText, KawungBackdrop, LensRing, Slap, Whip, Wipe, lerp, smooth, win } from "./bits.tsx";
import { BIMA, KepalaDepan, type Wajah } from "./cast.tsx";
import { TanganBesar } from "./props.tsx";
import { LapanganPlace, MataPlace, PadasanPlace, TerasPlace } from "./places.tsx";

export const story = storyJson as unknown as StoryT;

const WIDTH = 1080, HEIGHT = 1920;
const KICKER: Record<string, string> = {
  tantang: "CUCUNYA", aturan: "TIAP KALI", coba: "MINGGU", kucek: "PULANG MAIN", merah: "SAAT NENEK BANGUN", fakta: "TERNYATA", besok: "BESOKNYA",
};
/** When each beat's top text shows (seconds into the video): gone before a quote, a slap word or a tag comes (one text at a time). */
const TOP_WIN: Record<string, [number, number]> = {
  tantang: [S.tantang + 0.1, 6.6], aturan: [S.aturan, 11.9], coba: [S.coba + 0.05, 17.2], kucek: [S.kucek + 0.05, 24.4], merah: [34.9, 37.3], fakta: [49.9, 51.3], besok: [63.6, 65.5],
};
const PLACES = [{ x: PLACE.lapangan, C: LapanganPlace }, { x: PLACE.teras, C: TerasPlace }, { x: PLACE.padasan, C: PadasanPlace }, { x: PLACE.mata, C: MataPlace }];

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

/** The hook hero on the hook's own clock (hc: the video time in the hook, a run-up from -0.7 to 0 in the outro): Bima's face close up, his right hand rising
 *  from below on frame 0; Nek Romlah's hand in its batik cuff swings in from the right and taps it away on "menepuk" (0.9 s); he pouts; the hand goes up
 *  again and rubs on "mengucek", and her hand taps again as the hook ends (2.95 s). */
const TAPS = [0.9, 2.95];
const HookBima: React.FC<{ hc: number }> = ({ hc }) => {
  const rise = hc < TAPS[0] ? lerp(0.15, 0.7, smooth((hc + 0.7) / (TAPS[0] + 0.7))) : hc < 1.3 ? lerp(0.7, 0.1, smooth((hc - TAPS[0]) / 0.3)) : hc < 1.9 ? 0.1 : lerp(0.1, 1, smooth((hc - 1.9) / 0.5));
  const rub = win(hc, 2.4, 9, 0.15);
  const wr = { x: lerp(270, 360, rise) + 12 * Math.cos(hc * 14) * rub, y: lerp(1980, 1110, rise) + 10 * Math.sin(hc * 14) * rub };
  const ang = lerp(-80, -60, rise);
  const dir = { x: Math.cos((ang * Math.PI) / 180), y: Math.sin((ang * Math.PI) / 180) };
  const back = { x: wr.x + 70 * dir.x, y: wr.y + 70 * dir.y };                       // the back of his hand, where her palm lands
  // her hand: off the right edge, in to the tap, a short push down, out again; in once more for the second tap
  const inA = smooth((hc - 0.45) / 0.45) * (1 - smooth((hc - 1.3) / 0.55)), inB = smooth((hc - 2.55) / 0.4);
  const tapA = { x: lerp(1500, 560, inA), y: lerp(1150, 1300, inA) + 60 * smooth((hc - TAPS[0]) / 0.35) * inA };
  const tapB = { x: lerp(1500, 510, inB), y: lerp(1100, 1040, inB) };
  const her = hc > 2.0 ? tapB : tapA;
  const face: Wajah = hc < TAPS[0] ? { mata: "sipit", mulut: "datar", alis: -0.3 } : hc < 1.4 ? { mata: "kaget", mulut: "o", alis: 0.6 } : hc < 2.3 ? { mata: "sipit", mulut: "cemberut", alis: -0.6 } : { mata: "pejam", mulut: "cemberut", alis: -0.7 };
  const jolt = TAPS.reduce((a, t) => a + (hc > t && hc < t + 0.4 ? 5 * Math.sin((hc - t) * 40) * (1 - (hc - t) / 0.4) : 0), 0);
  return (
    <g>
      {/* his shoulders in the green jersey, the white collar, the neck */}
      <path d="M 90 1920 L 120 1520 Q 140 1390 300 1350 L 470 1318 L 610 1318 L 780 1350 Q 940 1390 960 1520 L 990 1920 Z" fill={ISO.grass[0]} />
      <path d="M 700 1330 L 780 1350 Q 940 1390 960 1520 L 990 1920 L 820 1920 Z" fill={ISO.grass[1]} />
      <rect x={478} y={1190} width={124} height={150} rx={40} fill={SKIN_B} />
      <path d="M 440 1318 L 540 1440 L 640 1318 L 600 1318 L 540 1390 L 480 1318 Z" fill={WHITE} />
      <g transform={`translate(${540 + jolt} 980) rotate(${jolt * 0.6}) scale(${520 / BIMA.H})`}><KepalaDepan o={BIMA} f={face} blink={false} /></g>
      {/* his right hand from below (the elbow is under the frame), the forearm bare under the short sleeve */}
      <g transform={`translate(${wr.x} ${wr.y}) rotate(${ang})`}><TanganBesar s={1.15} curl={rise > 0.9 ? 0.55 : 0.3} thumb={1} arm={900} /></g>
      {/* her right hand from the right, the back of it to us, the kawung kebaya cuff */}
      {her.x < 1400 && <g transform={`translate(${her.x} ${her.y}) scale(-1 1)`}><TanganBesar s={1.4} curl={0.1} thumb={1} old arm={700} sleeve={{ base: COFFEE_LIGHT, mark: COFFEE, id: "kebayaHook" }} /></g>}
      {TAPS.map((t) => <Slap key={t} x={back.x + 15} y={back.y - 5} at={t} now={hc} s={1.6} />)}
    </g>
  );
};

const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props;
  const now = st.beats.slice(0, st.beats.findIndex((b) => b.id === beat.id)).reduce((a, b) => a + b.dur, 0) + t;   // the video's time
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  // the breath before the turn (B71 b): the picture holds still from the end of "nangis?" to the lens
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
          <g opacity={hook}><KawungBackdrop amb={amb} /></g>
          <g opacity={Math.min(1, hook * 1.6)} transform={`translate(${HERO.x} ${HERO.y}) scale(${1 + (1 - hook) * 0.35}) translate(${-HERO.x} ${-HERO.y})`}><HookBima hc={hookClock(now)} /></g>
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
