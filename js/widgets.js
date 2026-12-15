// Componentes interativos do curso: luzes de navegação, apitos, boias e cenas do RIPEAM.
import { situacoes } from "./situacoes.js";

export function montarWidgets(raiz) {
  raiz.querySelectorAll("[data-widget]").forEach((el) => {
    const w = el.dataset.widget;
    if (w === "luzes") luzes(el);
    else if (w === "apitos") apitos(el);
    else if (w === "boias") boias(el, el.dataset.tipos.split(","));
    else if (w === "ripeam") ripeam(el);
    else if (w === "situacoes") situacoes(el, el.dataset.set);
  });
}

/* ---------------- Luzes: clique ao redor do barco para ver o que se enxerga ---------------- */
function luzes(el) {
  el.innerHTML = `
    <div class="luzes-wrap">
      <svg viewBox="-150 -150 300 300" role="application" aria-label="Clique ao redor do barco para escolher de onde você observa">
        <circle r="140" fill="#0b1830"/>
        <path d="M0 0 L0 -130 A130 130 0 0 1 120.1 49.75 Z" fill="#2f9e44" opacity=".22"/>
        <path d="M0 0 L0 -130 A130 130 0 0 0 -120.1 49.75 Z" fill="#e5484d" opacity=".22"/>
        <path d="M0 0 L120.1 49.75 A130 130 0 0 1 -120.1 49.75 Z" fill="#fff" opacity=".12"/>
        <text x="40" y="-60" fill="#8fe3a5" font-size="11">112,5°</text><text x="-75" y="-60" fill="#ffaaa9" font-size="11">112,5°</text>
        <text x="-12" y="100" fill="#ddd" font-size="11">135°</text>
        <path d="M0 -38 C14 -24 16 -6 15 28 L-15 28 C-16 -6 -14 -24 0 -38Z" fill="#cfd9e8" stroke="#fff"/>
        <circle cx="13" cy="-12" r="4" fill="#2f9e44"/><circle cx="-13" cy="-12" r="4" fill="#e5484d"/>
        <circle cx="0" cy="-20" r="4" fill="#fff"/><circle cx="0" cy="27" r="3.5" fill="#fff"/>
        <text x="0" y="-44" fill="#fff" font-size="10" text-anchor="middle">PROA</text>
        <g id="obs"><circle r="10" fill="#ff7a1a" stroke="#fff" stroke-width="2"/><text y="4" font-size="11" text-anchor="middle" fill="#fff">👁</text></g>
      </svg>
      <div class="luz-res" aria-live="polite"></div>
    </div>`;
  const svg = el.querySelector("svg"), obs = el.querySelector("#obs"), res = el.querySelector(".luz-res");
  const atualiza = (ang) => {
    // ang: graus a partir da proa, sentido horário (boreste positivo)
    const r = 118, rad = (ang - 90) * Math.PI / 180;
    obs.setAttribute("transform", `translate(${(r * Math.cos(rad)).toFixed(1)} ${(r * Math.sin(rad)).toFixed(1)})`);
    let a = ((ang % 360) + 360) % 360; const rel = a > 180 ? a - 360 : a;
    const vis = [];
    if (Math.abs(rel) <= 112.5) vis.push(["Mastro (branca)", "#fff"]);
    if (rel >= -1 && rel <= 112.5) vis.push(["Boreste (verde)", "#2f9e44"]);
    if (rel <= 1 && rel >= -112.5) vis.push(["Bombordo (encarnada)", "#e5484d"]);
    if (Math.abs(rel) > 112.5) vis.push(["Alcançado (branca de popa)", "#fff"]);
    const verde = vis.some((v) => v[0].startsWith("Boreste")), enc = vis.some((v) => v[0].startsWith("Bombordo"));
    let pos, sit;
    if (Math.abs(rel) <= 6) { pos = "pela proa dela (vindo de frente)"; sit = "<b>Roda a roda</b>: as duas guinam para <b>boreste</b>."; }
    else if (Math.abs(rel) > 112.5) { pos = "no setor de popa dela"; sit = "Você está <b>alcançando</b>: <b>você manobra</b>, sempre."; }
    else if (verde && !enc) { pos = "a boreste dela"; sit = "Você vê a luz <b>VERDE</b>: sinal aberto, <b>a preferência é sua</b>. Mantenha rumo e velocidade, atento."; }
    else { pos = "a bombordo dela"; sit = "Você vê a luz <b>ENCARNADA</b>: sinal fechado, <b>você manobra</b>. Guine para boreste e passe pela popa dela."; }
    res.innerHTML = `<b>Você está ${pos}</b> (${Math.round(Math.abs(rel))}° ${rel >= 0 ? "a boreste" : "a bombordo"} da proa dela). Você vê:
      <div class="pts">${vis.map(([n, c]) => `<span class="pt"><i style="color:${c};background:${c}"></i>${n}</span>`).join("")}</div>
      <div>${sit}</div><p class="muted" style="font-size:.85rem;margin:.5em 0 0">Toque ou arraste ao redor do barco para mudar de posição.</p>`;
  };
  const doEvento = (e) => {
    const pt = svg.createSVGPoint(); const t = e.touches ? e.touches[0] : e;
    pt.x = t.clientX; pt.y = t.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    atualiza(Math.atan2(p.y, p.x) * 180 / Math.PI + 90);
  };
  let arr = false;
  svg.addEventListener("pointerdown", (e) => { arr = true; doEvento(e); });
  svg.addEventListener("pointermove", (e) => arr && doEvento(e));
  window.addEventListener("pointerup", () => (arr = false));
  svg.tabIndex = 0; let angAtual = 45;
  svg.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { angAtual += 10; atualiza(angAtual); e.preventDefault(); } if (e.key === "ArrowLeft") { angAtual -= 10; atualiza(angAtual); e.preventDefault(); } });
  atualiza(angAtual);
}

