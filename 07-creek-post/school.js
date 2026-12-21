'use strict';

// The last message on the board. Draw at chalk width in the local plane
// so the writing follows the perspective and doesn't depend on installed fonts.
function farewell(){
  const canvas=document.createElement('canvas');
  canvas.width=768; canvas.height=336;
  const ctx=canvas.getContext('2d');
  ctx.translate(6,43);
  ctx.scale(.98,.926);
  ctx.strokeStyle='white';
  ctx.lineWidth=11; ctx.lineCap='round'; ctx.lineJoin='round';
  // またね
  ctx.stroke(new Path2D(
    'M142 111 Q180 115 235 102 M151 149 Q195 152 228 140 '+
    'M193 77 Q191 130 201 188 C212 228 136 224 153 196 Q173 170 234 205 '+
    'M282 119 Q313 120 349 104 M324 80 Q313 154 279 209 '+
    'M339 144 Q365 131 390 137 M335 179 Q323 215 393 205 '+
    'M438 124 L478 111 L431 190 C497 99 555 85 543 190 '+
    'C539 226 475 205 508 183 Q530 172 565 200 M467 74 L463 217'));
  ctx.lineWidth=5;
  ctx.stroke(new Path2D('M132 246 Q326 231 513 247 L489 251'));
  ctx.translate(628,158);
  ctx.lineWidth=7;
  for(let i=0;i<5;i++){
    ctx.stroke(new Path2D('M-8 -13 Q-36 -46 -9 -54 L0 -48 L10 -55 Q32 -41 9 -13'));
    ctx.rotate(TAU/5);
  }
  const chalk=new T.CanvasTexture(canvas);
  return chalk;
}

