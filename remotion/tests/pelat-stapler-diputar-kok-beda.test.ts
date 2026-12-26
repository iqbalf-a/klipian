import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validateStory} from "../src/schema.ts";
import {totalFrames} from "../src/timeline.ts";
import {makePlan,fold,arc,length,entry,run,radius} from "../videos/pelat-stapler-diputar-kok-beda/plan.ts";
import {sfx} from "../videos/pelat-stapler-diputar-kok-beda/sfx.ts";

const read=(name:string)=>JSON.parse(readFileSync(new URL("../videos/pelat-stapler-diputar-kok-beda/"+name,import.meta.url),"utf8"));
const result=validateStory(read("story.json"));
assert.ok(result.ok);
const s=result.story;
assert.equal(totalFrames(s),1800);
const plan=makePlan(s);
const words=s.beats.flatMap((b,i)=>(b.words??[]).map(w=>({w:w.w,a:+(plan.starts[i]+w.a).toFixed(2),b:+(plan.starts[i]+w.b).toFixed(2)})));
assert.deepEqual(words,read("words.json"));
assert.equal(words.map(w=>w.w).join(" "),read("../../stories/pelat-stapler-diputar-kok-beda.json").beats.map((b:{narration:string})=>b.narration).join(" ").trim());
assert.ok(words.every((w,i)=>w.b>w.a && (!i || w.a>=words[i-1].b)));
assert.equal(words.at(-1)!.b,59.3);
const order=[plan.first,plan.rotate,plan.second,plan.flip,plan.other,plan.pierce,plan.bend,plan.turn,plan.out,plan.ask,plan.answer,plan.remove];
assert.deepEqual(order,[...order].sort((a,b)=>a-b));
assert.equal(plan.answer,51.52);
assert.equal(words.filter(w=>w.w==="kuning!").at(-1)!.a,51.82);
for(let d=-281;d<=arc+run;d++){
 const f=fold(d);
 const straight=entry+Math.min(0,d)-f.y;
 const curved=radius*Math.atan2(f.dy,radius-f.dx);
 assert.ok(Math.abs(straight+curved+f.tail-length)<1e-6);
 if(d<0)assert.equal(f.dx+f.tail,0);
}
assert.equal(fold(arc+run).tail,run);
const cues=sfx(s);
assert.ok(cues.every(c=>c.t>=0 && c.t<60 && Math.abs(c.t*30-Math.round(c.t*30))<1e-6));
assert.ok(cues.every(c=>c.t<25.8||c.t>=26.30));
