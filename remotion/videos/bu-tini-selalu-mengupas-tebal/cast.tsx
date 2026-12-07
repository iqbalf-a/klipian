/* The people of "Bu Tini mengupas tebal", drawn new for this video (B43, B89, B70): flat, two tones per part (a base and a shade), no outlines, tokens only,
   light from the top left. Three ways of drawing:
   - `Duduk`: a person seen side-on sitting on a low stool: the hips ON the seat, the thighs over it, the shins down to the floor, the feet flat (B127 a);
   - `Jalan`: a person seen side-on standing or walking, the lower foot always on the floor line (B127 c), arms reaching hand targets, an object carried;
   - `Depan`: a person seen straight on from the chest up behind a table (the table hides the rest), arms reaching hand targets on the table top.
   The people act toward each other (the latest Intip analysis): their heads and eyes turn to the one they talk to, a hand points or pushes. */
import React from "react";
import { BLACK, BLUSH, COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, ISO, SKIN_A, SKIN_B, WHITE } from "../../src/design/index.ts";
import { TAU, lerp } from "./bits.tsx";

export type Rupa = {
  head: "bergo" | "poni" | "pet";
  hairC: string; top: [string, string]; low: [string, string]; foot: string;
  gamis?: boolean; stripes?: string; apron?: [string, string]; waistApron?: [string, string]; goatee?: boolean; pocket?: boolean; shorts?: boolean; build: number;
};
/** Bu Tini: a dusty-pink bergo hijab, a long brown gamis with a cream apron, flat slippers. */
export const TINI: Rupa = { head: "bergo", hairC: G1, top: [ISO.brain[1], ISO.brain[2]], low: [COFFEE_LIGHT, COFFEE], foot: G2, gamis: true, apron: [WHITE, G4], build: 1.0 };
/** Dodi: young, a long side fringe, a grey t-shirt with white stripes across, dark shorts, a charcoal waist apron, flip-flops. */
export const DODI: Rupa = { head: "poni", hairC: BLACK, top: [ISO.stone[0], ISO.stone[1]], low: [G1, BLACK], foot: ISO.water[2], stripes: WHITE, waistApron: [G2, G1], shorts: true, build: 0.94 };
/** Pak Harun: a brown flat cap, a short white goatee, a light-blue shirt with a pocket and a pen. */
export const HARUN: Rupa = { head: "pet", hairC: G3, top: [ISO.water[0], ISO.water[1]], low: [G2, G1], foot: BLACK, goatee: true, pocket: true, build: 1.06 };

export type Hand = { x: number; y: number };
export type Mulut = "senyum" | "datar" | "o" | "lebar" | "masam" | "lidah" | "kunyah" | "bicara";
export type Wajah = { mulut?: Mulut; buka?: number; alis?: number; mata?: "buka" | "senang" | "pejam" | "kaget"; lirik?: number; tilt?: number };

/** Two-segment reach: the elbow for a shoulder, a hand target and the two lengths; `bend` picks the side the elbow points to (1: down and out). */
export const reach = (sx: number, sy: number, tx: number, ty: number, l1: number, l2: number, bend: number) => {
  let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy);
  const dmax = l1 + l2 - 0.5;
  if (d > dmax) { dx *= dmax / d; dy *= dmax / d; d = dmax; }
  d = Math.max(d, 4);
  const th = Math.atan2(dy, dx), a = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const e = { x: sx + l1 * Math.cos(th + bend * a), y: sy + l1 * Math.sin(th + bend * a) };
  return { e, h: { x: sx + dx, y: sy + dy } };
};

/** A hand gripping (seen from its side): the palm, the curled fingers as one rounded block with three creases, the thumb over them. */
const Genggam: React.FC<{ x: number; y: number; r: number; rot: number }> = ({ x, y, r, rot }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-r} y={-r * 0.8} width={r * 2} height={r * 1.7} rx={r * 0.7} fill={SKIN_A} />
    <rect x={-r * 0.2} y={-r * 0.8} width={r * 1.2} height={r * 1.7} rx={r * 0.6} fill={SKIN_B} />
    {[-0.35, 0.15, 0.6].map((f, i) => <rect key={i} x={r * 0.2} y={r * f - 1.5} width={r * 0.8} height={3} rx={1.5} fill={SKIN_A} opacity={0.8} />)}
    <ellipse cx={-r * 0.55} cy={-r * 0.55} rx={r * 0.55} ry={r * 0.35} fill={SKIN_A} />
  </g>
);

