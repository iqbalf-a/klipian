import {
  Burst,
  Twinkle,
  Shockwave,
  Sweat,
  DustCloud,
} from "../../src/ricks3/hyper.tsx";
export function Effects({ t }: { t: number }) {
  return (
    <group scale={3}>
      <Twinkle t={t} at={1.41} p={[1.04, 4.3, -1.38]} size={0.55} />
      <Sweat t={t} p={[-0.49, 1.11, 0.13]} from={22.28} to={23.59} />
      <Shockwave t={t} p={[0, 0.034, 0]} at={43.41} r={2.72} />
      <Burst t={t} p={[-0.29, 1.01, 0.31]} at={51.94} size={0.39} />
      <DustCloud t={t} p={[0, 0.02, 0]} at={68.61} size={1.43} />
      <Shockwave t={t} p={[0, 0.02, 0]} at={68.61} r={3.4} />
      <Twinkle t={t} at={97.1} p={[0.15, 0.89, 0.27]} size={0.31} />
      <Shockwave t={t} p={[0, 0.02, 0]} at={121.85} r={5.32} />
    </group>
  );
}
