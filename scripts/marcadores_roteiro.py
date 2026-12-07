"""Marcadores 3D para os acidentes e partes do roteiro prático.

Usa o mesmo motor de scripts/marcadores.py (regras "ext", "centro", "medio"),
com regras próprias para as fichas que ganharam acidentes do roteiro.
Opção extra: {"so": "D"} grava o ponto só para aquele lado.

Uso: python3 marcadores_roteiro.py <modelos.glb sem compressão ...> <saida.json>
     (descomprima antes, ex.: gltf-transform copy modelo.glb /tmp/modelo.glb)
"""
import json
import sys

import numpy as np
import trimesh

from marcadores import filtrar, vetor_direcao

P = {"par": True}

REGRAS = {
    "osso-temporal": {
        "arco-zigomatico": ("ext", {"lat": 1}, {"z": (0.7, 0.92), "y": (0.15, 0.45)}),
    },
    "mandibula": {
        "ramo-da-mandibula": ("centro", {"z": (0, 0.25), "y": (0.4, 0.8), "l": (0.75, 1)}, P),
        "corpo-da-mandibula": ("ext", {"lat": 1, "ant": 0.3}, {"z": (0.55, 0.75), "y": (0, 0.4)}, P),
    },
    "osso-do-quadril": {
        "ilio": ("ext", {"lat": 1}, {"y": (0.55, 0.7)}),
        "asa-do-ilio": ("centro", {"y": (0.72, 0.95), "l": (0.55, 1)}),
        "isquio": ("ext", {"inf": 1, "post": 0.6}, {}),
        "pubis": ("ext", {"ant": 1, "med": 0.5}, {"y": (0.1, 0.35)}),
    },
    "latissimo-do-dorso": {
        "aponeurose-toracolombar": ("ext", {"post": 1, "med": 1}, {"y": (0, 0.2)}),
    },
    "biceps-braquial": {
        "cabeca-longa-biceps": ("ext", {"lat": 1, "ant": 0.3}, {"y": (0.55, 0.72)}),
        "cabeca-curta-biceps": ("ext", {"med": 1, "ant": 0.3}, {"y": (0.55, 0.72)}),
    },
    "triceps-braquial": {
        "cabeca-longa-triceps": ("ext", {"post": 1, "med": 0.6}, {"y": (0.6, 0.8)}),
        "cabeca-lateral-triceps": ("ext", {"lat": 1, "post": 0.4}, {"y": (0.55, 0.8)}),
        "cabeca-medial-triceps": ("ext", {"med": 1}, {"y": (0.15, 0.4)}),
    },
    "hipotalamo": {
        "quiasma-optico": ("ext", {"ant": 1, "inf": 1}, {}),
    },
    "mesencefalo": {
        "pedunculos-cerebrais": ("ext", {"ant": 1, "lat": 0.5}, {"y": (0.2, 0.6)}, P),
        "coliculos-superiores": ("ext", {"post": 1}, {"y": (0.55, 0.9), "l": (0.1, 0.6)}, P),
        "coliculos-inferiores": ("ext", {"post": 1}, {"y": (0.1, 0.45), "l": (0.1, 0.6)}, P),
        "aqueduto-do-mesencefalo": ("centro", {"l": (0, 0.12), "z": (0.2, 0.45)}),
    },
    "ponte": {
        "pedunculo-cerebelar-medio": ("ext", {"lat": 1, "post": 0.4}, {}, P),
        "quarto-ventriculo": ("ext", {"post": 1}, {"l": (0, 0.1)}),
    },
    "bulbo": {
        "piramides-bulbo": ("ext", {"ant": 1}, {"l": (0.05, 0.35), "y": (0.3, 0.7)}, P),
        "olivas": ("ext", {"lat": 1, "ant": 0.5}, {"y": (0.4, 0.8)}, P),
    },
    "cerebelo": {
        "hemisferios-do-cerebelo": ("ext", {"lat": 1}, {}, P),
        "verme-do-cerebelo": ("ext", {"post": 1}, {"l": (0, 0.06)}),
    },
    # +X é o lado esquerdo do corpo: "lat" num órgão ímpar aponta para a esquerda
    "coracao": {
        "base-do-coracao": ("ext", {"post": 1, "sup": 0.6}, {"l": (0, 0.5)}),
        "apice-do-coracao": ("ext", {"inf": 1, "ant": 0.8, "lat": 1}, {}),
        "face-esternocostal": ("ext", {"ant": 1}, {"y": (0.3, 0.7)}),
        "face-diafragmatica-coracao": ("ext", {"inf": 1}, {"z": (0.1, 0.5)}),
        "faces-pulmonares": ("ext", {"lat": 1}, {"y": (0.3, 0.7)}),
        "auricula-direita": ("ext", {"ant": 0.6, "med": 1, "sup": 0.5}, {"y": (0.55, 0.9)}),
        "auricula-esquerda": ("ext", {"ant": 0.6, "lat": 1, "sup": 0.6}, {"y": (0.6, 0.95)}),
    },
    "valvas-cardiacas": {
        "valva-tricuspide": ("ext", {"med": 1, "inf": 0.5}, {}),
        "valva-mitral": ("ext", {"lat": 1, "post": 0.5}, {}),
        "valva-do-tronco-pulmonar": ("ext", {"sup": 1, "ant": 1}, {}),
        "valva-da-aorta": ("centro", {"y": (0.5, 0.8), "l": (0, 0.3)}),
    },
    "arterias-coronarias": {
        "coronaria-direita": ("centro", {}, {"so": "D"}),
        "coronaria-esquerda": ("centro", {}, {"so": "E"}),
    },
    "aorta": {
        "parte-ascendente-aorta": ("ext", {"ant": 1}, {"y": (0.8, 0.95)}),
        "arco-da-aorta": ("ext", {"sup": 1}, {}),
        "parte-descendente-aorta": ("centro", {"y": (0.62, 0.75)}),
        "parte-toracica-aorta": ("centro", {"y": (0.45, 0.6)}),
        "parte-abdominal-aorta": ("centro", {"y": (0.05, 0.3)}),
    },
    "carotida-comum": {
        "carotida-comum-direita": ("centro", {}, {"so": "D"}),
        "carotida-comum-esquerda": ("centro", {}, {"so": "E"}),
    },
    "arteria-subclavia": {
        "subclavia-direita": ("centro", {}, {"so": "D"}),
        "subclavia-esquerda": ("centro", {}, {"so": "E"}),
    },
    "tronco-pulmonar": {
        "arteria-pulmonar-direita": ("ext", {"med": 1}, {}),
        "arteria-pulmonar-esquerda": ("ext", {"lat": 1}, {}),
    },
    "arterias-iliacas": {
        "iliaca-comum": ("ext", {"sup": 1}, {}),
        "iliaca-externa": ("ext", {"inf": 1, "lat": 1, "ant": 0.5}, {}),
        "iliaca-interna": ("ext", {"inf": 1, "med": 0.5, "post": 0.6}, {}),
    },
    "traqueia": {
        "musculo-traqueal": ("ext", {"post": 1}, {"y": (0.4, 0.6)}),
        "ligamentos-anulares": ("ext", {"ant": 1}, {"y": (0.5, 0.7)}),
    },
    "bronquios": {
        "bronquios-segmentares": ("ext", {"lat": 1, "inf": 0.5}, {}, P),
    },
    "esofago": {
        "esofago-parte-cervical": ("centro", {"y": (0.88, 1)}),
        "esofago-parte-toracica": ("centro", {"y": (0.4, 0.6)}),
        "esofago-parte-abdominal": ("ext", {"inf": 1}, {}),
    },
    "reto": {
        "canal-anal": ("ext", {"inf": 1}, {}),
    },
    "figado": {
        "face-diafragmatica-figado": ("ext", {"sup": 1}, {}),
        "face-visceral-figado": ("ext", {"inf": 1, "post": 0.5}, {"l": (0, 0.5)}),
        "ligamento-falciforme": ("ext", {"ant": 1, "sup": 0.5}, {"l": (0, 0.15)}),
        "ligamento-redondo-figado": ("ext", {"ant": 1, "inf": 1}, {"l": (0, 0.2)}),
    },
    "pancreas": {
        "colo-do-pancreas": ("centro", {"l": (0, 0.12)}),
    },
    "lingua": {
        "corpo-da-lingua": ("ext", {"sup": 1}, {"z": (0.4, 0.8)}),
    },
    "faringe": {
        "ostio-tuba-auditiva": ("ext", {"lat": 1}, {"y": (0.85, 1)}, P),
    },
    "vias-biliares": {
        "ducto-hepatico-comum": ("ext", {"sup": 1}, {}),
    },
}

