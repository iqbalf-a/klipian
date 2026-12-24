import { useLayoutEffect, useRef } from "react";
import { useCurrentFrame } from "remotion";
import { useThree } from "@react-three/fiber";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { hash, box } from "../../src/blocky/lowpoly.ts";
import { createCity } from "../../src/blocky/city.ts";
import { createOutdoor, OutdoorLens, studUv } from "../../src/blocky/outdoor.tsx";
import { marketStart, bridgeStart } from "./action.ts";
import { Video, story } from "./index.tsx";
export { story as jerukStory };

type Finish =
  "grain" | "deck" | "water" | "tile" | "peel" | "linen" | "plaster";
function texture(kind: Finish) {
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
  if (kind === "tile") {
    map.repeat.set(50, 45);
    map.offset.set(0, 0.5);
  }
  if (kind === "water") map.repeat.set(9, 12);
  if (kind === "peel") map.repeat.set(5, 3);
  return map;
}
const morning = {
  original: { face: 0.46, hair: 0.32, body: 0.28, sun: 3.25, rim: 2.35 },
  soft: { face: 0.59, hair: 0.49, body: 0.6, sun: 2.85, rim: 1.68 },
  nyata: { face: 0.59, hair: 0.49, body: 0.6, sun: 2.85, rim: 1.68 },   // Soft 3D light, lived-in houses and leafy trees
};
type Lighting = keyof typeof morning;

