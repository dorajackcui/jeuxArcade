// Run next to an installation of @gltf-transform/core and functions, meshoptimizer.
import { NodeIO, Logger, Verbosity } from '@gltf-transform/core';
import { dedup, prune, weld, simplify } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import { readFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
const [src,dst]=process.argv.slice(2);
import { KHRMaterialsUnlit } from '@gltf-transform/extensions';
const io=new NodeIO().registerExtensions([KHRMaterialsUnlit]);
await MeshoptSimplifier.ready;
function counts(doc){
  const primitives=doc.getRoot().listMeshes().flatMap(m=>m.listPrimitives());
  return [primitives.reduce((a,p)=>a+p.getAttribute('POSITION').getCount(),0),primitives.reduce((a,p)=>a+(p.getIndices()||p.getAttribute('POSITION')).getCount()/3,0)];
}
console.log("file,vertices,triangles,bytes,weldedVertices,weldedTriangles,weldedBytes,reducedVertices,reducedTriangles,reducedBytes");
for (const line of (await readFile(src+'/SHA256SUMS','utf8')).trim().split('\n')){
 const file=line.split(/\s+/)[1];
 const input=await readFile(join(src,file));
 const doc=await io.readBinary(input);
 doc.setLogger(new Logger(Verbosity.ERROR));
 const stats=[file,...counts(doc),input.length];
 await doc.transform(weld(),dedup(),prune());
 const packed=await io.writeBinary(doc);
 stats.push(...counts(doc),packed.length);
 await doc.transform(simplify({simplifier:MeshoptSimplifier,ratio:.55,error:.02}));
 const reduced=await io.writeBinary(doc);
 stats.push(...counts(doc),reduced.length);
 console.log(stats.join(','));
 if(dst) {
   await mkdir(join(dst,file.split('/')[0]),{recursive:true});
   await io.write(join(dst,file),doc);
 }
}
