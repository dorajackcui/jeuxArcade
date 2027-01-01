import { chances, edgeIndex, litWick, YOU, MAX_DEALS, LIMIT } from './game.js';
import { doubleChances } from './ai.js';

// Surface consequences using exactly the same information as the odds
// display. Even a contextual hint must not disclose the hidden order.
export function forecast(view,end,pair,rival='狐仙') {
  const p=chances(view)[edgeIndex(view.cards,end)];
  const finals=view.deal===MAX_DEALS && view.cards.length===(pair?2:1);
  const odds=pair?doubleChances(view):{plus:p,minus:1-p,cancel:0};
  const certain=odds.plus===1 || odds.minus===1 || odds.cancel===1;
  const amount=pair?2:1;
  const plus=pair?'两吉':'吉',minus=pair?'两凶':'凶';
  const text=target=>{
    const us=target===YOU;
    const n=view.lamps[target];
    if(odds.cancel===1)return finals?'相抵 · 比灯数':'相抵 · 换手';
    if(!certain && pair) {
      // Two like signs might be ruled out by one open sign or a count.
      if(!odds.plus)return n>2?'减两灯或相抵':'灭尽或相抵';
      if(!odds.minus)return n<4?'加两灯或相抵':'满灯或相抵';
    }
    const gain=odds.plus===1 || (!certain && us);
    const sign=gain?plus:minus;
    if(gain && n+amount>=LIMIT)return sign+' · '+(us?'满灯获胜':rival+'获胜');
    if(!gain && n-amount<=0)return sign+' · '+(us?'灯灭落败':'熄灯获胜');
    const effect=sign+(gain?' ＋':' －')+amount;
    if(finals)return effect+' · 比灯';
    if(pair)return effect+' · 换手';
    return effect+' · '+(!view.chain && (litWick(view,end) || us && gain)?'可再抽':'换手');
  };
  return [text(0),text(1)];
}
