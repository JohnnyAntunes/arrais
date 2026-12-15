// Ilustrações do curso (SVG desenhado à mão, algumas animadas com SMIL).
// Todas usam as variáveis de cor do tema (claro/escuro) e as classes .sv/.sv2 do style.css.

const VERM = "#e5484d", VERDE = "#2f9e44", AZUL = "#1b7fd1", LARANJA = "#ff7a1a", AMAR = "#f5c400", AGUA = "#5aa9e6";
const r1 = (n) => Math.round(n * 10) / 10;

// seta de (x1,y1) a (x2,y2); dupla = ponta nas duas extremidades
function seta(x1, y1, x2, y2, cor = "var(--tx)", dupla = false, larg = 2) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const ponta = (x, y, ang) => `<polygon points="${r1(x)},${r1(y)} ${r1(x - 9 * Math.cos(ang - 0.4))},${r1(y - 9 * Math.sin(ang - 0.4))} ${r1(x - 9 * Math.cos(ang + 0.4))},${r1(y - 9 * Math.sin(ang + 0.4))}" fill="${cor}"/>`;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${cor}" stroke-width="${larg}"/>` + ponta(x2, y2, a) + (dupla ? ponta(x1, y1, a + Math.PI) : "");
}
// barco visto de cima, proa para cima, centrado em (0,0); esc = escala
const BARCO = "M0 -22 C10 -10 11 4 10 20 L-10 20 C-11 4 -10 -10 0 -22 Z";
const barco = (x, y, ang = 0, esc = 1, cor = "var(--card)") =>
  `<path d="${BARCO}" transform="translate(${x} ${y}) rotate(${ang}) scale(${esc})" fill="${cor}" stroke="var(--tx)" stroke-width="${r1(1.6 / esc)}"/>`;
const svg = (w, h, rotulo, corpo) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${rotulo}">${corpo}</svg>`;

// ---------------------------------------------------------------- marinharia
export function figCasco() {
  const casco = "M14 60 L250 60 L268 64 L250 128 Q244 146 220 146 L50 146 Q24 146 18 122 Z";
  return svg(380, 300, "Casco visto de lado e de frente: calado, borda livre, pontal, boca e comprimento", `
    <defs><clipPath id="fc-cl"><path d="${casco}"/></clipPath></defs>
    <rect x="0" y="104" width="380" height="62" fill="${AGUA}" opacity=".25"/>
    <path d="${casco}" fill="var(--casco)" stroke="var(--tx)" stroke-width="2"/>
    <rect x="0" y="104" width="280" height="60" fill="#b5483a" opacity=".55" clip-path="url(#fc-cl)"/>
    <rect x="110" y="146" width="60" height="8" rx="2" fill="var(--tx)"/>
    <line x1="0" y1="104" x2="380" y2="104" stroke="${AZUL}" stroke-width="2" stroke-dasharray="6 4"/>
    <text x="92" y="90" class="sv">obras mortas</text><text x="98" y="130" class="sv" fill="#fff">obras vivas</text>
    <text x="176" y="164" class="sv2">quilha</text>
    ${seta(274, 60, 274, 104, VERDE, true)}<text x="280" y="86" class="sv2" fill="${VERDE}">borda livre</text>
    ${seta(274, 104, 274, 154, LARANJA, true)}<text x="280" y="134" class="sv2" fill="${LARANJA}">calado</text>
    ${seta(358, 60, 358, 154, "var(--tx)", true)}<text x="364" y="78" class="sv" transform="rotate(90 364 78)">PONTAL</text>
    ${seta(14, 176, 268, 176, "var(--mut)", true)}<text x="141" y="194" text-anchor="middle" class="sv2">comprimento</text>
    <text x="16" y="52" class="sv2">popa</text><text x="230" y="52" class="sv2">proa</text>
    <rect x="0" y="252" width="380" height="48" fill="${AGUA}" opacity=".25"/>
    <line x1="0" y1="252" x2="380" y2="252" stroke="${AZUL}" stroke-width="2" stroke-dasharray="6 4"/>
    <path d="M150 224 L230 224 L224 270 Q190 298 156 270 Z" fill="var(--casco)" stroke="var(--tx)" stroke-width="2"/>
    ${seta(150, 212, 230, 212, "var(--tx)", true)}<text x="240" y="216" class="sv">boca</text><text x="240" y="232" class="sv2">(a maior largura)</text>
    <text x="20" y="222" class="sv2">visto de frente:</text><text x="4" y="247" class="sv2" fill="${AZUL}">linha d'água</text>`);
}

export function figLemeHelice() {
  return svg(380, 210, "Partes do leme e efeito do hélice de passo direito dando atrás", `
    <rect x="0" y="0" width="170" height="210" rx="12" fill="var(--casco)"/>
    <rect x="0" y="100" width="170" height="110" fill="${AGUA}" opacity=".3"/>
    <polygon points="170,56 70,56 80,128 170,140" fill="var(--card)" stroke="var(--tx)" stroke-width="2"/><text x="118" y="104" class="sv2">casco</text>
    <rect x="52" y="120" width="34" height="58" rx="4" fill="${AZUL}" opacity=".9"/>
    <line x1="84" y1="28" x2="84" y2="150" stroke="var(--tx)" stroke-width="5"/>
    <line x1="84" y1="32" x2="150" y2="32" stroke="${LARANJA}" stroke-width="6" stroke-linecap="round"/>
    <text x="108" y="22" class="sv" fill="${LARANJA}">cana</text>
    <text x="8" y="48" class="sv">madre</text><line x1="50" y1="44" x2="80" y2="44" stroke="var(--tx)"/>
    <text x="6" y="160" class="sv" fill="${AZUL}">porta</text><text x="10" y="200" class="sv2">leme, visto de lado</text>
    <rect x="180" y="0" width="200" height="210" rx="12" fill="${AGUA}" opacity=".22"/>
    <g><animateTransform attributeName="transform" type="rotate" values="0 296 105;24 296 105;24 296 105;0 296 105" keyTimes="0;.6;.85;1" dur="5s" repeatCount="indefinite"/>
      ${barco(296, 105, 0, 2.6)}
      <g transform="translate(296 162)"><ellipse rx="10" ry="3" fill="var(--tx)"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur=".5s" repeatCount="indefinite"/></ellipse></g>
    </g>
    ${seta(280, 176, 230, 176, VERM)}<text x="196" y="196" class="sv2" fill="${VERM}">popa → bombordo</text>
    ${seta(316, 34, 366, 34, VERDE)}<text x="286" y="22" class="sv2" fill="${VERDE}">proa → boreste</text>
    <text x="186" y="98" class="sv2">passo direito,</text><text x="186" y="116" class="sv2">dando atrás</text>`);
}