/* ---------------- Apitos (Web Audio) ---------------- */
const SINAIS = [
  ["•", "Estou guinando para boreste"], ["••", "Estou guinando para bombordo"], ["•••", "Máquinas dando atrás"],
  ["•••••", "Dúvida: não entendi sua manobra"], ["—", "Neblina: em movimento (a cada 2 min)"], ["——", "Neblina: parado, sem seguimento"],
  ["——•", "Canal: quero ultrapassar por boreste"], ["——••", "Canal: quero ultrapassar por bombordo"],
];
let ctx;
function apitos(el) {
  el.innerHTML = `<div class="apitos">${SINAIS.map(([s, t], i) => `<button class="apito" data-i="${i}" aria-label="Tocar: ${t}"><div class="seq">${s.replace(/•/g, "● ").replace(/—/g, "▬ ")}</div><div>${t}</div><small class="muted">▶ tocar</small></button>`).join("")}</div>
    <p class="muted" style="font-size:.85rem">● curto &nbsp; ▬ longo (os tempos foram encurtados para a demonstração).</p>`;
  el.querySelectorAll(".apito").forEach((b) => b.addEventListener("click", () => tocar(SINAIS[b.dataset.i][0], b)));
}
function tocar(seq, btn) {
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
  let t = ctx.currentTime + 0.05;
  for (const c of seq) {
    const dur = c === "•" ? 0.35 : 1.4;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sawtooth"; o.frequency.value = 220;
    const o2 = ctx.createOscillator(); o2.type = "square"; o2.frequency.value = 330; o2.connect(g);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12, t + 0.03); g.gain.setValueAtTime(0.12, t + dur - 0.05); g.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur); o2.start(t); o2.stop(t + dur);
    t += dur + 0.3;
  }
  btn.classList.add("tocando"); setTimeout(() => btn.classList.remove("tocando"), (t - ctx.currentTime) * 1000);
}

