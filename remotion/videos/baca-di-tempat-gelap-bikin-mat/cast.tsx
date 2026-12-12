/* The people of "Baca di tempat gelap bikin mata minus?", drawn new for this video (B43, B70) in the chibi build of B131: a big round head on a small
   rounded body, no neck, stick arms with round hands, dot eyes with a glint, blush. The look fits the role (B131 e): a boy of about nine (no name is
   spoken), a mop of tight black curls with one curl standing up, freckles, a gap in his front teeth when he grins, striped blue pyjamas with a pocket
   and bare feet at night; a white tee with blue sleeves and dark shorts on the field. His friend in goal: a cap worn backwards, a green shirt, gloves.
   Not the father of the uban video (combed hair, moustache, vest), nor the young man of the hp video (hoodie, glasses). Flat, two tones per part, no
   outlines, tokens only, light from the top left. Seen straight on only. Also the book he reads and his flashlight. */
import React from "react";
import { BLACK, BLUSH, FONT_BOLD, G1, G2, G3, G4, ISO, METAL, RED, SKIN_A, SKIN_B, WHITE } from "../../src/design/index.ts";
import { TAU, hash, lerp } from "./bits.tsx";

type P = { x: number; y: number };
export type Wajah = { mulut?: "senyum" | "datar" | "o" | "nyengir" | "miring"; mata?: "buka" | "sipit" | "lelah" | "pejam" | "cerah"; alis?: number; satuAlis?: number; lirik?: number; liriky?: number; merah?: number; tilt?: number };

const PIYAMA: [string, string, string] = [ISO.water[0], ISO.water[1], ISO.water[2]];
export const blinkAt = (amb: number) => (amb * 31.64 * 0.29 + 0.45) % 1 < 0.04;

/** The boy's head straight on, its centre at (0, 0), H px tall: ears, the face with its shade, dot eyes (squinting, tired with red rims, shut, or wide
 *  and bright), brows, a small nose, freckles, the mouth, blush, and the mop of curls with one curl standing up. */
