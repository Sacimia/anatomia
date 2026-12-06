"""Calcula a posição 3D dos acidentes ósseos (marcadores) sobre as malhas.

Cada acidente é definido por uma regra geométrica aplicada à malha do osso:

  ("ext", direcoes, regiao)   vértice mais extremo numa direção combinada,
                              opcionalmente só dentro de uma faixa da caixa do osso
  ("centro", regiao)          centroide dos vértices dentro da faixa
  ("medio", a, b, desloc)     ponto médio entre dois marcadores já calculados
                              (+ deslocamento em metros)

Direções: sup, inf, ant, post, lat, med (lat/med dependem do lado do osso).
Faixa ("regiao"): frações da caixa do osso por eixo anatômico, de 0 a 1:
  y = inferior→superior, z = posterior→anterior, l = medial→lateral.

Uso:  python3 marcadores.py <esqueletico.glb> [urinario.glb genital.glb ...] <saida.json>
      (modelos sem compressão; as regras valem para qualquer órgão)
"""
import json
import sys

import numpy as np
import trimesh

# ---------------------------------------------------------------------------
# Regras por osso. "par": True num osso ímpar gera o marcador dos dois lados.
# ---------------------------------------------------------------------------

V = {}  # regras das vértebras são geradas abaixo

REGRAS = {
    "osso-frontal": {
        "glabela": ("ext", {"ant": 1}, {"y": (0.25, 0.45), "l": (0, 0.12)}),
        "tuber-frontal": ("ext", {"ant": 1, "sup": 0.4}, {"l": (0.25, 0.6), "y": (0.5, 0.8)}, {"par": True}),
        "processo-zigomatico-frontal": ("ext", {"lat": 1, "inf": 1}, {"z": (0.6, 1)}, {"par": True}),
        "incisura-supraorbital": ("ext", {"ant": 1, "inf": 0.2}, {"l": (0.25, 0.45), "y": (0.12, 0.3)}, {"par": True}),
    },
    "osso-parietal": {
        "tuber-parietal": ("ext", {"lat": 1}, {"y": (0.3, 0.8)}),
        "bregma": ("ext", {"ant": 1, "sup": 0.3}, {"l": (0, 0.06)}),
        "lambda": ("ext", {"post": 1}, {"l": (0, 0.06)}),
    },
    "osso-temporal": {
        "processo-mastoide": ("ext", {"inf": 1, "post": 0.35}, {"z": (0, 0.5)}),
        "processo-estiloide": ("ext", {"inf": 1, "ant": 0.4, "med": 0.6}, {"z": (0.3, 0.75), "l": (0, 0.6)}),
        "meato-acustico-externo": ("ext", {"lat": 1}, {"y": (0.2, 0.45), "z": (0.35, 0.6)}),
        "processo-zigomatico-temporal": ("ext", {"ant": 1}, {"y": (0.15, 0.5)}),
        "fossa-mandibular": ("ext", {"inf": 1}, {"z": (0.55, 0.75), "l": (0.5, 0.85)}),
    },
    "osso-occipital": {
        "protuberancia-occipital-externa": ("ext", {"post": 1}, {"l": (0, 0.08), "y": (0.25, 0.7)}),
        "condilo-occipital": ("ext", {"inf": 1}, {"l": (0.12, 0.45), "z": (0.6, 1)}, {"par": True}),
        "forame-magno": ("medio", "condilo-occipital__D", "condilo-occipital__E", {"post": 0.018, "sup": 0.006}),
    },
    "osso-esfenoide": {
        "processo-pterigoide": ("ext", {"inf": 1}, {"l": (0.1, 0.5)}, {"par": True}),
        "asa-maior": ("ext", {"lat": 1}, {}, {"par": True}),
    },
    "maxila": {
        "forame-infraorbital": ("ext", {"ant": 1}, {"y": (0.55, 0.72), "l": (0.4, 0.7)}),
        "processo-frontal-maxila": ("ext", {"sup": 1}, {}),
        "espinha-nasal-anterior": ("ext", {"ant": 1, "med": 0.3}, {"y": (0.3, 0.5), "l": (0, 0.2)}),
        "tuber-maxila": ("ext", {"post": 1}, {"y": (0.15, 0.5), "l": (0.4, 1)}),
    },
    "osso-zigomatico": {
        "processo-temporal-zigomatico": ("ext", {"post": 1}, {}),
        "processo-frontal-zigomatico": ("ext", {"sup": 1}, {}),
    },
    "mandibula": {
        "protuberancia-mentual": ("ext", {"ant": 1, "inf": 0.4}, {"l": (0, 0.08)}),
        "forame-mentual": ("ext", {"ant": 0.6, "lat": 1}, {"z": (0.68, 0.82), "y": (0.25, 0.5)}, {"par": True}),
        "angulo-da-mandibula": ("ext", {"post": 1, "inf": 1}, {"y": (0, 0.4)}, {"par": True}),
        "processo-coronoide": ("ext", {"sup": 1}, {"z": (0.35, 0.75), "l": (0.6, 1)}, {"par": True}),
        "processo-condilar": ("ext", {"sup": 1, "post": 0.5}, {"z": (0, 0.35), "l": (0.6, 1)}, {"par": True}),
    },
    "osso-hioide": {
        "corpo-hioide": ("ext", {"ant": 1}, {"l": (0, 0.15)}),
        "corno-maior": ("ext", {"post": 1}, {}, {"par": True}),
    },
    "atlas-c1": {
        "tuberculo-anterior-atlas": ("ext", {"ant": 1}, {"l": (0, 0.1)}),
        "tuberculo-posterior-atlas": ("ext", {"post": 1}, {"l": (0, 0.1)}),
        "processo-transverso": ("ext", {"lat": 1}, {}, {"par": True}),
    },
    "axis-c2": {
        "dente-do-axis": ("ext", {"sup": 1}, {"l": (0, 0.15)}),
        "processo-espinhoso": ("ext", {"post": 1}, {"l": (0, 0.2)}),
        "corpo-vertebral": ("ext", {"ant": 1}, {"l": (0, 0.1), "y": (0, 0.6)}),
    },
    "sacro": {
        "promontorio": ("ext", {"ant": 1, "sup": 0.6}, {"l": (0, 0.1), "y": (0.7, 1)}),
        "asa-do-sacro": ("ext", {"lat": 1, "sup": 0.3}, {"y": (0.6, 1)}, {"par": True}),
        "crista-sacral-mediana": ("ext", {"post": 1}, {"l": (0, 0.1), "y": (0.35, 0.7)}),
        "apice-do-sacro": ("ext", {"inf": 1}, {}),
    },
    "manubrio-do-esterno": {
        "incisura-jugular": ("ext", {"sup": 1}, {"l": (0, 0.08)}),
        "incisura-clavicular": ("ext", {"lat": 1, "sup": 0.6}, {"y": (0.6, 1)}, {"par": True}),
    },
    "corpo-do-esterno": {
        "angulo-do-esterno": ("ext", {"sup": 1, "ant": 0.3}, {"l": (0, 0.15)}),
    },
    "processo-xifoide": {
        "apice-xifoide": ("ext", {"inf": 1}, {}),
    },
    "clavicula": {
        "extremidade-esternal": ("ext", {"med": 1}, {}),
        "extremidade-acromial": ("ext", {"lat": 1}, {}),
        "tuberculo-conoide": ("ext", {"inf": 1, "post": 0.6}, {"l": (0.7, 0.85)}),
    },
    "escapula": {
        "acromio": ("ext", {"lat": 1, "sup": 0.7, "ant": 0.2}, {"y": (0.75, 1)}),
        "processo-coracoide": ("ext", {"ant": 1}, {"y": (0.6, 1)}),
        "angulo-inferior": ("ext", {"inf": 1}, {}),
        "angulo-superior": ("ext", {"sup": 1, "med": 1}, {"l": (0, 0.4)}),
        "cavidade-glenoidal": ("ext", {"lat": 1}, {"y": (0.6, 0.85), "z": (0.4, 0.9)}),
        "espinha-da-escapula": ("ext", {"post": 1}, {"y": (0.6, 0.9), "l": (0.3, 0.7)}),
    },
    "umero": {
        "cabeca-do-umero": ("ext", {"sup": 1, "med": 0.7}, {"y": (0.85, 1)}),
        "tuberculo-maior": ("ext", {"lat": 1, "sup": 0.4}, {"y": (0.86, 1)}),
        "tuberculo-menor": ("ext", {"ant": 1}, {"y": (0.86, 0.97)}),
        "tuberosidade-deltoidea": ("ext", {"lat": 1, "ant": 0.3}, {"y": (0.5, 0.65)}),
        "epicondilo-medial": ("ext", {"med": 1}, {"y": (0, 0.15)}),
        "epicondilo-lateral": ("ext", {"lat": 1}, {"y": (0, 0.15)}),
        "capitulo": ("ext", {"ant": 1, "inf": 0.6}, {"y": (0, 0.1), "l": (0.55, 0.85)}),
        "troclea": ("ext", {"inf": 1}, {"y": (0, 0.12), "l": (0.15, 0.45)}),
    },
    "radio": {
        "cabeca-do-radio": ("ext", {"sup": 1}, {}),
        "tuberosidade-do-radio": ("ext", {"med": 1, "ant": 0.5}, {"y": (0.75, 0.9)}),
        "processo-estiloide-do-radio": ("ext", {"inf": 1, "lat": 1}, {"y": (0, 0.12)}),
        "tuberculo-dorsal": ("ext", {"post": 1}, {"y": (0.03, 0.12)}),
    },
    "ulna": {
        "olecrano": ("ext", {"sup": 1, "post": 0.5}, {"y": (0.9, 1)}),
        "processo-coronoide-da-ulna": ("ext", {"ant": 1}, {"y": (0.85, 0.95)}),
        "cabeca-da-ulna": ("ext", {"lat": 1, "inf": 0.5}, {"y": (0, 0.06)}),
        "processo-estiloide-da-ulna": ("ext", {"inf": 1, "post": 0.4, "med": 0.4}, {"y": (0, 0.06)}),
    },
    "osso-do-quadril": {
        "crista-iliaca": ("ext", {"sup": 1}, {}),
        "eias": ("ext", {"ant": 1, "sup": 0.35}, {"y": (0.55, 0.95)}),
        "eiai": ("ext", {"ant": 1}, {"y": (0.45, 0.6), "l": (0.4, 0.8)}),
        "eips": ("ext", {"post": 1, "sup": 0.2}, {"y": (0.55, 0.85)}),
        "tuber-isquiatico": ("ext", {"inf": 1, "post": 0.6}, {"z": (0, 0.6)}),
        "espinha-isquiatica": ("ext", {"med": 1, "post": 0.5}, {"y": (0.25, 0.45), "z": (0, 0.5)}),
        "tuberculo-pubico": ("ext", {"ant": 1, "inf": 0.3}, {"y": (0.15, 0.4), "l": (0, 0.3)}),
        "sinfise-pubica": ("ext", {"med": 1}, {"y": (0.1, 0.4), "z": (0.6, 1)}),
        "forame-obturado": ("medio", "tuber-isquiatico", "tuberculo-pubico", {"sup": 0.012}),
        "acetabulo": ("ext", {"lat": 1}, {"y": (0.32, 0.5), "z": (0.4, 0.75)}),
    },
    "femur": {
        "cabeca-do-femur": ("ext", {"sup": 1, "med": 1}, {"y": (0.88, 1)}),
        "trocanter-maior": ("ext", {"sup": 1, "lat": 1}, {"y": (0.85, 1), "l": (0.6, 1)}),
        "trocanter-menor": ("ext", {"med": 1, "post": 1}, {"y": (0.8, 0.86)}),
        "linha-aspera": ("ext", {"post": 1}, {"y": (0.4, 0.6)}),
        "epicondilo-medial": ("ext", {"med": 1}, {"y": (0, 0.12)}),
        "epicondilo-lateral": ("ext", {"lat": 1}, {"y": (0, 0.12)}),
        "condilo-medial": ("ext", {"inf": 1}, {"l": (0, 0.45)}),
        "condilo-lateral": ("ext", {"inf": 1}, {"l": (0.55, 1)}),
    },
    "patela": {
        "base-da-patela": ("ext", {"sup": 1}, {}),
        "apice-da-patela": ("ext", {"inf": 1}, {}),
    },
    "tibia": {
        "tuberosidade-da-tibia": ("ext", {"ant": 1}, {"y": (0.82, 0.92)}),
        "eminencia-intercondilar": ("ext", {"sup": 1}, {"l": (0.35, 0.65)}),
        "condilo-medial-tibia": ("ext", {"med": 1}, {"y": (0.92, 1)}),
        "condilo-lateral-tibia": ("ext", {"lat": 1}, {"y": (0.92, 1)}),
        "maleolo-medial": ("ext", {"inf": 1, "med": 0.6}, {"l": (0, 0.4)}),
    },
    "fibula": {
        "cabeca-da-fibula": ("ext", {"sup": 1}, {}),
        "maleolo-lateral": ("ext", {"inf": 1}, {}),
    },
    "talus": {
        "troclea-do-talus": ("ext", {"sup": 1}, {}),
        "cabeca-do-talus": ("ext", {"ant": 1}, {}),
    },
    "calcaneo": {
        "tuber-do-calcaneo": ("ext", {"post": 1, "inf": 0.3}, {}),
        "sustentaculo-do-talus": ("ext", {"med": 1}, {"y": (0.4, 1), "z": (0.4, 0.8)}),
    },
    "navicular": {"tuberosidade-do-navicular": ("ext", {"med": 1, "inf": 0.3}, {})},
    "metatarsal-5": {"tuberosidade-do-v-metatarsal": ("ext", {"post": 1, "lat": 1}, {})},
    "metatarsal-1": {"cabeca-do-i-metatarsal": ("ext", {"ant": 1}, {})},
    "escafoide": {"tuberculo-do-escafoide": ("ext", {"ant": 1, "lat": 0.5}, {})},
    "hamato": {"hamulo-do-hamato": ("ext", {"ant": 1}, {})},
    "pisiforme": {},
    "trapezio-osso": {"tuberculo-do-trapezio": ("ext", {"ant": 1}, {})},
    "costela-1": {"tuberculo-do-escaleno": ("ext", {"sup": 1, "ant": 0.4}, {"z": (0.55, 0.9)})},
}

