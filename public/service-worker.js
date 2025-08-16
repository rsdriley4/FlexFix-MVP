self.addEventListener('install', e => {
  e.waitUntil(caches.open('flexfix-v1').then(cache => cache.addAll(['/','/prototype/index.html'])))
})
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(resp => resp || fetch(e.request)))
})