// Keep the toe of the light broad. The wall, the sill and the furniture
// actually block the key light. A few samples through the air lift the
// colour inside the panes, with the same occlusion as the woodwork.
function schoolPaint(occlusion,printKit){
  const material=studyMaterial(lateLight+`
    ${printKit ? '#define SCHOOL_PRINT\n'+bayerGLSL+softLightGLSL : ''}
    uniform sampler2D chalk, occlusion;
    float pane(vec3 p){
      // Project onto the plane of the tall windows along the afternoon sun.
      vec3 w=p+sunDir*((-5.49-p.x)/sunDir.x);
      float glass=1.-smoothstep(1.73,2.465,abs(w.z+1.135));
      float glow=1.-smoothstep(1.68,5.69,abs(w.z+.95));
      return (.13*glow+.87*glass)*smoothstep(1.09,1.46,w.y)*(1.-smoothstep(5.096,5.92,w.y));
    }
    float mist(){
      vec3 rd=viewRay();
      float end=min(sceneDepth()+1.3,12.);
      float sum=0.;
      float offset=hash(gl_FragCoord.xy);
      for(int i=0;i<24;i++){
        vec3 p=P-rd*(end*(float(i)+offset)/24.);
        if(p.y>5.5) break;
        float f=pane(p);
        if(f>.01) sum+=f*sunDepth(p);
      }
      return sum*end/24.;
    }
    vec3 boards(float light,float bounce,float grain){
      // Irregular long planks. Only a few end joints and chipped corners.
      vec2 p=P.xz;
      float row=p.y*1.39+.154+grain*.021;
      float h=hash(vec2(floor(row),8.1));
      float end=(p.x/4.76+h+.02*grain);
      float join=min(abs(fract(row)-.5),abs(fract(end)-.5)*6.63);
      float gap=1.-smoothstep(.015,.062,join);
      float grainline=noise(p*vec2(1.29,12.2));
      float wear=noise(p*vec2(.89,3.16));
      float tooth=step(.64,wear+.164*grain)*step(.52,grainline);
      float d=distance(p,courier.xz);
      float shade=castShadow(p-courier.xz,-sunDir.xz/sunDir.y*1.46);
      float penumbra=light*(1.-.96*shade);
      vec3 dark=mix(vec3(.054,.064,.121),vec3(.421,.266,.167),bounce*.851);
      vec3 bright=mix(vec3(.834,.437,.209),vec3(1.,.828,.416),bounce);
      vec3 col=mix(dark,bright,penumbra);
      col*=.931+.107*h+.077*(wear-.5)+.164*tooth*smoothstep(.6,2.62,d);
      col*=1.-gap*mix(.448,.229,light);
      col*=1.-.37*shade;
      col*=contact(p-courier.xz);
      float dirt=texture2D(occlusion,p/16.+.5).a;
      col*=1.-dirt*(1.-.49*light);
      col+=vec3(.06,.066,.059)*(1.-light)*smoothstep(2.,5.4,d);
      float edge=min(p.x+5.56,p.y+4.35);
      col*=.42+.58*smoothstep(.014,.792,edge);
      return col;
    }

    void main(){
      int k=int(surface+.5);
      vec3 n=normalize(N);
      vec3 base=dye.rgb;
      float ink=dye.a;
      vec2 uv=abs(n.y)>.68 ? P.xz : vec2(P.x+P.z,P.y);
      float grain=noise(uv*4.7)*.65+.35*hash(floor(uv*21.7))-.5;
      float wash=noise(uv*vec2(1.63,1.21))+.52*grain;
      float angle=dot(n,sunDir);
      float sun=shadeMap(n);
      float side=mix(smoothstep(-.41,.62,angle),step(.17,angle),.68);
      float light=sun*pane(P)*smoothstep(-.094,.3,angle);
      float bounce=1.-smoothstep(.746,6.91,length((P.xz-courier.xz)*vec2(.87,1.28)));
      vec3 dim=base*vec3(.417,.461,.579)+vec3(.012,.013,.056);
      dim*=.64+.274*side+.147*n.y;
      dim+=base*vec3(.271,.18,.067)*bounce;
      vec3 lit=base*vec3(1.165,1.04,.709)+vec3(.161,.111,.066);
      vec3 col=mix(dim,lit,light);

      if(trail && (k==75 || k==81 || k==85 || k==77)){
        vec3 rel=mat3(viewMatrix)*(P-courier-vec3(0.,1.1,0.));
        if(rel.z>.57 && length(rel.xy*vec2(1.,.62))<.78+.21*hash(gl_FragCoord.xy)) discard;
      }
      if(k==70){
        col=boards(light,bounce,grain);
      } else if(k==71){
        // Faded plaster left in a few large patches near the skirting.
        float loss=noise(uv*vec2(1.28,.92))+.49*wash+.17*grain-.075*(P.y-1.3);
        col=mix(vec3(.319,.279,.309),vec3(.774,.63,.365),.52-.11*P.x);
        if(loss>.971) col*=vec3(.648,.689,.772);
        col*=.79+.21*smoothstep(1.2,1.79,P.y);
      } else if(k==72){
        float panel=abs(fract(uv.x*1.112)-.5);
        col*=.67+.33*smoothstep(.08,1.16,P.y);
        col*=.61+.39*smoothstep(.012,.06,panel);
      } else if(k==73){
        vec2 st=(P.xy-vec2(-3.61,1.34))/vec2(6.18,2.66);
        vec2 rim=min(st,1.-st);
        float edge=smoothstep(.0,.059,min(rim.x,rim.y));
        col=mix(vec3(.093,.165,.201),vec3(.231,.403,.336),.95-.8*st.x);
        col*=.68+.32*edge;
        col+=.046*(noise(P.xy*vec2(.67,6.))-.5)+.049*(wash-.5);
        float line=texture2D(chalk,st).a;
        col=mix(col,vec3(.953,.871,.641),line*(.885+grain*.422));
      } else if(k==74){
        col+=vec3(.075,.037,.009)*step(.714,n.y);
        if(abs(P.x+5.44)<.27 && P.y>1.2) col+=vec3(.269,.154,.042);
      } else if(k==75){
        if(n.y>.3) col+=vec3(.088,.135,.117);
      } else if(k==76){
        col=mix(vec3(.836,.689,.457),vec3(1.,.952,.699),light)*base;
      } else if(k==77){
        float fold=smoothstep(-.872,.198,n.z);
        col=mix(vec3(.53,.661,.561),vec3(1.,.954,.762),fold);
        col+=vec3(.156,.119,.067)*smoothstep(1.53,4.16,P.y);
      } else if(k==78){
        vec2 st=P.zy;
        float sky=P.y+.859*noise(st*1.58)+.31*noise(st*6.66);
        col=mix(vec3(.655,.695,.335),vec3(1.,.895,.526),smoothstep(2.23,2.32,sky));
        col=mix(col,vec3(1.,.977,.741),smoothstep(2.41,3.39,sky));
      } else if(k==79){
        col=base*vec3(.856,.798,.68);
      } else if(k==80){
        col=mix(base*vec3(.525,.626,.67),base*vec3(1.12,1.079,.613),max(light,side*.596));
        if(P.x< -4.5) col*=1.17;
      } else if(k==81){
        // Desks read as a honey-coloured top and one cooler underside.
        float top=smoothstep(.28,.68,n.y);
        col+=base*vec3(.302,.309,.246)*top;
        col*=1.-.31*step(wash,.193)*step(.4,n.y)*step(noise(uv*1.512),.398);
        col*=.91+.09*step(.29,wash)+.079*grain;
      } else if(k==82){
        col=base*(.95+.514*side);
      } else if(k==84){
        col=mix(vec3(.106,.104,.142),vec3(.456,.246,.153),step(.48,n.y));
        if(base.r<.219) col=vec3(.064,.051,.083);
      } else if(k==85){
        col=mix(base*vec3(.571,.39,.404)+vec3(.038,.031,.064),base*vec3(.961,.816,.736),step(.42,n.y));
      } else if(k==86){
        col=base;
      } else if(k==83){
        gl_FragColor=vec4(base,0.);
        return;
      }
      if(k!=78 && k!=77 && k!=86){
        float air=mist();
        col+=vec3(.133,.092,.032)*min(air,2.56);
        col+=grain*.057;
        float outer=smoothstep(3.54,7.37,length(P.xz-courier.xz));
        col*=1.-.465*outer;
        if(k==85) col*=1.286;
        if(k==73 || k==79) col*=1.14;
      }
      if(trail && k!=70 && P.y<courier.y+.02 && n.y>.6){
        col*=.45+.55*smoothstep(.28,.63,length(P.xz-courier.xz));
      }
      #ifdef SCHOOL_PRINT
        float value=dot(col,vec3(.299,.587,.114));
        // Cool the shadow and warm the light. Leave the brightest washes
        // and deepest ink clear of the ordered halftone.
        vec3 paper=mix(vec3(.254,.39,.532),vec3(.935,.797,.419),smoothstep(.27,.82,value));
        col=blendSoftLight(clamp(col,0.,1.),paper,.48);
        value=dot(col,vec3(.299,.587,.114));
        float fraction=fract(value*7.);
        float dotInk=dither4x4(gl_FragCoord.xy,fraction);
        float tone=(mix(step(.5,fraction),dotInk,.55)-fraction)/7.;
        col+=tone*vec3(1.,.917,.695)*.42*smoothstep(.09,.23,value)*(1.-smoothstep(.38,.835,value));
      #endif
      gl_FragColor=vec4(col,ink*.678);
    }
  `);
  material.uniforms={...uniforms,chalk:{value:farewell()},occlusion:{value:occlusion}};
  return material;
}

