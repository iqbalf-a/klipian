import { useLayoutEffect, useRef } from "react";
import {
  Composition,
  registerRoot,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import * as T from "three";
import { river } from "../../../src/BlockyJourney.tsx";
import { PS, person, seg } from "../../../src/blocky/kit.ts";
import { hash, TONE } from "../../../src/blocky/lowpoly.ts";

const looks = [
  {
    sky: "#1399ee",
    mist: "#c4faff",
    hemi: "#d0eaff",
    bounce: "#ffd4a1",
    sun: "#fff0d8",
    rim: "#fff7c0",
    fill: "#a9eaff",
    power: 3.3,
    rough: 0.28,
  },
  {
    sky: "#8457ba",
    mist: "#ffb85f",
    hemi: "#b7c7ff",
    bounce: "#ff9565",
    sun: "#ffcb84",
    rim: "#ff9b32",
    fill: "#90d7ff",
    power: 3.6,
    rough: 0.48,
  },
  {
    sky: "#0a104a",
    mist: "#7053c6",
    hemi: "#8290ff",
    bounce: "#b95d94",
    sun: "#ffb57d",
    rim: "#31deff",
    fill: "#b081ff",
    power: 3.3,
    rough: 0.32,
  },
];
function grain() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d")!,
    data = ctx.createImageData(256, 256);
  for (let i = 0; i < 65536; i++)
    data.data.set([Math.floor(255 * hash(i, 5, 0)), 0, 0, 255], i * 4);
  ctx.putImageData(data, 0, 0);
  const tex = new T.CanvasTexture(c);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}
