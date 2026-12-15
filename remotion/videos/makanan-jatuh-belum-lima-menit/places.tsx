/* The five places of "Makanan jatuh, belum lima menit?", each in its own 1080 px strip (B75: at least four movers in every beat; no object reused
   from the last 10 videos, B42). Flat, two tones per part, tokens only, objects have no faces (B44). Identifiers are Indonesian on purpose: the
   checker's prop list reads English words.
   - LabPlace: the Rutgers test bench: four floor samples (steel, tile, wood, carpet), a gloved arm with tongs dropping the four foods, a 4 x 4 board
     of the tests lighting up, a stopwatch dial, a bubbling flask.
   - MikroPlace: one slice of bread side-on landing on a tile, the germs hopping up into it in under a second; then four bars, contact time.
   - BasahPlace: a wet watermelon wedge and a dry jelly bear; germs swim through the juice into the wedge; one big germ with no legs rides a drop.
   - DapurPlace: a kitchen, a boy drops his slice, the germs board it the instant it lands (the signature).
   - LantaiPlace: the four floor samples again with a wedge on each and the bars of how much moved: carpet least. */
import React from "react";
import { BLACK, FONT_BOLD, G1, G2, G3, ISO, RED, THEMES, WHITE, YELLOW } from "../../src/design/index.ts";
import { BASAH, DAPUR, LAB, LANTAI, MIKRO, W } from "./plan.ts";
import { Kuman, Label, TAU, hash, lerp, pop, smooth, win, type PlaceProps } from "./bits.tsx";
import { Anak, Capit, Jeli, Roti, Semangka } from "./cast.tsx";

const TH = THEMES.peach;
const txt = (fs: number, fill: string) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: 800, fontSize: fs, fill, textAnchor: "middle" as const });

/** A floor sample, `w` wide, its top at y: steel, tile, wood or carpet, with a lighter top band and its name on the front. */
const JENIS = ["baja", "keramik", "kayu", "karpet"] as const;
const Sampel: React.FC<{ x: number; y: number; w: number; k: number; amb: number; nama?: boolean }> = ({ x, y, w, k, amb, nama = true }) => {
  const tone = [ISO.metal, ISO.plastic, ISO.sand, ISO.water][k], h = 100, l = x - w / 2;
  return (
    <g>
      <rect x={l} y={y} width={w} height={h} rx={8} fill={tone[1]} />
      <rect x={l} y={y} width={w} height={26} rx={8} fill={tone[0]} />
      {k === 0 && [0.2, 0.55].map((q) => <line key={q} x1={l + q * w} y1={y + 30} x2={l + q * w + 40} y2={y + h - 6} stroke={WHITE} strokeWidth={8} opacity={0.5} />)}
      {k === 1 && <g stroke={tone[2]} strokeWidth={4}><line x1={x} y1={y} x2={x} y2={y + h} /><line x1={l} y1={y + 26} x2={l + w} y2={y + 26} /></g>}
      {k === 2 && [36, 56, 76].map((q, i) => <path key={q} d={`M ${l + 6} ${y + q} q ${w * 0.25} ${-8 + i * 5} ${w * 0.5} 0 t ${w * 0.47} 0`} fill="none" stroke={tone[2]} strokeWidth={4} />)}
      {k === 3 && Array.from({ length: Math.floor(w / 12) }, (_, i) => <line key={i} x1={l + 6 + i * 12} y1={y + 2} x2={l + 8 + i * 12 + Math.sin(amb * TAU * 11 + i) * 3} y2={y - 12} stroke={tone[1]} strokeWidth={6} strokeLinecap="round" />)}
      {nama && <text x={x} y={y + h - 22} {...txt(30, k === 1 ? G2 : WHITE)}>{JENIS[k]}</text>}
    </g>
  );
};

