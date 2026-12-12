/* The blocky look's own text (B147, ian 2026-12-12: the ricks hook boxes, one-word white captions and yellow pills looked like the other channels):
   every word sits on a toy brick, a rounded tile in a bright brick colour with studs on its top edge and a darker base, white letters with an ink outline.
   - BlockCaptions: the subtitles, at most 3 words at a time (a sentence end or a pause closes a group) as plain text, white with a dark outline (no brick);
     the spoken word is yellow and grows a little (ian 2026-12-12).
   - BlockTitle: the hook claim at frame 0, a stack of brick rows, the key words on yellow bricks; it leaves when the claim has been said and comes back
     over the last 0.5 s (the loop, B41).
   - BlockTag: a number or a short label on one big brick (a counter, "2X"), tilted, bouncing in on its word.
   Times come from words.json (CapWord). */
import React from "react";
import { useVideoConfig } from "remotion";
import { captionGroups, type CapWord } from "../ricks3/captionLogic.ts";

const BRICKS = ["#e8322a", "#1d78d8", "#26a944", "#f2a623", "#7a5cc8"], KEY = "#ffd23f", INK = "#1a1410", FONT = "Outfit, Arial Black, sans-serif";
const shade = (hex: string, k: number) => { const n = parseInt(hex.slice(1), 16), c = (s: number) => Math.max(0, Math.min(255, Math.round(((n >> s) & 255) * k))); return `rgb(${c(16)},${c(8)},${c(0)})`; };
const twos = (u: number) => Math.floor(u * 15) / 15;   // drawn on twos
/** the drop-in: a brick falls a little, squashes on landing and settles (0..0.3 s) */
const drop = (u: number) => { const s = twos(u); if (s >= 0.3) return { y: 0, sx: 1, sy: 1 }; if (s < 0.1) return { y: -40 * (1 - s / 0.1), sx: 0.9, sy: 1.12 }; const k = Math.sin(((s - 0.1) / 0.2) * Math.PI) * Math.exp(-(s - 0.1) * 6); return { y: 0, sx: 1 + 0.16 * k, sy: 1 - 0.16 * k }; };

export const Brick: React.FC<{ text: string; color: string; size: number; u?: number; tilt?: number; textColor?: string }> = ({ text, color, size, u = 1, tilt = 0, textColor = "#ffffff" }) => {
  const d = drop(u), pad = size * 0.28, stud = size * 0.2;
  return (
    <div style={{ position: "relative", display: "inline-block", transform: `translateY(${d.y}px) rotate(${tilt}deg) scale(${d.sx}, ${d.sy})`, transformOrigin: "50% 100%", margin: `${stud}px ${size * 0.06}px 0` }}>
      <div style={{ position: "absolute", top: -stud * 0.85, left: pad * 0.6, right: pad * 0.6, display: "flex", justifyContent: "space-between" }}>
        {Array.from({ length: Math.max(2, Math.round(text.length / 3)) }, (_, k) => <div key={k} style={{ width: stud * 1.6, height: stud, borderRadius: `${stud * 0.4}px ${stud * 0.4}px 0 0`, background: color, border: `${size * 0.05}px solid ${INK}`, borderBottom: "none" }} />)}
      </div>
      <div style={{ background: color, border: `${size * 0.07}px solid ${INK}`, borderRadius: size * 0.16, boxShadow: `inset 0 ${-size * 0.12}px 0 ${shade(color, 0.72)}, 0 ${size * 0.08}px 0 ${INK}`, padding: `${size * 0.04}px ${pad}px ${size * 0.14}px`,
        fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.05, color: textColor, WebkitTextStroke: `${Math.round(size * 0.1)}px ${INK}`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};

/** the subtitles (ian 2026-12-12: "teks saja", "maksimal 3 kata", then "teks aktif warna kuning saja, dengan efek membesar sedikit"): at most 3 words at a time
    as plain text, white bold letters with a dark outline, no brick; the word being spoken is yellow and grows a little (it pops to 1.12 in 0.1 s), at about 71 %
    of the frame height */
export const BlockCaptions: React.FC<{ words: CapWord[]; t: number; size?: number }> = ({ words, t, size = 80 }) => {
  const { height } = useVideoConfig(), g = captionGroups(words, 3).find((x) => t >= x.a - 0.03 && t < x.b + 0.25);
  if (!g) return null;
  const mine = words.map((w, k) => ({ ...w, k })).filter((w) => w.a >= g.a - 1e-6 && w.a <= g.b + 1e-6);
  const on = [...mine].reverse().find((w) => t >= w.a - 0.02)?.k ?? -1, fit = Math.min(size, Math.floor((0.8 * 1080) / (g.text.replace(/ /g, "").length * 0.8 + (mine.length - 1) * 0.55)));
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top: height * 0.71, transform: "translateY(-50%)", display: "flex", justifyContent: "center", flexWrap: "nowrap", gap: fit * 0.55,
      fontFamily: FONT, fontWeight: 900, fontSize: fit, lineHeight: 1.1, WebkitTextStroke: `${Math.round(fit * 0.12)}px ${INK}`, paintOrder: "stroke fill" }}>
      {mine.map((w) => {
        const grow = w.k === on ? 1 + 0.12 * Math.min(1, Math.max(0, (t - w.a) / 0.1)) : 1;
        return <span key={w.k} style={{ display: "inline-block", color: w.k === on ? KEY : "#ffffff", transform: `scale(${grow})`, transformOrigin: "50% 60%" }}>
          {w.w.replace(/[.,!?;:]+$/, "").toUpperCase()}
        </span>;
      })}
    </div>
  );
};

/** the hook claim: rows of bricks in the top third; rows = [[word, key?], ...] per line */
export const BlockTitle: React.FC<{ rows: [string, boolean?][][]; t: number; alpha: number; size?: number; top?: number }> = ({ rows, t, alpha, size = 96, top = 190 }) => alpha <= 0 ? null : (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.22, opacity: alpha }}>
    {rows.map((row, r) => <div key={r} style={{ display: "flex", justifyContent: "center" }}>
      {row.map(([w, key], k) => <Brick key={k} text={w} color={key ? KEY : BRICKS[(r * 2 + k) % BRICKS.length]} textColor={key ? INK : "#ffffff"} size={size} u={t + 0.3 - r * 0.06 - k * 0.04} tilt={((r + k) % 3 - 1) * 2.5} />)}
    </div>)}
  </div>
);

/** a number or a short label on one big brick, in on its word (from a) until b */
export const BlockTag: React.FC<{ text: string; t: number; a: number; b: number; top?: number; size?: number; color?: string }> = ({ text, t, a, b, top = 430, size = 104, color = KEY }) =>
  t < a - 0.05 || t >= b ? null : (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center" }}>
      <Brick text={text} color={color} textColor={color === KEY ? INK : "#ffffff"} size={size} u={t - (a - 0.05)} tilt={-4} />
    </div>
  );
