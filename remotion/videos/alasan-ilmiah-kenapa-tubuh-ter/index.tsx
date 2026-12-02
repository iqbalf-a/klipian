/* Bang Tigor bangun, mata terbuka, badan terkunci — look 2d (B28), dongeng (B47), 58.46 s, voice first (B88: every move lands on a word of words.json).
   A made-up night at an internet cafe carried by one true fact: in REM sleep the brainstem switches the muscles off (GABA and glycine on the motor neurons), and sleep paralysis is the brain
   waking while that switch is still on. The cast is drawn for THIS video only (B43, B70): Tigor (slim, curly hair, an orange hoodie) and Asep (round, a red head band, a moustache, a batik shirt).
   Places (B75): the warnet, a close-up of Tigor on the bench, the inside of his head; the camera whips between them (plan.ts). Hook (B44): a plain yellow frame with a huge padlock that flies to
   hover over Tigor; for the loop (B41) it comes back and the yellow frame returns. Turn (signature, B71 c): the padlock turns into a switch on "saklarnya".
   Real shapes (B27.16): a padlock has a U-shaped shackle through a body with a keyhole; a toggle switch is a plate with a lever; the brainstem hangs below the brain and joins the spinal cord;
   a muscle fibre bundle is a bean with long lines; a hand is a palm, a thumb, four fingers with joints and nails and a wrist. Two tones per part, no outlines, tokens only.
   Ambient motion runs on the loop time (B29): every period is a whole number of cycles per video. */
import React from "react";
import {
  BLACK, CaptionLayer, COFFEE, COFFEE_LIGHT, FONT_BOLD, G1, G2, G3, G4, METAL, RED, SAFE, STEAM, StoryVideo, TopText, WHITE, YELLOW,
  clamp01, loopClock, springAt, type SceneProps, type StoryT,
} from "../../src/design/index.ts";
import storyJson from "./story.json";
import { ASEP_X, BENCH_Y, FY, PLACE, SLOT_ASEP, SLOT_TIGOR, STORY, U, ambTime, camAt, heroPose, hookAt, through } from "./plan.ts";
import { Padlock, Person, Toggle, Zzz, type PS } from "./parts.tsx";
import { PlaceClose, PlaceHead, PlaceWarnet } from "./places.tsx";

export const story = storyJson as unknown as StoryT;

const W = 1080, H = 1920, TAU = Math.PI * 2;
const KICKER: Record<string, string> = { warnet: "MALAM DI WARNET", garam: "KATA ASEP", klue: "TANDA-TANDANYA", giliran: "GILIRAN ASEP", sains: "SAINSNYA", akhir: "MALAM INI" };
const bold = (w = 700) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
const win = (t: number, a: number, b: number, f = 0.3) => clamp01((t - a) / f) * (1 - clamp01((t - b) / f));
const pop = (now: number, a: number) => Math.max(0, springAt(now, a, true));
const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) * (1 - x));

/* ---------- people: where and how they are at time t ---------- */
const LIE_Y_T = BENCH_Y - 0.9 * U, LIE_Y_A = BENCH_Y - 1.12 * U;

