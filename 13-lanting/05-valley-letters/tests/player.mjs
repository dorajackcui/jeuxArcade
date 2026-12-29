import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readAtlas} from '../src/land/atlas.js';
import {shapeGround} from '../src/land/sculpt.js';
import {stage,obstacles} from '../tools/research/continuity.mjs';
import {arrive} from '../src/app/arrive.js';
import {validView} from '../src/app/studio.js';
import {controller} from '../src/app/player.js';
import {places,tickets,carriage,routeViews} from '../src/app/places.js';
import {eyeOf} from '../src/view/frames.js';
import {gap} from '../src/core/path.js';
const atlas=readAtlas(new Uint8Array(readFileSync('assets/valley.zip')));
shapeGround(atlas);
const g=stage(atlas),check=obstacles(atlas),p=controller(g);
const {state:s,camera:c}=p;
function valid(){
  assert.ok(Object.values(c).every(Number.isFinite));
  assert.ok(c.span>0);assert.ok(c.lens>=0);
}
const warnings=[];
let examined=0,runs=0;
for(const aspect of [16/9,.46,1]){
  p.resize(aspect);
  for(const [stop,row] of places.entries()){
    p.visit(stop);
    for(const [i,[name]] of row.views.entries()){
      assert.equal(s.mark,name);
      assert.equal(s.view,i);
      assert.equal(s.hour,row.hour);
      valid();examined++;
      const error=check(c);
      if(error)warnings.push({name,aspect,error});
      p.nextSpot();
    }
  }
  for(const [id,route] of tickets.entries()){
    for(const [view] of carriage(route)){
      p.ride(id,{seat:view});
      valid();
      for(let i=0;i<=128;i++){
        p.scrub(i/128);
        p.prepare();valid();
        const pin=eyeOf(c);
        p.turn(.065,.034);p.prepare();
        if(view!=='chase')assert.ok(gap(pin,eyeOf(c))<1e-6);
        runs++;
      }
      p.tick(.01);
      assert.ok(s.ride.ended&&s.paused);
      p.alight();valid();
      assert.equal(s.mode,'free');
      assert.ok(!s.ride);
    }
  }
  p.visit(0);p.environment({hour:20.7});p.visit(6);
  assert.equal(s.hour,20.7);
  p.environment({followHour:true});
  p.visit(3,'crest');p.environment({season:'winter'});
  assert.ok(s.view<routeViews(3,s.season).length);
  p.environment({season:'grass'});
}
p.play(g.film.key('carriage'));
const before=eyeOf(c);
p.pause(true);p.stay();p.prepare();assert.ok(s.ride);assert.ok(s.paused);
assert.ok(gap(before,eyeOf(c))<1e-6);
p.seat('drive');p.scrub(.61);p.prepare();
const saved=p.bookmark();p.visit(0);p.restore(saved);p.prepare();
assert.deepEqual(c,saved.p);
p.play(0);for(let k=0;k<240*4;k++)p.tick(.25);
assert.equal(s.mode,'free');assert.equal(s.place,0);
p.ride(0);p.nextStop();p.nextStop();p.nextStop();assert.equal(s.ride.index,1);
p.ride(2);for(let k=0;k<5;k++)p.nextStop();assert.equal(s.ride.index,3);
p.alight();p.visit(0);
for(let i=0;i<160;i++){
  p.turn(.031,.002);p.zoom(i<75?.96:1.044);p.move(1,.4,1,.004);
  valid();
  const [x,y,z]=eyeOf(c);
  assert.ok(y>=atlas.height(x,z)+.215);
}
console.log(JSON.stringify({examined,runs,warnings}));
assert.deepEqual(warnings,[]);

for(const base of [-900,0,900,1800]){
  for(const id of [0,1,'lift']){
    const stops=id==='lift'?[19,35,225,275,381,407,583,752]:[123,337,493,641,672,726,929,997];
    for(const t of stops){
      const seconds=base+t;
      p.visit(4);s.phase=seconds;
      const a=g.service.at(seconds);
      const original=id==='lift'?a.lift:a.cars[id];
      p.board(id);const next=s.ride.body;
      assert.equal(s.ride.ticket.id,id);
      assert.ok(Math.abs(next.s-original.s)<1e-6);
      assert.ok(s.phase>=s.ride.start&&s.phase<s.ride.end);
      if(original.speed)assert.equal(s.phase,seconds);
      p.nextStop();
      valid();
    }
  }
}
p.play(g.film.key('fold'));assert.equal(s.weather,'rain');
p.play(g.film.key('close'));assert.equal(s.place,0);
p.play(g.film.key('village'));p.stay();assert.equal(s.mode,'free');
console.log('Vehicle boarding, half-hour changes, rain and cutaways OK');

// Every seat must survive a JSON round trip: position, relative gaze,
// focus correction, calendar and the direction of travel after resuming.
let restored=0;
for(const aspect of [16/9,.49]){
  p.resize(aspect);
  for(const [index,ticket] of tickets.entries()){
    for(const [seat] of carriage(ticket)){
      arrive(p,'?ride='+ticket.key+'&seat='+seat+'&at=.36&pause=1&weather=rain&season=leaves&hour=16');
      p.turn(-.02,.09);p.zoom(.841);
      g.focusOffset=.0816;g.cfg.aperture=.23;
      p.prepare();
      const first=JSON.parse(JSON.stringify(p.bookmark()));
      assert.ok(validView(first));
      assert.ok(!validView({...first,ride:{...first.ride,seat:'bogus'}}));
      assert.ok(!validView({...first,print:'foreign path'}));
      g.focusOffset=0;g.cfg.aperture=1;
      p.visit(4);p.restore(first);p.prepare();
      assert.equal(s.ride.seat,seat);assert.equal(s.ride.index,index);
      assert.equal(s.hour,16);assert.equal(s.season,'leaves');
      assert.equal(s.weather,'rain');assert.ok(s.paused);
      assert.equal(g.cfg.aperture,.23);assert.deepEqual(c,first.p);
      const pin=eyeOf(c);
      p.pause(false);p.tick(.2);assert.ok(gap(pin,eyeOf(c))>.2);
      restored++;
    }
  }
  arrive(p,'?film=5&pause=1');
  assert.ok(s.paused);assert.equal(s.mode,'film');assert.equal(s.chapter,4);
  p.scrub(.514986);p.prepare();
  const minute=p.bookmark();assert.ok(validView(minute));
  p.visit(5);p.restore(minute);p.prepare();
  assert.deepEqual(c,minute.p);assert.equal(s.elapsed,minute.film);
  assert.ok(s.paused);assert.equal(s.mode,'film');
  p.visit(0);
  for(const row of places)for(const [id] of row.views){
    arrive(p,'?view='+encodeURIComponent(id));
    assert.equal(s.mark,id);
  }
  arrive(p,'?view=double&weather=clear&season=winter&pause=1');
  assert.equal(s.mark,'double');assert.equal(s.season,'winter');
  arrive(p,'?view=heifer&ride=bad&season=constructor&hour=NaN&weather=invalid&film=9');
  assert.equal(s.mark,'double');assert.equal(s.weather,'clear');valid();
}
console.log(restored,'moving seats restored, camera links, film, calendar and invalid inputs OK');
