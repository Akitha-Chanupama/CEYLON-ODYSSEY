const CACHE_NAME = "ceylon-odyssey-offline-v3";

const PRECACHE_URLS = [
  "/",
  "/journey",
  "/explore",
  "/ravana-trail",
  "/map",
  "/essentials",
  "/saved",
  "/welcome",
  "/day/2026-12-21",
  "/day/2026-12-22",
  "/day/2026-12-23",
  "/day/2026-12-24",
  "/day/2026-12-25",
  "/day/2026-12-26",
  "/day/2026-12-27",
  "/manifest.webmanifest",
  "/logo.png",
  "/favicon.ico",
  "/favicon-32x32.png",
  "/favicon-96x96.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/apple-touch-icon.png",
  "/images/places/hero-sri-lanka.jpg",
  "/images/places/airport-cmb.jpg",
  "/images/places/sigiriya-hero.jpg",
  "/images/places/dambulla-hero.jpg",
  "/images/places/matale-kovil-hero.jpg",
  "/images/places/temple-of-tooth-hero.jpg",
  "/images/places/kandy-lake-hero.jpg",
  "/images/places/ramboda-hanuman-hero.jpg",
  "/images/places/ramboda-falls-hero.jpg",
  "/images/places/nuwara-eliya-hero.jpg",
  "/images/places/seetha-amman-hero.jpg",
  "/images/places/hakgala-hero.jpg",
  "/images/places/ella-gap-hero.jpg",
  "/images/places/ravana-cave-hero.jpg",
  "/images/places/ravana-falls-hero.jpg",
  "/images/places/nine-arch-hero.jpg",
  "/images/places/rumassala-hill-hero.jpg",
  "/images/places/unawatuna-coast-hero.jpg",
  "/images/places/galle-fort-hero.jpg",
  "/images/places/sigiriya-paws.jpg",
  "/images/places/dambulla-murals.jpg",
  "/images/places/temple-of-tooth-gallery.jpg",
  "/images/places/seetha-amman-gallery.jpg",
  "/images/places/nine-arch-vista.jpg",
  "/images/places/galle-fort-streets.jpg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          cache.add(new Request(url, { cache: "reload" }))
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("ceylon-odyssey-") && key !== CACHE_NAME)
            .map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Document navigations: network-first, fallback cleanly to cached page or "/"
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => {
          const cachedPage = await caches.match(request, { ignoreSearch: true });
          if (cachedPage) return cachedPage;
          const homeFallback = await caches.match("/");
          return (
            homeFallback ||
            new Response("Offline — please reopen a previously visited page.", {
              status: 503,
              headers: { "Content-Type": "text/plain" },
            })
          );
        })
    );
    return;
  }

  // Static Next chunks, local fonts, images, icons: cache-first with background refresh
  const isStaticAsset =
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/images/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname.endsWith(".svg") ||
    url.pathname.endsWith(".woff2");

  if (isStaticAsset) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const networkFetch = fetch(request)
          .then((response) => {
            if (response && response.ok) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached);

        return cached || networkFetch;
      })
    );
    return;
  }

  // Default GET (e.g. RSC flight payloads): network-first with cache fallback
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request))
  );
});
