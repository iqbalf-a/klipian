/* The four places of "Bang Ucok tukang gorengan" (B75), side by side in one world, each 1080 px wide (local px, the camera of plan.ts moves over them):
   1. Ucok's cart, straight on, Jefri's small across the road (the hook's world, the sting, and Monday's payoff with the slate);
   2. Jefri's cart, straight on, Ucok's small across the road (the challenge, the top-up, the pieces going in, the Saturday smoke and the queue leaving);
   3. a side cut of Jefri's wajan on its stove (the days: darker, thicker, the foam up to the rim);
   4. the lens into the hot oil (water and air cut the oil molecules, the pieces pile up, the four signs).
   People and things rest on what holds them and never pass through each other (B127): the queue stands apart, the one in front with lower feet, and walks as one
   group with a shared offset and scale; the sellers stand behind their counters. Flat, two tones per part, no outlines, tokens only. */
import React from "react";
import { BLACK, COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, HOT1, HOT2, ISO, LAB, PLASTER, WHITE, YELLOW_D } from "../../src/design/index.ts";
import { CART, S, W, at, dayAt } from "./plan.ts";
import { Bubble, Pill, Snip, TAU, Tag, bold, hash, lerp, mono, pop, ramp, smooth, win, type PlaceProps } from "./bits.tsx";
import { Bust, IBU, JEFRI, OJEK, PELAJAR, Side, UCOK, type Face, type Hand, type Look } from "./cast.tsx";
import { Botol, Cat, Flames, Gerobak, Jeriken, Piece, Slate, SLATE, Smoke, Street, Sutil, Wajan, Wisps, type Kind } from "./props.tsx";

const clamp = (x: number) => Math.max(0, Math.min(1, x));

/* ---------- shared bits of the two street places (cart px: the wajan and the seller at x 640) ---------- */
const EAR_L: Hand = { x: 514, y: 1064 };                       // the left ear of a cart's wajan, where the seller's free hand rests
const stir = (now: number, k = 1): Hand => ({ x: 690 + 16 * Math.cos(now * 4 * k), y: 962 + 6 * Math.sin(now * 4 * k) });
const SUTIL_REST: Hand = { x: 712, y: 968 };
const seller = (o: Look, f: Face, a: Hand, b: Hand, amb: number, seed: number, lean = 0) => (
  <Bust o={o} x={640} y={CART.neckY} s={CART.sellerS} f={f} a={a} b={b} amb={amb} seed={seed} lean={lean} />
);
/** A piece floating in a cart's wajan (cart px), bobbing on the loop clock. */
const floaters = (kinds: Kind[], amb: number, s = 0.5) => kinds.map((k, i) => (
  <Piece key={i} kind={k} x={590 + i * 34} y={1068 + (i % 2) * 6 + 2 * Math.sin(amb * TAU * 20 + i)} s={s} rot={i * 50} />
));
/** The other cart across the road: small (0.36) on the far pavement, right of the near cart. */
const FarCart: React.FC<{ paint: readonly [string, string, string]; name: string; who: Look | null; dark: number; amb: number }> = ({ paint, name, who, dark, amb }) => (
  <g transform="translate(880 790) scale(0.36) translate(-470 -1460)">
    <Gerobak paint={paint} name={name} amb={amb} stock={10}
      seller={who && seller(who, { mouth: "smile" }, EAR_L, stir(amb * 59, 0.8), amb, 5)}
      wajan={<Wajan cx={640} rimY={1062} w={240} dark={dark} amb={amb} seed={9}><Sutil {...stir(amb * 59, 0.8)} ang={22} s={0.8} /></Wajan>} />
  </g>
);

/* ---------- 1. Ucok's cart ---------- */
const COUNTS = [W.satu, W.dua, W.tiga2];
/** Ucok's right hand on Monday: from the counter to the slate at "hitung", then one chalk stroke per count. */
const ucokChalk = (now: number): Hand => {
  const rest = { x: 700, y: 1082 };
  if (now < W.hitung) return rest;
  let i = COUNTS.findIndex((t) => now < t + 0.25);
  if (i < 0) { const m = SLATE.mark(2); return { x: m.x, y: m.y + 44 }; }
  const m = SLATE.mark(i), t = COUNTS[i];
  if (now >= t) return { x: m.x, y: m.y - 4 + 48 * ramp(now, t, 0.25) };
  const from = i === 0 ? rest : { x: SLATE.mark(i - 1).x, y: SLATE.mark(i - 1).y + 44 }, t0 = i === 0 ? W.hitung : COUNTS[i - 1] + 0.25;
  const u = smooth((now - t0) / Math.max(0.2, t - t0));
  return { x: lerp(from.x, m.x, u), y: lerp(from.y, m.y - 4, u) };
};

