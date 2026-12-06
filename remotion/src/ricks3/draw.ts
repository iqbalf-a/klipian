/* Ricks flat 2D (2026-11-30, ian: "karakternya simple bukan 3d, flat stickman. mata hanya alis garis dan bulatan").
   A canvas-2D drawing of one flat person, to the numbers in out/ricks-reference-spec.md `## Measured`. Nothing here comes from drawStick, drawFace
   or the old Outfit type. Erasable TypeScript only (no enums, no parameter properties) so the same file runs in Node and is inlined into a page.
   Every size is a multiple of W, the white interior width of the head (1.0 = one head width). */
export type EyeShape = "bar" | "dot" | "ring" | "arc" | "line";
export type MouthShape = "line" | "smirk" | "talk" | "shout" | "grin" | "o" | "E" | "U";   // talk = the open "a"; E, U and o are the other vowels (B97)
export type Brow = { angle: number; lift: number };
/** B97 brow shapes of the ricks face (options sheet `RicksBrowSheet`) */
export type BrowStyle = "garis" | "lurus" | "lengkung" | "kacang" | "pendek" | "tebal";   // angle in degrees (+ = the inner end drops: angry), lift in W (+ = up)
export type Face = { eyeL: EyeShape; eyeR: EyeShape; lidL: number; lidR: number; tiltL: number; tiltR: number; browL: Brow; browR: Brow; mouth: { shape: MouthShape; x: number; tilt?: number }; look: { x: number; y: number }; sweat?: boolean; turn?: number; tilt?: number; hatTilt?: number };   // turn -1..1 (+ = faces the viewer's right), tilt = head tilt in degrees about the neck (+ = clockwise)
export type Hat = "beanie" | "tophat" | "bowler" | "helmet" | "ranger" | "headset" | "chef" | "cap" | "bandana" | "caping" | "peci" | "hardhat" | "police";   // B120: caping (a farmer's cone), peci (a black songkok), hardhat (a builder's helmet), police (a peaked cap)
export type Person = {
  skin: string; hair: "bald" | "short" | "long" | "bun" | "fringe" | "curly" | HairCut; hairColor: string; hat?: Hat; hatColor?: string; hatColor2?: string;
  shirt: string; shirt2: string; garment: Garment; pants: string; shoe: string; /** B120: who the person is (src/ricks3/roles.ts): it decides the garment, hat, hair and extras */ role?: string; /** B120: a tie (its colour) */ tie?: string; /** B120: an ID card on a lanyard (the lanyard colour) */ idcard?: string;
  build: "slim" | "normal" | "round"; mustache?: boolean; beard?: boolean; glasses?: boolean; scarf?: string; badge?: boolean; patch?: string; headAspect?: number; /** B121: the face parts of the ricks face, who the person is (the expression is the Face): the jaw, the eyes' size, spacing and height, resting lids, the mouth width, a mark, stubble (no nose: ian 2026-12-06) */ head?: HeadShape; eyeSize?: number; eyeGap?: number; eyeHigh?: number; lids?: number; mouthW?: number; mark?: Mark; stubble?: boolean; /** B90: "ricks" = the reference face: a wider, flatter-topped head (not a circle), big oval eyes with a thick brow touching them */ face?: "ricks"; brow?: BrowStyle; backpack?: string; hem?: string; rag?: string; grime?: boolean;
};
/** B97 (ian 2026-12-04, option D): the new cuts of the ricks face, drawn as a cap with pointed tufts, darker strands and a light sheen */
/** B120: tee = a t-shirt, overall = a bib overall over the shirt, koko = baju koko (a band collar and an embroidered placket), service = a service uniform (collar flaps,
    shoulder straps, two flap pockets, a name tag), school = a school shirt (collar, a pocket with the school badge); "uniform" is the old plain button shirt */
export type Garment = "buttons" | "vest" | "dress" | "apron" | "uniform" | "jacket" | "tee" | "overall" | "koko" | "service" | "school";
/** B121: the jaw of the ricks head (the top, where the hair sits, stays): bulat = the default, kotak = a square jaw, lancip = a pointed chin, lebar = full cheeks, lonjong = a long chin */
export type HeadShape = "bulat" | "kotak" | "lancip" | "lebar" | "lonjong";
/** B121: tahi = a mole on the cheek, bintik = freckles, lesung = dimples by the mouth, codet = a slit through one brow */
export type Mark = "tahi" | "bintik" | "lesung" | "codet";
export type HairCut = "acak" | "sapuan" | "jabrik" | "belah" | "jambul" | "cepak" | "keriting" | "undercut";
export type Leg = [number, number, number, number];   // knee x, knee y, foot x, foot y in W from the hip centre (x absolute, y down)
export type Pose = { breath?: number; lArm: [number, number, number, number]; rArm: [number, number, number, number]; legs: "stand" | "wide" | "step"; lean?: number; turn?: number; leg?: [Leg, Leg]; /** B118: 0 = the knee is a soft control point (standing, walking), 1 = the leg goes through its knee (a crouch, a sit) */ bend?: number; prop?: "cup" | "paper" | "wrench" | "helmet"; propL?: "cup" | "paper" | "wrench" | "helmet" };   // turn = body turn -1..1 (moves the costume centre line)   // lean = body lean in degrees about the hips (+ = clockwise, top to the right)   // arm = [elbow x, elbow y, hand x, hand y] in W from the shoulder, x positive = away from the body
export type Light = { x: number; y: number };   // the direction TO the light (unit)

const INK = "#0d0b10", OUT = 0.03, LIMB = 0.068;
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const shade = (h: string, k: number) => { const [r, g, b] = rgb(h), t = k < 0 ? 0 : 255, a = Math.abs(k); const f = (v: number) => Math.round(v + (t - v) * a); return `rgb(${f(r)},${f(g)},${f(b)})`; };
const rndF = (i: number) => { const v = Math.sin(i * 91.7 + 13.3) * 43758.5453; return v - Math.floor(v); };
const rr = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

export const FACES: Record<string, Face> = {
  deadpan: { eyeL: "bar", eyeR: "bar", lidL: 0.2, lidR: 0.2, tiltL: 0, tiltR: 0, browL: { angle: 0, lift: 0 }, browR: { angle: 0, lift: 0 }, mouth: { shape: "line", x: 0.02 }, look: { x: 0.2, y: 0 } },
  skeptical: { eyeL: "bar", eyeR: "bar", lidL: 0.5, lidR: 0, tiltL: 4, tiltR: -3, browL: { angle: 8, lift: -0.01 }, browR: { angle: -14, lift: 0.07 }, mouth: { shape: "smirk", x: 0.07, tilt: -8 }, look: { x: 0.55, y: 0 } },
  shocked: { eyeL: "ring", eyeR: "ring", lidL: 0, lidR: 0, tiltL: 0, tiltR: 0, browL: { angle: -10, lift: 0.09 }, browR: { angle: -10, lift: 0.09 }, mouth: { shape: "o", x: 0 }, look: { x: 0, y: 0.05 }, sweat: true },
  grin: { eyeL: "arc", eyeR: "arc", lidL: 0, lidR: 0, tiltL: 0, tiltR: 0, browL: { angle: -6, lift: 0.03 }, browR: { angle: -6, lift: 0.03 }, mouth: { shape: "grin", x: 0 }, look: { x: 0, y: 0 } },
  angry: { eyeL: "bar", eyeR: "bar", lidL: 0.2, lidR: 0.2, tiltL: 10, tiltR: -10, browL: { angle: 16, lift: -0.02 }, browR: { angle: 16, lift: -0.02 }, mouth: { shape: "shout", x: 0 }, look: { x: 0, y: 0 } },
};

const hp = (c: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, R = false, jaw = 0, shape: HeadShape = "bulat") => { for (let i = 0; i <= 64; i++) { const t = (i / 64) * Math.PI * 2, sn = Math.sin(t), cs = Math.cos(t), n = R ? (sn < 0 ? 2.5 : shape === "kotak" ? 3.4 : 2.15) : 2, ux = R ? Math.sign(cs) * Math.pow(Math.abs(cs), 2 / n) : cs, uy = R ? Math.sign(sn) * Math.pow(Math.abs(sn), 2 / n) : sn, lo = Math.max(0, uy);
  const wx = shape === "lancip" ? 1 - 0.3 * lo ** 1.6 : shape === "lebar" ? 1 + 0.09 * Math.sin(Math.PI * Math.min(1, lo * 1.15)) : shape === "lonjong" ? 1 - 0.1 * lo ** 2 : 1, wy = shape === "lonjong" ? 1.16 : shape === "lancip" ? 1.06 : 1;   // B121: the jaw
  (i ? c.lineTo : c.moveTo).call(c, x + rx * ux * wx * (1 - 0.1 * Math.pow(Math.max(0, (uy + 0.35) / 1.35), 2)), y + ry * uy * (uy > 0 ? (1 + jaw) * wy : 1)); } c.closePath(); };
