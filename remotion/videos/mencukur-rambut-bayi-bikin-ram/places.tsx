/* The four places of "Bayi digundul biar rambutnya tebal?" (B75), each in its own 1080 px wide strip of the world, drawn new for this video (B42,
   B89): one hair seen huge on the skin (helai), the skin cut open down to the roots (kulit), the lab of the 1970 study (lab) and the father's living
   room (rumah). Every place lives (B25, B75 b): the hair sways, specks drift, the fingertip rubs, the razor glides; blood cells run, the bulbs pulse,
   the hairs climb; the men shave, the week sheet flips, the cards rise; the curtain sways, the pinwheel turns, the baby kicks and rattles. Flat, two
   tones per part, no outlines, tokens only; objects have no faces (B44). */
import React from "react";
import { BLACK, FONT_BOLD, G1, G2, G3, G4, ISO, SKIN_A, SKIN_B, THEMES, WHITE, YELLOW } from "../../src/design/index.ts";
import { HELAI, KULIT, LAB, RUMAH, W, tumbuhAt } from "./plan.ts";
import { Label, TAU, hash, lerp, pop, ramp, smooth, win, type PlaceProps } from "./bits.tsx";
import { Ayah, Bayi, Kepala, PRIA, Peneliti, Pisau, PriaDuduk, Tangan, TanganAyah } from "./cast.tsx";

const font = { fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: 800 } as const;
const TOP = -700;
const th = THEMES.sky;

/** The theme's wall with its faint grid, from the top of the strip to `bawah`. */
const Dinding: React.FC<{ bawah: number }> = ({ bawah }) => (
  <g>
    <rect x={-20} y={TOP} width={1120} height={bawah - TOP} fill={th.wall} />
    {Array.from({ length: 13 }, (_, i) => <rect key={`v${i}`} x={i * 90} y={TOP} width={3} height={bawah - TOP} fill={th.ring} opacity={0.5} />)}
    {Array.from({ length: 30 }, (_, i) => <rect key={`h${i}`} x={-20} y={TOP + i * 90} width={1120} height={3} fill={th.ring} opacity={0.5} />).filter((_, i) => TOP + i * 90 < bawah)}
  </g>
);

/** Cut hairs falling from (x, y) after time `a`: short dark strokes that tumble down and fade over 1.2 s. */
const Rontok: React.FC<{ now: number; a: number; x: number; y: number; n?: number; s?: number; spread?: number }> = ({ now, a, x, y, n = 10, s = 1, spread = 120 }) => {
  const u = (now - a) / 1.2;
  if (u <= 0 || u >= 1) return null;
  return (
    <g opacity={1 - u}>
      {Array.from({ length: n }, (_, i) => {
        const px = x + (hash(i + 4) - 0.5) * spread + (hash(i + 8) - 0.5) * 160 * u, py = y + hash(i + 2) * 30 + 420 * u * u * s + 80 * u;
        return <line key={i} x1={px} y1={py} x2={px + 18 * s} y2={py + 8 * s} stroke={G1} strokeWidth={5 * s} strokeLinecap="round" transform={`rotate(${u * 300 + i * 40} ${px} ${py})`} />;
      })}
    </g>
  );
};

/* ------------------------------------------------------------------ helai: one hair seen huge ------------------------------------------------------------------ */

/** One hair seen huge on the skin: a tall hair tapering to a sharp tip that sways; four short stubs with flat cut tops; a fingertip comes down from
 *  the top and rubs the stubs on "terasa kasar"; "runcing" points at the tip; on "dicukur" a razor glides along the skin from the right, the hair is
 *  cut and its top tumbles away; "tumpul" points at the new flat end. Specks drift in the light. */
