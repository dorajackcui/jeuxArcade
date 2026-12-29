import {district} from '../core/district.js';
import {dynamicProp} from '../core/batches.js';
import {viewDistance} from '../core/spatial.js';
import {stationSquare} from './square.js';
import {lowerStation} from './lower.js';
import {aerialStations} from './aerial.js';
import {stepsToTown} from './stairwell.js';
import {goodsYard} from './yard.js';
import {valleyOffice} from './office.js';
import {connection} from './transfer.js';
import {upperEngine} from './winder.js';
import {bistro} from './bistro.js';
import {sidings} from './winter.js';
import {highWalk} from './walkway.js';
import {erika} from './erika.js';
import {parcelDepot} from './depot.js';
import {booking} from './booking.js';
import {skylight} from './skylight.js';
import {terminus} from './terminus.js';
import {panorama} from './swing.js';
import {terrace} from './terrace.js';
import {suite} from './kit.js';
import {mount} from '../rail/motion.js';
import {deg} from '../core/math.js';

export function stations(ctx,frames){
  const F=ctx.freight,way=ctx.way;
  const sites={
    office:suite([-52.66,796.582,-1894.97,97.64*deg]),
    lower:suite(F.lower),
    upper:suite(F.upper),
    loggia:suite(F.track),
    winter:suite(mount(way.main.frame(way.route.stops[1],9.3))),
    depot:suite(F.dock),
    village:suite(mount(way.main.frame(way.route.stops[2],9.3)))
  };
  sites.veranda=sites.winter.child(23.24,4.181,.172,19.14*deg);
  const rows=[],life=[];
  function add(name,s,build,update=null,centre=[0,0,0],r=30,high=20,range=182){
    const [x,y,z]=s.p(...centre);
    const item={name,x,y,z,radius:r,high,build,s,update,range};
    rows.push(item);
    if(update)life.push(item);
  }
  const workshop={ctx,frames,sites,add};
  valleyOffice(workshop);
  goodsYard(workshop);
  stepsToTown(workshop);
  aerialStations(workshop);
  lowerStation(workshop);
  stationSquare(workshop);
  connection(workshop);
  upperEngine(workshop);
  bistro(workshop);
  sidings(workshop);
  highWalk(workshop);
  terrace(workshop);
  panorama(workshop);
  terminus(workshop);
  skylight(workshop);
  booking(workshop);
  parcelDepot(workshop);
  erika(workshop);
  const facades=district(ctx,'stations',rows,(b,{s,build},lod)=>b.matrix(s.matrix,t=>build(t,ctx,lod)),{
    step:41,limit:3442,unit:17.4,cutoffs:[94,41,12.872],shadows:2,memory:43,rangeFactor:3,
    style:()=>[ctx.cfg.eaveDepth,ctx.cfg.crownScale,ctx.cfg.leafDetail].join()
  });
  const moments=dynamicProp(ctx,'Station clocks and doors',53812);
  function draw(view,t){
    facades.draw(view,t);
    moments.draw(b=>{
      for(const {s,x,y,z,update,range} of life){
        const d=viewDistance(view,x,y,z);
        if(d>range)continue;
        b.matrix(s.matrix,g=>update(g,ctx,t,d));
      }
    });
  }
  ctx.sites=sites;
  return {draw,rows,facades};
}
