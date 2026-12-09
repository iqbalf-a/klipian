// Types the copied avatar code expects (the source repo validated them with zod; a style test needs only the shapes).
import type { Outfit } from "./outfits.ts";

export type Pose = Record<string, number>;
export type CharacterDef = {
  skin: string;
  hair: { style: string; color: string }; // a cartoon hair name from HAIR in r15.ts
  outfit: Outfit;
  hoodie?: { strings: string }; // hood, drawstrings, pocket, hem and cuffs on the torso colour
  pantsStripe?: string;
  accessories?: { kind: string; color: string }[]; // kinds from ACCESSORIES in r15.ts (topi, kupluk, peci, caping, kacamata)         // a stripe down the outer side of each leg
};