export const HelaiPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const { skin, long, stub, stubH, cut } = HELAI;
  const sway = Math.sin(amb * TAU * 6) * 1.6;
  const razorX = lerp(1250, -260, smooth((now - W.dicukur) / 0.6));
  const potong = now >= W.dicukur + 0.6 * ((1250 - long.x) / 1510) ? 1 : 0;                 // the razor reaches the hair
  const tCut = W.dicukur + 0.6 * ((1250 - long.x) / 1510);
  const jatuh = potong ? smooth((now - tCut) / 1.0) : 0;
  const rub = win(now, W.terasa - 0.35, W.ujung - 0.2, 0.3), jit = win(now, W.kasar - 0.05, W.kasar + 0.5, 0.08) * Math.sin(now * 70) * 6;
  const fx = 760 + Math.sin((now - W.terasa) * 7) * 110 * win(now, W.terasa, W.ujung - 0.3, 0.2), fy = lerp(-200, skin - stubH - 6, rub) + jit;
  const tumbuh = (i: number) => stubH + Math.sin(amb * TAU * 2 + i) * 3;
  const hair = (x: number, y0: number, y1: number, w: number, tip: boolean) => tip
    ? `M ${x - w / 2} ${y0} Q ${x - w * 0.45} ${lerp(y0, y1, 0.6)} ${x - 2} ${y1} L ${x + 2} ${y1} Q ${x + w * 0.45} ${lerp(y0, y1, 0.6)} ${x + w / 2} ${y0} Z`
    : `M ${x - w / 2} ${y0} L ${x - w / 2} ${y1} L ${x + w / 2} ${y1} L ${x + w / 2} ${y0} Z`;
  return (
    <g>
      <Dinding bawah={skin} />
      {/* drifting specks in the light */}
      {Array.from({ length: 22 }, (_, i) => { const q = (amb * 4 + hash(i + 11)) % 1; return <circle key={i} cx={hash(i + 3) * 1080 + Math.sin(q * TAU + i) * 30} cy={skin - 60 - q * 1500} r={4 + hash(i) * 6} fill={WHITE} opacity={0.6 * Math.sin(q * Math.PI)} />; })}
      {/* the skin with pores */}
      <rect x={-20} y={skin} width={1120} height={2600} fill={SKIN_A} />
      <rect x={-20} y={skin} width={1120} height={22} fill={SKIN_B} />
      {Array.from({ length: 26 }, (_, i) => <ellipse key={i} cx={hash(i + 30) * 1080} cy={skin + 70 + hash(i + 50) * 600} rx={22} ry={9} fill={SKIN_B} opacity={0.35} />)}
      {/* the short stubs with their flat cut tops */}
      {stub.map((x, i) => <g key={i}><path d={hair(x, skin + 6, skin - tumbuh(i), long.w, false)} fill={G1} /><rect x={x - long.w / 2 + 8} y={skin - tumbuh(i)} width={10} height={tumbuh(i)} fill={G2} /><ellipse cx={x} cy={skin - tumbuh(i)} rx={long.w / 2} ry={7} fill={G2} /></g>)}
      {/* the tall hair: whole until the razor reaches it, then the stub stays and the top tumbles away */}
      <g transform={`rotate(${potong ? 0 : sway} ${long.x} ${skin})`}>
        {!potong && <><path d={hair(long.x, skin + 6, long.tip, long.w, true)} fill={G1} /><path d={hair(long.x - 9, skin, long.tip + 80, 10, true)} fill={G2} /></>}
        {potong > 0 && <><path d={hair(long.x, skin + 6, cut, long.w, false)} fill={G1} /><ellipse cx={long.x} cy={cut} rx={long.w / 2} ry={7} fill={G2} /></>}
      </g>
      {potong > 0 && jatuh < 1 && (
        <g opacity={1 - ramp(jatuh, 0.7, 0.3)} transform={`translate(${-260 * jatuh} ${700 * jatuh * jatuh}) rotate(${-80 * jatuh} ${long.x} ${cut})`}>
          <path d={hair(long.x, cut, long.tip, long.w * 0.98, true)} fill={G1} />
        </g>
      )}
      {/* the fingertip that feels the stubs, from the top edge */}
      {rub > 0 && <g transform={`translate(${fx} ${fy})`}>
        <rect x={-90} y={-1400} width={180} height={1400} rx={90} fill={SKIN_A} />
        <rect x={20} y={-1400} width={60} height={1380} rx={30} fill={SKIN_B} opacity={0.35} />
        <rect x={-58} y={-200} width={116} height={140} rx={50} fill={ISO.brain[0]} />
        {[0, 1, 2].map((k) => <path key={k} d={`M ${-60 + k * 10} ${-40 - k * 22} Q 0 ${-60 - k * 22} ${60 - k * 10} ${-40 - k * 22}`} fill="none" stroke={SKIN_B} strokeWidth={5} opacity={0.6} />)}
      </g>}
      {/* the razor gliding along the skin, its handle up to the right (held off-frame) */}
      {now > W.dicukur - 0.1 && now < W.dicukur + 0.8 && <g transform={`translate(${razorX} ${cut + 30})`}><Pisau w={240} a={-143} /><line x1={150} y1={-200} x2={700} y2={-900} stroke={ISO.water[2]} strokeWidth={60} strokeLinecap="round" /></g>}
      <Rontok now={now} a={tCut} x={long.x} y={cut - 20} n={8} s={1.4} />
      <Label x={520} y={300} text="runcing" tx={long.x + 4} ty={long.tip + 6} a={W.runcing - 0.05} out={W.tapi} now={now} />
      <Label x={470} y={1010} text="tumpul" tx={long.x + 20} ty={cut} a={W.tumpul - 0.05} out={9.5} now={now} />
    </g>
  );
};

