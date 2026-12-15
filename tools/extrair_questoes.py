"""Extrai as questões do material em ../../ (pasta 'simu arrais') para data/questoes.json.

Fontes:
  - cap N.txt + cap N-resp.txt  (questionário DPC 1996, alternativas a-d, gabarito separado)
  - anexo.txt + anexo-resp.txt
  - S1..S4.pdf (simulados com alternativas A-E; a correta está em vermelho)
  - simulado-ARRAIS-AMADOR-1.pdf, -2.pdf e Simulado-3.pdf (alternativas a-e, gabarito no final)

Uso:  python tools/extrair_questoes.py
Gera também tools/relatorio_extracao.txt com problemas encontrados.
"""
import json, re, sys, unicodedata, difflib
from pathlib import Path

AQUI = Path(__file__).resolve().parent
SITE = AQUI.parent
FONTE = SITE.parent
RELATORIO = []
NOTAS = {}

TEMA_CAP = {1: "ripeam", 2: "balizamento", 3: "marinharia", 4: "navegacao",
            5: "incendio", 6: "socorros", 7: "sobrevivencia", 8: "legislacao"}

# correções de digitação evidentes no material original
CORRECOES = {
    "bosdos": "bordos", "proferência": "preferência", "fazr ": "fazer ", "porceder": "proceder",
    "publicaão": "publicação", "prevêo": "prevê o", "superície": "superfície", "home ao mar": "homem ao mar",
    "Ripeão": "RIPEAM", "sí,": "si,", "dispoem": "disponham", "ma embarcação em faina": "Uma embarcação em faina",
}


def limpa(t: str) -> str:
    t = t.replace("“", '"').replace("”", '"').replace("‘", "'").replace("’", "'")
    t = re.sub(r"\s+", " ", t).strip()
    for a, b in CORRECOES.items():
        t = t.replace(a, b)
    t = re.sub(r"\s+([,.;:?!])", r"\1", t)
    t = t.rstrip(";").strip()
    if t and t[0].islower():
        t = t[0].upper() + t[1:]
    return t


def norm(t: str) -> str:
    t = unicodedata.normalize("NFD", t.lower())
    t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", " ", t).strip()


RE_Q = re.compile(r"^\s*(\d{1,2})\s*\)\s*(.*)$")
RE_A = re.compile(r"^\s*([a-eA-E])\s*\)\s*(.*)$")


def parse_txt(texto: str):
    """Retorna lista de (num, enunciado, {letra: texto})."""
    qs, cur, alt = [], None, None
    for linha in texto.splitlines():
        if not linha.strip():
            continue
        m = RE_Q.match(linha)
        if m and (cur is None or cur["alts"]):
            cur = {"num": int(m.group(1)), "enun": m.group(2), "alts": {}}
            qs.append(cur); alt = None
            continue
        m = RE_A.match(linha)
        if m and cur is not None:
            alt = m.group(1).lower()
            cur["alts"][alt] = m.group(2)
            continue
        if cur is None:
            continue
        if alt:
            cur["alts"][alt] += " " + linha.strip()
        else:
            cur["enun"] += " " + linha.strip()
    for q in qs:
        q["enun"] = limpa(q["enun"])
        q["alts"] = {k: limpa(v) for k, v in q["alts"].items()}
    return qs


def parse_resp(texto: str):
    """Gabarito: enunciado repetido seguido de UMA alternativa. Retorna {num: (letra, texto, enunciado)}."""
    out = {}
    for q in parse_txt(texto):
        if q["alts"]:
            letra, txt = next(iter(q["alts"].items()))
            # observações do autor do gabarito: "[q.12 considerar ...]" e "obs: ..."
            for n, nota in re.findall(r"\[q\.\s*(\d+)\s+([^\]]+)\]", txt):
                NOTAS[(texto[:200], int(n))] = limpa(nota)
            m = re.search(r"\bobs:\s*(.*)$", txt, re.I)
            if m:
                NOTAS[(texto[:200], q["num"])] = limpa(m.group(1))
            txt = re.split(r"\s-{3,}|\bobs:", txt, flags=re.I)[0]
            out.setdefault(q["num"], []).append((letra, txt, q["enun"]))
    return out


def ler(p: Path) -> str:
    b = p.read_bytes()
    try:
        return b.decode("utf-8")
    except UnicodeDecodeError:
        return b.decode("cp1252")


def corta_cabecalho(texto: str) -> str:
    # remove o "Marque com um X..." e cabeçalhos antes da primeira questão
    i = texto.find("Marque com um X")
    return texto[i:] if i >= 0 else texto


def casa_gabarito(q, candidatos, fonte):
    """Escolhe a letra correta casando o texto da resposta com as alternativas."""
    melhor = None
    for letra, txt, enun in candidatos:
        sim_en = difflib.SequenceMatcher(None, norm(enun), norm(q["enun"])).ratio()
        scores = {k: difflib.SequenceMatcher(None, norm(txt), norm(v)).ratio() for k, v in q["alts"].items()}
        k_best = max(scores, key=scores.get)
        cand = (sim_en + scores[k_best], k_best, scores[k_best], letra, sim_en)
        if melhor is None or cand[0] > melhor[0]:
            melhor = cand
    if melhor is None:
        RELATORIO.append(f"{fonte} q{q['num']}: sem gabarito")
        return None
    _, k_best, s_alt, letra, sim_en = melhor
    if sim_en < 0.6:
        RELATORIO.append(f"{fonte} q{q['num']}: enunciado do gabarito difere (sim={sim_en:.2f})")
    if s_alt < 0.75:
        RELATORIO.append(f"{fonte} q{q['num']}: alternativa do gabarito não casa bem (sim={s_alt:.2f}) -> descartada")
        return None
    if k_best != letra:
        RELATORIO.append(f"{fonte} q{q['num']}: letra do gabarito '{letra}' difere do texto, usado texto -> '{k_best}'")
    return k_best