export const UcokPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const day = dayAt(now), monday = now >= S.senin - 0.4 && now < S.outro + 1;
  const face: Face = !monday ? { mouth: "smile" } : now < W.ucok ? { mouth: "smile", brow: 0.4 } : { mouth: "grin", eyes: now >= W.senyum ? "happy" : "open", tilt: 5 };
  const a = monday ? { x: 590, y: 1092 } : EAR_L, b = monday ? ucokChalk(now) : stir(now);
  // Jefri walks in from the right with a new jeriken, stops beside the cart and lifts it at "baru"
  const jx = at([[W.jefri2, 1190], [52.2, 900]], now), moving = win(now, W.jefri2 - 0.1, 52.1, 0.2);
  const lift = 60 * win(now, W.baru, 53.6, 0.3);
  return (
    <g>
      <Street amb={amb} day={day} seed={0} />
      <Cat y={778} amb={amb} x0={160} x1={640} />
      <FarCart paint={ISO.grass} name="GORENGAN JEFRI" who={monday ? null : JEFRI} dark={0.6} amb={amb} />
      <g transform={`translate(${CART.dx} 0)`}>
        <Gerobak paint={ISO.water} name="GORENGAN UCOK" amb={amb} stock={12}
          back={<Slate marks={COUNTS} now={now} />}
          seller={seller(UCOK, face, a, b, amb, 1)}
          wajan={<Wajan cx={640} rimY={1062} w={240} dark={0} amb={amb} seed={2}>{floaters(["tahu", "bakwan", "pisang"], amb)}<Sutil {...(monday ? SUTIL_REST : stir(now))} ang={22} s={0.8} /></Wajan>}
          front={<Wisps x={640} y={1040} w={200} amb={amb} o={0.4} />} />
      </g>
      <Jeriken x={760} y={1485} s={0.8} level={0.55} old label="BEKAS" />
      {monday && now >= W.jefri2 - 0.1 && (
        <Side o={JEFRI} x={jx} y={1490} d={-1} s={0.95} walk={1190 - jx} moving={moving} amb={amb} seed={7} lift={lift}
          f={{ mouth: now >= W.senyum ? "grin" : "smile", brow: 0.5 }}
          hold={<g transform="scale(-1 1) translate(3 100)"><Jeriken x={0} y={0} s={0.55} level={0.92} label="BARU" /></g>} />
      )}
      {COUNTS.map((t, i) => <Pill key={i} x={715} y={790} text={String(i + 1)} a={t} out={i < 2 ? COUNTS[i + 1] - 0.08 : S.outro} now={now} fs={64} />)}
    </g>
  );
};

/* ---------- 2. Jefri's cart ---------- */
const NAMED: { k: Kind; t: number; name: string }[] = [{ k: "tahu", t: W.tahu, name: "tahu basah" }, { k: "pisang", t: W.pisang, name: "pisang" }, { k: "bakwan", t: W.bakwan, name: "bakwan" }];
const STREAM = Array.from({ length: 16 }, (_, i) => ({ t: W.masuk + i * 0.14, k: (["tahu", "pisang", "bakwan"] as Kind[])[i % 3], x: 660 + hash(i + 3) * 60 }));
/** A piece falling from Jefri's hand (cart px) into the oil in 0.35 s; null once it is in. */
const falling = (now: number, t: number, x0: number, x1: number) => {
  const u = (now - t) / 0.35;
  if (u < 0 || u > 1) return null;
  return { x: lerp(x0, x1, u), y: 950 + 118 * u * u, rot: u * 140 };
};
/** The queue (place px, feet): a pupil, an ojek driver, a woman; apart, the one nearer the camera with lower feet (B127 b). */
const QUEUE: { o: Look; x: number; y: number; cough: number; seed: number }[] = [
  { o: PELAJAR, x: 750, y: 1470, cough: W.batuk, seed: 11 }, { o: OJEK, x: 890, y: 1486, cough: W.batuk + 0.16, seed: 12 }, { o: IBU, x: 1010, y: 1502, cough: W.batuk + 0.32, seed: 13 },
];
/** Leaving: one after another (the woman first), each on her own diagonal across the road to Ucok's cart, shrinking with the distance; the one who leaves later is
 *  nearer the camera with lower feet, so nobody passes through anybody (B127 b). */
const WALK = { a: 35.6, dur: 1.5, delay: [0.5, 0.25, 0], to: { x: 850, y: 790 }, gap: 44, g: 0.38 };
const QS = 0.9;                                                   // the queue's scale

