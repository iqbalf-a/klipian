/* The shared pieces of "Nonton TV terlalu dekat?": timing helpers, a label, the MITOS stamp (B9), the hook text, the hook backdrop (B95: the dark
   room at night with the set's light flickering on the wall, darker than the boy's lit face, B170 b), the whip. This video's own label style
   (B48): a navy box with white text, a solid navy leader that ends in a small arrowhead on the point; the verdict is a red rubber-stamp print,
   a double frame and MITOS, pressed in at a tilt with a few ink gaps. Flat, tokens only. */
import React from "react";
import { BLACK, FONT_BOLD, G1, G2, G3, ISO, NAVY, RED, SAFE, WHITE, YELLOW, clamp01, mixTone, springAt, textWidthEstimate } from "../../src/design/index.ts";
import { S, WHIPS } from "./plan.ts";

export const bold = (w = 800) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
export const ramp = (t: number, a: number, d = 0.3) => clamp01((t - a) / d);
export const win = (t: number, a: number, b: number, f = 0.3) => ramp(t, a, f) * (1 - ramp(t, b, f));
export const pop = (t: number, a: number) => Math.max(0, springAt(t, a));
export const smooth = (x: number) => { const c = clamp01(x); return c * c * (3 - 2 * c); };
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const hash = (i: number) => { const x = Math.sin(i * 53.9 + 0.7) * 27183.11; return x - Math.floor(x); };
export const TAU = Math.PI * 2;
/** What every place gets: the video time and the ambient loop phase (0..1 over the video, B29). */
export type PlaceProps = { now: number; amb: number };
/** The night navy of this video (the hook room, the label box). */
export const MALAM = mixTone(NAVY, BLACK, 0.25);

