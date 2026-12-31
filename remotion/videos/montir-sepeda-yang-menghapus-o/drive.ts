// External tangents and two arcs. Distance increases clockwise from the rear top.
const front=.095, rear=.055, span=.5;
const tilt=Math.asin((front-rear)/span), tangent=span*Math.cos(tilt);
const frontArc=(Math.PI+2*tilt)*front;
export const circuit=2*tangent+frontArc+(Math.PI-2*tilt)*rear;
export const count=60, pitch=circuit/count, ratio=front/rear;
export function pin(i:number,k:number):[number,number] {
 const d=i*pitch-k*front, s=d-circuit*Math.floor(d/circuit);
 const c=Math.cos(tilt), h=Math.sin(tilt);
 if(s<tangent)return [-span-rear*h+s*c,rear*c+s*h];
 if(s<tangent+frontArc){
  const a=Math.PI/2+tilt-(s-tangent)/front;
  return [front*Math.cos(a),front*Math.sin(a)];
 }
 if(s<2*tangent+frontArc){
  const u=2*tangent+frontArc-s;
  return [-span-rear*h+u*c,-rear*c-u*h];
 }
 const a=Math.PI/2+tilt+(circuit-s)/rear;
 return [-span+rear*Math.cos(a),rear*Math.sin(a)];
}
