// Service Worker خفيف: يسرّع فتح التطبيق ويتيح تثبيته،
// دون تخزين بيانات الحساب أو التوقعات أو نتائج المباريات.
const CACHE = 'roshn-predictions-v74';
const LOGO_CACHE = 'roshn-logos-v1';
const APP_SHELL = [
  '/',
  '/index.html',
  '/styles.css',
  '/app.js',
  '/config.js',
  '/manifest.webmanifest',
  '/icon-192.png?v=74',
  '/icon-512.png?v=74',
  '/apple-touch-icon.png?v=74',
  '/favicon-32.png?v=74',
  '/avatar-man.webp?v=74',
  '/avatar-woman.webp?v=74',
  '/avatar-boy.webp?v=74',
  '/avatar-girl.webp?v=74',
  '/avatar-kid.webp?v=74',
  '/nav-matches.webp?v=74',
  '/nav-standings.webp?v=74',
  '/nav-stars.webp?v=74',
  '/nav-account.webp?v=74'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE && key !== LOGO_CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // شعارات الأندية: الكاش أولًا لتظهر فورًا دون إعادة تحميل
  if (url.hostname === 'img.sofascore.com') {
    event.respondWith(
      caches.open(LOGO_CACHE).then(async cache => {
        const hit = await cache.match(request);
        if (hit) return hit;
        const res = await fetch(request);
        if (res.ok || res.type === 'opaque') cache.put(request, res.clone());
        return res;
      })
    );
    return;
  }
  // لا نتدخل في API المزامنة ولا Supabase ولا أي مصدر خارجي:
  // النتائج والتوقعات والحسابات دائمًا من الشبكة مباشرة.
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;

  // ملفات التطبيق: الشبكة أولًا حتى تصل التحديثات فورًا،
  // والنسخة المخزنة احتياط عند ضعف الاتصال.
  event.respondWith(
    fetch(request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request, { ignoreSearch: true });
        if (cached) return cached;
        if (request.mode === 'navigate') return caches.match('/index.html');
        throw new Error('offline');
      })
  );
});

// إشعارات التذكير قبل المباريات
self.addEventListener('push', event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { /* نص عادي */ }
  const title = data.title || '⏰ باقي ساعة على المباراة!';
  event.waitUntil(self.registration.showNotification(title, {
    body: data.body || 'لا تنسَ تسجّل توقعك قبل يقفل الوقت!',
    icon: '/icon-192.png?v=74',
    badge: '/favicon-32.png?v=74',
    dir: 'rtl',
    lang: 'ar',
    data: { url: data.url || '/?page=matches' },
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || '/?page=matches';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const client of list) {
        if ('focus' in client) { client.navigate(url); return client.focus(); }
      }
      return clients.openWindow(url);
    })
  );
});
