// Cria o checkout do Mercado Pago para o aluno logado e devolve o link de pagamento.
// Segredos (supabase secrets set ...): MP_ACCESS_TOKEN, PRECO (ex.: 29.90), DIAS (ex.: 90), SITE_URL.
// SUPABASE_URL e SUPABASE_ANON_KEY já vêm do próprio Supabase.

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (d: unknown, status = 200) =>
  new Response(JSON.stringify(d), { status, headers: { ...CORS, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ erro: "método não permitido" }, 405);

  // Quem está pedindo? O token do login vem no cabeçalho Authorization.
  const auth = req.headers.get("Authorization") ?? "";
  const u = await fetch(`${Deno.env.get("SUPABASE_URL")}/auth/v1/user`, {
    headers: { Authorization: auth, apikey: Deno.env.get("SUPABASE_ANON_KEY")! },
  });
  if (!u.ok) return json({ erro: "faça login de novo" }, 401);
  const user = await u.json();

  const preco = Number(Deno.env.get("PRECO") ?? "29.90");
  const dias = Number(Deno.env.get("DIAS") ?? "90");
  const site = (Deno.env.get("SITE_URL") ?? "").replace(/\/?$/, "/");
  // Chave de teste (TEST-...): usa o checkout de testes do Mercado Pago e não manda o e-mail real
  // do aluno (o MP recusa misturar conta real com conta de teste).
  // MP_MODO=teste força o checkout de testes (as credenciais de teste novas também começam com APP_USR-).
  const teste = Deno.env.get("MP_MODO") === "teste" || (Deno.env.get("MP_ACCESS_TOKEN") ?? "").startsWith("TEST-");
  const pref = await fetch("https://api.mercadopago.com/checkout/preferences", {
    method: "POST",
    headers: { Authorization: `Bearer ${Deno.env.get("MP_ACCESS_TOKEN")}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      items: [{ title: `ArraisFácil: acesso completo por ${dias} dias`, quantity: 1, unit_price: preco, currency_id: "BRL" }],
      ...(teste ? {} : { payer: { email: user.email } }),
      external_reference: user.id,
      back_urls: { success: `${site}#/plano`, pending: `${site}#/plano`, failure: `${site}#/plano` },
      auto_return: "approved",
      notification_url: `${Deno.env.get("SUPABASE_URL")}/functions/v1/webhook-mp`,
      statement_descriptor: "ARRAISFACIL",
    }),
  });
  const d = await pref.json();
  if (!pref.ok) return json({ erro: "Mercado Pago recusou o pedido", detalhe: d }, 502);
  return json({ url: teste ? d.sandbox_init_point : d.init_point, modo: teste ? "teste" : "producao" });
});
