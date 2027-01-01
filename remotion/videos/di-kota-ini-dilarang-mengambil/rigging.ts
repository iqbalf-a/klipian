import * as T from "three";
import { pi, v, vec, type Kit, type V } from "./forms.ts";
import { W, ease, mix } from "./cast.ts";

export type Load = {
  sag: number;
  drift: number;
  ripple: number;
};

// Sample in world space at the requested time, even when frames render out of order.
// The parabolic envelope keeps both contacts fixed while a pulse travels along the line.
export function linePoint(
  a: V,
  b: V,
  u: number,
  t: number,
  { sag, drift, ripple }: Load,
): V {
  const p = mix(a, b, u);
  const bow = 4 * u * (1 - u),
    phase = 4.3 * t - 2 * pi * u;
  p[0] += bow * (drift + ripple * Math.sin(phase));
  p[1] -= bow * (sag + 0.54 * ripple * Math.cos(phase));
  p[2] += bow * ripple * 0.42 * Math.sin(phase + 1.7);
  return p;
}

// Bend the rings of a reusable open tube. Measure the twist along the curve,
// so paying out line doesn't stretch a painted pattern between the ends.
export function cord(radius: number, segments: number, laid = false) {
  const sides = laid ? 12 : 6;
  const shape = new T.CylinderGeometry(
    radius,
    radius,
    1,
    sides,
    segments,
    true,
  );
  const { position, normal, uv } = shape.attributes;
  const path = Array.from({ length: segments + 1 }, () => new T.Vector3());
  const tangent = new T.Vector3(),
    across = new T.Vector3(),
    around = new T.Vector3();
  function bend(a: V, b: V, t: number, load: Load) {
    for (let i = 0; i <= segments; i++)
      path[i].set(...linePoint(a, b, i / segments, t, load));
    let length = 0;
    across.set(1, 0, 0);
    for (let i = 0; i <= segments; i++) {
      const center = path[i];
      if (i) length += center.distanceTo(path[i - 1]);
      tangent
        .subVectors(path[Math.min(i + 1, segments)], path[Math.max(0, i - 1)])
        .normalize();
      if (Math.abs(tangent.dot(across)) > 0.999) across.set(0, 1, 0);
      around.crossVectors(across, tangent).normalize();
      across.crossVectors(tangent, around).normalize();
      for (let j = 0; j <= sides; j++) {
        const k = i * (sides + 1) + j,
          angle = (2 * pi * j) / sides;
        const x = Math.cos(angle),
          y = Math.sin(angle);
        const nx = across.x * x + around.x * y,
          ny = across.y * x + around.y * y,
          nz = across.z * x + around.z * y;
        normal.setXYZ(k, nx, ny, nz);
        position.setXYZ(
          k,
          center.x + radius * nx,
          center.y + radius * ny,
          center.z + radius * nz,
        );
        if (laid) uv.setXY(k, j / sides, length / (radius * 7));
      }
    }
    position.needsUpdate = normal.needsUpdate = true;
    if (laid) uv.needsUpdate = true;
    shape.computeBoundingSphere();
  }
  return { shape, bend };
}

