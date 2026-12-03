/* The ground, the porous surface under one drop and the garden bed under light and heavy rain of "Kenapa bau tanah setelah hujan terasa segar". Look 2d: flat, two tones per part, no outlines,
   tokens only, light from the top left. Real shapes (B27.16): a raindrop is round; a Streptomyces colony is a mat of branching filaments that end in chains of spores; soil is a heap of grains
   with air pores between them; an aerosol is a fine mist of tiny droplets. Everything is written new for this topic (B89). */
import React from "react";
import { G1, G3, ISO, THEMES, WHITE, clamp01 } from "../../src/design/index.ts";
import { CARDS, W } from "./plan.ts";
import { Card, Drop, Scent, Tag, TAU, mono, pop, win, type PlaceProps } from "./things.tsx";

/** A geosmin molecule, much too big to be true: a white dot with a green ring. */
const Mol: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 10, o = 1 }) => <circle cx={x} cy={y} r={r} fill={WHITE} stroke={ISO.leaf[2]} strokeWidth={r * 0.36} opacity={o} />;
const draw = (p: number) => ({ pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: 1 - clamp01(p) }) as const;

/* ---------- place 1: the dry ground, cut open ---------- */
const PORES: [number, number, number, number][] = [[250, 1130, 78, 46], [620, 1050, 92, 52], [870, 1200, 70, 42], [420, 1330, 84, 46]];
const COLONIES: { x: number; y: number; a: number; d: string[] }[] = [
  { x: 150, y: 1010, a: W.bakteri, d: ["M 0 0 C 40 -30 70 -10 110 -50", "M 40 -22 C 60 10 100 30 130 20", "M 70 -14 C 90 -40 130 -70 150 -60"] },
  { x: 700, y: 1260, a: W.bakteri + 0.25, d: ["M 0 0 C 30 30 70 20 100 60", "M 36 18 C 40 -20 80 -40 120 -30", "M 60 32 C 100 20 140 30 170 60"] },
  { x: 380, y: 1450, a: W.bakteri + 0.5, d: ["M 0 0 C 30 -20 60 -40 90 -30", "M 30 -14 C 50 20 90 30 120 10"] },
];
export const Ground: React.FC<PlaceProps> = ({ now, amb }) => {
  const peach = THEMES.peach, hot = pop(now, W.kemarau - 0.1);
  const cracks = clamp01((now - (W.kemarau - 0.2)) / 0.9);
  const mols = Array.from({ length: 16 }, (_, i) => {
    const c = COLONIES[i % 3], tip = { x: c.x + 100 + (i % 4) * 14, y: c.y - 20 + (i % 5) * 10 };
    const pore = PORES[i % 4], a = W.geosmin + i * 0.07, go = clamp01((now - (W.menumpuk + (i % 4) * 0.12)) / 1.1);
    const tx = pore[0] - pore[2] * 0.5 + ((i * 37) % (pore[2] * 1)), ty = pore[1] - 10 + ((i * 23) % 30);
    const x = tip.x + (tx - tip.x) * go + 7 * Math.sin(amb * TAU * 9 + i), y = tip.y + (ty - tip.y) * go + 7 * Math.cos(amb * TAU * 7 + i);
    return { x, y, p: pop(now, a), i };
  });
  return (
    <g>
      <rect width={1080} height={800} fill={peach.wall} />
      {/* the sun: partly behind the right edge, its rays turn slowly */}
      <g transform={`translate(930 520)`}>
        <g transform={`rotate(${amb * 360 * 2})`}>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-9} y={-190 - 8 * hot} width={18} height={50} rx={9} fill={ISO.sun[2]} transform={`rotate(${i * 30})`} />)}</g>
        <circle r={118} fill={ISO.sun[1]} /><path d="M -118 0 A 118 118 0 0 0 118 0 A 118 80 0 0 1 -118 0 Z" fill={ISO.sun[2]} opacity={0.6} />
      </g>
      {[[200, 480, 110], [560, 400, 80]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 30 * Math.sin(amb * TAU * (1 + i) + i)} ${y})`} opacity={0.75}><ellipse rx={s} ry={s * 0.3} fill={ISO.cloudWhite[0]} /><ellipse cx={s * 0.3} cy={-s * 0.15} rx={s * 0.5} ry={s * 0.28} fill={ISO.cloudWhite[0]} /></g>)}
      {[330, 480, 640].map((x, i) => <g key={i} opacity={hot}><Scent x={x} y={700} h={90} amb={amb} k={5 + i} ph={i} o={0.6} /></g>)}
      {/* grass, dried: blades sway */}
      {[80, 150, 760, 820, 990].map((x, i) => <g key={i} transform={`translate(${x} 724) rotate(${6 * Math.sin(amb * TAU * (3 + i % 3) + i)})`}>{[-16, 0, 16].map((dx, j) => <path key={j} d={`M ${dx} 0 q ${dx * 0.8 + 6} -40 ${dx * 1.4 + 10} -84 q -16 38 ${-dx * 0.2} 84 Z`} fill={ISO.sand[1 + (j % 2)]} />)}</g>)}
      {/* the cut ground */}
      <rect y={720} width={1080} height={1200} fill={ISO.soil[1]} />
      <rect y={720} width={1080} height={70} fill={ISO.soil[0]} />
      <rect y={790} width={1080} height={14} fill={ISO.soil[2]} opacity={0.35} />
      {Array.from({ length: 46 }, (_, i) => <ellipse key={i} cx={(i * 197) % 1060 + 10} cy={830 + ((i * 131) % 640)} rx={8 + (i % 4) * 3} ry={5 + (i % 3) * 2} fill={i % 3 ? ISO.soil[0] : ISO.soil[2]} opacity={0.5} />)}
      {[[90, 900, 44, 28], [960, 960, 54, 34], [780, 1430, 48, 30]].map(([x, y, rx, ry], i) => <g key={i}><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={ISO.stone[1]} /><ellipse cx={x - rx * 0.2} cy={y - ry * 0.25} rx={rx * 0.55} ry={ry * 0.4} fill={ISO.stone[0]} /></g>)}
      {[[170, 740, 150], [520, 740, 220], [820, 740, 130]].map(([x, y, h], i) => <path key={i} {...draw(cracks)} d={`M ${x} ${y} l 10 ${h * 0.25} l -16 ${h * 0.3} l 14 ${h * 0.45}`} stroke={ISO.soil[2]} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
      {PORES.map(([x, y, rx, ry], i) => <g key={i}><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={ISO.soil[2]} /><ellipse cx={x - 6} cy={y - 6} rx={rx * 0.86} ry={ry * 0.8} fill={ISO.soil[2]} opacity={0.6} /><path d={`M ${x - rx} ${y} A ${rx} ${ry} 0 0 1 ${x + rx} ${y} A ${rx} ${ry * 0.5} 0 0 0 ${x - rx} ${y} Z`} fill={ISO.soil[1]} opacity={0.5} /></g>)}
      {COLONIES.map((c, ci) => (
        <g key={ci} transform={`translate(${c.x} ${c.y}) scale(1.6)`}>
          {c.d.map((d, di) => <path key={di} {...draw((now - c.a - di * 0.25) / 0.9)} d={d} stroke={ISO.leaf[2]} strokeWidth={10} fill="none" strokeLinecap="round" />)}
          {c.d.map((d, di) => { const end = d.trim().split(" ").slice(-2).map(Number); const q = clamp01((now - c.a - di * 0.25 - 0.8) / 0.4); return q > 0 ? <g key={di} transform={`translate(${end[0]} ${end[1]})`}>{[0, 1, 2].map((s) => <circle key={s} cx={s * 13} cy={-s * 6} r={7 * q} fill={ISO.leaf[0]} />)}</g> : null; })}
        </g>
      ))}
      {mols.map((m) => m.p > 0.02 && <g key={m.i} opacity={Math.min(1, m.p)}><Mol x={m.x} y={m.y} r={15 * Math.min(1, m.p)} /></g>)}
      <Tag x={60} y={870} text="Streptomyces" tx={300} ty={985} a={CARDS.strepto.a} out={CARDS.strepto.out} now={now} />
      <Tag x={640} y={1500} text="geosmin" tx={618} ty={1060} a={CARDS.geo.a} out={CARDS.geo.out} now={now} />
    </g>
  );
};

/* ---------- place 2: the porous surface under one drop: a bubble, a burst, a mist ---------- */
const SURF = 1250;
const MPORES = [90, 250, 440, 540, 640, 830, 990];
export const Micro: React.FC<PlaceProps> = ({ now, amb }) => {
  const sky = THEMES.sky;
  const fall = clamp01((now - (W.tetes - 0.35)) / 0.6), landed = now >= W.jatuh - 0.1;
  const dropY = landed ? SURF - 95 : -140 + (SURF - 95 + 140) * fall * fall;
  const spread = clamp01((now - (W.jatuh - 0.1)) / 0.35);
  const sq = landed ? 1 - 0.38 * spread : 1 + 0.12 * fall;
  const b1 = clamp01((now - W.menjebak) / 0.8), grow = clamp01((now - W.gelembung) / 3.0), burst = now >= W.pecah - 0.1;
  const burstP = clamp01((now - (W.pecah - 0.1)) / 0.5);
  const mist = Array.from({ length: 52 }, (_, i) => {
    const p = clamp01((now - (W.pecah - 0.05 + (i % 6) * 0.05)) / (2.9 + (i % 5) * 0.2)), ang = -Math.PI / 2 + ((i * 53) % 90 - 45) * Math.PI / 180;
    const rx = 430 + (i % 7) * 18, dist = 140 + 560 * p;
    return { x: rx + Math.cos(ang) * dist * 0.55 + 90 * p + 6 * Math.sin(amb * TAU * 8 + i), y: SURF - 150 + Math.sin(ang) * dist, p, i };
  });
  const bubbles = MPORES.map((x, i) => ({ x: x + 20, y: SURF - 10 - (burst ? 0 : 0) - grow * (40 + (i % 3) * 22) - (burst ? 0 : 0), r: (12 + grow * (24 + (i % 3) * 9)) * b1, i }));
  const dropW = 300 * (1 + 0.28 * spread), dropH = 175 * (1 - 0.12 * spread);
  const bx = 540;
  return (
    <g>
      <rect width={1080} height={SURF} fill={sky.wall} />
      {[[120, 520, 130], [900, 600, 100]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 18 * Math.sin(amb * TAU * (2 + i))} ${y})`} opacity={0.7}><ellipse rx={s} ry={s * 0.3} fill={ISO.cloudWhite[0]} /><ellipse cx={s * 0.3} cy={-s * 0.15} rx={s * 0.5} ry={s * 0.28} fill={ISO.cloudWhite[0]} /></g>)}
      {[200, 480, 760, 960].map((x, i) => { const ph = ((now * 0.9 + i * 0.31) % 1); return <path key={i} d={`M ${x} ${400 + ph * 600} l -6 22`} stroke={ISO.water[0]} strokeWidth={5} strokeLinecap="round" opacity={0.5 * (landed ? 1 : 0.5)} />; })}
      {/* the ground: grains with air pores between them */}
      <rect y={SURF} width={1080} height={670} fill={ISO.soil[1]} />
      <rect y={SURF} width={1080} height={26} fill={ISO.soil[0]} />
      {Array.from({ length: 36 }, (_, i) => <ellipse key={i} cx={(i * 173) % 1060 + 10} cy={SURF + 60 + ((i * 97) % 560)} rx={26 + (i % 3) * 8} ry={18 + (i % 4) * 5} fill={i % 3 ? ISO.soil[0] : ISO.soil[2]} opacity={0.55} />)}
      {MPORES.map((x, i) => <g key={i}><ellipse cx={x} cy={SURF + 52 + (i % 2) * 14} rx={46} ry={40 + (i % 2) * 10} fill={ISO.soil[2]} /><ellipse cx={x - 8} cy={SURF + 44 + (i % 2) * 14} rx={32} ry={26} fill={ISO.soil[2]} opacity={0.55} /><rect x={x - 28} y={SURF - 2} width={56} height={22} fill={ISO.soil[2]} /></g>)}
      {/* the drop and the bubbles trapped under it */}
      {!landed && fall > 0 && <g transform={`translate(${bx} ${dropY})`}><Drop r={86} squash={sq} /></g>}
      {landed && (
        <g>
          <path d={`M ${bx - dropW / 2} ${SURF} Q ${bx - dropW / 2 + 10} ${SURF - dropH * 1.3} ${bx} ${SURF - dropH * (burst ? 1.05 - 0.55 * burstP : 1.3)} Q ${bx + dropW / 2 - 10} ${SURF - dropH * 1.3} ${bx + dropW / 2} ${SURF} Z`} fill={ISO.water[1]} opacity={0.92} />
          <path d={`M ${bx - dropW / 2 + 40} ${SURF - 20} Q ${bx} ${SURF - dropH * 0.95} ${bx + dropW / 2 - 40} ${SURF - 20}`} stroke={ISO.water[2]} strokeWidth={14} fill="none" opacity={0.35} />
          <ellipse cx={bx - dropW * 0.22} cy={SURF - dropH * 0.88} rx={34} ry={14} fill={WHITE} opacity={0.7} transform={`rotate(-20 ${bx - dropW * 0.22} ${SURF - dropH * 0.88})`} />
          {!burst && bubbles.filter((b) => b.x > bx - dropW / 2 + 10 && b.x < bx + dropW / 2 - 10).map((b) => <g key={b.i} transform={`translate(${b.x} ${b.y - b.i * 4 * grow})`}><circle r={b.r} fill={WHITE} opacity={0.85} /><ellipse cx={-b.r * 0.3} cy={-b.r * 0.35} rx={b.r * 0.3} ry={b.r * 0.2} fill={ISO.water[0]} /></g>)}
        </g>
      )}
      {/* the burst: a ring, a flash of droplets and the mist that rises */}
      {burst && burstP < 1 && <circle cx={bx + 20} cy={SURF - 160} r={30 + 150 * burstP} fill="none" stroke={WHITE} strokeWidth={14 * (1 - burstP)} opacity={1 - burstP} />}
      {burst && mist.map((m) => m.p > 0 && m.p < 1 && <g key={m.i} opacity={Math.min(1, m.p * 6) * (1 - clamp01((m.p - 0.8) / 0.2))}><Mol x={m.x} y={m.y} r={11 + (m.i % 3) * 3} /></g>)}
      {burst && mist.slice(0, 5).map((m) => m.p > 0 && m.p < 1 && <g key={m.i} opacity={0.45}><Scent x={m.x + 30} y={m.y + 90} h={110} amb={amb} k={4 + m.i} ph={m.i} /></g>)}
      {/* the camera of the study: a flash on the slow-motion record */}
      <MitCamera now={now} />
      <Tag x={60} y={1500} text="pori" tx={MPORES[0]} ty={SURF + 50} a={CARDS.pori.a} out={CARDS.pori.out} now={now} />
      <Card y={1380} title="Tetes + pori = gelembung" key1="gelembung" a={W.menjebak} out={W.pecah - 0.2} now={now} />
      <Card y={1380} title="Kamera super cepat, MIT" key1="MIT" sub="gelembung pecah, butiran melayang" a={CARDS.mit.a} out={CARDS.mit.out} now={now} />
    </g>
  );
};