REGRAS["vomer"] = {
    "asas-do-vomer": ("ext", {"sup": 1, "post": 0.6}, {}),
    "margem-posterior-vomer": ("ext", {"post": 1}, {"y": (0.3, 0.7)}),
    "margem-anterior-vomer": ("ext", {"ant": 1, "sup": 0.3}, {}),
}

# falanges: base e cabeça (ou tuberosidade) ao longo do eixo do dedo.
# Na mão (posição anatômica) o eixo aponta para baixo; no pé, para a frente.
for regiao, distal_dir, prox_dir in (("da-mao", "inf", "sup"), ("do-pe", "ant", "post")):
    for fileira in ("proximal", "media", "distal"):
        for n in range(1, 6):
            if fileira == "media" and n == 1:
                continue
            fim = "tuberosidade-da-falange-distal" if fileira == "distal" else "cabeca-da-falange"
            REGRAS[f"falange-{fileira}-{regiao}-{n}"] = {
                "base-da-falange": ("ext", {prox_dir: 1}, {}),
                fim: ("ext", {distal_dir: 1}, {}),
            }

# ---------------------------------------------------------------------------
# Acidentes extras (segunda leva): mais forames, fossas, sulcos e linhas.
# ---------------------------------------------------------------------------
P = {"par": True}
EXTRAS = {
    "osso-frontal": {
        "arco-superciliar": ("ext", {"ant": 1}, {"y": (0.3, 0.45), "l": (0.15, 0.4)}, P),
        "espinha-nasal-frontal": ("ext", {"inf": 1}, {"l": (0, 0.06)}),
        "fossa-lacrimal-frontal": ("ext", {"inf": 1}, {"y": (0.05, 0.3), "l": (0.6, 0.9), "z": (0.5, 0.85)}, P),
        "linha-temporal-frontal": ("ext", {"lat": 1}, {"y": (0.35, 0.6), "z": (0.4, 0.8)}, P),
    },
    "osso-parietal": {
        "linhas-temporais-parietal": ("ext", {"lat": 1}, {"y": (0.15, 0.35)}),
        "forame-parietal": ("ext", {"sup": 1, "post": 0.4}, {"l": (0, 0.1), "z": (0.1, 0.35)}),
    },
    "osso-temporal": {
        "tuberculo-articular": ("ext", {"inf": 1}, {"z": (0.72, 0.88), "l": (0.45, 0.85)}),
        "forame-estilomastoideo": ("medio", "processo-mastoide", "processo-estiloide", {"sup": 0.004}),
        "meato-acustico-interno": ("ext", {"med": 1}, {"y": (0.35, 0.6), "z": (0.3, 0.6)}),
        "canal-carotico": ("ext", {"inf": 1, "med": 0.5}, {"z": (0.4, 0.7), "l": (0.1, 0.4)}),
        "eminencia-arqueada": ("ext", {"sup": 1}, {"l": (0.25, 0.55), "z": (0.3, 0.55)}),
    },
    "osso-occipital": {
        "linha-nucal-superior": ("ext", {"post": 1}, {"y": (0.45, 0.6), "l": (0.2, 0.5)}, P),
        "crista-occipital-externa": ("medio", "protuberancia-occipital-externa", "forame-magno", {"post": 0.006}),
        "tuberculo-faringeo": ("ext", {"ant": 1, "inf": 0.6}, {"l": (0, 0.08)}),
        "clivo": ("ext", {"ant": 1, "sup": 1}, {"l": (0, 0.08)}),
    },
    "osso-esfenoide": {
        "espinha-do-esfenoide": ("ext", {"inf": 1, "post": 0.6}, {"l": (0.35, 0.65)}, P),
        "sela-turca": ("centro", {"l": (0, 0.06), "y": (0.7, 0.85), "z": (0.35, 0.6)}),
    },
    "osso-etmoide": {
        "crista-galli": ("ext", {"sup": 1}, {"l": (0, 0.1)}),
        "lamina-perpendicular": ("ext", {"inf": 1}, {"l": (0, 0.08)}),
        "lamina-orbital": ("ext", {"lat": 1}, {"y": (0.4, 0.7)}, P),
    },
    "maxila": {
        "processo-zigomatico-maxila": ("ext", {"lat": 1}, {"y": (0.4, 0.7)}),
        "processo-alveolar": ("ext", {"inf": 1}, {"l": (0.3, 0.7)}),
        "processo-palatino": ("ext", {"med": 1}, {"l": (0, 0.15), "y": (0.1, 0.3), "z": (0.4, 0.8)}),
        "fossa-canina": ("ext", {"ant": 1}, {"y": (0.35, 0.5), "l": (0.35, 0.55)}),
    },
    "osso-zigomatico": {
        "tuberculo-marginal": ("ext", {"post": 1, "sup": 0.5}, {"y": (0.6, 0.9)}),
        "forame-zigomaticofacial": ("ext", {"ant": 0.5, "lat": 1}, {"y": (0.45, 0.65)}),
    },
    "osso-nasal": {"nasio": ("ext", {"sup": 1}, {})},
    "osso-lacrimal": {"hamulo-lacrimal": ("ext", {"inf": 1, "ant": 0.5}, {})},
    "osso-palatino": {
        "espinha-nasal-posterior": ("ext", {"post": 1}, {"y": (0, 0.3), "l": (0, 0.15)}),
        "processo-piramidal": ("ext", {"inf": 1, "post": 1, "lat": 0.5}, {}),
    },
    "mandibula": {
        "forame-da-mandibula": ("ext", {"med": 1}, {"y": (0.45, 0.62), "z": (0.1, 0.35), "l": (0.7, 1)}, P),
        "incisura-da-mandibula": ("medio", "processo-condilar", "processo-coronoide", {"inf": 0.006, "par": True}),
        "linha-obliqua": ("ext", {"lat": 1}, {"y": (0.2, 0.45), "z": (0.45, 0.7)}, P),
        "espinhas-genianas": ("ext", {"post": 1}, {"l": (0, 0.05), "y": (0.1, 0.35)}),
        "fossa-digastrica": ("ext", {"inf": 1, "post": 0.5}, {"l": (0.03, 0.15)}, P),
    },
    "atlas-c1": {"face-articular-superior-atlas": ("ext", {"sup": 1}, {"l": (0.35, 0.65)}, P)},
    "axis-c2": {"face-articular-superior-axis": ("ext", {"sup": 1}, {"l": (0.3, 0.65)}, P)},
    "sacro": {
        "face-auricular-sacro": ("ext", {"lat": 1}, {"y": (0.5, 0.9)}, P),
        "hiato-sacral": ("ext", {"post": 1, "inf": 0.5}, {"l": (0, 0.08), "y": (0.05, 0.3)}),
    },
    "clavicula": {"sulco-subclavio": ("ext", {"inf": 1}, {"l": (0.3, 0.6)})},
    "escapula": {
        "tuberculo-supraglenoidal": ("ext", {"sup": 1}, {"l": (0.8, 1), "y": (0.6, 0.76)}),
        "tuberculo-infraglenoidal": ("ext", {"inf": 1}, {"l": (0.75, 0.95), "y": (0.45, 0.62)}),
        "fossa-supraespinal": ("centro", {"y": (0.76, 0.88), "l": (0.2, 0.55), "z": (0, 0.5)}),
        "fossa-infraespinal": ("ext", {"post": 1}, {"y": (0.3, 0.55), "l": (0.2, 0.6)}),
        "margem-lateral-escapula": ("ext", {"lat": 1}, {"y": (0.2, 0.45)}),
        "margem-medial-escapula": ("ext", {"med": 1}, {"y": (0.3, 0.6)}),
    },
    "umero": {
        "colo-cirurgico": ("centro", {"y": (0.8, 0.85)}),
        "sulco-intertubercular": ("ext", {"ant": 1}, {"y": (0.86, 0.92), "l": (0.45, 0.7)}),
        "fossa-do-olecrano": ("ext", {"post": 1}, {"y": (0.04, 0.1), "l": (0.42, 0.58)}),
        "fossa-coronoidea": ("ext", {"ant": 1}, {"y": (0.05, 0.11), "l": (0.4, 0.6)}),
        # atrás do epicôndilo medial, entre ele e a tróclea
        "sulco-nervo-ulnar": ("medio", "epicondilo-medial", "troclea", {"post": 0.009}),
        "sulco-nervo-radial": ("ext", {"post": 1, "lat": 1}, {"y": (0.45, 0.6)}),
    },
    "radio": {
        "colo-do-radio": ("centro", {"y": (0.9, 0.94)}),
        "incisura-ulnar": ("ext", {"med": 1}, {"y": (0, 0.07)}),
        "tuberosidade-pronadora": ("ext", {"lat": 1}, {"y": (0.45, 0.6)}),
    },
    "ulna": {
        "incisura-troclear": ("ext", {"ant": 1}, {"y": (0.9, 0.95)}),
        "tuberosidade-da-ulna": ("ext", {"ant": 1}, {"y": (0.82, 0.86)}),
        "incisura-radial": ("ext", {"lat": 1}, {"y": (0.86, 0.9)}),
    },
    "osso-do-quadril": {
        "eipi": ("ext", {"post": 1}, {"y": (0.55, 0.68)}),
        "fossa-iliaca": ("ext", {"med": 1}, {"y": (0.65, 0.85), "z": (0.45, 0.8)}),
        "linha-arqueada": ("ext", {"med": 1}, {"y": (0.5, 0.6)}),
        "crista-pubica": ("ext", {"sup": 1, "ant": 0.5}, {"l": (0, 0.18)}),
        "incisura-isquiatica-maior": ("ext", {"ant": 1}, {"z": (0, 0.3), "y": (0.42, 0.55)}),
    },
    "femur": {
        "colo-do-femur": ("medio", "cabeca-do-femur", "trocanter-maior", {}),
        "fovea-da-cabeca": ("ext", {"med": 1}, {"y": (0.9, 1)}),
        "linha-intertrocanterica": ("ext", {"ant": 1}, {"y": (0.85, 0.9), "l": (0.4, 0.8)}),
        "crista-intertrocanterica": ("ext", {"post": 1}, {"y": (0.85, 0.9), "l": (0.5, 0.85)}),
        "tuberosidade-glutea": ("ext", {"post": 1, "lat": 1}, {"y": (0.7, 0.8)}),
        "tuberculo-do-adutor": ("ext", {"med": 1, "sup": 0.4}, {"y": (0.1, 0.18)}),
        "face-patelar": ("ext", {"ant": 1}, {"y": (0.03, 0.1), "l": (0.35, 0.65)}),
        "fossa-intercondilar": ("ext", {"post": 1, "inf": 0.5}, {"y": (0, 0.06), "l": (0.4, 0.6)}),
    },
    "tibia": {
        "margem-anterior-tibia": ("ext", {"ant": 1}, {"y": (0.4, 0.6)}),
        "tuberculo-de-gerdy": ("ext", {"ant": 1, "lat": 1}, {"y": (0.86, 0.93), "l": (0.6, 1)}),
        "linha-do-soleo": ("ext", {"post": 1}, {"y": (0.65, 0.75)}),
        "incisura-fibular": ("ext", {"lat": 1}, {"y": (0.02, 0.1)}),
    },
    "fibula": {
        "colo-da-fibula": ("centro", {"y": (0.9, 0.94)}),
        "apice-da-cabeca-fibula": ("ext", {"sup": 1}, {}),
        "fossa-maleolar": ("ext", {"post": 1, "med": 1}, {"y": (0, 0.08)}),
    },
    "talus": {
        "colo-do-talus": ("centro", {"z": (0.6, 0.75)}),
        "processo-lateral-talus": ("ext", {"lat": 1, "inf": 0.5}, {}),
        "processo-posterior-talus": ("ext", {"post": 1}, {}),
    },
    "calcaneo": {"troclea-fibular": ("ext", {"lat": 1}, {"z": (0.5, 0.75), "y": (0.3, 0.7)})},
    "patela": {"faces-articulares-patela": ("ext", {"post": 1}, {})},
}
# órgãos urinários e genitais (as mesmas regras geométricas servem)
EXTRAS.update({
    "rim": {
        "polo-superior-rim": ("ext", {"sup": 1}, {}),
        "polo-inferior-rim": ("ext", {"inf": 1}, {}),
        "hilo-renal": ("ext", {"med": 1}, {"y": (0.35, 0.65)}),
        "margem-lateral-rim": ("ext", {"lat": 1}, {"y": (0.35, 0.65)}),
    },
    "ureter": {
        "juncao-ureteropelvica": ("ext", {"sup": 1}, {}),
        "cruzamento-iliaco": ("centro", {"y": (0.36, 0.42)}),
        "juncao-ureterovesical": ("ext", {"inf": 1}, {}),
    },
    "bexiga-urinaria": {
        "apice-bexiga": ("ext", {"sup": 1, "ant": 1}, {}),
        "fundo-bexiga": ("ext", {"post": 1}, {"y": (0.2, 0.7)}),
        "colo-bexiga": ("ext", {"inf": 1}, {}),
        "corpo-bexiga": ("ext", {"sup": 1}, {"z": (0.3, 0.6)}),
    },
    "uretra": {
        "parte-prostatica": ("ext", {"sup": 1}, {}),
        "parte-membranacea": ("centro", {"y": (0.5, 0.62), "z": (0, 0.35)}),
        "parte-esponjosa": ("centro", {"z": (0.6, 0.8)}),
        "ostio-externo-uretra": ("ext", {"inf": 1, "ant": 0.4}, {}),
    },
    "uretra-feminina": {
        "ostio-interno-uretra-f": ("ext", {"sup": 1, "post": 0.5}, {}),
        "ostio-externo-uretra-f": ("ext", {"inf": 1, "ant": 0.6}, {}),
    },
    "prostata": {
        "base-prostata": ("ext", {"sup": 1}, {}),
        "apice-prostata": ("ext", {"inf": 1}, {}),
        "face-posterior-prostata": ("ext", {"post": 1}, {}),
    },
    "testiculo": {
        "polo-superior-testiculo": ("ext", {"sup": 1}, {}),
        "polo-inferior-testiculo": ("ext", {"inf": 1}, {}),
    },
    "epididimo": {
        "cabeca-epididimo": ("ext", {"sup": 1}, {}),
        "cauda-epididimo": ("ext", {"inf": 1}, {}),
    },
    "ducto-deferente": {
        "ampola-ducto": ("ext", {"post": 1, "med": 0.5}, {}),
        "parte-funicular": ("ext", {"ant": 1, "sup": 0.3}, {"y": (0.3, 0.7)}),
    },
    "glandula-seminal": {"extremidade-superior-gs": ("ext", {"sup": 1, "lat": 1}, {})},
    "glande-do-penis": {"coroa-da-glande": ("ext", {"sup": 1}, {}), "ostio-glande": ("ext", {"inf": 1}, {})},
    "corpo-esponjoso": {"bulbo-do-penis": ("ext", {"post": 1}, {})},
    "corpos-cavernosos": {"ramo-do-penis": ("ext", {"post": 1, "lat": 1}, {})},
    "utero": {
        "fundo-do-utero": ("ext", {"sup": 0.72, "ant": 0.69}, {}),
        "corpo-do-utero": ("centro", {"y": (0.5, 0.75)}),
        "istmo-do-utero": ("centro", {"y": (0.25, 0.35)}),
        "colo-do-utero": ("ext", {"inf": 0.72, "post": 0.69}, {}),
    },
    "ovario": {
        "extremidade-tubaria": ("ext", {"sup": 1}, {}),
        "extremidade-uterina": ("ext", {"inf": 1}, {}),
    },
    "tuba-uterina": {
        "parte-uterina-tuba": ("ext", {"med": 1}, {}),
        "istmo-da-tuba": ("ext", {"med": 1}, {"l": (0.15, 0.3)}),
        "ampola-da-tuba": ("ext", {"sup": 1}, {"l": (0.5, 0.8)}),
        "infundibulo": ("ext", {"inf": 1}, {"l": (0.6, 1)}),
    },
    "vagina": {
        "fornice-vagina": ("ext", {"sup": 1, "post": 0.4}, {}),
        "ostio-da-vagina": ("ext", {"inf": 1, "ant": 0.6}, {}),
    },
})

