/* The four places of "Baca di tempat gelap bikin mata minus?" (B75), each in its own 1080 px wide strip of the world, drawn new for this video (B42,
   B89): the blanket tent where the boy reads by a flashlight, the lens into his eye with its focusing muscle, the eye-test room with a letter chart and
   a cut-open eyeball model, and the sunny football field. Every place lives (B25, B75 b): the beam flickers, a moth circles in it, dust drifts, the
   blanket sways; the muscle squeezes and light runs through the lens; the chart blurs and a trial frame swings; the ball flies, the kite bobs.
   Flat, two tones per part, no outlines, tokens only; objects have no faces (B44). */
import React from "react";
import { BLACK, FONT_BOLD, G1, G2, G3, G4, ISO, LAB, THEMES, WHITE, YELLOW } from "../../src/design/index.ts";
import { EYE, LAPANGAN, MATA, PERIKSA, SLAM, TENDA, W, panjangAt, tegangAt } from "./plan.ts";
import { TAU, Tag, hash, lerp, ramp, smooth, win, type PlaceProps } from "./bits.tsx";
import { AnakDuduk, AnakMain, Senter, type Wajah } from "./cast.tsx";

const font = { fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: 800 } as const;
const TOP = -700, TALL = 4600;
/** A few lines of the story he reads, for the close-up of the page. */
const CERITA = ["Si Kancil melompat", "ke batu di tengah", "sungai. Buaya-buaya", "berbaris rapi,", "menunggu dihitung", "satu per satu...", "Kancil tersenyum."];

/** The boy's face through the video (the hook has its own, index.tsx). */
const wajahAt = (now: number): Wajah => {
  if (now < 5.5) return { mata: "buka", liriky: 0.9, mulut: "datar" };
  if (now < 11.0) return { mata: "sipit", alis: -0.7, mulut: "datar" };
  if (now < SLAM) {
    const merah = smooth((now - W.merah) / 0.5);
    const wob = now > W.pusing ? 7 * Math.sin((now - W.pusing) * 9) : 0;
    return { mata: "lelah", alis: -0.3, mulut: now > W.capek && now < 13.1 ? "o" : "datar", merah, tilt: wob };
  }
  if (now < W.cuma) return { mata: "cerah", alis: 1.2, mulut: "o", merah: 1 };
  if (now < W.dipejamkan) return { mata: "buka", alis: 0.4, mulut: "senyum", merah: 1 };
  const merah = 1 - smooth((now - W.kendur) / 0.5);
  if (now < W.matanya2) return { mata: "pejam", alis: 0.2, mulut: "senyum", merah };
  return { mata: "cerah", alis: 0.8, mulut: "nyengir", merah: 0 };
};

/** The tent he makes of his blanket on the bed sheet at night: the fabric dome with its folds, the flashlight on the sheet and its beam on the book,
 *  a moth and dust in the beam, a stack of comics and a snack bag, the boy reading cross-legged; the dizzy stars and the sleepy Zs come from him. */