# nome do acidente na ficha -> chave do marcador
NOMES = {
    "osso-temporal": {"Arco zigomático": "arco-zigomatico"},
    "mandibula": {"Ramo da mandíbula": "ramo-da-mandibula", "Corpo da mandíbula": "corpo-da-mandibula"},
    "osso-do-quadril": {"Ílio": "ilio", "Asa do ílio": "asa-do-ilio", "Ísquio": "isquio", "Púbis": "pubis"},
    "latissimo-do-dorso": {"Aponeurose toracolombar": "aponeurose-toracolombar"},
    "biceps-braquial": {"Cabeça longa": "cabeca-longa-biceps", "Cabeça curta": "cabeca-curta-biceps"},
    "triceps-braquial": {
        "Cabeça longa": "cabeca-longa-triceps",
        "Cabeça lateral": "cabeca-lateral-triceps",
        "Cabeça medial": "cabeca-medial-triceps",
    },
    "hipotalamo": {"Quiasma óptico": "quiasma-optico"},
    "mesencefalo": {
        "Pedúnculos cerebrais": "pedunculos-cerebrais",
        "Colículos superiores": "coliculos-superiores",
        "Colículos inferiores": "coliculos-inferiores",
        "Aqueduto do mesencéfalo": "aqueduto-do-mesencefalo",
    },
    "ponte": {"Pedúnculo cerebelar médio": "pedunculo-cerebelar-medio", "Quarto ventrículo": "quarto-ventriculo"},
    "bulbo": {"Pirâmides": "piramides-bulbo", "Olivas": "olivas"},
    "cerebelo": {"Hemisférios do cerebelo": "hemisferios-do-cerebelo", "Verme do cerebelo": "verme-do-cerebelo"},
    "coracao": {
        "Base do coração": "base-do-coracao",
        "Ápice do coração": "apice-do-coracao",
        "Face esternocostal": "face-esternocostal",
        "Face diafragmática": "face-diafragmatica-coracao",
        "Faces pulmonares": "faces-pulmonares",
        "Aurícula direita": "auricula-direita",
        "Aurícula esquerda": "auricula-esquerda",
    },
    "valvas-cardiacas": {
        "Valva atrioventricular direita (tricúspide)": "valva-tricuspide",
        "Valva atrioventricular esquerda (mitral ou bicúspide)": "valva-mitral",
        "Valva do tronco pulmonar": "valva-do-tronco-pulmonar",
        "Valva da aorta": "valva-da-aorta",
    },
    "arterias-coronarias": {
        "Artéria coronária direita": "coronaria-direita",
        "Artéria coronária esquerda": "coronaria-esquerda",
    },
    "aorta": {
        "Parte ascendente da aorta": "parte-ascendente-aorta",
        "Arco da aorta": "arco-da-aorta",
        "Parte descendente da aorta": "parte-descendente-aorta",
        "Parte torácica da aorta": "parte-toracica-aorta",
        "Parte abdominal da aorta": "parte-abdominal-aorta",
    },
    "carotida-comum": {
        "Artéria carótida comum direita": "carotida-comum-direita",
        "Artéria carótida comum esquerda": "carotida-comum-esquerda",
    },
    "arteria-subclavia": {
        "Artéria subclávia direita": "subclavia-direita",
        "Artéria subclávia esquerda": "subclavia-esquerda",
    },
    "tronco-pulmonar": {
        "Artéria pulmonar direita": "arteria-pulmonar-direita",
        "Artéria pulmonar esquerda": "arteria-pulmonar-esquerda",
    },
    "arterias-iliacas": {
        "Artéria ilíaca comum": "iliaca-comum",
        "Artéria ilíaca interna": "iliaca-interna",
        "Artéria ilíaca externa": "iliaca-externa",
    },
    "traqueia": {"Músculo traqueal": "musculo-traqueal", "Ligamentos anulares": "ligamentos-anulares"},
    "bronquios": {"Brônquios segmentares": "bronquios-segmentares"},
    "esofago": {
        "Parte cervical": "esofago-parte-cervical",
        "Parte torácica": "esofago-parte-toracica",
        "Parte abdominal": "esofago-parte-abdominal",
    },
    "reto": {"Canal anal": "canal-anal"},
    "figado": {
        "Face diafragmática": "face-diafragmatica-figado",
        "Face visceral": "face-visceral-figado",
        "Ligamento falciforme": "ligamento-falciforme",
        "Ligamento redondo do fígado": "ligamento-redondo-figado",
    },
    "pancreas": {"Colo do pâncreas": "colo-do-pancreas"},
    "lingua": {"Corpo da língua": "corpo-da-lingua"},
    "faringe": {"Óstio faríngeo da tuba auditiva": "ostio-tuba-auditiva"},
    "vias-biliares": {"Ducto hepático comum": "ducto-hepatico-comum"},
}