/** A stopwatch dial (no digits): a white face, a crown, a black hand that sweeps once a second; `silang` draws a red cross over it. */
const Stopwatch: React.FC<{ x: number; y: number; r: number; t: number; silang?: number }> = ({ x, y, r, t, silang = 0 }) => (
  <g>
    <rect x={x - r * 0.18} y={y - r * 1.32} width={r * 0.36} height={r * 0.3} rx={r * 0.08} fill={G2} />
    <circle cx={x} cy={y} r={r} fill={G1} /><circle cx={x} cy={y} r={r * 0.84} fill={WHITE} />
    {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * TAU; return <line key={i} x1={x + Math.sin(a) * r * 0.66} y1={y - Math.cos(a) * r * 0.66} x2={x + Math.sin(a) * r * 0.76} y2={y - Math.cos(a) * r * 0.76} stroke={G3} strokeWidth={r * 0.05} />; })}
    <line x1={x} y1={y} x2={x + Math.sin(t * TAU) * r * 0.7} y2={y - Math.cos(t * TAU) * r * 0.7} stroke={BLACK} strokeWidth={r * 0.08} strokeLinecap="round" />
    <circle cx={x} cy={y} r={r * 0.1} fill={YELLOW} />
    {silang > 0 && <g opacity={silang} stroke={RED} strokeWidth={r * 0.2} strokeLinecap="round"><line x1={x - r} y1={y - r} x2={x + r} y2={y + r} /><line x1={x + r} y1={y - r} x2={x - r} y2={y + r} /></g>}
  </g>
);

/** A floor of square tiles from y down, in two tones, with grout lines. */
const Ubin: React.FC<{ y: number; a: string; b: string; s: number }> = ({ y, a, b, s }) => (
  <g>
    <rect x={0} y={y} width={1080} height={2000} fill={a} />
    {Array.from({ length: Math.ceil(1080 / s) }, (_, i) => <line key={`v${i}`} x1={i * s} y1={y} x2={i * s} y2={y + 2000} stroke={b} strokeWidth={5} />)}
    {Array.from({ length: Math.ceil(2000 / s) }, (_, i) => <line key={`h${i}`} x1={0} y1={y + i * s} x2={1080} y2={y + i * s} stroke={b} strokeWidth={5} />)}
    <rect x={0} y={y} width={1080} height={10} fill={b} />
  </g>
);

/** Food k of the study (0 watermelon, 1 bread, 2 buttered bread, 3 jelly bear) at width w. */
const Makanan: React.FC<{ k: number; w: number }> = ({ k, w }) => k === 0 ? <Semangka w={w} basah={1} /> : k === 3 ? <Jeli w={w * 0.8} /> : <Roti w={w * 0.8} mentega={k === 2} />;