export function figEstabilidade() {
  const casco = "M-55 -34 L55 -34 L50 18 Q44 42 0 44 Q-44 42 -50 18 Z";
  const painel = (ox, titulo, gy, carga, gx, cx, efeito, braco, cor) => `
    <g transform="translate(${ox} 0)">
      <rect x="0" y="0" width="175" height="240" rx="12" fill="var(--casco)"/>
      <text x="88" y="20" text-anchor="middle" class="sv">${titulo}</text>
      <g transform="translate(88 116) rotate(20)">
        <path d="${casco}" fill="var(--card)" stroke="var(--tx)" stroke-width="2"/>
        ${carga ? `<rect x="-22" y="-66" width="44" height="32" fill="#8a6a3a" stroke="var(--tx)"/>` : ""}
      </g>
      <rect x="0" y="124" width="175" height="74" fill="${AGUA}" opacity=".35"/>
      <line x1="0" y1="124" x2="175" y2="124" stroke="${AZUL}" stroke-dasharray="5 4"/>
      ${seta(88 + gx, 116 + gy, 88 + gx, 116 + gy + 46, VERM, false, 3)}
      <circle cx="${88 + gx}" cy="${116 + gy}" r="5" fill="${VERM}"/><text x="${88 + gx - 18}" y="${116 + gy + 4}" class="sv" fill="${VERM}">G</text>
      ${seta(88 + cx, 156, 88 + cx, 110, AZUL, false, 3)}
      <circle cx="${88 + cx}" cy="156" r="5" fill="${AZUL}"/><text x="${88 + cx + 8}" y="170" class="sv" fill="${AZUL}">C</text>
      <text x="88" y="216" text-anchor="middle" class="sv" fill="${cor}">${efeito}</text>
      <text x="88" y="232" text-anchor="middle" class="sv2">${braco}</text>
    </g>`;
  return svg(360, 268, "Estabilidade: com peso baixo o barco se endireita; com peso alto ele emborca", `
    ${painel(0, "Peso baixo", 6, false, -2, 14, "↺ volta ao normal", "braço de endireitamento", VERDE)}
    ${painel(185, "Peso alto", -48, true, 26, 14, "↻ continua virando", "braço de emborcamento", VERM)}
    <text x="180" y="260" text-anchor="middle" class="sv2"><tspan fill="${VERM}">G</tspan> = peso, puxa para baixo • <tspan fill="${AZUL}">C</tspan> = empuxo, empurra para cima</text>`);
}

export function figCompasso() {
  const b = (x, ang, peso, rot) => `
    <g transform="translate(${x} 58) rotate(${ang})">
      <path d="M-44 -12 L34 -12 L46 -7 L37 10 L-37 10 Q-44 10 -44 2 Z" fill="var(--card)" stroke="var(--tx)" stroke-width="1.8"/>
      ${peso !== null ? `<rect x="${peso}" y="-26" width="18" height="14" fill="#8a6a3a" stroke="var(--tx)"/>` : ""}
      <line x1="-60" y1="0" x2="60" y2="0" stroke="${AZUL}" stroke-dasharray="3 3" opacity=".0"/>
    </g><text x="${x}" y="104" text-anchor="middle" class="sv">${rot}</text>`;
  return svg(360, 112, "Barco adriçado, abicado (peso na proa) e derrabado (peso na popa)", `
    ${b(62, 0, null, "adriçado")}${b(180, 11, 16, "abicado")}${b(298, -11, -40, "derrabado")}
    <rect x="0" y="60" width="360" height="26" fill="${AGUA}" opacity=".45"/>
    <line x1="0" y1="60" x2="360" y2="60" stroke="${AZUL}" stroke-width="1.5"/>
    <text x="4" y="16" class="sv2">proa à direita →</text>
    <text x="180" y="16" text-anchor="middle" class="sv2">peso na proa</text><text x="298" y="16" text-anchor="middle" class="sv2">peso na popa</text>`);
}

export function figVela() {
  const cx = 170, cy = 170, R = 112;
  const pos = (ang, rot, lado) => {
    const a = (ang - 90) * Math.PI / 180, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
    return barco(r1(x), r1(y), ang, 0.8) + (rot ? `<text x="${r1(x + (lado || 16))}" y="${r1(y + 4)}" class="sv">${rot}</text>` : "");
  };
  return svg(352, 352, "Rumos em relação ao vento: contravento, bolina, través, largo e popa", `
    <path d="M${cx} ${cy} L${r1(cx + 150 * Math.sin(-Math.PI / 4))} ${r1(cy - 150 * Math.cos(Math.PI / 4))} A150 150 0 0 1 ${r1(cx + 150 * Math.sin(Math.PI / 4))} ${r1(cy - 150 * Math.cos(Math.PI / 4))} Z" fill="${VERM}" opacity=".15"/>
    <text x="${cx}" y="66" text-anchor="middle" class="sv" fill="${VERM}">contravento</text>
    <text x="${cx}" y="84" text-anchor="middle" class="sv2">(não dá para velejar)</text>
    ${seta(cx, 6, cx, 40, AZUL, false, 3)}<text x="${cx + 8}" y="22" class="sv" fill="${AZUL}">VENTO</text>
    <text x="8" y="18" class="sv2">barlavento ↑</text><text x="8" y="300" class="sv2">sotavento ↓</text>
    ${pos(45, "bolina", 20)}${pos(90, "través", 22)}${pos(135, "largo", 20)}${pos(180, "popa", 18)}
    ${pos(-45, "")}${pos(-90, "")}${pos(-135, "")}
    <circle cx="${cx}" cy="${cy}" r="3" fill="var(--mut)"/>
    <text x="8" y="326" class="sv2" fill="${VERDE}">orçar: a proa vai para o vento</text>
    <text x="8" y="344" class="sv2" fill="${LARANJA}">arribar: a proa sai do vento</text>`);
}

