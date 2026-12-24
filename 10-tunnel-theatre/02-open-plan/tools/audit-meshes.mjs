// node 02-open-plan/tools/audit-meshes.mjs [book.glb]
// Inspect each distinct paper solid in local millimetres, including the
// instanced folding strips. An appliqué is its own solid, not a sheet island.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const bytes = readFileSync(process.argv[2] || new URL('../open-plan.glb', import.meta.url));
assert.equal(bytes.toString('ascii', 0, 4), 'glTF');
assert.equal(bytes.readUInt32LE(4), 2);
assert.equal(bytes.readUInt32LE(8), bytes.length);
const end = 20 + bytes.readUInt32LE(12);
const gltf = JSON.parse(bytes.toString('utf8', 20, end));
assert.equal(bytes.toString('ascii', end + 4, end + 8), 'BIN\0');

// The project's GLTFExporter writes packed, uncompressed accessors.
function accessor(id, type) {
  const a = gltf.accessors[id], view = gltf.bufferViews[a.bufferView];
  const ArrayType = {5121: Uint8Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array}[a.componentType];
  const components = type === 'VEC3' ? 3 : 1;
  assert(a.type === type && !a.sparse && !a.normalized && view.buffer === 0);
  assert(!view.byteStride || view.byteStride === ArrayType.BYTES_PER_ELEMENT * components);
  const offset = bytes.byteOffset + end + 8 + (view.byteOffset || 0) + (a.byteOffset || 0);
  return new ArrayType(bytes.buffer, offset, a.count * components);
}

function inspect(mesh) {
  const points = [], raw = [], ids = new Map(), parent = [], edges = new Map();
  let triangles = 0, degenerate = 0, slivers = 0, badNormals = 0;
  // Weld UV and material seams to a 1 μm grid before counting edge use.
  function vertex(position, index) {
    const xyz = [0, 1, 2].map(i => Math.round(position[3*index+i] * 1000));
    assert(xyz.every(Number.isSafeInteger), 'Invalid mesh vertex');
    const key = xyz.join(',');
    if (!ids.has(key)) {
      ids.set(key, points.length);
      parent.push(points.length);
      points.push(xyz);
      raw.push(Array.from(position.subarray(3*index, 3*index+3)));
    }
    return ids.get(key);
  }
  function root(i) {
    while (i !== parent[i]) i = parent[i] = parent[parent[i]];
    return i;
  }
  function edge(a, b) {
    parent[root(a)] = root(b);
    const key = a < b ? a + ':' + b : b + ':' + a;
    if (!edges.has(key)) edges.set(key, {a, b, count: 0, winding: 0});
    const e = edges.get(key);
    e.count++;
    e.winding += a < b ? 1 : -1;
  }
  function collinear(a,b,c) {
    const [x,y,z] = b.map((n,j) => n - a[j]);
    const [u,v,w] = c.map((n,j) => n - a[j]);
    return x*v === y*u && y*w === z*v && z*u === x*w;
  }

  for (const part of mesh.primitives) {
    assert.equal(part.mode ?? 4, 4, 'Expected triangles');
    const positions = accessor(part.attributes.POSITION, 'VEC3');
    const normals = accessor(part.attributes.NORMAL, 'VEC3');
    const indices = part.indices == null ? null : accessor(part.indices, 'SCALAR');
    const count = indices?.length ?? positions.length/3;
    assert.equal(count % 3, 0);
    for (let i = 0; i < count; i += 3) {
      triangles++;
      const [a,b,c] = [i,i+1,i+2].map(j => {
        const k = indices ? indices[j] : j;
        const length = Math.hypot(normals[3*k], normals[3*k+1], normals[3*k+2]);
        if (!(Math.abs(length - 1) < .001)) badNormals++;
        return vertex(positions, k);
      });
      if (collinear(raw[a],raw[b],raw[c])) degenerate++;
      else if (collinear(points[a],points[b],points[c])) slivers++;
      // A flat triangle may still complete a pair of topological edges.
      edge(a,b); edge(b,c); edge(c,a);
    }
  }
  // Every interior edge occurs twice, with opposite directions.
  const bad = [...edges.values()].filter(e => e.count !== 2 || e.winding);
  const islands = new Map();
  for (const [i,xyz] of points.entries()) {
    const id = root(i);
    if (!islands.has(id)) islands.set(id, {min: [...xyz], max: [...xyz]});
    const bounds = islands.get(id);
    xyz.forEach((n,j) => {
      bounds.min[j] = Math.min(bounds.min[j], n);
      bounds.max[j] = Math.max(bounds.max[j], n);
    });
  }
  const mm = xyz => xyz.map(n => n/1000);
  if (islands.size > 1) console.warn('Island bounds (mm)', [...islands.values()].map(b => [mm(b.min), mm(b.max)]));
  if (bad.length) console.warn('Edge sample (mm)', bad.slice(0,3).map(e => [mm(points[e.a]), mm(points[e.b])]));
  return { triangles, islands: islands.size, badEdges: bad.length, degenerate, slivers, badNormals };
}

let total = 0;
assert(gltf.meshes?.length, 'No mesh data');
for (const [id,mesh] of gltf.meshes.entries()) {
  const nodes = gltf.nodes.filter(n => n.mesh === id);
  const name = nodes[0]?.name || 'Mesh ' + id;
  const result = inspect(mesh);
  total += nodes.length * result.triangles;
  const failed = !nodes.length || result.islands !== 1 || result.badEdges || result.degenerate || result.badNormals;
  console.log(failed ? 'FAIL' : 'OK', name, '×' + nodes.length, JSON.stringify(result));
  if (failed) process.exitCode = 1;
}
console.log(gltf.meshes.length, 'distinct meshes,', total, 'instanced triangles');