// Rounded tabletops, a shallow book box and painted bent tube frames.
// The chair can be pulled out independently or left on its side.
function schoolFurniture(room,kit){
  const steel=0x69807a, oak=0xc27a44, edge=0x854632;
  function desk(x,z,yaw,model='table'){
    const root=group(room,x,0,z);
    root.rotation.y=yaw;
    if(kit){
      kit.put(root,model,[1.866,1.341,1.245],0,0,0);
      return root;
    }
    box(root,oak,0,1.264,0,1.866,.153,1.245,.069,.947,81);
    box(root,edge,0,1.166,0,1.759,.103,1.132,.034,.682,74);
    box(root,steel,0,.978,-.081,1.656,.308,.873,.031,.88,75);
    box(root,0x1e212a,0,.985,.368,1.441,.262,.014,0,.326,75);
    for(const i of [-1,1]){
      for(const j of [-1,1]){
        rod(root,steel,[i*.748,.083,j*.473],[i*.714,1.156,j*.354],.064,.076,.794,75);
        cyl(root,0x232331,i*.748,.07,j*.473,.079,.084,.129,.57,75,7);
      }
      rod(root,steel,[i*.722,.419,-.409],[i*.722,.419,.409],.043,.043,.553,75);
    }
    return root;
  }
  function chair(x,z,yaw,fallen=false){
    const root=group(room,x,0,z);
    root.rotation.order='YXZ';
    root.rotation.y=yaw;
    if(fallen){ root.rotation.z=-1.55; root.position.y=.523; }
    if(kit){
      kit.put(root,'chair',[1.049,1.791,.995],0,0,0,PI);
      return root;
    }
    box(root,oak,0,.766,0,1.046,.145,.941,.064,.883,81);
    box(root,oak,0,1.498,.469,1.159,.442,.114,.053,.912,81).rotation.x=.117;
    for(const i of [-1,1]){
      rod(root,steel,[i*.408,.046,.447],[i*.406,1.594,.402],.051,.057,.723,75);
      rod(root,steel,[i*.41,.046,-.392],[i*.405,.758,-.324],.057,.056,.732,75);
      rod(root,steel,[i*.411,.67,-.32],[i*.411,.67,.438],.047,.047,.69,75);
    }
    return root;
  }
  desk(-3.92,.09,.174);
  chair(-4.19,1.289,-.432);
  const far=desk(2.42,-1.556,-.113,'desk');
  chair(3.23,-.289,1.018);
  const close=desk(-1.43,4.438,.081);
  chair(-1.25,5.55,.25);
  desk(4.124,3.654,-.146);
  chair(.531,3.763,.156,true);
  desk(6.12,-.147,.066,'desk');
  function book(d,x,z,angle){
    const b=group(d,x,1.364,z);
    b.rotation.y=angle;
    box(b,0x516478,0,0,0,.974,.055,.68,.022,.734,75);
    for(const i of [-1,1]){
      box(b,0xffedd4,i*.232,.098,0,.446,.084,.636,.021,.42,76).rotation.z=-i*.181;
      for(let j=0;j<3;j++) box(b,0x99775b,i*.233,.141,j*.113-.144,.239,.004,.033,0,0,76).rotation.z=-i*.181;
    }
  }
  if(kit){
    kit.put(far,'radio',[.963,.693,.417],-.085,1.341,-.09,.136);
    kit.put(close,'books',[.796,.573,.455],.152,1.342,-.138,.021);
  } else book(far,-.117,.071,.392);
  return close;
}