export const LabPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const P = LAB.panel, top = LAB.top;
  // the arm: down from the top edge at 7.0, then over each sample in turn, dropping food k at drop[k]; after the fourth a fast run of drops
  const drop = [W.dijatuhkan, W.dijatuhkan + 0.45, W.dijatuhkan + 0.9, W.dijatuhkan + 1.35];
  const fast = drop[3] + 0.35, cyc = 0.36;
  const i0 = drop.findIndex((d) => now < d + 0.2), slot = now < fast ? (i0 < 0 ? 3 : i0) : Math.floor((now - fast) / cyc) % 4;
  const prev = now < fast ? Math.max(0, slot - 1) : (slot + 3) % 4;
  const moveU = now < fast ? smooth(slot === 0 ? 1 : (now - (drop[slot - 1] + 0.12)) / 0.25) : smooth(((now - fast) % cyc) / 0.12);
  const armX = lerp(LAB.plates[prev], LAB.plates[slot], moveU), armY = lerp(-800, 880, smooth((now - 7.0) / 0.6)) + (now >= fast ? -40 * Math.sin(((now - fast) % cyc) / cyc * Math.PI) : 0);
  const lit = Math.floor(16 * clamp((now - W.lantai) / 2.3));
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={1940} fill={ISO.wall[0]} />
      {Array.from({ length: 13 }, (_, i) => <line key={i} x1={i * 90} y1={-700} x2={i * 90} y2={top} stroke={ISO.wall[1]} strokeWidth={3} />)}
      {Array.from({ length: 22 }, (_, i) => <line key={`h${i}`} x1={0} y1={-700 + i * 90} x2={1080} y2={-700 + i * 90} stroke={ISO.wall[1]} strokeWidth={3} />)}
      {/* the board of the 16 tests: rows the foods, columns the floors; a cell lights when its test has run; the red light blinks while recording */}
      <rect x={P.x - 10} y={P.y - 10} width={P.w + 20} height={P.h + 20} rx={18} fill={G1} />
      <rect x={P.x} y={P.y} width={P.w} height={P.h} rx={12} fill={WHITE} />
      {[0, 1, 2, 3].map((r) => <g key={r}>
        <g transform={`translate(${P.x + 40} ${P.y + 30 + r * 46})`}><Makanan k={r} w={38} /></g>
        {[0, 1, 2, 3].map((c) => <rect key={c} x={P.x + 90 + c * 100} y={P.y + 12 + r * 46} width={88} height={38} rx={8} fill={r * 4 + c < lit ? YELLOW : ISO.wall[0]} />)}
      </g>)}
      <circle cx={P.x + P.w - 18} cy={P.y - 34} r={14} fill={RED} opacity={0.35 + 0.65 * (Math.sin(amb * TAU * 30) > 0 ? 1 : 0)} />
      <Stopwatch x={930} y={760} r={70} t={amb * 37} />
      {/* the bench and its samples, a few germs on each */}
      <rect x={30} y={top} width={1020} height={44} rx={10} fill={ISO.metal[1]} />
      <rect x={60} y={top + 44} width={960} height={700} fill={ISO.labPlastic[1]} />
      {[300, 540, 780].map((x) => <line key={x} x1={x} y1={top + 60} x2={x} y2={top + 700} stroke={ISO.labPlastic[2]} strokeWidth={5} />)}
      {LAB.plates.map((x, k) => <g key={k}><Sampel x={x} y={top - 100} w={LAB.plateW} k={k} amb={amb} />
        {[0, 1, 2].map((i) => <Kuman key={i} x={x - 50 + i * 50} y={top - 112 + (i % 2) * 6} s={26} a={i * 50} amb={amb} seed={k * 3 + i} />)}</g>)}
      {/* the flask at the bench's end, bubbling */}
      <path d={`M 1012 ${top - 150} L 1012 ${top - 110} L 1040 ${top - 20} Q 1044 ${top} 1024 ${top} L 980 ${top} Q 960 ${top} 964 ${top - 20} L 992 ${top - 110} L 992 ${top - 150} Z`} fill={ISO.water[0]} opacity={0.85} />
      {[0, 1, 2].map((i) => { const q = (amb * 47 + i / 3) % 1; return <circle key={i} cx={1002 + Math.sin(q * 9 + i) * 10} cy={top - 20 - q * 110} r={5 + i} fill={WHITE} opacity={1 - q} />; })}
      {/* the dropped foods resting, then the one in flight */}
      {drop.map((d, k) => now > d && now < fast + 0.05 && <g key={k} transform={`translate(${LAB.plates[k]} ${lerp(armY + 175, top - 150, smooth(clamp((now - d) / 0.22)) ** 2)})`}><Makanan k={k} w={110} /></g>)}
      {now >= fast && <g transform={`translate(${LAB.plates[prev]} ${lerp(armY + 175, top - 150, smooth(clamp(((now - fast) % cyc) / 0.15)))})`} opacity={0.7}><Makanan k={prev} w={110} /></g>}
      {now >= 6.9 && <g>
        {(now < fast ? now < drop[slot] + 0.02 : ((now - fast) % cyc) > 0.12) && <g transform={`translate(${armX} ${armY + 175})`}><Makanan k={slot} w={110} /></g>}
        <Capit x={armX} y={armY} buka={now < fast ? win(now, drop[slot] - 0.05, drop[slot] + 0.15, 0.08) : 0} />
      </g>}
    </g>
  );
};
const clamp = (x: number) => Math.max(0, Math.min(1, x));

