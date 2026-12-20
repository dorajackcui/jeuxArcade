// Rill • [ink width, pen path]. Cap line 0, x-height 30, baseline 100.
// Both the plotter and the installable font use these centerlines.
const RillGlyphs = {
  " ": [36,""],
  "A": [86,"M0 100 L43 0 L86 100 M17 60 H57"],
  "B": [68,"M0 100 V0 H30 C71 0 72 44 34 44 H13 M34 44 C79 44 79 100 34 100 H0"],
  "C": [86,"M86 16 A50 50 0 1 0 86 84"],
  "D": [78,"M0 100 V0 H25 C95 0 95 100 25 100 H13"],
  "E": [61,"M61 0 H0 V100 H61 M0 46 H46"],
  "F": [61,"M0 100 V0 H61 M0 46 H46"],
  "G": [93,"M86 15 A50 50 0 1 0 93 76 V54 H55"],
  "H": [74,"M0 0 V100 M74 0 V100 M0 46 H61"],
  "I": [0,"M0 0 V100"],
  "J": [56,"M0 72 A28 28 0 0 0 56 72 V0 H17"],
  "K": [76,"M0 0 V100 M72 0 L0 65 M30 38 L76 100"],
  "L": [58,"M0 0 V100 H58"],
  "M": [94,"M0 100 V0 L47 66 L94 0 V100"],
  "N": [76,"M0 100 V0 L76 100 V0"],
  "O": [100,"M70 4.17 A50 50 0 1 1 58 0.64"],
  "P": [65,"M0 100 V0 H33 C75 0 75 59 33 59 H13"],
  "Q": [100,"M50 0 A50 50 0 1 1 49.98 0 M63 65 Q79 98 107 105"],
  "R": [72,"M0 100 V0 H31 C73 0 73 56 31 56 H13 M34 56 L72 100"],
  "S": [64,"M60 12 C43 -8 6 -2 6 22 C6 50 64 42 64 73 C64 103 19 110 0 84"],
  "T": [78,"M0 0 H78 M39 12 V100"],
  "U": [74,"M0 0 V63 A37 37 0 0 0 74 63 V0"],
  "V": [84,"M0 0 L42 100 L84 0"],
  "W": [116,"M0 0 L29 100 L58 30 L87 100 L116 0"],
  "X": [76,"M0 0 L76 100 M76 0 L45 41 M31 59 L0 100"],
  "Y": [86,"M0 0 L43 55 L86 0 M43 55 V100"],
  "Z": [76,"M0 0 H76 L0 100 H76 M23 50 H53"],

  "a": [70,"M70 30 V100 M70 65 A35 35 0 1 0 64 85"],
  "b": [70,"M0 -3 V100 M0 65 A35 35 0 1 1 6 85"],
  "c": [60,"M60 40 A35 35 0 1 0 60 90"],
  "d": [70,"M70 -3 V100 M70 65 A35 35 0 1 0 64 85"],
  "e": [70,"M60 90 A35 35 0 1 1 70 65 H13"],
  "f": [46,"M13 100 V19 Q13 -7 46 -2 M0 30 H40"],
  "g": [70,"M70 30 V101 C70 137 26 147 5 121 M70 65 A35 35 0 1 0 64 85"],
  "h": [60,"M0 -3 V100 M0 60 A30 30 0 0 1 60 60 V100"],
  "i": [0,"M0 30 V100 M0 1 V7"],
  "j": [25,"M25 30 V108 Q25 135 0 135 M25 1 V7"],
  "k": [58,"M0 -3 V100 M54 30 L0 76 M23 57 L58 100"],
  "l": [17,"M0 -3 V80 Q0 100 17 100"],
  "m": [104,"M0 30 V100 M0 56 A26 26 0 0 1 52 56 V100 M52 56 A26 26 0 0 1 104 56 V100"],
  "n": [60,"M0 30 V100 M0 60 A30 30 0 0 1 60 60 V100"],
  "o": [70,"M51 33.87 A35 35 0 1 1 39 30.23"],
  "p": [70,"M0 30 V135 M0 65 A35 35 0 1 1 6 85"],
  "q": [70,"M70 30 V135 M70 65 A35 35 0 1 0 64 85"],
  "r": [38,"M0 30 V100 M0 66 Q0 30 38 30"],
  "s": [46,"M43 39 C30 24 4 29 4 45 C4 65 46 60 46 82 C46 102 15 107 0 89"],
  "t": [41,"M13 8 V77 Q13 100 41 100 M0 30 H41"],
  "u": [60,"M0 30 V70 A30 30 0 0 0 60 70 V30 M60 70 V100"],
  "v": [66,"M0 30 L33 100 L66 30"],
  "w": [100,"M0 30 L25 100 L50 48 L75 100 L100 30"],
  "x": [58,"M0 30 L58 100 M58 30 L36 57 M22 73 L0 100"],
  "y": [64,"M0 30 L32 100 M64 30 L23 118 Q16 135 0 135"],
  "z": [58,"M0 30 H58 L0 100 H58"],

  "0": [70,"M35 0 C82 0 82 100 35 100 C-12 100 -12 0 35 0 M26 67 L44 33"],
  "1": [31,"M0 24 L31 0 V100"],
  "2": [64,"M0 29 C3 -12 61 -8 61 26 Q61 41 43 57 L0 100 H64"],
  "3": [62,"M3 0 H58 L23 42 C75 30 74 100 33 100 Q10 100 0 82"],
  "4": [73,"M54 100 V0 L0 70 H73"],
  "5": [62,"M58 0 H9 L5 43 C39 23 69 48 60 78 C52 105 15 107 0 85"],
  "6": [66,"M51 0 L6 48 M33 34 A33 33 0 1 0 33.01 34"],
  "7": [67,"M0 0 H67 L18 100 M21 48 H60"],
  "8": [61,"M30.5 45 A22.5 22.5 0 1 1 30.51 45 M30.5 45 A30.5 27.5 0 1 1 30.49 45"],
  "9": [66,"M15 100 L60 52 M33 66 A33 33 0 1 0 32.99 66"],

  "!": [0,"M0 0 V73 M0 96 V100"],
  "?": [60,"M0 27 C0 -10 60 -10 60 27 C60 51 30 47 30 72 M30 96 V100"],
  ".": [0,"M0 96 V100"],
  ",": [10,"M10 96 L0 117"],
  ":": [0,"M0 35 V39 M0 96 V100"],
  ";": [10,"M10 35 V39 M10 96 L0 117"],
  "'": [5,"M5 0 L0 21"],
  "\"": [25,"M5 0 L0 21 M25 0 L20 21"],
  "-": [44,"M0 62 H44"],
  "_": [67,"M0 111 H67"],
  "+": [66,"M0 58 H66 M33 25 V91"],
  "=": [66,"M0 43 H66 M0 69 H66"],
  "/": [56,"M56 -5 L0 105"],
  "\\": [56,"M0 -5 L56 105"],
  "(": [24,"M24 -6 Q-24 50 24 110"],
  ")": [24,"M0 -6 Q48 50 0 110"],
  "[": [22,"M22 -6 H0 V110 H22"],
  "]": [22,"M0 -6 H22 V110 H0"],
  "{": [27,"M27 -6 Q12 -6 12 8 V38 Q12 52 0 52 Q12 52 12 66 V96 Q12 110 27 110"],
  "}": [27,"M0 -6 Q15 -6 15 8 V38 Q15 52 27 52 Q15 52 15 66 V96 Q15 110 0 110"],
  "<": [62,"M62 25 L0 57 L62 89"],
  ">": [62,"M0 25 L62 57 L0 89"],
  "|": [0,"M0 -6 V110"],
  "&": [78,"M78 100 L25 37 C-5 -4 60 -15 51 20 C47 40 0 48 0 75 C0 106 41 108 55 84 L78 48"],
  "#": [81,"M31 0 L10 100 M71 0 L50 100 M6 32 H81 M0 68 H75"],
  "%": [88,"M82 0 L6 100 M18 0 A18 18 0 1 1 17.99 0 M70 64 A18 18 0 1 1 69.99 64"],
  "$": [64,"M60 20 C44 0 7 8 7 26 C7 52 64 41 64 72 C64 97 22 101 0 80 M32 -4 V105"],
  "@": [100,"M82 91 A50 50 0 1 1 100 50 C100 78 71 88 71 65 V28 M71 50 A22 22 0 1 0 70.99 50"],
  "*": [54,"M27 0 V60 M0 15 L54 45 M0 45 L54 15"],
  "^": [60,"M0 36 L30 0 L60 36"],
  "`": [14,"M0 -4 L14 12"],
  "~": [72,"M0 62 C24 24 48 87 72 49"]
};