function classroomShell(room){
  const walnut=0x704237, pine=0x475550, trim=0x905237;
  box(room,0x9d633f,2,-.15,2,21,.3,20,0,.04,70);
  // Back wall, wainscot, chalk ledge.
  box(room,0xe5c28c,2.483,3.484,-4.533,16.237,7.18,.364,0,.577,71);
  box(room,pine,2.41,.62,-4.272,16.14,1.356,.15,0,.527,72);
  box(room,walnut,2.41,.116,-4.16,16.14,.253,.149,0,.763,74);
  box(room,walnut,2.41,1.298,-4.162,16.14,.126,.187,0,.689,74);
  for(const x of [-5.33,-3.976,2.946,4.933]){
    box(room,walnut,x,2.946,-4.206,.224,6.126,.238,0,.743,74);
  }
  box(room,trim,-.52,2.67,-4.122,6.46,2.935,.26,.043,.924,74);
  box(room,0x335946,-.52,2.67,-3.965,6.18,2.66,.057,0,.374,73);
  box(room,walnut,-.51,1.24,-3.916,6.572,.164,.547,.047,.824,74);
  box(room,0x263957,.996,1.429,-3.819,.652,.171,.286,.049,.795,79);
  box(room,0xd59146,.996,1.501,-3.82,.612,.092,.276,.028,.544,79);
  rod(room,0xffefd6,[-.171,1.368,-3.798],[.116,1.368,-3.776],.039,.038,.204,79);
  // Round wall clock with the hands stopped a few minutes after three.
  const clock=group(room,3.899,3.927,-4.097);
  clock.rotation.z=.085;
  cyl(clock,0x462e2b,0,0,0,.736,.736,.198,.963,74,24).rotation.x=PI/2;
  cyl(clock,0xefdba7,0,0,.11,.619,.619,.052,.541,79,24).rotation.x=PI/2;
  for(let i=0;i<4;i++){
    let dx=sin(i*PI/2),dy=cos(i*PI/2);
    rod(clock,0x342635,[dx*.444,dy*.444,.154],[dx*.57,dy*.57,.154],.035,.035,0,79);
  }
  rod(clock,0x342635,[0,0,.155],[.324,-.083,.155],.059,.053,0,79);
  rod(clock,0x342635,[0,0,.155],[.214,.467,.155],.036,.032,0,79);
  // Old sliding wooden sashes. Leave one pane wide open.
  box(room,pine,-5.642,.509,1.4,.25,1.266,12,0,.55,72);
  box(room,walnut,-5.552,5.818,1.4,.277,.271,12,0,.68,74);
  box(room,walnut,-5.364,1.144,1.4,.59,.209,12,0,.826,74);
  box(room,walnut,-5.441,.122,1.4,.332,.244,12,0,.626,74);
  for(const z of [-4.163,-3.363,.774,3.851,7.372]){
    box(room,walnut,-5.486,2.7,z,.264,6.14,.187,0,.846,74);
  }
  box(room,trim,-5.495,2.657,1.42,.161,.145,11.42,0,.754,74);
  box(room,trim,-5.485,5.672,1.42,.232,.182,11.63,0,.714,74);
}

