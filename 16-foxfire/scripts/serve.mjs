import http from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const base = fileURLToPath(new URL('../dist/',import.meta.url));
const port = Number(process.env.PORT || 3000);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.txt':'text/plain; charset=utf-8'};
http.createServer(async(req,res)=>{
  try {
    if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return;}
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const path=resolve(base,pathname==='/'?'index.html':'.'+pathname);
    const mime=types[extname(path)];
    if (!mime || !path.startsWith(base.endsWith(sep)?base:base+sep)) throw Error();
    const f=await stat(path);
    if(!f.isFile()) throw Error();
    res.writeHead(200,{'Content-Type':mime,'Content-Length':f.size,'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
    if (req.method === 'HEAD') res.end();
    else createReadStream(path).on('error',()=>res.destroy()).pipe(res);
  }catch {res.writeHead(404).end('Not found');}
}).listen(port,'0.0.0.0',()=>console.log('Foxfire ready on port '+port));