# ---------------- classificação de tema por palavras-chave (anexo e PDFs) -------------
TEMAS_KW = [
    ("balizamento", ["balizamento", "boia", "bóia", "sinal lateral", "cardinal", "marca de tope", "marcas de tope",
                      "perigo isolado", "aguas seguras", "águas seguras", "sinal especial", "iala", "placa", "canal preferencial", "sinal nautico", "sinal náutico"]),
    ("incendio", ["incendio", "incêndio", "extintor", "fogo", "combust", "comburente", "chama", "espuma", "co2", "gas carbonico", "gás carbônico", "agente extintor", "ignição", "ignicao"]),
    ("socorros", ["hemorragia", "queimadura", "fratura", "massagem", "respiração", "respiracao", "vítima", "vitima", "acidentado", "primeiros socorros", "desmaio", "afogad", "choque", "insolação", "torniquete", "envenen", "intoxica", "pulso", "ferid", "calor radiante"]),
    ("sobrevivencia", ["colete", "salva-vidas", "balsa", "boia salva", "bóia salva", "náufrago", "naufrago", "homem ao mar", "pirotécnic", "pirotecnic", "fumígeno", "fumigeno", "facho", "foguete", "abandono", "hipotermia", "sobreviv", "salvatagem", "agua quente", "águas quentes"]),
    ("ripeam", ["ripeam", "abalroamento", "luz de mastro", "luzes de", "luz de alcan", "alcançad", "alcancad", "roda a roda", "rumos cruzados", "apito", "sinal sonoro", "sinais sonoros",
                 "visibilidade restrita", "sem governo", "manobra restrita", "encalhad", "esfera", "balão", "balao", "preferência", "preferencia", "velocidade de segurança", "luzes de navega", "fundeada", "propulsão mecânica"]),
    ("navegacao", ["carta", "milha", "latitude", "longitude", "rumo", "agulha", "bússola", "bussola", "maré", "mare ", "barômetro", "barometro", "vento", "meteor", "brisa", "terral", "vhf", "canal 16", "mayday", "rádio", "radio", "gps", "publicação náutica", "estima", "nó ", "nós", "frente fria", "nevoeiro", "bandeira", "cerimonial", "convenção"]),
    ("marinharia", ["leme", "âncora", "ancora", "amarra", "fundeio", "fundear", "atraca", "espia", "spring", "lançante", "travess", "proa", "popa", "boreste", "bombordo", "calado", "borda livre", "pontal", "boca", "costado",
                     "casco", "obras vivas", "obras mortas", "hélice", "helice", "manobra", "cabo", "nó", "abicad", "derrabad", "estabilidade", "suspender", "garr", "tensa", "filame", "onda", "reboque", "quilha", "convés"]),
    ("legislacao", ["normam", "lesta", "rlesta", "habilita", "arrais", "mestre-amador", "mestre amador", "capitão-amador", "capitao amador", "motonauta", "infra", "multa", "penalidade", "suspens", "capitania",
                     "inscri", "lotação", "lotacao", "tripula", "comandante", "documento", "registro", "tie", "seguro", "dpem", "navegação interior", "navegação costeira", "oceânica", "oceanica", "praia", "banhista",
                     "linha de base", "plataforma", "embarcação miúda", "embarcacao miuda", "esporte e recreio", "certificado", "propriet", "amador", "área de navegação", "area de navegacao", "marina", "rtm"]),
]


def classifica(texto: str) -> str:
    t = " " + texto.lower() + " "
    pontos = {}
    for tema, kws in TEMAS_KW:
        pontos[tema] = sum(t.count(k) for k in kws)
    melhor = max(pontos, key=pontos.get)
    return melhor if pontos[melhor] > 0 else "legislacao"


# --------------------------------------------------------------------------------------
def de_txt():
    qs = []
    arquivos = [(f"cap {n}", TEMA_CAP[n]) for n in range(1, 9)] + [("anexo", None)]
    for base, tema in arquivos:
        perg = parse_txt(corta_cabecalho(ler(FONTE / f"{base}.txt")))
        rtxt = ler(FONTE / f"{base}-resp.txt")
        resp = parse_resp(rtxt)
        for q in perg:
            fonte = f"{base}.txt"
            if len(q["alts"]) < 2 or len(q["enun"]) < 5 or any(len(v) < 1 for v in q["alts"].values()):
                RELATORIO.append(f"{fonte} q{q['num']}: questão vazia ou incompleta -> descartada"); continue
            # gabarito: candidatos com mesmo número, senão busca pelo enunciado em todo o gabarito
            cands = resp.get(q["num"], [])
            todos = [c for v in resp.values() for c in v]
            if not cands or max(difflib.SequenceMatcher(None, norm(c[2]), norm(q["enun"])).ratio() for c in cands) < 0.6:
                cands = todos
            letra = casa_gabarito(q, cands, fonte)
            if not letra:
                continue
            nota = NOTAS.get((rtxt[:200], q["num"]))
            if nota and "fora de uso" in nota.lower():
                RELATORIO.append(f"{fonte} q{q['num']}: conteúdo fora de uso ({nota[:60]}) -> descartada"); continue
            q["enun"] = q["enun"].rstrip(" *")
            qs.append({"nota": nota,
                "id": f"{base.replace(' ', '')}-{q['num']:03d}", "tema": tema or classifica(q["enun"] + " " + " ".join(q["alts"].values())),
                "fonte": fonte, "enunciado": q["enun"], "alternativas": q["alts"], "correta": letra,
            })
    return qs


