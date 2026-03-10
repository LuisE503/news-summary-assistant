const CACHE_NAME = 'newssum-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.svg'
];

// Install event: cache core assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Activate event: clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME)
            .map(key => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch event: Network-first for API, Cache-first for assets
self.addEventListener('fetch', event => {
  const requestUrl = new URL(event.request.url);

  // For API calls (FastAPI), always try network first
  if (requestUrl.pathname.startsWith('/summarize') || requestUrl.port === '8000') {
    event.respondWith(
      fetch(event.request).catch(() => new Response(
        JSON.stringify({ error: "You are offline. Cannot fetch new summaries." }), 
        { status: 503, headers: { 'Content-Type': 'application/json' } }
      ))
    );
    return;
  }

  // Stale-while-revalidate for everything else (UI assets)
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      const fetchPromise = fetch(event.request).then(networkResponse => {
        caches.open(CACHE_NAME).then(cache => {
          // Only cache successful GET requests
          if (event.request.method === 'GET' && networkResponse.ok) {
            cache.put(event.request, networkResponse.clone());
          }
        });
        return networkResponse;
      }).catch(() => {
        // Fallback for failed network (do nothing, return cache if exists)
      });
      return cachedResponse || fetchPromise;
    })
  );
});
