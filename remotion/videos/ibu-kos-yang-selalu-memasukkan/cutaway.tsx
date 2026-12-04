/* The one explain card (46.05 to 55.80 s), without people (B77 c), drawn new for this topic (B89). A pure function of the seconds `u` into the card.
   A soup pot cut open: the salt is dissolved, so it is tiny grains (two colours: the two parts of salt in water) spread evenly through the whole broth ("larut rata ke seluruh kuah").
   A spoon dips in and a potato drops in: the grains do not move toward them, a cross stamps "TIDAK" ("nggak bisa narik dia keluar").
   Then plain water pours in ("tambah air tawar"): the broth rises, the same grains spread over more broth. Last, two spoonfuls side by side ("tiap suapan"): before, many grains; after, fewer. */
import React from "react";
import { rnd } from "../../src/ricks3/core.ts";
import { T } from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const FONT = "Outfit, Arial Black, sans-serif";
const Tag: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; fg?: string }> = ({ x, y, text, k, bg = "#2b2d3c", fg = "#fff3d6" }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-text.length * 15 - 26} y={-36} width={text.length * 30 + 52} height={72} rx={22} fill={bg} /><text textAnchor="middle" y={20} fontFamily={FONT} fontWeight={900} fontSize={46} fill={fg}>{text}</text></g>
);

// the pot section: walls x 200..880, bottom y 1260; the broth top rises from y 760 to y 560 when the water is added
const PX0 = 200, PX1 = 880, PY1 = 1260;
const GRAINS = Array.from({ length: 64 }, (_, i) => ({ x: rnd(i + 1), y: rnd(i + 101), na: i % 2 === 0, ph: rnd(i + 201) * 6.28 }));

