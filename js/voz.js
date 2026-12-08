// Leitura em voz alta com a síntese de voz do próprio navegador (Web Speech API), em português do Brasil.
const synth = window.speechSynthesis;
export const suportado = !!(synth && window.SpeechSynthesisUtterance);
export const cfg = { vel: 1 };
let voz = null, token = 0;

function escolherVoz() {
  const vs = synth.getVoices().filter((v) => /^pt/i.test(v.lang));
  const br = vs.filter((v) => /br/i.test(v.lang));
  voz = br.find((v) => /natural|online|neural/i.test(v.name)) || br.find((v) => /google/i.test(v.name)) || br[0] || vs[0] || null;
}
if (suportado) { escolherVoz(); synth.addEventListener?.("voiceschanged", escolherVoz); }

// adapta abreviações e símbolos para a leitura ficar natural
export function falavel(t) {
  return String(t)
    .replace(/CO₂/g, "CO2").replace(/≈/g, "cerca de ").replace(/×/g, " vezes ")
    .replace(/(\d)\s?m\b/g, "$1 metros").replace(/(\d)\s?h\b/g, "$1 horas").replace(/(\d)\s?s\b/g, "$1 segundos")
    .replace(/(\d+(?:,\d+)?)\s?°\s?C/g, "$1 graus").replace(/(\d+(?:,\d+)?)°/g, "$1 graus")
    .replace(/\bBB\b/g, "bombordo").replace(/\bBE\b/g, "boreste").replace(/\bCHA\b/g, "C H A")
    .replace(/[›»→←•▬●▲■★✓✗⚠💡🎯📘🔊▶⏸]/g, ", ").replace(/\s*,\s*(,\s*)+/g, ", ")
    .replace(/\s+/g, " ").trim();
}

function pedacos(t) {
  // o Chrome corta falas longas: divide em frases de até ~200 caracteres
  const frases = t.match(/[^.!?;:]+[.!?;:]*\s*/g) || [t], out = [];
  let cur = "";
  for (const f of frases) { if ((cur + f).length > 200 && cur) { out.push(cur); cur = f; } else cur += f; }
  if (cur.trim()) out.push(cur);
  return out;
}

// fala o texto; resolve true se terminou, false se foi interrompido
export async function falar(texto) {
  if (!suportado) return false;
  const meu = token;
  for (const p of pedacos(falavel(texto))) {
    if (meu !== token) return false;
    const ok = await new Promise((r) => {
      const u = new SpeechSynthesisUtterance(p);
      u.lang = "pt-BR"; if (voz) u.voice = voz; u.rate = cfg.vel;
      u.onend = () => r(true); u.onerror = () => r(false);
      synth.speak(u);
    });
    if (!ok || meu !== token) return false;
  }
  return true;
}

// espera ms; resolve false se a leitura foi interrompida no meio
export function esperar(ms) { const meu = token; return new Promise((r) => setTimeout(() => r(meu === token), ms)); }
export const vivo = (t) => t === token;
export const marca = () => token;
export function calar() { token++; if (suportado) synth.cancel(); }
