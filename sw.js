// Service worker: funciona offline. Troque VERSAO ao publicar mudanças.
const VERSAO = "arrais-v7";
const ARQUIVOS = ["./", "index.html", "css/style.css", "js/app.js", "js/curso.js", "js/widgets.js", "js/voz.js", "data/questoes.json", "config.json",
  "manifest.webmanifest", "img/icone.svg", "img/icone-192.png", "img/icone-512.png",
  "img/carta-pedra-perigosa.svg", "img/carta-boia-cega.svg"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS))); self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSAO).map((k) => caches.delete(k))))); self.clients.claim(); });
// rede primeiro (conteúdo sempre atualizado quando online), cache como reserva offline
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(VERSAO).then((cc) => cc.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("index.html"))));
});
