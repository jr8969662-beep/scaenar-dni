/* Service worker: deja la app funcionando sin internet.
   - La página, el manifiesto y los íconos se guardan al instalar.
   - El lector OCR (Tesseract: script, worker, motor wasm e idioma) se guarda
     la primera vez que se usa con internet, y después se sirve desde el teléfono. */
const VERSION = 'v4';
const SHELL_CACHE = 'shell-' + VERSION;
const CDN_CACHE = 'cdn-' + VERSION;

const SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png'
];
const TESSERACT_MAIN = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.0.4/dist/tesseract.min.js';

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const shell = await caches.open(SHELL_CACHE);
    await shell.addAll(SHELL);
    try {
      const cdn = await caches.open(CDN_CACHE);
      await cdn.add(new Request(TESSERACT_MAIN, { mode: 'cors' }));
    } catch (e) { /* sin internet al instalar: se guarda al primer uso */ }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(k => k !== SHELL_CACHE && k !== CDN_CACHE)
      .map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

function esCDN(url) {
  return url.hostname === 'cdn.jsdelivr.net' ||
         url.hostname === 'unpkg.com' ||
         url.hostname.endsWith('projectnaptha.com');
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;           // los envíos al formulario pasan directo
  const url = new URL(req.url);

  // Librerías y datos del OCR: primero lo guardado, si no hay, internet (y se guarda)
  if (esCDN(url)) {
    event.respondWith((async () => {
      const cache = await caches.open(CDN_CACHE);
      const hit = await cache.match(req, { ignoreVary: true });
      if (hit) return hit;
      const res = await fetch(req);
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    })());
    return;
  }

  // Archivos propios: internet primero (para tener siempre lo último), si falla, lo guardado
  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(SHELL_CACHE);
      try {
        const res = await fetch(req);
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      } catch (e) {
        const hit = await cache.match(req, { ignoreSearch: true });
        if (hit) return hit;
        if (req.mode === 'navigate') return cache.match('./index.html');
        throw e;
      }
    })());
  }
});