export const TendaPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const sway = Math.sin(amb * TAU * 5) * 14;
  const { senter: s, kid } = TENDA;
  const lens = { x: s.x + 98 * Math.cos(-0.52), y: s.y + 98 * Math.sin(-0.52) };
  const flick = 0.16 + 0.03 * Math.sin(amb * TAU * 37) + 0.02 * Math.sin(amb * TAU * 61);
  const buka = 1 - ramp(now, SLAM, 0.12);
  const buram = now < W.redup ? 0 : now < W.otot ? smooth((now - W.redup) / 0.9) : 1;
  const goyang = now > W.susah && now < W.otot ? 1 : 0;
  const sandar = win(now, W.dipejamkan, W.matanya2, 0.4);
  const head = { x: kid.x, y: 934 };
  const pusing = now > W.pusing && now < SLAM + 0.5;
  return (
    <g>
      <rect x={-20} y={TOP} width={1120} height={TALL} fill={G1} />
      {/* the dome of blanket: dark blue fabric, a lighter patch where the beam lands, curved folds that sway */}
      <path d={`M -120 1520 Q -60 ${330 + sway} 540 ${250 + sway * 0.5} Q 1140 ${330 - sway} 1200 1520 Z`} fill={ISO.water[2]} />
      <ellipse cx={560} cy={1060} rx={520} ry={560} fill={ISO.water[1]} opacity={0.35} />
      {Array.from({ length: 9 }, (_, i) => {
        const x0 = 40 + i * 125, bend = (i - 4) * 40 + sway * (i % 2 ? 1 : -1);
        return <path key={i} d={`M ${x0} 1500 Q ${x0 + bend} 900 ${540 + (x0 - 540) * 0.35} ${330 + Math.abs(x0 - 540) * 0.25}`} fill="none" stroke={i % 2 ? ISO.water[0] : BLACK} strokeWidth={10} opacity={0.18} />;
      })}
      {/* the check pattern of the blanket at its hem, both sides */}
      {[-1, 1].map((sd) => <g key={sd}>{Array.from({ length: 5 }, (_, i) => <rect key={i} x={sd < 0 ? -20 + i * 26 : 1100 - (i + 1) * 26} y={1080 + i * 60} width={26} height={460} fill={i % 2 ? ISO.water[0] : ISO.water[1]} opacity={0.4} />)}</g>)}
      {/* the sheet: white with blue dots */}
      <path d="M -40 1440 Q 540 1380 1120 1440 L 1120 3900 L -40 3900 Z" fill={ISO.cloudWhite[1]} />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i % 8) * 140 + ((Math.floor(i / 8) % 2) * 70)} cy={1480 + Math.floor(i / 8) * 90} r={14} fill={ISO.water[0]} opacity={0.55} />)}
      {/* the stack of comics and the snack bag */}
      {[0, 1, 2].map((i) => <g key={i}><rect x={800 + i * 6} y={1380 - i * 34} width={210} height={34} rx={6} fill={[ISO.organ[1], ISO.leaf[1], ISO.brass[1]][i]} /><rect x={1000 + i * 6} y={1380 - i * 34} width={10} height={34} fill={WHITE} opacity={0.8} /></g>)}
      <g transform={`translate(110 1330) rotate(-12)`}><path d="M -50 -60 L 50 -60 L 56 60 L -56 60 Z" fill={ISO.sun[2]} /><path d="M -50 -60 L 50 -60 L 52 -40 L -52 -40 Z" fill={ISO.sun[1]} /><circle cx={0} cy={10} r={24} fill={ISO.organ[1]} opacity={0.8} /></g>
      {/* the beam from the flashlight to the book, flickering, with dust in it */}
      <path d={`M ${lens.x} ${lens.y - 30} L 380 1080 L 760 1180 L ${lens.x + 10} ${lens.y + 30} Z`} fill={ISO.sun[0]} opacity={flick} />
      {Array.from({ length: 14 }, (_, i) => {
        const q = (amb * 4 + hash(i)) % 1;
        return <circle key={i} cx={lerp(lens.x, 560 + (hash(i + 4) - 0.5) * 300, q)} cy={lerp(lens.y, 1130, q) + Math.sin(q * TAU + i) * 20} r={3 + hash(i + 9) * 4} fill={WHITE} opacity={0.5 * Math.sin(q * Math.PI)} />;
      })}
      <Senter x={s.x} y={s.y} a={-30} s={1.1} />
      <AnakDuduk x={kid.x} y={kid.y} H={TENDA.H} f={wajahAt(now)} amb={amb} buka={buka} buram={buram} goyang={goyang} angguk={smooth((now - 5.4) / 0.4) * (now < 11 ? 1 : 0)} sandar={sandar} bukuTurun={ramp(now, SLAM + 0.15, 0.4)} teks={CERITA} />
      {/* the moth that circles in the beam near the flashlight: two pairs of brown wings with dark spots, flapping, and feelers */}
      {(() => {
        const a = amb * TAU * 6, mx = 215 + Math.cos(a) * 60, my = 1170 + Math.sin(a * 2) * 40, f = Math.abs(Math.sin(amb * TAU * 90));
        return (
          <g transform={`translate(${mx} ${my}) rotate(${Math.cos(a) * 20})`}>
            {[-1, 1].map((sd) => <g key={sd} transform={`scale(${sd} ${0.45 + 0.55 * f})`}><path d="M 2 -2 Q 30 -40 46 -10 Q 40 6 4 4 Z" fill={ISO.soil[1]} /><path d="M 2 4 Q 26 30 36 14 Q 30 6 4 4 Z" fill={ISO.soil[2]} /><circle cx={30} cy={-14} r={5} fill={G1} /></g>)}
            <ellipse cx={0} cy={2} rx={5} ry={14} fill={G1} />
            <path d="M -2 -10 q -8 -14 -14 -16 M 2 -10 q 8 -14 14 -16" fill="none" stroke={G1} strokeWidth={2.5} strokeLinecap="round" />
          </g>
        );
      })()}
      {/* dizzy stars round his head on "pusing"; on the slam they burst out (the signature) */}
      {pusing && Array.from({ length: 4 }, (_, i) => {
        const burst = smooth((now - SLAM) / 0.45), a = (now - W.pusing) * 5 + (i * TAU) / 4;
        const x = head.x + Math.cos(a) * (170 + burst * 420), y = head.y - 230 + Math.sin(a) * (46 + burst * 300);
        return <g key={i} opacity={1 - burst} transform={`translate(${x} ${y}) rotate(${a * 40}) scale(${1 + burst})`}><path d="M 0 -30 L 9 -9 L 30 -6 L 13 8 L 18 30 L 0 18 L -18 30 L -13 8 L -30 -6 L -9 -9 Z" fill={i % 2 ? YELLOW : WHITE} /></g>;
      })}
      {now > SLAM && now < SLAM + 0.5 && Array.from({ length: 10 }, (_, i) => {
        const u = (now - SLAM) / 0.5, a = (i / 10) * TAU;
        return <line key={`s${i}`} x1={540 + Math.cos(a) * (120 + 260 * u)} y1={1240 + Math.sin(a) * (60 + 160 * u)} x2={540 + Math.cos(a) * (170 + 340 * u)} y2={1240 + Math.sin(a) * (90 + 210 * u)} stroke={WHITE} strokeWidth={10} strokeLinecap="round" opacity={1 - u} />;
      })}
      <Tag x={520} y={1105} text="otot kendur" tx={EYE.x} ty={EYE.y + 30} a={W.ototnya} out={21.5} now={now} fs={30} dark />
      {/* the Zs while he rests with his eyes shut */}
      {now > W.istirahat - 0.3 && now < W.matanya2 && [0, 1, 2].map((i) => {
        const q = ((now - W.istirahat) * 0.8 + i / 3) % 1;
        return <text key={`z${i}`} x={660 + q * 120} y={760 - q * 220} fontSize={60 + q * 40} fill={WHITE} opacity={Math.sin(q * Math.PI)} style={font}>z</text>;
      })}
    </g>
  );
};

