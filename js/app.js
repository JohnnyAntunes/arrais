import { CURSO, TEMAS, GLOSSARIO } from "./curso.js";
import { montarWidgets } from "./widgets.js";
import * as Voz from "./voz.js";

/* ============================ estado ============================ */
const CHAVE = "arrais.v1", CHAVE_SESSAO = "arrais.sessao";
const S = Object.assign({ stats: {}, fav: [], estudado: {}, hist: [], tema: "", ocultarRevisar: false, embaralhar: true, vozAuto: false, vozEspera: 6, vozVel: 1, vozNome: "" }, ler(CHAVE));
function ler(k) { try { return JSON.parse(localStorage.getItem(k) || "null") || {}; } catch { return {}; } }
function salvar() { localStorage.setItem(CHAVE, JSON.stringify(S)); }
let Q = [], QID = {}, CFG = {}, sessao = ler(CHAVE_SESSAO).itens ? ler(CHAVE_SESSAO) : null, ultimoResultado = null;
const salvarSessao = () => sessao ? localStorage.setItem(CHAVE_SESSAO, JSON.stringify(sessao)) : localStorage.removeItem(CHAVE_SESSAO);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $("#main");
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const norm = (t) => String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const embaralha = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
const DIA = 864e5;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), 2200); }

/* ============================ tema claro/escuro ============================ */
$("#btnTema").addEventListener("click", () => {
  const escuro = document.documentElement.dataset.tema ? document.documentElement.dataset.tema === "escuro" : matchMedia("(prefers-color-scheme: dark)").matches;
  S.tema = escuro ? "claro" : "escuro"; document.documentElement.dataset.tema = S.tema; salvar();
});

/* ============================ estatísticas ============================ */
function registra(qid, acertou) {
  const s = S.stats[qid] || (S.stats[qid] = { n: 0, c: 0, box: 0, due: 0 });
  s.n++; if (acertou) s.c++;
  s.box = acertou ? Math.min(s.box + 1, CFG.revisao_intervalos_dias.length - 1) : 0;
  s.due = Date.now() + CFG.revisao_intervalos_dias[s.box] * DIA - 60e3;
  s.ult = acertou ? 1 : 0;
}
function resumoTema(tema) {
  const qs = Q.filter((q) => q.tema === tema); let vistas = 0, n = 0, c = 0;
  for (const q of qs) { const s = S.stats[q.id]; if (s) { vistas++; n += s.n; c += s.c; } }
  return { total: qs.length, vistas, n, c, acerto: pct(c, n) };
}
const pendentesRevisao = () => Q.filter((q) => { const s = S.stats[q.id]; return s && s.due <= Date.now() && (s.box < 3 || !s.ult); });
const errosAtuais = () => Q.filter((q) => S.stats[q.id] && S.stats[q.id].ult === 0);

/* ============================ dicas ============================ */
function dicaPara(q) {
  const mod = CURSO.find((m) => m.tema === q.tema); if (!mod) return null;
  const limpa = (t) => " " + norm(t).replace(/[^a-z0-9]+/g, " ").trim() + " ";
  const en = limpa(q.enunciado), re = limpa(q.alternativas[q.correta]);
  let melhor = null, top = 0;
  for (const d of mod.dicas) {
    let sc = 0;
    for (const k of d.kw) {
      const nk = limpa(k).trimEnd() + (k.endsWith(" ") ? " " : "");  // palavra inteira se a chave terminar com espaço
      if (re.includes(nk)) sc += 2 * nk.trim().length; else if (en.includes(nk)) sc += nk.trim().length;
    }
    if (sc > top) { top = sc; melhor = d.t; }
  }
  return { texto: top >= 5 ? melhor : null, mod };
}

/* ============================ leitura em voz alta ============================ */
Voz.cfg.vel = S.vozVel || 1;
Voz.cfg.nome = S.vozNome || "";
let navLeitor = false, painelVoz = false;
Voz.aoMudarVozes(() => { if (leitor.tipo && painelVoz) pintarPlayer(); });
const leitor = { tipo: null, pausado: false, titulo: "", chave: null, retomar: null, proximo: null, anterior: null };
const player = document.createElement("div"); player.id = "player"; player.hidden = true; document.body.append(player);
function pintarPlayer() {
  if (!leitor.tipo) { player.hidden = true; return; }
  player.hidden = false;
  player.innerHTML = `<span class="pl-ic ${leitor.pausado ? "" : "falando"}">🔊</span><span class="pl-tit">${esc(leitor.titulo)}</span>
    ${leitor.anterior ? `<button data-pl="ant" aria-label="Voltar">⏮</button>` : ""}
    <button data-pl="pp" aria-label="${leitor.pausado ? "Continuar" : "Pausar"}">${leitor.pausado ? "▶" : "⏸"}</button>
    ${leitor.proximo ? `<button data-pl="prox" aria-label="Avançar">⏭</button>` : ""}
    <select data-pl="vel" aria-label="Velocidade da voz">${[0.8, 1, 1.2, 1.4, 1.7].map((v) => `<option value="${v}" ${v == Voz.cfg.vel ? "selected" : ""}>${String(v).replace(".", ",")}×</option>`).join("")}</select>
    <button data-pl="voz" aria-label="Escolher a voz" title="Escolher a voz" class="${painelVoz ? "on" : ""}">🗣</button>
    <button data-pl="stop" aria-label="Parar leitura">⏹</button>
    ${painelVoz ? painelVozHTML() : ""}`;
  player.querySelector('[data-pl=voz]').onclick = () => { painelVoz = !painelVoz; pintarPlayer(); };
  const sv = player.querySelector("#plVoz");
  if (sv) sv.onchange = () => { Voz.cfg.nome = S.vozNome = sv.value; salvar(); Voz.calar(); leitor.pausado = false; pintarPlayer(); leitor.retomar?.(); };
  player.querySelector('[data-pl=pp]').onclick = () => { if (leitor.pausado) { leitor.pausado = false; pintarPlayer(); leitor.retomar?.(); } else { Voz.calar(); leitor.pausado = true; pintarPlayer(); } };
  player.querySelector('[data-pl=stop]').onclick = () => pararLeitor(true);
  const a = player.querySelector('[data-pl=ant]'), pr = player.querySelector('[data-pl=prox]');
  if (a) a.onclick = () => { leitor.pausado = false; leitor.anterior(); };
  if (pr) pr.onclick = () => { leitor.pausado = false; leitor.proximo(); };
  player.querySelector('[data-pl=vel]').onchange = (e) => { Voz.cfg.vel = S.vozVel = +e.target.value; salvar(); if (!leitor.pausado) leitor.retomar?.(); };
}
function painelVozHTML() {
  const vs = Voz.vozes(), atual = Voz.nomeVoz(), temNatural = vs.some(Voz.natural);
  const nome = (v) => v.name.replace(/^(Microsoft|Google)\s+/, "").replace(/\s*[-–]\s*Portuguese.*$/i, "").replace(/\s*\(Brazil\)|\s*Portuguese \(Brazil\)/i, "");
  return `<div class="pl-vozes" role="dialog" aria-label="Escolher a voz">
    <label for="plVoz"><b>Voz da leitura</b></label>
    <select id="plVoz">${vs.map((v) => `<option value="${esc(v.name)}" ${v.name === atual ? "selected" : ""}>${Voz.natural(v) ? "★ " : ""}${esc(nome(v))}${/br/i.test(v.lang) ? "" : " (Portugal)"}</option>`).join("") || `<option>Nenhuma voz em português</option>`}</select>
    <small>${temNatural ? "★ = voz natural (neural), a mais agradável de ouvir."
      : "Este navegador só tem vozes simples. Para uma voz bem mais natural, abra o site no <b>Microsoft Edge</b> (vozes Francisca, Thalita e Antonio) ou no <b>Google Chrome</b>. No celular, use o Chrome ou o Safari."}</small>
  </div>`;
}
function iniciarLeitor(tipo, titulo, f) { Voz.calar(); Object.assign(leitor, { tipo, titulo, pausado: false, retomar: null, proximo: null, anterior: null }, f); pintarPlayer(); }
function pararLeitor(peloUsuario) {
  Voz.calar(); if (!leitor.tipo) return;
  const eraQuiz = leitor.tipo === "quiz-auto";
  Object.assign(leitor, { tipo: null, chave: null, pausado: false }); painelVoz = false; pintarPlayer();
  $$(".lendo").forEach((e) => e.classList.remove("lendo")); $("#contagem")?.remove();
  if (eraQuiz && peloUsuario && sessao) { sessao.auto = false; salvarSessao(); toast("Modo automático desligado"); if (location.hash === "#/quiz") quiz(); }
}
const irPara = (hash) => new Promise((r) => { if (location.hash === hash) return r(); navLeitor = true; location.hash = hash; setTimeout(r, 60); });