/** The germs that board a food: n germs from the floor (x0..x1 at floor y) hop to their spots inside it (spots y top..bot), staggered from `a`. */
const Naik: React.FC<{ n: number; x0: number; x1: number; floor: number; top: number; bot: number; a: number; dt: number; now: number; amb: number; s: number; seed: number }> = ({ n, x0, x1, floor, top, bot, a, dt, now, amb, s, seed }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const x = lerp(x0, x1, (i + 0.5) / n) + (hash(i + seed) - 0.5) * 20, u = smooth((now - a - i * dt) / 0.22);
      const ty = lerp(bot, top, hash(i * 3 + seed)), y = lerp(floor, ty, u) - Math.sin(u * Math.PI) * 60;
      return <Kuman key={i} x={x} y={y} s={s} a={hash(i + 5) * 180} amb={amb} seed={i + seed} />;
    })}
  </g>
);

export const MikroPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const tile = MIKRO.tile, R = MIKRO.roti, land = 13.5;
  const fall = smooth(clamp((now - 12.76) / (land - 12.76))) ** 2, sq = now > land ? Math.exp(-(now - land) * 9) * Math.sin((now - land) * 30) * 0.08 : 0;
  const by = lerp(560, tile - R.h / 2, fall), B = MIKRO.bars, lbl = ["1 dtk", "5 dtk", "30 dtk", "5 mnt"], hs = [0.25, 0.42, 0.62, 1];
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={2000} fill={TH.wall} />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={hash(i + 1) * 1080 + Math.sin(amb * TAU * 3 + i) * 30} cy={-300 + hash(i + 8) * 1500} r={60 + hash(i + 2) * 90} fill={TH.spot} opacity={0.35} />)}
      <Ubin y={tile} a={ISO.plastic[0]} b={ISO.plastic[2]} s={260} />
      {/* the germs on the tile; those under the slice hop in right after it lands */}
      {Array.from({ length: 6 }, (_, i) => { const x = i < 3 ? 60 + i * 50 : 900 + (i - 3) * 50; return <Kuman key={i} x={x + Math.sin(amb * TAU * 19 + i) * 8} y={tile - 14} s={34} a={i * 30} amb={amb} seed={i + 40} />; })}
      {now < land + 0.05 && Array.from({ length: 10 }, (_, i) => <Kuman key={i} x={270 + i * 60} y={tile - 14} s={34} a={i * 40} amb={amb} seed={i} />)}
      {/* the bars of contact time (1 s, 5 s, 30 s, 5 min): longer, more germs */}
      {now > W.makin - 0.1 && hs.map((h, i) => {
        const g = smooth((now - W.makin - i * 0.55) / 0.4), x = B.x + i * 170, hh = B.h * h * g;
        return <g key={i} opacity={clamp((now - W.makin - i * 0.55) * 6)}>
          <rect x={x} y={B.y - hh} width={110} height={hh} rx={10} fill={ISO.leaf[1]} />
          <rect x={x} y={B.y - hh} width={34} height={hh} rx={10} fill={ISO.leaf[0]} />
          <text x={x + 55} y={B.y + 44} {...txt(34, G1)}>{lbl[i]}</text>
        </g>;
      })}
      {/* the slice, side-on: crust, crumb with holes; then the germs that hopped in, more the longer it lies */}
      <g transform={`translate(${R.x} ${by}) scale(${1 + sq} ${1 - sq})`}>
        <rect x={-R.w / 2} y={-R.h / 2} width={R.w} height={R.h} rx={30} fill={ISO.soil[2]} />
        <rect x={-R.w / 2 + 10} y={-R.h / 2 + 12} width={R.w - 20} height={R.h - 24} rx={22} fill={ISO.sand[0]} />
        {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={-R.w / 2 + 50 + i * 48} cy={(hash(i + 2) - 0.5) * 60} rx={10} ry={6} fill={ISO.sand[1]} />)}
      </g>
      <Naik n={10} x0={260} x1={820} floor={tile - 14} top={tile - 60} bot={tile - 30} a={land + 0.1} dt={0.07} now={now} amb={amb} s={34} seed={1} />
      <Naik n={8} x0={280} x1={800} floor={tile - 14} top={tile - 110} bot={tile - 60} a={W.makin} dt={0.3} now={now} amb={amb} s={30} seed={20} />
    </g>
  );
};