def main():
    malhas = {}
    for caminho in sys.argv[1:-1]:
        cena = trimesh.load(caminho)
        # aplica a transformação de cada nó (modelos quantizados guardam escala no nó)
        for no in cena.graph.nodes_geometry:
            T, geo = cena.graph[no]
            malhas[no] = cena.geometry[geo].copy().apply_transform(T)
    saida = {}
    for ficha, regras in REGRAS.items():
        nomes = [n for n in malhas if n == ficha or n.startswith(ficha + "__")]
        if not nomes:
            print("sem malha:", ficha)
            continue
        res = {}
        for no in nomes:
            lado = no.split("__")[1] if "__" in no else ""
            v = np.asarray(malhas[no].vertices)
            for chave, regra in regras.items():
                opc = regra[-1] if isinstance(regra[-1], dict) and len(regra) > (3 if regra[0] == "ext" else 2) else {}
                if opc.get("so") and opc["so"] != lado:
                    continue
                lados = ["D", "E"] if (opc.get("par") and not lado) else [lado]
                for l in lados:
                    sinal = -1 if l == "D" else 1
                    impar = not lado
                    if regra[0] == "ext":
                        cand = filtrar(v, regra[2], sinal, impar, impar and bool(l))
                        p = cand[np.argmax(cand @ vetor_direcao(regra[1], sinal))]
                    else:
                        p = filtrar(v, regra[1], sinal, impar, impar and bool(l)).mean(0)
                    res.setdefault(chave, {})[l] = [round(float(x), 4) for x in p]
        saida[ficha] = res
    json.dump({"marcadores": saida, "nomes": NOMES}, open(sys.argv[-1], "w"), ensure_ascii=False, indent=1)
    print(sum(len(r) for r in saida.values()), "marcadores em", len(saida), "fichas")


if __name__ == "__main__":
    main()
