/* The shared pieces and the hook, head, brain and chain of "Kenapa bau tanah setelah hujan terasa segar". Look 2d: flat shapes, two tones per part, no outlines, tokens only,
   light from the top left. Everything is drawn new for this topic (B89). Objects have no faces (B44); the only person is the young man of the head and brain places. */
import React from "react";
import {
  BLACK, FONT_BOLD, FONT_MONO, G1, G2, G3, ISO, SAFE, SKIN_A, SKIN_B, STEAM, THEMES, WHITE, YELLOW, clamp01, springAt, textWidthEstimate,
} from "../../src/design/index.ts";
import { CARDS, HERO, W } from "./plan.ts";

export const TAU = Math.PI * 2;
export const bold = (w = 700) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
export const mono = { fontFamily: `"${FONT_MONO}", monospace`, fontWeight: 500 } as const;
export const win = (t: number, a: number, b: number, f = 0.3) => clamp01((t - a) / f) * (1 - clamp01((t - b) / f));
export const pop = (now: number, a: number) => Math.max(0, springAt(now, a, true));
export type PlaceProps = { now: number; amb: number };

/** A caption-like card: a black rounded box, a white title with its key word in yellow and a small mono line. */
export const Card: React.FC<{ y: number; title: string; key1?: string; sub?: string; a: number; out: number; now: number }> = ({ y, title, key1, sub, a, out, now }) => {
  const o = win(now, a - 0.05, out, 0.25);
  if (o <= 0) return null;
  const fs = 64, w = Math.min(SAFE.right - SAFE.left, textWidthEstimate(title, fs) + 80), p = pop(now, a - 0.05);
  const parts = key1 ? title.split(key1) : [title];
  return (
    <g opacity={o} transform={`translate(540 ${y + (1 - p) * 30})`}>
      <rect x={-w / 2} y={-62} width={w} height={sub ? 150 : 116} rx={30} fill={BLACK} opacity={0.9} />
      <text x={-w / 2 + 40} y={sub ? 0 : 10} fontSize={fs} fill={WHITE} style={bold(800)}>
        {key1 ? <>{parts[0]}<tspan fill={YELLOW}>{key1}</tspan>{parts[1]}</> : title}
      </text>
      {sub && <text x={-w / 2 + 40} y={58} fontSize={32} fill={G3} style={mono}>{sub}</text>}
    </g>
  );
};

/** A small tag with a leader line to a point of the picture (the line leaves the pill from the side that faces the point and never crosses the words). */
export const Tag: React.FC<{ x: number; y: number; text: string; tx: number; ty: number; a: number; out: number; now: number; side?: "l" | "r" }> = ({ x, y, text, tx, ty, a, out, now, side = "l" }) => {
  const o = win(now, a - 0.05, out, 0.25);
  if (o <= 0) return null;
  const fs = 46, w = textWidthEstimate(text, fs) + 56, p = pop(now, a - 0.05);
  const ax = side === "l" ? x : x + w;
  return (
    <g opacity={o}>
      <line x1={ax} y1={y + 36} x2={tx} y2={ty} stroke={BLACK} strokeWidth={5} strokeLinecap="round" opacity={0.85} />
      <circle cx={tx} cy={ty} r={9 * p} fill={BLACK} />
      <g transform={`translate(${x} ${y + (1 - p) * 16})`}>
        <rect width={w} height={72} rx={36} fill={BLACK} opacity={0.9} />
        <text x={28} y={51} fontSize={fs} fill={WHITE} style={bold(700)}>{text}</text>
      </g>
    </g>
  );
};

/** A raindrop: round, with a small highlight (a raindrop is round, not a teardrop: B27.16). */
export const Drop: React.FC<{ r: number; squash?: number }> = ({ r, squash = 1 }) => (
  <g transform={`scale(${1 / Math.sqrt(squash)} ${squash})`}>
    <circle r={r} fill={ISO.water[1]} />
    <path d={`M ${-r} 0 A ${r} ${r} 0 0 0 ${r} 0 A ${r} ${r * 0.5} 0 0 1 ${-r} 0 Z`} fill={ISO.water[2]} opacity={0.7} />
    <ellipse cx={-r * 0.36} cy={-r * 0.38} rx={r * 0.22} ry={r * 0.14} transform={`rotate(-30 ${-r * 0.36} ${-r * 0.38})`} fill={WHITE} opacity={0.85} />
  </g>
);

