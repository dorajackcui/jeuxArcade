import json,collections
from pathlib import Path
def data(name):
 return json.loads(Path('evidence/'+name+'.json').read_text())
d=data('first800')
assert len(d)==800 and len({r['video_id'] for r in d})==123
assert all(r['packs'][0]=='p_buffoon_normal' and r['preCash']+r['payout']==r['dollars'] for r in d)
assert sum('buffoon' in r['packs'][1] for r in d)==66
assert sum(r['faceup_jokers'] for r in d if r['deck']!='b_ghost')==733
assert [(len(a),sum(x['first_open_buffoon'] for x in a)) for a in [[r for r in d if r['faceup_jokers']==n] for n in range(3)]]==[(70,56),(343,223),(387,219)]
pk=data('pack498')
assert len(pk)==498
ok=[r for r in pk if r['ok']]
assert len(ok)==458 and sum(r['action']=='SkipPack' for r in ok)==33
for name,n in [('j_popcorn',14),('j_ice_cream',11)]:
 assert sum(name in x['choices'] for x in ok)==17
 assert sum(x['action']=='SelectPackItem' and name in x['selection'] for x in ok)==n
for f,k,z in [('tempo',8,574),('tempo18',17,318)]:
 x=data(f)
 runs=[x[i:i+k] for i in range(0,len(x),k)]
 assert len(runs)==z
 assert all([r['round'] for r in a]==list(range(2,k+2)) for a in runs)
 if k==8:
  a=[r for r in runs if len(r[0]['jokers'])==1]
  assert len(a)==377 and sum(r[0]['jokers'][0] in r[-1]['jokers'] for r in a)==253
  assert sum(r[-1]['jokers_current']==5 for r in runs)==312
 else:
  a=[r for r in runs if r[7]['jokers_current']==5]
  assert len(a)==190 and sum(sorted(r[7]['jokers'])!=sorted(r[-1]['jokers']) for r in a)==184
hands=[(205,60),(180,8),(70,12),(206,24)]
def scores(F):return [int(c*((m+F)*1.5+10)*195*9/400) for c,m in hands]
assert scores(54)==[162798,81344,33476,114785] and sum(scores(0))==157491
assert [x['name'] for x in data('handcheck')[-1]['hand'] if x['is_debuffed'] and x['selected']]==['10_clubs','8_clubs']
c=data('catalog')
assert len(c)==642 and sum(x['game']=='B' for x in c)==326 and sum(not x['effect'] for x in c)==15
assert sum(x['unlock'].startswith('Available') for x in data('jokers'))==105
assert all(x['src'].startswith('https://') for x in c)
assert len(set((x['game'],x['type'],x['name']) for x in c))==642
print('All counts and score calculations verified.')