/** An arm from a shoulder to a hand target: the sleeve, the forearm and the gripping hand. */
const Lengan: React.FC<{ s: Hand; t: Hand; l1: number; l2: number; bend: number; sleeve: string; skin: string; w: number; long?: boolean }> = ({ s, t, l1, l2, bend, sleeve, skin, w, long }) => {
  const { e, h } = reach(s.x, s.y, t.x, t.y, l1, l2, bend);
  const cuff = { x: lerp(s.x, e.x, 0.55), y: lerp(s.y, e.y, 0.55) };
  return (
    <g>
      <line x1={s.x} y1={s.y} x2={e.x} y2={e.y} stroke={skin} strokeWidth={w} strokeLinecap="round" />
      <line x1={e.x} y1={e.y} x2={h.x} y2={h.y} stroke={long ? sleeve : skin} strokeWidth={w * 0.86} strokeLinecap="round" />
      {long && <line x1={lerp(e.x, h.x, 0.8)} y1={lerp(e.y, h.y, 0.8)} x2={h.x} y2={h.y} stroke={skin} strokeWidth={w * 0.8} strokeLinecap="round" />}
      <line x1={s.x} y1={s.y} x2={long ? e.x : cuff.x} y2={long ? e.y : cuff.y} stroke={sleeve} strokeWidth={w * 1.2} strokeLinecap="round" />
      <Genggam x={h.x} y={h.y} r={w * 0.62} rot={(Math.atan2(h.y - e.y, h.x - e.x) * 180) / Math.PI - 90} />
    </g>
  );
};

/** A head seen side-on facing +x, its centre at (0, 0), radius about 50: the face, the ear, one eye, the brow, the nose bump, the mouth, the hair or the hijab. */
const KepalaSamping: React.FC<{ o: Rupa; f: Wajah; blink: boolean }> = ({ o, f, blink }) => {
  const mata = blink ? "pejam" : f.mata ?? "buka", alis = f.alis ?? 0, buka = f.buka ?? 0, m = f.mulut ?? "senyum";
  return (
    <g>
      {o.head === "bergo" && <path d="M -60 6 Q -66 -66 4 -68 Q 62 -66 62 -8 L 58 34 Q 40 74 -8 80 Q -46 84 -64 60 Z" fill={o.top[0]} />}
      {o.head === "bergo" ? <><ellipse cx={18} cy={2} rx={40} ry={46} fill={SKIN_B} /><ellipse cx={15} cy={-2} rx={36} ry={42} fill={SKIN_A} /></>
        : <><circle r={50} fill={SKIN_B} /><circle cx={-4} cy={-4} r={46} fill={SKIN_A} /></>}
      <path d="M 44 -6 Q 60 2 46 12 Z" fill={SKIN_B} />
      {o.head !== "bergo" && <ellipse cx={-10} cy={4} rx={11} ry={14} fill={SKIN_B} />}
      {mata === "buka" && <><ellipse cx={26 + (f.lirik ?? 0) * 3} cy={-8} rx={6.5} ry={8.5} fill={BLACK} /><circle cx={24 + (f.lirik ?? 0) * 3} cy={-11} r={2.2} fill={WHITE} /></>}
      {mata === "kaget" && <><ellipse cx={27} cy={-9} rx={8} ry={10.5} fill={BLACK} /><circle cx={25} cy={-12} r={2.6} fill={WHITE} /></>}
      {mata === "senang" && <path d="M 17 -6 Q 26 -17 35 -6" fill="none" stroke={BLACK} strokeWidth={4.5} strokeLinecap="round" />}
      {mata === "pejam" && <rect x={18} y={-9} width={17} height={4} rx={2} fill={BLACK} />}
      <rect x={14} y={-32 - alis * 6} width={26} height={6.5} rx={3.2} fill={o.head === "bergo" ? G1 : o.hairC} transform={`rotate(${-alis * 6} 27 ${-29 - alis * 6})`} />
      <ellipse cx={30} cy={16} rx={7} ry={4} fill={BLUSH} opacity={0.55} />
      {m === "senyum" && <path d="M 24 26 Q 34 33 44 23" fill="none" stroke={BLACK} strokeWidth={4.5} strokeLinecap="round" />}
      {m === "datar" && <rect x={26} y={24} width={16} height={4.5} rx={2.2} fill={BLACK} />}
      {m === "masam" && <path d="M 24 30 Q 34 22 44 29" fill="none" stroke={BLACK} strokeWidth={4.5} strokeLinecap="round" />}
      {(m === "o" || m === "bicara" || m === "lebar") && <ellipse cx={36} cy={27} rx={m === "lebar" ? 10 : 6} ry={4 + 8 * Math.max(0.3, buka)} fill={G1} />}
      {o.head === "bergo" && <path d="M -40 -50 Q 14 -70 50 -28 L 44 -40 Q 10 -60 -30 -42 Z" fill={o.top[1]} />}
      {o.head === "poni" && <path d="M -50 10 Q -58 -50 -4 -56 Q 40 -58 58 -30 Q 60 -18 52 -10 Q 40 -34 22 -30 Q 0 -26 -14 -34 Q -28 -10 -30 12 Z" fill={o.hairC} />}
      {o.head === "poni" && <path d="M 2 -52 Q 44 -48 56 -14 Q 44 -26 26 -28 Z" fill={G1} />}
      {o.head === "pet" && <><path d="M -50 -8 Q -52 -60 0 -62 Q 50 -60 52 -20 L -50 -10 Z" fill={COFFEE} /><path d="M 30 -26 L 76 -20 Q 70 -12 40 -12 Z" fill={COFFEE_LIGHT} /></>}
      {o.goatee && <path d="M 30 34 Q 40 50 52 34 Q 44 38 30 34 Z" fill={G4} />}
    </g>
  );
};