export function figCabo() {
  return svg(360, 110, "Partes do cabo: firme, seio e chicote", `
    <path d="M14 82 L220 82 C320 82 320 30 220 30 L150 30" fill="none" stroke="#c9a46a" stroke-width="10" stroke-linecap="round"/>
    <path d="M14 82 L220 82 C320 82 320 30 220 30 L150 30" fill="none" stroke="#8a6a3a" stroke-width="10" stroke-dasharray="3 7" opacity=".5"/>
    <rect x="142" y="23" width="10" height="14" fill="var(--tx)"/>
    <text x="60" y="104" class="sv">FIRME (a parte que trabalha)</text>
    <text x="306" y="60" class="sv" fill="${LARANJA}">SEIO</text>
    <text x="80" y="34" class="sv" fill="${VERM}">CHICOTE →</text>`);
}

export function figDesatracar() {
  return svg(360, 210, "Desatracar: só o spring de popa preso, leme contrário ao cais; a proa se abre", `
    <rect x="0" y="0" width="360" height="164" fill="${AGUA}" opacity=".22"/>
    <rect x="0" y="164" width="360" height="46" fill="var(--cais)"/><text x="12" y="196" class="sv2">CAIS</text>
    <circle cx="214" cy="166" r="4" fill="var(--tx)"/>
    <g><animateTransform attributeName="transform" type="rotate" values="0 96 150;-22 96 150;-22 96 150;0 96 150" keyTimes="0;.55;.85;1" dur="5s" repeatCount="indefinite"/>
      <path d="M84 116 L250 116 L292 133 L250 150 L84 150 Q78 150 78 140 L78 126 Q78 116 84 116 Z" fill="var(--card)" stroke="var(--tx)" stroke-width="2"/>
      <line x1="79" y1="134" x2="62" y2="122" stroke="${LARANJA}" stroke-width="5" stroke-linecap="round"/><text x="40" y="112" class="sv2" fill="${LARANJA}">leme</text>
      <text x="230" y="137" class="sv2">proa</text><text x="92" y="137" class="sv2">popa</text>
    </g>
    <line x1="96" y1="150" x2="214" y2="166" stroke="${AZUL}" stroke-width="3"/>
    <text x="118" y="188" class="sv" fill="${AZUL}">spring de popa (último a largar)</text>
    <text x="12" y="22" class="sv2">leme contrário ao cais, máquina devagar adiante:</text>
    <text x="12" y="38" class="sv2">a proa se abre e a popa fica presa pelo spring</text>`);
}

export function figFundeio() {
  return svg(380, 210, "Fundeio: filame de no mínimo 3 vezes a profundidade", `
    <rect x="0" y="52" width="380" height="124" fill="${AGUA}" opacity=".3"/>
    <path d="M0 176 Q120 168 200 178 T380 174 L380 210 L0 210 Z" fill="#d9b98a"/>
    <path d="M58 52 L118 52 L130 40 L52 40 Z" fill="var(--card)" stroke="var(--tx)" stroke-width="2"/>
    <path d="M124 48 Q230 176 330 172" fill="none" stroke="var(--tx)" stroke-width="2.5" stroke-dasharray="5 3"/>
    <text x="320" y="176" font-size="22">⚓</text>
    ${seta(28, 52, 28, 176, LARANJA, true)}<text x="34" y="118" class="sv" fill="${LARANJA}">P</text>
    <text x="214" y="84" class="sv">filame ≥ 3 × P</text><text x="214" y="100" class="sv2">(mais com mau tempo)</text>
    <text x="150" y="202" class="sv2" fill="#5b4a2a">tença boa: areia ou lama</text>`);
}

// ---------------------------------------------------------------- RIPEAM
export function figLuzesEspeciais() {
  const col = [["Fundeada", ["w"], ["b"]], ["Sem governo", ["r", "r"], ["b", "b"]], ["Manobra restrita", ["r", "w", "r"], ["b", "l", "b"]],
    ["Restrita pelo calado", ["r", "r", "r"], ["c"]], ["Encalhada", ["r", "r", "w"], ["b", "b", "b"]]];
  const luz = (x, y, t) => `<circle cx="${x}" cy="${y}" r="7" fill="${t === "r" ? "#ff4d4d" : "#fff"}" style="filter:drop-shadow(0 0 4px ${t === "r" ? "#ff4d4d" : "#fff"})"/>`;
  const marca = (x, y, t) => t === "b" ? `<circle cx="${x}" cy="${y}" r="8" fill="#111"/>`
    : t === "l" ? `<polygon points="${x},${y - 10} ${x + 8},${y} ${x},${y + 10} ${x - 8},${y}" fill="#111"/>`
    : `<rect x="${x - 7}" y="${y - 12}" width="14" height="24" fill="#111"/>`;
  let s = `<rect x="0" y="0" width="392" height="100" rx="10" fill="#0b1d33"/><rect x="0" y="104" width="392" height="96" rx="10" fill="#dcecf9"/>
    <text x="6" y="14" class="sv2" fill="#9fb0c8">NOITE</text><text x="6" y="118" class="sv2" fill="#44546b">DIA</text>`;
  col.forEach(([nome, luzes, marcas], i) => {
    const x = 44 + i * 76;
    s += `<line x1="${x}" y1="12" x2="${x}" y2="96" stroke="#44546b" stroke-width="2"/>`;
    luzes.forEach((t, j) => { const lx = nome === "Encalhada" && j === 2 ? x + 18 : x; const ly = nome === "Encalhada" && j === 2 ? 80 : 24 + j * 22; s += luz(lx, ly, t); });
    s += `<line x1="${x}" y1="110" x2="${x}" y2="196" stroke="#44546b" stroke-width="2"/>`;
    marcas.forEach((t, j) => { s += marca(x, 126 + j * 24, t); });
    const [l1, ...l2] = nome.split(" ");
    s += `<text x="${x}" y="216" text-anchor="middle" class="sv2">${l1}</text><text x="${x}" y="233" text-anchor="middle" class="sv2">${l2.join(" ")}</text>`;
  });
  return svg(392, 240, "Luzes (noite) e marcas pretas (dia) das situações especiais", s);
}

