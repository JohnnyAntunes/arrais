/* Plano freemium: login por link no e-mail (Supabase), acesso pago (Mercado Pago) e banco completo.
   Sem biblioteca: fala direto com a API REST do Supabase, para funcionar igual no celular e offline.
   Com config.plano.ativo = false, nada disto entra em ação e o site carrega o banco aberto como antes. */

const K_AUTH = "arrais.auth", K_BANCO = "arrais.banco";
export const P = { ativo: false, configurado: false, completo: false, email: "", expira: null, erro: "", preco: "", dias: 90, offline: false };
let CF = {};

const ler = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } };
const grava = (k, v) => (v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)));
const base = () => CF.supabase_url.replace(/\/$/, "");
const cab = (token) => ({ apikey: CF.supabase_anon_key, "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) });
const urlDoSite = () => location.origin + location.pathname;

/* Volta do link mágico: o Supabase devolve o login no endereço (#access_token=...). Guarda e limpa. */
export function capturaRetorno() {
  const h = location.hash;
  if (h.includes("error_description=")) {
    const p = new URLSearchParams(h.slice(1)); P.erro = (p.get("error_description") || "").replace(/\+/g, " ");
    history.replaceState(null, "", urlDoSite() + "#/plano"); return;
  }
  if (!h.startsWith("#access_token=")) return;
  const p = new URLSearchParams(h.slice(1));
  grava(K_AUTH, { access_token: p.get("access_token"), refresh_token: p.get("refresh_token"), expira: Date.now() + (+p.get("expires_in") || 3600) * 1000 });
  history.replaceState(null, "", urlDoSite() + "#/plano");
}

async function token() {
  const a = ler(K_AUTH); if (!a) return null;
  if (Date.now() < a.expira - 60e3) return a.access_token;
  const r = await fetch(`${base()}/auth/v1/token?grant_type=refresh_token`, { method: "POST", headers: cab(), body: JSON.stringify({ refresh_token: a.refresh_token }) });
  if (!r.ok) { if (r.status === 400 || r.status === 401) grava(K_AUTH, null); return null; }
  const d = await r.json();
  grava(K_AUTH, { access_token: d.access_token, refresh_token: d.refresh_token, expira: Date.now() + d.expires_in * 1000 });
  return d.access_token;
}

/* Carrega as questões: banco completo para quem tem acesso; senão, as grátis. */
export async function carregarQuestoes(cfg) {
  CF = cfg.plano || {};
  // Plano desligado: banco local (só existe na cópia de trabalho; fora do GitHub) ou, sem ele, as grátis.
  if (!CF.ativo) { const r = await fetch("data/questoes.json"); return (r.ok ? r : await fetch("data/questoes-gratis.json")).json(); }
  Object.assign(P, { ativo: true, configurado: !!(CF.supabase_url && CF.supabase_anon_key), preco: CF.preco || "", dias: CF.dias || 90 });
  const gratis = () => fetch("data/questoes-gratis.json").then((r) => r.json());
  if (!P.configurado || !ler(K_AUTH)) return gratis();
  try {
    const t = await token(); if (!t) return gratis();
    const u = await fetch(`${base()}/auth/v1/user`, { headers: cab(t) });
    if (u.ok) P.email = (await u.json()).email || "";
    const ac = await (await fetch(`${base()}/rest/v1/acessos?select=expira_em`, { headers: cab(t) })).json();
    P.expira = ac?.[0]?.expira_em ? new Date(ac[0].expira_em) : null;
    if (!P.expira || P.expira < new Date()) { grava(K_BANCO, null); return gratis(); }
    const r = await fetch(`${base()}/rest/v1/questoes?select=dados&order=id`, { headers: cab(t) });
    if (!r.ok) throw new Error("banco " + r.status);
    const qs = (await r.json()).map((x) => x.dados);
    grava(K_BANCO, { expira: P.expira.getTime(), email: P.email, qs });
    P.completo = true; return qs;
  } catch (e) {
    // Sem internet: usa o banco guardado no aparelho enquanto o acesso estiver valendo.
    const c = ler(K_BANCO);
    if (c && c.expira > Date.now()) { Object.assign(P, { completo: true, offline: true, email: c.email, expira: new Date(c.expira) }); return c.qs; }
    console.warn(e); return gratis();
  }
}

// Erro de rede (sem internet, servidor fora): mensagem em português em vez de "Failed to fetch".
const rede = (p) => p.catch(() => { throw new Error("Sem conexão com o servidor. Verifique a internet e tente de novo."); });

export async function entrar(email) {
  const r = await rede(fetch(`${base()}/auth/v1/otp?redirect_to=${encodeURIComponent(urlDoSite())}`, { method: "POST", headers: cab(), body: JSON.stringify({ email, create_user: true }) }));
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).msg || "Não foi possível enviar o e-mail");
}

export async function pagar() {
  const t = await token(); if (!t) throw new Error("Entre com seu e-mail primeiro");
  const r = await rede(fetch(`${base()}/functions/v1/criar-pagamento`, { method: "POST", headers: cab(t), body: "{}" }));
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.url) throw new Error(d.erro || "Não foi possível abrir o pagamento");
  location.href = d.url;
}

export async function sair() {
  const t = await token().catch(() => null);
  if (t) await fetch(`${base()}/auth/v1/logout`, { method: "POST", headers: cab(t) }).catch(() => {});
  grava(K_AUTH, null); grava(K_BANCO, null);
}

export const logado = () => !!ler(K_AUTH);

/* Códigos de cortesia e de teste: conferidos no Supabase (função resgatar_codigo). */
const K_COD = "arrais.codigo";
export const codigoPendente = (c) => (c === undefined ? ler(K_COD) || "" : grava(K_COD, c ? String(c).trim().toUpperCase() : null));
export async function resgatar(codigo) {
  const t = await token(); if (!t) throw new Error("Entre com seu e-mail primeiro");
  const r = await rede(fetch(`${base()}/rest/v1/rpc/resgatar_codigo`, { method: "POST", headers: cab(t), body: JSON.stringify({ p_codigo: String(codigo).trim() }) }));
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.ok) throw new Error(d.erro || "Não foi possível usar o código");
  grava(K_COD, null);
  return d;
}
