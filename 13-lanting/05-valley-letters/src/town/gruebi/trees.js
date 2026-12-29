import { random, tint, tau } from '../../core/geometry.js';

const { sin, cos, sqrt } = Math;
const goldenAngle = 2.39996323;
const foliage = 3;
const add = ([x, y, z], dx, dy, dz) => [x + dx, y + dy, z + dz];
const polar = (p, a, radius, h) => add(p, radius * cos(a), h, radius * sin(a));
const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const cross = ([x,y,z], [u,v,w]) => [y*w-z*v, z*u-x*w, x*v-y*u];
function unit(p) {
  const n = Math.hypot(...p);
  return p.map(v => v / n);
}

// Sweep a tapered, ridged cross-section through each bend. Carry the
// previous ring's orientation forward so the strips of bark do not twist.
function limb(b, rng, points, radii, sides, bark) {
  let axis = [1, 0, 0], previous;
  const ridges = Array.from({ length: sides }, () => .8 + rng() * .38);
  points.forEach((center, j) => {
    const from = points[Math.max(j - 1, 0)], to = points[Math.min(j + 1, points.length - 1)];
    const tangent = unit(to.map((v, i) => v - from[i]));
    if (Math.abs(tangent[0]) > .94 && !j) axis = [0, 0, 1];
    const other = unit(cross(tangent, axis));
    axis = cross(other, tangent);
    const ring = ridges.map((shade, k) => {
      const theta = (k + .15 * rng()) * tau / sides;
      const r = radii[j] * (.82 + .18 * shade + .14 * rng());
      return center.map((v, i) => v + (axis[i] * cos(theta) + other[i] * sin(theta)) * r);
    });
    if (previous) for (let k = 0; k < sides; k++) {
      const m = (k + 1) % sides;
      const c = tint(bark, ridges[k] * (.86 + rng() * .25));
      b.quad(previous[k], previous[m], ring[m], ring[k], c);
      if (radii[j] > .13 && sides >= 6) {
        const a = lerp(previous[k], previous[m], .4);
        const tip = lerp(a, ring[k], .35 + .58 * rng());
        b.tri(previous[k], lerp(a, from, -.14), tip, tint(c, .7));
      }
    }
    previous = ring;
  });
}

const blackPine = {
  bark: 0x714d39, root: 0x493329, segments: 5, sprays: 7, blades: 54,
  colors: [0x142f2e, 0x204338, 0x31523c, 0x45683f, 0x6a8747, 0x9aa655],
  depth: .77, height: .33, spread: .87,
  // [trunk joint, azimuth, horizontal reach from the tree axis, height]
  arms: [[3, .2, 1.31, 2.42], [4, 3.05, 1.38, 2.83], [4, 4.9, 1.29, 3.08],
    [5, 1.62, 1.17, 3.43], [6, -.25, 1.35, 3.8], [7, 3.25, 1.10, 4.08],
    [8, .93, .78, 4.55]],
};
const laceMaple = {
  bark: 0x885d40, root: 0x5a4236, segments: 4, sprays: 6, blades: 54,
  colors: [0x233f2f, 0x386034, 0x557938, 0x77993e, 0x98b448, 0xc7d36a],
  depth: .8, height: .43, spread: .81,
  arms: [[3, .3, 1.26, 2.3], [3, 3.68, 1.5, 2.74], [4, 1.94, 1.3, 3.04],
    [4, 5.36, 1.36, 3.39], [5, .95, 1.41, 3.74], [6, 2.96, 1.3, 4.09],
    [6, 4.47, 1.12, 4.41], [7, -.05, .95, 4.6]],
};
const blossom = {
  bark: 0x714a42, root: 0x573935, segments: 5, sprays: 9, blades: 44,
  colors: [0x744557, 0xa85f72, 0xcd8390, 0xf8b4b7, 0xffd8ca, 0xffedda],
  depth: .94, height: .63, spread: .94,
  arms: [[3, .65, 1.35, 2.98], [4, 3.6, 1.36, 3.26], [4, 2.13, 1.26, 3.67],
    [4, 5.23, 1.32, 3.48], [5, -.05, 1.19, 3.97], [6, 3.09, .98, 4.28],
    [7, 1.25, .84, 4.61]],
};
const shrub = {
  segments: 5, sprays: 6, blades: 28,
  colors: [0x23392a, 0x325435, 0x41693a, 0x668134, 0x91a442, 0xb5bc51],
  depth: .93, height: .76,
};