for osso, regras in EXTRAS.items():
    REGRAS.setdefault(osso, {}).update(regras)

# vértebras: corpo, processo espinhoso e processos transversos
for prefixo, quantos in (("c", range(3, 8)), ("t", range(1, 13)), ("l", range(1, 6))):
    for n in quantos:
        REGRAS[f"vertebra-{prefixo}{n}"] = {
            "corpo-vertebral": ("ext", {"ant": 1}, {"l": (0, 0.1)}),
            "processo-espinhoso": ("ext", {"post": 1, "inf": 0.3}, {"l": (0, 0.15)}),
            "processo-transverso": ("ext", {"lat": 1}, {"z": (0, 0.7)}, {"par": True}),
            "processo-articular-superior": ("ext", {"sup": 1}, {"l": (0.3, 0.7), "z": (0.15, 0.55)}, {"par": True}),
            "forame-vertebral": ("medio", "corpo-vertebral", "processo-espinhoso", {"ant": 0.004}),
        }

# costelas: cabeça (extremidade vertebral) e extremidade esternal
for n in range(1, 13):
    REGRAS.setdefault(f"costela-{n}", {})
    REGRAS[f"costela-{n}"].update({
        "cabeca-da-costela": ("ext", {"med": 1, "post": 0.6}, {"z": (0, 0.4)}),
    })
    if n > 1:  # a 1ª costela não tem ângulo marcado
        REGRAS[f"costela-{n}"]["angulo-da-costela"] = ("ext", {"post": 1}, {})
    if n <= 10:
        REGRAS[f"costela-{n}"]["extremidade-esternal"] = ("ext", {"ant": 1}, {})