export const KepalaAnak: React.FC<{ H: number; f?: Wajah; blink?: boolean; amb?: number }> = ({ H, f = {}, blink, amb = 0 }) => {
  const R = H / 2, rx = R * 1.08, er = R * 0.13, lx = (f.lirik ?? 0) * R * 0.1, ly = (f.liriky ?? 0) * R * 0.09, alis = f.alis ?? 0;
  const mata = blink && f.mata !== "pejam" ? "pejam" : f.mata ?? "buka", merah = f.merah ?? 0;
  return (
    <g transform={`rotate(${f.tilt ?? 0})`}>
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * rx * 0.96} cy={R * 0.14} rx={R * 0.17} ry={R * 0.22} fill={SKIN_B} />)}
      <ellipse cx={-rx * 0.98} cy={R * 0.14} rx={R * 0.08} ry={R * 0.12} fill={SKIN_A} opacity={0.6} />
      <ellipse rx={rx} ry={R} fill={SKIN_B} />
      <ellipse cx={-R * 0.06} cy={-R * 0.03} rx={rx * 0.9} ry={R * 0.93} fill={SKIN_A} />
      {[-1, 1].map((sd) => {
        const one = sd < 0 ? f.satuAlis ?? 0 : 0;
        return (
          <g key={sd} transform={`translate(${sd * R * 0.38} ${R * 0.12})`}>
            {merah > 0 && <ellipse cx={0} cy={er * 0.2} rx={er * 1.9} ry={er * 1.5} fill={RED} opacity={0.22 * merah} />}
            {mata === "buka" && <><ellipse cx={lx} cy={ly} rx={er * 0.82} ry={er} fill={BLACK} /><circle cx={lx - er * 0.28} cy={ly - er * 0.36} r={er * 0.3} fill={WHITE} /></>}
            {mata === "cerah" && <><ellipse cx={lx} cy={ly} rx={er * 1.02} ry={er * 1.22} fill={BLACK} /><circle cx={lx - er * 0.32} cy={ly - er * 0.42} r={er * 0.4} fill={WHITE} /><circle cx={lx + er * 0.35} cy={ly + er * 0.4} r={er * 0.16} fill={WHITE} /></>}
            {mata === "sipit" && <><path d={`M ${-er * 1.05} ${-er * 0.05} Q 0 ${-er * 0.55} ${er * 1.05} ${-er * 0.05} Q 0 ${er * 0.35} ${-er * 1.05} ${-er * 0.05} Z`} fill={BLACK} /><circle cx={-er * 0.25} cy={-er * 0.18} r={er * 0.14} fill={WHITE} /></>}
            {mata === "lelah" && <>
              <ellipse cx={lx} cy={ly + er * 0.15} rx={er * 0.82} ry={er * 0.9} fill={BLACK} />
              <path d={`M ${-er * 1.3} ${-er * 1.2} L ${er * 1.3} ${-er * 1.2} L ${er * 1.3} ${er * 0.05} Q 0 ${er * 0.32} ${-er * 1.3} ${er * 0.05} Z`} fill={SKIN_B} />
              <path d={`M ${-er * 1.05} ${er * 0.08} Q 0 ${er * 0.36} ${er * 1.05} ${er * 0.08}`} fill="none" stroke={G1} strokeWidth={er * 0.28} strokeLinecap="round" />
            </>}
            {mata === "pejam" && <path d={`M ${-er} ${er * 0.1} Q 0 ${er * 0.75} ${er} ${er * 0.1}`} fill="none" stroke={BLACK} strokeWidth={er * 0.42} strokeLinecap="round" />}
            {merah > 0 && <g opacity={merah}>
              <path d={`M ${-er * 1.05} ${er * 1.2} Q 0 ${er * 1.75} ${er * 1.05} ${er * 1.2}`} fill="none" stroke={RED} strokeWidth={er * 0.3} strokeLinecap="round" />
              {[-1, 1].map((q) => <path key={q} d={`M ${q * er * 1.25} ${er * 0.5} l ${q * er * 0.45} ${-er * 0.2} m ${-q * er * 0.2} ${er * 0.08} l ${q * er * 0.3} ${er * 0.32}`} fill="none" stroke={RED} strokeWidth={er * 0.14} strokeLinecap="round" />)}
            </g>}
            <path d={`M ${-R * 0.17} ${-R * 0.25 - alis * R * 0.07 - one * R * 0.12} Q 0 ${-R * 0.33 - alis * R * 0.09 - one * R * 0.14} ${R * 0.17} ${-R * 0.25 - alis * R * 0.05 - one * R * 0.1}`} fill="none" stroke={G1} strokeWidth={R * 0.075} strokeLinecap="round" transform={`rotate(${sd * alis * -9} 0 ${-R * 0.25})`} />
            <ellipse cx={sd * R * 0.1} cy={R * 0.36} rx={R * 0.12} ry={R * 0.065} fill={BLUSH} opacity={0.5} />
            {[0, 1, 2].map((i) => <circle key={i} cx={sd * R * (0.02 + i * 0.07)} cy={R * (0.27 + (i % 2) * 0.05)} r={R * 0.016} fill={SKIN_B} />)}
          </g>
        );
      })}
      <path d={`M ${-R * 0.06} ${R * 0.3} Q 0 ${R * 0.36} ${R * 0.06} ${R * 0.3}`} fill="none" stroke={SKIN_B} strokeWidth={R * 0.05} strokeLinecap="round" />
      <g transform={`translate(0 ${R * 0.56})`}>
        {(f.mulut ?? "senyum") === "senyum" && <path d={`M ${-R * 0.16} 0 Q 0 ${R * 0.14} ${R * 0.16} 0`} fill="none" stroke={BLACK} strokeWidth={R * 0.06} strokeLinecap="round" />}
        {f.mulut === "datar" && <rect x={-R * 0.11} y={-R * 0.025} width={R * 0.22} height={R * 0.05} rx={R * 0.025} fill={BLACK} />}
        {f.mulut === "o" && <ellipse rx={R * 0.08} ry={R * 0.1} fill={G1} />}
        {f.mulut === "miring" && <path d={`M ${-R * 0.14} ${R * 0.03} Q ${R * 0.04} ${R * 0.06} ${R * 0.17} ${-R * 0.05}`} fill="none" stroke={BLACK} strokeWidth={R * 0.06} strokeLinecap="round" />}
        {f.mulut === "nyengir" && <g><path d={`M ${-R * 0.22} ${-R * 0.03} Q 0 ${R * 0.26} ${R * 0.22} ${-R * 0.03} Z`} fill={G1} /><rect x={-R * 0.15} y={-R * 0.02} width={R * 0.12} height={R * 0.07} rx={R * 0.02} fill={WHITE} /><rect x={R * 0.03} y={-R * 0.02} width={R * 0.12} height={R * 0.07} rx={R * 0.02} fill={WHITE} /></g>}
      </g>
      {/* the mop of tight curls: a ring of round bumps over the brow and the sides, two tones, one curl standing up and swaying */}
      <path d={`M ${-rx * 0.98} ${R * 0.02} Q ${-rx * 1.12} ${-R * 1.02} 0 ${-R * 1.1} Q ${rx * 1.12} ${-R * 1.02} ${rx * 0.98} ${R * 0.02} Q ${rx * 0.86} ${-R * 0.42} ${rx * 0.52} ${-R * 0.5} Q 0 ${-R * 0.62} ${-rx * 0.52} ${-R * 0.5} Q ${-rx * 0.86} ${-R * 0.42} ${-rx * 0.98} ${R * 0.02} Z`} fill={G1} />
      {Array.from({ length: 17 }, (_, i) => {
        const a = -Math.PI * (0.02 + 0.96 * (i / 16)), rr = 0.98 + 0.06 * hash(i + 2);
        const x = Math.cos(a) * rx * rr, y = Math.sin(a) * R * rr * 1.0 - R * 0.06;
        if (y > R * 0.02) return null;
        return <g key={i}><circle cx={x} cy={y} r={R * (0.2 + 0.05 * hash(i))} fill={G1} /><circle cx={x - R * 0.05} cy={y - R * 0.05} r={R * 0.08} fill={G2} opacity={0.55} /></g>;
      })}
      {[-0.55, -0.2, 0.15, 0.48].map((q, i) => <circle key={`d${i}`} cx={q * rx} cy={-R * 0.5 - (i % 2) * R * 0.05} r={R * 0.14} fill={G1} />)}
      <path d={`M ${R * 0.05} ${-R * 1.06} q ${R * 0.05 + R * 0.04 * Math.sin(amb * TAU * 9)} ${-R * 0.26} ${R * 0.22} ${-R * 0.24} q ${R * 0.1} ${R * 0.04} ${R * 0.02} ${R * 0.12}`} fill="none" stroke={G1} strokeWidth={R * 0.07} strokeLinecap="round" />
    </g>
  );
};

