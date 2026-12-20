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
