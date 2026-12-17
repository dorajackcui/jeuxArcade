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
// The six soft-light studies plus the original gold. Each triplet is the
// crown, shoulder and lower lip. Values above 1 are intentional before mixing.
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
const peekLevels = 16, peekFrames = peekLevels + 4, peekFolds = 3;

function swatch(element, id) {
  const row = domeNames.indexOf(id);
  const step = 100/(2*domeCount-1);
  element.style.setProperty('--row', row*step+'%');
  element.style.setProperty('--night-row', (row+domeCount)*step+'%');
}

// One spherical cap mesh, instanced for the whole sheet. XY is the plane of
// the film (Y down), Z points out of it. One grid pitch is one world unit.
function createDomeMesh(canvas, baking = false) {
  const vertex = `#version 300 es
    precision highp float;
    layout(location=0) in vec3 cap;
    layout(location=1) in vec4 shape; // material, inflation, dimple, recoil
    layout(location=2) in vec4 push; // recoil, window exposure, fingertip load
    uniform vec2 size;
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

    // A soft lip remains over the weld when the air recedes. The low spot is
    // off centre. Narrow folds radiate outwards and relax from the inside.
    float sag(vec2 p, float seed, float amount) {
      vec2 f=p-.18*vec2(cos(seed),sin(1.7*seed));
      float r=length(f), r2=dot(p,p);
      float a=atan(f.y,f.x+.00001)+seed+.38*r;
      float wrinkle=sin(3.*a+.54*sin(2.*a+seed)+.26*sin(7.*r));
      float groove=exp(-7.5*wrinkle*wrinkle);
      float crease=.047*sin(6.*a+.53*sin(3.*a))-.126*groove+.029*cos(9.*a+3.*r);
      float gathers=smoothstep(.06,.62,r)*(.67+.24*cos(a*2.+seed)+.09*sin(3.*a));
      float slack=1.-smoothstep(.03+.20*r2,.67+.27*r2,amount);
      return max(0.,1.-r2)*slack*(.44*r2-.14 + gathers*crease);
    }

    void main() {
      float index = float(gl_InstanceID);
      vec2 cell = vec2(mod(index,size.x), floor(index/size.x)) + .5;
      vec2 zone = cell / size - .5;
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
      float radius = .418;
      // A dent travels down faster in the middle. The perimeter is welded
      // to the sheet, so even the recoil falls to zero at the seam.
      vec2 q = cap.xy;
      vec2 xy = q*(1. + .085*dent*z - .075*recoil*z) + push.xy*z + .022*pull*z5*air;
      float height = .86 * air * (1.+.16*recoil) * z*(1.-dent*z5);
      normal = vec3(.86*q*(1.-6.*dent*z5),z);
      if (peeking) {
        // Inflation alters height and normals, never opacity or seal size.
        xy=q+.024*pull*z5*air;
        float seed=baking ? push.x : index*1.819+.41;
        float e=.024;
        vec2 ex=vec2(e,0.), ey=ex.yx;
        vec2 slope=vec2(
          sag(q+ex,seed,air)-sag(q-ex,seed,air),
          sag(q+ey,seed,air)-sag(q-ey,seed,air))/(2.*e);
        height+=sag(q,seed,air);
        normal=vec3(.86*air*q*(1.-6.*dent*z5)-z*slope,max(.008,z));
      } else {
        // Punctured ordinary film has angular, deeper creases.
        vec2 bend = q - vec2(cos(index*.7),sin(index*1.78))*.16;
        float a = atan(bend.y, bend.x+.00001) + index*.795;
        float fold = abs(sin(3.*a + z*3.)) + .42*sin(7.*a + index)
                     + .37*cos(4.*a + z*z*6.) + .18*sin(13.*q.x + a);
        height += (1.-air) * z*z * (-.28 + min(.76,length(bend))*.22*fold);
      }
      // The fingertip displaces the crown, pushing a little volume into
      // the shoulder. Its taper reaches zero at the weld. Differentiate
      // the same height field so both window panes follow the indentation.
      pad=q-vec2(0.,.46*tilt)-.57*pull;
      float force=.185*pressure*air*exp(-4.55*dot(pad,pad));
      height-=force*z*z;
      normal.xy-=2.*force*z*(q+4.55*pad*z*z);
      xy+=q*(.088*pressure*z*z);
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
      gl_Position = vec4((plane/size*2.-1.)*vec2(1.,-1.), -.48*(height + xy.y*tilt), 1.);
    }`;

  const fragment = `#version 300 es
    precision highp float;
    in vec3 position, normal;
    in vec2 uv, pad;
    flat in vec3 dark, mid, light;
    flat in vec2 offset;
    flat in float air, dusk, pressure;
    flat in float exposure, foldTone;
    uniform float tilt;
    uniform bool baking, peeking;
    out vec4 outColor;

    // The light terminator breaks up at two scales; noise is locked to the
    // plastic, not re-rolled each frame or attached to the screen.
    float grain(vec2 p) {
      vec3 h = fract(p.xyx*vec3(.1031,.1030,.0973));
      h += dot(h,h.yzx+33.33);
      return fract((h.x+h.y)*h.z);
    }
    float ellipseDist(vec2 p, vec2 axes) {
      vec2 v = vec2(.86*p.x-.51*p.y, .51*p.x+.86*p.y)/axes;
      return dot(v,v);
    }
    void main() {
      vec3 face = normalize(cross(dFdy(position), dFdx(position)));
      vec3 n = normalize(mix(face, normalize(normal), peeking ? .87 : air*.86));
      vec3 view = normalize(vec3(0.,tilt,1.));
      vec3 key = normalize(mix(vec3(-.61,-.73,1.24),vec3(-.75,-.45,1.28),dusk));
      float speck = grain(floor(uv*65.))-.5;
      float fleck = grain(floor(uv*27. + 2.))-.5;
      float value = dot(key,n);
      float edge = clamp(dot(view,n),0.,1.);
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
        color=mix(skin,folded,dusk)+.023*speck;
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
        // A broad painted key splits the shoulder from the lower skirt.
        // Only the transition band and the grazing light catch the stipple.
        float fill = .57*smoothstep(-.64,.29,value)+.43*smoothstep(-.075,-.02,ramp);
        float sun = .46*smoothstep(.02,1.,value)+.54*smoothstep(.39,.455,ramp);
        // Retain the grain at the shadow edge without covering every
        // pocket with an equally bright, flat patch of reflected sky.
        if (dusk>.5) {
          sun=.57*smoothstep(.10,.987,value)+.43*smoothstep(.412,.495,ramp);
          fill=.66*smoothstep(-.64,.36,value)+.34*smoothstep(-.11,-.003,ramp);
        }
        vec3 dye = mix(mix(dark,mid,fill),light,sun);
        vec3 bounce = mix(vec3(.23,.69,.78),vec3(.38,.53,.92),dusk);
        dye = mix(dye,dye*vec3(.94,.94,1.)+vec3(.035,.0,.033),dusk);
        dye = mix(dye,mid,.14*(1.-exposure));
        // Reflections of the window and the lamps come from one side of the
        // room. A shaded bubble sees the sky, but no bright window panes.
        vec2 reflection = vec2(n.x, (n.y - tilt*n.z)*inversesqrt(1.+tilt*tilt));
        vec2 p = reflection - vec2(-.35,-.54) - offset;
        p.y-=.082*pressure;
        vec2 w = mat2(.84,.54,-.54,.84)*p;
        w.y += .79*w.x*w.x;
        w.x *= 1.+.17*pressure;
        vec2 border=abs(w) - vec2(.225,.092);
        float rect=length(max(border,vec2(0.)))+min(max(border.x,border.y),0.)-.033;
        float panes=(1.-smoothstep(-.012,.022,rect+.076*rough))
                    * (.19+.81*smoothstep(.015,.045,abs(w.x-.013)));
        float lamp=1.-smoothstep(.56,1.27,ellipseDist(p,vec2(.181,.124))+.6*rough);
        float focus=clamp(.75-2.14*offset.x-1.2*offset.y,.38,1.);
        float keyLight = mix(.36,.96,exposure)*focus;
        float load=clamp(pressure,0.,1.);
        keyLight*=mix(1.,.82+.16*load,dusk);
        float halo = exp(-.53*ellipseDist(p,vec2(.39,.27)));
        vec3 source = mix(vec3(1.,.973,.84),vec3(.859,.898,.953),dusk);
        dye = mix(dye,source, keyLight*(.87*mix(panes,lamp,dusk)+.17*halo));
        float glint = 1.-smoothstep(.038,.064,length(p-vec2(.322,-.13)));
        // In the dim office the second glint is a reflection of the same
        // lamp. Limit it to that lamp's colour instead of clipping to white.
        if (dusk>.5) {
          dye=mix(dye,source,.72*glint*keyLight);
        } else dye += source*glint*keyLight;
        // Warm reflected desk light on the edge facing right.
        float side=dot(n,normalize(vec3(.95,-.34,.25)));
        vec3 desk=mix(vec3(1.,.65,.53),vec3(.636,.56,.915),dusk);
        dye=mix(dye,desk,smoothstep(.87,.986,side+.31*rough)*.36);
        dye=mix(dye,bounce,.43*pow(1.-edge,2.));
        // The frosted sheet is a second, diffuse source. A thick path
        // through the crown stays coloured. At the far side of the pocket
        // the exit rays gather into a bright, narrow, off-axis crescent.
        vec2 lens = vec2(position.x, position.y-tilt*position.z);
        lens.y = (lens.y+.035)*.969;
        vec2 ray = mix(lens,reflection,.31);
        vec2 local = mat2(.894,.447,-.447,.894)*ray;
        float lateral=local.x+.05*offset.x;
        float depth=local.y+.57*lateral*lateral;
        float band=depth-.69+.072*pressure+.026*rough;
        float spread=exp(-2.7*lateral*lateral);
        float body=exp(-11.*band*band)*spread;
        float ridge=exp(-96.*band*band)*spread;
        float focusLight=exp(-490.*band*band-8.5*(lateral-.077)*(lateral-.077));
        float lumen=(.68+.32*exposure+.14*pressure)*smoothstep(.1,.89,air);
        // The seam brightens where the fingertip compresses the air.
        lumen*=mix(1.,.83+.16*load,dusk);
        vec3 transmitted=mix(light,mix(vec3(1.,1.,.92),source,dusk),.22+.06*dusk);
        vec3 base=mix(mid,light,.63);
        float facing=smoothstep(.08,.63,local.y+.21*lateral*lateral);
        // Give the darker side a coloured core. Preserve a narrow, dense
        // contact rim and let some of the real paper show through the pool.
        float core=body*facing*(1.-smoothstep(.84,.998,length(lens)));
        dye=mix(dye,base,.77*core*lumen);
        dye=mix(dye,transmitted,(.5*ridge+.37*focusLight)*lumen);
        float rim=abs(depth-.855+.025*rough);
        float line=(1.-smoothstep(.008,.046,rim))*smoothstep(.06,.63,spread);
        dye=mix(dye,mix(source,light,.4),.44*line*lumen);
        transmission=core*lumen*.19;
        // Soft occlusion under the fingertip, lit along the inside lip.
        float d2=dot(pad,pad);
        float squeeze=max(0.,pressure);
        dye=mix(dye,mid,.55*squeeze*exp(-9.*d2));
        float lip=exp(-110.*(d2-.11)*(d2-.11));
        dye=mix(dye,transmitted,squeeze*lip*.55*smoothstep(.01,.38,pad.y+.42*pad.x));
        float sky=smoothstep(.82,.96,dot(reflection,vec2(-.78,-.63))+.27*rough);
        dye=mix(dye,source,sky*(.26+.15*exposure));
        dye+=.019*speck;
        if (peeking) color=mix(color,dye,smoothstep(.08,.92,air));
        else if (air >= .99) color = dye;
        else color = mix(color,dye,smoothstep(.04,.79,air));
      }
      // The diffuse shoulder keeps its pigment. Transmitted desk light
      // mostly appears in the buckled skin once the pocket collapses.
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
  const slices = 52, rings = 17;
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
  const pitch = gl.getUniformLocation(program,'tilt');
  const cursor = gl.getUniformLocation(program,'cursor');
  const night = gl.getUniformLocation(program,'night');
  const peeking = gl.getUniformLocation(program,'peeking');
  return (data, cols, rows, tilt, pointer, dusk = false, peek = false) => {
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.uniform2f(size,cols,rows);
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
  return (data, cols, rows, tilt, pointer, dusk = false, peek = false) => {
    const poses = data[0]===blue ? refills : peeks;
    const tuck = peek && poses.naturalWidth;
    if (!tuck && !sheet.naturalWidth) return;
    const source = sheet.naturalWidth/8, pitch = canvas.width/cols;
    const pressTile = press.naturalWidth/4;
    function touch(k,left,top,w,h) {
      if (!pressTile || data[k+7]<=0) return;
      // Interpolate the same half-loaded and fully loaded mesh as on GPU.
      const load=Math.min(2,2*data[k+7]*data[k+1]);
      const col=data[k+6]>.5 ? 2 : 0;
      const row=data[k]+(dusk?domeCount:0);
      for(let j=0;j<load;j++){
        ctx.globalAlpha=Math.min(1,load-j);
        ctx.drawImage(press,(col+j)*pressTile,row*pressTile,pressTile,pressTile,left,top,w,h);
      }
    }
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for (let i=0; i<rows*cols; i++) {
      const k = i*domeStride;
      const air = data[k+1];
      const x = i%cols+.5, y = Math.floor(i/cols)+.5;
      const release=Math.min(0,data[k+7]);
      if (tuck) {
        const unit = poses.naturalWidth/peekFrames;
        const fold = (i + Math.floor(i/cols)) % peekFolds;
        const row = (Number(dusk)*2 + Number(data[k+6]>.5))*peekFolds + fold;
        const dent = data[k+2];
        const pose = dent>.28 && air>.13
          ? peekLevels + (air<.33 ? 3 : air<.66 ? 2 : dent>.8 ? 1 : 0)
          : air*(peekLevels-1);
        const shift=release*.076+.038*data[k+3];
        const draw = frame => ctx.drawImage(poses,frame*unit,row*unit,unit,unit,
          (x-.5)*pitch,(y-.5+shift)*pitch,pitch,pitch*(1-shift));
        // The lower frame stays solid as we interpolate the moving creases.
        ctx.globalAlpha=.978;
        draw(Math.floor(pose));
        if (!Number.isInteger(pose)) {
          ctx.globalAlpha=pose%1;
          draw(Math.ceil(pose));
        }
        touch(k,(x-.5)*pitch,(y-.5)*pitch,pitch,pitch);
        continue;
      }
      const glint = (x/cols-.5)*2.55 + (y/rows-.5)*.64;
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
      ctx.globalAlpha=state===7?.43:.978*air;
      const h = radius*(1 + (.38-tilt)*.14*air)*(state===7?1:.86+.14*air);
      const left=(x-radius+data[k+4]*.4)*pitch;
      const top=(y-h+data[k+5]*.4+release*.076)*pitch;
      const width=2*radius*pitch, height=(2*h-release*.076)*pitch;
      ctx.drawImage(sheet,state*source,material*source,source,source,left,top,width,height);
      touch(k,left,top,width,height);
    }
  };
}

function makeSurface(canvas, grid, still, onReady) {
  const coat = makeFilm(grid);
  let render,peek,overtime,wake;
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
    render(data, cols, rows, tilt, pointer, dusk,!!peek || overtime);
    if (active) request();
    else if(Number.isFinite(wakeIn)) wake=setTimeout(request,Math.ceil(wakeIn));
  }

  function resize(columns, count, centers) {
    release();
    cols = columns;
    rows = count / cols;
    exposure = castWindowLight(grid, centers);
    coat(cols,rows,dusk);
    const rect = grid.getBoundingClientRect();
    const resolution = Math.min(cols <= 4 ? 380 : 212, Math.round(rect.width / cols * Math.max(1.35, devicePixelRatio)));
    canvas.width = cols * resolution;
    canvas.height = rows * resolution;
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
      coat(cols,rows,dusk);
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
      const col=Math.floor(x), row=Math.floor(y);
      const r=Math.hypot(x-col-.5,y-row-.5);
      if (r>=.49 || col<0 || col>=cols || row<0 || row>=rows) {
        if(hover!==-1)release();
        return;
      }
      hover=row*cols+col;
      const t=Math.min(1,(.49-r)/.34);
      weight=feel.depth*t*t*(3-2*t);
      pointer=[x,y];
      request();
    }
  };
}
