// Version du cache — change ce numéro à chaque mise à jour importante du site
// pour forcer les téléphones à récupérer la nouvelle version.
const CACHE_NAME = "vitrine-lome-v3";

const URLS_TO_CACHE = [
  "/index.html",
  "/style.css",
  "/main.js",
  "/favicon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // On met chaque fichier en cache individuellement.
      // Si un seul fichier échoue, ça ne bloque plus tout le service worker.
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

self.addEventListener("fetch", (event) => {
  // On ignore tout ce qui n'est pas une simple requête GET (évite les erreurs sur les appels externes)
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      // Toujours essayer le réseau. Si ça échoue aussi, on laisse l'erreur naturelle du navigateur
      // s'afficher plutôt qu'une erreur silencieuse du service worker.
      return fetch(event.request).catch(() => {
        return new Response("Connexion indisponible. Vérifie ta connexion internet.", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      });
    })
  );
});