// ---------------------------------------------------------------- balizamento
const boiaLat = (x, y, verm, n) => verm
  ? `<polygon points="${x},${y - 16} ${x + 10},${y + 6} ${x - 10},${y + 6}" fill="${VERM}" stroke="var(--tx)"/><text x="${x + 14}" y="${y + 4}" class="sv">${n}</text>`
  : `<rect x="${x - 8}" y="${y - 14}" width="16" height="20" fill="${VERDE}" stroke="var(--tx)"/><text x="${x - 26}" y="${y + 4}" class="sv">${n}</text>`;
export function figCanal() {
  let b = "";
  [[230, 1], [150, 3], [70, 5]].forEach(([y, n]) => { b += boiaLat(230, y, true, n) + boiaLat(110, y, false, n + 1); });
  return svg(340, 300, "Entrando no porto: boia encarnada (ímpar) a boreste, verde (par) a bombordo", `
    <rect x="0" y="0" width="340" height="300" fill="${AGUA}" opacity=".22"/>
    <rect x="0" y="0" width="340" height="28" fill="var(--cais)"/><text x="170" y="19" text-anchor="middle" class="sv">PORTO</text>
    <text x="14" y="292" class="sv">MAR ↓</text>
    ${b}
    <g>${barco(0, 0, 0, 0.9, LARANJA)}<animateMotion path="M170 270 L170 50" dur="6s" repeatCount="indefinite"/></g>
    <text x="250" y="110" class="sv2" fill="${VERM}">encarnada</text><text x="250" y="127" class="sv2" fill="${VERM}">a boreste</text>
    <text x="6" y="110" class="sv2" fill="${VERDE}">verde a</text><text x="6" y="127" class="sv2" fill="${VERDE}">bombordo</text>
    <text x="232" y="266" class="sv2">números crescem</text><text x="232" y="284" class="sv2">a partir da entrada</text>`);
}

export function figCardinais() {
  const cone = (x, y, cima) => cima ? `<polygon points="${x},${y - 9} ${x + 7},${y + 2} ${x - 7},${y + 2}" fill="#111" stroke="#9fb0c8" stroke-width=".6"/>` : `<polygon points="${x},${y + 2} ${x + 7},${y - 9} ${x - 7},${y - 9}" fill="#111" stroke="#9fb0c8" stroke-width=".6"/>`;
  const corpo = (x, y, faixas) => faixas.map((c, i) => `<rect x="${x - 8}" y="${y + i * (36 / faixas.length)}" width="16" height="${36 / faixas.length}" fill="${c === "p" ? "#111" : AMAR}"/>`).join("") + `<rect x="${x - 8}" y="${y}" width="16" height="36" fill="none" stroke="#12233d"/>`;
  const card = (x, y, faixas, c1, c2, nome, tx, ty) => `<g transform="translate(${x} ${y + 10}) scale(1.3) translate(${-x} ${-y - 10})"><rect x="${x - 14}" y="${y - 28}" width="28" height="70" rx="6" fill="#dcecf9"/>${corpo(x, y, faixas)}${cone(x, y - 14, c1)}${cone(x, y - 2, c2)}</g><text x="${tx}" y="${ty}" class="sv">${nome}</text>`;
  return svg(320, 320, "Sinais cardinais em volta de um perigo: passe pelo lado do nome", `
    <rect x="0" y="0" width="320" height="320" fill="${AGUA}" opacity=".2"/>
    <path d="M140 150 Q150 130 170 140 Q190 135 186 160 Q192 180 168 182 Q146 188 140 170 Z" fill="#8a6a3a"/>
    <text x="196" y="168" class="sv2">perigo</text>
    ${card(160, 52, ["p", "a"], true, true, "NORTE", 182, 68)}<text x="182" y="86" class="sv2">passe ao norte</text>
    ${card(160, 246, ["a", "p"], false, false, "SUL", 182, 262)}<text x="182" y="280" class="sv2">passe ao sul</text>
    ${card(276, 148, ["p", "a", "p"], true, false, "LESTE", 252, 220)}<text x="238" y="236" class="sv2">passe a leste</text>
    ${card(44, 148, ["a", "p", "a"], false, true, "OESTE", 20, 220)}<text x="10" y="236" class="sv2">passe a oeste</text>
    ${seta(300, 20, 300, 2, "var(--tx)")}<text x="296" y="34" class="sv2">N</text>`);
}

