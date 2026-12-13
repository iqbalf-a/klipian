/* The three places of "Habis makan permen anak jadi hiperaktif?" (B75), each in its own 1080 px wide strip of the world, drawn new for this video (B42,
   B89): the birthday party in a living room, the test room with the cups and the two wildness meters, and the playroom of the mothers' experiment.
   Every place lives (B25, B75 b): the balloons sway, confetti falls, the candles flicker, the boys run; the tally grows, the pitchers pour, the cups
   shuffle, the needles swing; the boy stacks his blocks, the mother narrows her eyes and moves her chair. Flat, two tones per part, no outlines,
   tokens only; objects have no faces (B44). */
import React from "react";
import { BLACK, FONT_BOLD, G1, G2, G3, G4, ISO, THEMES, WHITE, YELLOW } from "../../src/design/index.ts";
import { MAIN, PESTA, S, UJI, W, cupSlots, meterAt } from "./plan.ts";
import { TAU, Tag, hash, lerp, ramp, smooth, win, type PlaceProps } from "./bits.tsx";
import { Anak, AnakDiMeja, BOCAH, BocahSila, Ibu, Peneliti, Permen, Tangan } from "./cast.tsx";

const font = { fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: 800 } as const;
const TOP = -700, TALL = 4600;
const th = THEMES.mint;
const CANDY = [ISO.organ[1], ISO.water[1], ISO.leaf[1], ISO.brass[1], ISO.brain[2]];

/** A balloon on its string, swaying round its anchor. */
const Balon: React.FC<{ x: number; y: number; c: [string, string]; amb: number; i: number; tali: number }> = ({ x, y, c, amb, i, tali }) => {
  const sw = Math.sin(amb * TAU * 5 + i * 1.7) * 14, bx = x + sw, by = y + Math.cos(amb * TAU * 4 + i) * 8;
  return (
    <g>
      <path d={`M ${bx} ${by + 92} Q ${x + sw * 0.3 - 20} ${by + 92 + tali / 2} ${x} ${by + 92 + tali}`} fill="none" stroke={G3} strokeWidth={3} />
      <ellipse cx={bx} cy={by} rx={70} ry={86} fill={c[0]} />
      <ellipse cx={bx + 18} cy={by + 12} rx={46} ry={66} fill={c[1]} opacity={0.4} />
      <ellipse cx={bx - 26} cy={by - 34} rx={13} ry={22} fill={WHITE} opacity={0.55} />
      <path d={`M ${bx - 10} ${by + 92} L ${bx} ${by + 82} L ${bx + 10} ${by + 92} Z`} fill={c[0]} />
    </g>
  );
};

/** Falling confetti over a place: rectangles that spin as they fall on the loop phase; `burst` adds a shower from (bx, by). */
const Konfeti: React.FC<{ amb: number; n: number; now: number; burstAt?: number; bx?: number; by?: number }> = ({ amb, n, now, burstAt, bx = 540, by = 800 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const q = (amb * 3 + hash(i + 31)) % 1, x = hash(i + 7) * 1080 + Math.sin(q * TAU * 2 + i) * 30, y = -40 + q * 1600;
      return <rect key={i} x={x} y={y} width={16} height={9} fill={CANDY[i % 5]} transform={`rotate(${q * 720 + i * 40} ${x + 8} ${y + 4})`} />;
    })}
    {burstAt !== undefined && now > burstAt && now < burstAt + 1.6 && Array.from({ length: 34 }, (_, i) => {
      const u = (now - burstAt) / 1.6, a = -Math.PI * (0.1 + 0.8 * hash(i + 3)), v = 500 + hash(i) * 400;
      const x = bx + Math.cos(a) * v * u, y = by + Math.sin(a) * v * u + 900 * u * u;
      return <rect key={`b${i}`} x={x} y={y} width={18} height={10} fill={CANDY[i % 5]} opacity={1 - u * 0.6} transform={`rotate(${u * 900 + i * 30} ${x + 9} ${y + 5})`} />;
    })}
  </g>
);

