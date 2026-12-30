from browser import launch,click,cap,download,start,skip,lab,layout
from pathlib import Path
import os,json
with launch(False,(1920,1080)) as p:
    start(p,654321);skip(p)
    layout(p)
    click(p,'clear');click(p,'suggest')
    before=p.locator('.hand-card.chosen').count()
    p.keyboard.press('n')
    p.locator('#note-topic').select_option(label='很有趣')
    p.locator('#note-body').fill('我很喜欢这个落点 <b>测试</b> #1')
    click(p,'pin')
    click(p,'roll');click(p,'history');click(p,'note')
    p.locator('#note-body').fill('我不知道是否应该出杆')
    click(p,'pin')
    click(p,'aim');click(p,'cue');click(p,'pay')
    click(p,'history')
    assert p.locator('.mark-list>div').count()==2
    assert '<b>测试</b>' in p.locator('.mark-list').inner_text()
    assert p.locator('.mark-list b').count()==2
    cap(p,'notes')
    doc=download(p)
    assert len(doc['notes'])==2 and doc['notes'][0]['step']==0 and doc['notes'][1]['step']==1
    if os.environ.get('SNAP'):Path(os.environ['SNAP'],'sample-notes.json').write_text(json.dumps(doc))
    click(p,'returnnote-0');click(p,'yes')
    assert p.locator('.hand-card.chosen').count()==before
    click(p,'history')
    assert p.locator('.mark-list>div').count()==1
    with p.expect_file_chooser() as fc:click(p,'import')
    fc.value.set_files(dict(name='notes.json',buffer=json.dumps(doc).encode(),mimeType='application/json'))
    p.wait_for_selector('[data-a=yes]');click(p,'yes')
    click(p,'history')
    assert p.locator('.mark-list>div').count()==2
    assert download(p)==doc
    click(p,'dropnote-1');click(p,'yes')
    assert p.locator('.mark-list>div').count()==1
    click(p,'close')
    click(p,'studio');lab(p,'manual');lab(p,'chapter:10')
    assert '标记此刻' in p.locator('.reading').inner_text()
    print('Feedback preserved, exported, branched, restored and removed',flush=True)

