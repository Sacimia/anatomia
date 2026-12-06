"""Calcula onde cada músculo encosta em cada osso de fixação (origem/inserção).

Para cada músculo e osso listados em src/data/estruturas/musculos/fixacoes.js,
procura os vértices do músculo que estão a poucos milímetros da superfície do
osso; o ponto de fixação é a média dos pontos do osso mais próximos deles.
Quando o mesmo osso é origem e inserção (músculos da coluna), a área de
contato é dividida ao meio pela altura: a parte de baixo é a origem.

Uso:
  npx vite-node scripts/exportar-dados.mjs /tmp/dados.json
  python3 fixacoes.py <muscular.glb> <esqueletico.glb> /tmp/dados.json <saida.json>

Saída: { musculo: [ { "t": "o"|"i", "osso": id, "lado": "D"|"E"|"", "p": [x,y,z] } ] }
"""
import json
import sys

import numpy as np
import trimesh
from scipy.spatial import cKDTree

LIMIAR = 0.004  # 4 mm (as unidades são metros)


def carregar(caminho):
    cena = trimesh.load(caminho)
    return {nome: np.asarray(g.vertices) for nome, g in cena.geometry.items()}


def main():
    musculos = carregar(sys.argv[1])
    ossos = carregar(sys.argv[2])
    dados = json.load(open(sys.argv[3]))
    fixacoes, nos = dados["fixacoes"], dados["nos"]
    arvores = {}

    def arvore(no):
        if no not in arvores:
            arvores[no] = cKDTree(ossos[no])
        return arvores[no]

    saida = {}
    for musc, lista in fixacoes.items():
        nos_musculo = [n for n in musculos if n == musc or n.startswith(musc + "__")]
        if not nos_musculo:
            continue
        resultado = []
        # ossos que aparecem como origem e inserção ao mesmo tempo
        duplos = {o for t, o in lista if ("o", o) in map(tuple, lista) and ("i", o) in map(tuple, lista)}
        for no_m in nos_musculo:
            lado_m = no_m.split("__")[1] if "__" in no_m else ""
            vm = musculos[no_m]
            for tipo, osso in lista:
                candidatos = []
                for base in nos.get(osso, [osso]):
                    for no_o in (base, base + "__D", base + "__E"):
                        if no_o not in ossos:
                            continue
                        lado_o = no_o.split("__")[1] if "__" in no_o else ""
                        if lado_m and lado_o and lado_o != lado_m:
                            continue
                        candidatos.append((no_o, lado_o))
                melhores = {}
                for no_o, lado_o in candidatos:
                    d, idx = arvore(no_o).query(vm, distance_upper_bound=LIMIAR * 3)
                    perto = d < LIMIAR
                    n = int(perto.sum())
                    if n < 3:  # quase sem contato: usa os vértices mais próximos
                        d2, idx2 = arvore(no_o).query(vm)
                        ordem = np.argsort(d2)[:8]
                        if d2[ordem[0]] > 0.02:  # mais de 2 cm: não encosta
                            continue
                        n, sel, alvo = 0, ordem, idx2[ordem]
                    else:
                        sel, alvo = np.where(perto)[0], idx[perto]
                    chave = lado_o or lado_m
                    if chave not in melhores or n > melhores[chave][0]:
                        melhores[chave] = (n, no_o, sel, alvo)
                for lado, (n, no_o, sel, alvo) in melhores.items():
                    pts_osso = ossos[no_o][alvo]
                    if osso in duplos and len(sel) >= 6:
                        y = vm[sel][:, 1]
                        corte = np.median(y)
                        metade = y <= corte if tipo == "o" else y > corte
                        if metade.sum() >= 3:
                            pts_osso = pts_osso[metade]
                    p = pts_osso.mean(0)
                    resultado.append({
                        "t": tipo, "osso": osso, "lado": lado,
                        "p": [round(float(x), 4) for x in p],
                    })
        if resultado:
            saida[musc] = resultado

    json.dump(saida, open(sys.argv[4], "w"), separators=(",", ":"))
    total = sum(len(v) for v in saida.values())
    print(total, "pontos de fixação em", len(saida), "músculos")


if __name__ == "__main__":
    main()
