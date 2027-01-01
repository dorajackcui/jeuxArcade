import { problem, observe, takeAction, YOU } from './game.js';
import { solve } from './ai.js';

// All positions are open, all have five signs and a unique winning first move.
// Gear on each side: f is the fan, b the bell. Empty means already spent.
const positions=[
  ['两点萤光','plain','++---','33','/',-1,'若先把凶签送走，谁会拿到并排的两张吉签？'],
  ['隔岸有灯','plain','-++--','33','/',-1,'两端都是凶。别把连在一起的吉签送到对方手边。'],
  ['借东风','plain','+-++-','35','f/',-1,'对面只差一盏。先把一对相邻的吉签送到同一端。'],
  ['迟一声铃','plain','++--+','24','b/',-1,'两吉齐取会立刻换手。先收一张，再看两端。'],
  ['逆水行舟','tide','-++--','33','/',-1,'和第二题一样的签序，水流会把相邻签带到另一端。'],
  ['双舟并渡','tide','+-+-+','24','b/',-1,'双签不引发回澜。看看一并收下两吉能留下哪三张。'],
  ['萤火照影','spark','+-+--','35','f/',3,'灯芯藏在凶签上。移走挡路的那张，它就能帮你连动。'],
  ['风铃夜话','spark','--+-+','13','fb/f',3,'用扇先把灯芯推到手边，再算双签能否一举点两灯。'],
  ['寒枝','frost','-++--','33','/',-1,'想让对手取右端，就先在左边结霜。'],
  ['余音破冰','frost','+-+--','22','b/',-1,'自留吉签后左端会被封。合欢铃能一次取走两端。'],
  ['檐下雪','frost','++-+-','35','f/',-1,'第一手之后将被迫换端。把一张凶签移到另一端，留作连动时的礼物。'],
  ['一灯归山','summit','+---+','13','fb/f',3,'移走右吉，露出灯芯凶。回澜之后，两端能否同时送出？']
];

export const puzzles=positions.map(([name,rule,signs,counts,tools,spark,clue])=>({
  name,rule,layout:[...signs].map(s=>s==='+'?1:-1),lamps:[...counts].map(Number),
  gear:tools.split('/'),spark,clue,
  host:({tide:'crane',spark:'stag',frost:'raven'})[rule] || 'fox'
}));

// Shown only on request after finishing. These explain *why* the
// first move works regardless of which losing alternative was compared.
export const lessons=[
  '左边连着两张吉。先自留，连拿两盏灯。余下三凶，对方先送，最后你仍能多守住一盏。',
  '先送右凶，留下凶吉吉凶。不论对方拿哪一端，两张相邻的吉签都会落到你手边。',
  '把右凶扇到最左，右边就有两张吉。收下这两张后，对面还差一盏，却只能从两张凶里选。',
  '先收左吉，趁连动用铃取两吉，一回合亮三盏。先响铃就会换手，留下一张吉给对方。',
  '送走左凶，回澜把相邻的吉推到最右。对手先拿哪张吉，另一张都会被水流推到内侧。',
  '用铃收走两吉，留下凶吉凶。对方先取一凶，回澜会把吉送到你能拿的位置。',
  '右扇露出灯芯凶。把它送出还能连动，右边的吉可以自己收，先追平灯数。',
  '右扇把吉移到左端，露出右端的灯芯凶。把凶送走，再响铃，两端的吉就能一起收下。',
  '送左凶后，左端虽露出吉，却已被霜封。对手只能取右凶，左吉正好留给你。',
  '左吉留给自己可连动。此时虽封了左端，铃能同时取走两凶，正好熄灭对方的两盏灯。',
  '右扇先把凶移到最左。右吉自留后，霜封迫你改取左端。把凶送走就能追平。',
  '先用右扇，再把灯芯凶送出。回澜将相邻的凶推到最左，铃可以把两凶一起送出。'
];

export function puzzleAt(index) {return problem(index,puzzles[index]);}

export function hintFor(state,showMove=false) {
  if(!state.moves && state.log.length===1 && !showMove) return puzzles[state.index].clue;
  const {winner,move}=solve(observe(state,YOU));
  if (winner!==YOU)return '对手已能保证获胜。可以悔一步，换个顺序。';
  const side=move.end==='left'?'左':'右';
  if(move.type==='fan')return '先选'+side+'签，使用流风扇。';
  const take=move.double?'用合欢铃取两端':'取'+side+'签';
  return take+'，'+(move.target===YOU?'留给自己。':'交给对方。');
}

// Reconstruct from the immutable opening up to, but excluding, the previous
// human decision. This rolls back all replies too, even after reload.
export function undoProblem(state) {
  if(state.mode!=='puzzle')return state;
  let i=state.log.length-1;
  while(i>0 && state.log[i].actor!==YOU)i--;
  if(!i)return state;
  return state.log.slice(1,i).reduce((s,a)=>takeAction(s,a),puzzleAt(state.index));
}
// Compare decisions at exactly the same position, not the first and last
// boards of the entire game. This is only valid for *finished*, open puzzles.
export function decisionFork(state) {
  if(state?.mode!=='puzzle' || state.phase!=='match')return null;
  const match=(a,b)=>a.type===b.type && (a.double && b.double || a.end===b.end && !!a.double===!!b.double)
    && (a.type!=='draw' || a.target===b.target);
  let before=puzzleAt(state.index), number=0;
  for(const event of state.log.slice(1)){
    const after=takeAction(before,event);
    if(after===before)return null;
    if(before.turn===YOU){
      number++;
      const result=solve(observe(before,YOU));
      const actual=result.choices.find(c=>match(c.move,event));
      if(!actual)return null;
      if(result.winner===YOU && (state.winner===YOU || actual.winner!==YOU)){
        const good=actual.winner===YOU?actual:result;
        const bads=result.choices.filter(c=>c.winner!==YOU);
        // Prefer a counterexample that changes just the chosen end.
        const opposite=bads.find(c=>!c.move.double && !good.move.double && c.move.type===good.move.type &&
            c.move.target===good.move.target && c.move.end!==good.move.end);
        const bad=actual.winner!==YOU?actual:opposite||bads[0];
        if(bad) {
          const line=({move})=>({move,after:takeAction(before,move)});
          return {before,number,chosenGood:actual.winner===YOU,good:line(good),bad:line(bad)};
        }
      }
    }
    before=after;
  }
  return null;
}
