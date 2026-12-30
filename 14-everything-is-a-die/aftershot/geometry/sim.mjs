// One deterministic rigid-body solver for play, tests and balance runs.
// A cue is a second physical solve from stationary poses. It never draws a new orientation.
import R from '@dimforge/rapier3d-compat'
import {Quaternion} from 'three'
import {rng,X,Z} from './objects.mjs'
import {bodiesFor,spec,metals} from './cards.mjs'
export const ready=R.init()
export const HZ=80
function rotation(rand){
 const a=2*Math.PI*rand(),b=2*Math.PI*rand(),s=rand(),u=Math.sqrt(s),v=Math.sqrt(1-s)
 return new Quaternion(v*Math.sin(a),v*Math.cos(a),u*Math.sin(b),u*Math.cos(b))
}
const cache={}
function hulls(k){
 return cache[k]??=spec[k].cols.map(p=>{
  const c=p.ball?R.ColliderDesc.ball(p.ball).setTranslation(...p.pos)
    :p.box?R.ColliderDesc.roundCuboid(...p.box,p.rho):R.ColliderDesc.roundConvexHull(new Float32Array(p.pts.flat()),p.rho)
  if(p.mass)c.setMass(p.mass)
  else c.setDensity(p.density||1)
  c.setFriction(k==='sponge'?1.47:.64).setRestitution(k==='ball'?.77:k==='sponge'?.03:.23)
  if(k==='ball')c.setRestitutionCombineRule(R.CoefficientCombineRule.Max)
  if(k==='sponge')c.setRestitutionCombineRule(R.CoefficientCombineRule.Min)
  return c.setActiveEvents(R.ActiveEvents.CONTACT_FORCE_EVENTS)
 })
}
const uniq=a=>[...new Set(a)]
const flat=(x,y,z)=>({x,y,z})
const wallRule=(obj,spring)=>spring?obj.setRestitution(.96).setRestitutionCombineRule(R.CoefficientCombineRule.Max):obj.setRestitution(.36)
export function simulate(keys,seed,collect=false,opts={}){
 const {cue=null,slick=false,spring=false,pulse=false,factor=1,scatter=1,field=1,focus=[0,0]}=opts
 const ids=bodiesFor(keys),n=ids.length
 if(!n||n>40||cue&&(cue.body<0||cue.body>=n||!Number.isFinite(cue.angle)||cue.poses.length!==n))throw Error('物件输入不完整')
 const rand=rng(seed),rr=()=>2*rand()-1
 const world=new R.World(flat(0,-22,0)),events=new R.EventQueue(true)
 world.timestep=1/HZ;world.numSolverIterations=4
 const flagged=!!cue
 try{
  const base=R.ColliderDesc.cuboid(12,.3,10).setTranslation(0,-.3,0).setFriction(slick?.074:.74).setRestitution(.18)
  if(slick)base.setFrictionCombineRule(R.CoefficientCombineRule.Min)
  const floor=world.createCollider(base),rails=new Set()
  for(const d of [-1,1]){
   rails.add(world.createCollider(wallRule(R.ColliderDesc.cuboid(.3,55,9).setTranslation(d*(X*factor+.3),54,0).setFriction(.42),spring)).handle)
   rails.add(world.createCollider(wallRule(R.ColliderDesc.cuboid(9,55,.3).setTranslation(0,54,d*(Z*factor+.3)).setFriction(.42),spring)).handle)
  }
  const slots=Array.from(ids.keys())
  for(let i=n-1;i>0;i--){const j=Math.floor(rand()*(i+1));[slots[i],slots[j]]=[slots[j],slots[i]]}
  const bodies=[],owners=new Map(),colliders=[]
  for(const [i,{k}] of ids.entries()){
   const desc=R.RigidBodyDesc.dynamic().setCanSleep(!!cue)
   if(cue){
    const p=cue.poses[i]
    desc.setTranslation(...p.slice(0,3)).setRotation(new Quaternion(...p.slice(3)).normalize())
   }else{
    const a=slots[i],h=5.1+2.91*Math.floor(a/2)+.57*(a%2),x=a%2?1.72:-1.72,z=n<=2?.82*rr():1.09*(Math.floor(a/2)%2?1:-1)
    const q=rotation(rand),d=rr(),vy=-1.3-rand()*2.25,dz=rr()
    const t=(vy+Math.sqrt(vy*vy+44*(h-.75)))/22,travel=Math.max(.25,(1-Math.exp(-.55*t))/.55)
    const v=flat((focus[0]-x)/travel+d*2.77*scatter,vy,(focus[1]-z)/travel+dz*2.77*scatter)
    desc.setTranslation(x,h,z).setRotation(q).setLinvel(v.x,v.y,v.z).setAngvel(flat(rr()*12,rr()*11,rr()*12))
   }
   const body=world.createRigidBody(desc.setLinearDamping(k==='ball'?.89:.55).setAngularDamping(k==='sponge'?3.5:k==='ball'?2.4:1.55))
   bodies.push(body)
   for(const geom of hulls(k)){
    const c=world.createCollider(geom,body)
    owners.set(c.handle,i);colliders.push(c)
   }
  }
  if(cue)for(const body of bodies)body.sleep()
  if(cue&&cue.speed!==0){
   const b=bodies[cue.body],speed=cue.speed??10,mag=Math.min(2.8,Math.max(.63,b.mass()))**(-.24)
   const x=Math.cos(cue.angle),z=Math.sin(cue.angle)
   b.applyImpulse(flat(x*speed*mag*b.mass(),(cue.lift??1.85)*b.mass(),z*speed*mag*b.mass()),true)
   b.setAngvel(flat(z*11,1.55,-x*11),true)
  }
  const magnets=ids.flatMap(({k},i)=>k==='magnet'?[i]:[])
  const magnetic=ids.flatMap(({k},i)=>metals.includes(k)?[i]:[])
  const shot=()=>bodies.map(b=>{const p=b.translation(),q=b.rotation();return [p.x,p.y,p.z,q.x,q.y,q.z,q.w]})
  const frames=collect?[shot()]:[],impacts=[],wallHits=[],seen=new Set(),walls=new Set()
  // Hits must clear an integrated impulse threshold. Only a chronological path
  // from the individual body hit by the cue can recruit a new participant.
  const mass=bodies.map(b=>b.mass()),before=Array(n)
  const touched=new Map(),transfers=[]
  if(cue)touched.set(cue.body,0)
  let step=0,gated=[],settled=false
  const onEvent=e=>{
   const first=e.collider1(),last=e.collider2(),a=owners.get(first),b=owners.get(last)
   if(a===undefined||b===undefined){
    const body=a??b,other=a===undefined?first:last
    if(body!==undefined&&rails.has(other)&&!walls.has(body)&&e.totalForceMagnitude()/HZ>.045){
     walls.add(body);wallHits.push([step,body])
    }
    return
   }
   if(a===b)return
   const code=Math.min(a,b)*n+Math.max(a,b)
   if(seen.has(code)&&(!cue||touched.has(a)&&touched.has(b)))return
   const J=e.totalForceMagnitude()/HZ
   if(J>.05&&!seen.has(code)){seen.add(code);impacts.push([step,a,b])}
   if(cue&&(!touched.has(a)||!touched.has(b))){
    const u=before[a],v=before[b]
    // Resting objects can exert weight and friction on one another on every step.
    // Require an incoming motion, or a large impulse transmitted in this same step.
    const j=J/Math.min(mass[a],mass[b])
    const dv2=(u.x-v.x)**2+(u.y-v.y)**2+(u.z-v.z)**2
    if(j>.43&&(dv2>.6||j>1.55))gated.push([a,b])
   }
  }
  const propagate=()=>{
   let change=true
   while(change){
    change=false
    for(const [a,b] of gated){
     if(touched.has(a)===touched.has(b))continue
     const from=touched.has(a)?a:b,to=from===a?b:a
     touched.set(to,step);transfers.push([step,from,to]);change=true
    }
   }
   gated.length=0
  }
  let last=null,steady=0
  const fieldOn=!flagged&&magnets.length&&magnetic.length
  const min=flagged?31:Math.max(82,fieldOn?188:0,pulse?154:0)
  const maxSteps=opts.diagnosticSteps||1200
  for(let i=0;i<maxSteps;i++){
   step=i
   if(!cue&&pulse){
    if(i===79)world.gravity=flat(0,27,0)
    if(i===110)world.gravity=flat(0,-22,0)
   }
   if(i>=320&&i%40===0)for(const b of bodies){b.setAngularDamping(4+(i-320)/17);b.setLinearDamping(1.7+(i-320)/35)}
   if(fieldOn&&i<185)for(const m of magnets){
    const a=bodies[m],p=a.translation()
    for(const j of magnetic){
     const b=bodies[j],v=b.translation(),x=p.x-v.x,y=p.y-v.y,z=p.z-v.z
     const f=field*.132*Math.min(a.mass(),b.mass())/Math.max(.95,x*x+y*y+z*z)
     b.applyImpulse(flat(x*f,y*f*.38,z*f),true);a.applyImpulse(flat(-x*f,-y*f*.38,-z*f),true)
    }
   }
   if(cue)for(let j=0;j<n;j++)before[j]=bodies[j].linvel()
   world.step(events);events.drainContactForceEvents(onEvent)
   if(gated.length)propagate()
   if(collect&&i%2===1)frames.push(shot())
   if(i<min||i%8!==7)continue
   const pose=collect?frames.at(-1):shot()
   let quiet=!!last
   for(let b=0;b<n&&quiet;b++){
    let dif=0
    for(let t=0;t<7;t++)dif+=(pose[b][t]-last[b][t])**2
    if(dif>(i<800?.000067:.00036))quiet=false
   }
   last=pose
   steady=quiet?steady+1:0
   if(steady>=3){settled=true;break}
  }
  if(!last||last.some(a=>!a.every(Number.isFinite)||a[1]<-.35))throw Error('物件超出物理空间')
  const ground=new Set(),support=new Map()
  for(const c of colliders){
   const i=owners.get(c.handle)
   world.contactPairsWith(c,other=>{
    const j=other.handle===floor.handle?-1:owners.get(other.handle)
    if(j==null||j!==-1&&i>=j)return
    world.contactPair(c,other,(m,flip)=>{
     for(let a=0;a<m.numContacts();a++)if(m.contactDist(a)<.006&&m.contactImpulse(a)>.000001){
      if(j===-1){ground.add(i);break}
      const ny=m.normal().y*(flip?-1:1),k=i*n+j
      if(!support.has(k)||Math.abs(support.get(k)[2])<Math.abs(ny))support.set(k,[i,j,ny])
      break
     }
    })
   })
  }
  const supports=[]
  for(const [a,b,ny] of support.values()){
   const top=ny<0?a:b,under=a===top?b:a
   if(!ground.has(top)&&Math.abs(ny)>.25&&last[top][1]+.1>last[under][1])supports.push([top,under])
  }
  const chain=uniq([...touched.keys()].map(i=>ids[i].owner))
  return {ids,last,steps:step+1,settled,factor,impacts,wallHits,supports,chain,transfers,frames:collect?frames:undefined}
 }finally{world.free();events.free()}
}