export const Cutaway: React.FC<{ u: number }> = ({ u }) => {
  const at = (w: number) => u - (w - (T.fakta - 0.05));
  const enter = ease(u / 0.35), spread = ease(at(T.larut) / 1.2), spoonIn = ease(at(T.sendok3) / 0.4) * (1 - ease(at(T.keluar) / 0.4)), potato = ease(at(T.kentang) / 0.45) * (1 - ease(at(T.keluar) / 0.4));
  const no = ease(at(T.narikStamp) / 0.25) * (1 - ease(at(T.tambah - 0.4) / 0.3)), water = ease(at(T.tambah) / 1.1), pour = at(T.tambah) > -0.1 && at(T.tambah) < 1.3;
  const scoops = ease(at(T.suapan) / 0.35), top = 760 - 200 * water;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#ffe0a8" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={0} y={i * 220 + 80} width={1080} height={18} fill="#ffd28a" />)}
      <g opacity={enter * (1 - 0.85 * scoops)} transform={`translate(540 900) scale(${0.94 + 0.06 * enter}) translate(-540 -900)`}>
        {/* the pot, cut open */}
        <rect x={PX0 - 30} y={500} width={PX1 - PX0 + 60} height={PY1 - 500 + 30} rx={36} fill="#dfe6ee" stroke="#2a2238" strokeWidth={12} />
        <rect x={PX0} y={500} width={PX1 - PX0} height={PY1 - 500} fill="#fff8ea" />
        <rect x={PX0} y={top} width={PX1 - PX0} height={PY1 - top} fill="#f7c460" />
        <rect x={PX0} y={top} width={PX1 - PX0} height={10} fill="#ffdc8a" />
        <rect x={PX0 - 90} y={620} width={62} height={34} rx={14} fill="#2a2238" /><rect x={PX1 + 28} y={620} width={62} height={34} rx={14} fill="#2a2238" />
        {/* the dissolved salt: first a heap at the bottom, then spread evenly through the broth */}
        {GRAINS.map((g, i) => {
          const hx = 540 + (g.x - 0.5) * 160, hy = PY1 - 30 - g.y * 60, ex = PX0 + 30 + g.x * (PX1 - PX0 - 60), ey = top + 30 + g.y * (PY1 - top - 60);
          const x = hx + (ex - hx) * spread + 6 * Math.sin(u * 2.4 + g.ph), y = hy + (ey - hy) * spread + 6 * Math.cos(u * 2.1 + g.ph);
          return <circle key={i} cx={x} cy={y} r={g.na ? 11 : 15} fill={g.na ? "#7a5cff" : "#2fb8a0"} stroke="#2a2238" strokeWidth={3} />;
        })}
        {/* the spoon dips in, the potato drops in: nothing gathers round them */}
        {spoonIn > 0.01 && <g transform={`translate(${380} ${380 + 330 * spoonIn}) rotate(-12)`}><rect x={-14} y={-260} width={28} height={300} rx={12} fill="#c9d3de" stroke="#2a2238" strokeWidth={8} /><ellipse cx={0} cy={70} rx={52} ry={78} fill="#c9d3de" stroke="#2a2238" strokeWidth={8} /></g>}
        {potato > 0.01 && <g transform={`translate(700 ${420 + 520 * potato})`}><ellipse cx={0} cy={0} rx={96} ry={70} fill="#d9a35a" stroke="#2a2238" strokeWidth={8} />{[[-30, -14], [26, 16], [40, -26]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#8a5a2b" />)}</g>}
        {no > 0.01 && <g transform={`translate(540 1000) scale(${0.6 + 0.4 * no}) rotate(-8)`} opacity={no}><rect x={-230} y={-80} width={460} height={160} rx={30} fill="#e0392b" stroke="#2a2238" strokeWidth={10} /><text textAnchor="middle" y={42} fontFamily={FONT} fontWeight={900} fontSize={120} fill="#fff3d6">TIDAK</text></g>}
        {/* plain water pours in from a kettle above the pot */}
        {pour && <g><g transform="translate(820 330) rotate(-38)"><path d="M -90 -60 h 180 l 20 130 h -220 z" fill="#ffcf33" stroke="#2a2238" strokeWidth={9} /><path d="M -110 30 l -90 -40 l 14 -22 l 90 30 z" fill="#ffcf33" stroke="#2a2238" strokeWidth={8} /></g><rect x={636} y={350} width={26} height={Math.max(0, top - 350)} rx={12} fill="#9fdcff" stroke="#2a2238" strokeWidth={5} /></g>}
      </g>
      <Tag x={540} y={380} text="LARUT RATA" k={ease(at(T.larut) / 0.3) * (1 - ease(at(T.sendok3 - 0.2) / 0.2))} />
      <Tag x={540} y={380} text="AIR TAWAR" k={ease(at(T.tambah) / 0.3) * (1 - ease(at(T.suapan - 0.4) / 0.2))} bg="#2f7fd8" />
      {/* two spoonfuls: before and after */}
      {scoops > 0.01 && <g opacity={scoops} transform={`translate(0 ${40 * (1 - scoops)})`}>
        {[{ x: 330, n: 9, label: "SEBELUM" }, { x: 750, n: 4, label: "SESUDAH" }].map((s) => (
          <g key={s.label}>
            <ellipse cx={s.x} cy={980} rx={170} ry={92} fill="#c9d3de" stroke="#2a2238" strokeWidth={9} />
            <ellipse cx={s.x} cy={975} rx={140} ry={66} fill="#f7c460" />
            {Array.from({ length: s.n }, (_, i) => <circle key={i} cx={s.x - 80 + (i % 5) * 40} cy={950 + Math.floor(i / 5) * 40} r={11} fill={i % 2 ? "#2fb8a0" : "#7a5cff"} stroke="#2a2238" strokeWidth={3} />)}
            <Tag x={s.x} y={820} text={s.label} k={1} bg={s.label === "SESUDAH" ? "#2f9b4a" : "#e0392b"} />
          </g>
        ))}
      </g>}
    </svg>
  );
};