function htmlParaTexto(html) {
  const d = document.createElement("div"); d.innerHTML = html;
  d.querySelectorAll("svg,[data-widget],.fig,.boias").forEach((e) => e.remove());
  d.querySelectorAll("td,th").forEach((e) => e.append(", "));
  d.querySelectorAll("li,p,tr,h3,.kpis > div,.cl").forEach((e) => e.append(". "));
  return d.textContent.replace(/\s+/g, " ").replace(/([,.])\s*([,.]\s*)+/g, "$1 ").trim();
}
async function lerModulo(id, sec = 0) {
  const i = CURSO.findIndex((m) => m.id === id), m = CURSO[i]; if (!m) return;
  const pos = { sec };
  iniciarLeitor("curso", m.titulo, {
    retomar: () => lerModulo(id, pos.sec),
    proximo: () => (pos.sec < m.secoes.length - 1 ? lerModulo(id, pos.sec + 1) : CURSO[i + 1] && lerModulo(CURSO[i + 1].id, 0)),
    anterior: () => (pos.sec > 0 ? lerModulo(id, pos.sec - 1) : CURSO[i - 1] && lerModulo(CURSO[i - 1].id, 0)),
  });
  await irPara(`#/modulo/${id}`);
  const tk = Voz.marca();
  if (sec === 0 && !(await Voz.falar(`Módulo: ${m.titulo}. ${m.resumo}`))) return;
  for (let k = sec; k < m.secoes.length; k++) {
    if (!Voz.vivo(tk)) return;
    pos.sec = k; const s = m.secoes[k], el = $("#sec" + k);
    $$(".secao.lendo").forEach((e) => e.classList.remove("lendo"));
    if (el) { el.classList.add("lendo"); el.scrollIntoView({ behavior: "smooth", block: "start" }); }
    leitor.titulo = `${m.titulo} • ${k + 1}/${m.secoes.length} ${s.t}`; pintarPlayer();
    if (!(await Voz.falar(`${s.t}. ${htmlParaTexto(s.html)} ${s.lembre ? "Macete: " + s.lembre : ""}`))) return;
    if (!(await Voz.esperar(500))) return;
  }
  const prox = CURSO[i + 1];
  if (prox) { if (!(await Voz.falar(`Fim do módulo. A seguir: ${prox.titulo}.`))) return; lerModulo(prox.id, 0); }
  else { await Voz.falar("Fim do curso. Agora é praticar no simulado. Bons estudos!"); pararLeitor(); }
}

// lê só a questão atual (botão 🔊 em qualquer simulado)
async function lerQuestao(q, it) {
  iniciarLeitor("quiz-uma", "Lendo a questão", { retomar: () => lerQuestao(q, it) });
  const ok = await lerEnunciado(q, it);
  if (ok) pararLeitor();
}
async function lerEnunciado(q, it) {
  if (!(await Voz.falar(`Questão ${sessao.i + 1}. ${q.enunciado}`))) return false;
  for (let j = 0; j < it.ordem.length; j++) {
    const b = $$(".alt")[j]; $$(".alt.lendo").forEach((e) => e.classList.remove("lendo")); b?.classList.add("lendo");
    if (!(await Voz.falar(`Letra ${"ABCDE"[j]}. ${q.alternativas[it.ordem[j]]}.`))) return false;
  }
  $$(".alt.lendo").forEach((e) => e.classList.remove("lendo"));
  return true;
}
// modo automático: lê, espera, revela, explica e avança
async function cicloAuto(q, it) {
  iniciarLeitor("quiz-auto", `Automático • questão ${sessao.i + 1}/${sessao.itens.length}`, { retomar: () => { leitor.chave = null; quiz(); }, proximo: () => avancarAuto(), chave: leitor.chave });
  if (!(await lerEnunciado(q, it))) return;
  const card = $(".alts"); const c = document.createElement("div"); c.id = "contagem"; card.after(c);
  for (let s = S.vozEspera; s > 0; s--) {
    c.innerHTML = `<div class="barra"><i style="width:${(100 * (S.vozEspera - s + 1)) / S.vozEspera}%"></i></div><span>⏳ Resposta em <b>${s}</b> s. Toque numa alternativa para responder você mesmo.</span>`;
    if (!(await Voz.esperar(1000))) return;
  }
  if (!sessao || sessao.itens[sessao.i] !== it) return;
  if (it.resp) { it.ok = it.resp === q.correta; registra(q.id, it.ok); salvar(); } else it.revelada = true;
  salvarSessao(); quiz();
}
async function lerResposta(q, it) {
  iniciarLeitor("quiz-auto", `Automático • questão ${sessao.i + 1}/${sessao.itens.length}`, { retomar: () => { leitor.chave = null; quiz(); }, proximo: () => avancarAuto(), chave: leitor.chave });
  const letra = "ABCDE"[it.ordem.indexOf(q.correta)], d = dicaPara(q);
  let t = it.revelada ? `Resposta: letra ${letra}. ${q.alternativas[q.correta]}.`
    : it.ok ? `Você acertou! Letra ${letra}.` : `Você errou. A correta é a letra ${letra}: ${q.alternativas[q.correta]}.`;
  if (d?.texto) t += ` Dica: ${d.texto}`;
  $(".feedback")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  if (!(await Voz.falar(t))) return;
  if (!(await Voz.esperar(1500))) return;
  avancarAuto();
}
function avancarAuto() {
  if (!sessao) return;
  if (sessao.i < sessao.itens.length - 1) { sessao.i++; salvarSessao(); quiz(); return; }
  Voz.falar("Fim das questões.");
  if (sessao.itens.some((x) => x.ok !== null)) finalizar();
  else { sessao = null; salvarSessao(); pararLeitor(); toast("Fim da leitura"); location.hash = "#/simulado"; }
}

