// Conteúdo do curso, escrito para este site (resumo didático; confira sempre a NORMAM-211/DPC vigente).
// Cada módulo corresponde a um "tema" do banco de questões.
// dicas: usadas como explicação no simulado quando o enunciado/alternativa correta contém uma das palavras-chave.

import { figCasco, figLemeHelice, figEstabilidade, figCompasso, figVela, figCabo, figDesatracar, figFundeio, figLuzesEspeciais, figCanal, figCardinais, figPlacasFluviais, figBrisa, figMare, figBandeiras, figMetodos, figCalor, figBoutakow, figHelp, figPirotecnicos, figRCP, figLateral, figQueimadura, figPraia, figAreas } from "./figuras.js";

export const TEMAS = {
  legislacao:    { nome: "Legislação",              icone: "⚖️", cor: "#7c5cff" },
  ripeam:        { nome: "RIPEAM",                  icone: "🚦", cor: "#ff7a1a" },
  balizamento:   { nome: "Balizamento",             icone: "🛟", cor: "#e5484d" },
  marinharia:    { nome: "Marinharia e Manobra",    icone: "⚓", cor: "#1b7fd1" },
  navegacao:     { nome: "Navegação e Meteorologia",icone: "🧭", cor: "#12a594" },
  incendio:      { nome: "Combate a Incêndio",      icone: "🧯", cor: "#d9480f" },
  sobrevivencia: { nome: "Sobrevivência e Salvatagem", icone: "🦺", cor: "#f5a524" },
  socorros:      { nome: "Primeiros Socorros",      icone: "⛑️", cor: "#2f9e44" },
};

