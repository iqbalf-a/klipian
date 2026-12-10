/* The four places of "Cabut satu uban, tumbuh tujuh" (B75), each drawn in its own 1080 px wide frame (local px; the world puts them side by side):
   - CerminPlace: the bedroom in the evening: a painted wall over a wooden wainscot, a tall wooden wardrobe cut by the left edge, a pink towel on a hook,
     a gecko on the wall, a striped rug; the father in his vest and sarong with the tweezers at his temple and the hand mirror;
   - KulitPlace: a cut through the scalp: the air above with the hairs, the skin, the dermis, the fat, seven follicles with their bulbs and oil glands;
     the follicles going grey one by one, the plucked one empty, seven ghost hairs (the myth) and the one white hair that really regrows, the sore one;
   - LensaPlace: the bulb of one follicle in the lens: the papilla, the pigment cells (melanocytes) feeding melanin into the hair, then stopping, and
     the hair growing on white;
   - FotoPlace: the living-room wall: striped wallpaper, four framed photos of the same man from young to grey, a wooden sideboard with a radio playing
     and a vase of dried flowers.
   Ambient motion runs on the loop clock (B29). Two tones per part, no outlines (the highlights are the allowed marks), tokens only. */
import React from "react";
import { BLACK, COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, ISO, LAB, METAL, PLASTER, RED, SKIN_A, SKIN_B, THEMES, WHITE, YELLOW } from "../../src/design/index.ts";
import { CERMIN, FOTO, KULIT, LENSA, MAIN, PLUCK_SORE, S, SORE, W, WHITE_AT, at } from "./plan.ts";
import { Helai, TAU, Tag, hash, helaiPath, lerp, smooth, win, type PlaceProps } from "./bits.tsx";
import { Bapak, CerminTangan, Kepala, Pinset, ubanTip, ukur, type Uban, type Wajah } from "./cast.tsx";

const MINT = THEMES.mint;
const sway = (amb: number, f: number, a: number, ph = 0) => a * Math.sin(amb * TAU * f + ph);

/* ---------------------------------------------------------------- cermin ---------------------------------------------------------------- */

/** The wardrobe: a tall wooden body with two doors, their seams, knobs and a crown, cut by the left edge. */
const Lemari: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-20} y={-1140} width={300} height={1140} rx={10} fill={COFFEE_LIGHT} />
    <rect x={220} y={-1140} width={60} height={1140} rx={8} fill={COFFEE} />
    <rect x={-30} y={-1190} width={330} height={60} rx={12} fill={COFFEE} />
    <rect x={-30} y={-1190} width={330} height={22} rx={10} fill={COFFEE_LIGHT} />
    <rect x={10} y={-1100} width={200} height={1040} rx={8} fill={COFFEE} opacity={0.35} />
    <rect x={20} y={-1090} width={180} height={1020} rx={6} fill={COFFEE_LIGHT} />
    <rect x={106} y={-1090} width={8} height={1020} fill={COFFEE} />
    {[90, 130].map((kx) => <circle key={kx} cx={kx} cy={-560} r={12} fill={METAL} />)}
    {[0, 1, 2].map((i) => <path key={i} d={`M ${40 + i * 20} ${-1040 + i * 300} q 30 40 0 90`} fill="none" stroke={COFFEE} strokeWidth={5} opacity={0.35} strokeLinecap="round" />)}
    <rect x={-20} y={-30} width={300} height={30} rx={4} fill={COFFEE} />
  </g>
);

/** The towel on its hook: pink with two stripes, swinging a little (the loop clock). */
const Handuk: React.FC<{ x: number; y: number; amb: number }> = ({ x, y, amb }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-10} y={-24} width={20} height={34} rx={8} fill={METAL} />
    <g transform={`rotate(${sway(amb, 6, 2.5)})`}>
      <path d="M -70 0 Q 0 -18 70 0 L 78 380 Q 0 396 -78 380 Z" fill={ISO.brain[1]} />
      <path d="M 10 -8 Q 50 -6 70 0 L 78 380 Q 40 388 16 390 Z" fill={ISO.brain[2]} opacity={0.55} />
      {[300, 335].map((yy) => <rect key={yy} x={-76} y={yy} width={152} height={14} rx={6} fill={WHITE} opacity={0.8} />)}
    </g>
  </g>
);

