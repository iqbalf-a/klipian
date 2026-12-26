import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validateStory} from "../src/schema.ts";
import {makePlan, wipeY} from "../videos/spidol-permanen-ditimpa-spidol/plan.ts";
import {sfx} from "../videos/spidol-permanen-ditimpa-spidol/sfx.ts";

const dir=new URL("../videos/spidol-permanen-ditimpa-spidol/",import.meta.url);
const read=(name:string)=>JSON.parse(readFileSync(new URL(name,dir),"utf8"));
const result=validateStory(read("story.json"));
assert.ok(result.ok);
const story=result.story;
const p=makePlan(story);
const words=story.beats.flatMap((beat,i)=>(beat.words??[]).map(({w,a,b})=>({
  w,a:+(a+p.starts[i]).toFixed(2),b:+(b+p.starts[i]).toFixed(2)
})));
assert.deepEqual(words,read("words.json"));
assert.equal(p.end,words.at(-1)!.b);
assert.ok(Math.abs(story.duration-p.end-.7)<.001);
assert.ok(p.draw<p.wipe && p.reveal<p.zero && p.fluid<p.wet && p.dissolve<p.tissue);
assert.ok(wipeY(p.wipe,p.wipe,13.48)<662);
assert.ok(wipeY(p.reveal,p.wipe,13.48)>1323);
const cues=sfx(story);
assert.ok(cues.every(c=>c.t>=0 && c.t<story.duration));
assert.ok(!cues.some(c=>c.t>=p.wipe-.5 && c.t<p.wipe));
