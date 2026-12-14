'use strict';
const CACHE='iron-siege-v3.0.2';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('iron-siege-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;event.respondWith((async()=>{let cache=await caches.open(CACHE);if(event.request.mode==='navigate'){try{let response=await fetch(event.request,{cache:'no-store'});if(response.ok)await cache.put('./index.html',response.clone());return response;}catch(e){return await cache.match('./index.html')||Response.error();}}let saved=await cache.match(event.request);if(saved)return saved;return fetch(event.request);})());});
