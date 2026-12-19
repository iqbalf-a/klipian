import React from "react";
import { BLACK, BLUSH, G1, G2, ISO, SKIN_A, SKIN_B, WHITE } from "../../src/design/index.ts";


type P = { x: number; y: number };
export type Rambut = "bram" | "nino";
export type Wajah = { mulut?: "senyum" | "datar" | "o" | "nyengir" | "tawa"; mata?: "buka" | "sipit" | "pejam" | "cerah" | "curiga"; alis?: number; lirik?: number; liriky?: number; tilt?: number };

/** A blink on the loop phase, its own phase per person; never on a face's action word (B152 d: checked on the stills). */
export const blinkAt = (amb: number, seed: number) => (amb * 11 + seed) % 1 < 0.035;

/** A head straight on, its centre at (0, 0), H px tall: the face with its shade, dot eyes (open, squinting, shut, wide and bright, or narrowed in
 *  suspicion), brows, a small nose, the mouth, blush, and the hair of the role. */
export const Kepala: React.FC<{ H: number; f?: Wajah; rambut: Rambut; blink?: boolean;  }> = ({ H, f = {}, rambut, blink}) => {
  const R = H / 2, rx = R * 1.06, er = R * 0.13, lx = (f.lirik ?? 0) * R * 0.1, ly = (f.liriky ?? 0) * R * 0.08, alis = f.alis ?? 0;
  const mata = blink && f.mata !== "pejam" ? "pejam" : f.mata ?? "buka";
  return (
    <g transform={`rotate(${f.tilt ?? 0})`}>
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * rx * 0.96} cy={R * 0.14} rx={R * 0.16} ry={R * 0.21} fill={SKIN_B} />)}
      <ellipse rx={rx} ry={R} fill={SKIN_B} />
      <ellipse cx={-R * 0.06} cy={-R * 0.03} rx={rx * 0.9} ry={R * 0.93} fill={SKIN_A} />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * R * 0.37} ${R * 0.12})`}>
          {mata === "buka" && <><ellipse cx={lx} cy={ly} rx={er * 0.82} ry={er} fill={BLACK} /><circle cx={lx - er * 0.28} cy={ly - er * 0.36} r={er * 0.3} fill={WHITE} /></>}
          {mata === "cerah" && <><ellipse cx={lx} cy={ly} rx={er * 1.02} ry={er * 1.22} fill={BLACK} /><circle cx={lx - er * 0.32} cy={ly - er * 0.42} r={er * 0.4} fill={WHITE} /><circle cx={lx + er * 0.35} cy={ly + er * 0.4} r={er * 0.16} fill={WHITE} /></>}
          {mata === "sipit" && <path d={`M ${-er} ${er * 0.2} Q 0 ${-er * 0.7} ${er} ${er * 0.2}`} fill="none" stroke={BLACK} strokeWidth={er * 0.42} strokeLinecap="round" />}
          {mata === "curiga" && <><ellipse cx={lx} cy={ly + er * 0.1} rx={er * 0.8} ry={er * 0.62} fill={BLACK} /><path d={`M ${-er * 1.3} ${-er * 0.9} L ${er * 1.3} ${-er * 0.9} L ${er * 1.3} ${-er * 0.05} L ${-er * 1.3} ${-er * 0.05} Z`} fill={SKIN_A} /><line x1={-er * 1.05} y1={-er * 0.05} x2={er * 1.05} y2={-er * 0.05} stroke={G1} strokeWidth={er * 0.3} strokeLinecap="round" /></>}
          {mata === "pejam" && <path d={`M ${-er} ${er * 0.1} Q 0 ${er * 0.75} ${er} ${er * 0.1}`} fill="none" stroke={BLACK} strokeWidth={er * 0.42} strokeLinecap="round" />}
          <path d={`M ${-R * 0.16} ${-R * 0.25 - alis * R * 0.07} Q 0 ${-R * 0.32 - alis * R * 0.09} ${R * 0.16} ${-R * 0.25 - alis * R * 0.05}`} fill="none" stroke={G1} strokeWidth={R * 0.07} strokeLinecap="round" transform={`rotate(${sd * alis * -9} 0 ${-R * 0.25})`} />
          <ellipse cx={sd * R * 0.1} cy={R * 0.36} rx={R * 0.12} ry={R * 0.065} fill={BLUSH} opacity={0.5} />
        </g>
      ))}
      <ellipse cx={0} cy={R * 0.3} rx={R * 0.06} ry={R * 0.045} fill={SKIN_B} />
      <g transform={`translate(0 ${R * 0.55})`}>
        {(f.mulut ?? "senyum") === "senyum" && <path d={`M ${-R * 0.15} 0 Q 0 ${R * 0.13} ${R * 0.15} 0`} fill="none" stroke={BLACK} strokeWidth={R * 0.06} strokeLinecap="round" />}
        {f.mulut === "datar" && <rect x={-R * 0.1} y={-R * 0.025} width={R * 0.2} height={R * 0.05} rx={R * 0.025} fill={BLACK} />}
        {f.mulut === "o" && <ellipse rx={R * 0.08} ry={R * 0.1} fill={G1} />}
        {f.mulut === "nyengir" && <g><path d={`M ${-R * 0.2} ${-R * 0.03} Q 0 ${R * 0.24} ${R * 0.2} ${-R * 0.03} Z`} fill={G1} /><rect x={-R * 0.15} y={-R * 0.02} width={R * 0.3} height={R * 0.06} rx={R * 0.02} fill={WHITE} /></g>}
        {f.mulut === "tawa" && <g><path d={`M ${-R * 0.22} ${-R * 0.05} Q 0 ${R * 0.34} ${R * 0.22} ${-R * 0.05} Z`} fill={G1} /><ellipse cx={0} cy={R * 0.14} rx={R * 0.1} ry={R * 0.05} fill={ISO.organ[1]} /></g>}
      </g>
      {rambut === "bram" && <path d={`M ${-rx * 0.98} ${R * 0.02} Q ${-rx * 1.08} ${-R * 1.06} ${-rx * 0.1} ${-R * 1.08} Q ${rx * 1.1} ${-R * 1.04} ${rx * 0.98} ${R * 0.0} Q ${rx * 0.86} ${-R * 0.5} ${rx * 0.2} ${-R * 0.56} Q ${-rx * 0.3} ${-R * 0.62} ${-rx * 0.35} ${-R * 0.78} Q ${-rx * 0.6} ${-R * 0.48} ${-rx * 0.98} ${R * 0.02} Z`} fill={G1} />}
      {rambut==="nino"?<g transform={`scale(${R/100})`} fill={G1}><path d="M-102 2Q-116 -72 -63 -86L-74 -103L-34 -98L-18 -117L5 -102Q99 -107 102 -4L74 -43L60 -31L39 -58L10 -38L-6 -57L-65 -37L-68 -54Z"/></g>:<g transform={`scale(${R/100})`} fill={G2}><path d="M-32 47Q-18 33 0 40Q20 33 32 47Q14 51 0 46Q-19 51 -32 47"/><path d="M-101 2L-89 -32L-83 4ZM101 2L89 -32L83 4Z"/></g>}
    </g>
  );
};

/** One stick arm (B131 c): straight from the shoulder toward `t`, its length kept between 0.5u and 1.1u, the sleeve colour; `hand` adds the round hand. */
export const Lengan: React.FC<{ sh: P; t: P; u: number; c: [string, string]; hand?: boolean }> = ({ sh, t, u, c, hand = true }) => {
  const dx = t.x - sh.x, dy = t.y - sh.y, d = Math.hypot(dx, dy) || 1, len = Math.min(1.1 * u, Math.max(0.5 * u, d));
  const h = { x: sh.x + (dx / d) * len, y: sh.y + (dy / d) * len };
  return (
    <g strokeLinecap="round">
      <line x1={sh.x} y1={sh.y} x2={h.x} y2={h.y} stroke={c[0]} strokeWidth={0.3 * u} />
      <line x1={sh.x + 0.06 * u} y1={sh.y + 0.04 * u} x2={h.x + 0.06 * u} y2={h.y + 0.04 * u} stroke={c[1]} strokeWidth={0.1 * u} opacity={0.6} />
      {hand && <Tangan at={h} u={u} />}
    </g>
  );
};
/** A round hand on its own (drawn after a held thing, B152 e). */
export const Tangan: React.FC<{ at: P; u: number }> = ({ at: h, u }) => <g><circle cx={h.x} cy={h.y} r={0.17 * u} fill={SKIN_A} /><circle cx={h.x + 0.05 * u} cy={h.y + 0.05 * u} r={0.1 * u} fill={SKIN_B} opacity={0.45} /></g>;

export function Actor({bram=false,x,y,h,arms,f}:{bram?:boolean;x:number;y:number;h:number;arms:number[];f:Wajah}){
 const u=h/1.76,c:[string,string]=bram?[ISO.water[1],ISO.water[2]]:[ISO.brass[0],ISO.brass[1]];
 return <g transform={`translate(${x} ${y})`}>
  <rect x={-.59*u} y={u*.78} width={1.18*u} height={1.24*u} rx={u*.3} fill={c[0]}/>
  <rect x={u*.28} y={u*.99} width={u*.3} height={u} rx={u*.13} fill={c[1]}/>
  {bram?<g>{[1.15,1.42,1.69].map(n=><circle key={n} cy={n*u} r={u*.046} fill={WHITE}/>)}</g>:
    <rect x={-.57*u} y={u*1.28} width={u*1.14} height={u*.17} fill={WHITE}/>}
  <Kepala H={h} rambut={bram?"bram":"nino"} f={f}/>
  {arms.map((a,i)=>{
    if (!Number.isFinite(a)) return null; const sh={x:(i?1:-1)*u*.5,y:u*1.12};
    return <Lengan key={i} sh={sh} t={{x:sh.x+u*Math.cos(a),y:sh.y+u*Math.sin(a)}} u={u} c={c}/>
  })}
 </g>
}