/** Inside the eye, side on, on the lab's dark grid: the white wall of the eyeball, the clear front (cornea), the iris, the lens hung on its fibres from
 *  the small focusing muscle above and below it, the retina at the back and the nerve leaving it. Light from a letter card runs through the lens; the
 *  muscle squeezes on "menegang" (the lens gets rounder) and the letter lands sharp on the retina on "tajam". */
export const MataPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const { x, y, r, lens, card } = MATA, teg = tegangAt(now);
  const pulse = now > W.terus && now < 10.6 ? 0.06 * Math.sin((now - W.terus) * 12) : 0;
  const m = teg + pulse, lrx = 40 + 30 * m, lry = 120 - 12 * m;
  const sharp = smooth((now - W.tajam + 0.25) / 0.4);
  const fx = lerp(x + r + 120, x + r - 18, smooth(teg));                          // where the light meets: behind the retina when slack, on it when tight
  const glow = 0.5 + 0.12 * Math.sin(amb * TAU * 7);
  const rays = [-62, 62].map((dy) => `M ${card.x + 40} ${y + dy} L ${x - r - 30} ${y + dy * 1.1} L ${lens.x} ${y + dy} L ${fx} ${y} L ${x + r - 16} ${y - dy * ((x + r - 16 - fx) / (fx - lens.x))}`);
  return (
    <g>
      <rect x={-20} y={TOP} width={1120} height={TALL} fill={LAB.slate} />
      {Array.from({ length: 22 }, (_, i) => <line key={`v${i}`} x1={i * 54} y1={TOP} x2={i * 54} y2={TOP + TALL} stroke={i % 4 ? LAB.grid : LAB.gridMajor} strokeWidth={2} />)}
      {Array.from({ length: 86 }, (_, i) => <line key={`h${i}`} x1={0} y1={TOP + i * 54} x2={1080} y2={TOP + i * 54} stroke={i % 4 ? LAB.grid : LAB.gridMajor} strokeWidth={2} />)}
      <circle cx={x} cy={y} r={r + 220} fill={LAB.glow} opacity={glow} />
      <circle cx={x} cy={y} r={r + 120} fill={LAB.glowInner} opacity={glow * 0.7} />
      {/* the optic nerve leaving the back of the eye */}
      <path d={`M ${x + r - 30} ${y - 70} Q ${x + r + 80} ${y - 80} ${x + r + 260} ${y - 60} L ${x + r + 260} ${y + 60} Q ${x + r + 80} ${y + 80} ${x + r - 30} ${y + 70} Z`} fill={ISO.brain[1]} />
      <path d={`M ${x + r - 30} ${y + 20} Q ${x + r + 80} ${y + 30} ${x + r + 260} ${y + 20}`} fill="none" stroke={ISO.brain[2]} strokeWidth={14} />
      {/* the eyeball: the clear jelly, the white wall, the retina lining the back */}
      <circle cx={x} cy={y} r={r} fill={G4} opacity={0.22} />
      <path d={`M ${x - r * 0.72} ${y - r * 0.69} A ${r} ${r} 0 1 1 ${x - r * 0.72} ${y + r * 0.69}`} fill="none" stroke={WHITE} strokeWidth={34} />
      <path d={`M ${x - r * 0.72} ${y - r * 0.69} A ${r} ${r} 0 1 1 ${x - r * 0.72} ${y + r * 0.69}`} fill="none" stroke={G3} strokeWidth={8} transform={`translate(10 10)`} opacity={0.6} />
      <path d={`M ${x + r * 0.34} ${y - r * 0.86} A ${r - 26} ${r - 26} 0 0 1 ${x + r * 0.34} ${y + r * 0.86}`} fill="none" stroke={ISO.organ[0]} strokeWidth={20} />
      {/* the clear front (cornea) and the iris with the pupil gap */}
      <path d={`M ${x - r * 0.72} ${y - r * 0.69} Q ${x - r * 1.22} ${y} ${x - r * 0.72} ${y + r * 0.69}`} fill={ISO.water[0]} opacity={0.4} />
      <path d={`M ${x - r * 0.72} ${y - r * 0.69} Q ${x - r * 1.22} ${y} ${x - r * 0.72} ${y + r * 0.69}`} fill="none" stroke={ISO.water[0]} strokeWidth={10} />
      {[-1, 1].map((sd) => <rect key={sd} x={x - r * 0.78} y={sd < 0 ? y - r * 0.66 : y + 70} width={26} height={r * 0.66 - 70} rx={12} fill={ISO.soil[2]} />)}
      {/* the focusing muscle above and below the lens, its fibres, and the lens itself */}
      {[-1, 1].map((sd) => {
        const my = y + sd * 190;
        return (
          <g key={sd}>
            {[-24, 0, 24].map((dx) => <line key={dx} x1={lens.x + dx} y1={my - sd * 30} x2={lens.x + dx * 0.5} y2={y + sd * (lry - 6)} stroke={G3} strokeWidth={4} />)}
            <ellipse cx={lens.x} cy={my} rx={46 + 18 * m} ry={34 + 14 * m} fill={ISO.organ[1]} />
            <ellipse cx={lens.x - 8} cy={my - 6} rx={(46 + 18 * m) * 0.6} ry={(34 + 14 * m) * 0.5} fill={ISO.organ[0]} />
            {[-1, 0, 1].map((q) => <path key={q} d={`M ${lens.x - 30 - 10 * m} ${my + q * 12} Q ${lens.x} ${my + q * 12 - 8} ${lens.x + 30 + 10 * m} ${my + q * 12}`} fill="none" stroke={ISO.organ[2]} strokeWidth={4} opacity={0.7} />)}
          </g>
        );
      })}
      <ellipse cx={lens.x} cy={y} rx={lrx} ry={lry} fill={WHITE} opacity={0.82} />
      <ellipse cx={lens.x - lrx * 0.3} cy={y - lry * 0.3} rx={lrx * 0.35} ry={lry * 0.4} fill={WHITE} />
      {/* the letter card and the light from it, running */}
      <g transform={`translate(${card.x} ${y})`}><rect x={-60} y={-90} width={120} height={180} rx={12} fill={WHITE} /><text x={0} y={46} fontSize={130} textAnchor="middle" fill={BLACK} style={font}>A</text></g>
      {rays.map((d, i) => <path key={i} d={d} fill="none" stroke={ISO.sun[0]} strokeWidth={7} strokeDasharray="30 18" strokeDashoffset={-now * 160} opacity={0.9} />)}
      {/* the letter on the retina, upside down: a smear while slack, sharp on "tajam" */}
      <g transform={`translate(${x + r - 52} ${y}) rotate(180)`}>
        {[-1, 1].map((q) => <text key={q} x={q * 14 * (1 - sharp)} y={30} fontSize={86} textAnchor="middle" fill={ISO.organ[2]} opacity={0.4 * (1 - sharp)} style={font}>A</text>)}
        <text x={0} y={30} fontSize={86} textAnchor="middle" fill={BLACK} opacity={0.25 + 0.75 * sharp} style={font}>A</text>
      </g>
      {Array.from({ length: 12 }, (_, i) => { const q = (amb * 3 + hash(i)) % 1; return <circle key={`m${i}`} cx={hash(i + 2) * 1080} cy={2000 - q * 2300} r={3 + hash(i + 5) * 4} fill={WHITE} opacity={0.25} />; })}
      <Tag x={150} y={700} text="otot mata" tx={lens.x} ty={y - 228} a={W.menegang} out={10.6} now={now} dark />
    </g>
  );
};

