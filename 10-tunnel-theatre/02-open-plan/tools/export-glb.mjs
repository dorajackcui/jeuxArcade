// Run from the series directory with Node, Playwright and Chrome installed.
// node 02-open-plan/tools/export-glb.mjs [output.glb]
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const threeDir = fileURLToPath(new URL('../../', import.meta.url));
const { build } = require(require.resolve('esbuild', { paths: [threeDir] }));
const output = process.argv[2] ? resolve(process.argv[2]) : fileURLToPath(new URL('../open-plan.glb', import.meta.url));

// Keep both the exporter and the verification loader out of the published page.
const { outputFiles } = await build({
  stdin: {
    contents: `
      export { Box3, Group, Vector3, AnimationClip, AnimationMixer, VectorKeyframeTrack, QuaternionKeyframeTrack } from 'three';
      export { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
      export { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';`,
    resolveDir: threeDir
  },
  format: 'iife', globalName: 'GlbTools', bundle: true, write: false, minify: true
});

const browser = await chromium.launch({ headless: true, channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome' });
try {
  const page = await browser.newPage();
  page.on('pageerror', error => console.error(error));
  page.on('console', message => {
    if (['warning', 'error'].includes(message.type())) console.warn(message.text());
  });
  await page.addInitScript(()=>{window.printEdition=true;});
  await page.goto(new URL('../index.html', import.meta.url).href);
  await page.waitForFunction(() => window.tunnelBook?.book);
  await page.addScriptTag({ content: outputFiles[0].text });
  const [download, report] = await Promise.all([
    page.waitForEvent('download', { timeout: 120000 }),
    page.evaluate(async () => {
      const { Box3, Group, Vector3, GLTFExporter, GLTFLoader,
        AnimationClip, AnimationMixer, VectorKeyframeTrack, QuaternionKeyframeTrack } = GlbTools;
      await document.fonts.ready;
      const {book,setPose,operate} = window.tunnelBook;
      function snapshot(open) {
        setPose(open, 0);
        operate(0, 0);
        const model = new Group();
        model.name = 'OPEN PLAN';
        model.scale.setScalar(0.001); // millimetres to glTF metres
        model.add(book.clone());
        return model;
      }
      // Derive both reference poses from the current binding and cover relief.
      const closed = measure(snapshot(0));
      const model = snapshot(1);
      const before = measure(model);
      if (closed.mm[2] >= before.mm[2]) throw new Error('Book does not fold');

      // Sample the physical hinges and moving parts. Only save
      // channels that actually change. The reference pose stays fully open.
      const originals = [], exported = [];
      book.traverse(node => originals.push(node));
      model.children[0].traverse(node => exported.push(node));
      function clip(name,duration,pose) {
        const times = [];
        const channels = originals.flatMap((node,i) => ['position','quaternion','scale'].map(prop =>
          ({node,prop,target:exported[i].uuid+'.'+prop,values:[]})));
        for(let f=0; f<=duration*24; f++) {
          times.push(f/24);
          pose(f/(duration*24));
          for(const ch of channels) ch.values.push(...ch.node[ch.prop].toArray());
        }
        const tracks=[];
        for(const {prop,target,values} of channels){
          const rotation=prop==='quaternion', n=rotation ? 4 : 3;
          if(values.some((v,i)=>Math.abs(v-values[i%n])>1e-6)){
            const Track=rotation ? QuaternionKeyframeTrack : VectorKeyframeTrack;
            tracks.push(new Track(target,times,values));
          }
        }
        if (!tracks.length) throw new Error('No moving parts in ' + name);
        return new AnimationClip(name,duration,tracks);
      }
      const smooth=t=>t*t*(3-2*t);
      const animations=[
        clip('Concertina',5,t=>setPose(smooth(Math.min(1,Math.abs(t-.5)*2.6)),0)),
        clip('Office clock',2,t=>operate(
          Math.sin(Math.PI*Math.min(1,t*2))**2,
          Math.PI*2*smooth(Math.min(1,t*1.65))
        ))
      ];

      function measure(root) {
        root.updateMatrixWorld(true);
        const bounds = new Box3();
        let triangles = 0, printed = 0;
        root.traverseVisible(mesh => {
          if (!mesh.isMesh) return;
          const { geometry, material } = mesh;
          geometry.computeBoundingBox();
          bounds.union(geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld));
          // glTF splits a sheet's front, edges and back into separate primitives.
          const countFaces = (m, count) => {
            triangles += count / 3;
            if (m.map?.image?.width) printed += count / 3;
          };
          if (Array.isArray(material)) {
            for (const g of geometry.groups) countFaces(material[g.materialIndex], g.count);
          } else countFaces(material, (geometry.index || geometry.attributes.position).count);
        });
        const mm = bounds.getSize(new Vector3()).multiplyScalar(1000).toArray();
        if (!Number.isInteger(triangles) || !triangles || mm.some(n => !Number.isFinite(n) || n <= 0))
          throw new Error('Empty or invalid geometry');
        return { mm, triangles, printed };
      }

      const bytes = await new GLTFExporter().parseAsync(model, { binary: true, animations });
      const loaded = await new GLTFLoader().parseAsync(bytes, '');
      const after = measure(loaded.scene);
      function samePose(a,b) {
        return a.triangles === b.triangles && a.printed === b.printed
          && a.mm.every((n, i) => Math.abs(n - b.mm[i]) < .01);
      }
      if (!samePose(before, after) || loaded.parser.json.images?.some(image => image.uri))
        throw new Error('GLB verification failed ' + JSON.stringify({ before, after }));
      if (loaded.parser.json.animations?.length !== animations.length
          || loaded.parser.json.buffers.some(buffer => buffer.uri))
        throw new Error('Expected embedded animations');
      for (const source of animations) {
        const saved = loaded.animations.find(a => a.name === source.name);
        if (!saved || saved.duration !== source.duration || saved.tracks.length !== source.tracks.length)
          throw new Error('Missing animation channels in ' + source.name);
        for (const [i, track] of saved.tracks.entries()) {
          for (const key of ['times', 'values']) {
            const expected = source.tracks[i][key];
            if (track[key].length !== expected.length || track[key].some((v,j) => v !== expected[j]))
              throw new Error('Keyframe mismatch in ' + source.name + ' ' + track.name);
          }
        }
      }
      const concertina = loaded.animations.find(a => a.name === 'Concertina');
      const mixer=new AnimationMixer(loaded.scene);
      mixer.clipAction(concertina).play();
      mixer.setTime(concertina.duration / 2);
      const folded=measure(loaded.scene);
      if (!samePose(closed, folded))
        throw new Error('Folded pose mismatch ' + JSON.stringify({ closed, folded }));

      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([bytes], { type: 'model/gltf-binary' }));
      link.download = 'open-plan.glb';
      link.click();
      return { mm: after.mm, folded: folded.mm, tracks:loaded.animations.map(a=>a.tracks.length),
        triangles: after.triangles, images: loaded.parser.json.images?.length || 0, bytes: bytes.byteLength };
    })
  ]);
  await download.saveAs(output);
  console.log(output, report);
} finally {
  await browser.close();
}
