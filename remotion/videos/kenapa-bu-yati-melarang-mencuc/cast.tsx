import React from "react";
import { BLACK, BLUSH, G1, G2, ISO, SKIN_A, SKIN_B, WHITE } from "../../src/design/index.ts";


type P = { x: number; y: number };
export type Rambut = "hijab" | "belah";
export type Wajah = { mulut?: "senyum" | "datar" | "o" | "nyengir" | "tawa"; mata?: "buka" | "sipit" | "pejam" | "cerah" | "curiga"; alis?: number; lirik?: number; liriky?: number; tilt?: number };

/** A blink on the loop phase, its own phase per person; never on a face's action word (B152 d: checked on the stills). */
export const blinkAt = (amb: number, seed: number) => (amb * 11 + seed) % 1 < 0.035;

/** A head straight on, its centre at (0, 0), H px tall: the face with its shade, dot eyes (open, squinting, shut, wide and bright, or narrowed in
 *  suspicion), brows, a small nose, the mouth, blush, and the hair of the role. `bulu`: lashes (the woman, face row A). */
export const Kepala: React.FC<{ H: number; f?: Wajah; rambut: Rambut; blink?: boolean; bulu?: boolean;  }> = ({ H, f = {}, rambut, blink, bulu }) => {
  const R = H / 2, rx = R * 1.06, er = R * 0.13, lx = (f.lirik ?? 0) * R * 0.1, ly = (f.liriky ?? 0) * R * 0.08, alis = f.alis ?? 0;
  const mata = blink && f.mata !== "pejam" ? "pejam" : f.mata ?? "buka";
  const hijab = rambut === "hijab";
  return (
    <g transform={`rotate(${f.tilt ?? 0})`}>
      {hijab && <g>
        <path d={`M ${-rx * 1.24} ${R * 0.1} Q ${-rx * 1.3} ${-R * 1.28} 0 ${-R * 1.24} Q ${rx * 1.3} ${-R * 1.28} ${rx * 1.24} ${R * 0.1} Q ${rx * 1.5} ${R * 1.1} ${rx * 1.1} ${R * 1.5} L ${-rx * 1.1} ${R * 1.5} Q ${-rx * 1.5} ${R * 1.1} ${-rx * 1.24} ${R * 0.1} Z`} fill={ISO.leaf[1]} />
        <path d={`M ${rx * 0.3} ${-R * 1.2} Q ${rx * 1.3} ${-R * 1.1} ${rx * 1.24} ${R * 0.1} Q ${rx * 1.5} ${R * 1.1} ${rx * 1.1} ${R * 1.5} L ${rx * 0.5} ${R * 1.5} Z`} fill={ISO.leaf[2]} opacity={0.45} />
      </g>}
      {!hijab && [-1, 1].map((sd) => <ellipse key={sd} cx={sd * rx * 0.96} cy={R * 0.14} rx={R * 0.16} ry={R * 0.21} fill={SKIN_B} />)}
      <ellipse rx={rx} ry={R} fill={SKIN_B} />
      <ellipse cx={-R * 0.06} cy={-R * 0.03} rx={rx * 0.9} ry={R * 0.93} fill={SKIN_A} />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * R * 0.37} ${R * 0.12})`}>
          {mata === "buka" && <><ellipse cx={lx} cy={ly} rx={er * 0.82} ry={er} fill={BLACK} /><circle cx={lx - er * 0.28} cy={ly - er * 0.36} r={er * 0.3} fill={WHITE} /></>}
          {mata === "cerah" && <><ellipse cx={lx} cy={ly} rx={er * 1.02} ry={er * 1.22} fill={BLACK} /><circle cx={lx - er * 0.32} cy={ly - er * 0.42} r={er * 0.4} fill={WHITE} /><circle cx={lx + er * 0.35} cy={ly + er * 0.4} r={er * 0.16} fill={WHITE} /></>}
          {mata === "sipit" && <path d={`M ${-er} ${er * 0.2} Q 0 ${-er * 0.7} ${er} ${er * 0.2}`} fill="none" stroke={BLACK} strokeWidth={er * 0.42} strokeLinecap="round" />}
          {mata === "curiga" && <><ellipse cx={lx} cy={ly + er * 0.1} rx={er * 0.8} ry={er * 0.62} fill={BLACK} /><path d={`M ${-er * 1.3} ${-er * 0.9} L ${er * 1.3} ${-er * 0.9} L ${er * 1.3} ${-er * 0.05} L ${-er * 1.3} ${-er * 0.05} Z`} fill={SKIN_A} /><line x1={-er * 1.05} y1={-er * 0.05} x2={er * 1.05} y2={-er * 0.05} stroke={G1} strokeWidth={er * 0.3} strokeLinecap="round" /></>}
          {mata === "pejam" && <path d={`M ${-er} ${er * 0.1} Q 0 ${er * 0.75} ${er} ${er * 0.1}`} fill="none" stroke={BLACK} strokeWidth={er * 0.42} strokeLinecap="round" />}
          {bulu && mata !== "pejam" && [0, 1].map((q) => <line key={q} x1={sd * er * (0.55 + q * 0.35)} y1={-er * (0.75 - q * 0.15)} x2={sd * er * (0.85 + q * 0.45)} y2={-er * (1.15 - q * 0.2)} stroke={BLACK} strokeWidth={er * 0.22} strokeLinecap="round" />)}
          <path d={`M ${-R * 0.16} ${-R * 0.25 - alis * R * 0.07} Q 0 ${-R * 0.32 - alis * R * 0.09} ${R * 0.16} ${-R * 0.25 - alis * R * 0.05}`} fill="none" stroke={hijab ? G2 : G1} strokeWidth={R * (hijab ? 0.05 : 0.07)} strokeLinecap="round" transform={`rotate(${sd * alis * -9} 0 ${-R * 0.25})`} />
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
      {!hijab && <g>
        <path d={`M ${-R} ${-R*.57} Q 0 ${-R*1.83} ${R} ${-R*.53} L ${R} ${-R*.38} H ${-R}Z`} fill={ISO.brass[0]}/>
      </g>}
      {rambut === "belah" && <path d={`M ${-rx * 0.98} ${R * 0.02} Q ${-rx * 1.08} ${-R * 1.06} ${-rx * 0.1} ${-R * 1.08} Q ${rx * 1.1} ${-R * 1.04} ${rx * 0.98} ${R * 0.0} Q ${rx * 0.86} ${-R * 0.5} ${rx * 0.2} ${-R * 0.56} Q ${-rx * 0.3} ${-R * 0.62} ${-rx * 0.35} ${-R * 0.78} Q ${-rx * 0.6} ${-R * 0.48} ${-rx * 0.98} ${R * 0.02} Z`} fill={G1} />}
      {hijab && <path d={`M ${-rx * 1.0} ${-R * 0.05} Q ${-rx * 1.05} ${-R * 1.06} 0 ${-R * 1.08} Q ${rx * 1.05} ${-R * 1.06} ${rx * 1.0} ${-R * 0.05} Q ${rx * 0.86} ${-R * 0.62} 0 ${-R * 0.66} Q ${-rx * 0.86} ${-R * 0.62} ${-rx * 1.0} ${-R * 0.05} Z`} fill={ISO.leaf[1]} />}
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
// B43, B152. All distances are relative to head height. The hands on the
// plate are painted at the end of the plate layer, after these sleeves.
type Actor = {
 x:number; floor:number; H:number; amb:number; ibu?:boolean; f:Wajah;
 arms:[number,number]; step?:number; wet?:number; carryTo?:P;
};
export function Person({x,floor,H,amb,ibu=false,f,arms,step=0,wet=0,carryTo}:Actor){
 const u=H/1.76, legs=.64*u, top=-legs-u, swing=Math.sin(step);
 const c:[string,string]=ibu?[ISO.soil[1],ISO.soil[2]]:[ISO.water[0],ISO.water[1]];
 const bob=4*Math.sin(amb*2*Math.PI*13+(ibu?0:1))-Math.abs(swing)*8;
 const front=top+.22*u;
 return <g transform={`translate(${x} ${floor})`}>
  {[-1,1].map(k=><g key={k} transform={`translate(${k*u*.26} ${-legs}) rotate(${swing*k*24})`}>
    <rect x={-u*.15} width={u*.3} height={legs-.05*u} fill={G2}/>
    <rect x={-u*.215} y={legs-.18*u} width={u*.43} height={u*.18} rx={u*.07} fill={G1}/>
  </g>)}
  <g transform={`translate(0 ${bob})`}>
   <rect x={-.58*u} y={top} width={1.16*u} height={1.1*u} rx={.28*u} fill={c[0]}/>
   <rect x={.22*u} y={top+.1*u} width={.36*u} height={u} rx={.16*u} fill={c[1]} opacity={.56}/>
   {ibu?<path d={`M ${-.55*u} ${top+.5*u} h${1.1*u} l${.17*u} ${.95*u} h${-1.44*u}Z`} fill={c[0]}/>:
    <g transform={`translate(0 ${front})`}>
     <rect x={-.41*u} width={.82*u} height={.96*u} rx={.08*u} fill={ISO.brass[0]}/>
     <rect x={-.28*u} y={.55*u} width={.56*u} height={.29*u} rx={.06*u} fill={ISO.brass[1]}/>
     {[-1,1].map(k=><rect key={k} x={(k*.32-.065)*u} y={-.18*u} width={.13*u} height={.33*u} fill={ISO.brass[0]}/>)}
     {[[-.24,.25,.1],[.07,.39,.13],[-.18,.53,.055],[.19,.16,.049],[.29,.57,.061]].map(([cx,cy,r],i)=>
      <ellipse key={i} cx={cx*u} cy={cy*u} rx={r*u*wet} ry={r*u*1.17*wet} fill={ISO.brass[2]} opacity={.83}/>)}
    </g>}
   <g transform={`translate(0 ${top-.78*u})`}>
    <Kepala H={H} rambut={ibu?"hijab":"belah"} f={f} bulu={ibu} blink={blinkAt(amb,ibu?.48:.26)&&f.mulut!=="o"}/>
    {ibu?<circle cx={.46*u} cy={1.11*u} r={.065*u} fill={ISO.brass[0]}/>:
     <g><path d={`M${-.83*u} ${-.51*u}q${.64*u} ${-.37*u} ${1.67*u} 0l0 ${-.23*u}q${-.8*u} ${-.44*u} ${-1.67*u} 0Z`} fill={WHITE}/>
     <rect x={-.82*u} y={-.63*u} width={1.64*u} height={.054*u} fill={ISO.water[1]}/></g>}
   </g>
   {arms.map((a,i)=>{
     const sh={x:(i?1:-1)*.52*u,y:top+.32*u},rad=a*Math.PI/180;
     const end=carryTo?{x:carryTo.x-x+(i?125:-125),y:carryTo.y-floor-bob+(i?-9:9)}:{x:sh.x+.85*u*Math.cos(rad),y:sh.y+.85*u*Math.sin(rad)};
     return <Lengan key={i} sh={sh} t={end} u={u} c={c} hand={!carryTo}/>;
   })}
  </g>
 </g>
}
