// Leitura em voz alta com a síntese de voz do próprio navegador (Web Speech API), em português do Brasil.
const synth = window.speechSynthesis;
export const suportado = !!(synth && window.SpeechSynthesisUtterance);
export const cfg = { vel: 1, nome: "" }; // nome vazio = escolher a melhor voz automaticamente
let token = 0;

// nota de qualidade: vozes neurais/online soam muito mais naturais que as locais antigas
function nota(v) {
  let n = 0;
  if (/natural|neural|online/i.test(v.name)) n += 30;       // Edge: Francisca, Antonio, Thalita (Natural)
  if (/premium|enhanced|aprimorad|melhorad/i.test(v.name)) n += 25; // Apple: vozes "Premium/Aprimorada"
  if (/google/i.test(v.name)) n += 20;                      // Chrome / Android
  if (/luciana|felipe|fernanda/i.test(v.name)) n += 5;      // Apple padrão
  if (/br/i.test(v.lang)) n += 10;
  if (!v.localService) n += 3;
  return n;
}
export const natural = (v) => nota(v) >= 25;
export function vozes() {
  if (!suportado) return [];
  return synth.getVoices().filter((v) => /^pt/i.test(v.lang)).sort((a, b) => nota(b) - nota(a));
}
function vozAtual() {
  const vs = vozes();
  return (cfg.nome && vs.find((v) => v.name === cfg.nome)) || vs[0] || null;
}
export const nomeVoz = () => vozAtual()?.name || "";
export function aoMudarVozes(f) { if (suportado) synth.addEventListener?.("voiceschanged", f); }

// siglas que soam melhor soletradas ou por extenso
const SIGLAS = { BB: "bombordo", BE: "boreste", CHA: "C H A", VHF: "V H F", MHz: "megahertz", kHz: "quilohertz", SOS: "S O S", GPS: "G P S", AIS: "A I S" };

// adapta abreviações, símbolos e pontuação para a leitura ficar natural e com pausas nos lugares certos
export function falavel(t) {
  return String(t)
    .replace(/\n+/g, ". ")
    .replace(/[\p{Extended_Pictographic}️‍]/gu, " ")
    .replace(/[›»→←•▬●▲■★✓✗⏸▶⏹⏮⏭]/g, ", ")
    .replace(/CO₂/g, "CO2").replace(/≈/g, "cerca de ").replace(/×/g, " vezes ").replace(/±/g, "mais ou menos ")
    .replace(/(\d)\s?%/g, "$1 por cento")
    .replace(/\bkm\/h\b/g, "quilômetros por hora").replace(/(\d)\s?km\b/g, "$1 quilômetros").replace(/(\d)\s?mn\b/gi, "$1 milhas náuticas")
    .replace(/(\d)\s?m\b/g, "$1 metros").replace(/(\d)\s?h\b/g, "$1 horas").replace(/(\d)\s?min\b/g, "$1 minutos").replace(/(\d)\s?s\b/g, "$1 segundos")
    .replace(/(\d+(?:,\d+)?)\s?°\s?C/g, "$1 graus").replace(/(\d+(?:,\d+)?)°/g, "$1 graus")
    .replace(/\bn[º°o]\.?\s?(?=\d)/gi, "número ").replace(/\b(\d+)[ªa]\b/g, "$1ª")
    .replace(/\bp\. ?ex\.:?\s?|\bex\.:?\s?/gi, "por exemplo, ").replace(/\betc\.?/gi, "etcétera").replace(/\bobs\.?:\s?|\bobs\.\s?/gi, "observação: ")
    .replace(/\b[A-Za-z]{2,6}\b/g, (w) => SIGLAS[w] ?? w)
    .replace(/\b([B-DF-HJ-NP-TV-Z]{2,4})\b/g, (w) => w.split("").join(" ")) // siglas sem vogal: soletra
    .replace(/\be\/ou\b/g, "e ou").replace(/(\p{L})\/(\p{L})/gu, "$1 ou $2")
    .replace(/\s[–—-]\s/g, ", ").replace(/[()[\]]/g, ", ").replace(/["“”«»]/g, "")
    .replace(/\.{2,}|…/g, ".")
    .replace(/\s+([,.;:!?])/g, "$1").replace(/,\s*([.;:!?])/g, "$1").replace(/([.;:!?])\s*,/g, "$1")
    .replace(/,(\s*,)+/g, ",").replace(/([.!?])(\s*[.!?])+/g, "$1")
    .replace(/^[\s,.]+/, "").replace(/\s+/g, " ").trim();
}

// divide em frases inteiras de até ~200 caracteres (o Chrome corta falas longas das vozes online)
function pedacos(t) {
  const max = 200, out = [];
  let cur = "";
  const empurra = (f) => { if ((cur + f).length > max && cur) { out.push(cur.trim()); cur = f; } else cur += f; };
  for (const frase of t.match(/[^.!?]+[.!?]*\s*/g) || [t]) {
    if (frase.length <= max) { empurra(frase); continue; }
    for (const parte of frase.match(/[^,;:]+[,;:]*\s*/g) || [frase]) empurra(parte); // frase longa: quebra nas vírgulas
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

// fala o texto; resolve true se terminou, false se foi interrompido.
// Todas as frases entram na fila de uma vez, assim não há silêncio entre uma e outra.
export function falar(texto) {
  if (!suportado) return Promise.resolve(false);
  const meu = token, partes = pedacos(falavel(texto)), voz = vozAtual();
  if (!partes.length) return Promise.resolve(true);
  return new Promise((r) => {
    let fim = false;
    const acaba = (ok) => { if (!fim) { fim = true; r(ok && meu === token); } };
    partes.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p);
      u.lang = voz?.lang || "pt-BR"; if (voz) u.voice = voz; u.rate = cfg.vel; u.pitch = 1;
      u.onerror = () => acaba(false);
      if (i === partes.length - 1) u.onend = () => acaba(true);
      synth.speak(u);
    });
  });
}

// espera ms; resolve false se a leitura foi interrompida no meio
export function esperar(ms) { const meu = token; return new Promise((r) => setTimeout(() => r(meu === token), ms)); }
export const vivo = (t) => t === token;
export const marca = () => token;
export function calar() { token++; if (suportado) synth.cancel(); }
