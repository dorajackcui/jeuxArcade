// Local coordinates: +X is forward, +Y is up. All motion is evaluated from
// the clock so seeking, looping and rendering stills use the same poses.
const { sin, cos, PI } = Math;
const TAU = 2 * PI;
const fract = a => a - Math.floor(a);
const random = i => fract(43758.5453 * sin(i * 78.233 + 17.37));

export function cat(b, t, calico = false, walking = true, stride) {
  const cream = 0xfff5da, white = 0xfffdf0, ginger = 0xd87532, ink = 0x422e2a;
  const clock = t + (calico ? .37 : 0);
  const gait = stride ?? clock * (calico ? 1.83 : 1.67);
  const back = .235 + (walking ? .012 * sin(gait * TAU * 2) : .005 * sin(clock * 3));
  const coat = calico ? ginger : cream;
  const flank = calico ? ink : cream;
  b.box(-.108, back, 0, .445, .178, .198, coat);
  b.box(-.239, back - .012, 0, .132, .18, .209, flank);
  b.box(.087, back + .002, 0, .14, .202, .188, cream);
  b.box(-.056, back - .077, 0, .29, .054, .155, white);
  if (calico) {
    b.box(-.18, back + .055, 0, .094, .08, .171, ink);
    b.box(-.038, back + .062, .057, .086, .079, .098, ink);
    b.box(.054, back + .044, -.055, .097, .102, .096, ginger);
  }

  // A hind paw lands just before the forepaw on the same side. During the
  // supporting part of each stride the planted paw moves backwards linearly.
  for (const side of [-1, 1]) for (const rear of [true, false]) {
    const phase = fract(gait + (rear ? 0 : .19) + (side > 0 ? .5 : 0));
    const swing = Math.max(0, (phase - .62) / .38);
    const dx = walking ? .087 * (swing ? -cos(PI * swing) : 1 - 2 * phase / .62) : .012 * side;
    const dy = walking ? .059 * sin(PI * swing) : 0;
    const hip = rear ? -.245 : .098;
    const z = side * .066;
    const knee = [hip + dx * .45 + (rear ? .032 : -.02), .107 + dy * .6, z];
    const paw = [hip + dx, .029 + dy, z];
    b.beam([hip, back - .025, z], knee, rear ? .089 : .071, rear ? flank : cream, .065);
    b.beam(knee, paw, .053, calico && side < 0 ? ginger : cream);
    b.box(paw[0] + .012, dy + .024, z, .071, .048, .057, white);
  }

  let joint = [-.303, back + .043, 0];
  const swish = sin(clock * (walking ? 3.2 : 2.2));
  for (let i = 0; i < 5; i++) {
    const angle = (walking ? .23 : .36) + i * .283 + .14 * sin(clock * 3 - .57 * i);
    const next = [joint[0] - .072 * cos(angle), joint[1] + .072 * sin(angle),
      joint[2] + .009 * (i + 1) * swish];
    b.beam(joint, next, .059 - .003 * i, calico ? (i === 2 ? ginger : ink) : cream);
    joint = next;
  }

  // Rotate face details with the skull as the cat lifts its chin.
  const pitch = walking ? .036 * sin(gait * TAU) : .14 + .17 * sin(clock * 1.85);
  const head = (x, y, z) => [.22 + x * cos(pitch) - y * sin(pitch),
    back + .088 + y * cos(pitch) + x * sin(pitch), z];
  const block = (x,y,z,w,h,d,c) => b.box(...head(x,y,z),w,h,d,c,0,0,pitch);
  block(0, 0, 0, .212, .185, .238, cream);
  block(.093, -.043, 0, .049, .068, .127, white);
  block(.119, -.025, 0, .016, .016, .03, 0xb96a60);
  const blink = fract(clock * .276 + .39) < .034;
  for (const s of [-1, 1]) {
    const color = calico ? (s > 0 ? ink : ginger) : cream;
    if (calico) block(.02, .055, .073*s, .182, .088, .096, color);
    const tip = head(.016, .183, .106*s);
    const a = head(.077, .083, .026*s), c = head(.077, .083, .117*s);
    const base = head(-.07, .083, .093*s);
    b.tri(a, c, tip, color);
    b.tri(c, base, tip, color);
    b.tri(base, a, tip, color);
    b.tri(head(.081,.097,.052*s), head(.081,.097,.103*s), head(.043,.154,.099*s), 0xe79a86);
    block(.112, .003, .073*s, .014, blink ? .009 : .037, .027, 0x241e19);
    if (!blink) block(.12, .012, .076*s, .006, .01, .01, white);
    block(.105, -.035, .088*s, .008, .012, .036, 0xe6a089);
  }
}

