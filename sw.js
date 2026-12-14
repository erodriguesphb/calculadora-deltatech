/* Deltatechphb · Calculadora — service worker
   Objetivo: o app do celular SEMPRE abrir a versão mais nova do site.
   - Com internet: busca a página direto do site, sem usar cópia guardada.
   - Sem internet: abre a última página que funcionou (guardada aqui).
   Só mexe na abertura da página (index.html); o resto passa direto. */
const CACHE = "deltatech-pagina";
const PAGINA = "./";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || req.mode !== "navigate") return;
  if (new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req.url, { cache: "no-store", credentials: "same-origin" })
      .then(resp => {
        if (resp.ok) { const copia = resp.clone(); caches.open(CACHE).then(c => c.put(PAGINA, copia)); }
        return resp;
      })
      .catch(() => caches.match(PAGINA).then(r => r || Response.error()))
  );
});
