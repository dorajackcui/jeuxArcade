"""Run from notebook root with Python 3 and duckdb. Pass a local data/run_events directory, or run without arguments to fetch the ten data shards."""
import duckdb,sys,json,csv,urllib.request
from pathlib import Path
revision="8f858b01a35c2099d18f9f8ff4d00788e965de45"
base=Path(sys.argv[1]) if len(sys.argv)>1 else Path('raw/data/run_events')
if len(sys.argv)==1:
 base.mkdir(parents=True,exist_ok=True)
 for n in [f"train-{i:05d}-of-00008" for i in range(8)]+["validation-00000-of-00001","test-00000-of-00001"]:
  dest=base/(n+'.parquet')
  if not dest.exists():urllib.request.urlretrieve(f'https://huggingface.co/datasets/marco-costa-ml/balatro-imitation-learning/resolve/{revision}/data/run_events/{dest.name}',dest)
con=duckdb.connect()
q=con.sql
q("create view ev as select * replace ('data/run_events/'||regexp_extract(filename, '[^/]+$') as filename) from read_parquet('"+str(base).replace("'","''")+"/*.parquet', filename=true)")
assert q("select count(*) from ev").fetchall()[0][0]==352147
q("""create table e as
select * exclude(objects),
list_transform(list_filter(objects,lambda x: x.zone='CurrentDeck'),lambda x: x.name)[1]deck,
list_transform(list_filter(objects,lambda x: x.zone='CurrentStake'),lambda x: x.name)[1]stake,
list_transform(list_filter(objects,lambda x: x.zone='TopShelfShopOfferingsAll'),lambda x: x.name)cards,
list_transform(list_filter(objects,lambda x: x.zone='PackShopOfferingsAll'),lambda x: x.name)packs,
list_transform(list_filter(objects,lambda x: x.zone='VoucherShopOfferingsAll'),lambda x: x.name)vouchers,
list_transform(list_filter(objects,lambda x: x.zone='CurrentJokersAll'),lambda x: x.name)jokers,
list_transform(list_filter(objects,lambda x: x.zone='CurrentConsumablesAll'),lambda x: x.name)consumables,
list_transform(list_filter(objects,lambda x: x.zone='PackOfferingsAll'),lambda x: x.name)packchoices,
list_transform(list_filter(objects,lambda x: ends_with(x.zone,'Selected')),lambda x: x.name)sel
from ev""")
con.execute(Path('tools/first.sql').read_text())
out=Path("evidence");out.mkdir(exist_ok=True)

def export(sql,name):
 res=q(sql)
 rows=[dict(zip(res.columns,row)) for row in res.fetchall()]
 # Keep frame indices. Frame-to-time mapping can vary by video.
 with (out/(name+'.csv')).open('w',encoding='utf-8-sig',newline='') as f:
  w=csv.DictWriter(f,fieldnames=rows[0].keys());w.writeheader()
  for r in rows:w.writerow({k:' | '.join(map(str,x)) if isinstance(x,list) else x for k,x in r.items()})
 (out/(name+'.json')).write_text(json.dumps(rows,ensure_ascii=False,indent=1))
 return rows