const tigorAt = (now: number): { x: number; y: number; rot: number; p: PS } => {
  const k = ease(clamp01((now - STORY.lie) / (STORY.lieEnd - STORY.lie)));
  const yawn = win(now, 5.6, 7.0, 0.4);
  const asleepAgain = now >= 51.4 && now < 56.9;
  const wake = now >= STORY.wake && now < 51.4 ? 1 : now >= 56.9 ? 1 : 0;
  const open = k < 1 ? (now < 6.6 ? 0.9 : now < 7.8 ? 0.45 : 0) : (asleepAgain || now < STORY.wake) ? 0 : 1.25;
  const p: PS = {
    eye: open, mouth: k < 1 ? 0.9 * yawn : (now < STORY.wake ? 0.25 + 0.15 * Math.sin(now * 5) : 0), brow: wake ? 0.8 : 0,
    armR: k < 1 ? -10 - 130 * yawn : -6, armL: k < 1 ? 10 + 130 * yawn : 6, tilt: k < 1 && now > STORY.sleepStart ? 16 * Math.sin((now - STORY.sleepStart) * 2.4) : 0,
    sweat: wake && now < 14 ? 0.9 : 0, blink: Math.abs(Math.sin(TAU * 9 * (now / 58.46))) > 0.985 ? 0.9 : 0,
  };
  return { x: 960, y: FY + (LIE_Y_T - FY) * k - 40 * Math.sin(Math.PI * k), rot: -90 * k, p };
};
const asepAt = (now: number): { x: number; y: number; rot: number; p: PS; wob: number } => {
  const lieK = ease(clamp01((now - STORY.asepLie) / (STORY.asepLieEnd - STORY.asepLie)));
  const lying = now >= STORY.asepLie && now < 38.2;
  const walking = now >= STORY.asepIn && now < 13.9;
  const jolt = now >= STORY.jolt && now < STORY.jolt + 0.5 ? Math.sin((now - STORY.jolt) * 60) : 0;
  const point = win(now, 14.6, 18.2, 0.3);
  const fry = now >= STORY.stove;
  const x = fry ? 380 : through(ASEP_X, now);
  const awake = now < STORY.jolt || now >= 38.2;
  const eye = fry ? 1 : lying ? (now < STORY.jolt ? 0 : STORY.melotot <= now ? 1.35 : 1) : 1;
  const p: PS = {
    eye, mouth: now >= STORY.kaku && lying ? 0.45 : point > 0.1 ? 0.5 + 0.4 * Math.sin(now * 11) : fry && now >= 53.5 ? 0.7 : 0, brow: lying && now >= STORY.jolt ? 1 : point > 0.1 ? -0.8 : 0,
    legSwing: walking ? 22 * Math.sin(now * 10) : 0, armR: point > 0.1 ? -118 + 6 * Math.sin(now * 12) : fry && now >= 52.0 && now < 53.4 ? -150 + 14 * Math.sin(now * 14) : -8, armL: fry && now >= 52.0 && now < 53.4 ? 20 : 8,
    sweat: lying && now >= STORY.jolt ? 0.9 : 0, blink: Math.abs(Math.sin(TAU * 7 * (now / 58.46))) > 0.985 ? 0.9 : 0, tilt: awake ? 0 : 0,
  };
  return { x: lying ? 440 : x, y: lying ? FY + (LIE_Y_A - FY) * lieK - 40 * Math.sin(Math.PI * lieK) : FY, rot: lying ? -90 * lieK : 0, p, wob: jolt * 6 };
};

