// "Situações reais": cenas do que se vê a bordo, uma pergunta e, depois da resposta,
// a explicação e (quando há) a manobra animada vista de cima.
import { pergunta } from "./aprender.js";

/* ------------------------------ desenhos ------------------------------ */
// Vista de quem está no leme: céu, mar e um quadrinho (vista de cima) dizendo para onde se olha.
// ang: 0 = à frente, 45 = pela bochecha de boreste, -45 = de bombordo.
function vista({ dia = false, ang = 0, onde = "à frente", cena = "" }) {
  const ceu = dia ? "#9fcbec" : "#061120", mar = dia ? "#2c6aa0" : "#0a2442";
  const r = (ang * Math.PI) / 180, dx = Math.sin(r) * 26, dy = -Math.cos(r) * 26;
  return `<svg viewBox="0 0 360 200" role="img" aria-label="Cena vista do leme">
    <rect width="360" height="200" fill="${ceu}"/>${dia ? "" : `<g fill="#cfd8e6" opacity=".6"><circle cx="40" cy="30" r="1"/><circle cx="300" cy="20" r="1.2"/><circle cx="250" cy="60" r=".8"/><circle cx="110" cy="70" r="1"/><circle cx="330" cy="90" r=".8"/></g>`}
    <rect y="122" width="360" height="78" fill="${mar}"/><line x1="0" y1="122" x2="360" y2="122" stroke="${dia ? "#e8f2fb" : "#24476f"}"/>
    ${cena}
    <g transform="translate(8 8)"><rect width="78" height="82" rx="8" fill="#0b1a2e" opacity=".85"/>
      <line x1="39" y1="50" x2="${39 + dx}" y2="${50 + dy}" stroke="#ffd27a" stroke-width="2" stroke-dasharray="3 3"/>
      <path d="M39 38 C44 43 45 50 44 60 L34 60 C33 50 34 43 39 38Z" fill="#ff7a1a"/>
      <text x="39" y="77" text-anchor="middle" font-size="11" fill="#dfe8f5" font-family="system-ui">${onde}</text></g>
  </svg>`;
}
const luz = (x, y, c) => `<circle cx="${x}" cy="${y}" r="13" fill="${c}" opacity=".22"/><circle cx="${x}" cy="${y}" r="6" fill="${c}"/>`;
const BR = "#fffbe8", VM = "#ff3b3b", VD = "#39e05a";
// silhueta de barco ao longe (de dia), com mastro
const silhueta = (x, y, marcas = "") => `<path d="M${x - 46} ${y} L${x + 46} ${y} L${x + 38} ${y + 14} L${x - 40} ${y + 14} Z" fill="#33475f"/>
  <rect x="${x - 16}" y="${y - 14}" width="30" height="14" fill="#4a627e"/><line x1="${x}" y1="${y - 14}" x2="${x}" y2="${y - 70}" stroke="#2a3a4f" stroke-width="3"/>${marcas}`;
const esfera = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="#111"/>`;
// boia vista de lado (de dia), com reflexo
function boia(x, y, corpo, tope) {
  return `<ellipse cx="${x}" cy="${y + 36}" rx="26" ry="5" fill="#000" opacity=".2"/>${corpo}${tope}`;
}
const corpoLat = (x, y, c) => `<path d="M${x - 16} ${y + 34} L${x - 11} ${y} L${x + 11} ${y} L${x + 16} ${y + 34} Z" fill="${c}" stroke="#0b1a2e" stroke-width="1.5"/>`;
const coneCima = (x, y) => `<path d="M${x - 9} ${y} L${x} ${y - 14} L${x + 9} ${y} Z" fill="#111"/>`;
const faixas = (x, y, cores) => cores.map((c, i) => `<rect x="${x - 13}" y="${y + i * (34 / cores.length)}" width="26" height="${34 / cores.length + .5}" fill="${c}"/>`).join("") + `<rect x="${x - 13}" y="${y}" width="26" height="34" fill="none" stroke="#0b1a2e" stroke-width="1.5"/>`;

// vista de cima para as cenas de emergência
function deCima(conteudo) {
  return `<svg viewBox="0 0 360 200" role="img" aria-label="Cena vista de cima"><rect width="360" height="200" fill="#0e3a63"/>${conteudo}</svg>`;
}
const barcoCima = (x, y, rot = 0, cor = "#ff7a1a") => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 -44 C18 -26 20 0 18 34 L-18 34 C-20 0 -18 -26 0 -44Z" fill="${cor}" stroke="#123" stroke-width="2"/><rect x="-10" y="-6" width="20" height="18" rx="3" fill="#fff" opacity=".85"/></g>`;
const txt = (x, y, t, o = "") => `<text x="${x}" y="${y}" fill="#eaf2fb" font-size="13" font-weight="700" font-family="system-ui" ${o}>${t}</text>`;

