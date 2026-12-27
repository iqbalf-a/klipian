import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validateStory} from "../src/schema.ts";
import {totalFrames} from "../src/timeline.ts";
import {level,makePlan,motion,squeezes} from "../videos/botol-semprot-macet-dimiringka/plan.ts";
import {sfx} from "../videos/botol-semprot-macet-dimiringka/sfx.ts";
const slug="botol-semprot-macet-dimiringka";
const read=(path:string)=>JSON.parse(readFileSync(new URL("../"+path,import.meta.url),"utf8"));
const result=validateStory(read("videos/"+slug+"/story.json"));
assert.ok(result.ok);
const story=result.story;
assert.equal(totalFrames(story),1800);
const p=makePlan(story);
const words=story.beats.flatMap((b,i)=>(b.words??[]).map(w=>({w:w.w,a:+(w.a+p.starts[i]).toFixed(2),b:+(w.b+p.starts[i]).toFixed(2)})));
assert.deepEqual(words,read("videos/"+slug+"/words.json"));
assert.equal(words.map(w=>w.w).join(" "),read("stories/"+slug+".json").beats.map((b:{narration:string})=>b.narration).join(" ").trim());
assert.ok(words.every((w,i)=>w.a<w.b&&(!i||words[i-1].b<=w.a)));
assert.ok(words.at(-1)!.b<p.end);
assert.equal(p.answer,squeezes.at(-1));
const submerged=(t:number)=>{
 const {angle,volume}=motion(t);
 return level(angle,volume,152)<609;
};
assert.ok(!submerged(0)&&submerged(p.prime)&&submerged(p.wet));
assert.ok(submerged(p.refill)&&!submerged(p.quiz)&&!submerged(p.answer)&&submerged(59));
assert.ok(motion(27.6).stroke>motion(31).stroke);
assert.ok(motion(36.3).stroke<motion(40.5).stroke);
assert.ok(motion(43.2).stroke===0);
for(let f=0;f<1800;f++){
 const t=f/30,{stroke,inlet,outlet,angle,volume}=motion(t);
 assert.ok(stroke>=0&&stroke<=1);
 assert.equal(inlet*outlet,0);
 if(t>=p.quiz&&t<p.answer)assert.equal(stroke,0);
 // Integrate height across the flat base, including uncovered areas.
 let sum=0;
 for(let x=-191.5;x<192;x++)sum+=Math.max(0,633-level(angle,volume,x));
 assert.ok(Math.abs(sum/384-volume)<.001);
}
assert.ok(sfx(story).every(c=>c.t>=0&&c.t<60&&(c.t<=p.starts[2]-.5||c.t>=p.starts[2])));
