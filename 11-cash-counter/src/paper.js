// Dimensions in Blender units. The film and stack share the turntable camera.
const bed=.782,thickness=.0062,front=-3.388,half=2.71,length=5.42/2.1;
const steps=18,strip=length/steps;
const {sin,cos,PI}=Math;
const release=[
  [.633,.82],[.368,1.1],[.053,1.09],[0,.13]
];

// Sample the sheet by arc length. It wraps the drum, follows the common
// tangent, then arches as its leading edge reaches the two stops.
export function profile(n,frame){
  const height=bed+thickness*(n+1);
  if(frame>=8){
    const [tilt,bow]=release[frame-8],path=[[front,height]];
    let y=front,z=height;
    for(let i=0;i<steps;i++){
      const a=tilt+bow*(1+.12*n/99)*cos(PI*(i+.5)/steps);
      y+=strip*cos(a);z+=strip*sin(a);
      path.push([y,z]);
    }
    return path;
  }
  const r=.61,R=.811,dx=-.9-front,dz=1.811-height-r;
  const d=Math.hypot(dx,dz),angle=Math.atan2(dz,dx)+Math.asin((r+R)/d);
  const ramp=Math.sqrt(d*d-(r+R)**2),foot=r*angle,span=foot+ramp+R*angle;
  const start=span*(1-frame/7.3);
  return Array.from({length:steps+1},(_,i)=>{
    const u=start+i*strip;
    if(u<foot)return [front+r*sin(u/r),height+r*(1-cos(u/r))];
    if(u<foot+ramp)return [front+r*sin(angle)+(u-foot)*cos(angle),
                            height+r*(1-cos(angle))+(u-foot)*sin(angle)];
    if(u<span)return [-.9-R*sin((span-u)/R),1.811+R*cos((span-u)/R)];
    return [-.9+u-span,1.811+R];
  });
}

function canvas(w,h){
  const el=document.createElement('canvas');
  el.width=w;el.height=h;
  return el.getContext('2d');
}
function gradient(ctx,y,stops){
  const paint=ctx.createLinearGradient(0,0,0,y);
  for(const [t,color] of stops)paint.addColorStop(t,color);
  return paint;
}

// Bake the paper stock and the fine, slightly misregistered cut edges once.
function stock(){
  const c=canvas(512,99);
  for(let i=0;i<99;i++){
    const k=(i*47%13)*3;
    c.fillStyle='rgb('+(250-k)+','+(186-k)+','+(157-k*.91)+')';
    c.fillRect(0,i,512,1);
    c.fillStyle='#a62b3b8f';
    c.fillRect((i*197)%431,i,34+i%61,1);
    if(i%5===2)c.fillRect(0,i,512,1);
  }
  c.fillStyle=gradient(c,99,[[0,'#2b090900'],[.91,'#43152244'],[1,'#270e1bbd']]);
  c.fillRect(0,0,512,99);
  return c.canvas;
}

function polygon(ctx,points){
  ctx.beginPath();ctx.moveTo(...points[0]);
  for(let j=1;j<points.length;j++)ctx.lineTo(...points[j]);
  ctx.closePath();
}
function map(ctx,tl,tr,bl,w,h){
  ctx.setTransform((tr[0]-tl[0])/w,(tr[1]-tl[1])/w,(bl[0]-tl[0])/h,(bl[1]-tl[1])/h,...tl);
}

