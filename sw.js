// Easy Presenter service worker: keeps every app file on this laptop so the app
// opens offline, and updates only when YOU press the "Update ready" button.
// The next two lines are rewritten by make-sw.ps1 (run it after every change).
const VERSION = '54';
const FILES = [
  './',
  'css/app.css',
  'css/fonts.css',
  'css/stage.css',
  'fonts/Angkor-khmer-18.woff2',
  'fonts/Angkor-latin-19.woff2',
  'fonts/Battambang-khmer-00.woff2',
  'fonts/Battambang-khmer-02.woff2',
  'fonts/Battambang-latin-01.woff2',
  'fonts/Battambang-latin-03.woff2',
  'fonts/Bayon-khmer-20.woff2',
  'fonts/Bayon-latin-21.woff2',
  'fonts/Bokor-khmer-22.woff2',
  'fonts/Bokor-latin-23.woff2',
  'fonts/Chenla-khmer-24.woff2',
  'fonts/Content-khmer-25.woff2',
  'fonts/Content-khmer-26.woff2',
  'fonts/Dangrek-khmer-27.woff2',
  'fonts/Dangrek-latin-28.woff2',
  'fonts/Fasthand-khmer-29.woff2',
  'fonts/Fasthand-latin-30.woff2',
  'fonts/Freehand-khmer-31.woff2',
  'fonts/Freehand-latin-32.woff2',
  'fonts/Hanuman-khmer-33.woff2',
  'fonts/Hanuman-latin-34.woff2',
  'fonts/Inter-latin-05.woff2',
  'fonts/Inter-latin-ext-04.woff2',
  'fonts/KantumruyPro-khmer-06.woff2',
  'fonts/KantumruyPro-latin-08.woff2',
  'fonts/KantumruyPro-latin-ext-07.woff2',
  'fonts/KdamThmorPro-khmer-35.woff2',
  'fonts/KdamThmorPro-latin-37.woff2',
  'fonts/KdamThmorPro-latin-ext-36.woff2',
  'fonts/Khmer-khmer-38.woff2',
  'fonts/KonkhmerSleokchher-khmer-39.woff2',
  'fonts/KonkhmerSleokchher-latin-41.woff2',
  'fonts/KonkhmerSleokchher-latin-ext-40.woff2',
  'fonts/Koulen-khmer-42.woff2',
  'fonts/Koulen-latin-43.woff2',
  'fonts/Metal-khmer-44.woff2',
  'fonts/Metal-latin-45.woff2',
  'fonts/Montserrat-latin-10.woff2',
  'fonts/Montserrat-latin-ext-09.woff2',
  'fonts/Moul-khmer-11.woff2',
  'fonts/Moul-latin-12.woff2',
  'fonts/Moulpali-khmer-46.woff2',
  'fonts/Moulpali-latin-47.woff2',
  'fonts/Nokora-khmer-48.woff2',
  'fonts/Nokora-latin-49.woff2',
  'fonts/NotoSansKhmer-khmer-13.woff2',
  'fonts/NotoSansKhmer-latin-15.woff2',
  'fonts/NotoSansKhmer-latin-ext-14.woff2',
  'fonts/NotoSerifKhmer-khmer-50.woff2',
  'fonts/NotoSerifKhmer-latin-52.woff2',
  'fonts/NotoSerifKhmer-latin-ext-51.woff2',
  'fonts/OdorMeanChey-khmer-53.woff2',
  'fonts/OdorMeanChey-latin-54.woff2',
  'fonts/PlayfairDisplay-latin-17.woff2',
  'fonts/PlayfairDisplay-latin-ext-16.woff2',
  'fonts/Preahvihear-khmer-55.woff2',
  'fonts/Preahvihear-latin-56.woff2',
  'fonts/Siemreap-khmer-57.woff2',
  'fonts/Suwannaphum-khmer-58.woff2',
  'fonts/Suwannaphum-khmer-60.woff2',
  'fonts/Suwannaphum-latin-59.woff2',
  'fonts/Suwannaphum-latin-61.woff2',
  'fonts/Taprom-khmer-62.woff2',
  'fonts/Taprom-latin-63.woff2',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'index.html',
  'js/app.js',
  'js/bible.js',
  'js/claude.js',
  'js/editor.js',
  'js/fontpicker.js',
  'js/grouplib.js',
  'js/i18n.js',
  'js/library.js',
  'js/logo.js',
  'js/lyrics.js',
  'js/music.js',
  'js/pdfimport.js',
  'js/pptx.js',
  'js/props.js',
  'js/pwa.js',
  'js/render.js',
  'js/richtext.js',
  'js/shortcuts.js',
  'js/store.js',
  'js/tooltips.js',
  'js/transitions.js',
  'manifest.webmanifest',
  'output.html',
  'vendor/pdfjs/LICENSE',
  'vendor/pdfjs/pdf.min.js',
  'vendor/pdfjs/pdf.worker.min.js'
];

const CACHE = 'easy-presenter-' + VERSION;

self.addEventListener('install', (e) => {
  // Do NOT skipWaiting here: the new version waits until the user presses the button.
  // cache:'reload' skips the browser's own HTTP cache, so we never store stale copies.
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FILES.map((f) => c.add(new Request(f, { cache: 'reload' }))))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('easy-presenter-') && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});

// Cache first (files are versioned by CACHE), ignoring the ?v=NN part of the address.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.location.origin)) return;
  e.respondWith((async () => {
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try { return await fetch(req); }
    catch (err) {
      if (req.mode === 'navigate') { const home = await caches.match('index.html'); if (home) return home; }
      throw err;
    }
  })());
});
