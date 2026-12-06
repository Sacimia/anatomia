"""Converte o CSS do Anatomia em Questões para viver dentro do atlas, escopado em .qz."""
import re, sys, tinycss2

src = open(sys.argv[1], encoding="utf-8").read()
regras = tinycss2.parse_stylesheet(src, skip_comments=True, skip_whitespace=True)

DESCARTAR = re.compile(
    r'^(:root|\[data-theme="dark"\]|\*|html|body|a|:focus-visible|main|'
    r'\.top\b.*|\.brand\b.*|\.nav\b.*|\.iconbtn\b.*|\.bnav\b.*|'
    r'button|select|input|textarea|.*\.view\b.*)$'
)

def escopar(sel):
    out = []
    for s in sel.split(","):
        s = s.strip()
        if not s:
            continue
        if DESCARTAR.match(s):
            continue
        tema = ""
        if s.startswith('[data-theme="dark"]'):
            tema = ':root[data-theme="dark"] '
            s = s[len('[data-theme="dark"]'):].strip()
        out.append(f"{tema}.qz {s}")
    return ", ".join(out)

def processar(lista, recuo=""):
    saida = []
    for r in lista:
        if r.type == "qualified-rule":
            sel = tinycss2.serialize(r.prelude).strip()
            novo = escopar(sel)
            if not novo:
                continue
            corpo = tinycss2.serialize(r.content).strip()
            saida.append(f"{recuo}{novo} {{ {corpo} }}")
        elif r.type == "at-rule":
            nome = r.lower_at_keyword
            pre = tinycss2.serialize(r.prelude).strip()
            if nome == "media" and r.content is not None:
                internas = tinycss2.parse_rule_list(r.content, skip_comments=True, skip_whitespace=True)
                corpo = "\n".join(processar(internas, "  "))
                if corpo.strip():
                    saida.append(f"@media {pre} {{\n{corpo}\n}}")
            elif nome == "keyframes":
                saida.append(f"@keyframes {pre} {{ {tinycss2.serialize(r.content)} }}")
    return saida

cabecalho = """/* Anatomia em Questões dentro do atlas.
   Gerado por escopo_css.py a partir do CSS original: tudo fica sob .qz e as
   cores do app antigo são mapeadas para a paleta do atlas (claro e escuro). */

.qz {
  --navy: #3a2a20;
  --navy2: #4d382b;
  --red: var(--acento);
  --redb: color-mix(in srgb, var(--acento) 12%, var(--cartao));
  --bg: var(--papel);
  --surface: var(--cartao);
  --surface2: var(--papel-2);
  --ink: var(--tinta);
  --ink2: var(--tinta-2);
  --mut: var(--tinta-3);
  --line: var(--linha);
  --acc: var(--acento);
  --accb: color-mix(in srgb, var(--acento) 11%, var(--cartao));
  --okb: color-mix(in srgb, var(--ok) 14%, var(--cartao));
  --no: var(--erro);
  --nob: color-mix(in srgb, var(--erro) 13%, var(--cartao));
  --warn: #9a6700;
  --warnb: color-mix(in srgb, #c99a2e 18%, var(--cartao));
  --shadow: var(--sombra);
  --r: 8px;
  --chart: var(--acento);
  --grid: var(--papel-3);
  font-family: var(--sans);
  color: var(--ink);
  line-height: 1.5;
}

:root[data-theme="dark"] .qz {
  --navy: #1f1712;
  --navy2: #2c2019;
  --warn: #e7b84b;
}

.qz h1,
.qz h2,
.qz h3 {
  font-family: var(--serif);
}
"""
open(sys.argv[2], "w", encoding="utf-8").write(cabecalho + "\n" + "\n".join(processar(regras)) + "\n")
print("ok")