export const BasahPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const tile = BASAH.tile, mw = 360, my = tile - mw * 0.39 - 26, jw = 200, jy = tile - jw * 0.46;
  const puddle = smooth((now - W.basah) / 0.6), wob = Math.sin(amb * TAU * 23) * 0.04;
  const G = BASAH.kuman, big = win(now, W.kuman3 - 0.05, 26.3, 0.2);
  // the drop: rolls in from the left edge, takes the big germ at "ikut", carries it down into the wedge
  const d0 = smooth((now - 24.85) / 0.53), d1 = smooth((now - W.ikut) / 0.8);
  const drop = { x: lerp(lerp(-150, G.x, d0), BASAH.melon + 40, d1), y: lerp(G.y, my - 40, d1) };
  const germ = now < W.ikut ? { x: G.x, y: G.y } : drop;
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={2000} fill={TH.ring} />
      {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={(i % 4) * 300 + 120} cy={Math.floor(i / 4) * 300 - 80} r={18} fill={TH.floorEdge} opacity={0.45} />)}
      <Ubin y={tile} a={ISO.wall[0]} b={ISO.wall[2]} s={180} />
      <ellipse cx={BASAH.melon} cy={tile + 6} rx={60 + 230 * puddle} ry={10 + 22 * puddle} fill={ISO.water[0]} opacity={0.75} />
      {puddle > 0 && <ellipse cx={BASAH.melon - 60 + Math.sin(amb * TAU * 17) * 20} cy={tile + 4} rx={40} ry={6} fill={WHITE} opacity={0.5 * puddle} />}
      <g transform={`translate(${BASAH.melon} ${my})`}><Semangka w={mw} basah={1} /></g>
      <g transform={`translate(${BASAH.jeli} ${jy + jw * 0.4}) scale(${1 + wob} ${1 - wob}) translate(0 ${-jw * 0.4})`}><Jeli w={jw} /></g>
      {/* the floor germs; from "kemasukan" most swim into the wedge, one climbs onto the jelly bear */}
      {Array.from({ length: 14 }, (_, i) => {
        const x0 = 80 + i * 66, toMelon = i < 11, u = smooth((now - W.kemasukan - (toMelon ? i * 0.12 : 0.6)) / 0.5);
        const tx = toMelon ? BASAH.melon + (hash(i) - 0.5) * 200 : BASAH.jeli, ty = toMelon ? my + 40 + hash(i + 3) * 90 : jy + 40;
        if (!toMelon && i !== 12) return <Kuman key={i} x={x0 + Math.sin(amb * TAU * 13 + i) * 10} y={tile - 12} s={30} a={i * 25} amb={amb} seed={i + 60} />;
        return <Kuman key={i} x={lerp(x0, tx, u)} y={lerp(tile - 12, ty, u) - Math.sin(u * Math.PI) * 40} s={30} a={i * 25} amb={amb} seed={i + 60} />;
      })}
      <Label x={70} y={880} text="basah" tx={BASAH.melon - 120} ty={tile + 8} a={W.basah} out={W.kuman3 - 0.15} now={now} />
      {/* the big germ: little legs flicker under it, a red cross, then the drop carries it off */}
      {big > 0 && <g opacity={big}>
        {now > W.tidak && now < 25.0 && <g opacity={Math.sin((now - W.tidak) * 40) > -0.3 ? 1 : 0.3}>{[-2, -1, 0, 1, 2].map((q) => <line key={q} x1={G.x + q * 34} y1={G.y + 40} x2={G.x + q * 40 + Math.sin(now * 30 + q) * 10} y2={G.y + 110} stroke={ISO.leaf[2]} strokeWidth={10} strokeLinecap="round" />)}</g>}
        {now > W.kaki && now < 25.0 && <g stroke={RED} strokeWidth={18} strokeLinecap="round" opacity={pop(now, W.kaki) > 0 ? 1 : 0}><line x1={G.x - 110} y1={G.y + 30} x2={G.x + 110} y2={G.y + 130} /><line x1={G.x + 110} y1={G.y + 30} x2={G.x - 110} y2={G.y + 130} /></g>}
        <Kuman x={germ.x} y={germ.y} s={240 * (1 - 0.6 * d1)} amb={amb} seed={7} a={-8} />
        {now > 24.85 && <g opacity={1 - smooth((now - 26.0) / 0.25)}>
          <circle cx={drop.x} cy={drop.y} r={150 * (1 - 0.55 * d1)} fill={ISO.water[0]} opacity={0.55} />
          <ellipse cx={drop.x - 50 * (1 - 0.55 * d1)} cy={drop.y - 60 * (1 - 0.55 * d1)} rx={30 * (1 - 0.5 * d1)} ry={18 * (1 - 0.5 * d1)} fill={WHITE} opacity={0.6} />
        </g>}
      </g>}
    </g>
  );
};

