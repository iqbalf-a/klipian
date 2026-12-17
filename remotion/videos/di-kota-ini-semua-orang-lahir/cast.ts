import type { CharacterDef } from "../../src/blocky/types.ts";

// Keep Darto's market identity independent of the wardrobe's palette index.
const darto = {
  skin: "#a86f4c",
  hair: { style: "cepak", color: "#512414" },
  accessories: [],
} satisfies Omit<CharacterDef, "outfit">;

export function dartoWardrobe(
  yellow: string,
  blue: string,
  white: string,
  navy: string,
) {
  const legs = { color: navy, shoes: white };
  const market: CharacterDef = {
    ...darto,
    outfit: {
      torso: { kind: "plain", color: yellow },
      sleeves: { color: yellow },
      legs,
    },
  };
  const pajamas: CharacterDef = {
    ...darto,
    outfit: {
      torso: { kind: "stripes", color: blue, color2: white, bands: 5 },
      sleeves: { color: blue },
      legs,
    },
  };
  return { market, pajamas };
}