/* ---------------- Boias (cartões que viram) ---------------- */
const Y = "#f5c400", P = "#1a1a1a", R = "#e5484d", G = "#2f9e44", W = "#ffffff";
const cone = (up, x = 50, y = 0) => up ? `<polygon points="${x - 9},${y + 14} ${x + 9},${y + 14} ${x},${y}" fill="${P}"/>` : `<polygon points="${x - 9},${y} ${x + 9},${y} ${x},${y + 14}" fill="${P}"/>`;
function corpo(faixas, vertical = false) {
  // faixas: lista de cores de cima para baixo (ou da esquerda para a direita se vertical)
  const x0 = 30, w = 40, y0 = 60, h = 70;
  let s = `<clipPath id="cp${faixas.join("")}${vertical}"><path d="M${x0} ${y0} h${w} l6 ${h} h${-w - 12} z"/></clipPath><g clip-path="url(#cp${faixas.join("")}${vertical})">`;
  faixas.forEach((c, i) => {
    if (vertical) s += `<rect x="${24 + i * (52 / faixas.length)}" y="${y0}" width="${52 / faixas.length + .5}" height="${h}" fill="${c}"/>`;
    else s += `<rect x="20" y="${y0 + i * (h / faixas.length)}" width="60" height="${h / faixas.length + .5}" fill="${c}"/>`;
  });
  return s + `</g><path d="M${x0} ${y0} h${w} l6 ${h} h${-w - 12} z" fill="none" stroke="#555"/><path d="M18 ${y0 + h} h64 l-8 10 h-48 z" fill="#555"/>
    <line x1="50" y1="${y0}" x2="50" y2="34" stroke="#555" stroke-width="3"/>`;
}
const BOIAS = {
  be: { nome: "Lateral de BORESTE", svg: () => corpo([R]) + `<polygon points="40,34 60,34 50,14" fill="${R}"/>`, txt: "Encarnada, cônica, número ímpar, luz encarnada. Entrando no porto, fica à sua <b>direita</b>." },
  bb: { nome: "Lateral de BOMBORDO", svg: () => corpo([G]) + `<rect x="41" y="16" width="18" height="18" fill="${G}"/>`, txt: "Verde, cilíndrica, número par, luz verde. Entrando no porto, fica à sua <b>esquerda</b>." },
  prefbe: { nome: "Canal preferencial a BORESTE", svg: () => corpo([G, R, G]) + `<rect x="41" y="16" width="18" height="18" fill="${G}"/>`, txt: "Verde com faixa encarnada larga: o canal principal está a <b>boreste</b>. Luz <b>verde</b>." },
  prefbb: { nome: "Canal preferencial a BOMBORDO", svg: () => corpo([R, G, R]) + `<polygon points="40,34 60,34 50,14" fill="${R}"/>`, txt: "Encarnada com faixa verde larga: o canal principal está a <b>bombordo</b>. Luz <b>encarnada</b>." },
  n: { nome: "Cardinal NORTE", svg: () => corpo([P, Y]) + cone(true, 50, 2) + cone(true, 50, 18), txt: "Cones para <b>cima</b> (preto em cima). Passe ao <b>norte</b> do perigo. Luz branca." },
  s: { nome: "Cardinal SUL", svg: () => corpo([Y, P]) + cone(false, 50, 2) + cone(false, 50, 18), txt: "Cones para <b>baixo</b> (preto embaixo). Passe ao <b>sul</b> do perigo. Luz branca." },
  l: { nome: "Cardinal LESTE", svg: () => corpo([P, Y, P]) + cone(true, 50, 2) + cone(false, 50, 18), txt: "Cones <b>base com base</b> (preto nas pontas). Passe a <b>leste</b>. Luz branca." },
  o: { nome: "Cardinal OESTE", svg: () => corpo([Y, P, Y]) + cone(false, 50, 2) + cone(true, 50, 18), txt: "Cones <b>ponta com ponta</b> (preto no meio). Passe a <b>oeste</b>. Luz branca." },
  perigo: { nome: "PERIGO ISOLADO", svg: () => corpo([P, R, P]) + `<circle cx="50" cy="10" r="7" fill="${P}"/><circle cx="50" cy="26" r="7" fill="${P}"/>`, txt: "Preto com faixa <b>horizontal</b> encarnada, <b>2 esferas</b> pretas. Perigo com água navegável em volta. Luz branca." },
  aguas: { nome: "ÁGUAS SEGURAS", svg: () => corpo([R, W, R, W, R], true) + `<circle cx="50" cy="24" r="9" fill="${R}"/>`, txt: "Faixas <b>verticais</b> encarnadas e brancas, <b>1 esfera</b> encarnada. Meio do canal. Luz branca." },
  especial: { nome: "SINAL ESPECIAL", svg: () => corpo([Y]) + `<path d="M40 14 L60 34 M60 14 L40 34" stroke="${Y}" stroke-width="5"/>`, txt: "<b>Tudo amarelo</b>, tope em <b>X</b>, luz amarela. Marca uma área especial da carta." },
};
function boias(el, tipos) {
  el.innerHTML = tipos.map((t) => {
    const b = BOIAS[t];
    return `<button class="boia" aria-label="${b.nome}. Toque para ver detalhes"><div class="in">
      <div class="f"><svg viewBox="0 0 100 145">${b.svg()}</svg><small>${b.nome}</small></div>
      <div class="v"><b>${b.nome}</b><span>${b.txt}</span></div></div></button>`;
  }).join("");
  el.querySelectorAll(".boia").forEach((b) => b.addEventListener("click", () => b.classList.toggle("virada")));
}

