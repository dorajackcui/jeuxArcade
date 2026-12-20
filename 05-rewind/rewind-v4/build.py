from pathlib import Path
base=Path(__file__).resolve().parent
def read(name):return (base/name).read_text()
src='\n'.join(read(s+'.js') for s in ['poses','art','graphics','puzzle','fish','sea','film'])
(base/'film.html').write_text('''<!DOCTYPE html><html lang="zh-Hans"><meta charset="UTF-8"><title>纸上夜航 · 第四版</title><style>body{background:black;display:grid;place-items:center;margin:0;height:100vh}canvas{height:min(100vh,133.33vw);aspect-ratio:3/4}</style><canvas width="720" height="960" id="screen"></canvas><script id="fragment" type="x-shader/x-fragment">'''+read('ink.frag')+'</script>\n<script>\n'+src+'\n</script></html>')