const MitCamera: React.FC<{ now: number }> = ({ now }) => {
  const o = win(now, CARDS.mit.a - 0.1, CARDS.mit.out, 0.3);
  if (o <= 0) return null;
  const flash = Math.max(0, Math.sin((now - CARDS.mit.a) * 9));
  return (
    <g opacity={o} transform="translate(140 500) rotate(-8)">
      <rect x={-86} y={-50} width={172} height={110} rx={20} fill={G1} />
      <rect x={-60} y={-70} width={60} height={30} rx={8} fill={G1} />
      <circle cx={10} cy={4} r={42} fill={ISO.stone[1]} /><circle cx={10} cy={4} r={28} fill={ISO.water[2]} /><circle cx={0} cy={-6} r={9} fill={WHITE} opacity={0.8} />
      <circle cx={-62} cy={-22} r={8} fill={WHITE} opacity={0.4 + 0.6 * flash} />
    </g>
  );
};

/* ---------- place 3: a garden bed under light and heavy rain ---------- */
export const Yard: React.FC<PlaceProps> = ({ now, amb }) => {
  const sky = THEMES.sky, ground = 1180;
  const lightOn = win(now, W.ringan - 0.4, 36.2, 0.3), heavyOn = win(now, 31.6, 36.2, 0.3);
  const lightDrops = [140, 300, 470].map((x, i) => ({ x, ph: ((now * 0.55 + i * 0.37) % 1) }));
  const heavyDrops = Array.from({ length: 9 }, (_, i) => ({ x: 600 + i * 52, ph: ((now * 2.6 + i * 0.17) % 1) }));
  const mistL = Array.from({ length: 22 }, (_, i) => ({ x: 150 + (i * 47) % 360 + 10 * Math.sin(amb * TAU * 6 + i), y: ground - 130 - ((i * 61 + now * 40) % 330), i }));
  const mistR = Array.from({ length: 3 }, (_, i) => ({ x: 700 + i * 120, y: ground - 120 - 40 * ((now * 0.6 + i * 0.4) % 1), i }));
  return (
    <g>
      <rect width={1080} height={ground} fill={sky.wall} />
      <g transform={`translate(${290 + 12 * Math.sin(amb * TAU * 3)} 470)`} opacity={lightOn ? 1 : 0.7}><ellipse rx={190} ry={60} fill={ISO.cloudWhite[1]} /><ellipse cx={-60} cy={-40} rx={110} ry={62} fill={ISO.cloudWhite[0]} /><ellipse cx={70} cy={-44} rx={120} ry={66} fill={ISO.cloudWhite[0]} /></g>
      <g transform={`translate(${790 + 16 * Math.sin(amb * TAU * 4 + 1)} 440)`}><ellipse rx={230} ry={76} fill={ISO.cloudGrey[2]} /><ellipse cx={-70} cy={-52} rx={130} ry={74} fill={ISO.cloudGrey[1]} /><ellipse cx={80} cy={-58} rx={140} ry={80} fill={ISO.cloudGrey[1]} /></g>
      {lightDrops.map((d, i) => <g key={i} opacity={lightOn} transform={`translate(${d.x} ${560 + d.ph * 560})`}><Drop r={14} /></g>)}
      {heavyDrops.map((d, i) => <g key={i} opacity={heavyOn}><path d={`M ${d.x} ${540 + d.ph * 640} l -4 70`} stroke={ISO.water[1]} strokeWidth={9} strokeLinecap="round" /></g>)}
      <rect y={ground} width={1080} height={740} fill={ISO.soil[1]} />
      <rect y={ground} width={1080} height={24} fill={ISO.soil[0]} />
      <rect x={538} y={ground - 6} width={6} height={760} fill={ISO.soil[2]} opacity={0.5} />
      {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={(i * 181) % 1060 + 10} cy={ground + 70 + ((i * 89) % 560)} rx={22 + (i % 3) * 7} ry={14 + (i % 4) * 5} fill={i % 3 ? ISO.soil[0] : ISO.soil[2]} opacity={0.5} />)}
      {[90, 230, 400, 650, 800, 960].map((x, i) => <g key={i} transform={`translate(${x} ${ground}) rotate(${5 * Math.sin(amb * TAU * (3 + (i % 3)) + i)})`}>{[-10, 8].map((dx, j) => <path key={j} d={`M ${dx} 0 q ${dx * 0.6 + 8} -44 ${dx + 20} -78 q -14 40 -${j * 4} 78 Z`} fill={ISO.leaf[1 + j]} />)}</g>)}
      {mistL.map((m) => <g key={m.i} opacity={lightOn * clamp01((now - 30.9) / 0.6) * (0.9 - m.i * 0.01)}><Mol x={m.x} y={m.y} r={7 + (m.i % 3) * 2} /></g>)}
      {[200, 330, 450].map((x, i) => <g key={i} opacity={lightOn * clamp01((now - 30.9) / 0.6)}><Scent x={x} y={ground - 60} h={200} amb={amb} k={4 + i} ph={i} /></g>)}
      {mistR.map((m) => <g key={m.i} opacity={heavyOn * clamp01((now - 32.0) / 0.5) * 0.9}><Mol x={m.x} y={m.y} r={7} /></g>)}
      {/* the inset: a very fast drop meets the ground and no bubble forms */}
      <Inset now={now} />
      <Card y={1290} title="Ringan: banyak" key1="banyak" a={CARDS.ringan.a} out={CARDS.ringan.out} now={now} />
      <Card y={1420} title="Deras: sedikit" key1="sedikit" a={CARDS.deras.a} out={CARDS.deras.out} now={now} />
    </g>
  );
};

