"""Run from this directory with optional Echo JSON playtest logs as arguments."""
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

def expected(log):
    # Replay this edition by visible label.
    script = """
    const {session,replayLabel} = require('./game.js')
    const game = session()
    const steps = []
    for (const e of JSON.parse(require('node:fs').readFileSync(0,'utf8'))) {
      if (e.note) continue
      const before=game.view()
      const num = e.label ? before.choices.find(c=>c.label===replayLabel(e.label)).number : Number(e)
      game.play(num)
      const after=game.view()
      if(e.label && (e.time !== before.time || e.place !== before.place || e.end !== after.end)) {
        throw Error('Original route changed at ' + e.label)
      }
      steps.push([num,after])
    }
    console.log(JSON.stringify(steps))
    """
    return json.loads(subprocess.check_output(['node','-e',script],input=json.dumps(log),text=True))

with tempfile.TemporaryDirectory() as temp, sync_playwright() as pw:
    portable = Path(temp) / 'test.html'
    subprocess.run([sys.executable, 'pack.py', str(portable)], check=True)
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'),
                                 args=['--enable-unsafe-swiftshader'])
    page = browser.new_page(viewport={'width':1280, 'height':800}, reduced_motion='reduce')
    page.route('http://localhost/game', lambda route: route.fulfill(path=portable,content_type='text/html; charset=utf-8'))
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.goto('http://localhost/game')
    page.wait_for_selector('#targets button')
    assert page.locator('#targets button').count()==4
    page.locator('[data-spot="1"]').click()
    page.locator('[data-choice="1"]').dblclick()
    assert page.locator('#clock').inner_text()=='15:10'
    assert page.locator('[data-choice="1"]').is_disabled()
    page.reload()
    assert page.locator('[data-choice="1"]').is_disabled()
    page.set_viewport_size({'width':375,'height':800})
    assert page.evaluate('document.documentElement.scrollWidth===innerWidth')
    page.set_viewport_size({'width':1280,'height':800})
    cases = [list('6113062106211111104522122172'),list('5420633054271'),list('2444441'),list('313420642121036210621545221221741642210'),list('410512031021064212103522122174'),list('313420521064212103642063305427')]
    cases.extend(json.loads(Path(file).read_text())['events'] for file in sys.argv[1:])
    for log in cases:
        steps = expected(log)
        page.evaluate("""steps => {
          game=PaperShift.session()
          pictures=true
          draw()
          for (const [n,expected] of steps) {
            const el=document.querySelector('[data-spot="'+n+'"]') || document.querySelector('[data-choice="'+n+'"]')
            if (!el || el.disabled) throw Error('Missing action ' + n)
            el.click()
            for(let i=0;i<2;i++){
              if (JSON.stringify(game.view())!==JSON.stringify(expected)) throw Error('Unexpected state '+n)
              for(const c of expected.choices) {
                const btn = document.querySelector('[data-choice="'+c.number+'"]')
                if(btn.disabled!==c.disabled || btn.querySelector('span').textContent!==c.label)
                  throw Error('Menu changed at '+c.label)
              }
              if ($('stage').hidden === pictures) throw Error('Mode switch')
              $('mode').click()
            }
          }
        }""",steps)
        assert not errors, errors
        print('Both modes matched terminal:',len(steps),'choices')
    browser.close()
