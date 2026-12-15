// Recursos de aprendizagem ativa dentro dos módulos do curso:
//  - "Teste rápido" no fim de cada seção (questões do banco + perguntas do curso);
//  - "Tente antes de ver": desenhos que começam cobertos por uma pergunta.
import { EXTRAS, questoesDaSecao } from "./checagem.js";

const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const embaralha = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// alternativas que citam outras ("todas as anteriores") não podem ser embaralhadas
const REF_ALT = /anteriores|acima|alternativas|nenhuma das|todas as/i;

/* ------------------------------ pergunta com correção na hora ------------------------------ */
// q: { enunciado, alternativas:{a,b,...}, correta, explica? }  →  devolve o elemento
export function pergunta(q, { dica, porque, aoResponder } = {}) {
  let ordem = Object.keys(q.alternativas);
  if (!Object.values(q.alternativas).some((t) => REF_ALT.test(t))) ordem = embaralha(ordem);
  const el = document.createElement("div");
  el.className = "tq-q";
  el.innerHTML = `<p class="tq-enun">${esc(q.enunciado)}</p>
    <div class="tq-alts">${ordem.map((k, i) => `<button class="alt" data-k="${k}"><span class="l">${"ABCDE"[i]}</span><span>${esc(q.alternativas[k])}</span></button>`).join("")}</div>
    <div class="tq-fb" aria-live="polite"></div>`;
  el.querySelectorAll(".alt").forEach((b) => b.addEventListener("click", () => {
    const k = b.dataset.k, ok = k === q.correta;
    el.querySelectorAll(".alt").forEach((x) => { x.disabled = true; if (x.dataset.k === q.correta) x.classList.add("certa"); else if (x.dataset.k === k) x.classList.add("errada"); });
    const texto = q.explica || dica?.(q), peg = ok || !porque ? [] : porque(q, k);
    el.querySelector(".tq-fb").innerHTML = `<div class="feedback ${ok ? "ok" : "no"}"><b>${ok ? "✅ Isso!" : `❌ A certa é a ${"ABCDE"[ordem.indexOf(q.correta)]}.`}</b>${texto ? ` ${esc(texto)}` : ""}${peg.length ? `<div class="pegadinha"><b>🪤 Sobre o que você marcou:</b> ${peg.map(esc).join(" ")}</div>` : ""}</div>`;
    aoResponder?.(q, ok);
  }));
  return el;
}

/* ------------------------------ teste rápido por seção ------------------------------ */
// Para cada seção do módulo, um bloco com uma pergunta por vez e o botão "outra".
// registra(qid, acertou) só é chamado para questões do banco (alimenta a revisão).
export function montarTestes(raiz, m, Q, { dica, porque, registra, feito }) {
  if (!m.tema) return;
  const extras = EXTRAS[m.tema] || {};
  m.secoes.forEach((s, k) => {
    const sec = raiz.querySelector("#sec" + k); if (!sec) return;
    const banco = questoesDaSecao(Q, m.tema, k), proprias = extras[k] || [];
    // as do curso primeiro quando o banco é pequeno; depois o banco, priorizando nunca vistas
    const fila = [...embaralha(proprias).map((q) => ({ ...q, tema: m.tema })), ...embaralha(banco)];
    if (!fila.length) return;
    const box = document.createElement("div");
    box.className = "teste-rapido";
    box.innerHTML = `<div class="tq-topo"><b>✅ Teste rápido</b><small class="muted"></small></div><div class="tq-corpo"></div>
      <div class="tq-pe"><button class="btn sec pequeno tq-outra">Outra pergunta ↻</button></div>`;
    sec.appendChild(box);
    let i = 0, feitas = 0, certas = 0;
    const mostra = () => {
      const q = fila[i % fila.length];
      const corpo = box.querySelector(".tq-corpo");
      corpo.replaceChildren(pergunta(q, { dica, porque, aoResponder: (q, ok) => { feitas++; if (ok) { certas++; feito?.(k); } if (q.id) registra(q.id, ok); placar(); } }));
      box.querySelector(".tq-outra").textContent = fila.length > 1 ? "Outra pergunta ↻" : "Tentar de novo ↻";
    };
    const placar = () => { box.querySelector(".tq-topo small").textContent = feitas ? `${certas} de ${feitas} certas` : `${fila.length} pergunta${fila.length > 1 ? "s" : ""} sobre esta seção`; };
    box.querySelector(".tq-outra").addEventListener("click", () => { i++; mostra(); });
    placar(); mostra();
  });
}