/** The gecko on the wall: a slim body, four splayed feet, a wavy tail; it creeps to and fro (the loop clock) and flicks its tail. */
const Cicak: React.FC<{ x: number; y: number; amb: number }> = ({ x, y, amb }) => {
  const dx = 70 * Math.sin(amb * TAU * 3), step = Math.sin(amb * TAU * 60), dir = Math.cos(amb * TAU * 3) >= 0 ? 0 : 180;
  return (
    <g transform={`translate(${x + dx} ${y}) rotate(${dir})`}>
      <path d={`M -34 0 Q -60 ${8 * step} -86 ${-6 + 10 * step}`} fill="none" stroke={ISO.soil[1]} strokeWidth={8} strokeLinecap="round" />
      {[-1, 1].map((sd) => [-14, 14].map((fx) => <line key={`${sd}${fx}`} x1={fx} y1={0} x2={fx + 10 + sd * step * 4} y2={sd * 20} stroke={ISO.soil[1]} strokeWidth={6} strokeLinecap="round" />))}
      <ellipse cx={0} cy={0} rx={36} ry={11} fill={ISO.soil[0]} />
      <ellipse cx={36} cy={0} rx={14} ry={10} fill={ISO.soil[0]} />
      <circle cx={42} cy={-5} r={2.6} fill={G1} /><circle cx={42} cy={5} r={2.6} fill={G1} />
    </g>
  );
};

const CM = ukur(CERMIN.H);
const HEAD = { x: CERMIN.man.x, y: CERMIN.man.y + CM.head.y };
const MIRROR_HAND = { x: 800, y: 1290 };
/** Where the tweezers' hand rests when it is not plucking (local px of the place). */
const REST_TIP = { x: CERMIN.man.x - 150, y: 1290 };

/** The grey hair at his temple and the tweezers' tip over time: (pull, gone, grow) and where the tip is (place px). */
function pinsetAt(now: number): { uban: Uban & { grow: number }; tip: { x: number; y: number }; shut: number; carry: boolean } {
  const tipAt = (pull: number) => { const t = ubanTip(CERMIN.H, pull); return { x: HEAD.x + t.x, y: HEAD.y + t.y }; };
  const away = (u: number) => { const a = tipAt(1); return { x: a.x - 90 * u, y: a.y - 120 * u }; };
  const towards = (from: { x: number; y: number }, u: number) => { const b = tipAt(0); return { x: lerp(from.x, b.x, u), y: lerp(from.y, b.y, u) }; };
  // the hook's world and the first push: the tweezers wait on the hair
  if (now < 21.0) return { uban: { pull: 0, gone: false, grow: 1 }, tip: tipAt(0), shut: 1, carry: false };
  // the umur visit and the turn: the tweezers on the hair, then the pluck on "Mencabut"
  if (now < 32.4) {
    const p = smooth((now - S.hasil) / 0.18), gone = now >= S.hasil + 0.18;
    return { uban: { pull: gone ? 1 : p, gone, grow: 1 }, tip: gone ? away(smooth((now - S.hasil - 0.18) / 0.4)) : tipAt(p), shut: 1, carry: gone };
  }
  // the tips: the hair has grown back; the tweezers come up to it and stop on "jangan", back to rest
  if (now < 39.2) {
    const up = smooth((now - 32.65) / 0.7) * (1 - smooth((now - W.jangan) / 0.5));
    return { uban: { pull: 0, gone: false, grow: 1 }, tip: towards(REST_TIP, up), shut: 1 - up * 0.2, carry: false };
  }
  // the end: up to the hair, one pluck on "satu", away, and the one white hair grows back on "tumbuhnya"
  const up = smooth((now - 39.35) / 0.5), p = smooth((now - (W.satu4 - 0.2)) / 0.2), gone = now >= W.satu4;
  const back = smooth((now - (W.satu4 + 0.1)) / 0.6);
  if (!gone) return { uban: { pull: p, gone: false, grow: 1 }, tip: p > 0 ? tipAt(p) : towards(REST_TIP, up), shut: up, carry: false };
  const regrow = smooth((now - W.tumbuhnya) / 0.4);
  const a = away(smooth((now - W.satu4) / 0.3));
  return { uban: { pull: 0, gone: regrow <= 0, grow: Math.max(0.05, regrow) }, tip: { x: lerp(a.x, REST_TIP.x, back), y: lerp(a.y, REST_TIP.y, back) }, shut: 1, carry: back < 0.6 };
}

/** His face over time. */
function wajahAt(now: number): Wajah {
  if (now >= S.hasil && now < S.hasil + 0.7) return { mulut: "meringis", mata: "pejam", alis: 1, lirik: -1 };
  if (now >= W.satu4 - 0.2 && now < W.satu4 + 0.45) return { mulut: "meringis", alis: 1, lirik: -1 };
  if (now >= W.bertambah && now < S.hasil) return { mulut: "o", mata: "kaget", alis: 1.2, lirik: 1 };
  if (now >= W.jangan && now < 34.4) return { mulut: "datar", alis: 1, lirik: 0.5 };
  if (now >= 21.9 && now < W.bertambah) return { mulut: "datar", lirik: 1, liriky: -0.4 };
  return { mulut: "senyum", lirik: 1 };
}

/** How grey his hair is: a few white strands, more of them while he looks in the mirror on "terasa terus bertambah". */
const greyAt = (now: number) => at([[0, 0.16], [W.terasa, 0.16], [W.bertambah + 0.3, 0.42]], now);

