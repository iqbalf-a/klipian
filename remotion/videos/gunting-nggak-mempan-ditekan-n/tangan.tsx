/* One pair of hands, drawn whole: the right hand from the palm side on the flat scissors, and a hand from above on the scissors on edge
   (the left hand is that one on the other side; the scissors never turn over). Coordinates are the scissors' own, pivot 0,0. */
import React from "react";
import { B1, B2, L0, N0, N1, N2, N3, NL, P2, S3, W, fill, line, many, solid, tr } from "./art.tsx";

/** `a` is how far the scissors are open: the thumb's side comes down and the fingers' side comes up as they close. */
const palm = (a: number) => { const d = (12 - a) * 7.2, n = (y: number, k: number) => (y + d * k).toFixed(1);
  return `M296 ${n(236, -0.8)} C270 ${n(300, -0.9)} 306 ${n(372, -0.9)} 384 ${n(384, -0.9)} C470 ${n(398, -0.9)} 590 ${n(392, -0.8)} 680 ${n(384, -0.6)} C760 ${n(378, -0.3)} 812 392 862 420 L1300 640 L1430 380 L972 168 C910 138 884 92 850 ${n(26, 0.1)} C812 ${n(-46, 0.3)} 752 ${n(-108, 0.55)} 676 ${n(-140, 0.75)} C610 ${n(-168, 0.9)} 530 ${n(-214, 1)} 470 ${n(-240, 1)} C424 ${n(-258, 1)} 384 ${n(-222, 1)} 398 ${n(-180, 1)} C410 ${n(-148, 1)} 462 ${n(-122, 0.9)} 506 ${n(-92, 0.8)} C548 ${n(-62, 0.5)} 566 ${n(-20, 0.2)} 552 30 C536 ${n(78, -0.3)} 470 ${n(92, -0.5)} 400 ${n(112, -0.7)} C340 ${n(130, -0.8)} 312 ${n(180, -0.8)} 296 ${n(236, -0.8)}Z`; };
/** sleeve, palm and the far part of the thumb: behind the scissors */
export const palmFar = (a: number) => <g>
  {solid("pf", palm(a), N0, N2, NL, -6, -12, 5)}
  {line("M566 92 C628 60 668 10 672 -58", N2, 6, 0.75)}{line("M560 176 C640 168 720 120 760 46", N2, 5, 0.6)}{line("M520 292 C620 296 700 268 760 214", N2, 5, 0.5)}
  {line("M868 404 C888 330 920 250 966 182", N2, 6, 0.8)}{line("M892 414 C910 344 940 268 984 200", N2, 4, 0.5)}
  {solid("cf", "M1010 486 L1122 196 L1460 352 L1348 660Z", W, L0, W)}{solid("cs", "M1066 512 L1176 222 L1560 400 L1440 700Z", P2, S3, L0, -6, -10, 4)}
</g>;
/** the four fingers that come through the lower ring and close over its bar (they turn with the finger half) */
export const fingersNear = (squeeze: number) => <g>{many(4, (i) => {
  const x = [352, 413, 474, 533][i], top = [92, 84, 84, 96][i], low = [242, 256, 254, 236][i] - squeeze * 6, w = [30, 31, 30, 26][i];
  return <g>
    {fill(`M${x - w} ${top + 24} C${x - w - 4} ${top + 50} ${x - w - 2} ${low - 50} ${x - w} ${low - 20} C${x - w} ${low + 20} ${x + w} ${low + 20} ${x + w} ${low - 20} C${x + w + 3} ${low - 60} ${x + w + 2} ${top + 50} ${x + w} ${top + 24} Q${x + w - 4} ${top} ${x} ${top} Q${x - w + 4} ${top} ${x - w} ${top + 24}Z`, N0)}
    {fill(`M${x + w - 2} ${top + 30} C${x + w - 12} ${low - 70} ${x + w - 12} ${low - 30} ${x - w + 12} ${low + 8} C${x + w * 0.4} ${low + 16} ${x + w} ${low + 8} ${x + w} ${low - 20} C${x + w + 3} ${low - 60} ${x + w + 2} ${top + 50} ${x + w - 2} ${top + 30}Z`, N1)}
    {line(`M${x - w} ${top + 30} C${x - w - 3} ${low - 50} ${x - w - 1} ${low - 30} ${x - w + 1} ${low - 14}`, N3, 4, 0.8)}
    {line(`M${x - w * 0.5} ${low - 74} q${w * 0.5} 9 ${w} 0`, N2, 4)}{line(`M${x - w * 0.4} ${low - 84} q${w * 0.4} 7 ${w * 0.8} 0`, N2, 3, 0.7)}
    {fill(`M${x - w * 0.55} ${low - 34} Q${x} ${low - 46} ${x + w * 0.5} ${low - 34} L${x + w * 0.5} ${low - 8} Q${x} ${low + 8} ${x - w * 0.55} ${low - 8}Z`, NL)}{line(`M${x - w * 0.5} ${low - 8} Q${x} ${low + 7} ${x + w * 0.45} ${low - 8}`, W, 4)}
  </g>;
})}</g>;
/** the tip of the thumb, through the upper ring and over its rim (it turns with the thumb half) */
export const thumbNear = () => <g>
  {fill("M474 -62 C420 -58 352 -78 318 -112 C292 -140 312 -186 352 -180 C402 -172 462 -152 496 -128Z", N0)}
  {fill("M474 -62 C420 -58 352 -78 318 -112 C306 -126 304 -142 308 -154 C322 -124 380 -94 484 -92Z", N1)}
  {line("M318 -110 C352 -78 420 -58 466 -61", N3, 4, 0.8)}{line("M352 -180 C402 -172 450 -156 484 -138", N2, 4, 0.7)}
  {line("M410 -160 q-16 32 -2 66", N2, 4)}{line("M423 -156 q-15 30 -3 62", N2, 3, 0.7)}
  {fill("M316 -144 C318 -166 334 -174 352 -170 L384 -160 C392 -148 388 -130 380 -122 L340 -128 C326 -130 318 -136 316 -144Z", NL)}{line("M317 -146 C320 -164 334 -172 350 -170", W, 4)}
