import { person } from "../../src/blocky/kit.ts";
import type { CharacterDef } from "../../src/blocky/types.ts";
import {
  type O,
  navy,
  white,
  yellow,
  red,
  blue,
  mint,
  pink,
  wood,
  orange,
  grape,
  ink,
  sides,
} from "./props.ts";
export function makeCast(root: O) {
  const outfit = (color: string) => ({
    torso: { kind: "plain" as const, color },
    sleeves: { color },
    legs: { color: navy, shoes: white },
  });
  const hair = { style: "two block" as const, color: "#522715" };
  const defs: Partial<CharacterDef>[] = [
    {
      skin: "#fbc89c",
      hair,
      outfit: outfit("#008d99"),
      hoodie: { strings: yellow },
      pantsStripe: mint,
    },
    {
      skin: "#f8b585",
      hair: { style: "mangkok", color: "#673629" },
      outfit: outfit(orange),
      hoodie: { strings: white },
    },
    {
      outfit: outfit(mint),
      hair: { style: "cepak", color: ink },
      accessories: [{ kind: "kacamata", color: navy }],
    },
    { outfit: outfit(pink), hair: { style: "gondrong", color: wood } },
    { outfit: outfit(red), accessories: [{ kind: "peci", color: ink }] },
    { outfit: outfit(white), accessories: [{ kind: "topi", color: mint }] },
    { outfit: outfit(grape), accessories: [{ kind: "topi", color: yellow }] },
    ...sides.map((j) => ({
      outfit: outfit(j > 0 ? blue : red),
      accessories: [{ kind: "topi" as const, color: yellow }],
    })),
    {
      skin: "#fbc89c",
      hair: { style: "cepak", color: "#522715" },
      outfit: outfit(white),
    },
  ];
  const cast = defs.map((d, i) => {
    const a = person(13 + i, "smile", d);
    root.add(a.root);
    return a;
  });
  return cast;
}