export const CerminPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const st = pinsetAt(now), f = wajahAt(now);
  const ubanLocal = st.uban;
  const tipL = { x: st.tip.x - CERMIN.man.x, y: st.tip.y - CERMIN.man.y };
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={2200} fill={MINT.wall} />
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={i * 120 + 30} y={-700} width={8} height={1880} fill={MINT.ring} opacity={0.6} />)}
      <rect x={0} y={1150} width={1080} height={360} fill={MINT.floor} />
      <rect x={0} y={1150} width={1080} height={26} fill={MINT.floorEdge} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 130 + 50} y={1200} width={90} height={270} rx={8} fill={MINT.floorEdge} opacity={0.35} />)}
      <rect x={0} y={CERMIN.floor} width={1080} height={700} fill={ISO.floor[1]} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={0} y={CERMIN.floor + 40 + i * 70} width={1080} height={6} fill={ISO.floor[2]} opacity={0.6} />)}
      <Lemari x={-60} y={1500} />
      <Handuk x={950} y={640} amb={amb} />
      <Cicak x={760} y={440} amb={amb} />
      {/* the rug under his feet */}
      <rect x={250} y={1560} width={580} height={170} rx={20} fill={ISO.sand[1]} />
      {[0, 1, 2].map((i) => <rect key={i} x={270} y={1590 + i * 45} width={540} height={14} rx={7} fill={ISO.sand[2]} />)}
      <Bapak x={CERMIN.man.x} y={CERMIN.man.y} H={CERMIN.H} f={f} grey={greyAt(now)} uban={ubanLocal} amb={amb}
        kiri={{ x: st.tip.x - 26, y: st.tip.y + 92 }} kanan={MIRROR_HAND}
        kiriHolds={(hand) => <g>
          <Pinset hand={hand} tip={tipL} shut={st.shut} s={1.4} />
          {st.carry && <g><Helai x={tipL.x} y={tipL.y + 4} len={60} lean={-14} bend={10} w={6} c={WHITE} shade={G3} /><circle cx={tipL.x} cy={tipL.y + 4} r={6} fill={G4} /></g>}
        </g>}
        kananHolds={(hand) => <CerminTangan hand={hand} amb={amb} />} />
    </g>
  );
};

/* ---------------------------------------------------------------- kulit ---------------------------------------------------------------- */

/** Where follicle i's bulb sits (it leans a little). */
const bulbOf = (i: number) => ({ x: KULIT.xs[i] + 34, y: KULIT.bulb });
const INNER = KULIT.bulb - 34 - KULIT.surf;                  // the hair's length inside the skin
const OUTER = KULIT.surf - KULIT.tip;                       // a full hair's length above it

/** How follicle i's hair stands at `now`: its length from the root (px), how much of it from the root is white (px), its width, and the bulb's state. */
function hairOf(i: number, now: number): { len: number; white: number; w: number; off: boolean; shrink: number; sore: number; lift: number } {
  const full = INNER + OUTER, wAt = WHITE_AT[i];
  const off = now >= wAt;
  let white = off ? (wAt === -Infinity ? full : Math.min(full, (now - wAt) * 1200)) : 0;
  let len = full, w = 14, shrink = 0, sore = 0, lift = 0;
  if (i === MAIN && now >= S.hasil) {                      // plucked in the turn; it really grows back (one, white) from "tumbuh"
    len = Math.max(0, Math.min(full, (now - W.tumbuh3) * 520));
    white = len;
  }
  if (i === SORE && now >= PLUCK_SORE[0] - 0.3) {
    const k = PLUCK_SORE.filter((p) => now >= p).length;     // how many plucks so far
    const last = k ? PLUCK_SORE[k - 1] : -1;
    if (k === 0) { lift = 0; }
    else if (now < last + 0.25) { lift = smooth((now - last) / 0.25) * 280; }   // pulled up and out with the tweezers
    else if (k < 3) { len = Math.min(INNER + 60, (now - last - 0.25) * 600); lift = 0; }
    else {
      sore = smooth((now - W.rusak) / 0.3);
      const thin = Math.max(0, Math.min(INNER + 160, (now - 36.7) * 400));
      len = now < W.tak ? thin : thin * (1 - smooth((now - W.tak) / 0.3));
      lift = now < W.tak ? 0 : smooth((now - W.tak) / 0.5) * 120;
      w = 6;
      shrink = smooth((now - W.tak) / 0.6);
    }
    white = len;
    if (k > 0 && now < last + 0.25) { len = full; white = full; }
  }
  return { len, white, w, off, shrink, sore, lift };
}

/** One follicle with its hair: the sheath (a tube from the skin's surface down to the bulb), the oil gland, the bulb with its papilla and its band of
 *  pigment cells (brown while they work, grey once they stop), and the hair up the tube and out into the air, white from the root by `white` px. */
