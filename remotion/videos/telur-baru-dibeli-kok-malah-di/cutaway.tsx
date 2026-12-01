/* The two explain cards, both without people (B77 c). Pure functions of the seconds `u` into each card.
   Card 1 (22.37 to 34.02 s), "the theory": a cut egg. CO2 sits dissolved in the white; with age it leaves through the pores of the shell; the white turns basic (its tint shifts);
   the proteins of the white link to each other instead of to the membrane under the shell.
   Card 2 (77.71 to 86.55 s), "the cause": two strips of the same slice (shell, membrane, white). Top, a sudden heat hardens the outermost white and it shrinks away from the membrane (a gap opens);
   bottom, a slow heat lets the proteins reach the membrane and stick to it. */
import React from "react";
import { rnd } from "../../src/ricks3/core.ts";
import { T } from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const FONT = "Outfit, Arial Black, sans-serif";
const Tag: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; fg?: string }> = ({ x, y, text, k, bg = "#000", fg = "#fff" }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-text.length * 15 - 24} y={-34} width={text.length * 30 + 48} height={68} rx={20} fill={bg} /><text textAnchor="middle" y={20} fontFamily={FONT} fontWeight={900} fontSize={46} fill={fg}>{text}</text></g>
);

// ---------- card 1: the cut egg -------------------------------------------------------------------------------------------------------
const CX = 540, CY = 820, RX = 270, RY = 360;
const GAS = Array.from({ length: 14 }, (_, i) => { const a = rnd(i + 1) * 6.28, r = 60 + rnd(i + 2) * 190; return { x: CX + Math.cos(a) * r * 0.8, y: CY + Math.sin(a) * r * 1.1, d: rnd(i + 3) }; });
const PROT = Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 6.28, r = 150 + (i % 2) * 40; return { x: CX + Math.cos(a) * r * 0.82, y: CY + Math.sin(a) * r * 1.05 }; });

export const CutawayTheory: React.FC<{ u: number }> = ({ u }) => {
  const enter = ease(u / 0.4), tco2 = T.co2 - (T.teori - 0.05), tout = T.keluar - (T.teori - 0.05), tbasa = T.basa - (T.teori - 0.05), tprot = T.protein - (T.teori - 0.05), tlink = T.mengikat - (T.teori - 0.05), tmem = T.selaput1 - (T.teori - 0.05);
  const tint = ease((u - tbasa + 1.0) / 1.2), gasIn = ease((u - tco2) / 0.4);
  const white = `rgb(${Math.round(255 - 40 * tint)},${Math.round(248 - 24 * tint)},${Math.round(226 + 20 * tint)})`;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#ffe9c2" />
      <g transform={`translate(540 800) scale(${0.94 + 0.06 * enter}) translate(-540 -800)`} opacity={enter}>
        <rect x={80} y={300} width={920} height={1040} rx={40} fill="#fff8e6" stroke="#3b2a1c" strokeWidth={14} />
        {/* shell, membrane, white, yolk */}
        <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="#d9b98a" stroke="#3b2a1c" strokeWidth={8} />
        <ellipse cx={CX} cy={CY} rx={RX - 22} ry={RY - 22} fill="#fffdf5" stroke="#c9b8a0" strokeWidth={5} />
        <ellipse cx={CX} cy={CY} rx={RX - 34} ry={RY - 34} fill={white} />
        <ellipse cx={CX} cy={CY + 30} rx={88} ry={96} fill="#ffc83a" stroke="#c98a10" strokeWidth={5} />
        {/* pores in the shell */}
        {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * 6.28 + 0.2; return <circle key={i} cx={CX + (RX - 11) * Math.cos(a)} cy={CY + (RY - 11) * Math.sin(a)} r={4} fill="#7a5230" />; })}
        {/* CO2 dissolved in the white: little bubbles that drift out through the shell from the "keluar" word on */}
        {GAS.map((g, i) => { const out = ease((u - tout - g.d * 0.9) / 1.0), x = g.x + (CX - g.x) * 0 + (g.x - CX) * 1.3 * out, y = g.y + (g.y - CY) * 1.2 * out; return gasIn > 0 && out < 0.98 && <g key={i} opacity={gasIn * (1 - out * 0.6)}><circle cx={x} cy={y} r={18} fill="#ffffff" stroke="#8fb4d0" strokeWidth={4} /><text x={x} y={y + 7} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={17} fill="#4a6f90">CO2</text></g>; })}
        {/* the proteins: blobs that link to each other (lines), and a crossed arrow to the membrane */}
        {u > tprot && PROT.map((p, i) => { const k = ease((u - tprot - i * 0.06) / 0.25); return <circle key={i} cx={p.x} cy={p.y} r={22 * k} fill="#fff" stroke="#7a4ec2" strokeWidth={6} />; })}
        {u > tlink && PROT.map((p, i) => { const q = PROT[(i + 1) % PROT.length], k = ease((u - tlink - i * 0.07) / 0.3); return <line key={i} x1={p.x} y1={p.y} x2={p.x + (q.x - p.x) * k} y2={p.y + (q.y - p.y) * k} stroke="#7a4ec2" strokeWidth={8} strokeLinecap="round" />; })}
        {u > tlink + 1.2 && (() => { const k = ease((u - tlink - 1.2) / 0.3); return <g opacity={k}><line x1={PROT[2].x + 18} y1={PROT[2].y} x2={CX + RX - 70} y2={PROT[2].y} stroke="#e0392b" strokeWidth={10} strokeLinecap="round" strokeDasharray="14 12" /><text x={CX + RX - 56} y={PROT[2].y + 16} fontFamily={FONT} fontWeight={900} fontSize={54} fill="#e0392b">X</text></g>; })()}
        <Tag x={190} y={420} text="KULIT" k={ease((u - 0.3) / 0.25)} />
        <Tag x={CX} y={1250} text="SELAPUT" k={ease((u - tmem + 0.15) / 0.25)} />
        <Tag x={860} y={460} text="CO2" k={ease((u - tco2 + 0.1) / 0.25)} bg="#ffffff" fg="#4a6f90" />
        <Tag x={860} y={1160} text="BASA" k={ease((u - tbasa + 0.1) / 0.25)} bg="#7a4ec2" />
        <Tag x={220} y={1160} text="PROTEIN" k={ease((u - tprot + 0.1) / 0.25)} bg="#7a4ec2" />
      </g>
    </svg>
  );
};