/* ------------------------------ cenas ------------------------------ */
// anim: trajetórias [t, x, y] em 400x400 (você = a, a outra = b), como no simulador do RIPEAM.
const RODA = { a: [[0, 190, 390], [.35, 190, 250], [.5, 235, 195], [1, 235, 10]], b: [[0, 210, 10], [.35, 210, 150], [.5, 165, 205], [1, 165, 390]] };
const CRUZ = { a: [[0, 200, 390], [.28, 200, 300], [.5, 300, 245], [.75, 300, 120], [1, 300, 10]], b: [[0, 400, 200], [1, 0, 200]] };
const ULTRA = { a: [[0, 200, 395], [.2, 200, 340], [.4, 145, 280], [.8, 145, 90], [1, 200, 30]], b: [[0, 200, 320], [1, 200, 170]] };
const MANTEM = { a: [[0, 200, 390], [1, 200, 10]], b: [[0, 0, 150], [.25, 70, 150], [.45, 120, 230], [.7, 230, 300], [1, 400, 300]] };
const DESVIA = { a: [[0, 200, 390], [.3, 200, 290], [.45, 270, 220], [.65, 270, 120], [.8, 210, 60], [1, 200, 10]], b: [[0, 200, 170], [1, 196, 182]] };

export const SITUACOES = {
  ripeam: [
    { titulo: "Luz à frente, de noite", fig: () => vista({ cena: luz(180, 66, BR) + luz(166, 104, VD) + luz(194, 104, VM), onde: "à frente" }),
      q: { enunciado: "Você vê, bem à sua proa, uma luz branca alta, uma verde e uma encarnada, e a distância diminui. O que faz?", alternativas: { a: "Guino para boreste", b: "Guino para bombordo", c: "Mantenho rumo e velocidade" }, correta: "a", explica: "Verde e encarnada juntas = ela vem de frente (roda a roda). As duas guinam para boreste e passam bombordo com bombordo." }, anim: RODA },
    { titulo: "Luz encarnada pelo boreste", fig: () => vista({ ang: 50, onde: "a boreste", cena: luz(176, 70, BR) + luz(188, 104, VM) }),
      q: { enunciado: "Pela bochecha de boreste, uma luz branca e uma encarnada. A marcação não muda e a distância diminui. Quem manobra?", alternativas: { a: "Eu: guino para boreste e passo pela popa dela", b: "Ela, porque vem da direita", c: "Ninguém, cada um segue" }, correta: "a", explica: "Viu a encarnada dela, desvie (semáforo). Quem vê a outra pelo seu boreste manobra e passa pela popa dela." }, anim: CRUZ },
    { titulo: "Luz verde pelo bombordo", fig: () => vista({ ang: -50, onde: "a bombordo", cena: luz(184, 70, BR) + luz(172, 104, VD) }),
      q: { enunciado: "Pela bochecha de bombordo, uma luz branca e uma verde, em rumo de cruzamento. O que você faz?", alternativas: { a: "Mantenho rumo e velocidade, atento", b: "Guino para bombordo, na frente dela", c: "Paro as máquinas na hora" }, correta: "a", explica: "Viu a verde dela, siga: quem manobra é ela, que vê você pelo boreste dela. Você mantém rumo e velocidade, mas vigia: se ela não agir, você age." }, anim: MANTEM },
    { titulo: "Uma luz branca baixa à frente", fig: () => vista({ cena: luz(180, 108, BR), onde: "à frente" }),
      q: { enunciado: "À frente, só uma luz branca, baixa, e você está chegando nela porque é mais rápido. O que é e quem manobra?", alternativas: { a: "A luz de alcançado: estou ultrapassando, eu manobro", b: "Um barco fundeado: ninguém manobra", c: "Um barco vindo de frente: os dois guinam" }, correta: "a", explica: "Vendo só a luz de popa (alcançado), você está alcançando. Quem alcança manobra, seja qual for o tipo da outra." }, anim: ULTRA },
    { titulo: "Duas encarnadas, uma sobre a outra", fig: () => vista({ cena: luz(180, 62, VM) + luz(180, 88, VM), onde: "à frente" }),
      q: { enunciado: "Duas luzes encarnadas em linha vertical, à sua frente. O que significam?", alternativas: { a: "Barco sem governo: eu me afasto dele", b: "Barco fundeado: posso passar perto", c: "Barco pescando: ele me dá passagem" }, correta: "a", explica: "2 encarnadas = sem governo. Ele não consegue manobrar: é você quem se afasta." }, anim: DESVIA },
    { titulo: "De dia, um balão preto", dia: true, fig: () => vista({ dia: true, cena: silhueta(180, 116, esfera(180, 52)), onde: "à frente" }),
      q: { enunciado: "De dia, um barco parado com uma esfera (balão) preta no mastro. Ele está:", alternativas: { a: "Fundeado", b: "Sem governo", c: "Encalhado" }, correta: "a", explica: "Conte as esferas: 1 fundeado, 2 sem governo, 3 encalhado. As marcas são sempre pretas e valem de dia." } },
    { titulo: "Um apito curto", fig: () => vista({ cena: luz(180, 66, BR) + luz(166, 104, VD) + luz(194, 104, VM) + `<g fill="none" stroke="#ffd27a" stroke-width="2"><path d="M214 60 q8 8 0 16"/><path d="M224 54 q12 14 0 28"/></g>`, onde: "à frente" }),
      q: { enunciado: "O barco que vem de frente dá um apito curto. O que ele está dizendo?", alternativas: { a: "Estou guinando para boreste", b: "Estou guinando para bombordo", c: "Estou dando atrás" }, correta: "a", explica: "1 curto: guinando para boreste. 2 curtos: bombordo. 3 curtos: máquinas dando atrás." }, anim: RODA },
  ],
  balizamento: [
    { titulo: "Entrando no porto", dia: true, fig: () => vista({ dia: true, cena: boia(180, 112, corpoLat(180, 112, "#e03131"), coneCima(180, 112)) + `<text x="350" y="190" text-anchor="end" font-size="12" fill="#fff" font-family="system-ui">vindo do mar, entrando ↑</text>`, onde: "à frente" }),
      q: { enunciado: "Você vem do mar, entrando no porto, e tem esta boia encarnada, cônica, à frente. Como passa por ela?", alternativas: { a: "Deixo a boia no meu boreste (à minha direita)", b: "Deixo a boia no meu bombordo (à minha esquerda)", c: "Passo por qualquer lado" }, correta: "a", explica: "IALA B: entrando, encarnada a boreste e verde a bombordo." },
      anim: { a: [[0, 200, 390], [.4, 200, 260], [.6, 160, 200], [1, 160, 10]], obj: `<path d="M228 200 l10 -22 l10 22 z" fill="#e03131"/>` } },
    { titulo: "Saindo do porto", dia: true, fig: () => vista({ dia: true, cena: boia(180, 112, corpoLat(180, 112, "#2f9e44"), `<rect x="172" y="98" width="16" height="14" fill="#2f9e44" stroke="#0b1a2e"/>`) + `<text x="350" y="190" text-anchor="end" font-size="12" fill="#fff" font-family="system-ui">saindo para o mar ↑</text>`, onde: "à frente" }),
      q: { enunciado: "Agora você está saindo do porto para o mar e tem uma boia verde à frente. Como passa?", alternativas: { a: "Deixo a verde no meu boreste", b: "Deixo a verde no meu bombordo", c: "Passo por cima da linha dela" }, correta: "a", explica: "Saindo, tudo se inverte: a verde fica a boreste e a encarnada a bombordo." },
      anim: { a: [[0, 200, 390], [.4, 200, 260], [.6, 160, 200], [1, 160, 10]], obj: `<rect x="228" y="182" width="18" height="18" fill="#2f9e44"/>` } },
    { titulo: "Cardinal no caminho", dia: true, fig: () => vista({ dia: true, cena: boia(180, 112, faixas(180, 112, ["#111", "#f5c400"]), coneCima(180, 96) + coneCima(180, 112)) + `<text x="350" y="30" text-anchor="end" font-size="13" fill="#0b1a2e" font-weight="700" font-family="system-ui">N ↑</text>`, onde: "à frente" }),
      q: { enunciado: "Uma boia preta em cima e amarela embaixo, com dois cones apontando para cima. Por onde você passa?", alternativas: { a: "Ao norte da boia", b: "Ao sul da boia", c: "Por qualquer lado, perto dela" }, correta: "a", explica: "Cones para cima = cardinal Norte. O nome diz o lado seguro: passe ao norte dela, o perigo está ao sul." } },
    { titulo: "Boia com duas esferas", dia: true, fig: () => vista({ dia: true, cena: boia(180, 112, faixas(180, 112, ["#111", "#e03131", "#111"]), esfera(180, 102) + esfera(180, 86)), onde: "à frente" }),
      q: { enunciado: "Boia preta com faixa horizontal encarnada e duas esferas pretas no tope. O que ela indica?", alternativas: { a: "Um perigo isolado: passo afastado, por qualquer lado", b: "Águas seguras: posso passar em cima", c: "Área especial de recreação" }, correta: "a", explica: "Faixa horizontal = perigo. Ela fica sobre um perigo pequeno com água navegável em volta. Águas seguras têm faixas verticais e 1 esfera encarnada." } },
  ],
  emergencia: [
    { titulo: "Homem ao mar", fig: () => deCima(barcoCima(180, 110) + `<circle cx="120" cy="158" r="9" fill="#f4c7a1" stroke="#123" stroke-width="2"/>` + txt(14, 192, "caiu por bombordo") + txt(240, 30, "↑ seguindo")),
      q: { enunciado: "Alguém cai pelo bombordo com o barco andando. Qual a primeira manobra?", alternativas: { a: "Gritar \"homem ao mar por bombordo\" e guinar para bombordo", b: "Guinar para boreste para não atropelar", c: "Dar atrás com força para parar" }, correta: "a", explica: "Guine para o bordo da queda: a popa e o hélice se afastam da vítima. Jogue a boia e deixe uma pessoa só apontando para ela." } },
    { titulo: "Fogo no motor", fig: () => deCima(barcoCima(180, 104) + `<text x="176" y="140" text-anchor="middle" font-size="26">🔥</text>` + `<g stroke="#cfe6ff" stroke-width="3" fill="#cfe6ff"><line x1="300" y1="6" x2="300" y2="50"/><path d="M292 44 l8 12 l8 -12z"/></g>` + txt(312, 34, "vento") + txt(196, 64, "proa", 'font-size="11"') + txt(196, 150, "popa", 'font-size="11"')),
      q: { enunciado: "Fogo no motor, na popa. O vento entra pela proa. Onde você reúne as pessoas?", alternativas: { a: "Na proa, a barlavento do fogo, todos de colete", b: "Na popa, perto do extintor", c: "A sotavento do fogo" }, correta: "a", explica: "As pessoas ficam a barlavento (do lado de onde vem o vento), longe da fumaça e das chamas, e todos vestem o colete." } },
    { titulo: "No posto de combustível", fig: () => deCima(barcoCima(180, 100, 90) + `<rect x="0" y="150" width="360" height="50" fill="#4b5563"/><text x="60" y="186" font-size="30">⛽</text>` + txt(140, 186, "cais do posto")),
      q: { enunciado: "Você vai abastecer e um passageiro prefere esperar a bordo. O que diz?", alternativas: { a: "Todos desembarcam; motor desligado e ninguém fuma", b: "Pode ficar, se estiver de colete", c: "Pode ficar, se for na proa" }, correta: "a", explica: "Abastecimento: motor e elétricos desligados, gente fora, bico encostado, não encher até a boca e ventilar antes de dar a partida." } },
    { titulo: "Vítima tirada da água", fig: () => deCima(`<rect width="360" height="200" fill="#c9a66b"/><g stroke="#123" stroke-width="2"><rect x="128" y="92" width="96" height="26" rx="12" fill="#4dabf7"/><circle cx="114" cy="105" r="15" fill="#f4c7a1"/><rect x="222" y="96" width="34" height="18" rx="8" fill="#1c3f6e"/></g>` + txt(110, 186, "não responde, não respira")),
      q: { enunciado: "Você tira uma pessoa da água. Ela não responde e não respira. O que faz?", alternativas: { a: "Começo a RCP: compressões no centro do peito, 100 a 120 por minuto", b: "Viro de cabeça para baixo para sair a água", c: "Deito de lado e espero" }, correta: "a", explica: "Não perca tempo tentando tirar a água. Se ela respirasse, aí sim: de lado (posição lateral de segurança) e aquecida." } },
    { titulo: "Previsão de vento forte", fig: () => deCima(`<rect width="360" height="200" fill="#1d2b3f"/><text x="60" y="118" font-size="56">📱</text>` + txt(130, 90, "Boletim: vento de 25 nós") + txt(130, 114, "(Beaufort 6)", 'font-weight="400"')),
      q: { enunciado: "O boletim prevê vento força 6 para a tarde. Seu passeio dura 3 horas. O que faz?", alternativas: { a: "Não saio", b: "Saio cedo e volto antes", c: "Saio, mas perto da costa" }, correta: "a", explica: "Beaufort 4 já é risco para barco pequeno. Com força 6 ou mais, fique no cais." } },
  ],
};