/* ------------------------------------------------------------------ kulit: the skin cut open ------------------------------------------------------------------ */

/** The skin cut open: the air above, the outer layer, the pink layer with its four roots (sheaths down to round bulbs), the fat below with a vessel
 *  whose red cells run along it. The hairs climb from the bulbs on "tumbuh" (chevrons rise in the sheaths); the bulbs glow on "akarnya"; on
 *  "Pisau cukur" a razor glides along the surface and cuts what sticks out, the roots stay; a yellow gap line marks how far below they are. */
export const KulitPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const { surface, epi, fat, roots, bulb, top } = KULIT;
  const rx = lerp(1250, -280, smooth((now - W.cukur) / 1.1));
  const tCut = (x: number) => W.cukur + 1.1 * ((1250 - x) / 1530);
  const glow = win(now, W.akarnya - 0.05, W.kulit + 0.3, 0.2) * (0.6 + 0.4 * Math.sin(now * 9));
  const naik = win(now, W.tumbuh - 0.1, W.pisau, 0.2);
  const gap = ramp(now, W.menyentuh - 0.05, 0.4) * (1 - ramp(now, 15.5, 0.2));
  return (
    <g>
      <Dinding bawah={surface} />
      {/* the layers */}
      <rect x={-20} y={surface} width={1120} height={epi - surface} fill={SKIN_A} />
      <rect x={-20} y={surface} width={1120} height={12} fill={SKIN_B} />
      <rect x={-20} y={epi} width={1120} height={fat - epi} fill={ISO.brain[0]} />
      <rect x={-20} y={fat} width={1120} height={2400} fill={ISO.sand[0]} />
      {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={(i % 7) * 170 + (i > 6 ? 85 : 0)} cy={fat + 90 + (i > 6 ? 150 : 0)} rx={78} ry={62} fill={ISO.sand[1]} opacity={0.5} />)}
      {/* the vessel with running cells */}
      <path d={`M -20 ${fat - 60} C 270 ${fat - 120}, 540 ${fat}, 810 ${fat - 70} S 1100 ${fat - 40}, 1120 ${fat - 60}`} fill="none" stroke={ISO.organ[0]} strokeWidth={46} />
      {Array.from({ length: 12 }, (_, i) => { const q = (amb * 20 + i / 12) % 1, x = q * 1140 - 20, y = fat - 60 + Math.sin(q * TAU * 1.3) * 32; return <ellipse key={i} cx={x} cy={y} rx={15} ry={10} fill={ISO.organ[2]} />; })}
      {/* the four roots: sheath, bulb, the hair through the surface */}
      {roots.map((x, i) => {
        const cutAt = tCut(x), cut = now >= cutAt;
        const reg = cut ? Math.min(40, (now - cutAt) * 22) : 0;
        const tip = cut ? surface - reg : top + i * 25 + Math.sin(amb * TAU * 3 + i) * 6;
        const g = 1 + glow * 0.12;
        return (
          <g key={i}>
            <rect x={x - 34} y={surface - 4} width={68} height={bulb - surface} rx={30} fill={ISO.brain[1]} />
            {naik > 0 && [0, 1, 2].map((k) => { const q = (now * 0.9 + k / 3) % 1, y = lerp(bulb - 60, surface + 30, q); return <path key={k} d={`M ${x - 16} ${y + 12} L ${x} ${y} L ${x + 16} ${y + 12}`} fill="none" stroke={WHITE} strokeWidth={6} strokeLinecap="round" opacity={naik * Math.sin(q * Math.PI)} />; })}
            <rect x={x - 11} y={tip} width={22} height={bulb - tip} rx={6} fill={G1} />
            {cut && <ellipse cx={x} cy={tip} rx={11} ry={4} fill={G2} />}
            <g transform={`translate(${x} ${bulb}) scale(${g})`}>
              {glow > 0 && <circle r={78} fill={YELLOW} opacity={glow * 0.4} />}
              <ellipse rx={52} ry={46} fill={ISO.organ[1]} />
              <ellipse cy={12} rx={24} ry={22} fill={ISO.organ[2]} />
            </g>
            <Rontok now={now} a={cutAt} x={x} y={surface - 150} n={5} s={1.2} spread={40} />
          </g>
        );
      })}
      {/* the razor along the surface, the arm up to the top right */}
      {now > W.cukur - 0.2 && now < W.cukur + 1.3 && <g transform={`translate(${rx} ${surface - 12})`}><Pisau w={230} a={-143} /><line x1={150} y1={-190} x2={800} y2={-1060} stroke={ISO.water[2]} strokeWidth={62} strokeLinecap="round" /></g>}
      {/* how far the roots are below the blade */}
      {gap > 0 && <g opacity={gap}>
        <line x1={roots[1]} y1={surface} x2={roots[1]} y2={lerp(surface, bulb - 50, gap)} stroke={YELLOW} strokeWidth={10} strokeDasharray="22 16" />
        <path d={`M ${roots[1] - 24} ${surface + 26} L ${roots[1]} ${surface} L ${roots[1] + 24} ${surface + 26}`} fill="none" stroke={YELLOW} strokeWidth={10} strokeLinecap="round" />
        {gap > 0.95 && <path d={`M ${roots[1] - 24} ${bulb - 76} L ${roots[1]} ${bulb - 50} L ${roots[1] + 24} ${bulb - 76}`} fill="none" stroke={YELLOW} strokeWidth={10} strokeLinecap="round" />}
      </g>}
      <Label x={560} y={1010} text="akar" tx={roots[1] + 50} ty={bulb} a={W.akarnya - 0.05} out={W.kulit - 0.1} now={now} />
      <Label x={560} y={560} text="kulit" tx={roots[2] + 60} ty={surface + 6} a={W.kulit - 0.05} out={W.pisau - 0.05} now={now} />
      <Label x={560} y={1010} text="tak tersentuh" tx={roots[1] + 12} ty={lerp(surface, bulb, 0.55)} a={W.menyentuh - 0.05} out={15.5} now={now} />
    </g>
  );
};

