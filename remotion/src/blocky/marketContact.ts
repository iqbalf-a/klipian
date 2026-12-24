import { Vector3 } from "three";
import { PS, seg } from "./kit.ts";
import { LEG, type Avatar15 } from "./r15.ts";

export const radius = 0.235;
export const contactFrames = 120;
export const release = 24,
  caught = 36,
  offer = 78,
  returned = 85;
const small = PS * 0.78;
const kidX = -1.64,
  vendorZ = -0.72;
const x = 0.05 - 1.24 * PS,
  z = 1.15 - 1.24 * small;
const shoulder = LEG.hipY + 1.62;

// Solve in the arm's sagittal plane. Extend the forearm through the tip
// to the centre of the orange, so the visible hand touches its surface.
function reach(forward: number, y: number, scale: number) {
  const a = 1.05 - 0.2,
    b = 1.2 + radius / scale;
  const d = forward / scale,
    down = shoulder - y / scale;
  const cos = (d * d + down * down - a * a - b * b) / (2 * a * b);
  if (Math.abs(cos) > 1) throw new RangeError("Orange outside reach");
  const elbow = Math.acos(cos);
  const pitch =
    Math.atan2(d, down) - Math.atan2(b * Math.sin(elbow), a + b * cos);
  return [(pitch * 180) / Math.PI, (elbow * 180) / Math.PI];
}

export function contactAt(f: number) {
  const s = (a: number, b: number) => seg(f, a, b);
  const slip = s(9, release);
  const u = Math.min(1, Math.max(0, (f - release) / (caught - release)));
  const lift = s(45, offer);
  const take = s(returned, 111);
  const cushion =
    1 - Math.pow(1 - Math.min(1, Math.max(0, (f - caught) / 6)), 3);
  const height =
    2.52 - 0.87 * u * u - 0.24 * cushion + 0.51 * lift + 0.32 * take;
  const depth = 0.12 + 0.2 * slip + (z - 0.32) * u - 0.4 * take;
  const centre = new Vector3(x, height, depth);
  // Withdraw before the falling fruit crosses the seller's arm.
  const away = s(release, 32) - s(57, offer);
  const vendor = reach(
    depth - vendorZ - 0.59 * away,
    height + (2.32 - height) * away,
    PS,
  );
  const prepare = s(15, caught);
  const lower = s(returned, 109);
  const kid = reach(
    (x - kidX) * (0.43 + 0.57 * prepare) - 0.59 * lower,
    1.09 + 0.56 * prepare - 0.24 * cushion + 0.51 * lift - 0.85 * lower,
    small,
  );
  return { centre, kid, vendor };
}

export function applyContact(f: number, kid: Avatar15, vendor: Avatar15) {
  const a = contactAt(f);
  const s = (start: number, end: number) => seg(f, start, end);
  kid.root.position.set(kidX, 0, 1.15);
  vendor.root.position.set(0.05, 0, vendorZ);
  vendor.root.rotation.y = 0;
  kid.setPose({
    "L.shoulderPitch": a.kid[0],
    "L.elbow": a.kid[1],
    "R.shoulderRoll": 9 + 19 * (s(21, 37) - s(44, 68)),
    "R.elbow": 12,
    headYaw: -29 + 11 * s(46, 74),
    headPitch: -12 + 50 * s(22, 41) - 48 * s(48, 82),
  });
  vendor.setPose({
    "R.shoulderPitch": a.vendor[0],
    "R.elbow": a.vendor[1],
    "L.shoulderRoll": 9 + 34 * (s(23, 35) - s(46, 71)),
    "L.elbow": 12,
    headYaw: -26,
    headPitch: 14 + 25 * s(22, 43) - 26 * s(48, 91),
  });
  kid.setExpression(f < 17 ? "confused" : f < 43 ? "shock" : "smile");
  vendor.setExpression(
    f < 21 ? "smile" : f < 49 ? "shock" : f < 78 ? "confused" : "smile",
  );
  return a.centre;
}