# ---------------------------------------------------------------------------

def vetor_direcao(direcoes, sinal_lateral):
    v = np.zeros(3)
    for nome, peso in direcoes.items():
        v += peso * {
            "sup": np.array([0, 1, 0]),
            "inf": np.array([0, -1, 0]),
            "ant": np.array([0, 0, 1]),
            "post": np.array([0, 0, -1]),
            "lat": np.array([sinal_lateral, 0, 0]),
            "med": np.array([-sinal_lateral, 0, 0]),
        }[nome]
    return v / np.linalg.norm(v)


def filtrar(vertices, regiao, sinal_lateral, osso_impar, so_um_lado):
    """Vértices dentro das faixas (frações da caixa) pedidas.

    Medial → lateral ("l") é medido a partir da linha mediana do corpo (x = 0):
    em ossos pares, pela distância lateral; em ossos ímpares, por |x|.
    so_um_lado: em ossos ímpares, considera só a metade do lado pedido.
    """
    x = vertices[:, 0]
    ok = np.ones(len(vertices), bool)
    if so_um_lado:
        ok &= x * sinal_lateral > 0
    lo, hi = vertices[ok].min(0), vertices[ok].max(0)
    tam = np.maximum(hi - lo, 1e-9)
    frac_y = (vertices[:, 1] - lo[1]) / tam[1]
    frac_z = (vertices[:, 2] - lo[2]) / tam[2]
    dist = np.abs(x) if osso_impar else x * sinal_lateral
    dmin, dmax = dist[ok].min(), dist[ok].max()
    frac_l = (dist - dmin) / max(dmax - dmin, 1e-9)
    for eixo, frac in (("y", frac_y), ("z", frac_z), ("l", frac_l)):
        if eixo in regiao:
            a, b = regiao[eixo]
            ok &= (frac >= a) & (frac <= b)
    return vertices[ok] if ok.any() else vertices


