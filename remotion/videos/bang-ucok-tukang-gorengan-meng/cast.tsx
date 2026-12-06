/* The people of "Bang Ucok tukang gorengan", drawn new for this video (B43, B89): flat, two tones per part (a base and a shade), no outlines, tokens only, light from
   the top left. Two ways of drawing, both new to the channel's 2d look:
   - `Bust`: a seller seen straight on from the waist up, standing behind his cart (the counter hides the rest); the arms are two-segment limbs that reach a hand target.
   - `Side`: a whole person seen side-on (queueing, walking, coughing), feet at the origin; the lower foot always rests on the ground line (B127 c), the legs swing
     from the hips while walking, and the body leans forward on a cough. */
import React from "react";
import { BLACK, COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, ISO, SKIN_A, SKIN_B, STEAM, WHITE } from "../../src/design/index.ts";
import { TAU, lerp } from "./bits.tsx";

export type Look = {
  hair: "cepak" | "keriting" | "belah" | "ikal";
  hairC: string; shirt: string; shirt2: string; pants: string; pants2: string; shoe: string;
  apron?: [string, string]; cap?: [string, string]; towel?: boolean; mustache?: boolean; hijab?: [string, string]; helmet?: [string, string];
  jacket?: boolean; bag?: [string, string]; skirt?: boolean; build: number; brows?: number;
};
/** Bang Ucok: a flat-top crew cut, a thick black moustache, a white t-shirt under a brown canvas apron, a towel over his shoulder. */
export const UCOK: Look = { hair: "cepak", hairC: BLACK, shirt: WHITE, shirt2: G4, pants: G1, pants2: BLACK, shoe: G1, apron: [COFFEE_LIGHT, COFFEE], towel: true, mustache: true, build: 1.08, brows: 1.25 };
/** Bang Jefri: curly hair under a black cap worn backwards, a sky-blue t-shirt, a grey apron. */
export const JEFRI: Look = { hair: "keriting", hairC: G1, shirt: STEAM, shirt2: ISO.water[0], pants: COFFEE, pants2: COFFEE, shoe: G2, apron: [G3, G2], cap: [G1, BLACK], build: 0.96, brows: 0.9 };
/** The queue: a pupil with a backpack, an ojek driver in his green jacket and helmet, a woman in a hijab with a long skirt. */
export const PELAJAR: Look = { hair: "belah", hairC: BLACK, shirt: WHITE, shirt2: G4, pants: G2, pants2: G1, shoe: BLACK, bag: [ISO.leaf[1], ISO.leaf[2]], build: 0.86, brows: 1 };
export const OJEK: Look = { hair: "ikal", hairC: G1, shirt: ISO.grass[1], shirt2: ISO.grass[2], pants: G1, pants2: BLACK, shoe: COFFEE, helmet: [G1, STEAM], jacket: true, build: 1.04, brows: 1.1 };
export const IBU: Look = { hair: "belah", hairC: G1, shirt: ISO.brass[0], shirt2: ISO.brass[1], pants: COFFEE, pants2: COFFEE, shoe: G1, hijab: [ISO.water[1], ISO.water[2]], skirt: true, build: 0.98, brows: 0.8 };

export type Hand = { x: number; y: number };
export type Mouth = "smile" | "grin" | "laugh" | "flat" | "talk" | "o";
export type Face = { mouth?: Mouth; open?: number; brow?: number; eyes?: "open" | "happy" | "shut"; tilt?: number };

/** Two-segment reach: the elbow for a shoulder S, a hand target T and the two lengths; `side` says which way the elbow points (-1 left, 1 right, then down). */
export const reach = (sx: number, sy: number, tx: number, ty: number, l1: number, l2: number, side: number) => {
  let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy);
  const dmax = l1 + l2 - 0.5;
  if (d > dmax) { dx *= dmax / d; dy *= dmax / d; d = dmax; }
  d = Math.max(d, 4);
  const th = Math.atan2(dy, dx), a = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const e1 = { x: sx + l1 * Math.cos(th + a), y: sy + l1 * Math.sin(th + a) }, e2 = { x: sx + l1 * Math.cos(th - a), y: sy + l1 * Math.sin(th - a) };
  const e = side * e1.x + 0.35 * e1.y > side * e2.x + 0.35 * e2.y ? e1 : e2;
  return { e, h: { x: sx + dx, y: sy + dy } };
};