const BARIS = ["E", "F P", "T O Z", "L P E D", "P E C F D", "E D F C Z P", "F E L O P Z D", "D E F P O T E C"];
/** The eye-test room: a pale blue wall with a grid, the floor, the letter chart (its lower rows blur on "minus"), a trial frame swinging on its peg, and
 *  the cut-open eyeball model on a stand: it stretches long on "tumbuh terlalu panjang", light from the chart meets in front of its retina. */
export const PeriksaPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const th = THEMES.sky, { chart, model, floor } = PERIKSA;
  const blur = smooth((now - W.minus) / 0.5);
  const p = panjangAt(now), r = model.r, rx = r * (1 + 0.42 * p), cx = model.x + r * 0.42 * p, y = model.y;
  const front = model.x - r, back = cx + rx, focus = model.x + r - 22;
  const ray = smooth((now - W.cahaya) / 0.5), dot = now > W.jatuh ? Math.max(0, Math.min(1.2, (now - W.jatuh) / 0.25)) : 0;
  const swing = Math.sin(amb * TAU * 6) * 7;
  return (
    <g>
      <rect x={-20} y={TOP} width={1120} height={TALL} fill={th.wall} />
      {Array.from({ length: 12 }, (_, i) => <line key={`g${i}`} x1={i * 100} y1={0} x2={i * 100} y2={floor} stroke={th.ring} strokeWidth={4} />)}
      {Array.from({ length: 16 }, (_, i) => <line key={`k${i}`} x1={0} y1={i * 100} x2={1080} y2={i * 100} stroke={th.ring} strokeWidth={4} />)}
      <rect x={-20} y={floor} width={1120} height={2600} fill={th.floor} />
      <rect x={-20} y={floor} width={1120} height={22} fill={th.floorEdge} />
      {/* the letter chart */}
      <rect x={chart.x - 14} y={chart.y - 14} width={chart.w + 28} height={chart.h + 28} rx={16} fill={G3} />
      <rect x={chart.x} y={chart.y} width={chart.w} height={chart.h} rx={8} fill={WHITE} />
      {BARIS.map((row, i) => {
        const fs = [110, 80, 62, 50, 40, 32, 26, 21][i], yy = chart.y + 20 + [110, 205, 285, 352, 410, 458, 498, 532][i] + 40, b = i >= 3 ? blur * (0.4 + i * 0.1) : 0;
        return (
          <g key={i}>
            {b > 0 && [-1, 1].map((q) => <text key={q} x={chart.x + chart.w / 2 + q * 7 * b} y={yy + q * 3 * b} fontSize={fs} textAnchor="middle" letterSpacing={fs * 0.25} fill={G2} opacity={0.5 * b} style={font}>{row}</text>)}
            <text x={chart.x + chart.w / 2} y={yy} fontSize={fs} textAnchor="middle" letterSpacing={fs * 0.25} fill={BLACK} opacity={1 - 0.7 * b} style={font}>{row}</text>
          </g>
        );
      })}
      {/* the trial frame on its peg */}
      <circle cx={960} cy={520} r={12} fill={G2} />
      <g transform={`rotate(${swing} 960 520)`}>
        <line x1={960} y1={520} x2={960} y2={600} stroke={G2} strokeWidth={6} />
        {[-1, 1].map((sd) => <g key={sd}><circle cx={960 + sd * 62} cy={650} r={52} fill={G4} opacity={0.6} /><circle cx={960 + sd * 62} cy={650} r={52} fill="none" stroke={G1} strokeWidth={14} />{[0, 1, 2, 3].map((q) => <rect key={q} x={960 + sd * 62 - 4} y={590 + q * 4} width={8} height={4} fill={G1} />)}</g>)}
        <rect x={948} y={636} width={24} height={14} rx={6} fill={G1} />
      </g>
      {/* the stand and the eyeball model, cut open side on */}
      <rect x={model.x - 16} y={y + r - 10} width={32} height={floor - y - r + 10} fill={ISO.brass[1]} />
      <ellipse cx={model.x} cy={floor - 4} rx={130} ry={26} fill={ISO.brass[2]} />
      <ellipse cx={model.x} cy={floor - 14} rx={120} ry={20} fill={ISO.brass[0]} />
      {p > 0.05 && <circle cx={model.x} cy={y} r={r} fill="none" stroke={G2} strokeWidth={6} strokeDasharray="22 16" opacity={Math.min(1, p * 2)} />}
      <ellipse cx={cx} cy={y} rx={rx} ry={r} fill={WHITE} />
      <ellipse cx={cx} cy={y} rx={rx - 26} ry={r - 26} fill={ISO.cloudWhite[1]} />
      <path d={`M ${back - 30} ${y - r * 0.62} Q ${back + 6} ${y} ${back - 30} ${y + r * 0.62}`} fill="none" stroke={ISO.organ[0]} strokeWidth={18} strokeLinecap="round" />
      <path d={`M ${front + 24} ${y - r * 0.6} Q ${front - 60} ${y} ${front + 24} ${y + r * 0.6}`} fill={ISO.water[0]} opacity={0.5} />
      {[-1, 1].map((sd) => <rect key={sd} x={front + 34} y={sd < 0 ? y - r * 0.62 : y + 50} width={20} height={r * 0.62 - 50} rx={9} fill={ISO.soil[2]} />)}
      <ellipse cx={front + 110} cy={y} rx={42} ry={92} fill={WHITE} />
      <ellipse cx={front + 98} cy={y - 26} rx={16} ry={34} fill={G4} />
      {/* the light from the chart: it meets at the old back of the eye, in front of the stretched retina, and spreads again */}
      {ray > 0 && [-60, 60].map((dy, i) => {
        const after = back - 30, spread = dy * ((after - focus) / (focus - (front + 110)));
        const d = `M ${chart.x + chart.w + 10} ${y + dy * 1.6} L ${front} ${y + dy * 1.1} L ${front + 110} ${y + dy} L ${focus} ${y} L ${after} ${y - spread}`;
        return <path key={i} d={d} fill="none" stroke={ISO.sun[1]} strokeWidth={7} strokeDasharray="30 18" strokeDashoffset={-now * 150} opacity={ray} />;
      })}
      {dot > 0 && <g><circle cx={focus} cy={y} r={22 * Math.min(1, dot)} fill={YELLOW} /><circle cx={focus} cy={y} r={22 + 30 * (dot % 1)} fill="none" stroke={YELLOW} strokeWidth={5} opacity={1 - (dot % 1)} /></g>}
      <Tag x={430} y={700} text="bola mata" tx={model.x - 40} ty={y - r + 10} a={W.bola} out={W.cahaya - 0.2} now={now} />
      <Tag x={660} y={1350} text="retina" tx={back - 22} ty={y + r * 0.45} a={W.retina} out={28.05} now={now} />
    </g>
  );
};