// Cross sections taper towards a flexible caudal peduncle. A travelling
// wave displaces the tail more than the head and pulls the fins with it.
export function koi(b, t, variant = 0) {
  const phase = t * 7.1 + variant * 2.4;
  const orange = variant % 3 === 1 ? 0xf2b550 : 0xfb7649;
  const white = 0xffeac8, dark = 0x413738;
  const colors = [[white, orange, white, orange], [orange, white, orange, orange],
    [dark, orange, dark, white]][variant % 3];
  const point = (x, y, z) => [x, y - .007 + .004 * sin(t * 3 + x * 7),
    z + (.006 + .056 * ((.21 - x) / .42) ** 2) * sin(phase + 9 * x)];
  let prev;
  const rings = [[.21, .017], [.146, .062], [.055, .07], [-.05, .052], [-.14, .014]];
  for (let i = 0; i < rings.length; i++) {
    const [x, r] = rings[i];
    const ring = Array.from({length: 6}, (_, j) => point(x, r * cos(j * PI / 3) * .62, r * sin(j * PI / 3)));
    if (i === 0 || i === rings.length - 1) {
      const color = i === 0 ? colors[0] : colors[3];
      b.quad(ring[0],ring[1],ring[2],ring[3],color);
      b.quad(ring[0],ring[3],ring[4],ring[5],color);
    }
    if (prev) for (let j = 0; j < 6; j++) {
      const k = (j + 1) % 6;
      const patch = j === 5 && i === 2 ? colors[2] : colors[i-1];
      b.quad(prev[j], prev[k], ring[k], ring[j], patch);
    }
    prev = ring;
  }
  for (const s of [-1, 1]) {
    b.tri(point(-.115,.002,0), point(-.21,.01,s*.043), point(-.187,.017,0), white);
    b.tri(point(.106,.006,.044*s), point(.005,.013,.09*s), point(.036,.008,.043*s), orange);
    b.quad(point(.172,.02,.029*s), point(.157,.024,.033*s),
      point(.158,.017,.046*s), point(.172,.014,.038*s), 0x271b16);
  }
  b.tri(point(.088,.029,0), point(-.05,.055,0), point(-.083,.01,0), orange);
  // Break the wake into two slender arcs, leaving the fish visible.
  for (const s of [-1,1]) {
    const r = .107 + .029 * sin(t * 3 + variant);
    const wake = (j, width) => {
      const a = .26 + j * .27;
      return [.045 + (r + width) * 1.45 * cos(a), .009, (r + width) * s * sin(a)];
    };
    for (let j = 0; j < 8; j++) {
      b.quad(wake(j,0),wake(j+1,0),wake(j+1,.009),wake(j,.009),0x88ad97);
    }
  }
}