function hemp(f: Kit) {
  const mat = f.art(256, 256, (ctx) => {
    ctx.fillStyle = "#764323";
    ctx.fillRect(0, 0, 256, 256);
    const step = 256 / 3;
    for (let i = -4; i < 4; i++) {
      const top = i * step;
      for (let j = 0; j < step - 3; j++) {
        const light =
          Math.sin((pi * j) / step) ** 0.65 * (0.92 + 0.08 * Math.sin(2.2 * j));
        ctx.strokeStyle = `rgb(${125 + 125 * light},${67 + 120 * light},${24 + 70 * light})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, top + j);
        ctx.lineTo(256, top + j + 256);
        ctx.stroke();
      }
    }
  });
  mat.map!.wrapS = mat.map!.wrapT = T.RepeatWrapping;
  mat.roughness = 0.91;
  mat.side = T.FrontSide;
  return mat;
}

// Each following boat feels the pull slightly later. The line goes slack
// again on "kendur", tightens on "gulung", then falls away from the hand.
export function towLoad(t: number, i: number): Load {
  const local = t - i * 0.113;
  const cue = (index: number, duration: number) =>
    ease((local - W[index]) / duration);
  const loose =
    1 - cue(139, 0.58) + cue(156, 0.67) - cue(178, 0.27) + cue(180, 0.38);
  const after = Math.max(0, local - W[142]);
  const kick = Math.sin(13 * after) * Math.exp(-3 * after);
  return {
    sag:
      (i === 0 ? 0.23 : 0.15) + (i === 0 ? 1.03 : 0.51) * loose + 0.12 * kick,
    drift: (i === 0 ? -0.39 : 0.16) * loose + 0.07 * Math.sin(2 * local + i),
    ripple: 0.04 + 0.09 * loose + 0.12 * Math.abs(kick),
  };
}

export function rigging(root: T.Group, f: Kit) {
  const braid = hemp(f);
  function strand(r: number, n: number, mat: T.Material) {
    const line = cord(r, n, mat === braid);
    const mesh = f.mesh(root, line.shape, mat, v(), mat === braid);
    return { mesh, bend: line.bend };
  }
  const fleet = Array.from({ length: 8 }, (_, i) =>
    strand(0.078, i ? 22 : 48, braid),
  );
  const tail = strand(0.078, 18, braid);
  const cap = f.oval(root, v(), [0.08, 0.079, 0.08], "#b87939");
  const line = strand(0.014, 44, f.color("#fff6d8", 0.05, 0.22));
  const lure = strand(0.019, 52, f.color("#d8ffff", 0.05, 0.23));
  function tow(t: number, i: number, visible: boolean, a: V, b: V) {
    const link = fleet[i];
    link.mesh.visible = visible;
    if (!i) cap.visible = tail.mesh.visible = visible;
    if (!visible) return;
    const load = towLoad(t, i);
    if (i === 0) {
      const drop = ease((t - W[180]) / 0.4);
      a = mix(a, [-1.36, -0.63, -2.42], drop);
      // A short loose end exits the opposite side of the grip.
      const end = vec(a).add(
        new T.Vector3(
          -0.28 + 0.12 * Math.sin(5 * t),
          -0.75,
          0.38 + 0.14 * Math.cos(4 * t),
        ),
      );
      cap.position.copy(end);
      tail.bend(a, end.toArray(), t, {
        sag: 0.06,
        drift: -0.12,
        ripple: 0.052,
      });
    }
    link.bend(a, b, t - i * 0.113, load);
  }
  function cast(t: number, visible: boolean, tip: V) {
    line.mesh.visible = visible;
    if (!visible) return;
    const payout = ease((t - W[169]) / 0.86);
    const lift = ease((t - W[55]) / 0.53) - ease((t - W[61]) / 0.5);
    line.bend(
      tip,
      [-1.73 + 0.12 * Math.sin(t * 2), -0.49, 1.83 + 0.12 * Math.cos(3 * t)],
      t,
      {
        sag: 0.56 - 0.45 * lift + 0.76 * payout,
        drift: -0.22 + 0.18 * lift - 0.22 * payout,
        ripple: 0.056 + 0.08 * payout,
      },
    );
  }
  function catchLine(t: number, visible: boolean, wrist: V) {
    lure.mesh.visible = visible;
    if (!visible) return;
    const slack = ease((t - W[156]) / 0.62) - ease((t - W[178]) / 0.23);
    const submerged = ease((t - W[181]) / 0.32);
    const entry: V = [
      wrist[0] + 0.18 + 0.16 * Math.sin(t * 2.9),
      -0.55,
      wrist[2] + 0.56,
    ];
    lure.bend(wrist, mix(entry, [2, -8, 5], submerged), t, {
      sag: 0.08 + 0.27 * slack + 0.25 * submerged,
      drift: 0.086 + 0.31 * slack + 0.69 * submerged,
      ripple: 0.036 + 0.091 * slack + 0.19 * submerged,
    });
  }
  return { tow, cast, catchLine };
}
