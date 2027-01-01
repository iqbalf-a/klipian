import type {StoryT} from "../../src/schema.ts";
import type {SfxEvent} from "../../src/sfx.ts";
import {shots,a,T} from "./cast.ts";
export const music = {track:"bed-orbit",level:.71,loop: true} as const;
const QUIET: [number, number] = [T.cut-.77,T.cut-.03];
export function sfx(_story:StoryT):SfxEvent[]{
 const out:SfxEvent[]=[];
 const add=(t:number,name:SfxEvent["name"],vol:number,why:string)=>{
   if((t<a(135)-.58||t>=a(135))&&(t<QUIET[0]-.18||t>=QUIET[1])) out.push({t:Math.round(30*Math.max(0,t))/30,name,vol,why});
 };
 for(const [i,s] of shots.entries()) if(i) add(s.from,s.glide?(i%2?"swoop":"swish-down"):"whoosh",s.glide?.067:.107,s.target??"cut");
 const marks:[number,SfxEvent["name"],string][]=[
 [1,"pizzicato","ready"],[3,"puff","release"],[10,"scooter-pass","trailhead"],[15,"stapler","order"],
 [20,"bongo-hi","bounce"],[24,"rubber-squeak","racket jab"],[26,"sigh","shrug"],[30,"door-slam","latch"],
 [33,"pencil-tap","one each"],[37,"page-flip","label"],[41,"fan-switch","heat dial"],[43,"switch","low"],
 [45,"elevator-ding","hour"],[48,"purr-hum","turn"],[50,"puff","loft"],[53,"slide-whistle-down","limp"],[57,"bonk","small bulge"],
 [63,"bell-soft","timer"],[66,"gate-squeak","hinge"],[68,"zip","extract"],[71,"broom-sweep","shake"],[72,"puff","settle"],[74,"eraser-rub","knead"],
 [79,"eraser-rub","stroke"],[83,"glockenspiel","dry"],[86,"paper-crumple","wrap"],[89,"zip-up","ribbon"],
 [92,"doorbell","visitor"],[97,"swoop","offer"],[99,"thump","package"],[100,"purr-hum","dryer"],[106,"paper-tear","ribbon off"],
 [109,"rubber-squeak","feel"],[112,"tiptoe-plucks","smirk"],[116,"hiccup","joke"],[120,"tick","three"],
 [127,"huh","empty"],[130,"broom-sweep","shake"],[134,"puff","settle"],[135,"tick-soft","nothing"],[141,"rubber-squeak","push"],
 [144,"double-beat","wait"],[146,"plop","flattened"],[147,"bubble-rise","inside"],[152,"puff","down"],[156,"water-drip-echo","damp"],
 [158,"gulp","contract"],[160,"pop-soft","clump"],[161,"fan-switch","dryer"],[165,"can-tap","pair"],[170,"sweep-pop","loosen"],
 [174,"puff","loft"],[178,"zip-up","dry"],[184,"harp-gliss","full"],[187,"cash-register","contract"],[189,"rooster-crow","morning"],
 [192,"swoop","tray"],[195,"pizzicato","string"],[198,"bongo-hi","two"],[202,"sniff","conspiratorial"],[208,"toy-piano","doubles"]];
 marks.forEach(([i,n,r])=>add(a(i),n,.15,r));
 for(const j of [0,1])add(T.throw+.55+j*.27,"bongo-hi",.24,"tennis ball");
 for(const p of T.pockets)add(p+.21,"paper-crumple",.18,"pocket lining");
 for(const i of [0,1,2,3,4,5,6,7])add(a(164)+i*.48,i%2?"kick-soft":"bongo-hi",.12,"tumble");
 return out.sort((x,y)=>x.t-y.t);
}