export const JefriPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const day = dayAt(now);
  const dark = at([[0, 0.25], [21, 0.35], [28.3, 0.88]], now);
  const smoke = at([[W.tiba, 0], [W.tebal, 0.9], [S.fakta, 0.9]], now);
  const laugh = win(now, W.tertawa, W.masih, 0.08), talk = win(now, W.masih, W.quoteEnd, 0.08), shock = ramp(now, W.tiba, 0.2);
  const face: Face = shock > 0 ? (now < W.lalu ? { mouth: "o", brow: 1 } : { mouth: "flat", brow: 0.8 })
    : laugh > 0.5 ? { mouth: "laugh", open: 0.5 + 0.5 * Math.abs(Math.sin(now * 20)), eyes: "happy" }
    : talk > 0.5 ? { mouth: "talk", open: Math.abs(Math.sin(now * 15)), brow: 0.6 }
    : now > W.quoteEnd && now < S.hemat + 0.6 ? { mouth: "grin" } : { mouth: "smile" };
  // the bottle: up from under the counter, tipped over the wajan for "ditambah sedikit", back down
  const by = at([[12.3, 1160], [W.ditambah, 950], [13.9, 950], [14.4, 1160]], now), tilt = at([[W.ditambah, 0], [13.1, 115], [13.7, 115], [14.0, 0]], now);
  const pour = clamp(win(now, 13.0, 13.8, 0.1));
  const bottle = now > 12.3 && now < 14.4;
  // hands: the sutil stirs; the right hand points across at the quote, drops the pieces in, waves at the smoke
  const drop = NAMED.find((p) => now > p.t - 0.35 && now < p.t + 0.1);
  let b: Hand = stir(now, 1.2), holdsSutil = true;
  if (talk > 0) { b = { x: lerp(b.x, 830, talk), y: lerp(b.y, 930, talk) }; holdsSutil = talk < 0.5; }
  if (drop) { b = { x: 700, y: 940 + 30 * ramp(now, drop.t - 0.1, 0.15) }; holdsSutil = false; }
  if (now > W.masuk - 0.2 && now < 20.9) { b = { x: 700 + 24 * Math.sin(now * 12), y: 945 }; holdsSutil = false; }
  let a: Hand = bottle ? { x: 520, y: by } : EAR_L;
  if (shock > 0 && now < 36.4) { a = { x: 560 + 30 * Math.sin(now * 14), y: 925 }; b = { x: 720 + 30 * Math.sin(now * 14 + 1), y: 925 }; holdsSutil = false; }
  const lean = laugh * 4 * Math.sin(now * 20) - 6 * shock * (now < W.lalu ? 1 : 0);
  // the pieces: named ones fall in, then the stream of "ratusan potong"; the glass case fills
  const inOil: Kind[] = ["tahu", "pisang", "bakwan"].slice(0, NAMED.filter((p) => now > p.t + 0.3).length) as Kind[];
  const stock = at([[0, 6], [W.ratusan, 6], [20.6, 16]], now);
  const pieces = [...NAMED.map((p, i) => ({ f: falling(now, p.t - 0.05, 700, 600 + i * 34), k: p.k })), ...STREAM.map((p) => ({ f: falling(now, p.t, 700, p.x - 40), k: p.k }))];
  // the queue: from Saturday, the cough, then one group crossing to Ucok's cart
  const saturday = now >= S.asap - 0.4 && now < S.fakta + 1;
  const walkU = (i: number) => smooth((now - WALK.a - WALK.delay[i]) / WALK.dur);
  const pupilX = at([[17.6, 1190], [18.6, QUEUE[0].x]], now);
  return (
    <g>
      <Street amb={amb} day={day} seed={1} />
      <Cat y={778} amb={(amb + 0.3) % 1} x0={180} x1={560} />
      <FarCart paint={ISO.water} name="GORENGAN UCOK" who={UCOK} dark={0} amb={amb} />
      <g transform={`translate(${CART.dxJ} 0)`}>
        <Gerobak paint={ISO.grass} name="GORENGAN JEFRI" amb={amb} stock={stock}
          seller={<>{seller(JEFRI, face, a, b, amb, 3, lean)}{bottle && <Botol x={520} y={by} tilt={tilt} s={0.9} level={0.7 - 0.25 * ramp(now, 13.1, 0.6)} />}
            {pour > 0 && <line x1={520 + 81.6} y1={by + 38} x2={602} y2={1068} stroke={ISO.sun[1]} strokeWidth={6} strokeLinecap="round" opacity={pour} />}</>}
          wajan={<Wajan cx={640} rimY={1062} w={240} dark={dark} amb={amb} seed={6} level={0.9 + 0.1 * ramp(now, 13.1, 0.7)}>
            {floaters(inOil, amb)}
            {now > W.ratusan + 1 && floaters(["bakwan", "tahu", "pisang"], (amb + 0.5) % 1, 0.45).map((p, i) => <g key={i} transform="translate(-50 4)">{p}</g>)}
            <Sutil {...(holdsSutil ? stir(now, 1.2) : SUTIL_REST)} ang={22} s={0.8} />
          </Wajan>}
          front={<>{pieces.map((p, i) => p.f && <Piece key={i} kind={p.k} x={p.f.x} y={p.f.y} s={0.55} rot={p.f.rot} />)}
            <Wisps x={640} y={1040} w={200} amb={amb} o={0.45 * (1 - shock)} /></>} />
      </g>
      <Smoke x={640 + CART.dxJ} y={1040} amount={smoke} amb={amb} spread={1.2} />
      {now >= 17.6 && now < S.tanda + 0.5 && (
        <Side o={PELAJAR} x={pupilX} y={QUEUE[0].y} d={-1} s={QS} walk={1190 - pupilX} moving={win(now, 17.55, 18.6, 0.15)} amb={amb} seed={11} f={{ mouth: "smile" }} />
      )}
      {saturday && QUEUE.map((q, i) => {
        const u = walkU(i), start = WALK.a + WALK.delay[i], walking = u > 0 && u < 1, g = lerp(1, WALK.g, u);
        const cough = now < start ? ramp(now, q.cough, 0.25) : 1 - ramp(now, start, 0.4);
        const x = lerp(q.x, WALK.to.x + i * WALK.gap, u), y = lerp(q.y, WALK.to.y + i * 5, u);
        return { y, el: <Side key={i} o={q.o} x={x} y={y} d={walking ? 1 : -1} s={QS * g} walk={u * 700} moving={walking ? 1 : 0} cough={cough} amb={amb} seed={q.seed}
          f={{ mouth: u >= 1 ? "smile" : "flat", brow: shock * 0.6 }} /> };
      }).sort((p, q) => p.y - q.y).map((p) => p.el)}
      <Tag x={120} y={690} text="Gerobak Ucok" tx={850} ty={640} a={W.seberang} out={7.6} now={now} />
      <Bubble x={530} y={640} lines={["Masih bening", "kok dibuang, Cok?"]} tx={530} ty={820} a={W.masih} out={9.9} now={now} />
      <Tag x={220} y={1170} text="minyak lama" tx={440} ty={1075} a={W.wajanJ} out={12.3} now={now} fs={36} />
      <Pill x={540} y={760} text="tiap pagi" a={W.pagi} out={14.9} now={now} />
      {NAMED.map((p, i) => <Tag key={p.k} x={230} y={1160} text={p.name} tx={470 + i * 34} ty={1068} a={p.t} out={i < 2 ? NAMED[i + 1].t - 0.08 : 17.6} now={now} fs={36} />)}
      <Pill x={560} y={720} text="ratusan potong" key1="ratusan" a={W.ratusan} out={20.8} now={now} />
    </g>
  );
};
/* ---------- 3. The side cut of Jefri's wajan ---------- */
const OUTER = `M 110 900 Q 130 1200 540 1200 Q 950 1200 970 900 Z`;
const INNER = `M 132 900 Q 152 1178 540 1178 Q 928 1178 948 900 Z`;
/** Bundles of plastic bags (kresek) for wrapping the gorengan, hung on a rail by the wajan: they sway on the loop clock. */
const Kresek: React.FC<{ amb: number }> = ({ amb }) => (
  <g>
    <rect x={700} y={462} width={250} height={12} rx={6} fill={G2} />
    {[0, 1, 2].map((i) => {
      const x = 740 + i * 80, sw = 5 * Math.sin(amb * TAU * (7 + i) + i);
      return (
        <g key={i} transform={`rotate(${sw} ${x} 474)`}>
          <rect x={x - 3} y={474} width={6} height={26} fill={G1} />
          <path d={`M ${x - 34} 500 Q ${x - 40} 600 ${x - 30} 640 Q ${x} 660 ${x + 30} 640 Q ${x + 40} 600 ${x + 34} 500 Z`} fill={[WHITE, ISO.water[0], ISO.leaf[0]][i]} />
          <path d={`M ${x + 8} 500 Q ${x + 30} 600 ${x + 24} 640 Q ${x + 28} 642 ${x + 30} 640 Q ${x + 40} 600 ${x + 34} 500 Z`} fill={G3} opacity={0.5} />
        </g>
      );
    })}
  </g>
);

