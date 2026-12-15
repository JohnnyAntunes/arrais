// Assuntos que se confundem na prova. Cada grupo serve a três coisas:
//  - "itens": explicam a alternativa que o aluno marcou errado (a pegadinha);
//  - "kw": escolhem no banco as questões do grupo, para o treino misturado;
//  - "tabela": o quadro comparativo da página Tabelas.
// Palavras-chave: sem acento e caixa; terminando com espaço = palavra inteira, senão = começo de palavra.

export const GRUPOS = [
  {
    id: "luzes-marcas", tema: "ripeam", nome: "Luzes e marcas especiais",
    kw: ["sem governo", "encalhad", "fundead", "manobra restrita", "restrita pelo calado", "esfera", "balão", "balao", "encarnadas", "caça-minas", "cilindro", "losango"],
    itens: [
      { kw: ["sem governo", "duas encarnadas", "2 encarnadas", "duas luzes encarnadas", "duas esferas", "2 esferas", "dois balões"], t: "Sem governo: 2 encarnadas em linha vertical à noite e 2 esferas pretas de dia." },
      { kw: ["restrita pelo calado", "três encarnadas", "tres encarnadas", "3 encarnadas", "três luzes encarnadas", "cilindro"], t: "Restrita pelo calado: 3 encarnadas em vertical à noite e um cilindro preto de dia." },
      { kw: ["manobra restrita", "capacidade de manobra restrita", "encarnada, branca", "esfera, losango"], t: "Manobra restrita: encarnada, branca, encarnada à noite; esfera, losango, esfera de dia." },
      { kw: ["fundead", "uma esfera", "1 esfera", "um balão", "um balao", "balão preto", "balao preto"], t: "Fundeada: 1 luz branca circular à noite e 1 esfera (balão) preta de dia." },
      { kw: ["encalhad", "três esferas", "tres esferas", "3 esferas"], t: "Encalhada: 2 encarnadas mais as luzes de fundeio à noite; 3 esferas de dia." },
      { kw: ["caça-minas", "caca minas", "três verdes", "tres verdes", "3 verdes", "luzes verdes"], t: "3 luzes verdes em triângulo (ou 3 esferas): caça-minas. Fique a mais de 1.000 m." },
      { kw: ["colchão de ar", "colchao de ar", "aerobarco", "amarela intermitente"], t: "Luz amarela intermitente: embarcação de colchão de ar." },
      { kw: ["reboc"], t: "Rebocando: 2 luzes de mastro em vertical (reboque até 200 m) ou 3 (mais de 200 m; de dia, um losango)." },
      { kw: ["carga perigosa", "bandeira b "], t: "Luz encarnada no tope (de dia, bandeira B): carga perigosa." },
    ],
    tabela: { cab: ["Situação", "Noite (luzes em vertical)", "Dia (marcas pretas)"], linhas: [
      ["Fundeada", "1 branca", "1 esfera (balão)"], ["Sem governo", "2 encarnadas", "2 esferas"], ["Manobra restrita", "encarnada, branca, encarnada", "esfera, losango, esfera"],
      ["Restrita pelo calado", "3 encarnadas", "cilindro"], ["Encalhada", "2 encarnadas + luzes de fundeio", "3 esferas"], ["Caça-minas", "3 verdes em triângulo", "3 esferas"],
      ["Rebocando (mais de 200 m)", "3 brancas de mastro", "losango"], ["Carga perigosa", "encarnada no tope", "bandeira B"]] },
  },
  {
    id: "luzes-nav", tema: "ripeam", nome: "Luzes de navegação",
    kw: ["112,5", "135", "225", "luz de mastro", "luzes de mastro", "alcançado", "alcancado", "luzes de bordo", "luz de bordo", "circular"],
    itens: [
      { kw: ["112,5", "luzes de bordo", "verde a boreste", "encarnada a bombordo"], t: "Luzes de bordos: verde a boreste e encarnada a bombordo, 112,5° cada, a partir da proa." },
      { kw: ["135", "alcançado", "alcancado", "popa"], t: "Luz de alcançado: branca, na popa, 135° para ré." },
      { kw: ["225", "mastro"], t: "Luz de mastro: branca, 225° para vante." },
      { kw: ["circular", "360"], t: "Luz circular: 360°. Barco com menos de 7 m e até 7 nós pode usar só a circular branca." },
    ],
    tabela: { cab: ["Luz", "Cor", "Setor"], linhas: [
      ["Bordo de boreste", "verde", "112,5° a partir da proa"], ["Bordo de bombordo", "encarnada", "112,5° a partir da proa"],
      ["Mastro", "branca", "225° para vante"], ["Alcançado (popa)", "branca", "135° para ré"], ["Circular", "conforme a situação", "360°"]] },
  },
  {
    id: "apitos", tema: "ripeam", nome: "Sinais sonoros",
    kw: ["apito", "curto", "longo", "sinal sonoro", "sinais sonoros", "sino", "gongo"],
    itens: [
      { kw: ["guinando para boreste", "um apito curto", "um curto", "1 curto"], t: "1 curto: estou guinando para boreste." },
      { kw: ["guinando para bombordo", "dois apitos curtos", "dois curtos", "2 curtos"], t: "2 curtos: estou guinando para bombordo." },
      { kw: ["dando atrás", "dando atras", "máquinas atrás", "maquinas atras", "três apitos curtos", "três curtos", "tres curtos", "3 curtos"], t: "3 curtos: máquinas dando atrás." },
      { kw: ["dúvida", "duvida", "não entendi", "nao entendi", "cinco", "5 curtos"], t: "5 ou mais curtos: dúvida, não entendi sua manobra." },
      { kw: ["um apito longo", "um longo", "1 longo", "curva"], t: "1 longo: chegando a uma curva sem visão; na neblina, a cada 2 minutos se estiver em movimento." },
      { kw: ["dois longos", "2 longos", "dois apitos longos"], t: "2 longos (na neblina): parado, sem seguimento. Num canal, 2 longos + 1 curto pede para ultrapassar por boreste." },
      { kw: ["sino", "gongo"], t: "Sino a vante (5 s a cada minuto): fundeado na neblina. Com 100 m ou mais, também o gongo a ré." },
    ],
    tabela: { cab: ["Sinal", "Significado"], linhas: [
      ["1 curto", "guinando para boreste"], ["2 curtos", "guinando para bombordo"], ["3 curtos", "máquinas dando atrás"], ["5 ou mais curtos", "dúvida, não entendi sua manobra"],
      ["1 longo", "chegando a curva sem visão (o oculto responde 1 longo)"], ["1 longo a cada 2 min", "neblina, em movimento"], ["2 longos a cada 2 min", "neblina, parado"],
      ["2 longos + 1 curto", "quero ultrapassar por boreste (canal)"], ["2 longos + 2 curtos", "quero ultrapassar por bombordo (canal)"], ["Sino 5 s por minuto", "fundeado na neblina"]] },
  },
  {
    id: "preferencia", tema: "ripeam", nome: "Quem tem preferência",
    kw: ["preferência", "preferencia", "rumos cruzados", "roda a roda", "alcança", "alcanca", "ultrapass", "manobrar"],
    itens: [
      { kw: ["maior", "tamanho", "mais rápid", "mais rapid", "velocidade maior"], t: "Tamanho e velocidade não dão preferência a ninguém." },
      { kw: ["vela", "veleiro"], t: "Vela tem preferência sobre motor, mas cede a sem governo, restrita e pesca. Veleiro com motor ligado é barco a motor." },
      { kw: ["pesca", "pescando"], t: "Pesca (engajada) cede só a sem governo e a manobra restrita." },
      { kw: ["motor"], t: "Barco a motor cede a sem governo, restrita, pesca e vela." },
      { kw: ["alcançada", "alcancada", "é alcançada", "a ultrapassada"], t: "Quem é alcançado mantém rumo e velocidade: quem alcança manobra, seja qual for o tipo." },
    ],
    tabela: { cab: ["Situação", "Quem manobra", "O que faz"], linhas: [
      ["Roda a roda (de frente)", "as duas", "guinam para boreste; passam bombordo com bombordo"], ["Rumos cruzados", "quem vê a outra pelo seu boreste (vê a encarnada dela)", "guina para boreste e passa pela popa dela"],
      ["Ultrapassagem", "quem alcança", "passa por qualquer bordo; a alcançada mantém rumo"], ["Ordem de preferência", "Sem governo › Restrita › Pesca › Vela › Motor", "o de baixo cede aos de cima"]] },
  },
  {
    id: "boias", tema: "balizamento", nome: "Boias e sinais",
    kw: ["cardinal", "perigo isolado", "águas seguras", "aguas seguras", "especial", "lateral", "laterais", "encarnad", "verde", "boia", "bóia"],
    itens: [
      { kw: ["cardinal", "cardinais", "cones"], t: "Cardinais: pretas e amarelas com 2 cones pretos; o nome é o lado por onde passar (Norte = passe ao norte)." },
      { kw: ["perigo isolado", "faixas horizontais", "duas esferas pretas"], t: "Perigo isolado: preta com faixas horizontais encarnadas, 2 esferas pretas, luz branca." },
      { kw: ["águas seguras", "aguas seguras", "faixas verticais", "esfera encarnada"], t: "Águas seguras: faixas verticais encarnadas e brancas, 1 esfera encarnada, luz branca. Marca o meio do canal." },
      { kw: ["especial", "amarel", "x amarelo"], t: "Especial: toda amarela, tope em X, luz amarela. Marca áreas da carta (cabos, exercícios, recreação)." },
      { kw: ["cônica", "conica", "ímpar", "impar", "encarnad", "vermelh"], t: "Lateral encarnada: cônica, número ímpar, luz encarnada; fica a boreste de quem entra no porto." },
      { kw: ["cilíndrica", "cilindrica", "pares ", "par ", "verde"], t: "Lateral verde: cilíndrica, número par, luz verde; fica a bombordo de quem entra no porto." },
      { kw: ["iala a"], t: "O Brasil usa o IALA B (B de Brasil)." },
    ],
    tabela: { cab: ["Sinal", "Cores", "Tope", "Luz", "Indica"], linhas: [
      ["Lateral de boreste", "encarnada", "cone", "encarnada", "boreste de quem entra; número ímpar"], ["Lateral de bombordo", "verde", "cilindro", "verde", "bombordo de quem entra; número par"],
      ["Cardinal Norte", "preto em cima, amarelo embaixo", "2 cones para cima", "branca", "passe ao norte"], ["Cardinal Sul", "amarelo em cima, preto embaixo", "2 cones para baixo", "branca", "passe ao sul"],
      ["Cardinal Leste", "preto, amarelo, preto", "cones base com base", "branca", "passe a leste"], ["Cardinal Oeste", "amarelo, preto, amarelo", "cones ponta com ponta", "branca", "passe a oeste"],
      ["Perigo isolado", "preta com faixas horizontais encarnadas", "2 esferas pretas", "branca", "perigo pequeno, água navegável em volta"],
      ["Águas seguras", "faixas verticais encarnadas e brancas", "1 esfera encarnada", "branca", "meio do canal ou ponto de chegada"], ["Especial", "amarela", "X amarelo", "amarela", "áreas marcadas na carta"]] },
  },
  {
    id: "fogo", tema: "incendio", nome: "Classes de incêndio e extintores",
    kw: ["classe", "extintor", "resfriamento", "abafamento", "isolamento", "reação em cadeia", "reacao em cadeia", "espuma", "co2", "pó químico", "po quimico"],
    itens: [
      { kw: ["resfriamento"], t: "Resfriamento tira o calor. É feito com água." },
      { kw: ["abafamento"], t: "Abafamento tira o oxigênio: espuma, CO₂ ou um cobertor." },
      { kw: ["isolamento"], t: "Isolamento tira o combustível: fechar a válvula, remover o material." },
      { kw: ["reação em cadeia", "reacao em cadeia"], t: "Quebra da reação em cadeia: é o que faz o pó químico." },
      { kw: ["classe a "], t: "Classe A: sólidos que deixam brasa e cinza (madeira, papel, tecido). Água e espuma." },
      { kw: ["classe b "], t: "Classe B: líquidos inflamáveis (gasolina, diesel, óleo). Espuma, CO₂ e pó." },
      { kw: ["classe c "], t: "Classe C: equipamento elétrico energizado. CO₂ e pó, nunca água. Desligada a energia, vira classe A." },
      { kw: ["classe d "], t: "Classe D: metais combustíveis. Pó químico especial." },
      { kw: ["água", "agua"], t: "Água só serve na classe A. Em líquido espalha o fogo; em eletricidade conduz corrente." },
      { kw: ["espuma"], t: "Espuma abafa (e resfria). Classes A e B; nunca em equipamento energizado." },
      { kw: ["co2", "gás carbônico", "gas carbonico"], t: "CO₂ abafa. Classes B e C; em local fechado pode sufocar as pessoas." },
      { kw: ["pó químico", "po quimico", "pó seco", "po seco"], t: "Pó químico quebra a reação em cadeia. Classes B e C; o pó especial é da classe D." },
    ],
    tabela: { cab: ["Classe", "O que queima", "Símbolo", "Extintor"], linhas: [
      ["A", "sólidos que deixam brasa e cinza", "▲ triângulo verde", "água, espuma"], ["B", "líquidos inflamáveis", "■ quadrado vermelho", "espuma, CO₂, pó"],
      ["C", "equipamento elétrico energizado", "● círculo azul", "CO₂, pó (nunca água)"], ["D", "metais combustíveis", "★ estrela amarela", "pó químico especial"]] },
  },
  {
    id: "metodos", tema: "incendio", nome: "Métodos de extinção",
    kw: ["resfriamento", "abafamento", "isolamento", "reação em cadeia", "reacao em cadeia", "método", "metodo"],
    itens: [],   // usa os itens do grupo "fogo"
    tabela: { cab: ["Método", "Tira", "Como"], linhas: [
      ["Resfriamento", "o calor", "água"], ["Abafamento", "o oxigênio", "espuma, CO₂, cobertor"], ["Isolamento", "o combustível", "fechar a válvula, remover o material"], ["Quebra da reação em cadeia", "a reação", "pó químico"]] },
  },
  {
    id: "coletes", tema: "sobrevivencia", nome: "Classes de colete",
    kw: ["colete"],
    itens: [
      { kw: ["classe i ", "tipo i "], t: "Colete classe I: navegação oceânica (padrão SOLAS)." },
      { kw: ["classe ii ", "tipo ii "], t: "Colete classe II: navegação costeira." },
      { kw: ["classe iii ", "tipo iii "], t: "Colete classe III: navegação interior; no barco de grande porte (24 m ou mais) só a III." },
      { kw: ["classe iv ", "tipo iv "], t: "Colete classe IV: trabalho junto à borda." },
      { kw: ["classe v ", "tipo v "], t: "Colete classe V: esporte (moto aquática, esqui, banana-boat); vale na interior em barcos até 24 m." },
    ],
    tabela: { cab: ["Classe", "Uso"], linhas: [
      ["I", "navegação oceânica (SOLAS)"], ["II", "navegação costeira"], ["III", "navegação interior (a única no grande porte)"], ["IV", "trabalho junto à borda"], ["V", "esporte; também interior em barcos até 24 m"]] },
  },
  {
    id: "homem-ao-mar", tema: "sobrevivencia", nome: "Homem ao mar",
    kw: ["homem ao mar", "williamson", "boutakow", "anderson"],
    itens: [
      { kw: ["williamson"], t: "Williamson: 60° para o bordo da queda e leme todo ao contrário. A melhor à noite ou quando se perdeu a pessoa de vista." },
      { kw: ["boutakow"], t: "Boutakow: 70° para um bordo e leme todo ao contrário. Volta exatamente sobre a própria esteira." },
      { kw: ["anderson"], t: "Anderson: guinada direta para o bordo da queda. A mais rápida, com a pessoa à vista." },
      { kw: ["bordo oposto", "bordo contrário", "bordo contrario"], t: "Guina-se para o MESMO bordo da queda: a popa e o hélice se afastam da vítima." },
    ],
    tabela: { cab: ["Manobra", "Como", "Quando"], linhas: [
      ["Primeira ação", "gritar \"homem ao mar\" pelo bordo e guinar para o bordo da queda", "sempre"], ["Anderson", "guinada direta para o bordo da queda", "pessoa à vista (a mais rápida)"],
      ["Williamson", "60° para o bordo da queda, depois leme todo ao contrário", "à noite, mar grosso, pessoa fora de vista"], ["Boutakow", "70° para um bordo, depois leme todo ao contrário", "voltar sobre a própria esteira"]] },
  },
  {
    id: "categorias", tema: "legislacao", nome: "Categorias de amador",
    kw: ["arrais", "mestre", "capitão", "capitao", "motonauta", "veleiro", "categoria"],
    itens: [
      { kw: ["arrais"], t: "Arrais-Amador: navegação interior (rios, lagos, represas, baías)." },
      { kw: ["mestre"], t: "Mestre-Amador: navegação costeira, até 20 milhas da costa. Exige ser Arrais." },
      { kw: ["capitão", "capitao"], t: "Capitão-Amador: navegação oceânica, sem limite. Exige ser Mestre." },
      { kw: ["motonauta"], t: "Motonauta: moto aquática, na navegação interior." },
      { kw: ["veleiro"], t: "Veleiro: barcos miúdos só a vela, navegação interior; a partir de 8 anos, com autorização dos pais." },
    ],
    tabela: { cab: ["Categoria", "Onde pode navegar", "Observação"], linhas: [
      ["Veleiro", "miúdos só a vela, interior", "a partir de 8 anos; carteira facultativa"], ["Motonauta", "moto aquática, interior", "NORMAM-212"], ["Arrais-Amador", "interior", "18 anos"],
      ["Mestre-Amador", "costeira, até 20 milhas", "precisa ser Arrais"], ["Capitão-Amador", "oceânica, sem limite", "precisa ser Mestre"]] },
  },
  {
    id: "distancias", tema: "legislacao", nome: "Distâncias e números",
    kw: ["metros", "praia", "plataforma", "milhas", "distância", "distancia", "anos", "nós"],
    itens: [
      { kw: ["100 m", "100 metros"], t: "100 m da linha de base: remo e vela." },
      { kw: ["200 m", "200 metros"], t: "200 m: barco a motor, da linha de base da praia; e distância mínima de instalações militares." },
      { kw: ["500 m", "500 metros"], t: "500 m: distância mínima de plataformas de petróleo." },
      { kw: ["1.000 m", "1000 m", "mil metros"], t: "1.000 m: distância de um caça-minas." },
      { kw: ["20 milhas"], t: "20 milhas: limite da navegação costeira (Mestre)." },
      { kw: ["3 nós", "três nós", "tres nos"], t: "3 nós: velocidade máxima para chegar ou sair da praia, na perpendicular." },
      { kw: ["10 anos", "dez anos"], t: "A carteira vale 10 anos (5 anos para quem tem 65 ou mais)." },
      { kw: ["90 dias"], t: "90 dias: prazo para resolver a apreensão antes do leilão." },
    ],
    tabela: { cab: ["Número", "Regra"], linhas: [
      ["100 m", "remo e vela, a partir da linha de base da praia"], ["200 m", "motor, a partir da linha de base; e de instalações militares"], ["3 nós", "velocidade máxima para chegar ou sair da praia"],
      ["500 m", "de plataformas de petróleo"], ["1.000 m", "de caça-minas"], ["20 milhas", "limite da navegação costeira"], ["1.852 m", "uma milha náutica"],
      ["10 anos", "validade da carteira (5 anos com 65 ou mais)"], ["8 anos", "idade mínima do Veleiro"], ["18 anos", "idade mínima das outras categorias"]] },
  },
  {
    id: "nos", tema: "marinharia", nome: "Nós e voltas",
    kw: ["lais de guia", "volta do fiel", "nó direito", "no direito", "escota", "catau", "nó de oito", "volta redonda", "volta de cunho", "bitola"],
    itens: [
      { kw: ["lais de guia"], t: "Lais de guia: alça fixa que não corre nem aperta. O nó do salvamento." },
      { kw: ["volta do fiel"], t: "Volta do fiel: dois cotes, um contra o outro. Prende o cabo num poste ou mastro; pendura as defensas." },
      { kw: ["nó direito", "no direito"], t: "Nó direito: emenda cabos da MESMA bitola." },
      { kw: ["escota"], t: "Nó de escota: emenda cabos de bitolas DIFERENTES." },
      { kw: ["catau"], t: "Catau: encurta um cabo sem cortá-lo." },
      { kw: ["nó de oito", "no de oito"], t: "Nó de oito: batente no chicote, para o cabo não escapar." },
      { kw: ["volta redonda"], t: "Volta redonda com dois cotes: amarra numa argola ou boia e solta mesmo sob tensão." },
      { kw: ["volta de cunho"], t: "Volta de cunho: prende a espia no cunho, em forma de 8." },
    ],
    tabela: { cab: ["Nó", "Serve para"], linhas: [
      ["Lais de guia", "alça fixa que não corre (salvamento)"], ["Volta do fiel", "prender em poste ou mastro; pendurar defensas"], ["Nó direito", "emendar cabos da mesma bitola"],
      ["Nó de escota", "emendar cabos de bitolas diferentes"], ["Volta redonda com dois cotes", "amarrar em argola ou boia"], ["Nó de oito", "batente no chicote"], ["Volta de cunho", "prender a espia no cunho"], ["Catau", "encurtar o cabo sem cortar"]] },
  },
  {
    id: "mares-ventos", tema: "navegacao", nome: "Marés, brisas e frentes",
    kw: ["maré", "mare", "preamar", "baixa-mar", "sizígia", "sizigia", "quadratura", "brisa", "terral", "frente fria"],
    itens: [
      { kw: ["sizígia", "sizigia", "lua nova", "lua cheia"], t: "Sizígia (lua nova e cheia): amplitude da maré máxima." },
      { kw: ["quadratura", "quarto"], t: "Quadratura (quartos): amplitude mínima." },
      { kw: ["preamar"], t: "Preamar: maré cheia. Baixa-mar: maré vazia. Entre uma e outra, cerca de 6 horas." },
      { kw: ["vazante"], t: "Vazante: maré descendo. Enchente: maré subindo. Estofo: o momento parado." },
      { kw: ["terral", "brisa terrestre"], t: "Terral (brisa terrestre): à noite, da terra para o mar." },
      { kw: ["brisa marítima", "brisa maritima", "viração"], t: "Brisa marítima: de dia, do mar para a terra." },
    ],
    tabela: { cab: ["Fenômeno", "O que é"], linhas: [
      ["Sizígia (nova e cheia)", "amplitude máxima"], ["Quadratura (quartos)", "amplitude mínima"], ["Enchente / vazante", "maré subindo / descendo"], ["Estofo", "maré parada, na preamar ou baixa-mar"],
      ["Brisa marítima", "de dia, do mar para a terra"], ["Terral", "à noite, da terra para o mar"], ["Frente fria chegando", "o tempo piora: não saia"]] },
  },
];