def eh_vermelho(c):
    r, g, b = c >> 16 & 255, c >> 8 & 255, c & 255
    return r >= 0xB0 and g < 0x50 and b < 0x50


def de_pdf():
    import fitz  # PyMuPDF
    qs = []
    vistos_md5 = {}
    import hashlib
    for nome in ["S1.pdf", "s2.pdf", "s3.pdf", "s4.pdf", "s5.pdf"]:
        p = FONTE / nome
        if not p.exists():
            continue
        h = hashlib.md5(p.read_bytes()).hexdigest()
        if h in vistos_md5:
            RELATORIO.append(f"{nome}: idêntico a {vistos_md5[h]} -> ignorado"); continue
        vistos_md5[h] = nome
        doc = fitz.open(p)
        # linhas com flag de cor vermelha
        linhas = []
        for pg in doc:
            for b in pg.get_text("dict")["blocks"]:
                for l in b.get("lines", []):
                    txt = "".join(s["text"] for s in l["spans"])
                    red = any(eh_vermelho(s["color"]) and s["text"].strip() for s in l["spans"])
                    if txt.strip():
                        linhas.append((txt, red))
        perg, cur, alt = [], None, None
        for txt, red in linhas:
            m = RE_Q.match(txt)
            if m and (cur is None or cur["alts"]) and not RE_A.match(txt):
                cur = {"num": int(m.group(1)), "enun": m.group(2), "alts": {}, "red": set()}
                perg.append(cur); alt = None; continue
            m = RE_A.match(txt)
            if m and cur is not None and m.group(1).isupper():
                alt = m.group(1).lower(); cur["alts"][alt] = m.group(2)
                if red: cur["red"].add(alt)
                continue
            if cur is None:
                continue
            if alt:
                cur["alts"][alt] += " " + txt.strip()
                if red: cur["red"].add(alt)
            else:
                cur["enun"] += " " + txt.strip()
        for q in perg:
            q["enun"] = limpa(q["enun"]); q["alts"] = {k: limpa(v) for k, v in q["alts"].items()}
            fonte = nome
            if len(q["red"]) != 1:
                RELATORIO.append(f"{fonte} q{q['num']}: {len(q['red'])} alternativas em vermelho {sorted(q['red'])} -> descartada"); continue
            if len(q["alts"]) < 2:
                RELATORIO.append(f"{fonte} q{q['num']}: alternativas insuficientes -> descartada"); continue
            qs.append({
                "id": f"{Path(nome).stem.lower()}-{q['num']:03d}", "tema": classifica(q["enun"] + " " + " ".join(q["alts"].values())),
                "fonte": fonte, "enunciado": q["enun"], "alternativas": q["alts"], "correta": next(iter(q["red"])),
            })
    return qs


# simulados com gabarito no final ("1 -D"): questões "N - enunciado" e alternativas "a) ..."
SIMULADOS_GAB = [("simulado-ARRAIS-AMADOR-1.pdf", "sa1"), ("simulado-ARRAIS-AMADOR-2.pdf", "sa2"), ("Simulado-3.pdf", "sa3")]
RE_QG = re.compile(r"^\s*(\d{1,2})\s*[-–]+\s*[-–]?\s*(.*)$")
RE_AG = re.compile(r"^\s*([a-e])\s*\)\s*(.*)$")
RE_GAB = re.compile(r"^\s*(\d{1,2})\s*[-–]\s*([A-E])\s*$")


def de_pdf_gabarito():
    import fitz  # PyMuPDF
    qs = []
    for nome, pref in SIMULADOS_GAB:
        p = FONTE / nome
        if not p.exists():
            continue
        linhas = [l for pg in fitz.open(p) for l in pg.get_text().splitlines() if l.strip()]
        i_gab = max(i for i, l in enumerate(linhas) if l.strip().upper() == "GABARITO")
        gab = {}
        for l in linhas[i_gab + 1:]:
            m = RE_GAB.match(l)
            if m: gab[int(m.group(1))] = m.group(2).lower()
        perg, cur, alt = [], None, None
        for l in linhas[:i_gab]:
            if l.strip().upper().startswith("SIMULADO ARRAIS"):
                continue
            m = RE_QG.match(l)
            if m and (cur is None or len(cur["alts"]) >= 2) and int(m.group(1)) == (cur["num"] + 1 if cur else 1):
                cur = {"num": int(m.group(1)), "enun": m.group(2), "alts": {}}
                perg.append(cur); alt = None; continue
            m = RE_AG.match(l)
            if m and cur is not None:
                alt = m.group(1); cur["alts"][alt] = m.group(2); continue
            if cur is None:
                continue
            if alt: cur["alts"][alt] += " " + l.strip()
            else: cur["enun"] += " " + l.strip()
        for q in perg:
            q["enun"] = limpa(q["enun"]); q["alts"] = {k: limpa(v) for k, v in q["alts"].items()}
            letra = gab.get(q["num"])
            if not letra or letra not in q["alts"] or len(q["alts"]) < 2:
                RELATORIO.append(f"{nome} q{q['num']}: sem gabarito ou alternativas incompletas -> descartada"); continue
            qs.append({"id": f"{pref}-{q['num']:03d}", "tema": classifica(q["enun"] + " " + " ".join(q["alts"].values())),
                       "fonte": nome, "enunciado": q["enun"], "alternativas": q["alts"], "correta": letra})
        RELATORIO.append(f"{nome}: {len(perg)} questões lidas, gabarito com {len(gab)} itens")
    return qs


