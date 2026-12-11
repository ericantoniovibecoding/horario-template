const CACHE='horario-template-89';
const FILES=["./","./index.html","./demo.html","./calendar.html","./assets/css/docs.css","./assets/css/tutorial-reader.css","./assets/css/styles.css","./assets/css/calendar-theme.css","./assets/css/schedule-theme.css","./assets/logo/terminal.svg","./src/docs.js","./src/docs-page.js","./src/timezone.js","./src/app.js","./src/calendar.js","./src/rest.js","./data/schedule.js","./data/calendar.js","./pwa/manifest.webmanifest","./LICENSE","./README.md","./docs/INSTALACION.md","./docs/HORARIO.md","./docs/CALENDARIO.md","./docs/PERSONALIZACION.md","./docs/CONTROLES.md","./docs/VERCEL.md","./docs/SOLO_HORARIO.md","./docs/IA.md","./docs/MANUAL.md","./docs/CHATGPT_GITHUB.md","./docs/CHATGPT_ARCHIVOS.md","./docs/ACCESO_RAPIDO.md","./docs/capturas/chrome-01-estrella.svg","./docs/capturas/chrome-02-guardar.svg","./docs/capturas/chrome-03-barra.svg","./descargas/horario-personal.zip","./docs/capturas/01-inicio.png","./docs/capturas/02-dia.png","./docs/capturas/03-semana.png","./docs/capturas/04-vacaciones.png","./docs/capturas/05-eventos.png","./docs/capturas/06-zona.png","./docs/capturas/07-aviso-reposo.png","./docs/capturas/08-reposo.png","./docs/capturas/09-simulacion.png","./docs/capturas/ui-github-privado.svg","./docs/capturas/ui-github-archivos.svg","./docs/capturas/ui-github-conectar.svg","./docs/capturas/ui-github-revisar.svg","./docs/capturas/ui-vercel-privacidad.svg","./docs/capturas/ui-chat-zip.svg","./docs/capturas/ui-chat-archivos.svg","./docs/capturas/ui-chat-descarga.svg","./docs/capturas/ui-chat-abrir.svg","./docs/capturas/ui-chat-fotos.svg","./docs/GUIA_CHATGPT.md","./assets/logo/documentacion.svg"];
const VERSIONED=FILES.filter(p=>/\.(?:css|js|webmanifest|md)$/.test(p)).map(p=>p+(/\.md$/.test(p)?'?v=template-89':'?v=template-37')).concat(['./docs/capturas/ui-chat-fotos.svg?v=template-89','./assets/css/docs.css?v=template-89','./assets/css/tutorial-reader.css?v=template-89','./src/docs-page.js?v=template-89','./assets/logo/documentacion.svg?v=template-48','./assets/css/styles.css?v=template-49','./assets/css/calendar-theme.css?v=template-58','./assets/css/schedule-theme.css?v=template-60']);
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
 if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(scope))return;
 e.respondWith(networkFirst(r,u));
});
