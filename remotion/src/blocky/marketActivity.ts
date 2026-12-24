import { Group, Mesh, CylinderGeometry, Vector3 } from "three";
import { chainAt } from "./marketReaction.ts";
import { blend, M, person, seg, type V3 } from "./kit.ts";
import { box } from "./lowpoly.ts";
import { stride } from "./momentum.ts";
import { rhythmCamera } from "./marketCamera.ts";

export type Angle = "story" | "wide" | "top";
export function marketView(t: number, angle: Angle) {
  if (angle === "story") return rhythmCamera(t);
  const target: V3 = angle === "top" ? [-1, 1, -2] : [0, 1.9, -1.6];
  const eye: V3 = angle === "top" ? [-1, 34, -1.99] : [9, 7.2, 21.5];
  return { shot: 0, eye, target };
}

// Approach from the stall side so the opening close-up has a clear silhouette.
const steps = 4,
  spacing = 0.96,
  scale = 0.52;
// Scene seconds, independent of the holds and impact in rhythmClock.
export function errands(t: number) {
  const distance = steps * spacing * seg(t, -0.42, 2.45);
  const depart = Math.max(0, t - 0.86);
  const ramp = Math.min(1, depart);
  return {
    distance,
    buyerX: -2.26 + (distance - steps * spacing) * scale,
    inspect: seg(t, 2.13, 3.28),
    oranges: seg(t, 0.12, 0.94) - seg(t, 1.47, 2.19),
    limes: seg(t, 2.68, 3.45) - seg(t, 4.4, 5.23),
    vanX: 2.65 - 3.15 * (depart - ramp + (ramp * ramp) / 2),
  };
}

function angkot(scene: Group) {
  const body = new Group();
  scene.add(body);
  const mint = M("#489c96"),
    trim = M("#fff1ce"),
    glass = M("#365977");
  box(body, [3.7, 1.12, 1.54], [0, 0.96, 0], mint);
  box(body, [3.46, 0.76, 1.48], [0.1, 1.75, 0], glass);
  box(body, [3.62, 0.13, 1.62], [0.1, 2.14, 0], trim);
  for (const x of [-1.6, -0.5, 0.64, 1.79])
    box(body, [0.09, 0.8, 1.51], [x, 1.75, 0], mint);
  for (const side of [-1, 1]) {
    box(body, [3.7, 0.12, 0.03], [0, 1.24, side * 0.78], trim);
    box(body, [0.08, 0.23, 0.32], [-1.86, 0.89, side * 0.52], trim);
  }
  const wheels: Group[] = [];
  for (const x of [-1.18, 1.18])
    for (const z of [-0.74, 0.74]) {
      const wheel = new Group();
      wheel.position.set(x, 0.37, z);
      body.add(wheel);
      const tyre = new Mesh(
        new CylinderGeometry(0.37, 0.37, 0.21, 16),
        M("#28354b"),
      );
      tyre.rotation.x = Math.PI / 2;
      wheel.add(tyre);
      box(wheel, [0.28, 0.28, 0.23], [0, 0, 0], trim);
      wheels.push(wheel);
    }
  return (x: number) => {
    body.position.set(x, 0, -6.65);
    for (const wheel of wheels) wheel.rotation.z = (2.65 - x) / 0.37;
  };
}

export function populate(scene: Group, level: number, chain = false) {
  const buyer = person(5, "smile");
  buyer.root.scale.setScalar(scale);
  buyer.root.rotation.y = Math.PI / 2;
  scene.add(buyer.root);
  const bag = new Group();
  scene.add(bag);
  box(bag, [0.54, 0.41, 0.31], [0, -0.41, 0], M("#ad633c"));
  box(bag, [0.56, 0.08, 0.33], [0, -0.24, 0], M("#ffcb79"));
  for (const s of [-1, 1])
    box(bag, [0.045, 0.28, 0.04], [s * 0.09, -0.1, 0], M("#704233"), [
      0,
      0,
      s * 0.63,
    ]);
  const clerk = level >= 2 ? person(8, "smile") : null;
  if (clerk) {
    clerk.root.position.set(1.27, 0, -4.24);
    clerk.root.scale.setScalar(0.55);
    scene.add(clerk.root);
  }
  const drive = level >= 3 ? angkot(scene) : null;
  const hand = new Vector3();
  return (t: number) => {
    const a = errands(t);
    const cue = chain ? chainAt(t) : null;
    // Retrace the four planted steps backwards, keeping the bag on the outside.
    const back = (cue?.retreat ?? 0) * steps * spacing;
    const distance = a.distance - back;
    buyer.root.position.set(a.buyerX - back * scale, 0, -2.65);
    if (cue) buyer.setExpression(cue.buyerFace, cue.buyerGlance);
    buyer.setPose(
      stride(
        distance,
        steps,
        spacing,
        0,
        blend(
          {
            "R.shoulderRoll": 15,
            "R.shoulderPitch": 6,
            "R.elbow": 4,
            headPitch: 20 * a.inspect,
            headYaw: -9 * a.inspect,
            "L.shoulderPitch":
              52 * a.inspect -
              18 * Math.sin((Math.PI * distance) / spacing) * (1 - a.inspect),
            "L.elbow": 12 + 24 * a.inspect,
          },
          cue?.buyerUpper ?? {},
          cue?.buyerLook ?? 0,
        ),
      ),
    );
    buyer.handAnchor("R").getWorldPosition(hand);
    bag.position.copy(scene.worldToLocal(hand));
    bag.rotation.z = 0.09 * Math.sin((Math.PI * distance) / spacing);
    if (clerk) {
      const { oranges: r, limes: l } = a;
      if (cue) clerk.setExpression(cue.clerkFace, cue.clerkGlance);
      clerk.setPose(
        blend(
          {
            headYaw: 23 * (l - r),
            headPitch: 15 + 11 * (r + l),
            torsoPitch: 6 * (r + l),
            "R.shoulderPitch": 12 + 48 * r,
            "R.elbow": 12 + 16 * r,
            "L.shoulderPitch": 9 + 46 * l,
            "L.elbow": 10 + 17 * l,
          },
          cue?.clerkPose ?? {},
          cue?.clerkLook ?? 0,
        ),
      );
    }
    drive?.(a.vanX);
  };
}