export const DapurPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const floor = DAPUR.floor, J = DAPUR.jatuh, land = 27.2;
  const f = smooth(clamp((now - 26.86) / (land - 26.86))) ** 2;
  const hold = { x: 610, y: 1020 }, rest = { x: J.x, y: floor - 45 };
  const slice = now < 26.86 ? hold : { x: lerp(hold.x, rest.x, f), y: lerp(hold.y, rest.y, f) - Math.sin(f * Math.PI) * 60 };
  const spin = now < 26.86 ? -20 : lerp(-20, 100, f), bung = 0.55 * smooth((now - 27.7) / 0.9);
  const face = now < 26.86 ? { mulut: "senyum" as const } : now < 27.7 ? { mulut: "o" as const, mata: "bulat" as const, liriky: 1.2, lirik: -0.8 } : { mulut: "ngeri" as const, liriky: 1.2, lirik: -1 };
  const raih = now < 26.86 ? hold : { x: lerp(hold.x, rest.x + 30, bung / 0.55), y: lerp(hold.y + 80, rest.y - 10, bung / 0.55) };
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={2040} fill={TH.wall} />
      {/* the backsplash tiles and the counter with the rice cooker steaming */}
      {Array.from({ length: 8 * 3 }, (_, i) => <rect key={i} x={(i % 8) * 54 + 2} y={880 + Math.floor(i / 8) * 54} width={50} height={50} rx={4} fill={(i + Math.floor(i / 8)) % 2 ? ISO.water[0] : WHITE} />)}
      <rect x={0} y={1042} width={440} height={30} rx={6} fill={ISO.soil[0]} />
      <rect x={0} y={1072} width={420} height={floor - 1072} fill={ISO.soil[1]} />
      {[140, 280].map((x) => <rect key={x} x={x - 120} y={1100} width={110} height={200} rx={8} fill={ISO.soil[2]} opacity={0.5} />)}
      <rect x={250} y={950} width={130} height={92} rx={30} fill={WHITE} /><rect x={250} y={950} width={130} height={30} rx={14} fill={G3} /><circle cx={315} cy={1010} r={10} fill={RED} />
      {[0, 1, 2].map((i) => { const q = (amb * 41 + i / 3) % 1; return <path key={i} d={`M ${300 + i * 14} ${940 - q * 160} q 14 -20 0 -40`} fill="none" stroke={WHITE} strokeWidth={10} strokeLinecap="round" opacity={0.7 * (1 - q)} />; })}
      <g transform="translate(110 1000)"><Semangka w={120} /></g>
      <Ubin y={floor} a={TH.floor} b={TH.floorEdge} s={150} />
      {/* the ants along the foot of the wall */}
      {Array.from({ length: 9 }, (_, i) => { const x = 1080 - ((amb * 3 * 1200 + i * 46) % 1300); return <g key={i}><ellipse cx={x} cy={floor - 6} rx={9} ry={6} fill={G1} /><circle cx={x - 10} cy={floor - 7} r={5} fill={G1} /></g>; })}
      {/* the germs on the floor; from 27.55 they hop onto the slice */}
      {Array.from({ length: 6 }, (_, i) => <Kuman key={i} x={180 + i * 80 + (i > 2 ? 240 : 0) + Math.sin(amb * TAU * 21 + i) * 8} y={floor - 10} s={26} a={i * 30} amb={amb} seed={i + 80} />)}
      <Naik n={9} x0={360} x1={590} floor={floor - 10} top={rest.y - 30} bot={rest.y + 10} a={27.55} dt={0.06} now={now} amb={amb} s={24} seed={90} />
      <Anak x={DAPUR.anak} y={floor} H={300} f={face} amb={amb} bungkuk={bung} raih={raih} blink={((amb * 37) % 1) < 0.03} />
      <g transform={`translate(${slice.x} ${slice.y}) rotate(${spin})`}><Semangka w={130} basah={1} /></g>
      {now > 27.55 && <g transform={`translate(${slice.x} ${slice.y}) rotate(${spin})`}>{Array.from({ length: 6 }, (_, i) => <Kuman key={i} x={-30 + (i % 3) * 30} y={-10 + Math.floor(i / 3) * 22} s={22} amb={amb} seed={i + 120} a={i * 40} />).filter((_, i) => now > 27.6 + i * 0.07)}</g>}
    </g>
  );
};

