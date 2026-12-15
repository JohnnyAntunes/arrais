// "Teste rápido" no fim de cada seção do curso: palavras-chave que escolhem, no banco,
// questões do mesmo tema que tratam do assunto da seção (procuradas no enunciado e na resposta certa).
// Uma lista por seção, na mesma ordem das seções do módulo. Lista vazia = sem teste naquela seção.

export const CHECAGEM = {
  marinharia: [
    ["boreste", "bombordo", "bochecha", "alheta", "meia-nau", "meia nau", "popa", "proa"],
    ["calado", "borda livre", "pontal", "boca", "obras vivas", "obras mortas", "deslocamento", "quilha", "costado", "convés", "conves"],
    ["leme", "hélice", "helice", "madre", "cana do leme", "curva de giro"],
    ["estabilidade", "abicad", "derrabad", "adern", "banda", "caturro", "balanço", "metacêntrica", "metacentrica", "empuxo", "emborc", "superfície livre", "superficie livre", "alquebr", "à capa", "capear", "mar de través", "peso"],
    ["combustível", "combustivel", "terços", "previsão do tempo", "aviso de saída", "plano de navegação", "ventil", "lotação"],
    ["barlavento", "sotavento", "orçar", "orcar", "arribar", "bolina", "retranca", "cambar", "jaibe", "vela grande", "buja"],
    ["espia", "lançante", "lancante", "spring", "travessa"],
    ["volta do fiel", "lais de guia", "catau", "volta redonda", "chicote", "seio", "cote", "nó direito", "nó de escota", "nó de oito", "volta de cunho", "bitola"],
    ["atracar", "largar", "atracação", "atracacao", "desatrac", "cais", "boia de amarração"],
    ["fundear", "fundeio", "fundeadouro", "âncora", "ancora", "filame", "amarra", "garrar", "garra", "tença", "tenca", "suspender"],
  ],
  ripeam: [
    ["regulamento internacional", "ripeam"],
    ["roda a roda", "rumos cruzados", "cruzamento", "ultrapass", "alcança", "alcanca"],
    ["sem governo", "manobra restrita", "capacidade de manobra", "engajada na pesca", "pescando", "canal estreito", "visibilidade restrita", "preferência", "preferencia"],
    ["luz de mastro", "luzes de mastro", "luzes de bordo", "luz de bordo", "luz de alcançado", "luz circular", "luzes de navegação", "112,5", "135"],
    ["fundead", "encalhad", "esfera", "balão", "balao", "cilindro", "losango", "cone", "pedido de socorro", "sinal de perigo", "sinais de perigo", "caça-minas", "colchão de ar"],
    ["apito", "apitos", "curto", "longo", "sino", "gongo", "sinal sonoro", "sinais sonoros"],
  ],
  balizamento: [
    ["iala", "racon", "direção convencional", "direcao convencional", "perigo novo", "auxílio à navegação"],
    ["lateral", "laterais", "canal preferencial", "numeração", "numeracao", "cônica", "conica", "cilíndrica", "cilindrica", "encarnad"],
    ["cardinal", "cardinais"],
    ["perigo isolado", "águas seguras", "aguas seguras", "especial", "especiais", "farol", "farolete"],
    ["fluvial", "margem", "ponte", "hidrovia", "placa", "jusante", "montante"],
  ],
  navegacao: [
    ["milha", "glonass", "satélite", "satelite", "profundidade de um local", "agulha", "bússola", "bussola", "gps", "ecobatímetro", "ecobatimetro", "odômetro", "odometro", "tacômetro", "tacometro", "carta náutica", "cartas náuticas"],
    ["barômetro", "barometro", "pressão", "pressao", "frente fria", "frente quente", "brisa", "terral", "nevoeiro", "coriolis", "meteorolog"],
    ["beaufort", "vento nordeste", "frente fria", "nuvem", "nuvens", "cumulonimbus", "cumulus", "stratus", "cirrus", "rajada", "umidade", "orvalho", "anemômetro", "anemometro", "pluviômetro", "higrômetro"],
    ["maré", "mare", "preamar", "baixa-mar", "baixa mar", "sizígia", "sizigia", "quadratura", "amplitude", "estofo", "enchente", "vazante"],
    ["vhf", "canal 16", "mayday", "pan-pan", "pan pan", "securite", "sécurité", "rádio", "radio", "dsc", "silêncio", "salvamar"],
    ["bandeira", "embandeiramento", "cerimonial"],
  ],
  incendio: [
    ["triângulo", "triangulo", "combustão", "combustao", "tetraedro", "comburente", "fulgor", "ignição", "ignicao", "elementos"],
    ["resfriamento", "abafamento", "isolamento", "reação em cadeia", "reacao em cadeia", "método", "metodo"],
    ["classe", "extintor", "pó químico", "po quimico", "co2", "co₂", "espuma"],
    ["prevenção", "prevencao", "barlavento", "halon", "volátil", "volatil", "voláteis", "volateis", "condução", "convecção", "irradiação", "sistema fixo", "botijão", "botijao"],
    ["abastec", "abastecimento", "tanque", "derram"],
  ],
  sobrevivencia: [
    ["colete"],
    ["boia circular", "boias circulares", "balsa", "pirotécn", "pirotecn", "foguete", "facho", "fumígeno", "fumigeno", "palamenta", "baleeira"],
    ["náufrago", "naufrago", "água potável", "agua potavel", "ração", "racao", "tubarão", "tubarao", "âncora flutuante", "ancora flutuante", "na balsa"],
    ["homem ao mar", "williamson", "boutakow", "anderson", "caiu", "cair na água"],
    ["hipotermia", "água fria", "agua fria", "saltar", "pular na água", "abandon", "óleo", "oleo", "flutua"],
    ["piranha", "candiru", "jacaré", "jacare", "sucuri", "arraia", "tronco", "toras"],
  ],
  socorros: [
    ["primeiros socorros", "estado de choque", "coluna", "avaliação", "avaliacao", "prioridade"],
    ["parada", "massagem", "rcp", "compressões", "compressoes", "boca a boca", "respiração artificial", "respiracao artificial", "ressuscit", "pupila"],
    ["hemorragia", "torniquete", "sangue", "sangramento", "hemostasia"],
    ["queimadura", "queimad", "bolha"],
    ["fratura", "tala", "choque elétrico", "choque eletrico", "exaustão", "exaustao", "insolação", "insolacao", "imobiliz"],
    ["convuls", "engasg", "heimlich", "intoxica", "envenen", "picada", "peçonhent", "peconhent", "geladura", "intermação", "intermacao", "hipotermia"],
    ["afoga"],
  ],
  legislacao: [
    ["lesta", "rlesta", "normam", "autoridade marítima", "autoridade maritima", "dpc"],
    ["arrais", "mestre-amador", "mestre amador", "capitão-amador", "capitao amador", "motonauta", "veleiro", "habilitação", "habilitacao", "carteira", "categoria"],
    ["lotação", "lotacao", "tripulação", "tripulacao", "tripulante", "comandante", "miúda", "miuda", "médio porte", "medio porte", "grande porte", "navegação interior", "navegação costeira", "passageiro", "inspeção naval", "inspecao naval"],
    ["praia", "área seletiva", "area seletiva", "áreas seletivas", "plataforma", "arrebentação", "arrebentacao", "banhistas", "área de segurança"],
    ["inscri", "título de inscrição", "titulo de inscricao", "prpm", "tribunal marítimo", "tribunal maritimo", "registro", "documento"],
    ["equipamento", "material de salvatagem", "dotação", "dotacao", "aviso de saída", "aviso de saida", "aluguel", "fretamento"],
    ["infração", "infracao", "infrações", "multa", "penalidade", "suspensão", "suspensao", "apreens", "reincid", "embargo", "cancelamento"],
    ["moto aquática", "moto aquatica", "motos aquáticas", "jet"],
  ],
};