/* ------------------------------ tente antes de ver ------------------------------ */
// O desenho começa coberto; o aluno responde e o desenho aparece com a correção.
const TENTE = {
  leme: { enunciado: "Dando atrás com hélice de passo direito, para onde vai a popa?", alternativas: { a: "Para bombordo", b: "Para boreste", c: "Fica reta" }, correta: "a", explica: "A popa vai para bombordo e a proa cai para boreste, devagar." },
  compasso: { enunciado: "Barco com muito peso na proa, enterrando a proa na água, está:", alternativas: { a: "Abicado", b: "Derrabado", c: "Adernado" }, correta: "a", explica: "Abicado = proa mais funda. Derrabado = popa mais funda." },
  estabilidade: { enunciado: "Se você coloca muito peso no alto do barco, ele fica:", alternativas: { a: "Mais estável", b: "Menos estável, pode emborcar", c: "Igual" }, correta: "b", explica: "Peso alto sobe o G e o barco pode continuar virando. Peso embaixo endireita." },
  desatracar: { enunciado: "Desatracando sem vento e sem corrente, qual é o último cabo a largar?", alternativas: { a: "O spring de popa (a espia de ré que diz para vante)", b: "O lançante de proa", c: "O través" }, correta: "a", explica: "Com o leme contrário ao cais e a máquina devagar adiante, o spring de popa segura a popa e a proa se abre." },
  canal: { enunciado: "Entrando no porto, vindo do mar, a boia encarnada fica:", alternativas: { a: "A boreste (sua direita)", b: "A bombordo (sua esquerda)", c: "Tanto faz" }, correta: "a", explica: "No IALA B (Brasil): entrando, encarnada a boreste e verde a bombordo." },
  cardinais: { enunciado: "Você avista uma cardinal NORTE. Por onde passa?", alternativas: { a: "Ao norte dela", b: "Ao sul dela", c: "Encostado nela" }, correta: "a", explica: "A cardinal diz o lado onde estão as águas seguras: Norte, passe ao norte." },
  brisa: { enunciado: "De dia, perto da costa, a brisa sopra:", alternativas: { a: "Do mar para a terra", b: "Da terra para o mar", c: "Ao longo da praia" }, correta: "a", explica: "De dia a terra esquenta mais; o ar sobe ali e o ar do mar entra. À noite é o contrário (terral)." },
  mare: { enunciado: "Em que fase da Lua a maré tem a maior amplitude?", alternativas: { a: "Lua nova e cheia", b: "Quarto crescente e minguante", c: "Não depende da Lua" }, correta: "a", explica: "Sizígia (nova e cheia): amplitude máxima. Quadratura (quartos): mínima." },
  metodos: { enunciado: "Jogar água no fogo tira qual lado do triângulo?", alternativas: { a: "O calor", b: "O oxigênio", c: "O combustível" }, correta: "a", explica: "Água resfria. Espuma e CO₂ abafam (tiram o oxigênio). Remover o material isola." },
  rcp: { enunciado: "Na massagem cardíaca, quantas compressões por minuto?", alternativas: { a: "60 a 80", b: "100 a 120", c: "150 a 180" }, correta: "b", explica: "Mãos no centro do peito, braços esticados, 100 a 120 por minuto." },
  praia: { enunciado: "Barco a motor pode navegar a partir de que distância da linha de base da praia?", alternativas: { a: "50 m", b: "100 m", c: "200 m" }, correta: "c", explica: "Motor: 200 m. Remo e vela: 100 m. Para chegar ou sair, na perpendicular, até 3 nós." },
};
export function montarTentar(raiz) {
  raiz.querySelectorAll(".fig[data-tente]").forEach((fig) => {
    const q = TENTE[fig.dataset.tente]; if (!q) return;
    const caixa = document.createElement("div");
    caixa.className = "tente";
    caixa.innerHTML = `<div class="tente-topo"><b>🤔 Tente antes de ver</b><button class="btn-link tente-pular">Mostrar o desenho</button></div>`;
    const revela = () => { fig.classList.remove("coberta"); caixa.querySelector(".tente-pular")?.remove(); };
    caixa.appendChild(pergunta(q, { aoResponder: () => setTimeout(revela, 250) }));
    caixa.querySelector(".tente-pular").addEventListener("click", revela);
    fig.classList.add("coberta");
    fig.before(caixa);
  });
}
