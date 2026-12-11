const CACHE='horario-template-98';
const FILES=["./assets/previews/horario-diario.png","./assets/previews/horario.png","./assets/previews/calendario.png","./","./index.html","./demo.html","./calendar.html","./assets/css/styles.css","./assets/css/calendar-theme.css","./assets/css/schedule-theme.css","./assets/logo/terminal.svg","./src/timezone.js","./src/app.js","./src/calendar.js","./src/rest.js","./data/schedule.js","./data/calendar.js","./pwa/manifest.webmanifest","./LICENSE","./README.md"];
const VERSIONED=["./src/app.js?v=template-98","./assets/css/styles.css?v=template-37","./assets/css/calendar-theme.css?v=template-37","./assets/css/schedule-theme.css?v=template-37","./src/timezone.js?v=template-37","./src/app.js?v=template-37","./src/calendar.js?v=template-37","./src/rest.js?v=template-37","./data/schedule.js?v=template-37","./data/calendar.js?v=template-37","./pwa/manifest.webmanifest?v=template-37","./assets/css/styles.css?v=template-49","./assets/css/calendar-theme.css?v=template-58","./assets/css/schedule-theme.css?v=template-60"];
const scope=self.registration.scope;
const known=new Set(FILES.map(p=>new URL(p,scope).pathname));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll([...FILES,...VERSIONED].map(p=>new Request(new URL(p,scope).href,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('horario-template-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
async function networkFirst(r,u){
 const cache=await caches.open(CACHE);
 try{
  const response=await fetch(r,{cache:'no-cache'});
  if(response.ok&&(known.has(u.pathname)||r.mode==='navigate')){
   try{await cache.put(r,response.clone());}catch{}
  }
  return response;
 }catch{
  const hit=await cache.match(r,{ignoreSearch:r.mode==='navigate'});
  if(hit)return hit;
  if(r.mode==='navigate'){
   const path=u.pathname;
   const page=/\/demo(?:\.html)?\/?$/.test(path)?'./demo.html':/\/calendar(?:\.html)?\/?$/.test(path)?'./calendar.html':path.endsWith('/')||path.endsWith('/index.html')?'./index.html':null;
   if(page){const fallback=await cache.match(new URL(page,scope).href);if(fallback)return fallback;}
  }
  return new Response('Sin conexión',{status:503});
 }
}
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(scope)||u.pathname.endsWith('.zip'))return;
 e.respondWith(networkFirst(r,u));
});
