"""Deterministic Chromium playthrough. Run with Python Playwright and Chromium."""

import shutil
from pathlib import Path
import sys

from playwright.sync_api import sync_playwright
from pack import bundle


def run(html):
    with sync_playwright() as tool:
        browser = tool.chromium.launch(executable_path=shutil.which("chromium"),
                                       args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        page = browser.new_page(offline=True, has_touch=True, viewport={"width": 800, "height": 500})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        page.evaluate("window.requestAnimationFrame=fn=>{window.tick=fn;return 1}")
        page.set_content(html)
        page.wait_for_function("!!window.tick", polling=100)
        # Skip GPU draws between checkpoints, retaining all physics, input and camera updates.
        page.evaluate("""() => {
          window.timeMs=0;
          window.gameDraw=draw;
          window.framesForTest=n=>{
            for(let i=0;i<n;i++){
              draw=i===n-1 ? gameDraw : ()=>{};
              tick(timeMs+=50);
            }
          };
          framesForTest(1);
        }""")

        def move(keys, frames):
            for key in keys:
                page.keyboard.down(key)
            page.evaluate("framesForTest", frames)
            for key in keys:
                page.keyboard.up(key)
            assert not errors, errors[:2]

        def expect(check):
            assert page.evaluate(check), (check, page.evaluate("({...hero,entrance,found})"))

        move(["ArrowRight"], 116)
        move(["ArrowUp"], 6)
        expect("Math.abs(hero.x-24)<.15 && hero.z>3 && hero.grounded")
        move(["w", "Space"], 8)
        expect("!hero.grounded && hero.y>1.3")
        move(["w"], 8)
        expect("hero.grounded && hero.y===.92")
        move(["w", "Space"], 17)
        move([], 12)
        expect("hero.inside && entrance==='window' && hero.grounded")
        move(["s", "d"], 15)
        move([], 7)
        expect("found")
        move(["a"], 10)
        move([], 4)
        move(["s"], 9)
        move([], 6)
        expect("!hero.inside && found && entrance==='return'")
        move(["a"], 141)
        expect("hero.x<0 && hero.grounded && found")
        print("Bridge, window, crane and return passed")

        move(["r"], 6)
        expect("!found && !hero.inside")
        move(["d"], 141)
        move(["w"], 18)
        move([], 6)
        expect("hero.inside && entrance==='door'")
        move(["d"], 6)
        expect("found")
        print("Walking route passed")

        # Exercise both fingers together in a portrait touch viewport.
        move(["r"], 6)
        page.set_viewport_size({"width": 390, "height": 844})
        page.wait_for_function("document.body.classList.contains('touch')", polling=100)
        cdp = page.context.new_cdp_session(page)

        def point(element, finger, offset):
            box = page.locator(element).bounding_box()
            return dict(id=finger, x=box["x"]+box["width"]/2+offset, y=box["y"]+box["height"]/2)

        def touch(event, points):
            cdp.send("Input.dispatchTouchEvent", dict(type=event, touchPoints=points))

        stick = point("#pad", 0, 34)
        touch("touchStart", [stick])
        touch("touchStart", [stick, point("#leap", 1, 0)])
        move([], 7)
        expect("hero.x>-.3 && hero.y>1.1")
        touch("touchEnd", [])
        move([], 18)
        expect("hero.grounded && Math.abs(hero.vx)<.01")
        print("Touch movement, jump and release passed")

        # Isolate the optional crossing and falls from either shore.
        page.evaluate("""() => {
          const sim=trailPhysics();
          function travel(n,x=0){
            for(let i=0;i<n;i++)sim.step(x,0,1/120);
          }
          sim.placePlayer(6.2,-.66);
          for (const target of [.27,.49,.29,0]){
            sim.jump();travel(59,1);travel(46);
            if(!sim.p.grounded || sim.p.y!==target)throw Error('Bad landing '+target);
          }
          for(const side of [1,-1]){
            sim.placePlayer(side===1?6.93:14.07,.8);
            travel(34,side);
            if(!sim.wet)throw Error('No splash');
            travel(56);
            if(!sim.p.grounded || side*(sim.p.x-10.5)>0)throw Error('Wrong shore');
          }
        }""")
        assert not errors, errors[:2]
        print("Stepping stones and fall recovery passed")
        browser.close()


if __name__ == "__main__":
    run(Path(sys.argv[1]).read_text() if len(sys.argv)>1 else bundle("trail"))