// For characters outside the built-in alphabet: rasterize with the local system
// font, thin its strokes, then walk the resulting graph to recover polylines.
function RillSkeleton(char) {
  if (!char.trim()) return [];
  const n = 144;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = n;
  const ctx = canvas.getContext('2d', {willReadFrequently:true});
  ctx.font = '500 112px "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(char, n/2, 112, 118);
  const alpha = ctx.getImageData(0,0,n,n).data;
  const pixels = Uint8Array.from({length:n*n}, (_,i)=>Number(alpha[i*4+3] >= 128));
  const dirs = [-n,1-n,1,1+n,n,n-1,-1,-1-n];

  // Zhang–Suen thinning. Alternate the two directional tests until stable.
  let changed;
  do {
    changed = false;
    for (let pass=0; pass<2; pass++) {
      const remove=[];
      for (let i=n+1; i<pixels.length-n-1; i++) {
        if (!pixels[i]) continue;
        const p = dirs.map(d=>pixels[i+d]);
        const count = p.reduce((a,b)=>a+b,0);
        if (count<2 || count>6) continue;
        if (p.filter((v,k)=>!v && p[(k+1)%8]).length !== 1) continue;
        if (pass ? p[0]*p[2]*p[6] || p[0]*p[4]*p[6] :
                   p[0]*p[2]*p[4] || p[2]*p[4]*p[6]) continue;
        remove.push(i);
      }
      if (remove.length) changed=true;
      for (const i of remove) pixels[i]=0;
    }
  } while (changed);

  const edges = new Map();
  for (let i=0; i<pixels.length; i++) {
    if (!pixels[i]) continue;
    // Do not take diagonal shortcuts around connected right angles.
    const neighbors = dirs.filter((d,k) => pixels[i+d] &&
      (!(k%2) || !(pixels[i+dirs[k-1]] || pixels[i+dirs[(k+1)%8]])));
    edges.set(i, neighbors.map(d=>i+d));
  }
  const point = i => [i%n-22, Math.floor(i/n)-19];
  const lines=[], seen = new Set();
  const key = (a,b) => Math.min(a,b)*n*n+Math.max(a,b);
  function follow(start) {
    for (let next of edges.get(start)) {
      if (seen.has(key(start,next))) continue;
      const run=[point(start)];
      let prev=start;
      while (!seen.has(key(prev,next))) {
        seen.add(key(prev,next));
        run.push(point(next));
        const list=edges.get(next);
        if (list.length !== 2) break;
        [prev,next]=[next,list[0] === prev ? list[1] : list[0]];
      }
      if (run.length>2) lines.push(Rill.simplify(run,1.1));
    }
  }
  for (const [i,neighbors] of edges) if (neighbors.length !== 2) follow(i);
  for (const i of edges.keys()) follow(i);
  return lines;
}