const limpa = (t) => " " + String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9,.]+/g, " ").replace(/(\D)[,.]|[,.](\D)/g, "$1 $2").replace(/\s+/g, " ").trim() + " ";
const chave = (w) => (w.endsWith(" ") ? limpa(w) : limpa(w).trimEnd());
const casa = (texto, kws) => kws.some((w) => texto.includes(chave(w)));

// Explicações para a alternativa marcada errado: até 2, do mesmo tema, que não descrevam também a resposta certa.
export function pegadinha(q, k) {
  if (!k || k === q.correta) return [];
  const alt = limpa(q.alternativas[k]), certa = limpa(q.alternativas[q.correta]);
  const itens = GRUPOS.filter((g) => g.tema === q.tema).flatMap((g) => (g.itens.length ? g.itens : GRUPOS.find((x) => x.id === "fogo").itens));
  const vistos = new Set(), out = [];
  for (const it of itens) if (casa(alt, it.kw) && !casa(certa, it.kw) && !vistos.has(it.t)) { vistos.add(it.t); out.push(it.t); }
  return out.slice(0, 2);
}

// Questões do banco de um grupo (pelo enunciado ou pela resposta certa).
export function questoesDoGrupo(Q, g) {
  return Q.filter((q) => q.tema === g.tema && !q.revisar && casa(limpa(q.enunciado + " " + q.alternativas[q.correta]), g.kw));
}
