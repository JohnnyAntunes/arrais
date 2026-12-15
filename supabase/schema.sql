-- ArraisFácil: estrutura do banco no Supabase (rodar uma vez no SQL Editor).
-- Quem pode ler o quê é decidido aqui, no servidor: o site não consegue burlar.

-- Banco completo de questões (conteúdo pago). Carregado com supabase/questoes.sql.
create table if not exists public.questoes (
  id    text primary key,
  dados jsonb not null
);

-- Até quando cada aluno tem acesso ao plano completo.
create table if not exists public.acessos (
  user_id       uuid primary key references auth.users on delete cascade,
  expira_em     timestamptz not null,
  atualizado_em timestamptz not null default now()
);

-- Pagamentos já processados (evita liberar duas vezes o mesmo pagamento).
create table if not exists public.pagamentos (
  id        text primary key,           -- id do pagamento no Mercado Pago
  user_id   uuid references auth.users on delete set null,
  status    text,
  valor     numeric,
  criado_em timestamptz not null default now(),
  bruto     jsonb
);

alter table public.questoes   enable row level security;
alter table public.acessos    enable row level security;
alter table public.pagamentos enable row level security;

-- O aluno logado vê só o próprio acesso.
drop policy if exists "le o proprio acesso" on public.acessos;
create policy "le o proprio acesso" on public.acessos
  for select to authenticated using (user_id = auth.uid());

-- As questões só saem para quem tem acesso válido.
drop policy if exists "questoes para quem tem acesso" on public.questoes;
create policy "questoes para quem tem acesso" on public.questoes
  for select to authenticated
  using (exists (select 1 from public.acessos a where a.user_id = auth.uid() and a.expira_em > now()));

-- pagamentos: nenhuma regra = ninguém lê pelo site; só as funções (com a chave de serviço) escrevem.

-- Permissões da API (o projeto não dá acesso automático a tabelas novas).
-- Mesmo com a permissão, as regras acima (RLS) decidem quais linhas cada um vê.
grant usage on schema public to anon, authenticated, service_role;
grant select on public.questoes, public.acessos to authenticated;
grant all on public.questoes, public.acessos, public.pagamentos to service_role;

-- Para liberar o acesso de alguém à mão (cortesia, teste), troque o e-mail e rode:
-- insert into public.acessos (user_id, expira_em)
--   select id, now() + interval '90 days' from auth.users where email = 'aluno@exemplo.com'
--   on conflict (user_id) do update set expira_em = excluded.expira_em, atualizado_em = now();