export function figPlacasFluviais() {
  const placa = (x, simb, txt, fundo = "#fff", cor = "#111") => `<rect x="${x}" y="14" width="56" height="56" rx="4" fill="${fundo}" stroke="var(--tx)" stroke-width="1.5"/>${simb(x + 28, 42, cor)}
    <text x="${x + 28}" y="88" text-anchor="middle" class="sv2">${txt[0]}</text><text x="${x + 28}" y="105" text-anchor="middle" class="sv2">${txt[1] || ""}</text>`;
  const quad = (x, y, c) => `<rect x="${x - 14}" y="${y - 14}" width="28" height="28" fill="none" stroke="${c}" stroke-width="5"/>`;
  const xis = (x, y, c) => `<path d="M${x - 15} ${y - 15} L${x + 15} ${y + 15} M${x + 15} ${y - 15} L${x - 15} ${y + 15}" stroke="${c}" stroke-width="6"/>`;
  const agá = (x, y, c) => `<path d="M${x - 12} ${y - 16} V${y + 16} M${x + 12} ${y - 16} V${y + 16} M${x - 12} ${y} H${x + 12}" stroke="${c}" stroke-width="5" fill="none"/>`;
  const perigo = (x, y) => `<circle cx="${x}" cy="${y - 12}" r="10" fill="#111"/><circle cx="${x}" cy="${y + 12}" r="10" fill="#111"/><path d="M${x - 5} ${y - 12} H${x + 5} M${x} ${y - 17} V${y - 7} M${x - 5} ${y + 12} H${x + 5} M${x} ${y + 7} V${y + 17}" stroke="#fff" stroke-width="2.5"/>`;
  const ipsilon = (x, y, c) => `<path d="M${x} ${y + 18} V${y} L${x - 14} ${y - 16} M${x} ${y} L${x + 12} ${y - 16}" stroke="${c}" stroke-width="5" fill="none"/>`;
  return svg(384, 112, "Placas do balizamento fluvial", `
    ${placa(12, quad, ["navegar junto", "a esta margem"])}${placa(88, xis, ["mudar de", "margem"])}${placa(164, agá, ["navegar no", "meio do rio"])}
    ${placa(240, perigo, ["perigo", "isolado"])}${placa(316, ipsilon, ["bifurcação", ""], "#111", AMAR)}`);
}

// ---------------------------------------------------------------- navegação
export function figBrisa() {
  const painel = (ox, dia) => {
    const fluxo = dia ? "M30 132 L150 132" : "M150 132 L30 132";
    return `<g transform="translate(${ox} 0)">
      <rect x="0" y="0" width="175" height="170" rx="12" fill="${dia ? "#cfe8fb" : "#0b1d33"}"/>
      <rect x="0" y="140" width="88" height="30" fill="${AGUA}"/><path d="M88 140 L88 128 L175 120 L175 170 L88 170 Z" fill="#b08a5a"/>
      <text x="150" y="56" font-size="24" text-anchor="middle">${dia ? "☀️" : "🌙"}</text>
      <text x="10" y="22" class="sv" fill="${dia ? "#12233d" : "#e8eef8"}">${dia ? "DIA: brisa marítima" : "NOITE: terral"}</text>
      <text x="20" y="162" class="sv2" fill="#12233d">mar</text><text x="130" y="162" class="sv2" fill="#fff">terra</text>
      <path d="${fluxo}" stroke="${dia ? AZUL : "#ffd27a"}" stroke-width="4" stroke-dasharray="14 8" fill="none">
        <animate attributeName="stroke-dashoffset" from="44" to="0" dur="1.2s" repeatCount="indefinite"/></path>
      ${dia ? seta(140, 132, 158, 132, AZUL, false, 4) : seta(40, 132, 22, 132, "#ffd27a", false, 4)}
      ${dia ? seta(150, 120, 150, 98, LARANJA, false, 3) : seta(40, 128, 40, 100, LARANJA, false, 3)}
      <text x="${dia ? 46 : 92}" y="${dia ? 124 : 124}" class="sv2" fill="${dia ? "#12233d" : "#e8eef8"}">vento</text>
      <text x="88" y="74" text-anchor="middle" class="sv2" fill="${dia ? "#12233d" : "#e8eef8"}">${dia ? "terra mais quente:" : "mar mais quente:"}</text><text x="88" y="90" text-anchor="middle" class="sv2" fill="${dia ? "#12233d" : "#e8eef8"}">o ar sobe ali</text>
    </g>`;
  };
  return svg(360, 170, "Brisa marítima de dia (do mar para a terra) e terral à noite (da terra para o mar)", painel(0, true) + painel(185, false));
}

export function figMare() {
  let onda = "M20 70";
  for (let x = 20; x <= 340; x += 4) onda += ` L${x} ${r1(70 - 40 * Math.sin((x - 20) / 320 * 4 * Math.PI))}`;
  const astro = (ox, titulo, luaX, luaY) => `<g transform="translate(${ox} 150)">
      <rect x="0" y="0" width="170" height="100" rx="12" fill="var(--casco)"/>
      <text x="85" y="18" text-anchor="middle" class="sv">${titulo}</text>
      <text x="14" y="74" font-size="22">☀️</text><circle cx="95" cy="66" r="12" fill="${AZUL}"/><text x="${luaX}" y="${luaY}" font-size="16">🌕</text>
      <line x1="40" y1="66" x2="83" y2="66" stroke="var(--mut)" stroke-dasharray="3 3"/><line x1="95" y1="66" x2="${luaX + 8}" y2="${luaY - 6}" stroke="var(--mut)" stroke-dasharray="3 3"/>
    </g>`;
  return svg(360, 254, "Curva de maré e posições do Sol e da Lua na sizígia e na quadratura", `
    <line x1="20" y1="70" x2="340" y2="70" stroke="var(--mut)" stroke-dasharray="3 3"/>
    <path d="${onda}" fill="none" stroke="${AZUL}" stroke-width="3"/>
    <text x="64" y="22" class="sv" fill="${AZUL}">preamar</text><text x="140" y="126" class="sv" fill="${AZUL}">baixa-mar</text>
    ${seta(100, 30, 100, 110, LARANJA, true)}<text x="94" y="96" text-anchor="end" class="sv2" fill="${LARANJA}">amplitude</text>
    <text x="128" y="30" class="sv2">enchente ↗</text><text x="236" y="100" class="sv2">vazante ↘</text>
    <text x="250" y="146" text-anchor="middle" class="sv2">≈ 6 h entre a preamar e a baixa-mar</text>
    ${astro(0, "Sizígia: maré maior", 136, 72)}${astro(190, "Quadratura: maré menor", 87, 48)}`);
}

