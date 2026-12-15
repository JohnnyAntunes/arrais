"""Prepara os arquivos do modelo freemium a partir de data/questoes.json.

Uso:  python tools/gerar_plano.py

Gera:
  data/questoes-gratis.json  as questões abertas (lista "plano.gratis" do config.json). Vai para o site.
  supabase/questoes.sql      o banco completo em SQL, para colar no SQL Editor do Supabase.
                             NÃO vai para o GitHub (está no .gitignore): é o conteúdo pago.

Rode de novo sempre que o banco mudar (depois do extrair_questoes.py) e cole o SQL novo no Supabase.
"""
import json
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
Q = json.loads((SITE / "data" / "questoes.json").read_text(encoding="utf-8"))
CFG = json.loads((SITE / "config.json").read_text(encoding="utf-8"))
ids = CFG["plano"]["gratis"]
por_id = {q["id"]: q for q in Q}
faltam = [i for i in ids if i not in por_id]
assert not faltam, f"questões grátis que não existem mais no banco: {faltam}"

gratis = [por_id[i] for i in ids]
(SITE / "data" / "questoes-gratis.json").write_text(json.dumps(gratis, ensure_ascii=False, indent=1), encoding="utf-8")


def lit(s):
    return "'" + s.replace("'", "''") + "'"


linhas = ["-- Banco completo do ArraisFácil. Gerado por tools/gerar_plano.py. Não publique este arquivo.",
          "begin;", "delete from public.questoes;"]
for q in Q:
    linhas.append(f"insert into public.questoes (id, dados) values ({lit(q['id'])}, {lit(json.dumps(q, ensure_ascii=False))}::jsonb);")
linhas.append("commit;")
(SITE / "supabase").mkdir(exist_ok=True)
(SITE / "supabase" / "questoes.sql").write_text("\n".join(linhas) + "\n", encoding="utf-8")
# total do banco, mostrado a quem está no plano grátis
import re
cfg_txt = (SITE / "config.json").read_text(encoding="utf-8")
(SITE / "config.json").write_text(re.sub(r'"total": \d+', f'"total": {len(Q)}', cfg_txt, count=1), encoding="utf-8")
print(f"grátis: {len(gratis)} questões | banco para o Supabase: {len(Q)} questões")