// Perguntas escritas a partir do texto do curso, para as seções que quase não têm questões no banco.
// Formato igual ao do banco; "explica" aparece depois da resposta.
const X = (enunciado, alternativas, correta, explica) => ({ enunciado, alternativas, correta, explica });
export const EXTRAS = {
  marinharia: {
    4: [X("Pela regra dos terços, como se divide o combustível para um passeio?", { a: "1/3 para ir, 1/3 para voltar e 1/3 de reserva", b: "Metade para ir e metade para voltar", c: "2/3 para ir e 1/3 para voltar" }, "a", "Um terço fica sempre de reserva, para imprevistos."),
        X("A previsão indica frente fria chegando. O que fazer?", { a: "Sair mais cedo para voltar antes dela", b: "Não sair", c: "Sair só com coletes vestidos" }, "b", "Com aviso de mau tempo ou frente fria chegando, fique no cais."),
        X("O que fazer logo antes de dar a partida no motor?", { a: "Encher o tanque até a boca", b: "Ventilar o compartimento do motor", c: "Desligar o VHF" }, "b", "Os vapores de combustível se acumulam no porão. Ventile antes de ligar.")],
    5: [X("O que é orçar?", { a: "Afastar a proa do vento", b: "Aproximar a proa da direção do vento", c: "Passar a popa pelo vento" }, "b", "Orçar = a proa vai para o vento. Arribar = a proa sai do vento."),
        X("Um veleiro com o motor ligado, para o RIPEAM, é:", { a: "Embarcação a vela", b: "Embarcação a motor", c: "Embarcação sem governo" }, "b", "Com o motor ligado, conta como barco a motor."),
        X("Barlavento é:", { a: "O lado de onde vem o vento", b: "O lado para onde o vento vai", c: "A vela da frente" }, "a", "Sotavento é o lado para onde o vento vai.")],
    7: [X("Qual nó faz uma alça fixa, que não corre nem aperta, usada no salvamento?", { a: "Nó direito", b: "Lais de guia", c: "Catau" }, "b", "Lais de guia: passe a alça pelo corpo da pessoa."),
        X("Para emendar dois cabos de bitolas diferentes, use:", { a: "Nó de escota", b: "Nó direito", c: "Volta do fiel" }, "a", "Nó direito emenda cabos da mesma bitola; o de escota, de bitolas diferentes."),
        X("Para que serve o catau?", { a: "Prender o cabo num poste", b: "Encurtar um cabo sem cortá-lo", c: "Fazer um batente no chicote" }, "b", "O batente no chicote é o nó de oito.")],
  },
  balizamento: {
    0: [X("Qual sistema de balizamento o Brasil usa?", { a: "IALA A", b: "IALA B", c: "Sistema cardinal" }, "b", "IALA B: B de Brasil."),
        X("Um perigo novo, ainda fora das cartas, é balizado:", { a: "Com uma boia amarela", b: "Em dobro, com dois sinais iguais", c: "Só com luz" }, "b", "O perigo novo recebe sinalização dobrada."),
        X("O que faz o RACON?", { a: "Mostra um sinal na tela do radar quando atingido por ele", b: "Emite som de apito", c: "Mede a profundidade" }, "a", "Facilita identificar o sinal no radar.")],
  },
  navegacao: {
    0: [X("Uma milha náutica tem:", { a: "1.000 m", b: "1.609 m", c: "1.852 m" }, "c", "Milha = distância (1.852 m). Nó = velocidade (1 milha por hora)."),
        X("Qual instrumento mede a profundidade?", { a: "Ecobatímetro", b: "Odômetro", c: "Tacômetro" }, "a", "Odômetro mede a distância navegada; tacômetro, as rotações do motor.")],
    1: [],
    2: [X("Qual nuvem traz trovoada, rajadas e às vezes granizo?", { a: "Cirrus", b: "Cumulonimbus", c: "Stratus" }, "b", "Cumulonimbus tem forma de torre ou bigorna. É a mais perigosa."),
        X("A partir de qual força na escala Beaufort não se deve sair com barco pequeno?", { a: "Força 2", b: "Força 4", c: "Força 6" }, "c", "Força 4 já pede cuidado; força 6 ou mais, fique no cais."),
        X("Qual instrumento mede a pressão atmosférica?", { a: "Barômetro", b: "Higrômetro", c: "Anemômetro" }, "a", "Higrômetro mede a umidade; anemômetro, o vento.")],
    3: [X("A maré é causada principalmente:", { a: "Pelo vento", b: "Pela Lua", c: "Pelas correntes" }, "b", "Principalmente pela atração da Lua."),
        X("Em que fase da Lua a amplitude da maré é maior?", { a: "Nova e cheia (sizígia)", b: "Quartos (quadratura)", c: "É sempre igual" }, "a", "Na quadratura a amplitude é mínima."),
        X("Quanto tempo passa, em média, entre a preamar e a baixa-mar seguinte?", { a: "Cerca de 3 horas", b: "Cerca de 6 horas", c: "Cerca de 12 horas" }, "b", "São 2 preamares e 2 baixa-mares por dia.")],
    4: [X("Qual canal de VHF é de chamada e socorro?", { a: "Canal 16", b: "Canal 68", c: "Canal 70" }, "a", "Feito o contato, passe para um canal de trabalho e deixe o 16 livre."),
        X("Qual palavra indica perigo e socorro, com vida em risco?", { a: "PAN-PAN", b: "SÉCURITÉ", c: "MAYDAY" }, "c", "PAN-PAN é urgência; SÉCURITÉ, aviso de segurança.")],
    5: [X("Em águas brasileiras, a bandeira nacional fica içada na popa:", { a: "Das 8h ao pôr do sol", b: "24 horas por dia", c: "Só em datas comemorativas" }, "a", "Entre 8h e o pôr do sol."),
        X("Que bandeira sinaliza homem ao mar?", { a: "A (Alfa)", b: "O (Oscar)", c: "B (Bravo)" }, "b", "A bandeira A indica mergulhador na água.")],
  },
  incendio: {
    4: [X("Antes de abastecer, o que se faz com os passageiros?", { a: "Ficam a bordo, de colete", b: "Desembarcam", c: "Ficam no porão" }, "b", "Motor desligado, gente fora, ninguém fuma."),
        X("Por que não encher o tanque até a boca?", { a: "O combustível dilata", b: "O barco fica pesado na proa", c: "A bomba quebra" }, "a", "Com o calor, o combustível dilata e transborda."),
        X("Os vapores de gasolina:", { a: "Sobem e saem sozinhos", b: "São mais pesados que o ar e se acumulam no porão", c: "Não pegam fogo" }, "b", "Por isso se ventila o compartimento do motor antes de ligar.")],
  },
  sobrevivencia: {
    3: [X("Alguém caiu pelo boreste. Para que lado você guina?", { a: "Para boreste", b: "Para bombordo", c: "Não guina, só para o motor" }, "a", "Guine para o bordo da queda: a popa e o hélice se afastam da vítima."),
        X("Qual curva é a mais indicada à noite, quando se perdeu a pessoa de vista?", { a: "Anderson", b: "Williamson", c: "Boutakow" }, "b", "Anderson é a mais rápida, para quando a pessoa está à vista."),
        X("Quantas pessoas devem ficar apontando para a vítima?", { a: "Uma só, sem perdê-la de vista", b: "Todas a bordo", c: "Nenhuma, quem pilota olha" }, "a", "Uma pessoa dedicada só a isso.")],
    5: [X("Qual destes NÃO é um perigo típico dos rios?", { a: "Piranha", b: "Tubarão", c: "Arraia" }, "b", "Tubarão é perigo do mar."),
        X("Para não pisar numa arraia na beira do rio:", { a: "Ande depressa", b: "Arraste os pés no fundo", c: "Ande de costas" }, "b", "A arraia fica na lama e tem ferrão venenoso na cauda.")],
  },
  socorros: {
    6: [X("A vítima de afogamento respira. O que fazer?", { a: "Deitá-la de lado e aquecê-la", b: "Começar a massagem cardíaca", c: "Virá-la de cabeça para baixo para sair a água" }, "a", "Posição lateral de segurança e aquecimento."),
        X("A vítima não respira. O que fazer?", { a: "Tentar primeiro tirar a água dos pulmões", b: "Iniciar as ventilações e a RCP", c: "Esperar o socorro sem mexer nela" }, "b", "Não perca tempo tentando tirar a água.")],
  },
  legislacao: {
    5: [X("Os equipamentos obrigatórios seguem:", { a: "A classificação que consta no TIE", b: "O lugar onde o barco está navegando", c: "A carteira do condutor" }, "a", "Equipamento = TIE. Carteira = área onde você navega."),
        X("Numa embarcação miúda na navegação interior, o equipamento exigido é:", { a: "Coletes classe III ou V, um por pessoa", b: "Balsa salva-vidas", c: "Rádio VHF" }, "a", "Miúda: só colete. A balsa é só na navegação oceânica.")],
    7: [X("Em que horário a moto aquática pode navegar?", { a: "Entre o nascer e o pôr do sol", b: "A qualquer hora, com luzes", c: "Só até o meio-dia" }, "a", "E a partir de 200 m da linha de base."),
        X("Por que a moto aquática só faz curva acelerada?", { a: "Porque não tem leme: quem direciona é o jato", b: "Porque o motor desliga sozinho", c: "Porque o leme é pequeno" }, "a", "Soltou o acelerador, perdeu a direção.")],
  },
};