/** The book he reads, open toward the camera (a page each side of the spine), `w` px wide, centred at (0, 0). `buka` 1 open, 0 slammed shut (the
 *  right half folds over the left); `buram` 0..1 blurs the printed lines (copies offset round each line). Lines are short dark bars; `teks` puts real
 *  words on the left page for the close-up. */
export const Buku: React.FC<{ w: number; buka?: number; buram?: number; goyang?: number; teks?: string[] }> = ({ w, buka = 1, buram = 0, goyang = 0, teks }) => {
  const h = w * 0.62, half = w / 2, fold = Math.max(0, buka);
  const rows = 9, lh = (h * 0.8) / rows;
  const lines = (x0: number, x1: number, seed: number) => Array.from({ length: rows }, (_, r) => {
    const len = (x1 - x0) * (0.7 + 0.3 * hash(seed + r)), y = -h / 2 + h * 0.12 + r * lh;
    const jit = goyang * Math.sin(r * 2.3 + seed) * lh * 0.12;
    return (
      <g key={r}>
        {buram > 0 && [-1, 1].map((q) => <rect key={q} x={x0 + q * buram * 7} y={y + jit + q * buram * 4} width={len} height={lh * 0.38} rx={lh * 0.19} fill={G2} opacity={0.35 * buram} />)}
        <rect x={x0} y={y + jit} width={len} height={lh * 0.38} rx={lh * 0.19} fill={G2} opacity={1 - 0.6 * buram} />
      </g>
    );
  });
  return (
    <g>
      <rect x={-half - w * 0.03} y={-h / 2 - w * 0.02} width={w * 1.06} height={h + w * 0.05} rx={w * 0.03} fill={ISO.brass[2]} />
      <path d={`M ${-half} ${-h / 2} Q ${-half / 2} ${-h / 2 - w * 0.03} 0 ${-h / 2 + w * 0.01} L 0 ${h / 2} Q ${-half / 2} ${h / 2 - w * 0.02} ${-half} ${h / 2} Z`} fill={WHITE} />
      {teks ? <g>{teks.map((s, i) => <g key={i}>
        {buram > 0 && [-1, 1].map((q) => <text key={q} x={-half + w * 0.05 + q * buram * 5} y={-h / 2 + h * 0.14 + i * h * 0.105 + q * buram * 3 + goyang * Math.sin(i * 1.9) * 3} fontSize={h * 0.068} fill={G2} opacity={0.4 * buram} style={{ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: 700 }}>{s}</text>)}
        <text x={-half + w * 0.05} y={-h / 2 + h * 0.14 + i * h * 0.105 + goyang * Math.sin(i * 1.9) * 3} fontSize={h * 0.068} fill={G1} opacity={1 - 0.55 * buram} style={{ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: 700 }}>{s}</text>
      </g>)}</g> : lines(-half + w * 0.05, -w * 0.05, 3)}
      {fold > 0.02 && <g transform={`scale(${fold} 1)`}>
        <path d={`M 0 ${-h / 2 + w * 0.01} Q ${half / 2} ${-h / 2 - w * 0.03} ${half} ${-h / 2} L ${half} ${h / 2} Q ${half / 2} ${h / 2 - w * 0.02} 0 ${h / 2} Z`} fill={G4} />
        {lines(w * 0.05, half - w * 0.05, 11)}
      </g>}
      {fold <= 0.02 && <rect x={-half - w * 0.03} y={-h / 2 - w * 0.02} width={half + w * 0.06} height={h + w * 0.05} rx={w * 0.03} fill={ISO.brass[1]} />}
      <line x1={0} y1={-h / 2} x2={0} y2={h / 2} stroke={G3} strokeWidth={w * 0.012} />
    </g>
  );
};