/** A person sitting on a low stool, side-on, facing d (1 right, -1 left): (x, seatY) is the hip on the seat, floorY the floor under the feet.
 *  `a` and `b` are the near and far hand targets in world px; `lean` tips the body (degrees, forward positive). */
export const Duduk: React.FC<{ o: Rupa; x: number; seatY: number; floorY: number; d: 1 | -1; s?: number; f?: Wajah; a: Hand; b: Hand; amb: number; seed?: number; lean?: number; nod?: number }> = ({ o, x, seatY, floorY, d, s = 1, f = {}, a, b, amb, seed = 0, lean = 10, nod = 0 }) => {
  const thigh = 112 * o.build, shin = (floorY - seatY) / s;
  const knee = { x: thigh, y: -4 }, foot = { x: thigh + 8, y: shin };
  const breath = Math.sin(amb * TAU * 13 + seed) * 1.6;
  const blink = (amb * 60 * 0.29 + seed * 0.31) % 1 < 0.03;
  const sh = { x: 6, y: -176 + breath };
  const local = (p: Hand) => ({ x: (p.x - x) / (d * s), y: (p.y - seatY) / s });
  const torso = `M -40 4 L -44 -150 Q -42 ${-184 + breath} -6 ${-188 + breath} L 22 ${-188 + breath} Q 50 ${-182 + breath} 48 -150 L 44 4 Z`;
  return (
    <g transform={`translate(${x} ${seatY}) scale(${d * s} ${s})`}>
      <ellipse cx={foot.x - 40} cy={shin + 2} rx={110} ry={12} fill={BLACK} opacity={0.12} />
      {/* far leg (shade), then the near leg: thigh over the seat, shin to the floor */}
      {[0, 1].map((i) => {
        const dx = i ? 0 : -10, col = i ? o.low[0] : o.low[1];
        return (
          <g key={i} transform={`translate(${dx} 0)`}>
            <line x1={-6} y1={-4} x2={knee.x} y2={knee.y} stroke={col} strokeWidth={46} strokeLinecap="round" />
            <line x1={knee.x} y1={knee.y} x2={foot.x} y2={foot.y - 14} stroke={o.shorts ? (i ? SKIN_A : SKIN_B) : col} strokeWidth={o.shorts ? 30 : 40} strokeLinecap="round" />
            {o.shorts && <line x1={knee.x - 30} y1={knee.y} x2={knee.x + 8} y2={knee.y + 14} stroke={col} strokeWidth={46} strokeLinecap="round" />}
            <path d={`M ${foot.x - 20} ${foot.y} Q ${foot.x - 20} ${foot.y - 18} ${foot.x + 2} ${foot.y - 18} L ${foot.x + 34} ${foot.y - 12} Q ${foot.x + 48} ${foot.y - 6} ${foot.x + 44} ${foot.y} Z`} fill={o.foot} />
          </g>
        );
      })}
      {o.gamis && <path d={`M -48 -10 L ${knee.x + 24} -22 L ${knee.x + 34} ${shin - 22} L ${knee.x - 26} ${shin - 18} L ${knee.x - 30} 26 L -44 30 Z`} fill={o.low[0]} />}
      {o.gamis && <path d={`M ${knee.x - 30} 26 L ${knee.x - 26} ${shin - 18} L ${knee.x - 4} ${shin - 20} L ${knee.x - 6} 22 Z`} fill={o.low[1]} />}
      <g transform={`rotate(${lean} 0 0)`}>
        <Lengan s={{ x: sh.x - 6, y: sh.y + 10 }} t={local(b)} l1={98} l2={92} bend={1} sleeve={o.top[1]} skin={SKIN_B} w={30} long={o.gamis} />
        <path d={torso} fill={o.gamis ? o.low[0] : o.top[0]} />
        <path d={`M -40 4 L -44 -150 Q -42 ${-176 + breath} -26 ${-184 + breath} L -18 4 Z`} fill={o.gamis ? o.low[1] : o.top[1]} />
        {o.stripes && [-130, -96, -62, -28].map((yy) => <rect key={yy} x={-42} y={yy} width={88} height={11} fill={o.stripes} opacity={0.85} />)}
        {o.apron && <path d={`M 14 -120 L 46 -120 L 50 2 L 30 4 Z`} fill={o.apron[0]} />}
        {o.waistApron && <path d="M 10 -40 L 50 -40 L 56 30 L 22 34 Z" fill={o.waistApron[0]} />}
        <rect x={-6} y={-206 + breath} width={28} height={24} rx={8} fill={SKIN_B} />
        <g transform={`translate(10 ${-246 + breath}) rotate(${(f.tilt ?? 0) + nod})`}><KepalaSamping o={o} f={f} blink={blink} /></g>
        <Lengan s={sh} t={local(a)} l1={98} l2={92} bend={1} sleeve={o.gamis ? o.low[0] : o.top[0]} skin={SKIN_A} w={32} long={o.gamis} />
      </g>
    </g>
  );
};

