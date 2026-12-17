// Use the chosen film for every cap. Special pockets carry a frosted mark.
const aqua = [0x173e6e, 0x038da9, 0x51ebd3];
const materials = {
  aqua,
  jelly:    [0x352e7f, 0x6761cf, 0xc3b0fc],
  giant:    [0x1b446d, 0x3684ad, 0x93dce3],
  mini:     [0x0c5465, 0x169c98, 0x83e3c3],
  amber:    [0xb45843, 0xf6a042, 0xffdb75],
  overtime: [0x28396e, 0x496fb5, 0x88b7fc],
  peek: aqua
};
// The six soft-light studies plus gold. Each triplet defines the bright
// reflection, transmitted tint and shadow. Values above 1 are intentional before mixing.
const lampDyes = {
  aqua:     [[.465,.844,.771],         [.145,.439,.575],         [.158,.175,.405]],         // 薄荷
  jelly:    [[.84466,.71666,.97166],   [.47502,.33702,.65702],   [.23822,.16122,.43522]],   // 藤紫
  giant:    [[.95173,.74273,.38973],   [.66846,.33346,.29546],   [.37647,.16147,.33247]],   // 麦芽
  mini:     [[.7,.828,.456],           [.226,.46,.32],           [.113,.216,.342]],         // 青梨
  amber:    [[.936,.741,.436],         [.768,.397,.325],         [.378,.216,.353]],         // 金
  overtime: [[1.02744,.70744,.54244],  [.66014,.31014,.40114],   [.37376,.14176,.34876]],   // 蜜桃
  peek:     [[1.04005,.67105,.81705],  [.67303,.26603,.48803],   [.37122,.14022,.39522]]    // 蔷薇
};
const domeNames = Object.keys(materials);
const domeCount = domeNames.length;
const domeStride = 8; // shape + motion, including light exposure and finger pressure
// Evenly spaced inflation poses, followed by four stages of a sharp press.
const pressAir = [1,.82,.49,.17];
const peekLevels = 16, peekFrames = peekLevels + pressAir.length, peekFolds = 3;

function swatch(element, id) {
  const row = domeNames.indexOf(id);
  const step = 100/(2*domeCount-1);
  element.style.setProperty('--row', row*step+'%');
  element.style.setProperty('--night-row', (row+domeCount)*step+'%');
}

