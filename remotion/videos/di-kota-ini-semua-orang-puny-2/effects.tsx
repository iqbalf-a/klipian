import {
  Aura,
  Burst,
  ColorRing,
  DustCloud,
  Gloom,
  Question,
  Rays,
  Shockwave,
  Streaks,
  Sweat,
  Trail,
  Twinkle,
} from "../../src/ricks3/hyper.tsx";
import { beat as b, heroFlight, runAt } from "./action.ts";
const sprint = (t: number): [number, number, number] => [
  (-1.62 - 8.64 * runAt(t)) / 3,
  0.09,
  0.41,
];
const flight = (t: number): [number, number, number] => {
  const [x, y, z] = heroFlight(t);
  return [x / 3, (y + 1.88) / 3, z / 3];
};
export function Effects({ t }: { t: number }) {
  return (
    <group scale={3}>
      <Question
        t={t}
        p={[-0.46, 1.11, 0.51]}
        from={8.61}
        to={9.63}
        size={0.36}
      />
      <Aura
        t={t}
        p={[0, 0.04, 0.42]}
        from={13.96}
        to={b.raise}
        h={1.59}
        r={0.39}
        colors={["#8051ff", "#ffe472", "#fffdf0"]}
      />
      <DustCloud
        p={[0, 0.09, 0]}
        t={t}
        at={b.raise}
        spread={1.36}
        size={0.19}
        life={0.57}
      />
      <Twinkle p={[1.44, 2.09, 0.83]} t={t} at={b.train + 0.14} size={0.48} />
      <Sweat p={[-0.48, 1.13, 0.28]} t={t} from={17.68} to={19.08} />
      <Gloom p={[-0.4, 1.24, 0.38]} t={t} from={28.04} to={29.07} size={0.38} />
      <DustCloud
        p={[1.28, 0.12, -1.61]}
        t={t}
        at={36.86}
        size={0.16}
        spread={0.91}
      />
      <Sweat p={[0.53, 0.83, 0.21]} t={t} from={45.51} to={46.87} />
      <Shockwave t={t} at={b.roof + 0.19} r={2.32} p={[0.26, 2.37, -2.08]} />
      <DustCloud
        t={t}
        at={b.roof + 0.18}
        size={0.32}
        spread={1.94}
        p={[0.26, 2.31, -2.09]}
      />
      <Streaks
        path={flight}
        t={t}
        from={b.wing + 0.18}
        to={b.hit - 0.77}
        len={1.33}
        r={0.33}
      />
      <Burst t={t} at={b.hit} size={0.72} p={[-1.37, 1.36, -0.51]} />
      <Rays p={[1.11, 3.08, -2.46]} t={t} from={80.12} to={81.08} len={4.31} />
      <Twinkle p={[1.14, 3.55, -1.27]} t={t} at={84.48} size={0.51} />
      <Shockwave p={[0.48, 0.06, -0.15]} t={t} at={87.16} r={1.49} shards={5} />
      <Trail
        path={sprint}
        t={t}
        from={b.dash - 0.07}
        to={b.dash + 0.74}
        life={0.31}
        size={0.17}
      />
      <Streaks
        path={(s) => {
          const [x, , z] = sprint(s);
          return [x, 0.59, z];
        }}
        t={t}
        from={b.dash}
        to={b.dash + 0.64}
        len={1.21}
        r={0.36}
        color="#fff1a6"
      />
      <DustCloud
        p={[-3.42, 0.05, 0.41]}
        t={t}
        at={b.dash + 0.67}
        size={0.21}
        spread={0.91}
        life={0.4}
      />
      <Sweat p={[0.95, 1.47, 0.16]} t={t} from={110.98} to={112.56} />
      <Twinkle p={[-0.17, 1, 0.62]} t={t} at={b.paper} size={0.41} />
      <Rays
        t={t}
        from={b.win - 0.18}
        to={b.win + 1.06}
        len={4.5}
        p={[-0.58, 0.75, 0.06]}
        colors={["#ffbf00", "#fff58a", "#ffffff"]}
      />
      <ColorRing
        t={t}
        at={b.win - 0.17}
        color="#71ffbe"
        r={3.7}
        life={0.82}
        p={[-0.58, 0.08, 0.25]}
      />
      <DustCloud
        t={t}
        at={b.fly - 0.08}
        p={[0.58, 0.03, 0]}
        size={0.34}
        spread={1.51}
      />
      <Shockwave
        t={t}
        at={b.land + 0.33}
        p={[0.28, 0.05, -0.06]}
        r={1.89}
        shards={6}
      />
    </group>
  );
}