/** The football field on a sunny afternoon: the sky with a turning sun and a kite, green hills far off, the grass with its white lines, the goal and
 *  its net, the boy who kicks on "main" and his friend in goal who jumps. */
export const LapanganPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const { grass, kid, bola, goal } = LAPANGAN, th = THEMES.sky;
  const kick = smooth((now - (W.main - 0.25)) / 0.25), fly = smooth((now - W.main) / 0.8);
  const bx = lerp(bola.x, goal.x + 40, fly), by = lerp(bola.y, goal.y - 110, fly) - Math.sin(fly * Math.PI) * 260;
  const jump = win(now, W.luar + 0.2, W.jarang + 0.1, 0.25);
  const bob = Math.sin(amb * TAU * 8) * 24;
  return (
    <g>
      <rect x={-20} y={TOP} width={1120} height={TALL} fill={th.wall} />
      <g transform={`translate(900 640) rotate(${amb * 360 * 3})`}>{Array.from({ length: 10 }, (_, i) => <rect key={i} x={-8} y={-150} width={16} height={46} rx={8} fill={ISO.sun[0]} transform={`rotate(${i * 36})`} />)}</g>
      <circle cx={900} cy={640} r={80} fill={ISO.sun[1]} />
      <circle cx={880} cy={620} r={46} fill={ISO.sun[0]} />
      {/* the kite on its string */}
      <path d={`M 230 ${700 + bob} Q 120 1000 -30 1300`} fill="none" stroke={G2} strokeWidth={3} />
      <g transform={`translate(230 ${640 + bob}) rotate(${bob * 0.4})`}>
        <path d="M 0 -80 L 60 0 L 0 90 L -60 0 Z" fill={ISO.water[1]} /><path d="M 0 -80 L 60 0 L 0 0 Z" fill={WHITE} opacity={0.6} />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${-4 + i * 4} 90 q ${18 * Math.sin(amb * TAU * 10 + i)} 40 0 80`} fill="none" stroke={ISO.organ[1]} strokeWidth={8} strokeLinecap="round" />)}
      </g>
      <path d={`M -20 ${grass} Q 200 ${grass - 120} 420 ${grass} Q 640 ${grass - 160} 900 ${grass} Q 1000 ${grass - 80} 1100 ${grass} Z`} fill={ISO.leaf[0]} />
      <rect x={-20} y={grass} width={1120} height={2800} fill={ISO.grass[0]} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-20} y={grass + 60 + i * 140} width={1120} height={70} fill={ISO.grass[1]} opacity={0.35} />)}
      <path d={`M -20 ${grass + 340} L 1100 ${grass + 300}`} stroke={WHITE} strokeWidth={10} opacity={0.8} />
      <path d={`M 620 ${grass + 70} L 1100 ${grass + 70} M 620 ${grass + 70} L 600 ${grass + 400}`} stroke={WHITE} strokeWidth={10} fill="none" opacity={0.8} />
      {/* the goal and its net */}
      <g>
        {Array.from({ length: 9 }, (_, i) => <line key={`n${i}`} x1={goal.x - 40 + i * 32} y1={goal.y - 260} x2={goal.x - 40 + i * 32} y2={goal.y} stroke={G4} strokeWidth={3} />)}
        {Array.from({ length: 8 }, (_, i) => <line key={`m${i}`} x1={goal.x - 40} y1={goal.y - 260 + i * 34} x2={goal.x + 220} y2={goal.y - 260 + i * 34} stroke={G4} strokeWidth={3} />)}
        <rect x={goal.x - 50} y={goal.y - 270} width={20} height={270} fill={WHITE} /><rect x={goal.x + 210} y={goal.y - 270} width={20} height={270} fill={WHITE} />
        <rect x={goal.x - 50} y={goal.y - 280} width={280} height={20} fill={WHITE} />
      </g>
      <AnakMain x={goal.x + 90} y={goal.y + 10} H={190} amb={amb} lompat={jump} baju={[ISO.leaf[1], ISO.leaf[2]]} celana={G1} topi={ISO.organ[1]} sarung lengan={jump > 0.2 ? [-120, -60] : [150, 30]} f={{ mata: jump > 0.2 ? "cerah" : "buka", mulut: jump > 0.2 ? "o" : "senyum" }} flip />
      {Array.from({ length: 16 }, (_, i) => { const x = hash(i) * 1080, yy = grass + 120 + hash(i + 3) * 700, s1 = Math.sin(amb * TAU * 9 + i) * 8; return <path key={`t${i}`} d={`M ${x - 18} ${yy} L ${x - 8 + s1} ${yy - 40} L ${x} ${yy} L ${x + 10 + s1} ${yy - 46} L ${x + 18} ${yy}`} fill={ISO.grass[2]} />; })}
      <AnakMain x={kid.x} y={kid.y} H={330} amb={amb} tendang={kick * (1 - smooth((now - W.main - 0.6) / 0.4))} baju={[WHITE, ISO.water[1]]} celana={ISO.water[2]} lengan={[160, 20]} f={{ mata: now > W.jarang ? "cerah" : "buka", mulut: now > W.main ? "nyengir" : "senyum" }} />
      <g transform={`translate(${bx} ${by}) rotate(${fly * 720})`}>
        <circle r={38} fill={WHITE} /><path d="M 0 -14 L 13 -4 L 8 12 L -8 12 L -13 -4 Z" fill={G1} />
        {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={30 * Math.cos((a * Math.PI) / 180 - 1.57)} cy={30 * Math.sin((a * Math.PI) / 180 - 1.57)} r={8} fill={G1} />)}
      </g>
    </g>
  );
};
