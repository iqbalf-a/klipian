/* Ricks character redesign options (ian 2026-12-04: "design ulang karakter terutama rambut, wajah, dan mulut saat berbicara. buatkan dulu beberapa opsinya").
   A still sheet, not used by any video: four options (rows) of eyes, brows and talking mouths, each shown on four new hair styles and as a row of talk shapes
   (the mouth shapes a line of voice cycles through). Drawn on its own canvas so draw.ts stays as it is until ian picks one. */
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";

const INK = "#0d0b10", SKIN = "#fbfaf7", MOUTH_IN = "#3b0f19", TEETH = "#f6f2ea", TONGUE = "#e0707e";
type C = CanvasRenderingContext2D;
const hex = (h: string) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const shade = (h: string, k: number) => { const [r, g, b] = hex(h), t = k < 0 ? 0 : 255, a = Math.abs(k), f = (v: number) => Math.round(v + (t - v) * a); return `rgb(${f(r)},${f(g)},${f(b)})`; };
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- the head: a wide bean, flatter on top; `jaw` stretches the lower half (option D drops the jaw when the mouth opens) ----------
function headPath(c: C, x: number, y: number, W: number, jaw = 0) {
  const rx = W * 0.52, ry = W * 0.47; c.beginPath();
  for (let i = 0; i <= 72; i++) {
    const t = (i / 72) * Math.PI * 2, s = Math.sin(t), k = Math.cos(t), n = s < 0 ? 2.5 : 2.1, ux = Math.sign(k) * Math.pow(Math.abs(k), 2 / n), uy = Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
    const px = x + rx * ux * (1 - 0.08 * Math.max(0, uy) ** 2), py = y + ry * uy * (uy > 0 ? 1 + jaw : 1);
    if (i) c.lineTo(px, py); else c.moveTo(px, py);
  }
  c.closePath();
}
function drawHeadBase(c: C, x: number, y: number, W: number, jaw = 0) {
  headPath(c, x, y, W, jaw); c.fillStyle = SKIN; c.fill();
  c.save(); headPath(c, x, y, W, jaw); c.clip();
  const g = c.createRadialGradient(x - 0.16 * W, y - 0.2 * W, W * 0.3, x - 0.16 * W, y - 0.2 * W, W * 0.82); g.addColorStop(0, "rgba(90,80,130,0)"); g.addColorStop(1, "rgba(90,80,130,.24)");
  c.fillStyle = g; c.fillRect(x - W, y - W, 2 * W, 2 * W); c.restore();
  c.strokeStyle = INK; c.lineWidth = 0.036 * W; headPath(c, x, y, W, jaw); c.stroke();
}

