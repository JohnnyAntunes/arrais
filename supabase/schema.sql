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

-- ============ Códigos de cortesia e de teste ============
-- tipo 'cortesia': soma as horas ao acesso (ex.: 2160 h = 90 dias). Para turmas, parceiros, brindes.
-- tipo 'teste': libera por algumas horas (ex.: 24 h); cada conta só usa UM código de teste na vida,
--               e ele não encurta nem soma em cima de um acesso que já está valendo.
-- Ninguém lê estas tabelas pelo site: o resgate passa só pela função resgatar_codigo, que confere tudo.
create table if not exists public.codigos (
  codigo     text primary key,                       -- sempre em MAIÚSCULAS
  tipo       text not null default 'cortesia' check (tipo in ('cortesia', 'teste')),
  horas      int  not null check (horas > 0),
  usos_max   int  not null default 1,
  usos       int  not null default 0,
  valido_ate timestamptz,                            -- depois disso o código não vale mais (vazio = sem prazo)
  ativo      boolean not null default true,
  nota       text,
  criado_em  timestamptz not null default now()
);
create table if not exists public.resgates (
  codigo    text references public.codigos on delete cascade,
  user_id   uuid references auth.users on delete cascade,
  tipo      text,
  em        timestamptz not null default now(),
  expira_em timestamptz,
  primary key (codigo, user_id)
);
alter table public.codigos  enable row level security;
alter table public.resgates enable row level security;
grant all on public.codigos, public.resgates to service_role;

create or replace function public.resgatar_codigo(p_codigo text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare c public.codigos; uid uuid := auth.uid(); atual timestamptz; novo timestamptz;
begin
  if uid is null then return jsonb_build_object('ok', false, 'erro', 'Entre com seu e-mail primeiro.'); end if;
  select * into c from public.codigos where codigo = upper(trim(p_codigo)) for update;
  if not found or not c.ativo or (c.valido_ate is not null and c.valido_ate < now()) then return jsonb_build_object('ok', false, 'erro', 'Código inválido ou vencido.'); end if;
  if exists (select 1 from public.resgates where codigo = c.codigo and user_id = uid) then return jsonb_build_object('ok', false, 'erro', 'Você já usou este código.'); end if;
  if c.tipo = 'teste' and exists (select 1 from public.resgates where user_id = uid and tipo = 'teste') then return jsonb_build_object('ok', false, 'erro', 'Esta conta já usou um código de teste.'); end if;
  if c.usos >= c.usos_max then return jsonb_build_object('ok', false, 'erro', 'Este código já atingiu o limite de usos.'); end if;
  select expira_em into atual from public.acessos where user_id = uid;
  if c.tipo = 'teste' then novo := greatest(coalesce(atual, now()), now() + make_interval(hours => c.horas));
  else novo := greatest(coalesce(atual, now()), now()) + make_interval(hours => c.horas); end if;
  insert into public.acessos (user_id, expira_em) values (uid, novo) on conflict (user_id) do update set expira_em = excluded.expira_em, atualizado_em = now();
  update public.codigos set usos = usos + 1 where codigo = c.codigo;
  insert into public.resgates (codigo, user_id, tipo, expira_em) values (c.codigo, uid, c.tipo, novo);
  return jsonb_build_object('ok', true, 'tipo', c.tipo, 'expira_em', novo);
end $$;
revoke all on function public.resgatar_codigo(text) from public, anon;
grant execute on function public.resgatar_codigo(text) to authenticated;

-- Criar códigos (rode no SQL Editor; troque os valores):
--   cortesia de 90 dias para uma turma de 30, válida até 31/03/2027:
--   insert into public.codigos (codigo, tipo, horas, usos_max, valido_ate, nota)
--     values ('TURMA-MARCO', 'cortesia', 2160, 30, '2027-03-31 23:59-03', 'Turma de março');
--   teste de 24 horas, até 100 pessoas:
--   insert into public.codigos (codigo, tipo, horas, usos_max, nota) values ('TESTE24', 'teste', 24, 100, 'Divulgação');
-- Desativar:  update public.codigos set ativo = false where codigo = 'TURMA-MARCO';
-- Ver usos:   select codigo, tipo, horas, usos, usos_max, valido_ate, ativo from public.codigos;
-- Link pronto para mandar: https://johnnyantunes.github.io/arrais/#/plano/TURMA-MARCO

-- Para liberar o acesso de alguém à mão (cortesia, teste), troque o e-mail e rode:
-- insert into public.acessos (user_id, expira_em)
--   select id, now() + interval '90 days' from auth.users where email = 'aluno@exemplo.com'
--   on conflict (user_id) do update set expira_em = excluded.expira_em, atualizado_em = now();
