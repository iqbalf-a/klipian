import * as T from "three";
import { colors, metal, type tailoring } from "./tailoring.ts";

type Finish = ReturnType<typeof tailoring> & {
  shell: T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>;
  fabric: (c: string, shape: [number, number][], z: number, thick?: number, round?: number) => void;
  band: (c: string, y?: number, h?: number, w?: number) => void;
  zip: (top: number, base: number, c: string, z?: number) => void;
  insetPockets: (c: string) => void;
  shirtCollar: (c: string) => void;
  pocket: (c: string, x: number, y: number, w: number, h: number) => void;
};
const sides = [-1, 1];

// Keep embellishments on the torso. The sleeve ends and the shirt follow the
// same joints as B11–20, even with the jackets open.
export function dressEveryday(
  id: number,
  { torso, shell, box, disc, seam, collar, fabric, band, zip, insetPockets, shirtCollar, pocket }: Finish,
) {
  const [body, sleeve, , , trim, inner] = colors[id - 1];
  function panel(color: string, x: number, y: number, w: number, h: number, z = 0.526, roll = 0) {
    box(torso, color, x, y, z, w, h, 0.035, 0.013, 0.003, roll);
  }
  function placket(c: string, button: string, n: number, top = 1.687, step = 0.22) {
    panel(c, 0, top - (step * n) / 2, 0.133, n * step, 0.55);
    for (let j = 0; j < n; j++) disc(0, top - step * (j + 0.58), 0.584, 0.032, button);
  }
  function vNeck(under: string, rib: string, tip: number) {
    fabric(
      under,
      [
        [-0.48, 1.78],
        [0.48, 1.78],
        [0, tip],
      ],
      0.515,
      0.016,
      0.009,
    );
    for (const s of sides) {
      fabric(
        rib,
        [
          [0, tip - 0.082],
          [s * 0.555, 1.748],
          [s * 0.447, 1.777],
          [0, tip + 0.086],
        ],
        0.551,
        0.023,
        0.009,
      );
    }
    collar(under, 0.075, 1.773).scale.y = 1.057;
  }
  function open(top: number, hem: number, width: number) {
    fabric(
      inner,
      [
        [-width, hem],
        [width, hem],
        [top, 1.756],
        [-top, 1.756],
      ],
      0.514,
      0.014,
      0.009,
    );
    collar(inner, 0.076, 1.774).scale.y = 1.05;
    for (const s of sides)
      fabric(
        trim,
        [
          [s * width, hem],
          [s * (width + 0.078), hem],
          [s * (top + 0.1), 1.758],
          [s * (top - 0.011), 1.761],
        ],
        0.546,
        0.022,
        0.01,
      );
  }
  // Project the cloth through the rounded front and back. Bands then continue
  // around the sides and cannot stick through the arm when the wearer moves.
  function pattern(draw: (ctx: CanvasRenderingContext2D) => void) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    const ctx = canvas.getContext("2d")!;
    ctx.setTransform(128, 0, 0, -128, 128, 256);
    ctx.fillStyle = body;
    ctx.fillRect(-1, 0, 2, 2);
    draw(ctx);
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    const pos = shell.geometry.getAttribute("position"),
      uv = shell.geometry.getAttribute("uv");
    for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) + 1) / 2, (pos.getY(i) + shell.position.y) / 2);
    shell.material = shell.material.clone();
    shell.material.color.set("#ffffff");
    shell.material.map = map;
  }
  function stripe(...bands: [string, number, number][]) {
    pattern((ctx) => {
      for (const [color, y, h] of bands) {
        ctx.fillStyle = color;
        ctx.fillRect(-1, y - h / 2, 2, h);
      }
    });
  }
  function neck(c: string, r = 0.081) {
    collar(c, r, 1.767).scale.y = 1.052;
  }
  switch (id) {
    case 21: // Piqué polo
      placket(inner, trim, 2);
      shirtCollar(trim);
      break;
    case 22:
      vNeck(inner, trim, 1.11);
      placket(trim, inner, 3, 1.072, 0.247);
      band(trim, 0.315, 0.146);
      for (const s of sides) pocket(body, 0.52 * s, 0.649, 0.356, 0.305);
      break;
    case 23:
      neck(trim);
      pattern((ctx) => {
        ctx.fillStyle = sleeve;
        for (const s of sides) {
          ctx.beginPath();
          ctx.moveTo(0.295 * s, 1.84);
          ctx.lineTo(s, 1.84);
          ctx.lineTo(s, 0.967);
          ctx.fill();
        }
      });
      band(body, 0.322, 0.165);
      break;
    case 24:
      vNeck(sleeve, trim, 1.2);
      for (const s of sides) seam(inner, 0.013, [s * 0.497, 1.748, 0.592], [s * 0.265, 1.481, 0.593], [0, 1.179, 0.599]);
      band(trim, 0.155, 0.143, 1.968);
      break;
    case 25:
      neck(body);
      pocket(trim, 0.454, 1.174, 0.391, 0.375);
      panel(inner, 0.566, 1.301, 0.064, 0.104, 0.61);
      break;
    case 26:
      for (const s of sides) {
        fabric(
          trim,
          [
            [0, 1.5],
            [0.193 * s, 1.779],
            [0.61 * s, 1.766],
            [0.574 * s, 1.488],
            [0.316 * s, 1.417],
          ],
          0.525,
          0.027,
        );
        panel(inner, 0.104 * s, 1.261, 0.111, 0.357, 0.578, 0.364 * s);
      }
      disc(0, 1.435, 0.602, 0.081, inner);
      band(body);
      break;
    case 27:
      placket(body, inner, 5, 1.694, 0.299);
      shirtCollar(body);
      pocket(body, 0.467, 1.056, 0.34, 0.341);
      disc(0.467, 1.145, 0.606, 0.025, inner);
      break;
    case 28:
      neck(trim, 0.124);
      band(trim);
      for (const s of sides) {
        seam(inner, 0.032, [s * 0.016, 1.087, 0.552], [s * 0.53, 1.25, 0.545], [s * 0.823, 1.465, 0.454]);
      }
      zip(1.743, 0.272, metal, 0.581);
      insetPockets(trim);
      break;
    case 29:
      neck(inner);
      stripe([trim, 1.347, 0.105], [trim, 1.052, 0.105], [trim, 0.757, 0.105]);
      break;
    case 30: // Dungarees over a short sleeve tee
      pattern((ctx) => {
        ctx.fillStyle = sleeve;
        ctx.fillRect(-1, 1.256, 2, 0.744);
        ctx.fillStyle = body;
        for (const s of sides) ctx.fillRect(s * 0.526 - 0.102, 1.227, 0.204, 0.773);
      });
      neck(sleeve);
      for (const s of sides) {
        panel(body, s * 0.526, 1.396, 0.203, 0.336, 0.525);
        disc(s * 0.526, 1.313, 0.56, 0.051, inner);
      }
      pocket(trim, 0, 1.015, 0.616, 0.447);
      band(trim, 0.279, 0.101, 1.949);
      break;
    case 31:
      neck(trim, 0.096);
      placket(trim, inner, 3, 1.683, 0.158);
      band(trim, 0.288, 0.102);
      break;
    case 32:
      neck(trim, 0.106);
      panel(trim, 0.477, 1.245, 0.163, 0.064);
      break;
    case 33:
      open(0.291, 0.111, 0.383);
      shirtCollar(body);
      for (let j = 0; j < 3; j++) disc(-0.368 - j * 0.019, 1.118 - j * 0.343, 0.588, 0.026, inner);
      break;
    case 34:
      neck(inner, 0.12);
      band(trim, 0.32, 0.22);
      for (const s of sides)
        seam(trim, 0.019, [s * 0.434, 1.698, 0.51], [s * 0.554, 1.533, 0.54], [s * 0.839, 1.434, 0.466]);
      break;
    case 35:
      vNeck(inner, trim, 1.03);
      shirtCollar(inner);
      placket(trim, inner, 3, 1.012, 0.238);
      band(trim, 0.32, 0.161);
      insetPockets(trim);
      break;
    case 36:
      stripe([trim, 1.55, 0.714]);
      box(torso, trim, 0, 1.737, 0, 1.294, 0.27, 1.109, 0.132, 0.01);
      zip(1.8, 1.134, inner, 0.578);
      pocket(body, 0, 0.715, 0.974, 0.434);
      panel(trim, 0, 0.908, 0.998, 0.105, 0.588);
      band(trim);
      break;
    case 37:
      stripe([trim, 1.008, 0.348]);
      placket(body, trim, 2, 1.74, 0.194);
      shirtCollar(trim);
      band(body, 0.294, 0.132);
      break;
    case 38:
      open(0.254, 0.264, 0.202);
      for (const s of sides) {
        pocket(body, s * 0.562, 0.696, 0.382, 0.405);
        disc(s * 0.565, 0.835, 0.606, 0.025, metal);
      }
      pocket(trim, 0.551, 1.297, 0.311, 0.266);
      break;
    case 39:
      neck(trim, 0.107);
      band(trim);
      stripe([inner, 1.116, 0.148], [trim, 0.99, 0.07]);
      break;
    case 40:
      neck(trim);
      for (const s of sides) {
        fabric(
          inner,
          [
            [s * 0.055, 1.734],
            [s * 0.437, 1.78],
            [s * 0.563, 1.641],
            [s * 0.511, 1.48],
            [s * 0.239, 1.41],
            [s * 0.089, 1.485],
          ],
          0.541,
          0.024,
          0.027,
        );
      }
      placket(body, inner, 4, 1.448, 0.293);
      break;
  }
}