/** The birthday party: the mint wall with a bunting across it, balloons left and right, the party table with its scalloped cloth, a two-tier cake with
 *  flickering candles, a bowl of wrapped candies and paper cups; three boys run round the room (in a loop on the floor), confetti falls. On "senang"
 *  and "heboh" the boy in the hat blows his party horn; on "pestanya" a popper bursts. */
export const PestaPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const { floor, meja, run, H } = PESTA;
  const kids = BOCAH.map((b, i) => {
    const x = (((amb * 8 * 1600 + i * 533) % 1600) + 1600) % 1600 - 260;     // 8 laps over the video, so the loop seam holds
    return { b, i, x, y: run.y + (i % 2) * 50 - 25, flip: false, step: amb * TAU * 70 + i * 2 };
  }).sort((a, b) => a.y - b.y);
  const horn = Math.max(win(now, W.senang - 0.05, W.senang + 0.6, 0.12), win(now, W.heboh - 0.05, W.heboh + 0.6, 0.12));
  const happy = now > S.pesta;
  return (
    <g>
      <rect x={-20} y={TOP} width={1120} height={TALL} fill={th.wall} />
      {Array.from({ length: 14 }, (_, i) => <rect key={i} x={i * 84 - 20} y={TOP} width={36} height={floor - TOP} fill={th.ring} opacity={0.45} />)}
      <rect x={-20} y={floor} width={1120} height={2600} fill={ISO.soil[0]} />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-20} y={floor + 40 + i * 90} width={1120} height={8} fill={ISO.soil[1]} opacity={0.6} />)}
      <rect x={-20} y={floor - 14} width={1120} height={20} fill={th.floorEdge} />
      {/* the bunting */}
      {[0, 1].map((r) => {
        const y0 = 520 + r * 70, sag = 70;
        return <g key={r}><path d={`M -20 ${y0} Q 540 ${y0 + sag * 2} 1100 ${y0}`} fill="none" stroke={G3} strokeWidth={4} />{Array.from({ length: 14 }, (_, i) => { const x = 20 + i * 76 + r * 38, t = (x + 20) / 1120, y = y0 + 4 * sag * t * (1 - t) * 1 + Math.sin(amb * TAU * 6 + i) * 3; return <path key={i} d={`M ${x - 26} ${y} L ${x + 26} ${y} L ${x} ${y + 58} Z`} fill={CANDY[(i + r * 2) % 5]} />; })}</g>;
      })}
      <Balon x={120} y={820} c={[ISO.organ[1], ISO.organ[2]]} amb={amb} i={0} tali={560} />
      <Balon x={235} y={760} c={[ISO.water[1], ISO.water[2]]} amb={amb} i={1} tali={600} />
      <Balon x={175} y={950} c={[ISO.leaf[1], ISO.leaf[2]]} amb={amb} i={2} tali={420} />
      <Balon x={980} y={800} c={[ISO.brain[2], ISO.organ[2]]} amb={amb} i={3} tali={620} />
      {/* the party table */}
      <rect x={meja.x - meja.w / 2 + 20} y={meja.y} width={22} height={floor - meja.y} fill={ISO.soil[2]} />
      <rect x={meja.x + meja.w / 2 - 42} y={meja.y} width={22} height={floor - meja.y} fill={ISO.soil[2]} />
      <rect x={meja.x - meja.w / 2} y={meja.y} width={meja.w} height={22} rx={8} fill={WHITE} />
      <path d={`M ${meja.x - meja.w / 2} ${meja.y + 20} ${Array.from({ length: 8 }, (_, i) => `q ${meja.w / 16} 46 ${meja.w / 8} 0`).join(" ")} L ${meja.x + meja.w / 2} ${meja.y + 20} Z`} fill={ISO.brain[0]} />
      {/* the cake: two tiers, icing drips, candles */}
      <g transform={`translate(${meja.x + 40} ${meja.y})`}>
        <rect x={-120} y={-110} width={240} height={110} rx={16} fill={ISO.brain[0]} />
        <path d={`M -120 -95 ${Array.from({ length: 6 }, () => "q 20 30 40 0").join(" ")} L 120 -110 L -120 -110 Z`} fill={WHITE} />
        <rect x={-80} y={-190} width={160} height={84} rx={14} fill={ISO.brain[1]} />
        <path d={`M -80 -176 ${Array.from({ length: 4 }, () => "q 20 26 40 0").join(" ")} L 80 -190 L -80 -190 Z`} fill={WHITE} />
        {[-45, 0, 45].map((cx, i) => {
          const fl = 1 + 0.18 * Math.sin(amb * TAU * 40 + i * 2);
          return <g key={i}><rect x={cx - 7} y={-250} width={14} height={60} rx={4} fill={CANDY[i + 1]} /><ellipse cx={cx} cy={-266} rx={9} ry={17 * fl} fill={ISO.sun[1]} /><ellipse cx={cx} cy={-262} rx={4} ry={8 * fl} fill={WHITE} /></g>;
        })}
      </g>
      {/* the candy bowl and the paper cups */}
      <g transform={`translate(${meja.x - 150} ${meja.y})`}>
        {[0, 1, 2, 3, 4, 5].map((i) => <Permen key={i} x={-50 + (i % 3) * 50} y={-56 - Math.floor(i / 3) * 26} s={0.9} c={CANDY[i % 5]} a={(i - 2) * 20} />)}
        <path d="M -95 -50 L 95 -50 Q 80 0 0 0 Q -80 0 -95 -50 Z" fill={ISO.water[0]} />
        <path d="M -95 -50 L 95 -50 L 92 -42 L -92 -42 Z" fill={WHITE} opacity={0.5} />
      </g>
      <g transform={`translate(${meja.x + 175} ${meja.y})`}><path d="M -26 -78 L 26 -78 L 20 0 L -20 0 Z" fill={CANDY[0]} /><path d="M -26 -78 L 26 -78 L 25 -66 L -25 -66 Z" fill={WHITE} opacity={0.7} /></g>
      {/* the boys running round the room */}
      {kids.map((k) => (
        <g key={k.i}>
          <Anak x={k.x} y={k.y} H={H} b={k.b} amb={amb} seed={k.i * 0.37} lari={k.step} flip={k.flip} f={{ mata: happy ? "cerah" : "buka", mulut: k.i === 1 ? "tawa" : "nyengir" }} />
          {k.i === 0 && horn > 0 && (() => {
            const u = H / 1.76, hx = k.x + (k.flip ? -1 : 1) * 0.3 * u, hy = k.y - 0.62 * u - 0.95 * u - 0.78 * u + 0.28 * H;
            return <g transform={`translate(${hx} ${hy}) scale(${k.flip ? -1 : 1} 1)`}><path d={`M 0 -8 L ${30 + 110 * horn} -14 L ${30 + 110 * horn} 14 L 0 8 Z`} fill={ISO.water[1]} />{[0.3, 0.6].map((q) => <rect key={q} x={(30 + 110 * horn) * q} y={-12} width={10} height={24} fill={WHITE} />)}</g>;
          })()}
        </g>
      ))}
      <Konfeti amb={amb} n={26} now={now} burstAt={W.pestanya - 0.05} bx={760} by={900} />
    </g>
  );
};