export function transport(stack,film,initial,motion){
  if(window.innerWidth<=720){
    stack.width=film.width=672;
    stack.height=film.height=320;
  }
  const cut=stock(),face=canvas(756,360);
  const base=stack.getContext('2d'),roll=film.getContext('2d');
  let project=initial,loose=0,frame=-1,note;
  const pt=(x,y,z)=>{
    const p=project(x,y,z);
    return [(p.x-.125)*stack.width/.75,(p.y-.5)*stack.height/.4];
  };
  function clear(c){
    c.resetTransform();
    c.clearRect(0,0,stack.width,stack.height);
  }
  // The cash passes underneath the front bezel, behind two rounded stops.
  function occlude(c){
    c.resetTransform();
    c.globalCompositeOperation='destination-out';
    c.fillStyle='#000';
    polygon(c,[[0,-5],[stack.width,-5],pt(5,-1.79,2.539),pt(-5,-1.79,2.539)]);
    c.fill();
    for(const x of [-2.085,2.085]){
      const side=project(0,front,bed).x>.5?1:-1;
      polygon(c,[[-.403,.73],[-.403,1.095],[-.387,1.137],[-.334,1.17],
                 [.334,1.17],[.387,1.137],[.403,1.095],[.403,.73]].map(([u,z])=>
                   pt(x+u,u*side>0?-3.576:-3.435,z)));
      c.fill();
    }
    c.globalCompositeOperation='source-over';
  }
  function drawStack(){
    clear(base);
    if(!loose)return;
    const z=bed+loose*thickness,back=front+length;
    const fl=pt(-half,front,z),fr=pt(half,front,z);
    const bl=pt(-half,back,z),br=pt(half,back,z);
    const left=pt(-half,front,bed),right=pt(half,front,bed);
    polygon(base,[pt(-2.77,front-.024,bed),pt(2.77,front-.024,bed),
                  pt(2.77,back,bed),pt(-2.77,back,bed)]);
    base.fillStyle='#160914c9';base.fill();
    const strip=(a,b,c,shade)=>{
      map(base,a,b,c,512,loose);
      base.drawImage(cut,0,99-loose,512,loose,0,0,512,loose);
      if(shade){base.fillStyle='#2d142aa6';base.fillRect(0,0,512,loose);}
    };
    if(fl[0]>bl[0])strip(fl,bl,left,true);
    else if(fr[0]<br[0])strip(fr,br,right,true);
    strip(fl,fr,left,false);
    for(const x of [58,453]){
      const shadow=base.createLinearGradient(x-59,0,x+59,0);
      shadow.addColorStop(0,'#370f1b00');shadow.addColorStop(.48,'#370f1b97');shadow.addColorStop(1,'#370f1b00');
      base.fillStyle=shadow;base.fillRect(x-59,0,118,loose);
    }
    map(base,bl,br,fl,756,360);
    base.fillStyle='#df726c';base.fillRect(0,0,756,360);
    if(note)base.drawImage(face.canvas,0,0);
    base.fillStyle=gradient(base,360,[[0,'#100913d9'],[.45,'#13091495'],[.92,'#5f282316'],[1,'#ffe5b823']]);
    base.fillRect(0,0,756,360);
    base.fillStyle='#ffdaa9bf';base.fillRect(0,356,756,4);
    occlude(base);
  }
  function drawFilm(){
    if(!loose||frame<1||motion.matches||!note){
      film.hidden=true;
      return;
    }
    film.hidden=false;
    clear(roll);
    const path=profile(loose,frame);
    // Project the shadow of the unfurling sheet onto the present stack.
    const level=bed+loose*thickness,back=front+length;
    const tip=path[0][0];
    const limit=Math.max(0,Math.min(length,back-tip+.16));
    if(limit>.01){
      map(roll,pt(-half,back,level),pt(half,back,level),pt(-half,back-limit,level),756,100);
      roll.fillStyle=gradient(roll,100,[[0,'#24111b49'],[.75,'#1f101b7a'],[1,'#24111b00']]);
      roll.fillRect(0,0,756,100);
    }
    let a=pt(-half,...path[steps]);
    for(let i=steps-1;i>=0;i--){
      const b=pt(-half,...path[i]),right=pt(half,...path[i+1]);
      const h=b[1]-a[1];
      if(h>.02&&b[1]>0){
        // A subpixel overlap prevents seams between adjacent sections.
        const overlap=1+Math.min(.5,.93/h);
        map(roll,a,right,[a[0]+(b[0]-a[0])*overlap,a[1]+h*overlap],756,20);
        roll.drawImage(face.canvas,0,(steps-1-i)*20,756,20,0,0,756,20);
        const shade=Math.min(.86,Math.max(0,(path[i][0]+3.37)*.33));
        roll.fillStyle='rgba(28,9,21,'+shade+')';
        roll.fillRect(0,0,756,20);
        if(!i){roll.fillStyle='#ffe3be';roll.fillRect(0,17,756,3);}
      }
      a=b;
    }
    occlude(roll);
  }
  return {
    get frame(){return frame;},
    camera(p){project=p;drawStack();drawFilm();},
    texture(img){
      note=img;
      face.drawImage(img,0,0,756,360);
      const light=face.createLinearGradient(0,0,756,0);
      light.addColorStop(0,'#260c205c');light.addColorStop(.32,'#fff8ca19');
      light.addColorStop(.78,'#ffc9840a');light.addColorStop(1,'#2d163649');
      face.fillStyle=light;face.fillRect(0,0,756,360);
      drawStack();drawFilm();
    },
    stack(n){
      if(n===loose)return;
      loose=n;
      drawStack();
      if(n===0)film.hidden=true;
    },
    feed(i){
      if(frame===i)return;
      frame=i;
      drawFilm();
    }
  };
}