export const WajanPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const dark = at([[S.tanda, 0.15], [W.minyaknya, 0.15], [22.9, 0.55], [W.mengental, 0.6], [24.9, 0.78], [28.4, 0.85]], now);
  const yL = 1006, visc = 1 - 0.6 * ramp(now, W.mengental, 0.6);
  const foam = smooth(ramp(now, W.busa, W.bibir - W.busa)), yF = lerp(yL, 890, foam);
  // the sutil dips into the thickening oil and lifts out with a slow, thick drip
  const gx = at([[24.0, 940], [24.45, 760], [24.95, 760], [25.45, 790], [26.0, 960]], now), gy = at([[24.0, 560], [24.45, 872], [24.95, 872], [25.45, 690], [26.0, 560]], now);
  const sutilOn = now > 23.95 && now < 26.05, drip = 110 * smooth(ramp(now, 24.95, 0.9)) * (1 - ramp(now, 25.9, 0.15));
  // the tahu drops in, splashes and floats
  const tu = (now - W.tahu2) / 0.32, tahuY = tu < 1 ? 620 + (yL - 18 - 620) * Math.max(0, tu) ** 2 : yL - 18 + 3 * Math.sin(now * 6);
  const splash = now - (W.tahu2 + 0.32);
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={1680} fill={PLASTER} />
      <rect x={0} y={980} width={1080} height={460} fill={G4} />
      {Array.from({ length: 18 }, (_, i) => <rect key={`v${i}`} x={i * 60} y={980} width={4} height={460} fill={G3} opacity={0.6} />)}
      {Array.from({ length: 8 }, (_, i) => <rect key={`h${i}`} x={0} y={980 + i * 60} width={1080} height={4} fill={G3} opacity={0.6} />)}
      {/* a shelf with three jars of spice */}
      <rect x={90} y={700} width={360} height={18} fill={COFFEE_LIGHT} /><rect x={90} y={714} width={360} height={6} fill={COFFEE} />
      {[0, 1, 2].map((i) => <g key={i}><rect x={110 + i * 112} y={604} width={84} height={96} rx={16} fill={G4} /><rect x={110 + i * 112} y={640} width={84} height={60} rx={12} fill={[ISO.organ[1], ISO.sun[1], ISO.leaf[1]][i]} /><rect x={118 + i * 112} y={590} width={68} height={20} rx={6} fill={G2} /></g>)}
      <Kresek amb={amb} />
      {/* the stove on its table */}
      <rect x={0} y={1400} width={1080} height={44} fill={COFFEE_LIGHT} /><rect x={0} y={1440} width={1080} height={800} fill={COFFEE} />
      <rect x={230} y={1240} width={620} height={160} rx={16} fill={G1} /><rect x={230} y={1240} width={620} height={24} rx={10} fill={G2} />
      {[310, 770].map((x) => <g key={x}><circle cx={x} cy={1330} r={26} fill={G3} /><rect x={x - 5} y={1310} width={10} height={24} rx={4} fill={G1} transform={`rotate(${30 * Math.sin(amb * TAU * 3)} ${x} 1330)`} /></g>)}
      <ellipse cx={540} cy={1238} rx={150} ry={16} fill={G2} />
      <Flames cx={540} y={1238} w={300} amb={amb} n={8} size={0.85} />
      {[450, 630].map((x) => <rect key={x} x={x - 7} y={1192} width={14} height={48} fill={G1} />)}
      {/* the wajan, cut in half: the far inner wall, the sutil, the oil and its bubbles, the tahu, the foam, the iron shell, the ears */}
      <path d={OUTER} fill={G1} />
      <path d={INNER} fill={G2} />
      <clipPath id="wajanCutIn"><path d={INNER} /></clipPath>
      {sutilOn && <Sutil x={gx} y={gy} ang={15} s={1.2} />}
      <g clipPath="url(#wajanCutIn)">
        <rect x={100} y={yL} width={880} height={220} fill={ISO.sun[0]} />
        <rect x={100} y={yL} width={880} height={220} fill={COFFEE_LIGHT} opacity={Math.min(1, dark * 1.4)} />
        <rect x={100} y={yL} width={880} height={220} fill={COFFEE} opacity={Math.max(0, dark - 0.5) * 1.4} />
        <rect x={100} y={yL} width={880} height={6} fill={WHITE} opacity={0.3} />
        {Array.from({ length: 18 }, (_, i) => {
          const q = (now * 0.7 * visc + hash(i + 40)) % 1, x = 200 + hash(i + 70) * 680, y = 1170 - q * (1170 - yL);
          return <circle key={i} cx={x} cy={y} r={5 + 6 * hash(i + 99)} fill={WHITE} opacity={0.35} />;
        })}
        {foam > 0 && Array.from({ length: 24 * 5 }, (_, j) => {
          const col = j % 24, row = Math.floor(j / 24), x = 150 + col * 34 + (row % 2) * 17, y = yL - 6 - row * 26;
          if (y < yF) return null;
          const r = 15 + 5 * Math.sin(now * 9 + j);
          return <g key={j}><circle cx={x} cy={y} r={r} fill={G4} /><circle cx={x - 4} cy={y - 4} r={r * 0.65} fill={WHITE} /></g>;
        })}
      </g>
      {now > W.tahu2 - 0.05 && <Piece kind="tahu" x={520} y={tahuY} s={2.4} rot={tu < 1 ? 40 * (1 - tu) : 0} cook={0.4 + 0.6 * ramp(now, W.tahu2 + 0.5, 1)} />}
      {splash > 0 && splash < 0.45 && [-1, 1].map((s) => [0, 1, 2].map((i) => {
        const u = splash / 0.45;
        return <circle key={`${s}${i}`} cx={520 + s * (40 + i * 30) * u * 2} cy={yL - 10 - (90 - i * 20) * Math.sin(u * Math.PI)} r={9 - i * 2} fill={ISO.sun[0]} />;
      }))}
      {sutilOn && drip > 2 && <path d={`M ${gx - 50 - 12} ${gy + 205} Q ${gx - 50} ${gy + 205 + drip * 0.6} ${gx - 50 - 5} ${gy + 205 + drip} Q ${gx - 50 + 14} ${gy + 205 + drip * 0.5} ${gx - 50 + 12} ${gy + 205} Z`} fill={COFFEE_LIGHT} />}
      {sutilOn && drip > 2 && <circle cx={gx - 54} cy={gy + 205 + drip} r={13} fill={COFFEE_LIGHT} />}
      <path d={`${OUTER.replace(" Z", "")} L 948 900 Q 928 1178 540 1178 Q 152 1178 132 900 Z`} fill={G1} />
      {[[66, 110], [970, 1014]].map(([x0, x1]) => <rect key={x0} x={x0} y={890} width={x1 - x0} height={22} rx={10} fill={G1} />)}
      {foam > 0.92 && [150, 930].map((x, i) => <g key={x}>{[0, 1].map((k) => <circle key={k} cx={x + (i ? 1 : -1) * k * 16} cy={892 + k * 14 + 30 * ramp(now, W.bibir + 0.2 + k * 0.2, 0.5)} r={13} fill={G4} />)}</g>)}
      <Wisps x={540} y={yF - 10} w={600} amb={amb} o={0.4} />
      <rect x={0} y={-700} width={1080} height={3000} fill={G1} opacity={0.4 * (win(now, W.ketiga - 0.32, W.ketiga, 0.14) + win(now, W.kelima - 0.32, W.kelima, 0.14))} />
      <Pill x={300} y={560} text="Hari ke-3" key1="3" a={W.ketiga} out={W.kelima - 0.08} now={now} />
      <Pill x={300} y={560} text="Hari ke-5" key1="5" a={W.kelima} out={26.3} now={now} />
      <Tag x={480} y={740} text="bibir wajan" tx={965} ty={900} a={W.bibir} out={28.3} now={now} />
    </g>
  );
};

