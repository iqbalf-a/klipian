import * as T from "three";
import {
  group,
  type Kit,
  pi,
  tau,
  sin,
  cos,
  ink,
  red,
  blue,
  paper,
} from "./art.ts";
import { createCity } from "../../src/blocky/city.ts";
import { createCityLife } from "../../src/blocky/cityLife.ts";
import { canvasTex, hash } from "../../src/blocky/lowpoly.ts";
import { glow } from "../../src/blocky/outdoor.tsx";

export function lands(p: T.Group, k: Kit, c: ReturnType<typeof createCity>) {
  const { box, oval, ring, cyl, line, label, chrome } = k,
    town = group(p),
    road = c.solid("concrete", "#505568"),
    walk = c.solid("tiles", "#efdfca");
  const life = createCityLife(c, {
    area: [-114, 114, -103, 110],
    clear: [[-32, 32, -21, 23]],
    seed: 265,
    people: 54,
  });
  town.add(life.root);
  box(town, road, 0, -0.17, 0, 73, 0.34, 52);
  for (const s of [-1, 1]) {
    box(town, walk, 0, 0.068, 14.3 * s, 63, 0.139, 5.2);
    for (let i = 0; i < 34; i++)
      box(
        town,
        i % 2 ? ink : paper,
        i * 1.9 - 31,
        0.108,
        11.7 * s,
        1.897,
        0.216,
        0.3,
      );
    for (let i = 0; i < 6; i++) {
      const x = i * 10.6 - 26.5;
      town.add(
        c.building(
          [x, 0.126, s > 0 ? 33 : -20.6],
          s > 0 ? pi : 0,
          i + (s > 0 ? 3 : 8),
          { floors: [3, 2, 2, 1, 3, 4][i], w: 10.5, shop: true },
        ),
      );
      if (i !== 3)
        town.add(c.tree([x + 3, 0.17, s > 0 ? 28 : -13.5], 0.77, i + 6));
    }
    for (let i = 0; i < 8; i++) {
      box(town, paper, s * (4 + i * 3.62), 0.012, 8.46, 2.3, 0.022, 0.114);
      box(town, "#ffeea6", s * (1.941 + i * 3.84), 0.012, 0, 0.103, 0.018, 6.3);
    }
    for (let i = 0; i < 8; i++)
      box(town, paper, s * 8.33, 0.019, i * 0.64 - 10.82, 3.234, 0.023, 0.325);
    for (let i = 0; i < 4; i++) {
      let x = -18 + 12 * i,
        z = s > 0 ? 25 : -11.9;
      cyl(town, ink, x, 2.92, z, 0.093, 5.67);
      cyl(town, ink, x, 0.553, z, 0.202, 0.877);
      line(town, ink, [x, 5.59, z], [x, 6.03, z - s * 1.44], 0.111);
      box(
        town,
        k.glow("#ffdb84", 1.69),
        x,
        5.92,
        z - s * 1.447,
        0.41,
        0.18,
        0.92,
        0.061,
      );
    }
  }
  const row = group(town, -2.381, 0, -2.477);
  cyl(row, chrome, 0, 2.03, 0, 0.094, 4.06);
  box(row, blue, 0, 3.7, 0, 1.531, 1.253, 0.206, 0.077);
  label(row, "P • C", 0, 3.68, 0.104, 1.411, 0.93, blue, paper, true);
  const garage = group(town, 0, 0, -2.51);
  box(garage, c.solid("brick", "#cc6f4f"), 0, 3.01, -2.32, 10.4, 6.021, 4.56);
  box(garage, ink, 0, 2.063, 0.155, 4.92, 4.131, 0.42);
  box(garage, c.solid("planks", "#735642"), 0, 0.194, 0.41, 4.74, 0.342, 0.2);
  for (let i = 0; i < 9; i++)
    box(
      garage,
      i % 2 ? "#655c60" : "#444453",
      -1.97 + i * 0.476,
      2,
      0.37,
      0.09,
      3.51,
      0.035,
    );
  box(garage, paper, 0, 4.382, 0.249, 5.486, 0.376, 0.633, 0.045);
  const gate = group(garage, -2.395, 0, 0.552);
  box(gate, "#06888e", 2.398, 2.059, 0, 4.812, 4.107, 0.162, 0.066);
  for (let i = 0; i < 11; i++)
    box(
      gate,
      "#31ada9",
      2.4,
      0.183 + i * 0.363,
      0.093,
      4.74,
      0.077,
      0.105,
      0.022,
    );
  box(gate, k.brass, 4.116, 2.442, 0.19, 0.435, 0.627, 0.127, 0.045);
  cyl(gate, ink, 4.116, 2.511, 0.266, 0.089, 0.041, "z");
  box(gate, ink, 4.116, 2.396, 0.258, 0.082, 0.209, 0.041);
  box(gate, chrome, 3.56, 2.454, 0.238, 0.59, 0.126, 0.167, 0.046);
  for (const s of [-1, 1]) {
    box(
      garage,
      c.solid("roof", "#af4527"),
      0,
      6.849,
      -2.532 + s * 1.613,
      11.16,
      0.28,
      3.89,
    ).rotation.x = s * 0.441;
    box(garage, ink, 3.689 * s, 2.776, 0.12, 1.45, 2.08, 0.23);
    box(
      garage,
      k.glow("#ffcf80", 0.78),
      3.689 * s,
      2.794,
      0.243,
      1.293,
      1.926,
      0.07,
    );
    box(garage, ink, 3.689 * s, 2.794, 0.295, 0.095, 1.948, 0.07);
  }
  const rooftop = group(town);
  box(rooftop, c.solid("brick", "#b46440"), 0, -2.43, 0, 11, 4.8, 6.4);
  for (const s of [-1, 1])
    box(
      rooftop,
      c.solid("roof", "#d4633b"),
      0,
      0.643,
      s * 1.667,
      11.81,
      0.252,
      3.837,
    ).rotation.x = s * 0.418;
  cyl(rooftop, ink, -2.52, 2.324, -0.45, 0.059, 2.78);
  for (let j = 0; j < 3; j++)
    box(
      rooftop,
      chrome,
      -2.52,
      3.651 - 0.28 * j,
      -0.45,
      1.06 + 0.27 * j,
      0.042,
      0.04,
    );
  const loot = group(rooftop);
  for (let i = 0; i < 8; i++) {
    const obj = group(
      loot,
      i * 0.736 - 2.21,
      1.627 - 0.126 * (i % 3),
      0.19 + 0.375 * (i % 3),
    );
    obj.rotation.set(0.43, 0.529 * i, 0.19 * sin(i * 4));
    if (i % 3 === 0) {
      box(obj, chrome, 0, 0, 0, 0.422, 0.347, 0.231, 0.054);
      ring(obj, chrome, 0, 0.178, 0, 0.144, 0.027);
      cyl(obj, ink, 0, -0.04, 0.115, 0.05, 0.01, "z");
    } else if (i % 3 === 1) {
      cyl(obj, chrome, 0, 0, 0, 0.23, 0.443, "y", 0.261);
      ring(obj, chrome, 0.227, 0, 0, 0.151, 0.05);
      cyl(obj, ink, 0, 0.221, 0, 0.224, 0.013);
    } else {
      oval(obj, chrome, 0, 0.246, 0, 0.184, 0.257, 0.059);
      cyl(obj, chrome, 0, -0.269, 0, 0.045, 0.711);
      obj.rotation.z = 1.26;
    }
  }
  const plaza = group(town);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      box(
        plaza,
        "#26769c",
        s * (3.55 + i * 0.544),
        0.613,
        -2,
        0.48,
        1.24,
        1.281,
        0.043,
      );
      box(plaza, paper, s * (3.55 + i * 0.544), 1.336, -2, 0.48, 0.203, 1.293);
    }
    cyl(plaza, chrome, s * 3.501, 3.262, -2, 0.067, 6.51);
    box(
      plaza,
      s > 0 ? blue : red,
      s * 3.51,
      5.337,
      -2,
      0.897,
      2.386,
      0.105,
      0.033,
    );
  }
  const moon = group(p);
  box(moon, c.solid("plaster", "#b3a4c0"), 0, -0.158, 0, 188, 0.31, 164);
  for (let i = 0; i < 96; i++) {
    let x = hash(i, 21, 719) * 82 - 41,
      z = hash(i, 13, 719) * 42 - 29;
    if (Math.abs(x) < 9.7 && Math.abs(z) < 5.2) continue;
    const r = 0.063 + hash(i, 67, 719) ** 4 * 0.626;
    let rock = k.mesh(
      moon,
      i % 2 ? "#70698b" : "#9598ae",
      new T.DodecahedronGeometry(r),
      x,
      r * 0.24,
      z,
    );
    rock.scale.y = 0.557;
  }
  for (let i = 0; i < 28; i++) {
    const x = i * 3.6 - 50,
      z = -20 - 6 * hash(i, 3, 719),
      r = 2.24 + hash(i, 63, 719) * 3;
    const mountain = k.mesh(
      moon,
      i % 2 ? "#646287" : "#8583a2",
      new T.DodecahedronGeometry(r),
      x,
      -1,
      z,
    );
    mountain.scale.y = 0.67 + hash(i, 113, 719);
    mountain.rotation.y = i;
    if (i % 3 === 0) {
      const base = group(moon, x, 0, -12 - 2 * hash(i, 2, 719));
      base.scale.setScalar(0.54 + 0.68 * hash(i, 9, 719));
      cyl(base, chrome, 0, 1.5, 0, 2.561, 3);
      oval(base, "#28a2cd", 0, 3, 0, 2.541, 1.74, 2.541);
      ring(base, k.glow("#55fbff"), 0, 3, 0, 2.534, 0.083, "y");
      for (let j = -2; j <= 2; j++)
        box(
          base,
          k.glow("#ffd089", 1.28),
          j * 0.811,
          1.62,
          Math.sqrt(6.6 - (j * 0.811) ** 2),
          0.39,
          0.574,
          0.1,
          0.043,
        ).rotation.y = 0.341 * j;
      cyl(base, chrome, 0, 5.124, 0, 0.055, 2);
      oval(base, k.glow("#ff4936"), 0, 6.14, 0, 0.146);
    }
  }
  for (let i = 0; i < 9; i++) {
    const x = i * 4.63 - 19.31,
      z = -6.655 - hash(i, 15, 719) * 3.67;
    ring(
      moon,
      "#9385aa",
      x,
      0.004,
      z,
      0.7 + hash(i, 34, 719),
      0.14,
      "y",
    ).scale.z = 0.566;
  }
  const message = k.panel(moon, 0, 0.021, 0, 14.8, 6.36, (g, w, h) => {
    g.textAlign = "center";
    g.font = "1000 143px Arial";
    g.lineJoin = "round";
    for (let j = 0; j < 2; j++) {
      const word = ["BALIKIN", "TEROPONGKU!"][j],
        y = 163 + j * 184;
      g.strokeStyle = "#e7e0db";
      g.lineWidth = 14;
      g.strokeText(word, w / 2, y + 6, w * 0.93);
      g.strokeStyle = "#605778";
      g.lineWidth = 9;
      g.strokeText(word, w / 2, y, w * 0.93);
      g.fillStyle = "#302c4d";
      g.fillText(word, w / 2, y, w * 0.93);
    }
  });
  message.rotation.x = -pi / 2;
  return { moon, message, town, life, row, garage, gate, rooftop, loot, plaza };
}
// A hand-painted equirectangular atlas. Build the craters and shorelines once, light the sphere in 3D.
export function globe(p: T.Group, earth: boolean) {
  const map = canvasTex(1536, 768, (g, w = 1536, h = 768) => {
    const im = g.createImageData(w, h);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        let a = (x * tau) / w,
          b = (y * pi) / h;
        let e =
          sin(5 * a + 3 * b + sin(9 * b)) +
          sin(11 * b - 3 * a + sin(13 * a)) +
          cos(8 * a - 16 * b) +
          0.42 * sin(21 * a - 24 * b + cos(23 * b)) +
          0.18 * sin(61 * a + 43 * b);
        const cloud =
          sin(
            27 * b +
              6 * sin(3 * a + 2 * b) +
              2 * sin(19 * a) +
              0.54 * sin(48 * b),
          ) +
          sin(8 * a - 18 * b) +
          0.49 * cos(49 * b - 23 * a);
        const c = earth
          ? b < 0.231 || b > 2.84
            ? [204, 246, 255]
            : e > 0.45
              ? [53 + 32 * e, 173 + 16 * e, 47 + 9 * e]
              : e > 0.31
                ? [70, 224, 208]
                : [4, 54 + 10 * e, 170 + 13 * e]
          : [207 + 15 * e, 193 + 17 * e, 178 + 16 * e];
        const l = earth
          ? Math.min(0.87, Math.max(0, (cloud - 0.92) * 0.92))
          : 0;
        let at = (y * w + x) * 4;
        for (let j = 0; j < 3; j++)
          im.data[at + j] = c[j] * (1 - l) + 245 * l + hash(x, y, 719) * 11;
        im.data[at + 3] = 255;
      }
    g.putImageData(im, 0, 0);
    if (!earth)
      for (let i = 0; i < 900; i++) {
        let x = hash(i, 1, 719) * w,
          y = hash(i, 4, 719) * h,
          r = 1 + hash(i, 7, 719) ** 5 * 23;
        g.fillStyle = "#eae0de";
        g.beginPath();
        g.arc(x, y + r * 0.16, r, 0, tau);
        g.fill();
        g.fillStyle = "#948998";
        g.beginPath();
        g.arc(x, y, r, 0, tau);
        g.fill();
        g.fillStyle = "#bdb7be";
        g.beginPath();
        g.arc(x + r * 0.092, y + r * 0.152, r * 0.85, 0, tau);
        g.fill();
      }
  });
  const body = group(p),
    orb = new T.Mesh(
      new T.SphereGeometry(1, 80, 48),
      new T.MeshStandardMaterial({
        map,
        emissiveMap: map,
        emissive: earth ? 0x262626 : 0x565656,
        fog: false,
      }),
    );
  body.add(orb);
  const rim = glow(earth ? "#379aff" : "#ffce84", 0.32);
  rim.scale.setScalar(3.28);
  body.add(rim);
  const shell = new T.Mesh(
    orb.geometry,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        "varying float r;void main(){vec4 v=modelViewMatrix*vec4(position,1.);r=1.-max(0.,dot(normalize(-v.xyz),normalize(normalMatrix*normal)));gl_Position=projectionMatrix*v;}",
      fragmentShader:
        "varying float r;void main(){gl_FragColor=vec4(" +
        (earth ? "0.13,0.68,1." : "1.,0.77,0.51") +
        ",pow(max(r,0.),2.8));}",
    }),
  );
  shell.scale.setScalar(1.002);
  body.add(shell);
  return { body, orb, rim };
}
