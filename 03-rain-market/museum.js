// The specimen and its pedestal never share pixels. Only the empty hall is
// generated as a full scene. All art below is positioned from Gallery.
(() => {
  'use strict';
  if(!window.museum&&!document.getElementById('studio'))return;
  const {W:width,H:height,drawOrder,cellRect,specimens,places,stops,windows,cabinet,pitch}=Gallery;
  const {at,p,o,rect,line,eyes,B,W,tau,use}=Ink;
  const {sin,cos,PI,abs,round}=Math,k=1/Math.sqrt(3);
  const clip=t=>Math.max(0,Math.min(1,t));
  const ease=(t,l=0,r=1)=>{const q=clip((t-l)/(r-l));return q*q*(3-2*q)};
  const canvas=document.getElementById('ink'),ink=canvas.getContext('2d');
  const fittings=document.createElement('canvas');
  fittings.width=canvas.width;fittings.height=canvas.height;fittings.id='fittings';
  fittings.setAttribute('aria-hidden','true');canvas.before(fittings);
  const atlas=new Image();atlas.src='art/exhibits.png';
  let c=ink;
  const riders=[
    ['回声螺','贝壳里收着海浪，唱针落下去才听得见。','它没听见海浪。它只听见另一个自己在说喂。'],
    ['茶泡鲸','展厅最大的茶壶里，水开了。','这头鲸只喝温茶，打喷嚏会喷出方糖。'],
    ['钥匙鸟','一只鸟笼想飞。用手把它往上提一提。','它打开了自己的笼子，把钥匙藏进了尾巴。'],
    ['鞋印菇','有座小小的植物园，每走一步就长出一朵蘑菇。','它长在左脚印里，一直在等右脚回来。'],
    ['灯泡水母','有人把海底的灯关在一顶沉重的头盔里。','它申请调去顶楼，跟吊灯住得近一点。']
  ];
  const voices={echo:[392,587,784,659,523],kettle:[294,370,440,587,880],aviary:[880,1175,988,740],
    boot:[186,147,246,370],diver:[196,294,587,784],catalog:[494,659,784],camera:[630,175],
    type:[700,690,610,580,944],chime:[523,659,784,1046],boat:[233,349,466],hatch:[175,98,330]};
  const pose=Motion.timeline(places,{
    shoal:[5.4,4.32,18.7],portal:[.68,2.4,8.7],moth:[2,2.98,11.6],stairs:[12.9,2.88,19.86],
    echo:[1.6,2,9.3],aviary:[3.4,2.4,10],boot:[8.4,1.68,13],diver:[5.9,2.7,9.7],
    kettle:[.4,2.65,6.7],camera:[6.3,1.1,12.1],boat:[1.2,3.1,8.3],chime:[7.9,1.64,13],
    owl:[.75,1.8,10.2],geode:[4.7,1.32,11.5],skeleton:[3.4,1.62,8.55],type:[11,1.32,14.2],
    hatch:[1.8,1.62,11.3],vacuum:[5.35,2.16,12],sleep:[2.48,2.15,9.4],
    keeper:[4,1.7,8.2],lamp:[10.2,1.47,15.5],ghost:[6.4,2.4,9.29],fountain:[3.6,2.8,8.55]
  });
  function actor(i,x,y,size=1,angle=0,blink=false,t=0){
    at(x,y,size,angle,()=>{
      if(i===0){
        p('M-21 9L-24 -9Q-24 -16 -16 -13Q-12 -11 -12 -2L-9 9Q10 6 24 14L29 19L-9 20Q-24 21 -21 9Z',W,2);
        for(let j=0;j<2;j++){
          const u=-23+9*j;line(u,-11,u-2,-21,2);o(u-2,-21,3,blink?.7:3);
        }
        p('M-21 -4L-17 -3M-8 7C-16 -20 19 -27 20 -3Q21 13 5 12Q-5 13 -6 3C-8 -12 14 -12 12 -1Q11 6 3 4Q-2 3 3 -2',W,2);
        p('M-12 17L-2 17M2 17L14 17M-23 -17L-17 -19',null,1.2);
      }else if(i===1){
        p('M-23 -8Q-9 -26 9 -9C18 -2 21 -5 21 -12Q24 -21 32 -19L30 -10L36 -6Q26 0 21 -2C18 15 -6 23 -22 9Q-31 2 -23 -8Z',W,2.1);
        p('M-26 1Q-12 7 -6 -1M-20 4L-17 10M-15 5L-12 12M-10 4L-6 14M-1 4Q14 11 12 0',null,1.4);
        p('M-14 -14H4L1 -20H-10Z',W,1.7);o(-5,-22,2.7);o(-16,-5,2,blink?.6:2.1);
        p('M-4 -24Q-7 -32 -14 -28M-4 -24Q0 -34 6 -29',null,1.6);
      }else if(i===2){
        at(4,4,1,.12*sin(t*3),()=>{
          p('M-1 -4H26V4H22V10H17V5H12V10H8V3H-1Z',W,2);
        });
        p('M-19 -1C-26 -20 -3 -27 6 -12Q16 10 -3 13Q-17 16 -19 -1Z',W,2);
        p('M-18 -7L-28 -3L-18 0Z',B);o(-13,-10,1.9,blink?.6:2);
        p('M-6 -3Q2 -10 7 -4Q8 6 -4 7Q-6 3 -6 -3ZM-11 13L-14 21H-19M-3 13L-3 21H-8',null,1.8);
        o(-4,-23,5.3,5.3,W,2);o(-4,-23,2.5);
      }else if(i===3){
        p('M-10 -5L-13 17Q-6 22 11 17L9 -5Z',W,2);
        p('M-21 -11Q-20 -27 1 -25Q20 -24 22 -6C22 4 -22 3 -21 -11Z',W,2);
        p('M-21 -9Q-7 -5 21 -7M-8 -7V-2M-3 -6V0M3 -6V0M9 -6V-1',null,1.3);
        o(-9,-16,4);o(8,-14,3);o(0,-21,2);
        eyes(-6,6,11,blink);
        p('M-9 19L-13 26H-24Q-23 21 -16 22L-14 17ZM7 19L11 24H21Q20 20 14 20L11 16Z',B);
      }else{
        for(let j=-2;j<=2;j++)at(j*6,6,1,j*.14+.21*sin(t*4+j),()=>{
          p('M0 0C-7 6 9 12 0 19',null,4.2,W);p('M0 0C-7 6 9 12 0 19',null,2)
        });
        p('M-20 1C-22 -28 21 -32 20 1Q19 11 11 6Q3 13 -3 6Q-11 12 -14 6Q-20 8 -20 1Z',W,2);
        rect(-7,-27,14,7,B,2);line(-6,-24,6,-24,1,W);o(0,-30,3);
        eyes(-7,-6,14,blink);p('M-15 -11Q-13 -16 -8 -17M-4 1L0 3 4 1',null,1.35);
      }
    })
  }
  // The drawing context is switched only for wholly separate surfaces.
  function useSurface(ctx){
    c=ctx;use(c);c.setTransform(2,0,0,2,0,0);
  }
  // Vary the phase of neighbouring print dots to avoid large interference
  // patterns on the broad, flat cabinet surfaces at fractional camera scales.
  const paperTones=new Map();
  function tone(n){
    if(!n)return W;
    if(paperTones.has(n))return paperTones.get(n);
    const tile=document.createElement('canvas');tile.width=tile.height=64;
    const ctx=tile.getContext('2d');ctx.fillStyle=W;ctx.fillRect(0,0,64,64);ctx.fillStyle='#000';
    let s=38123;
    for(let y=0;y<64;y+=4)for(let x=0;x<64;x+=4){
      s=(s*16807)%2147483647;
      for(let j=0;j<n;j++){
        const v=[0,10,2,8,5,15,7,13,3,9,1,11,6,12,4,14][j];
        ctx.fillRect(x+((v+s)%4),y+(((v>>2)+(s>>4))%4),1,1);
      }
    }
    const texture=c.createPattern(tile,'repeat');
    texture.setTransform(new DOMMatrix().scale(.5));paperTones.set(n,texture);
    return texture;
  }
  function polygon(points,f,weight=1.15,stroke=B){
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
    if(f){c.fillStyle=f;c.fill()}
    if(weight){c.lineWidth=weight;c.strokeStyle=stroke;c.stroke()}
  }
  function plane(x,y,side,fn){
    c.save();c.transform(side,-k,0,1,x,y);fn();c.restore();
  }
  function label(x,y,n,side=1){
    at(x,y,1,0,()=>{
      c.transform(1,k*side,0,1,0,0);
      rect(-17,-7.5,34,15,B,1,1);rect(-15.6,-6,31,12,W,0,.65);
      for(let u of [-13,13])o(u,0,.87);
      c.fillStyle=B;c.font='bold 11px Georgia,serif';c.textAlign='center';c.textBaseline='middle';
      c.fillText(String(n).padStart(2,'0'),0,.6)
    });
  }
  // No drop shadows. A few short ink marks follow the actual contact
  // points of each print. Gaps between the legs of an exhibit stay clear.
  const prints=[];
  function readAtlas(){
    for(const a of specimens){
      const mask=ExhibitShapes[a.cell];
      if(mask?.id!==a.id||mask.bounds.join()!==cellRect(a).join())throw Error('Rebuild atlas for '+a.id);
      const [,,w,h]=mask.bounds,rows=Math.round(h*.055);
      const alpha=new Uint8Array(w*h),runs=atob(mask.runs);
      let start=0;
      for(let i=0;i<runs.length;i++){
        const end=start+runs.charCodeAt(i);
        if(i%2)alpha.fill(1,start,end);
        start=end;
      }
      if(start!==alpha.length)throw Error('Incomplete print '+a.id);
      const pixels=alpha.subarray((h-rows)*w);
      const strokes=[];
      for(let u=2;u<w;u+=5){
        for(let v=rows-1;v>=0;v--){
          if(pixels[v*w+u]===0)continue;
          const length=(1.4+1.1*sin(u*1.4)**2)*v/rows;
          strokes.push([(u-w/2)*.5,(v-rows)*.5,length]);
          break;
        }
      }
      if(!strokes.length)throw Error('Empty base on '+a.id);
      prints[a.cell]={strokes,alpha,w,h};
    }
  }
  // Invert the same transformation used to draw a sprite. Even after a
  // lift or turn, its opaque pixels are tappable outside the original oval.
  function onPrint(a,x,y){
    const sprite=prints[a.cell];
    if(!sprite?.inverse)return false;
    const p=sprite.inverse.transformPoint({x:x*2,y:y*2});
    const u=Math.floor(2*p.x+sprite.w/2),v=Math.floor(2*p.y+sprite.h);
    return u>=0&&u<sprite.w&&v>=0&&v<sprite.h&&sprite.alpha[v*sprite.w+u]>0;
  }
  function box(x,y,r,h,light=3,dark=11,cap=1){
    const a=[[x,y],[x+r,y-r*k],[x,y-2*r*k],[x-r,y-r*k]];
    for(const side of [-1,1])polygon([[x,y],[x+r*side,y-r*k],[x+r*side,y-r*k-h],[x,y-h]],tone(side<0?light:dark));
    polygon(a.map(([u,v])=>[u,v-h]),tone(cap));
  }
  function drawerCabinet(a){
    const {r,h,cell}=a;
    const f=r*k;
    for(let j of [-1,0,1])box(j*(r-14),f-abs(j)*(r-14)*k,9,10,9,14);
    box(0,f-6,r-4,h-6,4,12);
    box(0,f-5,r-1,5,7,13);
    for(let side of [-1,1])plane(0,f-h,side,()=>{
      const n=cell===11?3:2;
      for(let j=0;j<n;j++){
        const w=(r-14)/n,v=h-19;
        rect(5+w*j,5,w-2,v,tone(side<0?2:9),0,.95);
        rect(7+w*j,7,w-6,v-4,null,0,.6);
        for(let l=0;l<7;l++){
          const k=8+((j+l)*5%(h-24));
          line(9+w*j,k,11+w*j+l*1.3,k,.5,side<0?B:W);
        }
        rect(5+w*(j+.5)-6,6+v*.4,12,5,B,2,.7);
        rect(5+w*(j+.5)-4,7+v*.4,8,2,W,1,.5);
      }
    });
    box(0,f-h+2,r+1,4,3,7);
    box(0,f-h,r+2,2.8,1,5);
    label(-.5*r,f-h+12-.5*r*k,cell+1);
  }

  function rim(x,y,w,ry,thick,shade=6){
    o(x,y+thick,w,ry,tone(shade),1.3);
    o(x,y,w,ry,W,1.18);
    o(x,y,w-3,ry-2,null,.75);
  }
  function roundBase(a){
    const {r,h,base,cell}=a,ry=r*k;
    const pool=base==='pool',tank=base==='tank'||pool;
    rim(0,-7,r,ry,6,11);rim(0,-10,r-4,ry-2,2.8,3);
    // Vertical ribs on a cylinder recede towards the outer tangents.
    const R=r-8,b=R*k;
    for(let i=0;i<48;i++){
      const q=i*PI/48,t=q+PI/48;
      const u=R*cos(q),v=b*sin(q),u1=R*cos(t),v1=b*sin(t);
      const shade=tank?(7+round(3*cos(q*4))):round(5+3*cos(q*3))+(i%3===1?4:0);
      polygon([[u,v-10],[u1,v1-10],[u1,v1-h],[u,v-h]],tone(shade),tank?.1:.57);
      if(!tank&&i%3!==1)line(u-1,v-13,u-1,v-h+6,.75,W);
      if(tank&&i%5===0)line(u,v-12,u,v-h+3,1.55,W);
    }
    if(pool)for(let i=0;i<12;i++){
      const q=(i+.5)*PI/12;
      o(R*cos(q),b*sin(q)-h*.52,12*sin(q),12,B,1.45);
      o(R*cos(q),b*sin(q)-h*.52,9*sin(q),8.5,tone(13),1.2,W)
    }
    rim(0,-h+3,r-2,ry-1,4,13);
    rim(0,-h,r,ry,3,4);
    o(0,-h,r-6,ry-4,tank?tone(pool?7:4):tone(1),1);
    o(0,-h,r-10,ry-6,null,.85);
    if(tank)for(let i=0;i<17;i++){
      const q=i*1.73,v=(i%4)*.115+.58;
      const x=cos(q)*(r-18)*v,y=sin(q)*(ry-12)*v-h;
      line(x-6,y,x+6,y-.45,i%2?.86:1.38,i%3?W:B)
    }
    at(0,b-h*.51,1,0,()=>{
      rect(-18,-8,36,16,B,2);rect(-16,-6,32,12,W,1,.6);
      c.font='bold 11px Georgia,serif';c.textAlign='center';c.fillStyle=B;
      c.fillText(String(cell+1).padStart(2,'0'),0,3.6);o(-13,0,1);o(13,0,1);
    })
  }
  function faceted(a){
    const {r,h,cell}=a;
    const pt=(i,H,R=r)=>[cos((i+.5)*PI/4)*R,sin((i+.5)*PI/4)*R*k-H];
    for(let [H,D,R] of [[0,6,r],[6,h-4,r-5],[h-4,h,r]]){
      for(let i=-1;i<4;i++){
        polygon([pt(i,H,R),pt(i+1,H,R),pt(i+1,D,R),pt(i,D,R)],tone([13,9,4,7,12][i+1]));
        if(H!==6||i===-1||i===3)continue;
        const [x,y]=pt(i,H,R),[u,v]=pt(i+1,H,R);
        for(let l=1;l<11;l++){
          const s=l/11;
          line(x+(u-x)*s,y+(v-y)*s-4,x+(u-x)*s,y+(v-y)*s-D+9,l%2?.82:.53,l%2?W:B);
        }
      }
      polygon(Array.from({length:8},(_,i)=>pt(i,D,R)),W);
    }
    polygon(Array.from({length:8},(_,i)=>pt(i,h,r-6)),tone(1),.9);
    label(-.625*r,r*.38-h*.55,cell+1);
  }
  function railing(a,front){
    const pool=a.id==='kettle',r=a.r+(pool?20:13);
    const count=pool?9:6;
    const points=Array.from({length:count+1},(_,j)=>{
      const t=(front?0:PI)+j*PI/count;
      return [r*cos(t),r*k*sin(t)];
    });
    for(let j=1;j<=count;j++){
      const [x,y]=points[j-1],[u,v]=points[j];
      if(front&&j===Math.ceil(count/2))continue;
      c.beginPath();c.moveTo(x,y-29);c.quadraticCurveTo((x+u)*.5,(y+v)*.5-7,u,v-29);
      c.strokeStyle=B;c.lineWidth=2.65;c.stroke();c.strokeStyle=W;c.lineWidth=.52;c.stroke()
    }
    for(const [j,[x,y]] of points.entries()){
      if(!front&&(j===0||j===count))continue;
      o(x,y,6.5,3.1,B);o(x,y-1,5.5,2.6,tone(8),.9);
      line(x,y-3,x,y-30,3.6);line(x-.5,y-4,x-.5,y-30,.92,W);
      o(x,y-31,3.25,3.65,B);o(x-1,y-32,1.21,1.46,W)
    }
  }
  function showcase(){
    const w=pitch*5;
    // Front surface centred on the line of five windows. Back-facing returns
    // and mullions use the same two axes as the floor.
    const {dir,half:R,depth}=cabinet;
    c.scale(dir,1);
    c.save();c.transform(1,k,0,1,0,0);
    rect(-R,-98,2*R,95,tone(10),0);
    for(let i=0;i<5;i++){
      const x=pitch*(i-2);
      rect(x-21,-91,42,68,B,1,1.1);
      line(x-20,-89,x-20,-25,.7,W);
      for(let n=0;n<4;n++)line(x+6+n*2,-88,x+16,-78-n*2,.54,W);
      rect(x-10,-18,20,10,W,1,1);
      c.fillStyle=B;c.font='bold 9px Georgia';c.textAlign='center';
      c.save();c.translate(x,0);c.scale(dir,1);
      c.fillText('0'+(dir>0?i+1:5-i),0,-10);c.restore();
      for(const s of [-1,1])line(x+21.5*s,-92,x+21.5*s,-7,.74,W);
    }
    rect(-R-2,-100,w+16,7,B,1,1);
    rect(-R-2,-5,w+16,6,tone(6),1,1.35);
    c.restore();
    const front=[R,k*R],back=[R+depth,k*(R-depth)];
    polygon([front,back,[R+depth,back[1]-100],[R,front[1]-100]],tone(12));
    for(let j=0;j<5;j++)line(R+4+j*5,front[1]-11-j*5*k,R+4+j*5,front[1]-91-j*5*k,.67,W);
    polygon([[-R,-100-k*R],[R,-100+k*R],[R+depth,back[1]-100],[-R+depth,-100-k*(R+depth)]],tone(3));
    for(let j=0;j<3;j++){
      const y=-102-j*5;
      line(-R+j*4+4,y-k*R,R+4+j*4,y+k*R,.74)
    }
    for(let j=-5;j<=5;j++)o(j*22,-96+j*22*k,1.45,1.45,W,1);
    // Curved brass feet and fine mouldings tie the cabinet to the floor.
    for(const side of [-1,1])at(side*(R-3),side*(R-3)*k,1,0,()=>{
      line(0,-87,0,1,3.2,B);line(-.4,-85,-.4,0,.68,W);
      o(0,-90,3.55,3.55,tone(5),1.13)
    });
  }
  function ornament(a){
    const {x,y,r,h,cell}=a;
    // Small angled museum cards and scattered inventory slips. They belong
    // to their plinth and follow it when the floor plan changes.
    const sign=cell%2===0?1:-1;
    const u=.49*r*sign,v=r*.28;
    at(x+u,y-h+v,1,0,()=>{
      c.transform(1,-sign*k,0,1,0,0);
      polygon([[-13,1],[13,1],[11,-13],[-15,-13]],W,.94);
      for(let j=0;j<4;j++)line(-10,-10+j*2.5,j===3?2:9,-10+j*2.5,j===0?1.2:.55);
      line(12,-12,15,-3,.85)
    });
  }
  function drawFixtures(){
    useSurface(fittings.getContext('2d'));c.clearRect(0,0,width,height);
    for(const a of drawOrder){
      at(a.x,a.y,1,0,()=>{
        if(a===cabinet)return showcase();
        if(a.cell==null)return;
        if(a.id==='kettle'||a.id==='aviary')railing(a,false);
        if(a.base==='drawer')drawerCabinet(a);
        else if(a.base==='octagon')faceted(a);
        else roundBase(a);
      });
    }
    useSurface(ink);
  }
  function printSpecimen(a,dx=0,dy=0,turn=0){
    const sprite=prints[a.cell];
    at(dx+.22,dy+.22,1,turn,()=>{
      if(dy>-4)for(const [x,y,d] of sprite.strokes)line(x,y,x+d*1.32,y+d,.82*clip(1+dy/4));
      sprite.inverse=c.getTransform().inverse();
      c.imageSmoothingEnabled=true;
      c.drawImage(atlas,...cellRect(a),-a.w*.5,-a.tall,a.w,a.tall);
    });
  }
  function ripple(x,y,r,t){
    if(t<=0||t>=1)return;
    o(x,y,r*t,r*t*k,null,2.6-1.7*t,W);
    o(x,y,r*t,r*t*k,null,1.23-.89*t);
  }
  function halo(x,y,r,amount){
    if(amount<.01)return;
    for(let j=0;j<9;j++){
      const t=j*tau/9,d=amount*(j%2?10:14);
      for(let [w,ink] of [[3.4,W],[1.4,B]])line(x+r*cos(t),y+r*sin(t),x+(r+d)*cos(t),y+(r+d)*sin(t),w,ink);
    }
  }
  function note(x,y,s,a){
    if(s<=0)return;
    at(x,y,s,a,()=>{
      p('M0 1V-10L8-7',null,4,W);p('M0 1V-10L8-7',null,1.8);
      o(-3,2,4.7,3.2,B,1,W);
    })
  }
  function bubbles(x,y,t,n=6){
    for(let j=0;j<n;j++){
      const u=clip(t*1.7-j*.68/n),h=sin(PI*u);
      if(h<.005)continue;
      const a=x+8*sin(6*u+j*2),b=y-u*(68+j*5);
      o(a,b,h*(4+j*.6),h*(4+j*.6),W,1.22);
      o(a-1.2,b-1.4,1.1*h);
    }
  }
  function resident(a,b,yes,blink,sec){
    // A gesture takes the current idle displacement into the opening pose.
    // Always transform one print, including at the instant of hand-off.
    const i=b.i,t=b.active?b.t:0;
    const rest=b.idle?b.t:b.active?b.lead:0;
    const sway=sin(rest*PI)*(1-ease(t,0,.13)),roll=sway*sin(rest*tau)*.24;
    const [tx,ty]=stops[i],X=tx-a.x,Y=ty-a.anchor;
    const u=ease(t,.21,.88),v=sin(u*PI),s=sin(t*PI)**2;
    // An exhibit uses one local origin, including its shadow, rig and stop.
    if(i===0){
      const q=ease(t,0,.15)*(1-ease(t,.76,.97));
      printSpecimen(a,0,-3*abs(sin(t*PI*6))*q,.06*sin(t*PI*8)*q+.021*sway*sin(rest*19));
      if(sway)note(-43,-92-53*rest,sway,.32*roll);
      if(t>0&&t<1){
        for(let j=0;j<4;j++){
          const n=clip(t*1.48-j*.15);
          note(-34-95*n,-91-54*sin(n*PI)+14*j,1.28*sin(PI*n),-.5+n);
        }
      }
      if(yes&&u>0)actor(i,-31+(X+31)*u-17*v,-96+(Y+96)*u-52*v,.81*u+.3*v,.3*v,blink,sec);
    }else if(i===1){
      const lift=ease(t,0,.29)*(1-ease(t,.58,.95));
      const turn=.1*lift;
      printSpecimen(a,0,-5*lift,turn);
      const x=-119*cos(turn)+142*sin(turn),y=-119*sin(turn)-142*cos(turn)-5*lift;
      if(lift>.001){
        for(let j=-1;j<=1;j++){
          c.beginPath();c.moveTo(x+j*3,y);
          c.quadraticCurveTo(x-20*lift,y-68*lift,x-(65+j*12)*lift,y-(18+j*11)*lift);
          c.lineWidth=3.7;c.strokeStyle=B;c.stroke();c.lineWidth=1.94;c.strokeStyle=W;c.stroke()
        }
        bubbles(x,y,t);
      }
      if(sway&&lift<=.001)bubbles(x,y,rest,3);
      if(yes&&u>0)actor(i,x+(X-x)*u-12*v,y+(Y-y)*u-72*v,.82*u+.44*v,-v*.43,blink,sec);
      if(t>0&&t<1)for(let j=0;j<3;j++)ripple(-93,-22,47,t*1.5-.19*j);
    }else if(i===2){
      const lift=ease(t,0,.72);
      if(yes&&lift>0)actor(i,X,Y-13*v,.85,.14*v*sin(t*19),blink,sec);
      printSpecimen(a,7*sin(t*tau)*s,-92*lift-6*sin(PI*lift)-7*sway*sway,.109*sin(t*PI*3)*s+.018*roll);
    }else if(i===3){
      const hop=abs(sin(t*PI*2))*s**.35;
      printSpecimen(a,-9*hop,-46*hop-4*sway,.18*sin(t*tau*2)*s+.019*roll);
      if(yes&&u>0)actor(i,X-57*(1-u),Y-45*v,.81*u+.23*v,.36*sin(u*tau),blink,sec);
      for(let j=0;j<6;j++){
        const z=clip(t*1.63-.1*j);
        if(z>0&&z<1)at(-69+j*22,-100-87*sin(PI*z)+j*8,.23*sin(PI*z),j+7*z,Ink.leaf)
      }
    }else if(i===4){
      const lift=ease(t,0,.28)*(1-ease(t,.67,1));
      printSpecimen(a,4*lift,-27*lift,.16*sin(t*tau)*s);
      if(t>0&&t<1)bubbles(-43,-85,t,11);
      else if(sway)bubbles(-38,-78,rest,4);
      if(yes&&u>0)actor(i,-28+(X+28)*u-30*v,-66+(Y+66)*u-61*v,.82*u+.36*v,.39*v,blink,sec);
    }
  }

  function specimen(a,b,sec,state){
    const {t,idle,active,i}=b,z=active?1:idle?.24:0;
    const h=sin(t*PI),q=h*z,beat=sin(t*tau)*q;
    at(a.x,a.anchor,1,0,()=>{
      if(i<5){
        const blink=!state.still&&(sec+i*1.34)%3.9<.125;
        resident(a,b,!state.found.has(i),blink,sec);
      }else{
        switch(a.id){
          case 'camera':{
            const d=abs(sin(PI*5*t))*q;
            printSpecimen(a,-24*q,-11*d,.12*sin(t*4*PI)*q);
            const flash=ease(t,.3,.42)*(1-ease(t,.42,.63));
            halo(-29-24*q,-56-11*d,24,flash*1.65);
            if(active&&t>.45)at(40+34*(t-.45),-52-34*h,Math.min(1,h*2),-.32,()=>{
              rect(-15,-20,30,40,W,1);rect(-12,-17,24,28,B);
              actor(4,0,-3,.4,.2,true)
            });
            break}
          case 'chime':
            printSpecimen(a,0,-5*abs(sin(PI*t*4))*q,.13*sin(t*6*PI)*q);
            if(t)for(let j=0;j<4;j++){
              const v=clip(t*1.66-.19*j);
              note((j%2?-1:1)*(33+30*v),-136-65*v,1.5*sin(v*PI),.42*sin(6*v))
            }
            break;
          case 'boat':
            printSpecimen(a,25*beat,-10*q,.13*sin(PI*t*4)*q);
            if(t){bubbles(-14+25*beat,-100,t,5);ripple(0,-3,79,t)}
            break;
          case 'geode':
            printSpecimen(a,0,-15*q,beat*.09);
            if(t)for(let j=-2;j<=2;j++)at(j*15,-85-abs(sin(t*PI+j*.1))*q*53,Math.min(h*1.4,1),j*.087,()=>{
              p('M0 -10L3 -3L10 0L3 2L0 10L-2 3L-9 0L-3 -2Z',W,1.26)
            });
            break;
          case 'owl':
            printSpecimen(a,0,-38*q,.2*beat);
            if(t)for(const sign of [-1,1])at(sign*42,-38*q-39,h,sign*.56*sin(t*24),()=>{
              p(sign>0?'M0 0Q19 -7 29 -32Q41 -11 17 1Q34 1 26 9Q19 14 6 9Z':'M0 0Q-19 -7 -29 -32Q-41 -11 -17 1Q-34 1 -26 9Q-19 14 -6 9Z',W,1.2);
            });
            break;
          case 'skeleton':printSpecimen(a,-52*beat,4*sin(t*PI*6)*q,.18*beat);
            if(t)bubbles(-55-52*beat,-58,t,4);
            break;
          case 'type':
            printSpecimen(a,0,-4*abs(sin(t*41))*q,.033*sin(t*41)*q);
            if(t>.01)at(23+19*sin(t*tau),-83-64*q,h,.42*sin(5*t),()=>{
              rect(-17,-19,34,38,W,0,1.3);
              for(let j=0;j<5;j++)line(-12,-12+j*6,j===4?3:11,-12+j*6,.96)
            });
            break;
        }
      }
      if(a.id==='kettle'||a.id==='aviary')at(0,a.h,1,0,()=>railing(a,true));
    });
    if(a.base!=='drawer'&&i!==1)ornament(a);
  }
  function person(id,q,blink,sec){
    const child=id==='child',ghost=id==='ghost',bag=id==='porter',tail=id==='fossil';
    if(!ghost){
      for(let j of [-1,1]){
        const x=j*(7+q*6);
        line(j*6,-28,x,-5,6,B);line(j*6,-28,x,-5,2.4,W);
        line(x,-4,x+7,-4,5.2);line(x,-4,x+6,-4,1.7,W)
      }
      if(tail)p('M-9 -37Q-39 -22 -40 -45Q-46 -19 -13 -26Z',W,2);
      p('M-9 -57Q-13 -48 -16 -24Q0 -20 16 -27L8 -50',W,2);
    }
    if(ghost)p('M-27 -8Q-28 -65 -4 -66Q22 -71 25 -11Q22 0 14 -6Q7 -1 0 -8Q-8 3 -17 -7Q-25 2 -27 -8Z',W,2);
    else if(tail)p('M-14 -54L-32 -47L-27 -62Q-41 -73 -28 -76L-16 -72Q9 -94 24 -70C36 -47 3 -43 -14 -54Z',W,2);
    else p('M-18 -59C-26 -88 11 -94 20 -75C32 -54 7 -43 -11 -49Q-18 -52 -18 -59Z',W,2.12);
    const y=ghost?-46:-66;
    eyes(3+q*4,y,11,blink);
    if(id==='keeper'){
      p('M-20 -73Q-25 -93 0 -91Q16 -93 19 -79L26 -75Z',B,1.5);
      line(-16,-79,15,-81,1,W);p('M-7 -45L0 -39L7 -47M-3 -34V-28',null,1.21);
      const u=31-18*q,v=-58-10*q;
      line(12,-34,u,v,3);o(u,v,11,11,W,2.5);
      if(q>.73)o(u-1,v,2.5,blink?.52:3);
      p('M1 -40Q10 -30 13 -40Q19 -42 18 -35Q8 -24 0 -33',W);
    }else if(id==='guide'){
      at(16,-37-q*15,1,.16*q,()=>{
        p('M-20 -7L-4 -12L5 -6L19 -10L21 10L6 15L-5 10L-18 14Z',W,1.56);
        p('M-5 -11L-5 10M5 -5L6 15M-15 4L-10 -2L0 1L11 -2L16 2',null,.98);
        o(12,-2,2.5,W,1)
      });p('M-11 -36Q-13 -26 0 -28Q6 -34 0 -35L-5 -34',W);
    }else if(bag){
      at(17,-37-26*q,1,.06*sin(4*sec)*q,()=>{
        box(0,13,22,22,4,8);
        line(-8,6,-8,-15,1);p('M5 1L14 -4V-11L5 -6Z',W,.78);
      });p('M-12 -36Q-12 -25 1 -29Q6 -35 0 -34L-6 -34',W);
    }else if(child){
      const bx=35+13*sin(sec*1.6)+7*q,by=-131-18*q;
      line(16,-36,bx,by+13,.93);
      at(bx,by,1,.2*sin(sec),()=>{
        p('M0 19C-40 -15 -1 -34 12 -19Q30 -1 0 19L3 23H-4Z',B,1.3);
        o(-7,-9,3,5,W);o(2,-4,2,blink?.6:2,W)
      });
      p('M0 -39Q3 -32 16 -40Q22 -36 14 -33Q3 -29 0 -33',W);
    }else if(tail){
      p('M-12 -53L11 -52L15 -43L-19 -44Z',B);
      at(14,-51,1,-q,()=>p('M0 0L22 -5L18 0L23 5L0 4Z',B));
    }
  }
  function bench(q,sec){
    for(const x of [-50,39]){
      line(x,-21+x*k,x,-1+x*k,4);line(x+22,-34+x*k,x+22,-14+x*k,4);
    }
    for(let i=0;i<4;i++){
      const u=i*7,v=-19-i*7*k;
      polygon([[-62+u,v-62*k],[46+u,v+46*k],[52+u,v+40*k],[-56+u,v-68*k]],tone(i%2?3:5),.92);
    }
    for(let i=0;i<2;i++){
      const v=-44-i*8;
      polygon([[-35,v-62*k],[73,v+46*k],[73,v+46*k-7],[-35,v-62*k-7]],tone(4),.81)
    }
    at(1,-27-6*q,1,.1*q,()=>{
      p('M-22 2Q-17 -24 6 -17Q32 -13 27 7Q27 16 6 15L-15 11Z',W,1.85);
      p('M-25 7L-31 -14L-20 -9L-9 -11L-3 -17Q6 5 -6 10Q-18 15 -25 7Z',W,1.68);
      if(q<.27)p('M-24 1q3 3 6 0M-12 1q3 3 6 0',null,1.05);
      else eyes(-21,1,11);
      at(24,5,1,-.47*sin(sec*2)-q,()=>p('M-2 4Q14 12 19 -2Q24 -5 23 3Q18 16 -4 9Z',W,1.6));
    })
  }
  // The architecture was printed empty. Each of these visits takes place in
  // front of it, on a path relative to a marker in the block model.
  function visit(a,b,sec){
    const {t,idle}=b;
    const wave=sin(PI*t),s=wave*wave*(idle?.4:1);
    at(a.x,a.y,1,0,()=>{
      if(a.id==='portal'){
        const blink=(sec+1.4)%5.9<.14;
        const look=sin(sec*1.3)+s*3*cos(t*13);
        at(look*3,-13+28*s,1+s,.035*look,()=>{
          for(const j of [-1,1]){
            o(11*j,0,7,blink?1:9,W,1.5);
            if(!blink)o(11*j+look,1,3,4.5)
          }
          if(s>.2)p('M-7 12Q0 24 8 12L4 13L0 11L-4 13Z',W,1.1);
        });
        for(const j of [-1,1])if(s>.1)eyes(j*37,37*s-40,10,false,W);
      }else if(a.id==='moth'){
        for(let j=0;j<4;j++){
          const angle=j*2.51+sec*(.56+.03*j)+tau*t;
          at((26+10*j+45*s)*cos(angle),(20+j*6+32*s)*sin(angle)+j*3,.65+j*.105,cos(angle),()=>{
            const spread=.27+.73*abs(sin(sec*6+j));
            c.scale(spread,1);
            p('M0 2C-20 -19 -17 4 -8 3Q-12 13 0 5Q12 13 8 3C17 4 20 -19 0 2Z',W,1.7);
            line(0,-4,0,6,2.4);
          })
        }
      }else if(a.id==='stairs'){
        const u=wave*wave*(idle?.38:1),h=abs(sin(u*PI*8));
        at(-22+73*u,12-86*u-12*h,.89,.09*sin(u*39),()=>{
          for(const j of [-1,1]){
            line(j*4,-12,j*(7+h*3),-3,4.2);
            line(j*4,-12,j*(7+h*3),-3,2,W)
          }
          p('M-15 -20C-15 -43 14 -44 14 -23L16 -10Q1 -6 -15 -11Z',W,2);
          eyes(0,-26,8,(sec+2)%5.1<.13);line(-8,-14,8,-14,1.25)
        });
      }else if(a.id==='shoal'){
        if(t<=0)return;
        for(let j=0;j<8;j++){
          const u=clip(1.37*t-.05*j),y=cos(8*u+j*4)*19;
          if(!u||u>=1)continue;
          at(384-708*u,-50+86*u+y+26*sin(PI*u),(.67+(j%3)*.19)*(idle?.68:1)*Math.min(1,sin(PI*u)*4),-.16+.15*sin(24*u),()=>{
            p('M-17 0Q-5 -12 10 -2L20 -8V8L10 2Q-5 12 -17 0Z',W,1.65);
            o(-10,-1,1.65);p('M-5 -4Q-1 0 -5 4M0 0L6 -2',null,1.13)
          })
        }
      }
    });
  }
  function prop(a,b,sec){
    if(a.hanging)return visit(a,b,sec);
    if(a===cabinet)return;
    const {id,x,y}=a,{i,idle,t}=b;
    const q=sin(PI*t)**2*(idle?.32:1),beat=q*sin(t*tau);
    const blink=(sec+i*1.3)%4.63<.14;
    at(x,y,1,0,()=>{
      if(id==='hatch'){
        o(0,0,42,23,B,2);o(0,0,39,20,null,1.15,W);
        if(q>.2){o(-10,0,2.8,4,W);o(2,0,2.8,4,W)}
        at(q*53,-10*q,1,0,()=>{
          o(0,0,40,22,tone(9),1.8);o(0,0,35,19,null,1.3);
          for(let j=-2;j<=2;j++)line(-20,j*5,20,j*5,1,W);
          o(0,0,7,4,W,1.1)
        });return;
      }
      if(['guide','keeper','porter','child','ghost','fossil'].includes(id)){
        at(beat*10,-abs(sin(PI*t*3))*q*10,id==='child'?.82:1,.09*beat,()=>person(id,q,blink,sec));return
      }
      if(id==='sleep'){bench(q,sec);return}
      if(id==='drawer'){
        box(0,15,57,65,3,8);
        for(const s of [-1,1])for(let j=0;j<3;j++)plane(0,8-j*18,s,()=>{
          rect(4,-17,49,16,tone(s<0?2:7),0,.92);rect(23,-13,11,6,B,1,.6);
        });
        at(-21*q,-5*q,1,0,()=>{
          if(q>.1){box(0,5,39,16,4,7);o(0,-35,13,8,W,1.25);eyes(-6,-35,11,blink)}
        });
        for(let j=0;j<3;j++){
          const u=-26+22*j,v=-75+j*3;
          rect(u-7,v-12,14,23,tone(3),2,1.01);rect(u-5,v-16,10,6,B);o(u,v,3,5,W,1)
        }return;
      }
      if(id==='lamp'||id==='scope'||id==='bee'||id==='stamp'){
        o(0,0,19,9,tone(8),1.43);o(0,-3,16,7,W,1.18);
        const h=a.h-26;
        line(0,-6,0,-h,5.5);line(-.55,-6,-.55,-h,1.67,W);
        at(0,-h,1,.41*beat,()=>{
          if(id==='lamp'){
            o(0,9,9,12,q>.4?B:W,1.28);
            p('M-24 6L-15 -17Q0 -23 15 -17L24 6Z',tone(3),1.33);
            for(let j=-2;j<=2;j++)line(j*6,-17,j*8,6,.74);
            o(0,-21,3);if(t)halo(0,6,26,q);
          }else if(id==='scope'){
            at(0,-4,1,-.28-q*.78,()=>{
              rect(-26,-8,60,16,tone(4),2);
              rect(11,-11,25,22,tone(8),1);o(36,0,5,11,B);o(37,-1,2.3,6,W);
              rect(-31,-6,12,12,B,2);if(t)halo(36,0,13,q)
            })
          }else if(id==='stamp'){
            box(0,11,30,18);
            rect(-13,-14-28*q,26,7,tone(2),2);
            rect(-4,-24-28*q,8,11,B,2);o(0,-27-28*q,10,6,B);
            if(t>.65)halo(0,-6,24,sin(PI*(t-.65)/.35));
          }else{
            at(0,0,1,0,()=>{
              c.scale(cos(q*PI),1);
              p('M-24 -12H8V-19L30 0L8 17V10H-24Z',W);
              for(let j=0;j<3;j++)line(-17+j*8,-6,-17+j*8,4,2)
            })
          }
        });return;
      }
      if(id==='fountain'){
        rect(-10,-64,20,61,tone(8),2);o(0,-4,17,7,tone(6),1.5);
        o(0,-54,31,14,W,1.63);o(0,-55,26,11,tone(3),1);
        p('M-16 -59V-74Q-16 -83 -6 -79L-2 -74L-6 -69V-58Z',W,1.83);
        if(t){
          const d=new Path2D();d.moveTo(-4,-73);d.quadraticCurveTo(10,-74-80*q,13,-55);
          c.lineWidth=4;c.strokeStyle=B;c.stroke(d);c.lineWidth=2;c.strokeStyle=W;c.stroke(d);
          ripple(11,-55,19,t);
        }return;
      }
      if(id==='vacuum'){
        at(-54*beat,-13-23*q,1,.32*beat,()=>{
          o(0,0,31,15,B);o(0,-6,31,15,W,1.6);
          o(0,-9,21,8,tone(2),1.43);o(0,-13,8,5,B);eyes(-15,3,10,blink)
        });return;
      }
      if(id==='bookbug'){
        for(let j=0;j<3;j++)at(0,-9*j,.92,.07*j,()=>box(0,1,32,9,2,7));
        at(1,-48-24*q,1,.46*beat,()=>{
          o(0,0,16,13,W,1.85);eyes(-6,-2,11,blink);
          for(let j of [-1,1]){line(5*j,-12,11*j,-21,1.1);o(11*j,-21,2)}
        });
      }
    })
  }


  function fly(i,t,sec){
    const [x,y]=stops[i],[u,v]=windows[i],l=ease(t),h=sin(l*PI);
    const height=Math.min(151,y*.33);
    for(let j=1;j<5;j++){
      const d=clip(l-j*.037);
      if(d>0)o(x+(u-x)*d,y+(v-y)*d-height*sin(PI*d),3-j*.46,3-j*.46,W,1)
    }
    actor(i,x+(u-x)*l,y+(v-y)*l-h*height,.82-.19*l+.24*h,.25*sin(t*tau),false,sec)
  }
  function frame(state,now){
    use(ink);c=ink;c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,width,height);
    if(!prints.length)return;
    const tracks=pose(state,now),sec=state.still?2.31:now/1000;
    for(const a of drawOrder){
      const b=tracks[a.index];
      if(a.cell!=null)specimen(a,b,sec,state);
      else if(a===cabinet){
        for(let i=0;i<5;i++){
          const [x,y]=windows[i];
          if(state.found.has(i)&&!state.trips.has(i)){
            const q=state.lastDrop==null?0:sin(PI*clip((now-state.lastDrop-i*108)/700));
            actor(i,x,y+3-8*q,.625,.22*q,(sec+i*1.71)%4.17<.145,sec);
            at(x,y,1,0,()=>{c.transform(1,cabinet.dir*k,0,1,0,0);line(-18,32,18,32,1.5,W)})
          }
          if(b.active||state.lastDrop!=null){
            const t=b.active?b.t:clip((now-state.lastDrop)/1330);
            const q=sin(PI*clip(t*2-.22*i));
            if(q>.05)halo(x,y,23,q);
          }
        }
      }else prop(a,b,sec)
    }
    for(const [i,start] of state.trips){
      const t=clip((now-start)/1020);
      if(t<1)fly(i,t,sec);else{
        state.trips.delete(i);actor(i,windows[i][0],windows[i][1]+3,.625,0,false,sec)
      }
    }
    if(state.lastDrop!=null&&now-state.lastDrop>1520)state.lastDrop=null;
    if(state.pulse){
      const {begin,x,y,radius}=state.pulse,u=(now-begin)/1800;
      if(u>=1)state.pulse=null;
      else if(u>=0){
        const r=radius*(state.still?1:1+.07*sin(u*tau*3));
        o(x,y,r,r*.87,null,5,W);o(x,y,r,r*.87,null,2);
      }
    }
  }
  const frontToBack=drawOrder.filter(a=>a.cell!=null).reverse();
  function pick(x,y,result){
    for(const a of frontToBack){
      if(result&&places[result.i].y>a.y)break;
      if(onPrint(a,x,y))return {i:a.index};
    }
    if(result)return result;
    if(abs(x-cabinet.x)<cabinet.half+5&&abs(y-cabinet.y+56-cabinet.dir*k*(x-cabinet.x))<55)return {i:cabinet.index};
    for(const a of frontToBack){
      if(Math.hypot(x-a.x,(y-a.y)/k)<a.r||abs(x-a.x)<a.w*.49&&y<a.anchor&&y>a.anchor-a.tall)return {i:a.index};
    }
    return null
  }
  function ending(el,t=0){
    const ctx=el.getContext('2d');use(ctx);ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,330,120);
    rect(6,14,318,96,W,2,2);rect(10,18,310,85,B,2);
    for(let i=0;i<6;i++){
      const x=36+i*51;
      if(i<5)actor(i,x,60+3*sin(t*2+i),.81,.12*sin(t+i),false,t);
      else at(x,86,.69,0,()=>person('keeper',.48+.47*cos(2*t),false,t));
      if(i<5)line(x+25,19,x+25,101,3,W);
      o(x,6,3,3,W,1.3)
    }
  }
  const shapes=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src='art/exhibit-shapes.js';
    script.onload=resolve;script.onerror=reject;document.head.append(script);
  });
  const ready=Promise.all([atlas.decode(),shapes]).then(()=>{readAtlas();drawFixtures()});
  window.Market={riders,places,stops,windows,actor,ending,voices,frame,pick,ready};
})();