// ---------- hair: one generator, eight cuts. The cap follows the head top, the fringe edge has pointed tufts, darker strands and a light sheen give it texture ----------
type Hair = { name: string; color: string; outer: (a: number) => number; fringe: (u: number) => number; tufts: number; tuftD: number; side: number; curls?: boolean; stubble?: boolean; part?: number };
const HAIRS: Record<string, Hair> = {
  acak: { name: "acak (tousled)", color: "#4a2c1c", outer: (a) => 1.07 + 0.06 * Math.abs(Math.sin(a * 9)), fringe: (u) => -0.42 + 0.06 * Math.sin(u * 4), tufts: 9, tuftD: 0.2, side: 0.12 },
  sapuan: { name: "sapuan samping", color: "#20181a", outer: (a) => 1.06 + 0.08 * Math.max(0, -a), fringe: (u) => -0.7 + 0.42 * ((u + 1) / 2) ** 1.5, tufts: 5, tuftD: 0.2, side: 0.08 },
  tajam: { name: "jabrik", color: "#2a2230", outer: (a) => 1.06 + 0.2 * Math.max(0, Math.cos(a * 7)) ** 3, fringe: () => -0.5, tufts: 6, tuftD: 0.12, side: 0.0 },
  belah: { name: "belah tengah", color: "#3a2416", outer: () => 1.07, fringe: (u) => -0.62 + 0.36 * Math.abs(u) ** 0.8, tufts: 2, tuftD: 0.16, side: 0.3, part: 0 },
  jambul: { name: "jambul", color: "#171419", outer: (a) => 1.05 + 0.5 * Math.exp(-(((a + 0.2) / 0.5) ** 2)), fringe: (u) => -0.7 + 0.12 * (u + 1) / 2, tufts: 2, tuftD: 0.1, side: -0.1 },
  cepak: { name: "cepak", color: "#5a5350", outer: () => 1.02, fringe: () => -0.6, tufts: 0, tuftD: 0, side: -0.05, stubble: true },
  keriting: { name: "keriting", color: "#2b1b14", outer: () => 1.12, fringe: (u) => -0.5 + 0.05 * Math.cos(u * 9), tufts: 0, tuftD: 0, side: 0.1, curls: true },
  undercut: { name: "undercut", color: "#6b3a1e", outer: (a) => 1.06 + 0.12 * Math.exp(-((a / 0.6) ** 2)), fringe: (u) => -0.56 + 0.18 * Math.max(0, u), tufts: 3, tuftD: 0.18, side: -0.2 },
};
function drawHair(c: C, x: number, y: number, W: number, h: Hair) {
  const rx = W * 0.52, ry = W * 0.47, P = (u: number, v: number): [number, number] => [x + u * rx, y + v * ry];
  const pts: [number, number][] = [];
  // the outer contour over the top, from the left temple to the right temple (a = 0 is straight up)
  for (let i = 0; i <= 40; i++) { const a = -1.75 + (3.5 * i) / 40, r = h.outer(a); pts.push(P(Math.sin(a) * r, Math.min(h.side, -Math.cos(a) * r))); }
  pts.push(P(0.97, h.side - 0.04));
  // the fringe edge from right to left with pointed tufts hanging down
  const N = Math.max(1, h.tufts), steps = Math.max(12, N * 4);
  for (let i = 0; i <= steps; i++) { const u = 0.93 - (1.86 * i) / steps, f = h.fringe(u), tip = h.tufts ? Math.max(0, Math.sin((i / steps) * N * Math.PI)) ** 2 * h.tuftD * (0.7 + 0.6 * rnd(i + N)) : 0; pts.push(P(u, f + tip)); }
  pts.push(P(-0.97, h.side - 0.04));
  c.save(); c.lineJoin = c.lineCap = "round"; c.beginPath(); pts.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py))); c.closePath();
  c.fillStyle = h.color; c.fill(); c.strokeStyle = INK; c.lineWidth = 0.032 * W; c.stroke();
  c.clip();
  // texture: darker strands that flow to the fringe, a light sheen on the side facing the light, stubble for the short cut
  c.strokeStyle = shade(h.color, -0.45); c.lineWidth = 0.016 * W;
  for (let i = 0; i < 9; i++) { const u = -0.8 + i * 0.2 + 0.05 * rnd(i), [sx, sy] = P(u * 0.7, -1.05), [ex, ey] = P(u, h.fringe(u) + 0.05); c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo((sx + ex) / 2 + 0.06 * W, (sy + ey) / 2, ex, ey); c.stroke(); }
  c.strokeStyle = shade(h.color, 0.35); c.lineWidth = 0.022 * W; c.beginPath(); const [a0, b0] = P(-0.62, -0.62), [a1, b1] = P(-0.1, -0.92); c.moveTo(a0, b0); c.quadraticCurveTo(a0 + 0.05 * W, b1, a1, b1); c.stroke();
  if (h.stubble) { c.fillStyle = shade(h.color, -0.4); for (let i = 0; i < 40; i++) { const [sx, sy] = P(-0.85 + 1.7 * rnd(i), -0.95 + 0.35 * rnd(i + 50)); c.fillRect(sx, sy, 0.012 * W, 0.012 * W); } }
  if (h.part !== undefined) { c.strokeStyle = INK; c.lineWidth = 0.014 * W; c.beginPath(); const [px, py] = P(h.part, -1.05); c.moveTo(px, py); c.quadraticCurveTo(px + 0.02 * W, py + 0.2 * W, px, y + h.fringe(0) * ry); c.stroke(); }
  c.restore();
  if (h.curls) { c.strokeStyle = INK; c.lineWidth = 0.028 * W; for (let i = 0; i < 11; i++) { const a = -1.6 + (3.2 * i) / 10, [cx, cy] = P(Math.sin(a) * 1.08, -Math.cos(a) * 1.04); c.fillStyle = shade(h.color, i % 2 ? 0 : 0.12); c.beginPath(); c.arc(cx, cy, 0.11 * W, 0, 7); c.fill(); c.stroke(); } }
}