/* ---------- small things ---------- */
const Bubble: React.FC<{ x: number; y: number; text: string; a: number; b: number; now: number; tail?: number }> = ({ x, y, text, a, b, now, tail = -50 }) => {
  const o = win(now, a, b, 0.25);
  if (o <= 0) return null;
  const w = text.length * 24 + 70, s = 0.8 + 0.2 * pop(now, a);
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M ${tail - 14} 0 L ${tail} 46 L ${tail + 24} 0 Z`} fill={WHITE} />
      <rect x={-w / 2} y={-86} width={w} height={96} rx={44} fill={WHITE} />
      <text x={0} y={-22} textAnchor="middle" fontSize={44} fill={BLACK} style={bold(800)}>{text}</text>
    </g>
  );
};

const SaltJar: React.FC<{ x: number; y: number; now: number }> = ({ x, y, now }) => {
  const s = pop(now, STORY.saltJar + 0.3);
  if (s <= 0 || now > 37) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-26} y={-60} width={52} height={14} rx={6} fill={G2} /><rect x={-30} y={-48} width={60} height={50} rx={12} fill={WHITE} /><rect x={6} y={-48} width={24} height={50} rx={10} fill={G3} opacity={0.5} />
      <rect x={-18} y={-34} width={36} height={18} rx={4} fill={RED} opacity={0.8} />
    </g>
  );
};

/** The ghost Asep imagines: a hairy dark shape in a thought cloud, the eyes glow. */
const Ghost: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const o = win(now, STORY.ghost, STORY.ghostOut, 0.3);
  if (o <= 0) return null;
  const spikes = Array.from({ length: 12 }, (_, i) => i);
  return (
    <g opacity={o} transform={`translate(300 810) scale(${0.62 + 0.13 * pop(now, STORY.ghost)})`}>
      {[[0, 0, 160], [-150, 40, 110], [150, 30, 114], [-60, -90, 100], [80, -96, 96]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={WHITE} />)}
      <circle cx={-190} cy={200} r={26} fill={WHITE} /><circle cx={-230} cy={270} r={15} fill={WHITE} />
      <g transform={`translate(0 ${6 * Math.sin(TAU * 4 * amb)})`}>
        {spikes.map((i) => <path key={i} d="M -14 -92 L 0 -134 L 14 -92 Z" fill={G1} transform={`rotate(${-80 + i * 14.5} 0 0) translate(0 -2)`} />)}
        <ellipse cy={0} rx={84} ry={96} fill={G1} />
        <path d="M -84 -10 L -130 80 L -60 60 Z" fill={G1} /><path d="M 84 -10 L 130 80 L 60 60 Z" fill={G1} />
        <circle cx={-30} cy={-24} r={16} fill={RED} /><circle cx={30} cy={-24} r={16} fill={RED} />
        <circle cx={-30} cy={-24} r={6} fill={YELLOW} /><circle cx={30} cy={-24} r={6} fill={YELLOW} />
        <path d="M -34 36 Q 0 66 34 36" fill="none" stroke={RED} strokeWidth={9} strokeLinecap="round" />
      </g>
    </g>
  );
};

const Pill: React.FC<{ x: number; y: number; text: string; a: number; out: number; now: number; red?: boolean }> = ({ x, y, text, a, out, now, red }) => {
  const o = win(now, a, out, 0.3);
  if (o <= 0) return null;
  return (
    <g opacity={o} transform={`translate(${x + (1 - pop(now, a)) * -60} ${y})`}>
      <rect width={text.length * 33 + 60} height={96} rx={48} fill={red ? RED : WHITE} />
      <text x={30} y={66} fontSize={50} fill={red ? WHITE : BLACK} style={bold(800)}>{text}</text>
    </g>
  );
};

/** The frying pan scene of the last beat: a small stove on the floor, a pan, a fish, steam. */
const Stove: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const o = pop(now, STORY.stove + 0.2);
  if (o <= 0 || now > 57.8) return null;
  const fish = pop(now, STORY.fish);
  return (
    <g transform={`translate(210 ${FY}) scale(${o})`}>
      <rect x={-70} y={-120} width={140} height={120} rx={16} fill={G1} /><rect x={-70} y={-120} width={140} height={34} rx={14} fill={G2} />
      {[-30, 0, 30].map((x) => <rect key={x} x={x - 6} y={-70} width={12} height={40} rx={6} fill={YELLOW} opacity={0.6 + 0.4 * Math.sin(TAU * 20 * amb + x)} />)}
      <g transform="translate(0 -138)"><ellipse cx={0} cy={0} rx={96} ry={22} fill={COFFEE} /><rect x={90} y={-6} width={100} height={12} rx={6} fill={COFFEE_LIGHT} />
        <g transform={`scale(${fish}) translate(0 -8)`}><ellipse rx={62} ry={20} fill={METAL} /><path d="M 56 0 L 92 -22 L 92 22 Z" fill={METAL} /><circle cx={-38} cy={-4} r={5} fill={BLACK} /></g>
      </g>
      {now >= STORY.fish && [0, 1, 2, 3].map((i) => { const k = ((now - STORY.fish) * 1.1 + i / 4) % 1; return <circle key={i} cx={-50 + i * 34 + 8 * Math.sin(k * 7)} cy={-170 - k * 150} r={12 + 16 * k} fill={STEAM} opacity={0.65 * Math.sin(Math.PI * k)} />; })}
    </g>
  );
};

/** The hook claim at frame 0: a black box per line, the key word yellow, in the top third; the last 0.5 s of the outro brings it back (B41: the loop). */
const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now > 20 ? clamp01((now - 57.96) / 0.45) : 1 - clamp01((now - 3.1) / 0.3);
  if (o <= 0) return null;
  const lines: [string, boolean][] = [["Badan", false], ["terkunci!", true]];
  return (
    <g opacity={o}>
      {lines.map(([ln, key], i) => (
        <g key={ln}>
          <rect x={SAFE.left} y={250 + i * 168} width={ln.length * 74 + 70} height={148} rx={26} fill={BLACK} />
          <text x={SAFE.left + 35} y={250 + i * 168 + 112} fontSize={128} fill={key ? YELLOW : WHITE} style={bold(800)}>{ln}</text>
        </g>
      ))}
    </g>
  );
};

const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props, now = props.clock;
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  const tw = ambTime(now), amb = loopClock(tw, total, 100) / 100;
  const cam = camAt(now), hook = hookAt(now), hp = heroPose(hook);
  const outro = beat.kind === "outro", hookBeat = beat.kind === "hook";
  const tx = `translate(${W / 2} ${H / 2}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`;
  const tg = tigorAt(now), as = asepAt(now);
  const morph = clamp01((now - STORY.morph[0]) / (STORY.morph[1] - STORY.morph[0]));
  const lockVis = Math.max(clamp01(hook * 6), now < STORY.morph[0] ? pop(now, STORY.lockPop) : now >= 55.5 ? pop(now, 55.5) : 0) * (now >= STORY.morph[0] && now < 55 ? 0 : 1);
  const lockBob = hook < 0.02 ? 8 * Math.sin(TAU * 6 * amb) : 0;
  const lockAsep = win(now, STORY.lockAsep, 37.9, 0.3);
  const showClose = now > 17.8 && now < 28.6, showHead = now > 37.4 && now < 52.9;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <rect width={W} height={H} fill={G1} />
      <g transform={tx}>
        <PlaceWarnet now={now} amb={amb} />
        <Ghost now={now} amb={amb} />
        <Bubble x={560} y={600} text="Taruh garam di bawah bantal!" a={STORY.bubbleSalt} b={STORY.bubbleSaltOut} now={now} tail={-150} />
        <SaltJar x={590} y={BENCH_Y - 36} now={now} />
        <g transform={`translate(${tg.x} ${tg.y}) rotate(${tg.rot})`}><Person who="tigor" u={U} p={tg.p} /></g>
        {tg.rot < -80 && now >= STORY.lieEnd && now < STORY.wake && <Zzz t={now} x={640} y={1120} />}
        {now >= 51.5 && now < 56.9 && <Zzz t={now} x={640} y={1120} />}
        {now >= STORY.asepIn && now < 28.4 && <g transform={`translate(${as.x} ${as.y})`}><Person who="asep" u={U} p={as.p} /></g>}
        {now >= 28.4 && now < 38.2 && <g transform={`translate(${as.x + as.wob} ${as.y}) rotate(${as.rot})`}><Person who="asep" u={U} p={as.p} /></g>}
        {now >= 38.2 && <g transform={`translate(${as.x} ${as.y})`}><Person who="asep" u={U} p={as.p} /></g>}
        <Stove now={now} amb={amb} />
        <Bubble x={700} y={950} text="Saklarnya telat mati, Kang." a={STORY.bubbleSwitch} b={STORY.bubbleSwitchOut} now={now} tail={-30} />
        {showClose && <g transform={`translate(${PLACE.close} 0)`}><PlaceClose now={now} amb={amb} /></g>}
        {showHead && <g transform={`translate(${PLACE.head} 0)`}><PlaceHead now={now} amb={amb} /></g>}
        <rect x={-3000} y={-3000} width={9000} height={9000} fill={YELLOW} opacity={hook} />
        {/* the hero: a padlock, huge at the hook, then a small one over Tigor; it turns into a switch on "saklarnya" */}
        {lockVis > 0 && <g transform={`translate(${hp.x} ${hp.y + lockBob}) scale(${hp.s * lockVis})`}><Padlock wob={now >= 11 && now < 14 ? 4 * Math.sin(now * 18) : 0} /></g>}
        {morph > 0 && now < 38 && <g transform={`translate(${SLOT_TIGOR.x} ${SLOT_TIGOR.y}) scale(${0.5 * ease(morph)})`}><Toggle on={clamp01((now - 36.2) / 0.3)} /></g>}
        {now >= STORY.morph[0] && now < STORY.morph[1] + 0.2 && morph < 1 && <g transform={`translate(${SLOT_TIGOR.x} ${SLOT_TIGOR.y}) scale(${SLOT_TIGOR.s * (1 - ease(morph))})`}><Padlock /></g>}
        {lockAsep > 0 && <g opacity={lockAsep} transform={`translate(${SLOT_ASEP.x} ${SLOT_ASEP.y + 6 * Math.sin(TAU * 6 * amb)}) scale(${SLOT_ASEP.s * pop(now, STORY.lockAsep)})`}><Padlock /></g>}
      </g>
      <rect width={W} height={380} fill={G4} opacity={0.96 * (1 - hook)} />
      <Pill x={SAFE.left} y={1180} text="MATA: BISA GERAK" a={22.04} out={27.0} now={now} />
      <Pill x={SAFE.left} y={1290} text="NAPAS: JALAN" a={23.5} out={27.0} now={now} />
      <Pill x={SAFE.left} y={1400} text="JARI: MACET" a={24.9} out={27.0} now={now} red />
      {(hookBeat || outro) && <HookText now={now} />}
      {!hookBeat && !outro && <TopText key={beat.id} kicker={KICKER[beat.id]} headline={beat.text} t={t} />}
      {!hookBeat && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
