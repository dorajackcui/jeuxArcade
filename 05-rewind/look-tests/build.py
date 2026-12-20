from pathlib import Path
def load(x): return Path(x).read_text()
dst=Path('paper-sky.html')
template=load('template.html') if Path('template.html').exists() else '<!DOCTYPE html><canvas id="screen" width="720" height="960"></canvas>{{files}}'
content='<script type="x-shader/x-fragment" id="fragment">'+load('ink.frag')+'</script>\n<script>\n'+load('art.js')+'\n'+load('graphics.js')+'\n'+(load('ui.js') if Path('ui.js').exists() else '')+'\n</script>'
dst.write_text(template.replace('{{files}}',content))