const Folikel: React.FC<{ i: number; now: number; amb: number }> = ({ i, now, amb }) => {
  const x = KULIT.xs[i], b = bulbOf(i), h = hairOf(i, now), sc = 1 - 0.45 * h.shrink;
  const lean = (hash(i + 4) - 0.5) * 90, bend = sway(amb, 9 + i, 26, i);
  const rootY = b.y - 34;
  const inside = `M ${b.x} ${rootY} L ${x} ${KULIT.surf}`;
  const outD = helaiPath(x, KULIT.surf, OUTER, lean, bend);
  const insideLen = Math.min(h.len, INNER), outsideLen = Math.max(0, h.len - INNER);
  const wIn = Math.min(1, h.white / INNER), wOut = Math.max(0, (h.white - INNER) / OUTER);
  const gland = 1 + 0.06 * Math.sin(amb * TAU * 21 + i);
  const pig = h.off ? smooth((now - WHITE_AT[i]) / 0.4) : 0;
  return (
    <g>
      {/* the sheath and the oil gland */}
      <path d={`M ${x} ${KULIT.surf} L ${b.x} ${b.y - 20}`} stroke={ISO.brain[2]} strokeWidth={56 * sc} strokeLinecap="round" />
      <path d={`M ${x} ${KULIT.surf} L ${b.x} ${b.y - 20}`} stroke={ISO.brain[1]} strokeWidth={30 * sc} strokeLinecap="round" />
      {h.sore > 0 && <path d={`M ${x} ${KULIT.surf} L ${b.x} ${b.y - 20}`} stroke={RED} strokeWidth={76} strokeLinecap="round" opacity={h.sore * (0.28 + 0.12 * Math.sin(now * 12)) * (1 - h.shrink)} />}
      <ellipse cx={x + 40} cy={KULIT.surf + 120} rx={22 * gland * sc} ry={30 * gland * sc} fill={PLASTER} />
      <ellipse cx={x + 36} cy={KULIT.surf + 112} rx={10 * sc} ry={14 * sc} fill={WHITE} opacity={0.5} />
      {/* the bulb, the papilla and the band of pigment cells */}
      <g transform={`translate(${b.x} ${b.y}) scale(${sc})`}>
        <ellipse rx={46} ry={40} fill={h.shrink > 0.5 ? G3 : ISO.organ[0]} />
        <path d="M -40 -16 Q 0 -44 40 -16" fill="none" stroke={COFFEE_LIGHT} strokeWidth={12} strokeLinecap="round" opacity={1 - pig} />
        <path d="M -40 -16 Q 0 -44 40 -16" fill="none" stroke={G3} strokeWidth={12} strokeLinecap="round" opacity={pig} />
        <ellipse cy={12} rx={20} ry={16} fill={ISO.organ[1]} />
      </g>
      {/* the hair: inside the tube (from the root) and out into the air; dark, white from the root up by `white` */}
      {insideLen > 0 && <g transform={`translate(0 ${-h.lift})`} strokeLinecap="round" fill="none">
        <path d={inside} pathLength={1} stroke={G1} strokeWidth={h.w} strokeDasharray={`${insideLen / INNER} 2`} />
        <path d={inside} pathLength={1} stroke={WHITE} strokeWidth={h.w * 0.8} strokeDasharray={`${Math.min(insideLen / INNER, wIn)} 2`} />
      </g>}
      {outsideLen > 0 && <g transform={`translate(0 ${-h.lift})`} strokeLinecap="round" fill="none">
        <path d={outD} pathLength={1} stroke={G1} strokeWidth={h.w} strokeDasharray={`${outsideLen / OUTER} 2`} />
        <path d={outD} pathLength={1} stroke={WHITE} strokeWidth={h.w * 0.8} strokeDasharray={`${Math.min(outsideLen / OUTER, wOut)} 2`} />
      </g>}
    </g>
  );
};

/** The seven ghost hairs of the myth: dashed white hairs that sprout round the plucked follicle on "Yang tumbuh lagi", wobble, and pop away on "cuma". */
const Hantu: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  if (now < W.yang - 0.1 || now > W.cuma2 + 0.5) return null;
  const gone = smooth((now - W.cuma2) / 0.3);
  return (
    <g>
      {[-125, -88, -52, 52, 88, 124, 160].map((dx, i) => {
        const g = smooth((now - (W.yang + i * 0.07)) / 0.35), x = KULIT.xs[MAIN] + dx;
        return (
          <g key={i} opacity={1 - gone} transform={`translate(${x} ${KULIT.surf}) scale(${1 - 0.6 * gone}) translate(${-x} ${-KULIT.surf})`}>
            <Helai x={x} y={KULIT.surf} len={320 * g} lean={dx * 0.5} bend={sway(amb, 30 + i, 30, i)} w={10} c={WHITE} dash o={0.9} />
            {gone > 0 && <circle cx={x + dx * 0.3} cy={KULIT.surf - 200} r={20 + 30 * gone} fill={WHITE} opacity={0.6 * (1 - gone)} />}
          </g>
        );
      })}
    </g>
  );
};