/** One wildness meter on the test-room wall: a half dial from calm (green) to wild (red), ticks, the needle at `v` (0..1), and under it the icon of
 *  its drink (a sugar cube, or a sweetener sachet). */
const Meteran: React.FC<{ x: number; y: number; v: number; gula: boolean; nyala: number }> = ({ x, y, v, gula, nyala }) => {
  const r = 92, a = Math.PI * (1 - v);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-r - 24} y={-r - 24} width={2 * r + 48} height={r + 130} rx={22} fill={G1} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-r * Math.cos((i * Math.PI) / 3)} ${-r * Math.sin((i * Math.PI) / 3)} A ${r} ${r} 0 0 1 ${-r * Math.cos(((i + 1) * Math.PI) / 3)} ${-r * Math.sin(((i + 1) * Math.PI) / 3)}`} fill="none" stroke={[ISO.leaf[1], ISO.sun[1], ISO.organ[1]][i]} strokeWidth={22} opacity={0.35 + 0.65 * nyala} />)}
      {Array.from({ length: 9 }, (_, i) => { const b = Math.PI * (1 - i / 8); return <line key={i} x1={Math.cos(b) * (r - 30)} y1={-Math.sin(b) * (r - 30)} x2={Math.cos(b) * (r - 18)} y2={-Math.sin(b) * (r - 18)} stroke={G4} strokeWidth={4} />; })}
      <line x1={0} y1={0} x2={Math.cos(a) * (r - 14)} y2={-Math.sin(a) * (r - 14)} stroke={WHITE} strokeWidth={9} strokeLinecap="round" />
      <circle r={14} fill={WHITE} />
      <g transform="translate(0 66)">
        {gula ? <g><rect x={-26} y={-26} width={52} height={52} rx={6} fill={WHITE} /><path d="M -26 -26 L -12 -38 L 38 -38 L 26 -26 Z" fill={G4} /><path d="M 26 -26 L 38 -38 L 38 14 L 26 26 Z" fill={G3} /></g>
          : <g><rect x={-34} y={-24} width={68} height={48} rx={6} fill={ISO.water[1]} /><path d="M -34 -14 L 34 -14" stroke={WHITE} strokeWidth={4} strokeDasharray="6 5" /><circle cx={0} cy={6} r={9} fill={WHITE} /></g>}
      </g>
    </g>
  );
};

/** A plain cup on the counter (bottom centre at x, y): clear plastic with the drink in it; `isi` the fill; `tanya` shows its "?" sticker. */
const Gelas: React.FC<{ x: number; y: number; isi: number; tanya: number; lift?: number }> = ({ x, y, isi, tanya, lift = 0 }) => (
  <g transform={`translate(${x} ${y - lift * 70})`}>
    <path d="M -34 -110 L 34 -110 L 27 0 L -27 0 Z" fill={G4} opacity={0.7} />
    {isi > 0 && <path d={`M ${-27 - 7 * isi * 0.8} ${-88 * isi} L ${27 + 7 * isi * 0.8} ${-88 * isi} L 27 0 L -27 0 Z`} fill={ISO.water[0]} />}
    <path d="M -34 -110 L -20 -110 L -16 0 L -27 0 Z" fill={WHITE} opacity={0.6} />
    {tanya > 0 && <g opacity={tanya}><circle cx={0} cy={-50} r={26} fill={YELLOW} /><text x={0} y={-36} fontSize={40} textAnchor="middle" fill={BLACK} style={font}>?</text></g>}
  </g>
);

/** A pitcher on the counter: a round body, a spout to the right (or left when `kiri`), a handle; it lifts and tips to pour on `pour` (0..1). */
const Kendi: React.FC<{ x: number; y: number; c: [string, string]; pour: number; kiri?: boolean; to: number }> = ({ x, y, c, pour, kiri, to }) => {
  const s = kiri ? -1 : 1, p = Math.sin(Math.min(1, Math.max(0, pour)) * Math.PI), tip = 55 * p;
  const sx = x + s * 70, sy = y - 150 + 20 * p;                                   // the spout when tipped
  return (
    <g>
      {pour > 0.3 && pour < 0.8 && <path d={`M ${sx} ${sy} Q ${(sx + to) / 2} ${sy - 60} ${to} ${y - 80}`} fill="none" stroke={ISO.water[0]} strokeWidth={12} strokeLinecap="round" />}
      <g transform={`translate(${x} ${y}) scale(0.8) rotate(${s * tip} ${s * 60} -20)`}>
        <path d={`M ${-s * 62} -50 Q ${-s * 95} -50 ${-s * 92} -90 Q ${-s * 88} -130 ${-s * 56} -128`} fill="none" stroke={c[1]} strokeWidth={14} />
        <path d="M -60 -160 L 60 -160 Q 72 -80 60 0 L -60 0 Q -72 -80 -60 -160 Z" fill={c[0]} />
        <path d={`M ${s * 60} -160 L ${s * 98} -176 L ${s * 64} -138 Z`} fill={c[0]} />
        <path d="M 20 -160 L 60 -160 Q 72 -80 60 0 L 20 0 Z" fill={c[1]} opacity={0.4} />
        <rect x={-60} y={-160} width={120} height={18} fill={WHITE} opacity={0.35} />
      </g>
    </g>
  );
};

/** The test room: white tiles, the tally board ("puluhan kali": the marks grow to 23, B45), the two wildness meters, the counter; the pitchers pour
 *  the sweet drink and the sugar-free one into four identical cups, the cups get their "?" stickers and shuffle; two boys sit behind the counter and
 *  drink; the researcher stands at the left with his clipboard. */
export const UjiPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const { floor, board, meters, counter, kendi, cups, kids, H, peneliti } = UJI;
  const tally = Math.floor(Math.min(23, Math.max(0, (now - W.menguji) / (W.anak2 - 0.2 - W.menguji)) * 23));
  const slots = cupSlots(now), tanya = ramp(now, W.tanpa - 0.15, 0.2);
  const fillG = smooth((now - (W.gula + 0.1)) / 0.4), fillP = smooth((now - (W.pemanis + 0.1)) / 0.4);
  const isi = [fillG, fillP, fillG, fillP];
  const sip = now > W.mana + 0.5 ? smooth((now - (W.mana + 0.5)) / 0.4) : 0;          // the two front cups go to the boys after the shuffle
  const slotX = (s: number) => lerp(cups[0], cups[3], s / 3);
  const nyala = ramp(now, S.hasil, 0.25);
  const kidHands = (kx: number, cupX: number): [{ x: number; y: number }, { x: number; y: number }] => [{ x: lerp(kx - 60, cupX - 34, sip), y: counter.y - 10 - sip * 40 }, { x: lerp(kx + 60, cupX + 34, sip), y: counter.y - 10 - sip * 40 }];
  const kidCups = [slotX(0) + (kids[0].x - slotX(0)) * sip, slotX(3) + (kids[1].x - slotX(3)) * sip];
  return (
    <g>
      <rect x={-20} y={TOP} width={1120} height={TALL} fill={ISO.cloudWhite[0]} />
      {Array.from({ length: 12 }, (_, i) => <line key={`v${i}`} x1={i * 96} y1={TOP} x2={i * 96} y2={floor} stroke={G4} strokeWidth={4} />)}
      {Array.from({ length: 24 }, (_, i) => <line key={`h${i}`} x1={0} y1={TOP + i * 96} x2={1080} y2={TOP + i * 96} stroke={G4} strokeWidth={4} />)}
      <rect x={-20} y={floor} width={1120} height={2600} fill={ISO.floor[1]} />
      <rect x={-20} y={floor - 12} width={1120} height={16} fill={ISO.floor[2]} />
      {/* the tally board */}
      <rect x={board.x - 14} y={board.y - 14} width={board.w + 28} height={board.h + 28} rx={14} fill={G3} />
      <rect x={board.x} y={board.y} width={board.w} height={board.h} rx={8} fill={WHITE} />
      {Array.from({ length: tally }, (_, i) => {
        const g = Math.floor(i / 5), j = i % 5, gx = board.x + 34 + (g % 3) * 122, gy = board.y + 40 + Math.floor(g / 3) * 130;
        return j < 4 ? <line key={i} x1={gx + j * 22} y1={gy} x2={gx + j * 22} y2={gy + 90} stroke={G1} strokeWidth={9} strokeLinecap="round" />
          : <line key={i} x1={gx - 10} y1={gy + 76} x2={gx + 78} y2={gy + 14} stroke={ISO.organ[1]} strokeWidth={9} strokeLinecap="round" />;
      })}
      {/* the two wildness meters and the equal sign between them on "saja" */}
      <Meteran x={meters[0].x} y={meters[0].y} v={meterAt(now, 0)} gula nyala={nyala} />
      <Meteran x={meters[1].x} y={meters[1].y} v={meterAt(now, 1)} gula={false} nyala={nyala} />
      {now > W.saja - 0.05 && <g transform={`translate(${(meters[0].x + meters[1].x) / 2} ${meters[0].y - 20}) scale(${Math.min(1, (now - W.saja + 0.05) / 0.2)})`}><rect x={-26} y={-22} width={52} height={14} rx={7} fill={G1} /><rect x={-26} y={8} width={52} height={14} rx={7} fill={G1} /></g>}
      {/* the researcher */}
      <Peneliti x={peneliti.x} y={peneliti.y} H={270} amb={amb} f={{ mata: "buka", lirik: 1, mulut: now > S.hasil ? "senyum" : "datar" }} tick={now > W.kali ? 1 : 0} />
      {/* the boys behind the counter */}
      {kids.map((kd, i) => <AnakDiMeja key={i} x={kd.x} y={kd.y} H={H} b={BOCAH[i]} amb={amb} seed={0.2 + i * 0.41} f={{ mata: sip > 0.5 ? "pejam" : "buka", mulut: sip > 0.5 ? "o" : "senyum", lirik: i ? -0.6 : 0.6 }} hands={kidHands(kd.x, kidCups[i])} />)}
      {/* the counter */}
      <rect x={counter.x} y={counter.y} width={counter.w} height={floor - counter.y} fill={G3} />
      <rect x={counter.x} y={counter.y} width={counter.w} height={26} rx={8} fill={G4} />
      <rect x={counter.x + counter.w * 0.55} y={counter.y + 26} width={counter.w * 0.45} height={floor - counter.y - 26} fill={G2} opacity={0.25} />
      {/* the pitchers and the cups */}
      <Kendi x={kendi[0].x} y={kendi[0].y} c={[ISO.brain[2], ISO.organ[2]]} pour={(now - W.gula) / 0.7} to={slotX(0)} />
      <Kendi x={kendi[1].x} y={kendi[1].y} c={[ISO.water[1], ISO.water[2]]} pour={(now - W.pemanis) / 0.7} kiri to={slotX(3)} />
      {slots.map((s, i) => {
        const front = i === 0 || i === 3;
        const x = sip > 0 && (Math.round(s.slot) === 0 || Math.round(s.slot) === 3) ? kidCups[Math.round(s.slot) === 0 ? 0 : 1] : slotX(s.slot);
        return <Gelas key={i} x={x} y={counter.y + 4 - (front && sip > 0 && (Math.round(s.slot) === 0 || Math.round(s.slot) === 3) ? sip * 40 : 0)} isi={isi[i]} tanya={tanya} lift={Math.max(0, s.lift)} />;
      })}
      {kids.map((kd, i) => kidHands(kd.x, kidCups[i]).map((h, j) => <Tangan key={`${i}${j}`} at={h} u={H / 1.76} />))}
      <Tag x={200} y={1330} text="gula" tx={kendi[0].x} ty={kendi[0].y - 70} a={W.gula} out={9.9} now={now} />
      <Tag x={700} y={1330} text="pemanis" tx={kendi[1].x} ty={kendi[1].y - 70} a={W.pemanis} out={9.9} now={now} />
    </g>
  );
};

/** The playroom: the mint wall with a child's crayon drawing, a toy box, the puzzle play mat; the boy sits cross-legged stacking blocks, a toy car and
 *  his cup beside him; the mother on her chair with the clipboard; the researcher's hand comes in from the edge with a card of a sugar cube ("sugar");
 *  the cup's sticker peels to show the sweetener sachet; she ticks "hiperaktif", narrows her eyes and moves her chair closer. */
export const MainPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const { floor, boy, cup, ibu, ibuDekat, H } = MAIN;
  const kartu = win(now, W.diberi - 0.3, W.padahal - 0.1, 0.35);
  const peel = smooth((now - W.padahal) / 0.5);
  const tulis = win(now, W.hiperaktif - 0.35, W.hiperaktif + 0.6, 0.25), tick = ramp(now, W.hiperaktif, 0.25);
  const dekat = smooth((now - W.terus) / 0.6), ix = lerp(ibu.x, ibuDekat, dekat);
  const stack = 2 + (now > 19.0 ? 1 : 0) + (now > 25.0 ? 1 : 0) + (now > 27.6 ? 1 : 0);
  const percaya = now > W.diberi + 0.1 && now < W.tapi;
  const fI = now < W.diberi + 0.1 ? { mata: "buka" as const, mulut: "senyum" as const, lirik: -1 } : percaya ? { mata: "cerah" as const, mulut: "o" as const, alis: 1, lirik: 0.5 } : { mata: "curiga" as const, mulut: "datar" as const, alis: -0.8, lirik: -1, liriky: 0.6 };
  const blocks = [ISO.organ[1], ISO.water[1], ISO.leaf[1], ISO.brass[1], ISO.brain[2]];
  const u = H / 1.76;
  const bh = 56, bx = boy.x + 185, by = boy.y + 10;
  const hands: [{ x: number; y: number }, { x: number; y: number }] = [{ x: boy.x - 0.55 * u, y: boy.y - 0.32 * u }, { x: bx - 20, y: by - stack * bh + 8 }];
  return (
    <g>
      <rect x={-20} y={TOP} width={1120} height={TALL} fill={th.wall} />
      <rect x={-20} y={1050} width={1120} height={floor - 1050} fill={th.floor} />
      <rect x={-20} y={1040} width={1120} height={16} fill={th.floorEdge} />
      <rect x={-20} y={floor} width={1120} height={2600} fill={ISO.soil[0]} />
      {/* the child's crayon drawing, taped to the wall */}
      <g transform="translate(90 560) rotate(-4)">
        <rect width={300} height={220} fill={WHITE} />
        <circle cx={60} cy={60} r={30} fill={ISO.sun[1]} />
        <path d="M 140 170 L 140 110 L 190 70 L 240 110 L 240 170 Z" fill={ISO.organ[0]} />
        <path d="M 20 190 Q 150 160 280 190" fill="none" stroke={ISO.leaf[1]} strokeWidth={10} />
        {[[-6, -6], [282, -6]].map(([x, y], i) => <rect key={i} x={x} y={y} width={30} height={16} fill={G4} opacity={0.8} transform={`rotate(${i ? 20 : -20} ${x + 15} ${y + 8})`} />)}
      </g>
      {/* the toy box */}
      <g transform="translate(40 1260)"><rect width={170} height={200} rx={12} fill={ISO.water[1]} /><rect y={-24} width={180} height={34} rx={10} fill={ISO.water[2]} /><circle cx={-6} cy={-60} r={34} fill={ISO.organ[1]} /><rect x={110} y={-90} width={30} height={70} rx={8} fill={ISO.leaf[1]} /></g>
      {/* the puzzle play mat */}
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={90 + (i % 6) * 150} y={1500 + Math.floor(i / 6) * 120} width={150} height={120} fill={blocks[(i + Math.floor(i / 6)) % 5]} opacity={0.5} />)}
      {/* the mother */}
      <Ibu x={ix} y={ibu.y} H={290} amb={amb} f={fI} tulis={tulis} tick={tick} condong={dekat * 0.4} />
      {/* the researcher's hand from the right edge shows her a card: a sugar cube ("diberi tahu anaknya baru minum gula") */}
      {kartu > 0 && <g transform={`translate(${lerp(1260, 965, kartu)} 1010) rotate(${-8 + 4 * Math.sin(amb * TAU * 9)})`}>
        <line x1={60} y1={40} x2={260} y2={120} stroke={WHITE} strokeWidth={56} strokeLinecap="round" />
        <line x1={70} y1={56} x2={260} y2={136} stroke={G4} strokeWidth={16} strokeLinecap="round" opacity={0.7} />
        <rect x={-90} y={-75} width={180} height={140} rx={14} fill={WHITE} />
        <rect x={-90} y={-75} width={180} height={140} rx={14} fill="none" stroke={G3} strokeWidth={6} />
        <rect x={-36} y={-30} width={60} height={60} rx={6} fill={G4} /><path d="M -36 -30 L -20 -44 L 40 -44 L 24 -30 Z" fill={WHITE} /><path d="M 24 -30 L 40 -44 L 40 16 L 24 30 Z" fill={G3} />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${54 + i * 4} ${-46 + i * 30} l 7 -11 l 7 11 l -7 11 Z`} fill={YELLOW} />)}
        <Tangan at={{ x: 70, y: 40 }} u={110} />
      </g>}
      {/* the boy, his blocks and his toy car, his cup */}
      <g transform={`translate(${boy.x - 210} ${boy.y - 10})`}><rect x={-60} y={-46} width={120} height={40} rx={14} fill={ISO.organ[1]} /><rect x={-34} y={-74} width={60} height={34} rx={10} fill={ISO.organ[0]} />{[-36, 36].map((x) => <circle key={x} cx={x} cy={-6} r={16} fill={G1} />)}</g>
      <BocahSila x={boy.x} y={boy.y} H={H} amb={amb} f={{ mata: "buka", mulut: "senyum", lirik: 1, liriky: 0.6 }} hands={hands} />
      {Array.from({ length: stack }, (_, i) => <rect key={i} x={bx - 34} y={by - (i + 1) * bh} width={68} height={bh - 4} rx={8} fill={blocks[i % 5]} />)}
      {hands.map((h, i) => <Tangan key={i} at={h} u={u} />)}
      <g transform={`translate(${cup.x} ${cup.y})`}>
        <path d="M -30 -96 L 30 -96 L 24 0 L -24 0 Z" fill={G4} opacity={0.75} />
        <path d="M -28 -70 L 28 -70 L 24 0 L -24 0 Z" fill={ISO.water[0]} />
        {peel < 1 && <g transform={`translate(0 -48) rotate(${-peel * 70} -24 -22) translate(${-peel * 10} 0)`} opacity={1 - peel * 0.6}><circle r={24} fill={YELLOW} /><text x={0} y={13} fontSize={36} textAnchor="middle" fill={BLACK} style={font}>?</text></g>}
        {peel > 0 && <g opacity={peel} transform="translate(0 -46)"><rect x={-22} y={-15} width={44} height={30} rx={5} fill={ISO.water[1]} /><path d="M -22 -6 L 22 -6" stroke={WHITE} strokeWidth={3} strokeDasharray="4 4" /><circle cx={0} cy={5} r={6} fill={WHITE} /></g>}
      </g>
      {/* her look at the boy: a dashed line from her eyes on "terus mengawasinya" */}
      {now > W.terus && <path d={`M ${ix - 60} ${ibu.y - 470} Q ${(ix + boy.x) / 2} ${ibu.y - 560} ${boy.x + 40} ${boy.y - 360}`} fill="none" stroke={G2} strokeWidth={6} strokeDasharray="18 14" strokeDashoffset={-now * 60} opacity={ramp(now, W.terus, 0.3) * 0.8} />}
      <Tag x={120} y={1010} text="usia 5–7 tahun" tx={boy.x} ty={boy.y - 330} a={W.percobaan} out={W.ibu - 0.1} now={now} />
      <Tag x={370} y={1230} text="cuma pemanis" tx={cup.x} ty={cup.y - 50} a={W.pemanis2 - 0.05} out={23.55} now={now} />
      <Tag x={330} y={1010} text="hiperaktif" tx={ix - 30} ty={ibu.y - 150} a={W.hiperaktif} out={26.6} now={now} />
    </g>
  );
};
