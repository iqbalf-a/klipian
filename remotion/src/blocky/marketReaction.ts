import { seg } from "./kit.ts";
import { jumpPose } from "./momentum.ts";

// The raised arm of the vendor is visible before the shopper takes notice.
// The clerk looks across at the shopper first, then up at the swinging board.
export function chainAt(t: number) {
  const buyerLook = seg(t, 1.8, 2.18);
  const shield = seg(t, 2.04, 2.53) - seg(t, 3.69, 4.57);
  const retreat = seg(t, 2.68, 3.96);
  const watch = seg(t, 4.1, 5.55);
  const calm = seg(t, 6.9, 7.65);
  const clerkLook = seg(t, 2.78, 3.15);
  const danger = seg(t, 3.16, 3.48);
  const cover = seg(t, 3.42, 3.88) - seg(t, 4.49, 5.35);
  const peer = seg(t, 4.5, 5.6);
  return {
    retreat,
    buyerFace:
      t < 1.7 || t >= 7.23 ? "smile" : t >= 2 && t < 4.1 ? "shock" : "confused",
    buyerGlance: t >= 1.7 && t < 2.02 ? -1 : 0,
    buyerLook,
    buyerUpper: {
      headYaw: -56 + 21 * watch,
      headPitch: -27 + 39 * watch,
      torsoPitch: -9 * shield,
      "L.shoulderPitch": 12 + 94 * shield,
      "L.shoulderRoll": 9 + 12 * shield,
      "L.elbow": 9 + 56 * shield,
      "R.shoulderRoll": 15,
      "R.shoulderPitch": 6 + 15 * shield,
      "R.elbow": 4 + 12 * shield,
    },
    clerkFace:
      t < 2.65 || t >= 7.5
        ? "smile"
        : t >= 3.16 && t < 4.75
          ? "shock"
          : "confused",
    clerkGlance: t >= 2.65 && t < 3.06 ? -1 : 0,
    clerkLook,
    clerkPose: jumpPose(0, 0, 0.84 * cover, {
      headYaw: -63 + 37 * danger + 43 * peer,
      headPitch: 7 - 33 * danger + 38 * peer,
      torsoPitch: -5 * danger + 12 * cover + 5 * peer,
      "R.shoulderPitch": 16 + 81 * cover + 22 * peer * (1 - calm),
      "L.shoulderPitch": 11 + 78 * cover,
      "R.shoulderRoll": 12 + 9 * cover,
      "L.shoulderRoll": 9 + 15 * cover,
      "R.elbow": 15 + 66 * cover,
      "L.elbow": 9 + 69 * cover,
    }).pose,
  } as const;
}