export function figBandeiras() {
  const ban = (x, corpo, nome, sig) => `<g transform="translate(${x} 10)">${corpo}<rect x="0" y="0" width="80" height="54" fill="none" stroke="var(--tx)" stroke-width="1"/>
    <text x="40" y="74" text-anchor="middle" class="sv">${nome}</text><text x="40" y="90" text-anchor="middle" class="sv2">${sig}</text></g>`;
  return svg(370, 104, "Bandeiras A (mergulhador), O (homem ao mar) e B (carga perigosa)", `
    ${ban(30, `<rect width="40" height="54" fill="#fff"/><polygon points="40,0 80,0 62,27 80,54 40,54" fill="${AZUL}"/>`, "A (Alfa)", "mergulhador na água")}
    ${ban(150, `<polygon points="0,0 80,54 0,54" fill="${AMAR}"/><polygon points="0,0 80,0 80,54" fill="${VERM}"/>`, "O (Oscar)", "homem ao mar")}
    ${ban(270, `<polygon points="0,0 80,0 62,27 80,54 0,54" fill="${VERM}"/>`, "B (Bravo)", "carga perigosa")}`);
}

// ---------------------------------------------------------------- incêndio
export function figMetodos() {
  const tri = (ox, falta, nome, tira) => {
    const L = `M${ox + 15} 100 L${ox + 60} 22`, Rr = `M${ox + 60} 22 L${ox + 105} 100`, B = `M${ox + 105} 100 L${ox + 15} 100`;
    const lado = (d, k) => `<path d="${d}" stroke="${k === falta ? "var(--mut)" : "#d9480f"}" stroke-width="5" ${k === falta ? 'stroke-dasharray="4 5" opacity=".6"' : ""} fill="none"/>`;
    return `${lado(L, "calor")}${lado(Rr, "oxigênio")}${lado(B, "combustível")}
      <text x="${ox + 60}" y="80" text-anchor="middle" font-size="20" opacity=".35">🔥</text>
      ${(() => { const [mx, my] = falta === "calor" ? [ox + 37, 61] : falta === "oxigênio" ? [ox + 83, 61] : [ox + 60, 100];
        return `<circle cx="${mx}" cy="${my}" r="10" fill="var(--card)" stroke="${VERM}" stroke-width="2"/><path d="M${mx - 5} ${my - 5} L${mx + 5} ${my + 5} M${mx + 5} ${my - 5} L${mx - 5} ${my + 5}" stroke="${VERM}" stroke-width="2.5"/>`; })()}
      <text x="${ox + 60}" y="122" text-anchor="middle" class="sv">${nome}</text><text x="${ox + 60}" y="138" text-anchor="middle" class="sv2">tira o ${tira}</text>`;
  };
  return svg(360, 146, "Métodos de extinção: resfriamento, abafamento e isolamento", `
    ${tri(0, "calor", "Resfriamento", "calor (água)")}${tri(120, "oxigênio", "Abafamento", "oxigênio")}${tri(240, "combustível", "Isolamento", "combustível")}`);
}

export function figCalor() {
  return svg(360, 138, "Transmissão de calor: condução, convecção e irradiação", `
    <rect x="10" y="50" width="100" height="12" rx="3" fill="url(#fq-grad)"/>
    <defs><linearGradient id="fq-grad"><stop offset="0" stop-color="#ff4d1a"/><stop offset="1" stop-color="#9aa7b8"/></linearGradient></defs>
    <text x="10" y="88" font-size="20">🔥</text>
    <text x="60" y="112" text-anchor="middle" class="sv">condução</text><text x="60" y="130" text-anchor="middle" class="sv2">pelo contato</text>
    <text x="168" y="90" font-size="18">🔥</text>
    ${[160, 180, 200].map((x) => `<path d="M${x} 74 q8 -10 0 -20 q-8 -10 0 -20 q8 -10 0 -18" fill="none" stroke="${LARANJA}" stroke-width="2.5"><animate attributeName="opacity" values=".3;1;.3" dur="1.6s" repeatCount="indefinite"/></path>`).join("")}
    <text x="180" y="112" text-anchor="middle" class="sv">convecção</text><text x="180" y="130" text-anchor="middle" class="sv2">o ar quente sobe</text>
    <text x="256" y="66" font-size="24">☀️</text>
    ${[-20, 0, 20].map((d) => seta(290, 58 + d / 2, 340, 58 + d, AMAR, false, 2)).join("")}
    <text x="300" y="112" text-anchor="middle" class="sv">irradiação</text><text x="300" y="130" text-anchor="middle" class="sv2">ondas, sem contato</text>`);
}

// ---------------------------------------------------------------- sobrevivência
export function figBoutakow() {
  const rota = "M150 280 L150 180 C150 150 164 128 196 114 C246 92 256 40 212 26 C170 12 150 44 150 90 L150 172";
  return svg(320, 300, "Curva de Boutakow: guina 70°, leme todo ao contrário e volta no rumo oposto sobre a esteira", `
    <rect x="0" y="0" width="320" height="300" fill="${AGUA}" opacity=".2"/>
    <path d="${rota}" fill="none" stroke="var(--mut)" stroke-width="2" stroke-dasharray="6 5"/>
    <circle cx="150" cy="180" r="6" fill="${LARANJA}"/><text x="92" y="196" class="sv" fill="${LARANJA}">caiu aqui</text>
    <g><path d="M12 0 L-8 -7 L-8 7 Z" fill="${AZUL}" stroke="var(--tx)"/>
      <animateMotion path="${rota}" dur="7s" rotate="auto" repeatCount="indefinite"/></g>
    <text x="206" y="140" class="sv">1. guina 70°</text><text x="206" y="158" class="sv2">para um bordo</text>
    <text x="10" y="30" class="sv">2. leme todo ao contrário</text>
    <text x="10" y="120" class="sv">3. rumo oposto,</text><text x="10" y="138" class="sv2">sobre a própria esteira</text>`);
}