/* ============================ roteador ============================ */
const ROTAS = { "": inicio, curso: cursoLista, modulo: modulo, glossario: glossario, flash: flashcards, simulado: simuladoConfig, quiz: quiz, resultado: resultado, desempenho: desempenho };
function rota() {
  pararTimer();
  if (navLeitor) navLeitor = false; else pararLeitor();
  const [nome = "", ...args] = location.hash.replace(/^#\/?/, "").split("/");
  const fn = ROTAS[nome] || inicio;
  $$(".nav a").forEach((a) => a.classList.toggle("ativo", a.dataset.rota === ({ "": "inicio", modulo: "curso", glossario: "curso", flash: "curso", quiz: "simulado", resultado: "simulado" }[nome] ?? nome)));
  fn(...args.map(decodeURIComponent));
  if (!location.hash.includes("#sec")) window.scrollTo(0, 0);
}
window.addEventListener("hashchange", rota);

/* ============================ INÍCIO ============================ */
function inicio() {
  const respondidas = Object.keys(S.stats).length, tot = Object.values(S.stats).reduce((a, s) => [a[0] + s.n, a[1] + s.c], [0, 0]);
  const modsFeitos = CURSO.filter((m) => S.estudado[m.id]).length, pend = pendentesRevisao().length;
  const fracos = Object.keys(TEMAS).map((t) => ({ t, ...resumoTema(t) })).filter((r) => r.n >= 5).sort((a, b) => a.acerto - b.acerto);
  main.innerHTML = `
    <section class="hero">
      <h1>Sua habilitação de Arrais-Amador começa aqui ⚓</h1>
      <p>Estude a matéria com explicações diretas e macetes, depois treine com <b>${Q.length} questões</b> comentadas, incluindo simulados no formato da prova da Marinha.</p>
      <div class="escolha">
        <a href="#/curso"><span class="em">📘</span><b>Curso</b><small>${CURSO.length} módulos com figuras interativas, macetes e mini-quiz</small></a>
        <a href="#/simulado"><span class="em">📝</span><b>Simulado</b><small>Por tema, aleatório ou prova oficial (40 questões / 2h)</small></a>
      </div>
    </section>
    ${sessao && !sessao.fim ? `<div class="card linha" style="justify-content:space-between;margin-bottom:16px;border-left:5px solid var(--laranja)"><div><b>Simulado em andamento:</b> ${esc(sessao.titulo)} (${sessao.itens.filter((i) => i.resp).length}/${sessao.itens.length})</div><a class="btn laranja" href="#/quiz">Continuar ▶</a></div>` : ""}
    <div class="kpis">
      <div><b>${respondidas}</b><span>de ${Q.length} questões vistas</span></div>
      <div><b>${pct(tot[1], tot[0])}%</b><span>de acerto geral</span></div>
      <div><b>${S.hist.length}</b><span>simulados feitos</span></div>
      <div><b>${modsFeitos}/${CURSO.length}</b><span>módulos estudados</span></div>
    </div>
    <div class="grade">
      <div class="card">
        <h2>🔁 Revisão inteligente</h2>
        ${pend ? `<p>Você tem <b>${pend}</b> questões para revisar hoje: as que errou e as que estão no ponto de reforçar.</p><button class="btn laranja" data-acao="revisao">Revisar agora</button>`
               : `<p class="muted">Nada pendente. As questões que você errar voltam aqui nos dias certos para fixar.</p>`}
      </div>
      <div class="card">
        <h2>🎯 Pontos fracos</h2>
        ${fracos.length ? fracos.slice(0, 3).map((r) => `<div class="linha" style="justify-content:space-between;margin:6px 0"><span>${TEMAS[r.t].icone} ${TEMAS[r.t].nome} <b>${r.acerto}%</b></span><button class="btn sec pequeno" data-treinar="${r.t}">Treinar</button></div>`).join("")
                        : `<p class="muted">Responda pelo menos 5 questões de um tema para ver aqui onde você precisa melhorar.</p>`}
      </div>
    </div>
    <div class="sec-titulo"><h2>Progresso por tema</h2><a href="#/desempenho">ver detalhes →</a></div>
    <div class="card temas-prog">${Object.keys(TEMAS).map(linhaTema).join("")}</div>`;
  $$("[data-acao=revisao]").forEach((b) => b.addEventListener("click", () => iniciar({ modo: "revisao" })));
  $$("[data-treinar]").forEach((b) => b.addEventListener("click", () => iniciar({ modo: "tema", temas: [b.dataset.treinar], n: 10 })));
}
function linhaTema(t) {
  const r = resumoTema(t), cob = pct(r.vistas, r.total);
  return `<div class="tp"><span>${TEMAS[t].icone}</span><div><div class="nm"><span>${TEMAS[t].nome}</span><small class="muted">${r.vistas}/${r.total} vistas${r.n ? ` • ${r.acerto}% acerto` : ""}</small></div>
    <div class="barra ${r.acerto >= 70 ? "ok" : ""}"><i style="width:${cob}%"></i></div></div><b style="text-align:right">${cob}%</b></div>`;
}

/* ============================ CURSO ============================ */
function cursoLista() {
  main.innerHTML = `<h1>📘 Curso</h1><p class="muted">Estude na ordem ou vá direto ao tema. Cada módulo termina com um mini-quiz.</p>
    ${Voz.suportado ? `<p><button class="btn laranja" id="ouvirTudo">🔊 Ouvir o curso inteiro</button> <small class="muted">lê todos os módulos em sequência</small></p>` : ""}
    <div class="grade">${CURSO.map((m) => {
      const t = TEMAS[m.tema] || { icone: "🎓", cor: "#13315c" }, r = m.tema ? resumoTema(m.tema) : null;
      return `<a class="card mod-card" href="#/modulo/${m.id}" style="--cor:${t.cor}"><span class="ic">${t.icone}</span><h3>${esc(m.titulo)}</h3><p>${esc(m.resumo)}</p>
        <div class="linha" style="justify-content:space-between"><small class="muted">${m.secoes.length} seções${r ? ` • ${r.total} questões` : ""}</small>${S.estudado[m.id] ? '<span class="feito">✓ estudado</span>' : ""}</div></a>`;
    }).join("")}
    <a class="card mod-card" href="#/glossario" style="--cor:#5b6b82"><span class="ic">📖</span><h3>Glossário náutico</h3><p>Os termos de bordo, de A a Z, com busca e flashcards.</p></a>
    <a class="card mod-card" href="#/flash/todos" style="--cor:#ff7a1a"><span class="ic">🃏</span><h3>Flashcards de macetes</h3><p>Todos os macetes do curso em cartões para memorizar.</p></a>
    </div>`;
  $("#ouvirTudo")?.addEventListener("click", () => lerModulo(CURSO[0].id, 0));
}

function modulo(id) {
  const i = CURSO.findIndex((m) => m.id === id), m = CURSO[i];
  if (!m) return cursoLista();
  const t = TEMAS[m.tema] || { icone: "🎓", nome: "" }, prox = CURSO[i + 1], ant = CURSO[i - 1];
  main.innerHTML = `
    <p><a href="#/curso">← Curso</a></p>
    <h1>${t.icone} ${esc(m.titulo)}</h1><p class="muted">${esc(m.resumo)}</p>
    ${Voz.suportado ? `<p><button class="btn laranja" data-ler="0">🔊 Ler em voz alta</button> <small class="muted">continua sozinho para o próximo módulo</small></p>` : ""}
    <div class="mod-layout">
      <aside class="toc card"><b>Neste módulo</b><ol>${m.secoes.map((s, k) => `<li><a href="#/modulo/${m.id}" data-ir="sec${k}">${esc(s.t)}</a></li>`).join("")}</ol>
        ${m.tema ? `<a class="btn laranja pequeno" style="width:100%" href="javascript:void 0" data-mini>🎯 Mini-quiz</a>` : ""}
        <a class="btn sec pequeno" style="width:100%;margin-top:8px" href="#/flash/${m.id}">🃏 Flashcards</a></aside>
      <div>
        ${m.secoes.map((s, k) => `<section class="card secao" id="sec${k}"><h2><span class="n">${k + 1}</span>${esc(s.t)}${Voz.suportado ? `<button class="btn-ouvir" data-ler="${k}" aria-label="Ouvir a partir desta seção" title="Ouvir a partir daqui">🔊</button>` : ""}</h2>${s.html}${s.lembre ? `<div class="lembre">${esc(s.lembre)}</div>` : ""}</section>`).join("")}
        <div class="card">
          <label class="switch"><input type="checkbox" id="chkEst" ${S.estudado[m.id] ? "checked" : ""}> <b>Marcar como estudado</b></label>
          ${m.tema ? `<p>Teste agora com <b>${CFG.mini_quiz_questoes} questões</b> de ${esc(t.nome)}, com correção na hora.</p><button class="btn laranja" data-mini>🎯 Fazer mini-quiz</button>` : ""}
        </div>
        <div class="linha" style="justify-content:space-between;margin-top:16px">
          ${ant ? `<a class="btn sec" href="#/modulo/${ant.id}">← ${esc(ant.titulo)}</a>` : "<span></span>"}
          ${prox ? `<a class="btn" href="#/modulo/${prox.id}">${esc(prox.titulo)} →</a>` : `<a class="btn" href="#/simulado">Ir para o simulado →</a>`}
        </div>
      </div>
    </div>`;
  montarWidgets(main);
  $$("[data-ler]").forEach((b) => b.addEventListener("click", () => lerModulo(m.id, +b.dataset.ler)));
  $$("[data-ir]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); $("#" + a.dataset.ir).scrollIntoView({ behavior: "smooth" }); }));
  $("#chkEst").addEventListener("change", (e) => { S.estudado[m.id] = e.target.checked; salvar(); toast(e.target.checked ? "Módulo marcado como estudado ✓" : "Marcação removida"); });
  $$("[data-mini]").forEach((b) => b.addEventListener("click", () => iniciar({ modo: "mini", temas: [m.tema], n: CFG.mini_quiz_questoes, voltar: `#/modulo/${m.id}` })));
}

function glossario() {
  main.innerHTML = `<p><a href="#/curso">← Curso</a></p><h1>📖 Glossário náutico</h1>
    <input class="busca" type="search" placeholder="Buscar termo…" aria-label="Buscar termo no glossário" id="gb">
    <p><a class="btn sec pequeno" href="#/flash/glossario">🃏 Estudar com flashcards</a></p>
    <div class="glos" id="gl"></div>`;
  const pinta = (f = "") => { $("#gl").innerHTML = GLOSSARIO.filter(([a, b]) => norm(a + b).includes(norm(f))).sort().map(([a, b]) => `<div><b>${esc(a)}</b><br><span class="muted">${esc(b)}</span></div>`).join("") || `<p class="vazio">Nada encontrado.</p>`; };
  $("#gb").addEventListener("input", (e) => pinta(e.target.value)); pinta();
}

function flashcards(id) {
  let cartas;
  if (id === "glossario") cartas = GLOSSARIO.map(([a, b]) => [a, b]);
  else cartas = CURSO.filter((m) => id === "todos" || m.id === id).flatMap((m) => m.secoes.filter((s) => s.lembre).map((s) => [`${(TEMAS[m.tema] || { icone: "🎓" }).icone} ${s.t}`, s.lembre]));
  cartas = embaralha(cartas); let i = 0, verso = false;
  const voltar = id === "glossario" ? "#/glossario" : id === "todos" ? "#/curso" : `#/modulo/${id}`;
  const pinta = () => {
    const [f, v] = cartas[i];
    main.innerHTML = `<p><a href="${voltar}">← Voltar</a></p><h1>🃏 Flashcards</h1><p class="muted">Tente lembrar e depois toque no cartão para conferir. Carta ${i + 1} de ${cartas.length}.</p>
      <div class="barra" style="margin-bottom:12px"><i style="width:${pct(i + 1, cartas.length)}%"></i></div>
      <div class="card flash ${verso ? "verso" : ""}" tabindex="0" role="button" aria-label="Virar cartão"><span class="lado">${verso ? "resposta" : "pergunta"}</span><div>${esc(verso ? v : f)}</div></div>
      <div class="linha" style="justify-content:space-between;margin-top:14px"><button class="btn sec" id="fa" ${i ? "" : "disabled"}>← Anterior</button><button class="btn sec" id="fv">Virar (espaço)</button><button class="btn" id="fp">${i < cartas.length - 1 ? "Próxima →" : "Recomeçar ↺"}</button></div>`;
    $(".flash").addEventListener("click", () => { verso = !verso; pinta(); });
    $("#fv").addEventListener("click", () => { verso = !verso; pinta(); });
    $("#fa").addEventListener("click", () => { i--; verso = false; pinta(); });
    $("#fp").addEventListener("click", () => { i = (i + 1) % cartas.length; verso = false; pinta(); });
  };
  teclas((e) => { if (e.key === " ") { e.preventDefault(); verso = !verso; pinta(); } if (e.key === "ArrowRight") { i = (i + 1) % cartas.length; verso = false; pinta(); } if (e.key === "ArrowLeft" && i) { i--; verso = false; pinta(); } });
  pinta();
}

/* ============================ SIMULADO: configuração ============================ */
const MODOS = {
  tema: { em: "🎯", nome: "Por tema", desc: "Escolha os assuntos e a quantidade." },
  aleatorio: { em: "🎲", nome: "Aleatório", desc: "Questões sorteadas de todo o banco." },
  prova: { em: "🏁", nome: "Prova oficial", desc: "40 questões, 2 horas, nota no final." },
  revisao: { em: "🔁", nome: "Revisão inteligente", desc: "Erradas e as que estão no ponto de reforçar." },
  erros: { em: "❌", nome: "Caderno de erros", desc: "Só as questões que você errou da última vez." },
  favoritas: { em: "⭐", nome: "Favoritas", desc: "As questões que você marcou com estrela." },
};
let cfgModo = "tema";
function simuladoConfig() {
  const p = CFG.prova;
  main.innerHTML = `<h1>📝 Simulado</h1><p class="muted">Escolha o modo. Nos treinos a resposta aparece na hora, com explicação. Na prova, só no final.</p>
    <div class="modos">${Object.entries(MODOS).map(([k, m]) => `<button class="modo ${k === cfgModo ? "sel" : ""}" data-m="${k}" aria-pressed="${k === cfgModo}"><span class="em">${m.em}</span><b>${m.nome}</b><small>${m.desc}${k === "revisao" ? ` <b>(${pendentesRevisao().length})</b>` : k === "erros" ? ` <b>(${errosAtuais().length})</b>` : k === "favoritas" ? ` <b>(${S.fav.length})</b>` : ""}</small></button>`).join("")}</div>
    <div class="card" style="margin-top:16px" id="opc"></div>`;
  $$(".modo").forEach((b) => b.addEventListener("click", () => { cfgModo = b.dataset.m; simuladoConfig(); }));
  const opc = $("#opc");
  const qtd = (max, def) => `<div class="campo"><label for="nq">Quantidade de questões: <span id="nqv">${Math.min(def, max)}</span></label><input type="range" id="nq" min="5" max="${Math.max(5, max)}" step="5" value="${Math.min(def, max)}"></div>`;
  const opcoes = `<div class="campo"><label class="switch"><input type="checkbox" id="ocR" ${S.ocultarRevisar ? "checked" : ""}> Ocultar questões de material antigo marcadas "⚠ revisar"</label></div>
    <div class="campo"><label class="switch"><input type="checkbox" id="emb" ${S.embaralhar ? "checked" : ""}> Embaralhar a ordem das alternativas</label></div>
    ${Voz.suportado ? `<div class="campo voz-opc"><label class="switch"><input type="checkbox" id="vauto" ${S.vozAuto ? "checked" : ""}> <span>🔊 <b>Modo automático com voz</b>: lê a pergunta e as alternativas, espera alguns segundos e revela a resposta com a explicação, passando sozinho para a próxima</span></label>
      <div id="vesp" ${S.vozAuto ? "" : "hidden"} style="margin-top:10px"><label for="vespR">Tempo para pensar: <b id="vespV">${S.vozEspera}</b> s</label><input type="range" id="vespR" min="2" max="20" value="${S.vozEspera}"></div></div>` : ""}`;
  if (cfgModo === "tema") {
    opc.innerHTML = `<div class="campo"><span class="rot">Temas</span><div class="chips-sel">${Object.entries(TEMAS).map(([k, t]) => `<label><input type="checkbox" name="tm" value="${k}"><span>${t.icone} ${t.nome} <small class="muted">${Q.filter((q) => q.tema === k).length}</small></span></label>`).join("")}</div>
      <p><button class="btn sec pequeno" id="todos">Marcar todos</button></p></div>${qtd(60, 10)}${opcoes}<button class="btn laranja grande" id="ir">Começar ▶</button>`;
    $("#todos").addEventListener("click", () => $$("[name=tm]").forEach((c) => (c.checked = true)));
  } else if (cfgModo === "aleatorio") {
    opc.innerHTML = `${qtd(100, 20)}${opcoes}<button class="btn laranja grande" id="ir">Começar ▶</button>`;
  } else if (cfgModo === "prova") {
    opc.innerHTML = `<h2>🏁 Simulado no formato da prova</h2><div class="kpis"><div><b>${p.questoes}</b><span>questões</span></div><div><b>${p.minutos / 60}h</b><span>de tempo</span></div><div><b>${p.aprovacao_percentual}%</b><span>para aprovar</span></div></div>
      <p>As questões são distribuídas entre os temas como na prova: ${Object.entries(p.distribuicao).map(([k, v]) => `${TEMAS[k].nome} (${v})`).join(", ")}. Você pode navegar entre elas e marcar para revisar. O resultado sai no final.</p>
      <p class="muted" style="font-size:.88rem">O formato (40 questões, 2 h, nota mínima 5,0) segue o Anexo 5-A da NORMAM-211/DPC (2026). A distribuição por tema é uma aproximação. As questões desatualizadas pela norma atual ficam fora da prova.</p>
      <button class="btn laranja grande" id="ir">Iniciar prova ▶</button>`;
  } else {
    const n = { revisao: pendentesRevisao, erros: errosAtuais, favoritas: () => Q.filter((q) => S.fav.includes(q.id)) }[cfgModo]().length;
    opc.innerHTML = n ? `<p>${n} questões disponíveis neste modo.</p>${qtd(n, Math.min(n, 20))}<button class="btn laranja grande" id="ir">Começar ▶</button>`
      : `<p class="vazio">${cfgModo === "favoritas" ? "Você ainda não favoritou nenhuma questão. Toque na ☆ durante um simulado." : "Nada aqui ainda. Faça alguns simulados primeiro."}</p>`;
  }
  $("#nq")?.addEventListener("input", (e) => ($("#nqv").textContent = e.target.value));
  $("#ocR")?.addEventListener("change", (e) => { S.ocultarRevisar = e.target.checked; salvar(); });
  $("#emb")?.addEventListener("change", (e) => { S.embaralhar = e.target.checked; salvar(); });
  $("#vauto")?.addEventListener("change", (e) => { S.vozAuto = e.target.checked; salvar(); $("#vesp").hidden = !e.target.checked; });
  $("#vespR")?.addEventListener("input", (e) => { S.vozEspera = +e.target.value; $("#vespV").textContent = e.target.value; salvar(); });
  $("#ir")?.addEventListener("click", () => {
    const n = +($("#nq")?.value || 0);
    if (cfgModo === "tema") {
      const temas = $$("[name=tm]:checked").map((c) => c.value);
      if (!temas.length) return toast("Escolha pelo menos um tema");
      iniciar({ modo: "tema", temas, n, auto: S.vozAuto });
    } else iniciar({ modo: cfgModo, n, auto: S.vozAuto && cfgModo !== "prova" });
  });
}

/* ============================ montar sessão ============================ */
const REF_ALT = /anterior|alternativa|acima|letra|a e b|b e c|todas as|nenhuma das/i;
function item(q) {
  let ordem = Object.keys(q.alternativas);
  if (S.embaralhar && !Object.values(q.alternativas).some((t) => REF_ALT.test(t))) ordem = embaralha(ordem);
  return { id: q.id, ordem, resp: null, ok: null, marc: false };
}
function selecionar(pool, n) {
  // prioriza questões nunca vistas ou erradas, mantendo aleatoriedade
  const peso = (q) => { const s = S.stats[q.id]; return Math.random() * (s ? (s.ult ? 1 : 2.2) : 2); };
  return pool.map((q) => [peso(q), q]).sort((a, b) => b[0] - a[0]).slice(0, n).map((x) => x[1]);
}
function iniciar({ modo, temas, n = 10, voltar, auto = false }) {
  let base = Q.filter((q) => !(S.ocultarRevisar && q.revisar)), qs, titulo, limite = 0;
  if (modo === "tema" || modo === "mini") {
    qs = selecionar(base.filter((q) => temas.includes(q.tema)), n);
    titulo = modo === "mini" ? `Mini-quiz: ${TEMAS[temas[0]].nome}` : `Por tema: ${temas.map((t) => TEMAS[t].nome).join(", ")}`;
  } else if (modo === "aleatorio") { qs = embaralha(base).slice(0, n); titulo = "Simulado aleatório"; }
  else if (modo === "prova") {
    const p = CFG.prova; base = p.excluir_questoes_a_revisar ? Q.filter((q) => !q.revisar) : Q; qs = [];
    for (const [t, k] of Object.entries(p.distribuicao)) qs.push(...embaralha(base.filter((q) => q.tema === t)).slice(0, k));
    if (qs.length < p.questoes) qs.push(...embaralha(base.filter((q) => !qs.includes(q))).slice(0, p.questoes - qs.length));
    qs = embaralha(qs); titulo = `Prova: ${p.nome}`; limite = p.minutos * 60;
  } else if (modo === "revisao") { qs = pendentesRevisao().sort((a, b) => S.stats[a.id].box - S.stats[b.id].box).slice(0, n || 20); titulo = "Revisão inteligente"; }
  else if (modo === "erros") { qs = embaralha(errosAtuais()).slice(0, n || 20); titulo = "Caderno de erros"; }
  else if (modo === "favoritas") { qs = embaralha(Q.filter((q) => S.fav.includes(q.id))).slice(0, n || 20); titulo = "Favoritas"; }
  if (!qs.length) return toast("Nenhuma questão disponível para este modo");
  sessao = { modo, titulo, imediato: modo !== "prova", auto: auto && Voz.suportado && modo !== "prova", itens: qs.map(item), i: 0, inicio: Date.now(), limite, voltar: voltar || "#/simulado" };
  salvarSessao(); location.hash = "#/quiz"; if (location.hash === "#/quiz") rota();
}

/* ============================ QUIZ ============================ */
let timerH = null;
function pararTimer() { clearInterval(timerH); timerH = null; teclas(null); }
let teclaFn = null;
function teclas(fn) { teclaFn = fn; }
document.addEventListener("keydown", (e) => { if (teclaFn && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) teclaFn(e); });

function quiz() {
  if (!sessao || sessao.fim) { location.hash = "#/simulado"; return; }
  const it = sessao.itens[sessao.i], q = QID[it.id], total = sessao.itens.length, prova = !sessao.imediato;
  if (!q) { sessao = null; salvarSessao(); location.hash = "#/simulado"; return; }
  const confirmada = sessao.imediato && (it.ok !== null || !!it.revelada);
  const letras = "ABCDE", fav = S.fav.includes(q.id), t = TEMAS[q.tema];
  const respondidas = sessao.itens.filter((x) => x.resp).length;
  const fb = confirmada ? feedbackHTML(q, it) : "";
  main.innerHTML = `
    <div class="q-topo"><div><b>${esc(sessao.titulo)}</b>${sessao.auto ? ` <span class="chip warn">🔊 automático</span>` : ""}<br><small class="muted">Questão ${sessao.i + 1} de ${total}${prova ? ` • ${respondidas} respondidas` : ""}</small></div>
      ${prova ? `<span class="timer" id="tm" aria-live="off"></span>` : `<small class="muted">✓ ${sessao.itens.filter((x) => x.ok).length} • ✗ ${sessao.itens.filter((x) => x.ok === false).length}</small>`}</div>
    <div class="barra" style="margin-bottom:14px"><i style="width:${pct(prova ? respondidas : sessao.i + (confirmada ? 1 : 0), total)}%"></i></div>
    <div class="card">
      <div class="linha" style="justify-content:space-between"><span class="chip">${t.icone} ${t.nome}</span>
        <span class="linha">${q.revisar ? `<span class="chip warn" title="${esc(q.nota || "")}">⚠ revisar</span>` : ""}${Voz.suportado ? `<button class="fav" id="ouvir" aria-label="Ouvir a questão" title="Ouvir a questão">🔊</button>` : ""}<button class="fav" id="fav" aria-label="${fav ? "Remover dos favoritos" : "Favoritar"}" title="Favoritar (F)">${fav ? "⭐" : "☆"}</button></span></div>
      <p class="q-enun">${esc(q.enunciado)}</p>${q.figura ? `<img class="q-fig" src="${q.figura}" alt="Figura da questão" width="120" height="120">` : ""}
      <div class="alts" role="radiogroup" aria-label="Alternativas">${it.ordem.map((k, j) => {
        let cls = it.resp === k ? "sel" : "";
        if (confirmada) cls = k === q.correta ? "certa" : it.resp === k && !it.revelada ? "errada" : "";
        return `<button class="alt ${cls}" role="radio" aria-checked="${it.resp === k}" data-k="${k}" ${confirmada ? "disabled" : ""}><span class="l">${letras[j]}</span><span>${esc(q.alternativas[k])}</span></button>`;
      }).join("")}</div>
      ${fb}
      <div class="q-acoes">
        ${prova ? `<button class="btn sec" id="ant" ${sessao.i ? "" : "disabled"}>← Anterior</button><button class="btn sec" id="marc">${it.marc ? "⚑ Desmarcar" : "⚐ Marcar p/ revisar"}</button>` : `<button class="btn sec" id="sair">Encerrar</button>`}
        <div class="dir">${prova
          ? (sessao.i < total - 1 ? `<button class="btn" id="prox">Próxima →</button>` : `<button class="btn laranja" id="entregar">Entregar prova</button>`)
          : confirmada ? `<button class="btn laranja" id="prox">${sessao.i < total - 1 ? "Próxima →" : "Ver resultado"}</button>` : `<button class="btn laranja" id="conf" ${it.resp ? "" : "disabled"}>Confirmar</button>`}</div>
      </div>
      ${prova ? `<div class="mapa" aria-label="Mapa de questões">${sessao.itens.map((x, j) => `<button class="${x.resp ? "resp" : ""} ${j === sessao.i ? "atual" : ""} ${x.marc ? "marc" : ""}" data-j="${j}" aria-label="Questão ${j + 1}${x.resp ? ", respondida" : ""}${x.marc ? ", marcada" : ""}">${j + 1}</button>`).join("")}</div>
        <div class="linha" style="justify-content:flex-end;margin-top:12px"><button class="btn sec pequeno" id="entregar2">Entregar prova</button></div>` : ""}
      <div class="atalhos">Atalhos: <kbd>A</kbd>–<kbd>E</kbd> escolher • <kbd>Enter</kbd> ${prova ? "próxima" : "confirmar/próxima"} • <kbd>F</kbd> favoritar${prova ? " • <kbd>←</kbd><kbd>→</kbd> navegar • <kbd>M</kbd> marcar" : ""}</div>
    </div>`;

  const escolhe = (k) => { if (confirmada) return; it.resp = k; salvarSessao(); if (prova) { quiz(); } else { $$(".alt").forEach((b) => { b.classList.toggle("sel", b.dataset.k === k); b.setAttribute("aria-checked", b.dataset.k === k); }); $("#conf").disabled = false; } };
  const confirma = () => { if (!it.resp || confirmada) return; it.ok = it.resp === q.correta; registra(q.id, it.ok); salvar(); salvarSessao(); quiz(); $(".feedback")?.scrollIntoView({ behavior: "smooth", block: "nearest" }); };
  const vai = (j) => { sessao.i = Math.max(0, Math.min(total - 1, j)); salvarSessao(); quiz(); };
  const proxima = () => { if (!sessao) return; if (sessao.i < total - 1) vai(sessao.i + 1); else if (prova) entregar(); else finalizar(); };
  const favorita = () => { const k = S.fav.indexOf(q.id); k >= 0 ? S.fav.splice(k, 1) : S.fav.push(q.id); salvar(); toast(k >= 0 ? "Removida dos favoritos" : "Adicionada aos favoritos ⭐"); quiz(); };
  const entregar = () => { if (!sessao) return; const falta = total - sessao.itens.filter((x) => x.resp).length; if (!confirm(falta ? `Ainda há ${falta} questão(ões) sem resposta. Entregar mesmo assim?` : "Entregar a prova e ver o resultado?")) return; finalizar(); };

  $$(".alt").forEach((b) => b.addEventListener("click", () => escolhe(b.dataset.k)));
  $("#conf")?.addEventListener("click", confirma);
  $("#prox")?.addEventListener("click", proxima);
  $("#ant")?.addEventListener("click", () => vai(sessao.i - 1));
  $("#marc")?.addEventListener("click", () => { it.marc = !it.marc; salvarSessao(); quiz(); });
  $("#fav").addEventListener("click", favorita);
  $("#ouvir")?.addEventListener("click", () => { if (sessao.auto) { leitor.chave = null; quiz(); } else lerQuestao(q, it); });
  $("#sair")?.addEventListener("click", () => { if (sessao.itens.some((x) => x.ok !== null)) finalizar(); else { sessao = null; salvarSessao(); location.hash = "#/simulado"; } });
  $("#entregar")?.addEventListener("click", entregar);
  $("#entregar2")?.addEventListener("click", entregar);
  $$(".mapa button").forEach((b) => b.addEventListener("click", () => vai(+b.dataset.j)));
  teclas((e) => {
    const k = e.key.toLowerCase(), idx = "abcde".indexOf(k) >= 0 ? "abcde".indexOf(k) : "12345".indexOf(k);
    if (idx >= 0 && idx < it.ordem.length) { e.preventDefault(); escolhe(it.ordem[idx]); }
    else if (k === "enter") { e.preventDefault(); if (prova) proxima(); else confirmada ? proxima() : confirma(); }
    else if (k === "f") favorita();
    else if (prova && k === "m") { it.marc = !it.marc; salvarSessao(); quiz(); }
    else if (prova && k === "arrowright") vai(sessao.i + 1);
    else if (prova && k === "arrowleft") vai(sessao.i - 1);
  });
  if (sessao.auto && !leitor.pausado && navigator.userActivation && !navigator.userActivation.hasBeenActive) {
    // navegador só permite voz depois de um toque: começa pausado
    iniciarLeitor("quiz-auto", "Toque ▶ para continuar a leitura", { retomar: () => { leitor.chave = null; quiz(); } });
    leitor.pausado = true; pintarPlayer();
  } else if (sessao.auto && !leitor.pausado) {
    const chave = `${sessao.i}-${confirmada}`;
    if (leitor.chave !== chave || leitor.tipo !== "quiz-auto") { leitor.chave = chave; confirmada ? lerResposta(q, it) : cicloAuto(q, it); }
  } else if (leitor.tipo === "quiz-uma") pararLeitor();
  if (prova) {
    const tick = () => {
      const resta = sessao.limite - Math.floor((Date.now() - sessao.inicio) / 1000), el = $("#tm"); if (!el) return;
      if (resta <= 0) { pararTimer(); toast("Tempo esgotado!"); finalizar(); return; }
      el.textContent = `⏱ ${String(Math.floor(resta / 3600))}:${String(Math.floor((resta % 3600) / 60)).padStart(2, "0")}:${String(resta % 60).padStart(2, "0")}`;
      el.classList.toggle("pouco", resta < 600);
    };
    clearInterval(timerH); tick(); timerH = setInterval(tick, 1000);
  }
}

function feedbackHTML(q, it) {
  const d = dicaPara(q), letra = "ABCDE"[it.ordem.indexOf(q.correta)];
  return `<div class="feedback ${it.ok || it.revelada ? "ok" : "no"}" role="alert">
    <h3>${it.revelada ? `🔊 Resposta: letra ${letra}` : it.ok ? "✅ Acertou!" : `❌ Errou. A correta é a ${letra}.`}</h3>
    ${it.ok ? "" : `<div><b>${letra})</b> ${esc(q.alternativas[q.correta])}</div>`}
    ${d?.texto ? `<p class="dica">💡 ${esc(d.texto)}</p>` : ""}
    ${q.nota ? `<div class="nota">${q.revisar ? "⚠" : "ℹ️"} ${esc(q.nota)}</div>` : ""}
    ${d?.mod ? `<p style="margin:.6em 0 0"><a href="#/modulo/${d.mod.id}" target="_blank" rel="noopener">📘 Rever "${esc(d.mod.titulo)}" no curso ↗</a></p>` : ""}
  </div>`;
}

function finalizar() {
  pararTimer();
  const its = sessao.itens;
  if (!sessao.imediato) its.forEach((x) => { const q = QID[x.id]; x.ok = x.resp === q.correta; if (x.resp) registra(x.id, x.ok); });
  const respondidas = its.filter((x) => x.ok !== null && (x.resp || !sessao.imediato));
  const totalConta = sessao.modo === "prova" ? its.length : respondidas.length;
  const acertos = its.filter((x) => x.ok).length, porTema = {};
  its.forEach((x) => { if (sessao.imediato && x.ok === null) return; const t = QID[x.id].tema; porTema[t] = porTema[t] || [0, 0]; porTema[t][1]++; if (x.ok) porTema[t][0]++; });
  const r = { data: Date.now(), modo: sessao.modo, titulo: sessao.titulo, total: totalConta, acertos, porTema, seg: Math.round((Date.now() - sessao.inicio) / 1000),
              itens: its.filter((x) => !sessao.imediato || x.ok !== null).map((x) => ({ id: x.id, resp: x.resp, ok: x.ok, ordem: x.ordem })), voltar: sessao.voltar };
  r.aprovado = sessao.modo === "prova" ? pct(acertos, totalConta) >= CFG.prova.aprovacao_percentual : null;
  S.hist.unshift({ data: r.data, modo: r.modo, titulo: r.titulo, total: r.total, acertos: r.acertos, porTema: r.porTema, aprovado: r.aprovado });
  S.hist = S.hist.slice(0, 60); salvar();
  sessao.fim = true; sessao = null; salvarSessao();
  ultimoResultado = r; localStorage.setItem("arrais.ultimo", JSON.stringify(r));
  location.hash = "#/resultado";
}

/* ============================ RESULTADO ============================ */
function resultado() {
  const r = ultimoResultado || ler("arrais.ultimo");
  if (!r.itens) { location.hash = "#/simulado"; return; }
  const p = pct(r.acertos, r.total), erradas = r.itens.filter((x) => !x.ok);
  main.innerHTML = `
    <div class="card placar">
      <p class="muted">${esc(r.titulo)}</p>
      <div class="nota-g" style="color:${p >= 70 ? "var(--ok)" : p >= 50 ? "var(--laranja)" : "var(--err)"}">${p}%</div>
      <p><b>${r.acertos}</b> acertos em <b>${r.total}</b> questões • ${Math.floor(r.seg / 60)} min ${r.seg % 60} s</p>
      ${r.aprovado !== null ? `<span class="selo ${r.aprovado ? "ap" : "rp"}">${r.aprovado ? "✅ APROVADO" : "❌ REPROVADO"}</span><p class="muted">Mínimo: ${CFG.prova.aprovacao_percentual}% (${Math.ceil(r.total * CFG.prova.aprovacao_percentual / 100)} acertos)</p>`
        : `<p>${p >= 70 ? "Muito bem! 🎉" : p >= 50 ? "Bom caminho. Revise os erros abaixo. 💪" : "Vale rever o curso deste tema antes de tentar de novo. 📘"}</p>`}
      <div class="linha" style="justify-content:center;margin-top:12px">
        ${erradas.length ? `<button class="btn laranja" id="refazer">🔁 Refazer as ${erradas.length} erradas</button>` : ""}
        <a class="btn sec" href="${r.voltar || "#/simulado"}">${r.voltar && r.voltar.startsWith("#/modulo") ? "← Voltar ao módulo" : "Novo simulado"}</a>
      </div>
    </div>
    <div class="sec-titulo"><h2>Desempenho por tema</h2></div>
    <div class="card temas-prog">${Object.entries(r.porTema).sort((a, b) => pct(a[1][0], a[1][1]) - pct(b[1][0], b[1][1])).map(([t, [c, n]]) => `<div class="tp"><span>${TEMAS[t].icone}</span><div><div class="nm"><span>${TEMAS[t].nome}</span><small class="muted">${c}/${n}</small></div><div class="barra ${pct(c, n) >= 70 ? "ok" : ""}"><i style="width:${pct(c, n)}%"></i></div></div><b style="text-align:right">${pct(c, n)}%</b></div>`).join("")}</div>
    <div class="sec-titulo"><h2>Revisão questão a questão</h2>
      <div class="chips-sel"><label><input type="radio" name="fr" value="err" checked><span>Só erradas</span></label><label><input type="radio" name="fr" value="all"><span>Todas</span></label></div></div>
    <div class="lista" id="rev"></div>`;
  const pinta = (f) => {
    const lst = r.itens.map((x, j) => [x, j]).filter(([x]) => f === "all" || !x.ok);
    $("#rev").innerHTML = lst.length ? lst.map(([x, j]) => {
      const q = QID[x.id]; if (!q) return ""; const d = dicaPara(q);
      return `<details class="card rev-item ${x.ok ? "ok" : "no"}" ${f !== "all" ? "open" : ""}><summary>${j + 1}. ${x.ok ? "✅" : "❌"} ${esc(q.enunciado)}</summary>${q.figura ? `<img class="q-fig" src="${q.figura}" alt="Figura da questão" width="96" height="96">` : ""}
        <div class="alts" style="margin-top:10px">${x.ordem.map((k, i) => `<div class="alt ${k === q.correta ? "certa" : x.resp === k ? "errada" : ""}"><span class="l">${"ABCDE"[i]}</span><span>${esc(q.alternativas[k])}</span></div>`).join("")}</div>
        ${!x.resp ? `<p class="muted">Não respondida.</p>` : ""}${d?.texto ? `<p class="dica">💡 ${esc(d.texto)}</p>` : ""}${q.nota ? `<div class="feedback" style="padding:8px"><div class="nota" style="margin:0">${q.revisar ? "⚠" : "ℹ️"} ${esc(q.nota)}</div></div>` : ""}
        <p style="margin:.4em 0 0"><a href="#/modulo/${d?.mod?.id}">📘 Rever no curso</a></p></details>`;
    }).join("") : `<p class="vazio">Nenhuma questão errada. Parabéns! 🎉</p>`;
  };
  $$("[name=fr]").forEach((i) => i.addEventListener("change", () => pinta(i.value))); pinta("err");
  $("#refazer")?.addEventListener("click", () => {
    const qs = erradas.map((x) => QID[x.id]).filter(Boolean);
    sessao = { modo: "erros", titulo: "Refazendo as erradas", imediato: true, itens: qs.map(item), i: 0, inicio: Date.now(), limite: 0, voltar: "#/simulado" };
    salvarSessao(); location.hash = "#/quiz";
  });
}

/* ============================ DESEMPENHO ============================ */
function desempenho() {
  const tot = Object.values(S.stats).reduce((a, s) => [a[0] + s.n, a[1] + s.c], [0, 0]);
  const provas = S.hist.filter((h) => h.modo === "prova");
  main.innerHTML = `<h1>📊 Desempenho</h1>
    <div class="kpis"><div><b>${Object.keys(S.stats).length}</b><span>questões vistas</span></div><div><b>${tot[0]}</b><span>respostas dadas</span></div>
      <div><b>${pct(tot[1], tot[0])}%</b><span>acerto geral</span></div><div><b>${provas.length ? `${provas.filter((p) => p.aprovado).length}/${provas.length}` : "–"}</b><span>provas aprovadas</span></div></div>
    <div class="card temas-prog">${Object.keys(TEMAS).map(linhaTema).join("")}</div>
    <div class="sec-titulo"><h2>Histórico</h2></div>
    <div class="card" style="overflow-x:auto">${S.hist.length ? `<table class="hist"><tr><th>Data</th><th>Simulado</th><th>Resultado</th></tr>${S.hist.map((h) => `<tr><td>${new Date(h.data).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}</td><td>${esc(h.titulo)}</td><td><b>${pct(h.acertos, h.total)}%</b> <small class="muted">(${h.acertos}/${h.total})</small> ${h.aprovado === true ? "✅" : h.aprovado === false ? "❌" : ""}</td></tr>`).join("")}</table>` : `<p class="vazio">Nenhum simulado feito ainda.</p>`}</div>
    <div class="sec-titulo"><h2>Seus dados</h2></div>
    <div class="card"><p class="muted">O progresso fica guardado só neste navegador. Exporte o arquivo para levar a outro aparelho.</p>
      <div class="linha"><button class="btn sec" id="exp">⬇ Exportar progresso</button><label class="btn sec">⬆ Importar<input type="file" id="imp" accept="application/json" hidden></label><button class="btn sec" id="zera" style="color:var(--err)">🗑 Apagar progresso</button></div></div>`;
  $("#exp").addEventListener("click", () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" })); a.download = "arrais-progresso.json"; a.click(); });
  $("#imp").addEventListener("change", async (e) => { try { const d = JSON.parse(await e.target.files[0].text()); if (!d.stats) throw 0; Object.assign(S, d); salvar(); toast("Progresso importado ✓"); desempenho(); } catch { toast("Arquivo inválido"); } });
  $("#zera").addEventListener("click", () => { if (confirm("Apagar todo o progresso deste aparelho? Isso não pode ser desfeito.")) { Object.assign(S, { stats: {}, fav: [], estudado: {}, hist: [] }); salvar(); toast("Progresso apagado"); desempenho(); } });
}

/* ============================ boot ============================ */
(async function () {
  try {
    const [q, c] = await Promise.all([fetch("data/questoes.json").then((r) => r.json()), fetch("config.json").then((r) => r.json())]);
    Q = q.filter((x) => TEMAS[x.tema]); QID = Object.fromEntries(Q.map((x) => [x.id, x])); CFG = c;
    // questões que saíram do banco: tira do simulado em andamento e dos favoritos
    if (sessao) { sessao.itens = sessao.itens.filter((x) => QID[x.id]); if (!sessao.itens.length) sessao = null; else sessao.i = Math.min(sessao.i || 0, sessao.itens.length - 1); salvarSessao(); }
    if (S.fav) S.fav = S.fav.filter((id) => QID[id]);
    rota();
  } catch (e) {
    main.innerHTML = `<div class="card vazio">Não foi possível carregar as questões. ${location.protocol === "file:" ? "Abra o site por um servidor (veja o README)." : "Verifique a conexão e recarregue."}</div>`;
    console.error(e);
  }
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
