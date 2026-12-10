// Permite abrir Clez Visitas sin internet en iPhone/iPad y navegadores (los informes ya se guardan en el equipo).
const CACHE = "clez-visitas-" + new URL(self.location).searchParams.get("v");

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./", "./index.html", "./manifest.webmanifest", "./apple-touch-icon.png"])));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((claves) => Promise.all(claves.filter((k) => k.startsWith("clez-visitas-") && k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return; // Calendly y demás van directo
  // Página: primero internet (para recibir versiones nuevas), si no hay, la copia guardada.
  if (e.request.mode === "navigate") {
    e.respondWith(
      fetch(e.request)
        .then((r) => {
          const copia = r.clone();
          caches.open(CACHE).then((c) => c.put("./index.html", copia));
          return r;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }
  // Archivos (JS, CSS, fuentes, logo): la copia guardada y, si no está, se descarga y se guarda.
  e.respondWith(
    caches.match(e.request).then(
      (guardado) =>
        guardado ||
        fetch(e.request).then((r) => {
          if (r.ok) {
            const copia = r.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copia));
          }
          return r;
        })
    )
  );
});
