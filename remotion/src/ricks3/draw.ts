/* Ricks flat 2D (2026-11-30, ian: "karakternya simple bukan 3d, flat stickman. mata hanya alis garis dan bulatan").
   A canvas-2D drawing of one flat person, to the numbers in out/ricks-reference-spec.md `## Measured`. Nothing here comes from drawStick, drawFace
   or the old Outfit type. Erasable TypeScript only (no enums, no parameter properties) so the same file runs in Node and is inlined into a page.
   Every size is a multiple of W, the white interior width of the head (1.0 = one head width). */
export type EyeShape = "bar" | "dot" | "ring" | "arc" | "line" | "wide";   // wide = panic: a big white eye with a tiny pupil
export type MouthShape = "line" | "smirk" | "talk" | "shout" | "grin" | "o" | "E" | "U";   // talk = the open "a"; E, U and o are the other vowels (B97)
export type Brow = { angle: number; lift: number };
/** B97 brow shapes of the ricks face (options sheet `RicksBrowSheet`) */
export type BrowStyle = "garis" | "lurus" | "lengkung" | "kacang" | "pendek" | "tebal";   // angle in degrees (+ = the inner end drops: angry), lift in W (+ = up)
export type Face = { eyeL: EyeShape; eyeR: EyeShape; lidL: number; lidR: number; tiltL: number; tiltR: number; browL: Brow; browR: Brow; mouth: { shape: MouthShape; x: number; tilt?: number }; look: { x: number; y: number }; sweat?: boolean; turn?: number; tilt?: number; hatTilt?: number };   // turn -1..1 (+ = faces the viewer's right), tilt = head tilt in degrees about the neck (+ = clockwise)
export type Hat = "beanie" | "tophat" | "bowler" | "helmet" | "ranger" | "headset" | "chef" | "cap" | "bandana" | "caping" | "peci" | "hardhat" | "police";   // B120: caping (a farmer's cone), peci (a black songkok), hardhat (a builder's helmet), police (a peaked cap)
export type Person = {
  skin: string; hair: "bald" | "short" | "long" | "bun" | "fringe" | "curly" | HairCut | FemHair; hairColor: string; hat?: Hat; hatColor?: string; hatColor2?: string;
  shirt: string; shirt2: string; garment: Garment; pants: string; shoe: string; /** B120: who the person is (src/ricks3/roles.ts): it decides the garment, hat, hair and extras */ role?: string; /** B120: a tie (its colour) */ tie?: string; /** B120: an ID card on a lanyard (the lanyard colour) */ idcard?: string;
  build: "slim" | "normal" | "round"; mustache?: boolean; beard?: boolean; glasses?: boolean; scarf?: string; badge?: boolean; patch?: string; headAspect?: number; /** B121: the face parts of the ricks face, who the person is (the expression is the Face): the jaw, the eyes' size, spacing and height, resting lids, the mouth width, a mark, stubble (no nose: ian 2026-12-06) */ head?: HeadShape; eyeForm?: EyeForm; eyeSize?: number; eyeGap?: number; eyeHigh?: number; lids?: number; mouthW?: number; mark?: Mark; stubble?: boolean; /** B123 women (ian 2026-12-06, option A of RicksWomenSheet): lashes (every woman has them; makeCast counts them), a hijab (the scarf colour; its inner cap hijab2), a skirt (its colour and length), long sleeves; her hair is one of FEM_HAIR */ hijab?: string; hijab2?: string; lashes?: boolean; skirt?: string; skirtLen?: "lutut" | "mata_kaki"; sleeve?: boolean; /** B90: "ricks" = the reference face: a wider, flatter-topped head (not a circle), big oval eyes with a thick brow touching them */ face?: "ricks"; brow?: BrowStyle; backpack?: string; hem?: string; rag?: string; grime?: boolean;
  /** drawn richer: folds, stitches and a hard shade on the clothes */ detail?: boolean;
};
/** B97 (ian 2026-12-04, option D): the new cuts of the ricks face, drawn as a cap with pointed tufts, darker strands and a light sheen */
/** B120: tee = a t-shirt, overall = a bib overall over the shirt, koko = baju koko (a band collar and an embroidered placket), service = a service uniform (collar flaps,
    shoulder straps, two flap pockets, a name tag), school = a school shirt (collar, a pocket with the school badge); "uniform" is the old plain button shirt */
export type Garment = "buttons" | "vest" | "dress" | "apron" | "uniform" | "jacket" | "tee" | "overall" | "koko" | "service" | "school" | "blus" | "gamis";   // blus = a blouse with a round collar, gamis = a long dress to the ankles with long sleeves
/** the women's hair: kuncir a ponytail, kuncir2 two pigtails, bob a bob with straight bangs, panjang long straight hair with a side part, cepol a top bun, kepang a braid over one shoulder */
export type FemHair = "kuncir" | "kuncir2" | "bob" | "panjang" | "cepol" | "kepang" | "ombak" | "cepol2";
export const FEM_HAIR: FemHair[] = ["kuncir", "kuncir2", "bob", "panjang", "cepol", "kepang", "ombak", "cepol2"];
/** B121: the jaw of the ricks head (the top, where the hair sits, stays): bulat = the default, kotak = a square jaw, lancip = a pointed chin, lebar = full cheeks, lonjong = a long chin */
export const HEAD_SHAPES = ["bulat", "kotak", "lancip", "lebar", "lonjong", "pir", "tegas", "berlian", "hati"] as const;
export type HeadShape = typeof HEAD_SHAPES[number];
/** Resting proportions. Blinks, laughter and alarm still use the expression's own shapes. */
const EYE_RADII = { oval: [0.068, 0.092], bundar: [0.081, 0.081], tinggi: [0.054, 0.109], pipih: [0.088, 0.060] } as const;
export type EyeForm = keyof typeof EYE_RADII;
/** B121: tahi = a mole on the cheek, bintik = freckles, lesung = dimples by the mouth, codet = a slit through one brow */
export type Mark = "tahi" | "bintik" | "lesung" | "codet";
export type HairCut = "acak" | "sapuan" | "jabrik" | "belah" | "jambul" | "cepak" | "keriting" | "undercut" | "tirai" | "rata" | "puncak" | "ikal" | "klimis" | "poni";
export type Leg = [number, number, number, number];   // knee x, knee y, foot x, foot y in W from the hip centre (x absolute, y down)
export type Pose = { /** Camera elevation and the vertical projection in head widths. */
  view?: { pitch: number; height: number; offset: number };
  run?: { travel: number; weight: number }; // signed screen travel and stride blend
  /** Signed lateral component of the feet on the ground, independent of the gaze. */ footTurn?: number; /** the hips stand this far (W) beside the feet, so a leaning body keeps its balance */ hip?: number; /** the share of the lean the head takes (default 0.35) */ follow?: number; /** the head off its place on the neck [right, down] in W */ headAt?: [number, number]; /** how far the forearm of the left and the right arm trails behind its hand [out, down] in W (act.ts, a `lively` person) */ drag?: [[number, number], [number, number]]; breath?: number; lArm: [number, number, number, number]; rArm: [number, number, number, number]; legs: "stand" | "wide" | "step"; lean?: number; turn?: number; leg?: [Leg, Leg]; /** B118: a deep bend uses a tighter radius around the same knee */ bend?: number; prop?: "cup" | "paper" | "wrench" | "helmet"; propL?: "cup" | "paper" | "wrench" | "helmet" };   // turn = body turn -1..1 (moves the costume centre line)   // lean = body lean in degrees about the hips (+ = clockwise, top to the right)   // arm = [elbow x, elbow y, hand x, hand y] in W from the shoulder, x positive = away from the body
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

// Change only the lower contour. The crown anchors every haircut and hat.
const jawPower: Record<HeadShape, number> = {
  bulat: 2.15, kotak: 3.4, lancip: 2.15, lebar: 2.15, lonjong: 2.15,
  pir: 2.65, tegas: 3.65, berlian: 1.55, hati: 2.5,
};
const hp = (c: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, R = false, jaw = 0, shape: HeadShape = "bulat") => { for (let i = 0; i <= 64; i++) { const t = (i / 64) * Math.PI * 2, sn = Math.sin(t), cs = Math.cos(t), n = R ? (sn < 0 ? 2.5 : jawPower[shape]) : 2, ux = R ? Math.sign(cs) * Math.pow(Math.abs(cs), 2 / n) : cs, uy = R ? Math.sign(sn) * Math.pow(Math.abs(sn), 2 / n) : sn, lo = Math.max(0, uy);
  const wx = shape === "pir" ? 1 + 0.23 * Math.sin(lo * Math.PI * 0.86) ** 2
    : shape === "tegas" ? 1 - 0.2 * lo
    : shape === "berlian" ? 1 + 0.14 * Math.sin(lo * Math.PI * 1.45)
    : shape === "hati" ? 1 - 0.44 * lo ** 2.6
    : shape === "lancip" ? 1 - 0.3 * lo ** 1.6 : shape === "lebar" ? 1 + 0.09 * Math.sin(Math.PI * Math.min(1, lo * 1.15)) : shape === "lonjong" ? 1 - 0.1 * lo ** 2 : 1, wy = shape === "hati" ? 1.06 : shape === "tegas" ? 1.19 : shape === "berlian" ? 1.12 : shape === "lonjong" ? 1.16 : shape === "lancip" ? 1.06 : 1;   // B121: the jaw
  (i ? c.lineTo : c.moveTo).call(c, x + rx * ux * wx * (1 - 0.1 * Math.pow(Math.max(0, (uy + 0.35) / 1.35), 2)), y + ry * uy * (uy > 0 ? (1 + jaw) * wy : 1)); } c.closePath(); };
