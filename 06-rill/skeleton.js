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
