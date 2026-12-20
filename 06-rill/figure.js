// A score describes a tree of attachments. Nothing is selected by title or part name.
const RillFigure = (() => {
  const rad = Math.PI/180;
  const rotate = ([x,y],a) => [x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];
  const plus = ([x,y],[u,v]) => [x+u,y+v];
  const round = x => +x.toFixed(3);
  const moves = ['lift','reach','beat'];
  const pins = {C:[0,0],N:[0,-.5],S:[0,.5],W:[-.5,0],E:[.5,0],
                NW:[-.35,-.35],NE:[.35,-.35],SW:[-.35,.35],SE:[.35,.35]};
  const scale = (anchor,[w,h]) => {
    const [x,y] = typeof anchor==='string' ? pins[anchor] : anchor;
    return [x*w,y*h];
  };
  const range = (x,lo,hi) => Number.isFinite(x) && x>=lo && x<=hi;
  const pair = (v,lo,hi) => Array.isArray(v) && v.length===2 && v.every(n=>range(n,lo,hi));
  const anchor = a => (typeof a==='string' && Object.hasOwn(pins,a)) || pair(a,-3,3);

  // Outlines in a unit box and surface marks. The same contours work at any aspect ratio.
  const shapes = {
    oval:'M-50 0A50 50 0 1 1 50 0A50 50 0 1 1-50 0Z',
    bun:'M-50 9C-50-25-31-50-1-50C30-50 50-27 50 9C50 41 30 50 0 50C-31 50-50 39-50 9Z',
    pear:'M-50 16C-50-13-34-50 0-50C32-50 50-13 50 16C50 37 32 50 1 50C-28 50-50 38-50 16Z',
    peak:'M-50 45Q-50 24-17-37Q-8-58 4-44Q36-4 50 45Q0 54-50 45Z',
    flare:'M-46 49Q-52 48-49 40L-27-32Q-21-50-12-50L12-50Q21-50 27-32L49 40Q52 48 46 49Q0 51-46 49Z',
    dome:'M-46 50Q-51 50-49 26C-43-27-25-50 0-50C25-50 44-27 49 26Q51 50 46 50Z',
    tile:'M-48-30Q-48-50-36-50H36Q48-50 48-30V30Q48 50 36 50H-36Q-48 50-48 30Z'
  };
  const marks = {
    line:'M-50 0H50',
    scallop:'M-47-20Q-27 2-13 2L-18 23Q5 24 14 10L17 23Q31 17 48-22',
    arc:'M-50 22Q-13-47 50 15',
    fan:'M-50-8L49-46M-49 20L42 50',
    rays:'M-25-34L-50 28M0-28V50M25-34L50 28',
    dash:'M-46 32Q-34-21 42-47M-11 48Q12 14 48 4',
    flutter:'M-49-30Q-26 29 34 43M-10-43Q14-4 49 5',
    smile:'M-50-33Q-8 33 50-33',
    curl:'M-49-18Q-36 15-15-4Q-5-12 0-30Q7 8 26 2Q41 0 49-18M-24 3Q-7 89 22 5',
    fleck:'M-48-28Q-47-4-34 20M-4-50V41M47-31Q45 0 35 19',
    note:'M-9 27V-46Q4-26 40-26Q39 2 18 11M-9 27C-7 43-29 56-41 45C-55 32-29 13-9 19',
    pair:'M-25 31V-35L45-50V15C45 28 14 44 9 24C7 16 20 5 44 5M-25 31C-26 51-57 57-58 40C-58 28-44 23-25 23',
    zed:'M-47-49H43L-43 48H48'
  };
  const patterns = {
    inset:'M-20 5Q-14-10-6-21Q4-15 12-1',
    rim:'M-38 36Q0 38 38 36',
    glint:'M-31-2Q-26-22-15-28',
    bands:'M-32-12H32M-32 17H32',
    ticks:'M-13-49Q-15-43-14-38M8-50L9-41'
  };

  function validate(score) {
    const fail = reason => {throw Error(reason);};
    if (!score || typeof score.title!=='string' || !Array.isArray(score.parts) ||
        !range(score.parts.length,1,48)) fail('需要标题和 1 到 48 个部件。');
    if (!range(score.pose?.flow??0,-1,1) || !moves.every(k=>range(score.pose?.[k],k==='beat'?-1:0,1))) fail('伸展和前探应在 0 到 1 之间，节拍在 -1 到 1 之间。');
    if (score.idea!==undefined && typeof score.idea!=='string') fail('造型说明应为文本。');
    if (typeof score.paper!=='string' || !/^#[\da-f]{6}$/i.test(score.paper)) fail('纸色示例 #efbba2');
    score.parts.forEach((p,i)=>{
      const check = (ok,msg) => {if (!ok) fail('parts['+i+'] '+msg);};
      check(p && typeof p.name==='string', '需要名称 name。');
      check(i===0 ? p.parent===-1 : Number.isInteger(p.parent)&&range(p.parent,0,i-1),'parent 只可指向之前的部件，根节点用 -1。');
      check(pair(p.size,2,420),'size 需要宽和高，范围 2 到 420。');
      check(anchor(p.at??'C') && anchor(p.pin??'C'),'连接位置超出范围。');
      check(typeof p.shape==='string' && (Object.hasOwn(shapes,p.shape) || Object.hasOwn(marks,p.shape) ||
        ['tube','wave','eyes','dot'].includes(p.shape)), '未知形状。');
      if (['tube','wave'].includes(p.shape)) check(p.size[1]>=p.size[0],'管形的高度不能小于宽度，请用 turn 旋转。');
      if (p.detail!==undefined) check(typeof p.detail==='string' && (Object.hasOwn(patterns,p.detail) ||
        (p.detail==='rings' && ['tube','wave'].includes(p.shape))), '未知纹样。');
      for (const [key,max] of Object.entries({turn:360,nod:3,lag:90,swing:180,lean:180,bend:.6,layer:64})) {
        if (p[key]!==undefined) check(range(p[key],-max,max),key+' 超出范围。');
      }
      if ('until' in p) check(range(p.until,0,1),'until 需在 0 到 1 之间。');
      for (const key of ['world','happy']) if (key in p) check(typeof p[key]==='boolean',key+' 应为布尔值。');
    });
    return score;
  }

  // Two offset curves along one spine. The end caps remain round while the axis bends.
  function tube({size:[w,h],shape,bend=0,detail}) {
    const r=w/2, k=shape==='wave'?2*Math.PI:Math.PI, length=h-w;
    function spine(t,offset,angle=0) {
      const a=Math.atan(k*bend*Math.cos(k*t))+angle;
      return plus([length*bend*Math.sin(k*t),length*(t-.5)],rotate([offset,0],-a));
    }
    const count = Math.ceil(h*1.4);
    const span=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
    const cap = Math.max(8,Math.ceil(Math.PI*r));
    const outline = [
      ...span(count,t=>spine(t,r)),...span(cap,t=>spine(1,r,-Math.PI*t)),
      ...span(count,t=>spine(1-t,-r)),...span(cap,t=>spine(0,-r,-Math.PI*t))
    ];
    const stripes = detail==='rings' ? [.15,.24,.36].map(t=>span(32,u=>spine(t+.01*Math.sin(Math.PI*u),r*(u*1.86-.93)))) : [];
    if (detail==='ticks') {
      for (const t of [.33,.57]) {
        stripes.push(span(12,f=>spine(0,-r*(1-f*.41),-Math.PI*t)));
      }
    }
    return {outline,stripes};
  }

  function geometry(p,lift,id) {
    const {size:[w,h],shape,detail}=p;
    const lines = d => Rill.path(d,new DOMMatrix().scale(w/100,h/100));
    let outline, strokes=[], solid=[];
    if (shape==='tube'||shape==='wave') {
      const t=tube(p);
      outline=t.outline;
      strokes=t.stripes;
    } else if (shape==='eyes') {
      const sign=p.happy?-1:1;
      if (p.happy || lift<.5) strokes=lines('M-50 0q14 '+(65*sign)+' 29 0M21 0q14 '+(65*sign)+' 29 0');
      else solid=lines('M-39 0a4 17 0 1 1 8 0a4 17 0 1 1-8 0 M31 0a4 17 0 1 1 8 0a4 17 0 1 1-8 0');
    } else if (shape==='dot') solid=lines(shapes.oval);
    else if (Object.hasOwn(shapes,shape)) outline=lines(shapes[shape])[0];
    else strokes=lines(marks[shape]);
    if (detail && detail!=='rings' && !(detail==='ticks' && ['tube','wave'].includes(shape))) strokes.push(...lines(patterns[detail]));
    const ink = (l,i=0) => Rill.inkPath(l,id*19+i+1,.54,0);
    return {outline:outline?ink(outline)+'Z':'',strokes:strokes.map(ink).join(''),solid:solid.map(ink).join(''),
      points:[...(outline||[]),...strokes.flat(),...solid.flat()]};
  }

  function layout(score,pose) {
    const {pitch,reach}=Rill.stance(pose.lift,pose.reach);
    const nodes=[];
    score.parts.forEach(p=>{
      const base=nodes[p.parent];
      const a=(!base || p.world?0:base.a)+pitch*(p.nod||0)+rad*(
        (p.turn||0)+(p.swing||0)*pose.beat+(p.lag||0)*(pose.flow??0)+(p.lean||0)*reach);
      const hinge=base?base.map(scale(p.at??'C',base.size)):[0,0];
      const pin=scale(p.pin??'C',p.size);
      const origin=plus(hinge,rotate([-pin[0],-pin[1]],a));
      const map=point=>plus(origin,rotate(point,a));
      nodes.push({p,a,hinge,size:p.size,origin,map,
        transform:'translate('+origin.map(round).join(' ')+') rotate('+round(a/rad)+')'});
    });
    return nodes;
  }

  function compile(input) {
    const score=validate(structuredClone(input));
    const cache=score.parts.map(()=>new Map());
    const get=(i,lift)=>{
      const p=score.parts[i], key=p.shape==='eyes' && lift>=.5;
      if (!cache[i].has(key)) cache[i].set(key,geometry(p,lift,i));
      return cache[i].get(key);
    };
    // Keep a constant scale and fixed support across the entire motion.
    let l=Infinity,t=Infinity,r=-Infinity,b=-Infinity;
    for (const lift of [0,.5,1]) for (const reach of [0,.5,1]) for (let i=0;i<12;i++) {
      const theta=i*Math.PI/6;
      layout(score,{lift,reach,beat:Math.cos(theta),flow:Math.sin(theta)}).forEach((node,i)=>{
        if (lift>(node.p.until??1)) return;
        const pts=get(i,lift).points;
        for (let j=0;j<pts.length;j+=3) {
          const [x,y]=node.map(pts[j]);
          l=Math.min(x,l);r=Math.max(x,r);t=Math.min(y,t);b=Math.max(y,b);
        }
      });
    }
    const side=Math.max(r-l,b-t)*1.16;
    const box=[(l+r-side)/2,(t+b-side)/2,side,side].map(round);
    const ink='#1e2226',paper=score.paper,weight=round(side*.0065);
    function draw(pose=score.pose,mode='ink') {
      if (!range(pose.flow??0,-1,1) || !moves.every(k=>range(pose[k],k==='beat'?-1:0,1))) throw Error('无效的姿态。');
      const nodes=layout(score,pose);
      const layers=new Map();
      nodes.forEach(({p,transform},i)=>{
        if (pose.lift>(p.until??1)) return;
        const index=p.layer??0;
        if (!layers.has(index)) layers.set(index,{edges:[],fills:[],details:[]});
        const group=layers.get(index);
        const {outline,strokes,solid}=get(i,pose.lift);
        const path = d=>'<path transform="'+transform+'" d="'+d+'"/>';
        if (outline) {
          group.edges.push(path(outline));
          group.fills.push(path(outline));
        }
        if (strokes) group.details.push(path(strokes));
        if (solid) group.details.push('<g fill="'+ink+'" stroke="none">'+path(solid)+'</g>');
      });
      // Paint all strokes first, then all interiors. Equal layers become one silhouette.
      const content=[...layers].sort(([a],[b])=>a-b).map(([,g])=>
        '<g stroke-width="'+(mode==='parts'?weight*.6:weight*2)+'">'+g.edges.join('')+'</g>'+
        (mode==='parts'?'':'<g fill="'+(mode==='solid'?ink:paper)+'" stroke="none">'+g.fills.join('')+'</g>')+
        (mode==='ink'?g.details.join(''):'')).join('');
      const rig=mode==='parts'?nodes.slice(1).filter(({p},i)=>
        pose.lift<=(p.until??1) && get(i+1,pose.lift).outline).map(({p,origin,hinge})=>
        '<path stroke="#a83d27" stroke-width="'+weight*.5+'" d="M'+nodes[p.parent].origin+'L'+hinge+' '+origin+'"/>'+
        '<circle cx="'+hinge[0]+'" cy="'+hinge[1]+'" r="'+weight*1.4+'" fill="#a83d27" stroke="none"/>').join(''):'';
      return '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1600" viewBox="'+box.join(' ')+'">'+
        '<rect x="'+box[0]+'" y="'+box[1]+'" width="'+box[2]+'" height="'+box[3]+'" fill="'+paper+'"/>'+
        '<g fill="none" stroke="'+ink+'" stroke-width="'+weight+'" stroke-linejoin="round" stroke-linecap="round">'+content+rig+'</g></svg>';
    }
    return {draw,layout:pose=>layout(score,pose)};
  }
  const cycle = (pose,t) => ({...pose,beat:Math.cos(2*Math.PI*t),flow:Math.sin(2*Math.PI*t)});
  return {compile,validate,cycle};
})();

if (typeof module!=='undefined') module.exports=RillFigure;