first=export("""
select video_id,run_index,step_index,frame_idx,filename,deck,stake,
 precash,payout,dollars,cards,packs,vouchers,action,action_subtype,sel,
 len(list_filter(cards,lambda x: starts_with(x,'j_'))) as faceup_jokers,
 coalesce(action='BuyShopItem' and action_subtype='buyandopenplanetstandardbuffoonpack' and len(sel)=1 and sel[1]='p_buffoon_normal',false) first_open_buffoon
from cohort order by video_id, run_index
""",'first800')
assert len(first)==800 and sum(r['first_open_buffoon'] for r in first)==498
assert all(r['packs'][0]=='p_buffoon_normal' for r in first)
assert len(set((r['video_id'],r['frame_idx']) for r in first))==800
for video in ['2537409124','2459594873']:
 run = 19 if video=='2459594873' else 1
 sql=f"""
select e.video_id,e.run_index,e.step_index,e.frame_idx,e.filename,e.deck,e.stake,e.ante,e.round,e.action,e.action_subtype,
e.hands_left,e.discards_left,e.deck_remaining,e.round_score,e.dollars,e.cash_out,e.reroll_price,e.jokers,e.consumables,
list_transform(list_filter(ev.objects,lambda x:x.zone='BlindToken'),lambda x:x.name) blind_token,
list_transform(list_filter(ev.objects,lambda x:x.zone='CurrentHandAll'),lambda x:x.name) hand,
e.cards,e.packs,e.vouchers,e.packchoices,e.sel,
list_transform(list_filter(ev.objects,lambda x:x.zone='CurrentJokersAll'),lambda x:x.stickers) as joker_stickers,
list_transform(list_filter(ev.objects,lambda x:x.zone='CurrentJokersAll'),lambda x:x.edition) as joker_editions,
e.jokers_total
from e join ev using(video_id,run_index,step_index,frame_idx)
where e.video_id='{video}' and e.run_index={run}
order by e.step_index"""
 rows=export(sql,video+'_'+str(run))
 print(video,len(rows))
 if video=='2537409124':
  assert [rows[i]['deck_remaining'] for i in [1,2,3,4]]==[44,39,34,31]
  assert rows[13]['round_score']==284
  assert rows[10]['dollars']==rows[20]['dollars']==0
  assert len(rows[20]['jokers'])==3
  assert rows[20]['jokers']==['j_sly','j_rocket','j_abstract']
pairs=export("""select c.video_id, c.run_index, c.frame_idx, c.step_index shop_step, v.step_index next_step,c.dollars before_cash,v.dollars after_cash,v.packchoices choices,v.action,v.sel selection,
 coalesce(v.action in ('SelectPackItem','SkipPack') and len(v.packchoices)=2 and len(list_filter(v.packchoices,lambda x: starts_with(x,'j_')))=2 and v.dollars=c.dollars-4 and (v.action='SkipPack' or (len(v.sel)=1 and v.sel[1] in v.packchoices)),false) ok
from cohort c left join e v on c.video_id=v.video_id and c.run_index=v.run_index and c.step_index+1=v.step_index
where c.action='BuyShopItem' and c.action_subtype='buyandopenplanetstandardbuffoonpack' and len(c.sel)=1 and c.sel[1]='p_buffoon_normal' order by c.video_id, c.run_index""",'pack498')
from collections import Counter
print(Counter((r['ok'],r['action']) for r in pairs))
print(Counter(r['selection'][0] for r in pairs if r['ok'] and r['action']=='SelectPackItem').most_common(10))
# Match the same run at eight points. Use only the first recognized PlayHand per round.
tempo_sql="""with played as(
 select e.video_id,e.run_index,e.round,e.ante,e.step_index,e.frame_idx,e.deck,e.stake,e.jokers,e.jokers_current,e.jokers_total
 from e join cohort c using(video_id,run_index)
 where e.step_index>c.step_index and e.action='PlayHand' and e.round between 2 and 9
 qualify row_number() over(partition by e.video_id,e.run_index,e.round order by e.step_index)=1
), usable as (
 select * from played where jokers_total=5 and len(jokers)=jokers_current and jokers_current between 0 and 5
 and len(list_filter(jokers,lambda item: starts_with(item,'j_')))=jokers_current
)
select * from usable qualify count(*) over(partition by video_id,run_index)=8
order by video_id,run_index,round"""
tempo=export(tempo_sql,'tempo')
long=export(tempo_sql.replace('2 and 9','2 and 18').replace('run_index)=8','run_index)=17'),'tempo18')
for i in range(2,10):
 ls=[r for r in tempo if r['round']==i]
 print(i,len(ls),round(sum(len(r['jokers']) for r in ls)/len(ls),3),sum(r['jokers_current']==5 for r in ls))
