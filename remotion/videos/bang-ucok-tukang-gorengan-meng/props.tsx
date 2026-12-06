/* The things of "Bang Ucok tukang gorengan", drawn new for this video (B89, B39: the real shapes): the wajan (a wide iron wok with two ear handles, its oil and what
   floats in it), the gorengan (tahu, pisang goreng, bakwan), the stove flames, a jeriken, a plastic oil bottle, the sutil, the gerobak (a wooden cart on two
   bicycle wheels with a glass case, a stove opening, a striped canopy on two poles and a hanging name board), the street around the carts (shophouses across a
   road, a passing motorbike, a cat) and the smoke. Flat, two tones per part, no outlines, tokens only, light from the top left. Objects have no faces (B44). */
import React from "react";
import { BLACK, COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, HOT1, HOT2, ISO, PLASTER, STEAM, THEMES, WHITE, YELLOW, YELLOW_D } from "../../src/design/index.ts";
import { TAU, bold, hash, lerp } from "./bits.tsx";

export type Kind = "tahu" | "pisang" | "bakwan";
/** One piece of gorengan seen from above, golden; `cook` 0..1 darkens it from pale batter to fried. */
export const Piece: React.FC<{ kind: Kind; x: number; y: number; s?: number; rot?: number; cook?: number }> = ({ kind, x, y, s = 1, rot = 0, cook = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {kind === "tahu" && <>
      <rect x={-24} y={-21} width={48} height={42} rx={9} fill={ISO.brass[1]} />
      <rect x={-24} y={-21} width={42} height={36} rx={9} fill={ISO.brass[0]} />
      {[[-10, -6], [6, 4], [-2, 10]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={3} fill={ISO.brass[2]} opacity={0.5} />)}
    </>}
    {kind === "pisang" && <>
      <ellipse cx={2} cy={3} rx={36} ry={15} fill={ISO.brass[2]} />
      <ellipse cx={0} cy={0} rx={34} ry={13} fill={ISO.brass[1]} />
      <ellipse cx={-6} cy={-4} rx={20} ry={5} fill={ISO.brass[0]} />
    </>}
    {kind === "bakwan" && <>
      <path d="M -30 2 L -24 -18 L -6 -28 L 14 -24 L 30 -10 L 28 12 L 12 26 L -12 26 L -28 16 Z" fill={ISO.brass[2]} />
      <path d="M -27 0 L -22 -16 L -6 -25 L 12 -21 L 26 -9 L 24 10 L 10 22 L -11 22 L -25 13 Z" fill={ISO.brass[1]} />
      {[[-10, -8], [8, 2], [-4, 12], [14, -12]].map(([a, b], i) => <rect key={i} x={a} y={b} width={10} height={4} rx={2} fill={ISO.leaf[1]} transform={`rotate(${i * 40} ${a} ${b})`} />)}
    </>}
    {cook < 1 && <rect x={-36} y={-28} width={72} height={56} rx={14} fill={WHITE} opacity={(1 - cook) * 0.55} />}
  </g>
);

/** Bubbles in hot oil (a light disc with a dark crescent), rising and popping on the loop clock. */
export const OilBubbles: React.FC<{ cx: number; cy: number; rx: number; ry: number; amb: number; n?: number; seed?: number; o?: number }> = ({ cx, cy, rx, ry, amb, n = 12, seed = 0, o = 1 }) => (
  <g opacity={o}>
    {Array.from({ length: n }, (_, i) => {
      const q = (amb * 60 * (0.7 + (i % 4) * 0.2) + hash(i + seed)) % 1, ang = hash(i + seed + 50) * TAU, rr = Math.sqrt(hash(i + seed + 90));
      const x = cx + Math.cos(ang) * rx * rr * 0.85, y = cy + Math.sin(ang) * ry * rr * 0.8, r = 3 + 6 * Math.sin(q * Math.PI);
      return <g key={i}><circle cx={x} cy={y} r={r} fill={WHITE} opacity={0.55} /><circle cx={x + r * 0.2} cy={y + r * 0.2} r={r * 0.6} fill={ISO.brass[1]} opacity={0.35} /></g>;
    })}
  </g>
);

/** The wajan seen from the front and a little above: the rim, the far inner wall, the oil surface (clear gold, darkened by `dark` 0..1), what floats in it, the
 *  front of the iron bowl with its sheen, the two ear handles. (cx, rimY) is the middle of the rim, w its width. */
export const Wajan: React.FC<{ cx: number; rimY: number; w: number; dark?: number; amb: number; level?: number; children?: React.ReactNode; seed?: number; foam?: number }> = ({ cx, rimY, w, dark = 0, amb, level = 1, children, seed = 0, foam = 0 }) => {
  const rx = w / 2, ry = w * 0.11, depth = w * 0.27, oy = rimY + ry * 0.3, orx = rx * 0.9 * (0.75 + 0.25 * level), ory = ry * 0.78 * (0.75 + 0.25 * level);
  return (
    <g>
      {[-1, 1].map((s) => <rect key={s} x={cx + s * (rx + 6) - 22} y={rimY - 6} width={44} height={16} rx={8} fill={G1} />)}
      <ellipse cx={cx} cy={rimY} rx={rx + 7} ry={ry + 4} fill={G2} />
      <ellipse cx={cx} cy={rimY} rx={rx} ry={ry} fill={G1} />
      {level > 0.02 && <>
        <ellipse cx={cx} cy={oy} rx={orx} ry={ory} fill={ISO.sun[0]} />
        <ellipse cx={cx - orx * 0.2} cy={oy - ory * 0.25} rx={orx * 0.55} ry={ory * 0.35} fill={WHITE} opacity={0.25 * (1 - dark)} />
        <ellipse cx={cx} cy={oy} rx={orx} ry={ory} fill={COFFEE_LIGHT} opacity={Math.min(1, dark * 1.4)} />
        <ellipse cx={cx} cy={oy} rx={orx} ry={ory} fill={COFFEE} opacity={Math.max(0, dark - 0.5) * 1.4} />
        <OilBubbles cx={cx} cy={oy} rx={orx} ry={ory} amb={amb} seed={seed} o={0.8} />
      </>}
      {children}
      {foam > 0 && Array.from({ length: 26 }, (_, i) => {
        const a = hash(i + 7) * TAU, rr = Math.sqrt(hash(i + 31)), x = cx + Math.cos(a) * orx * rr * 0.95, y = oy + Math.sin(a) * ory * rr * 0.9 - foam * 6;
        const r = (7 + hash(i + 61) * 12) * Math.min(1, foam * 1.5) * (0.85 + 0.15 * Math.sin(amb * TAU * 30 + i));
        return <g key={`f${i}`}><circle cx={x} cy={y} r={r} fill={G4} /><circle cx={x - r * 0.25} cy={y - r * 0.25} r={r * 0.7} fill={WHITE} /></g>;
      })}
      <path d={`M ${cx - rx} ${rimY} Q ${cx - rx * 0.92} ${rimY + depth} ${cx} ${rimY + depth} Q ${cx + rx * 0.92} ${rimY + depth} ${cx + rx} ${rimY} A ${rx} ${ry} 0 0 1 ${cx - rx} ${rimY} Z`} fill={G1} />
      <path d={`M ${cx - rx * 0.86} ${rimY + ry * 0.9} Q ${cx - rx * 0.78} ${rimY + depth * 0.8} ${cx - rx * 0.4} ${rimY + depth * 0.9} Q ${cx - rx * 0.7} ${rimY + depth * 0.55} ${cx - rx * 0.86} ${rimY + ry * 0.9} Z`} fill={G2} opacity={0.8} />
      <path d={`M ${cx + rx + 7} ${rimY} A ${rx + 7} ${ry + 4} 0 0 1 ${cx - rx - 7} ${rimY} L ${cx - rx} ${rimY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${rimY} Z`} fill={G2} />
    </g>
  );
};

/** Flames of a gas stove: tongues that flicker on the loop clock, orange outside and pale inside (heat colours only). */
export const Flames: React.FC<{ cx: number; y: number; w: number; amb: number; n?: number; size?: number }> = ({ cx, y, w, amb, n = 7, size = 1 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const x = cx - w / 2 + (w * (i + 0.5)) / n, h = (34 + 14 * Math.sin(amb * TAU * 44 + i * 1.7)) * size, fw = (w / n) * 0.42;
      return <g key={i}><path d={`M ${x - fw} ${y} Q ${x - fw * 0.8} ${y - h * 0.6} ${x} ${y - h} Q ${x + fw * 0.8} ${y - h * 0.6} ${x + fw} ${y} Z`} fill={HOT2} />
        <path d={`M ${x - fw * 0.5} ${y} Q ${x - fw * 0.4} ${y - h * 0.4} ${x} ${y - h * 0.62} Q ${x + fw * 0.4} ${y - h * 0.4} ${x + fw * 0.5} ${y} Z`} fill={HOT1} /></g>;
    })}
  </g>
);

