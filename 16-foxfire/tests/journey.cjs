// End-to-end rules check without a browser. Reload the saved record after
// each move, switch game slots, finish both lessons and play a complete match.
const assert=require('node:assert/strict');
async function run(){
  const {readProfile,scored,readGames,putSlot,gameKey,validGame,opponentMove,createGame}=await import('../src/session.js');
  const {newMatch,observe,encounter,takeAction,proceed,randomFrom}=await import('../src/game.js');
  const {guide}=await import('../src/display.js');
  const {held}=await import('../src/items.js');
  const {choose}=await import('../src/ai.js');
  const {replaySteps}=await import('../src/replay.js');
  let completed=0;
  for(let i=0;i<60;i++){
    let profile=readProfile(),slots={};
    const rng=randomFrom(i+7);
    function resume(state){
      assert.ok(validGame(state));
      slots=putSlot(slots,state,'right');
      const snap=readGames(JSON.parse(JSON.stringify({state,slots})));
      assert.deepEqual(snap.state,state);
      slots=snap.slots;
      return snap.state;
    }
    for(const index of [0,1]){
      let s=resume({...encounter('road',index,i),shown:true});
      assert.equal(held(s.items[0]).length,index?3:0);
      for(let guard=0;s.phase==='play';guard++){
        assert.ok(guard<20);
        const cue=guide(s,'left',null);
        const m=cue?.item?{type:cue.item,end:'left'}:cue?.edge?
          {type:'draw',end:cue.edge,target:cue.target==='keep'?0:1}:
          choose(observe(s,s.turn),'gentle',rng);
        const n=takeAction(s,m);
        assert.notEqual(n,s);
        s=resume(n);
      }
      assert.equal(s.phase,'match');
      profile=scored(profile,s);
    }
    assert.deepEqual(profile.road,[true,true]);
    let s=newMatch(rng);
    while(s.phase!=='match'){
      if(s.phase==='round'){
        assert.equal(replaySteps(s,s.round).length,s.log.filter(e=>e.round===s.round&&e.type!=='deal').length);
        const loser=1-s.winner,items=held(s.items[loser]);
        s=resume(proceed(s,rng));
        assert.equal(s.turn,loser);
        assert.deepEqual(s.carry[loser],items);
        assert.equal(held(s.items[loser]).length,items.length+2);
        assert.equal(held(s.items[1-loser]).length,2);
      }else if(s.phase==='empty'){
        const before=s;
        s=resume(proceed(s,rng));
        assert.deepEqual(s.items,before.items);
        assert.equal(s.turn,before.turn);
        assert.deepEqual(s.lamps,before.lamps);
      }else{
        if(!s.shown)s=resume({...s,shown:true});
        assert.deepEqual(replaySteps(s,s.round),[]);
        const n=takeAction(s,choose(observe(s,s.turn),'normal',rng));
        assert.notEqual(n,s);
        s=resume(n);
      }
      assert.ok(s.log.length<100);
    }
    assert.equal(s.wins[s.winner],2);
    assert.equal(slots['road-0'].state.phase,'match');
    assert.equal(slots['road-1'].state.phase,'match');
    const saved=slots[gameKey(s)];
    // Use a real calendar key to exercise daily validation.
    let daily=createGame('day',0,new Date(Date.UTC(2027,0,i+1)).toISOString().slice(0,10));
    for(let j=0;daily.phase!=='match';j++){
      assert.ok(j<34);
      daily=resume(daily.phase==='empty'?proceed(daily):takeAction(daily,opponentMove(daily,'normal')));
    }
    assert.equal(daily.phase,'match');
    assert.deepEqual(slots.classic,saved);
    completed++;
  }
  console.log(completed+' complete runs with two lessons, classic and daily modes passed.');
}
run().catch(err=>{console.error(err);process.exitCode=1;});