/** The tweezers that pull the sore follicle's hair three times in the tips: down to it, a tug up, up and out. */
const PinsetKulit: React.FC<{ now: number }> = ({ now }) => {
  if (now < PLUCK_SORE[0] - 0.5 || now > PLUCK_SORE[2] + 0.5) return null;
  const k = PLUCK_SORE.findIndex((p) => now < p + 0.3), p = PLUCK_SORE[Math.max(0, k === -1 ? 2 : k)];
  const down = smooth((now - (p - 0.3)) / 0.22), up = smooth((now - p) / 0.25);
  const x = KULIT.xs[SORE], y = lerp(-80, KULIT.surf - 60, down) - up * 280;
  return <Pinset hand={{ x: x + 50, y: y - 150 }} tip={{ x, y }} shut={down > 0.9 ? 1 : 0} s={1.4} />;
};

export const KulitPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const hi = win(now, W.kantong - 0.05, 8.6, 0.2) * (0.6 + 0.4 * Math.sin(now * 10));
  const near = win(now, W.mengusik + 0.3, 28.6, 0.2) * (0.5 + 0.5 * Math.sin(now * 9));
  return (
    <g>
      {/* the air above the scalp, with a few motes drifting */}
      <rect x={0} y={-700} width={1080} height={KULIT.surf + 700} fill={MINT.floorEdge} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 92} y={-700} width={36} height={KULIT.surf + 700} fill={MINT.floor} opacity={0.35} />)}
      {Array.from({ length: 9 }, (_, i) => { const q = (amb * 4 + hash(i + 9)) % 1; return <circle key={i} cx={hash(i + 2) * 1080 + sway(amb, 7, 20, i)} cy={KULIT.surf - 40 - q * 560} r={5 + (i % 3) * 2} fill={WHITE} opacity={0.6 * Math.sin(q * Math.PI)} />; })}
      {/* the skin, the dermis with its fibres, the fat with its cells */}
      <rect x={0} y={KULIT.surf} width={1080} height={1500} fill={ISO.brain[0]} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M -20 ${KULIT.surf + 90 + i * 34} q 135 -20 270 0 t 270 0 t 270 0 t 270 0 t 270 0`} fill="none" stroke={ISO.brain[1]} strokeWidth={5} opacity={0.35} />)}
      <rect x={0} y={KULIT.fat} width={1080} height={1200} fill={ISO.sand[0]} />
      {Array.from({ length: 26 }, (_, i) => <ellipse key={i} cx={(i % 9) * 125 + (Math.floor(i / 9) % 2) * 62 + 20} cy={KULIT.fat + 50 + Math.floor(i / 9) * 95} rx={56} ry={40} fill={ISO.sand[1]} opacity={0.55} />)}
      <rect x={0} y={KULIT.surf} width={1080} height={46} fill={SKIN_A} />
      <rect x={0} y={KULIT.surf} width={1080} height={10} fill={SKIN_B} />
      {KULIT.xs.map((_, i) => <Folikel key={i} i={i} now={now} amb={amb} />)}
      {/* the highlight on the follicle's tube on "kantong kecil", on its two neighbours' bulbs on "mengusik" */}
      {hi > 0 && <path d={`M ${KULIT.xs[MAIN]} ${KULIT.surf} L ${bulbOf(MAIN).x} ${KULIT.bulb - 20}`} stroke={YELLOW} strokeWidth={72} strokeLinecap="round" fill="none" opacity={hi * 0.35} />}
      {near > 0 && [MAIN - 1, MAIN + 1].map((i) => <ellipse key={i} cx={bulbOf(i).x} cy={KULIT.bulb} rx={62} ry={56} fill="none" stroke={YELLOW} strokeWidth={8} opacity={near} />)}
      <Hantu now={now} amb={amb} />
      <PinsetKulit now={now} />
      {/* the tags: on the plain fat layer, a leader to the part */}
      <Tag x={590} y={1410} text="folikel" tx={bulbOf(MAIN).x - 14} ty={1150} a={W.folikel} out={7.8} now={now} />
      <Tag x={60} y={1410} text="kulit kepala" tx={180} ty={KULIT.surf + 20} a={W.kulit} out={8.65} now={now} />
      <Tag x={600} y={1400} text="sebelahnya" tx={bulbOf(MAIN + 1).x} ty={KULIT.bulb + 30} a={W.sebelahnya} out={28.85} now={now} />
      <Tag x={300} y={1380} text="rusak" tx={bulbOf(SORE).x - 10} ty={1120} a={W.rusak} out={37.05} now={now} />
      <Tag x={300} y={1380} text="menipis" tx={KULIT.xs[SORE] + 4} ty={KULIT.surf - 40} a={W.menipis} out={37.95} now={now} />
      <Tag x={300} y={1380} text="tak tumbuh" tx={bulbOf(SORE).x - 6} ty={KULIT.bulb - 10} a={38.26} out={39.05} now={now} />
    </g>
  );
};

/* ---------------------------------------------------------------- lensa ---------------------------------------------------------------- */

/** The pigment cells round the top of the papilla: where each sits. */
const CELLS = [205, 232, 258, 282, 308, 335].map((d, i) => { const a = (d * Math.PI) / 180; return { x: LENSA.x + Math.cos(a) * 150, y: LENSA.y + 40 + Math.sin(a) * 120, i }; });

export const LensaPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const X0 = LENSA.x - LENSA.shaftW / 2, X1 = LENSA.x + LENSA.shaftW / 2;
  const stop = smooth((now - W.berhenti) / 0.5);
  const boundary = now < W.berhenti ? LENSA.root + 40 : LENSA.root + 40 - (now - W.berhenti) * 320;   // above it the hair is dark, below white
  const grow = (now * 70) % 60;
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={3300} fill={LAB.slate} />
      {Array.from({ length: 14 }, (_, i) => <rect key={`v${i}`} x={i * 90} y={-700} width={3} height={3300} fill={i % 4 ? LAB.grid : LAB.gridMajor} />)}
      {Array.from({ length: 36 }, (_, i) => <rect key={`h${i}`} x={0} y={-700 + i * 90} width={1080} height={3} fill={i % 4 ? LAB.grid : LAB.gridMajor} />)}
      <ellipse cx={LENSA.x} cy={LENSA.y} rx={430 + 14 * Math.sin(amb * TAU * 14)} ry={380} fill={LAB.glow} opacity={0.6} />
      {/* the sheath walls up from the bulb */}
      <rect x={X0 - 70} y={-700} width={64} height={LENSA.y - 120 + 700} fill={ISO.brain[2]} />
      <rect x={X1 + 6} y={-700} width={64} height={LENSA.y - 120 + 700} fill={ISO.brain[2]} />
      <rect x={X0 - 70} y={-700} width={22} height={LENSA.y - 120 + 700} fill={ISO.brain[1]} />
      <rect x={X1 + 48} y={-700} width={22} height={LENSA.y - 120 + 700} fill={ISO.brain[1]} />
      {/* the hair: dark above the boundary, white below, its scales riding up as it grows */}
      <clipPath id="batang"><rect x={X0} y={-700} width={LENSA.shaftW} height={LENSA.root + 760} rx={30} /></clipPath>
      <g clipPath="url(#batang)">
        <rect x={X0} y={-700} width={LENSA.shaftW} height={2000} fill={G1} />
        <rect x={X0} y={Math.max(-700, boundary)} width={LENSA.shaftW} height={2000} fill={WHITE} />
        <rect x={X1 - 34} y={-700} width={34} height={2000} fill={BLACK} opacity={0.25} />
        {Array.from({ length: 30 }, (_, i) => {
          const y = LENSA.root - i * 60 - grow, light = y > boundary;
          return <path key={i} d={`M ${X0} ${y} Q ${LENSA.x} ${y - 24} ${X1} ${y}`} fill="none" stroke={light ? G4 : G2} strokeWidth={4} opacity={0.8} />;
        })}
        {Array.from({ length: 40 }, (_, i) => {
          const y = LENSA.root - ((i * 47 + now * 70) % 1500);
          return y < boundary ? <circle key={`m${i}`} cx={X0 + 20 + hash(i + 5) * (LENSA.shaftW - 40)} cy={y} r={7} fill={COFFEE} /> : null;
        })}
      </g>
      {/* the bulb, its matrix and the papilla */}
      <ellipse cx={LENSA.x} cy={LENSA.y} rx={LENSA.rx} ry={LENSA.ry} fill={ISO.brain[1]} />
      <ellipse cx={LENSA.x - 20} cy={LENSA.y - 14} rx={LENSA.rx - 26} ry={LENSA.ry - 24} fill={ISO.brain[0]} />
      <path d={`M ${X0} ${LENSA.y - LENSA.ry + 30} L ${X0} ${LENSA.root - 10} Q ${LENSA.x} ${LENSA.root - 40} ${X1} ${LENSA.root - 10} L ${X1} ${LENSA.y - LENSA.ry + 30} Z`} fill={now < W.berhenti ? G1 : WHITE} opacity={0.9} />
      <ellipse cx={LENSA.x} cy={LENSA.y + 60} rx={112} ry={92} fill={ISO.organ[2]} />
      <ellipse cx={LENSA.x - 10} cy={LENSA.y + 52} rx={98} ry={78} fill={ISO.organ[1]} />
      {/* the pigment cells: brown with their arms reaching up to the hair; melanin grains ride up into it; grey once they stop */}
      {CELLS.map((c) => {
        const wig = 6 * Math.sin(amb * TAU * 17 + c.i);
        return (
          <g key={c.i}>
            {[-28, 0, 28].map((dx, j) => <line key={j} x1={c.x} y1={c.y} x2={lerp(c.x, LENSA.x + dx, 0.6) + wig} y2={lerp(c.y, LENSA.root, 0.6)} stroke={stop > 0.5 ? G3 : COFFEE_LIGHT} strokeWidth={8} strokeLinecap="round" />)}
            <ellipse cx={c.x} cy={c.y} rx={26} ry={20} fill={COFFEE} opacity={1 - stop} />
            <ellipse cx={c.x} cy={c.y} rx={26} ry={20} fill={G3} opacity={stop} />
            <circle cx={c.x - 6} cy={c.y - 5} r={7} fill={stop > 0.5 ? G4 : COFFEE_LIGHT} />
          </g>
        );
      })}
      {CELLS.map((c) => Array.from({ length: 3 }, (_, j) => {
        const t0 = Math.floor((now - j * 0.2 - c.i * 0.09) / 0.6) * 0.6 + j * 0.2 + c.i * 0.09, d = (now - t0) / 0.6;
        if (t0 >= W.berhenti || d < 0 || d > 1) return null;
        return <circle key={`${c.i}-${j}`} cx={lerp(c.x, LENSA.x + (c.i - 2.5) * 14, d)} cy={lerp(c.y, LENSA.root - 30, d)} r={8} fill={COFFEE} />;
      }))}
      <Tag x={170} y={1390} text="sel pigmen" tx={CELLS[0].x} ty={CELLS[0].y + 8} a={W.sel} out={14.6} now={now} dark />
      <Tag x={200} y={700} text="melanin" tx={X0 + 20} ty={Math.max(640, boundary - 80)} a={W.melanin} out={16.4} now={now} dark />
      <Tag x={120} y={760} text="tumbuh putih" tx={X0 + 16} ty={LENSA.root - 60} a={W.putih} out={17.7} now={now} dark />
    </g>
  );
};

/* ---------------------------------------------------------------- foto ---------------------------------------------------------------- */

const PHOTO_BG = [THEMES.sky.wall, THEMES.peach.wall, ISO.soil[0], G4];
const PHOTO_SHIRT: [string, string][] = [[G2, G1], [ISO.grass[1], ISO.grass[2]], [WHITE, G4], [COFFEE_LIGHT, COFFEE]];

/** One framed photo of him at an age: a wooden frame, a white mat, the backdrop, his head and shoulders; it drops onto its nail at `a` and swings. */
const Foto: React.FC<{ x: number; y: number; g: number; k: number; a: number; now: number; amb: number }> = ({ x, y, g, k, a, now, amb }) => {
  const d = smooth((now - a) / 0.35), since = now - a;
  const swing = since > 0 && since < 1.2 ? 7 * Math.sin(since * 11) * (1 - since / 1.2) : 0;
  const W2 = 105, H2 = 130;
  return (
    <g>
      <circle cx={x} cy={y - H2 - 60} r={7} fill={G2} />
      <g opacity={d} transform={`translate(${x} ${y - H2 - 60 - (1 - d) * 60}) rotate(${swing + sway(amb, 5, 0.6, k)}) translate(${-x} ${-(y - H2 - 60)})`}>
        <path d={`M ${x} ${y - H2 - 60} L ${x - 60} ${y - H2 - 14} M ${x} ${y - H2 - 60} L ${x + 60} ${y - H2 - 14}`} stroke={G2} strokeWidth={4} />
        <rect x={x - W2 - 22} y={y - H2 - 22} width={2 * W2 + 44} height={2 * H2 + 44} rx={8} fill={COFFEE} />
        <rect x={x - W2 - 22} y={y - H2 - 22} width={2 * W2 + 44} height={14} rx={6} fill={COFFEE_LIGHT} />
        <rect x={x - W2} y={y - H2} width={2 * W2} height={2 * H2} fill={WHITE} />
        <clipPath id={`foto${k}`}><rect x={x - W2 + 16} y={y - H2 + 16} width={2 * W2 - 32} height={2 * H2 - 32} /></clipPath>
        <g clipPath={`url(#foto${k})`}>
          <rect x={x - W2} y={y - H2} width={2 * W2} height={2 * H2} fill={PHOTO_BG[k]} />
          <ellipse cx={x} cy={y + H2 + 10} rx={130} ry={110} fill={PHOTO_SHIRT[k][0]} />
          <ellipse cx={x + 40} cy={y + H2 + 20} rx={80} ry={100} fill={PHOTO_SHIRT[k][1]} opacity={0.5} />
          <g transform={`translate(${x} ${y - 4})`}><Kepala H={170} grey={g} umur={[0, 0.3, 0.6, 0.9][k]} f={{ mulut: k === 3 ? "datar" : "senyum" }} /></g>
        </g>
      </g>
    </g>
  );
};