# simulados "simu N.pdf" (exportados de um app de simulado): sem gabarito escrito. A resposta vem dos destaques
# desenhados na página: amarelo = resposta marcada pelo aluno; verde = resposta certa quando o aluno errou.
SIMULADOS_DESTAQUE = [("simu 1.pdf", "sm1"), ("simu 2.pdf", "sm2"), ("simu 3.pdf", "sm3"), ("simu 4.pdf", "sm4")]
RE_QD = re.compile(r"^(\d{1,2})\.\s+(?:\[[^\]]*\]\.?\s*)?(.*)$")
# questões sem destaque e sem equivalente no banco: gabarito conferido pelo site (RIPEAM, NORMAM-211, apostilas)
GABARITO_MANUAL = {
    "sm1-002": "e", "sm1-003": "c", "sm1-008": "e", "sm1-011": "b", "sm1-012": "d", "sm1-015": "a", "sm1-017": "a",
    "sm1-020": "d", "sm1-024": "c", "sm1-025": "a", "sm1-028": "c", "sm1-030": "d", "sm1-031": "e", "sm1-035": "b",
    "sm1-036": "b", "sm2-015": "a", "sm2-016": "e", "sm4-015": "d",
}
# não entram: gabarito incerto
DESCARTAR = {"sm1-034"}


def de_pdf_destaque():
    import fitz
    qs = []
    for nome, pref in SIMULADOS_DESTAQUE:
        p = FONTE / nome
        if not p.exists():
            continue
        perg, cur, alt = [], None, None
        for pg in fitz.open(p):
            hls = [(fitz.Rect(d["rect"]), "verde" if d["fill"][0] < 0.5 else "amarelo") for d in pg.get_drawings() if d.get("fill")]
            for b in pg.get_text("dict")["blocks"]:
                for l in b.get("lines", []):
                    txt = "".join(s["text"] for s in l["spans"]).strip()
                    if not txt:
                        continue
                    lr = fitz.Rect(l["bbox"])
                    cor = next((c for r, c in hls if r.intersects(lr) and abs((r.y0 + r.y1) / 2 - (lr.y0 + lr.y1) / 2) < 6), None)
                    m = RE_QD.match(txt)
                    if m and (cur is None or int(m.group(1)) == cur["num"] + 1):
                        cur = {"num": int(m.group(1)), "enun": m.group(2), "alts": {}, "cor": {}}; perg.append(cur); alt = None; continue
                    m = RE_AG.match(txt)
                    if m and cur is not None:
                        alt = m.group(1); cur["alts"][alt] = m.group(2)
                        if cor: cur["cor"][alt] = cor
                        continue
                    if cur is None:
                        continue
                    if alt:
                        cur["alts"][alt] += " " + txt
                        if cor: cur["cor"][alt] = cor
                    else:
                        cur["enun"] += " " + txt
        for q in perg:
            qid = f"{pref}-{q['num']:03d}"
            if qid in DESCARTAR:
                RELATORIO.append(f"{qid}: descartada (gabarito incerto)"); continue
            if not q["alts"] and re.search("[\uf000-\uf8ff]", q["enun"]):  # alternativas em linha com marcadores
                partes = [x.strip() for x in re.split("[\uf000-\uf8ff]", q["enun"])]
                q["enun"], q["alts"] = partes[0], dict(zip("abcde", partes[1:]))
            q["enun"] = re.sub(r"(?<=[:?])\s*(ok|errei)\s*$", "", limpa(q["enun"]), flags=re.I)
            q["alts"] = {k: limpa(v) for k, v in q["alts"].items()}
            if len(q["alts"]) < 2:
                RELATORIO.append(f"{qid}: alternativas incompletas -> descartada"); continue
            verdes = [k for k, c in q["cor"].items() if c == "verde"]
            amarelas = [k for k, c in q["cor"].items() if c == "amarelo"]
            letra = verdes[0] if len(verdes) == 1 else (amarelas[0] if len(amarelas) == 1 and not verdes else None)
            letra = GABARITO_MANUAL.get(qid, letra)
            qs.append({"id": qid, "tema": classifica(q["enun"] + " " + " ".join(q["alts"].values())), "fonte": nome,
                       "enunciado": q["enun"], "alternativas": q["alts"], "correta": letra})
        RELATORIO.append(f"{nome}: {len(perg)} questões lidas")
    return qs



def de_json_video():
    """Questões dos simulados em vídeo (tools/questoes_video.json): alternativas escritas pelo site."""
    p = AQUI / "questoes_video.json"
    if not p.exists():
        return []
    d = json.loads(p.read_text(encoding="utf-8"))
    qs = []
    for x in d["questoes"]:
        alts = dict(zip("abcde", x["alts"]))
        assert x["correta"] in alts and len(alts) == 5, x["id"]
        qs.append({"id": x["id"], "tema": x["tema"], "fonte": "simulado em vídeo", "enunciado": x["enunciado"],
                   "alternativas": alts, "correta": x["correta"], "nota": d["nota"]})
    RELATORIO.append(f"questoes_video.json: {len(qs)} questões")
    return qs

def de_json_prova():
    """Questões relatadas por alunos que caíram na prova real (tools/questoes_prova.json)."""
    p = AQUI / "questoes_prova.json"
    if not p.exists():
        return []
    d = json.loads(p.read_text(encoding="utf-8"))
    qs = []
    for x in d["questoes"]:
        alts = dict(zip("abcde", x["alts"]))
        assert x["correta"] in alts and len(alts) == 5, x["id"]
        qs.append({"id": x["id"], "tema": x["tema"], "fonte": x.get("fonte", "relato de aluno (prova real)"), "enunciado": x["enunciado"],
                   "alternativas": alts, "correta": x["correta"], "nota": x["nota"]})
    RELATORIO.append(f"questoes_prova.json: {len(qs)} questões")
    return qs

