import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validateStory} from "../src/schema.ts";
import {makePlan, shifted} from "../videos/spidol-permanen-satu-menit/plan.ts";
import {sfx} from "../videos/spidol-permanen-satu-menit/sfx.ts";

const dir = new URL("../videos/spidol-permanen-satu-menit/",import.meta.url);
const read = (name:string)=>JSON.parse(readFileSync(new URL(name,dir),"utf8"));
const checked = validateStory(read("story.json"));
assert.ok(checked.ok);
const {story} = checked;
const p = makePlan(story);
const round = (n:number)=>+n.toFixed(2);
const spoken = story.beats.flatMap((beat,i)=>(beat.words??[]).map(({w,a,b})=>({
  w,a:round(p.starts[i]+a),b:round(p.starts[i]+b)
})));
assert.equal(story.duration,60);
assert.equal(p.starts.at(-1),p.end);
assert.equal(round(p.end+story.beats.at(-1)!.dur),60);
assert.deepEqual(spoken,read("words.json"));
const source:typeof spoken = read("../spidol-permanen-ditimpa-spidol/words.json");
assert.deepEqual(spoken,source.map(({w,a,b})=>({w,a:round(shifted(a)),b:round(shifted(a) + (b-a))})));
for(const [start,dur] of [[p.compare,12],[p.transfer,6],[p.puzzle,10.85]]) {
  assert.ok(spoken.every(({a,b})=>b<=start||a>=start+dur));
}
assert.ok(sfx(story).every(({t})=>t>=0&&t<60));
const script = validateStory(read("../../stories/spidol-permanen-satu-menit.json"));
assert.ok(script.ok);
assert.equal(script.story.duration,60);