// Each spray has a shaded solid core, a broken ring of overlapping leaf
// lobes and individual leaves projecting beyond the silhouette.
function spray(b, rng, species, center, radius, angle, exposure, art = {}) {
  const { depth, height, colors, segments, blades } = species;
  const extent = radius * (art.crownScale ?? 1);
  const u = cos(angle) * extent, v = sin(angle) * extent;
  const at = (x, y, z) => add(center, x*u - z*v*depth, y*height*radius, x*v + z*u*depth);
  const phase = rng() * tau;
  const color = level => tint(colors[level], exposure * (.91 + .17 * rng()));
  for (let i = 0; i < species.sprays; i++) {
    const a = phase + goldenAngle * i;
    const offset = sqrt(i / species.sprays) * .83;
    const x = cos(a) * offset, z = sin(a) * offset;
    const width = (i ? .43 : .54) * (.8 + .39 * rng());
    const y = .54 - offset * .87 + (rng() - .5) * .57;
    const top = at(x, y + width*.82, z), bottom = at(x, y - width * 1.4, z);
    const rim = [];
    for (let j = 0; j < segments; j++) {
      const t = a + tau * (j + .4*rng()) / segments;
      const r = width * (.72 + rng() * .58);
      rim.push(at(x + r*cos(t), y + (rng() - .5)*.42, z + r*sin(t)));
    }
    const level = y > .25 ? 3 : 2;
    for (let j = 0; j < segments; j++) {
      const p = rim[j], q = rim[(j + 1) % segments];
      b.tri(top, q, p, color(level + (rng() < .18 ? 1 : 0)), foliage);
      b.tri(bottom, p, q, color(rng() < .38 ? 0 : 1), foliage);
    }
  }
  const keep = Math.round(blades * (art.leafDetail ?? 1));
  for (let i = 0; i < blades; i++) {
    const t = i * goldenAngle + phase;
    const r = i%3 ? .21 + sqrt(rng()) * .83 : .58 * sqrt(rng());
    const x = r*cos(t), z = r*sin(t);
    const y = 1.05 - 1.07*r*r + (rng() - .48) * .84;
    const len = .11 + .16*rng();
    const s = sin(t) * len, c = cos(t) * len;
    const p = at(x - c, y, z - s);
    const q = at(x + c, y + rng() * .37 - .28, z + s);
    const mid = at(x + s * .56, y + .1, z - c * .56);
    const shade = y > .62 ? 4 : y > .18 ? 3 : 2;
    // Draw both pigments even for a hidden leaf. All subsequent branches
    // and the surviving leaves must retain their original random sequence.
    const upper = color(shade), lower = color(rng() < .13 ? 5 : shade - 1);
    if (i >= keep) continue;
    b.tri(p, q, mid, upper, foliage);
    b.tri(q, p, at(x - s*.43, y - .07, z + c*.43), lower, foliage);
  }
}

