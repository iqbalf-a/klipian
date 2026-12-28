import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { Avatar15 } from "../r15.ts";
import type { CharacterDef } from "../types.ts";

export type XYZ = [number, number, number];
const curve = (p: XYZ) => new T.Vector3(...p);
export const metal = "#c3c7cb";
export const colors = [
  // Body, sleeves, pants, sneakers, detail, contrast. B01 through B40.
  "303342 333646 868c9b 1d2231 43e6ef eaf7ff",
  "a71631 f6ecd8 252437 b62234 fff5dc 331e2b",
  "f1f3f5 ecf0f7 222c51 3855c7 2553da 1c223c",
  "302c46 1d192b 45415c 211b32 c292ff 8360ce",
  "222233 212030 282835 2b2631 ef2838 f9be64",
  "128581 1a938c e4dccc 184046 fff6cb 153340",
  "ef6323 e9571a 353540 e06125 ffe6b6 24232a",
  "142443 18294c 21273c 25212d f8bf55 f7efd2",
  "ebe8df 171721 354052 171721 9c30ec 1b1a2c",
  "33548a 345387 b89b79 484056 ffbb33 fef4e4",
  "788291 788291 242839 e5e6e6 606b7b f8f5ea",
  "222530 252833 7b96ad 202431 151924 f3f1e9",
  "2553ab 2553ab d4cebf 222738 1c408a ebf2fb",
  "eeeae0 282932 383f4e 22242d 272a36 eeeae0",
  "9c283f 9c283f 222531 e3e1dc 7e2036 e4dcd9",
  "547369 547369 2b3339 f4f2e6 46645a f8f3e5",
  "202d4b e7dfce 495472 21283c 1a2337 f2e7ce",
  "d9c2a0 d9c2a0 544137 e6dbcd bfa27b f4ede2",
  "466589 466589 292533 2c2735 3c5979 242534",
  "22232e 22232e 95928f 232530 191922 ccced3",
  "226157 226157 dfc5a0 f6ecd8 f9eacc 163e3c",
  "ce5665 ce5665 4e6687 f4e7cf b03e51 fff0dd",
  "fff0d0 ac3e2c 2c3948 a8332a 91372d d1794f",
  "527ab2 f6f2e8 393749 603636 314f83 fff5df",
  "f09031 f09031 435369 242838 c4542d ffe5bb",
  "e6efef e6efef 2b4861 512d35 426182 913947",
  "d6bb91 d6bb91 524036 704532 b28a62 fff7e0",
  "733366 943f76 2f253f ece0cd 43244d f8dabf",
  "254473 254473 e4c9a1 b75337 f5e6c8 dd7047",
  "476691 f3c75a 476691 722831 2b476f f2c477",
  "747a42 747a42 473b36 eadeca 42452a f3d99a",
  "f4e4c6 f4e4c6 486287 bc3545 ba2944 eb9963",
  "26968f 26968f e0c99f f4eadd 156567 fff4cf",
  "aa93d3 aa93d3 423956 f3e6db 79619e fff4e3",
  "8c4733 8c4733 303949 4c3030 643427 f3dec0",
  "e79c28 184c50 343341 e5a031 184c50 fff0ce",
  "852938 852938 c9b89c 422534 f4e6c7 352641",
  "bb965d 37384a 49454b e9d7bd 957043 f8ecce",
  "407855 407855 343c51 f5e8d1 275340 e5c675",
  "25897b 25897b 493742 f2e6cf 15605a fbf2da",
].map((row) => row.split(" ").map((c) => "#" + c));

export const shortSleeves = (id: number) => [16, 21, 24, 25, 27, 30, 32, 33, 40].includes(id);

export function clothing(id: number): Pick<CharacterDef, "outfit" | "pantsStripe"> {
  const [shirt, sleeve, pants, shoes, accent, contrast] = colors[id - 1];
  return {
    pantsStripe: [1, 3, 6, 8].includes(id) ? (id === 1 ? shirt : id === 8 ? accent : contrast) : undefined,
    outfit: {
      torso: { kind: "plain", color: shirt },
      sleeves: { color: sleeve, length: shortSleeves(id) ? 0.46 : 1 },
      legs: { color: pants, shoes },
    },
  };
}

// Share materials within one avatar, never across different actors.
export function tailoring(avatar: Avatar15, plain: boolean) {
  const rig = avatar.wardrobeAnchors();
  const torso = rig.torso;
  const cloth = new Map<string, T.MeshStandardMaterial>();
  const material = (color: string) => {
    if (!cloth.has(color))
      cloth.set(
        color,
        new T.MeshStandardMaterial({
          color,
          roughness: color === metal ? 0.36 : plain ? 0.78 : 0.68,
          metalness: color === metal ? 0.48 : 0,
        }),
      );
    return cloth.get(color)!;
  };
  const shadow = new T.MeshBasicMaterial({ color: "#17151f", side: T.BackSide });
  function add(parent: T.Object3D, geo: T.BufferGeometry, c: string, x: number, y: number, z: number, ink = 0) {
    const m = new T.Mesh(geo, material(c));
    m.castShadow = m.receiveShadow = true;
    m.position.set(x, y, z);
    parent.add(m);
    if (ink) {
      const outline = geo.clone(),
        p = outline.getAttribute("position"),
        n = outline.getAttribute("normal");
      for (let i = 0; i < p.count; i++)
        p.setXYZ(i, p.getX(i) + ink * n.getX(i), p.getY(i) + ink * n.getY(i), p.getZ(i) + ink * n.getZ(i));
      m.add(new T.Mesh(outline, shadow));
    }
    return m;
  }
  function box(
    parent: T.Object3D,
    c: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0.032,
    edge = 0.008,
    roll = 0,
  ) {
    const m = add(parent, new RoundedBoxGeometry(w, h, d, 3, r), c, x, y, z, edge);
    m.rotation.z = roll;
    return m;
  }
  function disc(x: number, y: number, z: number, r: number, c: string) {
    const m = add(torso, new T.CylinderGeometry(r, r, 0.018, 18), c, x, y, z, 0.004);
    m.rotation.x = Math.PI / 2;
    return m;
  }
  function seam(c: string, r: number, ...pts: XYZ[]) {
    return add(torso, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(curve)), 28, r, 8), c, 0, 0, 0, plain ? 0.002 : 0.003);
  }
  function collar(c: string, r: number, y: number) {
    const m = add(torso, new T.TorusGeometry(0.51, r, 12, 48), c, 0, y, -0.016, 0.012);
    m.rotation.x = Math.PI / 2;
    m.scale.set(1.09, 0.9, 1);
    return m;
  }

  return { rig, torso, material, add, box, disc, seam, collar };
}
