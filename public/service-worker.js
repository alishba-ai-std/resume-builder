// Service Worker for offline support and network resilience

const CACHE_NAME = "resume-builder-v1";
const urlsToCache = ["/", "/offline.html"];

// Install event
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache).catch(() => {
        // If cache fails, just continue
        console.log("Cache installation skipped");
      });
    }),
  );
  self.skipWaiting();
});

// Fetch event - improved network handling
self.addEventListener("fetch", (event) => {
  // Skip non-GET requests
  if (event.request.method !== "GET") {
    return;
  }

  // Always pass through Firebase API requests - never cache them
  if (
    event.request.url.includes("firebase") ||
    event.request.url.includes("firestore") ||
    event.request.url.includes("googleapis")
  ) {
    // Let Firebase requests go through normally without service worker interference
    event.respondWith(fetch(event.request));
    return;
  }

  // For non-Firebase requests, use cache-first strategy
  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        return response;
      }

      return fetch(event.request)
        .then((response) => {
          // Cache successful responses
          if (response && response.status === 200) {
            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return response;
        })
        .catch(() => {
          // Return offline page if available
          return caches.match("/offline.html").then((response) => {
            return (
              response ||
              new Response("Offline - Please check your connection", {
                status: 503,
                statusText: "Service Unavailable",
                headers: new Headers({
                  "Content-Type": "text/plain",
                }),
              })
            );
          });
        });
    }),
  );
});

// Activate event
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        }),
      );
    }),
  );
  self.clients.claim();
});