// ---------- eyes and brows, one style per option --------------------------------------------------------------------------------------------
type Mood = "neutral" | "talk" | "angry" | "surprise" | "skeptic";
type Style = "A" | "B" | "C" | "D";
function drawEyes(c: C, x: number, y: number, W: number, s: Style, mood: Mood, look = 0) {
  const ey = y - 0.02 * W, ex = 0.16 * W, ang = mood === "angry" ? 16 : mood === "skeptic" ? 0 : mood === "surprise" ? -10 : 0, lift = mood === "surprise" ? 0.06 : 0;
  for (const side of [-1, 1] as const) {
    const cx = x + side * ex, sk = mood === "skeptic" && side === 1;
    c.save(); c.lineCap = "round"; c.fillStyle = INK; c.strokeStyle = INK;
    if (s === "A" || s === "D") {
      const lid = mood === "angry" ? 0.35 : mood === "skeptic" ? (side === -1 ? 0.45 : 0) : mood === "surprise" ? -0.2 : 0.18;   // how much of the oval the lid covers
      const ow = 0.068 * W, oh = 0.092 * W, top = ey - oh + 2 * oh * Math.max(0, lid);
      c.save(); c.beginPath(); c.rect(cx - W, top, 2 * W, W); c.clip(); c.beginPath(); c.ellipse(cx + look * 0.02 * W, ey, ow, oh, 0, 0, 7); c.fill(); c.restore();
      if (s === "D") { c.fillStyle = "#fff"; c.beginPath(); c.arc(cx + look * 0.02 * W + 0.022 * W, Math.max(top + 0.03 * W, ey - 0.035 * W), 0.016 * W, 0, 7); c.fill(); }
      // the brow lies on the lid (A: a plain bar, D: a tapered wedge)
      c.fillStyle = INK; c.translate(cx, top - 0.012 * W - (sk ? 0.07 * W : 0) - lift * W); c.rotate(((sk ? -14 : ang) * -side * Math.PI) / 180);
      if (s === "A") { c.lineWidth = 0.07 * W; c.beginPath(); c.moveTo(-0.115 * W, 0); c.lineTo(0.115 * W, 0); c.stroke(); }
      else { c.beginPath(); c.moveTo(-side * 0.13 * W, -0.03 * W); c.quadraticCurveTo(0, -0.07 * W, side * 0.13 * W, -0.015 * W); c.lineTo(side * 0.12 * W, 0.025 * W); c.quadraticCurveTo(0, -0.005 * W, -side * 0.13 * W, 0.03 * W); c.closePath(); c.fill(); }
    } else if (s === "B") {
      const r = mood === "surprise" ? 0.115 : 0.095, lid = mood === "angry" ? 0.4 : mood === "skeptic" && side === -1 ? 0.5 : 0;
      c.fillStyle = "#fff"; c.lineWidth = 0.022 * W; c.beginPath(); c.ellipse(cx, ey, r * W, r * 1.15 * W, 0, 0, 7); c.fill(); c.stroke();
      c.save(); c.beginPath(); c.ellipse(cx, ey, r * W, r * 1.15 * W, 0, 0, 7); c.clip(); c.fillStyle = INK; c.beginPath(); c.arc(cx + look * 0.03 * W + 0.012 * W, ey + 0.01 * W, (mood === "surprise" ? 0.035 : 0.055) * W, 0, 7); c.fill();
      c.fillStyle = "#fff"; c.beginPath(); c.arc(cx + look * 0.03 * W + 0.03 * W, ey - 0.012 * W, 0.016 * W, 0, 7); c.fill();
      if (lid > 0) { c.fillStyle = SKIN; c.fillRect(cx - W, ey - r * 1.15 * W - 1, 2 * W, 2 * r * 1.15 * W * lid); c.strokeStyle = INK; c.lineWidth = 0.022 * W; c.beginPath(); c.moveTo(cx - r * W, ey - r * 1.15 * W + 2 * r * 1.15 * W * lid); c.lineTo(cx + r * W, ey - r * 1.15 * W + 2 * r * 1.15 * W * lid); c.stroke(); }
      c.restore();
      c.translate(cx, ey - 0.19 * W - lift * W - (sk ? 0.05 * W : 0)); c.rotate(((sk ? -14 : ang) * -side * Math.PI) / 180); c.lineWidth = 0.045 * W; c.beginPath(); c.moveTo(-0.1 * W, 0.015 * W); c.quadraticCurveTo(0, -0.03 * W, 0.1 * W, 0.015 * W); c.stroke();
    } else {
      const r = mood === "surprise" ? 0.06 : 0.048; c.beginPath(); c.arc(cx + look * 0.02 * W, ey, r * W, 0, 7); c.fill();
      c.fillStyle = "#fff"; c.beginPath(); c.arc(cx + look * 0.02 * W + 0.016 * W, ey - 0.016 * W, 0.013 * W, 0, 7); c.fill();
      c.translate(cx, ey - 0.15 * W - lift * W - (sk ? 0.05 * W : 0)); c.rotate(((sk ? -14 : ang) * -side * Math.PI) / 180); c.lineWidth = 0.03 * W; c.beginPath(); c.moveTo(-0.085 * W, 0.012 * W); c.quadraticCurveTo(0, -0.025 * W, 0.085 * W, 0.012 * W); c.stroke();
    }
    c.restore();
  }
}

