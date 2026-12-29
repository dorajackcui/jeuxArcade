import {pennants,stacks} from './works.js';
const { sin, cos, PI } = Math;
const TAU = 2 * PI;
const fract = a => a - Math.floor(a);
const random = i => fract(43758.5453 * sin(i * 78.233 + 17.37));

export function cat(b, t, calico = false, walking = true) {
  const cream = 0xfff5da, white = 0xfffdf0, ginger = 0xd87532, ink = 0x422e2a;
  const clock = t + (calico ? .37 : 0);
  const gait = clock * (calico ? 1.83 : 1.67);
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

export function mist(b,t,wind){
  stacks.forEach(([x,z,h,r,dx],i)=>{
    b.at(x+dx,h,z,0,r*2.85,()=>smoke(b,t+.8*i,8+i,wind));
  });
  pennants(b,t,wind);
}

// Independent of the walker transform. The cat patrols the shore platform.
export function wharf(b,t,wind){
  const a=t*.187+.8;
  const u=Math.min(1,Math.max(-1,1.035*sin(a)));
  b.at(4.32+2.68*u,.308,11.49,cos(a)<0?PI:0,1,local=>cat(local,t,false,Math.abs(u)<1));
  b.at(2.52,2.847,8.62,0,1,()=>smoke(b,t,43,wind));
}
