import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const projectRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const workerPath = resolve(projectRoot, "dist/server/index.js");
const source=await readFile(workerPath,'utf8');
const offline=await readFile(resolve(projectRoot,'index.html'),'utf8');
assert(offline.includes('id="machine"') && offline.includes('<script>'));
assert(!/<script[^>]+src=|(?:src|href)="\//.test(offline));
assert(!offline.includes('docs.google.com/spreadsheets'));
assert(!offline.includes('"/summary"'));
console.log('Portable demo has local assets and no ledger endpoint');
// A data URL forces ESM parsing even though the generated output has no package.json.
const moduleUrl = `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`;
const workerModule = await import(moduleUrl);
assert.equal(
  typeof workerModule.default?.fetch,
  "function",
  `${pathToFileURL(workerPath)} must export default.fetch`,
);

console.log("Artifact is valid ESM and exports default.fetch");

for(const [route,type] of Object.entries({
  '/':'text/html','/style.css':'text/css','/app.js':'text/javascript',
  '/counter.css':'text/css','/assets/bank.webp':'image/webp','/assets/bundles.webp':'image/webp',
  '/assets/note.webp':'image/webp',
  '/assets/orbit.webp':'image/webp',
  ...Object.fromEntries(Array.from({length:33},(_,i)=>i-16).filter(a=>a!==-10).map(a=>['/assets/turn'+a+'.webp','image/webp'])),
  '/assets/logo.svg':'image/svg+xml','/assets/inter.woff2':'font/woff2'
})) {
  const response=await workerModule.default.fetch(new Request('https://local.test'+route),{});
  assert.equal(response.status,200,route);
  assert.ok(response.headers.get('Content-Type').startsWith(type),route);
  assert.ok((await response.arrayBuffer()).byteLength>0,route);
}
for(const path of ['/','/?view=cat','/?view=counter']){
  const page=await workerModule.default.fetch(new Request('https://local.test'+path),{});
  assert.equal(page.status,200);
  const body=await page.text();
  assert(body.includes('id="machine"')&&body.includes('id="allNotes"')&&body.includes('id="recentNotes"'));
  assert(body.includes('id="year"')&&body.includes('id="asof"'));
  assert(body.includes('id="turn"')&&body.includes('id="turnView"'));
  const stage=body.slice(body.indexOf('class="counter-body"'),body.indexOf('id="bundles"'));
  for(const key of ['press','rewind','countSpeed','skipCount']){
    assert(stage.includes('id="'+key+'"'),key+' must be on the machine');
  }
  assert(!/class="transport"|id="count(?:Seek|Track|Time|End|Action)"/.test(body));
  assert(!stage.includes('type="range"'));
  assert(!body.includes('id="switchView"')&&!body.includes('id="cat"'));
  assert(!body.includes('docs.google.com/spreadsheets'));
}
console.log('All bundled URLs resolve with the expected content types');
const identity={'oai-authenticated-user-id':'signed-in','oai-authenticated-user-email':'owner@example.invalid'};
for (const headers of [{}, {...identity,'oai-authenticated-user-email':'viewer@example.invalid'}, identity]) {
  const response=await workerModule.default.fetch(new Request('https://local.test/',{headers}),{VAULT_OWNER:'owner@example.invalid',SHEET_URL:'https://docs.google.com/spreadsheets/d/example/edit'});
  const html=await response.text();
  assert.equal(html.includes('docs.google.com/spreadsheets'),headers===identity);
  assert.ok(html.includes('id="book"'));
}
console.log('Only the owner receives a direct spreadsheet link');
