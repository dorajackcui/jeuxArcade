// Bundle once so the finished book can also be read directly from disk.
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build } from '../node_modules/esbuild/lib/main.js';
const deps = fileURLToPath(new URL('../node_modules/', import.meta.url));
const license = await readFile(deps + 'three/LICENSE', 'utf8');
await build({
  absWorkingDir: fileURLToPath(new URL('.', import.meta.url)),
  entryPoints: ['src/view.js'], outfile: 'open-plan.js', bundle: true,
  nodePaths: [deps], format: 'iife', minify: true, legalComments: 'eof',
  banner: { js: '/*! Three.js\n' + license + '*/' }
});
