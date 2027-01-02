import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { planSfx } from "../src/sfx.ts";
import { validateStory } from "../src/schema.ts";
import { totalFrames } from "../src/timeline.ts";
import { edgeState, flatState, frontState, makePlan } from "../videos/gunting-nggak-mempan-ditekan-n/plan.ts";
import { sfx } from "../videos/gunting-nggak-mempan-ditekan-n/sfx.ts";

const slug = "gunting-nggak-mempan-ditekan-n";
const read = (path: string) => JSON.parse(readFileSync(new URL("../" + path, import.meta.url), "utf8"));
const result = validateStory(read(`videos/${slug}/story.json`));
assert.ok(result.ok);
const story = result.story, p = makePlan(story), { T, starts } = p;
assert.equal(totalFrames(story), 1448);
assert.deepEqual(read(`videos/${slug}/story.json`), read(`stories/${slug}.json`));

// the voice: every word of the narration, once, in order, inside its beat
const words = read(`videos/${slug}/words.json`) as { w: string; a: number; b: number }[];
assert.equal(words.length, 123);
assert.equal(words.map((w) => w.w).join(" "), read(`stories/${slug}.json`).beats.map((b: { narration: string }) => b.narration).join(" ").trim());
assert.equal(story.beats.flatMap((b) => b.words ?? []).length, 123);
assert.ok(words.every((w, i) => w.a < w.b && (!i || words[i - 1].b <= w.a + 1e-6)));

// what the picture claims, frame by frame
for (let f = 0; f < 1448; f++) {
  const t = f / 30, flat = flatState(p, t), edge = edgeState(p, t), front = frontState(p, t);
  assert.ok(flat.open >= 0 && flat.open < 20 && !(flat.cut > 0 && flat.jam > 0.05), `flat ${t}`);
  assert.ok(edge.side === (t >= starts[7] && t < starts[8] - 0.5 ? -1 : 1), `hand ${t}`);
  assert.ok(front.gap >= 0 && !(front.split > 0 && front.gap > 1), `a cut needs a closed gap ${t}`);
}
assert.ok(flatState(p, T.kejepit + 0.2).jam > 0.9 && flatState(p, T.kejepit + 0.2).cut === 0);          // pinched, not cut
assert.equal(flatState(p, T.potong + 0.4).cut, 1);                                                         // pushed sideways: cut
assert.ok(edgeState(p, T.tuh).thumb === 1 && edgeState(p, T.tuh).grip === 1 && edgeState(p, T.tuh).loose === 1);
assert.ok(edgeState(p, T.renggang + 0.3).thumb < -0.95);                                                   // the left hand opens it
assert.ok(edgeState(p, T.lalu).loose < 0.02);                                                              // the screw is tight
assert.ok(frontState(p, T.celah).gap > 90 && frontState(p, T.kertas2 + 0.1).gap < 1 && frontState(p, T.putus - 0.05).split === 0 && frontState(p, T.putusEnd + 0.2).split > 0.98);
assert.ok(frontState(p, T.nah).gap === 0 && frontState(p, T.nah).dull > 0 && frontState(p, T.nah).split === 0);   // worn edges: no gap, no cut

// the loop: the last frame is frame 0
const seam = flatState(p, p.total - 0.5), start = flatState(p, 0), end = flatState(p, p.last);
assert.ok(Math.abs(end.open - start.open) < 1e-6 && Math.abs(end.jam - start.jam) < 1e-6 && end.cut === 0 && seam.open > start.open);

// the silence before the turn, the loudest sound on it
const events = sfx(story), plan = planSfx(events, 1448 / 30);
assert.equal(plan.dropped.length, 0, JSON.stringify(plan.dropped));
assert.ok(events.every((e) => e.t >= 0 && e.t < 1448 / 30 && (e.t < starts[6] - 0.5 || e.t >= starts[6] - 0.02)));
assert.ok(events.some((e) => e.t >= starts[6] - 0.02 && e.t <= starts[6] + 0.25 && e.vol === Math.max(...events.map((x) => x.vol))));

const check = spawnSync(process.execPath, [fileURLToPath(new URL("../scripts/styleCheck.mjs", import.meta.url)), slug], { encoding: "utf8" });
assert.ok(!/^FAIL/m.test(check.stdout), check.stdout.split("\n").filter((l) => /^FAIL/.test(l)).join("\n"));
console.log(`${slug}: ok`);
