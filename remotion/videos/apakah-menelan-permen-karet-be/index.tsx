/* Apakah menelan permen karet menempel di perut tujuh tahun? — look 2d (B28), built to the voice (B88), 48 s. A myth check: the gum base is not digested, but it never stays: it leaves the stomach in hours,
   does not stick to the gut wall, is pushed along by the muscle waves and leaves about 40 hours later; the one real risk is swallowing it every day.
   Places (B73, B75): six side by side in one world: the plain yellow hook frame, the stomach (pink cavern, acid, an exit ring), the shoe with the wad stuck and the smooth gut wall, the small
   intestine (a tube whose ring muscles squeeze in a wave), the doctor with the endoscopy screen, the end of the tube with the two bars. Real shapes (B27.16): chewed gum is an irregular pink wad,
   a sneaker has a flat sole and a toe cap, a gut is a tube whose lumen narrows where a squeeze wave passes (peristalsis), the stomach's exit is a round muscle ring. The only person is the
   doctor, drawn for this video (a man in a white coat with glasses, B43). Objects have no faces (B44). Two tones per part, no outlines, tokens only, light from the top left.
   Hook (B44): a plain yellow frame, one huge wad at 76 % of the width and the claim in black boxes; as the yellow fades the wad shrinks into the stomach; for the loop (B41) the yellow and the
   wad return and the claim fades back in over the last 0.5 s. Ambient motion runs on the loop clock (B29). */
import React from "react";
import {
  loopClock, blinkClosed, BLACK, BLUSH, CaptionLayer, FONT_BOLD, FONT_MONO, G1, G2, G3, G4, HOT1, HOT2, PLASTER, RED, SAFE, SKIN_B, STEAM, StoryVideo, TopText, WHITE, YELLOW,
  YELLOW_D, clamp01, springAt, type SceneProps, type StoryT,
} from "../../src/design/index.ts";
import storyJson from "./story.json";
import { CARDS, HERO, PLACE, S, W as WT, WAD_END, WAD_GUT, WAD_STOMACH, WAD_WALL, ambTime, camAt, hookAt, through, wadPose } from "./plan.ts";
import { StingMark } from "../../src/components/StingMark.tsx";

export const story = storyJson as unknown as StoryT;

const WIDTH = 1080, HEIGHT = 1920, TAU = Math.PI * 2;
const KICKER: Record<string, string> = { karet: "BAHAN DASAR", lambung: "DI LAMBUNG", nempel: "NEMPEL?", usus: "DI USUS", dokter: "KATA DOKTER", hasil: "HASILNYA", tips: "TAPI" };
const bold = (w = 700) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
const mono = { fontFamily: `"${FONT_MONO}", monospace`, fontWeight: 500 } as const;
const win = (t: number, a: number, b: number, f = 0.3) => clamp01((t - a) / f) * (1 - clamp01((t - b) / f));
const pop = (now: number, a: number) => Math.max(0, springAt(now, a, true));
const tissue = (o = 0.5) => ({ fill: BLUSH, opacity: o });