export const LantaiPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const L = LANTAI;
  const ikon = win(now, W.basahnya - 0.05, W.lantainya, 0.2);
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={2000} fill={TH.ring} />
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={i * 120} y={-700} width={60} height={1880} fill={TH.wall} opacity={0.5} />)}
      <rect x={0} y={L.top + 100} width={1080} height={900} fill={TH.floorEdge} />
      {/* the two deciding things: a drop (the food's water) and a tile (the floor) */}
      {ikon > 0 && <g opacity={ikon}>
        <g transform={`translate(330 840) scale(${Math.min(1.1, pop(now, W.basahnya))})`}><path d="M 0 -90 Q 70 10 60 40 Q 50 100 0 100 Q -50 100 -60 40 Q -70 10 0 -90 Z" fill={ISO.water[1]} /><ellipse cx={-22} cy={30} rx={14} ry={24} fill={WHITE} opacity={0.6} /></g>
        <text x={540} y={870} {...txt(110, G1)}>+</text>
        <g transform={`translate(750 840) scale(${Math.min(1.1, pop(now, W.jenis))})`}>{[0, 1, 2, 3].map((i) => <rect key={i} x={(i % 2) * 86 - 86} y={Math.floor(i / 2) * 86 - 86} width={82} height={82} rx={6} fill={i % 3 ? ISO.wall[0] : ISO.wall[2]} />)}</g>
      </g>}
      <g opacity={win(now, W.bukan - 0.05, 34.4, 0.2)}><Stopwatch x={860} y={620} r={56} t={now * 0.9} silang={smooth((now - W.lamanya) / 0.2)} /></g>
      {L.cols.map((x, k) => {
        const g = smooth((now - W.lantainya - k * 0.15) / 0.5), wobble = k === 2 ? 0.2 * Math.sin(amb * TAU * 29) : 0, h = 300 * (L.counts[k] + wobble) * g;
        return <g key={k}>
          {g > 0 && <g><rect x={x - 50} y={L.base - h} width={100} height={h} rx={10} fill={ISO.leaf[1]} /><rect x={x - 50} y={L.base - h} width={30} height={h} rx={10} fill={ISO.leaf[0]} /></g>}
          <Sampel x={x} y={L.top} w={L.w} k={k} amb={amb} />
          <g transform={`translate(${x} ${L.top - 50})`}><Semangka w={120} basah={1} /></g>
          {Array.from({ length: Math.round(L.counts[k] * 6) }, (_, i) => <Kuman key={i} x={x - 30 + (i % 3) * 30} y={L.top - 60 + Math.floor(i / 3) * 22 - (now < W.lantainya ? 0 : 0)} s={20} amb={amb} seed={k * 7 + i} a={i * 30} />)}
          {k === 3 && Array.from({ length: 4 }, (_, i) => { const q = ((now - W.karpet) * 1.3 + i / 4) % 1; return now > W.karpet && <Kuman key={i} x={x - 70 + i * 45} y={L.top - 10 - Math.sin(q * Math.PI) * 70} s={22} amb={amb} seed={i + 200} a={q * 360} />; })}
        </g>;
      })}
      <Label x={520} y={790} text="paling sedikit" tx={L.cols[3]} ty={L.base - 300 * L.counts[3] - 6} a={W.karpet} out={36.75} now={now} />
    </g>
  );
};