/* ------------------------------ widget ------------------------------ */
const pos = (kf, t) => {
  for (let i = 1; i < kf.length; i++) if (t <= kf[i][0]) {
    const [t0, x0, y0] = kf[i - 1], [t1, x1, y1] = kf[i], f = (t - t0) / (t1 - t0 || 1);
    return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + 90];
  }
  const [, x, y] = kf[kf.length - 1], [, xp, yp] = kf[kf.length - 2];
  return [x, y, Math.atan2(y - yp, x - xp) * 180 / Math.PI + 90];
};
const barco = (cor) => `<path d="M0 -18 C8 -10 9 0 8 14 L-8 14 C-9 0 -8 -10 0 -18Z" fill="${cor}" stroke="#123" stroke-width="1.5"/>
  <circle cx="7" cy="-4" r="3" fill="#3f3"/><circle cx="-7" cy="-4" r="3" fill="#f33"/><circle cx="0" cy="13" r="2.5" fill="#fff"/>`;

export function situacoes(el, conjunto) {
  const lista = SITUACOES[conjunto]; if (!lista) return;
  let i = 0, raf;
  const pinta = () => {
    cancelAnimationFrame(raf);
    const s = lista[i];
    el.innerHTML = `<div class="sit-topo"><b>🎬 Situação real</b><small class="muted">${i + 1} de ${lista.length}</small></div>
      <h4 class="sit-tit">${s.titulo}</h4><div class="sit-fig">${s.fig()}</div><div class="sit-q"></div><div class="sit-anim"></div>
      <div class="sit-nav"><button class="btn sec pequeno" data-v="-1" ${i ? "" : "disabled"}>← Anterior</button><button class="btn pequeno" data-v="1" ${i < lista.length - 1 ? "" : "disabled"}>Próxima →</button></div>`;
    el.querySelector(".sit-q").appendChild(pergunta(s.q, { aoResponder: () => s.anim && anima(s.anim) }));
    el.querySelectorAll("[data-v]").forEach((b) => b.addEventListener("click", () => { i += +b.dataset.v; pinta(); el.scrollIntoView({ block: "nearest", behavior: "smooth" }); }));
  };
  const anima = (an) => {
    const box = el.querySelector(".sit-anim");
    box.innerHTML = `<p class="muted sit-leg">Vista de cima: 🟧 você${an.b ? " &nbsp;⬜ a outra" : ""} <button class="btn-link" data-rep>▶ ver de novo</button></p>
      <svg viewBox="0 0 400 400" aria-label="Manobra vista de cima"><rect width="400" height="400" fill="#0e3a63" rx="10"/>${an.obj || ""}<g class="ga"></g><g class="gb"></g></svg>`;
    const ga = box.querySelector(".ga"), gb = box.querySelector(".gb");
    const desenha = (t) => {
      const [ax, ay, aa] = pos(an.a, t);
      ga.innerHTML = `<g transform="translate(${ax} ${ay}) rotate(${aa}) scale(1.5)">${barco("#ff7a1a")}</g>`;
      if (an.b) { const [bx, by, ba] = pos(an.b, t); gb.innerHTML = `<g transform="translate(${bx} ${by}) rotate(${ba}) scale(1.5)">${barco("#f4f7fb")}</g>`; }
    };
    const roda = () => {
      cancelAnimationFrame(raf); const t0 = performance.now(), dur = 6000;
      const passo = (n) => { const t = Math.min(1, (n - t0) / dur); desenha(t); if (t < 1 && box.isConnected) raf = requestAnimationFrame(passo); };
      raf = requestAnimationFrame(passo);
    };
    box.querySelector("[data-rep]").addEventListener("click", roda);
    desenha(0); roda();
  };
  pinta();
}
