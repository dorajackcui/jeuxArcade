import http from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import {bundle} from './build.mjs';
import {serve} from '../worker.js';
const args = process.argv.slice(2);
const param = name => args.includes(name) ? args[args.indexOf(name)+1] : undefined;
const port = Number(param('--port') || process.env.PORT || 3000);
const host = param('--host') || '127.0.0.1';
let content;
http.createServer(async (req,res) => {
  const request = new Request(new URL(req.url,'http://localhost'),{method:req.method,headers:{'oai-authenticated-user-id':'preview','oai-authenticated-user-email':'preview@example.invalid'}});
  const env = {VAULT_OWNER:'preview@example.invalid',START_LEDGER:existsSync('.dev.vars') ? readFileSync('.dev.vars','utf8') : undefined};
  if (req.url==='/' || !content)content=bundle();
  const r = serve(request,env,content);
  res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()));
}).listen(port,host,()=>console.log('Listening on '+host+':'+port));
