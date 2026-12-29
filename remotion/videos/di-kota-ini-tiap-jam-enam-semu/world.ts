import * as T from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { createOutdoor, createSky } from "../../src/blocky/outdoor.tsx";
import { createCityLife } from "../../src/blocky/cityLife.ts";
import { createCity } from "../../src/blocky/city.ts";
import { actors } from "./cast.ts";
import { sets } from "./sets.ts";
import { group, box, drum, rocket, add, gold, cherry, ring } from "./props.ts";
import { canvasTex } from "../../src/blocky/lowpoly.ts";
import { stage, W } from "./shots.ts";
export function build(gl: T.WebGLRenderer) {
  const root = new T.Group(),
    town = group(root),
    day = createOutdoor(gl, [0, 0, 0]),
    dusk = createSky(gl, "dawn"),
    night = createSky(gl, "night"),
    city = createCity();
  root.add(day.rig, dusk.rig, night.rig);
  day.rig.children[0].renderOrder = -10;
  const life = createCityLife(city, {
    origin: [-33, -21],
    area: [-230, 230, -230, 230],
    clear: [[-25, 25, -13, 13]],
    seed: 714,
    people: 145,
  });
  town.add(life.root);
  const soft: T.Object3D[] = [...life.soft];
  const env = sets(root, town, city),
    cast = actors(root),
    ship = rocket(root, soft);
  const silver = add(
    town,
    new Reflector(new T.PlaneGeometry(18.1, 15.8), {
      color: 0xdfefff,
      textureWidth: 768,
      textureHeight: 1280,
      clipBias: 0.002,
    }),
    0,
    -0.013,
    0.8,
  );
  silver.rotation.x = -Math.PI / 2;
  const textile = city.solid("fabric", "#b81531"),
    rug = group(town),
    roll = group(town);
  box(rug, textile, 0, 0, 0, 18, 0.024, 15.8);
  drum(roll, textile, 0, 0, 0, 0.86, 15.8).rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) {
    for (const z of [7.36, 7.58]) box(rug, gold, 0, 0.016, s * z, 18, 0.01, 0.083);
    drum(roll, gold, 0, 0, s * 7.4, 0.877, 0.19).rotation.x = Math.PI / 2;
    for (let k = 0; k < 4; k++) ring(roll, k % 2 ? cherry : gold, 0, 0, s * 7.91, 0.12 + k * 0.21, 0.04);
  }
  const tip = group(town);
  box(tip, textile, 0, 0, 0, 1.6, 0.035, 1.2);
  const fog = new T.FogExp2(day.haze, 0.004);
  const feed = new T.WebGLRenderTarget(512, 318, { type: T.HalfFloatType }),
    lens = new T.PerspectiveCamera(38, 640 / 396, 0.045, 380);
  env.screen.material = new T.MeshBasicMaterial({ map: feed.texture });
  const onAir = env.screen.material,
    standby = new T.MeshBasicMaterial({ color: "#164962" });
  const newFeed = (v: boolean) => (v ? onAir : standby);
  const screenLight = add(town, new T.PointLight("#5aeaff", 18, 13), 0, 5, -4);
  const mist = group(root);
  const vapor = canvasTex(256, 128, (g) => {
    for (let i = 0; i < 145; i++) {
      const x = 122 + 79 * Math.cos(83 * i),
        y = 66 + 29 * Math.sin(44 * i),
        r = 13 + 28 * (0.5 + 0.5 * Math.sin(i * 17));
      const a = g.createRadialGradient(x, y, 0, x, y, r);
      a.addColorStop(0, "rgba(210,223,255,.24)");
      a.addColorStop(1, "rgba(107,127,191,0)");
      g.fillStyle = a;
      g.fillRect(0, 0, 256, 128);
    }
  });
  for (let j = 0; j < 21; j++) {
    const bank = add(
      mist,
      new T.Sprite(new T.SpriteMaterial({ map: vapor, transparent: true, opacity: 0.65, depthWrite: false })),
      (j % 2 ? 1 : -1) * (9 + (j % 4) * 5),
      39 + (j % 6) * 2,
      -7 + Math.sin(7 * j) * 13,
    );
    bank.scale.set(22, 11, 1);
    soft.push(bank);
  }
  const engine = add(root, new T.PointLight("#ff9a21", 0, 11));
  return {
    root,
    soft,
    update(t: number, cam: T.PerspectiveCamera, scene: T.Scene) {
      const k = stage(t),
        { at, mode, e, ride, flying, live } = k,
        space = mode === "orbit",
        outside = k.street || ["duck", "pond", "barber"].includes(mode),
        dark = space || mode === "lava" || (t >= W[154] && t < W[325]),
        warm = !dark && t >= W[52] && t < W[325];
      day.rig.visible = !dark && !warm;
      dusk.rig.visible = warm;
      night.rig.visible = dark;
      town.visible = outside;
      mist.visible = at(278, 282);
      mist.position.x = 3 * Math.sin(t);
      day.update(cam, t);
      const sky = dark ? night : dusk;
      sky.update(cam, t, k.aim, cam.position.y > 20 ? 62 : 23);
      scene.environment = day.rig.visible ? day.env : sky.env;
      scene.environmentIntensity = day.rig.visible ? 1 : sky.envPower;
      scene.fog = fog;
      fog.color.set(day.rig.visible ? day.haze : sky.haze);
      fog.density = outside ? (cam.position.y > 20 ? 0.002 : dark ? 0.006 : 0.004) : 0.0001;
      cast.look.fill.value = dark ? 0.25 : warm ? 0.12 : 0;
      city.lights(dark ? 1.13 : warm ? 0.4 : 0);
      if (outside) life.update(t, { awake: true, night: dark ? 1 : 0 });
      life.root.visible = !at(80, 85);
      env.update(t, k);
      const h = cast.update(t, k);
      cast.look.update(cam);
      const unwrap = at(52, 63) ? e(60, 63) : at(63, 71) ? 0.5 + 0.5 * ride : 1;
      roll.visible = at(52, 71);
      roll.position.set(at(63, 71) ? -1.4 + ride * 14 : unwrap * 18 - 9, 0.86, 0.8);
      roll.rotation.z = -unwrap * 21;
      silver.visible = at(243, 250) || at(275, 325);
      rug.visible = !at(282, 325) && unwrap > 0.001;
      rug.scale.x = Math.max(0.001, unwrap);
      rug.position.set(-9 + 9 * unwrap, 0, 0.8);
      rug.rotation.z = flying * 1.06;
      rug.position.y = 51 * flying - 9 * Math.sin(rug.rotation.z);
      rug.position.x += 4 * flying - 9 * flying * Math.cos(rug.rotation.z);
      if (at(275, 282)) {
        rug.position.y -= 0.55;
        rug.position.z += 1.46;
      }
      tip.visible = at(243, 247);
      if (tip.visible) {
        tip.position.copy(h);
        tip.position.y -= 0.135;
        tip.rotation.x = -0.4;
      }
      if (at(243, 250)) {
        rug.scale.z = 0.39;
        rug.position.z = -4;
      } else rug.scale.z = 1;
      ship.g.visible = (space && !at(174, 176)) || at(167, 170) || at(250, 282);
      ship.fire.visible = space || at(274, 282);
      ship.fire.scale.y = 0.9 + 0.18 * Math.sin(44 * t);
      const advance = at(184, 196) ? e(191, 193) - e(193, 195) : 0;
      ship.g.position.set(space ? advance * 1.4 : 4, space ? -1 : 51 * flying, space ? advance * 4.9 : 0);
      ship.g.rotation.z = space ? -0.28 : 0;
      engine.position.copy(ship.g.position);
      engine.intensity = ship.fire.visible && ship.g.visible ? 24 : 0;
      if (space && ship.g.visible) {
        cast.hero.root.position
          .set(0, 1.27, 1.28)
          .applyMatrix4(ship.g.matrix.compose(ship.g.position, ship.g.quaternion, ship.g.scale));
        cast.hero.root.rotation.z = -0.28;
      }
      screenLight.intensity = dark ? 22 : 4;
      env.screen.visible = true;
      const broadcast =
        outside &&
        (at(3, 9) ||
          at(29, 35) ||
          at(41, 45) ||
          at(119, 126) ||
          at(176, 182) ||
          at(199, 203) ||
          at(291, 293) ||
          at(318, 322)) &&
        !live;
      env.standby.visible = !broadcast && cam.position.distanceTo(new T.Vector3(...k.aim)) > 8;
      env.screen.material = newFeed(broadcast);
      if (broadcast) {
        const saved = gl.getRenderTarget(),
          show = silver.visible;
        env.screen.visible = false;
        silver.visible = false;
        lens.position.set(k.x, k.y + 2.79, k.z + 4.14);
        lens.lookAt(k.x, k.y + 2.46, k.z);
        if (at(318, 321)) {
          lens.position.set(0, 2.64, 3.4);
          lens.lookAt(0, 2.8, 0);
        }
        lens.updateMatrixWorld(true);
        gl.setRenderTarget(feed);
        gl.clear();
        gl.render(scene, lens);
        gl.setRenderTarget(saved);
        env.screen.visible = true;
        silver.visible = show;
      }
    },
    dispose() {
      vapor.dispose();
      feed.dispose();
      silver.dispose();
      env.dispose();
      cast.dispose();
      day.dispose();
      dusk.dispose();
      night.dispose();
      life.dispose();
      city.dispose();
    },
  };
}