/** A drifting scent line: a wavy path that rises and fades. */
export const Scent: React.FC<{ x: number; y: number; h: number; amb: number; k?: number; o?: number; ph?: number }> = ({ x, y, h, amb, k = 6, o = 0.9, ph = 0 }) => {
  const pts = [0, 1, 2, 3, 4, 5].map((i) => `${i ? "L" : "M"} ${x + 16 * Math.sin(amb * TAU * k + i * 1.3 + ph)} ${y - (h / 5) * i}`).join(" ");
  return <path d={pts} stroke={STEAM} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={o} />;
};

/* ---------- the hook: a plain yellow frame, one soil clod, a raindrop that lands, a few scent lines ---------- */
const CLOD = "M -150 80 C -165 10 -120 -70 -50 -95 C 10 -122 100 -102 135 -40 C 168 10 152 70 120 90 C 60 108 -80 110 -150 80 Z";
export const Clod: React.FC<{ amb: number; hk: number }> = ({ amb, hk }) => {
  const land = clamp01((hk - 0.5) / 1.0), fall = hk < 1.5 ? -420 + 340 * land * land : -80;
  const dropVis = hk >= 0.5 && hk < 1.5;
  const burst = clamp01((hk - 1.5) / 1.2), scents = hk >= 1.5;
  const sq = 1 + 0.015 * Math.sin(amb * TAU * 12);
  return (
    <g>
      <g transform={`scale(${sq} ${2 - sq})`}>
        <path d={CLOD} transform="translate(8 12)" fill={BLACK} opacity={0.18} />
        <path d={CLOD} fill={ISO.soil[2]} />
        <path d="M 152 40 C 150 72 122 90 120 90 C 60 108 -80 110 -150 80 C -60 92 40 92 100 62 C 134 44 148 24 152 40 Z" fill={BLACK} opacity={0.22} />
        <path d="M -150 80 C -165 10 -120 -70 -50 -95 C -100 -60 -135 -10 -150 80 Z" fill={ISO.soil[1]} opacity={0.9} />
        {[[-120, 20, 18], [-96, -52, 20], [-30, -98, 22], [40, -106, 20], [110, -70, 22], [142, -6, 18], [138, 56, 18], [90, 92, 20], [10, 100, 22], [-70, 96, 20]].map(([x, y, r], i) => <circle key={`b${i}`} cx={x} cy={y} r={r} fill={ISO.soil[i % 2 ? 2 : 1]} />)}
        {[[-70, -30, 12, 8], [20, 10, 16, 9], [80, -50, 10, 7], [-20, 60, 12, 7], [100, 36, 9, 6], [-40, 20, 8, 6], [50, -20, 8, 5]].map(([x, y, rx, ry], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill={ISO.soil[0]} opacity={0.8} />)}
        <ellipse cx={-96} cy={34} rx={22} ry={15} fill={ISO.stone[1]} /><ellipse cx={-100} cy={30} rx={12} ry={7} fill={ISO.stone[0]} />
        {[-14, 6, 26].map((x, i) => <path key={i} d={`M ${x} -100 q ${i * 6 - 10} -34 ${i * 14 - 14} -56 q 14 20 10 56 Z`} fill={ISO.leaf[1 + (i % 2)]} />)}
      </g>
      {dropVis && <g transform={`translate(10 ${fall})`}><Drop r={34} squash={1 + 0.1 * Math.sin(land * Math.PI)} /></g>}
      {scents && [-70, 10, 90].map((x, i) => <g key={i} opacity={burst}><Scent x={x} y={-130 - 20 * burst} h={150 + 40 * burst} amb={amb} k={4 + i} ph={i * 2} /></g>)}
    </g>
  );
};

export const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now < 20 ? 1 - clamp01((now - 3.1) / 0.7) : clamp01((now - 56.46) / 0.4);
  if (o <= 0) return null;
  const fs = 128, lines: [string, string][] = [["Bau hujan", ""], ["itu ", "bakteri"]];
  return (
    <g opacity={o}>
      {lines.map(([a, k], i) => {
        const w = textWidthEstimate(a + k, fs) + 70;
        return (
          <g key={i}>
            <rect x={SAFE.left} y={250 + i * 168} width={w} height={148} rx={26} fill={BLACK} />
            <text x={SAFE.left + 35} y={250 + i * 168 + 112} fontSize={fs} fill={WHITE} style={bold(800)}>{a}<tspan fill={YELLOW}>{k}</tspan></text>
          </g>
        );
      })}
    </g>
  );
};