function tree(b, seed, species, art) {
  const rng = random(Math.imul(seed, 2654435761));
  const jitter = amount => (2*rng() - 1) * amount;
  const { bark, root, spread } = species;
  const pine = species === blackPine;
  const twist = rng() * tau;
  const bend = pine ? .49 : .19;
  const trunk = [0, .25, .75, 1.22, 1.87, 2.49, 3.06, 3.58, 4.05, 4.52, 5].map((y,i) => {
    const lean = Math.min(1, y) * Math.min(1,(5 - y)*.78);
    return polar([jitter(.1)*lean, y, jitter(.12)*lean], twist + i*.14,
      lean * bend * sin(1.4*y - .94), 0);
  });
  trunk[0][1] = -.05;
  if (species === blossom) trunk[10][1] = 4.8;
  limb(b, rng, trunk, [.3,.233,.204,.19,.165,.147,.123,.096,.076,.045,.021], 7, bark);
  for (let j = 0; j < 6; j++) {
    const a = tau*j/6 + twist + jitter(.3);
    limb(b, rng, [trunk[1], polar(trunk[0], a,.29,.13),
      polar(trunk[0],a+jitter(.3),.46+rng()*.22,.04)], [.105,.084,.015], 4, root);
  }

  function canopy(base, a, w, exposure) {
    spray(b, rng, species, base, w, a, exposure, art);
    for (const side of [-1, 1]) {
      const dir = a + side * (1.75 + jitter(.42));
      const end = polar(base, dir, w*(.68 + rng()*.28), -.05 + jitter(.23));
      const join = polar(base, dir, w*.4, -.21);
      limb(b, rng, [base, join, end], [.045,.032,.009], 3, root);
      spray(b, rng, species, end, w*(.57 + rng()*.2), dir, exposure*(.86 + rng()*.17), art);
    }
  }

  species.arms.forEach(([joint, angle, reach, h], i) => {
    const start = trunk[joint];
    const a = angle + twist + jitter(.23);
    const end = polar([0,h + jitter(.14),0], a, reach + jitter(.12), 0);
    const knee = polar(lerp(start, end, .42), a + 1.57, jitter(.27), pine ? -.31 : jitter(.14));
    const fork = polar(lerp(knee, end, .63), a, .08, -.16);
    const scale = 1 - i*.064;
    limb(b, rng, [start, knee, fork, end], [.117,.085,.046,.018].map(r=>r*scale), 5, bark);
    canopy(end, a, spread * (.91 + .14*rng()), .84 + .19*i/species.arms.length);
  });
  canopy(trunk[10], twist, spread * .96, 1.05);
}

export function pine(b, seed = 1, art) { tree(b, seed, blackPine, art); }
export function maple(b, seed = 1, art) { tree(b, seed, laceMaple, art); }
export function sakura(b, seed = 1, art) { tree(b, seed, blossom, art); }
export function bush(b, seed = 1, art) {
  const rng = random(Math.imul(seed, 2654435761));
  for (let j = -1; j <= 1; j++) {
    spray(b, rng, shrub, [j*.3, j ? .12 : .18, rng()*.24-.12],
      j ? .31 : .43, rng()*tau, j ? .86 : 1, art);
  }
  for (let j = 0; j < 42; j++) {
    const angle = j*goldenAngle;
    const foot = [.45*cos(angle), 0, .31*sin(angle)];
    b.tri(foot, polar(foot, angle + 1.57, .048, 0),
      polar(foot, angle, rng()*.17, .1 + .26*rng()), shrub.colors[1+j%4], foliage);
  }
}

// Broad, full lime trees along lower village roads. The same overlapping
// folded painterly sprays as the old Gruebi maple, with a lower fork,
// denser crown and distinct dark understorey.
export function linden(b,seed=14,art={}){
  const rng=random(seed*65537);
  const species={...laceMaple,height:.817,spread:1.08,depth:.966,
    sprays:7,segments:5,blades:39,colors:[0x172f26,0x234730,0x386033,0x668437,0x8eac3b,0xb5c65d]};
  const trunk=[[0,-.53,0],[.085,.23,.044],[.069,1.06,.037],[-.114,1.82,.079],[-.03,2.44,-.046],[.1,3.64,-.072]];
  limb(b,rng,trunk,[.259,.246,.173,.158,.118,.084],7,0x674836);
  for(let i=0;i<6;i++){
    const a=i*tau/6+.227*rng(),p=polar(trunk[1],a,.47,-.334);
    b.cylinder(trunk[1],p,.193,.064,5,0x523728);
  }
  for(let i=0;i<15;i++){
    const a=i*goldenAngle+.34*rng();
    const r=.42+1.031*Math.sin(.31+.171*i);
    const origin=trunk[i<3?2:i<9?3:4];
    const end=polar([-.06,1.87+i*.173+.198*rng(),-.028],a,r*(.842+rng()*.226),0);
    const radius=.836+rng()*.42;
    const p=polar(lerp(origin,end,.66),a+.53,.18,-.25);
    limb(b,rng,[origin,p,end],[.118-i*.003,.074,.027],5,0x745039);
    spray(b,rng,species,end,radius,a,.968+i*.009,art);
    const side=polar(end,a+1.059,radius*.579,.286);
    spray(b,rng,species,side,radius*.586,a-.64,.916+i*.013,art);
  }
  spray(b,rng,species,[0,4.06,0],1.2,0,1.074,art);
}