/* ---------- the wad: the hero (an irregular chewed lump, two tones, a highlight, a few dents) ---------- */
const WAD = "M -110 -10 C -122 -70 -60 -92 -20 -80 C 20 -104 92 -82 106 -30 C 132 0 122 62 80 76 C 50 102 -30 96 -60 82 C -112 82 -132 30 -110 -10 Z";
const Wad: React.FC<{ s: number; amb: number; seed?: number }> = ({ s, amb, seed = 0 }) => {
  const w = 1 + 0.025 * Math.sin(amb * TAU * 12 + seed), h = 1 - 0.025 * Math.sin(amb * TAU * 12 + seed);
  return (
    <g transform={`scale(${s * w} ${s * h})`}>
      <path d={WAD} transform="translate(8 11)" fill={BLACK} opacity={0.2} />
      <path d={WAD} fill={BLUSH} />
      <path d="M -110 -10 C -122 -70 -60 -92 -20 -80 C -60 -60 -100 -40 -110 -10 Z" fill={WHITE} opacity={0.28} />
      <ellipse cx={-42} cy={-44} rx={30} ry={13} transform="rotate(-20 -42 -44)" fill={WHITE} opacity={0.5} />
      {[[40, 20, 22, 11], [-20, 40, 18, 9], [70, -22, 14, 8]].map(([x, y, rx, ry], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill={BLACK} opacity={0.13} />)}
      <path d="M 30 70 C 60 60 90 40 100 20" stroke={BLACK} strokeWidth={5} fill="none" opacity={0.14} strokeLinecap="round" />
    </g>
  );
};

/** The gum stick that lies next to the hook wad: a flat foil slab with its wrapper bands. */
const Stick: React.FC = () => (
  <g transform="rotate(-16)">
    <rect x={-130} y={-34} width={260} height={68} rx={10} fill={G4} />
    <rect x={-130} y={-34} width={260} height={22} rx={10} fill={WHITE} opacity={0.7} />
    {[-70, 0, 70].map((x) => <rect key={x} x={x - 2} y={-34} width={4} height={68} fill={G3} />)}
    <rect x={-130} y={14} width={260} height={20} rx={10} fill={G3} opacity={0.6} />
    <rect x={40} y={-34} width={90} height={68} rx={10} fill={YELLOW_D} opacity={0.55} />
  </g>
);

/* ---------- place: the stomach (a pink cavern, acid, an exit ring) ---------- */
const Stomach: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const squeeze = 1 + 0.03 * Math.sin(amb * TAU * 24);
  const wx = through(WAD_STOMACH, now), bob = 8 * Math.sin(amb * TAU * 16), wy = 860 + bob + (now > 10.5 ? 300 * clamp01((now - 10.5) / 3) : 0);
  const drops = [0, 1, 2, 3, 4].map((i) => {
    const per = 0.9, ph = (now - W_ASAM + i * 0.38) % per, k = ph / per, x = 460 + i * 38;
    return now >= W_ASAM - 0.1 && now < 9.2 ? { x, y: 150 + k * (wy - 190 - 150), k, hit: k > 0.96 } : null;
  });
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill={WHITE} />
      <rect x={0} y={0} width={1080} height={1920} {...tissue(0.55)} />
      {/* soft fold bands of the wall: darker stripes that breathe with the squeeze */}
      {[200, 420, 640, 860, 1080, 1300].map((y, i) => <path key={y} d={`M -20 ${y} Q 270 ${y - 50 + 14 * Math.sin(amb * TAU * 8 + i)} 540 ${y} T 1100 ${y}`} stroke={BLACK} strokeWidth={46} strokeLinecap="round" fill="none" opacity={0.07} />)}
      <ellipse cx={-40} cy={900} rx={190 * squeeze} ry={620} fill={BLACK} opacity={0.1} />
      <ellipse cx={1120} cy={800} rx={170 * squeeze} ry={560} fill={BLACK} opacity={0.1} />
      <ellipse cx={170} cy={500} rx={260} ry={150} fill={WHITE} opacity={0.18} />
      {/* the acid pool with a wavy surface and bubbles */}
      <path d={`M -20 1330 ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `L ${i * 140 - 20} ${1330 + 14 * Math.sin(amb * TAU * 6 + i * 1.3)}`).join(" ")} L 1100 1960 L -20 1960 Z`} fill={STEAM} opacity={0.75} />
      <rect x={-20} y={1380} width={1120} height={560} fill={STEAM} opacity={0.35} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const k = (now * 0.5 + i * 0.37) % 1;
        return <circle key={i} cx={110 + i * 170 + 20 * Math.sin(now * 2 + i)} cy={1900 - k * 560} r={10 + (i % 3) * 5} fill={WHITE} opacity={0.6 * (1 - k)} />;
      })}
      {/* the exit ring (the muscle ring of the stomach's outlet) */}
      <g transform="translate(1000 1180)">
        <circle r={112} fill={BLUSH} /><circle r={112} fill={BLACK} opacity={0.14} />
        <circle r={78} fill={G1} /><circle r={78 - 10 * Math.sin(amb * TAU * 12)} fill={BLACK} opacity={0.5} />
        <circle r={112} fill="none" stroke={WHITE} strokeWidth={8} opacity={0.35} />
      </g>
      {/* food bits that travel with the wad toward the exit */}
      {now >= 8.5 && [[-210, 120, 56, HOT1], [-120, 190, 44, PLASTER], [160, 150, 50, SKIN_B], [240, 60, 38, HOT2]].map(([dx, dy, r, c], i) => {
        const f = clamp01((now - 8.5) / 1.2);
        return <ellipse key={i} cx={wx + (dx as number) * (2 - f) / 1} cy={wy + (dy as number) + 6 * Math.sin(amb * TAU * 20 + i)} rx={r as number} ry={(r as number) * 0.7} fill={c as string} />;
      })}
      {/* acid drops hit the wad and slide off: the wad does not change */}
      {drops.map((d, i) => d && (
        <g key={i}>
          <path d={`M ${d.x} ${d.y - 26} Q ${d.x + 16} ${d.y + 4} ${d.x} ${d.y + 14} Q ${d.x - 16} ${d.y + 4} ${d.x} ${d.y - 26} Z`} fill={STEAM} />
          {d.hit && <g opacity={0.8}><ellipse cx={d.x - 40} cy={wy - 40} rx={22} ry={8} fill={STEAM} /><ellipse cx={d.x + 40} cy={wy - 36} rx={22} ry={8} fill={STEAM} /></g>}
        </g>
      ))}
      <g transform={`translate(${wx} ${wy})`}><Wad s={1.16} amb={amb} /></g>
    </g>
  );
};
const W_ASAM = WT.asam;