</g>;

/** From above, scissors on edge. The hand lies on the upper side of the frame (the user's right); flip it for the left hand.
    `part`: "under" is what the handles cover (the fingers that go under them), "over" the back of the hand and the thumb. */
export function handAbove(part: "under" | "over", push: number) {
  const cloth = (id: string) => <>{solid(`${id}1`, "M930 -262 L1016 -256 L1010 -18 L924 -24Z", W, L0, W)}{solid(`${id}2`, "M996 -282 L1700 -250 V34 L986 2Z", P2, S3, L0, -4, -10, 4)}</>;
  if (part === "under") return <g>
    {many(3, (i) => { const x = [470, 372, 268][i], y = [84, 98, 92][i]; return <g key={i}>
      {solid(`fu${i}`, `M${x - 6} -190 C${x - 60} -130 ${x - 58} -20 ${x - 44} ${y - 30} C${x - 34} ${y + 14} ${x + 30} ${y + 14} ${x + 38} ${y - 26} C${x + 46} -40 ${x + 62} -110 ${x + 92} -170Z`, i === 2 ? N0 : N1, N2, NL, -5, -8, 4)}
      {line(`M${x - 26} ${y - 34} q26 14 50 0`, N2, 4)}{line(`M${x - 22} ${y - 46} q24 11 44 0`, N2, 3, 0.7)}
    </g>; })}
  </g>;
  return <g>
    {solid("hb", "M262 -150 C262 -214 322 -262 410 -270 C520 -282 640 -268 760 -250 L960 -246 L952 -34 L780 -40 C700 -40 640 -36 590 -58 C540 -84 500 -112 448 -112 C392 -112 356 -96 330 -84 C296 -80 262 -106 262 -150Z", N0, N2, NL, -5, -12, 5)}
    {many(3, (i) => line(`M${338 + i * 92} ${-254 - i * 4} q-34 36 -20 84`, N2, 5, 0.75))}{line("M560 -236 C640 -226 720 -222 800 -224", N1, 5, 0.9)}
    {line("M842 -236 C856 -180 856 -100 842 -46", N2, 5, 0.6)}{line("M862 -236 C876 -180 876 -100 862 -46", N2, 3, 0.5)}
    <g transform={tr(0, 6 * push)}>
      {solid("th", "M700 -150 C632 -168 560 -152 516 -108 C466 -58 404 -8 380 44 C362 88 384 128 424 130 C462 132 484 104 498 66 C520 18 566 -14 640 -32Z", N0, N2, NL, -5, -9, 5)}
      {line("M462 -38 q28 6 48 34", N2, 4)}{line("M470 -50 q28 6 48 32", N2, 3, 0.7)}{line("M566 -128 q34 20 44 60", N2, 4, 0.6)}
      {fill("M392 66 C398 46 410 36 424 38 C446 42 460 54 458 70 C452 100 436 118 418 116 C396 112 386 92 392 66Z", NL)}{line("M391 78 C392 102 404 114 420 115", W, 5)}
    </g>
    {cloth("cl")}
  </g>;
}
void [B1, B2, React];