export function figHelp() {
  const PELE = "#f2c7a5", CALCA = "#3b5b8a";
  const frente = (x) => `<circle cx="${x}" cy="40" r="11" fill="${PELE}" stroke="var(--tx)"/>
    <rect x="${x - 14}" y="52" width="28" height="44" rx="8" fill="${LARANJA}" stroke="var(--tx)"/>`;
  return svg(360, 156, "Água fria: posição fetal (HELP) sozinho ou em grupo, abraçados", `
    <g stroke-linecap="round" stroke-linejoin="round" fill="none">
      <rect x="52" y="52" width="28" height="44" rx="8" fill="${LARANJA}" stroke="var(--tx)"/>
      <path d="M74 94 L104 72 L100 108" stroke="${CALCA}" stroke-width="11"/>
      <path d="M68 62 L98 76" stroke="${PELE}" stroke-width="6"/>
    </g>
    <circle cx="66" cy="40" r="11" fill="${PELE}" stroke="var(--tx)"/>
    ${frente(220)}${frente(250)}${frente(280)}
    <path d="M204 70 L296 70" stroke="${PELE}" stroke-width="6" stroke-linecap="round"/>
    <rect x="0" y="58" width="360" height="62" fill="${AGUA}" opacity=".28"/>
    <line x1="0" y1="58" x2="360" y2="58" stroke="${AZUL}" stroke-width="1.5"/>
    <text x="86" y="138" text-anchor="middle" class="sv">encolhido</text><text x="86" y="153" text-anchor="middle" class="sv2">joelhos junto ao peito</text>
    <text x="250" y="138" text-anchor="middle" class="sv">em grupo</text><text x="250" y="153" text-anchor="middle" class="sv2">abraçados, lado a lado</text>
    <text x="180" y="16" text-anchor="middle" class="sv2">poupe calor: não nade à toa e fique de colete</text>`);
}

export function figPirotecnicos() {
  return svg(360, 150, "Sinais de socorro: fumígeno laranja de dia; foguete com paraquedas e facho manual à noite", `
    <rect x="0" y="0" width="116" height="150" rx="12" fill="#cfe8fb"/>
    ${[0, 1, 2].map((i) => `<circle cx="${56 + i * 6}" cy="${80 - i * 22}" r="${14 + i * 4}" fill="${LARANJA}" opacity=".75"><animate attributeName="cy" values="${84 - i * 22};${74 - i * 22};${84 - i * 22}" dur="2.4s" repeatCount="indefinite"/></circle>`).join("")}
    <rect x="48" y="94" width="16" height="26" rx="3" fill="#444"/>
    <text x="58" y="138" text-anchor="middle" class="sv" fill="#12233d">fumígeno (dia)</text>
    <rect x="122" y="0" width="238" height="150" rx="12" fill="#0b1d33"/>
    <text x="240" y="18" text-anchor="middle" class="sv2" fill="#9fb0c8">NOITE</text><path d="M160 40 Q184 14 208 40 Z" fill="#e8eef8" opacity=".9"/><line x1="160" y1="40" x2="184" y2="70" stroke="#e8eef8"/><line x1="208" y1="40" x2="184" y2="70" stroke="#e8eef8"/>
    <circle cx="184" cy="74" r="7" fill="#ff4d4d" style="filter:drop-shadow(0 0 8px #ff4d4d)"><animate attributeName="opacity" values="1;.5;1" dur=".8s" repeatCount="indefinite"/></circle>
    <text x="184" y="118" text-anchor="middle" class="sv" fill="#e8eef8">foguete com</text><text x="184" y="136" text-anchor="middle" class="sv" fill="#e8eef8">paraquedas</text>
    <rect x="286" y="70" width="10" height="40" rx="2" fill="#aaa"/>
    <circle cx="291" cy="62" r="10" fill="#ff4d4d" style="filter:drop-shadow(0 0 10px #ff4d4d)"><animate attributeName="r" values="9;12;9" dur=".5s" repeatCount="indefinite"/></circle>
    <text x="291" y="132" text-anchor="middle" class="sv" fill="#e8eef8">facho manual</text>`);
}

// ---------------------------------------------------------------- primeiros socorros
export function figRCP() {
  const anim = `<animateTransform attributeName="transform" type="translate" values="0 0;0 7;0 0" dur=".55s" repeatCount="indefinite"/>`;
  return svg(300, 236, "RCP: mãos no centro do peito, braços esticados, 100 a 120 compressões por minuto", `
    <line x1="10" y1="140" x2="290" y2="140" stroke="var(--mut)" stroke-width="2"/>
    <path d="M150 100 L184 128 L150 136" fill="none" stroke="#2b6a3a" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <g>${anim}
      <circle cx="118" cy="24" r="12" fill="#f2c7a5" stroke="var(--tx)"/>
      <path d="M106 38 L132 38 L162 96 L140 104 Z" fill="${VERDE}" stroke="var(--tx)"/>
      <line x1="116" y1="44" x2="116" y2="104" stroke="#f2c7a5" stroke-width="7" stroke-linecap="round"/>
    </g>
    <circle cx="50" cy="116" r="14" fill="#f2c7a5" stroke="var(--tx)"/>
    <rect x="64" y="108" width="190" height="28" rx="12" fill="#6b8ec2" stroke="var(--tx)"/>
    <g>${anim}<rect x="104" y="100" width="24" height="9" rx="3" fill="#f2c7a5" stroke="var(--tx)"/></g>
    <text x="150" y="168" text-anchor="middle" class="sv">100 a 120 compressões por minuto</text>
    <text x="150" y="188" text-anchor="middle" class="sv2">mãos no centro do peito, braços esticados</text>
    <text x="150" y="206" text-anchor="middle" class="sv2">30 compressões : 2 ventilações</text>
    <text x="150" y="224" text-anchor="middle" class="sv2">(as ventilações, só se souber fazer)</text>`);
}