/* ---------- place: the shoe (the wad sticks and strings) ---------- */
const Shoe: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const lift = 90 + 70 * Math.sin(amb * TAU * 10) ** 2;
  const pull = (lift - 90) / 70;
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill={STEAM} opacity={0.4} />
      <rect x={0} y={0} width={1080} height={1920} fill={WHITE} opacity={0.5} />
      {/* the pavement: slabs with joints */}
      <rect x={0} y={1300} width={1080} height={620} fill={G3} />
      <rect x={0} y={1300} width={1080} height={30} fill={G4} />
      {[0, 270, 540, 810, 1080].map((x) => <rect key={x} x={x - 6} y={1330} width={12} height={590} fill={G2} opacity={0.4} />)}
      <rect x={0} y={1560} width={1080} height={12} fill={G2} opacity={0.35} />
      {/* the sneaker, lifted off the ground: sole, upper, toe cap, laces */}
      <g transform={`translate(520 ${1130 - lift}) scale(1.05)`}>
        <path d="M -330 20 L 330 20 C 380 20 400 -10 380 -50 C 340 -120 220 -110 150 -150 L -140 -190 C -240 -200 -330 -150 -330 -60 Z" fill={WHITE} />
        <path d="M 150 -150 C 220 -110 340 -120 380 -50 C 400 -10 380 20 330 20 L 150 20 Z" fill={G4} />
        <path d="M -330 -60 C -330 -150 -240 -200 -140 -190 L -120 -80 L -330 -40 Z" fill={YELLOW} />
        {[-70, -20, 30, 80].map((x) => <path key={x} d={`M ${x - 40} -150 L ${x + 20} -110`} stroke={G2} strokeWidth={10} strokeLinecap="round" />)}
        <rect x={-350} y={20} width={760} height={46} rx={20} fill={G1} />
        {[-300, -220, -140, -60, 20, 100, 180, 260, 340].map((x) => <rect key={x} x={x} y={52} width={30} height={14} rx={4} fill={G2} />)}
        <ellipse cx={-120} cy={-95} rx={95} ry={30} transform="rotate(-8 -120 -95)" fill={WHITE} opacity={0.5} />
        {/* the wad is stuck to the sole and stretches into strings to the pavement */}
        <g transform="translate(0 66)">
          {[-60, -10, 40].map((x, i) => <path key={x} d={`M ${x} 0 C ${x - 6 + 8 * i} ${40 * pull + 30} ${x + 10} ${lift * 0.5} ${x - 14 + 14 * i} ${lift + 20}`} stroke={BLUSH} strokeWidth={8 - 2 * i} fill="none" strokeLinecap="round" />)}
          <ellipse cx={0} cy={4} rx={118} ry={22} fill={BLUSH} />
          <ellipse cx={-30} cy={-2} rx={50} ry={7} fill={WHITE} opacity={0.4} />
        </g>
        <g transform={`translate(0 ${66 + lift + 20})`}><ellipse cx={0} cy={0} rx={190} ry={18} fill={BLUSH} /><ellipse cx={-60} cy={-4} rx={60} ry={6} fill={WHITE} opacity={0.4} /><ellipse cx={0} cy={5} rx={190} ry={12} fill={BLACK} opacity={0.12} /></g>
      </g>
      <ellipse cx={560} cy={1318} rx={330} ry={20} fill={BLACK} opacity={0.12} />
    </g>
  );
};

