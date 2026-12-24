# OPEN PLAN

*Tunnel Theatre, Vol. 02*

[Open the book](index.html) · [Watch the walkthrough](https://open-plan-tunnel-theatre.dorajackcui.chatgpt.site/#walk) · [Read the panorama](index.html#panorama) · [Watch the film](open-plan.mp4) · [Download the GLB](open-plan.glb)

The chairman promised everyone a window seat. Eighty-two applications came in before lunch.

![The whole office, looking through the cover](preview.png)

## Two ways to read the building

Open `index.html` in a WebGL 2 browser. Everything plays from this folder. The speaker in the top bar turns on *Window Seat*, an original jazz score. The stamp beside it sends a window request to the chairman.

[**Walk through**](index.html#walk) starts with the nine separate leaves. They gather into a book, turn from an oblique angle to face the viewer, and open a sightline down the office. The camera follows the red carpet past the mailroom, switchboard, accounts, drafting tables, canteen, boardroom and executive assistants. The camera passes through eight openings in the assembled model and stops at the corner office. Look up as you pass under the mailroom lamps. Two folding sections of coffered ceiling join the first three departments.

**Panorama** turns the same office into a long architectural cross section. Swipe or drag to follow the pipe across all eight rooms. The back walls fill in the openings from the book. Look for an unusually busy switchboard, a suspiciously empty vault and the price list under the free lunch sign. The [full image](panorama.jpg) measures 21,600 × 1,440 pixels.

The controls fade away during playback. Move the pointer to bring them back. In either mode, click the picture or press Space to pause the camera. The staff keep working. Use **Freeze cast** in the top bar to hold a pose while moving around the book. With reduced motion enabled, the figures start still. Press **Animate cast** to wake them.

Use the arrows to visit the next department and Esc to return to the book. In the book view you can rotate, zoom, double-click to reset and move the **Open** slider to fold the binding. **Layers** separates the nine leaves. The arrows and menu isolate any one of them.

## The crowd

Each row is staged twice, once in perspective down the central aisle and once at full size in the panorama. The upper offices alternate between side balconies and bridges. A clerk on a bridge can look over the people on the next floor without blocking the sightline to the far end.

| Department | At the desks | On errands | Detail |
| --- | ---: | ---: | --- |
| Mailroom | 6 | 2 | A necktie is chasing its owner. |
| Switchboard | 10 | 2 | A waitress has to carry a tower of cups up the steps. |
| Accounts | 11 | 1 | The ledgers are busy. Both counters still read zero. |
| Drafting | 10 | 2 | The revision team works right across from design. |
| Canteen | 11 | 2 | The only free item is water. |
| Boardroom | 10 | 2 | Growth and cuts share a balcony. |
| The Assistants | 11 | 2 | The mail carrier turns up again, still carrying the same parcels. |
| Corner Office | — | — | One chairman. Two feet on the desk. |

That makes 82 employee appearances and one chairman. Returning messengers, maintenance staff and clerks link the scenes. The ensemble uses 23 head designs, 14 desk routines, eight full-body errand figures and one very large tabby.

The [animation system](src/performance.js) redraws the figures at up to 12 poses per second. Each worker gets an individual tempo and starting beat. The operator catches a bouncing receiver, the typist alternates hands as the paper feeds through and a drafter hides a handheld game behind the newspaper. At the end of the camera ride, watch the chairman's nose.

![Nine leaves in their reading order](leaves.jpg)

## Construction

The cover is 360 × 192 mm. Eight V folds on each side space the nine leaves from 4.2 mm to 46 mm apart. The book is approximately 38.3 mm deep closed and 372.7 mm deep open. Each intermediate leaf has an architectural cutout, a projecting row of staff and a narrow printed ledge. The front row moves out as the book opens. The ledges telescope in this digital model.

![The open model seen over the paper hinges](structure.png)

The [building](src/building.js) and [office scenes](src/scenery.js) share a grid of five drawing units per millimetre. The [staff](src/staff.js), [errand figures](src/errands.js) and [chairman](src/chairman.js) are drawn in code. The [cutting tool](src/cut.js) extracts and extrudes the paper contours, including the holes. The [book model](src/model.js) supplies physical cut edges, backs, two folding ceiling bays and the side hinges. The [camera](src/travel.js) moves through the resulting geometry. The [panorama](src/panorama.js) is a separate drawing built from the same cast and scenery.

The GLB is a print edition with still characters, 24,616 triangles, 29 embedded textures and the *Concertina* and *Office clock* clips. The interactive viewer supplies the animated cast, lighting, camera journey, paper grain, sound and numbered receipts. The 40-second animated film opens with the separate leaves and their binding, tracks through the atrium for 32 seconds, then holds the last shot.

## Rebuild

Run from the series directory. The build uses Three.js and esbuild from the series package. Rendering and tests require Playwright available to Node and a local Chrome. The film also requires FFmpeg and Python 3 with NumPy for the [score](tools/score.py). The included offline edition is ready to open without installing these tools.

```sh
npm ci
node 02-open-plan/build.mjs
node 02-open-plan/tools/proof.mjs
node 02-open-plan/tools/film.mjs
node 02-open-plan/tools/export-glb.mjs
node 02-open-plan/tools/audit-meshes.mjs
node 02-open-plan/tools/check-viewer.mjs
```

The exporter reloads the model and compares open and folded dimensions, printed faces and animation keyframes. The mesh audit checks connectivity, winding and face area. The panorama proof compares eight exposures for each figure. The viewer test visits every leaf and department offline, including separate camera and cast playback, keyboard controls and narrow screens.