/* ------------------------------------------------------------------ lab: the 1970 study ------------------------------------------------------------------ */

/** A comparison card: a white card with a coloured header strip; `kind` draws two equal things (cross-sections, rough strands, growth bars) and a
 *  "=" between them that turns yellow on "tetap sama". */
const Kartu: React.FC<{ x: number; y: number; w: number; h: number; kind: "lebar" | "kasar" | "cepat"; a: number; now: number; amb: number }> = ({ x, y, w, h, kind, a, now, amb }) => {
  const p = pop(now, a);
  if (now < a - 0.05) return null;
  const sama = win(now, W.tetap - 0.05, 26.0, 0.15), eq = 1 + 0.25 * Math.max(0, Math.sin((now - W.tetap) * 9)) * win(now, W.tetap, W.tetap + 0.7, 0.1);
  const cx = x + w / 2, cy = y + h * 0.58, L = cx - w * 0.27, R = cx + w * 0.27;
  const rise = smooth((now - a) / 0.8);
  return (
    <g transform={`translate(${cx} ${y + h / 2}) scale(${Math.min(1, p)}) translate(${-cx} ${-(y + h / 2)})`}>
      <rect x={x + 8} y={y + 10} width={w} height={h} rx={18} fill={BLACK} opacity={0.15} />
      <rect x={x} y={y} width={w} height={h} rx={18} fill={WHITE} />
      <rect x={x} y={y} width={w} height={34} rx={14} fill={kind === "lebar" ? ISO.water[1] : kind === "kasar" ? ISO.organ[1] : ISO.leaf[1]} />
      {kind === "lebar" && [L, R].map((q, i) => <g key={i}><circle cx={q} cy={cy} r={58} fill={G4} /><circle cx={q} cy={cy} r={30} fill={G1} /><circle cx={q - 8} cy={cy - 9} r={8} fill={G2} /></g>)}
      {kind === "kasar" && [L, R].map((q, i) => <g key={i}><rect x={q - 16} y={cy - 80} width={32} height={160} rx={8} fill={G1} />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M ${q - 16} ${cy - 66 + k * 26} l 32 -10`} stroke={G2} strokeWidth={6} />)}</g>)}
      {kind === "cepat" && [L, R].map((q, i) => { const hh = 130 * rise * (0.94 + 0.06 * Math.sin(amb * TAU * 4)); return <g key={i}><rect x={q - 26} y={cy + 75 - hh} width={52} height={hh} rx={8} fill={i ? ISO.leaf[1] : ISO.leaf[2]} /><line x1={q - 40} y1={cy + 75} x2={q + 40} y2={cy + 75} stroke={G3} strokeWidth={6} /></g>; })}
      <g transform={`translate(${cx} ${cy}) scale(${eq})`}>
        <rect x={-22} y={-17} width={44} height={11} rx={5} fill={sama > 0 ? YELLOW : G2} />
        <rect x={-22} y={6} width={44} height={11} rx={5} fill={sama > 0 ? YELLOW : G2} />
      </g>
    </g>
  );
};

/** The week sheet on the wall: a board with two rings, a red header, a big week number that flips on "tiap minggu" and keeps turning. */
const LembarMinggu: React.FC<{ now: number }> = ({ now }) => {
  const { x, y, w, h } = LAB.kalender;
  const fast = Math.max(0, Math.min(4, Math.floor((now - W.tiap) / 0.3)));
  const n = now < W.tiap ? 1 : 1 + fast + Math.max(0, Math.floor((now - W.tiap - 1.2) / 1.3));
  const flip = now >= W.tiap ? ((now - W.tiap) % (now - W.tiap < 1.2 ? 0.3 : 1.3)) / 0.25 : 1;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={WHITE} />
      <rect x={x} y={y} width={w} height={54} rx={12} fill={ISO.organ[1]} />
      {[0.3, 0.7].map((q) => <rect key={q} x={x + w * q - 8} y={y - 18} width={16} height={36} rx={8} fill={G2} />)}
      <text x={x + w / 2} y={y + h * 0.8} fontSize={118} textAnchor="middle" fill={G1} style={font}>{Math.min(n, 12)}</text>
      {flip < 1 && <rect x={x} y={y + 54} width={w} height={(h - 54) * (1 - flip)} fill={G4} />}
    </g>
  );
};

/** The lab of the study: the tiled wall, the long wooden seat, the five men in shorts (they pop onto it one by one on "lima pria", shave their right
 *  shin on "mencukur", again each week), the researcher with his magnifier, the week sheet; on "Lebar", "kasar", "cepat" a card rises for each, on
 *  "tetap sama" the three "=" turn yellow. Then (the signature) the shaved shin of the middle man grows back level with his other shin. */
export const LabPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const { floor, seat, men, H, peneliti, cards, cardY, cardW, cardH } = LAB;
  const tumbuh = tumbuhAt(now);
  const shaving = now >= W.mencukur && now < 19.3;
  return (
    <g>
      <Dinding bawah={floor} />
      <rect x={-20} y={floor - 300} width={1120} height={300} fill={th.floor} opacity={0.6} />
      <rect x={-20} y={floor} width={1120} height={2600} fill={th.floor} />
      <rect x={-20} y={floor - 10} width={1120} height={16} fill={th.floorEdge} />
      <LembarMinggu now={now} />
      {/* the long wooden seat */}
      <rect x={20} y={seat - 18} width={900} height={36} rx={10} fill={ISO.soil[1]} />
      <rect x={20} y={seat + 8} width={900} height={10} rx={5} fill={ISO.soil[2]} />
      {[50, 470, 870].map((x) => <rect key={x} x={x} y={seat + 18} width={24} height={floor - seat - 18} fill={ISO.soil[2]} />)}
      {men.map((x, i) => {
        const p = Math.min(1, pop(now, W.lima + i * 0.09));
        if (p <= 0) return null;
        const cukur = shaving ? ((now - W.mencukur - i * 0.13 + 10) % 0.75) / 0.75 : undefined;
        const f = now > 24.85 && i === 2 ? { mulut: "tawa" as const, mata: "bulat" as const } : shaving ? { mulut: "datar" as const, liriky: 1 } : now > W.lebar ? { mulut: "o" as const, liriky: -1 } : {};
        return <g key={i} transform={`translate(${x} ${seat + 110}) scale(${p}) translate(${-x} ${-(seat + 110)})`}><PriaDuduk x={x} y={seat} H={H} p={PRIA[i]} f={f} amb={amb} seed={i * 0.19 + 0.05} tumbuh={tumbuh} cukur={cukur} /></g>;
      })}
      <Peneliti x={peneliti} y={floor} H={150} amb={amb} angkat={win(now, W.menyuruh - 0.1, 19.6, 0.3)} f={now > W.menyuruh ? { mulut: "senyum", lirik: -1 } : {}} />
      {cards.map((x, i) => <Kartu key={i} x={x} y={cardY} w={cardW} h={cardH} kind={(["lebar", "kasar", "cepat"] as const)[i]} a={[W.lebar, W.kasar2, W.cepat][i]} now={now} amb={amb} />)}
      {/* the signature: the two shins of the middle man, level, with a yellow line across their hair tips */}
      {now > 24.85 && <g opacity={ramp(now, 24.85, 0.2)} transform={`translate(${men[2]} ${seat + 55}) scale(${1 + 0.3 * win(now, 24.85, 25.2, 0.1)})`}>
        <rect x={-9} y={-8} width={18} height={5} rx={2} fill={YELLOW} /><rect x={-9} y={3} width={18} height={5} rx={2} fill={YELLOW} />
      </g>}
    </g>
  );
};

/* ------------------------------------------------------------------ rumah: the father's living room ------------------------------------------------------------------ */

/** A framed baby photo: the father (or the mother) as a baby, thick hair already; `nyala` 0..1 lights the frame yellow. */
const Foto: React.FC<{ x: number; y: number; amb: number; nyala: number; jepit?: boolean }> = ({ x, y, amb, nyala, jepit }) => (
  <g>
    <rect x={x - 92} y={y - 112} width={184} height={224} rx={10} fill={nyala > 0 ? YELLOW : ISO.soil[2]} />
    <rect x={x - 76} y={y - 96} width={152} height={192} rx={6} fill={ISO.sun[0]} />
    <g transform={`translate(${x} ${y + 10})`}><Kepala H={120} rambut="lebat" bayi amb={amb} f={{ mulut: "tawa" }} /></g>
    {jepit && <g transform={`translate(${x + 40} ${y - 52})`}><circle r={12} fill={ISO.organ[1]} /><circle cx={20} r={12} fill={ISO.organ[1]} /></g>}
    <rect x={x - 76} y={y + 60} width={152} height={36} fill={ISO.water[1]} />
  </g>
);

/** The father's living room: the wall, a window with a swaying curtain and a pinwheel on the sill, two baby photos, the long blue seat; the father
 *  with his hand on the baby's shoulder, the baby rattling a toy. On "bawaan" dotted arrows run from the photos to the baby's hair and the frames
 *  light; on "Gundul" his hair goes, the bits fall; on "hasilnya sama" it grows back just as thick. */
export const RumahPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const { floor, seat, ayah, bayi, H, Hb, foto } = RUMAH;
  const gundul = now >= W.gundul + 0.25 && now < W.hasilnya ? 1 : 0;
  const tumbuh = now < W.gundul + 0.25 ? 1 : now < W.hasilnya ? 0 : smooth((now - W.hasilnya) / 0.6);
  const ub = Hb / 1.4, btop = seat - 0.95 * ub, shoulder = { x: bayi - 0.42 * ub, y: btop + 0.3 * ub };
  const panah = smooth((now - W.bawaan) / 0.6) * (1 - ramp(now, W.gundul, 0.3));
  const nyala = win(now, W.orang - 0.05, W.gundul + 0.2, 0.15);
  const rattle = { x: bayi + 0.85 * ub, y: btop + 0.2 * ub + Math.sin(amb * TAU * 40) * 10 };
  const fBayi = now > W.sama2 ? { mulut: "tawa" as const, mata: "bulat" as const } : gundul ? { mulut: "o" as const, liriky: -1 } : { mulut: "senyum" as const, lirik: -1 };
  return (
    <g>
      <Dinding bawah={floor} />
      <rect x={-20} y={floor - 260} width={1120} height={260} fill={ISO.water[0]} opacity={0.35} />
      <rect x={-20} y={floor} width={1120} height={2600} fill={ISO.soil[0]} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-20} y={floor + 30 + i * 80} width={1120} height={6} fill={ISO.soil[1]} />)}
      <ellipse cx={540 + Math.sin(amb * TAU * 2) * 40} cy={floor + 150} rx={260} ry={46} fill={WHITE} opacity={0.25} />
      {/* the window, the curtain, the pinwheel on the sill */}
      <rect x={70} y={520} width={240} height={310} rx={8} fill={WHITE} />
      <rect x={86} y={536} width={208} height={278} fill={ISO.water[0]} />
      <ellipse cx={170} cy={620} rx={60} ry={24} fill={WHITE} opacity={0.8} />
      <path d={`M 60 500 L 150 500 Q ${140 + Math.sin(amb * TAU * 5) * 16} 680 ${120 + Math.sin(amb * TAU * 5) * 26} 850 L 60 850 Z`} fill={ISO.organ[0]} />
      <rect x={50} y={490} width={270} height={16} rx={8} fill={ISO.soil[2]} />
      <rect x={62} y={828} width={256} height={18} rx={6} fill={ISO.soil[1]} />
      <g transform={`translate(250 770)`}>
        <rect x={-4} y={0} width={8} height={60} fill={G3} />
        <g transform={`rotate(${amb * 360 * 30})`}>{[0, 1, 2, 3].map((k) => <path key={k} d="M 0 0 L 34 -10 L 30 22 Z" fill={[YELLOW, ISO.organ[1], ISO.leaf[1], ISO.water[1]][k]} transform={`rotate(${k * 90})`} />)}</g>
        <circle r={5} fill={WHITE} />
      </g>
      {foto.map((p, i) => <Foto key={i} x={p.x} y={p.y} amb={amb} nyala={nyala} jepit={i === 1} />)}
      {/* the long blue seat */}
      <rect x={170} y={seat - 230} width={740} height={250} rx={40} fill={ISO.water[1]} />
      <rect x={170} y={seat - 230} width={740} height={40} rx={30} fill={ISO.water[0]} opacity={0.6} />
      <rect x={150} y={seat - 20} width={780} height={80} rx={26} fill={ISO.water[2]} />
      {[150, 870].map((x) => <rect key={x} x={x} y={seat - 120} width={60} height={180} rx={26} fill={ISO.water[2]} />)}
      {[200, 860].map((x) => <rect key={x} x={x} y={seat + 60} width={22} height={floor - seat - 50} fill={ISO.soil[2]} />)}
      <Ayah x={ayah} y={seat} H={H} amb={amb} raih={shoulder} f={gundul ? { mulut: "o", lirik: 1 } : now > W.sama2 ? { mulut: "tawa", lirik: 1 } : { mulut: "senyum", lirik: 1 }} />
      <Bayi x={bayi} y={seat} H={Hb} amb={amb} rambut={tumbuh < 0.05 ? "gundul" : "lebat"} tumbuh={tumbuh} f={fBayi} hands={[{ x: bayi - 0.7 * ub, y: btop + 0.75 * ub }, rattle]} />
      {/* the rattle in his right hand: the ball, the handle, the hand round it (B135) */}
      <g><circle cx={rattle.x + 12} cy={rattle.y - 46} r={30} fill={ISO.organ[1]} /><circle cx={rattle.x + 4} cy={rattle.y - 56} r={9} fill={WHITE} opacity={0.7} /><rect x={rattle.x + 4} y={rattle.y - 20} width={14} height={50} rx={7} fill={ISO.brass[1]} /><Tangan at={rattle} u={ub * 0.75} dir={100} /></g>
      <TanganAyah H={H} at={shoulder} />
      <Rontok now={now} a={W.gundul + 0.2} x={bayi} y={btop - 0.6 * ub} n={14} s={0.9} spread={170} />
      {panah > 0 && foto.map((p, i) => {
        const sx = p.x, sy = p.y + 120, ex = bayi + (i ? 30 : -30), ey = btop - 1.05 * ub, mx = (sx + ex) / 2 + (i ? 60 : -40), my = (sy + ey) / 2;
        return <path key={i} d={`M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`} fill="none" stroke={YELLOW} strokeWidth={9} strokeLinecap="round" strokeDasharray={`2 22`} pathLength={100} opacity={panah} style={{ strokeDashoffset: (1 - panah) * 100 }} />;
      })}
    </g>
  );
};