/* ---------- place: the gut wall (smooth, the wad slides past) ---------- */
const GutWall: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const wx = through(WAD_WALL, now), roll = (wx / 100) * 57;
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill={WHITE} />
      <rect x={0} y={0} width={1080} height={1920} {...tissue(0.5)} />
      {/* the wall: a thick band of tissue on top with a wet shine, the lumen under it */}
      <rect x={0} y={420} width={1080} height={330} fill={BLUSH} opacity={0.7} />
      <rect x={0} y={640} width={1080} height={110} fill={BLACK} opacity={0.1} />
      <rect x={0} y={744} width={1080} height={14} fill={WHITE} opacity={0.5} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M ${i * 190 - 60} 750 q 90 -90 190 0`} fill={BLACK} opacity={0.08} />)}
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={120 + i * 220 + 14 * Math.sin(amb * TAU * 8 + i)} cy={720} rx={60} ry={9} fill={WHITE} opacity={0.5} />)}
      <rect x={0} y={1230} width={1080} height={20} fill={WHITE} opacity={0.5} />
      <rect x={0} y={1250} width={1080} height={670} fill={BLUSH} opacity={0.6} />
      <rect x={0} y={1250} width={1080} height={160} fill={BLACK} opacity={0.08} />
      {/* the wad rolls along the wall and touches it without sticking: a clean gap and a slim wet film */}
      <g transform={`translate(${wx} ${1010 + 3 * Math.sin(amb * TAU * 14)}) rotate(${roll})`}><Wad s={1.0} amb={amb} seed={2} /></g>
      <rect x={wx - 130} y={758} width={260} height={8} rx={4} fill={WHITE} opacity={0.4} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={260 + i * 250} cy={880 + 40 * Math.sin(amb * TAU * 6 + i)} r={12 + (i % 2) * 6} fill={WHITE} opacity={0.55} />)}
      {now > WT.tidak - 0.1 && (
        <g transform={`translate(${wx} 830) scale(${pop(now, WT.tidak)})`}>
          <circle r={40} fill={WHITE} /><path d="M -18 -18 L 18 18 M 18 -18 L -18 18" stroke={G1} strokeWidth={9} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/* ---------- place: the small intestine (a tube; a squeeze wave pushes the wad and the food) ---------- */
const Gut: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const blocked = now >= S.tips - 0.2;
  const wx = through(WAD_GUT, now), wave = blocked ? -400 : (wx - 70);
  const pts = Array.from({ length: 28 }, (_, i) => i * 40 - 20);
  const narrow = (x: number) => 92 * Math.exp(-(((x - wave) / 120) ** 2));
  const top = pts.map((x) => `${x} ${740 + narrow(x)}`).join(" L "), bot = pts.slice().reverse().map((x) => `${x} ${1170 - narrow(x)}`).join(" L ");
  const days = [WT.tiap, WT.tiap + 0.5, WT.tiap + 1.0, 43.5, 44.0, 44.5];
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill={WHITE} />
      <rect x={0} y={0} width={1080} height={1920} {...tissue(0.4)} />
      <rect x={-20} y={560} width={1120} height={780} rx={60} fill={BLUSH} opacity={0.75} />
      <rect x={-20} y={560} width={1120} height={150} fill={WHITE} opacity={0.16} />
      <path d={`M ${top} L ${bot} Z`} fill={PLASTER} />
      <path d={`M ${top} L ${bot} Z`} fill={WHITE} opacity={0.25} />
      {/* ring muscles: bands across the tube that thicken where the wave is */}
      {[80, 260, 440, 620, 800, 980].map((x) => <rect key={x} x={x - 14 - 6 * (1 - Math.min(1, Math.abs(x - wave) / 200))} y={560} width={28 + 12 * (1 - Math.min(1, Math.abs(x - wave) / 200))} height={780} fill={BLACK} opacity={0.08} />)}
      {!blocked && [[-300, 960, 46, HOT1], [-210, 900, 36, SKIN_B], [-140, 1010, 40, PLASTER], [-60, 940, 30, HOT2], [200, 990, 42, SKIN_B], [330, 930, 34, HOT1]].map(([dx, y, r, c], i) => {
        const x = wx + (dx as number) + (now >= WT.sisa ? 0 : 0);
        return <ellipse key={i} cx={x} cy={(y as number) + 6 * Math.sin(amb * TAU * 20 + i)} rx={r as number} ry={(r as number) * 0.72} fill={c as string} />;
      })}
      {!blocked && <g transform={`translate(${wx} ${955 + 5 * Math.sin(amb * TAU * 16)})`}><Wad s={0.95} amb={amb} seed={1} /></g>}
      {/* the squeeze arrows: the wave travels, the arrows sit on its crest */}
      {!blocked && now > WT.meremas - 0.4 && now < 27 && [0, 1].map((k) => <g key={k} transform={`translate(${wave} ${720 + k * 480})`} opacity={win(now, WT.meremas - 0.2, 26.6, 0.4)}><path d={`M -22 ${k ? 60 : -60} L 0 ${k ? 20 : -20} L 22 ${k ? 60 : -60} Z`} fill={G1} /></g>)}
      {blocked && (
        <g>
          {days.map((a, i) => now >= a - 0.05 && (
            <g key={i} transform={`translate(${280 + (i % 3) * 120 + (i > 2 ? 60 : 0)} ${1040 - Math.floor(i / 3) * 110 + 80 * (1 - clamp01((now - a) / 0.25)) * -1}) scale(${pop(now, a) * 0.78})`}>
              <Wad s={0.7} amb={amb} seed={i} />
            </g>
          ))}
          <g opacity={win(now, WT.menyumbat - 0.1, 47, 0.3)} transform="translate(840 940)">
            <circle r={64} fill={WHITE} /><circle r={64} fill="none" stroke={RED} strokeWidth={14} />
            <rect x={-7} y={-34} width={14} height={40} rx={7} fill={RED} /><circle cy={30} r={8} fill={RED} />
          </g>
        </g>
      )}
    </g>
  );
};

/* ---------- place: the doctor and the endoscopy screen ---------- */
type Pose = "idle" | "shrug" | "point";
const doctorPose = (now: number): { pose: Pose; expr: "calm" | "think" | "ouch"; la: number; ra: number } => {
  const shrug = now >= 29.3 && now < 31.2, point = now >= 31.8 && now < 33.0;
  return { pose: shrug ? "shrug" : point ? "point" : "idle", expr: shrug ? "think" : "calm", la: shrug ? -35 : point ? 160 : 115, ra: shrug ? -145 : 65 };
};
const Doctor: React.FC<{ u: number; now: number; blinkT: number }> = ({ u, now, blinkT }) => {
  const p = doctorPose(now), hip = -0.62 * u, top = hip - 0.95 * u, hy = top - 0.82 * u, bw = 0.66 * u, open = blinkClosed(blinkT, 3.4) > 0.3 ? 0.15 : 1;
  const arm = (sgn: number, ang: number) => {
    const a: [number, number] = [sgn * 0.6 * u, top + 0.3 * u], e: [number, number] = [a[0] + 0.66 * u * Math.cos((ang * Math.PI) / 180), a[1] + 0.66 * u * Math.sin((ang * Math.PI) / 180)];
    return <g key={sgn}><line x1={a[0]} y1={a[1]} x2={e[0]} y2={e[1]} stroke={WHITE} strokeWidth={0.32 * u} strokeLinecap="round" /><line x1={a[0] + 0.07 * u} y1={a[1] + 0.06 * u} x2={e[0] + 0.07 * u} y2={e[1] + 0.06 * u} stroke={G3} strokeWidth={0.09 * u} strokeLinecap="round" opacity={0.6} /><circle cx={e[0]} cy={e[1]} r={0.17 * u} fill={SKIN_B} /></g>;
  };
  const eye = (x: number) => <g><ellipse cx={x} cy={hy - 0.02 * u} rx={0.09 * u} ry={0.13 * u * open + 0.01 * u} fill={BLACK} /><circle cx={x - 0.03 * u} cy={hy - 0.07 * u} r={0.03 * u} fill={WHITE} opacity={open} /></g>;
  return (
    <g>
      <ellipse cx={0} cy={10} rx={1.5 * u} ry={0.17 * u} fill={BLACK} opacity={0.16} />
      {[-1, 1].map((sg) => <g key={sg}><rect x={sg * 0.3 * u - 0.17 * u} y={hip} width={0.34 * u} height={-hip - 0.2 * u} rx={0.12 * u} fill={G1} /><rect x={sg * 0.3 * u - 0.24 * u} y={-0.24 * u} width={0.48 * u} height={0.24 * u} rx={0.11 * u} fill={G2} /></g>)}
      {arm(-1, p.la)}
      <rect x={-bw} y={top} width={2 * bw} height={hip + 0.34 * u - top} rx={0.3 * u} fill={WHITE} />
      <rect x={0.2 * bw} y={top} width={0.8 * bw} height={hip + 0.34 * u - top} rx={0.28 * u} fill={G3} opacity={0.4} />
      <path d={`M ${-0.3 * u} ${top} L 0 ${top + 0.62 * u} L ${0.3 * u} ${top} Z`} fill={SKIN_B} />
      <path d={`M ${-0.4 * u} ${top + 0.05 * u} Q ${-0.5 * u} ${top + 0.9 * u} 0 ${top + 1.0 * u} Q ${0.5 * u} ${top + 0.9 * u} ${0.4 * u} ${top + 0.05 * u}`} stroke={G1} strokeWidth={0.07 * u} fill="none" strokeLinecap="round" />
      <circle cx={0} cy={top + 1.02 * u} r={0.1 * u} fill={G2} />
      <rect x={-0.62 * bw} y={top + 0.7 * u} width={0.34 * bw} height={0.26 * u} rx={0.05 * u} fill={G4} />
      {arm(1, p.ra)}
      <ellipse cx={0} cy={hy} rx={0.95 * u} ry={0.86 * u} fill={SKIN_B} />
      <ellipse cx={0.28 * u} cy={hy + 0.1 * u} rx={0.66 * u} ry={0.74 * u} fill={BLACK} opacity={0.08} />
      <path d={`M ${-0.96 * u} ${hy - 0.12 * u} Q ${-0.9 * u} ${hy - 0.98 * u} 0 ${hy - 0.94 * u} Q ${0.9 * u} ${hy - 0.98 * u} ${0.96 * u} ${hy - 0.12 * u} Q ${0.5 * u} ${hy - 0.55 * u} 0 ${hy - 0.52 * u} Q ${-0.5 * u} ${hy - 0.55 * u} ${-0.96 * u} ${hy - 0.12 * u} Z`} fill={BLACK} />
      <ellipse cx={-0.55 * u} cy={hy + 0.25 * u} rx={0.13 * u} ry={0.08 * u} fill={BLUSH} opacity={0.5} /><ellipse cx={0.55 * u} cy={hy + 0.25 * u} rx={0.13 * u} ry={0.08 * u} fill={BLUSH} opacity={0.5} />
      {eye(-0.33 * u)}{eye(0.33 * u)}
      <path d={`M ${-0.5 * u} ${hy - 0.28 * u + (p.expr === "think" ? 0.05 * u : 0)} L ${-0.18 * u} ${hy - 0.3 * u}`} stroke={BLACK} strokeWidth={0.05 * u} strokeLinecap="round" />
      <path d={`M ${0.18 * u} ${hy - 0.3 * u} L ${0.5 * u} ${hy - 0.28 * u - (p.expr === "think" ? 0.07 * u : 0)}`} stroke={BLACK} strokeWidth={0.05 * u} strokeLinecap="round" />
      <g fill="none" stroke={G1} strokeWidth={0.05 * u}><rect x={-0.56 * u} y={hy - 0.2 * u} width={0.46 * u} height={0.38 * u} rx={0.08 * u} /><rect x={0.1 * u} y={hy - 0.2 * u} width={0.46 * u} height={0.38 * u} rx={0.08 * u} /><line x1={-0.1 * u} y1={hy - 0.06 * u} x2={0.1 * u} y2={hy - 0.06 * u} /></g>
      <path d={p.expr === "think" ? `M ${-0.14 * u} ${hy + 0.42 * u} L ${0.14 * u} ${hy + 0.38 * u}` : `M ${-0.15 * u} ${hy + 0.36 * u} Q 0 ${hy + 0.46 * u} ${0.15 * u} ${hy + 0.36 * u}`} stroke={BLACK} strokeWidth={0.05 * u} fill="none" strokeLinecap="round" />
    </g>
  );
};
const Clinic: React.FC<{ now: number; amb: number; tw: number }> = ({ now, amb, tw }) => {
  const FLOOR_Y = 1500;
  const blink = Math.sin(amb * TAU * 24) > 0 ? 1 : 0.4;
  return (
    <g>
      <rect x={0} y={0} width={1080} height={FLOOR_Y} fill={STEAM} opacity={0.35} />
      <rect x={0} y={0} width={1080} height={FLOOR_Y} fill={WHITE} opacity={0.55} />
      <rect x={0} y={0} width={1080} height={110} fill={STEAM} opacity={0.45} />
      <rect x={0} y={FLOOR_Y} width={1080} height={420} fill={G4} />
      <rect x={0} y={FLOOR_Y} width={1080} height={22} fill={G3} opacity={0.6} />
      {[0, 270, 540, 810, 1080].map((x) => <rect key={x} x={x} y={FLOOR_Y + 22} width={6} height={400} fill={G3} opacity={0.35} />)}
      {/* a poster of the digestive tube on the wall */}
      <rect x={760} y={420} width={240} height={330} rx={12} fill={WHITE} /><rect x={760} y={420} width={240} height={34} rx={12} fill={YELLOW} />
      <path d="M 820 500 C 820 560 940 540 940 600 C 940 660 830 650 840 700" stroke={BLUSH} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M 880 470 L 880 500" stroke={G2} strokeWidth={8} strokeLinecap="round" />
      {/* the endoscopy trolley and its screen: a round view of an empty stomach */}
      <rect x={90} y={1380} width={460} height={34} rx={8} fill={G2} /><rect x={118} y={1414} width={14} height={76} fill={G2} /><rect x={508} y={1414} width={14} height={76} fill={G2} />
      <circle cx={125} cy={1500} r={22} fill={G1} /><circle cx={515} cy={1500} r={22} fill={G1} />
      <rect x={70} y={780} width={500} height={600} rx={30} fill={G1} />
      <rect x={96} y={806} width={448} height={548} rx={18} fill={G2} opacity={0.55} />
      <circle cx={320} cy={1050} r={190} fill={BLACK} />
      <circle cx={320} cy={1050} r={176} fill={BLUSH} />
      <circle cx={320} cy={1050} r={176} fill={WHITE} opacity={0.15} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${170 + i * 20} ${1000 + i * 36} Q 320 ${960 + i * 40 + 10 * Math.sin(amb * TAU * 8 + i)} ${470 - i * 20} ${1000 + i * 36}`} stroke={BLACK} strokeWidth={30} fill="none" opacity={0.08} strokeLinecap="round" />)}
      <ellipse cx={320} cy={1100} rx={110} ry={26} fill={STEAM} opacity={0.6} />
      {[0, 1, 2].map((i) => <circle key={i} cx={250 + i * 70} cy={1100 - ((now * 0.4 + i * 0.3) % 1) * 90} r={8 + i * 2} fill={WHITE} opacity={0.5} />)}
      <circle cx={320} cy={1050} r={176} fill="none" stroke={G1} strokeWidth={10} />
      <path d="M 320 868 L 320 920 M 320 1180 L 320 1232 M 138 1050 L 190 1050 M 450 1050 L 502 1050" stroke={WHITE} strokeWidth={5} opacity={0.5} />
      <g opacity={blink}><circle cx={150} cy={840} r={9} fill={WHITE} /><text x={170} y={850} fontSize={24} fill={WHITE} style={mono}>LANGSUNG</text></g>
      {now >= WT.belum && <g transform={`translate(320 1300) scale(${pop(now, WT.ketemu)})`} opacity={win(now, WT.ketemu, 32.9, 0.3)}><rect x={-210} y={-34} width={420} height={68} rx={34} fill={WHITE} /><text x={0} y={14} fontSize={38} fill={BLACK} textAnchor="middle" style={bold(800)}>tak ada permen karet</text></g>}
      <g transform={`translate(800 ${FLOOR_Y})`}><Doctor u={120} now={now} blinkT={tw} /></g>
    </g>
  );
};