// ---------- mouths: the talk shapes (visemes) a line of voice cycles through, per option ---------------------------------------------------------
type Vis = "M" | "A" | "E" | "O" | "U" | "shout" | "smile";
const OPEN: Record<Vis, number> = { M: 0, A: 1, E: 0.45, O: 0.8, U: 0.4, shout: 1.5, smile: 0.2 };
function drawMouth(c: C, x: number, y: number, W: number, s: Style, v: Vis) {
  const k = s === "A" ? 0.8 : s === "B" ? 1.25 : 1, mx = x + (s === "A" || s === "D" ? 0.06 : 0) * W, my = y + 0.24 * W + (s === "D" ? OPEN[v] * 0.03 * W : 0);
  c.save(); c.translate(mx, my); c.scale(k * W, k * W); c.lineJoin = c.lineCap = "round"; c.strokeStyle = INK; c.fillStyle = MOUTH_IN;
  const teeth = s !== "C", both = s === "B" || v === "E" || v === "shout";
  const fillIn = (path: () => void) => {
    path(); c.fillStyle = s === "C" ? INK : MOUTH_IN; c.fill();
    if (s !== "C") { c.save(); path(); c.clip();
      if (teeth) { c.fillStyle = TEETH; c.fillRect(-0.4, -0.3, 0.8, v === "E" ? 0.05 : 0.04); if (both) c.fillRect(-0.4, (v === "E" ? 0.035 : 0.3) - 0.04, 0.8, 0.3); }
      if (v !== "E") { c.fillStyle = TONGUE; c.beginPath(); c.ellipse(0, 0.3, 0.09, 0.07, 0, 0, 7); c.fill(); }
      if (teeth) { c.strokeStyle = "rgba(0,0,0,.35)"; c.lineWidth = 0.006; c.beginPath(); for (let i = -4; i <= 4; i++) { c.moveTo(i * 0.04, -0.3); c.lineTo(i * 0.04, 0.3); } c.stroke(); }
      c.restore(); }
    path(); c.strokeStyle = INK; c.lineWidth = 0.022; c.stroke();
  };
  const top = (w: number) => -0.035 + 0 * w;
  if (v === "M") { c.lineWidth = 0.035; c.beginPath(); c.moveTo(-0.07, 0); c.quadraticCurveTo(0, 0.012, 0.07, -0.006); c.stroke(); }
  else if (v === "smile") { c.fillStyle = INK; c.beginPath(); c.moveTo(-0.15, -0.03); c.quadraticCurveTo(0, 0.13, 0.15, -0.03); c.quadraticCurveTo(0, 0.04, -0.15, -0.03); c.fill(); }
  else if (v === "O") fillIn(() => { c.beginPath(); c.ellipse(0, 0.03, 0.07, 0.085, 0, 0, 7); });
  else if (v === "U") fillIn(() => { c.beginPath(); c.ellipse(0, 0.01, 0.05, 0.05, 0, 0, 7); });
  else if (v === "E") fillIn(() => { c.beginPath(); c.moveTo(-0.16, top(0)); c.quadraticCurveTo(0, -0.06, 0.16, top(0)); c.quadraticCurveTo(0.12, 0.09, 0, 0.09); c.quadraticCurveTo(-0.12, 0.09, -0.16, top(0)); c.closePath(); });
  else { const w = v === "shout" ? 0.2 : 0.14, h = v === "shout" ? 0.3 : 0.17; fillIn(() => { c.beginPath(); c.moveTo(-w, -0.035); c.quadraticCurveTo(0, -0.06, w, -0.035); c.quadraticCurveTo(w * 0.95, h, 0, h); c.quadraticCurveTo(-w * 0.95, h, -w, -0.035); c.closePath(); }); }
  c.restore();
}

