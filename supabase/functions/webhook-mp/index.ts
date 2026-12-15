// Recebe o aviso do Mercado Pago e, se o pagamento foi aprovado, libera o acesso do aluno.
// Publicar com:  supabase functions deploy webhook-mp --no-verify-jwt   (o Mercado Pago não manda login)
// Segurança: o aviso em si não é confiável; por isso a função consulta o pagamento direto na API do
// Mercado Pago com o MP_ACCESS_TOKEN e só libera se ele estiver "approved".
// Segredos: MP_ACCESS_TOKEN, DIAS. SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY já vêm do Supabase.

const URL_SB = Deno.env.get("SUPABASE_URL")!;
const CHAVE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const rest = (caminho: string, init: RequestInit = {}) =>
  fetch(`${URL_SB}/rest/v1/${caminho}`, {
    ...init,
    headers: { apikey: CHAVE, Authorization: `Bearer ${CHAVE}`, "Content-Type": "application/json", ...(init.headers ?? {}) },
  });

Deno.serve(async (req) => {
  const url = new URL(req.url);
  let corpo: any = {};
  try { corpo = await req.json(); } catch { /* aviso pela URL */ }
  const tipo = corpo.type ?? corpo.topic ?? url.searchParams.get("type") ?? url.searchParams.get("topic");
  const id = corpo.data?.id ?? url.searchParams.get("data.id") ?? url.searchParams.get("id");
  if (tipo !== "payment" || !id) return new Response("ignorado", { status: 200 });

  const r = await fetch(`https://api.mercadopago.com/v1/payments/${id}`, {
    headers: { Authorization: `Bearer ${Deno.env.get("MP_ACCESS_TOKEN")}` },
  });
  if (!r.ok) return new Response("pagamento não encontrado", { status: 200 });
  const p = await r.json();
  const userId: string = p.external_reference ?? "";
  if (!/^[0-9a-f-]{36}$/i.test(userId)) return new Response("sem aluno", { status: 200 });

  // Já processado? Então não libera de novo.
  const ja = await (await rest(`pagamentos?id=eq.${encodeURIComponent(String(p.id))}&select=status`)).json();
  const jaAprovado = Array.isArray(ja) && ja[0]?.status === "approved";
  await rest("pagamentos", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates" },
    body: JSON.stringify({ id: String(p.id), user_id: userId, status: p.status, valor: p.transaction_amount, bruto: p }),
  });
  if (p.status !== "approved" || jaAprovado) return new Response("ok", { status: 200 });

  // Soma os dias a partir de hoje, ou do fim do acesso atual se ainda estiver valendo.
  const dias = Number(Deno.env.get("DIAS") ?? "90");
  const atual = await (await rest(`acessos?user_id=eq.${userId}&select=expira_em`)).json();
  const base = Math.max(Date.now(), atual[0] ? Date.parse(atual[0].expira_em) : 0);
  const expira = new Date(base + dias * 864e5).toISOString();
  await rest("acessos", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates" },
    body: JSON.stringify({ user_id: userId, expira_em: expira, atualizado_em: new Date().toISOString() }),
  });
  return new Response("liberado", { status: 200 });
});