/** the head: its centre (x, y), the interior width W. Draws skin, shading, hair, face, hat. */
export function drawHead(c: CanvasRenderingContext2D, x: number, y: number, W: number, p: Person, f: Face, light: Light) {
  const lw = OUT * W * 1.15, asp = p.headAspect ?? 0.95, rx = W / 2 + lw / 2, ry = (W * asp) / 2 + lw / 2;
  const R = p.face === "ricks", hs = R ? p.head ?? "bulat" : "bulat", up = R ? (p.eyeHigh ?? 0) * 0.05 * W : 0, eyeY = y + (W * asp) / 2 - 0.5 * W - up, ex = (R ? 0.135 * (p.eyeGap ?? 1) : 0.15) * W, jaw = R ? (MOUTH_OPEN[f.mouth.shape] ?? 0) * 0.06 : 0;   // B97: the jaw drops with the mouth   // the eye centre is 0.5 W above the chin line of the white
  c.save(); c.lineCap = c.lineJoin = "round";
  if (f.tilt) { const ny = y + 0.45 * W; c.translate(x, ny); c.rotate((f.tilt * Math.PI) / 180); c.translate(-x, -ny); }
  const T = f.turn ?? 0, tsg = Math.sign(T), ta = Math.abs(T), ecx = (side: number) => x + T * 0.19 * W + side * ex * (side === tsg ? 1 - 0.1 * ta : 1 + 0.1 * ta), esc = (side: number) => (side === tsg ? 1 - 0.3 * ta : 1);   // the far eye is narrower and nearer the edge
  if (p.hair === "long") { c.fillStyle = p.hairColor; c.strokeStyle = INK; c.lineWidth = lw; c.beginPath(); c.moveTo(x - rx * 1.05, y - ry * 0.1); c.quadraticCurveTo(x - rx * 1.16, y + ry * 0.7, x - rx * 0.9, y + ry * 0.82); c.lineTo(x + rx * 0.9, y + ry * 0.82); c.quadraticCurveTo(x + rx * 1.16, y + ry * 0.7, x + rx * 1.05, y - ry * 0.1); c.closePath(); c.fill(); c.stroke(); }   // the back of long hair, behind the head
  c.beginPath(); hp(c, x, y, rx, ry, R, jaw, hs); c.fillStyle = p.skin; c.fill();
  c.save(); c.beginPath(); hp(c, x, y, rx, ry, R, jaw, hs); c.clip();   // soft shading: a crescent on the side away from the light, no hard edge
  const g = c.createRadialGradient(x + light.x * 0.34 * W, y + light.y * 0.34 * W, W * 0.3, x + light.x * 0.34 * W, y + light.y * 0.34 * W, W * 0.8);   // B118 b: a rounder head (from 0.42 W, .26 before)
  g.addColorStop(0, "rgba(70,55,110,0)"); g.addColorStop(1, "rgba(70,55,110,.34)"); c.fillStyle = g; c.fillRect(x - W, y - W, 2 * W, 2 * W); c.restore();
  c.strokeStyle = INK; c.lineWidth = lw; c.beginPath(); hp(c, x, y, rx, ry, R, jaw, hs); c.stroke();
  drawHair(c, x, y, W, asp, p, lw, f.turn ?? 0);
  if (p.beard) { c.fillStyle = p.hairColor; c.strokeStyle = INK; c.lineWidth = lw * 0.9; c.save(); c.beginPath(); hp(c, x, y, rx, ry, R, 0, hs); c.clip(); c.beginPath(); c.moveTo(x - rx * 1.1, y + ry * 0.35); c.quadraticCurveTo(x - rx * 0.5, y + ry * 0.66, x, y + ry * 0.64); c.quadraticCurveTo(x + rx * 0.5, y + ry * 0.66, x + rx * 1.1, y + ry * 0.35); c.lineTo(x + rx * 1.1, y + ry * 1.3); c.lineTo(x - rx * 1.1, y + ry * 1.3); c.closePath(); c.fill(); c.restore(); c.beginPath(); c.moveTo(x - rx * 0.95, y + ry * 0.35); c.quadraticCurveTo(x - rx * 0.5, y + ry * 0.66, x, y + ry * 0.64); c.quadraticCurveTo(x + rx * 0.5, y + ry * 0.66, x + rx * 0.95, y + ry * 0.35); c.stroke(); }
  // ---- face ----
  const fx = (k: number) => x + T * k * W;   // a point of the face moves with the head turn
  if (R && p.stubble) { c.save(); c.beginPath(); hp(c, x, y, rx, ry, R, jaw, hs); c.clip(); const sy = eyeY + up + 0.15 * W, sg = c.createLinearGradient(0, sy, 0, sy + 0.08 * W); sg.addColorStop(0, "rgba(60,52,80,0)"); sg.addColorStop(1, "rgba(60,52,80,.17)"); c.fillStyle = sg; c.beginPath(); c.moveTo(x - rx * 1.2, sy - 0.1 * W); c.quadraticCurveTo(fx(0.2), sy + 0.02 * W, x + rx * 1.2, sy - 0.1 * W); c.lineTo(x + rx * 1.2, y + ry * 2); c.lineTo(x - rx * 1.2, y + ry * 2); c.closePath(); c.fill();
    c.fillStyle = "rgba(40,34,56,.32)"; for (let i = 0; i < 46; i++) { const a = rndF(i) * 2 - 1, b = rndF(i + 91); c.beginPath(); c.arc(fx(0.2) + a * rx * 0.95, sy + 0.05 * W + b * (ry * 0.8), 0.007 * W, 0, 7); c.fill(); } c.restore(); }   // B121: a shaved jaw, a shadow with fine dots
  if (R && p.mark === "bintik") { c.fillStyle = "rgba(176,112,74,.6)"; for (const s of [-1, 1]) for (const [dx, dy] of [[0, 0], [0.05, 0.03], [-0.045, 0.035], [0.012, 0.06]]) { c.beginPath(); c.arc(ecx(s) + s * dx * W, eyeY + 0.11 * W + dy * W, 0.012 * W, 0, 7); c.fill(); } }
  if (R && p.mark === "tahi") { c.fillStyle = "#3a2622"; c.beginPath(); c.arc(fx(0.2) + 0.2 * W, eyeY + up + 0.2 * W, 0.018 * W, 0, 7); c.fill(); }
  const eye = (side: -1 | 1, shape: EyeShape, lid: number, tilt: number) => {
    const cx = ecx(side), ow = (R ? 0.135 : 0.1) * W * esc(side), oh = (R ? 0.165 : 0.125) * W, ly = eyeY - oh / 2 + lid * oh * 0.5, lx = f.look.x * 0.03 * W, lyy = f.look.y * 0.03 * W;
    c.fillStyle = INK; c.strokeStyle = INK;
    if (shape === "bar") {
      c.save(); c.beginPath(); c.rect(cx - W, ly, 2 * W, W); c.clip(); c.beginPath(); c.ellipse(cx + lx, eyeY + lyy, ow / 2, oh / 2, 0, 0, 7); c.fill(); c.restore();   // the oval shows only below the lid bar
      c.save(); c.translate(cx, ly); c.rotate((tilt * side * Math.PI) / 180); c.lineWidth = 0.035 * W; c.beginPath(); c.moveTo(-0.09 * W, 0); c.lineTo(0.09 * W, 0); c.stroke(); c.restore();
    } else if (shape === "dot") { c.beginPath(); if (R) c.ellipse(cx + lx, eyeY + lyy, 0.06 * W * esc(side), 0.078 * W, 0, 0, 7); else c.arc(cx + lx, eyeY + lyy, 0.05 * W, 0, 7); c.fill(); }
    else if (shape === "ring") { c.fillStyle = "#fff"; c.lineWidth = 0.03 * W; c.beginPath(); c.arc(cx, eyeY, 0.11 * W, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(cx + lx * 1.6, eyeY + lyy * 1.6, 0.04 * W, 0, 7); c.fill(); }
    else if (shape === "arc") { c.lineWidth = 0.04 * W; c.beginPath(); c.arc(cx, eyeY + 0.03 * W, 0.085 * W, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); }
    else { c.lineWidth = 0.036 * W; c.beginPath(); c.moveTo(cx - 0.085 * W, eyeY); c.lineTo(cx + 0.085 * W, eyeY); c.stroke(); }
  };
  if (R) { const es = p.eyeSize ?? 1, rl = p.lids ?? 0; eyeD(c, ecx(-1), eyeY, W, -1, f.eyeL, Math.min(0.62, f.lidL + rl), f.browL, f.look, esc(-1), p.brow, es); eyeD(c, ecx(1), eyeY, W, 1, f.eyeR, Math.min(0.62, f.lidR + rl), f.browR, f.look, esc(1), p.brow, es);
    if (p.mark === "codet") { c.save(); c.strokeStyle = p.skin; c.lineWidth = 0.028 * W; c.lineCap = "butt"; const bx = ecx(1) + 0.035 * W * esc(1), by = eyeY - 0.092 * W * es - 0.05 * W; c.beginPath(); c.moveTo(bx - 0.03 * W, by - 0.07 * W); c.lineTo(bx + 0.02 * W, by + 0.06 * W); c.stroke(); c.restore(); }   // B121: a slit through the brow
}
  else { eye(-1, f.eyeL, f.lidL, f.tiltL); eye(1, f.eyeR, f.lidR, f.tiltR); }
  // the brow: a plain bar. B90 (the reference face): a thick bar lying directly on the eye (touching it), the expression is the angle and a small lift, the lid pulls it down
  const brow = (side: -1 | 1, b: Brow, lid: number) => { c.save(); if (R) { c.translate(ecx(side), eyeY - 0.098 * W - b.lift * W * 0.4 + lid * 0.035 * W); c.rotate((b.angle * -side * Math.PI) / 180); c.lineWidth = 0.075 * W; c.strokeStyle = INK; c.beginPath(); c.moveTo(-0.115 * W * esc(side), 0); c.lineTo(0.115 * W * esc(side), 0); c.stroke(); c.restore(); return; }
    c.translate(ecx(side) + side * (0.13 - ex / W) * W * esc(side), eyeY - 0.2 * W - b.lift * W); c.rotate((b.angle * -side * Math.PI) / 180); c.lineWidth = 0.038 * W; c.strokeStyle = INK; c.beginPath(); c.moveTo(-0.095 * W * esc(side), 0); c.lineTo(0.095 * W * esc(side), 0); c.stroke(); c.restore(); };
  if (!R) { brow(-1, f.browL, f.lidL); brow(1, f.browR, f.lidR); }
  if (p.glasses) { c.strokeStyle = INK; c.lineWidth = 0.018 * W; for (const s of [-1, 1]) { c.beginPath(); c.arc(ecx(s), eyeY, 0.125 * W * esc(s), 0, 7); c.stroke(); } c.beginPath(); c.moveTo(ecx(-1) + 0.125 * W * esc(-1), eyeY); c.lineTo(ecx(1) - 0.125 * W * esc(1), eyeY); c.stroke(); }
  // mouth: 24 % W below the eye centre
  const mx = x + T * 0.2 * W + f.mouth.x * W, my = eyeY + up + 0.24 * W + (R ? (MOUTH_OPEN[f.mouth.shape] ?? 0) * 0.03 * W : 0);
  if (R) { const mw = p.mouthW ?? 1; mouthD(c, mx, my, W, f.mouth.shape, f.mouth.tilt ?? 0, mw); if (p.mark === "lesung") { c.save(); c.strokeStyle = INK; c.lineWidth = 0.016 * W; c.lineCap = "round"; for (const s of [-1, 1]) { const dx = mx + s * (0.09 * mw + 0.05) * W; c.beginPath(); c.arc(dx - s * 0.03 * W, my - 0.005 * W, 0.03 * W, s > 0 ? -0.35 * Math.PI : 0.65 * Math.PI, s > 0 ? 0.35 * Math.PI : 1.35 * Math.PI); c.stroke(); } c.restore(); } }   // B121: the mouth width, dimples by its corners
  else { c.save(); c.translate(mx, my); c.rotate(((f.mouth.tilt ?? 0) * Math.PI) / 180); c.fillStyle = INK; c.strokeStyle = INK;
  const m = f.mouth.shape;
  if (m === "line") { c.lineWidth = 0.04 * W; c.beginPath(); c.moveTo(-0.045 * W, 0); c.lineTo(0.045 * W, 0); c.stroke(); }
  else if (m === "smirk") { c.beginPath(); c.moveTo(-0.14 * W, -0.02 * W); c.quadraticCurveTo(0, 0.1 * W, 0.14 * W, -0.04 * W); c.quadraticCurveTo(0.02 * W, 0.02 * W, -0.14 * W, -0.02 * W); c.fill(); }
  else if (m === "o") { c.beginPath(); c.ellipse(0, 0, 0.105 * W, 0.105 * W, 0, 0, 7); c.fillStyle = "#3a0d16"; c.fill(); c.lineWidth = 0.016 * W; c.stroke(); c.fillStyle = "#f06a7c"; c.beginPath(); c.ellipse(0, 0.055 * W, 0.07 * W, 0.036 * W, 0, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 0.012 * W; c.beginPath(); c.moveTo(-0.03 * W, -0.065 * W); c.lineTo(0.015 * W, -0.065 * W); c.stroke(); }
  else { const w = m === "talk" ? 0.29 : m === "shout" ? 0.38 : 0.5, h = m === "talk" ? 0.17 : m === "shout" ? 0.37 : 0.25;
    c.beginPath(); if (m === "grin") { c.moveTo(-w / 2 * W, -0.04 * W); c.quadraticCurveTo(0, -0.06 * W, w / 2 * W, -0.04 * W); c.quadraticCurveTo(w * 0.38 * W, h * W, 0, h * W); c.quadraticCurveTo(-w * 0.38 * W, h * W, -w / 2 * W, -0.04 * W); } else c.ellipse(0, 0, w / 2 * W, h / 2 * W, 0, 0, 7); c.fill();
    c.save(); c.clip(); c.fillStyle = "#6a1c26"; c.fillRect(-W, -0.02 * W, 2 * W, W); c.fillStyle = "#f4efe6"; const ty = m === "grin" ? -0.04 * W : -h / 2 * W + 0.02 * W, th = m === "grin" ? 0.09 * W : 0.045 * W; c.fillRect(-W * 0.3, ty, W * 0.6, th); c.strokeStyle = INK; c.lineWidth = 0.008 * W; c.beginPath(); for (let i = -4; i <= 4; i++) { c.moveTo(i * 0.04 * W, ty); c.lineTo(i * 0.04 * W, ty + th); } c.stroke(); c.fillStyle = "#e57b86"; c.beginPath(); c.ellipse(0, h / 2 * W - 0.015 * W, 0.07 * W, 0.04 * W, 0, 0, 7); c.fill(); c.restore();
    c.lineWidth = 0.022 * W; c.beginPath(); if (m === "grin") { c.moveTo(-w / 2 * W, -0.04 * W); c.quadraticCurveTo(0, -0.06 * W, w / 2 * W, -0.04 * W); c.quadraticCurveTo(w * 0.38 * W, h * W, 0, h * W); c.quadraticCurveTo(-w * 0.38 * W, h * W, -w / 2 * W, -0.04 * W); } else c.ellipse(0, 0, w / 2 * W, h / 2 * W, 0, 0, 7); c.stroke(); }
  c.restore(); }
  if (p.mustache) { c.fillStyle = p.hairColor === "#e8e8e8" ? "#bdbdbd" : p.hairColor; c.strokeStyle = INK; c.lineWidth = 0.016 * W; c.beginPath(); c.moveTo(mx, my - 0.1 * W); c.quadraticCurveTo(mx - 0.16 * W, my - 0.17 * W, mx - 0.25 * W, my - 0.05 * W); c.quadraticCurveTo(mx - 0.12 * W, my - 0.07 * W, mx, my - 0.04 * W); c.quadraticCurveTo(mx + 0.12 * W, my - 0.07 * W, mx + 0.25 * W, my - 0.05 * W); c.quadraticCurveTo(mx + 0.16 * W, my - 0.17 * W, mx, my - 0.1 * W); c.fill(); c.stroke(); }
  if (f.sweat) { c.fillStyle = "#7cc8ff"; c.strokeStyle = INK; c.lineWidth = 0.02 * W; const sx = x - 0.43 * W, sy = y - 0.28 * W; c.beginPath(); c.moveTo(sx, sy - 0.09 * W); c.quadraticCurveTo(sx + 0.075 * W, sy + 0.03 * W, sx, sy + 0.06 * W); c.quadraticCurveTo(sx - 0.075 * W, sy + 0.03 * W, sx, sy - 0.09 * W); c.fill(); c.stroke(); }
  if (p.hat) { c.save(); if (f.hatTilt) { c.translate(x, y - 0.1 * W); c.rotate((f.hatTilt * Math.PI) / 180); c.translate(-x, -(y - 0.1 * W)); } drawHat(c, x, y, W, asp, p, lw); c.restore(); }
  c.restore();
}
function drawHair(c: CanvasRenderingContext2D, x: number, y: number, W: number, asp: number, p: Person, lw: number, T = 0) {
  if (p.hair === "bald") return;
  if (p.hair in CUTS) { const rx = W / 2 + lw / 2, ry = (W * asp) / 2 + lw / 2; drawCut(c, x + T * 0.06 * W, y, W, rx, ry, CUTS[p.hair as HairCut], p.hairColor, lw); return; }
  const R = p.face === "ricks", rx = W / 2 + lw / 2, ry = (W * asp) / 2 + lw / 2; c.fillStyle = p.hairColor; c.strokeStyle = INK; c.lineWidth = lw * 0.9;
  c.save(); c.beginPath(); hp(c, x, y, rx, ry, R, 0, R ? p.head ?? "bulat" : "bulat"); c.clip();
  const base = p.hair === "fringe" ? -0.7 : -0.85, n = 8, inR = Math.min(0.98, Math.max(0.45, 0.8 + 0.3 * T)), inL = Math.min(0.98, Math.max(0.45, 0.8 - 0.3 * T)), xr = x + rx * inR * 0.9, xl = x - rx * inL * 0.9, jx = (i: number) => xr - (i / n) * (xr - xl);   // facing right: the hair mass grows on the left (back) and thins on the right
  c.beginPath(); c.moveTo(x - rx * 1.1, y + ry * 0.25); c.lineTo(x - rx * 1.1, y - ry * 1.2); c.lineTo(x + rx * 1.1, y - ry * 1.2); c.lineTo(x + rx * 1.1, y + ry * 0.25); c.lineTo(x + rx * (inR + 0.06), y + ry * 0.4);   // the tuft that hangs lowest
  for (let j = 0; j <= 4; j++) c.lineTo(x + rx * (inR + (j % 2 ? 0.05 : -0.01) + 0.012 * Math.sin(j * 2.3)), y + ry * (0.22 - j * 0.2));
  c.lineTo(jx(0), y + ry * (base + 0.04));
  for (let i = 1; i <= n; i++) c.lineTo(jx(i - 0.5), y + ry * (base + (i % 2 ? 0.16 : 0.04) * (1 + 0.3 * Math.sin(i * 2.1))));   // pointed tufts that flow down from the hair mass
  for (let j = 4; j >= 0; j--) c.lineTo(x - rx * (inL + (j % 2 ? 0.05 : -0.01) + 0.012 * Math.sin(j * 1.7 + 1)), y + ry * (0.22 - j * 0.2));
  c.lineTo(x - rx * (inL + 0.06), y + ry * 0.4); c.lineTo(x - rx * inL, y + ry * 0.25);
  c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = shade(p.hairColor, -0.35); c.lineWidth = lw * 0.5; c.beginPath(); for (let i = 0; i < 7; i++) { const sx = x + (i - 3) * rx * 0.3; c.moveTo(sx, y - ry * 0.98); c.quadraticCurveTo(sx + rx * 0.06, y - ry * 0.85, sx - rx * 0.04, y + ry * (base - 0.06)); } c.stroke();
  c.restore();
  if (p.hair === "bun") { c.fillStyle = p.hairColor; c.strokeStyle = INK; c.lineWidth = lw * 0.9; c.beginPath(); c.arc(x + rx * 0.1, y - ry * 1.12, W * 0.17, 0, 7); c.fill(); c.stroke(); }
  if (p.hair === "curly") { c.fillStyle = p.hairColor; c.strokeStyle = INK; c.lineWidth = lw * 0.9; for (let i = -4; i <= 4; i++) { c.beginPath(); c.arc(x + i * rx * 0.24, y - ry * (0.98 - Math.abs(i) * 0.04), W * 0.12, 0, 7); c.fill(); c.stroke(); } }
}
function drawHat(c: CanvasRenderingContext2D, x: number, y: number, W: number, asp: number, p: Person, lw: number) {
  const top = y - (W * asp) / 2 - lw / 2 - 0.07 * W, col = p.hatColor ?? "#888", col2 = p.hatColor2 ?? "#444"; c.strokeStyle = INK; c.lineWidth = lw * 0.9; c.fillStyle = col;
  const band = (yy: number, h: number, w: number, cc: string) => { c.fillStyle = cc; rr(c, x - w / 2, yy, w, h, h / 3); c.fill(); c.stroke(); };
  if (p.hat === "tophat") { const ww = 0.62 * W, hh = 0.62 * W, by = top + 0.2 * W; c.fillStyle = col; rr(c, x - ww / 2, by - hh, ww, hh, 0.04 * W); c.fill(); c.stroke(); c.fillStyle = "rgba(60,60,90,.12)"; c.fillRect(x + ww * 0.12, by - hh + lw, ww * 0.38 - lw * 0.5, hh - lw); band(by - 0.13 * W, 0.12 * W, ww, col2); c.fillStyle = col; c.beginPath(); c.ellipse(x, by + 0.03 * W, 0.52 * W, 0.075 * W, 0, 0, 7); c.fill(); c.stroke(); }
  else if (p.hat === "beanie") { c.fillStyle = col; c.beginPath(); c.moveTo(x - 0.5 * W, top + 0.3 * W); c.quadraticCurveTo(x - 0.52 * W, top - 0.28 * W, x, top - 0.28 * W); c.quadraticCurveTo(x + 0.52 * W, top - 0.28 * W, x + 0.5 * W, top + 0.3 * W); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = shade(col, -0.3); c.lineWidth = lw * 0.4; c.beginPath(); for (let i = -3; i <= 3; i++) { c.moveTo(x + i * 0.11 * W, top - 0.2 * W + i * i * 0.022 * W); c.lineTo(x + i * 0.12 * W, top + 0.14 * W); } c.stroke(); band(top + 0.12 * W, 0.2 * W, 1.02 * W, shade(col, -0.18)); }
  else if (p.hat === "bowler") { c.fillStyle = col; c.beginPath(); c.moveTo(x - 0.46 * W, top + 0.2 * W); c.quadraticCurveTo(x - 0.48 * W, top - 0.3 * W, x, top - 0.3 * W); c.quadraticCurveTo(x + 0.48 * W, top - 0.3 * W, x + 0.46 * W, top + 0.2 * W); c.closePath(); c.fill(); c.stroke(); band(top + 0.1 * W, 0.1 * W, 0.94 * W, col2); c.fillStyle = col; c.beginPath(); c.ellipse(x, top + 0.2 * W, 0.62 * W, 0.08 * W, 0, 0, 7); c.fill(); c.stroke(); }
  else if (p.hat === "helmet") { c.fillStyle = "#b9c0c9"; c.beginPath(); c.moveTo(x - 0.54 * W, top + 0.28 * W); c.quadraticCurveTo(x - 0.56 * W, top - 0.32 * W, x, top - 0.32 * W); c.quadraticCurveTo(x + 0.56 * W, top - 0.32 * W, x + 0.54 * W, top + 0.28 * W); c.closePath(); c.fill(); c.stroke(); c.fillStyle = "rgba(60,70,90,.18)"; c.beginPath(); c.moveTo(x + 0.15 * W, top - 0.3 * W); c.quadraticCurveTo(x + 0.55 * W, top - 0.28 * W, x + 0.53 * W, top + 0.25 * W); c.lineTo(x + 0.3 * W, top + 0.25 * W); c.quadraticCurveTo(x + 0.35 * W, top - 0.1 * W, x + 0.15 * W, top - 0.3 * W); c.fill(); band(top + 0.2 * W, 0.09 * W, 1.1 * W, "#6b7380"); c.fillStyle = col; c.beginPath(); c.moveTo(x - 0.03 * W, top - 0.3 * W); c.quadraticCurveTo(x - 0.2 * W, top - 0.52 * W, x + 0.02 * W, top - 0.6 * W); c.quadraticCurveTo(x + 0.2 * W, top - 0.5 * W, x + 0.05 * W, top - 0.3 * W); c.closePath(); c.fill(); c.stroke(); }
  else if (p.hat === "ranger") { c.fillStyle = col; c.beginPath(); c.ellipse(x, top + 0.14 * W, 0.78 * W, 0.12 * W, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x - 0.4 * W, top + 0.12 * W); c.quadraticCurveTo(x - 0.4 * W, top - 0.28 * W, x - 0.1 * W, top - 0.34 * W); c.lineTo(x + 0.1 * W, top - 0.34 * W); c.quadraticCurveTo(x + 0.4 * W, top - 0.28 * W, x + 0.4 * W, top + 0.12 * W); c.closePath(); c.fill(); c.stroke(); band(top - 0.02 * W, 0.1 * W, 0.8 * W, col2); c.fillStyle = "#f2c230"; c.beginPath(); c.arc(x, top + 0.03 * W, 0.045 * W, 0, 7); c.fill(); c.stroke(); }
  else if (p.hat === "headset") { c.strokeStyle = INK; c.lineWidth = 0.05 * W; c.beginPath(); c.arc(x, y - 0.02 * W, W * 0.56, Math.PI * 1.04, Math.PI * 1.96); c.stroke(); c.fillStyle = "#2c3038"; c.lineWidth = 0.025 * W; for (const s of [-1, 1]) { rr(c, x + s * 0.56 * W - 0.07 * W, y - 0.14 * W, 0.14 * W, 0.3 * W, 0.05 * W); c.fill(); c.stroke(); } }
  else if (p.hat === "chef") { c.fillStyle = "#fbf7ee"; for (const [dx, dy, r] of [[-0.24, -0.16, 0.24], [0.24, -0.16, 0.24], [0, -0.34, 0.28]] as const) { c.beginPath(); c.arc(x + dx * W, top + dy * W, r * W, 0, 7); c.fill(); c.stroke(); } band(top - 0.02 * W, 0.2 * W, 0.84 * W, "#fbf7ee"); }
  else if (p.hat === "bandana") { c.fillStyle = col; c.beginPath(); c.moveTo(x - 0.53 * W, top + 0.36 * W); c.quadraticCurveTo(x - 0.52 * W, top - 0.06 * W, x, top - 0.08 * W); c.quadraticCurveTo(x + 0.52 * W, top - 0.06 * W, x + 0.53 * W, top + 0.36 * W); c.quadraticCurveTo(x, top + 0.22 * W, x - 0.53 * W, top + 0.36 * W); c.closePath(); c.fill(); c.stroke(); c.fillStyle = "#fff"; for (const [dx, dy] of [[-0.3, 0.1], [-0.1, 0.02], [0.12, 0.03], [0.32, 0.12], [0, 0.14]]) { c.beginPath(); c.arc(x + dx * W, top + dy * W, 0.026 * W, 0, 7); c.fill(); } c.fillStyle = col; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(x - 0.5 * W, top + 0.3 * W); c.lineTo(x - 0.78 * W, top + (0.34 + 0.12 * k) * W); c.lineTo(x - 0.5 * W, top + 0.4 * W); c.closePath(); c.fill(); c.stroke(); } }
  else if (p.hat === "caping") {   // a wide straw cone, woven in rings and spokes, its rim over the brow
    const ap = top - 0.5 * W, by = top + 0.16 * W, hw = 0.9 * W; c.fillStyle = p.hatColor ?? "#d8b56a"; c.beginPath(); c.moveTo(x, ap); c.quadraticCurveTo(x + 0.3 * W, by - 0.3 * W, x + hw, by); c.quadraticCurveTo(x, by + 0.12 * W, x - hw, by); c.quadraticCurveTo(x - 0.3 * W, by - 0.3 * W, x, ap); c.closePath(); c.fill(); c.stroke();
    c.save(); c.clip(); c.strokeStyle = shade(p.hatColor ?? "#d8b56a", -0.28); c.lineWidth = lw * 0.35; c.beginPath(); for (let i = -4; i <= 4; i++) { c.moveTo(x, ap); c.lineTo(x + i * 0.22 * W, by + 0.06 * W); } for (let k = 1; k <= 3; k++) { const f = k / 4; c.moveTo(x - hw * f * 1.05, ap + (by - ap) * f + 0.02 * W); c.quadraticCurveTo(x, ap + (by - ap) * f + 0.08 * W * f, x + hw * f * 1.05, ap + (by - ap) * f + 0.02 * W); } c.stroke(); c.restore();
    c.fillStyle = shade(p.hatColor ?? "#d8b56a", -0.15); c.beginPath(); c.arc(x, ap + 0.02 * W, 0.05 * W, 0, 7); c.fill(); c.stroke(); }
  else if (p.hat === "peci") {   // a black songkok: an oval drum, a little wider at the foot, velvet with a soft sheen
    const pc = p.hatColor ?? "#1d1b24", wt = 0.7 * W, wb = 0.8 * W, yt = top - 0.16 * W, yb = top + 0.2 * W; c.fillStyle = pc; c.beginPath(); c.moveTo(x - wb / 2, yb); c.lineTo(x - wt / 2, yt); c.quadraticCurveTo(x, yt - 0.07 * W, x + wt / 2, yt); c.lineTo(x + wb / 2, yb); c.quadraticCurveTo(x, yb + 0.07 * W, x - wb / 2, yb); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = "rgba(255,255,255,.14)"; c.beginPath(); c.moveTo(x + 0.12 * W, yt + 0.02 * W); c.lineTo(x + 0.24 * W, yt + 0.02 * W); c.lineTo(x + 0.27 * W, yb - 0.02 * W); c.lineTo(x + 0.15 * W, yb); c.closePath(); c.fill(); }
  else if (p.hat === "hardhat") {   // a builder's helmet: a dome with a ridge down the middle and a brim all round
    const hc = p.hatColor ?? "#ffcc1f"; c.fillStyle = hc; c.beginPath(); c.ellipse(x + 0.04 * W, top + 0.2 * W, 0.66 * W, 0.1 * W, 0, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(x - 0.5 * W, top + 0.2 * W); c.quadraticCurveTo(x - 0.52 * W, top - 0.34 * W, x, top - 0.34 * W); c.quadraticCurveTo(x + 0.52 * W, top - 0.34 * W, x + 0.5 * W, top + 0.2 * W); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = shade(hc, -0.12); rr(c, x - 0.07 * W, top - 0.33 * W, 0.14 * W, 0.5 * W, 0.06 * W); c.fill(); c.stroke(); c.fillStyle = "rgba(255,255,255,.35)"; c.beginPath(); c.ellipse(x - 0.26 * W, top - 0.12 * W, 0.1 * W, 0.05 * W, -0.6, 0, 7); c.fill(); }
  else if (p.hat === "police") {   // a peaked cap: a crown wider at the top, a dark band, a glossy black peak and a gold badge
    const pc = p.hatColor ?? "#2b3a5c"; c.fillStyle = pc; c.beginPath(); c.moveTo(x - 0.46 * W, top + 0.16 * W); c.lineTo(x - 0.62 * W, top - 0.16 * W); c.quadraticCurveTo(x, top - 0.36 * W, x + 0.62 * W, top - 0.16 * W); c.lineTo(x + 0.46 * W, top + 0.16 * W); c.closePath(); c.fill(); c.stroke();
    band(top - 0.02 * W, 0.18 * W, 0.94 * W, p.hatColor2 ?? "#151820"); c.fillStyle = "#101216"; c.beginPath(); c.moveTo(x - 0.46 * W, top + 0.16 * W); c.quadraticCurveTo(x, top + 0.42 * W, x + 0.46 * W, top + 0.16 * W); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = "rgba(255,255,255,.3)"; c.beginPath(); c.ellipse(x - 0.14 * W, top + 0.24 * W, 0.12 * W, 0.025 * W, 0.15, 0, 7); c.fill(); c.fillStyle = "#f2c230"; c.lineWidth = lw * 0.5; c.beginPath(); c.moveTo(x, top - 0.2 * W); c.lineTo(x + 0.08 * W, top - 0.08 * W); c.lineTo(x, top + 0.02 * W); c.lineTo(x - 0.08 * W, top - 0.08 * W); c.closePath(); c.fill(); c.stroke(); }
  else if (p.hat === "cap") { c.fillStyle = col; c.beginPath(); c.moveTo(x - 0.5 * W, top + 0.2 * W); c.quadraticCurveTo(x - 0.5 * W, top - 0.25 * W, x, top - 0.25 * W); c.quadraticCurveTo(x + 0.5 * W, top - 0.25 * W, x + 0.5 * W, top + 0.2 * W); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x + 0.35 * W, top + 0.22 * W, 0.4 * W, 0.07 * W, 0, 0, 7); c.fill(); c.stroke(); }
}

const lerpN = (a: number, b: number, k: number) => a + (b - a) * k;
/** Body numbers measured on the reference (measured-section.md "Body"): torso outer width 60-75 % W, height 95 % W, wider at the bottom with a rounded bottom, legs 1.2 W, head 29 % of the full height. */
const bodyGeom = (y: number, W: number, p: Person) => { const top = y + 0.42 * W, bw = (p.build === "slim" ? 0.5 : p.build === "round" ? 0.66 : 0.56) * W, th = 0.95 * W; return { top, bw, bb: bw * 1.16, th, bot: top + th }; };
/** the body below a head whose centre is (x, y): a bean torso, thin black limbs, small mitts and feet. The upper body (torso and arms) leans about the hips. Draw it BEFORE the head. */
export function drawBody(c: CanvasRenderingContext2D, x: number, y: number, W: number, p: Person, pose: Pose, light: Light, armsOnly = false) {
  const lw = OUT * W, { top, bw, bb, th, bot } = bodyGeom(y, W, p), hipY = bot - 0.1 * W;
  c.save(); c.lineCap = c.lineJoin = "round"; c.strokeStyle = INK; c.lineWidth = LIMB * W;
  const limb = (pts: [number, number][]) => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; c.quadraticCurveTo(pts[i][0], pts[i][1], i === pts.length - 2 ? pts[i + 1][0] : mx, i === pts.length - 2 ? pts[i + 1][1] : my); } c.stroke(); };
  // legs and small feet (not leaning: the hips are the pivot)
  const legX = pose.legs === "wide" ? 0.3 : pose.legs === "step" ? 0.18 : 0.16, foot = hipY + 1.2 * W;
  if (!armsOnly) for (const [i, s] of [[0, -1], [1, 1]] as const) { let kx: number, ky: number, fx: number, fy: number;
    if (pose.leg) { const l = pose.leg[i]; kx = x + l[0] * W; ky = hipY + l[1] * W; fx = x + l[2] * W; fy = hipY + l[3] * W; } else { fx = x + s * (legX + (pose.legs === "step" && s > 0 ? 0.2 : 0)) * W; kx = x + s * (legX + 0.05) * W; ky = hipY + 0.6 * W; fy = foot; }
    const hx = x + s * 0.16 * W, bd = pose.bend ?? 0;   // B118: with bend 1 the quadratic's control point is set so the curve passes through the knee
    limb([[hx, hipY], [lerpN((kx + hx) / 2 * 0.4 + kx * 0.6, 2 * kx - (hx + fx) / 2, bd), lerpN(ky, 2 * ky - (hipY + fy) / 2, bd)], [fx, fy]]); drawShoe(c, fx, fy, W, (pose.turn ?? 0) > 0.2 ? 1 : (pose.turn ?? 0) < -0.2 ? -1 : Math.sign(fx - kx) || s, p.shoe, lw); c.lineWidth = LIMB * W; }
  c.translate(x, hipY); c.rotate(((pose.lean ?? 0) * Math.PI) / 180); c.scale(1 + 0.012 * (pose.breath ?? 0), 1 + 0.03 * (pose.breath ?? 0)); c.translate(-x, -hipY);   // a breath: the torso rises and widens a little
  if (p.backpack && !armsOnly) { c.fillStyle = p.backpack; c.strokeStyle = INK; c.lineWidth = lw; rr(c, x - bw * 0.82, top + 0.12 * W, bw * 1.64, th * 0.78, 0.16 * W); c.fill(); c.stroke(); c.fillStyle = shade(p.backpack, -0.25); rr(c, x - bw * 0.58, top + 0.62 * W, bw * 1.16, 0.3 * W, 0.08 * W); c.fill(); c.stroke(); }
  // arms from the shoulders; the elbow bends away from the body
  const sh = (s: number) => [x + s * bw * 0.4, top + 0.14 * W] as [number, number];
  const arm = (s: number, a: [number, number, number, number]) => { const [sx, sy] = sh(s), hx = sx + s * a[2] * W, hy = sy + a[3] * W; c.strokeStyle = INK; c.lineWidth = LIMB * W; limb([[sx, sy], [sx + s * a[0] * W, sy + a[1] * W], [hx, hy]]);
    const pr = s === 1 ? pose.prop : pose.propL; if (pr) { c.fillStyle = "#fff"; c.strokeStyle = INK; c.lineWidth = lw * 0.7; if (pr === "wrench") { c.fillStyle = "#c9ced8"; c.beginPath(); c.moveTo(hx - 0.03 * W, hy + 0.05 * W); c.lineTo(hx + s * 0.11 * W, hy - 0.36 * W); c.lineTo(hx + s * 0.17 * W, hy - 0.34 * W); c.lineTo(hx + 0.03 * W, hy + 0.06 * W); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(hx + s * 0.15 * W, hy - 0.4 * W, 0.075 * W, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#e0553a"; c.beginPath(); c.arc(hx + s * 0.15 * W, hy - 0.4 * W, 0.03 * W, 0, 7); c.fill(); } else if (pr === "helmet") { c.fillStyle = "#2fae5a"; c.beginPath(); c.ellipse(hx, hy + 0.13 * W, 0.2 * W, 0.17 * W, 0, Math.PI, 0); c.lineTo(hx + 0.2 * W, hy + 0.2 * W); c.lineTo(hx - 0.2 * W, hy + 0.2 * W); c.closePath(); c.fill(); c.stroke(); c.fillStyle = "#1b2a3a"; c.beginPath(); c.moveTo(hx - 0.2 * W, hy + 0.2 * W); c.quadraticCurveTo(hx, hy + 0.1 * W, hx + 0.2 * W, hy + 0.2 * W); c.closePath(); c.fill(); c.stroke(); } else if (pr === "cup") { c.beginPath(); c.moveTo(hx - 0.1 * W, hy - 0.26 * W); c.lineTo(hx + 0.1 * W, hy - 0.26 * W); c.lineTo(hx + 0.075 * W, hy - 0.02 * W); c.lineTo(hx - 0.075 * W, hy - 0.02 * W); c.closePath(); c.fill(); c.stroke(); } else if (pr === "paper") { rr(c, hx - 0.17 * W, hy - 0.42 * W, 0.34 * W, 0.44 * W, 0.02 * W); c.fill(); c.stroke(); c.beginPath(); for (let k = 0; k < 4; k++) { c.moveTo(hx - 0.1 * W, hy - 0.34 * W + k * 0.08 * W); c.lineTo(hx + 0.1 * W, hy - 0.34 * W + k * 0.08 * W); } c.stroke(); } }
    c.fillStyle = INK; c.beginPath(); c.ellipse(hx, hy, 0.058 * W, 0.052 * W, 0, 0, 7); c.fill(); };
  const front = (s: number, a: [number, number, number, number]) => Math.abs(sh(s)[0] + s * a[2] * W - x) < bw * 0.5;   // a hand over the torso is drawn in front of it
  if (armsOnly) { arm(-1, pose.lArm); arm(1, pose.rArm); c.restore(); return; }   // the arms layer of a person whose hands are on a prop (Billboard `near`)
  if (!front(-1, pose.lArm)) arm(-1, pose.lArm); if (!front(1, pose.rArm)) arm(1, pose.rArm);
  // torso: a sack, narrower at the shoulders, wider and rounded at the bottom (the path is rebuilt each time: later drawing calls reset it)
  const tp = () => { c.beginPath(); c.moveTo(x - bw * 0.5, top + 0.12 * W); c.bezierCurveTo(x - bw * 0.5, top - 0.07 * W, x + bw * 0.5, top - 0.07 * W, x + bw * 0.5, top + 0.12 * W);
    c.bezierCurveTo(x + bb * 0.62, top + th * 0.45, x + bb * 0.6, bot, x, bot); c.bezierCurveTo(x - bb * 0.6, bot, x - bb * 0.62, top + th * 0.45, x - bw * 0.5, top + 0.12 * W); c.closePath(); };
  tp();
  c.fillStyle = p.shirt; c.fill(); c.save(); tp(); c.clip();
  c.fillStyle = p.hem ?? shade(p.shirt, -0.22); c.fillRect(x - bb, bot - 0.26 * W, 2 * bb, 0.4 * W);   // the darker lower band
  if (p.grime) { c.fillStyle = "rgba(35,25,18,.42)"; for (const [dx, dy, r] of [[-0.18, 0.5, 0.09], [0.12, 0.72, 0.07], [-0.05, 0.88, 0.1], [0.2, 0.46, 0.05], [-0.26, 0.74, 0.05]]) { c.beginPath(); c.ellipse(x + dx * W, top + dy * W, r * W, r * 0.7 * W, 0.4, 0, 7); c.fill(); } }
  c.save(); c.translate((pose.turn ?? 0) * 0.13 * W, 0);   // the costume centre line follows the body turn
  c.fillStyle = p.shirt2; c.strokeStyle = INK; c.lineWidth = lw * 0.6;
  if (p.garment === "buttons" || p.garment === "uniform") { c.beginPath(); c.moveTo(x - 0.14 * W, top - 0.04 * W); c.lineTo(x, top + 0.2 * W); c.lineTo(x + 0.14 * W, top - 0.04 * W); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x, top + 0.2 * W); c.lineTo(x, bot); c.stroke(); c.fillStyle = INK; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(x, top + 0.34 * W + i * 0.16 * W, 0.026 * W, 0, 7); c.fill(); } }
  else if (p.garment === "vest") { c.beginPath(); c.moveTo(x - bw / 2, top); c.lineTo(x - 0.09 * W, top); c.lineTo(x, top + 0.45 * W); c.lineTo(x - 0.05 * W, bot); c.lineTo(x - bb / 2, bot); c.closePath(); c.fill(); c.beginPath(); c.moveTo(x + bw / 2, top); c.lineTo(x + 0.09 * W, top); c.lineTo(x, top + 0.45 * W); c.lineTo(x + 0.05 * W, bot); c.lineTo(x + bb / 2, bot); c.closePath(); c.fill(); }
  else if (p.garment === "jacket") { c.beginPath(); c.moveTo(x, top + 0.1 * W); c.lineTo(x, bot); c.stroke(); c.fillStyle = p.shirt2; rr(c, x + 0.08 * W, top + 0.45 * W, 0.18 * W, 0.17 * W, 0.03 * W); c.fill(); c.stroke(); rr(c, x - 0.26 * W, top + 0.45 * W, 0.18 * W, 0.17 * W, 0.03 * W); c.fill(); c.stroke(); }
  else if (p.garment === "apron") { c.beginPath(); c.moveTo(x - 0.22 * W, top + 0.3 * W); c.lineTo(x + 0.22 * W, top + 0.3 * W); c.lineTo(x + bb / 2, bot); c.lineTo(x - bb / 2, bot); c.closePath(); c.fill(); c.stroke(); }
  else if (p.garment === "tee") { c.beginPath(); c.moveTo(x - 0.19 * W, top - 0.02 * W); c.quadraticCurveTo(x, top + 0.34 * W, x + 0.19 * W, top - 0.02 * W); c.lineTo(x + 0.12 * W, top - 0.04 * W); c.quadraticCurveTo(x, top + 0.2 * W, x - 0.12 * W, top - 0.04 * W); c.closePath(); c.fill(); c.stroke(); }   // a ribbed round neck
  else if (p.garment === "overall") {   // a bib overall over the shirt: straps over the shoulders with buttons, a bib with a pocket, the overall cloth down to the hem
    c.fillRect(x - bb, top + 0.5 * W, 2 * bb, 2 * W); c.beginPath(); c.moveTo(x - bb, top + 0.5 * W); c.lineTo(x + bb, top + 0.5 * W); c.stroke(); rr(c, x - 0.22 * W, top + 0.2 * W, 0.44 * W, 0.4 * W, 0.04 * W); c.fill(); c.stroke();
    c.lineWidth = lw * 0.5; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x + s * bw * 0.34, top - 0.02 * W); c.lineTo(x + s * 0.16 * W, top + 0.24 * W); c.lineTo(x + s * 0.08 * W, top + 0.24 * W); c.lineTo(x + s * bw * 0.22, top - 0.04 * W); c.closePath(); c.fill(); c.stroke(); c.fillStyle = "#d8dbe0"; c.beginPath(); c.arc(x + s * 0.13 * W, top + 0.25 * W, 0.035 * W, 0, 7); c.fill(); c.stroke(); c.fillStyle = p.shirt2; }
    c.fillStyle = shade(p.shirt2, -0.15); rr(c, x - 0.12 * W, top + 0.34 * W, 0.24 * W, 0.18 * W, 0.03 * W); c.fill(); c.stroke(); }
  else if (p.garment === "koko") {   // baju koko: a short band collar and a placket edged with embroidery, three buttons
    rr(c, x - 0.15 * W, top - 0.07 * W, 0.3 * W, 0.1 * W, 0.04 * W); c.fill(); c.stroke(); c.fillRect(x - 0.06 * W, top + 0.03 * W, 0.12 * W, 0.5 * W); c.strokeRect(x - 0.06 * W, top + 0.03 * W, 0.12 * W, 0.5 * W);
    c.fillStyle = shade(p.shirt2, -0.3); for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { c.beginPath(); c.arc(x + s * 0.095 * W, top + 0.07 * W + i * 0.055 * W, 0.014 * W, 0, 7); c.fill(); } c.fillStyle = INK; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(x, top + 0.13 * W + i * 0.15 * W, 0.022 * W, 0, 7); c.fill(); } }
  else if (p.garment === "service" || p.garment === "school") {   // pointed collar flaps and a button line; service: shoulder straps, two flap pockets, a name tag; school: one pocket with the school badge
    c.fillStyle = p.shirt; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x, top + 0.04 * W); c.lineTo(x + s * 0.2 * W, top - 0.05 * W); c.lineTo(x + s * 0.17 * W, top + 0.16 * W); c.closePath(); c.fill(); c.stroke(); }
    c.beginPath(); c.moveTo(x, top + 0.06 * W); c.lineTo(x, bot); c.stroke(); c.fillStyle = INK; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(x, top + 0.24 * W + i * 0.16 * W, 0.022 * W, 0, 7); c.fill(); }
    const pocket = (px: number) => { c.fillStyle = shade(p.shirt, -0.06); rr(c, px - 0.1 * W, top + 0.36 * W, 0.2 * W, 0.2 * W, 0.03 * W); c.fill(); c.stroke(); c.fillStyle = shade(p.shirt, -0.14); c.beginPath(); c.moveTo(px - 0.11 * W, top + 0.34 * W); c.lineTo(px + 0.11 * W, top + 0.34 * W); c.lineTo(px + 0.1 * W, top + 0.42 * W); c.lineTo(px, top + 0.45 * W); c.lineTo(px - 0.1 * W, top + 0.42 * W); c.closePath(); c.fill(); c.stroke(); };
    if (p.garment === "service") { pocket(x - 0.16 * W); pocket(x + 0.16 * W); c.fillStyle = p.shirt2; for (const s of [-1, 1]) { rr(c, x + s * bw * 0.4 - 0.09 * W, top - 0.06 * W, 0.18 * W, 0.07 * W, 0.03 * W); c.fill(); c.stroke(); } c.fillStyle = "#1d2230"; rr(c, x + 0.07 * W, top + 0.25 * W, 0.18 * W, 0.06 * W, 0.01 * W); c.fill(); }
    else { pocket(x - 0.16 * W); c.fillStyle = p.shirt2; c.beginPath(); c.arc(x - 0.16 * W, top + 0.5 * W, 0.045 * W, 0, 7); c.fill(); c.stroke(); } }
  else if (p.garment === "dress") { c.fillRect(x - bb, top + 0.5 * W, 2 * bb, 0.09 * W); }
  c.fillStyle = shade(p.shirt, -0.45); c.lineWidth = lw * 0.6; c.fillRect(x - bb, bot - 0.3 * W, 2 * bb, 0.08 * W); c.beginPath(); c.moveTo(x - bb, bot - 0.3 * W); c.lineTo(x + bb, bot - 0.3 * W); c.moveTo(x - bb, bot - 0.22 * W); c.lineTo(x + bb, bot - 0.22 * W); c.stroke(); c.fillStyle = "#e0b84a"; c.fillRect(x - 0.045 * W, bot - 0.3 * W, 0.09 * W, 0.08 * W); c.strokeRect(x - 0.045 * W, bot - 0.3 * W, 0.09 * W, 0.08 * W);
  if (p.badge) { c.fillStyle = "#f2c230"; c.lineWidth = lw * 0.6; c.beginPath(); c.arc(x + 0.17 * W, top + 0.4 * W, 0.06 * W, 0, 7); c.fill(); c.stroke(); }
  if (p.tie) { c.fillStyle = p.tie; c.strokeStyle = INK; c.lineWidth = lw * 0.6; c.beginPath(); c.moveTo(x - 0.045 * W, top + 0.04 * W); c.lineTo(x + 0.045 * W, top + 0.04 * W); c.lineTo(x + 0.03 * W, top + 0.12 * W); c.lineTo(x - 0.03 * W, top + 0.12 * W); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x - 0.03 * W, top + 0.12 * W); c.lineTo(x + 0.03 * W, top + 0.12 * W); c.lineTo(x + 0.07 * W, top + 0.62 * W); c.lineTo(x, top + 0.72 * W); c.lineTo(x - 0.07 * W, top + 0.62 * W); c.closePath(); c.fill(); c.stroke(); }   // B120: a knot and a blade
  if (p.idcard) { c.strokeStyle = p.idcard; c.lineWidth = 0.035 * W; c.beginPath(); c.moveTo(x - 0.15 * W, top - 0.02 * W); c.lineTo(x - 0.02 * W, top + 0.46 * W); c.lineTo(x + 0.02 * W, top + 0.46 * W); c.lineTo(x + 0.15 * W, top - 0.02 * W); c.stroke(); c.strokeStyle = INK; c.lineWidth = lw * 0.6; c.fillStyle = "#f7f6f1"; rr(c, x - 0.1 * W, top + 0.46 * W, 0.2 * W, 0.26 * W, 0.02 * W); c.fill(); c.stroke(); c.fillStyle = p.idcard; c.fillRect(x - 0.1 * W, top + 0.46 * W, 0.2 * W, 0.06 * W); c.fillStyle = "#3a4456"; c.fillRect(x - 0.06 * W, top + 0.55 * W, 0.07 * W, 0.08 * W); }   // B120: a lanyard and a card
  if (p.patch) { c.fillStyle = "#f4efe0"; rr(c, x - 0.27 * W, top + 0.5 * W, 0.26 * W, 0.13 * W, 0.02 * W); c.fill(); c.stroke(); c.fillStyle = INK; c.font = `bold ${0.065 * W}px Arial`; c.textAlign = "center"; c.fillText(p.patch, x - 0.14 * W, top + 0.6 * W); }
  c.restore();
  // B118 b: volume, over the shirt and the costume: a soft highlight near the lit shoulder, turning dark round the far side and the bottom (a capsule in the sun, not a flat sticker)
  const lx = x + light.x * bb * 0.34, ly = top + th * 0.3 + light.y * th * 0.12, g = c.createRadialGradient(lx, ly, 0.04 * W, lx, ly, bb * 1.1);
  g.addColorStop(0, "rgba(255,255,255,.2)"); g.addColorStop(0.32, "rgba(255,255,255,0)"); g.addColorStop(0.62, "rgba(20,12,45,.12)"); g.addColorStop(1, "rgba(20,12,45,.42)"); c.fillStyle = g; c.fillRect(x - 2 * bb, top - W, 4 * bb, 3 * W);
  c.restore();
  if (p.scarf) { c.fillStyle = p.scarf; c.strokeStyle = INK; c.lineWidth = lw * 0.7; rr(c, x - bw * 0.4, top - 0.1 * W, bw * 0.8, 0.16 * W, 0.08 * W); c.fill(); c.stroke(); }
  tp(); c.strokeStyle = INK; c.lineWidth = lw; c.stroke();
  if (p.rag) { c.fillStyle = p.rag; c.strokeStyle = INK; c.lineWidth = lw * 0.7; c.beginPath(); c.moveTo(x + bb * 0.34, bot - 0.32 * W); c.lineTo(x + bb * 0.62, bot - 0.3 * W); c.lineTo(x + bb * 0.66, bot + 0.12 * W); c.lineTo(x + bb * 0.52, bot + 0.06 * W); c.lineTo(x + bb * 0.4, bot + 0.14 * W); c.closePath(); c.fill(); c.stroke(); }
  if (p.backpack) { c.strokeStyle = shade(p.backpack, -0.3); c.lineWidth = 0.055 * W; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x + s * bw * 0.36, top + 0.02 * W); c.quadraticCurveTo(x + s * bw * 0.46, top + 0.45 * W, x + s * bw * 0.42, bot - 0.3 * W); c.stroke(); } }
  if (front(-1, pose.lArm)) arm(-1, pose.lArm); if (front(1, pose.rArm)) arm(1, pose.rArm);
  c.restore();
}
/** one whole person: the body leans about the hips, the head sits on the neck of the leaned body and tilts (face.tilt) about the neck. (x, y) = the head centre when the body does not lean. */
export function drawPerson(c: CanvasRenderingContext2D, x: number, y: number, W: number, p: Person, f: Face, pose: Pose, light: Light, armsOnly = false) {
  const { bot } = bodyGeom(y, W, p), hy = bot - 0.1 * W, a = ((pose.lean ?? 0) * Math.PI) / 180, dx = x - x, dy = y - hy;   // head centre relative to the hips
  const hx = x + dx * Math.cos(a) - dy * Math.sin(a), hyy = hy + dx * Math.sin(a) + dy * Math.cos(a) + 0 * W;
  if (armsOnly) { drawBody(c, x, y, W, p, pose, light, true); return; }
  drawBody(c, x, y, W, p, pose, light); drawHead(c, hx, hyy, W, p, { ...f, tilt: (f.tilt ?? 0) + (pose.lean ?? 0) }, light);
}

