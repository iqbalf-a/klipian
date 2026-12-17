/* The people and things of "Nonton TV terlalu dekat?", drawn new for this video (B43, B70) in the chibi build of B131.
   - the boy, about seven: a black bowl cut with a straight fringe, a mustard and green striped shirt, navy shorts; he sits cross-legged;
   - the technician of the 1960s shop, a young man: a flat grey cap, a grey work coat with a red patch, brown trousers, a screwdriver;
   - the eye doctor, a young man: a side parting, a white coat over a light blue shirt, a name tag, a penlight.
   Eyes are solid black ovals with one white glint (no white around them), thin arched brows, a dot nose, round pink cheeks, half-round ears: a
   face row of its own. Hands are round mittens. The wooden 1960s colour set, a flat set, the radiation meter, the model eye, the boy's thick
   glasses, the trial frame and the letter chart. Tokens only. Identifiers are Indonesian (the checker's prop list reads English words). */
import React from "react";
import { BLACK, BLUSH, G1, G2, G3, G4, ISO, NAVY, RED, SKIN_A, SKIN_B, SKIN_TONES, WHITE, YELLOW, mixTone } from "../../src/design/index.ts";
import { TAU, bold, lerp } from "./bits.tsx";

type P = { x: number; y: number };
export type Wajah = { mulut?: "senyum" | "o" | "ragu" | "lebar" | "datar" | "kecut"; mata?: "buka" | "sipit" | "pejam" | "layu"; lirik?: number; liriky?: number; alis?: number };
const KULIT = { bocah: [SKIN_A, SKIN_B], teknisi: [SKIN_TONES[0][0], SKIN_TONES[0][1]], dokter: [SKIN_TONES[1][0], SKIN_TONES[1][1]] } as const;
type Siapa = keyof typeof KULIT;
const BAJU = { mustard: ISO.brass[0], hijau: ISO.leaf[1], abu: ISO.stone[1], abuGelap: ISO.stone[2], coklat: ISO.soil[2], biruMuda: ISO.water[0] };