// Two fans share an uneven equator. The smoke shader supplies the fixed
// halftone grid while the volumes grow, drift and read as one plume.
export function smoke(b, t, seed = 0, wind = 1) {
  const life = 4.15, count = 15;
  for (let i = 0; i < count; i++) {
    const id = 71 * seed + i;
    const age = fract(t / life + (i + .95 * random(id)) / count + random(seed));
    const wobble = sin(t * 2.1 + id * 5);
    const x = -wind * age * (1.88 + 2.13 * age) + age * (.25 * wobble + .32 * sin(id));
    const y = age * (4.8 - age) + .1 * age * cos(id * 21 + t);
    const z = age * (.3 * sin(id * 2.3 + 1.6 * t) + .26 * cos(id * 3));
    const r = (.073 + .207 * age) * (.86 + .28 * random(id + 22)) * Math.min(1, (1 - age) * 10, age * 32);
    const top = [x + r * .15, y + r * 1.04, z];
    const bottom = [x, y - r, z - r * .2];
    let last;
    for (let j = 0; j <= 7; j++) {
      const angle = j * TAU / 7 + id + .3 * t;
      const length = r * (1 + .16 * sin(angle * 3 + id));
      const edge = [x + length * cos(angle), y + .21 * r * sin(2 * angle), z + length * sin(angle)];
      if (last) {
        b.tri(last, edge, top, 0xe5e1c8, 4);
        b.tri(edge, last, bottom, 0xe5e1c8, 4);
      }
      last = edge;
    }
  }
}

function spark(b, x, y, z, radius, height, color, fx) {
  const a = [x-radius,y,z], c = [x+radius,y,z], d = [x,y,z+radius], e = [x,y,z-radius];
  for (const s of [-1,1]) {
    const tip = [x, y + height*s, z];
    b.tri(a,d,tip,color,fx);
    b.tri(d,c,tip,color,fx);
    b.tri(c,e,tip,color,fx);
    b.tri(e,a,tip,color,fx);
  }
}

export function fire(b, t) {
  for (let i = 0; i < 4; i++) {
    const a = i * PI / 2;
    const x = .244 * cos(a), z = .244 * sin(a);
    b.cylinder([x, .045, z], [-x * .54, .147, -z * .54], .048, .039, 6, i%2 ? 0x703c26 : 0x522d20);
    b.box(x*.66,.107,z*.66,.077,.042,.062,0xe85321,0,a,0,1);
  }
  for (let i = 0; i < 8; i++) {
    const a = i * 2.4;
    const r = i < 3 ? .042 : .113;
    const x = r * cos(a), z = r * sin(a);
    const flame = t * (7 + random(i) * 6) + a;
    const h = (.41 + .085 * sin(flame) + .06 * cos(flame * 1.47)) * (i < 3 ? 1 : .59);
    const tip = [x - .05 + .068 * sin(flame * .75), .144 + h, z + .046 * cos(flame)];
    const hot = i % 3 === 0;
    const middle = [x + .028 * sin(flame), .157 + .33*h, z];
    b.cylinder([x,.125,z],middle,.071,.046,5,hot ? 0xffe688 : 0xff8b29, hot ? 2 : 1);
    for (let k = 0; k < 5; k++) {
      const edge = j => [middle[0] + .046 * cos(TAU * j/5),middle[1],z + .046 * sin(TAU * j/5)];
      b.tri(edge(k),edge(k+1),tip,hot ? 0xffbe54 : 0xff6517,1);
    }
  }
  for (let i = 0; i < 12; i++) {
    const u = fract(t * (.79 + .46 * random(i)) + i * .618);
    const s = .014 * sin(PI * u);
    spark(b, -.15*u*u + .096 * sin(8*u + i * 32), .18 + .72*u, .12 * cos(6*u+i), s, s*1.65, 0xffc25d, 1);
  }
}

export function fireflies(b, t, seed = 1) {
  for (let i = 0; i < 11; i++) {
    const id = seed * 41 + i;
    const a = id * 2.4 + .24 * sin(.77*t + id);
    const r = .33 + 1.46 * random(id) + .16 * sin(1.5*t + id);
    const y = .32 + random(id + 13) * 1.43 + .185 * sin(t * 1.35 + id * 1.7);
    const pulse = .5 + .5 * sin(t * (2.8 + random(id)) + id * 67);
    const size = .008 + .022 * pulse * pulse;
    spark(b, r * cos(a), y, r * sin(a), size, size, pulse > .75 ? 0xeef593 : 0xa4bf66, 1);
  }
}