/* ---------- place: the end of the tube and the two bars ---------- */
const End: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const wx = through(WAD_END, now), over = clamp01((now - WT.tujuh) / 2.7), small = clamp01((now - WT.empat) / 0.5);
  const out = now >= 36.6;
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill={WHITE} />
      <rect x={0} y={0} width={1080} height={1920} {...tissue(0.3)} />
      <rect x={-20} y={470} width={1120} height={360} rx={50} fill={BLUSH} opacity={0.75} />
      <rect x={-20} y={540} width={1120} height={220} fill={PLASTER} />
      <rect x={-20} y={470} width={1120} height={50} fill={WHITE} opacity={0.2} />
      {[200, 480, 760].map((x) => <rect key={x} x={x} y={470} width={26} height={360} fill={BLACK} opacity={0.07} />)}
      {now < 36.7 && <g transform={`translate(${wx} ${650 + 4 * Math.sin(amb * TAU * 14)})`}><Wad s={0.78} amb={amb} seed={3} /></g>}
      {out && <g transform={`translate(${wx + (now - 36.6) * 80} ${650 + 700 * clamp01((now - 36.6) / 1.1) ** 2}) rotate(${(now - 36.6) * 140})`} opacity={1 - clamp01((now - 37.4) / 0.4)}><Wad s={0.78} amb={amb} seed={3} /></g>}
      {/* the bars: 40 hours against 7 years, on one scale that cannot hold the second */}
      <text x={70} y={1010} fontSize={42} fill={G1} style={bold(800)} opacity={small}>sekitar 40 jam</text>
      <rect x={70} y={1030} width={Math.max(0, 14 * small)} height={76} rx={10} fill={YELLOW} />
      <rect x={70} y={1030} width={Math.max(0, 14 * small)} height={76} rx={10} fill={BLACK} opacity={0.0} />
      <text x={100} y={1090} fontSize={34} fill={G1} style={bold(700)} opacity={small}>≈ 1,7 hari</text>
      <text x={70} y={1210} fontSize={42} fill={G1} style={bold(800)} opacity={over > 0 ? 1 : 0}>tujuh tahun katanya</text>
      <rect x={70} y={1232} width={1250 * over} height={76} rx={10} fill={G1} />
      <path d={`M 1000 1220 l 20 22 l -20 22 l 20 22 l -20 22 l 20 22 l -20 22 L 1100 1330 L 1100 1220 Z`} fill={WHITE} opacity={over > 0.7 ? 1 : 0} />
      <text x={70} y={1362} fontSize={34} fill={G1} style={bold(700)} opacity={over > 0.4 ? 1 : 0}>≈ 2.555 hari</text>
      {/* the verdict stamp: white on black (B9) */}
      {now >= WT.mitos && <g transform={`translate(660 880) rotate(-6) scale(${pop(now, WT.mitos) * 1.0})`}><rect x={-230} y={-70} width={460} height={140} rx={30} fill={BLACK} /><text x={0} y={36} fontSize={104} fill={WHITE} textAnchor="middle" style={bold(800)}>MITOS</text></g>}
    </g>
  );
};

