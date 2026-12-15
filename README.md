# ArraisFácil: curso e simulados para Arrais-Amador

Site estático para estudar para a habilitação de **Arrais-Amador** (Marinha do Brasil):

- **Curso**: 9 módulos com macetes, figuras interativas (luzes de navegação, boias, manobras do RIPEAM e apitos com som), mini-quiz no fim de cada módulo, flashcards e glossário.
- **Simulado**: modos por tema, aleatório, **prova oficial** (40 questões, 2 h, aprovação com 50%), revisão inteligente (repetição espaçada), caderno de erros e favoritas.
- **Leitura em voz alta**: no curso, o botão 🔊 lê seção por seção e segue sozinho para o próximo módulo. No simulado, o **modo automático com voz** lê a pergunta e as alternativas, espera alguns segundos (ajustáveis), revela a resposta com a explicação e passa para a próxima. Se você tocar numa alternativa durante a contagem, ela conta como sua resposta. Usa a voz do próprio navegador, sem custo; o botão 🗣 no player escolhe a voz (★ = voz natural). No Microsoft Edge há vozes neurais bem mais naturais (Francisca, Thalita, Antonio).
- **578 questões** com gabarito, extraídas do material da pasta `simu arrais` (questionários DPC, simulados S1–S4, os simulados de Arrais-Amador 1, 2 e 3 e os `simu 1–4.pdf`), mais 34 dos simulados em vídeo do canal capitaoamador (`tools/questoes_video.json`: pergunta, resposta e letra do vídeo, alternativas erradas escritas pelo site). Nos `simu N.pdf` não há gabarito escrito: a resposta vem dos destaques da página (verde = resposta certa quando o aluno errou; senão, a amarela marcada). Questões sem destaque pegam o gabarito da mesma pergunta em outra fonte ou de `GABARITO_MANUAL` no extrator. Três gabaritos errados foram corrigidos (três esferas = encalhada; luzes de bordo = setorizadas; desatracar com corrente pela proa = spring de popa), e as quase-duplicatas foram fundidas. Todas as questões foram revisadas: os erros de digitação e de redação das fontes são corrigidos por `tools/correcoes_texto.py`, outros gabaritos antigos foram corrigidos (homem ao mar; velocidade acima da permitida; vela x sem governo) e as questões incoerentes ou desatualizadas ficam marcadas para revisão, fora da prova oficial. O banco e o curso seguem o programa da prova (NORMAM-211, Anexo 5-A, item 3.1). As questões de carta náutica e navegação, que são do programa do Mestre-Amador, e as de norma revogada (RTM, códigos D-2-j) foram excluídas (`EXCLUIR` no extrator; lista em `../avaliacao_fora_do_programa.md`).
- Curso complementado com a **apostila ENAG** e o aulão de reforço: estabilidade (empuxo, G e C, superfície livre, alquebramento), tipos de âncora, lampejos, placas do balizamento fluvial, Beaufort, nuvens, umidade, METAREA V, GNSS, VHF/DSC/ANATEL, curvas de Williamson, Boutakow e Anderson, ração de água da balsa, XABCDE, convulsão, engasgo, intoxicação, picadas, medidas administrativas e o hidrojato da moto aquática.
- Curso conferido com o programa oficial da prova (Anexo 5-A da NORMAM-211): ganhou nós e voltas, preparação para navegar (regra dos terços, plano de navegação, Boletim ao Mar), noções de vela, trabalho na carta náutica (latitude, longitude, escala, declinação e desvio), curva e tábua de marés, canais de trabalho do VHF, sinais de perigo, luzes especiais, prevenção e uso do extintor, torniquete, imobilização, perigos nos rios e interrupção da singradura.
- Funciona no celular e offline (PWA instalável). O progresso fica salvo no `localStorage`, sem login e sem servidor.

> Material de estudo **não oficial**. Confira sempre a NORMAM-211/DPC vigente.
>
> Conteúdo de legislação conferido com a **NORMAM-211/DPC** (Portaria DPC/DGN/MB nº 197, de 23/01/2026, e Rev. 1 de 27/02/2026) e a **NORMAM-212/DPC** (Portaria nº 198, de 23/01/2026). As questões antigas que contrariam a norma atual estão marcadas com `revisar` (ficam fora da prova) e têm uma nota explicando o que mudou.

## Rodar localmente

```powershell
python -m http.server 8765
```
Depois abra http://localhost:8765. Abrir o `index.html` direto pelo Explorer não funciona, porque o navegador bloqueia o carregamento dos arquivos JSON.

## Publicar grátis no GitHub Pages

1. Crie uma conta em https://github.com, se ainda não tiver.
2. Crie um repositório **público** (ex.: `arrais`) em *New repository*.
3. Envie o conteúdo **desta pasta** (`site/`) para o repositório:
   ```powershell
   git init
   git add .
   git commit -m "Site Arrais"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/arrais.git
   git push -u origin main
   ```
   Também dá para arrastar os arquivos na página do repositório, em *Add file › Upload files*.
4. No repositório, vá em **Settings › Pages**. Em *Source*, escolha **Deploy from a branch**, depois o ramo **main** e a pasta **/ (root)**.
5. Em 1 ou 2 minutos o site fica no ar em `https://SEU-USUARIO.github.io/arrais/`. Cada novo push publica de novo automaticamente.

**Publicado em:** https://johnnyantunes.github.io/arrais/

Alternativas gratuitas: Cloudflare Pages ou Netlify. Basta arrastar a pasta `site/` no painel deles (não há build).

## Atualizar as questões

As questões vêm dos arquivos da pasta-mãe (`../cap N.txt`, `../anexo.txt`, `../S1..s5.pdf`). Para regerar:

```powershell
pip install pymupdf
python tools/extrair_questoes.py
```

O script:
- converte os `.txt` (Windows-1252) e junta as linhas quebradas;
- casa o gabarito (`*-resp.txt`) com cada questão pelo número **e** pelo texto;
- lê os PDFs, onde a alternativa correta está em **vermelho**;
- remove as duplicadas, classifica o tema e marca com `revisar` o conteúdo antigo (1996–2002) que pode ter mudado;
- grava `data/questoes.json` e o relatório `tools/relatorio_extracao.txt`.

Ajustes manuais de tema ou de nota ficam em `TEMA_MANUAL` e `REVISAR_MANUAL`, dentro do script.

Depois de mudar qualquer arquivo, troque `VERSAO` em `sw.js` para que quem instalou o app receba a atualização.

## Configurar a prova

`config.json` define o número de questões, o tempo, a nota mínima e a distribuição por tema da prova oficial. Ajuste se a NORMAM mudar.

## Estrutura

```
index.html          página única
css/style.css       visual (claro/escuro, responsivo)
js/app.js           rotas, simulados, resultados, progresso
js/curso.js         conteúdo do curso + dicas usadas como explicação nas questões
js/widgets.js       luzes, boias, apitos e animação do RIPEAM
data/questoes.json  banco completo (só local, fora do GitHub; os alunos pagantes leem do Supabase)
config.json         formato da prova
sw.js, manifest     app instalável / offline
tools/              script de extração
```