export const CURSO = [
  {
    id: "prova", tema: null, titulo: "Como é a prova", resumo: "Formato do exame, o que estudar e como fazer a prova.",
    secoes: [
      { t: "O exame de Arrais-Amador", html: `
        <p>A prova é de <b>múltipla escolha</b>, feita na Capitania, Delegacia ou Agência da Marinha (em papel ou no computador).</p>
        <div class="kpis"><div><b>40</b><span>questões</span></div><div><b>50%</b><span>para aprovar (20 acertos)</span></div><div><b>2 h</b><span>de duração</span></div></div>
        <p>A nota mínima é 5,0 de 10. O Motonauta faz uma prova menor, de 20 questões e 1h30. Pelo programa oficial (Anexo 5-A da NORMAM-211), os temas cobrados são estes:</p>
        <ul><li><b>Legislação</b>: RLESTA e NORMAM-211 (categorias, áreas, equipamentos, infrações e documentos)</li>
        <li><b>RIPEAM</b>: quem manobra, luzes, marcas e sinais sonoros</li>
        <li><b>Balizamento</b>: as boias e o sistema IALA B</li>
        <li><b>Marinharia e manobra</b>: partes do barco, atracação e fundeio</li>
        <li><b>Segurança</b>: incêndio, pontos de fulgor dos combustíveis, abastecimento, salvatagem e primeiros socorros</li>
        <li><b>Navegação</b>: instrumentos (agulha, GPS, ecobatímetro), meteorologia, tábua de marés e rádio VHF</li>
        <li><b>Estabilidade</b>: distribuição de peso, mau tempo, balanço e caturro</li></ul>` },
      { t: "Documentos para se inscrever", html: `
        <ul><li>Documento oficial com foto e CPF</li><li>Comprovante de residência</li>
        <li>Atestado médico, dispensado para quem apresenta a CNH válida</li><li>Taxa (GRU) paga</li>
        <li>Atestado de treinamento náutico para Arrais-Amador: <b>6 horas</b> numa escola credenciada pela Capitania (<b>2 h de teoria</b> a bordo e <b>4 h de prática</b> conduzindo)</li>
        <li>Quem quer também o <b>Motonauta</b> leva o atestado de treinamento de motonauta e faz só a prova de Arrais</li></ul>
        <p>Idade mínima de 18 anos, saber ler e escrever. Aprovado, você recebe a <b>CHA digital</b> no app gov.br. Confirme sempre as regras com a sua Capitania.</p>` },
      { t: "Estratégia no dia", html: `
        <ol><li><b>Leia a prova inteira antes</b>: às vezes uma questão entrega a resposta de outra.</li>
        <li><b>Elimine</b> as absurdas. Quase sempre sobram duas.</li>
        <li>Desconfie de <i>sempre</i> e <i>nunca</i>, e <b>confira os lados</b>: trocar boreste por bombordo é a pegadinha nº 1.</li>
        <li>Use o tempo todo. Tem gente que reprova por uma questão.</li></ol>`, lembre: "40 questões, 20 acertos aprovam, 2 horas de prova." },
    ],
    dicas: [],
  },
  {
    id: "marinharia", tema: "marinharia", titulo: "Embarcação e Marinharia", resumo: "Partes do barco, leme e hélice, estabilidade, nós e voltas, atracação, fundeio, preparação para sair e noções de vela.",
    secoes: [
      { t: "Direções a bordo", html: `
        <div class="fig">${svgBarcoDirecoes()}</div>
        <p>Tudo é definido <b>olhando da popa para a proa</b>:</p>
        <ul><li><b>Proa</b>: a frente. <b>Popa</b>: a parte de trás.</li>
        <li><b>Boreste (BE)</b>: o lado direito. <b>Bombordo (BB)</b>: o lado esquerdo.</li>
        <li><b>Bochecha</b>: a curva do costado perto da proa. <b>Alheta</b> (ou aleta): perto da popa.</li>
        <li><b>Través</b>: a direção perpendicular ao barco. <b>Meia-nau</b>: o meio do barco.</li></ul>`,
        lembre: "BomBordo = lado do coração, esquerdo e encarnado (vermelho). Boreste = direito e verde. Os bordos são do BARCO, não seus: virar de costas não muda nada." },
      { t: "Casco e medidas", html: `
        <div class="fig">${figCasco()}</div>
        <ul><li><b>Obras vivas</b>: a parte do casco abaixo da linha d'água. <b>Obras mortas</b>: a parte acima.</li>
        <li><b>Calado</b>: da linha d'água até a quilha, o ponto mais baixo.</li>
        <li><b>Borda livre</b>: da linha d'água até o convés.</li>
        <li><b>Pontal</b> = calado + borda livre, a altura total do casco.</li>
        <li><b>Boca</b>: a maior largura. <b>Comprimento</b>: a distância horizontal entre os extremos da proa e da popa.</li>
        <li><b>Deslocamento</b>: o peso da água deslocada pelo barco, igual ao peso do próprio barco. É medido em toneladas.</li>
        <li>Outras partes: <b>quilha</b> (a "espinha" do casco), <b>costado</b> (as laterais), <b>convés</b> (o piso principal) e <b>casco</b>.</li></ul>`,
        lembre: "Embarcou peso: o calado AUMENTA e a borda livre DIMINUI. O pontal nunca muda." },
      { t: "Leme, hélice e governo", html: `
        <div class="fig" data-tente="leme">${figLemeHelice()}</div>
        <p>O <b>leme</b> fica na popa e tem três partes: <b>madre</b> (o eixo), <b>cana</b> (a alavanca) e <b>porta</b> (a chapa dentro d'água).</p>
        <p>Com o barco andando para vante, leme a boreste faz a proa ir para boreste. Um hélice de passo à direita, dando atrás, puxa a popa para bombordo e a proa vai para <b>boreste</b>, lentamente.</p>
        <p><b>Curva de giro</b> é a trajetória que o barco faz com o leme todo para um bordo.</p>
        <ul><li>O <b>leme</b> (de metal ou madeira) dá a direção e mantém o rumo. O <b>hélice</b> tem pás e, girando no eixo ligado ao motor, empurra a água para ré e o barco para vante.</li>
        <li>Mudam a manobra: o tipo e o número de lemes e hélices, o vento, a corrente, o calado e a forma do casco. A <b>temperatura da água</b> não muda.</li>
        <li><b>Efeito do hélice</b> (regra das provas): hélice de passo à direita (gira no sentido <b>horário</b>), com o leme a meio, faz a proa cair <b>para boreste, lentamente</b>. Passo à esquerda (<b>anti-horário</b>): para <b>bombordo</b>, lentamente.</li>
        <li>Quem move o barco para vante ou para ré é o <b>giro do hélice</b>. O leme só dá a direção. <b>Partindo do repouso</b>, hélice de passo direito adiante e <b>leme a bombordo</b>: os dois efeitos se somam e a proa vai para <b>bombordo rapidamente</b>.</li>
        <li><b>Dois hélices</b>: um adiante e o outro atrás fazem o barco girar quase no lugar, com a proa indo para o bordo do hélice que dá atrás. Com os dois para vante, se um gira <b>mais devagar</b>, a proa tende para o bordo do hélice de <b>menor rotação</b>. Para atracar, aproxime-se num ângulo de <b>10° a 20°</b> com o cais, devagar.</li>
        <li>Vantagem dos <b>dois hélices</b>: girando em sentidos opostos, os efeitos de um anulam os do outro e o barco fica <b>só sob a ação do leme</b>.</li></ul>`,
        lembre: "Leme = Madre, Cana e Porta. Haste, cepo e anete são partes da ÂNCORA: é a pegadinha." },
      { t: "Estabilidade", html: `
        <p>O peso deve ficar <b>baixo, preso e bem distribuído</b>. Peso alto ou solto deixa o barco instável.</p>
        <div class="fig" data-tente="compasso">${figCompasso()}</div>
        <ul><li><b>Balanço</b>: o barco oscila de um bordo para o outro. <b>Caturro</b> (arfagem ou cabeceio): a proa e a popa sobem e descem.</li>
        <li><b>Abicado</b>: muito peso na proa (o "bico" afunda).</li><li><b>Derrabado</b>: muito peso na popa (o "rabo" afunda).</li>
        <li>No mau tempo, a pior condição é o <b>mar de través</b>. Para vencer a onda, <b>acelere na subida e alivie antes da descida</b>. Para enfrentar ondas de proa ("capear"), recebê-las a uns 45° da proa.</li>
        <li><b>Pôr à capa</b>: manter a proa chegada ao vento e ao mar, com <b>pouco seguimento</b>, para aguentar o mau tempo.</li>
        <li><b>Banda</b>: o barco inclinado para um bordo. <b>Adriçado</b>: sem inclinação lateral. Divida os pesos entre os bordos.</li>
        <li><b>Alquebramento</b>: muito peso na proa e na popa e pouco no meio; o casco "quebra" no meio sobre a onda. O contrário (peso concentrado a meia-nau) é o <b>contra-alquebramento</b>.</li></ul>
        <div class="fig" data-tente="estabilidade">${figEstabilidade()}</div>
        <p><b>Por que o barco flutua e se endireita:</b></p>
        <ul><li><b>Empuxo</b> (princípio de Arquimedes): a água empurra o casco para cima com força igual ao peso da água deslocada. Por isso o empuxo é igual ao <b>deslocamento</b>.</li>
        <li><b>Centro de gravidade (G)</b>: onde se concentra o peso. <b>Centro de carena (C)</b>: onde atua o empuxo.</li>
        <li>Quando o barco aderna, G e C se afastam e formam o <b>braço de endireitamento</b>, que o traz de volta. Com <b>peso alto</b>, esse braço vira braço de <b>emborcamento</b>.</li>
        <li><b>Altura metacêntrica (GM)</b>: mede a estabilidade inicial. Se o centro de gravidade sobe (a cota <b>KG aumenta</b>), o <b>GM diminui</b> e o barco fica menos estável.</li>
        <li><b>Efeito de superfície livre</b>: tanque pela metade, o líquido corre para o bordo que abaixou e aumenta a inclinação. Mantenha os tanques cheios ou vazios.</li>
        <li>Ao <b>tirar peso</b> de bordo, o calado diminui e a borda livre aumenta.</li></ul>`,
        lembre: "Abicado = bico (proa) pesado. Derrabado = rabo (popa) pesado. Peso alto ou tanque pela metade = barco que vira." },
      { t: "Preparação para navegar", html: `
        <ul><li><b>Previsão do tempo</b>: consulte antes de sair, no app <b>Boletim ao Mar</b> da Marinha ou nos sites da DHN (<b>dhn.mar.mil.br</b>) e do <b>CPTEC/INPE</b>. Com aviso de mau tempo ou frente fria chegando, não saia.</li>
        <li><b>Combustível</b>: use a <b>regra dos terços</b>: 1/3 para ir, 1/3 para voltar e 1/3 de reserva. Confira também óleo, água de refrigeração, bateria e bomba de porão.</li>
        <li><b>Segurança</b>: coletes para todos, boia circular, extintores, luzes de navegação, VHF, âncora com amarra, pirotécnicos (se exigidos), caixa de primeiros socorros e lanterna.</li>
        <li><b>Gêneros e água</b>: leve água potável e comida para a viagem e uma folga para imprevistos.</li>
        <li><b>Lotação e pesos</b>: nunca exceda a lotação nem afunde a marca do limite de carga. Distribua as pessoas e os pesos entre os bordos, embaixo.</li>
        <li><b>Plano de navegação</b>: a rota, os horários de saída e de chegada, os pontos de abrigo e a autonomia. Deixe uma cópia com alguém em terra (marina ou clube) e faça o <b>aviso de saída</b>, que pode ser feito pelo app NAVSEG.</li>
        <li>Antes de dar a partida, <b>ventile o compartimento do motor</b>.</li></ul>`,
        lembre: "Combustível em terços: ida, volta e reserva. Tempo ruim ou frente fria chegando: fique no cais." },
      { t: "Noções de vela", html: `
        <div class="fig">${figVela()}</div>
        <ul><li><b>Barlavento</b>: o lado de onde vem o vento. <b>Sotavento</b>: o lado para onde ele vai.</li>
        <li>Partes: <b>mastro</b>, <b>retranca</b> (a vara horizontal presa ao pé da vela grande), <b>vela grande</b> (atrás do mastro), <b>buja</b> ou genoa (à frente do mastro), <b>quilha ou bolina</b> (a lâmina sob o casco que evita que o barco escorregue de lado e dá estabilidade) e o leme ou a cana do leme.</li>
        <li><b>Orçar</b>: aproximar a proa da direção do vento. <b>Arribar</b>: afastar a proa do vento.</li>
        <li>Rumos em relação ao vento: <b>contravento</b> (ninguém veleja de frente para o vento), <b>bolina</b> (o mais perto possível do vento, uns 45°), <b>través</b> (vento de lado), <b>largo</b> e <b>popa</b> (vento por trás).</li>
        <li><b>Cambar</b> (ou virar por davante): mudar de bordo passando a proa pelo vento. <b>Jaibe</b> (ou virar em roda): mudar de bordo passando a popa pelo vento, que faz a retranca atravessar de repente. Abaixe a cabeça!</li>
        <li>Veleiro com o motor ligado conta como barco a motor no RIPEAM.</li></ul>`,
        lembre: "Orçar = a proa vai para o vento. Arribar = a proa sai do vento." },
      { t: "Cabos de amarração (espias)", html: `
        <div class="fig">${svgEspias()}</div>
        <ul><li><b>Lançantes</b>: saem das pontas e vão para longe. O de proa vai para vante, o de popa para ré.</li>
        <li><b>Springs</b>: cruzam por dentro. O de proa vai para ré, o de popa para vante. Impedem o barco de correr para frente e para trás.</li>
        <li><b>Través</b> (travessa): perpendicular ao cais. Impede o barco de se afastar.</li></ul>
        <p>Onde a <b>amplitude da maré</b> é grande, alguém precisa ajustar as espias, porque o barco sobe e desce.</p>`,
        lembre: "Os 3 cabos principais: lançantes, springs e través. O través ATRAVESSA reto até o cais." },
      { t: "Nós e voltas", html: `
        <p>No cabo, o <b>chicote</b> é a ponta, o <b>seio</b> é a parte curva do meio e o <b>firme</b> é a parte que trabalha (o resto do cabo).</p>
        <div class="fig">${figCabo()}</div>
        <ul><li><b>Lais de guia</b>: faz uma <b>alça fixa</b>, que não corre nem aperta. É o nó do salvamento: passe a alça pelo corpo da pessoa. Desata fácil depois de usado.</li>
        <li><b>Volta do fiel</b>: dois cotes, um dado contra o outro, com os chicotes saindo em sentidos contrários. Prende o cabo num mastro, poste, malagueta ou cunho, e é usada para pendurar as defensas.</li>
        <li><b>Nó direito</b>: emenda dois cabos da <b>mesma bitola</b> (espessura).</li>
        <li><b>Nó de escota</b>: emenda cabos de <b>bitolas diferentes</b>.</li>
        <li><b>Volta redonda com dois cotes</b>: amarra o cabo numa argola, boia ou poste. Aguenta bem e se solta mesmo sob tensão.</li>
        <li><b>Nó de oito</b>: faz um "batente" no chicote para o cabo não escapar do moitão ou do olhal.</li>
        <li><b>Volta de cunho</b>: prende a espia no cunho do barco ou do cais, em forma de 8, terminando com uma volta trincada.</li>
        <li><b>Catau</b>: encurta um cabo sem cortá-lo.</li></ul>`,
        lembre: "Lais de guia = alça que não corre (salvamento). Volta do fiel = prender em poste. Nó direito = mesma bitola. Escota = bitolas diferentes." },
      { t: "Atracar e desatracar", html: `
        <ul><li>A regra geral é aproximar do cais num ângulo de uns <b>45°</b>, com pouca velocidade.</li>
        <li><b>Atracar contra a corrente</b> (ou contra o vento): ela funciona como freio e dá mais controle. Passe um cabo para vante e outro para ré.</li>
        <li><b>Vento ou corrente empurrando para o cais</b> (aproximação a <b>barlavento</b> do cais): chegue <b>paralelo ao cais, com pouco seguimento</b>, e deixe o vento encostar o barco.</li>
        <li><b>Vento ou corrente afastando do cais</b> (aproximação a <b>sotavento</b>): chegue num ângulo de uns <b>45°</b>, passe logo o cabo de proa e use leme e máquina para trazer a popa.</li>
        <li><b>Vento ou corrente paralelos ao cais</b>: aproxime-se <b>contra eles</b>, num ângulo agudo (fechado) com o cais.</li>
        <li><b>Pegar uma boia</b> de amarração: aproxime-se contra o vento ou a corrente que predominar, com <b>pouco seguimento</b>.</li>
        <li><b>Desatracar sem vento e sem corrente</b>: com o <b>leme contrário ao cais</b> e a máquina <b>devagar adiante</b>, largue todas as espias, <b>menos a de ré que diz para vante</b> (o spring de popa). Ela segura a popa enquanto a proa se abre.</li>
        <li><b>Desatracar com vento e corrente pela proa</b>: largue todas as espias, <b>menos a que diz para vante, na popa</b> (o spring de popa), com o <b>leme contrário ao cais</b>. A corrente empurra o barco para ré, o cabo segura a popa e a proa se abre sozinha. Depois, largue o spring e saia devagar.</li>
        <li><b>Com vento e corrente pela popa</b>, é o contrário: fica a espia <b>que diz para ré, na proa</b> (o spring de proa), com o leme <b>na direção do cais</b>. A popa se abre e você sai de ré.</li></ul>
        <div class="fig" data-tente="desatracar">${figDesatracar()}</div>`,
        lembre: "Atraque SEMPRE contra a corrente/vento: o freio é de graça. Para sair, o último cabo a largar é o SPRING DE POPA (a espia de ré que diz para vante)." },
      { t: "Fundeio (ancorar)", html: `
        <div class="fig">${figFundeio()}</div>
        <ul><li><b>Fundear</b>: parar o barco preso ao fundo pela âncora.</li>
        <li><b>Tença</b>: o tipo e a qualidade do fundo. Os melhores são <b>areia ou lama</b>, onde a âncora unha bem.</li>
        <li><b>Filame</b>: o comprimento de amarra largado. No fundeio normal, é de <b>no mínimo 3 vezes a profundidade</b>. Com mau tempo, largue mais.</li>
        <li><b>Garrar</b>: o barco arrasta a âncora pelo fundo.</li>
        <li><b>Suspender</b>: arrancar a âncora e sair do fundeio, com o barco sobre ela e a amarra na vertical ("a pique").</li>
        <li>O peso e o tamanho da âncora dependem do <b>deslocamento e do tamanho</b> do barco. Evite fundear em área exposta a ventos e correntes fortes.</li>
        <li><b>Bom fundeadouro</b>: abrigado de ventos, correntes e ondas, com profundidade adequada, fundo de boa tença e <b>espaço para o barco girar</b> em volta da âncora. Evite lugares onde o giro fica limitado.</li>
        <li><b>Como fundear</b>: aproe ao vento ou à corrente que predominar ("afilar-se"), pare o barco, dê atrás e <b>largue a âncora quando ele começar a cair a ré</b>. Barco com estrutura alta no convés aproa ao vento.</li>
        <li>Com risco de mau tempo ou fundeio demorado, largue amarra de <b>5 vezes a profundidade</b>.</li>
        <li><b>Boia de arinque</b>: fica presa à âncora por um cabo e marca o lugar onde ela está no fundo, o que ajuda a soltá-la se ela prender. A Danforth unha mal em <b>areia dura</b>.</li>
        <li>Tipos de âncora: <b>Danforth</b> (a mais comum no esporte e recreio), Bruce, arado, <b>garateia</b> e fateixa (várias unhas, para fundo de pedra), cogumelo (para poitas). <b>Ancorote</b> é uma âncora pequena, para fundeio rápido ou auxiliar.</li>
        <li><b>Âncora flutuante</b> (drogue): não fundeia. Fica na água para <b>reduzir a deriva</b>, como nas balsas salva-vidas.</li>
        <li><b>Amarra</b>: a corrente ou o cabo que liga a âncora ao paiol da amarra ou ao convés.</li></ul>`,
        lembre: "Tença com T = Terreno. Filame com F = Fio (amarra), no mínimo 3× a profundidade." },
    ],
    dicas: [
      { kw: ["bitolas diferentes", "bitola diferente"], t: "Nó de escota: une cabos de bitolas (grossuras) diferentes." },
      { kw: ["causado diretamente", "giro do hélice", "giro do helice"], t: "Quem move o barco para vante ou ré é o giro do hélice. O leme só dá a direção." },
      { kw: ["partindo do repouso", "bombordo rapidamente"], t: "Partindo do repouso, hélice de passo direito adiante e leme a bombordo: os efeitos se somam, proa para bombordo rapidamente." },
      { kw: ["à capa", "a capa", "proa chegada"], t: "Pôr à capa: proa chegada ao vento, pouco seguimento, para aguentar o mau tempo." },
      { kw: ["metacêntrica", "metacentrica"], t: "KG aumentou (peso mais alto): a altura metacêntrica GM diminui." },
      { kw: ["se anulam", "ponto de vista evolutivo"], t: "Dois hélices em sentidos opostos: os efeitos se anulam e fica só o leme." },
      { kw: ["deslocamento", "água deslocada", "agua deslocada"], t: "Deslocamento: o peso da água deslocada pelo barco, em toneladas." },
      { kw: ["menor rotação", "menor rotacao", "rotação inferior", "rotacao inferior"], t: "Dois hélices para vante: a proa vai para o bordo do hélice de menor rotação." },
      { kw: ["pontos extremos", "distância horizontal", "distancia horizontal"], t: "Comprimento: a distância horizontal entre os extremos da proa e da popa." },
      { kw: ["amplitude de maré", "amplitude de mare", "tensão das espias"], t: "Onde a maré sobe e desce muito, vá folgando e tesando as espias conforme a maré." },
      { kw: ["alheta", "bochecha", "partes curvas do costado"], t: "Bochechas: curvas do costado perto da proa. Alhetas: perto da popa." },
      { kw: ["o que é amarra", "paiol da amarra"], t: "Amarra: a corrente ou o cabo que liga a âncora ao paiol da amarra ou ao convés." },
      { kw: ["anti-horário", "anti horario", "anti-horario"], t: "Pelo gabarito da prova: hélice girando no sentido horário, andando para vante, leva o barco para boreste; no anti-horário, para bombordo. Sempre lentamente." },
      { kw: ["alquebr"], t: "Alquebramento: peso nas extremidades (proa e popa) e pouco no meio. Contra-alquebramento: peso concentrado a meia-nau." },
      { kw: ["empuxo", "arquimedes", "mergulhado num líquido"], t: "Empuxo: a água empurra o casco para cima com força igual ao peso da água deslocada (= deslocamento)." },
      { kw: ["superfície livre", "meia carga", "tanques"], t: "Tanque pela metade aumenta a inclinação (efeito de superfície livre). Tanques cheios ou vazios." },
      { kw: ["retirando peso", "retirar peso"], t: "Tirou peso: o calado diminui e a borda livre aumenta." },
      { kw: ["âncora flutuante", "ancora flutuante", "deriva", "bote salva", "não faz parte", "nao faz parte"], t: "A balsa salva-vidas NÃO leva coletes: cada um já veste o seu. A âncora flutuante FAZ parte da balsa (reduz a deriva)." },
      { kw: ["volta do fiel", "cotes"], t: "Volta do fiel: dois cotes, um contra o outro. Prende o cabo num mastro, malagueta ou cunho." },
      { kw: ["dois hélices", "dois helices"], t: "Barco de dois hélices atraca com a proa num ângulo pequeno (10° a 20°) com o cais e velocidade reduzida." },
      { kw: ["descend", "a favor da corrente", "descendo"], t: "Em rio, a embarcação que desce (a favor da corrente) tem preferência, porque manobra com mais dificuldade." },
      { kw: ["boreste", "bombordo", "lado direito", "lado esquerdo"], t: "Olhe da popa para a proa: boreste é a direita (verde) e bombordo a esquerda (encarnado)." },
      { kw: ["borda livre", "calado", "pontal"], t: "Pontal = calado + borda livre. Mais peso a bordo: o calado aumenta e a borda livre diminui." },
      { kw: ["leme"], t: "O leme tem madre, cana e porta. Haste, cepo e anete são partes da âncora." },
      { kw: ["abicad", "derrabad"], t: "Abicado: peso na proa (bico). Derrabado: peso na popa (rabo)." },
      { kw: ["espia", "espias", "cabos de amarra", "spring", "lançante", "travess"], t: "As espias são lançantes (para longe), springs (cruzam por dentro) e través (perpendicular ao cais)." },
      { kw: ["corrente", "atrac"], t: "Atracar contra a corrente e o vento: eles servem de freio e dão controle à manobra." },
      { kw: ["tença", "tensa", "fundo"], t: "Tença é o tipo de fundo. Areia ou lama seguram melhor a âncora." },
      { kw: ["garr"], t: "Garrar é arrastar a âncora pelo fundo, levado pelo vento, maré ou corrente." },
      { kw: ["suspend"], t: "Suspender é arrancar a âncora e sair do fundeio, com a amarra na vertical." },
      { kw: ["amarra ", "profundidade", "filame"], t: "No fundeio normal, o filame é de no mínimo 3 vezes a profundidade." },
      { kw: ["dois hélices", "dois helices"], t: "Com dois hélices, um adiante e outro atrás, o barco gira quase no lugar, para o lado do hélice que dá atrás." },
      { kw: ["largar", "desatrac", "corrente de proa"], t: "Para desatracar: largue os cabos, abra a popa (ou a proa) com o leme e a máquina e saia devagar, sem bater no cais." },
      { kw: ["corrente pela proa", "sem vento e sem corrente", "leme contrário ao cais"], t: "Para largar do cais (sem corrente ou com corrente pela proa): fica só a espia de ré que diz para vante (spring de popa), com o leme contrário ao cais. Ela segura a popa e a proa se abre." },
      { kw: ["corrente pela popa", "leme na direção do cais"], t: "Com vento e corrente pela popa: fica só a espia de proa que diz para ré (spring de proa), com o leme na direção do cais. Ela segura a proa e a popa se abre." },
      { kw: ["pegar uma boia", "pegar uma bóia"], t: "Para pegar uma boia de amarração: aproxime-se contra o vento ou a corrente, com pouco seguimento." },
      { kw: ["passo para a direita", "hélice", "helice", "rotação", "rotacao", "sentido horário", "passo"], t: "Hélice de passo direito dando atrás: a popa vai para BB e a proa cai para boreste, lentamente." },
      { kw: ["temperatura"], t: "O que altera a manobra: o leme, o hélice, o calado, o vento, a corrente e a profundidade. A temperatura da água não." },
      { kw: ["fundeadouro", "giro", "espaço"], t: "Bom fundeadouro: abrigado, com fundo de boa tença, profundidade adequada e espaço para o barco girar." },
      { kw: ["danforth"], t: "A âncora mais comum em barcos de recreio é a Danforth." },
      { kw: ["para fundear"], t: "Para fundear: pare o barco, dê atrás e largue a âncora quando ele começar a cair a ré." },
      { kw: ["estabilidade", "partes altas"], t: "Peso alto ou mal distribuído compromete a estabilidade. Mantenha o peso baixo, preso e distribuído." },
      { kw: ["partes de uma", "partes da embarca", "convés", "conves", "quilha"], t: "Partes do barco: proa, popa, bordos, quilha, costado, convés e boca." },
      { kw: ["onda", "través", "mar"], t: "O mar de través é o mais perigoso. Acelere na subida da onda e alivie antes da descida." },
    ],
  },
  {
    id: "ripeam", tema: "ripeam", titulo: "RIPEAM: quem manobra, luzes, marcas e apitos", resumo: "O Regulamento Internacional para Evitar Abalroamentos no Mar, explicado com situações reais.",
    secoes: [
      { t: "O que é o RIPEAM", html: `
        <p>É o <b>Regulamento Internacional para Evitar Abalroamentos no Mar</b>. Abalroamento é a colisão entre embarcações. No Brasil, ele vale <b>também nas águas interiores</b>: rios, lagos e represas.</p>
        <p>Tem três partes: as <b>regras de governo</b> (quem manobra), as <b>luzes e marcas</b> e os <b>sinais sonoros</b>.</p>
        <p><b>Velocidade de segurança</b> é a que permite agir a tempo e parar dentro de uma distância adequada às condições.</p>
        <p>Há <b>risco de abalroamento</b> quando a <b>marcação é constante e a distância diminui</b>: o outro barco fica parado no mesmo ponto do seu para-brisa, só que maior. Na dúvida, considere que o risco existe.</p>`,
        lembre: "Marcação constante + distância diminuindo = risco de abalroamento." },
      { t: "As três situações entre barcos a motor", html: `
        <div class="sim-ripeam" data-widget="ripeam"></div>
        <ul><li><b>Roda a roda</b> (de frente): <b>as duas guinam para boreste</b> e passam bombordo com bombordo. Ninguém tem preferência.</li>
        <li><b>Rumos cruzados</b>: <b>manobra quem vê a outra pelo seu boreste</b>, ou seja, quem vê a luz encarnada dela. Ela desvia para boreste e passa pela popa da outra.</li>
        <li><b>Ultrapassagem</b>: <b>quem alcança manobra</b>, seja qual for o tipo, até um veleiro. Alcançar é chegar de mais de <b>22,5° para ré do través</b> da outra, quando à noite você só vê a luz branca de popa.</li></ul>`,
        lembre: "Semáforo: viu a luz VERDE da outra, siga. Viu a ENCARNADA, desvie. Tamanho e velocidade NÃO dão preferência." },
      { t: "Quem tem preferência sobre quem", html: `
        <p>Entre tipos diferentes, quem manobra com mais facilidade desvia de quem manobra com mais dificuldade. A ordem, do que tem mais preferência para o que tem menos:</p>
        <ol class="ordem"><li><b>S</b>em governo</li><li><b>C</b>apacidade de manobra restrita (e restrita pelo calado)</li><li><b>P</b>esca</li><li><b>V</b>ela</li><li><b>M</b>otor</li></ol>
        <p>Atenção: o <b>veleiro com motor ligado</b> conta como barco a motor. Na <b>ultrapassagem</b>, a ordem não vale: quem alcança manobra.</p>
        <p><b>Quem tem preferência</b> mantém rumo e velocidade. Pode manobrar se a outra não estiver manobrando como deveria, e <b>deve</b> manobrar se a colisão não puder mais ser evitada só pela outra.</p>
        <p><b>Canal estreito</b>: navegue perto da margem do seu boreste. Barco com menos de 20 m não deve atrapalhar quem só pode navegar dentro do canal.</p>
        <p><b>Nos rios</b>: quem <b>desce</b> (a favor da corrente) tem preferência e pode ficar no meio do rio. Quem <b>sobe</b> (contra a corrente) vai para perto da margem do seu boreste.</p>
        <p>Toda manobra deve ser <b>franca, positiva e feita com antecedência</b>, para a outra embarcação perceber logo. Para cruzar uma via de tráfego, faça-o <b>na perpendicular</b>. O <b>holofote</b> pode iluminar as curvas de rios estreitos à noite, sem ofuscar os outros barcos.</p>
        <p><b>Visibilidade restrita</b> (nevoeiro): <b>não há preferência</b>. Reduza a velocidade, faça os sinais sonoros e manobre cedo, sem esperar a manobra da outra.</p>
        <div class="widget sit" data-widget="situacoes" data-set="ripeam"></div>`,
        lembre: "\"Só Com Paciência Você Manobra\": Sem governo › Capacidade restrita › Pesca › Vela › Motor." },
      { t: "Luzes de navegação", html: `
        <div class="widget" data-widget="luzes"></div>
        <ul><li><b>Bordos</b>: verde a boreste e encarnada a bombordo, cada uma com <b>112,5°</b> a partir da proa.</li>
        <li><b>Alcançado</b> (popa): branca, <b>135°</b> para ré.</li>
        <li><b>Mastro</b>: branca, <b>225°</b> para vante.</li>
        <li>As luzes são <b>setorizadas</b> para mostrar o movimento e o aspecto do barco à noite. Acendem do pôr ao nascer do sol e de dia com visibilidade restrita.</li>
        <li>Barco a motor com <b>50 m ou mais</b>: duas luzes de mastro (a de ré, mais alta que a de vante). Com <b>menos de 50 m</b>, a segunda luz de mastro (a de ré) é opcional. Com <b>menos de 12 m</b>: pode usar uma <b>circular branca</b> no lugar das de mastro e alcançado, mantendo as de bordos. Com <b>menos de 7 m e até 7 nós</b>: basta a circular branca.</li>
        <li>Rebocando com reboque de <b>menos de 200 m</b>: <b>duas</b> luzes de mastro brancas em linha vertical.</li></ul>`,
        lembre: "A conta fecha: 112,5 + 112,5 + 135 = 360°. Os números dos tamanhos: 50, 12 e 7." },
      { t: "Situações especiais: luzes e marcas", html: `
        <div class="fig">${figLuzesEspeciais()}</div>
        <table class="tab"><tr><th>Situação</th><th>Noite (luzes circulares em vertical)</th><th>Dia (marcas PRETAS)</th></tr>
        <tr><td>Fundeada</td><td>1 branca</td><td>1 esfera (balão)</td></tr>
        <tr><td>Sem governo</td><td>2 encarnadas</td><td>2 esferas</td></tr>
        <tr><td>Manobra restrita</td><td>encarnada, branca, encarnada</td><td>esfera, losango, esfera</td></tr>
        <tr><td>Restrita pelo calado</td><td>3 encarnadas</td><td>cilindro</td></tr>
        <tr><td>Encalhada</td><td>2 encarnadas + luzes de fundeio</td><td>3 esferas</td></tr></table>
        <ul><li><b>3 luzes verdes em triângulo</b> (ou 3 esferas de dia): <b>caça-minas</b>. Fique a mais de 1.000 m.</li>
        <li><b>Luz encarnada no tope</b> do mastro de um navio (de dia, a bandeira "B"): carrega <b>carga perigosa</b>. Mantenha distância.</li>
        <li><b>Luz amarela intermitente</b>: embarcação de <b>colchão de ar</b> (aerobarco), que navega em <b>grande velocidade</b>.</li>
        <li><b>Rebocando</b> com reboque de mais de 200 m: <b>3 luzes brancas</b> de mastro em linha vertical (de dia, um losango preto).</li>
        <li>As <b>marcas</b> (esferas, cones, losangos, cilindros) são exibidas <b>durante o dia</b>. À noite, valem as luzes.</li>
        <li><b>Fundeado</b>, o barco apaga as luzes de bordos e mostra só a <b>circular branca</b>. Pode também <b>iluminar o convés</b> (obrigatório para os de 100 m ou mais).</li>
        <li>Barco <b>a vela usando também o motor</b>: de dia, mostra a vante um <b>cone com o vértice para baixo</b>.</li>
        <li>Barco miúdo (menos de 7 m), a remo ou a vela, fundeado fora de canais, fundeadouros e rotas, é dispensado de luzes e marcas de fundeio.</li></ul>
        <p><b>Sinais de perigo</b> (pedido de socorro): foguetes ou granadas com <b>estrelas encarnadas</b>, <b>fumaça laranja</b>, <b>som contínuo</b> de apito ou buzina, chamas a bordo, "SOS" por luz ou som, MAYDAY no rádio e o movimento de <b>subir e baixar os braços</b> estendidos. Um balão preto <b>não</b> é sinal de perigo: indica barco fundeado.</p>`,
        lembre: "Conte as esferas: 1 fundeada, 2 sem governo, 3 encalhada. As marcas do RIPEAM são SEMPRE pretas." },
      { t: "Sinais sonoros", html: `
        <div class="widget" data-widget="apitos"></div>
        <p>O apito <b>curto</b> dura cerca de 1 s. O <b>longo</b> dura de 4 a 6 s.</p>
        <ul><li><b>1 curto</b>: estou guinando para boreste. <b>2 curtos</b>: para bombordo. <b>3 curtos</b>: máquinas dando atrás.</li>
        <li><b>5 ou mais curtos</b>: <b>dúvida</b>, não entendi sua manobra.</li>
        <li>Na <b>visibilidade restrita</b>: <b>1 longo</b> a cada 2 minutos se estiver em movimento, <b>2 longos</b> se estiver parado (sem seguimento).</li>
        <li>Num canal, para ultrapassar: <b>2 longos + 1 curto</b> pede para passar por boreste, <b>2 longos + 2 curtos</b> por bombordo.</li>
        <li><b>Fundeado</b> na visibilidade restrita: <b>sino</b> tocado rapidamente por 5 s a cada minuto, a vante. Com <b>100 m ou mais</b>, também o <b>gongo a ré</b>.</li>
        <li>Na visibilidade restrita <b>não há preferência</b>: quem detecta outro barco pelo radar, por ante a vante do través, soa os apitos e <b>reduz a velocidade ao mínimo</b> que mantenha o governo.</li>
        <li>Na <b>dúvida</b> se há risco de abalroamento, <b>presuma que o risco existe</b> (regra 7). <b>Hidroavião</b> é qualquer aeronave projetada para manobrar sobre a água.</li>
        <li>Chegando a uma <b>curva de rio</b> ou canal sem visão do outro lado: <b>1 longo</b>. Quem estiver oculto responde com 1 longo.</li>
        <li>Os apitos podem ser reforçados com <b>lampejos de luz</b> (regra 34): <b>1 lampejo</b> = guinando para boreste, <b>2</b> = para bombordo, <b>3</b> = máquinas atrás. Sem apito, pode-se usar buzina ou sino.</li></ul>`,
        lembre: "1 = direita, 2 = esquerda, 3 = para trás, 5 = dúvida. Na neblina: 1 longo andando, 2 longos parado." },
    ],
    dicas: [
      { kw: ["em caso de dúvida", "em caso de duvida", "presumir"], t: "Na dúvida sobre risco de abalroamento, presuma que ele existe (regra 7)." },
      { kw: ["hidroavião", "hidroaviao", "aeronave"], t: "Para o RIPEAM, aeronave que manobra sobre a água é hidroavião." },
      { kw: ["gongo", "sino a vante"], t: "Fundeado na neblina: sino a vante a cada minuto. Com 100 m ou mais, também gongo a ré." },
      { kw: ["mastro de ré", "mastro de re"], t: "Menos de 50 m: a segunda luz de mastro (a de ré) não é obrigatória." },
      { kw: ["marcas em forma"], t: "As marcas (esfera, cone, losango) são PRETAS e de DIA. À noite, valem as luzes." },
      { kw: ["não acenderá", "nao acendera", "iluminar todo"], t: "Fundeado: luz circular branca, sem as de bordos. Pode iluminar o convés." },
      { kw: ["bandeira alfa", "mergulhador", "mergulho"], t: "Bandeira A (Alfa): mergulhador na água. Fique afastado e devagar." },
      { kw: ["detectou no radar", "ante a vante de seu través", "ante a vante de seu traves"], t: "Na visibilidade restrita não há preferência: apito longo a cada 2 min e velocidade mínima de governo." },
      { kw: ["natureza dos seus serviços", "natureza dos seus servicos", "natureza do seu serviço"], t: "Manobra restrita: pela natureza do serviço (dragagem, mergulho, cabo submarino), o barco não pode sair do caminho. Sem governo é por avaria." },
      { kw: ["barco a vela e um barco a motor", "somente o barco a motor", "a vela"], t: "Barco a motor manobra para o barco a vela (exceto quando o veleiro está alcançando)." },
      { kw: ["lampejo"], t: "Lampejos repetem os apitos: 1 = guinando para boreste, 2 = para bombordo, 3 = máquinas atrás." },
      { kw: ["luz encarnada", "pirotécnico", "pirotecnico"], t: "Foguete ou luz encarnada forte vinda de um barco: pedido de socorro." },
      { kw: ["remoção de minas", "remocao de minas", "três luzes circulares verdes"], t: "Três luzes verdes em triângulo: barco removendo minas. Fique a mais de 1.000 m." },
      { kw: ["roda a roda", "rumos opostos", "opostos", "ambos desviam"], t: "Roda a roda: as duas guinam para boreste e passam bombordo com bombordo." },
      { kw: ["rumos cruzados", "cruzad"], t: "Rumos cruzados: manobra quem vê a outra pelo seu boreste (vê a luz encarnada dela)." },
      { kw: ["alcan", "ultrapass"], t: "Quem alcança manobra. Alcançar é vir de mais de 22,5° para ré do través da outra." },
      { kw: ["marcação constante", "risco de abalroamento"], t: "Há risco quando a marcação é constante e a distância diminui." },
      { kw: ["visibilidade restrita", "nevoeiro", "neblina"], t: "Com visibilidade restrita não há preferência: velocidade segura, sinais sonoros e manobra antecipada." },
      { kw: ["esfera", "balão", "balao", "marcas"], t: "Marcas pretas: 1 esfera fundeada, 2 sem governo, 3 encalhada, esfera-losango-esfera manobra restrita." },
      { kw: ["encarnadas", "sem governo"], t: "À noite: 2 encarnadas = sem governo, 3 encarnadas = restrita pelo calado, encarnada-branca-encarnada = manobra restrita." },
      { kw: ["luz de mastro", "225"], t: "Luz de mastro: branca, 225° para vante. Bordos: 112,5° cada. Alcançado: 135° para ré." },
      { kw: ["alcançado", "135"], t: "Luz de alcançado: branca na popa, 135° para ré." },
      { kw: ["12 m", "doze metros", "circular branca"], t: "Com menos de 12 m: luzes de bordos e uma circular branca." },
      { kw: ["apito", "sonoro", "curto", "longo"], t: "Apito curto ≈ 1 s, longo = 4 a 6 s. 1 curto = BE, 2 = BB, 3 = atrás, 5 = dúvida. Na neblina: 1 longo andando, 2 longos parado." },
      { kw: ["ultrapassá", "ultrapassa", "intenciono"], t: "Em canal estreito: 2 longos + 1 curto = quero ultrapassar por boreste. 2 longos + 2 curtos = por bombordo. Quem alcança manobra." },
      { kw: ["amarela", "intermitente"], t: "Luz amarela intermitente indica embarcação de sustentação dinâmica (ex.: hovercraft), que anda em grande velocidade." },
      { kw: ["finalidade", "abalroamento no mar", "ripeam"], t: "O RIPEAM existe para evitar abalroamentos (colisões), com regras de governo, luzes, marcas e sinais sonoros." },
      { kw: ["exibidas", "pôr do sol", "por do sol"], t: "As luzes são exibidas do pôr ao nascer do sol e também de dia com visibilidade restrita." },
      { kw: ["vela", "veleiro", "pesca"], t: "Ordem de preferência: Sem governo › Capacidade restrita › Pesca › Vela › Motor. Veleiro com motor ligado = barco a motor." },
      { kw: ["descend", "a favor da corrente", "descendo"], t: "Em rio, a embarcação que desce (a favor da corrente) tem preferência, porque manobra com mais dificuldade." },
      { kw: ["canal estreito", "canal", "margem"], t: "Em canal estreito, cada barco navega perto da margem do seu boreste." },
      { kw: ["preferência", "preferencia", "mantém", "manter"], t: "Quem tem preferência mantém rumo e velocidade, mas deve manobrar se a colisão não puder ser evitada só pela outra." },
      { kw: ["setorizad"], t: "As luzes são setorizadas para indicar o movimento e o aspecto do barco à noite." },
      { kw: ["franca", "antecedência", "antecedencia"], t: "Toda manobra deve ser franca, positiva e feita com ampla antecedência, para a outra embarcação perceber." },
      { kw: ["uma luz branca"], t: "Uma luz branca circular onde melhor possa ser vista: embarcação fundeada." },
      { kw: ["perigosa"], t: "Uma luz encarnada circular no mastro de um navio grande indica que ele carrega carga perigosa." },
      { kw: ["contrário", "contrario"], t: "Vindo em sentido contrário: cada um guina para boreste e passam bombordo com bombordo." },
      { kw: ["via de tráfego", "perpendicular"], t: "Se tiver que cruzar uma via de tráfego, cruze o mais perpendicular possível a ela." },
      { kw: ["holofote"], t: "O holofote não deve ofuscar ninguém. Em rios estreitos, pode iluminar as curvas à noite." },
      { kw: ["em movimento"], t: "Em movimento: a embarcação não está fundeada, amarrada à terra nem encalhada." },
      { kw: ["aplicam", "aplica"], t: "O RIPEAM vale para todas as embarcações no mar e nas águas ligadas a ele. No Brasil, também nas interiores." },
      { kw: ["buzina", "dispensad"], t: "Embarcações pequenas sem motor são dispensadas de buzina ou apito, mas devem ter outro meio de fazer sinal sonoro." },
      { kw: ["reboque"], t: "Rebocando, com reboque de menos de 200 m: duas luzes de mastro brancas em linha vertical." },
      { kw: ["velocidade de segurança", "velocidade segura"], t: "Velocidade de segurança é a que permite agir a tempo e parar a uma distância adequada." },
    ],
  },
  {
    id: "balizamento", tema: "balizamento", titulo: "Balizamento (IALA B)", resumo: "As boias que mostram por onde passar: laterais, cardinais, perigo isolado, águas seguras e especiais.",
    secoes: [
      { t: "O sistema", html: `
        <p><b>Balizamento</b> é o conjunto de boias, pilares e balizas que indica um caminho, perigos ou limites. Cada sinal se reconhece pela <b>cor</b>, pela <b>forma e marca de tope</b> e, à noite, pela <b>luz</b>.</p>
        <p>O Brasil usa o sistema <b>IALA B</b> (B de Brasil). A <b>direção convencional</b> é <b>vindo do mar para o porto</b>; nos rios, subindo o rio.</p>
        <ul><li>As boias podem ser <b>cegas</b> (sem luz) ou <b>luminosas</b>. À noite, cada sinal se reconhece pela <b>cor e pelo ritmo</b> da luz.</li>
        <li>O <b>RACON</b> é um aparelho que, quando atingido pelo radar, mostra um sinal na tela do radar e facilita a identificação do sinal.</li>
        <li>Um <b>perigo novo</b>, ainda não registrado nas cartas, é balizado <b>em dobro</b>: pelo menos um dos sinais é duplicado, com outro igual. A luz é <b>rápida ou muito rápida</b>, e pode haver um RACON transmitindo a letra <b>"D"</b> em Morse.</li>
        <li>O balizamento é uma <b>orientação para navegar com segurança</b>: indica perigos naturais, limites dos canais, cascos afundados e perigos novos.</li></ul>`,
        lembre: "IALA B = Brasil." },
      { t: "Sinais laterais", html: `
        <div class="boias" data-widget="boias" data-tipos="be,bb,prefbe,prefbb"></div>
        <div class="fig" data-tente="canal">${figCanal()}</div>
        <ul><li>Entrando no porto, a <b>encarnada</b> (vermelha) fica a <b>boreste</b>. Ela tem forma <b>cônica</b>, número <b>ímpar</b> e luz encarnada.</li>
        <li>A <b>verde</b> fica a <b>bombordo</b>. Tem forma <b>cilíndrica</b>, número <b>par</b> e luz verde.</li>
        <li>A numeração é uma só para o balizamento todo e <b>cresce a partir da entrada</b> do canal.</li>
        <li><b>Saindo</b> do porto, inverte: as boias não mudam de lugar, quem virou foi você.</li>
        <li><b>Canal preferencial</b> (numa bifurcação): boia <b>verde e encarnada</b>, de uma cor com uma faixa larga horizontal da outra. Passe por ela como se fosse da <b>cor predominante</b>:
          <ul><li><b>Encarnada</b> com faixa verde: deixe-a por boreste, como uma encarnada. O canal preferencial fica a <b>bombordo</b>. Tope cônico e luz <b>encarnada</b>.</li>
          <li><b>Verde</b> com faixa encarnada: deixe-a por bombordo, como uma verde. O canal preferencial fica a <b>boreste</b>. Tope cilíndrico e luz <b>verde</b>.</li>
          <li>A luz pisca em grupo <b>2+1</b> (dois lampejos, uma pausa, mais um), ritmo exclusivo do canal preferencial.</li></ul></li></ul>`,
        lembre: "VERMELHO À DIREITA, VOLTANDO PARA CASA (entrando no porto). A luz do lateral tem a mesma cor da boia." },
      { t: "Sinais cardinais", html: `
        <div class="boias" data-widget="boias" data-tipos="n,s,l,o"></div>
        <div class="fig" data-tente="cardinais">${figCardinais()}</div>
        <p>São boias <b>pretas e amarelas</b>, com <b>dois cones pretos</b> no tope. O nome indica <b>o lado por onde passar</b> em segurança: do cardinal Norte, passe ao norte do perigo.</p>
        <ul><li><b>Norte</b>: cones para cima. <b>Sul</b>: cones para baixo.</li>
        <li><b>Leste</b>: base com base (◆ separado). <b>Oeste</b>: ponta com ponta, cintura no meio.</li>
        <li>A luz é <b>branca</b> e o número de lampejos segue um <b>relógio</b>: <b>Leste = 3</b> (3 horas), <b>Sul = 6</b> (+1 longo), <b>Oeste = 9</b> (9 horas). O <b>Norte</b> (12 horas) pisca rápido <b>sem parar</b>.</li>
        <li>Cores do corpo: o preto fica onde os cones apontam. Norte: preto em cima e amarelo embaixo. Sul: amarelo em cima e preto embaixo. Leste: preto com faixa amarela no meio. Oeste: amarelo com faixa preta no meio.</li></ul>`,
        lembre: "Os cones apontam para o PRETO: cones para cima = preto em cima = Norte. Oeste parece uma cintura (W de Wasp)." },
      { t: "Perigo isolado, águas seguras e especial", html: `
        <div class="boias" data-widget="boias" data-tipos="perigo,aguas,especial"></div>
        <ul><li><b>Perigo isolado</b>: preto com <b>faixas horizontais encarnadas</b>, tope com <b>2 esferas pretas</b> e luz branca em grupo de <b>2 lampejos</b> (2 esferas, 2 lampejos). Fica sobre um perigo com água navegável em volta.</li>
        <li><b>Águas seguras</b>: <b>faixas verticais encarnadas e brancas</b>, tope com <b>1 esfera encarnada</b> e luz branca <b>isofásica</b>, de ocultação, de lampejo longo a cada 10 s ou a letra <b>"A"</b> em Morse. Marca o meio do canal, o ponto de chegada ou um ponto de espera.</li>
        <li><b>Farol</b>: estrutura fixa com luz de ritmo e cor definidos e alcance de <b>mais de 10 milhas</b>. O <b>farolete</b> tem alcance menor.</li>
        <li><b>Especial</b>: <b>tudo amarelo</b>, tope em <b>X amarelo</b> e luz amarela. Marca áreas descritas na carta: cabos e dutos submarinos, dragagem, exercícios militares, recreação, fundeio, aquicultura e a área de segurança das hidrelétricas.</li>
        <li><b>Cais, píeres, marinas e trapiches</b> fora de um canal balizado: à noite, <b>luz fixa amarela</b> nas pontas, com alcance mínimo de 2 milhas.</li></ul>
        <div class="widget sit" data-widget="situacoes" data-set="balizamento"></div>`,
        lembre: "Faixa HORIZONTAL = perigo. Faixa VERTICAL = água segura. Tudo AMARELO = especial. Luz branca: cardinal, perigo isolado e águas seguras." },
      { t: "Balizamento fluvial e hidrovias", html: `
        <p>Nos rios, a <b>direção convencional</b> do balizamento é <b>subindo o rio</b> (de jusante para montante). As margens têm nome <b>para quem desce</b> o rio: a <b>margem direita</b> fica à direita de quem desce, e a <b>esquerda</b> à esquerda. Quem <b>sobe</b> o rio vê a margem esquerda pelo seu boreste.</p>
        <p>Onde não dá para usar boias, a sinalização usa <b>placas</b> nas margens, com símbolos retrorrefletivos. Uma placa de margem vale <b>até a próxima placa de margem</b>.</p>
        <div class="fig">${figPlacasFluviais()}</div>
        <ul><li><b>□</b> (quadrado): <b>navegar junto a esta margem</b>.</li>
        <li><b>X</b>: <b>mudar de margem</b> (atravessar para a outra).</li>
        <li><b>H</b>: <b>navegar no meio</b> do rio ou canal.</li>
        <li><b>+</b> branco em dois círculos pretos, um sobre o outro: <b>perigo isolado</b>.</li>
        <li><b>Y</b> amarelo em painel preto: <b>bifurcação</b> do canal. O braço mais largo indica o canal principal.</li>
        <li>Painéis <b>brancos</b> com símbolo verde ou encarnado valem de dia e de noite e mostram em que margem estão. Painéis <b>laranja</b> só valem de dia.</li>
        <li><b>Cruz cheia</b> (braço horizontal mais fino) num painel quadrado, verde ou encarnada (ou preta no painel laranja): <b>tráfego entre as margens</b>. Avisa que ali barcos atravessam o rio de uma margem à outra (balsas, travessias). Não confunda com o <b>+</b> do perigo isolado, que vem em <b>dois círculos pretos</b>.</li>
        <li>Outras placas: alinhamento (em pares), <b>R</b> = reduzir velocidade, âncora riscada = fundeio proibido, triângulo com número = altura máxima de passagem, e <b>KM</b> = quilometragem.</li>
        <li>Na norma atual (NORMAM-601), as placas de "junto à margem", "mudar de margem" e "meio do rio" usam <b>setas</b> entre duas faixas, que representam as margens. As provas ainda cobram os símbolos □, X e H.</li>
        <li><b>Pontes</b> (como as provas cobram): placa retangular encarnada com faixa branca = <b>tráfego proibido</b> naquele vão. Quadrado (losango) amarelo = tráfego nos dois sentidos. Dois amarelos = sentido único.</li>
        <li><b>Pontes pela NORMAM-601</b>: no pilar de <b>boreste</b>, um <b>triângulo encarnado</b>, com um vértice para cima; no de <b>bombordo</b>, um <b>quadrado verde</b>. O melhor ponto de passagem tem uma placa redonda de águas seguras. À noite, as luzes são encarnada a boreste, verde a bombordo e <b>branca</b> no meio do vão. Vãos só para barcos pequenos usam o <b>amarelo</b> (sinal especial), e os vãos <b>não navegáveis</b> não têm sinal.</li>
        <li>Placa branca com faixas vermelhas: <b>perigo à frente</b>, reduza.</li>
        <li>Perto dos vertedouros das hidrelétricas, há cordões de boias <b>amarelas</b> limitando a área de segurança.</li></ul>` },
    ],
    dicas: [
      { kw: ["sinalização náutica", "sinalizacao nautica"], t: "Sinalização náutica: DHN (Diretoria de Hidrografia e Navegação). Sinal avariado: avise a Capitania." },
      { kw: ["balizamento fluvial preveem", "manter-se no canal"], t: "Balizamento fluvial: além dos sinais de margem, há símbolos de perigo isolado e de bifurcação." },
      { kw: ["farol", "dez (10) milhas", "10 milhas"], t: "Farol: estrutura fixa com luz de alcance acima de 10 milhas. Farolete: alcance menor." },
      { kw: ["racon"], t: "RACON: auxílio à navegação radar ativo. Responde ao pulso do radar e aparece na tela." },
      { kw: ["sinais especiais", "sinal especial", "peculiaridade"], t: "Sinais especiais (amarelos, com X amarelo no tope) marcam áreas ou peculiaridades indicadas nos documentos náuticos, como áreas de exercício, cabos submarinos ou raias." },
      { kw: ["sinais luminosos", "margem direita exibir"], t: "No rio, os sinais luminosos da margem direita mostram luz verde, e os da margem esquerda, encarnada." },
      { kw: ["(uma cruz)", "tráfego entre as margens", "trafego entre as margens"], t: "Cruz cheia numa placa quadrada = tráfego entre as margens (travessia de um lado ao outro). O + do perigo isolado vem em dois círculos pretos." },
      { kw: ["mudar de margem", "trocar de margem", "sinal \"x\"", "\"x\""], t: "No rio, placa com X = mudar de margem. Quadrado = seguir junto à margem. H = meio do canal. Y = bifurcação. Cruz cheia num painel quadrado = tráfego entre as margens; + em dois círculos pretos = perigo isolado." },
      { kw: ["margem direita", "margem esquerda"], t: "As margens têm nome para quem DESCE o rio. A direção convencional do balizamento é subindo o rio." },
      { kw: ["subindo o rio", "descendo o rio"], t: "Subindo o rio, as marcas encarnadas ficam por boreste, como ao entrar num porto (sistema B)." },
      { kw: ["quatro quadrantes", "4 quadrantes", "quadrante"], t: "Sinais cardinais indicam o lado (N, S, L, O) por onde passar em segurança." },
      { kw: ["bombordo e boreste de uma rota", "lados de bombordo"], t: "Sinais laterais marcam os lados de bombordo e boreste do canal." },
      { kw: ["cegas", "luminosas"], t: "Quanto à luz, as boias são cegas (sem luz) ou luminosas." },
      { kw: ["região \"b\"", "região b", "regiao b"], t: "O Brasil fica na Região B do sistema IALA: entrando no porto, encarnado por boreste." },
      { kw: ["cardinal norte", "sinal cardinal norte"], t: "Cardinal Norte: dois cones com vértices para cima (os cones apontam para o preto, que fica em cima)." },
      { kw: ["cardinal sul", "sinal cardinal sul"], t: "Cardinal Sul: dois cones com vértices para baixo (apontam para o preto, que fica embaixo)." },
      { kw: ["cardinal leste"], t: "Cardinal Leste: dois cones base com base." },
      { kw: ["ritmo", "lampejos", "relógio"], t: "Luz dos cardinais é branca, contada como num relógio: Leste 3, Sul 6 (+1 longo), Oeste 9 lampejos. O Norte pisca rápido sem parar." },
      { kw: ["cardinal oeste"], t: "Cardinal Oeste: dois cones ponta com ponta (cintura no meio)." },
      { kw: ["cardina", "quadrante", "dois cones", "amarela e preta", "preto e amarelo"], t: "Os cardinais são pretos e amarelos, com 2 cones pretos e luz branca. O nome indica o lado por onde passar." },
      { kw: ["perigo isolado"], t: "Perigo isolado: preto com faixas horizontais encarnadas, 2 esferas pretas no tope e luz branca." },
      { kw: ["águas seguras", "aguas seguras", "navegável em torno", "verticais"], t: "Águas seguras: faixas verticais encarnadas e brancas, 1 esfera encarnada e luz branca." },
      { kw: ["especial", "x amarelo", "amarel"], t: "Sinal especial: tudo amarelo, tope em X amarelo e luz amarela." },
      { kw: ["numera", "ímpar", "impar"], t: "Encarnado (boreste): números ímpares. Verde (bombordo): pares. A numeração cresce a partir da entrada do canal." },
      { kw: ["preferencial", "canal preferencial", "bifurca"], t: "Canal preferencial: boia verde e encarnada, com luz da cor predominante em grupo 2+1. Preferencial a boreste = verde (luz verde). Preferencial a bombordo = encarnada (luz encarnada)." },
      { kw: ["vertedor", "hidroel", "hidrel"], t: "Perto dos vertedores das hidrelétricas, cordões de boias amarelas marcam a área a evitar." },
      { kw: ["boreste", "encarnad", "lateral de boreste"], t: "Entrando no porto (IALA B), a encarnada fica a boreste: 'vermelho à direita, voltando para casa'." },
      { kw: ["bombordo", "verde"], t: "A lateral de bombordo é verde, cilíndrica e tem luz verde." },
      { kw: ["durante o dia", "identifica"], t: "De dia, o sinal se identifica pela cor, pela forma e pela marca de tope. À noite, pela luz." },
      { kw: ["cega"], t: "Boia cega é a que não tem luz." },
      { kw: ["formato", "charuto", "pilar"], t: "As laterais podem ser cilíndricas, cônicas, de pilar ou charuto. A cor e o tope definem o lado." },
      { kw: ["ponte", "retângulo", "retangulo", "triângulo", "triangulo"], t: "Nas pontes, retângulos pintados indicam os vãos. Retângulo vermelho com faixa horizontal branca: tráfego proibido." },
      { kw: ["iala"], t: "O Brasil adota o sistema IALA B." },
      { kw: ["placa", "fluvial", "hidrovia", "margem"], t: "Balizamento fluvial: placas nas margens indicam canal, bifurcação (Y), perigo e proibições." },
      { kw: ["balizamento"], t: "Balizamento é o conjunto de boias, pilares e balizas que indica caminhos, perigos ou limites." },
    ],
  },
  {
    id: "navegacao", tema: "navegacao", titulo: "Navegação, Meteorologia, Marés e Rádio", resumo: "Milha e nó, instrumentos, previsão do tempo, marés, VHF e bandeiras.",
    secoes: [
      { t: "Unidades, instrumentos e cartas", html: `
        <ul><li><b>Milha náutica</b> = <b>1.852 m</b> (distância). <b>Nó</b> = 1 milha por hora (velocidade).</li>
        <li>As <b>cartas náuticas</b> mostram profundidades, perigos e auxílios à navegação. Toda embarcação, <b>exceto a miúda</b>, leva a bordo as cartas da região onde navega (em papel ou eletrônicas). A profundidade de um local de fundeio se consulta na carta.</li>
        <li>Instrumentos: <b>agulha magnética</b> (bússola) dá o rumo; <b>GPS</b> dá a posição por satélite (os sistemas de satélites, chamados <b>GNSS</b>, são o GPS dos EUA, o GLONASS da Rússia, o Galileo europeu, que é o único civil, e o BeiDou da China); <b>ecobatímetro</b> mede a profundidade; <b>odômetro</b> mede a distância navegada; <b>tacômetro</b> mede as rotações do motor; <b>anemômetro</b> mede a velocidade do vento.</li></ul>`,
        lembre: "Milha = distância (1852 m). Nó = velocidade." },
      { t: "Meteorologia", html: `
        <div class="fig" data-tente="brisa">${figBrisa()}</div>
        <ul><li>Consulte a <b>previsão do tempo antes de sair</b>. Se for ruim, não saia.</li>
        <li>O <b>Sol</b> é o grande motor dos fenômenos meteorológicos. O ângulo de incidência dele define as estações.</li>
        <li><b>Barômetro</b> mede a pressão. Pressão <b>caindo</b> indica sistema instável e <b>mau tempo chegando</b>.</li>
        <li><b>Frente fria</b> chegando: o tempo vai piorar.</li>
        <li><b>Brisa marítima</b> (do mar para a terra) sopra de <b>dia</b>. <b>Terral</b> (da terra para o mar) sopra de <b>noite</b>.</li>
        <li>O vento recebe o nome <b>de onde vem</b>: "vento nordeste" vem do nordeste.</li>
        <li>O <b>nevoeiro</b> é o fenômeno que mais reduz a visibilidade ao nível do mar.</li>
        <li>Pressão normal ao nível do mar: <b>1013 hPa</b>. Acima disso é alta pressão (tempo bom); abaixo, baixa pressão. O vento sopra da <b>alta para a baixa</b> pressão, mas em curva, por causa da rotação da Terra (<b>força de Coriolis</b>).</li>
        <li><b>Frente fria</b>: o ar frio substitui o quente. Traz queda de temperatura, mudança no vento e rajadas. <b>Frente quente</b>: o ar quente substitui o frio; anda devagar e traz melhora.</li></ul>`,
        lembre: "Barômetro caindo = tempo fechando. Brisa marítima = dia. Terral = noite." },
      { t: "Vento, nuvens e previsão", html: `
        <ul><li>A força do vento se mede em <b>nós</b> pela <b>escala Beaufort</b> (0 = calmaria a 12 = furacão). Com <b>força 4</b> (11 a 16 nós) o barco pequeno já corre risco. Com <b>força 6</b> ou mais (22 nós ou mais), <b>não saia</b>.</li>
        <li><b>Rajada</b>: o vento passa mais de 10 nós acima da média por até 20 segundos.</li>
        <li><b>Anemômetro</b> mede o vento. <b>Barômetro</b> (o aneroide é o mais usado a bordo) mede a pressão. <b>Termômetro</b> mede a temperatura. <b>Higrômetro</b> e psicrômetro medem a umidade. <b>Pluviômetro</b> mede a chuva.</li>
        <li><b>Umidade relativa</b> de 100% é o ar saturado. Quando a temperatura cai até o <b>ponto de orvalho</b>, o vapor condensa e formam-se nuvens e nevoeiro.</li>
        <li><b>Nevoeiro</b> é uma nuvem rente à superfície. Forma-se com umidade de 95% ou mais e vento fraco.</li>
        <li>Nuvens: <b>cumulonimbus</b> (Cb) é a nuvem de <b>trovoada</b>, a mais perigosa, com chuva forte, rajadas e às vezes granizo; tem forma de torre ou de bigorna. <b>Cumulus</b> isolados, como couve-flor, indicam bom tempo. <b>Stratus</b> são baixos e cinzentos e dão chuvisco (garoa). <b>Cirrus</b> são altos, finos e brancos.</li>
        <li>Nuvens <b>estratiformes</b> (em camadas) dão chuva fraca e contínua. As <b>cumuliformes</b> (verticais) dão <b>pancadas</b> fortes e localizadas.</li>
        <li>Céu avermelhado ao pôr do sol: bom tempo no dia seguinte. Avermelhado ao nascer do sol: o tempo tende a piorar.</li>
        <li><b>Previsão oficial</b>: o Centro de Hidrografia da Marinha (CHM) publica de graça o boletim e os <b>avisos de mau tempo</b> da <b>METAREA V</b>, a área marítima de responsabilidade do Brasil.</li></ul>`,
        lembre: "Beaufort 4 = cuidado. Beaufort 6 = fique no cais. Cumulonimbus = trovoada." },
      { t: "Marés", html: `
        <div class="fig" data-tente="mare">${figMare()}</div>
        <ul><li>A maré é causada principalmente pela <b>Lua</b>. Em geral há 2 <b>preamares</b> (cheias) e 2 <b>baixa-mares</b> por dia.</li>
        <li><b>Amplitude</b>: a diferença entre a preamar e a baixa-mar. É máxima na lua nova e na cheia (<b>sizígia</b>) e mínima nos quartos (<b>quadratura</b>).</li>
        <li>As horas e as alturas estão na <b>Tábua de Marés</b> (publicada pela DHN), para cada porto e cada dia do ano.</li>
        <li><b>Enchente</b>: a maré subindo. <b>Vazante</b>: a maré descendo. <b>Estofo</b>: o momento parado, na preamar ou na baixa-mar. Entre uma preamar e a baixa-mar seguinte passam cerca de <b>6 horas</b>.</li>
        <li><b>Curva de maré</b>: a maré muda devagar no começo e no fim e mais depressa no meio da enchente ou da vazante (regra dos duodécimos: 1, 2, 3, 3, 2, 1 doze avos da amplitude a cada hora).</li>
        <li>As profundidades da carta são medidas a partir do <b>nível de redução</b> (uma maré bem baixa). Profundidade real = profundidade da carta + altura da maré naquela hora.</li></ul>`,
        lembre: "Grande amplitude de maré: vigie as espias do barco atracado." },
      { t: "Comunicações (VHF)", html: `
        <ul><li><b>Canal 16 do VHF</b>: chamada e socorro, em escuta permanente.</li>
        <li><b>MAYDAY</b>: perigo e socorro (vida em risco). <b>PAN-PAN</b>: urgência. <b>SÉCURITÉ</b>: aviso de segurança.</li>
        <li>"<b>SILÊNCIO</b>" (Seelonce): usado pela estação que controla uma emergência para calar as demais.</li>
        <li>O canal 16 serve para <b>chamar</b>: feito o contato, as duas estações passam para um <b>canal de trabalho</b> (de rotina ou de comunicação entre barcos, como o 68, o 69 ou o 72), deixando o 16 livre.</li>
        <li>Mensagem de socorro: "MAYDAY, MAYDAY, MAYDAY", o nome do barco, a <b>posição</b>, o que está acontecendo, o número de pessoas e o auxílio necessário. "Câmbio" passa a palavra; "câmbio final" encerra.</li>
        <li>Navegando, mantenha o VHF ligado e em escuta no <b>canal 16</b> (ou no <b>canal 70</b>, se o rádio tiver <b>DSC</b>, a chamada digital). No canal 70 é <b>proibido falar</b>: ele só transmite dados DSC.</li>
        <li>Em HF, a frequência de socorro é <b>4125 kHz</b>. A chamada de socorro é atendida pelas estações costeiras (Embratel), que repassam ao <b>Salvamar Brasil</b>, responsável pela busca e salvamento.</li>
        <li>O rádio precisa ser homologado pela <b>ANATEL</b>, que também emite a <b>licença da estação</b> do barco.</li></ul>`,
        lembre: "Canal 16 = chamada e socorro. Mayday = socorro." },
      { t: "Bandeiras e cerimonial", html: `
        <div class="fig">${figBandeiras()}</div>
        <ul><li>A Bandeira Nacional é içada na popa <b>entre 8h e o pôr do sol</b>.</li>
        <li>Bandeira "<b>O</b>" (Oscar) do Código Internacional: <b>homem ao mar</b>.</li>
        <li>Bandeira "<b>A</b>" (Alfa): <b>tenho mergulhador na água</b>, mantenha-se afastado e em baixa velocidade. É exibida pelo barco de apoio ao mergulho.</li>
        <li>Embandeiramento em grande gala: <b>7 de setembro e 15 de novembro</b>.</li></ul>` },
    ],
    dicas: [
      { kw: ["coriolis", "de forma curva"], t: "O vento vai da alta para a baixa pressão, em curva por causa da rotação da Terra (Coriolis)." },
      { kw: ["profundidade de um local", "local de fundeio"], t: "A profundidade de um local se consulta na carta náutica daquele lugar." },
      { kw: ["beaufort"], t: "Escala Beaufort: força 4 já é risco para barco pequeno. Com força 6 ou mais, não saia." },
      { kw: ["nuvem", "nuvens", "cumulonimbus", "trovoada"], t: "Cumulonimbus é a nuvem de trovoada, a mais perigosa para o navegante." },
      { kw: ["umidade", "orvalho"], t: "Ar saturado = umidade relativa de 100%. Esfriou até o ponto de orvalho: forma-se nuvem ou nevoeiro." },
      { kw: ["metarea", "boletim", "aviso de mau tempo"], t: "A Marinha (CHM) publica a previsão e os avisos de mau tempo da METAREA V, a área do Brasil." },
      { kw: ["gnss", "glonass", "galileo", "satélite", "satelite"], t: "GNSS: GPS (EUA), GLONASS (Rússia), Galileo (Europa) e BeiDou (China)." },
      { kw: ["canal 70", "dsc"], t: "Canal 70 = chamada digital (DSC). É proibido falar nele." },
      { kw: ["anatel", "licença de estação", "licenca de estacao"], t: "Rádio de bordo: homologado pela ANATEL, que emite a licença da estação." },
      { kw: ["milha"], t: "Milha náutica = 1.852 m. Nó = 1 milha por hora." },
      { kw: ["barômetro", "barometro", "pressão"], t: "Barômetro caindo = sistema instável chegando (mau tempo)." },
      { kw: ["brisa", "terral"], t: "A brisa marítima sopra de dia (do mar para a terra). O terral sopra à noite." },
      { kw: ["frente fria"], t: "Com frente fria se aproximando, o tempo piora: cautela ou não saia." },
      { kw: ["vento"], t: "O vento recebe o nome da direção DE ONDE vem." },
      { kw: ["maré", "mare", "amplitude"], t: "Amplitude é a diferença entre a preamar e a baixa-mar. É máxima na sizígia (lua nova e cheia)." },
      { kw: ["vhf", "canal 16", "rádio", "radio", "mayday", "silêncio", "silencio"], t: "Canal 16 VHF: chamada e socorro. Mayday = socorro, Pan-Pan = urgência, Sécurité = segurança." },
      { kw: ["ecobat"], t: "O ecobatímetro mede a profundidade." },
      { kw: ["tacômetro", "tacometro", "rotaç"], t: "O tacômetro mede as rotações do motor (RPM)." },
      { kw: ["anemômetro", "anemometro"], t: "O anemômetro mede a velocidade do vento." },
      { kw: ["gps", "gnss", "satélite", "satelite"], t: "O GPS (GNSS) dá a posição por satélite." },
      { kw: ["bandeira", "cerimonial"], t: "Bandeira Nacional na popa entre 8h e o pôr do sol. Grande gala: 7/set e 15/nov." },
      { kw: ["sol"], t: "O Sol é o grande motor dos fenômenos meteorológicos." },
      { kw: ["nevoeiro", "visibilidade"], t: "O nevoeiro é o principal fenômeno que reduz a visibilidade no mar." },
    ],
  },
  {
    id: "incendio", tema: "incendio", titulo: "Prevenção e Combate a Incêndio", resumo: "Triângulo do fogo, classes de incêndio, extintores e prevenção a bordo.",
    secoes: [
      { t: "Triângulo do fogo", html: `
        <div class="fig">${svgTriangulo()}</div>
        <p>O fogo precisa de 3 elementos ao mesmo tempo:</p>
        <ul><li><b>Combustível</b>: o que queima.</li><li><b>Comburente</b>: o <b>oxigênio</b>.</li><li><b>Calor</b>: a temperatura de ignição.</li></ul>
        <p>Com a reação em cadeia, fala-se em <b>tetraedro do fogo</b>.</p>
        <p><b>Ponto de fulgor</b>: a menor temperatura em que o combustível solta vapores que pegam fogo com uma chama ou faísca, mas a chama não se mantém. <b>Ponto de ignição</b>: a temperatura em que os gases desprendidos pegam fogo em contato com o ar, mesmo sem chama.</p>
        <ul><li><b>Gasolina</b> (fulgor perto de −40 °C) e <b>etanol</b> (perto de 13 °C) soltam vapores inflamáveis já na temperatura ambiente: são os mais perigosos.</li>
        <li><b>Diesel</b> (fulgor acima de 38 °C) só solta vapores inflamáveis quando aquecido.</li></ul>`,
        lembre: "Tire UM lado do triângulo e o fogo apaga." },
      { t: "Métodos de extinção", html: `
        <div class="fig" data-tente="metodos">${figMetodos()}</div>
        <ul><li><b>Resfriamento</b>: tira o calor. É o método mais antigo e usa <b>água</b>.</li>
        <li><b>Abafamento</b>: tira o oxigênio. Usa espuma, CO₂ ou um cobertor.</li>
        <li><b>Isolamento</b>: tira o combustível (fechar a válvula, remover o material).</li>
        <li><b>Quebra da reação em cadeia</b>: pó químico.</li></ul>
        <p><b>Espuma</b> e <b>CO₂</b>: a função principal é <b>abafar</b> e a secundária é <b>resfriar</b>.</p>`,
        lembre: "Água = resfria. Espuma e CO₂ = abafam (e resfriam). Remover o material = isolamento." },
      { t: "Classes de incêndio e extintores", html: `
        <div class="classes">
          <div class="cl a"><b>A</b><span>Sólidos que deixam brasa e cinza: madeira, papel, tecido, fibra de vidro, borracha</span><i>▲ triângulo verde</i><em>Água, espuma</em></div>
          <div class="cl b"><b>B</b><span>Líquidos inflamáveis: gasolina, diesel, óleo</span><i>■ quadrado vermelho</i><em>Espuma, CO₂, pó</em></div>
          <div class="cl c"><b>C</b><span>Equipamento elétrico energizado</span><i>● círculo azul</i><em>CO₂, pó (nunca água)</em></div>
          <div class="cl d"><b>D</b><span>Metais combustíveis (zinco, magnésio)</span><i>★ estrela amarela</i><em>Pó químico especial ("pó seco")</em></div>
        </div>
        <p>Desligada a energia, o incêndio classe C passa a ser classe A. O extintor de <b>água</b> serve <b>somente para a classe A</b>. Em líquidos, a água espalha o fogo. Em eletricidade, conduz corrente. O <b>pó químico</b> deixa resíduo, por isso prefira <b>CO₂</b> em equipamentos eletrônicos.</p>`,
        lembre: "A = Árvore (madeira), triângulo. B = Barril (líquido), quadrado. C = Corrente (elétrico), círculo. D = metais, estrela." },
      { t: "Prevenção e conduta a bordo", html: `
        <ul><li>Faça manutenção da instalação elétrica e de combustível. Cuidado com benjamins, fios aquecidos e disjuntores que soltam centelhas.</li>
        <li>Guarde combustível em local ventilado e adequado. O botijão de gás fica em local arejado.</li>
        <li>Mantenha os extintores carregados, <b>com a revisão anual em dia</b> e perto dos pontos de risco. Barco a motor com menos de 6 m é dispensado de extintor.</li>
        <li>Num incêndio, as pessoas ficam a <b>barlavento</b> do fogo (do lado de onde vem o vento) e <b>todos vestem o colete</b>.</li>
        <li>Na falta de extintor, improvise com baldes d'água (só para classe A).</li>
        <li><b>Prevenção</b>: não fume em local proibido, apague bem os cigarros, guarde botijões longe do calor e mantenha a instalação elétrica em dia.</li>
        <li>A quantidade e o tipo de extintor são definidos pela norma da DPC (NORMAM-211). Guarde-os em <b>local de fácil acesso</b>, perto dos pontos de risco.</li>
        <li><b>Como usar o extintor</b>: retire o <b>pino de segurança</b>, segure o difusor (a mangueira), aperte o gatilho e dirija o jato para a <b>base das chamas</b>, varrendo de um lado para o outro.</li>
        <li>O <b>CO₂</b> tira o oxigênio: em <b>local fechado e pequeno</b> pode <b>sufocar</b> as pessoas. Ventile antes de entrar.</li>
        <li>No extintor de <b>CO₂</b>, o jato sai muito frio: evite o contato com a pele e os olhos e segure só pela empunhadura.</li>
        <li><b>Sistemas fixos</b>: tubulações com difusores fixos (como o CO₂ fixo da casa de máquinas) que combatem o fogo em <b>locais de difícil acesso</b>.</li>
        <li>O <b>halon</b> foi proibido (a partir de 2000) porque destrói a camada de ozônio.</li>
        <li><b>Combustíveis voláteis</b>, como a gasolina, liberam gases inflamáveis na temperatura ambiente.</li>
        <li>O calor se transmite por <b>condução</b> (contato), <b>convecção</b> (ar ou gás quente que sobe) e <b>irradiação</b> (ondas de calor). São voláteis o <b>éter</b> e a <b>gasolina</b>. A <b>água salgada</b> conduz bem a eletricidade: nunca em incêndio classe C.</li></ul>
        <div class="fig">${figCalor()}</div>` },
      { t: "Abastecimento seguro", html: `
        <ol><li><b>Desligue o motor</b> e os equipamentos elétricos. Ninguém fuma.</li>
        <li><b>Desembarque os passageiros</b> e feche portas e escotilhas para os vapores não entrarem no barco.</li>
        <li>Mantenha o bico encostado no bocal do tanque (evita faísca) e <b>não encha até a boca</b>: o combustível dilata.</li>
        <li>Limpe qualquer derramamento e não jogue combustível na água.</li>
        <li>Antes da partida, <b>ventile o compartimento do motor</b> (abra e ligue o exaustor por alguns minutos) e sinta se há cheiro de combustível. Os vapores de gasolina são mais pesados que o ar e se acumulam no porão.</li></ol>`,
        lembre: "Motor desligado, gente fora, bico encostado, não encher até a boca, ventilar antes de ligar." },
    ],
    dicas: [
      { kw: ["transmissão de calor", "transmissao de calor"], t: "Calor: condução (contato), convecção (ar quente) e irradiação (ondas)." },
      { kw: ["água salgada", "agua salgada", "boa condutora"], t: "Água salgada conduz eletricidade: nunca em incêndio classe C." },
      { kw: ["sufocação", "sufocacao", "ambientes fechados", "asfixiar"], t: "CO₂ tira o oxigênio: em local fechado e pequeno pode sufocar quem está lá." },
      { kw: ["classe \"a\" e \"b\"", "classes \"a\" e \"b\""], t: "Classe A = triângulo verde. B = quadrado vermelho. C = círculo azul. D = estrela amarela." },
      { kw: ["base das chamas"], t: "Dirija o jato do extintor para a base das chamas, onde está o combustível queimando." },
      { kw: ["abandonar imediatamente"], t: "Num incêndio, avise os outros barcos, vista os coletes e tente combater com o extintor. Só abandone o barco se não houver controle." },
      { kw: ["halon"], t: "O halon foi banido (desde 2000) porque destrói a camada de ozônio." },
      { kw: ["ponto de combustão", "ponto de combustao", "continuarem queimando"], t: "Ponto de fulgor: o vapor pega fogo mas apaga ao tirar a chama. Ponto de combustão: continua queimando sozinho." },
      { kw: ["reação química", "reacao quimica", "luz e calor"], t: "Combustão: reação entre combustível, comburente (oxigênio) e calor, que libera luz e calor." },
      { kw: ["vento"], t: "O vento alimenta e espalha o fogo: guine para deixar as chamas a sotavento das pessoas." },
      { kw: ["fulgor", "ponto de fulgor"], t: "Ponto de fulgor: a menor temperatura em que o combustível solta vapores que pegam fogo com chama, sem manter a queima. Gasolina e etanol já fazem isso na temperatura ambiente." },
      { kw: ["abastec"], t: "Para abastecer: motor desligado, passageiros fora, sem fumar, não encher até a boca e ventilar o compartimento do motor antes da partida." },
      { kw: ["combustão é", "combustao e", "queima"], t: "Combustão é a queima: uma reação química entre combustível e comburente que libera calor e luz." },
      { kw: ["comburente", "oxigênio", "oxigenio"], t: "O comburente é o oxigênio do ar." },
      { kw: ["resfriamento", "mais antigo"], t: "Resfriamento: tira o calor. É o método mais antigo e usa água." },
      { kw: ["abafamento", "oxigênio da combustão"], t: "Abafamento: tira o oxigênio (espuma, CO₂, cobertor)." },
      { kw: ["classe \"d\"", "classe d", "metal", "zinco"], t: "Classe D (metais): pó químico especial, o 'pó seco'." },
      { kw: ["classe \"c\"", "classe c", "elétric", "eletric", "eletrônic", "eletronic"], t: "Classe C (elétrico energizado): CO₂ ou pó. Símbolo: círculo azul. Nunca use água." },
      { kw: ["classe b", "líquido", "liquido"], t: "Classe B (líquidos inflamáveis): símbolo quadrado vermelho. Use espuma, CO₂ ou pó." },
      { kw: ["água", "agua"], t: "O extintor de água serve somente para a classe A (sólidos)." },
      { kw: ["classe a", "fibra", "borracha", "sólid", "solid"], t: "Classe A: sólidos que deixam brasa e cinza (madeira, fibra, borracha)." },
      { kw: ["cuidados", "jato", "congel"], t: "Cuidados com o CO₂: não toque no difusor (o jato congela) e evite usar em local fechado com pessoas." },
      { kw: ["espuma", "co2", "carbônico", "carbonico", "abafar e resfriar"], t: "Espuma e CO₂: a função principal é abafar e a secundária é resfriar." },
      { kw: ["ignição", "ignicao", "ponto"], t: "Ponto de ignição: a temperatura em que os gases do combustível se inflamam em contato com o ar." },
      { kw: ["volát", "volat"], t: "Combustíveis voláteis liberam gases já na temperatura ambiente." },
      { kw: ["barlavento", "pessoas"], t: "Num incêndio, as pessoas ficam a barlavento (do lado de onde vem o vento) e todos vestem o colete." },
      { kw: ["três elementos", "fogo"], t: "Só há fogo com combustível, comburente e calor juntos (o triângulo do fogo)." },
      { kw: ["pó químico", "po quimico", "resíduo"], t: "O pó químico deixa resíduos e pode danificar equipamentos." },
      { kw: ["prevenção", "prevencao", "fumar", "disjuntor", "benjamim", "mal especificado"], t: "Prevenção: manutenção elétrica, combustível bem guardado e não fumar em local proibido." },
      { kw: ["fixos"], t: "Sistemas fixos são tubulações com difusores instalados no próprio compartimento." },
      { kw: ["remov"], t: "Remover o material inflamável (isolamento) e resfriar a área em volta facilitam o combate." },
      { kw: ["colete"], t: "Durante um incêndio, todos vestem os coletes salva-vidas." },
      { kw: ["extintor"], t: "Extintores carregados, com a revisão anual em dia e adequados à classe do incêndio provável." },
    ],
  },
  {
    id: "sobrevivencia", tema: "sobrevivencia", titulo: "Sobrevivência e Salvatagem", resumo: "Coletes, boias, balsas, pirotécnicos, homem ao mar, hipotermia e perigos nos rios.",
    secoes: [
      { t: "Coletes salva-vidas", html: `
        <p>Dotação exigida pela NORMAM-211 (item 4.14), conforme a navegação:</p>
        <table class="tab"><tr><th>Navegação</th><th>Classe do colete</th></tr>
        <tr><td>Oceânica</td><td><b>I</b> (SOLAS)</td></tr>
        <tr><td>Costeira</td><td><b>II</b></td></tr>
        <tr><td>Interior, barco de médio porte</td><td><b>III ou V</b></td></tr>
        <tr><td>Interior, barco de grande porte (iate, 24 m ou mais)</td><td>só a <b>III</b></td></tr>
        <tr><td>Embarcação miúda</td><td><b>III ou V</b></td></tr></table>
        <p>A <b>classe IV</b> é a de trabalho junto à borda. A <b>classe V</b> é a de esporte e também serve na navegação interior em barcos de até 24 m: moto aquática, esqui, banana-boat, miúdas e médio porte.</p>
        <ul><li>Deve haver pelo menos <b>um colete por pessoa</b> a bordo (na inspeção, conferido com a lotação), com <b>coletes pequenos para as crianças</b>. Os coletes são certificados pela Marinha (NORMAM-321) e ficam em local visível, de fácil acesso e com a localização sinalizada.</li>
        <li>Os coletes das classes <b>II e III</b> têm um <b>apito</b> preso por um cordão (fiel).</li>
        <li><b>Vestir é obrigatório</b> na <b>moto aquática</b> (condutor e passageiro, o tempo todo), para <b>quem é rebocado</b> (banana-boat, esqui, parasail) e quando o atestado médico da CHA exige. Nos outros casos, basta ter o colete a bordo.</li>
        <li>Os veleiros de classe padronizada (Laser, Optimist) que navegam só de dia ficam dispensados do material de salvatagem, <b>menos dos coletes</b>. Caiaque e rafting também levam colete.</li>
        <li>Vista o colete com a <b>parte flutuante para a frente</b>, <b>por cima da roupa</b>. O colete <b>inflável</b> é inflado <b>antes de pular na água</b> (na resposta das provas).</li>
        <li>O colete <b>não é almofada, encosto, travesseiro nem brinquedo</b>: isso o estraga. Fora da água, só se mexe nele para vesti-lo ou para a <b>demonstração</b> de uso aos passageiros.</li></ul>`,
        lembre: "Oceânica I, costeira II, interior III (ou V até 24 m). Iate na interior: só III. Um colete por pessoa." },
      { t: "Boias, balsas e pirotécnicos", html: `
        <div class="fig">${figPirotecnicos()}</div>
        <ul><li><b>Boia circular</b>: é jogada para o náufrago.</li>
        <li><b>Balsa salva-vidas</b>: fica num casulo fechado e infla sozinha. A luz dela é alimentada por bateria <b>ativada pela água</b>.</li>
        <li>As instruções de uso de foguetes, fachos e fumígenos vêm <b>nas embalagens</b> deles.</li>
        <li><b>Sinais de socorro</b>: <b>de dia</b>, o <b>fumígeno</b> (fumaça laranja). <b>De noite</b>, o <b>foguete com paraquedas</b> e o <b>facho manual</b> (luz vermelha).</li>
        <li>A boia circular fica <b>em local de fácil retirada</b>, com um <b>cabo flutuante com alça</b> para puxar o náufrago.</li>
        <li><b>Para embarcar na balsa</b>, distribua o peso: não suba todo mundo pelo mesmo lado, para ela não virar. O cabo que prende a balsa ao barco é cortado quando o barco estiver afundando.</li>
        <li><b>Palamenta</b>: os acessórios de um bote ou balsa (remos, croque, bartedouro para tirar água, cabos). <b>Botes orgânicos</b> são os botes de apoio que o barco leva a bordo.</li>
        <li>No esporte e recreio, a salvatagem exigida é de <b>coletes, boias circulares, balsas e pirotécnicos</b>, conforme a área. A <b>baleeira</b> (bote salva-vidas rígido) é equipamento de <b>navio</b>, não é exigida de barco de recreio.</li></ul>`,
        lembre: "Dia = fumaça. Noite = luz." },
      { t: "Na balsa salva-vidas", html: `
        <ul><li>A cobertura da balsa é <b>laranja</b>, para ser vista de longe. A balsa não tem propulsão e não é à prova de fogo.</li>
        <li><b>Água</b>: a ração é de latas de 350 ml, <b>duas por dia</b> para cada náufrago (700 ml). <b>Não beba no primeiro dia</b>: o corpo ainda tem reserva. Nunca beba água do mar.</li>
        <li><b>O que a balsa ou bote salva-vidas leva</b>: âncora flutuante, remos, faca de ponta redonda, bartedouro e esponjas para tirar água, bomba ou fole para encher, kit de reparo, lanterna, espelho de sinais, apito, pirotécnicos (foguetes, fachos, fumígenos), água, ração, kit de primeiros socorros, remédio contra enjoo, linha de pesca e manual de sobrevivência.</li>
        <li><b>O que NÃO leva</b>: <b>coletes salva-vidas</b>, porque cada pessoa já veste o seu antes de abandonar o barco. Também não leva âncora comum (de fundeio), motor nem combustível. Cuidado com a pegadinha: a <b>âncora flutuante FAZ parte</b> da balsa. Ela não segura no fundo; fica na água para <b>reduzir a deriva</b> e manter a balsa perto do local do naufrágio, onde as buscas começam.</li>
        <li>Se conseguiu <b>comunicar a sua posição</b>, <b>não saia do local</b>: é ali que o resgate vai procurar.</li>
        <li>Havendo <b>revezamento</b> (uns na água, outros na balsa), <b>troquem as roupas</b> para que quem está na balsa fique com roupa seca.</li>
        <li>Economize energia e fale pouco, mas <b>movimente-se com regularidade</b> para manter a circulação. Contra a fadiga e o nervosismo, <b>durma e descanse</b> o máximo possível.</li>
        <li>Ataque de <b>tubarão</b> à balsa: <b>golpes de remo no focinho</b> e na cabeça do animal.</li>
        <li>O efeito do frio depende muito do <b>vento</b>: abrigue-se dele e fique sob a cobertura.</li></ul>`,
        lembre: "Balsa laranja. Água: 2 latas de 350 ml por dia, nada no 1º dia, nunca água do mar." },
      { t: "Homem ao mar", html: `
        <ol><li>Grite "<b>HOMEM AO MAR</b>" pelo bordo em que a pessoa caiu.</li>
        <li><b>Guine imediatamente para o mesmo bordo</b> da queda. Assim a popa e o hélice se afastam da vítima.</li>
        <li>Jogue a boia e mantenha uma pessoa <b>só apontando</b> para a vítima, sem perdê-la de vista.</li>
        <li>Reaproxime-se com cuidado e mantenha a vítima longe do hélice.</li></ol>
        <p>A bandeira "<b>O</b>" (Oscar) sinaliza homem ao mar.</p>
        <p><b>Manobras padrão</b> para voltar até a pessoa:</p>
        <ul><li><b>Curva de Williamson</b>: guine <b>60°</b> para o bordo da queda e depois inverta todo o leme até o rumo oposto. É a mais indicada <b>à noite, com mar grosso ou visibilidade ruim</b>, quando se perdeu a pessoa de vista.</li>
        <li><b>Curva de Boutakow</b>: guinada de <b>70°</b> para um bordo e depois leme todo ao contrário até o rumo oposto. Use-a para voltar <b>exatamente sobre a própria esteira</b>.</li>
        <li><b>Curva de Anderson</b>: guinada direta para o bordo da queda, para quando a pessoa <b>está à vista</b>. É a mais rápida.</li>
        <li>Pare a cerca de 10 m da pessoa, com o motor em neutro perto dela.</li></ul>
        <div class="fig">${figBoutakow()}</div>
        <div class="widget sit" data-widget="situacoes" data-set="emergencia"></div>`,
        lembre: "Caiu por boreste? Leme a BORESTE. A popa (e o hélice) se afasta da vítima." },
      { t: "Sobrevivência na água", html: `
        <div class="fig">${figHelp()}</div>
        <ul><li>O tempo de sobrevivência depende principalmente da <b>temperatura da água</b>.</li>
        <li><b>Hipotermia</b>: a temperatura do corpo fica abaixo de <b>35 °C</b>.</li>
        <li>Em água fria, poupe calor: fique encolhido (posição fetal) ou em grupo, abraçados, e evite nadar à toa.</li>
        <li>Em água quente, para poupar energia, flutue relaxado e mergulhe o rosto entre as respirações ("flutuação de sobrevivência").</li>
        <li>Para <b>saltar na água</b> com colete: pernas esticadas e pés juntos, braços cruzados segurando o colete, olhando para a frente.</li>
        <li>Sem colete suficiente, improvise a flutuação com <b>pneus, latões, barris ou pedaços de madeira</b>. Colete defeituoso não serve.</li>
        <li>Abandone o barco com <b>roupa adequada</b> e o material de salvatagem, sem perder tempo com pertences.</li>
        <li>Ao abandonar o barco, afaste-se dele o mais rápido possível. Se houver <b>óleo ou fogo na água</b>, nade <b>contra a correnteza</b> (o óleo desce com ela) e, se for o caso, <b>por baixo d'água</b>, até sair da mancha. Sem óleo ou fogo, nade <b>a favor da correnteza</b>.</li></ul>` },
      { t: "Perigos nos rios", html: `
        <ul><li>Para o barco: <b>toras e troncos flutuando</b>, pedras e bancos de areia. Correnteza e marolas fazem parte do rio, mas não são "perigos" no sentido das provas.</li>
        <li>Para o náufrago: <b>piranha</b>, <b>candiru</b> (peixinho que entra pelos orifícios do corpo), <b>jacaré</b>, <b>sucuri</b> (a maior cobra, vive quase toda na água) e <b>arraia</b>, que fica na lama das beiras e tem um <b>ferrão venenoso na cauda</b>. Tubarão é perigo do mar.</li>
        <li>Para não pisar na arraia, <b>arraste os pés</b> no fundo ao andar na beira do rio.</li></ul>`,
        lembre: "Rio: piranha, candiru, jacaré, sucuri e arraia (ferrão na cauda). Tubarão é do mar." },
    ],
    dicas: [
      { kw: ["boutakow", "rumo oposto"], t: "Curva de Boutakow: 70° para um bordo e leme todo ao contrário. Termina no rumo oposto, sobre a própria esteira." },
      { kw: ["classes padronizadas"], t: "Veleiro de classe padronizada (Laser, Optimist), só de dia: dispensado da salvatagem, menos dos coletes." },
      { kw: ["comunicar sua posição", "comunicar sua posicao", "evitar sair"], t: "Se a sua posição foi comunicada, fique no local: é ali que o resgate procura." },
      { kw: ["revezamento"], t: "Revezamento na balsa: troquem as roupas para quem está na balsa ficar seco." },
      { kw: ["dormir", "fadiga", "esgotamento"], t: "Contra fadiga e nervosismo no naufrágio: durma e descanse o máximo possível." },
      { kw: ["atacada por um tubar", "golpes de remo"], t: "Tubarão atacando a balsa: golpes de remo no focinho e na cabeça." },
      { kw: ["circulação sanguínea", "circulacao sanguinea", "movimenta-se", "movimentar-se"], t: "No naufrágio, economize energia, mas movimente-se com regularidade para manter a circulação." },
      { kw: ["infláveis", "inflaveis", "inflados"], t: "Colete inflável: inflar antes de pular na água." },
      { kw: ["embalagens", "instruções para operar", "instrucoes para operar"], t: "As instruções dos pirotécnicos vêm nas embalagens deles." },
      { kw: ["classe 3", "classe iii", "águas restritas", "aguas restritas"], t: "Material classe III: feito para a navegação interior (águas abrigadas)." },
      { kw: ["velocidade do vento", "temperatura ambiente"], t: "O vento aumenta muito a perda de calor: abrigue-se dele, sob a cobertura da balsa." },
      { kw: ["williamson"], t: "Curva de Williamson: 60° para o bordo da queda e leme todo ao contrário. À noite ou sem ver a pessoa." },
      { kw: ["boutakow", "esteira"], t: "Curva de Boutakow: 70° e leme contrário, para voltar exatamente sobre a própria esteira." },
      { kw: ["por dia por pessoa", "ml por dia", "quantidade de água"], t: "Ração de água da balsa: 2 latas de 350 ml por dia (700 ml). Nada no primeiro dia. Nunca água do mar." },
      { kw: ["cobertura da balsa", "alaranjada"], t: "A cobertura da balsa é laranja para ser avistada de longe." },
      { kw: ["foguete", "à noite", "a noite"], t: "À noite, sinalize com o foguete de estrela vermelha com paraquedas ou o facho manual." },
      { kw: ["classe v", "classe 5"], t: "Colete classe V: esporte (moto aquática, esqui, banana-boat), miúdas e médio porte na navegação interior. Iate na interior: só classe III." },
      { kw: ["colete"], t: "Um colete por pessoa, vestido com a parte flutuante para a frente e por cima da roupa. Quanto mais abrigada a água, maior o número da classe." },
      { kw: ["fumígeno", "fumigeno", "diurno"], t: "De dia, use o fumígeno (fumaça laranja). À noite, foguete com paraquedas e facho." },
      { kw: ["facho", "foguete", "pirot"], t: "Pirotécnicos: de dia fumaça (fumígeno), de noite luz vermelha (foguete e facho)." },
      { kw: ["homem ao mar", "caiu"], t: "Homem ao mar: guine para o mesmo bordo da queda para afastar a popa e o hélice." },
      { kw: ["oscar", "bandeira"], t: "A bandeira 'O' (Oscar) significa homem ao mar." },
      { kw: ["balsa"], t: "A balsa salva-vidas fica num casulo e infla automaticamente. A luz dela é ativada pela água." },
      { kw: ["hipotermia", "35"], t: "Hipotermia: a temperatura do corpo cai abaixo de 35 °C." },
      { kw: ["temperatura da água"], t: "A sobrevivência do náufrago depende principalmente da temperatura da água." },
      { kw: ["saltar", "pular", "salto"], t: "Para saltar com colete: pernas juntas e esticadas, braços cruzados segurando o colete, olhando para a frente." },
      { kw: ["marola", "perigos à embarcação", "perigos a embarcacao"], t: "Em águas interiores, os perigos são pedras, troncos, bancos de areia e redes. Correnteza e marolas são condições normais de navegação." },
      { kw: ["baleeira", "salvatagem"], t: "A salvatagem de barcos de recreio inclui coletes, boias, balsas e pirotécnicos. Baleeira é equipamento de navio." },
      { kw: ["demonstra", "demostra", "travesseiro", "brinquedo"], t: "O colete não é encosto, travesseiro nem brinquedo. Fora da água, ele só serve para a demonstração de uso." },
      { kw: ["correnteza"], t: "Com fogo ou óleo na água, nade contra a correnteza (eles descem com ela). Sem esse risco, nade a favor." },
      { kw: ["lotação", "limite", "pessoas a bordo", "flutuação"], t: "Nunca exceda a lotação nem afunde a marca do limite de flutuação." },
      { kw: ["estabilidade", "peso"], t: "Peso alto ou mal distribuído compromete a estabilidade do barco." },
      { kw: ["verifica", "antes de sair", "acomoda"], t: "Antes de sair: verifique o combustível, o motor, a salvatagem, a previsão do tempo e a arrumação a bordo." },
      { kw: ["afogad", "massagem", "respira"], t: "Afogado que respira: deite-o de lado. Se não respira: RCP, com compressões no centro do peito." },
      { kw: ["cobra", "sucuri", "arraia", "tubar", "rios"], t: "Nos rios, os perigos são cobras, arraias, piranhas e a correnteza. Tubarão não. A sucuri é a maior cobra e vive na água." },
      { kw: ["abandon"], t: "Abandone o barco com roupa adequada, colete e material de salvatagem." },
      { kw: ["águas quentes", "aguas quentes", "energia", "mergul"], t: "Em água quente, poupe energia: flutue relaxado e mergulhe o rosto entre as respirações." },
      { kw: ["boia circular", "bóia circular"], t: "A boia circular é jogada para o náufrago." },
    ],
  },
  {
    id: "socorros", tema: "socorros", titulo: "Primeiros Socorros", resumo: "Avaliação da vítima, RCP, hemorragias, queimaduras, fraturas, choque e afogamento.",
    secoes: [
      { t: "Princípios", html: `
        <p><b>Primeiros socorros</b> são ações imediatas para <b>salvar a vida, aliviar a dor e evitar o agravamento</b> até a chegada do socorro especializado.</p>
        <ol><li>Garanta a sua segurança e a da vítima.</li><li>Peça ajuda (canal 16 do VHF, 193 ou 192).</li><li>Verifique a consciência, a respiração e os sangramentos.</li></ol>
        <p>Em feridos graves, um objetivo importante é <b>evitar o estado de choque</b>: deite a vítima, aqueça-a e acalme-a.</p>
        <p><b>Ordem de avaliação (XABCDE)</b>: <b>X</b>, grande hemorragia (estanque primeiro); <b>A</b>, vias aéreas livres e <b>proteção da coluna cervical</b>; <b>B</b>, respiração; <b>C</b>, circulação; <b>D</b>, estado neurológico (está consciente?); <b>E</b>, exposição (procure outras lesões e evite o frio).</p>
        <p>Se a vítima caiu ou bateu forte, suspeite de lesão na coluna: <b>não a movimente</b> sem necessidade.</p>` },
      { t: "Parada cardiorrespiratória (RCP)", html: `
        <div class="fig" data-tente="rcp">${figRCP()}</div>
        <ul><li><b>Sinais da parada</b>: a vítima está inconsciente, sem respiração e sem pulso, com a <b>pupila ("menina dos olhos") dilatada</b> e a pele pálida ou arroxeada.</li>
        <li>A vítima não responde e não respira normalmente? Comece a <b>massagem cardíaca externa</b>.</li>
        <li>Mãos no <b>centro do peito</b> (metade inferior do esterno), braços esticados, <b>100 a 120 compressões por minuto</b>.</li>
        <li>Se souber ventilar, faça 30 compressões e 2 ventilações. Antes de ventilar, verifique se há <b>corpos estranhos na boca</b> e incline a cabeça para trás.</li></ul>
        <p class="obs">Muitas questões antigas (de 1996) trazem a sequência "respiração boca a boca primeiro", o "murro no peito" e outros números. A diretriz atual é a descrita acima. Na prova, siga o gabarito da questão, e no mundo real, a diretriz atual.</p>`,
        lembre: "CORAÇÃO PAROU, COMPRIMA: centro do peito, 100 a 120 por minuto." },
      { t: "Hemorragias", html: `
        <ul><li>Conter uma hemorragia se chama <b>hemostasia</b>. Um adulto tem cerca de <b>5 a 6 litros</b> de sangue.</li>
        <li><b>Externa</b>: quando se vê o sangue. <b>Interna</b>: quando não se vê.</li>
        <li>Para estancar, faça <b>compressão direta no local</b> com um pano limpo e grosso, sem soltar, e eleve o membro.</li>
        <li><b>Não dê líquidos</b> a vítimas de grandes hemorragias, principalmente se estiverem inconscientes. Mantenha a vítima <b>agasalhada</b>, para evitar o estado de choque.</li>
        <li><b>Torniquete</b>: só para hemorragia grande num braço ou perna, que não para com a compressão. Amarre um <b>pano largo</b> acima do ferimento, prenda um pedaço de madeira com um nó e <b>torça</b> até o sangramento parar. Não cubra o torniquete e anote a hora em que foi aplicado.</li>
        <li class="obs">As questões antigas mandam afrouxar o torniquete de tempos em tempos. A orientação atual é <b>não afrouxar</b> até o atendimento médico.</li></ul>`,
        lembre: "SANGROU, APERTE." },
      { t: "Queimaduras", html: `
        <div class="fig">${figQueimadura()}</div>
        <ul><li><b>1º grau</b>: só a superfície da pele (vermelhidão). <b>2º grau</b>: bolhas. <b>3º grau</b>: destrói tecidos profundos. É a <b>mais grave</b>.</li>
        <li>No 3º grau a <b>derme é destruída</b>; a pele fica esbranquiçada ou carbonizada e pode nem doer, porque os nervos foram atingidos.</li>
        <li>Resfrie com água corrente. Não fure as bolhas e não passe nada sobre a queimadura: nem pasta de dente, manteiga, pó de café, açúcar ou álcool. Cubra com pano limpo.</li>
        <li>Pode dar água ao queimado, <b>exceto se estiver inconsciente</b>.</li></ul>` },
      { t: "Fraturas, calor e choque elétrico", html: `
        <ul><li><b>Fratura</b>: <b>imobilize</b> com uma <b>tala</b> (tábua, papelão ou jornal grosso, presos com tiras de pano). <b>Nunca tente pôr o osso no lugar.</b></li>
        <li>O <b>braço</b> fica <b>dobrado, junto ao corpo</b> (numa tipoia). A <b>perna</b> fica <b>esticada</b>, presa a madeiras compridas, e o pé na posição mais natural possível.</li>
        <li>Se houver risco de incêndio ou explosão, <b>tire primeiro a vítima do local</b> e imobilize depois.</li>
        <li>Exposição ao calor (exaustão): pele fria e úmida, pulso fraco. Leve a vítima para a sombra e hidrate-a.</li>
        <li><b>Choque elétrico</b>: desligue a energia antes de tocar na vítima. Se não der, afaste-a com um material que <b>não conduz eletricidade</b> (madeira seca, borracha, porcelana), <b>nunca de metal</b>. Depois, faça RCP se for preciso.</li></ul>` },
      { t: "Convulsão, engasgo, intoxicação e picadas", html: `
        <ul><li><b>Convulsão</b>: afaste objetos em que ela possa se machucar e vire o rosto de lado para não engasgar com vômito ou saliva. <b>Nunca ponha o dedo na boca</b> nem segure os movimentos. Depois da crise, mantenha a vítima deitada até recuperar a consciência e leve-a ao médico.</li>
        <li><b>Engasgo</b> (mão no pescoço, tosse, falta de ar, chiado): se tossir, deixe tossir. Se não conseguir respirar, faça a <b>manobra de Heimlich</b>: por trás, punho fechado acima do umbigo, puxões rápidos para dentro e para cima. Em <b>bebê</b> (menos de 1 ano): de bruços no antebraço, cabeça mais baixa, <b>5 tapas nas costas</b> entre as escápulas, e depois olhe a boca.</li>
        <li><b>Intoxicação por gases</b> (monóxido de carbono do motor): a pele fica <b>avermelhada</b>. Leve a vítima para o ar livre.</li>
        <li><b>Hipotermia</b>: aqueça a vítima de forma <b>lenta e gradual</b> (roupa seca, cobertor, abrigo do vento). Se ela estiver <b>consciente</b>, dê <b>bebida quente e doce</b> (chá com açúcar): o açúcar dá energia para o corpo produzir calor. <b>Nunca álcool</b>, que faz perder ainda mais calor, e evite café. <b>Geladura</b> é a lesão local pelo frio prolongado (dedos, orelhas, nariz).</li>
        <li><b>Intoxicação ou envenenamento</b>: <b>não provoque vômito</b>. Ligue para o CIATox (0800 722 6001) ou o SAMU (192).</li>
        <li><b>Picada de animal peçonhento</b>: lave com água e sabão e leve a vítima logo ao hospital, de preferência com uma foto do animal. <b>Não amarre, não corte, não fure, não chupe</b> e não ponha nada no local.</li>
        <li><b>Insolação</b>: muito tempo exposto ao <b>sol</b> forte. <b>Intermação</b>: muito tempo em <b>ambiente muito quente</b>, mesmo sem sol (casa de máquinas, cabine fechada). Nas duas, leve a vítima para a sombra ou um lugar fresco, refresque o corpo com panos molhados e dê água se ela estiver consciente.</li>
        <li>Não confunda: <b>hipotermia</b> é o contrário, o corpo perde calor mais rápido do que produz (frio, água fria). <b>Geladura</b> é a lesão local pelo frio.</li></ul>`,
        lembre: "Convulsão: nada na boca. Engasgo: Heimlich. Veneno: não provoque vômito. Picada: não amarre nem corte." },
      { t: "Afogamento", html: `
        <ul><li>Tire a vítima da água com segurança, sem virar uma segunda vítima.</li>
        <li>Se ela <b>respira</b>, deite-a <b>de lado</b> (posição lateral de segurança) e aqueça-a.</li>
        <li>Se <b>não respira</b>, inicie as ventilações e a RCP. Não perca tempo tentando "tirar a água".</li></ul>
        <div class="fig">${figLateral()}</div>` },
    ],
    dicas: [
      { kw: ["hipotermia", "beber", "bebida", "doce", "açúcar", "acucar"], t: "Hipotermia: aqueça devagar e, se consciente, dê bebida QUENTE e DOCE (chá com açúcar). Nunca álcool." },
      { kw: ["geladura", "exposição prolongada ao frio", "exposicao prolongada ao frio"], t: "Geladura: lesão local pelo frio. Hipotermia: o corpo todo esfria." },
      { kw: ["hemostasia", "conter uma hemorragia"], t: "Conter uma hemorragia = hemostasia." },
      { kw: ["quantidade aproximada de sangue"], t: "Um adulto tem cerca de 5 a 6 litros de sangue." },
      { kw: ["caso de hipotermia", "fazer em caso de hipotermia"], t: "Hipotermia: aqueça a vítima de forma lenta e gradual, sem álcool." },
      { kw: ["intoxicação por gases", "intoxicacao por gases"], t: "Intoxicação por gases (monóxido de carbono): a pele fica avermelhada." },
      { kw: ["convuls"], t: "Convulsão: afaste objetos, vire o rosto de lado e nunca ponha o dedo na boca da vítima." },
      { kw: ["engasg", "heimlich"], t: "Engasgo sem conseguir respirar: manobra de Heimlich. Bebê: 5 tapas nas costas, de bruços no antebraço." },
      { kw: ["envenen", "intoxica", "vomitar"], t: "Envenenamento: hoje a orientação é NÃO provocar vômito. Ligue para o CIATox (0800 722 6001)." },
      { kw: ["picada", "peçonh", "cobra"], t: "Picada: não amarre, não corte, não chupe. Leve ao hospital com uma foto do animal." },
      { kw: ["interma", "aquecidos", "insola", "exposto ao sol", "exposição ao sol"], t: "Sol forte por muito tempo = INSOLAÇÃO. Ambiente muito quente (sem sol) = INTERMAÇÃO. Hipotermia é frio: pegadinha." },
      { kw: ["vias aéreas", "vias aereas", "desobstru"], t: "Antes de ventilar, desobstrua as vias aéreas: olhe a boca e incline a cabeça para trás." },
      { kw: ["acidentada", "gravemente"], t: "Vítima grave: estanque grandes hemorragias e verifique as vias aéreas e a respiração (XABCDE)." },
      { kw: ["menina dos olhos", "pupila", "dilatad"], t: "Sinais da parada cardíaca: sem respiração, sem pulso e com a pupila (menina dos olhos) dilatada." },
      { kw: ["massagem", "coração", "coracao", "cardía", "cardia", "esterno"], t: "Coração parado: massagem cardíaca externa no centro do peito, 100 a 120 por minuto." },
      { kw: ["boca a boca", "respira"], t: "Antes de ventilar, verifique se há corpos estranhos na boca e incline a cabeça para trás." },
      { kw: ["hemorragia", "sangue", "estancar"], t: "Hemorragia: compressão direta no local com um pano limpo. Externa é quando se vê o sangue." },
      { kw: ["queimadura"], t: "1º grau: superfície da pele. 2º: bolhas. 3º: a mais grave. Não dê líquidos a quem está inconsciente." },
      { kw: ["fratura", "osso", "imobiliz"], t: "Fratura: imobilize e nunca tente pôr o osso no lugar." },
      { kw: ["choque"], t: "Em feridos graves, procure evitar o estado de choque: deite, aqueça e acalme a vítima." },
      { kw: ["afogad"], t: "Afogado que respira: posição lateral. Se não respira: ventilação e RCP." },
      { kw: ["primeiros socorros"], t: "Primeiros socorros: ações imediatas para salvar a vida, aliviar a dor e evitar o agravamento." },
      { kw: ["perna", "pé "], t: "Membro fraturado: imobilize na posição mais natural possível, sem forçar." },
      { kw: ["metal", "corrente elétrica", "corrente eletrica"], t: "Para afastar a vítima da corrente elétrica, use material isolante e seco (madeira, borracha). Nunca metal." },
      { kw: ["torniquete"], t: "O torniquete é o último recurso: anote a hora em que foi aplicado e procure socorro médico." },
      { kw: ["calor"], t: "Exaustão pelo calor: pulso fraco e pele fria. Leve à sombra e hidrate." },
    ],
  },
  {
    id: "legislacao", tema: "legislacao", titulo: "Legislação Náutica", resumo: "LESTA, RLESTA, NORMAM-211, categorias de amador, áreas de navegação, documentos e penalidades.",
    secoes: [
      { t: "As normas", html: `
        <ul><li><b>LESTA</b>: Lei de Segurança do Tráfego Aquaviário, <b>Lei 9.537/1997</b>.</li>
        <li><b>RLESTA</b>: o <b>Regulamento</b> da LESTA, <b>Decreto 2.596/1998</b>. Traz as infrações e as penalidades.</li>
        <li><b>NORMAM-211/DPC</b>: a norma da Marinha para amadores e embarcações de esporte e recreio. Substituiu a antiga NORMAM-03.</li>
        <li>A <b>Autoridade Marítima</b> é a Marinha do Brasil. Em nível nacional, a <b>DPC</b> (Diretoria de Portos e Costas). Em nível regional e local, as Capitanias, Delegacias e Agências.</li></ul>`,
        lembre: "O R de RLESTA é de Regulamento: a lei é a LESTA, e quem a regulamenta é o RLESTA." },
      { t: "Categorias de amador", html: `
        <div class="fig">${figAreas()}</div>
        <table class="tab"><tr><th>Categoria</th><th>Onde pode navegar</th></tr>
        <tr><td><b>Veleiro</b></td><td>Barcos miúdos <b>só a vela</b>, navegação interior. A partir de <b>8 anos</b>; a carteira é <b>facultativa</b></td></tr>
        <tr><td><b>Motonauta</b></td><td><b>Moto aquática</b>, navegação interior (regras na NORMAM-212)</td></tr>
        <tr><td><b>Arrais-Amador</b></td><td><b>Navegação interior</b>: rios, lagos, represas, baías e áreas abrigadas (exceto moto aquática)</td></tr>
        <tr><td><b>Mestre-Amador</b></td><td><b>Navegação costeira</b>: à vista da costa, até <b>20 milhas náuticas</b></td></tr>
        <tr><td><b>Capitão-Amador</b></td><td><b>Oceânica</b>: sem limite de afastamento da costa</td></tr></table>
        <ul><li>A idade mínima é de <b>18 anos</b>. O Veleiro pode começar aos <b>8 anos</b>, com autorização dos pais, que respondem pelo menor, e deve ser <b>filiado a um clube náutico, marina organizada, escola de vela ou grupo de escoteiros do mar</b>, onde faz o curso de vela.</li>
        <li>Para fazer a prova de <b>Mestre</b> é preciso ser <b>Arrais</b>; para a de <b>Capitão</b>, ser <b>Mestre</b> (com a carteira válida).</li>
        <li>A carteira (<b>CHA</b>) pode ser <b>física ou digital</b> (no app gov.br) e é de porte obrigatório. Vale <b>10 anos</b>, ou <b>5 anos</b> para quem tem <b>65 anos ou mais</b>.</li>
        <li>A renovação não tem prova e pode ser feita até <b>5 anos depois do vencimento</b>. Passado esse prazo, é preciso refazer todo o processo, com prova. O protocolo de renovação permite conduzir por <b>30 dias</b>.</li>
        <li>A habilitação tem de ser <b>compatível com a área onde você está navegando</b>.</li>
        <li>Não precisa de carteira quem conduz <b>dispositivos flutuantes</b> (ex.: banana-boat) ou <b>embarcações miúdas sem motor</b> (caiaque, prancha, bote a remo).</li></ul>
        <p><b>Moto aquática</b>: Arrais, Mestre e Capitão habilitados desde <b>2 de julho de 2012</b> precisam também da categoria <b>Motonauta</b>. Quem faz a prova de Arrais pode agregar o Motonauta <b>sem outra prova</b>, apresentando o atestado de treinamento de motonauta.</p>
        <p><b>Amador</b> é quem tem habilitação para conduzir embarcações de esporte e recreio sem fins comerciais. O <b>Marinheiro Profissional de Esporte e Recreio</b> (Lei 15.283/2025) é um amador habilitado contratado só para conduzir o barco de alguém, sem atividade comercial.</p>`,
        lembre: "Quanto mais longe da costa, maior a patente: Arrais (interior) › Mestre (costeira, 20 milhas) › Capitão (oceano). CHA: 10 anos (5 anos a partir dos 65)." },
      { t: "Definições que caem", html: `
        <ul><li><b>Lotação</b>: a quantidade máxima de pessoas autorizadas a embarcar, <b>incluindo a tripulação</b>.</li>
        <li><b>Tripulação de segurança</b>: o mínimo de tripulantes para operar o barco com segurança.</li>
        <li><b>Comandante</b>: o responsável pela operação e manutenção da embarcação e pela segurança de todos.</li>
        <li>Tamanhos: <b>embarcação miúda</b> tem até <b>6 m</b> de comprimento. A de <b>médio porte</b> tem menos de 24 m (e não é miúda). A de <b>grande porte</b> (iate) tem <b>24 m ou mais</b>.</li>
        <li><b>Marcações no casco</b> (NORMAM-211), em todo barco que não é miúda:
          <ul><li>na <b>popa</b>: <b>nome + porto de inscrição + número de inscrição</b> (letras com no mínimo 10 cm de altura);</li>
          <li>nos <b>dois bordos</b>: o <b>nome</b>, no costado ou na lateral da superestrutura.</li></ul></li>
        <li>Na <b>miúda</b> é obrigatório pintar só o <b>número de inscrição</b> nos dois bordos. O <b>nome</b> no costado é <b>facultativo</b>.</li>
        <li>Barco auxiliar de outro maior (bote de apoio): o <b>nome do barco principal</b> nos costados e o <b>mesmo número de inscrição</b> na popa.</li>
        <li><b>Navegação interior</b>: em águas abrigadas ou parcialmente abrigadas (rios, lagos, lagoas, baías, angras, canais). Divide-se em <b>Área 1</b> (abrigada) e <b>Área 2</b> (onde ondas e vento fortes podem aparecer). Os limites de cada área estão nas normas da Capitania local (NPCP/NPCF).</li>
        <li><b>Navegação costeira</b>: à vista da costa, até <b>20 milhas náuticas</b>. <b>Oceânica</b>: além das 20 milhas, sem restrição.</li>
        <li><b>Passageiro</b>: quem é transportado sem fazer parte da tripulação nem prestar serviço a bordo.</li>
        <li>Na praia, o barco vai para a água <b>pelas extremidades</b> ou por local determinado pela <b>prefeitura</b>. Licença de construção de barco com menos de 20 AB: <b>Capitania</b>. O embarque e desembarque do <b>tripulante</b> seguem o contrato de trabalho dele.</li>
        <li><b>Apoio portuário</b>: navegação feita só nos portos e terminais, para atender navios e instalações portuárias.</li>
        <li><b>Inspeção Naval</b>: atividade de cunho <b>administrativo</b> que fiscaliza o cumprimento da LESTA, do RLESTA e das normas decorrentes.</li>
        <li>O amador <b>não pode</b> fazer <b>pesca profissional</b> nem uso comercial do barco de esporte e recreio. Ao ver um <b>sinal náutico com defeito</b> ou fora de posição, informe o <b>Agente da Autoridade Marítima</b> (Capitania).</li>
        <li>A sinalização náutica é da <b>DHN</b> (Diretoria de Hidrografia e Navegação); o aviso de sinal avariado chega a ela pela Capitania. Barco sem clube ou marina: quem comunica saídas, chegadas e ocorrências à Capitania é o <b>proprietário ou responsável</b>.</li>
        <li>Na LESTA, <b>mar aberto</b> é a navegação em águas marítimas desabrigadas: <b>cabotagem</b> (entre portos brasileiros) ou <b>longo curso</b> (entre portos brasileiros e estrangeiros).</li></ul>`,
        lembre: "Miúda: até 6 m. Iate: 24 m ou mais. Costeira: até 20 milhas." },
      { t: "Áreas seletivas e de segurança", html: `
        <div class="fig" data-tente="praia">${figPraia()}</div>
        <p>Perto das praias, a distância se conta da <b>linha de base</b> (a arrebentação):</p>
        <ul><li>Barco <b>a remo ou a vela</b>: a partir de <b>100 m</b>.</li>
        <li>Barco <b>a motor</b> (inclusive com reboque): a partir de <b>200 m</b>.</li>
        <li>Para chegar ou sair da praia, aproxime-se <b>perpendicularmente</b>, a no máximo <b>3 nós</b>.</li></ul>
        <p>É proibido trafegar e fundear em <b>áreas de segurança</b>:</p>
        <ul><li>A menos de <b>200 m de instalações militares</b>.</li>
        <li>A menos de <b>500 m de plataformas de petróleo</b>.</li>
        <li>Em canais de acesso a portos, fundeadouros de navios e áreas próximas a usinas.</li></ul>`,
        lembre: "Praia: sem motor, 100 m; com motor, o dobro (200 m). Plataforma de petróleo: 500 m." },
      { t: "Inscrição e documentos", html: `
        <ul><li>A embarcação é <b>inscrita</b> na Capitania, Delegacia ou Agência, que emite o <b>TIE</b> (Título de Inscrição de Embarcação), hoje <b>digital</b> (no gov.br, com a mesma validade do papel).</li>
        <li>Se a arqueação bruta passar de <b>100 AB</b>, a embarcação também é <b>registrada no Tribunal Marítimo</b>, que emite a <b>PRPM</b> (Provisão de Registro da Propriedade Marítima).</li>
        <li><b>Documentos de porte obrigatório</b>: o TIE (ou a PRPM) e a carteira do condutor (CHA), física ou digital.</li>
        <li><b>Dispensados da inscrição</b>:
          <ul><li>rebocáveis sem propulsão tipo banana-boat de até 10 m;</li>
          <li>barcos a remo de até 12 m, canoas havaianas e skiffs;</li>
          <li>miúdas sem motor;</li>
          <li>miúdas a remo ou a vela com motor de até 5 HP.</li></ul></li>
        <li>A inscrição é <b>cancelada</b> quando o barco <b>naufraga</b>, é <b>abandonado</b>, vira sucata, fica com o paradeiro ignorado por mais de 2 anos ou é vendido para quem não pode ser proprietário. O dono deve pedir o cancelamento em até <b>15 dias</b>.</li>
        <li>Seguro obrigatório <b>DPEM</b> (Lei 8.374/91): obrigatório para todos os proprietários de embarcações sujeitas à inscrição. A Capitania exige o comprovante de pagamento para fazer os serviços da embarcação.</li></ul>
        <p class="obs">Conferido com a NORMAM-211/DPC de 2026 (Portaria nº 197, de 23/01/2026). As normas mudam: confira sempre a versão vigente no site da DPC.</p>`,
        lembre: "TIE = inscrição (Capitania). PRPM = registro (Tribunal Marítimo), só acima de 100 AB." },
      { t: "Equipamentos obrigatórios", html: `
        <p>Os equipamentos obrigatórios seguem a <b>classificação que consta no TIE</b>, e não o lugar onde o barco está no momento. A dotação abaixo é a mínima para a <b>navegação interior</b>:</p>
        <table class="tab"><tr><th>Item</th><th>Miúda (até 6 m)</th><th>Médio porte</th></tr>
        <tr><td>Coletes salva-vidas</td><td>Classe III ou V, um por pessoa</td><td>Classe III ou V, um por pessoa</td></tr>
        <tr><td>Boia circular ou ferradura</td><td>Dispensada</td><td>1 (menos de 12 m) ou 2 (12 m ou mais)</td></tr>
        <tr><td>Extintor de incêndio</td><td>Dispensado (motor, menos de 6 m)</td><td>De 6 a 12 m: 2 perto do motor e 1 no comando</td></tr>
        <tr><td>Agulha (bússola), âncora com 20 m de cabo, apito, bandeira, bomba de esgoto, lanterna</td><td>Dispensados</td><td>Obrigatórios</td></tr>
        <tr><td>Luzes de navegação</td><td>Obrigatórias para navegar à noite</td><td>Obrigatórias</td></tr>
        <tr><td>Rádio VHF</td><td>-</td><td>Recomendado (obrigatório na costeira e na oceânica)</td></tr></table>
        <ul><li>Os coletes precisam ser <b>homologados</b> pela Marinha, com tamanhos pequenos para as crianças, e ficar em local de fácil acesso e bem indicado.</li>
        <li>Pelo menos uma boia tem <b>retinida flutuante</b>. A boia não fica presa ao barco.</li>
        <li><b>Balsa salva-vidas</b>: obrigatória só na <b>navegação oceânica</b>, para 100% das pessoas. Na costeira é dispensada, mas recomenda-se um bote inflável. Na interior, é dispensada.</li>
        <li>Só barcos com as <b>luzes do RIPEAM</b> navegam à noite.</li>
        <li><b>Aviso de saída</b>: entregue na marina ou clube, na Capitania ou pelo <b>app NAVSEG</b>, da Marinha. Assim o barco é encontrado mais rápido em caso de busca e salvamento.</li>
        <li><b>Aluguel (charter)</b>: é permitido só para recreação ou esporte de quem aluga. Sem tripulação, quem aluga precisa ter habilitação compatível com a área. É proibido sublocar ou usar o barco comercialmente.</li></ul>`,
        lembre: "Equipamento = classificação do TIE. Carteira = área onde você está navegando. Miúda: só colete (III ou V)." },
      { t: "Infrações e penalidades", html: `
        <ul><li>As penas são <b>multa</b>, <b>suspensão</b> e <b>cancelamento</b> da habilitação e <b>demolição</b> de obras e benfeitorias. Quem define o valor e o prazo, dentro dos limites do RLESTA, é o <b>representante da Autoridade Marítima</b>.</li>
        <li>Medidas administrativas: <b>impedimento de saída</b> do barco, <b>apreensão</b>, <b>embargo</b> de construção, reparo ou alteração do barco e embargo de obras às margens. Se a irregularidade da apreensão não for resolvida em <b>90 dias</b>, o barco pode ser <b>leiloado</b> ou incorporado aos bens da União.</li>
        <li>O barco apreendido vai para o local determinado pelo <b>representante da Autoridade Marítima</b>. A infração é constatada <b>no momento</b> em que é praticada ou depois, por <b>apuração ou inquérito administrativo</b>.</li>
        <li><b>Interrupção da singradura</b> (a viagem é parada até a irregularidade ser resolvida): por exemplo, excesso de lotação, falta de equipamento obrigatório ou poluição das águas.</li>
        <li><b>Apreensão do barco</b> pode ocorrer quando ele: navega em área para a qual não foi classificado; é conduzido por pessoa <b>não habilitada</b> ou <b>embriagada</b>; <b>não está inscrito</b>; é usado para crime; está em <b>más condições</b>, representando <b>perigo</b> à vida humana, à segurança da navegação ou ao meio ambiente; sendo de esporte e recreio, é usado <b>comercialmente</b>; desrespeita áreas seletivas; ou trafega em <b>área de segurança</b>.</li>
        <li>Para garantir a segurança das pessoas, do barco e da carga, o <b>comandante</b> pode <b>ordenar o desembarque</b> de qualquer pessoa.</li>
        <li>Todos a bordo estão sujeitos à <b>autoridade do comandante</b>. Socorrer a <b>vida humana</b> no mar é <b>obrigatório</b>; salvar os <b>bens</b> (barco e carga) é facultativo.</li>
        <li>No <b>termo de responsabilidade</b>, o proprietário assume a responsabilidade pelas condições de operação e segurança do barco.</li>
        <li>Embarcação <b>estrangeira</b> com irregularidade que ameace pessoas, o tráfego ou o meio ambiente pode ser obrigada a <b>sair das águas jurisdicionais</b> brasileiras.</li>
        <li>A suspensão é de no <b>máximo 12 meses</b>. Depois de um cancelamento, só se pode tirar nova habilitação após <b>2 anos</b>.</li>
        <li>Suspensão de até <b>60 dias</b>: trafegar em área de banhistas, descumprir o RIPEAM, exceder a lotação.</li>
        <li><b>Embriaguez</b>: suspensão de até <b>120 dias</b>. Se repetir, a habilitação é <b>cancelada</b>. Conta como embriaguez a partir de <b>0,25 mg de álcool por litro de ar</b> no etilômetro (ou 0,05% no sangue).</li>
        <li><b>Recusar o etilômetro</b>: multa ou suspensão de até <b>30 dias</b>, e o condutor fica impedido de conduzir. Sem outro condutor habilitado, o barco pode ser apreendido.</li>
        <li><b>Cancelam a CHA</b> (com exclusão do cadastro, o SISAMA) as reincidências em: conduzir embriagado, usar o barco para crime ou em atividade comercial e entregar a condução a pessoa <b>não habilitada</b>.</li>
        <li>Nas áreas junto às praias, as multas também podem ser aplicadas pelos <b>órgãos municipais</b>.</li>
        <li><b>Reincidência</b>: repetir a mesma infração em até <b>12 meses</b>. A multa ou a suspensão é <b>multiplicada</b> por dois, por três e assim por diante. A reincidência é agravante. O prazo de defesa é de <b>15 dias úteis</b> depois do auto de infração. O recurso contra a decisão tem prazo de <b>5 dias úteis</b>.</li></ul>`,
        lembre: "Números: 60 (as comuns), 120 (embriaguez), 30 (recusar o etilômetro), 12 meses (teto). Prazos: 15 dias úteis (defesa), 5 dias úteis (recurso), 2 anos (após cancelamento)." },
      { t: "Moto aquática", html: `
        <p>As regras estão na <b>NORMAM-212/DPC</b>:</p>
        <ul><li>Exige a habilitação de <b>Motonauta</b> (prova de 20 questões em 1h30, com nota mínima 5) e a moto inscrita na Capitania.</li>
        <li>Condutor e passageiros usam <b>colete classe III ou V</b>. O condutor usa a <b>chave de segurança</b> (corta-motor) presa ao punho ou ao colete.</li>
        <li>Só pode navegar <b>entre o nascer e o pôr do sol</b>, a partir de <b>200 m</b> da linha de base. Para entrar ou sair da praia, vá na perpendicular, abaixo de <b>3 nós</b>.</li>
        <li><b>Proibido</b> levar passageiro à frente do condutor e exceder a lotação do TIE. Criança com <b>menos de 7 anos</b> não pode ir na garupa. De <b>7 a 11 anos</b>, só com autorização dos pais.</li>
        <li>A moto é movida por <b>hidrojato</b> e não tem leme: quem direciona é o jato. Por isso ela <b>só faz curva acelerada</b>. Soltou o acelerador, perdeu a direção.</li>
        <li>A manete da mão direita acelera. Muitos modelos têm outra manete para a <b>ré</b>, que também serve de freio numa emergência.</li>
        <li>Se a moto virar, desvire-a pelo lado indicado no adesivo da popa, para não entrar água no motor.</li></ul>`,
        lembre: "Moto aquática: só de dia, a 200 m da praia, colete III ou V e chave de segurança presa ao corpo." },
    ],
    dicas: [
      { kw: ["não filiadas", "nao filiadas"], t: "Barco sem clube ou marina: o proprietário ou responsável comunica saídas, chegadas e ocorrências à Capitania." },
      { kw: ["embarcação apreendida", "embarcacao apreendida", "representante da autoridade marítima"], t: "O barco apreendido vai para o local determinado pelo representante da Autoridade Marítima." },
      { kw: ["autor material"], t: "A infração é constatada no momento em que é praticada ou depois, por apuração ou inquérito administrativo." },
      { kw: ["sujeitas à autoridade", "sujeitas a autoridade"], t: "A bordo, todos estão sujeitos à autoridade do comandante." },
      { kw: ["socorro à vida humana", "socorro a vida humana"], t: "Socorrer vidas é obrigatório; salvar os bens é facultativo." },
      { kw: ["graduação das penalidades", "graduacao das penalidades", "repetições na prática", "repeticoes na pratica", "repetição na prática", "repeticao na pratica"], t: "Reincidência: mesma infração em até 12 meses; a pena é multiplicada por 2, 3..." },
      { kw: ["sinalização náutica", "sinalizacao nautica"], t: "Sinalização náutica: DHN (Diretoria de Hidrografia e Navegação)." },
      { kw: ["colocar uma embarcação na água", "colocar uma embarcacao na agua"], t: "Lançar o barco na praia: pelas extremidades ou local definido pela prefeitura." },
      { kw: ["licença de construção", "licenca de construcao"], t: "Licença de construção, barco com menos de 20 AB: Capitania dos Portos." },
      { kw: ["transportado pela embarcação", "transportado pela embarcacao"], t: "Passageiro: transportado sem ser tripulante nem prestar serviço a bordo." },
      { kw: ["apoio portuário", "apoio portuario", "terminais"], t: "Apoio portuário: navegação só nos portos e terminais, atendendo navios e instalações." },
      { kw: ["inspeção naval", "inspecao naval"], t: "Inspeção Naval: atividade administrativa de fiscalização da LESTA, do RLESTA e das normas." },
      { kw: ["adjacentes às praias", "adjacentes as praias", "órgãos municipais", "orgaos municipais"], t: "Junto às praias, a multa também pode vir dos órgãos municipais." },
      { kw: ["pesca profissional"], t: "Amador não pode fazer pesca profissional nem uso comercial do barco." },
      { kw: ["irregularidade nos sinais", "sinais náuticos", "sinais nauticos"], t: "Sinal náutico com problema: informe o Agente da Autoridade Marítima (Capitania)." },
      { kw: ["sisama", "excluído do banco", "excluido do banco"], t: "Cancelam a CHA as reincidências em embriaguez, crime, uso comercial e entregar o barco a quem NÃO é habilitado." },
      { kw: ["área reservada a banhistas", "area reservada a banhistas"], t: "Trafegar em área reservada a banhistas: suspensão de até 60 dias." },
      { kw: ["perpendicular", "aproximação deverá"], t: "Entre a praia e a linha de base: sempre na perpendicular e abaixo de 3 nós." },
      { kw: ["estrangeira", "águas jurisdicionais", "aguas jurisdicionais"], t: "Barco estrangeiro irregular que ameace a segurança ou o meio ambiente pode ser obrigado a sair das águas brasileiras." },
      { kw: ["apreensão", "apreensao", "90 dias", "leiloada"], t: "Apreensão não regularizada em 90 dias: o barco pode ser leiloado ou incorporado à União." },
      { kw: ["desembarque"], t: "Para garantir a segurança, o comandante pode ordenar o desembarque de qualquer pessoa." },
      { kw: ["médio porte", "medio porte", "24 metros"], t: "Miúda: até 6 m. Médio porte: mais de 6 m e menos de 24 m. Grande porte (iate): 24 m ou mais." },
      { kw: ["normam", "normas da autoridade"], t: "NORMAM = Normas da Autoridade Marítima, criadas com base na LESTA (Lei 9.537/97)." },
      { kw: ["3200", "3.200", "valor máximo das multas"], t: "Pelo RLESTA (Decreto 2.596/98), as multas vão de R$ 40 a R$ 3.200." },
      { kw: ["comerciais", "atividades comerciais"], t: "Embarcação de esporte e recreio não pode ser usada em atividade comercial." },
      { kw: ["hidrojato", "moto aquática", "moto aquatica"], t: "Moto aquática não tem leme: só faz curva acelerada, porque quem direciona é o jato." },
      { kw: ["lesta", "9.537", "regulament"], t: "LESTA = Lei 9.537/97. RLESTA = Decreto 2.596/98, que a regulamenta (R de Regulamento)." },
      { kw: ["arrais"], t: "Arrais-Amador: navegação interior." },
      { kw: ["mestre"], t: "Mestre-Amador: navegação costeira, até 20 milhas da costa. Para fazer a prova, é preciso já ser Arrais." },
      { kw: ["capitão", "capitao", "oceânic", "oceanic", "longo curso"], t: "Capitão-Amador: navegação oceânica, sem limite de afastamento da costa. Para fazer a prova, é preciso já ser Mestre." },
      { kw: ["lotação", "lotacao", "excesso"], t: "Lotação: o máximo de pessoas, incluindo a tripulação. Excesso de lotação: suspensão de até 60 dias." },
      { kw: ["embriaguez", "entorpecente"], t: "Embriaguez: suspensão de até 120 dias. Na reincidência, cancelamento da habilitação." },
      { kw: ["12 meses", "superior a"], t: "A suspensão não passa de 12 meses." },
      { kw: ["banhista", "praia", "100 m", "200 m", "linha base", "linha de base"], t: "A partir da linha de base: remo ou vela, 100 m. Motor, 200 m." },
      { kw: ["plataforma"], t: "Plataformas de petróleo: proibido a menos de 500 m. Instalações militares: 200 m." },
      { kw: ["ripeam"], t: "Descumprir o RIPEAM: suspensão de até 60 dias." },
      { kw: ["validade", "renov"], t: "A CHA vale 10 anos (5 anos para quem tem 65 ou mais) e é renovada sem exame, até 5 anos depois do vencimento." },
      { kw: ["65 anos", "idoso"], t: "Para quem tem 65 anos ou mais, a CHA vale 5 anos." },
      { kw: ["defesa", "auto de infração"], t: "O prazo para a defesa é de 15 dias úteis depois do auto de infração. Recurso: 5 dias úteis." },
      { kw: ["etilômetro", "etilometro", "alcoolemia", "bafômetro"], t: "Embriaguez: a partir de 0,25 mg de álcool por litro de ar. Recusar o etilômetro: multa ou suspensão de até 30 dias." },
      { kw: ["treinamento", "horas"], t: "Arrais-Amador: 6 horas de treinamento numa escola credenciada (2 h de teoria a bordo e 4 h de prática)." },
      { kw: ["marcação", "marcacao", "marcado", "pintado", "número de inscrição", "numero de inscricao", "porto de inscrição"], t: "Casco: na POPA, nome + porto + número de inscrição; nos BORDOS, o nome. Miúda: só o número nos dois bordos (nome facultativo)." },
      { kw: ["miúda", "miuda"], t: "Embarcação miúda: até 6 m. Precisa do número de inscrição nos dois bordos; o nome no costado é facultativo." },
      { kw: ["inscri", "tie"], t: "A inscrição é na Capitania, Delegacia ou Agência (TIE). Cancelamento: naufrágio ou abandono." },
      { kw: ["dpem", "seguro", "8 374", "seguro obrigat"], t: "DPEM: seguro obrigatório dos proprietários de embarcações sujeitas à inscrição." },
      { kw: ["comandante"], t: "O comandante responde pela operação, manutenção e segurança da embarcação." },
      { kw: ["autoridade marítima", "representante", "valor da multa", "prerrogativa"], t: "Quem fixa a multa e a suspensão, dentro dos limites do RLESTA, é o representante da Autoridade Marítima." },
      { kw: ["reincid", "agravante"], t: "A reincidência é circunstância agravante." },
      { kw: ["inscrev"], t: "Toda embarcação sujeita a inscrição deve ser inscrita. Deixar de inscrever é infração." },
      { kw: ["tripulante"], t: "O tripulante cumpre as ordens do comandante e zela pela segurança de bordo." },
      { kw: ["registro", "tribunal"], t: "O registro no Tribunal Marítimo (PRPM) é obrigatório para embarcações com mais de 100 AB. As demais só são inscritas (TIE)." },
      { kw: ["acarretará a apreensão", "acarretara a apreensao", "apreensão da embarcação", "apreensao da embarcacao"], t: "Apreensão: barco em más condições (perigo à vida, à navegação ou ao meio ambiente), sem inscrição, condutor não habilitado ou embriagado, uso comercial de barco de recreio, área de segurança ou área para a qual não foi classificado." },
      { kw: ["singradura", "apreens", "comercial"], t: "A viagem pode ser interrompida e o barco apreendido por falta de habilitação, excesso de lotação, uso comercial indevido, área proibida ou embriaguez." },
      { kw: ["seletiva"], t: "Áreas seletivas impõem limites à navegação (ex.: faixa de praia). Áreas de segurança proíbem tráfego e fundeio." },
      { kw: ["área de segurança", "áreas de segurança", "areas de seguranca"], t: "Áreas de segurança: tráfego e fundeio proibidos (instalações militares, plataformas, canais de acesso...)." },
      { kw: ["balsa", "boias circulares", "dotação", "dotacao", "vhf"], t: "O material obrigatório depende do tamanho do barco e da classificação que consta no TIE. Balsa: só na oceânica. VHF: obrigatório na costeira e na oceânica." },
      { kw: ["documento"], t: "Documentos de porte obrigatório: o TIE (ou a PRPM, se registrada) e a carteira do condutor (CHA), física ou digital." },
      { kw: ["aluguel", "alugar", "charter"], t: "O aluguel de barco de esporte e recreio só é permitido para recreação de quem aluga, que precisa de habilitação compatível. Sublocar ou usar comercialmente é proibido." },
      { kw: ["homolog"], t: "Os equipamentos de salvatagem precisam ser homologados pela DPC." },
      { kw: ["termo de responsabilidade"], t: "No termo de responsabilidade, o proprietário assume que cumpre as normas de segurança." },
      { kw: ["veleiro", "8 anos"], t: "Veleiro: a partir de 8 anos, com autorização dos pais, filiado a um clube náutico, marina, escola de vela ou grupo de escoteiros do mar. A carteira é facultativa nos barcos miúdos a vela." },
      { kw: ["cabotagem", "longo curso", "mar aberto"], t: "Mar aberto: cabotagem é entre portos brasileiros, longo curso é entre portos de países diferentes." },
      { kw: ["recurso", "recorrer"], t: "Quem discorda de uma decisão pode recorrer à DPC, protocolando o recurso na Capitania." },
      { kw: ["plano de navega", "aviso de saída", "aviso de saida", "navseg"], t: "Antes de sair, entregue o aviso de saída (na marina, clube ou Capitania) ou registre o plano no app NAVSEG da Marinha." },
      { kw: ["interior"], t: "Navegação interior: em águas abrigadas (rios, lagos, baías), dividida em Área 1 e Área 2. É a área do Arrais, do Motonauta e do Veleiro." },
      { kw: ["motonauta", "moto aquática", "moto aquatica", "jet"], t: "Moto aquática: exige Motonauta, só de dia, a 200 m da praia, com colete III ou V e chave de segurança presa ao corpo." },
      { kw: ["marinheiro profissional", "mper"], t: "Marinheiro Profissional de Esporte e Recreio (Lei 15.283/2025): amador habilitado contratado só para conduzir o barco de alguém, sem atividade comercial." },
      { kw: ["amador", "esporte e recreio"], t: "Amador: habilitado a conduzir embarcações de esporte e recreio, sem fins comerciais." },
    ],
  },
];