/** A person standing or walking side-on, facing d, feet at (x, y). `walk` is the distance walked (px) for the leg swing, `moving` 0..1 how much they walk;
 *  `a`/`b` are optional near/far hand targets (world px), otherwise the arms swing; `hold` is drawn between the hands (a basin, a sack); `crouch` 0..1 bends the knees. */
export const Jalan: React.FC<{ o: Rupa; x: number; y: number; d: 1 | -1; s?: number; walk?: number; moving?: number; f?: Wajah; a?: Hand; b?: Hand; amb: number; seed?: number; hold?: React.ReactNode; holdAt?: Hand; crouch?: number; lean?: number }> = ({ o, x, y, d, s = 1, walk = 0, moving = 0, f = {}, a, b, amb, seed = 0, hold, holdAt, crouch = 0, lean = 0 }) => {
  const LT = 120, LS = 120, ph = (walk / 200) * TAU;
  const legAt = (p: number) => {
    const q = 0.4 * Math.sin(p) * moving + 0.55 * crouch, bend = 0.6 * Math.max(0, Math.cos(p)) * moving + 1.2 * crouch;
    const knee = { x: LT * Math.sin(q), y: LT * Math.cos(q) }, foot = { x: knee.x + LS * Math.sin(q - bend), y: knee.y + LS * Math.cos(q - bend) };
    return { knee, foot };
  };
  const l1 = legAt(ph), l2 = legAt(ph + Math.PI);
  const hipY = -Math.max(l1.foot.y, l2.foot.y);                      // the lower foot rests on the floor (B127 c)
  const bob = Math.sin(amb * TAU * 12 + seed) * 1.4;
  const sh = { x: 2, y: hipY - 186 + bob };
  const blink = (amb * 60 * 0.23 + seed * 0.41) % 1 < 0.03;
  const swing = 0.3 * Math.sin(ph) * moving;
  const local = (p: Hand) => ({ x: (p.x - x) / (d * s), y: (p.y - y) / s });
  const hang = (sg: number): Hand => ({ x: sh.x + 20 + 160 * Math.sin(sg * swing), y: sh.y + 200 * Math.cos(swing) });
  const tA = a ? local(a) : hang(-1), tB = b ? local(b) : hang(1);
  const leg = (l: { knee: Hand; foot: Hand }, col: string, skin: string, dx: number) => (
    <g transform={`translate(${dx} ${hipY})`}>
      <line x1={0} y1={0} x2={l.knee.x} y2={l.knee.y} stroke={col} strokeWidth={44} strokeLinecap="round" />
      <line x1={l.knee.x} y1={l.knee.y} x2={l.foot.x} y2={l.foot.y - 10} stroke={o.shorts ? skin : col} strokeWidth={o.shorts ? 30 : 38} strokeLinecap="round" />
      {o.shorts && <line x1={0} y1={0} x2={l.knee.x * 0.75} y2={l.knee.y * 0.75} stroke={col} strokeWidth={50} strokeLinecap="round" />}
      <path d={`M ${l.foot.x - 22} ${l.foot.y} Q ${l.foot.x - 22} ${l.foot.y - 18} ${l.foot.x} ${l.foot.y - 18} L ${l.foot.x + 32} ${l.foot.y - 12} Q ${l.foot.x + 46} ${l.foot.y - 6} ${l.foot.x + 42} ${l.foot.y} Z`} fill={o.foot} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${d * s} ${s})`}>
      <ellipse cx={8} cy={2} rx={72} ry={12} fill={BLACK} opacity={0.12} />
      {leg(l2, o.low[1], SKIN_B, -6)}
      <g transform={`rotate(${lean} 0 ${hipY})`}>
        <Lengan s={{ x: sh.x - 6, y: sh.y + 8 }} t={tB} l1={108} l2={100} bend={1} sleeve={o.top[1]} skin={SKIN_B} w={30} long={o.gamis} />
      </g>
      {leg(l1, o.low[0], SKIN_A, 4)}
      {o.gamis && <path d={`M -46 ${hipY - 20} L 46 ${hipY - 20} L ${60 + Math.max(l1.foot.x, l2.foot.x) * 0.3} -26 L ${-56 + Math.min(l1.foot.x, l2.foot.x) * 0.3} -26 Z`} fill={o.low[0]} />}
      <g transform={`rotate(${lean} 0 ${hipY})`}>
        <path d={`M -44 ${hipY + 4} L -48 ${hipY - 160 + bob} Q -46 ${hipY - 192 + bob} -10 ${hipY - 196 + bob} L 20 ${hipY - 196 + bob} Q 50 ${hipY - 190 + bob} 50 ${hipY - 160 + bob} L 46 ${hipY + 4} Z`} fill={o.gamis ? o.low[0] : o.top[0]} />
        <path d={`M -44 ${hipY + 4} L -48 ${hipY - 160 + bob} Q -46 ${hipY - 186 + bob} -28 ${hipY - 192 + bob} L -22 ${hipY + 4} Z`} fill={o.gamis ? o.low[1] : o.top[1]} />
        {o.stripes && [140, 108, 76, 44].map((yy) => <rect key={yy} x={-46} y={hipY - yy + bob} width={94} height={11} fill={o.stripes} opacity={0.85} />)}
        {o.apron && <path d={`M 14 ${hipY - 130 + bob} L 48 ${hipY - 130 + bob} L 54 ${hipY + 70} L 26 ${hipY + 74} Z`} fill={o.apron[0]} />}
        {o.waistApron && <path d={`M 8 ${hipY - 40} L 50 ${hipY - 40} L 58 ${hipY + 50} L 20 ${hipY + 54} Z`} fill={o.waistApron[0]} />}
        <rect x={-8} y={hipY - 214 + bob} width={28} height={24} rx={8} fill={SKIN_B} />
        <g transform={`translate(8 ${hipY - 254 + bob}) rotate(${f.tilt ?? 0})`}><KepalaSamping o={o} f={f} blink={blink} /></g>
        {hold && holdAt && <g transform={`translate(${local(holdAt).x} ${local(holdAt).y}) scale(${d} 1)`}>{hold}</g>}
        <Lengan s={sh} t={tA} l1={108} l2={100} bend={1} sleeve={o.gamis ? o.low[0] : o.top[0]} skin={SKIN_A} w={32} long={o.gamis} />
      </g>
    </g>
  );
};

/** A head seen straight on, centre at (0, 0): face, ears, eyes that can glance (`lirik` -1..1), brows, nose, mouth, blush, hair or cap, goatee. */
const KepalaDepan: React.FC<{ o: Rupa; f: Wajah; blink: boolean }> = ({ o, f, blink }) => {
  const mata = blink ? "pejam" : f.mata ?? "buka", alis = f.alis ?? 0, m = f.mulut ?? "senyum", buka = f.buka ?? 0, lx = (f.lirik ?? 0) * 7;
  return (
    <g>
      <ellipse cx={-66} cy={8} rx={14} ry={18} fill={SKIN_B} /><ellipse cx={66} cy={8} rx={14} ry={18} fill={SKIN_B} />
      <path d="M -64 -10 Q -66 -76 0 -78 Q 66 -76 64 -10 Q 62 58 0 76 Q -62 58 -64 -10 Z" fill={SKIN_B} />
      <path d="M -58 -12 Q -60 -70 -2 -72 Q 56 -70 56 -14 Q 52 50 -4 68 Q -56 50 -58 -12 Z" fill={SKIN_A} />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * 25} -4)`}>
          {mata === "buka" && <><ellipse cx={lx} rx={8} ry={10.5} fill={BLACK} /><circle cx={lx - 2.5} cy={-3.5} r={2.6} fill={WHITE} /></>}
          {mata === "kaget" && <><ellipse cx={lx} rx={9.5} ry={13} fill={BLACK} /><circle cx={lx - 3} cy={-4} r={3} fill={WHITE} /></>}
          {mata === "senang" && <path d="M -10 3 Q 0 -10 10 3" fill="none" stroke={BLACK} strokeWidth={5} strokeLinecap="round" />}
          {mata === "pejam" && <path d="M -10 0 Q 0 6 10 0" fill="none" stroke={BLACK} strokeWidth={5} strokeLinecap="round" />}
          <rect x={-15} y={-32 - alis * 7} width={30} height={7.5} rx={3.7} fill={o.head === "pet" ? G3 : o.hairC} transform={`rotate(${sd * alis * -9} 0 ${-28 - alis * 7})`} />
          <ellipse cx={sd * 12} cy={26} rx={11} ry={6} fill={BLUSH} opacity={0.5} />
        </g>
      ))}
      <path d="M -6 14 Q 0 26 8 16" fill="none" stroke={SKIN_B} strokeWidth={6} strokeLinecap="round" />
      <g transform="translate(0 42)">
        {m === "senyum" && <path d="M -18 -2 Q 0 12 18 -2" fill="none" stroke={BLACK} strokeWidth={5.5} strokeLinecap="round" />}
        {m === "datar" && <rect x={-13} y={-3} width={26} height={6} rx={3} fill={BLACK} />}
        {m === "masam" && <path d="M -20 2 Q -10 -8 0 0 Q 10 8 20 -2" fill="none" stroke={BLACK} strokeWidth={5.5} strokeLinecap="round" />}
        {m === "kunyah" && <><ellipse cx={-30} cy={-8} rx={14} ry={11} fill={SKIN_A} /><ellipse cx={30} cy={-8} rx={14} ry={11} fill={SKIN_A} /><rect x={-10} y={-3} width={20} height={6} rx={3} fill={BLACK} /></>}
        {(m === "o" || m === "bicara") && <ellipse rx={9} ry={5 + 9 * Math.max(0.3, buka)} fill={G1} />}
        {m === "lebar" && <><path d="M -22 -6 Q 0 22 22 -6 Z" fill={G1} /><path d="M -18 -5 L 18 -5 L 14 0 L -14 0 Z" fill={WHITE} /></>}
        {m === "lidah" && <><path d="M -22 -6 Q 0 20 22 -6 Z" fill={G1} /><path d={`M -12 2 Q -14 ${22 + 10 * buka} 0 ${24 + 10 * buka} Q 14 ${22 + 10 * buka} 12 2 Z`} fill={ISO.brain[1]} /><rect x={-1.5} y={6} width={3} height={12 + 8 * buka} rx={1.5} fill={ISO.brain[2]} /></>}
      </g>
      {o.goatee && <path d="M -14 62 Q 0 92 14 62 Q 0 70 -14 62 Z" fill={G4} />}
      {o.head === "poni" && <path d="M -66 -4 Q -74 -84 -6 -88 Q 62 -90 68 -20 Q 60 -44 44 -50 Q 20 -30 -30 -26 Q -50 -22 -58 6 Z" fill={o.hairC} />}
      {o.head === "poni" && <path d="M -30 -26 Q 20 -30 44 -50 Q 30 -60 4 -60 Q -20 -44 -30 -26 Z" fill={G1} />}
      {o.head === "pet" && <><path d="M -64 -18 Q -64 -84 0 -86 Q 64 -84 64 -18 Q 0 -40 -64 -18 Z" fill={COFFEE} /><path d="M -60 -22 Q 0 -44 60 -22 L 66 -12 Q 0 -34 -66 -12 Z" fill={COFFEE_LIGHT} />
        <rect x={-64} y={-14} width={10} height={30} rx={5} fill={G3} /><rect x={54} y={-14} width={10} height={30} rx={5} fill={G3} /></>}
    </g>
  );
};

