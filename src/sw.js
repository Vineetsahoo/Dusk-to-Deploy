// The build fills in these three. FILES is everything both pages need offline.
const VERSION = '__VERSION__'
const FILES = __FILES__
const SCRIPTS = __SCRIPTS__

self.addEventListener('install', (e) => e.waitUntil((async () => {
  const cache = await caches.open(VERSION)
  await cache.addAll(FILES.map((f) => new Request(f, { cache: 'no-cache' })))
  // Mid-deploy the server can still hand out the old page. Don't keep a page that belongs to another build.
  for (const [page, script] of Object.entries(SCRIPTS)) if (!(await (await cache.match(page, { ignoreVary: true })).text()).includes(script)) { await caches.delete(VERSION); throw new Error('mixed build') }
  await self.skipWaiting()
})()))

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k)
  await self.clients.claim()
})()))

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== location.origin) return
  if (e.request.mode === 'navigate') {
    if (!(url.pathname in SCRIPTS)) return
    e.respondWith(page(e.request, url.pathname))
  } else e.respondWith(caches.match(e.request, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(e.request)))
})

// Newest page when online; the saved one when offline or the network is very slow.
async function page(request, path) {
  const saved = await caches.match(path, { ignoreVary: true })
  const net = fetch(request).then((r) => (r.ok || !saved ? r : saved))
  if (!saved) return net
  return Promise.race([net.catch(() => saved), new Promise((done) => setTimeout(done, 4000, saved))])
}