export const GLOSSARIO = [
  ["Abalroamento", "Colisão entre embarcações."], ["Abicado", "Barco com excesso de peso na proa."], ["Alheta", "Parte curva do costado junto à popa."],
  ["Amarra", "Corrente ou cabo que prende a âncora ao barco."], ["Barlavento", "Lado de onde sopra o vento."], ["Sotavento", "Lado para onde o vento vai."],
  ["Bochecha", "Parte curva do costado junto à proa."], ["Boca", "A maior largura do barco."], ["Bombordo (BB)", "Lado esquerdo, olhando para a proa. Cor: encarnada."],
  ["Boreste (BE)", "Lado direito, olhando para a proa. Cor: verde."], ["Borda livre", "Distância da linha d'água ao convés."], ["Calado", "Distância da linha d'água à quilha."],
  ["Costado", "As laterais do casco."], ["Derrabado", "Barco com excesso de peso na popa."], ["Encarnado", "Vermelho, na linguagem náutica."],
  ["Espia", "Cabo de amarração do barco ao cais."], ["Filame", "Comprimento de amarra largado no fundeio."], ["Fundear", "Parar o barco preso ao fundo pela âncora."],
  ["Garrar", "Arrastar a âncora pelo fundo."], ["Guinar", "Mudar o rumo."], ["Meia-nau", "O meio da embarcação."],
  ["Milha náutica", "1.852 metros."], ["Nó", "Velocidade de 1 milha por hora."], ["Obras vivas", "Parte do casco abaixo da linha d'água."],
  ["Obras mortas", "Parte do casco acima da linha d'água."], ["Pontal", "Altura do casco: calado + borda livre."], ["Popa", "A parte de trás do barco."],
  ["Proa", "A parte da frente do barco."], ["Quilha", "A peça de fundo que forma a 'espinha' do casco."], ["Seguimento", "O movimento do barco na água."],
  ["Suspender", "Arrancar a âncora e sair do fundeio."], ["Tença", "Tipo ou qualidade do fundo para fundear."], ["Través", "Direção perpendicular ao comprimento do barco."],
  ["Preamar / Baixa-mar", "Maré cheia / maré vazia."], ["Singradura", "Viagem, percurso de um dia de navegação."],
];