/** A person straight on from the chest up behind a table: (x, y) is the base of the neck, `a`/`b` the hand targets (a: the viewer's left hand), `lean` tips
 *  the body (degrees), `turn` shifts the head toward the one they talk to (px). */
export const Depan: React.FC<{ o: Rupa; x: number; y: number; s?: number; f?: Wajah; a: Hand; b: Hand; amb: number; seed?: number; lean?: number; turn?: number }> = ({ o, x, y, s = 1, f = {}, a, b, amb, seed = 0, lean = 0, turn = 0 }) => {
  const sh = 100 * o.build;
  const breath = Math.sin(amb * TAU * 14 + seed) * 2;
  const blink = (amb * 60 * 0.27 + seed * 0.37) % 1 < 0.03;
  const local = (p: Hand) => ({ x: (p.x - x) / s, y: (p.y - y) / s });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`rotate(${lean} 0 260)`}>
        <path d={`M ${-sh + 14} ${breath} Q ${-sh - 10} ${6 + breath} ${-sh - 8} ${46 + breath} L ${-sh + 12} 320 L ${sh - 12} 320 L ${sh + 8} ${46 + breath} Q ${sh + 10} ${6 + breath} ${sh - 14} ${breath} Z`} fill={o.top[0]} />
        <path d={`M ${sh * 0.5} ${breath} Q ${sh + 10} ${6 + breath} ${sh + 8} ${46 + breath} L ${sh - 12} 320 L ${sh * 0.5} 320 Z`} fill={o.top[1]} />
        {o.stripes && [40, 86, 132, 178, 224].map((yy) => <rect key={yy} x={-sh + 2} y={yy + breath} width={sh * 2 - 4} height={14} fill={o.stripes} opacity={0.85} />)}
        <rect x={-22} y={-34} width={44} height={46} rx={14} fill={SKIN_B} />
        {o.pocket ? <><path d={`M -26 ${breath} L 0 ${40 + breath} L 26 ${breath} L 14 ${breath - 4} L 0 ${20 + breath} L -14 ${breath - 4} Z`} fill={WHITE} />
          <rect x={22} y={70} width={44} height={50} rx={6} fill={o.top[1]} /><rect x={36} y={56} width={7} height={34} rx={3} fill={G1} /></>
          : <path d={`M -30 ${breath} Q 0 ${26 + breath} 30 ${breath} Z`} fill={SKIN_B} />}
        <Lengan s={{ x: -sh + 6, y: 34 + breath }} t={local(a)} l1={120} l2={112} bend={-1} sleeve={o.top[0]} skin={SKIN_A} w={36} />
        <Lengan s={{ x: sh - 6, y: 34 + breath }} t={local(b)} l1={120} l2={112} bend={1} sleeve={o.top[1]} skin={SKIN_A} w={36} />
        <g transform={`translate(${turn} ${-100 + breath}) rotate(${(f.tilt ?? 0) - lean * 0.5})`}><KepalaDepan o={o} f={f} blink={blink} /></g>
      </g>
    </g>
  );
};