def de_json_simulado6():
    """Simulado 6 do Scribd (tools/questoes_simulado6.json), sem gabarito no original: respostas marcadas pelo site."""
    p = AQUI / "questoes_simulado6.json"
    if not p.exists():
        return []
    d = json.loads(p.read_text(encoding="utf-8"))
    qs = []
    for x in d["questoes"]:
        if x.get("no_banco"):
            continue
        alts = dict(zip("abcde", x["alts"]))
        assert x["correta"] in alts and len(alts) == 5, x["n"]
        qs.append({"id": f"s6-{x['n']:03d}", "tema": x["tema"], "fonte": d["fonte"], "enunciado": x["enunciado"],
                   "alternativas": alts, "correta": x["correta"], "nota": x.get("nota", d["nota"])})
    RELATORIO.append(f"questoes_simulado6.json: {len(qs)} questões")
    return qs

def completa_gabarito(qs):
    """Questão de simulado sem destaque: usa a resposta da mesma pergunta em outra fonte do banco."""
    com = [o for o in qs if o["correta"]]
    for q in qs:
        if q["correta"]:
            continue
        ne = norm(q["enunciado"])
        for o in com:
            sm = difflib.SequenceMatcher(None, norm(o["enunciado"]), ne)
            if sm.quick_ratio() < 0.85 or sm.ratio() < 0.85:
                continue
            certa = norm(o["alternativas"][o["correta"]])
            melhor = max(q["alternativas"], key=lambda k: difflib.SequenceMatcher(None, norm(q["alternativas"][k]), certa).ratio())
            if difflib.SequenceMatcher(None, norm(q["alternativas"][melhor]), certa).ratio() > 0.8:
                q["correta"] = melhor; RELATORIO.append(f"{q['id']}: gabarito {melhor} tirado de {o['id']}"); break
    sem = [q["id"] for q in qs if not q["correta"]]
    for i in sem:
        RELATORIO.append(f"{i}: sem gabarito -> descartada")
    return [q for q in qs if q["correta"]]


# termos que dependem de norma que mudou desde 1996-2002 -> marcar para revisão
REVISAR_KW = ["portaria", "0026/94", "normam-03", "normam 03", "rtm", "regulamento para o tráfego marítimo", "decreto 87", "ministério da marinha",
              "dpem", "cruzeiros", "reais", "r$", "ufir", "inscrição", "tie", "título de inscrição", "carteira de habilitação", "validade", "renova"]


def deduplica(qs):
    finais, chaves = [], {}
    for q in qs:
        k = norm(q["enunciado"])[:120] + "|" + norm(q["alternativas"][q["correta"]])[:60]
        if k in chaves:
            orig = chaves[k]
            orig.setdefault("tambem_em", []).append(q["fonte"])
            continue
        # simulados novos: também descarta quase-duplicatas (mesma pergunta com redação levemente diferente)
        if q["id"].startswith(("sa", "sm")) and q["id"] not in NAO_FUNDIR:
            ne, nc = norm(q["enunciado"]), norm(q["alternativas"][q["correta"]])
            parecida = next((o for o in finais if (o["id"] in QUASE_DUP.get(q["id"], ()) or
                             difflib.SequenceMatcher(None, norm(o["enunciado"]), ne).ratio() > 0.86) and
                             difflib.SequenceMatcher(None, norm(o["alternativas"][o["correta"]]), nc).ratio() > 0.8), None)
            if parecida:
                parecida.setdefault("tambem_em", []).append(q["fonte"])
                RELATORIO.append(f"{q['id']}: quase igual a {parecida['id']} -> fundida")
                continue
        chaves[k] = q
        finais.append(q)
    return finais


# quase-duplicatas conferidas à mão que a similaridade automática não pega
# parecidas no texto mas perguntas diferentes (cardinal sul x norte)
NAO_FUNDIR = {"sa2-038"}
QUASE_DUP = {"sm1-008": ("cap3-041",), "sm2-028": ("sa2-009",), "sm3-008": ("s1-006",), "sm2-019": ("sa2-037",), "sm4-035": ("s2-023",), "sa2-016": ("cap7-001",), "sa3-020": ("sa2-010",), "sa3-022": ("sa3-008",)}


