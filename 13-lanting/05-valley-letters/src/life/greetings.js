// Small stops on either side of the journey, with the same warm postage
// stamp in the first and last scenes. Positions are relative to furniture.
import {PI,deg,sin,cos,smooth,lerp,vecMix,mod} from '../core/math.js';
import {suite} from '../stations/kit.js';
import {walk} from './route.js';
import {note} from './post.js';
import {viewDistance} from '../core/spatial.js';

const Q=PI/2;
const read=(t)=>({
  sitting:true,turn:.194*cos(t*.477)+.33*sin(t*.239),nod:.12+.103*sin(t*.317),tilt:.067*cos(t*.281)
});
function earlyMail({cue},ctx,frames){
  const x=-.74,z=-1283.28;
  const a=suite([x,ctx.atlas.height(x,z),z,151*deg]);
  const level=(x,z)=>{
    const [u,h,v]=a.p(x,0,z);
    return ctx.atlas.height(u,v)-h+.061;
  };
  const floor=(p,x,z,yaw)=>[p,x,level(x,z),z,yaw];
  const mark=floor(0,.159,1.089,PI+.241);
  const spot=a.inside(-2.893,0,-1278.525);
  const here=floor(0,spot[0],spot[2],-1.812);
  const way=walk(a,[
    [0,...here.slice(1)],[1677,...here.slice(1)],floor(1678,spot[0],spot[2],2.695),
    floor(1680.996,1.047,-1.081),floor(1682.766,1.536,.349,.034),
    floor(1683.779,1.021,1.297,-.944),floor(1684.977,.348,1.178,-1.771),
    [1685.56,...mark.slice(1)],[1694.062,...mark.slice(1)],
    floor(1695.124,.211,1.251,Q),floor(1696.436,1.417,1.344,2.376),
    floor(1698.235,1.557,-.433,3.411),floor(1700.048,.845,-2.442),
    [1702.58,...here.slice(1)],[1800,...here.slice(1)]
  ],{scale:.989});
  cue((play,{phase:u},t,view,b)=>{
    if(viewDistance(view,...a.p())>194)return;
    const w=way(u),s=w.site;
    const lift=smooth(1688.047,1689.875,u);
    const slot=smooth(1690.15,1691.551,u);
    const take=smooth(1682.884,1683.617,u);
    const study=smooth(1685.449,1686.743,u);
    const look=study-smooth(1691.522,1693.431,u);
    const reach=take-smooth(1691.035,1692.493,u);
    const port=a.p(-.038,1.61,.526-.397*slot);
    const held=vecMix(s.p(.235,.951,.326),s.p(.026,1.18,.547),study);
    const p=vecMix(held,port,lift);
    // Both hands are keyed to the two lower corners of the envelope.
    // The one closest to the camera feeds the slot and lets go last.
    const pitch=lerp(lerp(.117,-.451,study),-Q,smooth(.117,.972,lift));
    const letter=a.child(...a.inside(...p),lerp(lerp(-1.353,-.656,study),.008,lift));
    function grasp(side,hold){
      const grip=letter.p(side*.123,-.031+.017*sin(-pitch),.012+.034*sin(pitch));
      const [u,h,v]=a.inside(...grip);
      const target=a.p(u,h,Math.max(.408*lift,v+.137*lift));
      return [...s.inside(...target).map(d=>d/.989),hold];
    }
    const pose={...w.base,lean:.049+.122*reach+.168*slot*reach,turn:.139*sin(t*.56)+.208*look,
      tilt:-.052*look,nod:.066+(1-lift)*.258*look-.201*lift*look,
      hands:[grasp(1,study*(1-smooth(.184,.826,lift))),grasp(-1,reach)]};
    play(s,'rose',pose,.989);
    if(take>.006&&slot<.988)b.matrix(letter.matrix,g=>g.pose(0,0,0,pitch,0,0,take,note));
  });
  const h=level(.173,1.135);
  Object.assign(frames,{
    stampLT:a.camera([-1.191,2.255,1.216],[.019,1.518,.571],34.872),
    feedLT:a.camera([-1.247,2.161,1.254],[.036,1.424,.566],39.832),
    tipLT:a.camera([-1.416,2.308,.471],[.061,1.434,.595],36.394),
    nearLT:a.camera([1.24,2.007,.798],[.011,1.436,.571],46.217),
    sendLT:a.camera([1.128,1.579,.331],[.101,1.492,.59],46.817),
    postLT:a.camera([-2.132,1.337,1.714],[.148,1.132+h,.549],46.656),
    collectLT:a.camera([-1.497,1.761,.093],[.079,1.384,.919],45.491)
  });
}
export function greetings(cast,ctx,frames){
  const {actor,cue}=cast;
  const {office:o,lower:l,loggia:g,winter:w,village:m}=ctx.sites;
  const world=suite([0,0,0]);
  const rest=(s,x,y,z,yaw,role,size=.971,bench=1,dx=0)=>{
    const seat=s.child(x,y,z,yaw);
    actor(seat,dx,.522*bench-.483*size,.083,0,role,read,size);
  };
  const h=(x,z)=>ctx.atlas.height(x,z);
  earlyMail(cast,ctx,frames);
  rest(world,7.55,h(7.55,-1277.5),-1277.5,184*deg,'old',1.012,1.073);
  rest(world,-1.21,h(-1.21,-1247.9),-1247.9,-4*deg,'plum');
  rest(o,-3.906,0,5.577,0,'old',1.013,1,.326);
  rest(o,3.811,0,5.535,0,'fern',.986,1.095);
  rest(o,-11.55,0,5.653,0,'rain',.831,1.2,-.421);
  actor(o,6.278,.013,5.931,-2.731,'sea',{lean:.157,nod:-.096},1.028);
  actor(o,-5.986,.022,7.169,.844,'guard',t=>({turn:.291+.363*sin(t*.467),tilt:-.061}),1.017);
  actor(o,14.565,.011,5.881,PI,'cream',{nod:.18,hands:[null,[.096,1.247,.422]]},.958);
  rest(l,15.226,-4.977,-18.148,-PI*.74,'old',.979);
  rest(l,11.366,0,5.554,PI,'scout',.826,1.172);
  rest(l,8.245,0,5.554,PI,'plum',.991,1.172);
  actor(l,3.431,-4.947,-19.175,.021,'porter',{turn:.226,hands:[[.143,.996,.391]]},1.028);
  actor(l,6.846,-4.947,-19.77,.071,'sky',{lean:.181,nod:-.108},.931);
  actor(l,17.239,-4.958,-12.93,-.041,'poppy',{turn:.19,hands:[[.033,1.23,.342]]},1.04);
  rest(g,5.231,.605,28.293,-Q,'porter');
  rest(g,27.572,.563,9.739,PI,'rose',.96);
  rest(g,31.118,.563,2.431,-Q,'scout',.854);
  rest(g,18.901,.579,11.154,0,'fern');
  actor(g,15.322,.584,4.429,PI+.203,'sea',t=>({lean:.079,nod:.289+.1*cos(t*.67),
    turn:.341*sin(t*.389),hands:[[-.235,1.148,.482],[.22,1.123,.481]]}),1.037);
  for(const [x,z,yaw,dye] of [[18.744,20.392,-.283,'old'],[21.71,23.412,1.691,'scout']]){
    const s=g.child(x,.579,z,yaw);
    actor(s,-.742,.018,.691,Q,dye,read,.976);
    actor(s,.951,.018,.691,-Q,dye==='old'?'plum':'poppy',read,.976);
  }
  rest(w,5.727,.563,5.323,-Q,'sea',1.028);
  rest(w,5.724,.563,-9.974,-Q,'rose');
  rest(w,-9.582,.563,3.487,Q,'plum');
  rest(w,-9.411,.563,10.392,Q,'fern');
  rest(w,-9.44,.563,-18.388,Q,'porter');
  actor(w,4.038,.562,8.115,-Q-.19,'scout',{turn:-.346},.861);
  actor(w,-6.761,.562,-4.513,Q-.34,'old',t=>({tilt:.067,turn:.273*cos(t*.7)}),1.013);
  actor(w,4.899,.561,-13.298,1.942,'rain',{nod:.118});
  rest(m,7.931,.563,14.28,-Q,'old',1.028);
  rest(m,7.758,.563,-3.792,-Q,'poppy',.938);
  rest(m,1.954,5.342,35.098,PI,'sea');
  rest(m,7.964,5.342,35.124,PI,'sky',.847);
  actor(m,-1.77,5.342,25.136,-PI+.175,'fern',{lean:.066,hands:[[.098,1.134,.371]]},.981);
  rest(m,6.65,4.905,37.387,0,'scout',.897,1.058);
  rest(m,3.82,4.905,37.387,0,'rose',.966,1.058);
  // A station guard at each point changes attention with the timetable.
  for(const [station,position,yaw,phase,skin] of [
    [l,[4.413,.037,2.857],-2.032,35,'guard'],
    [g,[3.352,.563,21.413],-1.797,337,'driver'],
    [w,[3.004,.563,1.744],-1.72,678,'guard'],
    [m,[2.976,.557,12.331],-1.344,337,'driver']
  ]){
    const s=station.child(...position,yaw);
    cue((play,state,t)=>{
      const u=mod(state.phase-phase+450,900)-450;
      const wave=smooth(-5,-2.84,u)-smooth(6.324,8.44,u);
      const watch=smooth(-17,-9,u)-smooth(11,13,u);
      play(s,skin,{wave,turn:-.56+.284*sin(.303*t)+.94*watch,nod:.042-.061*watch},1.032);
    });
  }
}
