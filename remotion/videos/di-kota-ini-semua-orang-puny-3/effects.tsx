import {
  Burst,
  Shockwave,
  Twinkle,
  Sweat,
  Question,
  Aura,
} from "../../src/ricks3/hyper.tsx";
export function Effects({ t }: { t: number }) {
  return (
    <group scale={3}>
      <Question t={t} p={[0.37, 1.13, 0]} from={4.84} to={5.9} size={0.42} />
      <Twinkle t={t} p={[-0.26, 0.82, 0.22]} at={12} size={0.45} />
      <Sweat t={t} p={[0.57, 1.16, 0.04]} from={21.72} to={22.9} />
      <Burst t={t} p={[0.29, 0.51, 0.4]} at={21.63} size={0.41} />
      <Shockwave t={t} p={[0, 0.02, 0]} at={83.23} r={2.31} />
      <Aura
        t={t}
        p={[0, 0.02, 0.39]}
        from={117.4}
        to={118.87}
        h={1.58}
        r={0.51}
        colors={["#02bbfb", "#6df5ff", "#fffce0"]}
      />
      <Shockwave t={t} p={[0, 0.02, 0]} at={119.16} r={2.8} />
      <Twinkle t={t} p={[0.48, 1.33, 0]} at={142.1} size={0.43} />
    </group>
  );
}
