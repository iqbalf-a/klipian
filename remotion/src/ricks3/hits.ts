/* B114: the sounds move the set (learned from The Tea Ride, where one note list drives the synth and everything on screen). A ricks3 video already times every
   sound from the voice (sfx.ts, B111); passing that list to the scene (`SceneDef.hits = sfx(story)`) lets the living parts of the set (alive.tsx: Glow, LightPool,
   Steam, Sway) and the video's own props answer each sound: a lamp flares on a clang, steam puffs on a pop, a hanging sign kicks on a thump.
     hitEnv(hits, t, { decay, on, skip })   the summed envelope of the sounds struck at or before t: ~1 just as a full sound lands, back to 0 in a few `decay`s
     hitRing(hits, t, { period, decay })    a struck thing rocking and settling after each sound (for a swing, a sign, a lamp on its cord)
     useHits()                              { hits, t }: the scene's sound list and clock inside RicksScene (no hits outside, or when the video passes none)
   The camera's own sounds (whooshes on cuts) never move the set: `CAMERA_SOUNDS` are skipped unless `on` names them. */
import { createContext, useContext } from "react";
import type { SfxEvent } from "../sfx.ts";
import type { SfxName } from "../catalog.ts";

export type Hit = Pick<SfxEvent, "t" | "name" | "vol">;
/** the whooshes, swishes and swoops written on cuts: they belong to the camera, not to a thing in the set */
export const CAMERA_SOUNDS: ReadonlySet<SfxName> = new Set<SfxName>(["whoosh", "whoosh-soft", "swish", "swish-soft", "swish-down", "zoom-whoosh", "swoop", "swipe"]);

/** a sound's strength: its vol over the usual 0.4 of a sound event, at most 1.5 (the turn's sound at 0.85 is the strongest of a video) */
const strength = (vol: number) => Math.min(1.5, vol / 0.4);
/** the envelope of the sounds struck in (t - 6 decay, t], each a sharp attack (20 ms) and an exponential fall; `on` = only these names, `skip` = never these */
export function hitEnv(hits: readonly Hit[], t: number, opt: { decay?: number; on?: readonly SfxName[]; skip?: ReadonlySet<SfxName> } = {}): number {
  const decay = opt.decay ?? 0.3, skip = opt.skip ?? CAMERA_SOUNDS, from = t - 6 * decay;
  let e = 0;
  for (const h of hits) {
    if (h.t > t) break;   // hits are sorted by time (sfx() returns them sorted)
    if (h.t < from || (opt.on ? !opt.on.includes(h.name) : skip.has(h.name))) continue;
    const dt = t - h.t; e += strength(h.vol) * Math.min(1, dt / 0.02) * Math.exp(-dt / decay);
  }
  return Math.min(1.5, e);
}

/** a ring after each sound (a struck thing rocks and settles): sum of strength * exp(-dt / decay) * sin(2 pi dt / period), -1.5..1.5 */
export function hitRing(hits: readonly Hit[], t: number, opt: { period?: number; decay?: number; on?: readonly SfxName[]; skip?: ReadonlySet<SfxName> } = {}): number {
  const period = opt.period ?? 0.6, decay = opt.decay ?? 0.5, skip = opt.skip ?? CAMERA_SOUNDS, from = t - 6 * decay;
  let r = 0;
  for (const h of hits) {
    if (h.t > t) break;
    if (h.t < from || (opt.on ? !opt.on.includes(h.name) : skip.has(h.name))) continue;
    const dt = t - h.t; r += strength(h.vol) * Math.exp(-dt / decay) * Math.sin((2 * Math.PI * dt) / period);
  }
  return Math.max(-1.5, Math.min(1.5, r));
}

/** the scene's sound list and its clock: a part's own `t` may be shifted for its phase (`t={t + i}`), the sounds are heard on the scene's time */
export const HitsCtx = createContext<{ hits: readonly Hit[]; t: number }>({ hits: [], t: 0 });
/** the scene's sound list and time (RicksScene provides them from `SceneDef.hits`) */
export const useHits = () => useContext(HitsCtx);