def main():
    # uso: marcadores.py <modelo.glb> [<outro.glb> ...] <saida.json>
    malhas = {}
    for caminho in sys.argv[1:-1]:
        cena = trimesh.load(caminho)
        malhas.update({nome: g for nome, g in cena.geometry.items()})
    saida = {}

    for osso, regras in REGRAS.items():
        nomes = [n for n in malhas if n == osso or n.startswith(osso + "__")]
        if not nomes:
            print("sem malha:", osso)
            continue
        resultado = {}
        # primeiro as regras diretas, depois as que dependem de outras ("medio")
        ordem = sorted(regras.items(), key=lambda kv: kv[1][0] == "medio")
        for no in nomes:
            lado = no.split("__")[1] if "__" in no else ""
            vertices = np.asarray(malhas[no].vertices)
            for chave, regra in ordem:
                opcoes = regra[3] if len(regra) > 3 else {}
                lados = ["D", "E"] if (opcoes.get("par") and not lado) else [lado]
                for l in lados:
                    sinal = -1 if l == "D" else 1  # direito do corpo em -X
                    impar = not lado
                    if regra[0] == "ext":
                        cand = filtrar(vertices, regra[2], sinal, impar, impar and bool(l))
                        d = vetor_direcao(regra[1], sinal)
                        p = cand[np.argmax(cand @ d)]
                    elif regra[0] == "centro":
                        p = filtrar(vertices, regra[1], sinal, impar, impar and bool(l)).mean(0)
                    else:  # medio: ponto médio entre dois marcadores + deslocamento
                        def pegar(nome):
                            base, _, l2 = nome.partition("__")
                            return np.array(resultado[base][l2 or l])
                        p = (pegar(regra[1]) + pegar(regra[2])) / 2
                        for direcao, metros in regra[3].items():
                            if direcao == "par":
                                continue
                            p = p + metros * vetor_direcao({direcao: 1}, sinal)
                    resultado.setdefault(chave, {})[l] = [round(float(x), 4) for x in p]
        saida[osso] = resultado

    json.dump(saida, open(sys.argv[-1], "w"), indent=1)
    print(sum(len(v) for v in saida.values()), "acidentes em", len(saida), "ossos")


if __name__ == "__main__":
    main()