/** The flashlight lying on the sheet: a grey body with a rubber grip, a wider head, the lit lens; its beam is drawn by the place. `a` its angle. */
export const Senter: React.FC<{ x: number; y: number; a: number; s?: number; on?: number }> = ({ x, y, a, s = 1, on = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <rect x={-110} y={-24} width={150} height={48} rx={20} fill={G2} />
    <rect x={-110} y={-24} width={150} height={18} rx={9} fill={METAL} />
    {[-80, -55, -30].map((q) => <rect key={q} x={q} y={-24} width={10} height={48} fill={G1} opacity={0.5} />)}
    <path d="M 30 -30 L 90 -46 L 90 46 L 30 30 Z" fill={METAL} />
    <path d="M 30 -30 L 90 -46 L 90 -20 L 30 -12 Z" fill={G4} />
    <rect x={86} y={-46} width={16} height={92} rx={6} fill={G3} />
    <ellipse cx={98} cy={0} rx={10} ry={42} fill={on > 0.5 ? ISO.sun[0] : G3} />
  </g>
);

/** One stick arm (B131 c): straight from the shoulder toward `t`, its length kept between 0.5u and 1.1u, the sleeve colour, a round hand. */
const Lengan: React.FC<{ sh: P; t: P; u: number; c: [string, string]; hand?: boolean }> = ({ sh, t, u, c, hand = true }) => {
  const dx = t.x - sh.x, dy = t.y - sh.y, d = Math.hypot(dx, dy) || 1, len = Math.min(1.1 * u, Math.max(0.5 * u, d));
  const h = { x: sh.x + (dx / d) * len, y: sh.y + (dy / d) * len };
  return (
    <g strokeLinecap="round">
      <line x1={sh.x} y1={sh.y} x2={h.x} y2={h.y} stroke={c[0]} strokeWidth={0.3 * u} />
      <line x1={sh.x + 0.06 * u} y1={sh.y + 0.04 * u} x2={h.x + 0.06 * u} y2={h.y + 0.04 * u} stroke={c[1]} strokeWidth={0.1 * u} opacity={0.6} />
      {hand && <><circle cx={h.x} cy={h.y} r={0.17 * u} fill={SKIN_A} /><circle cx={h.x + 0.05 * u} cy={h.y + 0.05 * u} r={0.1 * u} fill={SKIN_B} opacity={0.45} /></>}
    </g>
  );
};

/** The boy sitting cross-legged on the sheet, feet at (x, y), head H px tall, in striped pyjamas, holding his book with both hands in front of his
 *  chest. `buku` the book's state; `angguk` nods the head down toward the page (0..1); `sandar` leans him back with his eyes shut. The head is drawn
 *  over the body; the arms go BEHIND the book and only the round hands come in front, gripping its outer edges (B135, B152 e): no sleeve ever
 *  crosses a page. When the book is slammed shut (half its width) the right hand moves in to the shut book's edge. */
export const AnakDuduk: React.FC<{ x: number; y: number; H: number; f?: Wajah; amb: number; buka: number; buram?: number; goyang?: number; angguk?: number; sandar?: number; bukuTurun?: number; teks?: string[] }> = ({ x, y, H, f = {}, amb, buka, buram = 0, goyang = 0, angguk = 0, sandar = 0, bukuTurun = 0, teks }) => {
  const u = H / 1.76, hip = -0.35 * u, top = hip - 0.95 * u, bw = 0.62 * u;
  const breath = Math.sin(amb * TAU * 11) * 0.02 * u;
  const head = { x: -sandar * 0.08 * u, y: top - 0.78 * u + breath + angguk * 0.12 * u + sandar * 0.05 * u };
  const book = { x: 0, y: top + 0.55 * u + bukuTurun * 0.35 * u, w: 1.7 * u };
  const shL = { x: -0.55 * u, y: top + 0.28 * u + breath }, shR = { x: 0.55 * u, y: top + 0.28 * u + breath };
  const hL = { x: book.x - book.w * 0.52, y: book.y + book.w * 0.05 }, hR = { x: book.x + book.w * lerp(0.05, 0.52, buka), y: book.y + book.w * 0.05 };
  const sleeve: [string, string] = [PIYAMA[1], PIYAMA[2]];
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={6} rx={1.25 * u} ry={0.16 * u} fill={BLACK} opacity={0.18} />
      {/* the crossed legs: one rounded shape joined to the hips, the pyjama stripes across it, two bare feet tucked in front */}
      <path d={`M ${-1.05 * u} ${-0.05 * u} Q ${-1.15 * u} ${hip - 0.05 * u} ${-0.5 * u} ${hip} L ${0.5 * u} ${hip} Q ${1.15 * u} ${hip - 0.05 * u} ${1.05 * u} ${-0.05 * u} Q 0 ${0.08 * u} ${-1.05 * u} ${-0.05 * u} Z`} fill={PIYAMA[1]} />
      {[0.3, 0.62].map((q, i) => <path key={i} d={`M ${-1.0 * u} ${hip + q * -hip} Q 0 ${hip + q * -hip + 0.08 * u} ${1.0 * u} ${hip + q * -hip}`} stroke={WHITE} strokeWidth={0.05 * u} fill="none" opacity={0.7} />)}
      <path d={`M ${0.1 * u} ${hip + 0.05 * u} Q ${0.7 * u} ${hip + 0.1 * u} ${1.05 * u} ${-0.05 * u} Q ${0.5 * u} ${0.02 * u} ${0.1 * u} ${-0.02 * u} Z`} fill={PIYAMA[2]} opacity={0.5} />
      {[-1, 1].map((sd) => <g key={sd}><ellipse cx={sd * 0.36 * u} cy={-0.06 * u} rx={0.26 * u} ry={0.12 * u} fill={SKIN_B} /><ellipse cx={sd * 0.33 * u} cy={-0.09 * u} rx={0.2 * u} ry={0.08 * u} fill={SKIN_A} /></g>)}
      {/* the pyjama top: a small rounded body, white stripes, a pocket, the shade on the right */}
      <rect x={-bw} y={top} width={bw * 2} height={0.95 * u} rx={0.34 * u} fill={PIYAMA[0]} />
      {[0.22, 0.45, 0.68].map((q, i) => <rect key={i} x={-bw} y={top + q * 0.95 * u} width={bw * 2} height={0.07 * u} fill={WHITE} opacity={0.8} />)}
      <rect x={bw * 0.25} y={top} width={bw * 0.75} height={0.95 * u} rx={0.3 * u} fill={PIYAMA[1]} opacity={0.45} />
      <path d={`M ${-0.22 * u} ${top + 0.02 * u} L 0 ${top + 0.22 * u} L ${0.22 * u} ${top + 0.02 * u}`} fill="none" stroke={PIYAMA[2]} strokeWidth={0.06 * u} />
      <g transform={`translate(${head.x} ${head.y}) rotate(${-sandar * 8 + (f.tilt ?? 0)})`}><KepalaAnak H={H} f={f} blink={blinkAt(amb)} amb={amb} /></g>
      <Lengan sh={shL} t={hL} u={u} c={sleeve} hand={false} />
      <Lengan sh={shR} t={hR} u={u} c={sleeve} hand={false} />
      <g transform={`translate(${book.x} ${book.y})`}><Buku w={book.w} buka={buka} buram={buram} goyang={goyang} teks={teks} /></g>
      {[hL, hR].map((h, i) => <g key={i}><circle cx={h.x} cy={h.y} r={0.17 * u} fill={SKIN_A} /><circle cx={h.x + 0.05 * u} cy={h.y + 0.05 * u} r={0.1 * u} fill={SKIN_B} opacity={0.45} /></g>)}
    </g>
  );
};

