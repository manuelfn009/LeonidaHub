import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { routeUpstream } from './routes.mjs';
const root = fileURLToPath(new URL('../dist/leonida-hub/browser/',import.meta.url));
const cache=new Map();
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.woff2':'font/woff2'};
const key=process.env.VICE_API_KEY?.trim();
const server=http.createServer(async(req,res)=>{
 const send=(status,body,headers={})=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',...headers});res.end(JSON.stringify(body));};
 if(req.method!=='GET')return send(405,{error:{message:'Solo se admite GET'}});
 try{
 const url=new URL(req.url,'http://localhost');
 if(url.pathname.startsWith('/api/')){
  const target=routeUpstream(url);
  if(!target)return send(404,{error:{message:'Endpoint no admitido'}});
  if(target.auth&&(!key||key==='TU_CLAVE_NUEVA_AQUI'))return send(401,{error:{message:'Añade VICE_API_KEY a .env y reinicia el servidor.'}});
  const cached=cache.get(target.url);
  if(cached&&cached.until>Date.now()){res.writeHead(200,{'Content-Type':'application/json; charset=utf-8'});return res.end(cached.body);}
  const response=await fetch(target.url,{headers:{Accept:'application/json',...(target.auth?{Authorization:'Bearer '+key}:{})},redirect:'error',signal:AbortSignal.timeout(25000)});
  const body=await response.text();
  let json;try{json=JSON.parse(body)}catch{return send(502,{error:{message:'La API devolvió un formato inesperado.'}})}
  if(response.ok){if(cache.size>=100)cache.delete(cache.keys().next().value);cache.set(target.url,{body,until:Date.now()+300000});}
  return send(response.status,json,response.headers.has('retry-after')?{'Retry-After':response.headers.get('retry-after')}:{});
 }
 const requested=resolve(root,'.'+decodeURIComponent(url.pathname));
 if(requested!==resolve(root)&&!requested.startsWith(resolve(root)+sep))return send(403,{error:{message:'Ruta no válida'}});
 let path=requested;try{if(!(await stat(path)).isFile())path=resolve(root,'index.html')}catch{path=resolve(root,'index.html')}
 const body=await readFile(path);res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'});res.end(body);
 }catch(e){send(502,{error:{message:'No se pudo conectar con el proveedor o servir la aplicación. Comprueba Internet y la configuración.'}});}
});
server.listen(3100,'127.0.0.1',()=>console.log('API local: http://127.0.0.1:3100'));