const MOOD_MOUTH: Record<Mood, Vis> = { neutral: "M", talk: "A", angry: "shout", surprise: "O", skeptic: "smile" };
function drawFigure(c: C, x: number, y: number, W: number, s: Style, hair: Hair, mood: Mood, v?: Vis, shirt = "#c0392b") {
  const vis = v ?? MOOD_MOUTH[mood], jaw = s === "D" ? OPEN[vis] * 0.06 : 0;
  // the shoulders under the head, for context
  c.save(); c.fillStyle = shirt; c.strokeStyle = INK; c.lineWidth = 0.03 * W; c.beginPath(); c.moveTo(x - 0.32 * W, y + 1.05 * W); c.bezierCurveTo(x - 0.34 * W, y + 0.35 * W, x + 0.34 * W, y + 0.35 * W, x + 0.32 * W, y + 1.05 * W); c.closePath(); c.fill(); c.stroke(); c.restore();
  drawHeadBase(c, x, y, W, jaw); drawHair(c, x, y, W, hair); drawEyes(c, x, y, W, s, mood, mood === "talk" ? 0.6 : mood === "skeptic" ? 0.8 : 0); drawMouth(c, x, y, W, s, vis);
}

const OPTIONS: { s: Style; title: string; lines: string[]; hairs: string[]; shirts: string[] }[] = [
  { s: "A", title: "A. Tegas kecil", lines: ["mata oval di bawah alis balok", "tebal, mulut kecil miring ke", "samping, gigi atas saat bicara"], hairs: ["acak", "sapuan", "cepak", "keriting"], shirts: ["#c0392b", "#2e6db4", "#3d8b5a", "#d98a1f"] },
  { s: "B", title: "B. Ekspresif", lines: ["mata putih + pupil + kilau,", "alis lengkung, mulut lebar", "gigi atas-bawah + lidah"], hairs: ["jambul", "belah", "tajam", "acak"], shirts: ["#7a4fb0", "#d9534f", "#2a8c8c", "#e0b020"] },
  { s: "C", title: "C. Bersih", lines: ["mata titik + kilau, alis tipis", "melengkung, mulut bentuk hitam", "polos (terbaca di layar kecil)"], hairs: ["undercut", "keriting", "sapuan", "belah"], shirts: ["#3a7bd5", "#c96b2c", "#4d4d6b", "#b8324f"] },
  { s: "D", title: "D. Tegas + rahang hidup", lines: ["seperti A + alis runcing, kilau", "mata, rahang turun saat mulut", "terbuka (kepala ikut memanjang)"], hairs: ["tajam", "jambul", "undercut", "acak"], shirts: ["#2f7d4f", "#a8322d", "#305a9c", "#8a5a2b"] },
];
const MOODS: Mood[] = ["neutral", "talk", "angry", "surprise"];
const MOOD_ID: Record<Mood, string> = { neutral: "diam", talk: "bicara", angry: "marah", surprise: "kaget", skeptic: "curiga" };
const VISES: Vis[] = ["M", "A", "E", "O", "U", "smile"];

