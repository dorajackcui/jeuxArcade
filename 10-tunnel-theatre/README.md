# Tunnel Theatre

<a href="https://open-plan-tunnel-theatre.dorajackcui.chatgpt.site/#walk"><img src="02-open-plan/open-plan.gif" width="49%" alt="Open Plan 的九张纸页收拢，办公室转到正面"></a> <a href="https://open-plan-tunnel-theatre.dorajackcui.chatgpt.site/inferno/#descend"><img src="03-inferno/inferno.gif" width="49%" alt="Inferno 从井口转到整塔，再靠近第一层"></a>

Three hand-drawn paper theatres built in Three.js. The camera passes through holes in solid boards. Each board has its own printed scene, cut edges and place in the binding. Turn a book sideways to see how the gaps make a whole street or office appear.

[Walk through Open Plan](https://open-plan-tunnel-theatre.dorajackcui.chatgpt.site/#walk) · [Descend into Inferno](https://open-plan-tunnel-theatre.dorajackcui.chatgpt.site/inferno/#descend) · [Read the office panorama](https://open-plan-tunnel-theatre.dorajackcui.chatgpt.site/#panorama) · [Dive down the shaft](https://open-plan-tunnel-theatre.dorajackcui.chatgpt.site/inferno/#dive)

## The three volumes

| Volume | Inside the book | Film | Extras |
| --- | --- | --- | --- |
| [I · Overtime](01-overtime/) | Follow the red carpet through eight gates to find the end of the working day. | [30 s](01-overtime/overtime.mp4) | [Folding model](01-overtime/overtime.glb) · [All nine leaves](01-overtime/leaves.jpg) |
| [II · Open Plan](02-open-plan/) | Watch the office assemble, turn to the front, then travel from the mailroom to the chairman. | [40 s](02-open-plan/open-plan.mp4) | [Folding model](02-open-plan/open-plan.glb) · [Panorama](02-open-plan/panorama.jpg) |
| [III · Dante’s Inferno](03-inferno/) | Look down through nine openings, pull back to see the tower and ride with two poets to the ice. | [48 s](03-inferno/inferno.mp4) | [Tower print](03-inferno/tower.jpg) · [Circle notes](03-inferno/README.md#reading-and-design) |

## Open offline

Download the repository and open a volume’s `index.html` in a WebGL 2 browser. The bundles and films are included. The two GLB files demonstrate how the boards fold. The browser editions and films include the character animation.

In **Open Plan** and **Inferno**, the controls fade during the tour. Tap or press Space to pause the camera. The clapperboard freezes the cast separately. The figures in close-up move on twos at 12 poses a second, while the camera tracks at the display rate.

## Rebuild

From this directory, install the pinned Three.js and esbuild versions, rebuild all three viewers and check the two exported models.

```sh
npm ci
npm run build
npm run check:models
```

For the browser checks, make Playwright available to Node and install Chrome, then run `npm test`. See each volume’s README for the drawing code, camera paths, film tools and references.
