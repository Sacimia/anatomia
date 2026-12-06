"""Converte as malhas STL do BodyParts3D em um GLB leve por sistema.

Para cada estrutura do catálogo, junta as partes de cada lado numa malha só,
simplifica e grava como um nó chamado "chave" ou "chave__D" / "chave__E".

Uso:
    python3 gerar_modelos.py <pasta_stl> <pasta_saida> [leve]

Com "leve", gera versões mais simples dos sistemas pesados (arquivos *-leve.glb),
usadas automaticamente em computadores com pouca memória.

Depois, para comprimir (bem menor e carrega mais rápido):
    npx @gltf-transform/cli meshopt <entrada.glb> <saida.glb>
"""
import json
import os
import sys
from collections import defaultdict
from pathlib import Path

import fast_simplification
import numpy as np
import trimesh

# Fração de triângulos mantida por sistema (o resto é removido na simplificação)
FRACAO = {
    "esqueletico": 0.10,
    "muscular": 0.03,
    "nervoso": 0.08,
    "cardiovascular": 0.15,
    "respiratorio": 0.10,
    "digestorio": 0.10,
    "urinario": 0.5,
    "genital": 0.6,
    "endocrino": 0.20,
    "tegumentar": 0.03,
}
MIN_TRIANGULOS = 400
MIN_TRIANGULOS_POR_SISTEMA = {"urinario": 3000, "genital": 2500}
MAX_TRIANGULOS = 14000

# Na versão leve só os sistemas pesados são simplificados de novo.
SISTEMAS_COM_VERSAO_LEVE = {"esqueletico", "muscular", "nervoso", "cardiovascular"}
FATOR_LEVE = 0.4
FATOR_ALTA = 3.0  # versão "alta": 3× os triângulos da normal
SISTEMAS_COM_VERSAO_ALTA = {"esqueletico", "muscular"}

# BodyParts3D usa milímetros com Z para cima; o three.js usa Y para cima.
MM_PARA_M = 0.001
ROTACAO = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]], dtype=float)


def simplificar(malha, alvo):
    if len(malha.faces) <= alvo:
        return malha
    reducao = 1 - alvo / len(malha.faces)
    v, f = fast_simplification.simplify(
        malha.vertices.astype(np.float32), malha.faces.astype(np.int32), target_reduction=reducao
    )
    return trimesh.Trimesh(vertices=v, faces=f, process=True)


def arquivo_stl(pasta, nome):
    """Alguns STL do BodyParts3D têm sufixo no nome (ex.: FMA19617nsn.stl)."""
    caminho = pasta / nome
    if caminho.exists():
        return caminho
    candidatos = sorted(pasta.glob(nome[:-4] + "*.stl"))
    if not candidatos:
        raise FileNotFoundError(caminho)
    return candidatos[0]


def main():
    pasta_stl = Path(sys.argv[1])
    saida = Path(sys.argv[2])
    modo = sys.argv[3] if len(sys.argv) > 3 else "normal"  # normal | leve | alta
    leve = modo == "leve"
    alta = modo == "alta"
    saida.mkdir(parents=True, exist_ok=True)

    catalogo = json.load(open(Path(__file__).with_name("catalogo.json"), encoding="utf-8"))

    # agrupa: sistema -> nome do nó -> lista de arquivos
    grupos = defaultdict(lambda: defaultdict(list))
    for item in catalogo:
        no = item["chave"] + (f"__{item['lado']}" if item["lado"] else "")
        if item["arquivo"] not in grupos[item["sistema"]][no]:
            grupos[item["sistema"]][no].append(item["arquivo"])

    resumo = {}
    somente = os.environ.get("SOMENTE")  # ex.: SOMENTE=esqueletico
    for sistema, nos in grupos.items():
        if somente and sistema != somente:
            continue
        if leve and sistema not in SISTEMAS_COM_VERSAO_LEVE:
            continue
        if alta and sistema not in SISTEMAS_COM_VERSAO_ALTA:
            continue
        fator = FATOR_LEVE if leve else FATOR_ALTA if alta else 1.0
        cena = trimesh.Scene()
        total = 0
        for nome_no, arquivos in sorted(nos.items()):
            partes = [trimesh.load(arquivo_stl(pasta_stl, a), force="mesh") for a in arquivos]
            malha = trimesh.util.concatenate(partes)
            malha.merge_vertices()
            alvo = int(len(malha.faces) * min(1.0, FRACAO[sistema] * fator))
            limite = MAX_TRIANGULOS * fator * max(1, len(arquivos) // 4)
            minimo = MIN_TRIANGULOS_POR_SISTEMA.get(sistema, MIN_TRIANGULOS)
            alvo = int(max(minimo * fator, min(limite, alvo)))
            if sistema == "tegumentar":
                alvo = 40000
            malha = simplificar(malha, alvo)
            malha.vertices = (malha.vertices @ ROTACAO.T) * MM_PARA_M
            malha.fix_normals()
            total += len(malha.faces)
            cena.add_geometry(malha, node_name=nome_no, geom_name=nome_no)
        sufixo = "-leve" if leve else "-alta" if alta else ""
        arquivo = saida / f"{sistema}{sufixo}.glb"
        cena.export(arquivo)
        resumo[arquivo.stem] = {"nos": len(nos), "triangulos": total, "kb": arquivo.stat().st_size // 1024}
        print(arquivo.stem, resumo[arquivo.stem], flush=True)

    json.dump(resumo, open(saida / f"resumo-{modo}.json", "w"), indent=1)


if __name__ == "__main__":
    main()
