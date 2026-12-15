// One palette per playable film. The two special shapes use the same amber
// resin. Each triplet is the unlit skirt, body and sun-facing shoulder.
const materials = {
  aqua:     [0x173e6e, 0x038da9, 0x51ebd3],
  jelly:    [0x352e7f, 0x6761cf, 0xc3b0fc],
  giant:    [0x1b446d, 0x3684ad, 0x93dce3],
  mini:     [0x0c5465, 0x169c98, 0x83e3c3],
  amber:    [0xb45843, 0xf6a042, 0xffdb75],
  overtime: [0x28396e, 0x496fb5, 0x88b7fc],
  coral:    [0x993c59, 0xe66d66, 0xffae8a]
};
const domeNames = Object.keys(materials);
const domeCount = domeNames.length;
// Evenly spaced inflation poses, followed by four stages of a sharp press.
const peekLevels = 16, peekFrames = peekLevels + 4, peekFolds = 3;

function swatch(element, id) {
  element.style.setProperty('--row', (100*domeNames.indexOf(id)/(2*domeCount-1))+'%');
}

// One spherical cap mesh, instanced for the whole sheet. XY is the plane of
// the film (Y down), Z points out of it. One grid pitch is one world unit.
function createDomeMesh(canvas, baking = false) {
  const vertex = `#version 300 es
    precision highp float;
    layout(location=0) in vec3 cap;
    layout(location=1) in vec4 shape; // material, inflation, dimple, recoil
    layout(location=2) in vec3 push; // recoil direction and exposure to the window
    uniform vec2 size;
    uniform float tilt;
    uniform vec3 palette[${3*domeCount}];
    flat out float exposure;
    uniform vec2 cursor;
    uniform bool baking, peeking;
    uniform float night;
    flat out float dusk;
    out vec3 position, normal;
    out vec2 uv;
    flat out vec3 dark, mid, light;
    flat out vec2 offset;
    flat out float air;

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
      float proximity = max(0., 1.-length(delta)*.45);
      vec2 pull = delta * proximity;
      // Two overcast views and three clear ones, then the three deformation frames.
      exposure = baking && !peeking ? step(2.,cell.x) : push.z;
      float bakedX = cell.x<2. ? cell.x-1. : cell.x<5. ? cell.x-3.5 : 0.;
      offset = baking ? vec2(bakedX*.096,0.) : zone * vec2(.22,.14) + .27 * pull;
      if (peeking && baking) offset=vec2(0.);
      air = shape.y;
      float dent = shape.z;
      // A finger disturbs just the crown. The seam stays in place.
      dent += .055 * air * (1.-smoothstep(.0,.75,length(delta)));
      float recoil = shape.w;
      float z = cap.z;
      float z5 = z*z*z*z*z;
      float radius = .418 * (1. + .03*proximity*air - .046*recoil);
      // A dent travels down faster in the middle. The perimeter is welded
      // to the sheet, so even the recoil falls to zero at the seam.
      vec2 q = cap.xy;
      vec2 xy = q*(1. + .085*dent*z) + push.xy*z + .032*pull*z5*air;
      float height = .86 * air * (1.+.16*recoil) * z*(1.-dent*z5);
      normal = vec3(.86*q*(1.-6.*dent*z5),z);
      if (peeking) {
        // Inflation alters height and normals, never opacity or seal size.
        radius=.418;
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
      position = vec3(xy,height);
      uv = q;
      int k = int(shape.x)*3;
      dark = palette[k];
      mid = palette[k+1];
      light = palette[k+2];
      vec2 plane = cell + radius*(xy - vec2(0., tilt*height));
      gl_Position = vec4((plane/size*2.-1.)*vec2(1.,-1.), -.48*(height + xy.y*tilt), 1.);
    }`;

  const fragment = `#version 300 es
    precision highp float;
    in vec3 position, normal;
    in vec2 uv;
    flat in vec3 dark, mid, light;
    flat in vec2 offset;
    flat in float air, dusk;
    flat in float exposure;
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

      if (peeking) {
        // Desaturated aqua at rest, with a broad dark crease and a narrow
        // upward-facing lip. The original turquoise dome takes over as it lifts.
        float r=length(uv);
        float recess=1.-smoothstep(.06,.68,r+.065*rough);
        float diffuse=.76*smoothstep(.26,1.,value)+.24*smoothstep(.64,.77,ramp);
        vec3 skin=mix(vec3(.31,.61,.69),vec3(.64,.89,.86),diffuse);
        skin-=vec3(.08,.089,.068)*recess;
        skin+=vec3(.13,.11,.09)*smoothstep(.965,1.045,ramp);
        skin-=vec3(.06,.058,.049)*smoothstep(.88,.99,r);
        skin+=vec3(.07,.11,.13)*(1.-smoothstep(.012,.064,abs(r-.905)))*max(0.,uv.y+.4*uv.x);
        color=mix(skin,skin*vec3(.85,.84,1.)+vec3(.025,.026,.085),dusk)+.023*speck;
      } else if (air < .99) {
        // The same triangles now describe the facets of the buckled film.
        vec3 film = mix(vec3(.23,.46,.59),vec3(.66,.86,.90),value*.49+.43);
        film *= .89 + .14*dot(uv,uv);
        film = mix(film,film*vec3(.97,.93,1.)+vec3(.05,.0,.10),dusk);
        film += vec3(.18,.17,.12)*smoothstep(.88,.94,ramp);
        film += .105*smoothstep(.85,.995,dot(uv,uv));
        color = film;
      }
      if (air > .001) {
        // A broad painted key splits the shoulder from the lower skirt.
        // Only the transition band and the grazing light catch the stipple.
        float fill = .57*smoothstep(-.64,.29,value)+.43*smoothstep(-.075,-.02,ramp);
        float sun = .46*smoothstep(.02,1.,value)+.54*smoothstep(.39,.455,ramp);
        vec3 dye = mix(mix(dark,mid,fill),light,sun);
        vec3 bounce = mix(vec3(.23,.69,.78),vec3(.38,.53,.92),dusk);
        dye = mix(dye,dye*vec3(.94,.94,1.)+vec3(.035,.0,.033),dusk);
        dye = mix(dye,mid,.14*(1.-exposure));
        // Reflections of the window and the lamps come from one side of the
        // room. A shaded bubble sees the sky, but no bright window panes.
        vec2 reflection = vec2(n.x, (n.y - tilt*n.z)*inversesqrt(1.+tilt*tilt));
        vec2 p = reflection - vec2(-.35,-.54) - offset;
        vec2 w = mat2(.84,.54,-.54,.84)*p;
        w.y += .62*w.x*w.x;
        vec2 border=abs(w) - vec2(.225,.092);
        float rect=length(max(border,vec2(0.)))+min(max(border.x,border.y),0.)-.033;
        float panes=(1.-smoothstep(-.012,.022,rect+.076*rough))
                    * (.19+.81*smoothstep(.015,.045,abs(w.x-.013)));
        float lamp=1.-smoothstep(.72,1.18,ellipseDist(p,vec2(.185,.135))+.7*rough);
        float focus=clamp(.75-2.14*offset.x-1.2*offset.y,.38,1.);
        float keyLight = mix(.36,.96,exposure)*focus;
        float halo = exp(-.53*ellipseDist(p,vec2(.39,.27)));
        vec3 source = mix(vec3(1.,.973,.84),vec3(.84,.978,1.),dusk);
        dye = mix(dye,source, keyLight*(.87*mix(panes,lamp,dusk)+.17*halo));
        float glint = 1.-smoothstep(.038,.064,length(p-vec2(.322,-.13)));
        dye += source*glint*keyLight;
        // A single thin caustic at the bottom, with warm reflected desk light
        // at the edge facing right. Keep the rest of the silhouette clean.
        float side=dot(n,normalize(vec3(.95,-.34,.25)));
        vec3 desk=mix(vec3(1.,.65,.53),vec3(.63,.60,1.),dusk);
        dye=mix(dye,desk,smoothstep(.87,.986,side+.31*rough)*.36);
        dye=mix(dye,bounce,.43*pow(1.-edge,2.));
        // The thin skin gathers transmitted light at the lower perimeter.
        // Limit it to a short arc rather than outlining the whole cap.
        float lower=smoothstep(.43,.88,reflection.y+.44*reflection.x);
        float band=abs(length(reflection)-.895+.037*rough);
        vec3 through=mix(light,vec3(.82,1.,.97),.43);
        dye=mix(dye,through,(1.-smoothstep(.009,.058,band))*lower*.51);
        float sky=smoothstep(.82,.96,dot(reflection,vec2(-.78,-.63))+.27*rough);
        dye=mix(dye,source,sky*(.26+.15*exposure));
        float foot=ellipseDist(reflection-vec2(.34,.69)-offset*.46,vec2(.41,.054));
        dye+=vec3(.06,.33,.31)*(.55*exp(-foot*.42)+.45*(1.-smoothstep(.56,1.1,foot+rough)));
        dye+=.016*speck;
        if (peeking) color=mix(color,dye,smoothstep(.08,.92,air));
        else if (air >= .99) color = dye;
        else color = mix(color,dye,smoothstep(.04,.79,air));
      }
      // The diffuse shoulder keeps its pigment. Transmitted desk light
      // mostly appears in the buckled skin once the pocket collapses.
      float cover = baking ? 1. : peeking ? .978 : mix(.43,.978,smoothstep(.03,.88,air));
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
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
    attribute(0,3,3,0,0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(triangles), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    attribute(1,4,7,0,1);
    attribute(2,3,7,4,1);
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
  const poses = document.getElementById('peek-poses');
  if (!poses.complete) poses.addEventListener('load', request, {once:true});
  if (!sheet.complete) sheet.addEventListener('load', request, {once:true});
  return (data, cols, rows, tilt, pointer, dusk = false, peek = false) => {
    const tuck = peek && poses.naturalWidth;
    if (!tuck && !sheet.naturalWidth) return;
    const source = sheet.naturalWidth/8, pitch = canvas.width/cols;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for (let i=0; i<rows*cols; i++) {
      const k = i*7;
      const air = data[k+1];
      const x = i%cols+.5, y = Math.floor(i/cols)+.5;
      if (tuck) {
        const unit = poses.naturalWidth/peekFrames;
        const fold = (i + Math.floor(i/cols)) % peekFolds;
        const row = (Number(dusk)*2 + Number(data[k+6]>.5))*peekFolds + fold;
        const dent = data[k+2];
        const pose = dent>.28 && air>.13
          ? peekLevels + (air<.33 ? 3 : air<.66 ? 2 : dent>.8 ? 1 : 0)
          : air*(peekLevels-1);
        const draw = frame => ctx.drawImage(poses,frame*unit,row*unit,unit,unit,
          (x-.5)*pitch,(y-.5)*pitch,pitch,pitch);
        // The lower frame stays solid as we interpolate the moving creases.
        ctx.globalAlpha=.978;
        draw(Math.floor(pose));
        if (!Number.isInteger(pose)) {
          ctx.globalAlpha=pose%1;
          draw(Math.ceil(pose));
        }
        continue;
      }
      const dx = pointer[0]-x, dy = pointer[1]-y;
      const light = Math.max(0,1-Math.hypot(dx,dy)*.54);
      const glint = (x/cols-.5)*2.55 + (y/rows-.5)*.64 + dx*light*4;
      const view = data[k+6]>.5 ? Math.round(3+Math.max(-1,Math.min(1,glint))) : Number(glint>0);
      const state = air < .08 ? 7 : data[k+2] > .4 ? (air<.72?6:5) : view;
      const material = (state === 7 ? i%7 : data[k]) + (dusk ? domeCount : 0);
      const radius = .5*(1 + .044*light*air - .067*data[k+3]);
      // Fade through the actual relief as air enters, with the seam held.
      if(state!==7 && air<.99){
        ctx.globalAlpha=.43*(1-air);
        ctx.drawImage(sheet,7*source,(i%7+(dusk?domeCount:0))*source,source,source,
          (x-.5)*pitch,(y-.5)*pitch,pitch,pitch);
      }
      ctx.globalAlpha=state===7?.43:.978*air;
      const h = radius*(1 + (.38-tilt)*.14*air)*(state===7?1:.86+.14*air);
      ctx.drawImage(sheet, state*source,material*source,source,source,
        (x-radius+data[k+4]*.4)*pitch,(y-h+data[k+5]*.4)*pitch,2*radius*pitch,2*h*pitch);
    }
  };
}

function makeSurface(canvas, grid, still) {
  let render,peek;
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
  let pointer = [-10,-10];
  function request() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function draw(now) {
    frame = 0;
    let active = false;
    for (let i = 0; i < states.length; i++) {
      const cell = states[i];
      const t = now - cell.start;
      const k = 7*i;
      let air = cell.popped ? 0 : 1;
      let dent = 0, bounce = 0;
      let swell = 0;
      if (peek) {
        const target=peek.cells[i];
        air=target.height;
        dent=still.matches?0:target.dent;
        bounce=0;
      } else if (!still.matches) {
        if (cell.popped && t < duration) {
          const phase = Math.max(0,t/duration);
          dent = .92*Math.sin(Math.PI*phase);
          air = Math.min(1, (1-phase)*1.63);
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
      data[k+1] = air;
      data[k+2] = dent;
      data[k+3] = -bounce-swell;
      data[k+4] = cell.dx*.14*bounce;
      data[k+5] = cell.dy*.14*bounce;
      data[k+6] = exposure[i];
    }
    render(data, cols, rows, tilt, pointer, dusk,!!peek);
    if (active) request();
  }

  function resize(columns, count, centers) {
    cols = columns;
    rows = count / cols;
    exposure = castWindowLight(grid, centers);
    coatFilm(grid,cols,rows);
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
    load(cells, refill, type, dark, targets) {
      peek=targets;
      dusk = dark;
      pointer = [-10,-10];
      spring = type === 'jelly' ? 440 : 250;
      duration = type === 'giant' ? 175 : type === 'jelly' ? 155 : type === 'mini' ? 88 : 120;
      const time = performance.now();
      states.length = cells.length;
      data = new Float32Array(cells.length*7);
      cells.forEach((cell, i) => {
        const delay = (Math.floor(i/cols) + i%cols)*9;
        states[i] = {start:refill ? time+delay : -Infinity, waveAt:-Infinity, popped:cell.classList.contains('spent'), refilling:refill, dx:0, dy:0};
        data[i*7] = domeNames.indexOf(cell.dataset.material);
      });
      request();
    },
    restore(i) {
      Object.assign(states[i],{start:performance.now(),popped:false,refilling:true,dx:0,dy:0});
      request();
    },
    press(i) {
      states[i].refilling = false;
      states[i].start = performance.now();
      states[i].popped = true;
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
    reflect(x,y) {
      if (still.matches) return;
      pointer = [x,y];
      request();
    }
  };
}