/** The radio on the sideboard: a maroon body, a speaker grille, a dial, an aerial; notes float up from it (the loop clock). */
const Radio: React.FC<{ x: number; y: number; amb: number }> = ({ x, y, amb }) => (
  <g transform={`translate(${x} ${y})`}>
    <line x1={60} y1={-150} x2={130} y2={-300} stroke={METAL} strokeWidth={6} strokeLinecap="round" />
    <rect x={-120} y={-160} width={240} height={160} rx={24} fill={ISO.organ[2]} />
    <rect x={-120} y={-160} width={240} height={40} rx={20} fill={ISO.organ[1]} />
    <circle cx={-48} cy={-70} r={52} fill={G1} />
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={-48 + Math.cos(i * 0.52) * 30} cy={-70 + Math.sin(i * 0.52) * 30} r={5} fill={G2} />)}
    <rect x={20} y={-110} width={80} height={36} rx={8} fill={G4} />
    <rect x={40 + 30 * Math.sin(amb * TAU)} y={-108} width={5} height={32} fill={RED} />
    <circle cx={60} cy={-40} r={16} fill={G4} />
    {[0, 1, 2].map((i) => { const q = (amb * 21 + i / 3) % 1; return <text key={i} x={-40 + sway(amb, 40, 30, i) + i * 30} y={-180 - q * 220} fontSize={46} fill={G2} opacity={Math.sin(q * Math.PI)}>♪</text>; })}
  </g>
);