/** Eight asymmetric poses as data: arms [elbow x, y, hand x, y] and legs [knee x, y, foot x, y] in W, a lean (degrees, hips), a head tilt (degrees, neck), a head turn and a body turn. face = a FACES key. */
export const POSES: Record<string, { pose: Pose; face: string; head: { tilt: number; turn: number } }> = {
  hip: { face: "skeptical", head: { tilt: 6, turn: 0.3 }, pose: { legs: "stand", lean: 6, turn: 0.15, lArm: [0.5, 0.4, 0.15, 0.68], rArm: [0.12, 0.45, 0.1, 0.85], leg: [[-0.12, 0.6, -0.14, 1.2], [0.3, 0.6, 0.5, 1.12]] } },
  point: { face: "angry", head: { tilt: -4, turn: 0.8 }, pose: { legs: "stand", lean: -5, turn: 0.4, lArm: [0.3, 0.5, 0.15, 0.7], rArm: [0.55, 0.2, 1.0, 0.1], leg: [[-0.15, 0.6, -0.2, 1.2], [0.15, 0.6, 0.28, 1.2]] } },
  hold: { face: "deadpan", head: { tilt: 4, turn: 0.25 }, pose: { legs: "stand", lean: 3, turn: 0.1, prop: "cup", lArm: [0.25, 0.55, -0.05, 0.62], rArm: [0.3, 0.55, -0.12, 0.52] } },
  shout: { face: "angry", head: { tilt: -10, turn: 0.2 }, pose: { legs: "wide", lean: -10, turn: 0.1, lArm: [0.35, 0.45, 0.42, 0.8], rArm: [0.5, -0.05, 0.55, -0.7] } },
  cross: { face: "deadpan", head: { tilt: 6, turn: 0.3 }, pose: { legs: "stand", lean: 0, turn: 0.15, lArm: [0.1, 0.6, -0.42, 0.45], rArm: [0.1, 0.62, -0.4, 0.3] } },
  lean: { face: "skeptical", head: { tilt: 8, turn: 0.4 }, pose: { legs: "stand", lean: 14, turn: 0.2, lArm: [0.2, 0.5, 0.1, 0.85], rArm: [0.5, 0.4, 0.7, 0.8], leg: [[-0.1, 0.6, 0.15, 1.2], [0.05, 0.6, -0.12, 1.2]] } },
  bent: { face: "grin", head: { tilt: 16, turn: 0.5 }, pose: { legs: "step", lean: 24, turn: 0.3, lArm: [0.4, 0.55, 0.6, 0.95], rArm: [0.6, 0.5, 0.95, 0.6], leg: [[-0.2, 0.65, -0.35, 1.15], [0.25, 0.5, 0.3, 1.2]] } },
  shrug: { face: "skeptical", head: { tilt: 9, turn: 0.2 }, pose: { legs: "stand", lean: 0, turn: 0.1, lArm: [0.42, 0.55, 0.6, 0.2], rArm: [0.42, 0.55, 0.6, 0.2] } },
};