// ------------------------------- figuras SVG ---------------------------------------
function svgBarcoDirecoes() {
  return `<svg viewBox="0 -6 360 232" role="img" aria-label="Barco visto de cima com proa, popa, boreste e bombordo">
    <path d="M180 18 C220 60 226 110 222 190 L138 190 C134 110 140 60 180 18 Z" fill="var(--casco)" stroke="var(--tx)" stroke-width="2"/>
    <text x="180" y="10" text-anchor="middle" class="sv">PROA ▲</text><text x="180" y="210" text-anchor="middle" class="sv">POPA</text>
    <text x="240" y="104" class="sv" fill="#2f9e44">BORESTE</text><text x="240" y="122" class="sv2">(direita, verde)</text>
    <text x="4" y="104" class="sv" fill="#e5484d">BOMBORDO</text><text x="4" y="122" class="sv2">(esquerda, encarnado)</text>
    <circle cx="214" cy="66" r="6" fill="#2f9e44"/><circle cx="146" cy="66" r="6" fill="#e5484d"/>
    <line x1="216" y1="48" x2="236" y2="40" stroke="var(--mut)"/><text x="240" y="44" class="sv2">bochecha</text>
    <line x1="220" y1="176" x2="236" y2="184" stroke="var(--mut)"/><text x="240" y="190" class="sv2">alheta</text>
    <line x1="180" y1="150" x2="350" y2="150" stroke="var(--mut)" stroke-dasharray="4 3"/><text x="290" y="144" class="sv2">través</text>
  </svg>`;
}
function svgEspias() {
  return `<svg viewBox="0 0 360 200" role="img" aria-label="Cabos de amarração: lançantes, springs e través">
    <rect x="0" y="150" width="360" height="50" fill="var(--cais)"/><text x="180" y="196" text-anchor="middle" class="sv2">CAIS</text>
    <path d="M60 50 L270 50 L318 76 L270 102 L60 102 Q52 102 52 94 L52 58 Q52 50 60 50 Z" fill="var(--casco)" stroke="var(--tx)" stroke-width="2"/>
    <text x="66" y="80" class="sv2">popa</text><text x="268" y="80" class="sv2">proa</text>
    <g stroke-width="3" fill="none" stroke-linecap="round">
      <line x1="312" y1="84" x2="352" y2="152" stroke="#ff7a1a"/><line x1="56" y1="96" x2="10" y2="152" stroke="#ff7a1a"/>
      <line x1="250" y1="102" x2="150" y2="152" stroke="#3d9be9"/><line x1="100" y1="102" x2="210" y2="152" stroke="#3d9be9"/>
      <line x1="285" y1="98" x2="285" y2="152" stroke="#40c057"/>
    </g>
    <text x="4" y="172" class="sv2" fill="#ff7a1a">lançante</text><text x="300" y="172" class="sv2" fill="#ff7a1a">lançante</text>
    <text x="120" y="172" class="sv2" fill="#3d9be9">springs (cruzam)</text><text x="244" y="172" class="sv2" fill="#40c057">través</text>
    <text x="180" y="30" text-anchor="middle" class="sv2">o barco fica afastado só para mostrar os cabos</text>
  </svg>`;
}
function svgTriangulo() {
  return `<svg viewBox="0 0 260 212" role="img" aria-label="Triângulo do fogo">
    <polygon points="130,15 245,185 15,185" fill="none" stroke="#d9480f" stroke-width="6"/>
    <text x="130" y="125" text-anchor="middle" font-size="40">🔥</text>
    <text x="45" y="95" class="sv" transform="rotate(-56 45 95)">CALOR</text>
    <text x="195" y="70" class="sv" transform="rotate(56 195 70)">OXIGÊNIO</text>
    <text x="130" y="200" text-anchor="middle" class="sv">COMBUSTÍVEL</text>
  </svg>`;
}
