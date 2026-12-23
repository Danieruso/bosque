const V='bosque-v2';
const ARQ=['./','index.html','estilo.css','historias.js','sons.js','app.js','manifest.webmanifest','icone.png','sons/amb-campo.mp3','sons/amb-casa.mp3','sons/amb-floresta.mp3','sons/amb-noite.mp3','sons/amb-vento.mp3','sons/atchim.mp3','sons/cachorro.mp3','sons/galo.mp3','sons/gato.mp3','sons/martelo.mp3','sons/passaro.mp3','sons/passos.mp3','sons/porco.mp3','sons/porta.mp3','sons/rangido.mp3','sons/ronco.mp3','sons/sopro.mp3'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(ARQ)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x))))));
// Com internet pega a versão nova; sem internet usa a guardada.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(r=>r||Response.error())))});
