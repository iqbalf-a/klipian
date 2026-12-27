import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validateStory} from "../src/schema.ts";
import {totalFrames} from "../src/timeline.ts";
import {makePlan,pump} from "../videos/pompa-sampo-diputar-terus-kok/plan.ts";
import {sfx} from "../videos/pompa-sampo-diputar-terus-kok/sfx.ts";
const slug="pompa-sampo-diputar-terus-kok";
const read=(path:string)=>JSON.parse(readFileSync(new URL("../"+path,import.meta.url),"utf8"));
const result=validateStory(read("videos/"+slug+"/story.json"));
assert.ok(result.ok);
const story=result.story;
assert.equal(totalFrames(story),1800);
assert.equal(story.beats.reduce((n,b)=>n+b.dur,0),60);
const p=makePlan(story);
const words=story.beats.flatMap((b,i)=>(b.words??[]).map(w=>({w:w.w,a:+(w.a+p.starts[i]).toFixed(2),b:+(w.b+p.starts[i]).toFixed(2)})));
assert.deepEqual(words,read("videos/"+slug+"/words.json"));
assert.equal(words.map(w=>w.w).join(" "),read("stories/"+slug+".json").beats.map((b:{narration:string})=>b.narration).join(" ").trim());
assert.ok(words.every((w,i)=>w.a<w.b&&(!i||words[i-1].b<=w.a)));
assert.ok(words.at(-1)!.b<p.end);
assert.deepEqual(p.starts,[0,3.6,11,27.1,41.1,54,59.3]);
assert.equal(words.length,118);
for(let frame=0;frame<1800;frame++){
 const time=frame/30;
 const {head,collar,lift,release,spring}=pump(p.pumpClock(time));
 if(time<43.44||time>=54){
  assert.equal(head,collar);
  assert.equal(lift,0);
 }
 if(time>=41.1&&time<54) assert.equal(collar,-1080);
 assert.ok(Math.abs(head-collar+180*release)<1e-8);
 assert.ok(Math.abs(spring-lift-168)<1e-8);
 if(release<1)assert.ok(lift<=24);
}
assert.ok(pump(44.9).head<pump(43.6).head);
assert.ok(pump(48.8).head<pump(47.8).head);
assert.equal(pump(50.5).lift,24);
assert.equal(pump(52.83).lift,148);
// Match both the pose and the direction of travel across the replay boundary.
const pose=(time:number)=>pump(p.pumpClock(time));
assert.deepEqual(pose(p.last),pose(0));
assert.equal(p.hookClock(p.last),0);
assert.ok(pose(p.end).head-pose(p.last).head>25);
const step=1/30;
for(let f=1;f<=15;f++){
 assert.ok(pose(p.last-f*step).head>pose(p.last-(f-1)*step).head);
 assert.ok(pose(f*step).head<pose((f-1)*step).head);
}
const incoming=pose(p.last-step).head-pose(p.last).head;
const outgoing=pose(0).head-pose(step).head;
assert.ok(Math.abs(incoming-outgoing)<.2);
assert.ok(sfx(story).every(x=>x.t>=0&&x.t<60&&(x.t<=p.starts[4]-.5||x.t>=p.starts[4])));
