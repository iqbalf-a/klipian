/* HP basah dimasukkan ke beras: look 2d (B28), the fact told straight (no story), built to the voice (B88), 36.14 s, no sting (B132). Sourced: Gazelle's
   2014 test of seven drying materials on wet sponges over 24 hours (uncooked rice absorbed the least, the sponge left in the open air dried most); iFixit
   ("rice is for dinner, not repair"); Apple's support page (do not put an iPhone in a bag of rice, small particles can damage it; tap it gently with the
   connector facing down, leave it in a dry area with some airflow, wait at least 30 minutes before charging).
   Places (B75): the kitchen table, the used-phone shop, the lens inside the phone, the room by the open window (plan.ts, places.tsx). The hook is the
   phone sinking into a bowl of rice, on a pale texture of rice grains (B95), the grains still hopping on frame 0; it fades into the kitchen and comes back
   with the claim over the last 0.5 s for the loop (B41).
   The one person is built like the es video's cast (B131). One text at a time besides the caption: the top text shows at the start of a beat and leaves
   before a tag or a pill comes. Objects have no faces (B44). Ambient motion runs on the loop clock (B29). Two tones per part, no outlines. */
import React from "react";
import { BLACK, CaptionLayer, G1, G4, RED, StoryVideo, TopText, WHITE, YELLOW, loopClock, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { BREATH, HERO, LENS, PLACE, PH, S, W, camAt, hookAt, hookClock } from "./plan.ts";
import { Butir, HookText, LensRing, RiceBackdrop, Tetes, Whip, hash, lerp, pop, smooth, win } from "./bits.tsx";
import { HP, Kertas, Mangkuk, Port } from "./props.tsx";
import { JendelaPlace, LensaPlace, MejaPlace, TokoPlace, angkatAt } from "./places.tsx";

export const story = storyJson as unknown as StoryT;

const WIDTH = 1080, HEIGHT = 1920;
/** When each beat's top text shows (seconds into the video): gone before a pill, a tag or the inset comes (one text at a time). */
const TOP_WIN: Record<string, [number, number]> = {
  uji: [S.uji + 0.07, 6.95], hasil: [S.hasil + 0.05, 11.95], dalam: [18.62, 21.0], apple: [S.apple + 0.08, 26.7], tips: [S.tips + 0.05, 33.7],
};
const PLACES = [{ x: PLACE.meja, C: MejaPlace }, { x: PLACE.toko, C: TokoPlace }, { x: PLACE.lensa, C: LensaPlace }, { x: PLACE.jendela, C: JendelaPlace }];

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

/** The hook hero on the hook's own clock (hc: the video time in the hook, a run-up from -0.7 to 0 in the outro): the wet phone drops into the big bowl of
 *  rice, lands at -0.45 (so frame 0 catches it already sinking, the drips running), then sinks slowly as the voice says "dikubur"; water drips off it;
 *  its screen dies on "gagal". */
const LAND = -0.45, BW = HERO.w, RIM = 1040, PW0 = 290, PY = 865;
const HookHero: React.FC<{ hc: number }> = ({ hc }) => {
  const u = Math.min(1, Math.max(0, (hc + 0.7) / (LAND + 0.7)));
  const fallY = hc < LAND ? -900 * (1 - u * u) : 0;
  const since = hc - LAND, jolt = since >= 0 && since < 0.4 ? Math.sin(since * 30) * (1 - since / 0.4) : 0;
  const sink = 30 * Math.max(0, hc + 0.45) + 45 * smooth(hc / 2.4);   // it keeps sinking from the landing, so frame 0 moves
  const lit = hc < W.gagal ? 1 : hc < W.gagal + 0.35 ? (Math.floor((hc - W.gagal) * 20) % 2 ? 0.2 : 0.8) : 0;
  const rot = -10 + (since >= 0 && since < 0.4 ? 5 * Math.sin(since * 18) * (1 - since / 0.4) : 0);
  return (
    <g>
      <g transform={`translate(${HERO.x} ${RIM})`}>
        <Mangkuk w={BW} jolt={Math.abs(jolt)}>
          <g transform={`translate(${20} ${PY - RIM + sink + fallY}) rotate(${rot})`}><HP w={PW0} lit={lit} wet={1} seed={2} /></g>
        </Mangkuk>
      </g>
      {/* the grains thrown up by the landing */}
      {since >= 0 && since < 0.4 && Array.from({ length: 12 }, (_, i) => {
        const d = since / 0.4, dir = (hash(i + 2) - 0.5) * 2, vx = dir * 330, vy = -380 - hash(i + 30) * 260;
        return <Butir key={i} x={HERO.x + 20 + dir * 120 + vx * d} y={RIM - 120 + vy * d + 900 * d * d} r={i * 40 + since * 700} s={2.2} c={i % 3 ? WHITE : G4} />;
      })}
      {/* water dripping off the phone's lower edge onto the rice */}
      {[0, 1, 2].map((i) => { const t0 = Math.floor((hc - i * 0.37) / 1.1) * 1.1 + i * 0.37; return <Tetes key={i} x={HERO.x + 20 - 130 + i * 110} y={PY + sink + fallY + 60 + i * 30} at={t0} now={hc} land={110} dur={0.45} s={1.8} />; })}
    </g>
  );
};

/** The Apple beat's close-up inset (screen px): the phone's port magnified, rice grains wedged in it on "butiran", the pins flashing red and a grain
 *  cracking on "merusak"; a leader line runs to the port of the phone in the hand. */
const PortInset: React.FC<{ now: number; to: { x: number; y: number } }> = ({ now, to }) => {
  const o = win(now, W.butiran - 0.1, 28.55, 0.25);
  if (o <= 0) return null;
  const x = 280, y = 540, r = 180, p = pop(now, W.butiran - 0.1), hot = win(now, W.merusak, 28.4, 0.08) * (0.5 + 0.5 * Math.sin(now * 40));
  const crack = smooth((now - W.merusak) / 0.25);
  return (
    <g opacity={o}>
      <line x1={x + r * 0.7} y1={y + r * 0.7} x2={to.x} y2={to.y} stroke={WHITE} strokeWidth={10} strokeLinecap="round" />
      <line x1={x + r * 0.7} y1={y + r * 0.7} x2={to.x} y2={to.y} stroke={G1} strokeWidth={4} strokeLinecap="round" />
      <circle cx={to.x} cy={to.y} r={16} fill="none" stroke={YELLOW} strokeWidth={6} />
      <g transform={`translate(${x} ${y}) scale(${0.5 + 0.5 * p})`}>
        <clipPath id="insetPort"><circle r={r} /></clipPath>
        <circle r={r} fill={BLACK} />
        <g clipPath="url(#insetPort)">
          <rect x={-r} y={-r} width={2 * r} height={2 * r} fill={G1} />
          <Port w={300} hot={hot} />
          {[{ x: -70, y: -6, r: 8, at: W.butiran }, { x: 10, y: 4, r: -14, at: W.butiran + 0.12 }, { x: 80, y: -2, r: 20, at: W.kecilnya }].map((g, i) => {
            const d = smooth((now - g.at) / 0.25);
            return <Butir key={i} x={g.x + (1 - d) * 160} y={g.y - (1 - d) * 120} r={g.r} s={3.3} c={i === 1 && crack > 0 ? G4 : WHITE} />;
          })}
          {crack > 0 && <g stroke={RED} strokeWidth={5} strokeLinecap="round" opacity={1 - crack * 0.3}>
            <line x1={6} y1={-6} x2={6 + 26 * crack} y2={-30 * crack} /><line x1={14} y1={6} x2={14 + 30 * crack} y2={6 + 22 * crack} /><line x1={-4} y1={2} x2={-4 - 28 * crack} y2={2 + 20 * crack} />
          </g>}
        </g>
        <LensRing x={0} y={0} r={r} o={1} />
      </g>
    </g>
  );
};

/** The printed support sheet sliding in at the top right on "Apple sendiri menulis", out before the push to the phone. */
const SupportSheet: React.FC<{ now: number }> = ({ now }) => {
  const inn = smooth((now - (S.apple + 0.15)) / 0.45), out = smooth((now - 25.45) / 0.35);
  if (inn <= 0 || out >= 1) return null;
  return <g transform={`translate(${lerp(1140, 700, inn) + out * 460} ${470}) rotate(${4 - 4 * inn + out * 8})`}><Kertas w={300} /></g>;
};

const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props;
  const now = st.beats.slice(0, st.beats.findIndex((b) => b.id === beat.id)).reduce((a, b) => a + b.dur, 0) + t;   // the video's time
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  // the breath before the turn (B71 b): the picture holds still on the buried phone until the lens opens
  const held = now >= BREATH[0] && now < BREATH[1] ? BREATH[0] : now;
  const amb = loopClock(held, total, 36) / 36;
  const cam = camAt(held), hook = hookAt(now);
  const outro = beat.kind === "outro", hookBeat = beat.kind === "hook";
  const lu = (now - LENS.at) / LENS.dur, opening = lu >= 0 && lu < 1, r = 20 + 1300 * smooth(lu);
  const tw = TOP_WIN[beat.id];
  const topO = tw ? win(now, tw[0], tw[1], 0.25) : 0;
  // where the lifted phone's port is on screen in the Apple beat (for the inset's leader line)
  const lift = angkatAt(now), portW = { x: PH.x, y: PH.y - lift * 230 + PH.w * 1.02 };
  const portS = { x: WIDTH / 2 + (portW.x - cam.x) * cam.z, y: HEIGHT / 2 + (portW.y - cam.y) * cam.z };
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      <rect width={WIDTH} height={HEIGHT} fill={G4} />
      {opening ? (
        <>
          <World cam={camAt(LENS.at - 0.01)} now={BREATH[0]} amb={loopClock(BREATH[0], total, 36) / 36} id="tempatLuar" />
          <clipPath id="lensaBuka"><circle cx={LENS.x} cy={LENS.y} r={r} /></clipPath>
          <g clipPath="url(#lensaBuka)"><World cam={cam} now={held} amb={amb} id="tempatDalam" /></g>
          <LensRing x={LENS.x} y={LENS.y} r={r} o={1 - smooth((lu - 0.6) / 0.4)} />
        </>
      ) : <World cam={cam} now={held} amb={amb} id="tempatLuar" />}
      {hook > 0 && (
        <g>
          <g opacity={hook}><RiceBackdrop amb={amb} /></g>
          <g opacity={Math.min(1, hook * 1.6)} transform={`translate(${HERO.x} ${HERO.y}) scale(${1 + (1 - hook) * 0.35}) translate(${-HERO.x} ${-HERO.y})`}><HookHero hc={hookClock(now)} /></g>
        </g>
      )}
      {beat.id === "apple" && <SupportSheet now={now} />}
      {beat.id === "apple" && <PortInset now={now} to={portS} />}
      <Whip now={now} />
      {(hookBeat || outro) && <HookText now={now} />}
      {tw && topO > 0 && <g opacity={topO}><TopText key={beat.id} kicker={beat.kicker} headline={beat.headline ?? beat.text} t={now - tw[0]} onDark={beat.id === "dalam"} /></g>}
      {!hookBeat && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
