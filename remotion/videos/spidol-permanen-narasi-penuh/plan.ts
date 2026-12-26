import type {StoryT} from "../../src/schema.ts";
// signature-moment: usap | the same wipe leaves a zero, then the viewer predicts the three
export const startsOf=(s:StoryT)=>s.beats.map((_,i)=>+s.beats.slice(0,i).reduce((t,b)=>t+b.dur,0).toFixed(2));
export type Key=[number,number];
// Map absolute voice times to the drawing's original animation keys.
export function sample(now:number, keys:Key[]){
 if(now<=keys[0][0])return keys[0][1];
 for(let i=1;i<keys.length;i++){
   const [a,x]=keys[i-1], [b,y]=keys[i];
   if(now<=b)return x+(y-x)*(now-a)/(b-a);
 }
 return keys[keys.length-1][1];
}
export function makePlan(s:StoryT){
 const starts=startsOf(s);
 const at=(id:string,n=0)=>{
  const i=s.beats.findIndex(b=>b.id===id);
  return +(starts[i]+(s.beats[i].words?.[n]?.a??0)).toFixed(2);
 };
 const wipe=at('usap',1), zero=at('usap',6), black=at('dua',4),blue=at('dua',8),both=at('kering',3);
 const binder=at('ikat',4),up=at('lepas',6),solvent=at('larut'),mix=at('larut',8),proof=at('bukti');
 const puzzle=at('tebak'),left=at('tebak',5),lastWipe=at('tebak',12),ask=at('jawab'),answer=at('jawab',4);
 const tracks:Record<string,Key[]>={
  first:[[0,0],[at('hapus'),3.18],[4.62,4.8],[6.55,7.38],[at('garis',1),8.62],[8.69,9.53],[9.87,10.5],[11.08,11.52],[wipe,12],[12.78,13.48],[zero,15.34],[at('tanya'),16.92],[17.74,18.95]],
  compare:[[17.46,0],[black,.76],[blue,2.15],[at('kering'),3.62],[both,4.15],[26.14,5.64],[27.97,7.1]],
  dry:[[27.43,0],[binder,.79],[at('ikat',8),1.62],[at('lepas',3),1.96],[up,3.45],[36,4.58]],
  recall:[[35.45,7.5],[36.45,8.32],[at('pelarut',5),8.62],[37.96,9.56],[38.45,10.26]],
  tip:[[37.92,19.6],[solvent,20.91],[39.44,22.3],[40.08,23.42],[mix,24.48],[41.68,25.33],[42.82,26.47]],
  fibres:[[42.25,0],[43.14,1.95],[43.95,3.66],[44.72,5.65]],
  stain:[[proof-.33,26.56],[at('bukti',1),27.65],[at('bukti',2),28.46],[at('bukti',4),29.84],[puzzle,30.45]]
 };
 return {starts,tracks,wipe,zero,black,blue,both,binder,up,solvent,mix,proof,puzzle,left,lastWipe,ask,answer,end:at('outro')};
}