/** A child standing on the field, feet at (x, y): `tendang` 0..1 swings the right leg forward to kick; `lompat` lifts him; `baju` his shirt tones,
 *  `topi` a cap worn backwards (the friend in goal), `sarung` gloves. Arms out for balance or up to catch. */
export const AnakMain: React.FC<{ x: number; y: number; H: number; f?: Wajah; amb: number; tendang?: number; lompat?: number; baju: [string, string]; celana: string; topi?: string; sarung?: boolean; lengan?: [number, number]; flip?: boolean }> = ({ x, y, H, f = {}, amb, tendang = 0, lompat = 0, baju, celana, topi, sarung, lengan = [120, 60], flip }) => {
  const u = H / 1.76, legL = 0.62 * u, hip = -legL, top = hip - 0.95 * u, bw = 0.6 * u;
  const yy = -lompat * 0.6 * u;
  const shL = { x: -0.55 * u, y: top + 0.28 * u }, shR = { x: 0.55 * u, y: top + 0.28 * u };
  const arm = (sh: P, deg: number): P => ({ x: sh.x + 0.9 * u * Math.cos((deg * Math.PI) / 180), y: sh.y + 0.9 * u * Math.sin((deg * Math.PI) / 180) });
  const kick = lerp(-10, 70, tendang);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <ellipse cx={0} cy={4} rx={0.9 * u * (1 - 0.3 * lompat)} ry={0.12 * u} fill={BLACK} opacity={0.18} />
      <g transform={`translate(0 ${yy})`}>
        {[-1, 1].map((sd) => {
          const ang = sd > 0 ? -kick : 0;
          return (
            <g key={sd} transform={`translate(${sd * 0.26 * u} ${hip}) rotate(${ang})`}>
              <rect x={-0.17 * u} y={0} width={0.34 * u} height={legL - 0.1 * u} rx={0.12 * u} fill={SKIN_A} />
              <rect x={-0.19 * u} y={0} width={0.38 * u} height={0.3 * u} rx={0.1 * u} fill={celana} />
              <rect x={-0.2 * u} y={legL - 0.16 * u} width={0.46 * u} height={0.2 * u} rx={0.09 * u} fill={G1} />
              <rect x={-0.2 * u} y={legL - 0.16 * u} width={0.46 * u} height={0.06 * u} rx={0.03 * u} fill={WHITE} opacity={0.8} />
            </g>
          );
        })}
        <rect x={-bw} y={top} width={bw * 2} height={0.95 * u + 0.05 * u} rx={0.32 * u} fill={baju[0]} />
        <rect x={bw * 0.2} y={top} width={bw * 0.8} height={u} rx={0.3 * u} fill={baju[1]} opacity={0.5} />
        <rect x={-bw * 0.95} y={hip - 0.18 * u} width={bw * 1.9} height={0.24 * u} rx={0.1 * u} fill={celana} />
        <g transform={`translate(0 ${top - 0.78 * u})`}>
          <KepalaAnak H={H} f={f} blink={blinkAt(amb + 0.3)} amb={amb} />
          {topi && <g><path d={`M ${-0.98 * u} ${-0.35 * u} Q ${-0.9 * u} ${-1.02 * u} 0 ${-1.0 * u} Q ${0.9 * u} ${-1.02 * u} ${0.98 * u} ${-0.35 * u} Z`} fill={topi} /><rect x={-1.25 * u} y={-0.45 * u} width={0.5 * u} height={0.16 * u} rx={0.08 * u} fill={topi} /><circle cx={0} cy={-1.0 * u} r={0.06 * u} fill={WHITE} /></g>}
        </g>
        {[shL, shR].map((sh, i) => {
          const h = arm(sh, lengan[i]);
          return <g key={i}><Lengan sh={sh} t={h} u={u} c={[baju[i], baju[1]]} hand={!sarung} />{sarung && <><circle cx={h.x} cy={h.y} r={0.24 * u} fill={WHITE} /><circle cx={h.x + 0.06 * u} cy={h.y + 0.06 * u} r={0.14 * u} fill={G3} /></>}</g>;
        })}
      </g>
    </g>
  );
};