/** the head: its centre (x, y), the interior width W. Draws skin, shading, hair, face, hat. */
/** B128: how far the face (the eyes' centre, the mouth) moves over at a full head turn, in head widths: 0.3 (the three-quarter of RicksClips3000; 0.19 read as a front face) */
export const TURN_K = 0.3;
export function drawHead(c: CanvasRenderingContext2D, x: number, y: number, W: number, p: Person, f: Face, light: Light, pitch = 0) {
  const lw = OUT * W * 1.15, asp = p.headAspect ?? 0.95, rx = W / 2 + lw / 2, ry = (W * asp) / 2 + lw / 2;
  const R = p.face === "ricks", hs = R ? p.head ?? "bulat" : "bulat", up = R ? (p.eyeHigh ?? 0) * 0.05 * W : 0, eyeY = y + (W * asp) / 2 - 0.5 * W - up + 0.095 * W * pitch, ex = (R ? 0.135 * (p.eyeGap ?? 1) : 0.15) * W, jaw = R ? (MOUTH_OPEN[f.mouth.shape] ?? 0) * 0.06 : 0;   // B97: the jaw drops with the mouth   // the eye centre is 0.5 W above the chin line of the white
  c.save(); c.lineCap = c.lineJoin = "round";
  if (f.tilt) { const ny = y + 0.45 * W; c.translate(x, ny); c.rotate((f.tilt * Math.PI) / 180); c.translate(-x, -ny); }
  const T = f.turn ?? 0, tsg = Math.sign(T), ta = Math.abs(T), ecx = (side: number) => x + T * TURN_K * W + side * ex * (side === tsg ? 1 - 0.22 * ta : 1 + 0.05 * ta), esc = (side: number) => (side === tsg ? 1 - 0.45 * ta : 1);   // the far eye is narrower and nearer the edge (B128: the RicksClips three-quarter, the face well over to the facing side)
  if (p.hair === "long") { c.fillStyle = p.hairColor; c.strokeStyle = INK; c.lineWidth = lw; c.beginPath(); c.moveTo(x - rx * 1.05, y - ry * 0.1); c.quadraticCurveTo(x - rx * 1.16, y + ry * 0.7, x - rx * 0.9, y + ry * 0.82); c.lineTo(x + rx * 0.9, y + ry * 0.82); c.quadraticCurveTo(x + rx * 1.16, y + ry * 0.7, x + rx * 1.05, y - ry * 0.1); c.closePath(); c.fill(); c.stroke(); }   // the back of long hair, behind the head
  c.beginPath(); hp(c, x, y, rx, ry, R, jaw, hs); c.fillStyle = p.skin; c.fill();
  c.save(); c.beginPath(); hp(c, x, y, rx, ry, R, jaw, hs); c.clip();   // soft shading: a crescent on the side away from the light, no hard edge
  const g = c.createRadialGradient(x + light.x * 0.34 * W, y + light.y * 0.34 * W, W * 0.3, x + light.x * 0.34 * W, y + light.y * 0.34 * W, W * 0.8);   // B118 b: a rounder head (from 0.42 W, .26 before)
  g.addColorStop(0, "rgba(70,55,110,0)"); g.addColorStop(1, "rgba(70,55,110,.34)"); c.fillStyle = g; c.fillRect(x - W, y - W, 2 * W, 2 * W); c.restore();
  c.strokeStyle = INK; c.lineWidth = lw; c.beginPath(); hp(c, x, y, rx, ry, R, jaw, hs); c.stroke();
  if (p.hijab) drawHijab(c, x, y, W, rx, ry, eyeY, f.turn ?? 0, p, lw); else {
    // Rotate the hairline down over the forehead while keeping the crown fixed.
    c.save(); c.translate(0, y - ry); c.scale(1, 1 + 0.19 * pitch); c.translate(0, ry - y);
    drawHair(c, x, y, W, asp, p, lw, f.turn ?? 0); c.restore();
  }
  if (p.beard) { c.fillStyle = p.hairColor; c.strokeStyle = INK; c.lineWidth = lw * 0.9; c.save(); c.beginPath(); hp(c, x, y, rx, ry, R, 0, hs); c.clip(); c.beginPath(); c.moveTo(x - rx * 1.1, y + ry * 0.35); c.quadraticCurveTo(x - rx * 0.5, y + ry * 0.66, x, y + ry * 0.64); c.quadraticCurveTo(x + rx * 0.5, y + ry * 0.66, x + rx * 1.1, y + ry * 0.35); c.lineTo(x + rx * 1.1, y + ry * 1.3); c.lineTo(x - rx * 1.1, y + ry * 1.3); c.closePath(); c.fill(); c.restore(); c.beginPath(); c.moveTo(x - rx * 0.95, y + ry * 0.35); c.quadraticCurveTo(x - rx * 0.5, y + ry * 0.66, x, y + ry * 0.64); c.quadraticCurveTo(x + rx * 0.5, y + ry * 0.66, x + rx * 0.95, y + ry * 0.35); c.stroke(); }
  // ---- face ----
  const fx = (k: number) => x + T * k * (TURN_K / 0.19) * W;   // a point of the face moves with the head turn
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
  if (R) { const es = p.eyeSize ?? 1, rl = p.lids ?? 0; eyeD(c, ecx(-1), eyeY, W, -1, f.eyeL, Math.min(0.62, f.lidL + rl), f.browL, f.look, esc(-1), p.brow, es, p.lashes, p.eyeForm); eyeD(c, ecx(1), eyeY, W, 1, f.eyeR, Math.min(0.62, f.lidR + rl), f.browR, f.look, esc(1), p.brow, es, p.lashes, p.eyeForm);
    if (p.mark === "codet") { c.save(); c.strokeStyle = p.skin; c.lineWidth = 0.028 * W; c.lineCap = "butt"; const bx = ecx(1) + 0.035 * W * esc(1), by = eyeY - 0.092 * W * es - 0.05 * W; c.beginPath(); c.moveTo(bx - 0.03 * W, by - 0.07 * W); c.lineTo(bx + 0.02 * W, by + 0.06 * W); c.stroke(); c.restore(); }   // B121: a slit through the brow
}
  else { eye(-1, f.eyeL, f.lidL, f.tiltL); eye(1, f.eyeR, f.lidR, f.tiltR); }
  // the brow: a plain bar. B90 (the reference face): a thick bar lying directly on the eye (touching it), the expression is the angle and a small lift, the lid pulls it down
  const brow = (side: -1 | 1, b: Brow, lid: number) => { c.save(); if (R) { c.translate(ecx(side), eyeY - 0.098 * W - b.lift * W * 0.4 + lid * 0.035 * W); c.rotate((b.angle * -side * Math.PI) / 180); c.lineWidth = 0.075 * W; c.strokeStyle = INK; c.beginPath(); c.moveTo(-0.115 * W * esc(side), 0); c.lineTo(0.115 * W * esc(side), 0); c.stroke(); c.restore(); return; }
    c.translate(ecx(side) + side * (0.13 - ex / W) * W * esc(side), eyeY - 0.2 * W - b.lift * W); c.rotate((b.angle * -side * Math.PI) / 180); c.lineWidth = 0.038 * W; c.strokeStyle = INK; c.beginPath(); c.moveTo(-0.095 * W * esc(side), 0); c.lineTo(0.095 * W * esc(side), 0); c.stroke(); c.restore(); };
  if (!R) { brow(-1, f.browL, f.lidL); brow(1, f.browR, f.lidR); }
  if (p.glasses) { c.strokeStyle = INK; c.lineWidth = 0.018 * W; for (const s of [-1, 1]) { c.beginPath(); c.arc(ecx(s), eyeY, 0.125 * W * esc(s), 0, 7); c.stroke(); } c.beginPath(); c.moveTo(ecx(-1) + 0.125 * W * esc(-1), eyeY); c.lineTo(ecx(1) - 0.125 * W * esc(1), eyeY); c.stroke(); }
  // mouth: 24 % W below the eye centre
  const mx = x + T * (TURN_K + 0.01) * W + f.mouth.x * W, my = eyeY + up + (0.24 - 0.043 * pitch) * W + (R ? (MOUTH_OPEN[f.mouth.shape] ?? 0) * 0.03 * W : 0);
  let seat = { dx: 0, far: 1 };   // B209: the mouth stays inside the head line; the dimples and the moustache go with it
  if (R) { const mw = p.mouthW ?? 1, tilt = f.mouth.tilt ?? 0, far = tsg * (Math.cos((tilt * Math.PI) / 180) < 0 ? -1 : 1);
    if (tsg) { const head: [number, number][] = [], add = (a: number, b: number) => { head.push([a, b]); }; hp({ moveTo: add, lineTo: add, closePath() {} } as unknown as CanvasRenderingContext2D, x, y, rx, ry, R, jaw, hs); seat = seatMouth(head, x, mx, my, W, f, mw, tsg, lw); }
    c.save(); c.beginPath(); hp(c, x, y, rx, ry, R, jaw, hs); c.clip(); mouthD(c, mx + seat.dx, my, W, f.mouth.shape, tilt, mw, far < 0 ? seat.far : 1, far > 0 ? seat.far : 1); c.restore();
    if (p.mark === "lesung") { c.save(); c.strokeStyle = INK; c.lineWidth = 0.016 * W; c.lineCap = "round"; for (const s of [-1, 1]) { const dx = mx + seat.dx + s * (0.09 * mw + 0.05) * (s === tsg ? seat.far : 1) * W; c.beginPath(); c.arc(dx - s * 0.03 * W, my - 0.005 * W, 0.03 * W, s > 0 ? -0.35 * Math.PI : 0.65 * Math.PI, s > 0 ? 0.35 * Math.PI : 1.35 * Math.PI); c.stroke(); } c.restore(); } }   // B121: the mouth width, dimples by its corners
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
  if (p.mustache) { c.save(); c.translate(seat.dx, 0); c.fillStyle = p.hairColor === "#e8e8e8" ? "#bdbdbd" : p.hairColor; c.strokeStyle = INK; c.lineWidth = 0.016 * W; c.beginPath(); c.moveTo(mx, my - 0.1 * W); c.quadraticCurveTo(mx - 0.16 * W, my - 0.17 * W, mx - 0.25 * W, my - 0.05 * W); c.quadraticCurveTo(mx - 0.12 * W, my - 0.07 * W, mx, my - 0.04 * W); c.quadraticCurveTo(mx + 0.12 * W, my - 0.07 * W, mx + 0.25 * W, my - 0.05 * W); c.quadraticCurveTo(mx + 0.16 * W, my - 0.17 * W, mx, my - 0.1 * W); c.fill(); c.stroke(); c.restore(); }
  if (f.sweat) { c.fillStyle = "#7cc8ff"; c.strokeStyle = INK; c.lineWidth = 0.02 * W; const sx = x - 0.43 * W, sy = y - 0.28 * W; c.beginPath(); c.moveTo(sx, sy - 0.09 * W); c.quadraticCurveTo(sx + 0.075 * W, sy + 0.03 * W, sx, sy + 0.06 * W); c.quadraticCurveTo(sx - 0.075 * W, sy + 0.03 * W, sx, sy - 0.09 * W); c.fill(); c.stroke(); }
  if (p.hat && !p.hijab) { c.save(); if (f.hatTilt) { c.translate(x, y - 0.1 * W); c.rotate((f.hatTilt * Math.PI) / 180); c.translate(-x, -(y - 0.1 * W)); } if (p.hat === "bandana" && T < -0.15) { c.translate(x, 0); c.scale(-1, 1); c.translate(-x, 0); } drawHat(c, x, y + 0.068 * W * pitch, W, asp, p, lw, pitch); c.restore(); }   // B128: the bandana's knot hangs at the back of the head
  c.restore();
}
/** a hijab (pashmina style): the scarf covers the head, ears and neck and falls over the chest; the face shows in an oval with the inner cap's band round it. It is one shape bigger than the head (the head never shows through it). */
function drawHijab(c: CanvasRenderingContext2D, x: number, y: number, W: number, rx: number, ry: number, eyeY: number, T: number, p: Person, lw: number) {
  const col = p.hijab!, m = 0.06 * W, ox = T * 0.05 * W, fcx = x + T * TURN_K * W, fcy = eyeY + 0.07 * W, frx = 0.375 * W, fry = 0.4 * W;
  const hood = () => { c.moveTo(x + ox, y - ry - m); c.bezierCurveTo(x + ox + (rx + m) * 0.72, y - ry - m, x + rx + m, y - ry * 0.62, x + rx + m, y + ry * 0.1);
    c.bezierCurveTo(x + rx + m * 0.8, y + ry * 0.7, x + 0.56 * W, y + 0.6 * W, x + 0.54 * W, y + 0.8 * W); c.quadraticCurveTo(x + 0.3 * W, y + 0.92 * W, x, y + 0.94 * W); c.quadraticCurveTo(x - 0.3 * W, y + 0.92 * W, x - 0.54 * W, y + 0.8 * W);
    c.bezierCurveTo(x - 0.56 * W, y + 0.6 * W, x - rx - m * 0.8, y + ry * 0.7, x - rx - m, y + ry * 0.1); c.bezierCurveTo(x - rx - m, y - ry * 0.62, x + ox - (rx + m) * 0.72, y - ry - m, x + ox, y - ry - m); c.closePath(); };
  const oval = (k: number) => { c.moveTo(fcx + frx + k, fcy); c.ellipse(fcx, fcy, frx + k, fry + k, 0, 0, Math.PI * 2); };
  c.save(); c.beginPath(); hood(); oval(0.05 * W); c.fillStyle = col; c.fill("evenodd");
  c.beginPath(); hood(); c.clip(); const g = c.createLinearGradient(x - W, 0, x + W, 0); g.addColorStop(0, "rgba(40,30,70,.18)"); g.addColorStop(0.5, "rgba(40,30,70,0)"); g.addColorStop(1, "rgba(40,30,70,.12)"); c.fillStyle = g; c.beginPath(); hood(); oval(0.05 * W); c.fill("evenodd"); c.restore();
  c.beginPath(); oval(0.05 * W); oval(0); c.fillStyle = p.hijab2 ?? shade(col, -0.32); c.fill("evenodd");   // the inner cap's band round the face
  c.strokeStyle = shade(col, -0.3); c.lineWidth = lw * 0.6; c.beginPath(); for (const s of [-1, 1]) { c.moveTo(fcx + s * 0.18 * W, fcy + fry + 0.06 * W); c.quadraticCurveTo(x + s * 0.28 * W, y + 0.66 * W, x + s * 0.32 * W, y + 0.86 * W); } c.moveTo(fcx - 0.2 * W, fcy + fry + 0.09 * W); c.quadraticCurveTo(fcx, fcy + fry + 0.2 * W, fcx + 0.2 * W, fcy + fry + 0.09 * W); c.stroke();   // folds under the chin and down the drape
  c.strokeStyle = INK; c.lineWidth = lw; c.beginPath(); hood(); c.stroke(); c.lineWidth = lw * 0.8; c.beginPath(); oval(0); c.stroke(); c.lineWidth = lw * 0.5; c.beginPath(); oval(0.05 * W); c.stroke();
}
/** the women's hair that hangs behind the body (a ponytail, pigtails, long hair, the back of a bob): drawn before the body */
function drawHairBack(c: CanvasRenderingContext2D, x: number, y: number, W: number, p: Person, T: number) {
  if (p.hijab || !(FEM_HAIR as string[]).includes(p.hair)) return;
  const lw = OUT * W * 1.15, rx = W / 2 + lw / 2, ry = (W * (p.headAspect ?? 0.95)) / 2 + lw / 2, sd = T > 0.05 ? -1 : 1;
  c.save(); c.lineCap = c.lineJoin = "round"; c.fillStyle = p.hairColor; c.strokeStyle = INK; c.lineWidth = lw * 0.9; c.beginPath();
  const tail = (s: number, ax: number, ay: number, ox: number, tx: number, ty: number, w: number) => { c.moveTo(x + s * ax, y + ay); c.bezierCurveTo(x + s * (ox + w), y + ay, x + s * (ox + w), y + (ay + ty) * 0.55, x + s * tx, y + ty); c.bezierCurveTo(x + s * (ox - w * 0.2), y + (ay + ty) * 0.6, x + s * (ax - w * 0.6), y + ay + 0.2 * W, x + s * ax, y + ay); };
  if (p.hair === "ombak") {
    // Shoulder-length waves, with one continuous outline behind the neck.
    c.moveTo(x - rx * 0.83, y - ry * 0.72);
    for (const s of [-1, 1]) {
      const u = (k: number) => x + s * k * W;
      if (s === 1) c.moveTo(x + rx * 0.83, y - ry * 0.72);
      c.bezierCurveTo(u(0.69), y, u(0.46), y + 0.20 * W, u(0.68), y + 0.44 * W);
      c.quadraticCurveTo(u(0.64), y + 0.49 * W, u(0.54), y + 0.47 * W);
      c.quadraticCurveTo(u(0.55), y + 0.58 * W, u(0.62), y + 0.63 * W);
      c.quadraticCurveTo(u(0.39), y + 0.78 * W, x, y + 0.64 * W);
      c.lineTo(x, y - ry * 0.72);
    }
  }
  else if (p.hair === "panjang") { c.moveTo(x - rx * 0.9, y - ry * 0.6); c.bezierCurveTo(x - rx * 1.2, y + ry * 0.2, x - 0.56 * W, y + 0.55 * W, x - 0.5 * W, y + 0.94 * W); c.quadraticCurveTo(x - 0.35 * W, y + 1.0 * W, x - 0.17 * W, y + 0.95 * W); c.quadraticCurveTo(x, y + 1.02 * W, x + 0.17 * W, y + 0.95 * W); c.quadraticCurveTo(x + 0.35 * W, y + 1.0 * W, x + 0.5 * W, y + 0.94 * W); c.bezierCurveTo(x + 0.56 * W, y + 0.55 * W, x + rx * 1.2, y + ry * 0.2, x + rx * 0.9, y - ry * 0.6); c.closePath(); }
  else if (p.hair === "bob") { c.moveTo(x - rx * 0.98, y - ry * 0.5); c.bezierCurveTo(x - rx * 1.16, y, x - rx * 1.15, y + ry * 0.6, x - rx * 1.04, y + ry * 0.84); c.quadraticCurveTo(x, y + ry * 0.96, x + rx * 1.04, y + ry * 0.84); c.bezierCurveTo(x + rx * 1.15, y + ry * 0.6, x + rx * 1.16, y, x + rx * 0.98, y - ry * 0.5); c.closePath(); }
  else if (p.hair === "kuncir") tail(sd, rx * 0.55, -ry * 0.78, rx * 1.2, rx * 1.05, ry * 1.45, 0.2 * W);
  else if (p.hair === "kuncir2") { for (const s of [-1, 1]) tail(s, rx * 0.86, -ry * 0.25, rx * 1.28, rx * 1.38, ry * 1.1, 0.13 * W); }
  else { c.restore(); return; }
  c.fill(); c.stroke();
  c.strokeStyle = shade(p.hairColor, -0.35); c.lineWidth = lw * 0.45; c.beginPath();
  if (p.hair === "panjang") for (const f of [-0.4, -0.25, 0.25, 0.4]) { c.moveTo(x + f * W * 1.15, y + 0.2 * W); c.quadraticCurveTo(x + f * W * 1.25, y + 0.55 * W, x + f * W * 1.05, y + 0.9 * W); }
  c.stroke();
  if (p.hair === "kuncir" || p.hair === "kuncir2") { c.fillStyle = p.hatColor2 ?? "#e8556d"; c.strokeStyle = INK; c.lineWidth = lw * 0.7; for (const s of p.hair === "kuncir" ? [sd] : [-1, 1]) { const bx = x + s * (p.hair === "kuncir" ? rx * 0.92 : rx * 1.02), by = y + (p.hair === "kuncir" ? -ry * 0.62 : -ry * 0.12); c.beginPath(); c.ellipse(bx, by, 0.055 * W, 0.075 * W, s * 0.5, 0, 7); c.fill(); c.stroke(); } }   // the hair tie
  c.restore();
}
/** the front of the women's hair: a cap clipped to the head (with straight bangs, a side part or pulled back), locks beside the face, a top bun or a braid in front of one shoulder */
function drawFemHair(c: CanvasRenderingContext2D, x: number, y: number, W: number, p: Person, lw: number, T: number) {
  const R = p.face === "ricks", rx = W / 2 + lw / 2, ry = (W * (p.headAspect ?? 0.95)) / 2 + lw / 2, h = p.hair, ox = T * 0.06 * W, dark = shade(p.hairColor, -0.35), sd = T > 0.05 ? -1 : 1;
  c.save(); c.lineCap = c.lineJoin = "round"; c.fillStyle = p.hairColor; c.strokeStyle = INK; c.lineWidth = lw * 0.9;
  if (h === "bob" || h === "panjang") for (const s of [-1, 1]) { const bob = h === "bob", bottom = bob ? y + ry * 0.8 : y + 0.85 * W; c.beginPath(); c.moveTo(x + s * rx * 0.72, y - ry * 0.5); c.quadraticCurveTo(x + s * rx * 0.68, y + ry * 0.3, x + s * rx * (bob ? 0.8 : 0.76), bottom); c.quadraticCurveTo(x + s * rx * 0.94, bottom + 0.035 * W, x + s * rx * (bob ? 1.05 : 1.0), bottom - 0.05 * W); c.quadraticCurveTo(x + s * rx * (bob ? 1.08 : 1.05), y, x + s * rx * 0.98, y - ry * 0.5); c.closePath(); c.fill(); c.stroke(); }   // locks beside the face, under the cap
  c.save(); c.beginPath(); hp(c, x, y, rx, ry, R, 0, R ? p.head ?? "bulat" : "bulat"); c.clip(); c.beginPath(); c.moveTo(x - rx * 1.2, y + ry * 0.4); c.lineTo(x - rx * 1.2, y - ry * 1.3); c.lineTo(x + rx * 1.2, y - ry * 1.3); c.lineTo(x + rx * 1.2, y + ry * 0.4);
  if (h === "bob") { c.lineTo(x + rx * 0.74, y + ry * 0.4); c.lineTo(x + rx * 0.72, y - ry * 0.4); for (let i = 0; i <= 8; i++) { const u = 0.72 - (1.44 * i) / 8; c.lineTo(x + ox + u * rx, y - ry * (0.38 + (i % 2 ? 0.04 : 0))); } c.lineTo(x - rx * 0.74, y + ry * 0.4); }   // straight bangs with soft points
  else if (h === "ombak") {
    c.lineTo(x + rx, y - ry * 0.16);
    c.quadraticCurveTo(x + rx * 0.61, y - ry * 0.37, x + ox + rx * 0.38, y - ry * 0.76);
    c.quadraticCurveTo(x + ox - rx * 0.17, y - ry * 0.51, x - rx * 0.7, y - ry * 0.49);
    c.lineTo(x - rx, y - ry * 0.12);
  }
  else if (h === "panjang") { c.lineTo(x + rx * 0.78, y + ry * 0.4); c.quadraticCurveTo(x + rx * 0.7, y - ry * 0.35, x + ox + rx * 0.2, y - ry * 0.68); c.quadraticCurveTo(x + ox - rx * 0.4, y - ry * 0.4, x - rx * 0.78, y + ry * 0.4); }   // a side part, the hair swept to one side
  else { c.quadraticCurveTo(x + rx * 0.95, y - ry * 0.5, x + ox, y - ry * 0.66); c.quadraticCurveTo(x - rx * 0.95, y - ry * 0.5, x - rx * 1.2, y + ry * 0.4); }   // pulled back: the forehead shows
  c.closePath(); c.fill(); c.stroke();
  if (h === "ombak" || h === "cepol2") c.clip(); // keep the flow lines above the hairline
  c.strokeStyle = dark; c.lineWidth = lw * 0.45; c.beginPath(); for (const f of [-0.5, -0.2, 0.15, 0.45]) { c.moveTo(x + ox + f * rx * 0.4, y - ry * 1.0); c.quadraticCurveTo(x + ox + f * rx * 1.1, y - ry * 0.8, x + ox + f * rx * 1.5, y - ry * (h === "bob" ? 0.45 : 0.3)); } c.stroke(); c.restore();
  c.fillStyle = p.hairColor; c.strokeStyle = INK; c.lineWidth = lw * 0.9;
  if (h === "cepol2") for (const s of [-1, 1]) {
    const bx = x + s * rx * 0.82 + ox, by = y - ry * 0.81;
    c.save(); c.translate(bx, by); c.rotate(0.55 * s);
    c.beginPath(); c.ellipse(0, 0, W * 0.159, W * 0.133, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.strokeStyle = dark; c.lineWidth = lw * 0.5; c.beginPath();
    c.arc(0, 0, W * 0.095, 3.5, 5.6); c.stroke();
    c.strokeStyle = p.hatColor2 ?? "#e8556d"; c.lineWidth = lw; c.beginPath();
    c.moveTo(-W * 0.089, W * 0.099); c.lineTo(W * 0.089, W * 0.099); c.stroke(); c.restore();
  }
  if (h === "cepol") { const bx = x + ox * 1.5, by = y - ry - 0.13 * W; c.beginPath(); c.arc(bx, by, 0.2 * W, 0, 7); c.fill(); c.stroke(); c.strokeStyle = dark; c.lineWidth = lw * 0.45; c.beginPath(); c.arc(bx, by, 0.12 * W, 3.6, 5.6); c.arc(bx + 0.02 * W, by + 0.02 * W, 0.07 * W, 0.4, 2.4); c.stroke(); c.fillStyle = p.hatColor2 ?? "#e8556d"; c.strokeStyle = INK; c.lineWidth = lw * 0.7; rr(c, bx - 0.15 * W, by + 0.13 * W, 0.3 * W, 0.07 * W, 0.03 * W); c.fill(); c.stroke(); }   // a top bun with a band
  if (h === "kepang") { const bx = x + sd * rx * 0.9, by = y + ry * 0.2, L = 0.66 * W, at = (t: number) => bx + sd * 0.06 * W * Math.sin(t * 2.4), wd = (t: number) => 0.085 * W * (1 - 0.35 * t);
    c.beginPath(); for (let i = 0; i <= 12; i++) { const t = i / 12; c.lineTo(at(t) - wd(t), by + t * L); } for (let i = 12; i >= 0; i--) { const t = i / 12; c.lineTo(at(t) + wd(t), by + t * L); } c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = dark; c.lineWidth = lw * 0.5; c.beginPath(); for (let i = 1; i < 7; i++) { const t = i / 7, t2 = (i + 0.5) / 7; c.moveTo(at(t) - wd(t) * 0.8, by + t * L); c.quadraticCurveTo(at(t2), by + t2 * L - 0.01 * W, at(t) + wd(t) * 0.8, by + t * L - 0.035 * W); } c.stroke();
    const ty = by + L; c.fillStyle = p.hatColor2 ?? "#e8556d"; c.strokeStyle = INK; c.lineWidth = lw * 0.7; c.beginPath(); c.ellipse(at(1), ty, 0.06 * W, 0.035 * W, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = p.hairColor; c.beginPath(); c.moveTo(at(1) - 0.03 * W, ty + 0.02 * W); c.quadraticCurveTo(at(1) - 0.07 * W, ty + 0.12 * W, at(1) - 0.04 * W, ty + 0.16 * W); c.lineTo(at(1) + 0.05 * W, ty + 0.15 * W); c.quadraticCurveTo(at(1) + 0.06 * W, ty + 0.1 * W, at(1) + 0.03 * W, ty + 0.02 * W); c.closePath(); c.fill(); c.stroke(); }   // a braid over the shoulder, a tie, a tuft
  c.restore();
}
function drawHair(c: CanvasRenderingContext2D, x: number, y: number, W: number, asp: number, p: Person, lw: number, T = 0) {
  if (p.hair === "bald") return;
  if ((FEM_HAIR as string[]).includes(p.hair)) { drawFemHair(c, x, y, W, p, lw, T); return; }
  if (p.hair in CUTS) { const rx = W / 2 + lw / 2, ry = (W * asp) / 2 + lw / 2; drawCut(c, x, y, W, rx, ry, CUTS[p.hair as HairCut], p.hairColor, lw, T); return; }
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
function drawHat(c: CanvasRenderingContext2D, x: number, y: number, W: number, asp: number, p: Person, lw: number, pitch: number) {
  const top = y - (W * asp) / 2 - lw / 2 - 0.07 * W, col = p.hatColor ?? "#888", col2 = p.hatColor2 ?? "#444"; c.strokeStyle = INK; c.lineWidth = lw * 0.9; c.fillStyle = col;
  const band = (yy: number, h: number, w: number, cc: string) => { c.fillStyle = cc; rr(c, x - w / 2, yy, w, h, h / 3); c.fill(); c.stroke(); };
  if (p.hat === "tophat") { const ww = 0.62 * W, hh = 0.62 * W, by = top + 0.2 * W; c.fillStyle = col; rr(c, x - ww / 2, by - hh, ww, hh, 0.04 * W); c.fill(); c.stroke(); c.fillStyle = "rgba(60,60,90,.12)"; c.fillRect(x + ww * 0.12, by - hh + lw, ww * 0.38 - lw * 0.5, hh - lw); band(by - 0.13 * W, 0.12 * W, ww, col2); c.fillStyle = col; c.beginPath(); c.ellipse(x, by + 0.03 * W, 0.52 * W, 0.075 * W, 0, 0, 7); c.fill(); c.stroke(); }
  else if (p.hat === "beanie") { c.fillStyle = col; c.beginPath(); c.moveTo(x - 0.5 * W, top + 0.3 * W); c.quadraticCurveTo(x - 0.52 * W, top - 0.28 * W, x, top - 0.28 * W); c.quadraticCurveTo(x + 0.52 * W, top - 0.28 * W, x + 0.5 * W, top + 0.3 * W); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = shade(col, -0.3); c.lineWidth = lw * 0.4; c.beginPath(); for (let i = -3; i <= 3; i++) { c.moveTo(x + i * 0.11 * W, top - 0.2 * W + i * i * 0.022 * W); c.lineTo(x + i * 0.12 * W, top + 0.14 * W); } c.stroke(); band(top + 0.12 * W, 0.2 * W, 1.02 * W, shade(col, -0.18)); }
  else if (p.hat === "bowler") { c.fillStyle = col; c.beginPath(); c.moveTo(x - 0.46 * W, top + 0.2 * W); c.quadraticCurveTo(x - 0.48 * W, top - 0.3 * W, x, top - 0.3 * W); c.quadraticCurveTo(x + 0.48 * W, top - 0.3 * W, x + 0.46 * W, top + 0.2 * W); c.closePath(); c.fill(); c.stroke(); band(top + 0.1 * W, 0.1 * W, 0.94 * W, col2); c.fillStyle = col; c.beginPath(); c.ellipse(x, top + 0.2 * W, 0.62 * W, (0.08 + 0.105 * pitch) * W, 0, 0, 7); c.fill(); c.stroke(); }
  else if (p.hat === "helmet") { c.fillStyle = "#b9c0c9"; c.beginPath(); c.moveTo(x - 0.54 * W, top + 0.28 * W); c.quadraticCurveTo(x - 0.56 * W, top - 0.32 * W, x, top - 0.32 * W); c.quadraticCurveTo(x + 0.56 * W, top - 0.32 * W, x + 0.54 * W, top + 0.28 * W); c.closePath(); c.fill(); c.stroke(); c.fillStyle = "rgba(60,70,90,.18)"; c.beginPath(); c.moveTo(x + 0.15 * W, top - 0.3 * W); c.quadraticCurveTo(x + 0.55 * W, top - 0.28 * W, x + 0.53 * W, top + 0.25 * W); c.lineTo(x + 0.3 * W, top + 0.25 * W); c.quadraticCurveTo(x + 0.35 * W, top - 0.1 * W, x + 0.15 * W, top - 0.3 * W); c.fill(); band(top + 0.2 * W, 0.09 * W, 1.1 * W, "#6b7380"); c.fillStyle = col; c.beginPath(); c.moveTo(x - 0.03 * W, top - 0.3 * W); c.quadraticCurveTo(x - 0.2 * W, top - 0.52 * W, x + 0.02 * W, top - 0.6 * W); c.quadraticCurveTo(x + 0.2 * W, top - 0.5 * W, x + 0.05 * W, top - 0.3 * W); c.closePath(); c.fill(); c.stroke(); }
  else if (p.hat === "ranger") { c.fillStyle = col; c.beginPath(); c.ellipse(x, top + 0.14 * W, 0.78 * W, (0.12 + 0.12 * pitch) * W, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x - 0.4 * W, top + 0.12 * W); c.quadraticCurveTo(x - 0.4 * W, top - 0.28 * W, x - 0.1 * W, top - 0.34 * W); c.lineTo(x + 0.1 * W, top - 0.34 * W); c.quadraticCurveTo(x + 0.4 * W, top - 0.28 * W, x + 0.4 * W, top + 0.12 * W); c.closePath(); c.fill(); c.stroke(); band(top - 0.02 * W, 0.1 * W, 0.8 * W, col2); c.fillStyle = "#f2c230"; c.beginPath(); c.arc(x, top + 0.03 * W, 0.045 * W, 0, 7); c.fill(); c.stroke(); }
  else if (p.hat === "headset") { c.strokeStyle = INK; c.lineWidth = 0.05 * W; c.beginPath(); c.arc(x, y - 0.02 * W, W * 0.56, Math.PI * 1.04, Math.PI * 1.96); c.stroke(); c.fillStyle = "#2c3038"; c.lineWidth = 0.025 * W; for (const s of [-1, 1]) { rr(c, x + s * 0.56 * W - 0.07 * W, y - 0.14 * W, 0.14 * W, 0.3 * W, 0.05 * W); c.fill(); c.stroke(); } }
  else if (p.hat === "chef") { c.fillStyle = "#fbf7ee"; for (const [dx, dy, r] of [[-0.24, -0.16, 0.24], [0.24, -0.16, 0.24], [0, -0.34, 0.28]] as const) { c.beginPath(); c.arc(x + dx * W, top + dy * W, r * W, 0, 7); c.fill(); c.stroke(); } band(top - 0.02 * W, 0.2 * W, 0.84 * W, "#fbf7ee"); }
  else if (p.hat === "bandana") { c.fillStyle = col; c.beginPath(); c.moveTo(x - 0.53 * W, top + 0.36 * W); c.quadraticCurveTo(x - 0.52 * W, top - 0.06 * W, x, top - 0.08 * W); c.quadraticCurveTo(x + 0.52 * W, top - 0.06 * W, x + 0.53 * W, top + 0.36 * W); c.quadraticCurveTo(x, top + 0.22 * W, x - 0.53 * W, top + 0.36 * W); c.closePath(); c.fill(); c.stroke(); c.fillStyle = "#fff"; for (const [dx, dy] of [[-0.3, 0.1], [-0.1, 0.02], [0.12, 0.03], [0.32, 0.12], [0, 0.14]]) { c.beginPath(); c.arc(x + dx * W, top + dy * W, 0.026 * W, 0, 7); c.fill(); } c.fillStyle = col; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(x - 0.5 * W, top + 0.3 * W); c.lineTo(x - 0.78 * W, top + (0.34 + 0.12 * k) * W); c.lineTo(x - 0.5 * W, top + 0.4 * W); c.closePath(); c.fill(); c.stroke(); } }
  else if (p.hat === "caping") {   // a wide straw cone, woven in rings and spokes, its rim over the brow
    const ap = top - (0.5 - 0.1 * pitch) * W, by = top + 0.16 * W, hw = 0.9 * W; c.fillStyle = p.hatColor ?? "#d8b56a"; c.beginPath(); c.moveTo(x, ap); c.quadraticCurveTo(x + 0.3 * W, by - 0.3 * W, x + hw, by); c.quadraticCurveTo(x, by + (0.12 + 0.36 * pitch) * W, x - hw, by); c.quadraticCurveTo(x - 0.3 * W, by - 0.3 * W, x, ap); c.closePath(); c.fill(); c.stroke();
    c.save(); c.clip(); c.strokeStyle = shade(p.hatColor ?? "#d8b56a", -0.28); c.lineWidth = lw * 0.35; c.beginPath(); for (let i = -4; i <= 4; i++) { c.moveTo(x, ap); c.lineTo(x + i * 0.22 * W, by + (0.06 + 0.18 * pitch) * W); } for (let k = 1; k <= 3; k++) { const f = k / 4; c.moveTo(x - hw * f * 1.05, ap + (by - ap) * f + 0.02 * W); c.quadraticCurveTo(x, ap + (by - ap) * f + (0.08 + 0.33 * pitch) * W * f, x + hw * f * 1.05, ap + (by - ap) * f + 0.02 * W); } c.stroke(); c.restore();
    c.fillStyle = shade(p.hatColor ?? "#d8b56a", -0.15); c.beginPath(); c.arc(x, ap + 0.02 * W, 0.05 * W, 0, 7); c.fill(); c.stroke(); }
  else if (p.hat === "peci") {   // a black songkok: an oval drum, a little wider at the foot, velvet with a soft sheen
    const pc = p.hatColor ?? "#1d1b24", wt = 0.7 * W, wb = 0.8 * W, yt = top - 0.16 * W, yb = top + 0.2 * W; c.fillStyle = pc; c.beginPath(); c.moveTo(x - wb / 2, yb); c.lineTo(x - wt / 2, yt); c.quadraticCurveTo(x, yt - 0.07 * W, x + wt / 2, yt); c.lineTo(x + wb / 2, yb); c.quadraticCurveTo(x, yb + 0.07 * W, x - wb / 2, yb); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = "rgba(255,255,255,.14)"; c.beginPath(); c.moveTo(x + 0.12 * W, yt + 0.02 * W); c.lineTo(x + 0.24 * W, yt + 0.02 * W); c.lineTo(x + 0.27 * W, yb - 0.02 * W); c.lineTo(x + 0.15 * W, yb); c.closePath(); c.fill(); }
  else if (p.hat === "hardhat") {   // a builder's helmet: a dome with a ridge down the middle and a brim all round
    const hc = p.hatColor ?? "#ffcc1f"; c.fillStyle = hc; c.beginPath(); c.ellipse(x + 0.04 * W, top + 0.2 * W, 0.66 * W, (0.1 + 0.105 * pitch) * W, 0, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(x - 0.5 * W, top + 0.2 * W); c.quadraticCurveTo(x - 0.52 * W, top - 0.34 * W, x, top - 0.34 * W); c.quadraticCurveTo(x + 0.52 * W, top - 0.34 * W, x + 0.5 * W, top + 0.2 * W); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = shade(hc, -0.12); rr(c, x - 0.07 * W, top - 0.33 * W, 0.14 * W, 0.5 * W, 0.06 * W); c.fill(); c.stroke(); c.fillStyle = "rgba(255,255,255,.35)"; c.beginPath(); c.ellipse(x - 0.26 * W, top - 0.12 * W, 0.1 * W, 0.05 * W, -0.6, 0, 7); c.fill(); }
  else if (p.hat === "police") {   // a peaked cap: a crown wider at the top, a dark band, a glossy black peak and a gold badge
    const pc = p.hatColor ?? "#2b3a5c"; c.fillStyle = pc; c.beginPath(); c.moveTo(x - 0.46 * W, top + 0.16 * W); c.lineTo(x - 0.62 * W, top - 0.16 * W); c.quadraticCurveTo(x, top - 0.36 * W, x + 0.62 * W, top - 0.16 * W); c.lineTo(x + 0.46 * W, top + 0.16 * W); c.closePath(); c.fill(); c.stroke();
    band(top - 0.02 * W, 0.18 * W, 0.94 * W, p.hatColor2 ?? "#151820"); c.fillStyle = "#101216"; c.beginPath(); c.moveTo(x - 0.46 * W, top + 0.16 * W); c.quadraticCurveTo(x, top + 0.42 * W, x + 0.46 * W, top + 0.16 * W); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = "rgba(255,255,255,.3)"; c.beginPath(); c.ellipse(x - 0.14 * W, top + 0.24 * W, 0.12 * W, 0.025 * W, 0.15, 0, 7); c.fill(); c.fillStyle = "#f2c230"; c.lineWidth = lw * 0.5; c.beginPath(); c.moveTo(x, top - 0.2 * W); c.lineTo(x + 0.08 * W, top - 0.08 * W); c.lineTo(x, top + 0.02 * W); c.lineTo(x - 0.08 * W, top - 0.08 * W); c.closePath(); c.fill(); c.stroke(); }
  else if (p.hat === "cap") { c.fillStyle = col; c.beginPath(); c.moveTo(x - 0.5 * W, top + 0.2 * W); c.quadraticCurveTo(x - 0.5 * W, top - 0.25 * W, x, top - 0.25 * W); c.quadraticCurveTo(x + 0.5 * W, top - 0.25 * W, x + 0.5 * W, top + 0.2 * W); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x + 0.35 * W, top + 0.22 * W, 0.4 * W, 0.07 * W, 0, 0, 7); c.fill(); c.stroke(); }
}

const lerpN = (a: number, b: number, k: number) => a + (b - a) * k;
/** B101: two straight strokes joined by one rounded knee. Trim both
 * segments by the same distance so the curve is tangent at both ends.
 * Short projected shins (a folded leg) still keep a straight section. */
export function traceLeg(c: Pick<CanvasRenderingContext2D, "moveTo" | "lineTo" | "quadraticCurveTo">,
  hx: number, hy: number, kx: number, ky: number, fx: number, fy: number, W: number, bend = 0) {
  const thigh = Math.hypot(hx - kx, hy - ky), shin = Math.hypot(fx - kx, fy - ky);
  const trim = Math.min(W * lerpN(0.15, 0.085, bend), 0.3 * Math.min(thigh, shin));
  c.moveTo(hx, hy);
  if (trim > 0) {
    c.lineTo(lerpN(kx, hx, trim / thigh), lerpN(ky, hy, trim / thigh));
    c.quadraticCurveTo(kx, ky, lerpN(kx, fx, trim / shin), lerpN(ky, fy, trim / shin));
  }
  c.lineTo(fx, fy);
}
/** Body numbers measured on the reference (measured-section.md "Body"): torso outer width 60-75 % W, height 95 % W, wider at the bottom with a rounded bottom, legs 1.2 W, head 29 % of the full height. */
const bodyGeom = (y: number, W: number, p: Person) => { const top = y + 0.42 * W, bw = (p.build === "slim" ? 0.5 : p.build === "round" ? 0.66 : 0.56) * W, th = 0.95 * W; return { top, bw, bb: bw * 1.16, th, bot: top + th }; };
/** the body below a head whose centre is (x, y): a bean torso, thin black limbs, small mitts and feet. The upper body (torso and arms) leans about the hips. Draw it BEFORE the head. */
export function drawBody(c: CanvasRenderingContext2D, x: number, y: number, W: number, p: Person, pose: Pose, light: Light, armsOnly = false) {
  const lw = OUT * W, { top, bw, bb, th, bot } = bodyGeom(y, W, p), hipY = bot - 0.1 * W;
  c.save(); c.lineCap = c.lineJoin = "round"; c.strokeStyle = INK; c.lineWidth = LIMB * W;
  const limb = (pts: [number, number][]) => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; c.quadraticCurveTo(pts[i][0], pts[i][1], i === pts.length - 2 ? pts[i + 1][0] : mx, i === pts.length - 2 ? pts[i + 1][1] : my); } c.stroke(); };
  // legs and small feet (not leaning: the hips are the pivot)
  const legX = pose.legs === "wide" ? 0.3 : pose.legs === "step" ? 0.18 : 0.16, foot = hipY + 1.2 * W;
  const legPts: [number, number, number, number][] = [];
  if (!armsOnly) for (const [i, s] of [[0, -1], [1, 1]] as const) { let kx: number, ky: number, fx: number, fy: number;
    if (pose.leg) { const l = pose.leg[i]; kx = x + l[0] * W; ky = hipY + l[1] * W; fx = x + l[2] * W; fy = hipY + l[3] * W; } else { fx = x + s * (legX + (pose.legs === "step" && s > 0 ? 0.2 : 0)) * W; kx = x + s * (legX + 0.05) * W; ky = hipY + 0.6 * W; fy = foot; }
    legPts.push([kx, ky, fx, fy]);
    const hx = x + (s * 0.16 + (pose.hip ?? 0)) * W;
    c.beginPath(); traceLeg(c, hx, hipY, kx, ky, fx, fy, W, pose.bend); c.stroke();
    drawShoe(c, fx, fy, W, pose.footTurn ?? pose.turn ?? 0, p.shoe, lw);
  }
  x += (pose.hip ?? 0) * W;   // from here on: the body over the hips
  const sk = p.skirt ?? (p.garment === "gamis" ? p.shirt : undefined);
  if (sk && legPts.length === 2) {   // a skirt over the legs: from the waist to the knees or the ankles, as wide as the legs are apart
    const long = p.garment === "gamis" || p.skirtLen === "mata_kaki", wy = bot - 0.3 * W, ww = bb * 0.5, at = (l: [number, number, number, number]): [number, number] => long && !pose.leg ? [l[2], l[3] - 0.08 * W] : [l[0], l[1] + 0.07 * W];
    const [l0, r0] = [at(legPts[0]), at(legPts[1])], L: [number, number] = [Math.min(l0[0], x - 0.18 * W) - 0.12 * W, l0[1]], Rr: [number, number] = [Math.max(r0[0], x + 0.18 * W) + 0.12 * W, r0[1]];
    c.fillStyle = sk; c.strokeStyle = INK; c.lineWidth = lw; c.beginPath(); c.moveTo(x - ww, wy); c.quadraticCurveTo(x - ww * 1.08, (wy + L[1]) / 2, L[0], L[1]); c.quadraticCurveTo(x, Math.max(L[1], Rr[1]) + 0.05 * W, Rr[0], Rr[1]); c.quadraticCurveTo(x + ww * 1.08, (wy + Rr[1]) / 2, x + ww, wy); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = shade(sk, -0.25); c.lineWidth = lw * 0.6; c.beginPath(); for (const f of [-0.35, 0.35]) { c.moveTo(x + f * ww, wy + 0.2 * W); c.quadraticCurveTo(x + f * ww * 1.3, (wy + L[1]) / 2 + 0.1 * W, x + f * (Rr[0] - L[0]) * 0.42, Math.max(L[1], Rr[1]) - 0.02 * W); } c.stroke(); c.strokeStyle = INK; c.lineWidth = LIMB * W; }
  c.translate(x, hipY); c.rotate(((pose.lean ?? 0) * Math.PI) / 180); c.scale(1 + 0.012 * (pose.breath ?? 0), 1 + 0.03 * (pose.breath ?? 0)); c.translate(-x, -hipY);   // a breath: the torso rises and widens a little
  if (p.backpack && !armsOnly) { c.fillStyle = p.backpack; c.strokeStyle = INK; c.lineWidth = lw; rr(c, x - bw * 0.82, top + 0.12 * W, bw * 1.64, th * 0.78, 0.16 * W); c.fill(); c.stroke(); c.fillStyle = shade(p.backpack, -0.25); rr(c, x - bw * 0.58, top + 0.62 * W, bw * 1.16, 0.3 * W, 0.08 * W); c.fill(); c.stroke(); }
  // arms from the shoulders; the elbow bends away from the body
  const travel = pose.run?.travel ?? 0;
  const shoulder = lerpN(bw * 0.4, W * 0.09, Math.abs(travel) * (pose.run?.weight ?? 0));
  const sh = (s: number) => [x + s * shoulder, top + 0.14 * W] as [number, number];
  const arm = (s: number, a: [number, number, number, number]) => { const [sx, sy] = sh(s), hx = sx + s * a[2] * W, hy = sy + a[3] * W, ap: [number, number][] = [[sx, sy], [sx + s * a[0] * W, sy + a[1] * W], [hx, hy]];
    if (pose.drag) { const d = pose.drag[s === 1 ? 1 : 0]; ap.splice(2, 0, [sx + s * (lerpN(a[0], a[2], 0.6) + d[0]) * W, sy + (lerpN(a[1], a[3], 0.6) + d[1]) * W]); }   // the forearm trails behind a moving hand: a whip, straight again when it stops
    c.strokeStyle = INK; c.lineWidth = LIMB * W;
    if (p.sleeve || p.garment === "gamis") { c.lineWidth = LIMB * W * 2.4; limb(ap); c.strokeStyle = p.shirt; c.lineWidth = LIMB * W * 2.4 - 2 * lw; limb(ap); c.strokeStyle = INK; c.lineWidth = LIMB * W; } else limb(ap);   // a long sleeve to the wrist
    const pr = s === 1 ? pose.prop : pose.propL; if (pr) { c.fillStyle = "#fff"; c.strokeStyle = INK; c.lineWidth = lw * 0.7; if (pr === "wrench") { c.fillStyle = "#c9ced8"; c.beginPath(); c.moveTo(hx - 0.03 * W, hy + 0.05 * W); c.lineTo(hx + s * 0.11 * W, hy - 0.36 * W); c.lineTo(hx + s * 0.17 * W, hy - 0.34 * W); c.lineTo(hx + 0.03 * W, hy + 0.06 * W); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(hx + s * 0.15 * W, hy - 0.4 * W, 0.075 * W, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#e0553a"; c.beginPath(); c.arc(hx + s * 0.15 * W, hy - 0.4 * W, 0.03 * W, 0, 7); c.fill(); } else if (pr === "helmet") { c.fillStyle = "#2fae5a"; c.beginPath(); c.ellipse(hx, hy + 0.13 * W, 0.2 * W, 0.17 * W, 0, Math.PI, 0); c.lineTo(hx + 0.2 * W, hy + 0.2 * W); c.lineTo(hx - 0.2 * W, hy + 0.2 * W); c.closePath(); c.fill(); c.stroke(); c.fillStyle = "#1b2a3a"; c.beginPath(); c.moveTo(hx - 0.2 * W, hy + 0.2 * W); c.quadraticCurveTo(hx, hy + 0.1 * W, hx + 0.2 * W, hy + 0.2 * W); c.closePath(); c.fill(); c.stroke(); } else if (pr === "cup") { c.beginPath(); c.moveTo(hx - 0.1 * W, hy - 0.26 * W); c.lineTo(hx + 0.1 * W, hy - 0.26 * W); c.lineTo(hx + 0.075 * W, hy - 0.02 * W); c.lineTo(hx - 0.075 * W, hy - 0.02 * W); c.closePath(); c.fill(); c.stroke(); } else if (pr === "paper") { rr(c, hx - 0.17 * W, hy - 0.42 * W, 0.34 * W, 0.44 * W, 0.02 * W); c.fill(); c.stroke(); c.beginPath(); for (let k = 0; k < 4; k++) { c.moveTo(hx - 0.1 * W, hy - 0.34 * W + k * 0.08 * W); c.lineTo(hx + 0.1 * W, hy - 0.34 * W + k * 0.08 * W); } c.stroke(); } }
    c.fillStyle = INK; c.beginPath(); c.ellipse(hx, hy, 0.058 * W, 0.052 * W, 0, 0, 7); c.fill(); };
  // During a side run the far shoulder stays behind the shirt through the entire pump.
  // Near head-on the arms separate outside the torso, so a camera crossing can swap sides there.
  const front = (s: number, a: [number, number, number, number]) =>
    Math.abs(travel) > 0.2 ? s * travel > 0 : Math.abs(sh(s)[0] + s * a[2] * W - x) < bw * 0.5;
  if (armsOnly) { arm(-1, pose.lArm); arm(1, pose.rArm); c.restore(); return; }   // the arms layer of a person whose hands are on a prop (Billboard `near`)
  if (!front(-1, pose.lArm)) arm(-1, pose.lArm); if (!front(1, pose.rArm)) arm(1, pose.rArm);
  // torso: a sack, narrower at the shoulders, wider and rounded at the bottom (the path is rebuilt each time: later drawing calls reset it)
  const tp = (add = false) => { if (!add) c.beginPath(); c.moveTo(x - bw * 0.5, top + 0.12 * W); c.bezierCurveTo(x - bw * 0.5, top - 0.07 * W, x + bw * 0.5, top - 0.07 * W, x + bw * 0.5, top + 0.12 * W);
    c.bezierCurveTo(x + bb * 0.62, top + th * 0.45, x + bb * 0.6, bot, x, bot); c.bezierCurveTo(x - bb * 0.6, bot, x - bb * 0.62, top + th * 0.45, x - bw * 0.5, top + 0.12 * W); c.closePath(); };
  tp();
  c.fillStyle = p.shirt; c.fill(); c.save(); tp(); c.clip();
  c.fillStyle = p.hem ?? (p.skirt && p.garment !== "gamis" ? p.skirt : shade(p.shirt, -0.22)); c.fillRect(x - bb, bot - 0.26 * W, 2 * bb, 0.4 * W);   // the darker lower band
  if (p.grime) { c.fillStyle = "rgba(35,25,18,.42)"; for (const [dx, dy, r] of [[-0.18, 0.5, 0.09], [0.12, 0.72, 0.07], [-0.05, 0.88, 0.1], [0.2, 0.46, 0.05], [-0.26, 0.74, 0.05]]) { c.beginPath(); c.ellipse(x + dx * W, top + dy * W, r * W, r * 0.7 * W, 0.4, 0, 7); c.fill(); } }
  c.save(); c.translate((pose.turn ?? 0) * 0.22 * W, 0);   // the costume centre line follows the body turn (B128: well over, a three-quarter body)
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
  else if (p.garment === "blus") { for (const s of [-1, 1]) { c.save(); c.translate(x + s * 0.1 * W, top + 0.03 * W); c.rotate(s * 0.35); c.beginPath(); c.ellipse(0, 0, 0.11 * W, 0.075 * W, 0, 0, 7); c.fill(); c.stroke(); c.restore(); } c.fillStyle = shade(p.shirt, -0.2); for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(x, top + 0.2 * W + i * 0.14 * W, 0.02 * W, 0, 7); c.fill(); } }   // a round collar and small buttons
  else if (p.garment === "gamis") { c.beginPath(); c.ellipse(x, top - 0.01 * W, 0.22 * W, 0.15 * W, 0, 0, Math.PI); c.lineTo(x - 0.22 * W, top - 0.01 * W); c.fill(); c.stroke(); c.fillRect(x - 0.035 * W, top + 0.12 * W, 0.07 * W, 0.45 * W); c.strokeRect(x - 0.035 * W, top + 0.12 * W, 0.07 * W, 0.45 * W); }   // a yoke and a placket
  else if (p.garment === "dress") { c.fillRect(x - bb, top + 0.5 * W, 2 * bb, 0.09 * W); }
  c.fillStyle = shade(p.shirt, -0.45); c.lineWidth = lw * 0.6; c.fillRect(x - bb, bot - 0.3 * W, 2 * bb, 0.08 * W); c.beginPath(); c.moveTo(x - bb, bot - 0.3 * W); c.lineTo(x + bb, bot - 0.3 * W); c.moveTo(x - bb, bot - 0.22 * W); c.lineTo(x + bb, bot - 0.22 * W); c.stroke(); c.fillStyle = "#e0b84a"; c.fillRect(x - 0.045 * W, bot - 0.3 * W, 0.09 * W, 0.08 * W); c.strokeRect(x - 0.045 * W, bot - 0.3 * W, 0.09 * W, 0.08 * W);
  if (p.badge) { c.fillStyle = "#f2c230"; c.lineWidth = lw * 0.6; c.beginPath(); c.arc(x + 0.17 * W, top + 0.4 * W, 0.06 * W, 0, 7); c.fill(); c.stroke(); }
  if (p.tie) { c.fillStyle = p.tie; c.strokeStyle = INK; c.lineWidth = lw * 0.6; c.beginPath(); c.moveTo(x - 0.045 * W, top + 0.04 * W); c.lineTo(x + 0.045 * W, top + 0.04 * W); c.lineTo(x + 0.03 * W, top + 0.12 * W); c.lineTo(x - 0.03 * W, top + 0.12 * W); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x - 0.03 * W, top + 0.12 * W); c.lineTo(x + 0.03 * W, top + 0.12 * W); c.lineTo(x + 0.07 * W, top + 0.62 * W); c.lineTo(x, top + 0.72 * W); c.lineTo(x - 0.07 * W, top + 0.62 * W); c.closePath(); c.fill(); c.stroke(); }   // B120: a knot and a blade
  if (p.idcard) { c.strokeStyle = p.idcard; c.lineWidth = 0.035 * W; c.beginPath(); c.moveTo(x - 0.15 * W, top - 0.02 * W); c.lineTo(x - 0.02 * W, top + 0.46 * W); c.lineTo(x + 0.02 * W, top + 0.46 * W); c.lineTo(x + 0.15 * W, top - 0.02 * W); c.stroke(); c.strokeStyle = INK; c.lineWidth = lw * 0.6; c.fillStyle = "#f7f6f1"; rr(c, x - 0.1 * W, top + 0.46 * W, 0.2 * W, 0.26 * W, 0.02 * W); c.fill(); c.stroke(); c.fillStyle = p.idcard; c.fillRect(x - 0.1 * W, top + 0.46 * W, 0.2 * W, 0.06 * W); c.fillStyle = "#3a4456"; c.fillRect(x - 0.06 * W, top + 0.55 * W, 0.07 * W, 0.08 * W); }   // B120: a lanyard and a card
  if (p.patch) { c.fillStyle = "#f4efe0"; rr(c, x - 0.27 * W, top + 0.5 * W, 0.26 * W, 0.13 * W, 0.02 * W); c.fill(); c.stroke(); c.fillStyle = INK; c.font = `bold ${0.065 * W}px Arial`; c.textAlign = "center"; c.fillText(p.patch, x - 0.14 * W, top + 0.6 * W); }
  c.restore();
  if (p.detail) {   // the cloth: folds from the armpits and at the belt, stitches along the hem and the belt, a hard-edged shade on the side away from the light
    c.strokeStyle = "rgba(20,12,30,.42)"; c.lineWidth = lw * 0.55; c.beginPath();
    for (const q of [-1, 1]) for (const [a, b, d, e, f, g] of [[0.47, 0.3, 0.34, 0.36, 0.27, 0.45], [0.55, 0.6, 0.42, 0.59, 0.33, 0.52], [0.5, 0.7, 0.4, 0.68, 0.34, 0.63]]) { c.moveTo(x + q * a * bb, top + b * W); c.quadraticCurveTo(x + q * d * bb, top + e * W, x + q * f * bb, top + g * W); } c.stroke();
    c.strokeStyle = "rgba(255,255,255,.6)"; c.lineWidth = lw * 0.4; c.setLineDash([0.035 * W, 0.028 * W]); c.beginPath(); c.moveTo(x - bb, bot - 0.335 * W); c.lineTo(x + bb, bot - 0.335 * W); c.moveTo(x - bb * 0.5, bot - 0.1 * W); c.quadraticCurveTo(x, bot, x + bb * 0.5, bot - 0.1 * W); c.stroke(); c.setLineDash([]);
    c.fillStyle = "rgba(24,12,52,.3)"; c.beginPath(); c.rect(x - W, top - W, 2 * W, 3 * W); c.save(); c.translate(light.x * 0.13 * W, light.y * 0.06 * W); tp(true); c.restore(); c.fill("evenodd");
  }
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
  const { bot } = bodyGeom(y, W, p), hy = bot - 0.1 * W, a = ((pose.lean ?? 0) * Math.PI) / 180, dx = (pose.headAt?.[0] ?? 0) * W, dy = y - hy + (pose.headAt?.[1] ?? 0) * W;   // head centre relative to the hips
  const hx = x + (pose.hip ?? 0) * W + dx * Math.cos(a) - dy * Math.sin(a), hyy = hy + dx * Math.sin(a) + dy * Math.cos(a) + 0 * W;
  const { height = 1, offset = 0, pitch = 0 } = pose.view ?? {};
  const projectedY = y + offset * W + (hyy - y) * height;
  if (!armsOnly) drawHairBack(c, hx, projectedY, W, p, f.turn ?? 0);
  // The second pass that covers a held prop uses the very same projection.
  c.save();
  c.translate(0, y + offset * W); c.scale(1, height); c.translate(0, -y);
  drawBody(c, x, y, W, p, pose, light, armsOnly);
  c.restore();
  if (!armsOnly) drawHead(c, hx, projectedY, W, p, { ...f, tilt: (f.tilt ?? 0) + (pose.follow ?? 0.35) * (pose.lean ?? 0) }, light, pitch);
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
function eyeD(c: CanvasRenderingContext2D, cx: number, ey: number, W: number, side: -1 | 1, shape: EyeShape, lid: number, b: Brow, look: { x: number; y: number }, sc: number, bs: BrowStyle = "garis", es = 1, lash = false, form: EyeForm = "oval") {
  c.save(); c.lineCap = "round"; c.fillStyle = INK; c.strokeStyle = INK;
  const [rx, ry] = EYE_RADII[form];
  const ow = rx * W * sc * es, oh = ry * W * es, lx = look.x * 0.025 * W, ly = look.y * 0.025 * W;
  let top = ey - oh;
  if (shape === "dot" || shape === "bar") {
    const cover = Math.min(0.7, lid + (shape === "bar" ? 0.18 : 0.08)); top = ey - oh + 2 * oh * cover;
    c.save(); c.beginPath(); c.rect(cx - W, top, 2 * W, W); c.clip(); c.beginPath(); c.ellipse(cx + lx, ey + ly, ow, oh, 0, 0, 7); c.fill(); c.restore();
    c.fillStyle = "#fff"; c.beginPath();
    if (form === "oval") c.arc(cx + lx + 0.022 * W * sc, Math.max(top + 0.03 * W, ey + ly - 0.035 * W), 0.016 * W, 0, 7);
    else {
      const bottom = ey + ly + oh;
      const r = Math.max(0, Math.min(0.016 * W, ow * 0.34, (bottom - top) * 0.24));
      c.arc(cx + lx + 0.24 * ow, Math.max(top + 1.5 * r, ey + ly - 0.36 * oh), r, 0, 7);
    }
    c.fill();
    if (lash) { const bx = cx + side * ow * 0.62, by = Math.max(top + 0.006 * W, ey - oh * 0.8); c.lineWidth = 0.022 * W; c.beginPath(); c.moveTo(bx, by); c.quadraticCurveTo(bx + side * 0.035 * W, by - 0.012 * W, bx + side * 0.058 * W, by - 0.042 * W); c.moveTo(bx + side * ow * 0.32, by + 0.026 * W); c.quadraticCurveTo(bx + side * 0.05 * W, by + 0.02 * W, bx + side * 0.075 * W, by - 0.006 * W); c.stroke(); }   // two lashes flick out at the outer top corner
  } else if (shape === "ring") { c.fillStyle = "#fff"; c.lineWidth = 0.03 * W; c.beginPath(); c.arc(cx, ey, 0.11 * W * sc, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(cx + lx * 1.6, ey + ly * 1.6, 0.04 * W, 0, 7); c.fill(); top = ey - 0.13 * W; }
  else if (shape === "wide") { c.fillStyle = "#fff"; c.lineWidth = 0.026 * W; c.beginPath(); c.ellipse(cx, ey, 0.128 * W * sc, 0.155 * W, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(cx + lx * 2.4, ey + ly * 2.4, 0.03 * W, 0, 7); c.fill(); top = ey - 0.165 * W; }
  else if (shape === "arc") { c.lineWidth = 0.045 * W; c.beginPath(); c.arc(cx, ey + 0.03 * W, 0.085 * W * sc, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); top = ey - 0.07 * W; }
  else { c.lineWidth = 0.04 * W; c.beginPath(); c.moveTo(cx - 0.08 * W * sc, ey); c.lineTo(cx + 0.08 * W * sc, ey); c.stroke(); top = ey - 0.03 * W; }
  c.fillStyle = INK; c.translate(cx, top - 0.045 * W - b.lift * W * 0.6); c.rotate((b.angle * -side * Math.PI) / 180); c.scale(sc, 1);
  drawBrow(c, W, side, bs);
  c.restore();
}
/** B209: the outline of a mouth in head widths, the same curves as `mouthD` */
const mouthPts = (m: MouthShape): [number, number][] => {
  const el = m === "o" ? [0.07, 0.085, 0.03] : m === "U" ? [0.05, 0.05, 0.01] : m === "line" ? [0.07, 0.01, 0] : null;
  if (el) return Array.from({ length: 16 }, (_, i) => [el[0] * Math.cos((i * Math.PI) / 8), el[2] + el[1] * Math.sin((i * Math.PI) / 8)]);
  const [w, k, h] = m === "smirk" ? [0.15, 0, 0.05] : m === "E" ? [0.16, 0.12, 0.09] : m === "grin" ? [0.24, 0.228, 0.2] : m === "shout" ? [0.2, 0.19, 0.25] : [0.14, 0.133, 0.17];
  return Array.from({ length: 11 }, (_, i) => { const u = i / 10, v = 1 - u; return [v * v * w + 2 * u * v * k, -0.035 * v * v + 2 * u * v * h + u * u * h]; }).flatMap(([a, b]): [number, number][] => [[a, b], [-a, b]]);
};
/** how far a point lies inside a closed outline, square to its line (negative = outside) */
const inset = (px: number, py: number, o: [number, number][]) => {
  let d = Infinity, on = false;
  for (let i = 0, j = o.length - 1; i < o.length; j = i++) {
    const [ax, ay] = o[j], [bx, by] = o[i], ex = bx - ax, ey = by - ay, u = Math.min(1, Math.max(0, ((px - ax) * ex + (py - ay) * ey) / (ex * ex + ey * ey || 1)));
    d = Math.min(d, Math.hypot(px - ax - u * ex, py - ay - u * ey)); if (by > py !== ay > py && px < ((ax - bx) * (py - by)) / (ay - by) + bx) on = !on;
  }
  return on ? d : -d;
};
/** B209: where the mouth of a turned head sits: `dx` back towards the middle and `far`, the width of its half on the turned side. The face moves over with the turn and the head line does not, so a wide mouth ran out over the cheek.
    The room asked for is never more than the same mouth has on a face turned to the front, so a front face does not change. */
function seatMouth(head: [number, number][], x: number, mx: number, my: number, W: number, f: Face, mw: number, tsg: number, lw: number) {
  const m = f.mouth.shape, round = m === "o" || m === "U" || m === "line", a = ((f.mouth.tilt ?? 0) * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a), farSide = tsg * (ca < 0 ? -1 : 1);
  const room = (cx: number, far: number, shape = m) => Math.min(...mouthPts(shape).map(([u, v]) => { const px = u * mw * W * (Math.sign(u) === farSide && !round ? far : 1), py = v * W; return inset(cx + px * ca - py * sa, my + px * sa + py * ca, head); }));
  const need = (shape = m) => Math.min(lw / 2 + 0.025 * W, room(x + f.mouth.x * W, 1, shape));
  let cx = mx, far = 1; const back = (ok: () => boolean) => { while (!ok() && (cx - x) * tsg > 0) cx -= tsg * 0.005 * W; }, thin = (to: number) => { while (!round && far > to && room(cx, far) < need()) far -= 0.02; };
  // a laugh and a word swap shapes every few frames: they share the place of the widest one, so the mouth does not hop
  if (m === "grin" || m === "talk" || m === "shout") { const wide = f.eyeL === "arc" ? "grin" : m; back(() => room(cx, 0.45, wide) >= need(wide)); }
  thin(0.45); back(() => room(cx, far) >= need()); thin(0.4);
  return { dx: cx - mx, far };
}
/** the mouth of the ricks face: a closed line (m, b, p), the open vowels A (talk), E, O (o), U, a shout, a smirk smile and the laugh grin; dark inside, upper teeth, tongue */
function mouthD(c: CanvasRenderingContext2D, mx: number, my: number, W: number, m: MouthShape, tilt: number, mw = 1, kl = 1, kr = 1) {   // kl, kr: the width of the left and the right half (B209)
  c.save(); c.translate(mx, my); c.rotate((tilt * Math.PI) / 180); c.scale(W * mw, W); c.lineJoin = c.lineCap = "round"; c.strokeStyle = INK;
  const both = m === "E" || m === "shout" || m === "grin";
  const open = (path: () => void) => {
    path(); c.fillStyle = "#3b0f19"; c.fill(); c.save(); path(); c.clip();
    c.fillStyle = "#f6f2ea"; c.fillRect(-0.4, -0.3, 0.8, m === "E" ? 0.05 : 0.04); if (both) c.fillRect(-0.4, (m === "E" ? 0.035 : 0.3) - 0.04, 0.8, 0.3);
    if (m !== "E") { c.fillStyle = "#e0707e"; c.beginPath(); c.ellipse(0, m === "shout" ? 0.24 : 0.16, 0.09, 0.07, 0, 0, 7); c.fill(); }
    c.strokeStyle = "rgba(0,0,0,.35)"; c.lineWidth = 0.006; c.beginPath(); for (let i = -4; i <= 4; i++) { c.moveTo(i * 0.04, -0.3); c.lineTo(i * 0.04, 0.3); } c.stroke(); c.restore();
    path(); c.strokeStyle = INK; c.lineWidth = 0.022; c.stroke();
  };
  const dshape = (w: number, h: number) => () => { c.beginPath(); c.moveTo(-w * kl, -0.035); c.quadraticCurveTo(0, -0.06, w * kr, -0.035); c.quadraticCurveTo(w * kr * 0.95, h, 0, h); c.quadraticCurveTo(-w * kl * 0.95, h, -w * kl, -0.035); c.closePath(); };
  if (m === "line") { c.lineWidth = 0.035; c.beginPath(); c.moveTo(-0.07, 0); c.quadraticCurveTo(0, 0.012, 0.07, -0.006); c.stroke(); }
  else if (m === "smirk") { c.fillStyle = INK; c.beginPath(); c.moveTo(-0.15 * kl, -0.03); c.quadraticCurveTo(0, 0.13, 0.15 * kr, -0.03); c.quadraticCurveTo(0, 0.04, -0.15 * kl, -0.03); c.fill(); }
  else if (m === "o") open(() => { c.beginPath(); c.ellipse(0, 0.03, 0.07, 0.085, 0, 0, 7); });
  else if (m === "U") open(() => { c.beginPath(); c.ellipse(0, 0.01, 0.05, 0.05, 0, 0, 7); });
  else if (m === "E") open(() => { c.beginPath(); c.moveTo(-0.16 * kl, -0.035); c.quadraticCurveTo(0, -0.06, 0.16 * kr, -0.035); c.quadraticCurveTo(0.12 * kr, 0.09, 0, 0.09); c.quadraticCurveTo(-0.12 * kl, 0.09, -0.16 * kl, -0.035); c.closePath(); });
  else if (m === "grin") open(dshape(0.24, 0.2));
  else if (m === "shout") open(dshape(0.2, 0.25));
  else open(dshape(0.14, 0.17));
  c.restore();
}

/** a cut: the outer line over the top (radius per angle a, 0 = up), the hairline (v per u, in head radii, negative = up), its tufts, how low the sides come,
    `wave` for a curly edge, `stubble` for a buzz cut, `part` for a parting line */
type Cut = { fitted?: true; outer: (a: number) => number; fringe: (u: number) => number; tufts: number; tuftD: number; side: number; wave?: number; stubble?: boolean; part?: number };
const CUTS: Record<HairCut, Cut> = {
  acak: { outer: (a) => 1.07 + 0.025 * Math.sin(a * 11), fringe: (u) => -0.66 + 0.03 * Math.sin(u * 5), tufts: 6, tuftD: 0.1, side: -0.3 },
  sapuan: { outer: (a) => 1.07 + 0.05 * Math.max(0, -a), fringe: (u) => -0.78 + 0.26 * ((u + 1) / 2) ** 1.6, tufts: 3, tuftD: 0.1, side: -0.28 },
  jabrik: { outer: (a) => 1.06 + 0.14 * Math.max(0, Math.cos(a * 6)) ** 4, fringe: () => -0.68, tufts: 5, tuftD: 0.07, side: -0.36 },
  belah: { outer: () => 1.07, fringe: (u) => -0.8 + 0.22 * Math.abs(u) ** 0.8, tufts: 0, tuftD: 0, side: -0.22, part: 0 },
  jambul: { outer: (a) => 1.05 + 0.32 * Math.exp(-(((a + 0.25) / 0.45) ** 2)), fringe: (u) => -0.76 + 0.06 * (u + 1) / 2, tufts: 0, tuftD: 0, side: -0.34 },
  cepak: { outer: () => 1.12, fringe: () => -0.7, tufts: 0, tuftD: 0, side: -0.45, stubble: true },
  keriting: { outer: () => 1.08, fringe: () => -0.66, tufts: 0, tuftD: 0, side: -0.3, wave: 13 },
  tirai: { fitted: true, outer: a => 1.07 + 0.19 * Math.sin(2.6 * a) ** 2, fringe: u => -0.8 + 0.29 * Math.sin(2.3 * u) ** 2, tufts: 0, tuftD: 0, side: -0.18, part: 0 },
  rata: { fitted: true, outer: a => Math.min(1.32, 1.1 / Math.cos(a), 1.03 / Math.abs(Math.sin(a))), fringe: () => -0.76, tufts: 0, tuftD: 0, side: -0.42 },
  puncak: { fitted: true, outer: a => 1.11 + 0.36 * Math.exp(-((a / 0.38) ** 2)), fringe: u => -0.8 + 0.17 * Math.exp(-((u / 0.23) ** 2)), tufts: 0, tuftD: 0, side: -0.42 },
  ikal: { fitted: true, outer: a => 1.26 - 0.1 * a ** 2 + 0.05 * Math.cos(12 * a), fringe: u => -0.62 + 0.04 * Math.cos(9 * u), tufts: 0, tuftD: 0, side: -0.21, wave: 8 },
  klimis: { fitted: true, outer: a => 1.065 + 0.15 * Math.exp(-(((a - 0.54) / 0.55) ** 2)), fringe: u => -0.88 + 0.23 * Math.abs(u + 0.47), tufts: 0, tuftD: 0, side: -0.25, part: -0.47 },
  poni: { fitted: true, outer: a => 1.13 + 0.03 * Math.sin(a * 4), fringe: u => -0.525 - 0.24 * Math.exp(-(((u - 0.42) / 0.13) ** 2)), tufts: 4, tuftD: 0.046, side: -0.21 },
  undercut: { outer: (a) => 1.06 + 0.08 * Math.exp(-((a / 0.6) ** 2)), fringe: (u) => -0.74 + 0.12 * Math.max(0, u), tufts: 2, tuftD: 0.08, side: -0.5 },
};
const rndH = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** Project the shoe along the ground. The ankle stays fixed as the toe comes
 * towards us. At zero yaw the toe has its full transverse width, not zero. */
export function shoeProfile(turn: number) {
  const d = Math.max(-1, Math.min(1, turn));
  const front = Math.sqrt(1 - d * d);
  const toe = 0.112 * d;
  const half = 0.044 + 0.024 * front;
  return { toe, half, depth: 0.038 * front };
}

function drawShoe(c: CanvasRenderingContext2D, fx: number, fy: number, W: number, turn: number, color: string, lw: number) {
  const { toe, half, depth } = shoeProfile(turn);
  // The heel recedes on the far side of an oblique shoe. Keep the ball
  // of the foot on the floor throughout the turn, mirrored about the ankle.
  const tip = Math.abs(toe), heel = Math.min(-0.052, tip - half);
  const rise = depth * tip / 0.112 * 1.7;
  c.save();
  c.translate(fx, fy);
  c.scale(toe < 0 ? -W : W, W);
  c.lineJoin = "round"; c.fillStyle = color; c.strokeStyle = INK; c.lineWidth = lw * 0.8 / W;
  c.beginPath();
  c.moveTo(-0.032, -0.04);
  c.quadraticCurveTo(heel, -0.035, heel, 0.018 - rise * 0.7);
  c.quadraticCurveTo(heel, 0.05 - rise, heel + 0.021, 0.05 - rise);
  c.quadraticCurveTo(tip, 0.05, tip + half - 0.021, 0.05);
  c.quadraticCurveTo(tip + half, 0.05, tip + half, 0.018);
  c.quadraticCurveTo(tip + half, -0.035 + rise, 0.032, -0.04);
  c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = shade(color, -0.45); c.lineWidth = 0.016;
  c.beginPath(); c.moveTo(heel + 0.011, 0.035 - rise - depth / 3);
  c.quadraticCurveTo(tip, 0.038 + depth / 3, tip + half - 0.011, 0.035 - depth / 3);
  c.stroke();
  c.restore();
}
/** B97 hair (ian 2026-12-04, after RicksClips3000: "model rambut terlalu rame"): ONE flat cap on top of the head, drawn as a smooth hand line (curves through
    the points, no circles, no stack of locks): the outer line over the crown, short sideburns, a high hairline with a few short tufts, one outline, two or three
    darker lines and a light sheen. The forehead and the brows stay clear. */
function drawCut(c: CanvasRenderingContext2D, x: number, y: number, W: number, rx: number, ry: number, h: Cut, color: string, lw: number, turn: number) {
  // Move the parting and fringe around the skull. Both temples stay attached at full turn.
  const P = (u: number, v: number): [number, number] => [
    x + turn * 0.1 * W * Math.max(0, 1 - u * u) + u * rx, y + v * ry], pts: [number, number][] = [];
  for (let i = 0; i <= 44; i++) { const a = -1.42 + (2.84 * i) / 44, r = h.outer(a) + (h.wave ? 0.08 * Math.abs(Math.sin(a * h.wave)) : 0); const v = Math.min(h.side, -Math.cos(a) * r);
    if (h.fitted) {
      const edge = Math.max(0, 1 - Math.abs(v) ** 2.5) ** 0.4;
      const allowance = Math.max(0, Math.min(1, (-v - 0.24) / 0.72));
      const u = Math.max(edge, Math.min(Math.abs(Math.sin(a) * r), 1.04 + 0.09 * allowance));
      pts.push(P(Math.sign(a) * u, v));
      continue;
    }
    const lim = v > -0.7 ? Math.sqrt(1 - v * v) + 0.03 : 9; /* only the sideburns stay on the head: no horns */ pts.push(P(Math.sign(a) * Math.min(Math.abs(Math.sin(a) * r), lim), v)); }
  pts.push(P(0.98, h.side + 0.03));
  const steps = Math.max(10, h.tufts * 4);
  for (let i = 0; i <= steps; i++) { const u = 0.9 - (1.8 * i) / steps, tip = h.tufts ? Math.max(0, Math.sin((i / steps) * h.tufts * Math.PI)) ** 3 * h.tuftD * (0.7 + 0.6 * rndH(i + h.tufts)) : 0;
    const line = h.fringe(u) + tip + (h.wave ? 0.04 * Math.abs(Math.sin(u * h.wave)) : 0);
    pts.push(P(u, h.fitted ? Math.max(line, -0.92 + 0.57 * u ** 4) : line)); }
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
