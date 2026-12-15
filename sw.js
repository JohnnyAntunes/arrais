// Service worker: funciona offline. Troque VERSAO ao publicar mudanças.
const VERSAO = "arrais-v34";
const ARQUIVOS = ["./", "index.html", "css/style.css", "js/app.js", "js/curso.js", "js/widgets.js", "js/figuras.js", "js/voz.js", "js/aprender.js", "js/checagem.js", "js/situacoes.js", "js/confusoes.js", "data/questoes-gratis.json", "js/plano.js", "config.json",
  "manifest.webmanifest", "img/icone.svg", "img/icone-192.png", "img/icone-512.png"];
// Na instalação já baixa o site inteiro: depois da primeira visita, tudo funciona sem internet.
self.addEventListener("install", (e) => { e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS.map((u) => new Request(u, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSAO).map((k) => caches.delete(k))))); self.clients.claim(); });

// Rede primeiro, para o conteúdo vir atualizado. Mas, se a rede não responder em 3 s
// (sinal fraco) ou falhar (sem internet), usa a cópia guardada no aparelho.
const ESPERA_MS = 3000;
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  const doCache = () => caches.match(e.request, { ignoreSearch: true }).then((r) => r || (e.request.mode === "navigate" ? caches.match("index.html") : undefined));
  const daRede = fetch(e.request).then((r) => {
    if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(VERSAO).then((cc) => cc.put(e.request, c))); }
    return r;
  });
  e.respondWith(new Promise((ok) => {
    let feito = false;
    const usa = (r) => { if (!feito && r) { feito = true; ok(r); } };
    const timer = setTimeout(() => doCache().then(usa), ESPERA_MS);
    daRede.then((r) => { clearTimeout(timer); usa(r); })
      .catch(() => { clearTimeout(timer); doCache().then((r) => (r ? usa(r) : usa(Response.error()))); });
  }));
});

// O site pergunta se a cópia offline está completa.
self.addEventListener("message", async (e) => {
  if (e.data !== "status") return;
  const c = await caches.open(VERSAO), tem = await Promise.all(ARQUIVOS.map((u) => c.match(u)));
  e.source.postMessage({ tipo: "status", versao: VERSAO, prontos: tem.filter(Boolean).length, total: ARQUIVOS.length });
});