/** A fist seen from the back: the palm, four finger pads with a shade between them, the thumb on the inner side, the wrist joining the forearm. */
const Fist: React.FC<{ x: number; y: number; r: number; side: number; rot?: number }> = ({ x, y, r, side, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ellipse cx={0} cy={0} rx={r} ry={r * 0.92} fill={SKIN_A} />
    <path d={`M ${-r * 0.95} ${r * 0.1} Q 0 ${r * 1.05} ${r * 0.95} ${r * 0.1} L ${r * 0.9} ${r * 0.45} Q 0 ${r * 1.15} ${-r * 0.9} ${r * 0.45} Z`} fill={SKIN_B} />
    {[-0.48, -0.16, 0.16, 0.48].map((f, i) => <ellipse key={i} cx={f * r * 1.4} cy={r * 0.35} rx={r * 0.21} ry={r * 0.3} fill={SKIN_A} />)}
    {[-0.32, 0, 0.32].map((f, i) => <rect key={i} x={f * r * 1.4 - 1.5} y={r * 0.12} width={3} height={r * 0.4} rx={1.5} fill={SKIN_B} />)}
    <ellipse cx={-side * r * 0.85} cy={-r * 0.05} rx={r * 0.32} ry={r * 0.5} transform={`rotate(${side * 25} ${-side * r * 0.85} ${-r * 0.05})`} fill={SKIN_B} />
  </g>
);

/** The head seen straight on (centre at 0, 0): ears, face with its shade, eyes, brows, nose, mouth, moustache, hair and cap. */
const FrontHead: React.FC<{ o: Look; f: Face; blink: number }> = ({ o, f, blink }) => {
  const brow = f.brow ?? 0, eyes = blink > 0.5 ? "shut" : f.eyes ?? "open", open = f.open ?? 0;
  const mouth = f.mouth ?? "smile", bw = 15 * (o.brows ?? 1);
  return (
    <g>
      {o.cap && <path d="M -30 -66 Q 0 -98 30 -66 L 18 -60 Q 0 -78 -18 -60 Z" fill={o.cap[1]} transform="translate(0 -14)" />}
      <circle cx={-70} cy={4} r={16} fill={SKIN_B} /><circle cx={70} cy={4} r={16} fill={SKIN_B} />
      <ellipse cx={0} cy={0} rx={70} ry={76} fill={SKIN_B} />
      <ellipse cx={-7} cy={-6} rx={63} ry={69} fill={SKIN_A} />
      {/* eyes */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 26} -6)`}>
          {eyes === "open" && <><ellipse rx={7.5} ry={10} fill={BLACK} /><circle cx={-2.5} cy={-3} r={2.4} fill={WHITE} /></>}
          {eyes === "happy" && <path d="M -10 3 Q 0 -10 10 3" fill="none" stroke={BLACK} strokeWidth={5} strokeLinecap="round" />}
          {eyes === "shut" && <rect x={-9} y={-2} width={18} height={4.5} rx={2.2} fill={BLACK} />}
          <rect x={-bw} y={-34 - brow * 6} width={bw * 2} height={8} rx={4} fill={o.hairC} transform={`rotate(${s * brow * -8} 0 ${-30 - brow * 6})`} />
        </g>
      ))}
      <ellipse cx={3} cy={18} rx={9} ry={7} fill={SKIN_B} />
      {/* mouth */}
      <g transform="translate(0 44)">
        {mouth === "smile" && <path d="M -20 -4 Q 0 12 20 -4" fill="none" stroke={BLACK} strokeWidth={5.5} strokeLinecap="round" />}
        {mouth === "grin" && <><path d="M -24 -6 Q 0 22 24 -6 Z" fill={G1} /><path d="M -20 -4 L 20 -4 L 16 2 L -16 2 Z" fill={WHITE} /></>}
        {mouth === "flat" && <rect x={-14} y={-3} width={28} height={6} rx={3} fill={BLACK} />}
        {mouth === "o" && <ellipse rx={9} ry={11} fill={G1} />}
        {(mouth === "laugh" || mouth === "talk") && (
          <g>
            <path d={`M -22 -6 Q 0 ${-6 + 34 * Math.max(0.25, open)} 22 -6 Z`} fill={G1} />
            <path d="M -19 -5 L 19 -5 L 15 1 L -15 1 Z" fill={WHITE} />
            <ellipse cx={0} cy={-6 + 22 * Math.max(0.25, open)} rx={12} ry={5 * Math.max(0.25, open)} fill={ISO.organ[0]} />
          </g>
        )}
      </g>
      {o.mustache && <path d="M -36 32 Q -20 18 0 26 Q 20 18 36 32 Q 22 30 0 36 Q -22 30 -36 32 Z" fill={BLACK} />}
      {/* hair */}
      {o.hair === "cepak" && <path d="M -66 -22 L -68 -60 Q -62 -88 -30 -92 L 30 -92 Q 62 -88 68 -60 L 66 -22 L 58 -46 Q 0 -60 -58 -46 Z" fill={o.hairC} />}
      {o.hair === "cepak" && <rect x={-40} y={-90} width={60} height={9} rx={4.5} fill={G1} />}
      {o.hair === "keriting" && <g>{[-56, -36, -14, 8, 30, 52].map((x, i) => <circle key={i} cx={x} cy={-56 - (i % 2) * 10 + Math.abs(x) * 0.12} r={22} fill={i % 2 ? o.hairC : BLACK} />)}</g>}
      {o.cap && <><path d="M -66 -44 Q -66 -104 0 -104 Q 66 -104 66 -44 Q 0 -70 -66 -44 Z" fill={o.cap[0]} /><rect x={-62} y={-52} width={124} height={12} rx={6} fill={o.cap[1]} /></>}
    </g>
  );
};

/** A seller from the waist up, standing straight on behind his counter. (x, y) is the base of the neck, s the scale; `a` and `b` are hand targets in world px
 *  (a: the viewer's left hand, b: the right one). `lean` tips the head and shoulders back (a laugh) or forward. */
export const Bust: React.FC<{ o: Look; x: number; y: number; s?: number; f?: Face; a?: Hand; b?: Hand; amb: number; seed?: number; lean?: number }> = ({ o, x, y, s = 1, f = {}, a, b, amb, seed = 0, lean = 0 }) => {
  const bld = o.build, sh = 108 * bld, L1 = 128, L2 = 122;
  const breath = Math.sin(amb * TAU * 14 + seed) * 2;
  const blinkPh = (amb * 60 * 0.27 + seed * 0.37) % 1, blink = blinkPh < 0.03 ? 1 : 0;
  const local = (p?: Hand, side = 1): Hand => (p ? { x: (p.x - x) / s, y: (p.y - y) / s } : { x: side * (sh + 6), y: 250 });
  const arm = (side: number, tgt: Hand) => {
    const S0 = { x: side * (sh - 8), y: 32 + breath };
    const { e, h } = reach(S0.x, S0.y, tgt.x, tgt.y, L1, L2, side);
    const sleeve = { x: lerp(S0.x, e.x, 0.45), y: lerp(S0.y, e.y, 0.45) };
    return (
      <g key={side}>
        <line x1={S0.x} y1={S0.y} x2={e.x} y2={e.y} stroke={SKIN_B} strokeWidth={40} strokeLinecap="round" />
        <line x1={e.x} y1={e.y} x2={h.x} y2={h.y} stroke={SKIN_A} strokeWidth={34} strokeLinecap="round" />
        <line x1={S0.x} y1={S0.y} x2={sleeve.x} y2={sleeve.y} stroke={o.shirt} strokeWidth={50} strokeLinecap="round" />
        <Fist x={h.x} y={h.y} r={23} side={side} rot={(Math.atan2(h.y - e.y, h.x - e.x) * 180) / Math.PI - 90} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`rotate(${lean} 0 300)`}>
        {/* torso: the shirt, its shade, the apron with its bib, pocket and neck strap */}
        <path d={`M ${-sh + 16} ${breath} Q ${-sh - 10} ${4 + breath} ${-sh - 8} ${44 + breath} L ${-sh + 14} 340 L ${sh - 14} 340 L ${sh + 8} ${44 + breath} Q ${sh + 10} ${4 + breath} ${sh - 16} ${breath} Z`} fill={o.shirt} />
        <path d={`M ${sh * 0.55} ${breath} Q ${sh + 10} ${4 + breath} ${sh + 8} ${44 + breath} L ${sh - 14} 340 L ${sh * 0.55} 340 Z`} fill={o.shirt2} />
        <rect x={-24} y={-36} width={48} height={50} rx={14} fill={SKIN_B} />
        <path d={`M -34 ${breath} Q 0 ${30 + breath} 34 ${breath} Z`} fill={SKIN_B} />
        {o.apron && (
          <g>
            <path d={`M -36 ${2 + breath} L -60 ${96 + breath}`} stroke={o.apron[1]} strokeWidth={10} strokeLinecap="round" />
            <path d={`M 36 ${2 + breath} L 60 ${96 + breath}`} stroke={o.apron[1]} strokeWidth={10} strokeLinecap="round" />
            <path d={`M -64 ${92 + breath} Q -64 ${80 + breath} -50 ${80 + breath} L 50 ${80 + breath} Q 64 ${80 + breath} 64 ${92 + breath} L ${sh * 0.86} 340 L ${-sh * 0.86} 340 Z`} fill={o.apron[0]} />
            <path d={`M 30 ${80 + breath} L 50 ${80 + breath} Q 64 ${80 + breath} 64 ${92 + breath} L ${sh * 0.86} 340 L 36 340 Z`} fill={o.apron[1]} opacity={0.55} />
            <rect x={-38} y={170} width={76} height={56} rx={10} fill={o.apron[1]} />
          </g>
        )}
        {o.towel && <path d={`M ${-sh + 6} ${breath - 4} Q ${-sh + 40} ${-14 + breath} ${-sh + 74} ${breath} L ${-sh + 58} ${150 + breath} L ${-sh + 20} ${150 + breath} Z`} fill={G4} />}
        {o.towel && [40, 80, 120].map((yy) => <rect key={yy} x={-sh + 24} y={yy + breath} width={32} height={7} fill={G3} />)}
        {arm(-1, local(a, -1))}
        {arm(1, local(b, 1))}
        <g transform={`translate(0 ${-104 + breath}) rotate(${(f.tilt ?? 0) - lean * 0.6})`}><FrontHead o={o} f={f} blink={blink} /></g>
      </g>
    </g>
  );
};

/** A whole person seen side-on, facing right (d 1) or left (d -1), feet at (x, y); `walk` is the distance walked (px) for the leg swing, 0 = standing.
 *  `cough` (0..1) bends the body forward with a fist at the mouth and puffs; `hold` is drawn at the front hand (a jeriken), with the hand at hand height. */
export const Side: React.FC<{ o: Look; x: number; y: number; d: 1 | -1; s?: number; walk?: number; moving?: number; cough?: number; f?: Face; amb: number; seed?: number; hold?: React.ReactNode; lift?: number }> = ({ o, x, y, d, s = 1, walk = 0, moving = 0, cough = 0, f = {}, amb, seed = 0, hold, lift = 0 }) => {
  const LT = 124, LS = 124, ph = (walk / 210) * TAU;
  const legAt = (p: number) => {
    const a = 0.42 * Math.sin(p) * moving, bend = 0.6 * Math.max(0, Math.cos(p)) * moving;
    const knee = { x: LT * Math.sin(a), y: LT * Math.cos(a) }, foot = { x: knee.x + LS * Math.sin(a - bend), y: knee.y + LS * Math.cos(a - bend) };
    return { knee, foot };
  };
  const l1 = legAt(ph), l2 = legAt(ph + Math.PI);
  const hipY = -Math.max(l1.foot.y, l2.foot.y);                     // the lower foot rests on the ground (B127 c)
  const bob = Math.sin(amb * TAU * 12 + seed) * 1.5;
  const lean = 14 * cough;
  const sh = { x: -4, y: hipY - 188 + bob };
  const blinkPh = (amb * 60 * 0.23 + seed * 0.41) % 1, blink = blinkPh < 0.03;
  const mouthAt = { x: 40, y: hipY - 222 + bob };
  const swing = 0.32 * Math.sin(ph) * moving;
  const handHang = (sgn: number) => ({ x: sh.x + 34 + 150 * Math.sin(sgn * swing), y: sh.y + 225 * Math.cos(swing) });
  const front = cough > 0.05 ? { x: mouthAt.x + 6, y: mouthAt.y + 16 } : hold ? { x: sh.x + 70, y: sh.y + 205 - lift } : handHang(-1);
  const back = handHang(1);
  const armOf = (tgt: Hand, c1: string, sleeve: string) => {
    const { e, h } = reach(sh.x, sh.y + 8, tgt.x, tgt.y, 112, 110, 1);
    return (
      <g>
        <line x1={sh.x} y1={sh.y + 8} x2={e.x} y2={e.y} stroke={sleeve} strokeWidth={36} strokeLinecap="round" />
        <line x1={e.x} y1={e.y} x2={h.x} y2={h.y} stroke={o.jacket ? sleeve : c1} strokeWidth={30} strokeLinecap="round" />
        <Fist x={h.x} y={h.y} r={18} side={-1} rot={(Math.atan2(h.y - e.y, h.x - e.x) * 180) / Math.PI - 90} />
      </g>
    );
  };
  const head = { x: 8, y: hipY - 246 + bob };
  return (
    <g transform={`translate(${x} ${y}) scale(${d * s} ${s})`}>
      <ellipse cx={8} cy={2} rx={70} ry={12} fill={BLACK} opacity={0.12} />
      {/* back leg, back arm (in the shade tones) */}
      <g transform={`translate(0 ${hipY})`}>
        <line x1={-4} y1={0} x2={l2.knee.x - 4} y2={l2.knee.y} stroke={o.pants2} strokeWidth={42} strokeLinecap="round" />
        <line x1={l2.knee.x - 4} y1={l2.knee.y} x2={l2.foot.x - 4} y2={l2.foot.y - 6} stroke={o.pants2} strokeWidth={36} strokeLinecap="round" />
        <path d={`M ${l2.foot.x - 30} ${l2.foot.y} Q ${l2.foot.x - 30} ${l2.foot.y - 22} ${l2.foot.x - 4} ${l2.foot.y - 22} L ${l2.foot.x + 26} ${l2.foot.y - 16} Q ${l2.foot.x + 44} ${l2.foot.y - 8} ${l2.foot.x + 40} ${l2.foot.y} Z`} fill={BLACK} />
      </g>
      <g transform={`rotate(${lean} 0 ${hipY})`}>
        {armOf(back, SKIN_B, o.shirt2)}
      </g>
      {/* front leg */}
      <g transform={`translate(0 ${hipY})`}>
        {o.skirt ? <path d={`M -44 -10 L 44 -10 L ${54 + l1.foot.x * 0.3} ${-hipY - 70} L ${-50 + l2.foot.x * 0.3} ${-hipY - 70} Z`} fill={o.pants} /> : null}
        <line x1={4} y1={0} x2={l1.knee.x + 4} y2={l1.knee.y} stroke={o.pants} strokeWidth={44} strokeLinecap="round" />
        <line x1={l1.knee.x + 4} y1={l1.knee.y} x2={l1.foot.x + 4} y2={l1.foot.y - 6} stroke={o.pants} strokeWidth={38} strokeLinecap="round" />
        <path d={`M ${l1.foot.x - 22} ${l1.foot.y} Q ${l1.foot.x - 22} ${l1.foot.y - 22} ${l1.foot.x + 4} ${l1.foot.y - 22} L ${l1.foot.x + 34} ${l1.foot.y - 16} Q ${l1.foot.x + 52} ${l1.foot.y - 8} ${l1.foot.x + 48} ${l1.foot.y} Z`} fill={o.shoe} />
      </g>
      {/* torso, head, front arm: all lean together on a cough */}
      <g transform={`rotate(${lean} 0 ${hipY})`}>
        {o.bag && <rect x={-96} y={hipY - 180 + bob} width={52} height={132} rx={20} fill={o.bag[0]} />}
        {o.bag && <rect x={-96} y={hipY - 120 + bob} width={52} height={28} rx={8} fill={o.bag[1]} />}
        <path d={`M -48 ${hipY + 4} L -52 ${hipY - 166 + bob} Q -50 ${hipY - 198 + bob} -14 ${hipY - 200 + bob} L 24 ${hipY - 200 + bob} Q 54 ${hipY - 196 + bob} 54 ${hipY - 166 + bob} L 50 ${hipY + 4} Z`} fill={o.shirt} />
        <path d={`M -48 ${hipY + 4} L -52 ${hipY - 166 + bob} Q -50 ${hipY - 190 + bob} -30 ${hipY - 196 + bob} L -24 ${hipY + 4} Z`} fill={o.shirt2} />
        {o.jacket && <rect x={10} y={hipY - 190 + bob} width={8} height={186} rx={4} fill={o.shirt2} />}
        {o.bag && <path d={`M -40 ${hipY - 196 + bob} Q -10 ${hipY - 150 + bob} -18 ${hipY - 96 + bob}`} stroke={o.bag[1]} strokeWidth={10} fill="none" strokeLinecap="round" />}
        {/* head: neck, the shade circle, the face, ear, nose, eye, brow, mouth, hair or hijab or helmet */}
        <rect x={-6} y={hipY - 214 + bob} width={30} height={24} rx={8} fill={SKIN_B} />
        {o.hijab && <path d={`M ${head.x - 58} ${head.y + 10} Q ${head.x - 64} ${head.y - 66} ${head.x + 4} ${head.y - 66} Q ${head.x + 58} ${head.y - 64} ${head.x + 56} ${head.y - 6} L ${head.x + 50} ${head.y + 54} Q ${head.x + 10} ${head.y + 84} ${head.x - 56} ${head.y + 70} Z`} fill={o.hijab[0]} />}
        {o.hijab ? <><ellipse cx={head.x + 16} cy={head.y + 4} rx={38} ry={46} fill={SKIN_B} /><ellipse cx={head.x + 13} cy={head.y} rx={34} ry={42} fill={SKIN_A} /></>
          : <><circle cx={head.x} cy={head.y} r={50} fill={SKIN_B} /><circle cx={head.x - 5} cy={head.y - 5} r={45} fill={SKIN_A} /></>}
        <ellipse cx={head.x + 47} cy={head.y + 2} rx={11} ry={13} fill={SKIN_A} />
        {!o.hijab && <ellipse cx={head.x - 8} cy={head.y + 2} rx={11} ry={14} fill={SKIN_B} />}
        {blink ? <rect x={head.x + 18} y={head.y - 9} width={16} height={4} rx={2} fill={BLACK} />
          : (f.eyes === "happy" ? <path d={`M ${head.x + 17} ${head.y - 4} Q ${head.x + 26} ${head.y - 15} ${head.x + 35} ${head.y - 4}`} fill="none" stroke={BLACK} strokeWidth={4.5} strokeLinecap="round" />
            : <ellipse cx={head.x + 27} cy={head.y - 7} rx={6} ry={cough > 0.3 ? 2.5 : 8} fill={BLACK} />)}
        <rect x={head.x + 14} y={head.y - 30 - (f.brow ?? 0) * 5} width={28 * (o.brows ?? 1)} height={7} rx={3.5} fill={o.hijab ? G1 : o.hairC} transform={`rotate(${cough * 12} ${head.x + 26} ${head.y - 26})`} />
        {cough > 0.3 ? <ellipse cx={mouthAt.x} cy={mouthAt.y} rx={7} ry={9} fill={G1} />
          : f.mouth === "grin" || f.mouth === "laugh" ? <path d={`M ${head.x + 22} ${head.y + 22} Q ${head.x + 34} ${head.y + 36} ${head.x + 46} ${head.y + 20} Z`} fill={G1} />
          : <path d={`M ${head.x + 24} ${head.y + 24} Q ${head.x + 34} ${head.y + 30} ${head.x + 44} ${head.y + 22}`} fill="none" stroke={BLACK} strokeWidth={4.5} strokeLinecap="round" />}
        {o.hijab && <path d={`M ${head.x - 30} ${head.y - 48} Q ${head.x + 20} ${head.y - 62} ${head.x + 48} ${head.y - 22} L ${head.x + 40} ${head.y - 34} Q ${head.x + 10} ${head.y - 52} ${head.x - 24} ${head.y - 40} Z`} fill={o.hijab[1]} />}
        {!o.hijab && !o.helmet && o.hair === "belah" && <path d={`M ${head.x - 50} ${head.y + 8} Q ${head.x - 56} ${head.y - 52} ${head.x} ${head.y - 52} Q ${head.x + 46} ${head.y - 52} ${head.x + 50} ${head.y - 22} Q ${head.x + 20} ${head.y - 40} ${head.x + 4} ${head.y - 30} Q ${head.x - 20} ${head.y - 26} ${head.x - 30} ${head.y + 6} Z`} fill={o.hairC} />}
        {!o.hijab && !o.helmet && o.hair === "ikal" && <g>{[[-36, -30], [-14, -44], [12, -46], [34, -36], [-46, -6]].map(([dx, dy], i) => <circle key={i} cx={head.x + dx} cy={head.y + dy} r={19} fill={i % 2 ? o.hairC : BLACK} />)}</g>}
        {!o.hijab && !o.helmet && o.hair === "keriting" && <g>{[[-44, -20], [-30, -42], [-8, -52], [16, -50], [36, -38], [-52, 4]].map(([dx, dy], i) => <circle key={i} cx={head.x + dx} cy={head.y + dy} r={20} fill={i % 2 ? o.hairC : BLACK} />)}</g>}
        {!o.helmet && o.cap && <><path d={`M ${head.x - 50} ${head.y - 22} Q ${head.x - 48} ${head.y - 70} ${head.x + 2} ${head.y - 70} Q ${head.x + 48} ${head.y - 68} ${head.x + 50} ${head.y - 26} Z`} fill={o.cap[0]} /><rect x={head.x - 92} y={head.y - 34} width={52} height={12} rx={6} fill={o.cap[1]} /></>}
        {o.helmet && <><path d={`M ${head.x - 56} ${head.y + 4} Q ${head.x - 60} ${head.y - 64} ${head.x + 2} ${head.y - 64} Q ${head.x + 58} ${head.y - 62} ${head.x + 58} ${head.y - 6} L ${head.x + 34} ${head.y - 6} L ${head.x + 30} ${head.y - 26} L ${head.x - 30} ${head.y - 20} L ${head.x - 34} ${head.y + 8} Z`} fill={o.helmet[0]} /><path d={`M ${head.x + 30} ${head.y - 30} L ${head.x + 60} ${head.y - 26} L ${head.x + 60} ${head.y - 6} L ${head.x + 34} ${head.y - 8} Z`} fill={o.helmet[1]} opacity={0.85} /></>}
        {hold && <g transform={`translate(${front.x} ${front.y})`}>{hold}</g>}
        {armOf(front, SKIN_A, o.shirt)}
        {cough > 0.05 && [0, 1, 2].map((i) => { const q = ((amb * 60 * 1.6 + i / 3) % 1); return <circle key={i} cx={mouthAt.x + 30 + q * 70} cy={mouthAt.y - 6 - q * 30 + i * 8} r={(8 + q * 16) * cough} fill={G3} opacity={(1 - q) * 0.85 * cough} />; })}
      </g>
    </g>
  );
};
