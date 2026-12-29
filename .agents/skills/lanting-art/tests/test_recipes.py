import copy
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
import art


class RecipeTest(unittest.TestCase):
    def test_template_scripts(self):
        for scene in art.BUILTIN:
            files = {name: path for path, name in art.template_files(scene)}
            scripts = json.loads(files['package.json'].read_text())['scripts']
            for task in ('build', 'test'):
                tool = scripts[task].removeprefix('node ')
                self.assertTrue(files[tool].is_file(), (scene, task))

    def test_scopes_and_limits(self):
        for scene,spec in art.P['scenes'].items():
            for view in spec['views']:
                pair=art.fresh(scene,view)
                self.assertEqual(art.changes(art.validate(pair)),{})
            for k in pair['baseline']:
                for bound in ['min','max']:
                    pair['candidate'][k]=art.P['params'][k][bound]
                    art.validate(pair)
            self.assertEqual(len(pair['candidate']),16 if scene=='suimachi' else 13)

    def test_bad_inputs(self):
        for key,bad in [('time',True),('roi',[.2,.2,1,1]),('build','other'),
                        ('format','v0'),('camera',{}),('scene','../../path'),('feedback',[])]:
            with self.assertRaises(ValueError):
                art.validate(dict(art.fresh('niwa'),**{key:bad}))
        for key,bad in [('lampGain',99),('grainGain',True),('toneSteps',33.1),
                        ('wind',float('nan')),('sun',float('inf')),('unregistered',0)]:
            r=art.fresh('niwa')
            r['candidate'][key]=bad
            with self.assertRaises(ValueError):art.validate(r)

    def test_port_selected(self):
        r=art.fresh('suimachi')
        r['candidate'].update(roadValue=.75,lampGain=.78)
        with self.assertRaises(ValueError):art.transfer(r,'niwa','home',['lampGain'])
        r['decision']='B'
        with self.assertRaises(ValueError):art.transfer(r,'niwa','home',['roadValue'])
        moved=art.transfer(r,'niwa','home',['lampGain'])
        self.assertEqual(art.changes(moved),{'lampGain':[1,.78]})
        self.assertEqual(moved['decision'],'pending')
        self.assertEqual(moved['camera'],art.fresh('niwa')['camera'])
        r['decision']='A'
        self.assertFalse(art.changes(art.transfer(r,'niwa','home',['lampGain'])))

    def test_examples_and_playable(self):
        for name in ['road','leaf']:
            f=art.SKILL/'examples'/(name+'.json')
            r=art.read(f)
            report=json.loads(f.with_suffix('.report.json').read_text())
            self.assertEqual(art.changes(r),report['changes'])
            self.assertTrue(report['resetVerified'])
            r['feedback']='</script><b>DO_NOT_INTERPOLATE</b>'
            with TemporaryDirectory() as d:
                out=Path(d)/'index.html'
                art.publish(r,'candidate',out)
                self.assertNotIn('DO_NOT_INTERPOLATE',out.read_text(encoding='utf8'))

class ProjectTest(unittest.TestCase):
    def setUp(self):
        # Exercise an attached project without needing its files in the portable kit.
        profile=patch.object(art,'P',copy.deepcopy(art.P))
        profile.start()
        self.addCleanup(profile.stop)
        tmp=TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.project=Path(tmp.name)
        (self.project/'index.html').write_text('<head></head>')
        self.views=art.P['scenes']['suimachi']['views']

    def attach(self,**cfg):
        scene=dict(id='terrace',name='台地',template='suimachi',
                   views={k:self.views[k] for k in ('shop','street')})
        art.save(self.project/'art-scene.json',{**scene,**cfg})
        art.attach(self.project)

    def test_controls_isolated(self):
        old=art.fresh('suimachi')
        self.attach(controls={'riceHeight':dict(key='meadowHeight',label='草甸穗高',hint='草甸高度倍率。')})
        self.assertEqual(art.validate(old),art.fresh('suimachi'))
        self.assertEqual(art.params('terrace')['meadowHeight'],
                         dict(art.P['params']['riceHeight'],label='草甸穗高',hint='草甸高度倍率。'))
        recipe=art.fresh('terrace')
        self.assertEqual(recipe['view'],'street')
        self.assertNotIn('riceHeight',recipe['baseline'])
        self.assertEqual(art.trials('terrace')['road'][1:3],['roadValue',.75])
        for v in [.6,1.3]:
            recipe['candidate']['meadowHeight']=v
            art.validate(recipe)
        for v in [.615,1.31]:
            recipe['candidate']['meadowHeight']=v
            with self.assertRaises(ValueError):art.validate(recipe)
        recipe['candidate']['riceHeight']=recipe['candidate'].pop('meadowHeight')
        with self.assertRaises(ValueError):art.validate(recipe)
        out=self.project/'studio.html'
        art.studio(out)
        profile,_=json.JSONDecoder().raw_decode(out.read_text().split('const P=',1)[1])
        self.assertEqual(profile['start'],'terrace')
        self.assertEqual(profile['scenes']['terrace']['params'],art.params('terrace'))
        self.assertEqual(profile['scenes']['terrace']['defaultView'],'street')
        self.assertEqual(profile['scenes']['suimachi']['params'],art.P['params'])

    def test_template_and_trials(self):
        self.attach(template='niwa',views=art.P['scenes']['niwa']['views'])
        self.assertEqual(art.fresh('terrace')['view'],'home')
        self.assertEqual(art.defaults('terrace'),art.defaults('niwa'))
        self.assertNotIn('road',art.trials('terrace'))
        self.attach(id='quay',controls={'roadValue':dict(key='pathValue')})
        self.assertEqual(art.trials('quay')['road'][1],'pathValue')
        self.assertNotIn('road',art.trials('terrace'))

    def test_series(self):
        self.attach()
        self.attach(id='village',name='村庄')
        with self.assertRaisesRegex(ValueError,'唯一'):
            self.attach()
        out=self.project/'series.html'
        art.studio(out)
        profile,_=json.JSONDecoder().raw_decode(out.read_text().split('const P=',1)[1])
        self.assertEqual(set(profile['scenes']),{'niwa','suimachi','terrace','village'})
        self.assertEqual(profile['start'],'village')
        recipe=art.fresh('terrace')
        recipe['candidate']['roadValue']=.75
        recipe['decision']='B'
        result=art.transfer(recipe,'village','shop',['roadValue'])
        self.assertEqual(result['camera'],self.views['shop']['camera'])
        self.assertEqual(result['decision'],'pending')
        self.assertEqual(art.changes(result),{'roadValue':[1,.75]})

    def test_invalid_controls(self):
        for bad in [[],{'unknown':{}},{'riceHeight':{'max':5}},
                    {'riceHeight':{'key':'roadValue'}},{'sun':{'label':False}},
                    {'wind':{'key':'density'}},{'wind':{'key':'__proto__'}},{'wind':{'key':'speed'},'flow':{'key':'speed'}}]:
            with self.subTest(bad=bad),self.assertRaises(ValueError):
                self.attach(controls=bad)


if __name__=='__main__':unittest.main()