/** The sutil: a slotted steel blade on a wooden handle. (x, y) is the grip; ang the angle of the handle (degrees, 0 = pointing down to the blade). */
export const Sutil: React.FC<{ x: number; y: number; ang: number; s?: number }> = ({ x, y, ang, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${s})`}>
    <rect x={-7} y={-40} width={14} height={90} rx={7} fill={COFFEE_LIGHT} />
    <rect x={-3} y={48} width={6} height={70} fill={G3} />
    <path d="M -34 116 L 34 116 L 30 172 Q 0 182 -30 172 Z" fill={G3} />
    <path d="M 10 116 L 34 116 L 30 172 Q 20 176 10 177 Z" fill={G2} />
    {[-16, 0, 16].map((sx) => <rect key={sx} x={sx - 3} y={128} width={6} height={34} rx={3} fill={G2} />)}
  </g>
);

/** A jeriken: a squarish plastic can with a carrying handle and a cap; seen through, the oil inside up to `level` (0..1); `old` is dark used oil. */
export const Jeriken: React.FC<{ x: number; y: number; s?: number; level: number; old?: boolean; label?: string }> = ({ x, y, s = 1, level, old, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-52} y={-150} width={104} height={150} rx={16} fill={G4} />
    <rect x={-52 + 6} y={-150 + 6 + 138 * (1 - level)} width={92} height={Math.max(0, 138 * level)} rx={12} fill={old ? COFFEE_LIGHT : ISO.sun[0]} opacity={0.9} />
    <rect x={20} y={-150} width={32} height={150} rx={14} fill={G3} opacity={0.5} />
    <path d="M -40 -150 L -40 -186 Q -40 -196 -28 -196 L 18 -196 Q 30 -196 30 -184 L 30 -150 L 14 -150 L 14 -178 L -24 -178 L -24 -150 Z" fill={G3} />
    <rect x={30} y={-172} width={20} height={22} rx={5} fill={old ? G2 : YELLOW_D} />
    {label && <><rect x={-40} y={-92} width={80} height={34} rx={8} fill={WHITE} /><text x={0} y={-67} textAnchor="middle" fontSize={22} fill={BLACK} style={bold()}>{label}</text></>}
  </g>
);

/** A one-litre plastic oil bottle: a clear body with the oil in it, a neck and a yellow cap; `tilt` in degrees about its middle. */
export const Botol: React.FC<{ x: number; y: number; tilt?: number; level?: number; s?: number }> = ({ x, y, tilt = 0, level = 0.8, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <rect x={-26} y={-60} width={52} height={120} rx={14} fill={G4} opacity={0.9} />
    <rect x={-22} y={-56 + 112 * (1 - level)} width={44} height={112 * level} rx={10} fill={ISO.sun[0]} />
    <rect x={8} y={-60} width={18} height={120} rx={9} fill={G3} opacity={0.4} />
    <path d="M -18 -60 L -10 -84 L 10 -84 L 18 -60 Z" fill={G4} />
    <rect x={-12} y={-100} width={24} height={18} rx={4} fill={YELLOW_D} />
  </g>
);

/** Smoke: soft grey billows rising from (x, y), `amount` 0..1, puffs that grow and drift up on the loop clock. */
export const Smoke: React.FC<{ x: number; y: number; amount: number; amb: number; spread?: number }> = ({ x, y, amount, amb, spread = 1 }) => {
  if (amount <= 0.01) return null;
  return (
    <g>
      {Array.from({ length: 16 }, (_, i) => {
        const q = (amb * 60 * 0.45 + i / 16) % 1, r = (40 + q * 150) * (0.5 + 0.5 * amount) * spread;
        const px = x + (hash(i) - 0.5) * 160 * spread + Math.sin(q * 5 + i) * 40, py = y - q * 620 * (0.6 + 0.4 * amount);
        return <g key={i} opacity={amount * (1 - q * 0.8)}><circle cx={px} cy={py} r={r} fill={G3} /><circle cx={px - r * 0.2} cy={py - r * 0.2} r={r * 0.75} fill={G4} opacity={0.7} /></g>;
      })}
    </g>
  );
};

/** Heat steam over a pan: thin pale wisps rising. */
export const Wisps: React.FC<{ x: number; y: number; w: number; amb: number; o?: number }> = ({ x, y, w, amb, o = 0.5 }) => (
  <g opacity={o}>
    {[0, 1, 2, 3].map((i) => { const q = (amb * 60 * 0.8 + i / 4) % 1, px = x - w / 2 + (w * (i + 0.5)) / 4; return <path key={i} d={`M ${px} ${y - q * 160} q 16 -30 0 -60 q -16 -30 0 -60`} fill="none" stroke={WHITE} strokeWidth={9} strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />; })}
  </g>
);

/** The gerobak gorengan, straight on (local px of a street place): poles and the striped canopy with the name board, the seller (`seller`, standing behind),
 *  the glass case with `stock` pieces, the counter and the cart body with its stove opening and flames, the wajan (`wajan`, on the counter), the wheels and
 *  the stand. `paint` is the cart's colour (three tones). */
export const Gerobak: React.FC<{ paint: readonly [string, string, string]; name: string; amb: number; seller?: React.ReactNode; wajan?: React.ReactNode; stock: number; front?: React.ReactNode; back?: React.ReactNode; sway?: number }> = ({ paint, name, amb, seller, wajan, stock, front, back, sway = 0 }) => {
  const swing = Math.sin(amb * TAU * 9) * 2 + sway;
  const pieces: Kind[] = ["tahu", "pisang", "bakwan"];
  return (
    <g>
      {/* poles and canopy */}
      <rect x={170} y={560} width={16} height={560} fill={G3} /><rect x={180} y={560} width={6} height={560} fill={G2} />
      <rect x={754} y={560} width={16} height={560} fill={G3} /><rect x={764} y={560} width={6} height={560} fill={G2} />
      <rect x={140} y={516} width={660} height={60} fill={paint[0]} />
      {Array.from({ length: 11 }, (_, i) => <rect key={i} x={140 + i * 60} y={516} width={30} height={60} fill={WHITE} />)}
      {Array.from({ length: 11 }, (_, i) => <path key={`s${i}`} d={`M ${140 + i * 60} 576 Q ${170 + i * 60} ${606 + Math.sin(amb * TAU * 11 + i) * 4} ${200 + i * 60} 576 Z`} fill={i % 2 ? WHITE : paint[0]} />)}
      <rect x={140} y={566} width={660} height={10} fill={paint[2]} opacity={0.5} />
      <g transform={`rotate(${swing} 470 590)`}>
        <rect x={350} y={590} width={4} height={22} fill={G2} /><rect x={586} y={590} width={4} height={22} fill={G2} />
        <rect x={300} y={610} width={340} height={62} rx={10} fill={G1} />
        <text x={470} y={653} textAnchor="middle" fontSize={34} fill={YELLOW} style={bold(800)}>{name}</text>
      </g>
      {back}
      {seller}
      {/* the glass case on the counter, its pieces on two shelves */}
      <rect x={196} y={906} width={286} height={196} rx={8} fill={WHITE} />
      <rect x={206} y={916} width={266} height={176} rx={4} fill={STEAM} opacity={0.55} />
      <rect x={206} y={1002} width={266} height={8} fill={WHITE} />
      {Array.from({ length: Math.min(16, Math.floor(stock)) }, (_, i) => {
        const row = i < 8 ? 0 : 1, col = i % 8;
        return <Piece key={i} kind={pieces[(i + row) % 3]} x={228 + col * 31} y={row ? 1076 : 986} s={0.62} rot={(i * 37) % 30 - 15} />;
      })}
      <path d="M 220 924 L 270 924 L 226 1080 L 212 1080 Z" fill={WHITE} opacity={0.35} />
      {/* counter and body */}
      <rect x={150} y={1098} width={640} height={22} rx={6} fill={COFFEE_LIGHT} />
      <rect x={150} y={1112} width={640} height={8} fill={COFFEE} opacity={0.6} />
      <rect x={166} y={1120} width={608} height={232} fill={paint[1]} />
      <rect x={166} y={1316} width={608} height={36} fill={paint[2]} />
      <rect x={190} y={1140} width={300} height={160} rx={14} fill={paint[0]} />
      <rect x={532} y={1150} width={220} height={120} rx={14} fill={G1} />
      <Flames cx={642} y={1262} w={170} amb={amb} />
      <rect x={532} y={1150} width={220} height={22} rx={10} fill={BLACK} opacity={0.4} />
      {/* wheels and the stand */}
      {[236, 704].map((wx, i) => (
        <g key={wx} transform={`translate(${wx} 1388)`}>
          <circle r={74} fill={G1} /><circle r={56} fill={G2} /><circle r={50} fill={G1} />
          {Array.from({ length: 6 }, (_, j) => <rect key={j} x={-3} y={-50} width={6} height={50} fill={G3} transform={`rotate(${j * 60 + i * 20})`} />)}
          <circle r={14} fill={G3} />
        </g>
      ))}
      <rect x={462} y={1352} width={16} height={108} fill={G2} /><rect x={440} y={1448} width={60} height={12} rx={6} fill={G1} />
      <ellipse cx={640} cy={1106} rx={104} ry={12} fill={G1} />
      {wajan}
      {front}
    </g>
  );
};

/** The street around a cart (local px of a place), low enough that the top text only covers sky: the sky (noon, dusk or morning) with two drifting clouds, the
 *  shophouses across the road (base y 760) with rolling doors, the far pavement, the road with its dashes and a passing motorbike, the kerb and the near pavement
 *  (from y 992) with its tiles. `day`: 0 noon, 1 dusk, -1 morning. Everything that moves runs whole cycles over the video (B29), so the loop seam is clean. */
export const Street: React.FC<{ amb: number; day: number; seed?: number }> = ({ amb, day, seed = 0 }) => {
  const dusk = Math.max(0, day), morn = Math.max(0, -day);
  const mx = (((amb * 3 + seed * 0.37) % 1) * 2600) - 700;          // a motorbike passes three times over the video
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={1470} fill={THEMES.peach.wall} />
      <rect x={0} y={-700} width={1080} height={1470} fill={HOT1} opacity={0.5 * dusk} />
      <rect x={0} y={-700} width={1080} height={1470} fill={STEAM} opacity={0.45 * morn} />
      {[0, 1].map((i) => {
        const cx = (((amb * 2 + i * 0.5 + seed * 0.2) % 1) * 1500) - 210, cy = 452 + i * 34;
        return <g key={`k${i}`}><ellipse cx={cx} cy={cy} rx={110} ry={30} fill={ISO.cloudWhite[1]} /><ellipse cx={cx - 30} cy={cy - 18} rx={62} ry={34} fill={WHITE} /><ellipse cx={cx + 44} cy={cy - 8} rx={48} ry={26} fill={WHITE} /></g>;
      })}
      {[0, 1, 2].map((i) => {
        const x = -40 + i * 390, h = 250 - (i % 2) * 40, top = 760 - h;
        const sign = [ISO.water[1], ISO.leaf[1], ISO.brass[1]][(i + seed) % 3];
        return (
          <g key={i}>
            <rect x={x} y={top} width={370} height={h} fill={PLASTER} />
            <rect x={x + 300} y={top} width={70} height={h} fill={ISO.sand[1]} opacity={0.6} />
            <rect x={x - 10} y={top - 14} width={390} height={22} fill={COFFEE_LIGHT} />
            <rect x={x + 30} y={top + 26} width={300} height={44} rx={6} fill={sign} />
            <rect x={x + 30} y={top + 90} width={300} height={h - 90} fill={G3} />
            {Array.from({ length: Math.floor((h - 90) / 18) }, (_, j) => <rect key={j} x={x + 30} y={top + 96 + j * 18} width={300} height={5} fill={G2} opacity={0.5} />)}
          </g>
        );
      })}
      <rect x={0} y={760} width={1080} height={34} fill={G4} /><rect x={0} y={788} width={1080} height={8} fill={G3} />
      <rect x={0} y={796} width={1080} height={168} fill={G2} />
      <rect x={0} y={924} width={1080} height={40} fill={G1} opacity={0.3} />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={i * 180 - 40} y={872} width={100} height={10} rx={5} fill={WHITE} opacity={0.85} />)}
      <g transform={`translate(${mx} 884)`}>
        <circle cx={-40} cy={26} r={20} fill={G1} /><circle cx={44} cy={26} r={20} fill={G1} /><circle cx={-40} cy={26} r={8} fill={G3} /><circle cx={44} cy={26} r={8} fill={G3} />
        <path d="M -58 16 L -20 -6 L 30 -6 L 62 18 L 40 26 L -30 26 Z" fill={ISO.water[1]} />
        <rect x={-30} y={-16} width={44} height={12} rx={6} fill={G1} />
        <rect x={-20} y={-64} width={30} height={50} rx={10} fill={ISO.brass[1]} />
        <circle cx={-4} cy={-78} r={16} fill={G1} />
      </g>
      <rect x={0} y={964} width={1080} height={28} fill={G3} /><rect x={0} y={986} width={1080} height={6} fill={G2} />
      <rect x={0} y={992} width={1080} height={1200} fill={G4} />
      {Array.from({ length: 6 }, (_, i) => <rect key={`r${i}`} x={0} y={1080 + i * 190} width={1080} height={5} fill={G3} opacity={0.7} />)}
      {Array.from({ length: 8 }, (_, i) => <rect key={`c${i}`} x={i * 160 + (seed % 2) * 80} y={992} width={5} height={1200} fill={G3} opacity={0.5} />)}
      <rect x={0} y={-700} width={1080} height={2900} fill={HOT2} opacity={0.08 * dusk} />
    </g>
  );
};

/** A small cat on the far pavement: it walks to and fro on the loop clock, its tail swaying (a living thing in the background). */
export const Cat: React.FC<{ y: number; amb: number; x0: number; x1: number }> = ({ y, amb, x0, x1 }) => {
  const ph = (amb * 2) % 1, go = ph < 0.5, u = go ? ph * 2 : (1 - ph) * 2;
  const x = lerp(x0, x1, u * u * (3 - 2 * u)), tail = Math.sin(amb * TAU * 18) * 14, step = Math.sin(amb * TAU * 90) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${go ? 1 : -1} 1)`}>
      <path d={`M -26 -16 Q -46 ${-40 + tail * 0.3} ${-40 + tail} -58`} fill="none" stroke={COFFEE} strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={0} cy={-16} rx={28} ry={14} fill={COFFEE_LIGHT} />
      <rect x={-20 + step} y={-10} width={6} height={12} fill={COFFEE} /><rect x={14 - step} y={-10} width={6} height={12} fill={COFFEE} />
      <circle cx={26} cy={-30} r={12} fill={COFFEE_LIGHT} />
      <path d="M 18 -38 L 21 -50 L 27 -40 Z M 28 -40 L 33 -50 L 36 -37 Z" fill={COFFEE} />
    </g>
  );
};

