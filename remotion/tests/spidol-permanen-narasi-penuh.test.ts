import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validateStory} from "../src/schema.ts";
import {totalFrames} from "../src/timeline.ts";
import {makePlan} from "../videos/spidol-permanen-narasi-penuh/plan.ts";
import {sfx} from "../videos/spidol-permanen-narasi-penuh/sfx.ts";

const dir = new URL("../videos/spidol-permanen-narasi-penuh/",import.meta.url);
const read = (path:string)=>JSON.parse(readFileSync(new URL(path,dir),"utf8"));
const result = validateStory(read("story.json"));
assert.ok(result.ok);
const {story} = result, plan = makePlan(story);
const script = validateStory(read("../../stories/spidol-permanen-satu-menit.json"));
assert.ok(script.ok);
const words = story.beats.flatMap((b,i)=>(b.words??[]).map(({w,a,b})=>({
  w,a:+(plan.starts[i]+a).toFixed(2),b:+(plan.starts[i]+b).toFixed(2)
})));
assert.deepEqual(words,read("words.json"));
assert.equal(words.map(x=>x.w).join(" "),script.story.beats.map(b=>b.narration).join(" ").trim());
assert.equal(words.length,119);
assert.ok(words.every((w,i)=>w.b>w.a && (!i || words[i-1].b<=w.a)));
assert.equal(plan.answer,words.at(-1)!.a);
assert.ok(plan.answer-plan.ask>4);
assert.equal(plan.end,words.at(-1)!.b);
assert.equal(story.duration,60);
assert.equal(totalFrames(story),1800);
for(const keys of Object.values(plan.tracks)){
  assert.ok(keys.every(([a],i)=>!i || keys[i-1][0]<a));
}
assert.ok(sfx(story).every(c=>c.t>=0 && c.t<60));
