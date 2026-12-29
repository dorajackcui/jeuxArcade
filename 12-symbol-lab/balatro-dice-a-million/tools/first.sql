create or replace view first as
with a as(
 select *,
 min(step_index) filter(where page_name='In_Shop') over w shopidx,
 min(step_index) filter(where action='CashOut' and round=1 and ante=1) over w cashidx,
 min(step_index) filter(where action='SkipBlind') over w skipidx
 from e window w as (partition by video_id,run_index)
)
select a.*,b.dollars preCash,b.cash_out as payout
from a left join e b on a.video_id=b.video_id and a.run_index=b.run_index and a.cashidx=b.step_index
where a.step_index=a.shopidx;
create or replace view clear as select * from first where ante=1 and round=1 and cashidx<shopidx and (skipidx is null or skipidx>shopidx) and len(cards)=2 and len(packs)=2 and len(vouchers)=1 and precash+payout=dollars;
create or replace view cohort as select * from clear where deck<>'b_challenge';
