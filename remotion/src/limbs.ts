/* B129 (ian 2026-12-07): a drawn person's arm or leg is two bones that bend the way a body bends. `limb` solves the joint (elbow or knee) for a root
   (shoulder or hip), a target (hand or foot) and the two bone lengths, on the side `toward` names, and keeps the reach between REACH_MIN and REACH_MAX of
   the limb's length: never folded into a V, never stretched past its bones. Plain .ts (B26): videos' plan.ts and tests may import it.
   The side is a point the joint points to: for a front view an elbow points out and down (`out(shoulder, side)`), never toward the body's middle; for a
   side view facing d an elbow points back and down (`back(shoulder, d)`) and a knee forward (`fwd(hip, d)`). */

export type P = { x: number; y: number };
/** The share of the limb's full length (upper + lower bone) the target may sit from the root. 0.4 keeps the inner angle above about 47 degrees. */
export const REACH_MIN = 0.4;
export const REACH_MAX = 0.98;

/** The joint and the end of a two-bone limb. `end` is the target pulled into reach; `angle` is the inner angle at the joint in degrees (180 = straight). */
export function limb(root: P, target: P, l1: number, l2: number, toward: P): { joint: P; end: P; angle: number } {
  const L = l1 + l2;
  let dx = target.x - root.x, dy = target.y - root.y;
  let d = Math.hypot(dx, dy);
  if (d < 1e-6) { dx = toward.x - root.x; dy = toward.y - root.y; d = Math.hypot(dx, dy) || 1; }
  const k = Math.min(L * REACH_MAX, Math.max(L * REACH_MIN, Math.abs(l1 - l2) + 1, d)) / d;
  dx *= k; dy *= k; d *= k;
  const end = { x: root.x + dx, y: root.y + dy };
  const th = Math.atan2(dy, dx);
  const a = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const cand = [th + a, th - a].map((q) => ({ x: root.x + l1 * Math.cos(q), y: root.y + l1 * Math.sin(q) }));
  // the joint is the solution on the side of the root-end line where `toward` lies
  const side = (p: P) => Math.sign(dx * (p.y - root.y) - dy * (p.x - root.x));
  const want = side(toward) || 1;
  const joint = side(cand[0]) === want ? cand[0] : cand[1];
  const cosIn = (l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2);
  return { joint, end, angle: (Math.acos(Math.max(-1, Math.min(1, cosIn))) * 180) / Math.PI };
}

/** Front view: the point an elbow aims at, out to the person's `side` (-1 the viewer's left, 1 the right) and down from the shoulder. */
export const out = (shoulder: P, side: -1 | 1, len = 1000): P => ({ x: shoulder.x + side * len, y: shoulder.y + len * 0.6 });
/** Side view facing d (1 right, -1 left): an elbow aims down and a little back, so a hand reaching forward or up keeps its elbow under the reach. */
export const back = (shoulder: P, d: 1 | -1, len = 1000): P => ({ x: shoulder.x - d * len * 0.3, y: shoulder.y + len });
/** Front view: the share of the upper arm that shows when the hand is raised toward the face. The upper arm then points at the camera and draws shorter
 *  (foreshortened); drawn at full length it can only go over the head or across the chest. 1 for a hand 0.4 H below the shoulder or lower, 0.45 for a
 *  hand 0.4 H above it. */
export const upperArmShown = (shoulderY: number, targetY: number, H: number) => 1 - 0.55 * Math.min(1, Math.max(0, (shoulderY + 0.4 * H - targetY) / (0.8 * H)));
/** Side view facing d: a knee aims forward (and a little up). */
export const fwd = (hip: P, d: 1 | -1, len = 1000): P => ({ x: hip.x + d * len, y: hip.y - len * 0.2 });

/** Used by nek-romlah-selalu-menepuk-tang only: new 2d people follow B131 (the build of minum-air-es-habis-makan-bikin).
 *  Cartoon proportions (ian 2026-12-08: "komposisi kartun, jangan proporsi orang real"): a big head on a short body and short limbs, in head heights.
 *  The joints follow the same rules (two bones, elbows out or back, knees forward, the reach clamped). */
export const CARTOON = {
  adult: { upperArm: 0.72, foreArm: 0.66, hand: 0.42, thigh: 0.8, shin: 0.75, torso: 1.3, shoulders: 1.35, hips: 1.15 },
  child: { upperArm: 0.56, foreArm: 0.52, hand: 0.38, thigh: 0.6, shin: 0.56, torso: 1.0, shoulders: 1.15, hips: 0.95 },
  small: { upperArm: 0.46, foreArm: 0.42, hand: 0.34, thigh: 0.46, shin: 0.44, torso: 0.82, shoulders: 1.0, hips: 0.85 },
} as const;
/** Limb lengths in head heights (H): an adult and a child of about nine, for drawing a person in proportion (B129 a). */
export const BODY = {
  adult: { upperArm: 1.4, foreArm: 1.2, hand: 0.75, thigh: 1.9, shin: 1.8, torso: 2.6, shoulders: 1.9, hips: 1.4 },
  child: { upperArm: 1.1, foreArm: 0.95, hand: 0.6, thigh: 1.4, shin: 1.35, torso: 2.0, shoulders: 1.6, hips: 1.25 },
  small: { upperArm: 0.85, foreArm: 0.75, hand: 0.5, thigh: 1.05, shin: 1.0, torso: 1.6, shoulders: 1.4, hips: 1.15 },
} as const;
