# OVERTIME

[Open the book](index.html) · [Watch the 30-second film](overtime.mp4) · [Download the animated model](overtime.glb)

It’s nine at night. Mr. Tick says you’re free to go. Just follow the red carpet to the exit.

![The view from the front board, looking all the way down the street](preview.png)

## A walk down the street

Open `index.html` in a browser with WebGL 2. The viewer works offline. Turn on the speaker for *Overtime Rag* and press **Walk through**. The little EXIT sign is visible from the cover. Keep an eye on what’s behind it.

- **Walk through** takes 22 seconds. Pause with Space, click the picture or drag the timeline. Use the arrows to step between stops and Esc to return to the book.
- **Orbit** gives a view over the binding. Drag to turn the book, scroll or pinch to zoom and move **Open** to fold it. Double-click or double-tap to reset. The back cover doubles as a time card.
- **Layers** moves the two sets of pleats aside. Use the arrows or menu to inspect each leaf. Choose **All nine leaves** to bring the whole street back into view.
- **Clock out** prints a receipt. Try it twice.

## How the street fits together

![Nine leaves in reading order, with the unprinted space visible through each opening](leaves.jpg)

| Leaf | Place | Printed along the cut edge |
| --- | --- | --- |
| 01 | Overtime | A wide window with a winged eye and a raised title ribbon |
| 02 | Rush Hour | A clock with a looping arm races a clerk with a briefcase |
| 03 | On Hold | The telephone waves from under a sagging wire |
| 04 | Inbox | A winged envelope runs past a stack of unopened mail |
| 05 | Coffee Break | A grinning cup offers a $9.99 decaf |
| 06 | Payday | A dancing dollar makes a break for it while the tax pile grows |
| 07 | Out of Office | A rubber stamp denies the request |
| 08 | The Exit | Two white gloves point through the smallest gate |
| 09 | Monday | The street ends at a second clock |

Each street has buildings, an upper silhouette, a strip of pavement and its own cast or props. The painted edges of the carpet follow rays from one shared vanishing point. The far end of the street gets smaller twice, once in the drawing and again with physical distance. Move off axis and the near edge of each sheet covers a different part of the next street.

![The two accordion sides hold the pages 46 mm apart](structure.png)

## Looking at real tunnel books

In the V&A’s [paper peepshows](https://www.vam.ac.uk/articles/paper-peepshows), the [extended Thames Tunnel](https://vanda-production-assets.s3.amazonaws.com/2019/03/12/13/55/51/4cef81da-aa4f-403d-b5ef-63066b2f6f9f/thames_tunel_bellows.jpg) and the [view through it](https://vanda-production-assets.s3.amazonaws.com/2019/03/12/13/57/01/70056d2a-b547-4353-959e-4980dff9e328/thames_tunnel_view.jpg) show how repeated arches and a painted distance extend a short run of paper.

Princeton’s photographs of [*Ye Olde London Streete*](https://graphicarts.princeton.edu/2019/04/27/ye-olde-london-streete/) show the six panels from above and through the viewing hole. The uneven skyline and little pieces of road suggested giving every leaf its own ground and sky. The [Florence tunnel book demonstration](https://www.bilibili.com/list/7955996?bvid=BV18N411472j&oid=492119405) shows the city through the opening early in the video. Around 0:44 the changing angle reveals how the scalloped edges sit in the folds.

The lettering, streets, rubber-hose characters, paper patterns and music were drawn or composed for this book. The reference photographs and video are study material.

## Model and camera

![Exploded view with binding removed](layers.png)

The boards measure 240 × 168 mm. The covers are 2.6 mm thick and each inner leaf is 1.42 mm thick. Eight pairs of 26 mm strips form the V folds on each side. At a page spacing of `d` mm, each valley moves inward by `sqrt(26² − (d/2)²)` mm. The spacing runs from 4.2 to 46 mm. Including the cover relief, the book measures 37.96 mm deep when closed and 372.36 mm when open. **Layers** increases the spacing to 100 mm for inspection.

The [cutting code](src/cut.js) traces the printed contours, triangulates the faces and extrudes the edges. The [binding](src/model.js) positions the leaves and hinges. Each cutout has a solid paper edge and opaque faces. All nine leaves stay in place as the [camera](src/travel.js) travels through eight openings. The eye starts 322 mm in front of the first board and finishes 29 mm from the last one.

The GLB contains 11,760 triangles, 14 embedded textures and two clips, *Concertina* and *Clock out*. The second clip moves the hand of the clock and the cover badge. Lighting, the moving camera, paper grain, audio and numbered receipts belong to the viewer. The MP4 includes a 6.5-second view of the opening and assembly, the 22-second tracking shot and a final 1.5-second hold.

## Rebuild

The [cover](src/binding.js), [streets](src/scenery.js), [cast](src/people.js) and [Mr. Tick](src/director.js) share a 1200 × 840 drawing grid, five units per millimetre. [Overtime Rag](tools/score.py) synthesizes its own instruments and sound effects.

Run from the series directory with Node, the shared Three.js and esbuild dependencies, Playwright available to Node, and Chrome. The film also uses FFmpeg and Python 3 with NumPy. The checked-in viewer needs no build step.

```sh
npm ci
node 01-overtime/build.mjs
node 01-overtime/tools/export-glb.mjs
node 01-overtime/tools/audit-meshes.mjs
node 01-overtime/tools/film.mjs
node 01-overtime/tools/check-viewer.mjs
```

The exporter reloads the GLB to check the dimensions, animation keys and printed faces. The mesh audit checks connectivity, winding and triangle area. The viewer test opens the finished page from disk, checks all nine leaves and tests the camera controls, sound, receipt and small-screen layouts.