/* ---------- 4. The lens into the hot oil ---------- */
const MOL_Y = [560, 860, 1160];
const CHAIN = (c: number) => MOL_Y[Math.floor(c / 3)] + ((c % 3) - 1) * 80;
const SEG = 48, NSEG = 12;
const chainPts = (c: number, jit: number, now: number) => Array.from({ length: NSEG + 1 }, (_, j) => ({ x: 176 + j * SEG, y: CHAIN(c) + (j % 2 ? -14 : 14) + jit * Math.sin(now * 40 + j * 1.3 + c) }));
/** The cuts: water takes a chain off at the backbone (j 0), oxygen cuts a chain in the middle (j 6). */
const CUTS = [
  { c: 0, j: 0, t: W.memecah, by: "air" }, { c: 4, j: 0, t: W.memecah + 0.3, by: "air" }, { c: 8, j: 0, t: W.memecah + 0.6, by: "air" },
  { c: 1, j: 6, t: 41.5, by: "udara" }, { c: 3, j: 6, t: 41.75, by: "udara" }, { c: 5, j: 6, t: W.menggoreng, by: "udara" }, { c: 7, j: 6, t: 42.35, by: "udara" },
] as const;
const PILE = [{ x: 170, y: 1400, r: -3 }, { x: 330, y: 1372, r: 4 }, { x: 240, y: 1344, r: -2 }, { x: 560, y: 1404, r: 5 }, { x: 700, y: 1386, r: -4 }, { x: 500, y: 1360, r: 2 }, { x: 640, y: 1338, r: -6 }];
const ADONAN = { x: 850, y: 480 };
const zig = (pts: { x: number; y: number }[]) => pts.map((p, i) => `${i ? "L" : "M"} ${p.x} ${p.y}`).join(" ");
/** A chain of the oil molecule; a broken-off piece (`old`) turns brown, the colour the used oil takes. */
const Chain: React.FC<{ pts: { x: number; y: number }[]; old?: number }> = ({ pts, old = 0 }) => (
  <g>
    <path d={zig(pts.map((p) => ({ x: p.x + 3, y: p.y + 5 })))} fill="none" stroke={old > 0.5 ? COFFEE : ISO.sun[2]} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
    <path d={zig(pts)} fill="none" stroke={ISO.sun[0]} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
    {old > 0 && <path d={zig(pts)} fill="none" stroke={COFFEE_LIGHT} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={old} />}
  </g>
);
const Drop: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -26 Q 18 -2 16 8 Q 12 22 0 22 Q -12 22 -16 8 Q -18 -2 0 -26 Z" fill={ISO.water[1]} />
    <ellipse cx={-5} cy={6} rx={5} ry={8} fill={ISO.water[0]} />
  </g>
);
const O2: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) scale(1.5)`}><circle cx={-12} cy={0} r={18} fill={G3} /><circle cx={12} cy={0} r={18} fill={WHITE} /><circle cx={-14} cy={-3} r={12} fill={G4} /></g>
);
const qb = (a: { x: number; y: number }, c: { x: number; y: number }, b: { x: number; y: number }, u: number) => ({ x: (1 - u) ** 2 * a.x + 2 * (1 - u) * u * c.x + u * u * b.x, y: (1 - u) ** 2 * a.y + 2 * (1 - u) * u * c.y + u * u * b.y });
const TILES = [{ name: "KENTAL", t: W.kental }, { name: "BERBUSA", t: W.berbusa }, { name: "GELAP", t: W.gelap }, { name: "BERASAP", t: W.berasap2 }];

export const LensaPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const heat = 0.3 + 0.7 * ramp(now, W.panas, 0.5), jit = 1.5 + 4 * heat * (1 - ramp(now, 44, 0.5));
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={4000} fill={LAB.slate} />
      {Array.from({ length: 19 }, (_, i) => <rect key={`gx${i}`} x={i * 60} y={-700} width={i % 4 ? 2 : 4} height={4000} fill={i % 4 ? LAB.grid : LAB.gridMajor} />)}
      {Array.from({ length: 62 }, (_, i) => <rect key={`gy${i}`} x={0} y={-700 + i * 60} width={1080} height={i % 4 ? 2 : 4} fill={i % 4 ? LAB.grid : LAB.gridMajor} />)}
      <circle cx={540} cy={860} r={520} fill={LAB.glow} opacity={0.5} /><circle cx={540} cy={860} r={300} fill={LAB.glowInner} opacity={0.4} />
      {/* the heat: wavy ripples rising through the oil */}
      {Array.from({ length: 6 }, (_, i) => {
        const q = (amb * 60 * 0.5 + i / 6) % 1, y = 1440 - q * 1100;
        return <path key={i} d={`M 60 ${y} q 80 -24 160 0 t 160 0 t 160 0 t 160 0 t 160 0 t 160 0`} fill="none" stroke={HOT1} strokeWidth={6} opacity={(0.15 + 0.35 * heat) * Math.sin(q * Math.PI)} />;
      })}
      {/* the batter: a coated piece of tahu that sweats water drops */}
      <g transform={`translate(${ADONAN.x} ${ADONAN.y}) rotate(${4 * Math.sin(amb * TAU * 8)})`}>
        <ellipse cx={6} cy={8} rx={136} ry={96} fill={G3} /><ellipse cx={0} cy={0} rx={130} ry={90} fill={G4} />
        <rect x={-70} y={-48} width={140} height={96} rx={22} fill={ISO.brass[0]} opacity={0.55} />
        {[[-80, -40], [60, -50], [90, 30], [-60, 50]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={22} fill={WHITE} opacity={0.7} />)}
      </g>
      <g opacity={1 - ramp(now, 43.95, 0.4)}>
      {/* three oil molecules: a backbone and three chains */}
      {MOL_Y.map((y0) => <g key={y0}><rect x={120} y={y0 - 112} width={44} height={224} rx={20} fill={YELLOW_D} /><rect x={120} y={y0 - 112} width={16} height={224} rx={8} fill={ISO.sun[1]} /></g>)}
      {Array.from({ length: 9 }, (_, c) => {
        const pts = chainPts(c, jit, now), cut = CUTS.find((k) => k.c === c && now >= k.t);
        return <Chain key={c} pts={cut ? pts.slice(0, cut.j + 1) : pts} />;
      })}
      {CUTS.map((k, i) => {
        if (now < k.t) return null;
        const pts = chainPts(k.c, jit, now).slice(k.j), p0 = pts[0], d = now - k.t, slot = PILE[i];
        const fall = smooth((now - (W.pecahan + i * 0.06)) / 0.7);
        const dx = lerp(18 * Math.min(d, 2.5), slot.x - p0.x, fall), dy = lerp(-10 * Math.min(d, 2.5), slot.y - p0.y, fall), rot = lerp(6 * Math.sin(d * 2 + i), slot.r, fall);
        return <g key={i} transform={`translate(${dx} ${dy}) rotate(${rot} ${p0.x} ${p0.y})`}><Chain pts={pts} old={ramp(now, k.t + 0.1, 0.5)} /></g>;
      })}
      {/* the water drops leave the batter and reach the backbone; the oxygen drifts in from the left to the middle of a chain */}
      {CUTS.map((k, i) => {
        const target = { x: 176 + k.j * SEG, y: CHAIN(k.c) }, leave = k.by === "air" ? W.air + i * 0.25 : W.udara + (i - 3) * 0.15, u = (now - leave) / (k.t - leave);
        if (u < -0.4 || u > 1) return null;
        if (k.by === "air") {
          const p = u < 0 ? { x: ADONAN.x - 90, y: ADONAN.y + 60 } : qb({ x: ADONAN.x - 90, y: ADONAN.y + 60 }, { x: 480, y: 300 }, target, smooth(u));
          return <Drop key={i} x={p.x} y={p.y} s={1.7 * (u < 0 ? 1 + u * 2.4 : 1)} />;
        }
        if (u < 0) return null;
        const p = qb({ x: -60, y: 400 + i * 30 }, { x: 260, y: 300 + i * 90 }, target, smooth(u));
        return <O2 key={i} x={p.x} y={p.y + 8 * Math.sin(now * 6 + i)} />;
      })}
      {CUTS.map((k, i) => <Snip key={i} x={176 + k.j * SEG + 6} y={CHAIN(k.c)} a={k.t} now={now} r={40} />)}
      </g>
      <Tag x={560} y={380} text="air" tx={ADONAN.x - 90} ty={ADONAN.y + 60} a={W.air} out={40.4} now={now} />
      <Tag x={260} y={380} text="udara" tx={120} ty={470} a={W.udara} out={41.6} now={now} />
      <Tag x={620} y={1230} text="pecahan" tx={420} ty={1370} a={W.pecahan} out={44.2} now={now} />
      {/* the four signs, one card each */}
      {TILES.map((tile, i) => {
        if (now < tile.t - 0.05) return null;
        const x = i % 2 ? 560 : 70, y = i < 2 ? 1500 : 2060, p = pop(now, tile.t - 0.05);
        return (
          <g key={tile.name} transform={`translate(${x + 225} ${y + 240}) scale(${0.6 + 0.4 * p}) translate(${-x - 225} ${-y - 240})`}>
            <rect x={x + 8} y={y + 12} width={450} height={480} rx={30} fill={G1} opacity={0.5} />
            <rect x={x} y={y} width={450} height={480} rx={30} fill={WHITE} />
            <rect x={x} y={y + 400} width={450} height={80} rx={30} fill={G4} />
            <text x={x + 34} y={y + 72} fontSize={54} fill={BLACK} style={bold(800)}>{tile.name}</text>
            {i === 0 && <TileKental x={x} y={y} now={now} />}
            {i === 1 && <TileBusa x={x} y={y} now={now} amb={amb} />}
            {i === 2 && <TileGelap x={x} y={y} now={now} />}
            {i === 3 && <TileAsap x={x} y={y} now={now} amb={amb} />}
          </g>
        );
      })}
    </g>
  );
};

const TileKental: React.FC<{ x: number; y: number; now: number }> = ({ x, y, now }) => {
  const len = 40 + 170 * smooth(ramp(now, W.kental + 0.1, 1.6)), sx = x + 225, sy = y + 170;
  return (
    <g>
      <Sutil x={sx + 60} y={sy - 70} ang={25} s={0.85} />
      <path d={`M ${sx - 22} ${sy + 60} Q ${sx - 8} ${sy + 60 + len * 0.6} ${sx - 4} ${sy + 60 + len} Q ${sx + 14} ${sy + 60 + len * 0.5} ${sx + 22} ${sy + 60} Z`} fill={COFFEE_LIGHT} />
      <circle cx={sx - 2} cy={sy + 60 + len} r={16} fill={COFFEE_LIGHT} />
      <ellipse cx={sx} cy={y + 440} rx={120} ry={18} fill={COFFEE_LIGHT} />
      <ellipse cx={sx - 20} cy={y + 436} rx={60} ry={7} fill={ISO.brass[0]} opacity={0.5} />
    </g>
  );
};
const TileBusa: React.FC<{ x: number; y: number; now: number; amb: number }> = ({ x, y, now, amb }) => (
  <Wajan cx={x + 225} rimY={y + 300} w={330} dark={0.6} amb={amb} seed={21} foam={smooth(ramp(now, W.berbusa + 0.1, 0.8))} />
);
const TileGelap: React.FC<{ x: number; y: number; now: number }> = ({ x, y, now }) => (
  <g>
    {[ISO.sun[0], COFFEE_LIGHT, COFFEE].map((c, i) => {
      const o = ramp(now, W.gelap + i * 0.25, 0.2), cx = x + 90 + i * 135, cy = y + 260;
      return <g key={i} opacity={o}>
        <path d={`M ${cx} ${cy - 80} Q ${cx + 52} ${cy - 10} ${cx + 48} ${cy + 26} Q ${cx + 40} ${cy + 66} ${cx} ${cy + 66} Q ${cx - 40} ${cy + 66} ${cx - 48} ${cy + 26} Q ${cx - 52} ${cy - 10} ${cx} ${cy - 80} Z`} fill={c} />
        <ellipse cx={cx - 16} cy={cy + 20} rx={10} ry={18} fill={WHITE} opacity={0.35} />
        {i < 2 && <path d={`M ${cx + 56} ${cy + 130} L ${cx + 80} ${cy + 130} L ${cx + 80} ${cy + 120} L ${cx + 96} ${cy + 136} L ${cx + 80} ${cy + 152} L ${cx + 80} ${cy + 142} L ${cx + 56} ${cy + 142} Z`} fill={G2} />}
      </g>;
    })}
  </g>
);
const TileAsap: React.FC<{ x: number; y: number; now: number; amb: number }> = ({ x, y, now, amb }) => {
  const tx = x + 90, top = y + 110, bot = y + 410, at2 = (c: number) => bot - (c - 100) * 2;    // 2 px a degree, 100 to 250 °C
  const mark = lerp(at2(230), at2(178), smooth(ramp(now, W.suhu, W.rendah - W.suhu + 0.1))), smoke = ramp(now, W.rendah, 0.4);
  return (
    <g>
      <rect x={tx - 18} y={top} width={36} height={bot - top} rx={18} fill={G4} />
      <rect x={tx - 18} y={at2(190)} width={36} height={at2(170) - at2(190)} fill={HOT1} />
      <rect x={tx - 8} y={at2(160)} width={16} height={bot - at2(160)} fill={HOT2} />
      <circle cx={tx} cy={bot + 10} r={30} fill={HOT2} />
      {[100, 150, 200, 250].map((c) => <rect key={c} x={tx + 20} y={at2(c) - 2} width={18} height={4} fill={G2} />)}
      <text x={tx + 44} y={at2(180) + 12} fontSize={30} fill={BLACK} style={mono}>170–190°C</text>
      <g transform={`translate(0 ${mark - at2(230)})`}>
        <rect x={tx - 36} y={at2(230) - 3} width={72} height={6} rx={3} fill={G1} />
        {[0, 1, 2].map((i) => <circle key={i} cx={tx - 52 - i * 8} cy={at2(230) - 6 - i * 12} r={8 + i * 3} fill={G3} />)}
      </g>
      <Wajan cx={x + 330} rimY={y + 350} w={170} dark={0.7} amb={amb} seed={33} />
      {smoke > 0 && [0, 1, 2, 3].map((i) => {
        const q = ((now * 0.8 + i / 4) % 1), r = 14 + q * 26;
        return <circle key={i} cx={x + 330 + Math.sin(q * 5 + i) * 16} cy={y + 330 - q * 140} r={r} fill={G3} opacity={smoke * (1 - q) * 0.9} />;
      })}
    </g>
  );
};
