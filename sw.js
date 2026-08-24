// Version du cache — change ce numéro à chaque mise à jour importante du site
// pour forcer les téléphones à récupérer la nouvelle version.
const CACHE_NAME = "vitrine-lome-v4";

const URLS_TO_CACHE = [
  "/",
  "/index.html",
  "/style.css",
  "/main.js",
  "/favicon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.all(
        URLS_TO_CACHE.map((url) =>
          cache.add(url).catch((err) => {
            console.warn("Impossible de mettre en cache :", url, err);
          })
        )
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Stratégie RÉSEAU D'ABORD : on essaie toujours d'aller chercher la version
// la plus récente en ligne. Si ça échoue (vraiment hors ligne), on sert
// la copie en cache en secours. Ça évite de rester bloqué sur une ancienne
// version du site après une mise à jour.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  if (!event.request.url.startsWith(self.location.origin)) return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        const responseClone = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseClone).catch(() => {});
        });
        return networkResponse;
      })
      .catch(() => {
        return caches.match(event.request).then((cachedResponse) => {
          return (
            cachedResponse ||
            new Response("Connexion indisponible. Vérifie ta connexion internet.", {
              status: 503,
              headers: { "Content-Type": "text/plain; charset=utf-8" },
            })
          );
        });
      })
  );
});
