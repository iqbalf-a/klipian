import { useRef, useLayoutEffect } from "react";
import {
  registerRoot,
  Composition,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { hash, TONE } from "../../../src/blocky/lowpoly.ts";

type Pos = [number, number, number];
const cream = "#fff0c7",
  teal = "#0a887c",
  navy = "#233c54",
  gold = "#ffad24",
  clay = "#cf4828",
  wood = "#93452b",
  glass = "#367993";
const rand = (i: number, j = 0) => hash(i + 78, j, 4);
function make(w: number, h: number, city: boolean, classic: boolean) {
  const renderer = new T.WebGLRenderer({ antialias: true });
  renderer.setSize(w, h);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(48, w / h, 0.08, 175);
  scene.fog = new T.FogExp2("#c7edff", 0.011);
  const sky = new T.Mesh(
    new T.SphereGeometry(125, 32, 24),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `varying float a; void main(){a=position.y/125.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying float a;void main(){gl_FragColor=vec4(mix(vec3(.66,.94,1.),vec3(.003,.32,.93),smoothstep(-.09,.42,a)),1.);
 #include <colorspace_fragment>
 }`,
    }),
  );
  scene.add(sky, new T.HemisphereLight("#d2ecff", "#ffcc97", 1.64));
  const sun = new T.DirectionalLight("#ffedd0", 3.25);
  sun.position.set(-13, 20, 13);
  sun.target.position.set(0, 0, city ? -5 : 2);
  scene.add(sun, sun.target);
  sun.castShadow = true;
  const span = city ? 24 : 15;
  Object.assign(sun.shadow.camera, {
    left: -span,
    right: span,
    top: span,
    bottom: -span,
    near: 0.2,
    far: 65,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.00022;
  sun.shadow.normalBias = 0.018;
  sun.shadow.radius = 2.5;
  const edge = new T.DirectionalLight("#c4f2ff", 1.05);
  edge.position.set(6, 6, -6);
  scene.add(edge);
  if (classic) {
    scene.remove(sky, edge);
    scene.background = new T.Color(TONE.sky);
    scene.fog = null;
    for (const o of scene.children)
      if (o instanceof T.HemisphereLight) {
        o.color.set(TONE.hemiSky);
        o.groundColor.set(TONE.hemiGround);
        o.intensity = TONE.hemi;
      }
    sun.color.set(TONE.sun);
    sun.intensity = TONE.sunI;
    sun.shadow.radius = 1;
  }
  // Per-vertex colour comes from each instance. Batch repeated tiles, leaves and windows.
  const shapes = {
    box: new T.BoxGeometry(),
    soft: classic
      ? new T.BoxGeometry()
      : new RoundedBoxGeometry(1, 1, 1, 1, 0.085),
    leaf: new T.IcosahedronGeometry(0.55, 1),
    round: new T.SphereGeometry(0.5, 16, 12),
    pot: new T.CylinderGeometry(0.5, 0.37, 1, 12),
    disc: new T.CylinderGeometry(0.5, 0.5, 1, 9),
  };
  type Shape = keyof typeof shapes;
  const mats = new Map<string, T.MeshStandardMaterial>();
  function surface(style: string) {
    if (mats.has(style)) return mats.get(style)!;
    const mat = new T.MeshStandardMaterial({
      roughness: classic
        ? 0.8
        : style === "glaze"
          ? 0.19
          : style === "tile"
            ? 0.34
            : 0.78,
      flatShading: classic || style === "leaf",
    });
    if (
      (!classic || style === "tile") &&
      ["earth", "road", "wood", "tile", "wall"].includes(style)
    ) {
      const size = 512,
        c = document.createElement("canvas");
      c.width = c.height = size;
      const g = c.getContext("2d")!,
        data = g.createImageData(size, size);
      for (let i = 0; i < size * size; i++) {
        const x = i % size,
          y = i >> 9;
        const n = rand(i, 3),
          grain = Math.sin(
            0.4 * y + 3 * Math.sin(x * 0.03 + y * 0.01) + Math.sin(0.14 * y),
          );
        const v =
          style === "wood"
            ? 222 + grain * 19 + n * 13
            : 255 - n * (style === "road" ? 74 : style === "earth" ? 49 : 18);
        data.data.set([v, v, v, 255], i * 4);
      }
      g.putImageData(data, 0, 0);
      if (style === "tile") {
        g.fillStyle = "#379b99";
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(148, 0);
        g.lineTo(0, 148);
        g.fill();
        for (let i = 0; i < 4; i++) {
          g.translate(256, 256);
          g.rotate(Math.PI / 2);
          g.translate(-256, -256);
          g.fillStyle = "#268b8a";
          g.fillRect(0, 0, 81, 81);
          g.beginPath();
          g.moveTo(0, 0);
          g.lineTo(148, 0);
          g.lineTo(0, 148);
          g.fill();
          g.fillStyle = "#ffaf48";
          g.beginPath();
          g.arc(0, 0, 53, 0, Math.PI * 2);
          g.fill();
        }
      }
      const map = new T.CanvasTexture(c);
      map.colorSpace = T.SRGBColorSpace;
      map.wrapS = map.wrapT = T.RepeatWrapping;
      const repeat = style === "earth" ? 6 : style === "road" ? 5 : 1;
      map.repeat.set(repeat, repeat);
      map.anisotropy = 4;
      mat.map = map;
      if (style !== "tile") {
        mat.bumpMap = map;
        mat.bumpScale = style === "wood" ? 0.012 : 0.029;
      }
    }
    mats.set(style, mat);
    return mat;
  }
  const groups = new Map<
    string,
    { shape: Shape; style: string; items: [T.Matrix4, T.Color][] }
  >();
  function add(
    p: Pos,
    d: Pos,
    color: string,
    shape: Shape = "soft",
    style = "plain",
    rot: Pos = [0, 0, 0],
  ) {
    const id = shape + style;
    if (!groups.has(id)) groups.set(id, { shape, style, items: [] });
    groups
      .get(id)!
      .items.push([
        new T.Matrix4().compose(
          new T.Vector3(...p),
          new T.Quaternion().setFromEuler(new T.Euler(...rot)),
          new T.Vector3(...d),
        ),
        new T.Color(color),
      ]);
  }
  function tree(x: number, z: number, s: number, y = 0) {
    add([x, y + 2 * s, z], [0.72 * s, 4 * s, 0.72 * s], wood, "pot");
    for (let i = 0; i < 7; i++) {
      const a = i * 1.047,
        r = i === 6 ? 0 : 1.14 * s;
      add(
        [
          x + r * Math.sin(a),
          y + (i === 6 ? 5.4 : 4 + rand(i, x)) * s,
          z + r * Math.cos(a),
        ],
        [3.1 * s, 3 * s, 3.1 * s],
        ["#44a83e", "#76bf31", "#278455", "#53ae28"][i % 4],
        "leaf",
        "leaf",
        [0, a, 0.35],
      );
    }
  }
  function planter(x: number, y: number, z: number, s = 1) {
    add([x, y + 0.34 * s, z], [0.91 * s, 0.68 * s, 0.91 * s], "#cc5b38", "pot");
    add([x, y + 0.65 * s, z], [s, 0.17 * s, s], "#f68649", "disc");
    add(
      [x, y + 0.745 * s, z],
      [0.82 * s, 0.025 * s, 0.82 * s],
      "#633428",
      "disc",
    );
    for (let i = 0; i < 8; i++) {
      const a = i * 2.4;
      add(
        [
          x + 0.32 * s * Math.sin(a),
          y + (1.05 + 0.13 * Math.cos(i)) * s,
          z + 0.32 * s * Math.cos(a),
        ],
        [0.34 * s, s, 0.24 * s],
        i % 2 ? "#76bd31" : "#168456",
        "leaf",
        "leaf",
        [0, a, -0.69],
      );
    }
  }
  for (let i = 0; i < 16; i++) {
    const x = (rand(i) - 0.5) * 105,
      z = (city ? -73 : -28) - 35 * rand(i, 2);
    add([x, 0, z], [23, 12 + 17 * rand(i, 5), 20], "#42ad9b", "leaf", "leaf");
    for (let j = 0; j < 4; j++)
      add(
        [x + j * 2.4, 18 + 12 * rand(i, 1) + Math.sin(j) * 1.3, z],
        [6, 3 + rand(j) * 3, 6],
        "#fffdf3",
        "round",
      );
  }
  const car = new T.Group();
  const pad = document.createElement("canvas");
  pad.width = pad.height = 128;
  const pen = pad.getContext("2d")!,
    gradient = pen.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(43,12,4,.98)");
  gradient.addColorStop(0.38, "rgba(48,17,7,.52)");
  gradient.addColorStop(1, "rgba(56,21,12,0)");
  pen.fillStyle = gradient;
  pen.fillRect(0, 0, 128, 128);
  const shade = new T.MeshBasicMaterial({
    map: new T.CanvasTexture(pad),
    transparent: true,
    depthWrite: false,
  });
  function contact(
    x: number,
    y: number,
    z: number,
    width: number,
    length: number,
    root: T.Object3D = scene,
  ) {
    if (classic) return;
    const m = new T.Mesh(new T.PlaneGeometry(width, length), shade);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y + 0.004, z);
    root.add(m);
  }

  if (!city) {
    add([0, -0.34, 0], [86, 0.62, 86], "#8cc939", "box", "earth");
    for (let i = 0; i < 8; i++)
      tree(
        (i % 2 ? 1 : -1) * (8 + rand(i) * 5),
        -9 + i * 2,
        1 + rand(i) * 0.66,
      );
    add([0, 2.66, -3.9], [11, 5.32, 7.8], "#ffe2a1", "box", "wall");
    for (let i = 0; i < 28; i++)
      add(
        [0, 5.3 + i * 0.113, -3.9],
        [11 - i * 0.39, 0.12, 7.8],
        "#ffca6d",
        "box",
      );
    for (const side of [-1, 1]) {
      for (let j = 0; j < 15; j++)
        for (let i = 0; i < 10; i++) {
          const x = 0.34 + i * 0.63;
          add(
            [side * x, 8.61 - x * 0.57, -8 + j * 0.61],
            [0.83, 0.19, 0.604],
            ["#c43f23", "#e15a29", "#e85224"][i % 3],
            "soft",
            "plain",
            [0, 0, -side * 0.517],
          );
        }
      add(
        [side * 3.12, 6.71, 0.94],
        [7.34, 0.25, 0.29],
        cream,
        "soft",
        "plain",
        [0, 0, -side * 0.517],
      );
      add([side * 3.27, 2.75, 0.08], [2.48, 2.47, 0.25], teal);
      for (const k of [-1, 1]) {
        add(
          [side * 3.27 + k * 0.54, 2.75, 0.225],
          [0.94, 2.12, 0.06],
          glass,
          "box",
          "glaze",
        );
        add([side * 3.27 + k * 1.43, 2.75, 0.14], [0.42, 2.48, 0.24], teal);
        for (let j = 0; j < 9; j++)
          add(
            [side * 3.27 + k * 1.43, 1.76 + j * 0.24, 0.28],
            [0.38, 0.108, 0.15],
            "#36b4a5",
          );
      }
      add([side * 3.27, 3.02, 0.28], [2.33, 0.095, 0.09], cream);
      add([side * 3.27, 1.45, 0.21], [2.94, 0.17, 0.51], cream);
      add([side * 4.95, 2.46, 2.97], [0.29, 4.5, 0.29], cream);
      add([side * 4.95, 0.94, 2.97], [0.6, 0.91, 0.6], teal);
      planter(side * 4.13, 0.54, 2.62, 1.23);
    }
    add([0, 6.42, 0.05], [1.43, 0.28, 1.43], cream, "disc", "plain", [
      Math.PI / 2,
      0,
      0,
    ]);
    add([0, 6.42, 0.22], [1.16, 0.18, 1.16], teal, "disc", "plain", [
      Math.PI / 2,
      0,
      0,
    ]);
    add([0, 6.42, 0.34], [0.1, 1.21, 0.08], cream);
    add([0, 6.42, 0.34], [1.21, 0.1, 0.08], cream);
    add([0, 2.49, 0.08], [2.49, 4.1, 0.26], cream);
    add([0, 2.42, 0.24], [2.15, 3.78, 0.21], teal, "box", "wall");
    for (const y of [1.44, 3.31])
      add([0, y, 0.36], [1.77, 1.44, 0.13], "#126664");
    add([0.78, 2.27, 0.51], [0.27, 0.27, 0.28], gold, "round", "glaze");
    add(
      [0, 4.91, 1.65],
      [11.53, 0.24, 3.9],
      teal,
      "soft",
      "plain",
      [0.19, 0, 0],
    );
    for (let i = -13; i <= 13; i++)
      add(
        [i * 0.42, 4.64, 3.56],
        [0.43, 0.32, 0.23],
        i % 2 ? cream : "#ffad2e",
      );
    add([0, 0.2, 1.8], [10.94, 0.53, 3.6], "#967756", "box");
    for (let i = -6; i <= 6; i++)
      for (let j = 0; j < 4; j++)
        add(
          [i * 0.84, 0.495, 0.45 + 0.9 * j],
          [0.828, 0.09, 0.888],
          cream,
          "box",
          "tile",
        );
    for (let i = 0; i < 2; i++)
      add(
        [0, 0.34 - 0.19 * i, 3.88 + i * 0.56],
        [4.12, 0.19, 0.6],
        "#df955c",
        "box",
        "wood",
      );
    for (let i = 0; i < 4; i++)
      add(
        [2.78, 1.24, 0.83 + i * 0.22],
        [2.53, 0.13, 0.206],
        "#bf6c32",
        "soft",
        "wood",
      );
    for (const x of [1.78, 3.78])
      for (const z of [0.85, 1.47]) add([x, 0.89, z], [0.16, 0.7, 0.16], navy);
    planter(-1.82, 0.54, 0.92, 0.92);
    for (let i = 0; i < 3; i++)
      add(
        [2.47 + i * 0.39, 1.52, 1.1],
        [0.42, 0.42, 0.42],
        "#ff890b",
        "round",
        "glaze",
      );
    contact(0, 0.54, 1.35, 0.89, 0.65);
    for (let i = 0; i < 3; i++)
      contact(2.47 + i * 0.39, 1.306, 1.1, 0.55, 0.62);
    contact(2.74, 0.54, 1.15, 3.48, 1.44);
    contact(-1.82, 0.54, 0.92, 1.66, 1.39);
    for (const side of [-1, 1]) contact(side * 4.13, 0.54, 2.62, 1.93, 1.95);
    add([0, 0.77, 1.35], [0.46, 0.46, 0.46], "#ff8613", "round", "glaze");
    add([0, 1, 1.35], [0.034, 0.146, 0.034], wood);
    add(
      [0.119, 1.023, 1.35],
      [0.28, 0.058, 0.14],
      "#68bf32",
      "leaf",
      "leaf",
      [0.45, 0, 0.41],
    );
    for (let i = 0; i < 2; i++)
      add(
        [0.019 + i * 0.048, 0.876 - i * 0.045, 1.537 + i * 0.017],
        [0.026, 0.028, 0.026],
        "#ffe297",
        "round",
      );
    for (const side of [-1, 1]) {
      add([side * 1.48, 3.72, 0.19], [0.13, 0.53, 0.48], navy);
      add([side * 1.48, 3.69, 0.39], [0.43, 0.56, 0.43], "#ffbf49", "pot");
      add([side * 1.48, 4.01, 0.39], [0.53, 0.13, 0.53], navy);
    }

    for (let i = 0; i < 27; i++) {
      const z = 4.48 + i * 0.78,
        x = 0.71 * Math.sin(i * 0.41);
      add([x, -0.052, z], [3.75, 0.15, 1.66], "#d59960", "disc", "earth");
      add(
        [x + 0.24 * Math.cos(i * 2), 0.042, z],
        [1.62, 0.12, 0.69],
        i % 2 ? "#ffe1a3" : "#edbc7c",
        "soft",
        "wall",
        [0, 0.17 * Math.sin(i * 3), 0],
      );
      for (const side of [-1, 1]) {
        for (let j = 0; j < 6; j++) {
          const px = x + side * (1.06 + rand(i, j) * 0.67);
          add(
            [px, 0.032, z + rand(i, j) - 0.38],
            [0.09 + 0.2 * rand(j), 0.09, 0.17],
            j % 2 ? "#a16b43" : "#f5c687",
            "leaf",
          );
        }
        for (let j = 0; j < 6; j++) {
          const px = x + side * (2 + rand(i, j) * 3.5),
            pz = z + rand(j, i);
          for (let b = -1; b <= 1; b++)
            add(
              [px + b * 0.09, 0.13, pz],
              [0.09, 0.41, 0.11],
              j % 2 ? "#429731" : "#72ad21",
              "soft",
              "plain",
              [0, 0, -b * 0.44],
            );
          if (j % 2 === 0)
            add(
              [px, 0.39, pz],
              [0.29, 0.21, 0.29],
              i % 3 ? "#ffac12" : "#fc4852",
              "leaf",
            );
        }
      }
    }
    for (const side of [-1, 1]) {
      for (let i = 0; i < 10; i++)
        add([side * (2.37 + i * 0.62), 0.75, 6.75], [0.5, 1.62, 0.2], cream);
      for (const y of [0.39, 1.14])
        add([side * 5.17, y, 6.85], [6.27, 0.2, 0.14], "#e9bd81");
    }
  } else {
    cam.fov = 58;
    cam.updateProjectionMatrix();
    add([0, -0.23, -15], [68, 0.43, 138], "#565b69", "box", "road");
    for (let i = -7; i < 9; i++)
      if (i !== 1 && i !== 2)
        add([0, 0.003, i * 3], [0.16, 0.02, 1.46], cream, "box");
    for (let i = -5; i <= 5; i++)
      add([i * 0.89, 0.006, 4.7], [0.51, 0.02, 2.3], cream, "box");
    for (const side of [-1, 1]) {
      add([side * 12, 0.12, -17], [14, 0.27, 109], "#ca9b78", "box");
      for (let i = -28; i < 13; i++) {
        add(
          [side * 5.09, 0.19, i * 1.66],
          [0.34, 0.38, 1.64],
          i % 2 ? cream : navy,
        );
        for (let j = 0; j < 3; j++)
          add(
            [side * (6.02 + 1.51 * j), 0.253, i * 1.66],
            [1.49, 0.09, 1.64],
            "#e8b475",
            "box",
            "wall",
          );
      }
      for (let i = 0; i < 8; i++) {
        const z = 11 - i * 7.8,
          ht = 8 + Math.floor(rand(i, side) * 4) * 3.6;
        const col = ["#ff9860", "#68cebb", "#ffce4e", "#fb7463", "#90c3ee"][
          (i + (side === 1 ? 3 : 0)) % 5
        ];
        add([side * 13.1, ht / 2, z], [8, ht, 7.65], col, "box", "wall");
        add([side * 13.1, ht, z], [8.54, 0.49, 7.79], cream);
        add([side * 9.01, 2.31, z], [0.24, 4, 6.69], navy);
        for (let j = -2; j <= 2; j++)
          add(
            [side * 8.85, 2.41, z + j * 1.24],
            [0.1, 3.6, 1.15],
            glass,
            "box",
            "glaze",
          );
        for (let f = 6; f < ht; f += 3.6) {
          for (let j = -1; j <= 1; j++) {
            add([side * 9.02, f, z + j * 2.23], [0.31, 2.47, 1.74], cream);
            add(
              [side * 8.8, f, z + j * 2.23],
              [0.16, 2.18, 1.46],
              j === 0 ? glass : navy,
              "box",
              "glaze",
            );
            add(
              [side * 8.62, f - 0.97, z + j * 2.23],
              [0.51, 0.21, 1.94],
              cream,
            );
          }
        }
        for (let j = -6; j <= 6; j++) {
          const stripe = j % 2 ? cream : i % 2 ? teal : clay;
          add(
            [side * 8.14, 4.13, z + j * 0.56],
            [2, 0.13, 0.56],
            stripe,
            "box",
            "plain",
            [0, 0, side * 0.33],
          );
          add([side * 7.23, 3.67, z + j * 0.56], [0.16, 0.44, 0.56], stripe);
        }
        if (i % 2 === 0) tree(side * 6.28, z, 0.8, 0.28);
        else {
          add([side * 5.63, 3.09, z], [0.14, 5.8, 0.14], navy);
          add([side * 4.87, 5.91, z], [1.67, 0.15, 0.16], navy);
          add([side * 4.06, 5.66, z], [0.74, 0.43, 0.74], gold, "pot");
          planter(side * 6.46, 0.29, z - 2.54, 1.25);
        }
      }
      for (let j = 0; j < 10; j++) {
        const x = side * (5 + j * 3.6),
          ht = 16 + rand(j, side) * 20;
        add([x, ht / 2, -51], [6, ht, 9], j % 2 ? "#5eb8cf" : "#5386a9", "box");
        for (let l = 1; l < ht / 2; l++)
          add([x, l * 2, -46.39], [5.86, 0.39, 0.29], "#b3ecfb", "box");
      }
    }
    add([0, 10, -38], [6.4, 20, 6.4], "#ffd06a");
    for (const y of [2, 11, 14, 19.9]) add([0, y, -38], [7, 0.59, 7], cream);
    add([0, 22, -38], [8, 5, 8], teal, "pot", "plain", [Math.PI, 0, 0]);
    add([0, 24.7, -38], [1.25, 1.25, 1.25], gold, "round");
    for (const [r, z, c] of [
      [4.9, -34.67, navy],
      [4.3, -34.42, cream],
    ] as const)
      add([0, 17, z], [r, 0.32, r], c, "disc", "plain", [Math.PI / 2, 0, 0]);
    for (let j = 0; j < 12; j++)
      add(
        [
          Math.sin((j * Math.PI) / 6) * 1.76,
          17 + Math.cos((j * Math.PI) / 6) * 1.76,
          -34.22,
        ],
        [0.15, 0.33, 0.1],
        navy,
        "box",
        "plain",
        [0, 0, (-j * Math.PI) / 6],
      );
    add([0, 17.71, -34.1], [0.21, 1.58, 0.15], navy);
    add(
      [0.52, 16.71, -34.08],
      [1.32, 0.22, 0.15],
      navy,
      "box",
      "plain",
      [0, 0, -0.49],
    );
    add([0, 0.2, -38], [15, 0.46, 15], cream, "disc");
    add([0, 0.46, -38], [14.37, 0.22, 14.37], "#4a9e4f", "disc");
    for (const side of [-1, 1]) {
      tree(side * 5, -37, 0.97, 0.56);
      add([side * 1.99, 6.36, -34.68], [0.28, 8, 0.29], cream);
    }
    add([0, 5.43, -34.66], [2.91, 5.65, 0.23], teal);
    add([0, 8.41, -34.54], [3.64, 0.59, 0.89], clay);
    for (let i = 0; i < 12; i++)
      add([0, 0.024, -22 - i * 0.39], [0.17, 0.032, 0.29], cream, "box");
    for (let i = 0; i < 17; i++)
      add(
        [(i - 8) * 1.04, 8.46 + Math.pow(i - 8, 2) * 0.024, -8],
        [1.17, 0.058, 0.05],
        navy,
        "box",
        "plain",
        [0, 0, (i - 8) * 0.046],
      );
    for (let i = 0; i < 17; i++)
      add(
        [(i - 8) * 1.04, 7.9 + Math.pow(i - 8, 2) * 0.024, -8],
        [0.94, 1.06, 0.08],
        [clay, cream, teal, gold][i % 4],
        "box",
      );
    function van(p: Pos, d: Pos, c: string) {
      const part = new T.Mesh(
        classic
          ? new T.BoxGeometry(...d)
          : new RoundedBoxGeometry(...d, 1, 0.075),
        new T.MeshStandardMaterial({
          color: c,
          roughness: classic ? 0.8 : 0.32,
        }),
      );
      part.castShadow = part.receiveShadow = true;
      part.position.set(...p);
      car.add(part);
    }
    van([0, 1.12, 0], [2.99, 1.29, 5.72], teal);
    van([0, 2.31, -0.31], [2.94, 1.58, 5.02], cream);
    van([0, 3.14, -0.31], [3.12, 0.25, 5.32], gold);
    van([0, 2.32, 2.24], [2.68, 1.16, 0.18], navy);
    van([0, 1.17, 2.88], [2.91, 0.25, 0.14], gold);
    van([0, 0.68, 2.96], [2.95, 0.28, 0.22], navy);
    for (const side of [-1, 1]) {
      van([side, 1.28, 2.98], [0.6, 0.39, 0.18], cream);
      for (let j = 0; j < 3; j++)
        van([side * 1.46, 2.33, -1.94 + j * 1.59], [0.14, 1.16, 1.37], navy);
      for (const z of [-1.75, 1.71]) {
        const tire = new T.Mesh(
          new T.CylinderGeometry(0.57, 0.57, 0.49, 24),
          new T.MeshStandardMaterial({ color: "#1b2030" }),
        );
        tire.rotation.z = Math.PI / 2;
        tire.position.set(side * 1.39, 0.57, z);
        car.add(tire);
        van([side * 1.64, 0.57, z], [0.1, 0.56, 0.56], cream);
      }
    }
    contact(0, 0.018, 0, 4.7, 8, car);
    scene.add(car);
  }
  for (const { shape, style, items } of groups.values()) {
    const batch = new T.InstancedMesh(
      shapes[shape],
      surface(style),
      items.length,
    );
    items.forEach(([matrix, color], i) => {
      batch.setMatrixAt(i, matrix);
      batch.setColorAt(i, color);
    });
    batch.castShadow = batch.receiveShadow = true;
    scene.add(batch);
  }
  return {
    draw(ctx: CanvasRenderingContext2D, shot: number, t: number) {
      function view(from: Pos, to: Pos, at: Pos, end: Pos) {
        cam.position.lerpVectors(
          new T.Vector3(...from),
          new T.Vector3(...to),
          t,
        );
        cam.lookAt(new T.Vector3(...at).lerp(new T.Vector3(...end), t));
      }
      if (shot === 0) view([10, 8, 31], [3, 5, 25], [0, 3.57, 1], [0, 3.52, 1]);
      if (shot === 1)
        view(
          [-1.9, 2.92, 13],
          [-1.05, 1.34, 10],
          [0.15, 0.14, 9.4],
          [1.37, 0.66, 6.58],
        );
      if (shot === 2)
        view(
          [3.15, 2.04, 4.71],
          [1.38, 1.65, 4.39],
          [0.78, 0.74, 1.75],
          [0.07, 1.04, 1.36],
        );
      if (shot === 3)
        view([-3.8, 9, 24], [-1.1, 3.54, 19], [0.25, 4.8, 2], [0.11, 4, 2]);
      car.position.set(1.93, 0, -9 + t * 12);
      sky.position.copy(cam.position);
      renderer.render(scene, cam);
      if (!city) renderer.shadowMap.autoUpdate = false;
      ctx.drawImage(renderer.domElement, 0, 0);
    },
    dispose() {
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
function Environment() {
  const canvas = useRef<HTMLCanvasElement>(null),
    stage = useRef<ReturnType<typeof make> | null>(null);
  const frame = useCurrentFrame(),
    { width, height, id } = useVideoConfig(),
    still = id === "Ground",
    shot = still ? frame : Math.floor(frame / 72),
    t = still ? 0.5 : (frame % 72) / 71,
    city = shot === 3;
  useLayoutEffect(() => {
    stage.current = make(width, height, city, id === "ToonWalk");
    return () => stage.current?.dispose();
  }, [city, width, height, id]);
  useLayoutEffect(
    () => stage.current!.draw(canvas.current!.getContext("2d")!, shot, t),
    [shot, t],
  );
  return <canvas width={width} height={height} ref={canvas} />;
}
registerRoot(() => (
  <>
    <Composition
      id="ToonWalk"
      component={Environment}
      durationInFrames={288}
      width={450}
      height={800}
      fps={30}
    />
    <Composition
      id="Ground"
      component={Environment}
      durationInFrames={4}
      width={720}
      height={1280}
      fps={30}
    />
    <Composition
      id="Walk"
      component={Environment}
      durationInFrames={288}
      width={450}
      height={800}
      fps={30}
    />
  </>
));