/** A label: a navy box with white text; a solid navy leader from its nearer side to the point, ending in a small arrowhead. */
export const Label: React.FC<{ x: number; y: number; text: string; tx: number; ty: number; a: number; out: number; now: number; fs?: number }> = ({ x, y, text, tx, ty, a, out, now, fs = 44 }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const w = textWidthEstimate(text, fs) + 48, h = fs * 1.5, p = Math.min(1.12, pop(now, a - 0.05));
  const ax = Math.abs(tx - x) < Math.abs(tx - (x + w)) ? x : x + w, ay = y + h / 2;
  const ang = Math.atan2(ty - ay, tx - ax), hx = (d: number, s: number) => tx - Math.cos(ang) * d + Math.cos(ang + Math.PI / 2) * s, hy = (d: number, s: number) => ty - Math.sin(ang) * d + Math.sin(ang + Math.PI / 2) * s;
  return (
    <g opacity={o}>
      <line x1={ax} y1={ay} x2={hx(16, 0)} y2={hy(16, 0)} stroke={MALAM} strokeWidth={6} strokeLinecap="round" />
      <path d={`M ${tx} ${ty} L ${hx(26, 13)} ${hy(26, 13)} L ${hx(26, -13)} ${hy(26, -13)} Z`} fill={MALAM} transform={`scale(1)`} />
      <g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${p}) translate(${-w / 2} ${-h / 2})`}>
        <rect width={w} height={h} rx={14} fill={MALAM} />
        <text x={24} y={h * 0.68} fontSize={fs} fill={WHITE} style={bold(800)}>{text}</text>
      </g>
    </g>
  );
};

/** The verdict of a myth check (B9): a red rubber-stamp print, a double frame and MITOS, pressed in at `a` (it lands from a little bigger in
 *  0.15 s, then rests), centre (x, y), width w, tilt `rot`; a few ink gaps in the wall colour make it read as stamped. */
export const Stempel: React.FC<{ x: number; y: number; w: number; rot: number; a: number; now: number }> = ({ x, y, w, rot, a, now }) => {
  const u = smooth((now - a) / 0.15);
  if (u <= 0) return null;
  const h = w * 0.36, s = lerp(1.4, 1, u) + (now > a + 0.15 ? 0.04 * Math.exp(-(now - a - 0.15) * 12) * Math.sin((now - a) * 40) : 0);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={u}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill={WHITE} fillOpacity={0.88} stroke={RED} strokeWidth={14} />
      <rect x={-w / 2 + 20} y={-h / 2 + 20} width={w - 40} height={h - 40} rx={6} fill="none" stroke={RED} strokeWidth={5} />
      <text y={h * 0.2} fontSize={h * 0.55} textAnchor="middle" fill={RED} letterSpacing={10} style={bold(800)}>MITOS</text>
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={(hash(i) - 0.5) * w * 0.9} cy={(hash(i + 20) - 0.5) * h * 0.8} r={2 + hash(i + 40) * 3} fill={WHITE} />)}
    </g>
  );
};

/** The hook claim (B41, B44): "Dekat TV," white, "mata minus?" yellow, a black box per line in the top third; it fades with the hook frame and
 *  comes back over the last 0.5 s for the loop. */
export const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now < 20 ? 1 - clamp01((now - 4.15) / 0.5) : clamp01((now - (S.end - 0.5)) / 0.4);
  if (o <= 0) return null;
  const lines: [string, string][] = [["Dekat TV,", ""], ["", "mata minus?"]];
  const widest = Math.max(...lines.map(([a, b]) => textWidthEstimate(a + b, 150)));
  const fs = Math.min(150, Math.floor(150 * (SAFE.right - SAFE.left - 80) / widest));
  return (
    <g opacity={o}>
      {lines.map(([a, k2], i) => {
        const w = textWidthEstimate(a + k2, fs) + 76;
        return (
          <g key={i}>
            <rect x={SAFE.left} y={180 + i * (fs + 40)} width={w} height={fs + 30} rx={10} fill={BLACK} />
            <text x={SAFE.left + 38} y={180 + i * (fs + 40) + fs * 0.95} fontSize={fs} fill={WHITE} style={bold(800)}>{a}<tspan fill={YELLOW}>{k2}</tspan></text>
          </g>
        );
      })}
    </g>
  );
};

/** The hook backdrop (B95, B170 b): the room at night, a wallpaper of small diamonds in the dark, and the set's light thrown on the wall as a
 *  soft patch that flickers with the picture. */
export const MalamBackdrop: React.FC<{ amb: number }> = ({ amb }) => {
  const kedip = 0.5 + 0.25 * Math.sin(amb * TAU * 17) + 0.15 * Math.sin(amb * TAU * 41);
  return (
    <g>
      <rect width={1080} height={1920} fill={MALAM} />
      {Array.from({ length: 12 * 20 }, (_, i) => { const cx = (i % 12) * 96 + ((Math.floor(i / 12) % 2) * 48), cy = Math.floor(i / 12) * 100; return <path key={i} d={`M ${cx} ${cy - 14} L ${cx + 10} ${cy} L ${cx} ${cy + 14} L ${cx - 10} ${cy} Z`} fill={NAVY} opacity={0.7} />; })}
      <ellipse cx={760} cy={900} rx={520} ry={700} fill={ISO.water[2]} opacity={0.35 * kedip} />
      <ellipse cx={820} cy={940} rx={300} ry={420} fill={ISO.water[1]} opacity={0.3 * kedip} />
    </g>
  );
};

/** The whip: bands of picture noise sweep down the frame for 0.35 s while the camera slides to the next place. */
export const Whip: React.FC<{ now: number }> = ({ now }) => {
  const w = WHIPS.find((x) => now >= x && now <= x + 0.35);
  if (w === undefined) return null;
  const u = (now - w) / 0.35;
  return (
    <g opacity={Math.sin(u * Math.PI)}>
      {Array.from({ length: 34 }, (_, i) => {
        const y = ((hash(i) + u * 1.6) % 1) * 2100 - 90, h = 20 + hash(i + 50) * 90, x = (hash(i + 7) - 0.5) * 300 + (u - 0.5) * 400;
        return <rect key={i} x={x - 200} y={y} width={1480} height={h} fill={[G3, WHITE, G2, G1][i % 4]} opacity={0.9} />;
      })}
    </g>
  );
};
