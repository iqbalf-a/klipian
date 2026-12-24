import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
export const music={track:"bed-tech",level:.33} as const;
export function sfx(_story:StoryT):SfxEvent[]{
 const rows:[number,SfxEvent["name"],number,string][]=[
 [.03,"usb-plug",.29,"powered"],[1.05,"key-blip",.22,"flash"],[2.18,"whoosh-soft",.28,"pull back"],
 [3.12,"screen-tap",.21,"level"],[4.48,"pop-soft",.19,"status"],[5.33,"whoosh-soft",.23,"half"],
 [6.35,"mouse-click",.18,"start"],[7.22,"key-blip",.18,"step"],[8.23,"bell-soft",.22,"55"],
 [9.62,"whoosh-soft",.24,"nearly full"],[10.31,"modem-chirp",.15,"95"],[11.48,"slowmo-tick",.25,"wait"],
 [12.38,"slowmo-tick",.23,"wait"],[13.07,"whoosh-soft",.23,"same cable"],[14.33,"lock-click",.23,"connector"],
 [15.29,"magnifier-ping",.21,"pins"],[16.91,"xray-scan",.28,"section"],[17.85,"radar-blip",.21,"lead"],
 [18.73,"scan-sweep",.23,"board"],[19.36,"pop-soft",.22,"meters"],[20.46,"key-blip",.16,"cell"],
 [21.48,"brick-click-lo",.19,"flow"],[22.37,"brick-click",.18,"step"],[23.34,"focus-beep",.15,"voltage"],
 [24.74,"brick-click-lo",.19,"step"],[25.47,"brick-click",.19,"step"],[26.41,"triangle-ding",.29,"voltage limit"],
 [27.66,"radar-blip",.18,"steady"],[29.12,"magnifier-ping",.19,"amperage"],[30.14,"power-down",.16,"fall"],
 [31.39,"key-blip",.16,"fewer packets"],[32.8,"slowmo-tick",.21,"second"],[33.8,"slowmo-tick",.22,"second"],
 [34.8,"slowmo-tick",.21,"second"],[36.3,"whoosh-soft",.28,"race"],[37.31,"rec-beep",.16,"start"],
 [38.46,"slowmo-tick",.23,"timer"],[39.45,"slowmo-tick",.21,"timer"],[40.54,"bell-soft",.27,"six"],
 [41.87,"blip-alert",.43,"only one still running"],[42.96,"slowmo-tick",.19,"timer"],[43.88,"slowmo-tick",.19,"timer"],
 [44.47,"riser-swell",.16,"finish"],[45.58,"elevator-ding",.27,"twenty five"],
 [46.32,"whoosh-soft",.23,"phone"],[47.42,"key-blip",.16,"charge"],[48.59,"sparkle",.24,"full"],
 [49.73,"screen-tap",.17,"check"],[50.13,"whoosh-soft",.24,"loop"]];
 return rows.map(([t,name,vol,why])=>({t:Math.round(t*30)/30,name,vol,why}));
}