const Inset: React.FC<{ now: number }> = ({ now }) => {
  const o = win(now, CARDS.cepat.a - 0.1, CARDS.cepat.out, 0.3);
  if (o <= 0) return null;
  const ph = ((now - CARDS.cepat.a) * 2.2) % 1, hit = ph > 0.55;
  return (
    <g opacity={o} transform="translate(620 840)">
      <rect width={380} height={300} rx={36} fill={THEMES.cream.wall} />
      <rect y={210} width={380} height={90} rx={30} fill={ISO.soil[1]} />
      <rect y={210} width={380} height={14} fill={ISO.soil[0]} />
      {!hit && <g transform={`translate(190 ${-20 + ph / 0.55 * 220})`}><path d="M 0 -80 L 0 -12" stroke={ISO.water[0]} strokeWidth={8} strokeLinecap="round" opacity={0.7} /><Drop r={20} squash={1.15} /></g>}
      {hit && <g><path d="M 120 214 Q 190 170 260 214 Z" fill={ISO.water[1]} /><path d="M 100 206 l -24 -26 M 280 206 l 24 -26 M 190 160 l 0 -34" stroke={ISO.water[0]} strokeWidth={8} strokeLinecap="round" /></g>}
      <g transform="translate(300 90)"><circle r={34} fill="none" stroke={G3} strokeWidth={7} strokeDasharray="8 8" /><path d="M -22 -22 L 22 22 M 22 -22 L -22 22" stroke={G1} strokeWidth={9} strokeLinecap="round" /></g>
      <text x={24} y={50} fontSize={34} fill={G1} style={mono}>CEPAT</text>
    </g>
  );
};

