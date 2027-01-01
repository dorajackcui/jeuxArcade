// Immediate tools rearrange or inspect. Bound tools settle atomically with
// a draw, so selecting, cancelling or changing ends never spends the item.
export const tools = {
  mirror: {name:'铜镜', text:'偷看这张暗牌'},
  fan:    {name:'折扇', text:'把这张移到另一端'},
  bell:   {name:'双铃', text:'两端一起拿，吉凶相抵', bound:true},
  hook:   {name:'玉钩', text:'隔一张，拿第二张', bound:true},
  brush:  {name:'朱笔', text:'这次抽到的吉凶互换', bound:true},
  candle: {name:'蜡烛', text:'这手之后再抽一次', bound:true},
  knot:   {name:'红绳', text:'抽完封住这端一手', bound:true},
  comb:   {name:'木梳', text:'把中间的牌移到这端'},
  kite:   {name:'纸鸢', text:'翻开两侧第二张牌'}
};
export const RELICS=Object.keys(tools);
export const attached=RELICS.filter(k=>tools[k].bound);
export const held=bag=>Object.keys(bag).filter(k=>bag[k]===true && RELICS.includes(k));
export const powerOf=move=>move.type==='draw' ? (move.double?'bell':move.skill || null) : move.type;
export function newBag(carry,count,rng) {
  const pool=RELICS.filter(key=>!carry.includes(key));
  const list=[...carry];
  for (let i=0;i<count && pool.length;i++) {
    list.push(...pool.splice(Math.floor(rng()*pool.length),1));
  }
  return Object.fromEntries([...list,...pool].map(key=>[key,list.includes(key)]));
}
export function blocked(view,key,end) {
  const n=view.cards.length, right=end==='right', i=right?n-1:0;
  if (key==='mirror' && view.cards[i])return '选暗牌';
  if (key==='bell' && n<2)return '至少两张';
  if (['fan','comb','hook','knot','kite'].includes(key) && n<3)return '至少三张';
  if (key==='kite' && view.open?.[1] && view.open[n-2])return '已经翻开';
  if (key==='candle' && view.chain)return '已连抽';
  if (key==='candle' && view.spark===i)return '已有灯芯';
  if (key==='knot' && view.rule==='frost')return '本局会封边';
  if (['knot','candle'].includes(key) && (view.deal===3 || view.mode==='road') && n===1)return '最后一张';
  return '';
}