# ajustes manuais de tema (revisados um a um) e de revisão
TEMA_MANUAL = {
    "anexo-002": "legislacao", "anexo-018": "sobrevivencia", "anexo-023": "sobrevivencia", "anexo-031": "legislacao",
    "s1-015": "marinharia", "s1-018": "incendio", "s1-026": "sobrevivencia", "s1-034": "balizamento", "s1-038": "legislacao",
    "s2-019": "ripeam", "s2-024": "navegacao", "s2-028": "marinharia", "s2-032": "socorros",
    "s3-022": "navegacao", "s3-024": "ripeam", "s4-007": "marinharia", "s4-009": "legislacao", "s4-010": "ripeam", "s4-019": "marinharia",
    "sa2-008": "socorros", "sa2-009": "legislacao", "sa2-024": "socorros", "sa2-018": "sobrevivencia", "sa2-034": "ripeam",
    "sm2-001": "legislacao", "sm1-028": "marinharia", "sm2-025": "marinharia", "sm2-036": "navegacao", "sm2-023": "socorros",
    "sm4-005": "ripeam", "sm4-040": "socorros", "sm3-023": "ripeam", "sm4-011": "ripeam", "sm1-015": "sobrevivencia", "sm2-026": "sobrevivencia",
    "sm4-035": "legislacao", "sm3-007": "balizamento", "sm3-040": "ripeam", "sm4-007": "sobrevivencia", "sm3-036": "legislacao",
    "sm3-032": "legislacao", "sm1-035": "ripeam", "sm4-029": "legislacao", "sm4-026": "balizamento", "sm2-028": "legislacao",
    "sa3-008": "legislacao", "sa3-022": "legislacao", "sa3-013": "marinharia", "sa3-037": "balizamento", "sa1-010": "legislacao",
}
REVISAR_MANUAL = {
    "cap8-008": "Caiu na prova real de 14/12/2026 (relato de aluno). Atenção: pela apostila, o barco em más condições (perigo à vida ou à navegação) e o que trafega em área de segurança também podem ser apreendidos, e as duas aparecem aqui como erradas. O gabarito desta questão é o uso comercial de barco de esporte e recreio: na prova, marque essa.",
    "s4-018": "A diretriz atual (AHA/ILCOR) é de 100 a 120 compressões por minuto.",
    "s3-037": "A orientação atual para afogado que não respira é iniciar ventilação e RCP, não tentar expelir água.",
    # conferidas com a NORMAM-211/DPC (Portaria 197, de 23/01/2026) e a NORMAM-212/DPC: desatualizadas
    "cap8-028": "Desatualizada: a NORMAM-211 atual não fixa comprimento mínimo. Embarcação miúda é a de até 6 m. Os 5 m do gabarito são da norma antiga.",
    "cap8-009": "Desatualizada: os códigos de classificação (D-2-j, G-2-j) são da norma antiga. Hoje a habilitação segue a área de navegação: Arrais (interior), Mestre (costeira, até 20 milhas), Capitão (oceânica).",
    "cap8-029": "Desatualizada: os códigos de classificação (D-2-j) não existem mais. Hoje os equipamentos seguem a classificação que consta no TIE, onde quer que o barco esteja navegando.",
    "cap8-030": "Desatualizada: os códigos de classificação (G-2-j) são da norma antiga. Hoje, na navegação interior, conduzem Arrais, Veleiro (só barco a vela) e Motonauta (só moto aquática).",
    "cap8-024": "Desatualizada: hoje o Motonauta faz uma prova própria, de 20 questões em 1h30 (NORMAM-212), diferente da prova de Arrais.",
    "cap8-017": "Desatualizada: pela NORMAM-211 atual, na navegação interior só as embarcações miúdas são dispensadas de agulha e bomba de esgoto. As de médio porte precisam das duas.",
    "cap8-018": "Desatualizada: hoje o aluguel (charter) de barco de esporte e recreio é permitido para recreação de quem aluga, desde que tenha habilitação compatível. Proibido é sublocar ou usar o barco comercialmente.",
    "cap8-016": "Pela NORMAM-211 atual, são de porte obrigatório o TIE (ou a PRPM, só acima de 100 AB) e a carteira do condutor (CHA). Hoje a alternativa 'documento de habilitação do condutor' também está correta.",
    "cap8-015": "Pela NORMAM-211 atual, barco de médio porte com 12 m ou mais leva 2 boias, pelo menos uma com retinida, e iluminação automática (fora da navegação interior). A norma atual não fala em fumígeno na boia.",
    "s2-010": "Pela NORMAM-211 atual, o colete classe V serve para esportes, embarcações miúdas e embarcações de médio porte na navegação interior. Hoje 'Miúdas' e 'De médio porte' também estão corretas.",
    "s4-038": "Gabarito duvidoso: na tabela de infrações das apostilas, 'deixar de inscrever ou de registrar a embarcação' fica no grupo de multa com suspensão de até 60 dias, e não de 30. A multa também se aplica, então mais de uma alternativa pode estar certa.",
    "sa1-025": "Questão ambígua: o gabarito do simulado marca 'evitar acúmulo de peso próximo à proa', mas carregar os pesos junto à quilha, perto de meia-nau, também está correto (é a regra básica de estabilidade).",
    "sa3-010": "Desatualizada: a orientação atual é NÃO provocar vômito em caso de envenenamento ou intoxicação. Ligue para o CIATox (0800 722 6001) ou o SAMU (192) e siga a orientação deles.",
    "sa1-005": "A orientação atual para afogado que não respira é iniciar ventilação e RCP, não tentar expelir água. Se ele respira, deite-o de lado (posição lateral de segurança) e aqueça-o.",
    "sa2-005": "A apostila ENAG (com base na NORMAM) mostra outra insígnia para o Capitão-Amador: duas âncoras douradas com dois barretes dourados. Nenhuma alternativa corresponde a isso. As insígnias são de uso opcional.",
    "anexo-010": "Questão incoerente: o perigo isolado é preto com faixas horizontais encarnadas (e 2 esferas pretas no tope). Não existe boia branca e encarnada com base preta, e as alternativas 'Perigo isolado' e 'Perigo isolado, pedra no meio do canal' dizem praticamente o mesmo.",
    "s4-037": "Questão mal formulada: além da alternativa marcada (luz verde), a marca de tope cilíndrica e a estrutura verde também não são do sinal de boreste (são do de bombordo). E, no Brasil, o sinal de boreste recebe números ímpares, não pares.",
    "cap3-049": "Gabarito em conflito com o RIPEAM (regra 9) e com outras questões do banco: em canal estreito, AMBAS as embarcações se mantêm na margem do seu boreste. A alternativa 'Ambas devem tomar a margem de seu boreste' é a resposta mais correta.",
    "cap5-016": "Gabarito sem sentido: 'jogá-lo sobre o fogo' não é forma de usar extintor. O extintor de água pressurizada se usa assim: retire o pino, aponte o esguicho para a base das chamas e aperte o gatilho. Os antigos extintores de inversão eram virados de cabeça para baixo.",
    "cap6-022": "Desatualizada: hoje NÃO se passa nada sobre a queimadura (nem mercurocromo, mertiolate, pomada, manteiga ou pasta de dente). Resfrie com água corrente e cubra com pano limpo e úmido.",
    "cap7-027": "Regra popular sem base confiável: a coral-verdadeira, muito venenosa, tem pupila redonda e cauda fina. Na dúvida, trate toda picada de cobra como grave e procure atendimento (SAMU 192).",
    "s1-027": "Desatualizada: pela NORMAM-211 (2026), os pirotécnicos são obrigatórios em toda embarcação na navegação costeira (2 foguetes, 2 fachos e 2 fumígenos) e oceânica (4 de cada). Na interior, só as de grande porte (24 m ou mais) levam um facho manual.",
    "cap6-028": "Desatualizada: a questão segue a orientação antiga de afrouxar o torniquete de tempos em tempos. Hoje, depois de aplicado, o torniquete NÃO deve ser afrouxado até o atendimento médico; anote a hora da aplicação.",
    "cap8-002": "Questão confusa, de regulamento antigo (RTM): a alternativa marcada descreve um dever do tripulante com redação truncada. Não use como referência.",
    "sm2-009": "Valores de multa antigos: hoje a multa segue a tabela do RLESTA atualizada (Decreto 2.596/98 e alterações) e os valores mudaram. O que continua valendo: trafegar em área reservada a banhistas dá multa ou suspensão da CHA.",
    "sm2-038": "Desatualizada: pela NORMAM-211 atual, os documentos de porte obrigatório são o TIE (ou a PRPM, acima de 100 AB) e a CHA do condutor, com documento de identidade.",
    "sm2-023": "Desatualizada: hoje NÃO se provoca vômito nem se dá nada para 'neutralizar' (e nada de líquido em ingestão de derivados de petróleo). Ligue para o CIATox (0800 722 6001) ou o SAMU (192) e siga a orientação.",
    "s1-021": "Pelo programa atual da prova (Anexo 5-A da NORMAM-211), o Arrais também estuda noções de estabilidade e o uso do GPS (GNSS). Hoje mais de uma alternativa está correta.",
}
# gabarito do simulado errado: letra correta e explicação
CORRIGE_GABARITO = {
    "cap1-023": ("a", "O gabarito antigo marca 'sem governo', mas está invertido. Pelo RIPEAM (regra 18), o barco a vela dá passagem ao sem governo, ao de manobra restrita e ao que está pescando. Ele só tem preferência sobre o barco a motor."),
    "sa1-021": ("e", "O gabarito original do simulado marca 'manobra restrita', mas está errado. Três esferas em linha vertical indicam embarcação encalhada (RIPEAM, regra 30). A de manobra restrita mostra esfera, losango e esfera."),
    "s2-012": ("c", "O gabarito original deste simulado marca 'a que diz para ré, na popa', mas a apostila e os outros simulados (inclusive o Simulado-3) dão 'a que diz para vante, na popa': o spring de popa segura o barco contra a corrente, que empurra para ré, e a proa se abre."),
    "anexo-018": ("a", "O gabarito antigo marca 'deve ser mantida pela popa', mas o correto é nunca perder a vítima de vista (uma pessoa só fica apontando para ela). A vítima deve ficar longe da popa, onde está o hélice."),
    "anexo-025": ("d", "O gabarito antigo marca 'suspensão do título de inscrição', mas pelo RLESTA a velocidade superior à permitida é punida com multa e suspensão do certificado de habilitação (até 30 dias). A suspensão do TIE não existe como penalidade."),
    "sa3-038": ("d", "O gabarito original do simulado está errado. As luzes de bordo, de mastro e de alcançado são setorizadas (cada uma cobre um arco definido), e é isso que mostra para onde a embarcação está indo."),
}
# conferidas com a NORMAM-211/DPC de 2026 e corretas: saem da lista de revisão
CONFERIDA = {
    "sa1-010": "Conferida com a NORMAM-211 (2026): barcos a remo ou a vela podem navegar a partir de 100 m da linha de base; a motor, a partir de 200 m.",
    "sa3-008": "Conferida com a NORMAM-211 (2026): o trânsito entre a praia e a linha de base é feito perpendicularmente a ela, abaixo de 3 nós.",
    "sa3-022": "Conferida com a NORMAM-211 (2026): o trânsito entre a praia e a linha de base é feito perpendicularmente a ela, abaixo de 3 nós.",
    "sa1-011": "Conferida com a NORMAM-211 (2026): lavrado o auto de infração, o infrator tem 15 dias úteis para apresentar defesa.",
    "sa2-040": "Conferida com a NORMAM-211 (2026), item 7.10.3: passados 90 dias da apreensão sem regularização, a embarcação pode ser leiloada ou incorporada aos bens da União.",
    "sa1-012": "Pela NORMAM-211 (2026), o material classe III é o fabricado para a navegação interior.",
    "sa2-018": "A ração de água da balsa vem em latas de 350 ml, duas por dia para cada náufrago (700 ml). Não se bebe no primeiro dia.",
    "cap8-025": "Conferida com a NORMAM-211 (2026): a CHA vale 10 anos e se renova sem exame. Exceção: 5 anos para quem tem 65 anos ou mais.",
    "cap8-004": "Conferida com a NORMAM-211 (2026): o registro no Tribunal Marítimo, com a PRPM, é para embarcações com mais de 100 AB. As demais só são inscritas (TIE).",
    "cap8-027": "Conferida com a NORMAM-211 (2026), item 2.10.2: naufrágio e abandono cancelam a inscrição.",
    "cap7-001": "Hoje a NORMAM-211 exige um colete por pessoa a bordo (de acordo com a lotação), em local de fácil acesso.",
    "s1-031": "Correta também pela diretriz atual: as compressões são feitas na metade inferior do esterno, no centro do peito, 100 a 120 por minuto.",
    "s3-014": "Correta também pela diretriz atual: as compressões são feitas na metade inferior do esterno, no centro do peito, 100 a 120 por minuto.",
    "cap8-023": "Hoje: Veleiro a partir de 8 anos, com autorização dos pais e declaração do curso de vela feito em marina, clube, entidade náutica ou escola. A carteira é facultativa nos barcos miúdos a vela.",
    "sm4-018": "Conferida com a NORMAM-211 (2026): na navegação interior, só as embarcações de grande porte (24 m ou mais) levam um facho manual.",
    "sm2-017": "Definição do art. 2º da LESTA (Lei 9.537/97), ainda em vigor.",
    "cap8-010": "Hoje isso se faz pelo aviso de saída, entregue na marina, clube ou Capitania, ou pelo app NAVSEG da Marinha.",
}


