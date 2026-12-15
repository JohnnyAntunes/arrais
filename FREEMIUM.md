# ArraisFácil: modelo freemium

**O que é grátis:** a matéria do curso e 30 questões fixas (lista `plano.gratis` no `config.json`, sempre na mesma ordem, no modo "Questões grátis"). Todos os outros modos de simulado, as perguntas do curso (teste rápido, tente antes de ver, situações reais, mini-quiz) e os flashcards são do plano completo. No grátis, um anúncio do plano aparece ao entrar no curso e no simulado.

**O que é pago:** as 604 questões, a prova oficial e o modo "Caíram na prova".
- Pagamento único pelo Mercado Pago (Pix ou cartão).
- Dá acesso por 90 dias (3 meses).

**Como funciona por dentro:**
- O login é por um link enviado por e-mail, sem senha. Quem cuida disso é o Supabase, no plano gratuito.
- O banco completo de questões fica no Supabase.
- As regras de segurança do banco só entregam as questões para quem tem acesso válido.
- Quando o pagamento é aprovado, o Mercado Pago avisa uma função do Supabase, e essa função libera o acesso.

Enquanto `plano.ativo` estiver `false` no `config.json`, o site continua todo aberto, como hoje.

---

## Passo a passo (contas e chaves: só você)

### 1. Supabase (gratuito)
1. Crie a conta em https://supabase.com.
2. Crie um **New project** na região **South America (São Paulo)**.
   - Anote a senha do banco num lugar seguro.
3. Em **Project Settings → API**, copie:
   - a **Project URL** (ex.: `https://abcd.supabase.co`);
   - a chave **anon public**.

   Essas duas podem ir para o site, porque são públicas. **Não** copie a `service_role`.
4. Abra o **SQL Editor**, cole o conteúdo de `supabase/schema.sql` e clique em **Run**.
5. Ainda no **SQL Editor**, carregue o banco:
   - rode `python tools/gerar_plano.py`;
   - cole o conteúdo de `supabase/questoes.sql` no editor e clique em **Run**.
   - Esse arquivo é o conteúdo pago: ele **não vai** para o GitHub.
6. Em **Authentication → URL Configuration**:
   - **Site URL**: `https://johnnyantunes.github.io/arrais/`;
   - **Redirect URLs**: adicione o mesmo endereço.
7. (Opcional) Em **Authentication → Email Templates**, traduza o e-mail de "Magic Link".

### 2. Mercado Pago
1. Entre em https://www.mercadopago.com.br/developers e abra **Suas integrações**.
2. Clique em **Criar aplicação** e escolha **Pagamentos online → Checkout Pro**.
3. Copie o **Access Token**. Ele é **secreto**: não mande no chat nem coloque no site.
   - Para testar, use primeiro as **credenciais de teste**.
   - Depois de testado, troque pelas **credenciais de produção**.

### 3. Publicar as funções de pagamento (no terminal, dentro da pasta `site`)
```
npx supabase login
npx supabase link --project-ref SEU_PROJECT_REF
npx supabase secrets set MP_ACCESS_TOKEN=SEU_ACCESS_TOKEN PRECO=29.90 DIAS=90 SITE_URL=https://johnnyantunes.github.io/arrais/
npx supabase functions deploy criar-pagamento
npx supabase functions deploy webhook-mp --no-verify-jwt
```
- O `SEU_PROJECT_REF` é o código que aparece na URL do projeto: `https://SEU_PROJECT_REF.supabase.co`.
- O preço mostrado no site fica em `config.json` (`plano.preco`). O preço cobrado de verdade é o `PRECO` dos segredos, então os dois precisam bater.

**Modo de teste.** Com o segredo `MP_MODO=teste`, o checkout vai para o ambiente de testes do Mercado Pago.
- **Como pagar no teste:** abra o link numa janela anônima, entre com o **comprador de teste** (painel do MP > Suas integrações > ArraisFacil > Contas de teste) e pague com o saldo dele. Se você estiver logado na sua conta real, o MP recusa o pagamento. Se aparecer o erro COW00, clique em "Tentar novamente".
- **Para lançar:** troque `MP_ACCESS_TOKEN` pelo Access Token de **produção** e **apague** o segredo `MP_MODO`.
- **Testado em 15/12/2026:** pagamento aprovado, webhook gravou e o acesso foi estendido por 90 dias, liberando as 604 questões no site.

### 4. Ligar no site (o Claude faz)
Passe a **Project URL** e a chave **anon public**. Com elas:
1. Liga o plano em `config.json`: `ativo: true` e as duas chaves.
2. Tira o banco aberto do site: remove `data/questoes.json` do GitHub e da lista do `sw.js`, e acrescenta o arquivo ao `.gitignore`.
3. Testa: login, pagamento de teste e liberação.
4. Publica.

---

## No dia a dia
- **Banco mudou** (questão nova): o banco completo (`data/questoes.json` e os `tools/questoes_*.json`) fica só no seu computador, fora do GitHub. Rode `python tools/extrair_questoes.py`, depois `python tools/gerar_plano.py`, e cole o `supabase/questoes.sql` no SQL Editor de novo.
- **Liberar alguém à mão** (cortesia, teste): use o comando que está no fim do `supabase/schema.sql`.
- **Códigos de cortesia e de teste**: a pessoa digita o código na página do plano ou abre o link `https://johnnyantunes.github.io/arrais/#/plano/CODIGO`. Se ainda não entrou, o código fica guardado e é usado assim que ela entrar com o e-mail. Quem confere o código é o Supabase, pela função `resgatar_codigo`.
  - **Cortesia** (`tipo 'cortesia'`): soma as horas ao acesso. 2160 h = 90 dias.
  - **Teste** (`tipo 'teste'`): libera por algumas horas, por exemplo 24. Cada conta só usa **um** código de teste, e ele não encurta um acesso que já está valendo.
  - Cada código tem limite de usos (`usos_max`) e, se quiser, uma data final (`valido_ate`).
  - Os comandos para criar, desativar e ver os usos estão no fim do `supabase/schema.sql`.
  - **Nunca escreva um código de verdade neste repositório**: ele é público. Para ver os códigos, use o SQL Editor.
- **Ver quem pagou**: no Supabase, abra **Table Editor → pagamentos / acessos**.

## Limites e cuidados
- **Questões que já estiveram no GitHub**: o repositório é público, então as versões antigas do `data/questoes.json` continuam no histórico. Para esconder de verdade:
  - deixar o repositório privado (o GitHub Pages em repositório privado exige o GitHub Pro); ou
  - criar um repositório novo, sem esse histórico.
- **E-mails de login no plano gratuito**: o Supabase manda poucos por hora. Com mais alunos, configure um SMTP próprio, por exemplo o Brevo (gratuito), em **Authentication → SMTP Settings**.
- **Projeto pausado**: o Supabase gratuito pausa o projeto depois de uma semana sem nenhum acesso. Com alunos usando, isso não acontece.
- **Taxas**: confira as taxas do Mercado Pago para Pix e cartão no site deles.
