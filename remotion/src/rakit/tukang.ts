/* The builders of samples G and P (the first, plain men) and a scaffold that pops up on the beat and falls over. The look that came out of them is src/mini/. */
import * as T from "three";
import { site } from "../mini/derek.ts";
import { lerp3, poseOf, type Key } from "../mini/tukang.ts";
import { TAU, land, seg } from "./cloth.ts";
import { DROP } from "./clock20.ts";
import { V, std, type studio } from "./gaya.ts";

export { lerp3, type Key };
export function crew(s: ReturnType<typeof studio>) {
  const S = site(s, false), { group, pipe, dark, plank, strip, steel, bar } = S;
  // the men
  const skins = ["#e3b18a", "#b97a50", "#8a5636"].map((c) => std(c, 0.6)), vest = [std("#ff7a12", 0.7), std("#d4ef22", 0.7)], pants = std("#28415f", 0.8), hat = [std("#ffd21f", 0.3, { clearcoat: 1 }), std("#ffffff", 0.3, { clearcoat: 1 })];
  const figures: T.Group[] = [];
  const person = (i: number) => {
    const g = figures[i] = group(), skin = skins[i % 3], v = vest[i % 2], h = hat[i % 5 === 4 ? 1 : 0], limb = (r: number, m: T.Material) => { const x = s.mesh(new T.CapsuleGeometry(r, 0.1, 6, 14), m, [0, 0, 0], g), up = V(0, 1, 0); return (a: T.Vector3, b: T.Vector3) => { const d = b.clone().sub(a), l = d.length(); x.position.copy(a).lerp(b, 0.5); x.scale.y = (l + 2 * r) / (0.1 + 2 * r); x.quaternion.setFromUnitVectors(up, d.divideScalar(l || 1)); }; };
    const legs = [limb(0.03, pants), limb(0.03, pants)], shoes = [0, 1].map(() => { const b = s.mesh(new T.CapsuleGeometry(0.026, 0.04, 4, 10), dark, [0, 0, 0], g); b.rotation.x = Math.PI / 2; return b; }), arms = [0, 1].map(() => [limb(0.021, v), limb(0.018, skin)]), top = group(g);
    s.mesh(new T.CapsuleGeometry(0.066, 0.1, 8, 18), v, [0, 0.275, 0], top).scale.z = 0.78; s.mesh(new T.CylinderGeometry(0.0685, 0.0685, 0.018, 20), strip, [0, 0.26, 0], top).scale.z = 0.8; s.mesh(new T.SphereGeometry(0.054, 20, 16), skin, [0, 0.42, 0.004], top); s.mesh(new T.SphereGeometry(0.064, 22, 12, 0, TAU, 0, Math.PI / 2), h, [0, 0.432, 0], top); s.mesh(new T.CylinderGeometry(0.076, 0.078, 0.009, 24), h, [0, 0.432, 0.012], top).scale.z = 1.12;
    for (const x of [-1, 1]) s.mesh(new T.SphereGeometry(0.0075, 8, 6), dark, [x * 0.019, 0.418, 0.056], top);
    return (t: number, keys: Key[]) => {
      const { act, moving, w, crouch, A } = poseOf(g, i, t, keys, DROP);
      top.position.y = -crouch; for (const j of [0, 1]) { const x = j ? 1 : -1, st = moving ? 0.09 * w * x : act === "push" || act === "pull" ? 0.06 * x : 0, lift = moving ? Math.max(0, 0.05 * w * x) : 0, foot = V(x * 0.042, 0.045 + lift, st); legs[j](V(x * 0.035, 0.2 - crouch, 0), foot); shoes[j].position.set(x * 0.042, 0.022 + lift, st + 0.018); const sh = V(x * 0.075, 0.325 - crouch, 0), hand = V(sh.x + A[j][0], sh.y + A[j][1] + (act === "up" ? crouch : 0), A[j][2]), el = sh.clone().lerp(hand, 0.5).add(V(x * 0.03, -0.02, -0.01)); arms[j][0](sh, el); arms[j][1](el, hand); }
    };
  };
  // scaffold: two floors that pop up on the beat, and fall over in the wind
  const scaff = group(), X = [-1.55, -0.72], Z = [-0.3, 0.32]; scaff.position.x = X[0]; const floors = [0, 0.85].map((y0, l) => { const g = group(scaff); for (const x of [0, X[1] - X[0]]) for (const z of Z) bar(V(x, y0, z), V(x, y0 + 0.85 + (l ? 0.36 : 0), z), 0.018, pipe, g); s.mesh(new T.BoxGeometry(0.95, 0.035, 0.68), plank, [0.415, y0 + 0.85, 0.01], g); for (const z of Z) { bar(V(l ? 0 : 0.83, y0, z), V(l ? 0.83 : 0, y0 + 0.82, z), 0.011, pipe, g); if (l) bar(V(0, y0 + 1.16, z), V(0.83, y0 + 1.16, z), 0.012, pipe, g); } return g; });
  for (let i = 0; i < 10; i++) bar(V(-0.17, 0.1 + i * 0.085, 0.42), V(-0.01, 0.1 + i * 0.085, 0.42), 0.008, steel, floors[0]); for (const x of [-0.17, -0.01]) bar(V(x, 0, 0.42), V(x, 0.98, 0.42), 0.01, steel, floors[0]);
  return { ...S, person, figures,
    scaffold(t: number) { floors.forEach((g, l) => { const a = 4.5 + l * 0.5; g.visible = t > a - 0.13 && t < 18; g.scale.y = Math.max(0.01, land(t, a)); }); const fall = seg(t, 16.55, 17.3) ** 2; scaff.rotation.z = 1.5 * fall + 0.02 * Math.sin(t * 34) * seg(t, 16, 16.5) * (1 - fall); scaff.position.x = X[0] - 5 * seg(t, 16.9, 18) ** 2; } };
}