# questões com figura (símbolos de carta náutica redesenhados a partir de 4-1.bmp e 4-2.bmp)
FIGURAS = {}

# fora do programa do Arrais (NORMAM-211, Anexo 5-A, item 3.1), excluídas em 08/12/2026 por decisão do Johnny.
# Ver ../avaliacao_fora_do_programa.md
EXCLUIR = {
    # carta náutica e navegação: programa do Mestre-Amador
    *[f"cap4-{i:03d}" for i in [*range(2, 11), *range(21, 31)]], "anexo-005", "anexo-013", "anexo-032",
    # norma revogada (RTM, códigos de classificação, portaria antiga)
    "cap8-001", "cap8-002", "cap8-009", "cap8-029", "cap8-030", "cap8-028", "cap8-024",
}


def corrige_texto(qs):
    """Aplica tools/correcoes_texto.py (erros de digitação e de redação das fontes)."""
    import correcoes_texto as C
    glob = [(re.compile(r"(?<![\w])" + re.escape(a) + r"(?![\w])"), b) for a, b in C.GLOBAL.items()]
    feitas = set()
    for q in qs:
        def fix(t):
            for rx, b in glob:
                t = rx.sub(b, t)
            for a, b in C.POR_QUESTAO.get(q["id"], []):
                if a in t:
                    t = t.replace(a, b); feitas.add((q["id"], a))
            return t
        q["enunciado"] = fix(q["enunciado"])
        q["alternativas"] = {k: fix(v) for k, v in q["alternativas"].items()}
        if q["id"] in FIGURAS:
            q["figura"] = FIGURAS[q["id"]]
    faltou = [(i, a) for i, l in C.POR_QUESTAO.items() for a, _ in l if (i, a) not in feitas]
    for i, a in faltou:
        RELATORIO.append(f"correção não aplicada: {i}: {a[:60]}")
    return faltou


