import type { createSoft3D } from "./soft3d.ts";
import {
  heroDefault,
  heroHair,
  casual,
  optional,
  npcHair,
  npcOutfits,
  type HeroHair,
  type HeroOutfit,
  type NpcHair,
  type NpcOutfit,
} from "./wardrobe/catalog.ts";
import { haircut, baseTone } from "./wardrobe/hair.ts";
import { clothing } from "./wardrobe/tailoring.ts";
import { dressPrinted } from "./wardrobe/printed.ts";
import { dressPlain } from "./wardrobe/plain.ts";

export * from "./wardrobe/catalog.ts";
type Look = Pick<ReturnType<typeof createSoft3D>, "person">;

function dressed(look: Look, hair: HeroHair | NpcHair, outfit: HeroOutfit | NpcOutfit, face: string, skin: string) {
  const id = Number(outfit.slice(1));
  const avatar = look.person(2, face, { skin, hair: { style: "cepak", color: baseTone(hair) }, ...clothing(id) });
  avatar.wardrobeAnchors().head.add(haircut(hair));
  if (id <= 10) dressPrinted(avatar, id);
  else dressPlain(avatar, id);
  return avatar;
}

/** B11 by default. Select B12 for another casual look, B05 or B08 only for a fitting topic. */
export function createHero(
  look: Look,
  {
    hair = heroDefault.hair,
    outfit = heroDefault.outfit,
    face = "smile",
  }: { hair?: HeroHair; outfit?: HeroOutfit; face?: string } = {},
) {
  if (!Object.hasOwn(heroHair, hair) || !(Object.hasOwn(casual, outfit) || Object.hasOwn(optional, outfit)))
    throw new RangeError("Unknown hero hair or outfit");
  return dressed(look, hair, outfit, face, "#e8b48c");
}

/** NPC options exclude the lead's hair and both casual and special outfits. */
export function createNpc(
  look: Look,
  { hair, outfit, face = "smile", skin = "#e8b48c" }: { hair: NpcHair; outfit: NpcOutfit; face?: string; skin?: string },
) {
  if (!Object.hasOwn(npcHair, hair) || !Object.hasOwn(npcOutfits, outfit)) throw new RangeError("Unknown NPC hair or outfit");
  return dressed(look, hair, outfit, face, skin);
}