// Folded in colour planes, including two upright wings and a bent neck.
function redCrane(room){
  const bird=group(room,1.054,.051,1.165);
  bird.rotation.y=.138;
  const p=[[-.36,.091,0],[-.025,.42,.027],[.22,.124,0],[.022,0,0],
           [.08,.334,.769],[-.041,.487,-.692],[-.548,.641,.03],[-.416,.517,.028],
           [-.748,.421,.034],[.636,.523,-.048],[-.089,.22,.201],[-.081,.249,-.183]];
  for(const [colour,...faces] of [
    [0xde3023,[0,1,10],[1,2,10],[0,3,2],[1,11,5],[7,6,8]],
    [0xff754c,[0,1,11],[1,2,11],[0,6,7],[2,9,1],[10,1,4]],
    [0x912336,[0,10,3],[3,10,2],[0,7,1],[10,2,4],[11,2,5]]
  ]){
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(faces.flatMap(f=>f.flatMap(i=>p[i])),3));
    geo.computeVertexNormals();
    shape(bird,geo,colour,0,0,0,.776,82);
  }
}

function classroom(renderer,kit,origami=null){
  afternoon(vec(-20,15.1,-4.61));
  const room=group(background);
  classroomShell(room);
  const desk=schoolFurniture(room,kit);
  redCrane(origami || room);
  wornSchool(room,desk,kit);
  const paint=schoolPaint(floorContact(room),kit?.mode==='reuse');
  kit?.separateOriginals(room);
  studyBatch(room,paint);
  if(origami) studyBatch(origami,paint);
  bakeSun(renderer);
  // Painted tree line beyond the opening doesn't block sunlight.
  const sky=group(background);
  box(sky,0xfff9d8,-6.063,3.36,1.35,.048,8.19,14,0,0,78);
  // Shards still trapped in the putty at the edges of the broken pane.
  const frame=group(sky,-5.434,2.733,.677);
  frame.rotation.y=PI/2;
  slab(frame,0xd4d598,[[0,0],[0,2.453],[.349,1.813],[.283,1.372],
    [.955,1.739],[.759,.841],[1.367,1.066],[.771,.212],[1.62,0]],0,.01,0,.27,86);
  for(const [a,b] of [[[.759,.841],[1.367,1.066]],[[1.367,1.066],[.771,.212]],[[.771,.212],[1.62,0]]])
    rod(frame,0xfff8b7,[...a,.027],[...b,.027],.039,.039,.048,86);
  slab(frame,0xd8cb91,[[2.665,0],[3.937,1.056],[3.937,0]],0,.03,0,.183,86);
  studyBatch(sky,paint);
  return schoolBreeze(paint);
}

