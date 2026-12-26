const files = /* ASSETS */ {};
// Decode the large rotation sheet without a per-character iterator or
// intermediate array of boxed numbers in the Worker.
function assetBytes(encoded) {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(encoded);
  const binary=atob(encoded), bytes=new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
  return bytes;
}
function owner(request,env) {
  const email=request.headers.get('oai-authenticated-user-email');
  return !!(request.headers.get('oai-authenticated-user-id') && env.VAULT_OWNER &&
    email && email.toLowerCase()===env.VAULT_OWNER.toLowerCase());
}
export function serve(request, env, content = files) {
  const { pathname } = new URL(request.url);
  const headers = {
    'Cache-Control':'private, no-store',
    'Referrer-Policy':'no-referrer',
    'Content-Security-Policy':"default-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; style-src 'self' 'unsafe-inline'",
    'X-Content-Type-Options':'nosniff'
  };
  if (!['GET','HEAD'].includes(request.method)) return new Response(null, {status:405, headers});
  if (pathname === '/summary') {
    // On a public site an authenticated visitor may be someone other than the owner.
    // Both headers are supplied by the Sites gateway, never by our browser code.
    if(!request.headers.get('oai-authenticated-user-id')) return new Response(null,{status:401,headers});
    if(!owner(request,env))return new Response(null,{status:403,headers});
    if(!env.START_LEDGER) return new Response(null,{status:503,headers});
    return new Response(env.START_LEDGER,{headers:{...headers,'Content-Type':'application/json'}});
  }
  if (!Object.hasOwn(content,pathname)) return new Response('找不到页面',{status:404,headers});
  const [type,encoded] = content[pathname];
  let body = request.method==='HEAD' ? null : assetBytes(encoded);
  if(body && pathname==='/' && owner(request,env) && env.SHEET_URL){
    const sheet=URL.canParse(env.SHEET_URL) ? new URL(env.SHEET_URL) : null;
    if(sheet?.origin==='https://docs.google.com' && sheet.pathname.startsWith('/spreadsheets/d/')){
      const href=sheet.href.replaceAll('&','&amp;');
      body=new TextDecoder().decode(body).replace('id="open" hidden',()=>'id="open" href="'+href+'"');
    }
  }
  return new Response(body, {headers:{ ...headers, 'Content-Type':type }});
}
export default { fetch(request,env) { return serve(request,env); } };
