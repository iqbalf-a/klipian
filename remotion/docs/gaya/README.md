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

A, B and C also exist as 12 s looping videos with their own music. D to J are stills: their motion and sound are not tested.

## Make them again

Run in `remotion/`. The results land in `out/rakit/`, which git ignores.

- `node scripts/rakitGaya.mjs [A B ...]`: the stills, `out/rakit/gaya/<id>.png`
- `node scripts/rakitTest.mjs <A|B|C> video`: a video with sound, `out/rakit/<id>/payung-<id>.mp4`

Code: `src/rakit/` (`nyata.ts` A, `belah.ts` B, `scene.ts` C, `gaya.ts` and `Gaya.tsx` D to J).