/** The vase on the sideboard with dried flowers swaying. */
const Vas: React.FC<{ x: number; y: number; amb: number }> = ({ x, y, amb }) => (
  <g transform={`translate(${x} ${y})`}>
    {[-1, 0, 1].map((i) => { const r = sway(amb, 4, 4, i) + i * 14; return <g key={i} transform={`rotate(${r} 0 -160)`}><line x1={0} y1={-160} x2={i * 20} y2={-400} stroke={ISO.soil[2]} strokeWidth={5} /><circle cx={i * 20} cy={-404} r={22} fill={ISO.brain[1]} /><circle cx={i * 20 - 5} cy={-410} r={10} fill={ISO.brain[0]} /></g>; })}
    <path d="M -40 -190 Q -90 -100 -50 0 L 50 0 Q 90 -100 40 -190 Z" fill={G3} />
    <path d="M 10 -186 Q 70 -100 40 -4 L 50 0 Q 90 -100 40 -190 Z" fill={G2} opacity={0.5} />
    <rect x={-46} y={-200} width={92} height={18} rx={9} fill={G2} />
  </g>
);

export const FotoPlace: React.FC<PlaceProps> = ({ now, amb }) => (
  <g>
    <rect x={0} y={-700} width={1080} height={2300} fill={MINT.wall} />
    {Array.from({ length: 18 }, (_, i) => <rect key={i} x={i * 64} y={-700} width={26} height={2000} fill={MINT.ring} opacity={0.7} />)}
    <rect x={0} y={420} width={1080} height={10} fill={MINT.floorEdge} opacity={0.6} />
    {FOTO.photos.map((p, k) => <Foto key={k} x={p.x} y={p.y} g={p.g} k={k} a={FOTO.at[k]} now={now} amb={amb} />)}
    {/* the sideboard: a wooden top, a body with doors and drawers, short legs; the floor */}
    <rect x={0} y={FOTO.top + 380} width={1080} height={600} fill={ISO.floor[1]} />
    <rect x={-40} y={FOTO.top} width={1160} height={360} fill={COFFEE_LIGHT} />
    <rect x={-40} y={FOTO.top - 30} width={1160} height={40} rx={8} fill={COFFEE} />
    {[60, 330, 600, 870].map((dx, i) => <g key={i}><rect x={dx} y={FOTO.top + 40} width={240} height={280} rx={10} fill={COFFEE} opacity={0.3} /><circle cx={dx + (i % 2 ? 30 : 210)} cy={FOTO.top + 180} r={11} fill={METAL} /></g>)}
    <Radio x={230} y={FOTO.top - 30} amb={amb} />
    <Vas x={860} y={FOTO.top - 30} amb={amb} />
    <g opacity={win(now, 18.1, 20.4, 0.3)}>{Array.from({ length: 7 }, (_, i) => { const q = (amb * 6 + hash(i + 3)) % 1; return <circle key={i} cx={100 + hash(i) * 880} cy={FOTO.top - 100 - q * 700} r={5} fill={WHITE} opacity={0.7 * Math.sin(q * Math.PI)} />; })}</g>
  </g>
);