// ---------- B97 (ian 2026-12-04: option D of src/ricks3/FaceOptions.tsx) ---------------------------------------------------------------------
/** how far each mouth shape opens: the jaw drops 6 % of the head per unit and the mouth moves down 3 % W */
const MOUTH_OPEN: Partial<Record<MouthShape, number>> = { line: 0, smirk: 0.2, talk: 1, E: 0.45, o: 0.8, U: 0.4, shout: 1.5, grin: 0.6 };
/** the brow, drawn at the origin (already placed, turned to the expression): every shape has round ends, no corners */
function drawBrow(c: CanvasRenderingContext2D, W: number, side: -1 | 1, bs: BrowStyle) {
  c.strokeStyle = c.fillStyle = INK; c.lineCap = c.lineJoin = "round";
  const line = (w: number, half: number, arch: number) => { c.lineWidth = w * W; c.beginPath(); c.moveTo(-side * half * W, 0.005 * W); c.quadraticCurveTo(0, -arch * W, side * half * W, 0); c.stroke(); };
  if (bs === "garis") line(0.05, 0.085, 0.03);
  else if (bs === "lurus") line(0.055, 0.08, 0.004);
  else if (bs === "lengkung") line(0.04, 0.09, 0.07);
  else if (bs === "pendek") line(0.065, 0.05, 0.012);
  else if (bs === "tebal") line(0.075, 0.08, 0.02);
  else { // kacang: a soft bean, fuller in the middle, round at both ends
    c.beginPath(); c.moveTo(-side * 0.09 * W, 0.01 * W); c.bezierCurveTo(-side * 0.09 * W, -0.05 * W, side * 0.09 * W, -0.05 * W, side * 0.09 * W, 0.005 * W);
    c.bezierCurveTo(side * 0.09 * W, 0.03 * W, -side * 0.09 * W, 0.035 * W, -side * 0.09 * W, 0.01 * W); c.fill(); }
}
/** an eye of the ricks face: a black oval cut by the lid, a small highlight, a brow of one thick line with round ends, lightly arched, lying on the lid (ring, arc and line eyes keep their shapes) */
function eyeD(c: CanvasRenderingContext2D, cx: number, ey: number, W: number, side: -1 | 1, shape: EyeShape, lid: number, b: Brow, look: { x: number; y: number }, sc: number, bs: BrowStyle = "garis", es = 1) {
  c.save(); c.lineCap = "round"; c.fillStyle = INK; c.strokeStyle = INK;
  const ow = 0.068 * W * sc * es, oh = 0.092 * W * es, lx = look.x * 0.025 * W, ly = look.y * 0.025 * W;
  let top = ey - oh;
  if (shape === "dot" || shape === "bar") {
    const cover = Math.min(0.7, lid + (shape === "bar" ? 0.18 : 0.08)); top = ey - oh + 2 * oh * cover;
    c.save(); c.beginPath(); c.rect(cx - W, top, 2 * W, W); c.clip(); c.beginPath(); c.ellipse(cx + lx, ey + ly, ow, oh, 0, 0, 7); c.fill(); c.restore();
    c.fillStyle = "#fff"; c.beginPath(); c.arc(cx + lx + 0.022 * W * sc, Math.max(top + 0.03 * W, ey + ly - 0.035 * W), 0.016 * W, 0, 7); c.fill();
  } else if (shape === "ring") { c.fillStyle = "#fff"; c.lineWidth = 0.03 * W; c.beginPath(); c.arc(cx, ey, 0.11 * W * sc, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(cx + lx * 1.6, ey + ly * 1.6, 0.04 * W, 0, 7); c.fill(); top = ey - 0.13 * W; }
  else if (shape === "arc") { c.lineWidth = 0.045 * W; c.beginPath(); c.arc(cx, ey + 0.03 * W, 0.085 * W * sc, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); top = ey - 0.07 * W; }
  else { c.lineWidth = 0.04 * W; c.beginPath(); c.moveTo(cx - 0.08 * W * sc, ey); c.lineTo(cx + 0.08 * W * sc, ey); c.stroke(); top = ey - 0.03 * W; }
  c.fillStyle = INK; c.translate(cx, top - 0.045 * W - b.lift * W * 0.6); c.rotate((b.angle * -side * Math.PI) / 180); c.scale(sc, 1);
  drawBrow(c, W, side, bs);
  c.restore();
}
/** the mouth of the ricks face: a closed line (m, b, p), the open vowels A (talk), E, O (o), U, a shout, a smirk smile and the laugh grin; dark inside, upper teeth, tongue */
function mouthD(c: CanvasRenderingContext2D, mx: number, my: number, W: number, m: MouthShape, tilt: number, mw = 1) {
  c.save(); c.translate(mx, my); c.rotate((tilt * Math.PI) / 180); c.scale(W * mw, W); c.lineJoin = c.lineCap = "round"; c.strokeStyle = INK;
  const both = m === "E" || m === "shout" || m === "grin";
  const open = (path: () => void) => {
    path(); c.fillStyle = "#3b0f19"; c.fill(); c.save(); path(); c.clip();
    c.fillStyle = "#f6f2ea"; c.fillRect(-0.4, -0.3, 0.8, m === "E" ? 0.05 : 0.04); if (both) c.fillRect(-0.4, (m === "E" ? 0.035 : 0.3) - 0.04, 0.8, 0.3);
    if (m !== "E") { c.fillStyle = "#e0707e"; c.beginPath(); c.ellipse(0, m === "shout" ? 0.24 : 0.16, 0.09, 0.07, 0, 0, 7); c.fill(); }
    c.strokeStyle = "rgba(0,0,0,.35)"; c.lineWidth = 0.006; c.beginPath(); for (let i = -4; i <= 4; i++) { c.moveTo(i * 0.04, -0.3); c.lineTo(i * 0.04, 0.3); } c.stroke(); c.restore();
    path(); c.strokeStyle = INK; c.lineWidth = 0.022; c.stroke();
  };
  const dshape = (w: number, h: number) => () => { c.beginPath(); c.moveTo(-w, -0.035); c.quadraticCurveTo(0, -0.06, w, -0.035); c.quadraticCurveTo(w * 0.95, h, 0, h); c.quadraticCurveTo(-w * 0.95, h, -w, -0.035); c.closePath(); };
  if (m === "line") { c.lineWidth = 0.035; c.beginPath(); c.moveTo(-0.07, 0); c.quadraticCurveTo(0, 0.012, 0.07, -0.006); c.stroke(); }
  else if (m === "smirk") { c.fillStyle = INK; c.beginPath(); c.moveTo(-0.15, -0.03); c.quadraticCurveTo(0, 0.13, 0.15, -0.03); c.quadraticCurveTo(0, 0.04, -0.15, -0.03); c.fill(); }
  else if (m === "o") open(() => { c.beginPath(); c.ellipse(0, 0.03, 0.07, 0.085, 0, 0, 7); });
  else if (m === "U") open(() => { c.beginPath(); c.ellipse(0, 0.01, 0.05, 0.05, 0, 0, 7); });
  else if (m === "E") open(() => { c.beginPath(); c.moveTo(-0.16, -0.035); c.quadraticCurveTo(0, -0.06, 0.16, -0.035); c.quadraticCurveTo(0.12, 0.09, 0, 0.09); c.quadraticCurveTo(-0.12, 0.09, -0.16, -0.035); c.closePath(); });
  else if (m === "grin") open(dshape(0.24, 0.2));
  else if (m === "shout") open(dshape(0.2, 0.3));
  else open(dshape(0.14, 0.17));
  c.restore();
}

/** a cut: the outer line over the top (radius per angle a, 0 = up), the hairline (v per u, in head radii, negative = up), its tufts, how low the sides come,
    `wave` for a curly edge, `stubble` for a buzz cut, `part` for a parting line */
type Cut = { outer: (a: number) => number; fringe: (u: number) => number; tufts: number; tuftD: number; side: number; wave?: number; stubble?: boolean; part?: number };
const CUTS: Record<HairCut, Cut> = {
  acak: { outer: (a) => 1.07 + 0.025 * Math.sin(a * 11), fringe: (u) => -0.66 + 0.03 * Math.sin(u * 5), tufts: 6, tuftD: 0.1, side: -0.3 },
  sapuan: { outer: (a) => 1.07 + 0.05 * Math.max(0, -a), fringe: (u) => -0.78 + 0.26 * ((u + 1) / 2) ** 1.6, tufts: 3, tuftD: 0.1, side: -0.28 },
  jabrik: { outer: (a) => 1.06 + 0.14 * Math.max(0, Math.cos(a * 6)) ** 4, fringe: () => -0.68, tufts: 5, tuftD: 0.07, side: -0.36 },
  belah: { outer: () => 1.07, fringe: (u) => -0.8 + 0.22 * Math.abs(u) ** 0.8, tufts: 0, tuftD: 0, side: -0.22, part: 0 },
  jambul: { outer: (a) => 1.05 + 0.32 * Math.exp(-(((a + 0.25) / 0.45) ** 2)), fringe: (u) => -0.76 + 0.06 * (u + 1) / 2, tufts: 0, tuftD: 0, side: -0.34 },
  cepak: { outer: () => 1.12, fringe: () => -0.7, tufts: 0, tuftD: 0, side: -0.45, stubble: true },
  keriting: { outer: () => 1.08, fringe: () => -0.66, tufts: 0, tuftD: 0, side: -0.3, wave: 13 },
  undercut: { outer: (a) => 1.06 + 0.08 * Math.exp(-((a / 0.6) ** 2)), fringe: (u) => -0.74 + 0.12 * Math.max(0, u), tufts: 2, tuftD: 0.08, side: -0.5 },
};
const rndH = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** a shoe seen from the side: flat sole, a rounded toe towards `d` (+1 right), a low heel, a darker sole line */
function drawShoe(c: CanvasRenderingContext2D, fx: number, fy: number, W: number, d: number, color: string, lw: number) {
  const sole = fy + 0.05 * W, heel = fx - d * 0.06 * W, toe = fx + d * 0.15 * W;
  c.save(); c.lineJoin = "round"; c.fillStyle = color; c.strokeStyle = INK; c.lineWidth = lw * 0.8; c.beginPath();
  c.moveTo(heel, sole); c.lineTo(toe - d * 0.04 * W, sole); c.quadraticCurveTo(toe + d * 0.012 * W, sole, toe, sole - 0.035 * W);
  c.quadraticCurveTo(toe - d * 0.01 * W, fy - 0.03 * W, fx + d * 0.02 * W, fy - 0.035 * W); c.lineTo(fx - d * 0.05 * W, fy - 0.04 * W);
  c.quadraticCurveTo(heel - d * 0.012 * W, fy - 0.02 * W, heel, sole); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = shade(color, -0.45); c.lineWidth = 0.02 * W; c.beginPath(); c.moveTo(heel + d * 0.01 * W, sole - 0.012 * W); c.lineTo(toe - d * 0.03 * W, sole - 0.012 * W); c.stroke();
  c.restore();
}
/** B97 hair (ian 2026-12-04, after RicksClips3000: "model rambut terlalu rame"): ONE flat cap on top of the head, drawn as a smooth hand line (curves through
    the points, no circles, no stack of locks): the outer line over the crown, short sideburns, a high hairline with a few short tufts, one outline, two or three
    darker lines and a light sheen. The forehead and the brows stay clear. */
function drawCut(c: CanvasRenderingContext2D, x: number, y: number, W: number, rx: number, ry: number, h: Cut, color: string, lw: number) {
  const P = (u: number, v: number): [number, number] => [x + u * rx, y + v * ry], pts: [number, number][] = [];
  for (let i = 0; i <= 44; i++) { const a = -1.42 + (2.84 * i) / 44, r = h.outer(a) + (h.wave ? 0.08 * Math.abs(Math.sin(a * h.wave)) : 0); const v = Math.min(h.side, -Math.cos(a) * r), lim = v > -0.7 ? Math.sqrt(1 - v * v) + 0.03 : 9; /* only the sideburns stay on the head: no horns */ pts.push(P(Math.sign(a) * Math.min(Math.abs(Math.sin(a) * r), lim), v)); }
  pts.push(P(0.98, h.side + 0.03));
  const steps = Math.max(10, h.tufts * 4);
  for (let i = 0; i <= steps; i++) { const u = 0.9 - (1.8 * i) / steps, tip = h.tufts ? Math.max(0, Math.sin((i / steps) * h.tufts * Math.PI)) ** 3 * h.tuftD * (0.7 + 0.6 * rndH(i + h.tufts)) : 0;
    pts.push(P(u, h.fringe(u) + tip + (h.wave ? 0.04 * Math.abs(Math.sin(u * h.wave)) : 0))); }
  pts.push(P(-0.98, h.side + 0.03));
  const path = () => { c.beginPath(); const n = pts.length; c.moveTo((pts[0][0] + pts[n - 1][0]) / 2, (pts[0][1] + pts[n - 1][1]) / 2);
    for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; c.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } c.closePath(); };
  c.save(); c.lineJoin = c.lineCap = "round";
  if (h.stubble) { c.save(); c.beginPath(); hp(c, x, y, rx, ry, true); c.clip(); }
  path(); c.fillStyle = color; c.fill(); c.strokeStyle = INK; c.lineWidth = lw * 0.9; c.stroke();
  if (h.stubble) c.restore();
  c.save(); path(); c.clip();
  if (h.stubble) { c.fillStyle = shade(color, -0.4); for (let i = 0; i < 60; i++) { const [sx, sy] = P(-0.95 + 1.9 * rndH(i), -1.0 + 0.3 * rndH(i + 50)); c.fillRect(sx, sy, 0.012 * W, 0.012 * W); } }
  else {
    // two or three darker lines that follow the hair's flow down to the hairline
    c.strokeStyle = shade(color, -0.45); c.lineWidth = 0.018 * W;
    for (const u of [-0.45, 0.1, 0.55]) { const [sx, sy] = P(u * 0.6, -1.0), [ex, ey] = P(u, h.fringe(u) + 0.02); c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo((sx + ex) / 2 + 0.05 * W, (sy + ey) / 2, ex, ey); c.stroke(); }
    c.strokeStyle = shade(color, 0.35); c.lineWidth = 0.02 * W; c.beginPath(); const [a0, b0] = P(-0.6, -0.78), [a1, b1] = P(-0.15, -0.98); c.moveTo(a0, b0); c.quadraticCurveTo(a0 + 0.04 * W, b1, a1, b1); c.stroke();
  }
  if (h.part !== undefined) { c.strokeStyle = INK; c.lineWidth = 0.014 * W; c.beginPath(); const [px, py] = P(h.part, -1.1), [qx, qy] = P(h.part, h.fringe(h.part)); c.moveTo(px, py); c.quadraticCurveTo(px + 0.02 * W, (py + qy) / 2, qx, qy); c.stroke(); }
  c.restore(); c.restore();
}
