const CACHE='arcadna-hub-v1';
const FILES=new Set(['/','/index.html','/manifest.webmanifest','/icon.svg']);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll([...FILES]))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('arcadna-hub-')&&key!==CACHE).map(key=>caches.delete(key))))));
self.addEventListener('fetch',event=>{const request=event.request;const url=new URL(request.url);if(request.method!=='GET'||url.origin!==self.location.origin||!FILES.has(url.pathname))return;event.respondWith(fetch(request).catch(async()=>{const cache=await caches.open(CACHE);return (await cache.match(url.pathname))||Response.error()}))});
