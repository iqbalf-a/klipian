import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
export const music={track:"bed-bounce",level:.48} as const;
export function sfx(_story:StoryT):SfxEvent[]{
 const rows:[number,SfxEvent["name"],number,string][]=[
 [.03,"angklung-shake",.34,"sweet"],[.68,"maracas",.21,"turn"],[1.42,"bag-rustle",.36,"wrapper"],[2.52,"thread-pull",.27,"twist"],
 [3.07,"tambourine",.23,"flags"],[3.78,"double-beat",.22,"brow"],[4.58,"tiptoe-plucks",.22,"challenge"],[5.62,"key-blip",.24,"gesture"],
 [6.74,"drum-roll",.2,"final"],[7.46,"angklung-shake",.24,"festival"],[8.52,"snare-hit",.17,"judge"],[9.4,"bag-rustle",.4,"unwrap"],
 [10.43,"thread-pull",.24,"mask"],[10.88,"scan-sweep",.14,"insert"],[11.74,"heartbeat",.22,"wait"],[12.92,"lock-click",.19,"pinch"],
 [13.84,"slurp",.13,"taste"],[14.52,"maracas",.17,"chew"],[15.74,"key-blip",.19,"sweet"],[16.53,"slowmo-tick",.25,"hesitate"],
 [17.39,"focus-beep",.18,"melon"],[18.24,"double-beat",.22,"wide"],[19.08,"error-buzz",.17,"no"],[19.66,"school-bell",.39,"time"],
 [20.82,"scan-sweep",.12,"insert"],[21.58,"thread-pull",.24,"hand down"],[22.58,"wind-gust",.14,"inhale"],[23.67,"blip-alert",.23,"eyes"],
 [24.29,"level-up",.3,"strawberry"],[25.39,"tiptoe-plucks",.2,"pull back"],[26.17,"slowmo-tick",.18,"pause"],
 [27.25,"angklung-shake",.54,"cutaway"],[28.29,"bubble-rise",.2,"aroma"],[29.49,"note-flick",.22,"trail"],[30.34,"key-blip",.19,"nose"],
 [31.25,"bubble-rise",.19,"flow"],[32.26,"tambourine",.21,"recognition"],[33.09,"maracas",.25,"return"],
 [34.23,"tiptoe-plucks",.24,"rematch"],[35.45,"note-flick",.22,"nose"],[36.37,"bag-rustle",.22,"wrap"]];
 return rows.map(([t,name,vol,why])=>({t:Math.round(t*30)/30,name,vol,why}));
}