// A soft contact wash, baked once from the actual positions of the feet
// and the desktop. This gives the chairs weight outside the sunny patch.
function floorContact(room){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=512;
  const ctx=canvas.getContext('2d');
  ctx.translate(256,256);
  ctx.scale(32,-32);
  function stain(x,z,w,d,opacity){
    ctx.save();
    ctx.translate(x,z);
    ctx.scale(w,d);
    const spread=ctx.createRadialGradient(0,0,.091,0,0,1);
    spread.addColorStop(0,'rgba(0,0,0,'+opacity+')');
    spread.addColorStop(1,'transparent');
    ctx.fillStyle=spread;
    ctx.fillRect(-1,-1,2,2);
    ctx.restore();
  }
  room.updateMatrixWorld(true);
  room.traverse(part=>{
    if(part.userData.contact){
      const p=part.getWorldPosition(vec());
      stain(p.x+.08,p.z+.073,...part.userData.contact);
    }
    if(!part.isMesh) return;
    // GLB origins vary. Use the actual floor vertices for the feet,
    // with a single diffuse shadow under each item of furniture.
    if(part.userData.imported){
      const pos=part.geometry.getAttribute('position'),feet=[];
      for(let i=0;i<pos.count;i++){
        const p=vec().fromBufferAttribute(pos,i).applyMatrix4(part.matrixWorld);
        if(p.y>.079 || feet.some(q=>p.distanceToSquared(q)<.092)) continue;
        feet.push(p);
        stain(p.x,p.z,.329,.312,.82);
      }
      return;
    }
    const m=part.userData.surface;
    if(m!==75 && m!==81) return;
    const pt=part.getWorldPosition(vec());
    if(m===81) stain(pt.x+.08,pt.z+.073,1.68,1.27,.55);
    if(pt.y>1.) return;
    const position=part.geometry.getAttribute('position');
    let foot=vec(0,3,0);
    for(let i=0;i<position.count;i++){
      const p=vec().fromBufferAttribute(position,i).applyMatrix4(part.matrixWorld);
      if(p.y<foot.y) foot=p;
    }
    if(foot.y<.079) stain(foot.x,foot.z,.329,.312,.862);
  });
  stain(1.054,1.165,.578,.314,.862);
  return new T.CanvasTexture(canvas);
}

function wornSchool(room,desk,kit){
  // School satchel left on a chair. Its broad flap is a single red shape.
  const bag=group(desk,-.012,-.274,.931);
  bag.rotation.y=.279;
  bag.rotation.x=.022;
  box(bag,0x8e2927,0,1.62,0,.795,.88,.514,.087,.936,85);
  box(bag,0xbc3727,0,1.712,.223,.827,.716,.152,.069,.856,85);
  box(bag,0xf3b14b,0,1.41,.303,.169,.105,.042,.015,.481,85);
  tube(bag,0x9d3025,[[-.154,2.043,0],[-.113,2.179,0],[.123,2.175,0],[.16,2.041,0]],.044,.681,85,9);

  // A plank has collapsed at the edge of the room. Let one broken end
  // catch the light. Keep the floor between the feet and the crane clear.
  function lostBoard(x,z,length,tilt){
    const g=group(room,x,.012,z);
    box(g,0x15131f,0,0,0,length,.012,.683,0,.196,84);
    const loose=group(g,-length*.5,.036,0);
    loose.rotation.z=tilt;
    const end=length*.49;
    const b=slab(loose,0x965336,[[0,-.332],[end,-.326],[end+.225,-.09],[end-.113,-.116],
      [end+.192,.157],[end-.082,.186],[end+.07,.309],[0,.33]],0,.122,0,.824,84);
    b.rotation.x=-PI/2;
  }
  lostBoard(3.115,-2.988,3.215,.143);
  lostBoard(4.543,-2.268,2.497,.197);
  lostBoard(-3.429,2.771,2.016,.166);
  // A few sheets of homework have slipped out of the book.
  for(const [x,z,a] of [[1.898,-.613,-.503],[2.507,.454,.358]]){
    const sheet=group(room,x,.029,z);
    sheet.rotation.y=a;
    box(sheet,0xefd9ae,0,0,0,.569,.021,.713,0,.586,76);
    for(let j=0;j<3;j++){
      box(sheet,0x857260,-.044,.012,j*.106-.21,.349-j*.058,.004,.031,0,0,76);
    }
  }

  // Ivy is painted in overlapping tiers of pointed leaves. Group it at
  // water entry points so the chalk writing and middle ground stay clear.
  function ivy(x,y,z,len,angle=0){
    const root=group(room,x,y,z);
    root.rotation.y=angle;
    let d=0;
    for(let i=0;i<len;i++){
      const a=.169*sin(i*.938),b=a+.236*cos(i*.636);
      rod(root,0x525637,[d,-i*.264,0],[a,-(i+1)*.264,.064],.033,.027,.298,80);
      for(const sign of [-1,1]){
        const plant=group(root,d,-(i+.37)*.264,random(.032,.144));
        plant.rotation.z=sign*random(.5,1.34);
        plant.rotation.y=random(-.53,.6);
        plant.rotation.x=random(-.762,-.169);
        const m=random(.283,.576)*(1.-i/len*.267);
        plant.scale.setScalar(m);
        const shade=pick([0x89982c,0x71933c,0x537036,0xb1a43c,0x476736]);
        slab(plant,shade,[[0,0],[.227,.036],[.426,-.35],[.25,-.727],[-.082,-1.03],
          [-.316,-.583],[-.42,-.132],[-.235,.094]],0,.041,0,.352,80);
      }
      d=b*.566;
    }
  }
  ivy(-3.69,4.98,-3.768,13,.46);
  ivy(-3.036,4.873,-3.666,10,.51);
  ivy(-2.371,4.965,-3.663,6,.381);
  ivy(-5.198,3.67,.826,12,1.116);
  ivy(-5.176,2.627,1.54,6,1.4);
  ivy(-5.171,1.553,2.651,5,.878);

  for(const [x,z,h] of [[-4.891,-2.24,1.27],[-4.721,-1.838,.54],[-4.251,-3.566,.714],
                         [3.255,-3.058,.954],[3.757,-2.838,.627],[-3.499,2.758,.644]]){
    if(kit){
      const leaf=h>.8?'plant-flattall':h>.58?'grass-leafs':'grass-large';
      kit.put(room,leaf,[h*1.231,h*.86,h],x,.035,z,.54+x*2.);
      continue;
    }
    const tuft=group(room,x,.05,z);
    tuft.rotation.y=.573;
    for(let i=-3;i<4;i++){
      let height=h*random(.528,1.296);
      const a=i*.119;
      const b=slab(tuft,pick([0x779337,0x516b32,0xabb348]),[[-.112,0],[-.145,height*.49],
        [a*.42-.029,height*.745],[a,height*.896],[.115,height*.413],[.115,0]],random(-.129,.122),.019,0,.34,80);
      b.rotation.z=-i*.206;
    }
  }
}

