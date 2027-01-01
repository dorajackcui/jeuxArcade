// One opponent. These variations are confined to puzzles and daily play.
export const rules = {
  plain: {name:'普通', short:'吉牌自留，再抽一次'},
  tide:  {name:'移牌', tide:true, short:'抽一张后，同侧下一张移到另一端'},
  spark: {name:'灯芯', spark:true, short:'单抽带火的牌，送出也能再抽'},
  frost: {name:'封边', frost:true, short:'单抽后封住这端，双抽解封'},
  summit:{name:'移牌与灯芯', tide:true, spark:true, short:'单抽后移牌，拿到灯芯可再抽'}
};
export const chapters = [
  {name:'取牌',rule:'plain',host:'fox',level:'gentle'},
  {name:'道具',rule:'plain',host:'fox',level:'gentle'}
];
export const dailyRules=['tide','spark','frost','summit'];
export const ruleOf = state => rules[state.rule] || rules.plain;
export const numerals = '零一二三四五六七八九十';
export const indexName = i => i <= 10 ? numerals[i] : '十'+numerals[i-10];