def main():
    qs = de_txt() + de_pdf() + de_pdf_gabarito() + de_pdf_destaque() + de_json_video() + de_json_prova() + de_json_simulado6()
    faltou = corrige_texto(qs)
    if faltou:
        print("CORREÇÕES NÃO APLICADAS:", *faltou, sep="\n  ")
    qs = completa_gabarito(qs)
    for q in qs:
        if q["id"] in CORRIGE_GABARITO:
            q["correta"] = CORRIGE_GABARITO[q["id"]][0]
    antes = len(qs)
    qs = deduplica(qs)
    RELATORIO.append(f"duplicadas removidas: {antes - len(qs)}")
    fora = [q["id"] for q in qs if q["id"] in EXCLUIR]
    qs = [q for q in qs if q["id"] not in EXCLUIR]
    RELATORIO.append(f"excluídas (fora do programa): {len(fora)}")
    assert len(fora) == len(EXCLUIR), set(EXCLUIR) - set(fora)
    for q in qs:
        t = (q["enunciado"] + " " + " ".join(q["alternativas"].values())).lower()
        q["tema"] = TEMA_MANUAL.get(q["id"], q["tema"])
        q["revisar"] = (q["fonte"].endswith(".txt") and any(k in t for k in REVISAR_KW)) or "boca a boca" in t or "por minuto" in t
        if q["revisar"] and not q.get("nota"):
            if q["tema"] in ("socorros", "sobrevivencia") and ("boca" in t or "massagem" in t or "afogad" in t or "minuto" in t or "murro" in t):
                q["nota"] = ("Questão de material antigo (1996). Pela diretriz atual de RCP para leigos, comece pelas compressões torácicas "
                             "no centro do peito, 100 a 120 por minuto (30 compressões : 2 ventilações se souber ventilar). Na prova, marque a resposta do gabarito.")
            else:
                q["nota"] = "Questão de material antigo: a norma pode ter mudado (hoje vale a NORMAM-211/DPC). Confira antes de confiar."
        if q["id"] in REVISAR_MANUAL:
            q["revisar"] = True; q["nota"] = REVISAR_MANUAL[q["id"]]
        if q["id"] in CORRIGE_GABARITO:
            q["correta"], q["nota"] = CORRIGE_GABARITO[q["id"]]
        if q["id"] in CONFERIDA:
            q["revisar"] = False; q["nota"] = CONFERIDA[q["id"]]
        assert q["correta"] in q["alternativas"]
    out = SITE / "data" / "questoes.json"
    out.parent.mkdir(exist_ok=True)
    out.write_text(json.dumps(qs, ensure_ascii=False, indent=1), encoding="utf-8")
    from collections import Counter
    por_fonte = Counter(q["fonte"] for q in qs); por_tema = Counter(q["tema"] for q in qs)
    resumo = [f"TOTAL: {len(qs)}", "por fonte: " + str(dict(por_fonte)), "por tema: " + str(dict(por_tema)),
              f"marcadas p/ revisar: {sum(q['revisar'] for q in qs)}"]
    (AQUI / "relatorio_extracao.txt").write_text("\n".join(resumo + [""] + RELATORIO), encoding="utf-8")
    print("\n".join(resumo)); print(f"{len(RELATORIO)} linhas no relatório")


if __name__ == "__main__":
    main()