// One instanced patch for the whole sheet. XY is the plane of
// the film (Y down), Z points out of it. One grid pitch is one world unit.
function createDomeMesh(canvas, baking = false) {
  const vertex = `#version 300 es
    precision highp float;
    layout(location=0) in vec3 cap;
    layout(location=1) in vec4 shape; // material, inflation, dimple, recoil
    layout(location=2) in vec4 push; // recoil, window exposure, fingertip load
    uniform vec2 size, span;
    uniform vec2 positionTable[96]; // Largest sheet is 12 by 8.
    uniform float tilt;
    uniform vec3 palette[${3*domeCount}];
    uniform vec3 lamps[${3*domeCount}];
    flat out float exposure, foldTone;
    uniform vec2 cursor;
    uniform bool baking, peeking;
    uniform float night;
    flat out float dusk;
    out vec3 position, normal;
    out vec2 uv, pad;
    flat out vec3 dark, mid, light;
    flat out vec2 offset;
    flat out float air, pressure;

    // A slack weld first lifts the shoulder around the fingertip impression.
    // The low spot pulls to one side, then lets go as the film comes taut.
    float sag(vec2 p, float seed, float amount) {
      float lift=smoothstep(0.,.54,amount);
      vec2 f=p-(.15+.083*lift)*vec2(cos(seed),sin(1.7*seed));
      float r=length(f), r2=dot(p,p);
      float a=atan(f.y,f.x+.00001)+seed+.38*r;
      float wrinkle=sin(3.*a+.54*sin(2.*a+seed)+.26*sin(7.*r));
      float groove=exp(-7.5*wrinkle*wrinkle);
      float crease=.047*sin(6.*a+.53*sin(3.*a))-.126*groove+.029*cos(9.*a+3.*r);
      float gathers=smoothstep(.06,.62,r)*(.67+.24*cos(a*2.+seed)+.09*sin(3.*a));
      float folds=1.-smoothstep(.045,.50+.16*r2,amount);
      float hold=1.-smoothstep(.39+.04*cos(seed),.69,amount);
      float dent=(.12+.22*lift)*exp(-(3.8+2.3*lift)*r*r);
      float shoulder=.35*r2*(1.-lift)-.045+.25*lift;
      return max(0.,1.-r2)*(hold*(shoulder-dent)+folds*gathers*crease);
    }

    void main() {
      float index = float(gl_InstanceID);
      vec2 cell = vec2(mod(index,size.x), floor(index/size.x)) + .5;
      vec2 dims=size;
      if (!baking) {
        cell=positionTable[gl_InstanceID];
        dims=span;
      }
      vec2 zone = cell / dims - .5;
      dusk = baking && !peeking ? step(${domeCount}.,cell.y) : night;
      vec2 delta = cursor - cell;
      // Keep distant reflections still. As a finger slides off the crown
      // the dimple recentres before the surface springs back.
      pressure=push.w;
      vec2 pull=delta*max(0.,pressure)*(1.-smoothstep(.18,.48,length(delta)));
      // Two overcast views and three clear ones, then the three deformation frames.
      exposure = baking && !peeking ? step(2.,cell.x) : push.z;
      float bakedX = cell.x<2. ? cell.x-1. : cell.x<5. ? cell.x-3.5 : 0.;
      offset = baking ? vec2(bakedX*.096,0.) : zone * vec2(.22,.14) + .27 * pull;
      if (baking && (peeking || pressure>0.)) offset=vec2(0.);
      air = shape.y;
      float dent = shape.z;
      float recoil = shape.w;
      float z = cap.z;
      float z5 = z*z*z*z*z;
      float radius=.444;
      vec2 q=cap.xy;
      // The filled pocket is a drawing on the film. Only the collapsed
      // pose needs crease normals. Its outline stays anchored to the seal.
      vec2 xy=q+.018*pull*z5*air;
      if (!peeking) xy+=q*(.045*dent-.04*recoil)*z+.55*push.xy*z;
      float height=0.;
      normal=vec3(0.,0.,1.);
      if (peeking && air<.69) {
        float seed=baking ? push.x : index*1.819+.41;
        float e=.024;
        vec2 ex=vec2(e,0.), ey=ex.yx;
        normal.xy=-.72*vec2(sag(q+ex,seed,air)-sag(q-ex,seed,air),
                            sag(q+ey,seed,air)-sag(q-ey,seed,air))/(2.*e);
        height=.66*sag(q,seed,air);
      } else if (!peeking && air<.99) {
        vec2 bend=q-vec2(cos(index*.7),sin(index*1.78))*.16;
        float a=atan(bend.y,bend.x+.00001)+index*.795;
        float fold=abs(sin(3.*a+z*3.))+.42*sin(7.*a+index)
                  +.37*cos(4.*a+z*z*6.)+.18*sin(13.*q.x+a);
        height=(1.-air)*z*z*(-.19+min(.76,length(bend))*.145*fold);
      }
      pad=q-.57*pull;
      pressure+=dent+.22*recoil;
      xy+=q*(.055*pressure*z*z);
      position = vec3(xy,height);
      uv = q;
      int k = int(shape.x)*3;
      dark = palette[k];
      mid = palette[k+1];
      light = palette[k+2];
      foldTone=light.b-light.g;
      // Keep some of the daytime pigment under the common cool light.
      if (dusk>.5) {
        bool gold = k == ${3*domeNames.indexOf('amber')};
        light=mix(light,lamps[k],gold ? 1. : .90);
        mid=mix(mid,lamps[k+1],gold ? 1. : .84);
        dark=mix(dark,lamps[k+2],gold ? 1. : .86);
      }
      vec2 plane = cell + radius*(xy - vec2(0., tilt*height));
      gl_Position = vec4((plane/dims*2.-1.)*vec2(1.,-1.), -.48*(height + xy.y*tilt), 1.);
    }`;

  const fragment = `#version 300 es
    precision highp float;
    in vec3 position, normal;
    in vec2 uv, pad;
    flat in vec3 dark, mid, light;
    flat in vec2 offset;
    flat in float air, dusk, pressure;
    flat in float exposure, foldTone;
    uniform bool baking, peeking;
    out vec4 outColor;

    // Grain is anchored to the film while light moves over it.
    float grain(vec2 p) {
      vec3 h = fract(p.xyx*vec3(.1031,.1030,.0973));
      h += dot(h,h.yzx+33.33);
      return fract((h.x+h.y)*h.z);
    }
    // Inflated film
    // The tint is deepest along the sides of a puff. In front of it
    // hangs a bank of milky mist, seen through the stretched membrane.
    float tuft(vec2 p, vec2 centre, vec2 size) {
      vec2 q=(p-centre)/size;
      return exp(-dot(q,q));
    }
    float billow(float a, float b) {
      float h=max(.15-abs(a-b),0.);
      return min(a,b)-h*h/.6;
    }
    vec4 airFilm(float rough,float speck) {
      float slack=peeking ? 1.-air : 0.;
      float r2=dot(uv,uv), z=sqrt(max(0.,1.-r2));
      float seam=length(uv);
      float full=smoothstep(.08,.98,air);
      float touch=pressure*exp(-5.6*dot(pad,pad));
      // Move the illuminated crown and turn its normal inwards at the
      // finger. The third-order displacement dies away at the seam.
      vec2 centre=vec2(.042,.105)*full+.35*offset;
      // A shallow dome reflects the window at the far rim. The reflection
      // sweeps over the fold normals and comes inward with increasing height.
      vec2 p=uv*(1.-.41*slack)+z*z*(centre+vec2(.016,-.135)*pressure+.64*pad*touch);
      if (peeking) p+=1.23*normal.xy*(1.-.84*smoothstep(.74,1.,seam));
      vec3 normalPuff=normalize(vec3(p-7.2*pad*touch,z*(1.-.53*touch)));
      vec2 down=mix(vec2(.455,.89),vec2(.665,.747),dusk);
      vec2 crosswise=vec2(down.y,-down.x);
      vec2 w=vec2(dot(p,crosswise),dot(p,down));
      float lightness=dot(normalPuff,vec3(-.826*down,.564));
      float front=smoothstep(-.25,1.16,lightness);
      float edge=smoothstep(.60,1.,seam);
      float lit=.46+.54*exposure;

      vec3 milk=mix(vec3(1.,.986,.915),vec3(.903,.858,1.),dusk);
      vec3 shadow=mix(mid,dark,.39+.22*dusk);
      vec3 flesh=mix(light,milk,.22);
      vec3 skin=mix(shadow,flesh,.056+.944*front);
      skin=mix(skin,mid,.22*(1.-exposure));

      // Shade the underside of overlapping lobes, with diffused edges.
      // They travel more slowly than reflections on the outer skin.
      vec2 f=w+.25*offset+.035*rough;
      f.y+=.19*f.x*f.x+.105*pressure;
      float bank=billow(length(f+vec2(.464,.02))-.332,
                        length(f+vec2(.071,.08))-.482);
      bank=billow(bank,length(f-vec2(.473,-.053))-.329);
      float vapour=(1.-smoothstep(-.188,.072,bank))*(1.-edge*.82);
      float haze=tuft(w,vec2(-.16,-.18),vec2(.82,.67));
      float mist=(.47*vapour+.34*haze)*(1.-.48*smoothstep(-.21,.41,w.y));
      skin=mix(skin,milk,mist*(.61+.39*lit)*(.83+.17*front));

      // The sheet illuminates the base through a clear patch under the
      // soft crown. A narrow focus sits inside the wider pool of light.
      vec2 axis=normalize(down+vec2(0.,.53));
      float u=dot(p,vec2(axis.y,-axis.x)), v=dot(p,axis);
      float bend=v+.64*u*u-.065*u+.083*pressure+.29*offset.x-.15*slack;
      vec2 ray=vec2(u,bend);
      float pool=tuft(ray,vec2(-.062,.769),vec2(.74,.255));
      float focus=tuft(ray,vec2(-.077,.742),vec2(.538,.105));
      float caustic=tuft(ray,vec2(-.17,.739),vec2(.43,.036));
      float glowIn=(.64+.36*lit)*(.43+.57*full)*(1.-smoothstep(.85,1.,seam));
      vec3 dye=light+.24*(light-mid);
      vec3 honey=mix(dye,milk,.20);
      honey=mix(honey,vec3(.56,1.,.62),.86*smoothstep(.0,.54,light.g-light.r));
      honey=mix(honey,vec3(1.,.835,.49),.82*smoothstep(.049,.44,light.r-light.b));
      skin=mix(skin,dye,.33*glowIn*tuft(ray,vec2(0.,.67),vec2(.87,.43)));
      skin=mix(skin,honey,glowIn*pool);
      skin=mix(skin,vec3(1.,1.,.938),glowIn*(.45*focus+.41*caustic));
      float grazing=smoothstep(.73,.962,seam)*(1.-smoothstep(.974,1.,seam));
      float rim=tuft(w,vec2(.94,-.016),vec2(.285,.715))
               +tuft(w,vec2(-.587,-.72),vec2(.69,.486));
      skin=mix(skin,milk,grazing*(.12+.71*rim)*lit);
      skin=mix(skin,shadow,smoothstep(.938,1.,seam)*(.43+.32*w.y));

      // A silk-diffused light source wraps around the cheek.
      vec2 glow=w-offset+touch*pad;
      glow.y-=.54*glow.x*glow.x-.095*slack;
      float halo=tuft(glow,vec2(-.057,-.594),vec2(.473,.294));
      float gleam=tuft(glow,vec2(-.16,-.668),vec2(.195,.093))
                 +tuft(glow,vec2(.238,-.657),vec2(.073,.068))*.93;
      float tint=clamp((halo*.41+gleam*1.51)*lit,0.,1.);
      skin=mix(skin,mix(milk,vec3(1.),.74),tint);
      float x=dot(pad,crosswise), y=dot(pad,down);
      float crease=tuft(vec2(x,y+.92*x*x),vec2(.05,.286),vec2(.262,.143));
      skin=mix(skin,shadow,max(0.,touch)*.79);
      skin=mix(skin,milk,crease*.97*max(0.,pressure));
      skin+=.029*speck+.038*rough;
      float clear=tuft(p,vec2(.04,.16),vec2(.64,.59));
      float alpha=.81+.14*edge+.136*vapour+.12*tint-.235*clear+.094*focus;
      return vec4(clamp(skin,0.,1.),clamp(alpha,0.,1.));
    }

    void main() {
      vec3 face = normalize(cross(dFdy(position), dFdx(position)));
      vec3 n = normalize(mix(face, normalize(normal), peeking ? .95 : air*.965));
      vec3 key = normalize(mix(vec3(-.61,-.73,1.24),vec3(-.75,-.45,1.28),dusk));
      float speck = grain(floor(uv*65.))-.5;
      float fleck = grain(floor(uv*27. + 2.))-.5;
      float value = dot(key,n);
      float tooth = grain(floor(uv*10. + 17.))-.5;
      float rough = .158*speck + .112*fleck + .06*tooth;
      float ramp = value + rough;
      vec3 color = vec3(0.);
      float transmission=0.;

      if (peeking) {
        // A cool, desaturated fold keeps some of the original film colour.
        // The lip stays in the same place while the crown rises.
        float r=length(uv);
        float recess=1.-smoothstep(.06,.68,r+.065*rough);
        float diffuse=.76*smoothstep(.26,1.,value)+.24*smoothstep(.64,.77,ramp);
        vec3 skin=mix(vec3(.31,.61,.69),vec3(.64,.89,.86),diffuse);
        skin=mix(skin,mix(light,vec3(.53,.72,.99),dusk),.31*smoothstep(.04,.25,foldTone));
        skin-=vec3(.08,.089,.068)*recess;
        skin+=vec3(.13,.11,.09)*smoothstep(.965,1.045,ramp);
        skin-=vec3(.06,.058,.049)*smoothstep(.88,.99,r);
        skin+=vec3(.07,.11,.13)*(1.-smoothstep(.012,.064,abs(r-.905)))*max(0.,uv.y+.4*uv.x);
        // A flat pocket sees the surrounding sheet, not the sky.
        vec3 folded=skin*vec3(.665,.55,.81)+vec3(.049,.059,.054);
        color=mix(mix(skin,folded,dusk),mix(mid,light,.31),.18)+.023*speck;
      } else if (air < .99) {
        // The same triangles now describe the facets of the buckled film.
        vec3 film = mix(vec3(.23,.46,.59),vec3(.66,.86,.90),value*.49+.43);
        film *= .89 + .14*dot(uv,uv);
        film = mix(film,film*vec3(.97,.93,1.)+vec3(.05,.0,.10),dusk);
        film += vec3(.18,.17,.12)*smoothstep(.88,.94,ramp);
        film += .105*smoothstep(.85,.995,dot(uv,uv));
        color = mix(film,film*vec3(.81,.74,.799)+vec3(.025,.017,.035),dusk);
      }
      if (air > .001) {
        vec4 skin=airFilm(rough,speck);
        vec3 dye=skin.rgb;
        if (peeking) {
          float taut=smoothstep(.015,.54,air);
          transmission=(1.-skin.a)*taut;
          color=mix(color,dye,taut);
        } else {
          transmission=(1.-skin.a)*smoothstep(.10,.90,air);
          color=mix(color,dye,smoothstep(.04,.79,air));
        }
      }
      // Preserve transmission in both WebGL and the offline pose atlases.
      float cover = baking ? 1. : peeking ? .978 : mix(.43,.978,smoothstep(.03,.88,air));
      cover*=1.-transmission;
      outColor = vec4(color*cover,cover);
    }`;

  const colors = Object.values(materials).flat().flatMap(c =>
    [c >> 16, c >> 8 & 255, c & 255].map(b => b / 255));

  const gl = canvas.getContext('webgl2', {antialias:true, failIfMajorPerformanceCaveat:!baking});
  if (!gl) return null;
  if (!baking) {
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const device = gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
    if (/swiftshader|llvmpipe|software rasterizer/i.test(device)) {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return null;
    }
  }
  const slices = 64, rings = 15;
  const points = [], triangles = [];
  for (let j = 0; j <= rings; j++) {
    const angle = Math.PI * .5 * j / rings;
    const radius = Math.sin(angle);
    for (let i = 0; i < slices; i++) {
      const azimuth = Math.PI * 2 * i / slices;
      points.push(Math.cos(azimuth)*radius, Math.sin(azimuth)*radius, Math.cos(angle));
      if (j === 0) continue;
      const a = j*slices + i, b = j*slices + (i+1)%slices;
      triangles.push(a-slices,a,b, a-slices,b,b-slices);
    }
  }

  let program;
  function attribute(index, length, stride, start, divisor) {
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, length, gl.FLOAT, false, stride*4, start*4);
    gl.vertexAttribDivisor(index, divisor);
  }
  function init() {
    program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
      const stage = gl.createShader(type);
      gl.shaderSource(stage,source);
      gl.compileShader(stage);
      if (!gl.getShaderParameter(stage,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(stage));
      gl.attachShader(program,stage);
      gl.deleteShader(stage);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.uniform3fv(gl.getUniformLocation(program,'palette'), colors);
    gl.uniform3fv(gl.getUniformLocation(program,'lamps'), domeNames.map(id=>lampDyes[id]).flat(2));
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
    attribute(0,3,3,0,0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(triangles), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    attribute(1,4,domeStride,0,1);
    attribute(2,4,domeStride,4,1);
    gl.uniform1i(gl.getUniformLocation(program, 'baking'), Number(baking));
    gl.enable(gl.DEPTH_TEST);
  }

  init();
  const size = gl.getUniformLocation(program,'size');
  const span = gl.getUniformLocation(program,'span');
  const locations = gl.getUniformLocation(program,'positionTable[0]');
  const pitch = gl.getUniformLocation(program,'tilt');
  const cursor = gl.getUniformLocation(program,'cursor');
  const night = gl.getUniformLocation(program,'night');
  const peeking = gl.getUniformLocation(program,'peeking');
  return (data, cols, rows, tilt, pointer, dusk = false, peek = false, layout) => {
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.uniform2f(size,cols,rows);
    if (layout) {
      gl.uniform2f(span,layout.width,layout.height);
      gl.uniform2fv(locations,layout.points);
    }
    gl.uniform1f(pitch,tilt);
    gl.uniform1f(night,Number(dusk));
    gl.uniform1i(peeking,Number(peek));
    gl.uniform2fv(cursor,pointer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawElementsInstanced(gl.TRIANGLES,triangles.length,gl.UNSIGNED_SHORT,0,cols*rows);
  };
}

// Eight views of each plastic from the very same shader, for software GPUs.
// The last three columns cover the dent, deflation and crumpled foil.
function createSpriteRenderer(canvas, request) {
  const ctx = canvas.getContext('2d');
  const sheet = document.getElementById('domes');
  const peeks = document.getElementById('peek-poses');
  const refills = document.getElementById('refill-poses');
  const blue = domeNames.indexOf('overtime');
  const press = document.getElementById('press-poses');
  for (const image of [sheet,press,peeks,refills]) {
    if (!image.complete) image.addEventListener('load', request, {once:true});
  }
  return (data, cols, rows, tilt, pointer, dusk = false, peek = false, layout) => {
    const poses = data[0]===blue ? refills : peeks;
    const tuck = peek && poses.naturalWidth;
    if (!tuck && !sheet.naturalWidth) return;
    const source = sheet.naturalWidth/8, pitch = canvas.width/layout.width;
    const pressTile = press.naturalWidth/4;
    // The poses have translucent centres. Blend premultiplied colours
    // with weights summing to one, including while the finger settles.
    function touch(k,load,left,top,w,h) {
      if (!load) return;
      const col=data[k+6]>.5 ? 2 : 0;
      const row=data[k]+(dusk?domeCount:0);
      for(let j=0;j<load;j++){
        ctx.globalAlpha=.978*(1-Math.abs(load-j-1));
        ctx.drawImage(press,(col+j)*pressTile,row*pressTile,pressTile,pressTile,left,top,w,h);
      }
    }
    // Adjacent circular footprints stay separated by the seam.
    ctx.globalCompositeOperation='lighter';
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for (let i=0; i<rows*cols; i++) {
      const k = i*domeStride;
      const air = data[k+1];
      const x = layout.points[2*i], y = layout.points[2*i+1];
      const release=Math.min(0,data[k+7]);
      const load=pressTile ? Math.max(0,Math.min(2,2*data[k+7]*air)) : 0;
      const rest=.978*Math.max(0,1-load);
      if (tuck) {
        const unit = poses.naturalWidth/peekFrames;
        const fold = (i + Math.floor(i/cols)) % peekFolds;
        const row = (Number(dusk)*2 + Number(data[k+6]>.5))*peekFolds + fold;
        const dent = data[k+2];
        let pose=air*(peekLevels-1);
        if (dent>0 && air>0) {
          // A second tap can land halfway up. Start from that height
          // and blend the final pressed pose into the slack frame (0).
          let j=0;
          while (j+1<pressAir.length && air<pressAir[j+1]) j++;
          pose=peekLevels+j+(pressAir[j]-air)/(pressAir[j]-(pressAir[j+1]??0));
        }
        const shift=release*.076+.038*data[k+3];
        const draw = frame => ctx.drawImage(poses,frame*unit,row*unit,unit,unit,
          (x-.5)*pitch,(y-.5+shift)*pitch,pitch,pitch*(1-shift));
        if(rest>0) {
          ctx.globalAlpha=rest*(1-pose%1);
          draw(Math.floor(pose)%peekFrames);
          if (!Number.isInteger(pose)) {
            ctx.globalAlpha=rest*(pose%1);
            draw(Math.ceil(pose)%peekFrames);
          }
        }
        touch(k,load,(x-.5)*pitch,(y-.5)*pitch,pitch,pitch);
        continue;
      }
      const glint = (x/layout.width-.5)*2.55 + (y/layout.height-.5)*.64;
      const view = data[k+6]>.5 ? Math.round(3+Math.max(-1,Math.min(1,glint))) : Number(glint>0);
      const state = air < .08 ? 7 : data[k+2] > .4 ? (air<.72?6:5) : view;
      const material = (state === 7 ? i%domeCount : data[k]) + (dusk ? domeCount : 0);
      const radius = .5*(1 - .044*data[k+3]);
      // Fade through the actual relief as air enters, with the seam held.
      if(state!==7 && air<.99){
        ctx.globalAlpha=.43*(1-air);
        ctx.drawImage(sheet,7*source,(i%domeCount+(dusk?domeCount:0))*source,source,source,
          (x-.5)*pitch,(y-.5)*pitch,pitch,pitch);
      }
      ctx.globalAlpha=state===7?.43:rest*air;
      const h = radius*(state===7?1:.86+.14*air);
      const left=(x-radius+data[k+4]*.4)*pitch;
      const top=(y-h+data[k+5]*.4+release*.076)*pitch;
      const width=2*radius*pitch, height=(2*h-release*.076)*pitch;
      if (ctx.globalAlpha>0) ctx.drawImage(sheet,state*source,material*source,source,source,left,top,width,height);
      touch(k,load,left,top,width,height);
    }
  };
}

function makeSurface(canvas, grid, still, onReady) {
  const coat = makeFilm(grid);
  let render,peek,overtime,wake,layout,updateLight;
  // Delay from the original press, so a sweep comes back in the same order.
  const restUntil=540, fullAt=1750;
  const springs={
    classic:{in:[24,28],out:[16,29],depth:.89},
    jelly:  {in:[16,22],out:[10,24],depth:.94},
    giant:  {in:[23,17],out:[14,19],depth:.68},
    mini:   {in:[36,36],out:[26,42],depth:.8}
  };
  let feel;
  try { render = createDomeMesh(canvas); } catch (err) {
    console.warn('Using the offline bubble artwork.',err);
  }
  function useSprites() {
    const replacement = canvas.cloneNode(false);
    canvas.replaceWith(replacement);
    canvas = replacement;
    canvas.dataset.renderer="canvas";
    render = createSpriteRenderer(canvas, request);
    request();
  }
  const states = [];
  let data, cols, rows, tilt, frame, dusk, exposure;
  let duration = 125, spring = 250;
  let pointer = [-10,-10], previousFrame, hover=-1, weight=0;

  // Solve a damped spring per contact. The crown follows the pointer
  // quickly and has a softer, slightly underdamped return on departure.
  function flex(cell, goal, dt, reset) {
    if (reset) {
      cell.load=cell.speed=0;
    } else {
      const [damping,frequency]=goal>0 ? feel.in : feel.out;
      const x=cell.load-goal, v=cell.speed;
      const decay=Math.exp(-dt*damping);
      const a=decay*Math.cos(dt*frequency);
      const b=decay*Math.sin(dt*frequency)/frequency;
      cell.load=goal+a*x+b*(v+damping*x);
      cell.speed=a*v-b*(damping*v+(frequency*frequency+damping*damping)*x);
    }
    const moving=Math.abs(cell.load-goal)>.002 || Math.abs(cell.speed)>.06;
    if (!moving) {
      cell.load=goal;
      cell.speed=0;
    }
    if(cell.load!==cell.displayed) {
      cell.displayed=cell.load;
      if(cell.load) cell.el.style.setProperty('--pressure',cell.load.toFixed(3));
      else cell.el.style.removeProperty('--pressure');
    }
    return moving;
  }
  function release() {
    pointer=[-10,-10];hover=-1;
    request();
  }
  still.addEventListener('change',release);
  function request() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function draw(now) {
    frame = 0;
    clearTimeout(wake);
    let wakeIn=Infinity;
    let active = false;
    const dt=previousFrame===undefined ? 1/60 : Math.min(.035,Math.max(0,(now-previousFrame)*.001));
    previousFrame=now;
    for (let i = 0; i < states.length; i++) {
      const cell = states[i];
      const t = now - cell.start;
      const k = domeStride*i;
      let air = cell.popped ? 0 : 1;
      let dent = 0, bounce = 0;
      let swell = 0;
      if (peek) {
        const target=peek.cells[i];
        air=target.height;
        dent=still.matches?0:target.dent;
        bounce=0;
      } else if (cell.refillAt!==null) {
        const age=Math.max(0,now-cell.refillAt);
        // Only the rising half of the cycle can re-arm a pocket.
        const lift=inflatedHeight((age-restUntil)/(fullAt-restUntil));
        air=still.matches ? Number(lift>=.5) : lift;
        if (cell.popped && lift>=.5) {
          cell.popped=false;
          onReady(i);
        }
        if (!still.matches && age<duration) {
          const shape=collapsePocket(cell.level,age/duration);
          air=shape.air;
          dent=shape.dent;
        }
        if (age>=fullAt || (still.matches && !cell.popped)) {
          cell.refillAt=null;
          cell.start=-Infinity;
        } else if (still.matches || (age>=duration && age<restUntil)) {
          const next=still.matches ? restUntil+.38*(fullAt-restUntil) : restUntil;
          wakeIn=Math.min(wakeIn,next-age);
        } else active=true;
      } else if (!still.matches) {
        if (cell.popped && t < duration) {
          const phase = Math.max(0,t/duration);
          // Pinch first. Once the membrane gives, air leaves quickly.
          dent = .26+.69*Math.sin(Math.PI*Math.min(1,phase*1.28));
          const fall=Math.max(0,(phase-.31)/.69);
          air = 1-fall*fall*(3-2*fall);
          active = true;
        } else if (cell.refilling && t < 218) {
          const phase = Math.max(0,t/218);
          air = Math.min(1,phase*2);
          bounce = -Math.sin(phase*Math.PI*2)*(1-phase)*1.76;
          active = true;
        } else if (!cell.popped && t < spring) {
          const phase = Math.max(0,t/spring);
          bounce = Math.sin(phase*Math.PI*(spring>300 ? 4 : 2)) * (1-phase) * (spring>300 ? 1.38 : 1);
          active = true;
        }
        if (!cell.popped && now < cell.waveAt+262) {
          const phase = Math.max(0,(now-cell.waveAt)/262);
          swell = Math.sin(phase*Math.PI*2)*(1-phase)*1.36;
          active = true;
        }
      }
      if(overtime && air!==cell.height) {
        cell.height=air;
        cell.el.style.setProperty('--lift',air.toFixed(3));
      }
      const reset=still.matches || cell.popped || (peek && !peek.cells[i].up);
      const pressure=!reset && i===hover ? weight*air*air : 0;
      if (cell.load || cell.speed || pressure) {
        if (flex(cell,pressure,dt,reset)) active=true;
      }
      data[k+7]=cell.load;
      data[k+1] = air;
      data[k+2] = dent;
      data[k+3] = -bounce-swell;
      data[k+4] = cell.dx*.14*bounce;
      data[k+5] = cell.dy*.14*bounce;
      data[k+6] = exposure[i];
    }
    updateLight(data,domeStride);
    render(data, cols, rows, tilt, pointer, dusk, !!peek || overtime, layout);
    if (active) request();
    else if(Number.isFinite(wakeIn)) wake=setTimeout(request,Math.ceil(wakeIn));
  }

  function resize(columns, count, centers, pattern) {
    layout = pattern;
    release();
    cols = columns;
    rows = count / cols;
    const edgeAt=coat(cols,rows,dusk,layout);
    ({exposure,update:updateLight}=castWindowLight(grid, centers, layout, edgeAt));
    const rect = grid.getBoundingClientRect();
    const resolution = Math.min(cols <= 4 ? 380 : 212, Math.round(rect.width / layout.width * Math.max(1.35, devicePixelRatio)));
    canvas.width = Math.round(layout.width * resolution);
    canvas.height = Math.round(layout.height * resolution);
    tilt = Math.tan(parseFloat(getComputedStyle(grid).getPropertyValue('--pitch'))*Math.PI/180);
    request();
  }

  if (!render) useSprites();
  else {
    canvas.dataset.renderer='webgl2';
    canvas.addEventListener('webglcontextlost',useSprites,{once:true});
  }

  return {
    resize,
    refresh:request,
    relight(dark) {
      dusk=dark;
      if (!cols) return;
      coat(cols,rows,dusk,layout);
      request();
    },
    load(cells, refill, type, targets, refills) {
      peek=targets;
      overtime=type==='overtime';
      feel=springs[type] || springs.classic;
      release();
      previousFrame=undefined;
      spring = type === 'jelly' ? 440 : 250;
      duration = type === 'giant' ? 176 : type === 'jelly' ? 166 : type === 'mini' ? 94 : 136;
      const time = performance.now();
      states.length = cells.length;
      data = new Float32Array(cells.length*domeStride);
      cells.forEach((cell, i) => {
        const delay = (Math.floor(i/cols) + i%cols)*9;
        cell.style.removeProperty('--pressure');
        const saved=refills?.[i];
        if(!peek) cell.style.removeProperty('--lift');
        if(saved) cell.style.setProperty('--lift',saved.height.toFixed(3));
        states[i] = {
          el:cell,load:0,speed:0,displayed:0,start:refill ? time+delay : -Infinity,
          waveAt:-Infinity,popped:cell.classList.contains('spent'),refilling:refill,dx:0,dy:0,
          refillAt:saved ? time-saved.age : null,level:saved?.level??1,height:saved?.height??1
        };
        data[i*domeStride] = domeNames.indexOf(cell.dataset.material);
      });
      request();
    },
    saveRefills() {
      const now=performance.now();
      return states.map(c=>c.refillAt===null ? null : {age:now-c.refillAt,level:c.level,height:c.height});
    },
    press(i) {
      const cell=states[i];
      cell.refilling=false;
      cell.start=performance.now();
      cell.popped=true;
      if (overtime) {
        cell.refillAt=cell.start;
        cell.level=cell.height;
      }
      request();
    },
    wave(i,arrival) {
      states[i].waveAt = arrival;
      request();
    },
    kick(i, dx, dy) {
      states[i].refilling = false;
      states[i].start = performance.now();
      states[i].dx = dx;
      states[i].dy = dy;
      request();
    },
    release,
    reflect(x,y) {
      if (still.matches) return;
      const index=layout.nearest(x,y);
      const r=index<0 ? 1 : Math.hypot(x-layout.points[2*index],y-layout.points[2*index+1]);
      if (r>=.49) {
        if(hover!==-1)release();
        return;
      }
      hover=index;
      const t=Math.min(1,(.49-r)/.34);
      weight=feel.depth*t*t*(3-2*t);
      pointer=[x,y];
      request();
    }
  };
}