// A drawing is an array of polylines (arrays of [x,y]), plus an optional writing path.
// Nothing in the renderer knows the subject of a drawing.
const Rill = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const dist = ([x,y], [u,v]) => Math.hypot(x-u, y-v);
  const round = v => Math.round(v * 10) / 10;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const defaults = {paper:'#b6d5df', ink:'#142941', weight:4.3, grain:1, gaps:9, size:70, tracking:30, padding:6};

  // Browser SVG geometry handles arcs and shorthand Béziers. Split move commands
  // first so a pen lift never becomes a line connecting separate contours.
  function path(d, matrix = new DOMMatrix(), budget = {points:150000}) {
    const node = document.createElementNS(NS, 'path');
    const result = [];
    let x = 0, y = 0;
    for (let part of d.match(/[Mm][^Mm]*/g) || []) {
      if (part.startsWith('m')) {
        const match = part.match(/^m\s*([-+]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)[,\s]*([-+]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(.*)$/is);
        if (!match) continue;
        const tail = match[3].trim().replace(/^,\s*/, '');
        part = 'M' + (x + +match[1]) + ' ' + (y + +match[2]) + (/^[-+.\d]/.test(tail) ? 'l' : '') + tail;
      }
      node.setAttribute('d', part);
      const length = node.getTotalLength();
      const last = node.getPointAtLength(length);
      x = last.x;
      y = last.y;
      const scale = Math.max(Math.hypot(matrix.a,matrix.b), Math.hypot(matrix.c,matrix.d));
      const steps = Math.ceil(length * scale / 1.55);
      budget.points -= steps + 1;
      if (!(budget.points >= 0)) throw Error('路径太密，请先简化 SVG。');
      if (!steps) continue;
      const line = [];
      for (let i = 0; i <= steps; i++) {
        const {x:u, y:v} = node.getPointAtLength(length * i / steps);
        line.push([matrix.a*u+matrix.c*v+matrix.e, matrix.b*u+matrix.d*v+matrix.f]);
      }
      result.push(line);
    }
    return result;
  }

  function shape(el) {
    const attr = key => parseFloat(el.getAttribute(key)) || 0;
    const [x,y,w,h] = ['x','y','width','height'].map(attr);
    const [cx,cy] = ['cx','cy'].map(attr);
    const rx = attr('rx') || attr('r'), ry = attr('ry') || attr('r');
    switch (el.localName) {
      case 'path': return el.getAttribute('d') || '';
      case 'line': return 'M'+attr('x1')+' '+attr('y1')+'L'+attr('x2')+' '+attr('y2');
      case 'polyline': case 'polygon':
        return 'M'+el.getAttribute('points')+(el.localName === 'polygon' ? 'Z' : '');
      case 'circle': case 'ellipse':
        return `M${cx-rx} ${cy}a${rx} ${ry} 0 1 1 ${2*rx} 0a${rx} ${ry} 0 1 1 ${-2*rx} 0`;
      case 'rect': {
        const a = Math.min(rx || ry, w/2), b = Math.min(ry || rx, h/2);
        return `M${x+a} ${y}h${w-2*a}q${a} 0 ${a} ${b}v${h-2*b}q0 ${b} ${-a} ${b}
          h${2*a-w}q${-a} 0 ${-a} ${-b}v${2*b-h}q0 ${-b} ${a} ${-b}Z`;
      }
      default: return '';
    }
  }

  // Read only geometry. Never attach imported SVG, text, links, CSS or scripts.
  function readSVG(source, box = [60,48,680,548]) {
    if (source.length > 1000000 || /<!DOCTYPE|<!ENTITY/i.test(source)) throw Error('请使用 1 MB 以内、不含文档类型声明的 SVG。');
    const root = new DOMParser().parseFromString(source, 'image/svg+xml').documentElement;
    if (root.localName !== 'svg') throw Error('无法读取 SVG，请确认文件格式。');
    const [x,y,w,h] = root.hasAttribute('viewBox') ?
      root.getAttribute('viewBox').trim().split(/[ ,\s]+/).map(Number) :
      [0,0,parseFloat(root.getAttribute('width')),parseFloat(root.getAttribute('height'))];
    if (!(w > 0 && h > 0)) throw Error('SVG 需要 viewBox 或宽高。');
    const [left,top,width,height] = box;
    const s = Math.min(width/w, height/h);
    const matrix = new DOMMatrix().translate(left+(width-w*s)/2,top+(height-h*s)/2).scale(s).translate(-x,-y);
    const lines = [], budget = {points:150000};
    function visit(el, parent) {
      if (el.getAttribute('display') === 'none' || el.getAttribute('visibility') === 'hidden') return;
      const group = document.createElementNS(NS, 'g');
      group.setAttribute('transform', el.getAttribute('transform') || '');
      const local = group.transform.baseVal.consolidate();
      const m = local ? parent.multiply(local.matrix) : parent;
      if (el.localName === 'g' || el === root) {
        for (const child of el.children) visit(child, m);
      } else {
        const d = shape(el);
        if (d) lines.push(...path(d, m, budget));
      }
    }
    visit(root, matrix);
    if (!lines.length) throw Error('没有可描画的轮廓。请先把文字或引用对象转成路径。');
    return lines;
  }

  // Ramer–Douglas–Peucker for mouse input and rasterized letter skeletons.
  function simplify(points, tolerance = 1) {
    if (points.length < 3) return points;
    const first = points[0], last = points.at(-1);
    const dx = last[0]-first[0], dy = last[1]-first[1];
    let error = tolerance, index = -1;
    for (let i=1; i<points.length-1; i++) {
      const x = points[i][0]-first[0], y = points[i][1]-first[1];
      const t = clamp((x*dx+y*dy)/(dx*dx+dy*dy || 1),0,1);
      const e = Math.hypot(x-dx*t,y-dy*t);
      if (e > error) {error = e; index = i;}
    }
    return index < 0 ? [first,last] : [
      ...simplify(points.slice(0,index+1),tolerance).slice(0,-1),
      ...simplify(points.slice(index),tolerance)
    ];
  }

  // A distance ruler along a polyline, shared by lettering and ink sampling.
  function measure(points) {
    const lengths = [0];
    for (let i=1; i<points.length; i++) lengths.push(lengths[i-1]+dist(points[i-1],points[i]));
    function at(offset) {
      let lo=0, hi=points.length-1;
      while (hi-lo>1) {
        const mid=(lo+hi)>>1;
        if (lengths[mid] < offset) lo=mid; else hi=mid;
      }
      const t = clamp((offset-lengths[lo])/(lengths[hi]-lengths[lo] || 1),0,1);
      return points[lo].map((v,i) => v+(points[hi][i]-v)*t);
    }
    return {at,length:lengths.at(-1)};
  }

  function smooth(points) {
    const out = [points[0]];
    for (let i=1; i<points.length; i++) {
      const a=points[i-1], b=points[i];
      for (const t of [.25,.75]) out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);
    }
    out.push(points.at(-1));
    return out;
  }

  const cache = new Map();
  function glyph(char) {
    if (!cache.has(char)) {
      const spec = RillGlyphs[char];
      const [width, strokes] = spec ? [spec[0],path(spec[1])] : [100, RillSkeleton(char)];
      cache.set(char, {width,strokes,local:!spec});
    }
    return cache.get(char);
  }

  // Place rigid glyphs along the tangent, using arc length instead of horizontal x.
  function typeset(text, track, {size=70,tracking=30} = {}) {
    if (!text.trim() || !track || track.length < 2) return [];
    const letters = Array.from(text.trim().normalize('NFC'),glyph);
    const guide = measure(track);
    const units = letters.reduce((n,g) => n + g.width, 0) + (letters.length-1)*tracking;
    const scale = Math.min(size/100, guide.length/Math.max(units,1));
    let offset = (guide.length-units*scale)/2;
    return letters.map(({width,strokes,local}) => {
      const center = offset + width*scale/2;
      const [x,y] = guide.at(center);
      const a = guide.at(center-24*scale), b = guide.at(center+24*scale);
      const angle = Math.atan2(b[1]-a[1],b[0]-a[0]);
      const c = Math.cos(angle)*scale, s = Math.sin(angle)*scale;
      offset += (width+tracking)*scale;
      const descent = strokes.some(l=>l.some(p=>p[1]>112)) ? 35 : 0;
      const box = {x,y,cos:Math.cos(angle),sin:Math.sin(angle),descent:descent*scale,
        halfWidth:(width+tracking)*scale/2, halfHeight:50*scale};
      return {local, scale, box, strokes:strokes.map(line => line.map(([u,v]) => [
        x + (u-width/2)*c - (v-50)*s, y + (u-width/2)*s + (v-50)*c
      ]))};
    });
  }

  // Test against the oriented type blocks. Lift the pen here instead of adding
  // a paper-colored patch, so the negative space also works on transparent SVGs.
  function letteringArea(letters, padding) {
    if (!letters.length || !padding) return null;
    return (x,y) => letters.some(({box:b}) => {
      const u = x-b.x, v = y-b.y;
      if (Math.abs(u*b.cos+v*b.sin) > b.halfWidth+padding) return false;
      const down = v*b.cos-u*b.sin;
      return down >= -b.halfHeight-padding && down <= b.halfHeight+b.descent+padding;
    });
  }

  // Offset each sample along the local normal. Long waviness and short ink grain
  // have separate wavelengths. Only long drawing strokes get a deliberate lift.
  function inkPath(line, seed, grain, gaps, reserved) {
    if (line.length<2) return '';
    const guide = measure(line);
    const n = Math.ceil(guide.length / 1.45);
    const lift = guide.length > 195 ? gaps : 0;
    const position = (.25 + ((seed*37)%53)/106)*guide.length;
    const phase = seed * 3.71;
    let cmd = 'M', d = '';
    for (let i=0; i<=n && n; i++) {
      const distance = guide.length * i/n;
      if (Math.abs(distance-position) < lift/2) {cmd='M';continue;}
      const [x,y] = guide.at(distance);
      if (reserved && reserved(x,y)) {cmd='M';continue;}
      const a = guide.at(distance-1.5), b = guide.at(distance+1.5);
      const jitter = .28*Math.sin(distance/8+phase) + .12*Math.sin(i*1.432+phase)
                   + .155*Math.sin(i*1.71*phase+distance);
      const shift = grain*jitter/(dist(a,b)||1);
      d += cmd + round(x-(b[1]-a[1])*shift)+' '+round(y+(b[0]-a[0])*shift);
      cmd = ' ';
    }
    return d;
  }

  function render({lines=[], title='', track}, options={}) {
    const style = {...defaults, ...options};
    const {weight,grain,gaps,ink,paper} = style;
    if (![ink,paper].every(c => /^(#[a-f\d]{6}|none)$/i.test(c))) throw Error('颜色需为六位十六进制值或 none。');
    const draw = (strokes,width,skip,seed,reserved) => {
      const d = strokes.map((l,i)=>inkPath(l,i+seed,grain,skip,reserved)).join('');
      return d ? `<path stroke-width="${round(width)}" d="${d}"/>` : '';
    };
    const letters = typeset(title,track,style);
    const art = draw(lines,weight,gaps,1,letteringArea(letters,style.padding));
    const words = letters.map(({local,scale,strokes},i) =>
      draw(strokes,Math.min(weight,scale*(local ? 5.1 : 8.2)),0,100+i*13)).join('');
    return `<svg xmlns="${NS}" width="1600" height="1600" viewBox="0 0 800 800">
      <rect width="800" height="800" fill="${paper}"/>
      <g fill="none" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round">${art}${words}</g>
    </svg>`;
  }

  function stance(lift, reach) {
    return {
      lift, reach,
      radius:108-36*lift-12*reach,
      height:111+48*lift-15*reach,
      shift:57*reach-8*lift,
      pitch:(24-51*lift-14*reach)*Math.PI/180,
      floor:281,
    };
  }

  return {stance, path, readSVG, measure, simplify, smooth, typeset, inkPath, render, defaults};
})();