// ---------- card 2: sudden heat versus slow heat, two strips -------------------------------------------------------------------------------
const S0 = T.alasan - 0.05;
const BX0 = 190, BW = 740, ROW = (r: number) => 400 + r * 520;   // two strips, 360 px high each
const BLOBS = Array.from({ length: 8 }, (_, i) => ({ x: 380 + i * 62 + rnd(i) * 20, y: 0.28 + rnd(i + 8) * 0.44 }));

export const CutawayCause: React.FC<{ u: number }> = ({ u }) => {
  const enter = ease(u / 0.4), theat = T.panas - S0, thard = T.keras - S0, tgap = T.sebelum - S0, tslow = T.dimasak - S0, tstick = T.menempel - S0;
  const hard = ease((u - thard) / 1.2), gap = ease((u - tgap) / 1.0), stick = ease((u - tstick) / 0.9), slow = ease((u - tslow) / 0.5);
  const row = (r: number, hot: boolean) => {
    const y0 = ROW(r), band = hot ? 120 * hard : 0, memX = BX0 + 120, gx = hot ? 60 * gap : 0;
    return (
      <g key={r}>
        <rect x={BX0} y={y0} width={BW} height={360} rx={24} fill="#fffdf5" stroke="#3b2a1c" strokeWidth={8} />
        <rect x={BX0} y={y0} width={70} height={360} rx={24} fill="#d9b98a" stroke="#3b2a1c" strokeWidth={6} />
        <rect x={BX0 + 70} y={y0} width={14} height={360} fill="#c9b8a0" />
        {/* the outermost white next to the membrane: it hardens into a pale band, then pulls away (hot) */}
        {hot && <rect x={memX + 4 + gx} y={y0 + 10} width={band + 6} height={340} fill="#fffef0" stroke="#e8c84a" strokeWidth={6} opacity={hard} />}
        {hot && gap > 0.02 && <rect x={memX - 28 + 28} y={y0 + 12} width={gx + 2} height={336} fill="#ffe9c2" opacity={0.9} />}
        {/* the proteins of the white: they roam; in the slow strip they reach the membrane and stick (links) */}
        {BLOBS.map((b, i) => { const bx = hot ? b.x + 6 * Math.sin(u * 2 + i) + gx * 0.4 : b.x - (b.x - memX - 18 - (i % 3) * 26) * stick * 0.8 + 6 * Math.sin(u * 2 + i) * (1 - stick), by = y0 + 360 * b.y; return <circle key={i} cx={bx} cy={by} r={20} fill="#fff" stroke="#7a4ec2" strokeWidth={6} />; })}
        {!hot && stick > 0.2 && BLOBS.filter((_, i) => i % 2 === 0).map((b, i) => <line key={i} x1={BX0 + 84} y1={y0 + 360 * b.y} x2={BX0 + 84 + 76 * stick} y2={y0 + 360 * b.y} stroke="#7a4ec2" strokeWidth={8} strokeLinecap="round" opacity={stick} />)}
        {/* the heat: fat arrows from the shell side; sudden (bright, at once) or slow (dim, long) */}
        {u > (hot ? theat : tslow) && [0, 1, 2].map((i) => { const k = hot ? ease((u - theat - i * 0.08) / 0.25) : slow * 0.55; return <g key={i} opacity={k}><path d={`M ${BX0 - 64} ${y0 + 80 + i * 100} h 44 l -14 -16 m 14 16 l -14 16`} stroke={hot ? "#e0392b" : "#f08a2c"} strokeWidth={hot ? 12 : 7} fill="none" strokeLinecap="round" /></g>; })}
        <Tag x={BX0 + BW / 2} y={y0 - 36} text={hot ? "PANAS MENDADAK" : "PANAS PELAN"} k={ease((u - (hot ? theat : tslow) + 0.1) / 0.25)} bg={hot ? "#e0392b" : "#f08a2c"} />
      </g>
    );
  };
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#ffe9c2" />
      <g transform={`translate(540 800) scale(${0.94 + 0.06 * enter}) translate(-540 -800)`} opacity={enter}>
        <rect x={80} y={280} width={920} height={1130} rx={40} fill="#fff8e6" stroke="#3b2a1c" strokeWidth={14} />
        {row(0, true)}{row(1, false)}
        <Tag x={BX0 + 40} y={ROW(0) + 400} text="KULIT" k={ease((u - 0.3) / 0.25)} />
        <Tag x={BX0 + 600} y={ROW(0) + 400} text="CELAH" k={ease((u - tgap - 0.6) / 0.25)} bg="#2f9b4a" />
        <Tag x={BX0 + 600} y={ROW(1) + 400} text="LENGKET" k={ease((u - tstick - 0.3) / 0.25)} bg="#7a4ec2" />
      </g>
    </svg>
  );
};
