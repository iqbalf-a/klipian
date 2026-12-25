import * as T from "three";
import { person as buildPerson, type V3 } from "./kit.ts";
import { hash } from "./lowpoly.ts";
import type { Avatar15 } from "./r15.ts";

type Finish =
  "grain" | "deck" | "water" | "tile" | "peel" | "linen" | "plaster";
function texture(kind: Finish, repeat: [number, number]) {
  const canvas = document.createElement("canvas");
  const n = 256;
  canvas.width = canvas.height = n;
  const ctx = canvas.getContext("2d")!,
    im = ctx.createImageData(n, n);
  for (let i = 0; i < n * n; i++) {
    const x = i % n,
      y = i >> 8,
      r = hash(x, y, 7);
    const a = kind === "deck" ? x : y,
      b = kind === "deck" ? y : x;
    const veins = Math.sin(
      a * 0.36 +
        Math.sin(0.047 * b + 0.032 * a) * 2.2 +
        1.7 * Math.sin(a * 0.09),
    );
    const value =
      kind === "deck" || kind === "grain"
        ? 225 + 12 * r + 12 * veins + 4 * Math.cos(0.85 * a)
        : kind === "linen"
          ? 237 + 6 * Math.sin(x * 1.57) + 7 * Math.sin(y * 1.57) + 5 * r
          : kind === "water"
            ? 218 +
              19 *
                Math.sin(
                  y * 0.23 +
                    2 * Math.cos(0.041 * x) +
                    Math.sin(0.16 * x + 0.1 * y),
                ) +
              16 * r
            : kind === "peel"
              ? 255 - 47 * r ** 6
              : 255 - 22 * r;
    im.data.set([value, value, value, 255], 4 * i);
  }
  ctx.putImageData(im, 0, 0);
  if (kind === "tile") {
    ctx.strokeStyle = "#ba936d";
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, n, n);
    for (const x of [0, n])
      for (const y of [0, n]) {
        ctx.fillStyle = "#5b9493";
        ctx.beginPath();
        ctx.moveTo(x + 22, y);
        ctx.lineTo(x, y + 22);
        ctx.lineTo(x - 22, y);
        ctx.lineTo(x, y - 22);
        ctx.fill();
        ctx.fillStyle = "#f4ae48";
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();
      }
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.repeat.set(...repeat);
  return map;
}

/** One rig per new set. The original R15 factory and previously published sets keep their materials. */
export function createSoft3D(center: V3 = [0, 2, 0]) {
  const rig = new T.Group();
  const materials = new Set<T.MeshStandardMaterial>();
  const maps = new Map<string, T.CanvasTexture>();
  const updates: (() => void)[] = [];
  const restore: (() => void)[] = [];
  const converted = new WeakSet<Avatar15>();
  /** warm light on the people only (0 by day, about 0.45 at night): it cannot shine back from a window, as a lamp at the lens does */
  const fill = { value: 0 };
  function actor(avatar: Avatar15) {
    if (converted.has(avatar)) return avatar;
    converted.add(avatar);
    function shade(old: T.Material) {
      // The ink shells have their own back-face material and follow the same bones.
      if (!(old instanceof T.MeshToonMaterial)) return old;
      const hair = old.color.getHexString() === "1d1a1c";
      const m = new T.MeshStandardMaterial({
        color: hair ? "#31213a" : old.color,
        side: old.side,
        map: old.map,
        vertexColors: old.vertexColors,
        roughness: old.map ? 0.59 : hair ? 0.49 : 0.6,
      });
      m.onBeforeCompile = (s) => {
        s.uniforms.fill = fill;
        s.fragmentShader = `uniform float fill;\n${s.fragmentShader}`.replace(
          "#include <opaque_fragment>",
          "outgoingLight += fill * vec3(1., .84, .68) * diffuseColor.rgb * (.4 + .6 * saturate(normal.z));\n#include <opaque_fragment>",
        );
      };
      materials.add(m);
      if (old.map)
        updates.push(() => {
          m.map = old.map;
        });
      return m;
    }
    avatar.root.traverse((o) => {
      if (!(o instanceof T.Mesh)) return;
      const old = o.material;
      o.material = Array.isArray(old) ? old.map(shade) : shade(old);
      restore.push(() => {
        o.material = old;
      });
    });
    return avatar;
  }
  function person(...args: Parameters<typeof buildPerson>) {
    return actor(buildPerson(...args));
  }
  function paint(
    color: T.ColorRepresentation,
    kind?: Finish,
    repeat: [number, number] = [1, 1],
  ) {
    const id = kind + ":" + repeat.join(",");
    if (kind && !maps.has(id)) maps.set(id, texture(kind, repeat));
    const map = maps.get(id) ?? null;
    const roughness = kind
      ? {
          water: 0.39,
          peel: 0.54,
          grain: 0.61,
          deck: 0.58,
          tile: 0.58,
          linen: 0.77,
          plaster: 0.76,
        }[kind]
      : 0.63;
    const m = new T.MeshStandardMaterial({
      color,
      roughness,
      map,
      bumpMap: map,
      bumpScale:
        kind === "water"
          ? 0.045
          : kind === "peel"
            ? 0.019
            : kind === "tile"
              ? 0.005
              : 0.009,
    });
    materials.add(m);
    return m;
  }
  const sky = new T.Mesh(
    new T.SphereGeometry(68, 32, 16),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `varying float altitude;void main(){altitude=position.y/68.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying float altitude;void main(){gl_FragColor=vec4(mix(vec3(.51,.88,1.),vec3(.006,.33,.91),smoothstep(-.09,.59,altitude)),1.);
 #include <colorspace_fragment>
 }`,
    }),
  );
  rig.add(sky);
  const target = new T.Object3D();
  target.position.set(...center);
  rig.add(target);
  function light(hex: string, power: number, x: number, y: number, z: number) {
    const l = new T.DirectionalLight(hex, power);
    l.target = target;
    l.position.set(x, y, z).add(target.position);
    rig.add(l);
    return l;
  }
  rig.add(new T.HemisphereLight("#d0eaff", "#ffd4a1", 1.83));
  const key = light("#fff0d8", 2.85, -10, 17, 11);
  key.castShadow = true;
  Object.assign(key.shadow.camera, {
    left: -13,
    right: 13,
    top: 14,
    bottom: -13,
    near: 0.2,
    far: 55,
  });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.mapSize.set(1536, 1536);
  key.shadow.normalBias = 0.018;
  key.shadow.bias = -0.00023;
  key.shadow.radius = 3;
  light("#fff7c0", 1.68, 4, 6, -7);
  light("#bceaff", 1.16, 4, 2, 6);

  return {
    rig,
    fill,
    person,
    actor,
    paint,
    update(camera: T.Camera) {
      camera.getWorldPosition(sky.position);
      sky.scale.setScalar(
        camera instanceof T.PerspectiveCamera ? (camera.far * 0.85) / 68 : 1,
      );
      updates.forEach((update) => update());
    },
    dispose() {
      rig.removeFromParent();
      restore.forEach((reset) => reset());
      sky.geometry.dispose();
      sky.material.dispose();
      key.shadow.dispose();
      materials.forEach((m) => m.dispose());
      maps.forEach((m) => m.dispose());
    },
  };
}