/* ---------- screen pieces ---------- */
const Card: React.FC<{ y: number; title: string; sub: string; a: number; out: number; now: number }> = ({ y, title, sub, a, out, now }) => {
  const p = springAt(now, a, true), o = 1 - clamp01((now - out) / 0.4);
  if (now < a || o <= 0) return null;
  return (
    <g transform={`translate(540 ${y + 68}) scale(${Math.max(0, p)}) translate(-540 ${-(y + 68)})`} opacity={o}>
      <rect x={SAFE.left} y={y} width={SAFE.right - SAFE.left} height={136} rx={38} fill={WHITE} />
      <rect x={SAFE.left + 28} y={y + 24} width={14} height={88} rx={7} fill={YELLOW} />
      <text x={SAFE.left + 68} y={y + 66} fontSize={50} fill={BLACK} style={bold(700)}>{title}</text>
      <text x={SAFE.left + 68} y={y + 112} fontSize={36} fill={G1} style={bold(600)}>{sub}</text>
    </g>
  );
};

/** The hours the wad takes to leave the stomach: four dots that fill, one a beat. */
const Hours: React.FC<{ now: number }> = ({ now }) => {
  const o = win(now, CARDS.jam.a, 15.2, 0.3);
  if (o <= 0) return null;
  return (
    <g opacity={o}>
      <rect x={SAFE.left} y={1250} width={SAFE.right - SAFE.left} height={130} rx={44} fill={WHITE} />
      <text x={SAFE.left + 40} y={1328} fontSize={46} fill={BLACK} style={bold(700)}>hitungan jam</text>
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={SAFE.left + 540 + i * 76} cy={1315} r={26} fill={now >= CARDS.jam.a + 0.2 + i * 0.25 ? YELLOW : G4} />)}
    </g>
  );
};

