# Style list: 10 looks, one umbrella (2026-12-25)

Samples only. No look here is approved, and `-create` does not know them. Every picture shows the same moment: an open umbrella in the rain, "JADI PAYUNG".

Views were read on 2026-12-25. The public videos belong to their channels: links only, their pictures are not kept here.

| Look | Our still | Public example | Views |
|---|---|---|---|
| A. Cinematic | [A.jpg](A.jpg) | none | |
| B. Cutaway | [B.jpg](B.jpg) | [MechWorks 3D](https://www.youtube.com/shorts/5q39XVi5LKU) | 5.6 M |
| C. Toy | [C.jpg](C.jpg) | none | |
| D. X-ray | [D.jpg](D.jpg) | [XRayWonders](https://www.youtube.com/shorts/O2mMS9BsAZU) | 6 K |
| E. Pop-up book | [E.jpg](E.jpg) | [Graham Pop-up Art](https://www.youtube.com/shorts/Tct-1Z5jD9s) | 1.3 M |
| F. Clay | [F.jpg](F.jpg) | [Cage & Sky](https://www.youtube.com/shorts/TJ_Of2lJ3r4) | 829 K |
| G. Small world | [G.jpg](G.jpg) | [Mini World 1115](https://www.youtube.com/shorts/JxS3_OsAVM0) | 1 M |
| H. Chain reaction and music | [H.jpg](H.jpg) | [Music Marble](https://www.youtube.com/shorts/aPUWdg4Y87M) | 173 M |
| I. Living blueprint | [I.jpg](I.jpg) | [BIRUNATIKA](https://www.youtube.com/shorts/BSGvvc1NeU8) | 1.4 K |
| J. 8-bit pixel art | [J.jpg](J.jpg) | [Warp Dive](https://www.youtube.com/shorts/LeP0OmP00Qg) | 33 M |

A and C also exist as 12 s looping videos with their own music. D, E, F and I are stills: their motion and sound are not tested.

## B, G, H and J as 20 s videos (2026-12-26)

ian asked for these four at 20 s, the umbrella made from one problem to the next. All four tell the same story on the same beats (120 BPM), so only the look differs:

| Second | Problem | Part |
|---|---|---|
| 0 | the cloth leaks | 2: wax |
| 3 | it falls | 4: pole |
| 5 | it hangs shut | 6: ribs |
| 8 | it closes again | 9: lock |
| 10.5 | the wet pole slips | 12: handle |
| 13 | the finished umbrella | 16: the wind takes it apart, 19: only the cloth is left (loop) |

What each look adds: B shows the inside with name labels, G gives every step to the builders, H lets a marble cause every step and play every note, J turns the parts into items of a game.

**Kept as draft styles (ian, 2026-12-26):** "ke 4 style animasi sudah bagus", but they do not fit a video that runs on rhythm. The looks stay, the rhythm format does not go on. Watch them (720p copies, only on ian's computer, 20 MB, not in git): [B](draft/payung-B-20.mp4), [G](draft/payung-G-20.mp4), [H](draft/payung-H-20.mp4), [J](draft/payung-J-20.mp4).

**Went on as look `mini` (B207):** look G with a narrator and the formula problem > solution > problem is now official: [DESIGN-mini.md](../../DESIGN-mini.md), with `videos/niatnya-cuma-jaga-es-batu/` and `videos/niatnya-cuma-mau-beli-bakso/`.

## A second thing in look G: a click pen (2026-12-26)

ian chose to go on with G. To see if the look holds outside the umbrella, the same builders make a click pen on the same beats (sample P, `src/rakit/pulpen.ts`): spilled ink, + tube, it drips, + ball, it bends, + body, it keeps scribbling, + spring, the tip hides, + button, the pen writes, too many clicks blow it apart, spilled ink (loop). From the spring to the button its front half stands open with red cut faces: the cutaway of B inside the small world. The builders, the scaffold and the crane are shared (`src/rakit/tukang.ts`).

## Make them again

Run in `remotion/`. The results land in `out/rakit/`, which git ignores.

- `node scripts/rakitGaya.mjs [A B ...]`: the stills, `out/rakit/gaya/<id>.png`
- `node scripts/rakitTest.mjs <A|C> video`: 12 s with sound, `out/rakit/<id>/payung-<id>.mp4`
- `node scripts/rakit20.mjs <B|G|H|J|P> video`: 20 s with sound, `out/rakit/<id>/payung-<id>-20.mp4` (P: `out/rakit/P/pulpen-G-20.mp4`; `sheet [from to every]`: a contact sheet, `audio`: the sound only)

Code: `src/rakit/`: `clock20.ts` (the 20 s story), `belah.ts` (B), `mini.ts` (G), `kelereng.ts` (H), `pixel.tsx` (J), `nyata.ts` (A), `scene.ts` (C), `gaya.ts` and `Gaya.tsx` (stills and lettering). Sound: `scripts/rakitAudio20.mjs`.
