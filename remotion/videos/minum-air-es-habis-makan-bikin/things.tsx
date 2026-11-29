/* Small things drawn by this video: a tumbler (hot tea steams, iced tea and water carry ice) and a sugar jar. Two tones, no outlines, tokens only. */
import React from "react";
import { BLACK, COFFEE_LIGHT, G2, G3, G4, STEAM, WHITE } from "../../src/design/index.ts";

const TAU = Math.PI * 2;

/* ---------- small things: a glass, ice, a jar, steam ---------- */
export type TumblerKind = "hot" | "ice" | "water";
/** A tumbler about 0.55 u high with its base at (0,0); `s` scales it. Hot tea steams, iced tea and water carry ice cubes. */
export const Tumbler: React.FC<{ kind: TumblerKind; s: number; amb: number; tea?: boolean }> = ({ kind, s, amb, tea = true }) => {
  const liquid = kind === "water" ? STEAM : COFFEE_LIGHT, body = "M -32 0 L 32 0 L 40 -100 L -40 -100 Z", fill = "M -30 -6 L 30 -6 L 37 -82 L -37 -82 Z";
  return (
    <g transform={`scale(${s})`}>
      <path d={body} fill={STEAM} opacity={0.6} />
      {tea && <path d={fill} fill={liquid} />}
      {tea && <path d={fill} fill={BLACK} opacity={0.08} transform="translate(8 0)" />}
      {kind !== "hot" && tea && [[-14, -66, 12], [10, -74, -8], [-2, -40, 20]].map(([x, y, r], i) => {
        const dy = 4 * Math.sin(amb * TAU * 20 + i * 2);
        return <g key={i} transform={`translate(${x} ${y + dy}) rotate(${r})`}><rect x={-14} y={-14} width={28} height={28} rx={5} fill={WHITE} opacity={0.9} /><rect x={-14} y={-14} width={28} height={10} rx={5} fill={STEAM} opacity={0.5} /></g>;
      })}
      <path d="M -26 -4 L -32 -96" stroke={WHITE} strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      {kind === "hot" && [-14, 4, 22].map((x, i) => {
        const k = (amb * 20 + i / 3) % 1;
        return <path key={i} d={`M ${x} ${-104 - 40 * k} q 8 -14 0 -26 t 0 -26`} stroke={WHITE} strokeWidth={6} strokeLinecap="round" fill="none" opacity={(1 - k) * 0.8} />;
      })}
    </g>
  );
};
export const Jar: React.FC<{ s: number }> = ({ s }) => (
  <g transform={`scale(${s})`}>
    <rect x={-46} y={-100} width={92} height={100} rx={18} fill={WHITE} opacity={0.6} />
    <rect x={-40} y={-80} width={80} height={74} rx={12} fill={WHITE} />
    {[[-22, -26], [4, -30], [22, -18], [-6, -52], [18, -56], [-24, -58]].map(([x, y], i) => <rect key={i} x={x - 8} y={y - 8} width={16} height={16} rx={3} fill={G4} />)}
    <rect x={-48} y={-118} width={96} height={22} rx={8} fill={G2} />
    <rect x={-48} y={-118} width={96} height={8} rx={4} fill={G3} opacity={0.7} />
    <path d="M -34 -8 L -34 -72" stroke={WHITE} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
  </g>
);