/** The slate hung on Ucok's right pole (cart px, top-left at x, y): a small chalk board in a wooden frame where he marks each frying of the new oil. */
export const SLATE = { x: 772, y: 842, w: 130, h: 112, mark: (i: number) => ({ x: 804 + i * 26, y: 890 }) };
export const Slate: React.FC<{ marks: number[]; now: number }> = ({ marks, now }) => {
  const { x, y, w, h } = SLATE;
  return (
    <g>
      <path d={`M ${x + 20} ${y} L ${x + w / 2} ${y - 22} L ${x + w - 20} ${y}`} fill="none" stroke={G2} strokeWidth={4} />
      <circle cx={x + w / 2} cy={y - 22} r={5} fill={G1} />
      <rect x={x} y={y} width={w} height={h} rx={8} fill={COFFEE_LIGHT} />
      <rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx={4} fill={G1} />
      <text x={x + w / 2} y={y + 32} textAnchor="middle" fontSize={18} fill={WHITE} opacity={0.75} style={bold(700)}>GORENG</text>
      {marks.map((t, i) => {
        const u = Math.max(0, Math.min(1, (now - t) / 0.25)), m = SLATE.mark(i);
        return u > 0 ? <rect key={i} x={m.x - 4} y={y + 44} width={8} height={48 * u} rx={4} fill={WHITE} /> : null;
      })}
    </g>
  );
};