/** The hook claim at frame 0: a black box per line, the key words yellow, in the top third; the last 0.5 s of the outro brings it back (B41: the loop). */
const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now > 20 ? clamp01((now - 47.5) / 0.4) : 1 - clamp01((now - 2.0) / 0.3);
  if (o <= 0) return null;
  const lines: [string, boolean][] = [["Nempel", false], ["7 tahun?", true]];
  return (
    <g opacity={o}>
      {lines.map(([ln, key], i) => (
        <g key={ln}>
          <rect x={SAFE.left} y={250 + i * 168} width={ln.length * 70 + 70} height={148} rx={26} fill={BLACK} />
          <text x={SAFE.left + 35} y={250 + i * 168 + 112} fontSize={128} fill={key ? YELLOW : WHITE} style={bold(800)}>{ln}</text>
        </g>
      ))}
    </g>
  );
};

const Scene = (props: SceneProps) => {
  const { beat, t, story: st } = props, now = props.clock;
  const total = st.beats.reduce((a, b) => a + b.dur, 0);
  const tw = ambTime(now), amb = loopClock(tw, total, 48) / 48;
  const cam = camAt(now), hook = hookAt(now);
  const sting = beat.kind === "sting", outro = beat.kind === "outro", hookBeat = beat.kind === "hook";
  const tx = `translate(${WIDTH / 2} ${HEIGHT / 2}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`;
  const near = (x: number) => Math.abs(cam.x - (x + 540)) < 2400;
  const hp = wadPose(hook);
  return (
    <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      <rect width={WIDTH} height={HEIGHT} fill={G4} />
      <g transform={tx}>
        {near(PLACE.stomach) && <g transform={`translate(${PLACE.stomach} 0)`}><Stomach now={now} amb={amb} /></g>}
        {near(PLACE.shoe) && <g transform={`translate(${PLACE.shoe} 0)`}><Shoe now={now} amb={amb} /></g>}
        {near(PLACE.wall) && <g transform={`translate(${PLACE.wall} 0)`}><GutWall now={now} amb={amb} /></g>}
        {near(PLACE.gut) && <g transform={`translate(${PLACE.gut} 0)`}><Gut now={now} amb={amb} /></g>}
        {near(PLACE.clinic) && <g transform={`translate(${PLACE.clinic} 0)`}><Clinic now={now} amb={amb} tw={tw} /></g>}
        {near(PLACE.end) && <g transform={`translate(${PLACE.end} 0)`}><End now={now} amb={amb} /></g>}
      </g>
      {hook > 0 && (
        <g>
          <rect width={WIDTH} height={HEIGHT} fill={YELLOW} opacity={hook} />
          <g opacity={Math.min(1, hook * 6)}>
            <g transform={`translate(${hp.x - 170 * hook} ${hp.y + 330 * hook}) scale(${HERO.s * 0.5 * hook})`}><Stick /></g>
            <g transform={`translate(${hp.x} ${hp.y}) scale(1)`}><Wad s={hp.s} amb={amb} /></g>
          </g>
        </g>
      )}
      <Card y={1260} title="Karet dasar" sub="tidak bisa dicerna" a={CARDS.kar.a} out={CARDS.kar.out} now={now} />
      <Hours now={now} />
      <Card y={1260} title="Menempel kuat" sub="di sol sepatu" a={CARDS.tempel.a} out={CARDS.tempel.out} now={now} />
      <Card y={1260} title="Dinding usus: licin" sub="tidak menempel" a={CARDS.lepas.a} out={CARDS.lepas.out} now={now} />
      <Card y={1260} title="Sekitar 40 jam" sub="lalu keluar bersama tinja" a={CARDS.jam40.a} out={CARDS.jam40.out} now={now} />
      <Card y={1400} title="Tujuh tahun = 2.555 hari" sub="7 × 365, bukan di perut" a={CARDS.tahun7.a} out={CARDS.tahun7.out + 0.8} now={now} />
      <Card y={1260} title="Tiap hari, menumpuk" sub="usus bisa tersumbat" a={CARDS.tiap.a} out={CARDS.tiap.out} now={now} />
      {(hookBeat || outro) && <HookText now={now} />}
      {sting && <StingMark slug="apakah-menelan-permen-karet-be" t={t} clock={now} />}
      {!hookBeat && !sting && !outro && <TopText key={beat.id} kicker={KICKER[beat.id]} headline={beat.text} t={t} />}
      {!hookBeat && !sting && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