export const FACE_OPTIONS_SIZE = { width: 2400, height: 2360 };
export const RicksFaceOptions: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext("2d")!, { width, height } = FACE_OPTIONS_SIZE;
    c.fillStyle = "#e9ece4"; c.fillRect(0, 0, width, height);
    c.fillStyle = INK; c.font = "800 54px Outfit, Arial"; c.fillText("Opsi wajah, rambut, mulut bicara (ricks)", 40, 80);
    c.font = "500 30px Outfit, Arial"; c.fillStyle = "#555"; c.fillText("4 kepala besar = diam / bicara / marah / kaget, tiap kepala rambut lain.   Baris kecil = bentuk mulut saat bicara: M  A  E  O  U  senyum", 40, 125);
    OPTIONS.forEach((o, r) => {
      const y0 = 170 + r * 545; c.fillStyle = r % 2 ? "#f3f1ea" : "#dfe7d6"; c.fillRect(20, y0, width - 40, 525);
      c.fillStyle = INK; c.font = "900 46px Outfit, Arial"; c.fillText(o.title, 50, y0 + 70); c.font = "500 27px Outfit, Arial"; c.fillStyle = "#333"; o.lines.forEach((l, i) => c.fillText(l, 50, y0 + 125 + i * 38));
      MOODS.forEach((m, i) => { const x = 560 + i * 300, y = y0 + 210; drawFigure(c, x, y, 230, o.s, HAIRS[o.hairs[i]], m, undefined, o.shirts[i]);
        c.fillStyle = "#333"; c.font = "600 24px Outfit, Arial"; c.textAlign = "center"; c.fillText(`${MOOD_ID[m]} · ${HAIRS[o.hairs[i]].name}`, x, y0 + 505); c.textAlign = "left"; });
      VISES.forEach((v, i) => { const x = 1780 + (i % 3) * 190, y = y0 + 120 + Math.floor(i / 3) * 245; drawFigure(c, x, y, 140, o.s, HAIRS[o.hairs[0]], "talk", v, o.shirts[0]);
        c.fillStyle = INK; c.font = "800 26px Outfit, Arial"; c.textAlign = "center"; c.fillText(v === "smile" ? "senyum" : v, x, y + 145); c.textAlign = "left"; });
    });
  }, []);
  return <AbsoluteFill><canvas ref={ref} width={FACE_OPTIONS_SIZE.width} height={FACE_OPTIONS_SIZE.height} /></AbsoluteFill>;
};
