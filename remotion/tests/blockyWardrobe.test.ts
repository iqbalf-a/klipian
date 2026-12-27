import assert from "node:assert/strict";
import { ACCESSORIES, HAIR } from "../src/blocky/r15.ts";
import { createSoft3D } from "../src/blocky/soft3d.ts";
import {
  casual,
  optional,
  heroHair,
  heroDefault,
  npcHair,
  npcOutfits,
  createHero,
  createNpc,
  type NpcHair,
  type NpcOutfit,
} from "../src/blocky/wardrobe.ts";

const ctx = new Proxy({}, { get: () => () => undefined });
Object.defineProperty(globalThis, "document", {
  configurable: true,
  value: { createElement: () => ({ getContext: () => ctx }) },
});

const hairKeys = Object.keys(HAIR),
  accessoryKeys = Object.keys(ACCESSORIES);
const look = createSoft3D();
assert.deepEqual(heroDefault, { hair: 14, outfit: "B11" });
assert.deepEqual(Object.keys(casual), ["B11", "B12"]);
assert.deepEqual(Object.keys(optional), ["B05", "B08"]);
assert.deepEqual(Object.keys(heroHair), ["11", "14"]);
const lead = createHero(look);
assert.equal(lead.def.skin, "#e8b48c");
assert.equal(lead.def.outfit.torso.color, "#788291");
const fringe = lead.root.getObjectByName("hair-14")!;
assert.equal(fringe.parent, lead.wardrobeAnchors().head);
lead.setPose({ headYaw: 30 });
assert.ok(Math.abs(fringe.parent!.rotation.y - Math.PI / 6) < 1e-6);
for (const hair of [11, 14] as const) {
  for (const outfit of ["B11", "B12", "B05", "B08"] as const) {
    const actor = createHero(look, { hair, outfit });
    assert.ok(actor.root.getObjectByName("hair-" + hair)?.children.length);
    assert.equal(actor.def.outfit.torso.color, { B11: "#788291", B12: "#222530", B05: "#222233", B08: "#142443" }[outfit]);
  }
}

const ids = Array.from({ length: 20 }, (_, i) => i + 1);
const haircuts: NpcHair[] = ["A", "B", ...(ids.filter((i) => !(i in heroHair)) as NpcHair[])];
const clothes = ids.map((i) => "B" + String(i).padStart(2, "0")).filter((id) => !(id in casual || id in optional)) as NpcOutfit[];
assert.deepEqual(new Set(Object.keys(npcHair)), new Set(haircuts.map(String)));
assert.deepEqual(new Set(Object.keys(npcOutfits)), new Set(clothes));
for (const [i, hair] of haircuts.entries()) {
  const actor = createNpc(look, { hair, outfit: clothes[i % clothes.length], skin: "#b9805a" });
  assert.equal(actor.def.skin, "#b9805a");
  assert.ok(actor.root.getObjectByName("hair-" + hair)?.children.length);
}
// Plain JavaScript callers get the same restrictions as TypeScript callers.
// @ts-expect-error Reserved hero hair
assert.throws(() => createNpc(look, { hair: 14, outfit: "B01" }), RangeError);
// @ts-expect-error Reserved optional outfit
assert.throws(() => createNpc(look, { hair: 2, outfit: "B08" }), RangeError);
assert.deepEqual(Object.keys(HAIR), hairKeys);
assert.deepEqual(Object.keys(ACCESSORIES), accessoryKeys);
look.dispose();
console.log("Blocky wardrobe OK");
