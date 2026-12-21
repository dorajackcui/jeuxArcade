"""Offline framing study. Requires Python Playwright and Chromium, only for QA."""

import csv
from pathlib import Path
import shutil
import sys

from playwright.sync_api import sync_playwright
from pack import STUDIES, bundle

# Keep the yaw fixed. Change either the vertical span or the angle of depression.
CASES = {"near": [7.2], "default": [], "wide": [13.8],
         "shallow": [9.18, 35, 27], "steep": [9.18, 35, 47]}

# Compare the full scene with a second pass of the same posed courier in isolation.
# Only the courier uses the top quarter of the page's alpha channel.
MEASURE = """args => {
  const {renderer, view, kitty, mill} = locationStudy;
  if (uniforms.overhead.value && args !== null) frameOverhead(view, mill, ...args);
  sampleFrame(550);
  const {width:w, height:h} = page;
  function pixels(){
    const data = new Uint8Array(w*h*4);
    renderer.readRenderTargetPixels(page, 0, 0, w, h, data);
    return data;
  }
  const frame = pixels();
  renderer.setRenderTarget(page);
  renderer.setClearAlpha(0);
  renderer.render(kitty.root, view);
  const isolated = pixels();
  renderer.setClearAlpha(1);
  renderer.setRenderTarget(null);
  let first=h, last=-1, full=0, seen=0;
  for (let i=0;i<w*h;i++){
    if(isolated[4*i+3] < 185) continue;
    const row = Math.floor(i/w);
    first=Math.min(first,row);
    last=Math.max(last,row);
    full++;
    if(frame[4*i+3] >= 185) seen++;
  }
  if(!full) throw Error('Courier outside the frame');
  return [last-first+1,full,seen];
}"""


def check(browser, out, report, scene, high):
    page = browser.new_page(viewport={"width": 768, "height": 576}, offline=True)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    page.evaluate("window.requestAnimationFrame=f=>{window.sampleFrame=f;return 1}")
    page.set_content(bundle(scene + ("-overhead" if high and scene in STUDIES else "")))
    page.wait_for_function("!!window.sampleFrame", polling=100)
    assert not errors, errors
    assert page.evaluate("uniforms.overhead.value") == high
    cases = CASES if high else {"low": []}
    if scene not in STUDIES:
        cases = {"default": None}  # Measure the authored shot, with its own pivot.
    for key, args in cases.items():
        height, full, visible = page.evaluate(MEASURE, args)
        assert not errors, errors
        if key in ("low", "default"):
            assert visible >= full * .99, (scene, key, full, visible)
            if scene.startswith("school"):
                assert 78 <= height <= 86, (scene, height)
        row = [scene, key, height, full, visible, round(100*visible/full, 2)]
        print(*row, flush=True)
        report.writerow(row)
        page.screenshot(path=out/f"{scene}-{key}.png")
    page.close()


def main(out):
    out.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as tool, (out/"views.csv").open("w", newline="") as log:
        browser = tool.chromium.launch(executable_path=shutil.which("chromium"),
                                       args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        report = csv.writer(log)
        report.writerow(["scene", "view", "height_px", "isolated_px", "visible_px", "visible_pct"])
        for scene in STUDIES:
            for high in [True, False]:
                check(browser, out, report, scene, high)
        for scene in ("school", "school-source", "school-palette", "school-reuse", "foundry-overhead-skylight"):
            check(browser, out, report, scene, True)
        browser.close()


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python3 check_views.py output-directory")
    main(Path(sys.argv[1]))