export function figLateral() {
  const PELE = "#f2c7a5", CALCA = "#3b5b8a";
  return svg(340, 168, "Posição lateral de segurança, vista de cima", `
    <g stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="M96 64 L96 30" stroke="${PELE}" stroke-width="9"/>
      <path d="M190 64 L300 64" stroke="${CALCA}" stroke-width="15"/>
      <path d="M80 70 L192 70" stroke="#6b8ec2" stroke-width="28"/>
      <path d="M190 78 L226 116 L284 116" stroke="#2b4a78" stroke-width="15"/>
      <path d="M104 80 L100 108 L66 90" stroke="${PELE}" stroke-width="9"/>
    </g>
    <circle cx="58" cy="72" r="16" fill="${PELE}" stroke="var(--tx)"/>
    <path d="M50 86 q8 6 16 0" stroke="var(--tx)" stroke-width="1.5" fill="none"/>
    <text x="206" y="144" class="sv2">perna de cima dobrada</text>
    <text x="8" y="134" class="sv2">mão sob o rosto,</text><text x="8" y="149" class="sv2">boca virada p/ baixo</text>
    <text x="170" y="16" text-anchor="middle" class="sv">vítima que respira, mas está desacordada</text>
    <text x="170" y="164" text-anchor="middle" class="sv2">vista de cima</text>`);
}

export function figQueimadura() {
  const camadas = (ox) => `<g transform="translate(${ox} 36)">
    <rect x="0" y="0" width="88" height="12" fill="#f4c9a8"/><rect x="0" y="12" width="88" height="34" fill="#e7a98c"/><rect x="0" y="46" width="88" height="40" fill="#f3e3b5"/></g>`;
  return svg(370, 166, "Queimaduras: 1º grau atinge a superfície, 2º grau forma bolhas, 3º grau destrói tecidos profundos", `
    ${camadas(4)}${camadas(102)}${camadas(200)}
    <rect x="4" y="36" width="88" height="12" fill="${VERM}" opacity=".55"/>
    <rect x="102" y="36" width="88" height="30" fill="${VERM}" opacity=".5"/><path d="M120 37 Q140 16 160 37 Z" fill="#fff5c8" stroke="#c9a04a"/>
    <rect x="200" y="36" width="88" height="70" fill="#3a2a22" opacity=".8"/>
    <text x="294" y="46" class="sv2">epiderme</text><text x="294" y="68" class="sv2">derme</text><text x="294" y="106" class="sv2">gordura</text>
    <text x="48" y="140" text-anchor="middle" class="sv">1º grau</text><text x="48" y="157" text-anchor="middle" class="sv2">vermelhidão</text>
    <text x="146" y="140" text-anchor="middle" class="sv">2º grau</text><text x="146" y="157" text-anchor="middle" class="sv2">bolhas</text>
    <text x="244" y="140" text-anchor="middle" class="sv">3º grau</text><text x="244" y="157" text-anchor="middle" class="sv2">tecido destruído</text>
    <text x="4" y="14" class="sv2">pele em corte</text>`);
}

// ---------------------------------------------------------------- legislação
export function figPraia() {
  return svg(360, 230, "Na praia: remo e vela a partir de 100 m da arrebentação, motor a partir de 200 m; chegue na perpendicular a até 3 nós", `
    <rect x="0" y="0" width="360" height="190" fill="${AGUA}" opacity=".3"/>
    <rect x="0" y="190" width="360" height="40" fill="#e8d3a0"/><text x="10" y="216" class="sv2" fill="#5b4a2a">PRAIA</text>
    <path d="M0 182 q15 -6 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="#fff" stroke-width="3"/>
    <text x="200" y="176" class="sv2">linha de base (arrebentação)</text>
    <line x1="0" y1="122" x2="360" y2="122" stroke="${VERDE}" stroke-width="2" stroke-dasharray="6 4"/><text x="8" y="116" class="sv" fill="${VERDE}">100 m: remo e vela, daqui para fora</text>
    <line x1="0" y1="60" x2="360" y2="60" stroke="${VERM}" stroke-width="2" stroke-dasharray="6 4"/><text x="8" y="54" class="sv" fill="${VERM}">200 m: motor, daqui para fora</text>
    <g>${barco(0, 0, 180, .8, LARANJA)}<animateMotion path="M322 34 L322 170" dur="6s" repeatCount="indefinite"/></g>
    <text x="160" y="78" class="sv2">chegar ou sair:</text><text x="160" y="95" class="sv2">perpendicular, até 3 nós</text>`);
}

export function figAreas() {
  return svg(380, 170, "Áreas de navegação: interior (Arrais), costeira até 20 milhas (Mestre), oceânica (Capitão)", `
    <rect x="0" y="0" width="380" height="170" fill="${AGUA}" opacity=".15"/>
    <rect x="120" y="0" width="140" height="170" fill="${AGUA}" opacity=".25"/><rect x="260" y="0" width="120" height="170" fill="${AZUL}" opacity=".3"/>
    <path d="M0 0 L110 0 Q126 40 104 70 Q90 88 112 110 Q128 140 104 170 L0 170 Z" fill="#b9c99a"/>
    <path d="M110 78 Q70 84 40 70 Q20 62 6 72" fill="none" stroke="${AGUA}" stroke-width="10" stroke-linecap="round"/>
    <text x="14" y="104" class="sv" fill="#26381a">INTERIOR</text><text x="14" y="120" class="sv2" fill="#26381a">rios, lagos, baías</text>
    <text x="14" y="140" class="sv" fill="${LARANJA}">Arrais</text>
    <text x="130" y="30" class="sv">COSTEIRA</text><text x="130" y="46" class="sv2">até 20 milhas</text><text x="130" y="64" class="sv" fill="${LARANJA}">Mestre</text>
    ${seta(116, 150, 258, 150, "var(--tx)", true)}<text x="160" y="142" class="sv2">20 milhas</text>
    <text x="270" y="30" class="sv">OCEÂNICA</text><text x="270" y="46" class="sv2">sem limite</text><text x="270" y="64" class="sv" fill="${LARANJA}">Capitão</text>`);
}
