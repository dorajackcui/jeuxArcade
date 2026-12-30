// Optional one-file player for browsers where opening a local HTML file
// directly is inconvenient. Only serves index.html on the local loopback.
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
const player=readFileSync(new URL('../index.html',import.meta.url))
const port=Number(process.argv[2]||4207)
const s=createServer((req,res)=>{
 if(!['GET','HEAD'].includes(req.method)||!['/','/index.html'].includes(req.url)){
  res.writeHead(404);res.end();return
 }
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Length':player.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'})
 res.end(req.method==='GET'?player:undefined)
})
s.listen(port,'127.0.0.1',()=>{
 const base='http://127.0.0.1:'+s.address().port+'/'
 console.log('试玩  '+base+'\n设计台  '+base+'#studio\nCtrl+C 结束')
})