/* ---------- the head: a young man in profile, nose to the left, sniffing ---------- */
const HEAD = "M 60 -200 C -40 -215 -130 -170 -150 -90 C -156 -60 -150 -40 -152 -20 C -156 0 -190 30 -218 62 C -224 78 -205 86 -185 84 C -165 86 -158 94 -162 106 C -166 116 -150 122 -152 134 C -156 152 -150 170 -138 178 C -120 206 -70 224 -10 217 C 40 212 100 192 130 142 L 140 62 C 200 80 218 -40 172 -130 C 150 -182 110 -202 60 -200 Z";
const HAIR = "M 60 -206 C -46 -224 -136 -178 -152 -94 C -112 -120 -70 -152 -10 -152 C 60 -152 150 -112 176 -22 C 216 -62 202 -164 120 -198 C 100 -204 80 -207 60 -206 Z";
export const Head: React.FC<{ now: number; amb: number; sniff: number; eyesShut?: boolean }> = ({ now, amb, sniff, eyesShut }) => {
  const nb = 1 + 0.05 * sniff * Math.sin(now * 14);
  const brow = -8 * pop(now, W.peka - 0.1) * (now < W.tercium ? 1 : 0) - 6 * sniff;
  const blink = (amb * 57) % 4.1 < 0.14 || eyesShut;
  return (
    <g>
      <path d="M -40 190 L -40 280 L 110 280 L 120 170 Z" fill={SKIN_B} />
      <path d="M -150 330 C -130 250 -20 262 60 262 C 150 262 250 270 270 330 L 270 520 L -150 520 Z" fill={ISO.water[1]} />
      <path d="M 270 330 L 270 520 L 140 520 C 200 440 220 380 190 300 Z" fill={ISO.water[2]} opacity={0.7} />
      <path d="M -40 262 C 0 300 70 300 100 262 Z" fill={SKIN_B} />
      <path d={HEAD} fill={SKIN_A} />
      <path d="M 130 142 L 140 62 C 200 80 218 -40 172 -130 C 190 -40 170 90 130 142 Z" fill={SKIN_B} opacity={0.55} />
      <path d={HAIR} fill={G1} />
      <ellipse cx={92} cy={22} rx={28} ry={42} fill={SKIN_B} /><path d="M 86 2 C 100 14 100 34 88 46" stroke={G2} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5} />
      <g transform={`translate(-196 70) scale(${nb})`}><ellipse rx={12} ry={7} fill={G1} opacity={0.75} transform={`scale(${1 + 0.3 * sniff * Math.abs(Math.sin(now * 14))} 1)`} /></g>
      {blink ? <path d="M -132 -26 Q -112 -12 -92 -26" stroke={G1} strokeWidth={7} fill="none" strokeLinecap="round" /> : (
        <g><ellipse cx={-112} cy={-26} rx={17} ry={24} fill={G1} /><ellipse cx={-118} cy={-34} rx={6} ry={8} fill={WHITE} /></g>
      )}
      <path d={`M -142 ${-66 + brow} Q -112 ${-82 + brow} -84 ${-66 + brow * 0.5}`} stroke={G1} strokeWidth={10} fill="none" strokeLinecap="round" />
      <circle cx={-84} cy={44} r={22} fill={ISO.organ[0]} opacity={0.4} />
      <path d={sniff > 0.3 ? "M -150 140 Q -128 134 -110 142" : "M -150 140 Q -128 152 -108 138"} stroke={ISO.organ[2]} strokeWidth={7} fill="none" strokeLinecap="round" />
    </g>
  );
};