/* ---------------- RIPEAM animado ---------------- */
const CENAS = {
  roda: {
    nome: "Roda a roda",
    a: [[0, 190, 390], [.35, 190, 250], [.5, 235, 195], [1, 235, 10]],
    b: [[0, 210, 10], [.35, 210, 150], [.5, 165, 205], [1, 165, 390]],
    txt: "De frente, ninguém tem preferência: <b>as duas guinam para boreste</b> (cada uma para a sua direita) e passam <b>bombordo com bombordo</b>.",
  },
  cruzados: {
    nome: "Rumos cruzados",
    a: [[0, 200, 390], [.28, 200, 300], [.5, 300, 245], [.75, 300, 120], [1, 300, 10]],
    b: [[0, 400, 200], [1, 0, 200]],
    txt: "A outra está no <b>seu boreste</b> e você vê a luz <b>encarnada</b> dela: <b>você manobra</b>. Guine para boreste e passe <b>pela popa dela</b>. Ela mantém rumo e velocidade.",
  },
  ultra: {
    nome: "Ultrapassagem",
    a: [[0, 200, 395], [.2, 200, 340], [.4, 145, 280], [.8, 145, 90], [1, 200, 30]],
    b: [[0, 200, 320], [1, 200, 170]],
    txt: "<b>Quem alcança manobra</b>, seja qual for o tipo. A alcançada mantém rumo e velocidade.",
  },
};
function ripeam(el) {
  el.innerHTML = `<div class="rip-cenas">${Object.entries(CENAS).map(([k, c], i) => `<button class="btn sec pequeno${i ? "" : " ativo"}" data-c="${k}">${c.nome}</button>`).join("")}<button class="btn pequeno" data-play>▶ Animar</button></div>
    <svg viewBox="0 0 400 400" aria-label="Animação das manobras do RIPEAM">
      <g id="ra"></g><g id="rb"></g></svg>
    <div class="rip-txt"></div><p class="muted" style="font-size:.85rem;margin:.3em 0 0">🟧 Você &nbsp;⬜ A outra embarcação</p>`;
  const ga = el.querySelector("#ra"), gb = el.querySelector("#rb"), txt = el.querySelector(".rip-txt");
  let cena = "roda", raf;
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
  const desenha = (t) => {
    const c = CENAS[cena]; const [ax, ay, aa] = pos(c.a, t), [bx, by, ba] = pos(c.b, t);
    ga.innerHTML = `<g transform="translate(${ax} ${ay}) rotate(${aa}) scale(1.5)">${barco("#ff7a1a")}</g>`;
    gb.innerHTML = `<g transform="translate(${bx} ${by}) rotate(${ba}) scale(1.5)">${barco("#f4f7fb")}</g>`;
  };
  const anima = () => {
    cancelAnimationFrame(raf); const t0 = performance.now(), dur = 6000;
    const passo = (n) => { const t = Math.min(1, (n - t0) / dur); desenha(t); if (t < 1) raf = requestAnimationFrame(passo); };
    raf = requestAnimationFrame(passo);
  };
  const escolhe = (k) => { cena = k; txt.innerHTML = CENAS[k].txt; el.querySelectorAll("[data-c]").forEach((b) => b.classList.toggle("ativo", b.dataset.c === k)); anima(); };
  el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => escolhe(b.dataset.c)));
  el.querySelector("[data-play]").addEventListener("click", anima);
  txt.innerHTML = CENAS.roda.txt; desenha(0);
}