const limpa = (t) => " " + String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim() + " ";

// Cada questão do banco vai para a seção cujas palavras-chave mais combinam com ela
// (soma do tamanho das chaves encontradas; no enunciado vale o dobro). Sem as marcadas para revisar.
const cache = new Map(), idx = new Map();
function distribui(Q, tema) {
  if (cache.has(tema)) return cache.get(tema);
  const secs = (CHECAGEM[tema] || []).map((kws) => kws.map((w) => limpa(w).trimEnd()));
  const por = secs.map(() => []);
  for (const q of Q) {
    if (q.tema !== tema || q.revisar) continue;
    const en = limpa(q.enunciado), re = limpa(q.alternativas[q.correta]);
    let melhor = -1, top = 0;
    secs.forEach((ch, k) => {
      let sc = 0;
      for (const c of ch) { if (en.includes(c)) sc += 2 * c.length; else if (re.includes(c)) sc += c.length; }
      if (sc > top) { top = sc; melhor = k; }
    });
    if (melhor >= 0) { por[melhor].push(q); idx.set(q.id, melhor); }
  }
  cache.set(tema, por);
  return por;
}
export const questoesDaSecao = (Q, tema, k) => distribui(Q, tema)[k] || [];
// Seção do curso (índice no módulo do tema) que trata da questão; -1 se nenhuma combina.
export function secaoDe(Q, q) { distribui(Q, q.tema); return idx.has(q.id) ? idx.get(q.id) : -1; }
