// Simulates a previous service worker serving incompatible cached JavaScript.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname, join} from 'node:path';
import puppeteer from 'puppeteer-core';
import { lessons } from '../lessons.js';
let old = true;
const legacy = `
const cacheName='trilha-enem-2027-v11';
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.put('/app.js',new Response('throw new Error("legacy script is incompatible")',{headers:{'Content-Type':'text/javascript'}}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{if(event.request.url.endsWith('/app.js'))event.respondWith(caches.match('/app.js'));});`;
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.jpg':'image/jpeg'};
const server=http.createServer(async(req,res)=>{
  const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  try {
    const content=path==='/service-worker.js' && old ? legacy : await readFile(join(process.cwd(),path==='/'?'index.html':path));
    res.writeHead(200,{'Content-Type':mime[extname(path==='/'?'index.html':path)]||'application/octet-stream','Cache-Control':'no-store'});res.end(content);
  } catch {res.writeHead(404);res.end('missing');}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base=`http://127.0.0.1:${server.address().port}`;
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox']});
try {
  const page=await browser.newPage();
  await page.goto(base+'/',{waitUntil:'networkidle0'});
  await page.evaluate(()=>navigator.serviceWorker.ready);
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  old=false;
  await page.reload({waitUntil:'networkidle0'});
  await page.waitForSelector('.subject-list',{visible:true,timeout:30000});
  assert.equal(await page.$$eval('.available-list a',items=>items.length),Object.keys(lessons).length);
  assert.ok(await page.evaluate(async()=> (await navigator.serviceWorker.ready).active.scriptURL.endsWith('/service-worker.js')));
  console.log('Atualização de cache legado incompatível: OK.');
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
