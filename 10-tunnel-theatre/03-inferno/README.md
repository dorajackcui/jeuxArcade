# Dante’s Inferno

*Tunnel Theatre, Vol. 03*

[Open the theatre](index.html) · [Ride through the nine circles](https://open-plan-tunnel-theatre.dorajackcui.chatgpt.site/inferno/#descend) · [Fold the tower](index.html#tower) · [Look down the shaft](index.html#abyss) · [Film](inferno.mp4) · [Print](tower.jpg) · [Open Plan](../02-open-plan/index.html)

![The entrance to Dante's Inferno](preview.jpg)

A tiny brass lift drops past nine paper stages. On the left Dante holds on tight while Virgil points out the sights. The lift is an invention of this edition. The last stop is made of ice.

## How to read it

- **Circles** frames the actors from the front. Scroll or swipe vertically. Drag across the scene to rotate. The Roman numerals and up and down keys select a circle. Select its name to read a short note.
- **Tower** pulls the camera back. Drag to turn the model, scroll to zoom, adjust Open to close the book, or select a floor to visit it.
- **Abyss** looks through the holes in the boards. Start [**Descend**](index.html#descend) at the gate to look through the abyss, take in the full tower and follow the lift from Limbo to the ice. You can also [dive down the shaft](index.html#dive) from the book notes.
- The controls fade during the ride. Tap or press Space to pause. The clapperboard freezes the figures and Home returns to the gate. With reduced motion enabled, the book skips the opening sweep and the cast waits for the clapperboard.
- Turn on the speaker to hear *Descending Fortunes*, a two-step written for this edition. The orchestra loses instruments as the cage reaches the ice.

## Reading and design

The [Cornell University Library collection of early Inferno diagrams](https://exhibits.library.cornell.edu/visionsofdante/feature/mapping-hell) suggested two complementary views, the cutaway and the plan. The tower narrows by five percent from one level to the next. The [University of Texas overview](https://danteworlds.laits.utexas.edu/textpopup/inf0000.html) helped distinguish the circles and guardians. The characters and episodes below follow [Dante’s Inferno in Longfellow’s translation](https://www.gutenberg.org/files/1001/1001-h/1001-h.htm). Each stage condenses a few episodes into a sight gag.

| Circle | Cantos | On stage |
| --- | --- | --- |
| I · Limbo | IV | Homer and the other poets work on an everlasting reading list. |
| II · Lust | V | Minos counts with his tail as Paolo and Francesca lose their book in the wind. |
| III · Gluttony | VI | Three mouths, one bone, endless rain. |
| IV · Greed | VII | Hoarders and spenders roll giant coins under the eye of Plutus. |
| V · Wrath | VII–VIII | Phlegyas rows across the Styx while tempers flare on both sides. |
| VI · Heresy | IX–XI | Farinata rises from a red-hot tomb. |
| VII · Violence | XII–XVII | The Minotaur puts on boxing gloves between a centaur and the thorn wood. |
| VIII · Fraud | XVIII–XXX | The welcoming smile of Geryon, who delivers the poets here in XVII, conceals a scorpion’s tail. |
| IX · Treachery | XXXII–XXXIV | Three faces and six wings loom over the frozen lake of Cocytus. |

## Construction

The [V&A collection of paper peepshows](https://www.vam.ac.uk/articles/paper-peepshows) informed the bellows and separate cut prints. This digital mechanism uses a pierced cover, eight pierced decks and a solid final deck. The [Three.js model](src/model.js) has beveled holes, two pleated sides, floors, tabs, scenery, pillars, arches and 27 separate animated groups. The printed players pivot toward the page as the book closes. The backdrops and columns compress in height. The tiers, pop-ups and fold geometry are illustrative and have not been tested as a physical cutting pattern.

The [upper](src/upper.js), [middle](src/middle.js) and [lower](src/lower.js) groups use hand-authored paths and local joint motion, with a new exposure every twelfth of a second. The [camera](src/studio.js) moves independently. The film runs 48 seconds at 24 fps with an offline render of the same [score](src/score.js). The [vertical print](tower.jpg) is a separate 2,542 × 6,597 composition.

## Local build

Run from the series directory. The included HTML and bundle work offline. Rebuilding uses the shared Three.js and esbuild dependencies. The tools use Playwright with Chrome, and the movie renderer also uses FFmpeg.

```sh
npm ci
node 03-inferno/build.mjs
node 03-inferno/tools/check.mjs
node 03-inferno/tools/print.mjs
node 03-inferno/tools/film.mjs
```
