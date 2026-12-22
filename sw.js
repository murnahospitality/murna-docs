// Service worker minimal: hanya agar Chrome Android menawarkan "Install app". Tidak menyimpan cache.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request).catch(() => Response.error())); });
