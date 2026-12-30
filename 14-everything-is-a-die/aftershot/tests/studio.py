"""Desktop-only regression: research UI, fixed hand, configurable run,
probabilities, start/replay, and past-trigger hints, offline after first load."""
import json,os,sys
from browser import launch,click,lab,cap,download,layout,skip,start
def get_file(p,key,csv=False):
    with p.expect_download() as dl:
        lab(p,key)
    b=dl.value.path().read_text(encoding='utf-8-sig')
    return b.splitlines() if csv else json.loads(b)

def assert_width(p):
    bad=p.evaluate("""()=>['.workinner','.workbody','.sheet','.worknav','#studio','.p-side','.libinfo'].flatMap(sel=>Array.from(document.querySelectorAll(sel)).filter(q=>q.scrollWidth>q.clientWidth+3).map(q=>[sel,q.className,q.scrollWidth-q.clientWidth]))""")
    assert not bad,bad

def upload(p,key,doc):
    with p.expect_file_chooser() as ev:
        lab(p,key)
    ev.value.set_files(dict(name='experiment.json',buffer=json.dumps(doc).encode(),mimeType='application/json'))

def test(size):
    with launch(False,size) as p:
        def ctrl(k):return p.locator('[data-probe="'+k+'"]')
        def setit(k):return p.locator('[data-set="'+k+'"]')
        def view(k):
            lab(p,k);assert_width(p)
        if not p.locator('#studio').is_visible():click(p,'studio')
        assert p.locator('.summary-strip').first.inner_text().find('301 / 768')!=-1
        assert_width(p);cap(p,'dashboard')
        for key,hit in [('cue','79 / 768'),('baseline','164 / 384'),('release','301 / 768')]:
            setit('archive').select_option(key)
            assert hit in p.locator('.summary-strip').first.inner_text()
            assert_width(p)
        view('manual')
        assert p.locator('.read-box button').count()==11
        cap(p,'manual')
        for i in range(11):
            view('chapter:'+str(i))
            assert len(p.locator('.reading').inner_text())>390
            assert not p.locator('.reading').inner_text().count('undefined')
        print('chapters ok',size,flush=True)
        view('probe');cap(p,'probe')
        assert p.locator('.p-tally strong').all_inner_texts()==['278','188']
        for i in range(7):
            ctrl('case').select_option(str(i));assert_width(p)
            assert p.locator('.p-split').count()==2
        view('pReset')
        record=get_file(p,'pSave')
        view('pNext')
        assert ctrl('seed').input_value()=='4826'
        upload(p,'pLoad',record)
        p.wait_for_function("document.querySelector('[data-probe=seed]').value=='4825'")
        view('pRun')
        p.wait_for_function("document.querySelector('.p-evidence')?.innerText.includes('配对结果')",timeout=90000)
        q=get_file(p,'pData')
        assert [q['summary'][k] for k in ['plus','same','minus','n']]==[33,23,8,64]
        assert len(get_file(p,'pCsv',True))==129
        view('pExtreme:down');lab(p,'pBill:0')
        assert p.locator('.receipt').is_visible();click(p,'close')
        view('pReturn')
        print('isolated pairs ok',flush=True)
        view('items')
        assert p.locator('.libcard').count()==69
        view('type:ring')
        assert p.locator('.libcard').count()==45
        view('type:card')
        assert p.locator('.libcard').count()==13
        view('type:die')
        setit('find').fill('橡胶球')
        assert p.locator('.libcard').count()==1
        view('pSeed:ball')
        assert ctrl('dice-0').input_value()=='ball'
        view('odds')
        assert len(get_file(p,'probCsv',True))==128
        view('viewtype:die');view('focus:cap');view('hypo:cap')
        assert '撤销假设（1）' in p.locator('.workbody').inner_text()
        view('configure')
        a=p.locator('[data-cfg=chain]')
        a.fill('3')
        # click through blur without hitting the original button twice
        view('batch')
        assert p.locator('.trial-config').count()==1
        lab(p,'startBatch')
        p.wait_for_function("document.querySelector('.trial-config').textContent.includes('已完成')",timeout=100000)
        assert_width(p)
        t=get_file(p,'exportResult')
        assert t['params']['a']['cfg']['chain']==2 and t['params']['b']['cfg']['chain']==3
        assert len(t['a'])==len(t['b'])==3
        assert len(get_file(p,'trialCsv',True))==7
        assert len(get_file(p,'trialDownload')['ledger'])>5
        cap(p,'batch')
        print('batch ok',flush=True)
        view('tests')
        assert len(get_file(p,'statsCsv',True))==26
        view('economy:4')
        assert setit('agentB').input_value()=='norings'
        assert setit('batchSeed').input_value()=='963000'
        view('configure');cfg=get_file(p,'exportCfg')
        assert cfg['config']['freeRings']==[2,4,6,8,10,11]
        view('reset')
        upload(p,'importCfg',cfg)
        p.wait_for_function("document.querySelector('.run-draft').textContent.includes('bc413763')")
        view('reset')
        view('source');lab(p,'source:L02-046')
        frame=p.frame_locator('iframe')
        frame.locator('body').get_by_text('L02-046',exact=False).first.wait_for(state='attached',timeout=15000)
        click(p,'close')
        view('cases')
        assert len(get_file(p,'forkCsv',True))==761
        lab(p,'snapshot:830001:140')
        assert '3,654' in p.locator('dialog').inner_text()
        cap(p,'ledger');click(p,'close')
        lab(p,'branch:830000')
        p.wait_for_selector('#market .offer')
        assert p.locator('#market .offer').count()==3
        p.locator('[data-a=take-1]').hover()
        p.wait_for_selector('.recent-stats')
        assert '固定刚才的落点' in p.locator('.recent-stats').inner_text()
        cap(p,'ring')
        print('references and branch ok',flush=True)
        click(p,'take-1');click(p,'next')
        skip(p);click(p,'roll');click(p,'aim')
        p.keyboard.press('ArrowLeft');click(p,'cue')
        layout(p)
        click(p,'options');d=download(p);click(p,'close')
        assert d['phase']=='landed'
        p.context.set_offline(False);p.reload();p.wait_for_selector('[data-a=pay]',state='attached');p.context.set_offline(True)
        if p.locator('#studio').is_visible():click(p,'game')
        click(p,'options');assert d==download(p);click(p,'close')
        print('save and resume ok',size,flush=True)
if __name__=='__main__':
    test(tuple(map(int,sys.argv[1].split('x'))) if len(sys.argv)>1 else (1280,720))