function dress(scene: T.Scene, market: boolean, lighting: Lighting, gl: T.WebGLRenderer) {
  const real = lighting === "nyata" ? createOutdoor(gl, market ? [2, 2, 0] : [10, 4, 0]) : null, faces: T.Object3D[] = [];
  const look = morning[lighting];
  const cleanup: (() => void)[] = [],
    sync: (() => void)[] = [];
  const maps = new Map<Finish, T.CanvasTexture>();
  const get = (kind: Finish) => {
    if (!maps.has(kind)) maps.set(kind, texture(kind));
    return maps.get(kind)!;
  };
  const materials = new Map<string, T.MeshStandardMaterial>();
  function paint(color: string, roughness = 0.63, kind?: Finish) {
    const key = color + roughness + kind;
    if (!materials.has(key)) {
      const map = kind ? get(kind) : null;
      materials.set(
        key,
        new T.MeshStandardMaterial({
          color: "#" + color,
          // Preserve matte surfaces and give water a narrower highlight than solids.
          roughness:
            lighting !== "original"
              ? Math.max(
                  roughness,
                  kind === "water" ? 0.39 : kind === "peel" ? 0.54 : 0.58,
                )
              : roughness,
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
        }),
      );
    }
    return materials.get(key)!;
  }
  // Never mutate the shared kit resources. Avatar15 still drives its own decal.
  function cast(old: T.MeshToonMaterial) {
    const hair = old.color.getHexString() === "1d1a1c";
    const m = new T.MeshStandardMaterial({
      color: hair ? "#31213a" : old.color,
      side: old.side,
      map: old.map,
      vertexColors: old.vertexColors,
      roughness: old.map ? look.face : hair ? look.hair : look.body,
    });
    if (old.map)
      sync.push(() => {
        m.map = old.map;
      });
    cleanup.push(() => m.dispose());
    return m;
  }
  const buildings: T.Group[] = [];
  if (lighting === "nyata") {
    // the kit's huts (a wall box, a window, a roof) and trees leave; a street at the people's scale takes their place
    const kit = createCity(), town = new T.Group(), root = scene.children.find((c) => c.visible && c.children.length > 20)!;
    const gone = root.children.filter((c) => (c instanceof T.Group && c.children.length === 3 && c.children[1] instanceof T.Mesh && c.children[1].geometry.parameters?.width === 1.2)
      || (c instanceof T.Mesh && !(c.material instanceof T.MeshToonMaterial) && ((c.geometry.type === "CylinderGeometry" && c.geometry.parameters.radialSegments === 5) || (c.geometry.type === "IcosahedronGeometry" && c.geometry.parameters.radius > 1.2))));
    gone.forEach((c) => (c.visible = false));
    const put = (list: number[][], ry = 0) => list.forEach(([x, z, floors, w, seed]) => town.add(kit.building([x, 0, z], ry, seed, { floors, w })));
    if (market) {
      put([[-16, -15, 3, 10.4, 5], [-5, -15, 1, 10.4, 3], [6, -15, 2, 10.4, 6], [-20, -34, 8, 12, 1], [-3, -36, 9, 11, 7], [12, -34, 7, 12, 4], [27, -30, 8, 12, 3]]);
      put([[15.5, -4, 2, 10.4, 4], [15.5, 7, 3, 10.4, 2], [34, 2, 7, 12, 1]], -Math.PI / 2);
      town.add(kit.tree([6.4, 0, -8.4], 1.1, 2));
    } else if (real) {
      put([[-14, -17, 3, 10.6, 5], [-2.8, -17, 1, 10.6, 3], [8.4, -17, 2, 10.6, 6], [19.6, -17, 3, 10.6, 4], [30.8, -17, 2, 10.6, 9]]);
      put([[-26, -36, 8, 12, 4], [-10, -38, 10, 12, 1], [20, -40, 11, 12, 7], [32, -36, 8, 13, 2], [46, -38, 9, 12, 1]]);
      const slab = (size: [number, number, number], at: [number, number, number], tint: string) => { const m = new T.Mesh(studUv(new T.BoxGeometry(...size), 6), real.surface("concrete", tint)); m.position.set(...at); m.receiveShadow = true; town.add(m); };
      slab([50, 1.5, 0.34], [7, -0.72, -8.96], "#94897a"); slab([50, 0.16, 3.4], [7, 0.04, -11.7], "#c9c2b4");
      town.add(real.grass([-14, 36, -10, -9.1], 0, 120)); [-8.4, 14, 25.2].forEach((x, i) => town.add(kit.tree([x, 0, -9.7], 0.85, i)));
    }
    scene.add(town);
    cleanup.push(() => { scene.remove(town); kit.dispose(); gone.forEach((c) => (c.visible = true)); });
  }
  const skip = new Set<T.Object3D>(); scene.children.at(-1)?.traverse((o) => { if (lighting === "nyata") skip.add(o); });
  const counters: T.Mesh[] = [];
  scene.traverse((o) => {
    if (skip.has(o)) return;
    if (
      o instanceof T.Group &&
      o.visible &&
      o.children.length === 3 &&
      o.children[1] instanceof T.Mesh &&
      o.children[1].geometry.parameters?.width === 1.2 &&
      o.children[0] instanceof T.Mesh &&
      o.children[0].geometry.parameters?.width > 4
    )
      buildings.push(o);
    if (!(o instanceof T.Mesh)) return;
    const old = o.material,
      geo = o.geometry,
      visible = o.visible;
    if (Array.isArray(old) || old instanceof T.MeshToonMaterial) {
      if (!Array.isArray(old) && old.map) faces.push(o);
      o.material = Array.isArray(old)
        ? old.map((m) => (m instanceof T.MeshToonMaterial ? cast(m) : m))
        : cast(old);
      cleanup.push(() => {
        o.material = old;
      });
      return;
    }
    if (!(old instanceof T.MeshStandardMaterial) || old.map) return;
    const c = old.color.getHexString(),
      p = geo.parameters;
    if (real && geo instanceof T.BoxGeometry) {
      const [bw, bh, bd] = [p.width, p.height, p.depth], small = Math.min(bw, bh, bd), at = o.position;
      const red = ["b33730", "e94934", "96382b"].includes(c), brown = ["984529", "f39940", "73432e", "ad633c", "cd762a", "ffe090", "48312c"].includes(c), cloth = ["e73632", "fff1c4"].includes(c), deck = bd === 3.6;
      if (c === "dca478" || c === "99eff3") o.visible = false;
      else if (c === "28b9d7") o.material = real.water;
      else if (c === "f8d29c") { o.geometry = studUv(geo.clone(), 7); o.material = real.surface("concrete", "#d3c8b4", { normalScale: new T.Vector2(0.25, 0.25) }); }
      else if (c === "70bc68") { o.geometry = studUv(geo.clone(), 5); o.material = real.surface("grass", "#8b8a62"); }
      else {
        o.geometry = small > 0.055 && bw < 30 ? new RoundedBoxGeometry(bw, bh, bd, 2, Math.min(0.035, small * 0.16)) : geo.clone();
        const seed = Math.round(at.x * 7 + at.z * 3), wood = deck || brown;
        studUv(o.geometry, wood ? 5 : 3, wood, seed);
        o.material = deck ? real.surface("wood", ["#a99c8d", "#b8a68f", "#978b7e", "#c0ab90"][Math.abs(Math.round(at.x / 0.55)) % 4]) : red ? real.surface("plaster", c === "96382b" ? "#5d2a20" : "#8e3a2b", { roughness: 0.72 })
          : brown ? real.surface("wood", c === "f39940" || c === "ffe090" ? "#dcb98c" : "#b58a66") : cloth ? real.surface("plaster", c === "e73632" ? "#b8322b" : "#e9dcc0", { normalScale: new T.Vector2(0.15, 0.15) }) : c === "ffcc56" ? real.surface("plaster", "#c2b08a")
          : real.surface("plaster", "#" + new T.Color("#" + c).lerp(new T.Color("#8d8a80"), 0.28).getHexString(), { roughness: 0.6 });
      }
    } else if (geo instanceof T.BoxGeometry) {
      if (c === "168782" && p.width === 4) counters.push(o);
      if (c === "dca478") {
        o.visible = false;
      } else if (c === "f8d29c") o.material = paint("f7d4a3", 0.48, "tile");
      else if (c === "28b9d7") o.material = paint("30cde4", 0.24, "water");
      else if (c === "70bc68") o.material = paint("80c952", 0.95, "plaster");
      else if (c === "2c4a63") o.material = paint("366a88", 0.22);
      else if (p.height > 5 && p.width > 4)
        o.material = paint(c, 0.76, "plaster");
      else {
        const deck = p.depth === 3.6,
          cloth = ["e73632", "fff1c4"].includes(c);
        const timber = [
          "96382b",
          "b33730",
          "e94934",
          "984529",
          "f39940",
          "73432e",
          "cd762a",
          "ad633c",
        ].includes(c);
        o.material = paint(
          c,
          cloth ? 0.77 : deck ? 0.52 : 0.36,
          deck ? "deck" : cloth ? "linen" : timber ? "grain" : undefined,
        );
        if (Math.min(p.width, p.height, p.depth) > 0.055 && p.width < 30)
          o.geometry = new RoundedBoxGeometry(
            p.width,
            p.height,
            p.depth,
            1,
            Math.min(0.045, Math.min(p.width, p.height, p.depth) * 0.21),
          );
      }
    } else if (
      ["ff7900", "ff7800", "ff8c13", "ff6c09", "8cc628"].includes(c) &&
      p?.radius
    ) {
      o.geometry = new T.SphereGeometry(
        p.radius,
        p.radius === 1 ? 64 : 28,
        p.radius === 1 ? 48 : 18,
      );
      o.material = paint(c, 0.38, "peel");
    } else return;
    cleanup.push(() => {
      if (o.geometry !== geo) o.geometry.dispose();
      o.geometry = geo;
      o.material = old;
      o.visible = visible;
    });
  });
  for (const counter of counters) {
    const trim = new T.Group();
    counter.add(trim);
    for (let i = 0; i < 12; i++)
      box(
        trim,
        [0.31, 0.92, 0.045],
        [-1.83 + i / 3, 0, 0.71],
        paint(i % 2 ? "14938c" : "16847a", 0.61, "grain"),
      );
    for (const y of [-0.51, 0.51])
      box(trim, [4.06, 0.14, 1.48], [0, y, 0], paint("c57d45", 0.6, "grain"));
    cleanup.push(() => {
      counter.remove(trim);
      trim.children.forEach((m) => (m as T.Mesh).geometry.dispose());
    });
  }
  // Use each house's local axes, including the row along the market's side street.
  for (const home of buildings) {
    const decor = new T.Group();
    home.add(decor);
    const {
      width: w,
      height,
      depth: d,
    } = (home.children[0] as T.Mesh<T.BoxGeometry>).geometry.parameters;
    const h = height - 3,
      z = d / 2,
      x = -w * 0.2;
    const trim = paint("fff1c9"),
      door = paint("16867d", 0.53, "grain");
    box(decor, [1.43, 2.94, 0.16], [w * 0.22, 1.47, z + 0.07], trim);
    box(decor, [1.19, 2.78, 0.15], [w * 0.22, 1.39, z + 0.16], door);
    box(
      decor,
      [0.13, 0.13, 0.13],
      [w * 0.22 + 0.38, 1.4, z + 0.29],
      paint("ffbc39"),
    );
    box(decor, [1.55, 0.17, 0.48], [x, h - 2.28, z + 0.13], trim);
    box(decor, [1.38, 0.09, 0.11], [x, h - 1.57, z + 0.14], trim);
    box(decor, [0.09, 1.27, 0.11], [x, h - 1.6, z + 0.14], trim);
    for (const s of [-1, 1])
      box(decor, [0.22, 1.29, 0.18], [x + s * 0.73, h - 1.6, z + 0.09], door);
    box(decor, [w + 0.23, 0.18, d + 0.24], [0, h - 0.08, 0], trim);
    for (const s of [-1, 1]) {
      box(
        decor,
        [0.57, 0.55, 0.54],
        [s * w * 0.41, 0.275, z + 0.39],
        paint("dc6735", 0.61, "plaster"),
      );
      const crown = new T.Mesh(
        new T.IcosahedronGeometry(0.5, 1),
        paint(s === 1 ? "66b825" : "25854f"),
      );
      crown.position.set(s * w * 0.41, 0.92, z + 0.39);
      crown.scale.y = 1.36;
      crown.castShadow = true;
      decor.add(crown);
    }
    box(
      decor,
      [1.89, 0.13, 0.73],
      [w * 0.22, 3.05, z + 0.28],
      paint("ed8242"),
      [0.15, 0, 0],
    );
    cleanup.push(() => {
      home.remove(decor);
      decor.children.forEach((m) => (m as T.Mesh).geometry.dispose());
    });
  }
  if (real) {
    const fog0 = scene.fog, env0 = scene.environment, power = scene.environmentIntensity;
    scene.add(real.rig); scene.fog = new T.FogExp2(real.haze, 0.0095); scene.environment = real.env; scene.environmentIntensity = 0.95;
    for (const l of scene.children) if (l instanceof T.Light) { const v = l.visible; l.visible = false; cleanup.push(() => { l.visible = v; }); }
    const at = new T.Vector3(), sc = new T.Vector3();
    return {
      /** the kid is the smallest person: the lens stays on him */
      focus: (camera: T.Camera) => { let best = 9, d = 8; for (const o of faces) { o.updateWorldMatrix(true, false); o.getWorldScale(sc); if (sc.x < best) { best = sc.x; d = o.getWorldPosition(at).distanceTo(camera.position); } } return d; },
      update(camera: T.Camera, f = 0) { real.update(camera, f / 30); sync.forEach((x) => x()); },
      dispose() { cleanup.forEach((x) => x()); real.dispose(); scene.fog = fog0; scene.environment = env0; scene.environmentIntensity = power; materials.forEach((m) => m.dispose()); maps.forEach((m) => m.dispose()); },
    };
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
  const rig = new T.Group();
  scene.add(rig);
  rig.add(sky);
  const fog = scene.fog;
  scene.fog = new T.FogExp2("#c2ebff", market ? 0.011 : 0.016);
  for (const l of scene.children)
    if (l instanceof T.Light) {
      const v = l.visible;
      l.visible = false;
      cleanup.push(() => {
        l.visible = v;
      });
    }
  const target = new T.Object3D();
  target.position.set(market ? 2 : 10, market ? 2 : 4, 0);
  rig.add(target);
  function light(hex: string, power: number, x: number, y: number, z: number) {
    const l = new T.DirectionalLight(hex, power);
    l.target = target;
    l.position.set(x, y, z).add(target.position);
    rig.add(l);
    return l;
  }
  rig.add(new T.HemisphereLight("#d0eaff", "#ffd4a1", 1.83));
  const key = light("#fff0d8", look.sun, -10, 17, 11);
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
  light("#fff7c0", look.rim, 4, 6, -7);
  light("#bceaff", 1.16, 4, 2, 6);
  // Distant relief is behind the existing riverbank and market streets.
  const hills = new T.IcosahedronGeometry(1, 1),
    cloud = new T.SphereGeometry(1, 12, 8);
  for (let i = 0; i < 11; i++) {
    const x = i * 7 - 28;
    const hill = new T.Mesh(hills, paint(i % 2 ? "3a9e9a" : "63bc9d"));
    hill.position.set(x, -2, -32);
    hill.scale.set(9, 8 + 6 * hash(i, 3, 4), 8);
    rig.add(hill);
    if (i % 2)
      for (let j = 0; j < 4; j++) {
        const puff = new T.Mesh(cloud, paint("fffdf4"));
        puff.position.set(
          x + j * 1.83,
          12 + hash(i, 2, 6) * 8 + Math.sin(j * 2),
          -25,
        );
        puff.scale.set(2.7, j === 1 ? 2.1 : 1.25, 2);
        rig.add(puff);
      }
  }
  return {
    focus: (_: T.Camera) => 8,
    update(camera: T.Camera, _f = 0) {
      sky.position.copy(camera.position);
      sync.forEach((f) => f());
    },
    dispose() {
      cleanup.forEach((f) => f());
      scene.remove(rig);
      scene.fog = fog;
      hills.dispose();
      cloud.dispose();
      sky.geometry.dispose();
      sky.material.dispose();
      key.shadow.dispose();
      materials.forEach((m) => m.dispose());
      maps.forEach((m) => m.dispose());
    },
  };
}
function Morning({ lighting }: { lighting: Lighting }) {
  const f = useCurrentFrame(),
    { scene, camera, gl } = useThree(),
    market = f >= marketStart && f < bridgeStart;
  const set = useRef<ReturnType<typeof dress> | null>(null);
  useLayoutEffect(() => {
    set.current = dress(scene, market, lighting, gl);
    return () => set.current?.dispose();
  }, [scene, market, lighting, gl]);
  useLayoutEffect(() => {
    set.current?.update(camera, f);
  }, [camera, f, lighting]);
  return lighting === "nyata" ? <OutdoorLens focus={() => set.current?.focus(camera) ?? 8} /> : null;
}
export const Jeruk3D = () => (
  <Video story={story} finish={<Morning lighting="original" />} />
);
export const Jeruk3DSoft = () => (
  <Video story={story} finish={<Morning lighting="soft" />} />
);
export const Jeruk3DNyata = () => (
  <Video story={story} finish={<Morning lighting="nyata" />} />
);
