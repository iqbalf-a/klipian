import * as T from "three";
import { W, crack, gate, loc, open, radius, ramp, rise, sat, stop, sunAt, type V } from "./cast.ts";
import { box, ring, group, mesh, steel, light, gem, halo, wire, tau, rand, flecks } from "./forms.ts";
import { sovereign } from "./sovereign.ts";
const vertexShader = `varying vec3 p;varying vec3 v;
 void main(){p=position;vec4 pt=modelViewMatrix*vec4(position,1.);v=normalize(normalMatrix*normal);gl_Position=projectionMatrix*pt;}`;
const noise = `
 varying vec3 p;varying vec3 v;uniform float time;
 float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+1.),f.x),f.y),f.z);}
 float fb(vec3 a){return .53*n(a)+.26*n(a*2.07)+.13*n(a*4.15)+.08*n(a*8.23);}
`;
function plasma(parent: T.Group) {
  const g = group(parent),
    uni = { time: { value: 0 }, split: { value: 0 }, burn: { value: 0 } };
  const skin = new T.ShaderMaterial({
    vertexShader,
    uniforms: uni,
    fragmentShader:
      noise +
      `
 uniform float split,burn;
 void main(){
 vec3 a=normalize(p);float edge=pow(1.-max(0.,v.z),2.);
 float flow=fb(a*4.3+vec3(.03*time,0,0));float f=fb(a*13.+flow*3.+vec3(0,time*.09,0));
 float gran=fb(a*72.+f*3.);float e=f+.31*gran;
 vec3 c=mix(vec3(.062,.002,.008),vec3(.88,.024,.003),smoothstep(.36,.69,e));
 c=mix(c,vec3(2.92,.304,.012),smoothstep(.67,.89,e))*(.48+.75*gran);
 c+=vec3(2.58,.48,.014)*(edge+smoothstep(.81,.9,e))+.13*vec3(1.,.09,.02)*flow;
 float seam=abs(a.x+.29*(fb(a*6.)-.48)+.24*sin(a.y*6.)+.07*sin(a.y*21.));
 float branch=abs(abs(a.y+.9*a.x+.14*sin(a.x*12.))-.47+.26*(fb(a*11.)-.5));
 float dist=min(seam,branch+.04*(1.-burn));
 if(dist<split)discard;
 c+=vec3(5.,2.35,.27)*burn*exp(-max(0.,dist-split)*43.);
 gl_FragColor=vec4(c,1.);}`,
  });
  mesh(g, new T.SphereGeometry(1, 128, 96), skin);
  const rim = light("#ff7b18", 2.2),
    flares = group(g);
  for (let j = 0; j < 64; j++) {
    const a = group(flares);
    a.rotation.set(0.42 * Math.sin(j * 1.2), 0.38 * Math.cos(j * 2.7), (j * tau) / 64);
    const h = 0.03 + 0.13 * rand(j);
    wire(
      a,
      rim,
      [
        [-0.056, 0.96, 0],
        [-0.036, 1 + h, 0],
        [0.02, 1 + 0.55 * h, 0.035],
        [0.084, 0.97, 0],
      ],
      0.003 + 0.009 * rand(j + 28),
    );
  }
  const corona = halo(g, "#ff4512", 3.5, 0, 0, -0.39, 0.55);
  return {
    g,
    corona,
    update(t: number, p: V, r: number, burn = 0, split = 0) {
      g.position.set(...p);
      g.scale.setScalar(r);
      uni.time.value = t;
      uni.burn.value = burn;
      uni.split.value = split;
      flares.rotation.z = t * 0.042;
      flares.scale.setScalar(1 + 0.009 * Math.sin(t * 7));
      g.rotation.y = 0.07 * Math.sin(t * 0.5);
    },
  };
}
function planet(parent: T.Group, earth: boolean, color: string) {
  const g = group(parent);
  const mat = new T.ShaderMaterial({
    vertexShader,
    uniforms: { time: { value: 0 }, color: { value: new T.Color(color) }, earth: { value: earth ? 1 : 0 } },
    fragmentShader:
      noise +
      `
 uniform vec3 color;uniform float earth;
 void main(){vec3 d=normalize(p);float f=fb(d*3.4+1.3);float cl=fb(d*11.+f*2.);
 vec3 c=mix(color*.27,color*1.3,.39+.31*sin(d.y*23.+cl*5.)+.32*cl);
 if(earth>.5){c=mix(vec3(.009,.085,.42),mix(vec3(.03,.29,.14),vec3(.47,.46,.16),smoothstep(.45,.7,cl)),smoothstep(.486,.52,f));c=mix(c,vec3(.82,.89,1.),smoothstep(.52,.75,fb(d*12.+1.9*f)));}
 gl_FragColor=vec4(c*(.11+1.57*max(0.,dot(v,normalize(vec3(-.55,.55,.56)))))+vec3(.18,.43,.7)*pow(1.-max(v.z,0.),3.),1.);}`,
  });
  mesh(g, new T.SphereGeometry(1, 64, 48), mat);
  return g;
}
export function door(parent: T.Group) {
  const g = group(parent),
    brass = steel("#ffae53", 0.27, 0.52),
    hot = light("#ffbb46", 2.15),
    blue = light("#40fff6", 1.9),
    dial = group(g);
  const throat = mesh(
    g,
    new T.CircleGeometry(1, 96),
    new T.ShaderMaterial({
      vertexShader,
      uniforms: { time: { value: 0 } },
      fragmentShader:
        noise +
        `
 void main(){float r=length(p.xy);float a=atan(p.y,p.x)+5.*r-time*.56;vec3 q=vec3(cos(a),sin(a),r*4.);float f=fb(q*2.+time*.22);
 vec3 col=mix(vec3(.011,.007,.085),vec3(.23,.04,.56),f)+vec3(.04,.74,1.6)*smoothstep(.4,.82,f)*(.24+r);
 col+=vec3(.26,1.4,2.4)*smoothstep(.84,1.,r)+vec3(2.,.98,.35)*pow(max(0.,sin(13.*a+21.*r+f*4.)),21.)*r;
 gl_FragColor=vec4(col,1.);}`,
    }),
    0,
    0,
    -0.035,
  );
  for (const [i, r] of [0.85, 0.99, 1.07, 1.17].entries())
    ring(g, [blue, hot, brass, blue][i], 0, 0, 0, r, i === 1 ? 0.038 : 0.012);
  for (let i = 0; i < 60; i++) {
    const a = group(dial);
    a.rotation.z = (tau * i) / 60;
    box(a, i % 5 ? hot : brass, 0, 1.09, 0, 0.035, i % 5 ? 0.09 : 0.27, 0.08);
    if (!(i % 5)) gem(a, blue, 0, 1.22, 0, 0.066);
  }
  return {
    g,
    turn(t: number) {
      throat.material.uniforms.time.value = t;
      dial.rotation.z = t * 0.31;
    },
  };
}
export function heavens(scene: T.Group, soft: T.Object3D[]) {
  const king = sovereign(scene),
    sun = plasma(scene),
    earth = planet(scene, true, "#2288ff"),
    moon = planet(scene, false, "#f7e7c2");
  const gates = door(scene),
    nebula = mesh(
      scene,
      new T.SphereGeometry(530, 48, 32),
      new T.ShaderMaterial({
        side: T.BackSide,
        depthWrite: false,
        vertexShader,
        uniforms: { time: { value: 0 } },
        fragmentShader:
          noise +
          `
 void main(){vec3 a=normalize(p);float f=fb(a*4.6+2.);float d=fb(a*12.+f*3.);
 float band=exp(-abs(a.y+.36*a.x+.51*(f-.4))*4.);
 vec3 col=vec3(.003,.003,.027)+mix(vec3(.063,.007,.19),vec3(.008,.22,.33),f)*d*1.5;
 col+=vec3(.39,.05,.26)*band*pow(d*1.53,3.);
 col+=vec3(.04,.31,.65)*smoothstep(.56,.82,d)*band;
 gl_FragColor=vec4(col,1.);}`,
      }),
    );
  nebula.renderOrder = -6;
  const specs = group(scene),
    stars = flecks(specs, light("#fff6dc", 2.8), 3300, new T.OctahedronGeometry(1));
  stars((i, o) => {
    const a = rand(i) * tau,
      h = rand(i + 7000) * 2 - 1,
      r = Math.sqrt(1 - h * h);
    o.position.set(Math.sin(a) * r, h, Math.cos(a) * r).multiplyScalar(110 + 210 * rand(i + 8000));
    o.scale.setScalar(0.045 + 0.45 * rand(i + 9900) ** 6);
  });
  const system = group(scene),
    orbs = ["#eeb088", "#e9c37b", "#38a7e4", "#ed5a31", "#ee995f", "#f3dd93", "#69dfda", "#365bdd"].map((c, i) => {
      const r = 3 + i * 1.94,
        g = group(system),
        p = planet(g, i === 2, c);
      p.position.x = r;
      p.scale.setScalar([0.48, 0.68, 0.77, 0.51, 1.51, 1.31, 0.96, 0.92][i]);
      if (i === 5) ring(p, light("#ffe5af", 1.4), 0, 0, 0, 1.55, 0.16).rotation.x = 1.26;
      const arc = mesh(g, new T.TorusGeometry(r, 0.129, 8, 112, 4.92), light("#ffa12a", 2.1));
      arc.rotation.x = -Math.PI / 2;
      return g;
    });
  const rubble = group(scene),
    shards = flecks(rubble, steel("#a44729", 0.54), 210, new T.DodecahedronGeometry(1)),
    cinders = flecks(rubble, light("#ffb638", 3), 360);
  const satellites = group(scene),
    seeds = flecks(satellites, light("#ffdb72", 3.4), 1650, new T.OctahedronGeometry(1));
  const cloud = group(scene),
    fluff = flecks(cloud, steel("#ec9f90", 0.96), 72, new T.SphereGeometry(1, 12, 10));
  const blasts = group(scene),
    stream = flecks(blasts, light("#52fff3", 2.4), 470);
  soft.push(sun.corona, specs, blasts, satellites);
  const trail = group(scene),
    comets = flecks(trail, light("#69fff5", 2.1), 124);
  soft.push(trail);
  return (t: number, cam: T.Camera, fx: boolean) => {
    const where = loc(t),
      town = where === "town",
      compare = where === "scale",
      air = where === "air",
      orbit = where === "orbit",
      space = !town;
    const r = rise(t),
      u = gate(t),
      gateY = 46 + 56 * (1 - ramp(u, 0.29, 1));
    nebula.visible = specs.visible = space || t > W[246];
    nebula.position.copy(cam.position);
    specs.rotation.y = t * 0.013;
    king(town ? t : -1);
    sun.g.visible = (town && t > W[72] && t < W[199]) || air || orbit || compare;
    earth.visible = compare || where === "escape";
    moon.visible = town && t >= W[196] - 0.1 && t < W[199];
    moon.position.set(24, 52, -49);
    moon.scale.setScalar(10.5);
    earth.rotation.y = t * 0.28;
    system.visible = orbit;
    gates.g.visible = town && t > W[246] && u > 0.003;
    if (gates.g.visible) {
      gates.g.position.set(0, gateY, -66);
      gates.g.scale.set(52 * u, 51 * Math.sqrt(u), 42 * u);
      gates.turn(t);
    }
    if (compare) {
      earth.position.set(0, -12, 0);
      earth.scale.setScalar(3.25);
      sun.update(t, [0, 4.2, 0], 9.75);
    }
    trail.visible = fx && where === "escape";
    if (trail.visible)
      comets((i, o) => {
        const u = ramp(t, W[283], W[285]),
          k = rand(i) * u,
          a = i * 3.41;
        o.position.set(-5 + 10 * u - 11 * k + Math.sin(a) * k, 8 * u - 9 * k + Math.cos(a) * k, k * Math.cos(a));
        o.rotation.z = 0.71;
        o.scale.set(0.45, 0.09, 0.09);
      });
    if (where === "escape") {
      earth.position.set(-6, -5, -12);
      earth.scale.setScalar(9);
    }
    if (orbit) {
      system.traverse((o) => {
        if (o instanceof T.Mesh && o.geometry instanceof T.TorusGeometry && o.geometry.parameters.tube === 0.129) o.visible = fx;
      });
      sun.update(t, [0, 0, 0], 2);
      orbs.forEach(
        (p, j) => (p.rotation.y = j * 2.35 + (t - W[174]) * (0.63 + 0.09 * (8 - j)) + ramp(t, W[179], W[180] + 0.55) * 1.8),
      );
    }
    if (air) {
      const force = t >= W[117],
        q = ramp(t, W[120], W[124]),
        down = ramp(t, W[126], W[132]);
      sun.update(t, force ? [3.4, 26.31 - 2.49 * q - 2.9 * down, 3.4] : [10, 28, 10], force ? 20.8 : 17.8);
    }
    const fracture = ramp(t, crack - 0.22, crack + 0.24);
    if (town && sun.g.visible) {
      const p = sunAt(t);
      p[2] -= 43 * r;
      p[1] -= 12 * r;
      sun.update(Math.min(t, stop) + Math.max(0, t - W[167]), p, radius(t), fx ? fracture : 0, r * 0.19);
    }
    cloud.visible = town && t > W[68] && t < W[84];
    if (cloud.visible)
      fluff((i, o) => {
        const q = ramp(t, W[73], W[77] + 0.5);
        o.position.set((i % 2 ? 1 : -1) * (rand(i) * 58 + 50 * q), 62 + rand(i + 90) * 19, -69 + rand(i + 100) * 16);
        o.scale.set(13, 3 + rand(i + 92) * 6, 9);
      });
    rubble.visible = fx && town && t > crack - 0.04 && t < W[199];
    if (rubble.visible)
      for (const [j, emit] of [shards, cinders].entries())
        emit((i, o) => {
          const age = t - crack,
            sp = rand(i + 573),
            a = i * 2.4,
            d = age * (4 + sp * 15);
          o.position.set(
            6 + Math.cos(a) * d,
            58 + 26 * (rand(i + 41) - 0.5) + Math.sin(a) * d - age * age * 1.35,
            -33 + Math.min(20, age * 5) * sp,
          );
          o.rotation.set(a + age, age * 4, a);
          o.scale.setScalar((j ? 0.43 : 2.2) * (0.16 + sp) * sat(age * 6) * sat(2 - age * 0.32));
        });
    satellites.visible = fx && town && ((t > W[209] && t < W[214]) || (t > W[239] && t < W[244]));
    if (satellites.visible)
      seeds((i, o) => {
        const gift = t < W[214],
          a = i * 2.4 + t * 0.82,
          k = gift ? ((t - W[209]) * 0.44 + rand(i)) % 1 : ramp(t, W[239] + rand(i) * 0.94, W[239] + 1.98);
        const d = (gift ? 21 : 49) * k * rand(i + 789);
        o.position.set(
          Math.cos(a) * d,
          gift ? 34 * (1 - k) : 3 + k * rand(i + 3100) * 52,
          Math.min(-0.1, Math.sin(a) * d - 30 * k),
        );
        o.scale.setScalar((0.03 + 0.28 * rand(i + 257) ** 3) * Math.sin(k * 2.06));
      });
    blasts.visible = fx && town && t > open - 0.4 && t < W[250];
    if (blasts.visible)
      stream((i, o) => {
        const a = i * 2.4 + t * 0.6,
          k = ((t - open + 1) * 0.57 + rand(i)) % 1,
          d = 55 * u + 32 * k;
        o.position.set(d * Math.cos(a), gateY - 1 + d * Math.sin(a), -53 + 44 * k);
        o.rotation.z = a;
        o.scale.set(1 + 5 * k, 0.24, 0.24);
      });
  };
}