function make(w: number, h: number, k: number, id: string) {
  const classic = id === "Toon";
  const look = looks[k],
    renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(w, h);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const cam = new T.PerspectiveCamera(37, w / h, 0.05, 70),
    scene = new T.Scene(),
    back = river(),
    front = new T.Group();
  back.position.set(-10.366, 0, -1.15);
  scene.add(back, front);
  // Keep the deck and its contact shadows in the same focal plane as the actor.
  for (const part of [...back.children]) {
    if (part instanceof T.Mesh && part.geometry.parameters?.depth === 3.6)
      front.attach(part);
  }
  const pad = document.createElement("canvas");
  pad.width = pad.height = 128;
  const pen = pad.getContext("2d")!,
    shade = pen.createRadialGradient(64, 64, 0, 64, 64, 64);
  shade.addColorStop(0, "rgba(32,10,28,0.92)");
  shade.addColorStop(0.55, "rgba(32,10,28,0.56)");
  shade.addColorStop(1, "rgba(32,10,28,0)");
  pen.fillStyle = shade;
  pen.fillRect(0, 0, 128, 128);
  const contact = new T.MeshBasicMaterial({
    map: new T.CanvasTexture(pad),
    transparent: true,
    depthWrite: false,
  });
  for (const side of [-1, 1]) {
    const shadow = new T.Mesh(new T.PlaneGeometry(0.73, 1.04), contact);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(side * 0.21, 0.004, 0.06);
    if (!classic) front.add(shadow);
  }

  const kid = person(2, "smile", { hoodie: { strings: "#fff5c8" } });
  kid.root.scale.setScalar(PS * 0.78);
  front.add(kid.root);
  const noise = grain();
  let face: T.MeshStandardMaterial | undefined,
    decal: T.MeshToonMaterial | undefined;
  if (!classic)
    kid.root.traverse((o) => {
      if (!(o instanceof T.Mesh)) return;
      const old = o.material;
      if (old.side === T.BackSide) {
        o.visible = id === "MotionInk";
        return;
      }
      const hair = old.color.getHexString() === "1d1a1c";
      const m = new T.MeshStandardMaterial({
        color: hair ? "#31213a" : old.color,
        side: old.side,
        map: old.map,
        vertexColors: old.vertexColors,
        roughness: hair ? 0.32 : look.rough,
        metalness: 0,
      });
      if (old.map) {
        face = m;
        decal = old;
        m.roughness = 0.46;
      } else if (k === 1 && !hair && o.geometry.attributes.uv) {
        m.bumpMap = noise;
        m.bumpScale = 0.0015;
      }
      o.material = m;
    });
  const fruit = new T.Group();
  front.add(fruit);
  const peel = new T.Mesh(
    classic
      ? new T.IcosahedronGeometry(0.235, 2)
      : new T.SphereGeometry(0.235, 64, 40),
    new T.MeshStandardMaterial({
      color: "#ff7903",
      roughness: classic ? 0.8 : 0.38,
      bumpMap: classic ? null : noise,
      flatShading: classic,
      bumpScale: 0.009,
    }),
  );
  peel.castShadow = true;
  peel.receiveShadow = true;
  fruit.add(peel);
  for (const side of [-1, 1]) {
    const leaf = new T.Mesh(
      new T.SphereGeometry(1, 24, 12),
      new T.MeshStandardMaterial({
        color: side === 1 ? "#65ca23" : "#299240",
        roughness: 0.37,
      }),
    );
    leaf.position.set(0.103 * side, 0.25, 0);
    leaf.scale.set(0.136, 0.024, 0.07);
    leaf.rotation.z = side * 0.48;
    leaf.rotation.x = 0.52;
    fruit.add(leaf);
  }
  const stem = new T.Mesh(
    new T.CylinderGeometry(0.018, 0.021, 0.08),
    new T.MeshStandardMaterial({ color: "#804827" }),
  );
  stem.position.y = 0.25;
  fruit.add(stem);
  scene.add(
    new T.HemisphereLight(look.hemi, look.bounce, k === 2 ? 1.55 : 1.85),
  );
  function light(hex: string, p: number, x: number, y: number, z: number) {
    const a = new T.DirectionalLight(hex, p);
    a.position.set(x, y, z);
    a.target.position.y = 1.6;
    scene.add(a, a.target);
    return a;
  }
  const key = light(look.sun, look.power, -4, k === 0 ? 7 : 4, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, {
    left: -2,
    right: 2,
    bottom: -2,
    top: 2,
    near: 0.1,
    far: 14,
  });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.normalBias = 0.009;
  key.shadow.bias = -0.00012;
  key.shadow.radius = 5;
  light(look.rim, k === 0 ? 4 : 7, 2.5, 4, -3.5);
  light(look.fill, k === 2 ? 2.2 : 0.78, 4, 2, 1.5);
  const glow = new T.PointLight("#ff7d17", k === 2 ? 0.78 : 0.15, 1.9);
  scene.add(glow);
  if (classic) {
    // Original bridge rig. The actor keeps the built-in toon ramp and ink shells.
    for (const o of [...scene.children])
      if (o instanceof T.Light) scene.remove(o);
    scene.add(new T.HemisphereLight(TONE.hemiSky, TONE.hemiGround, 1.6));
    const sun = light("#ffffff", 2.35, -4, 9, 6);
    sun.target.position.set(0, 0, 0);
    sun.castShadow = true;
    sun.shadow.normalBias = 0.035;
    sun.shadow.bias = -0.0004;
    light("#ffffff", 1.2, 5, 1, 9).target.position.set(0, 0, 0);
  }
  const cable: T.Vector3[] = [];
  for (let i = -14; i <= 14; i++) {
    const pt = new T.Vector3(i * 0.55, 3.38 + 0.015 * i * i, -2.1);
    cable.push(pt);
    const bulb = new T.Mesh(
      new T.SphereGeometry(0.067),
      new T.MeshBasicMaterial({
        color: ["#fff493", "#ff7050", "#fffbd5", "#6afffa"][Math.abs(i) % 4],
      }),
    );
    bulb.position.copy(pt);
    bulb.position.y -= 0.07;
    back.add(bulb);
    bulb.position.sub(back.position);
  }
  const wire = new T.Mesh(
    new T.TubeGeometry(new T.CatmullRomCurve3(cable), 48, 0.012, 6, false),
    new T.MeshBasicMaterial({ color: "#463452" }),
  );
  back.add(wire);
  wire.position.sub(back.position);
  const lamps = scene.children.filter(
    (o): o is T.Light => o instanceof T.Light,
  );
  const powers = lamps.map((o) => o.intensity);
  const haze = new T.FogExp2(look.mist, k === 2 ? 0.048 : 0.036);
  return {
    draw(ctx: CanvasRenderingContext2D, f: number) {
      const u = f / 89,
        flight = Math.min(1, Math.max(0, (f - 17) / 43)),
        lift = 4 * flight * (1 - flight);
      const toss = seg(f, 9, 20) - seg(f, 20, 35),
        dip = seg(f, 53, 63) - seg(f, 63, 79);
      kid.setPose({
        "R.shoulderPitch": 70 + 13 * toss - 14 * dip,
        "R.elbow": 37 + 8 * toss,
        "L.shoulderRoll": 9 + 16 * lift,
        "L.elbow": 12,
        headYaw: -24 + 19 * seg(f, 64, 84),
        headPitch: 16 - 39 * lift + 6 * dip - 16 * seg(f, 64, 85),
        headRoll: 6 * Math.sin(u * 6),
        torsoPitch: 4 * dip - 2 * lift,
      });
      kid.setExpression(
        f < 16 ? "smile" : f < 60 ? "shock" : f < 66 ? "happy" : "smile",
      );
      if (face && decal) face.map = decal.map;
      const hand = kid.handAnchor("R");
      fruit.position.copy(
        hand.localToWorld(new T.Vector3(0, -0.063 / kid.root.scale.x, 0)),
      );
      fruit.position.y += 0.225 + lift * 0.83;
      fruit.rotation.set(0.14, flight * 6.28, 0.25 - 0.6 * lift);
      glow.position.copy(fruit.position);
      glow.position.z += 0.38;
      glow.position.x += 0.24;
      cam.position.set(
        -1.26 + 1.54 * seg(u, 0, 1),
        1.68 + 0.17 * lift,
        6.09 - 0.36 * u,
      );
      cam.lookAt(-0.115, 1.68 + 0.42 * lift, 0.38);
      if (classic) {
        // Match Motion's two passes and background overscan, including the railing.
        ctx.fillStyle = TONE.sky;
        ctx.fillRect(0, 0, w, h);
        back.visible = true;
        front.visible = false;
        renderer.render(scene, cam);
        ctx.drawImage(renderer.domElement, -5, -5, w + 10, h + 10);
        back.visible = false;
        front.visible = true;
        renderer.render(scene, cam);
        ctx.drawImage(renderer.domElement, 0, 0);
        return;
      }
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.59);
      sky.addColorStop(0, look.sky);
      sky.addColorStop(1, look.mist);
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);
      back.visible = true;
      front.visible = false;
      scene.fog = haze;
      lamps.forEach(
        (l, i) => (l.intensity = powers[i] * [0.82, 0.47, 0.082][k]),
      );
      renderer.render(scene, cam);
      lamps.forEach((l, i) => (l.intensity = powers[i]));
      ctx.save();
      ctx.filter = "blur(" + w * 0.008 + "px)";
      ctx.drawImage(renderer.domElement, -5, -5, w + 10, h + 10);
      ctx.restore();
      if (k > 0) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.filter = "blur(" + w * 0.028 + "px)";
        ctx.globalAlpha = k === 2 ? 0.23 : 0.09;
        ctx.drawImage(renderer.domElement, 0, 0);
        ctx.restore();
      }
      back.visible = false;
      front.visible = true;
      scene.fog = null;
      renderer.render(scene, cam);
      ctx.drawImage(renderer.domElement, 0, 0);
    },
    dispose() {
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
function Shot() {
  const ref = useRef<HTMLCanvasElement>(null),
    frame = useCurrentFrame(),
    { width, height, id } = useVideoConfig();
  const still = id === "Samples",
    k = still ? frame : Math.floor(frame / 90),
    f = still ? 77 : frame % 90;
  const stage = useRef<ReturnType<typeof make> | null>(null);
  useLayoutEffect(() => {
    stage.current = make(width, height, k, id);
    return () => stage.current?.dispose();
  }, [k, width, height, id]);
  useLayoutEffect(() => {
    stage.current!.draw(ref.current!.getContext("2d")!, f);
  }, [k, f]);
  return <canvas width={width} height={height} ref={ref} />;
}
registerRoot(() => (
  <>
    <Composition
      id="Toon"
      component={Shot}
      durationInFrames={90}
      width={450}
      height={800}
      fps={30}
    />
    <Composition
      id="Samples"
      width={720}
      height={1280}
      durationInFrames={3}
      fps={30}
      component={Shot}
    />
    {["Motion", "MotionInk"].map((id) => (
      <Composition
        key={id}
        id={id}
        width={450}
        height={800}
        durationInFrames={270}
        fps={30}
        component={Shot}
      />
    ))}
  </>
));