// Cut the hem on a bias. The folds are displaced in 3D on a cloth grid,
// while the top row stays pinned to the window header.
function schoolBreeze(material){
  const cloth=new T.PlaneGeometry(1,1,23,19);
  const point=cloth.getAttribute('position');
  const uv=cloth.getAttribute('uv');
  const curtain=group(scene);
  shape(curtain,cloth,0xffeab6,0,0,0,.562,77);
  studyBatch(curtain,material);
  const veil=curtain.children[0];
  veil.frustumCulled=false;
  const geo=veil.geometry;
  function hang(t){
    for(let i=0;i<point.count;i++){
      const u=uv.getX(i), v=uv.getY(i);
      const sway=(1.-v)*(.966+.264*sin(1.52*t-3.08*v+u));
      const fold=sin(u*17.22+v*.73+.711*sway);
      const hem=.075*fold+.697*(1.-u)+.079*cos(u*7.11)+.597*sway;
      const x=-5.148+.149*fold+sway*(1.449-.615*u);
      const y=1.128+v*4.781+hem*(1.-v);
      const z=-3.797+u*(2.354-.941*sin(v*3.141))+.236*sway;
      geo.attributes.position.setXYZ(i,x,y,z);
    }
    geo.attributes.position.needsUpdate=true;
    geo.computeVertexNormals();
  }
  const motes=[];
  for(let i=0;i<4;i++){
    const dust=group(scene);
    for(let j=0;j<8;j++){
      const x=random(-4.55,.831);
      const y=random(.352,4.123)-.33*(x+3.);
      const z=random(-3.181,.409)+(x+5.49)*.22;
      if(y<.2 || (abs(x+.69)<.939 && y<2.232)) continue;
      const r=random(.014,.035);
      box(dust,0xffdf7e,x,y,z,r,r,r,0,0,83);
    }
    if(dust.children.length) motes.push(studyBatch(dust,material));
  }
  return t=>{
    hang(t);
    motes.forEach((m,i)=>m.position.set(.21*sin(t*.83+i),.163*sin(t*.72+i*5),.21*cos(t*.74+i)));
  };
}