export const HeadPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const sniff = win(now, W.hidung, 44, 0.3) * (now > 38.4 && now < 42.6 ? 1 : 0.3);
  const stream = clamp01((now - 38.5) / 0.4) * (1 - clamp01((now - 42.6) / 0.5));
  const dots = Array.from({ length: 14 }, (_, i) => {
    const per = 2.4, ph = (((now * 1) - i * (per / 14)) % per + per) % per / per;
    const x = -760 + 540 * ph, y = 120 + 30 * Math.sin(ph * TAU * 2 + i);
    return { x, y, o: Math.sin(ph * Math.PI) };
  });
  const sky = THEMES.sky;
  return (
    <g>
      <rect width={1080} height={1920} fill={sky.wall} />
      <rect y={1500} width={1080} height={420} fill={sky.floor} />
      {[[120, 520, 150], [880, 640, 120]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 14 * Math.sin(amb * TAU * (2 + i))} ${y})`} opacity={0.8}><ellipse rx={s} ry={s * 0.32} fill={ISO.cloudWhite[0]} /><ellipse cx={s * 0.3} cy={-s * 0.16} rx={s * 0.5} ry={s * 0.3} fill={ISO.cloudWhite[0]} /></g>)}
      <g transform="translate(600 900)"><Head now={now} amb={amb} sniff={sniff} /></g>
      <g transform="translate(600 900)" opacity={stream}>
        {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={11} fill={WHITE} stroke={ISO.leaf[2]} strokeWidth={4} opacity={d.o} />)}
      </g>
      <DotField now={now} />
    </g>
  );
};

/** One in ten billion: a wall of tiny dots and one yellow dot that pulses. */
const DotField: React.FC<{ now: number }> = ({ now }) => {
  const o = win(now, CARDS.satu.a - 0.1, CARDS.satu.out, 0.35);
  if (o <= 0) return null;
  const cols = 30, rows = 9, hit = 4 * cols + 21;
  return (
    <g opacity={o} transform="translate(100 1230)">
      {Array.from({ length: cols * rows }, (_, i) => {
        const x = (i % cols) * 28, y = Math.floor(i / cols) * 28;
        return i === hit ? <circle key={i} cx={x} cy={y} r={11 + 4 * Math.sin(now * 8)} fill={YELLOW} /> : <circle key={i} cx={x} cy={y} r={6} fill={G3} opacity={0.8} />;
      })}
    </g>
  );
};

/* ---------- the brain: the inside of the head, the scent path to the emotion and the memory centres, a thought of rain ---------- */
const BRAIN = "M -150 -10 C -170 -90 -90 -150 -20 -140 C 40 -170 140 -140 150 -60 C 190 -20 170 70 100 80 C 60 120 -40 110 -70 80 C -130 80 -170 40 -150 -10 Z";
export const BrainPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const sky = THEMES.sky, pulse = 1 + 0.08 * Math.sin(amb * TAU * 30);
  const dotsAt = (i: number) => {
    const per = 1.6, ph = (((now * 1) - i * (per / 6)) % per + per) % per / per;
    return { x: -190 + 150 * ph, y: 72 - 90 * Math.pow(ph, 1.4), o: Math.sin(ph * Math.PI) };
  };
  const thought = pop(now, CARDS.kenang.a - 0.1) * win(now, CARDS.kenang.a - 0.1, CARDS.kenang.out, 0.3);
  return (
    <g>
      <rect width={1080} height={1920} fill={sky.wall} />
      <rect y={1500} width={1080} height={420} fill={sky.floor} />
      <g transform="translate(470 1010) scale(1.45)">
        <path d={HEAD} fill={SKIN_A} opacity={0.55} />
        <path d={HAIR} fill={G1} opacity={0.7} />
        <g transform="translate(20 -60)">
          <path d={BRAIN} fill={ISO.brain[1]} />
          <path d="M -150 -10 C -170 -90 -90 -150 -20 -140 C -70 -110 -130 -60 -150 -10 Z" fill={ISO.brain[0]} opacity={0.9} />
          <path d="M 150 -60 C 190 -20 170 70 100 80 C 130 30 150 -10 150 -60 Z" fill={ISO.brain[2]} opacity={0.8} />
          {["M -100 -60 C -60 -90 -20 -50 -50 -20", "M 0 -100 C 40 -120 70 -80 40 -50 C 20 -30 60 -10 90 -30", "M -90 20 C -50 50 -10 30 -30 0", "M 60 30 C 90 60 120 40 110 10"].map((d, i) => <path key={i} d={d} stroke={ISO.brain[2]} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />)}
          <path d="M -200 130 C -150 110 -120 90 -70 60" stroke={ISO.organ[2]} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />
          {[0, 1, 2, 3, 4, 5].map((i) => { const d = dotsAt(i); return <circle key={i} cx={d.x} cy={d.y + 60} r={9} fill={WHITE} stroke={ISO.leaf[2]} strokeWidth={3.5} opacity={d.o} />; })}
          <g transform={`translate(-20 34) scale(${pulse})`}><path d="M -26 0 C -26 -26 22 -34 30 -8 C 36 18 0 34 -22 24 C -26 16 -28 8 -26 0 Z" fill={ISO.organ[1]} /><path d="M -26 0 C -26 -20 4 -26 14 -18 C -8 -14 -20 -6 -26 0 Z" fill={ISO.organ[0]} opacity={0.9} /></g>
          <g transform="translate(46 8)"><path d="M -10 -30 C 30 -40 56 -10 40 26 C 30 44 6 46 -4 36 C 14 30 24 10 12 -6 C 4 -16 -14 -16 -10 -30 Z" fill={ISO.leaf[1]} transform={`scale(${pulse} ${pulse})`} /><path d="M -10 -30 C 14 -36 30 -30 38 -16 C 20 -22 4 -22 -10 -30 Z" fill={ISO.leaf[0]} opacity={0.9} /></g>
        </g>
      </g>
      <Tag x={90} y={1330} text="emosi" tx={400} ty={1040} a={CARDS.emosi.a} out={CARDS.emosi.out} now={now} />
      <Tag x={640} y={1330} text="ingatan" tx={560} ty={1010} a={CARDS.ingat.a} out={CARDS.ingat.out} now={now} />
      {thought > 0.01 && (
        <g transform={`translate(700 570) scale(${thought * 1.3})`} opacity={Math.min(1, thought)}>
          {[[-130, 190, 14], [-90, 150, 22], [-60, 100, 32]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={WHITE} />)}
          <g fill={WHITE}><ellipse rx={190} ry={120} /><circle cx={-120} cy={-60} r={70} /><circle cx={110} cy={-70} r={76} /><circle cx={-20} cy={-100} r={80} /></g>
          <rect x={-80} y={-76} width={160} height={150} rx={10} fill={ISO.water[0]} />
          {[0, 1, 2, 3].map((i) => { const ph = (((now * 1.2 + i * 0.27) % 1) + 1) % 1; return <path key={i} d={`M ${-60 + i * 40} ${-70 + ph * 130} l -6 22`} stroke={ISO.water[2]} strokeWidth={6} strokeLinecap="round" opacity={0.85} />; })}
          <rect x={-80} y={-76} width={160} height={150} rx={10} fill="none" stroke={ISO.soil[2]} strokeWidth={10} />
          <line x1={0} y1={-76} x2={0} y2={74} stroke={ISO.soil[2]} strokeWidth={8} /><line x1={-80} y1={0} x2={80} y2={0} stroke={ISO.soil[2]} strokeWidth={8} />
        </g>
      )}
    </g>
  );
};

/* ---------- the chain: bacteria, a drop, a nose ---------- */
export const ChainPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const mint = THEMES.mint, k = (a: number) => pop(now, a);
  const rows: [number, number, string][] = [[560, 51.7, "bakteri"], [930, 54.3, "tetes air"], [1300, 55.45, "hidungmu"]];
  return (
    <g>
      <rect width={1080} height={1920} fill={mint.wall} />
      <rect y={1500} width={1080} height={420} fill={mint.floor} />
      {rows.map(([y, a, label], i) => (
        <g key={label} opacity={Math.min(1, k(a) * 1.5)} transform={`translate(0 ${(1 - k(a)) * 40})`}>
          <circle cx={330} cy={y} r={140} fill={WHITE} /><circle cx={330} cy={y} r={140} fill={mint.ring} opacity={0.4} />
          {i === 0 && <g transform={`translate(330 ${y})`}>{[[-60, -30, -20], [20, -50, 30], [50, 20, -50], [-30, 40, 60], [-80, 30, 10]].map(([x, yy, r], j) => (
            <g key={j} transform={`translate(${x} ${yy + 4 * Math.sin(amb * TAU * 10 + j)}) rotate(${r})`}><rect x={-30} y={-13} width={60} height={26} rx={13} fill={ISO.leaf[1]} /><rect x={-30} y={-13} width={60} height={10} rx={5} fill={ISO.leaf[0]} opacity={0.8} /></g>))}</g>}
          {i === 1 && <g transform={`translate(330 ${y + 6 * Math.sin(amb * TAU * 12)})`}><Drop r={78} /></g>}
          {i === 2 && <g transform={`translate(330 ${y + 10}) scale(0.5)`}><path d="M 40 -150 C -10 -140 -30 -60 -60 -10 C -100 40 -110 70 -60 90 C -30 100 -10 80 20 90 C 70 100 100 40 90 -30 C 80 -100 70 -140 40 -150 Z" fill={SKIN_A} /><ellipse cx={-30} cy={72} rx={14} ry={9} fill={G1} opacity={0.7} /></g>}
          <text x={510} y={y + 24} fontSize={72} fill={BLACK} style={bold(800)}>{label}</text>
        </g>
      ))}
      {[[745, 54.1], [1115, 55.3]].map(([y, a], i) => {
        const p = k(a);
        return <g key={i} opacity={Math.min(1, p)} transform={`translate(330 ${y + 4 * Math.sin(amb * TAU * 8 + i)})`}><path d="M -26 -24 L 26 -24 L 26 -6 L 46 -6 L 0 40 L -46 -6 L -26 -6 Z" fill={G1} /></g>;
      })}
    </g>
  );
};
export { HERO };