/** A head of height H centred at (0, 0) for `siapa`; `kacamata` puts the boy's thick glasses on (his eyes look small behind them). */
export const Kepala: React.FC<{ H: number; siapa: Siapa; f?: Wajah; blink?: boolean; kacamata?: number }> = ({ H, siapa, f = {}, blink, kacamata = 0 }) => {
  const R = H / 2, [skin, shade] = KULIT[siapa];
  const mata = blink && f.mata !== "pejam" ? "pejam" : f.mata ?? "buka", lx = (f.lirik ?? 0) * R * 0.08, ly = (f.liriky ?? 0) * R * 0.06, al = f.alis ?? 0;
  const ey = R * 0.08, ex = R * 0.34, er = R * 0.13 * (1 - 0.35 * kacamata);
  return (
    <g>
      {[-1, 1].map((sd) => <circle key={sd} cx={sd * R * 0.95} cy={ey + R * 0.06} r={R * 0.17} fill={shade} />)}
      <ellipse rx={R * 0.98} ry={R} fill={skin} />
      <path d={`M ${R * 0.55} ${-R * 0.78} A ${R * 0.98} ${R} 0 0 1 ${R * 0.62} ${R * 0.77} Q ${R * 0.8} 0 ${R * 0.55} ${-R * 0.78} Z`} fill={shade} opacity={0.35} />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * ex} ${ey})`}>
          {mata === "buka" && <><ellipse cx={lx} cy={ly} rx={er * 0.75} ry={er} fill={G1} /><circle cx={lx - er * 0.25} cy={ly - er * 0.4} r={er * 0.28} fill={WHITE} /></>}
          {mata === "sipit" && <path d={`M ${-er} 0 Q 0 ${-er * 0.7} ${er} 0`} fill="none" stroke={G1} strokeWidth={er * 0.5} strokeLinecap="round" />}
          {mata === "layu" && <><ellipse cx={lx} cy={ly + er * 0.3} rx={er * 0.75} ry={er * 0.6} fill={G1} /><path d={`M ${-er * 1.1} ${-er * 0.1} L ${er * 1.1} ${-er * 0.1}`} stroke={skin} strokeWidth={er * 0.9} /><path d={`M ${-er * 1.0} ${er * 0.35} L ${er * 1.0} ${er * 0.35}`} stroke={G1} strokeWidth={er * 0.22} strokeLinecap="round" /></>}
          {mata === "pejam" && <path d={`M ${-er} 0 Q 0 ${er * 0.7} ${er} 0`} fill="none" stroke={G1} strokeWidth={er * 0.4} strokeLinecap="round" />}
          <path d={`M ${-R * 0.14} ${-R * 0.26 - al * R * 0.06} Q 0 ${-R * 0.36 - al * R * 0.06 - (f.mulut === "ragu" && sd < 0 ? R * 0.06 : 0)} ${R * 0.14} ${-R * 0.26 - al * R * 0.06}`} fill="none" stroke={G1} strokeWidth={R * 0.05} strokeLinecap="round" />
        </g>
      ))}
      <circle cx={0} cy={ey + R * 0.2} r={R * 0.06} fill={shade} />
      {[-1, 1].map((sd) => <circle key={sd} cx={sd * R * 0.55} cy={ey + R * 0.32} r={R * 0.11} fill={BLUSH} opacity={0.55} />)}
      <g transform={`translate(0 ${ey + R * 0.47})`}>
        {(f.mulut ?? "senyum") === "senyum" && <path d={`M ${-R * 0.18} 0 Q 0 ${R * 0.16} ${R * 0.18} 0`} fill="none" stroke={G1} strokeWidth={R * 0.06} strokeLinecap="round" />}
        {f.mulut === "lebar" && <path d={`M ${-R * 0.22} ${-R * 0.02} Q 0 ${R * 0.26} ${R * 0.22} ${-R * 0.02} Z`} fill={ISO.organ[2]} />}
        {f.mulut === "o" && <ellipse rx={R * 0.08} ry={R * 0.1} fill={ISO.organ[2]} />}
        {f.mulut === "datar" && <path d={`M ${-R * 0.12} 0 L ${R * 0.12} 0`} stroke={G1} strokeWidth={R * 0.06} strokeLinecap="round" />}
        {f.mulut === "ragu" && <path d={`M ${-R * 0.14} ${R * 0.03} Q 0 ${-R * 0.05} ${R * 0.16} ${-R * 0.02}`} fill="none" stroke={G1} strokeWidth={R * 0.06} strokeLinecap="round" />}
        {f.mulut === "kecut" && <path d={`M ${-R * 0.16} ${R * 0.06} Q 0 ${-R * 0.1} ${R * 0.16} ${R * 0.06}`} fill="none" stroke={G1} strokeWidth={R * 0.06} strokeLinecap="round" />}
      </g>
      {siapa === "bocah" && <path d={`M ${-R * 1.02} ${R * 0.05} Q ${-R * 1.08} ${-R * 1.12} 0 ${-R * 1.1} Q ${R * 1.08} ${-R * 1.12} ${R * 1.02} ${R * 0.05} L ${R * 0.9} ${-R * 0.38} L ${-R * 0.9} ${-R * 0.38} Z`} fill={G1} />}
      {siapa === "bocah" && <rect x={-R * 0.6} y={-R * 0.92} width={R * 0.5} height={R * 0.08} rx={R * 0.04} fill={G2} opacity={0.8} />}
      {siapa === "teknisi" && <g><path d={`M ${-R * 1.02} ${-R * 0.25} Q ${-R} ${-R * 1.05} 0 ${-R * 1.05} Q ${R} ${-R * 1.05} ${R * 1.02} ${-R * 0.25} Z`} fill={ISO.stone[1]} /><path d={`M ${-R * 1.05} ${-R * 0.3} Q 0 ${-R * 0.42} ${R * 1.35} ${-R * 0.18} L ${R * 1.3} ${-R * 0.08} Q 0 ${-R * 0.28} ${-R * 1.05} ${-R * 0.18} Z`} fill={ISO.stone[2]} /></g>}
      {siapa === "dokter" && <path d={`M ${-R * 1.0} ${-R * 0.05} Q ${-R * 1.05} ${-R * 1.08} ${R * 0.1} ${-R * 1.08} Q ${R * 1.05} ${-R * 1.05} ${R * 1.0} ${-R * 0.05} Q ${R * 0.85} ${-R * 0.62} ${-R * 0.25} ${-R * 0.72} Q ${-R * 0.75} ${-R * 0.5} ${-R * 1.0} ${-R * 0.05} Z`} fill={mixTone(G1, ISO.soil[2], 0.3)} />}
      {kacamata > 0 && <Kacamata R={R} ey={ey} ex={ex} o={kacamata} />}
    </g>
  );
};

/** The boy's thick glasses in head coordinates: round black frames, the lenses a pale blue with a white glint; o fades them in. */
export const Kacamata: React.FC<{ R: number; ey: number; ex: number; o: number }> = ({ R, ey, ex, o }) => (
  <g opacity={Math.min(1, o * 1.5)}>
    {[-1, 1].map((sd) => <g key={sd}><circle cx={sd * ex} cy={ey} r={R * 0.27} fill={ISO.water[0]} opacity={0.3} /><circle cx={sd * ex} cy={ey} r={R * 0.27} fill="none" stroke={G1} strokeWidth={R * 0.08} /><path d={`M ${sd * ex - R * 0.14} ${ey - R * 0.1} l ${R * 0.08} ${-R * 0.06}`} stroke={WHITE} strokeWidth={R * 0.04} strokeLinecap="round" /></g>)}
    <path d={`M ${-ex + R * 0.27} ${ey - R * 0.02} Q 0 ${ey - R * 0.1} ${ex - R * 0.27} ${ey - R * 0.02}`} fill="none" stroke={G1} strokeWidth={R * 0.06} />
    {[-1, 1].map((sd) => <line key={sd} x1={sd * (ex + R * 0.27)} y1={ey - R * 0.04} x2={sd * R * 0.96} y2={ey - R * 0.08} stroke={G1} strokeWidth={R * 0.06} />)}
  </g>
);

/** A round mitten hand at `at`, size u. */
export const Tangan: React.FC<{ at: P; u: number; siapa: Siapa }> = ({ at, u, siapa }) => (
  <g><circle cx={at.x} cy={at.y} r={u * 0.13} fill={KULIT[siapa][0]} /><circle cx={at.x + u * 0.04} cy={at.y + u * 0.03} r={u * 0.07} fill={KULIT[siapa][1]} opacity={0.35} /></g>
);
const lengan = (a: P, b: P, u: number, kain: string, siapa: Siapa) => (
  <g><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={kain} strokeWidth={u * 0.2} strokeLinecap="round" /><Tangan at={b} u={u} siapa={siapa} /></g>
);

/** The boy sitting cross-legged on the floor, seat at (x, y), head height H. `condong` leans his upper body (dx, dy); `tangan` puts his hands on
 *  his knees, rubbing his eyes, or up on a screen in front of him. */
export const Bocah: React.FC<{ x: number; y: number; H: number; f?: Wajah; amb: number; blink?: boolean; condong?: P; tangan?: "pangku" | "kucek" | "tempel"; kacamata?: number; kucek?: number }> = ({ x, y, H, f, amb, blink, condong = { x: 0, y: 0 }, tangan = "pangku", kacamata = 0, kucek = 0 }) => {
  const u = H, br = Math.sin(amb * TAU * 11) * 0.012 * u, bx = x + condong.x, by = y + condong.y;
  const bahu = (sd: number) => ({ x: bx + sd * 0.42 * u, y: by - 0.85 * u + br });
  const hand = (sd: number) => tangan === "kucek" ? { x: bx + sd * (0.2 + 0.05 * Math.sin(kucek * 30)) * u, y: by - 1.3 * u + 0.02 * u } : tangan === "tempel" ? { x: bx + sd * 0.35 * u, y: by - 1.6 * u } : { x: x + sd * 0.55 * u, y: y - 0.12 * u };
  return (
    <g>
      <ellipse cx={x} cy={y + 0.08 * u} rx={0.95 * u} ry={0.1 * u} fill={BLACK} opacity={0.1} />
      {[-1, 1].map((sd) => <g key={sd}><ellipse cx={x + sd * 0.38 * u} cy={y - 0.02 * u} rx={0.5 * u} ry={0.15 * u} fill={NAVY} transform={`rotate(${sd * -8} ${x} ${y})`} /><circle cx={x - sd * 0.18 * u} cy={y + 0.04 * u} r={0.12 * u} fill={SKIN_A} /></g>)}
      <g>
        <rect x={bx - 0.48 * u} y={by - 0.95 * u + br} width={0.96 * u} height={0.95 * u} rx={0.3 * u} fill={BAJU.mustard} />
        {[0.25, 0.5, 0.75].map((q) => <rect key={q} x={bx - 0.48 * u} y={by - 0.95 * u + br + q * 0.85 * u} width={0.96 * u} height={0.09 * u} fill={BAJU.hijau} />)}
      </g>
      {[-1, 1].map((sd) => <g key={sd}>{lengan(bahu(sd), hand(sd), u, BAJU.mustard, "bocah")}</g>)}
      <g transform={`translate(${bx + condong.x * 0.3} ${by - 1.38 * u + br + condong.y * 0.2})`}><Kepala H={u} siapa="bocah" f={f} blink={blink} kacamata={kacamata} /></g>
      {tangan === "kucek" && [-1, 1].map((sd) => <Tangan key={sd} at={hand(sd)} u={u} siapa="bocah" />)}
    </g>
  );
};

/** A grown-up standing, feet at (x, y), head height H: the technician or the doctor in their own clothes; `kiri` and `kanan` are where the
 *  hands are (absolute), so the caller poses them. The doctor has a penlight in his right hand, the technician a screwdriver. */
export const Dewasa: React.FC<{ x: number; y: number; H: number; siapa: "teknisi" | "dokter"; f?: Wajah; amb: number; blink?: boolean; kiri?: P; kanan?: P; alat?: boolean }> = ({ x, y, H, siapa, f, amb, blink, kiri, kanan, alat }) => {
  const u = H, br = Math.sin(amb * TAU * 9 + (siapa === "dokter" ? 1 : 0)) * 0.01 * u;
  const pinggul = y - 1.35 * u, bahuY = pinggul - 1.25 * u + br;
  const kain = siapa === "dokter" ? WHITE : BAJU.abu, celana = siapa === "dokter" ? NAVY : BAJU.coklat;
  const L = kiri ?? { x: x - 0.6 * u, y: pinggul + 0.05 * u }, Rr = kanan ?? { x: x + 0.6 * u, y: pinggul + 0.05 * u };
  return (
    <g>
      <ellipse cx={x} cy={y + 6} rx={0.75 * u} ry={0.09 * u} fill={BLACK} opacity={0.12} />
      {[-1, 1].map((sd) => <g key={sd}><rect x={x + sd * 0.22 * u - 0.15 * u} y={pinggul - 0.05 * u} width={0.3 * u} height={1.35 * u} rx={0.12 * u} fill={celana} /><ellipse cx={x + sd * 0.26 * u} cy={y - 0.02 * u} rx={0.22 * u} ry={0.09 * u} fill={G1} /></g>)}
      {siapa === "dokter" && <rect x={x - 0.36 * u} y={bahuY + 0.05 * u} width={0.72 * u} height={1.2 * u} rx={0.2 * u} fill={BAJU.biruMuda} />}
      <path d={`M ${x - 0.55 * u} ${bahuY + 0.15 * u} Q ${x - 0.55 * u} ${bahuY} ${x - 0.3 * u} ${bahuY} L ${x + 0.3 * u} ${bahuY} Q ${x + 0.55 * u} ${bahuY} ${x + 0.55 * u} ${bahuY + 0.15 * u} L ${x + 0.6 * u} ${pinggul + (siapa === "dokter" ? 0.45 : 0.15) * u} L ${x - 0.6 * u} ${pinggul + (siapa === "dokter" ? 0.45 : 0.15) * u} Z`}
        fill={kain} fillRule="evenodd" />
      {siapa === "dokter" && <><path d={`M ${x - 0.22 * u} ${bahuY} L ${x} ${bahuY + 0.55 * u} L ${x + 0.22 * u} ${bahuY}`} fill={BAJU.biruMuda} /><line x1={x} y1={bahuY + 0.55 * u} x2={x} y2={pinggul + 0.45 * u} stroke={G4} strokeWidth={6} /><rect x={x + 0.18 * u} y={bahuY + 0.35 * u} width={0.26 * u} height={0.16 * u} rx={4} fill={ISO.water[1]} /></>}
      {siapa === "teknisi" && <><rect x={x - 0.4 * u} y={bahuY + 0.3 * u} width={0.24 * u} height={0.16 * u} rx={4} fill={RED} />{[0.5, 0.8].map((q) => <circle key={q} cx={x} cy={bahuY + q * u} r={0.04 * u} fill={ISO.stone[2]} />)}</>}
      {lengan({ x: x - 0.45 * u, y: bahuY + 0.12 * u }, L, u, kain, siapa)}
      {lengan({ x: x + 0.45 * u, y: bahuY + 0.12 * u }, Rr, u, kain, siapa)}
      {alat && siapa === "dokter" && <g transform={`translate(${Rr.x} ${Rr.y}) rotate(-30)`}><rect x={-0.04 * u} y={-0.38 * u} width={0.08 * u} height={0.34 * u} rx={0.03 * u} fill={G2} /><circle cx={0} cy={-0.4 * u} r={0.05 * u} fill={YELLOW} /></g>}
      {alat && siapa === "teknisi" && <g transform={`translate(${Rr.x} ${Rr.y}) rotate(70)`}><rect x={-0.05 * u} y={-0.05 * u} width={0.1 * u} height={0.22 * u} rx={0.03 * u} fill={RED} /><rect x={-0.015 * u} y={-0.42 * u} width={0.03 * u} height={0.38 * u} fill={ISO.metal[1]} /></g>}
      <g transform={`translate(${x} ${bahuY - 0.5 * u})`}><Kepala H={u} siapa={siapa} f={f} blink={blink} /></g>
    </g>
  );
};

/** The 1960s wooden colour set, centred at x, its cabinet from `atas` to `bawah`, standing on four splayed legs: a rounded screen with colour
 *  bars, two round knobs and a speaker grille on the right; `nyala` 0..1 lights the bars. */
export const TvJadul: React.FC<{ x: number; atas: number; bawah: number; nyala: number; amb: number }> = ({ x, atas, bawah, nyala, amb }) => {
  const w = (bawah - atas) * 1.3, h = bawah - atas, L = x - w / 2;
  const bars = [WHITE, YELLOW, ISO.water[0], ISO.leaf[1], ISO.organ[0], ISO.organ[2], ISO.water[2]];
  return (
    <g>
      {[-1, 1].map((sd) => [0, 1].map((b) => <line key={`${sd}${b}`} x1={x + sd * (w * 0.32 - b * 40)} y1={bawah - 10} x2={x + sd * (w * 0.4 - b * 40)} y2={bawah + 110} stroke={ISO.soil[2]} strokeWidth={18} strokeLinecap="round" />))}
      <rect x={L} y={atas} width={w} height={h} rx={26} fill={mixTone(ISO.soil[2], ISO.brass[2], 0.5)} />
      <rect x={L + 14} y={atas + 14} width={w - 28} height={h - 28} rx={18} fill={mixTone(ISO.soil[1], ISO.brass[1], 0.5)} />
      <rect x={L + 34} y={atas + 34} width={w * 0.66} height={h - 68} rx={40} fill={G1} />
      <clipPath id="layar-jadul"><rect x={L + 50} y={atas + 50} width={w * 0.66 - 32} height={h - 100} rx={34} /></clipPath>
      <g clipPath="url(#layar-jadul)" opacity={0.2 + 0.8 * nyala}>
        {bars.map((c, i) => <rect key={i} x={L + 50 + i * ((w * 0.66 - 32) / bars.length)} y={atas + 50} width={(w * 0.66 - 32) / bars.length + 1} height={h - 100} fill={c} />)}
        <rect x={L + 50} y={atas + 50 + ((amb * 23) % 1) * (h - 100)} width={w} height={14} fill={WHITE} opacity={0.25} />
      </g>
      {[0, 1].map((i) => <g key={i}><circle cx={L + w * 0.86} cy={atas + 80 + i * 90} r={30} fill={ISO.soil[2]} /><rect x={L + w * 0.86 - 4} y={atas + 56 + i * 90} width={8} height={24} rx={3} fill={G4} transform={`rotate(${i ? 40 : -30} ${L + w * 0.86} ${atas + 80 + i * 90})`} /></g>)}
      {Array.from({ length: 5 }, (_, i) => <rect key={i} x={L + w * 0.78} y={atas + 230 + i * 18} width={w * 0.16} height={8} rx={4} fill={ISO.soil[2]} />)}
    </g>
  );
};

/** The picture on the modern sets: a little rocket looping among stars over a blue sky; `buram` 0..1 blurs it (copies offset, the way a far
 *  screen looks to a short-sighted eye). Drawn in a box (x, y, w, h). */
export const Gambar: React.FC<{ x: number; y: number; w: number; h: number; amb: number; buram?: number; id: string }> = ({ x, y, w, h, amb, buram = 0, id }) => {
  const q = amb * 19 % 1, rx = x + w * (0.5 + 0.3 * Math.sin(q * TAU)), ry = y + h * (0.5 + 0.22 * Math.sin(q * TAU * 2)), off = buram * w * 0.035;
  const isi = (dx: number, dy: number, o: number, key: string) => (
    <g key={key} transform={`translate(${dx} ${dy})`} opacity={o}>
      {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={x + w * ((i * 0.37 + 0.1) % 1)} cy={y + h * ((i * 0.53 + 0.15) % 0.8)} r={w * 0.012} fill={YELLOW} />)}
      <g transform={`translate(${rx} ${ry}) scale(${Math.cos(q * TAU) > 0 ? 1 : -1} 1)`}>
        <path d={`M ${w * 0.09} 0 Q ${w * 0.03} ${-h * 0.09} ${-w * 0.06} ${-h * 0.06} L ${-w * 0.06} ${h * 0.06} Q ${w * 0.03} ${h * 0.09} ${w * 0.09} 0 Z`} fill={WHITE} />
        <circle cx={w * 0.01} cy={0} r={w * 0.02} fill={ISO.water[2]} />
        <path d={`M ${-w * 0.06} ${-h * 0.04} L ${-w * 0.11} 0 L ${-w * 0.06} ${h * 0.04} Z`} fill={ISO.organ[1]} />
      </g>
    </g>
  );
  return (
    <g>
      <clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={h} fill={ISO.water[1]} />
        {buram > 0.02 ? [[-off, 0], [off, 0], [0, -off], [0, off], [0, 0]].map(([dx, dy], i) => isi(dx, dy, i === 4 ? 1 - 0.6 * buram : 0.35, `b${i}`)) : isi(0, 0, 1, "a")}
      </g>
    </g>
  );
};

/** A flat modern set with a thin black bezel, the picture in it, on a short stand. */
export const TvDatar: React.FC<{ x: number; y: number; w: number; h: number; amb: number; buram?: number; id: string; kaki?: boolean }> = ({ x, y, w, h, amb, buram, id, kaki = true }) => (
  <g>
    {kaki && <><rect x={x + w / 2 - 14} y={y + h} width={28} height={30} fill={G2} /><rect x={x + w / 2 - 90} y={y + h + 26} width={180} height={12} rx={6} fill={G1} /></>}
    <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx={10} fill={G1} />
    <Gambar x={x} y={y} w={w} h={h} amb={amb} buram={buram} id={id} />
    <path d={`M ${x + w * 0.62} ${y} L ${x + w * 0.8} ${y} L ${x + w * 0.5} ${y + h} L ${x + w * 0.32} ${y + h} Z`} fill={WHITE} opacity={0.08} />
  </g>
);

/** The radiation meter: a round dial with a green, yellow and red arc and a needle (`nilai` 0..1, 0 = far left in the green), on a short post. */
export const Pengukur: React.FC<{ x: number; y: number; r: number; nilai: number; tiang?: number }> = ({ x, y, r, nilai, tiang = 0 }) => {
  const arc = (a0: number, a1: number, col: string) => { const p = (a: number) => `${x + Math.cos(a) * r * 0.74} ${y + Math.sin(a) * r * 0.74}`; return <path d={`M ${p(a0)} A ${r * 0.74} ${r * 0.74} 0 0 1 ${p(a1)}`} fill="none" stroke={col} strokeWidth={r * 0.16} />; };
  const a = Math.PI * (1.1 + 0.8 * nilai);
  return (
    <g>
      {tiang > 0 && <><rect x={x - 10} y={y + r} width={20} height={tiang} fill={G2} /><rect x={x - 60} y={y + r + tiang - 12} width={120} height={16} rx={8} fill={G1} /></>}
      <rect x={x - r * 1.15} y={y - r * 1.1} width={r * 2.3} height={r * 1.75} rx={r * 0.25} fill={G2} />
      <circle cx={x} cy={y} r={r} fill={WHITE} />
      {arc(Math.PI * 1.1, Math.PI * 1.45, ISO.leaf[1])}{arc(Math.PI * 1.45, Math.PI * 1.65, YELLOW)}{arc(Math.PI * 1.65, Math.PI * 1.9, RED)}
      <line x1={x} y1={y} x2={x + Math.cos(a) * r * 0.85} y2={y + Math.sin(a) * r * 0.85} stroke={G1} strokeWidth={r * 0.07} strokeLinecap="round" />
      <circle cx={x} cy={y} r={r * 0.1} fill={G1} />
    </g>
  );
};

/** The big model eye on a pedestal, the ball centred at (x, y), radius r: white, a blue iris and black pupil looking right, and a wedge cut out
 *  of its top showing the lens inside (`lensa` 0..1 thickens the lens, focusing near). `aman` 0..1 rings it green. */
export const ModelMata: React.FC<{ x: number; y: number; r: number; lensa?: number; aman?: number }> = ({ x, y, r, lensa = 0, aman = 0 }) => (
  <g>
    <rect x={x - 14} y={y + r * 0.9} width={28} height={r * 1.1} fill={G2} />
    <rect x={x - r * 0.7} y={y + r * 1.95} width={r * 1.4} height={r * 0.22} rx={r * 0.1} fill={G1} />
    {aman > 0 && <circle cx={x} cy={y} r={r * (1.12 + 0.06 * (1 - aman))} fill="none" stroke={ISO.leaf[1]} strokeWidth={r * 0.1} opacity={aman} />}
    <circle cx={x} cy={y} r={r} fill={WHITE} />
    <path d={`M ${x - r * 0.3} ${y + r * 0.95} Q ${x + r * 0.6} ${y + r * 0.9} ${x + r * 0.95} ${y + r * 0.3}`} fill="none" stroke={G4} strokeWidth={r * 0.16} />
    <ellipse cx={x + r * 0.62} cy={y + r * 0.1} rx={r * 0.24} ry={r * 0.46} fill={ISO.water[1]} />
    <ellipse cx={x + r * 0.7} cy={y + r * 0.1} rx={r * 0.12} ry={r * 0.24} fill={G1} />
    <path d={`M ${x} ${y} L ${x - r * 0.5} ${y - r * 0.87} A ${r} ${r} 0 0 1 ${x + r * 0.5} ${y - r * 0.87} Z`} fill={ISO.organ[0]} />
    <path d={`M ${x} ${y} L ${x - r * 0.5} ${y - r * 0.87} A ${r} ${r} 0 0 1 ${x + r * 0.5} ${y - r * 0.87} Z`} fill="none" stroke={ISO.organ[2]} strokeWidth={6} />
    <ellipse cx={x + r * 0.2} cy={y - r * 0.6} rx={r * (0.07 + 0.07 * lensa)} ry={r * 0.2} fill={ISO.water[0]} stroke={WHITE} strokeWidth={4} />
  </g>
);

/** A cutaway of the boy's eye in a round bubble (centre (x, y), radius r): the ball from the side with its lens near the front; three light lines
 *  from a near point bend through the lens and meet on the back wall. `lensa` 0..1 thickens the lens so they meet (sharp). */
export const IrisanMata: React.FC<{ x: number; y: number; r: number; lensa: number; o: number }> = ({ x, y, r, lensa, o }) => {
  const bx = x + r * 0.15, br = r * 0.62, lx = bx - br * 0.72, fokus = lerp(br * 0.55, 0, lensa), titik = { x: x - r * 0.85, y };
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r} fill={WHITE} stroke={MALAM_GARIS} strokeWidth={10} />
      <circle cx={bx} cy={y} r={br} fill={ISO.brain[0]} />
      <circle cx={bx} cy={y} r={br} fill="none" stroke={ISO.organ[1]} strokeWidth={8} />
      <ellipse cx={lx} cy={y} rx={br * (0.08 + 0.1 * lensa)} ry={br * 0.36} fill={ISO.water[0]} stroke={ISO.water[2]} strokeWidth={4} />
      {[-1, 0, 1].map((sd) => <path key={sd} d={`M ${titik.x} ${titik.y} L ${lx} ${y + sd * br * 0.28} L ${bx + br} ${y + sd * fokus}`} fill="none" stroke={YELLOW} strokeWidth={7} strokeLinejoin="round" />)}
      <circle cx={titik.x} cy={titik.y} r={12} fill={YELLOW} />
      <circle cx={bx + br - 4} cy={y} r={10 + 8 * lensa} fill={ISO.organ[2]} opacity={lensa} />
    </g>
  );
};
const MALAM_GARIS = mixTone(NAVY, BLACK, 0.25);

/** The letter chart: a white card (x, y, w, h) with rows of the letter E turned four ways, smaller row by row; `sorot` highlights one row. */
export const KartuE: React.FC<{ x: number; y: number; w: number; h: number; sorot?: number }> = ({ x, y, w, h, sorot = -1 }) => {
  const rows = [1, 2, 3, 4, 5, 6];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={WHITE} stroke={G3} strokeWidth={6} />
      {rows.map((n, ri) => {
        const s = (h * 0.24) / (ri + 1.2), yy = y + 40 + rows.slice(0, ri).reduce((a, m, j) => a + (h * 0.24) / (j + 1.2) + 18, 0);
        return (
          <g key={ri}>
            {sorot === ri && <rect x={x + 14} y={yy - 8} width={w - 28} height={s + 16} rx={6} fill={YELLOW} opacity={0.6} />}
            {Array.from({ length: n }, (_, i) => { const cx = x + w / 2 + (i - (n - 1) / 2) * s * 1.4, cy = yy + s / 2, rot = [0, 90, 180, 270][(ri * 3 + i) % 4]; return <text key={i} x={cx} y={cy + s * 0.36} fontSize={s} textAnchor="middle" fill={G1} style={bold(800)} transform={`rotate(${rot} ${cx} ${cy})`}>E</text>; })}
          </g>
        );
      })}
    </g>
  );
};

/** The trial frame of an eye check, in head coordinates over the boy's eyes: a round metal frame with clip-in lenses. */
export const BingkaiUji: React.FC<{ R: number; o: number }> = ({ R, o }) => (
  <g opacity={o}>
    {[-1, 1].map((sd) => <g key={sd}><circle cx={sd * R * 0.34} cy={R * 0.08} r={R * 0.3} fill={ISO.water[0]} opacity={0.25} /><circle cx={sd * R * 0.34} cy={R * 0.08} r={R * 0.3} fill="none" stroke={ISO.metal[2]} strokeWidth={R * 0.07} />{[0, 1, 2].map((i) => <rect key={i} x={sd * R * 0.34 - R * 0.03 + Math.cos((i * 2.1) + 0.5) * R * 0.3} y={R * 0.05 + Math.sin(i * 2.1 + 0.5) * R * 0.3} width={R * 0.06} height={R * 0.06} fill={ISO.metal[1]} />)}</g>)}
    <rect x={-R * 0.06} y={R * 0.02} width={R * 0.12} height={R * 0.08} fill={ISO.metal[2]} />
    {[-1, 1].map((sd) => <line key={sd} x1={sd * R * 0.64} y1={R * 0.06} x2={sd * R * 0.98} y2={0} stroke={ISO.metal[2]} strokeWidth={R * 0.06} />)}
  </g>
);
