"""Interior dos órgãos: cavidades, camadas e estruturas internas.

Para que o corte anatômico mostre o que há dentro de cada órgão:

- coração: miocárdio com as quatro câmaras ocas, septos, músculos papilares e
  trabécula septomarginal; endocárdio em cor própria;
- rins: córtex com pirâmides renais (peças próprias), seio renal e a pelve
  renal com cálices maiores e menores (peça própria, oca);
- vísceras ocas (esôfago, estômago, intestinos, vesícula, bexiga, traqueia,
  brônquios, útero e vagina): parede com luz, mucosa em cor própria e pregas
  (rugas gástricas, pregas circulares);
- ossos longos: cavidade medular na diáfise (medula amarela em cor própria).

Usa voxel.py (campo de distância com sinal). Cada modelo é lido, as peças
afetadas são trocadas e o arquivo é gravado com o mesmo nome em <saida>.

Uso: python3 interior_orgaos.py <saida> [peças...]
     peças: coracao rins visceras ossos (padrão: todas)
"""

import json
import os
import sys

import numpy as np
import trimesh

import voxel as vx

ENTRADAS = {
    "cardiovascular": "/tmp/glb_cv/cardiovascular.glb",
    "cardiovascular-leve": "/tmp/glb_cv/cardiovascular-leve.glb",
    "urinario": "/tmp/glb_fem/urinario.glb",
    "digestorio": "/tmp/glb_org/digestorio.glb",
    "respiratorio": "/tmp/glb_org/respiratorio.glb",
    "genital-feminino": "/tmp/glb_fem/genital-feminino.glb",
    "esqueletico": "/tmp/glb_novo/esqueletico.glb",
    "esqueletico-leve": "/tmp/glb_esq/esqueletico-leve.glb",
    "esqueletico-alta": "/tmp/glb_novo/esqueletico-alta.glb",
}

MUCOSA = (1.0, 0.74, 0.74)
ENDOCARDIO = (1.0, 0.86, 0.84)
MEDULA = (1.0, 0.8, 0.45)

MARCADORES = {}


def lado(p):
    p = np.round(np.asarray(p, float), 4).tolist()
    return {"D": [-p[0], p[1], p[2]], "E": p}


def ler(nome):
    return trimesh.load(ENTRADAS[nome])


def no(cena, nome):
    return cena.geometry[cena.graph[nome][1]]


def gravar(cena, trocas, novas, caminho):
    """Regrava a cena trocando a geometria de alguns nós e somando nós novos."""
    saida = trimesh.Scene()
    for n in cena.graph.nodes_geometry:
        g = trocas.get(n, no(cena, n))
        saida.add_geometry(g, node_name=n, geom_name=n)
    for n, g in novas.items():
        saida.add_geometry(g, node_name=n, geom_name=n)
    saida.export(caminho)
    print("gravado", caminho, len(saida.geometry), "peças")


# ------------------------------------------------------------------ coração
def coracao(cena):
    """O coração do BodyParts3D já tem as paredes das câmaras, mas a malha é
    cheia de remendos. A parede é refeita em voxel (as câmaras se abrem pelos
    óstios e ficam ocas) e o endocárdio ganha cor própria."""
    passo = 0.0008
    h = no(cena, "coracao")
    sdf, o = vx.campo(h, passo, margem=12, suavizar=0.9)
    # envoltório: o mesmo coração com os óstios fechados (dilatação grande)
    p2 = 0.0016
    env, o2 = vx.campo(h, p2, margem=16, suavizar=0.7, engrossar=13)
    parede = vx.superficie(sdf, o, passo, faces=60000, taubin=5, minimo=400)
    d = vx.amostrar(env, o2, p2, parede.vertices)
    cores = np.where((d < -0.0016)[:, None], [[int(c * 255) for c in ENDOCARDIO] + [255]], [[255, 255, 255, 255]])
    parede.visual = trimesh.visual.ColorVisuals(parede, vertex_colors=cores.astype(np.uint8))
    # câmaras = dentro do envoltório e fora da parede; as 4 maiores recebem nome
    from scipy import ndimage

    X, Y, Z = vx.grade(sdf, o, passo)
    env_fino = vx.amostrar(env, o2, p2, np.stack(np.broadcast_arrays(X, Y, Z), -1).reshape(-1, 3)).reshape(sdf.shape)
    cav, n = ndimage.label((env_fino < -0.002) & (sdf > 0.0008))
    tam = ndimage.sum(np.ones_like(cav), cav, index=np.arange(1, n + 1))
    # as duas grandes cavidades (lado direito e esquerdo, cada uma átrio +
    # ventrículo unidos pela valva atrioventricular)
    grandes = np.argsort(tam)[::-1][:2] + 1
    ancoras = {
        "atrio-direito-cavidade": (-0.020, 1.245, 0.117),
        "ventriculo-direito-cavidade": (0.020, 1.205, 0.150),
        "atrio-esquerdo-cavidade": (0.035, 1.250, 0.085),
        "ventriculo-esquerdo-cavidade": (0.050, 1.205, 0.125),
    }
    pontos = {}
    for k in grandes:
        pts = o + np.argwhere(cav == k) * passo
        dist = vx.amostrar(sdf, o, passo, pts)
        direita = pts[:, 0].mean() < 0.02
        nomes = [n_ for n_ in ancoras if ("direit" in n_) == direita]
        A = np.array([ancoras[n_] for n_ in nomes])
        perto = np.argmin(((pts[:, None, :] - A[None]) ** 2).sum(-1), axis=1)
        for i, n_ in enumerate(nomes):
            sel = perto == i
            pontos[n_] = pts[sel][np.argmax(dist[sel])]
        print("cavidade", "direita" if direita else "esquerda", round(len(pts) * passo**3 * 1e6), "cm³")
    MARCADORES["coracao-interior"] = {n_: {"": np.round(p_, 4).tolist()} for n_, p_ in pontos.items()}
    MARCADORES["coracao-interior"]["septo-interventricular"] = {
        "": np.round((pontos["ventriculo-direito-cavidade"] + pontos["ventriculo-esquerdo-cavidade"]) / 2, 4).tolist()
    }
    MARCADORES["coracao-interior"]["septo-interatrial"] = {
        "": np.round((pontos["atrio-direito-cavidade"] + pontos["atrio-esquerdo-cavidade"]) / 2, 4).tolist()
    }
    print("coração:", len(parede.faces), "faces")
    return parede, None


# ------------------------------------------------------------------ rins
def eixos_do_rim(rim, lado_):
    c = rim.vertices.mean(0)
    _, vecs = np.linalg.eigh(np.cov((rim.vertices - c).T))
    longo = vecs[:, 2] * np.sign(vecs[1, 2])  # para cima
    medial = np.array([-np.sign(c[0]), 0, 0.35])  # hilo: medial e um pouco anterior
    medial -= longo * (medial @ longo)
    medial /= np.linalg.norm(medial)
    terceiro = np.cross(longo, medial)
    return c, longo, medial, terceiro


def rim(cena, nome):
    passo = 0.0007
    r = no(cena, nome)
    sdf, o = vx.campo(r, passo, margem=6)
    X, Y, Z = vx.grade(sdf, o, passo)
    c, a1, hm, a3 = eixos_do_rim(r, nome[-1])
    # extensão ao longo do eixo longo
    proj = (r.vertices - c) @ a1
    meia = (proj.max() - proj.min()) / 2
    larg = ((r.vertices - c) @ hm)
    hilo = c + hm * larg.max() * 0.95
    centro_seio = c + hm * larg.max() * 0.30

    def local(p):
        d = [X - p[0], Y - p[1], Z - p[2]]
        return (d[0] * a1[0] + d[1] * a1[1] + d[2] * a1[2], d[0] * hm[0] + d[1] * hm[1] + d[2] * hm[2], d[0] * a3[0] + d[1] * a3[1] + d[2] * a3[2])

    u, v, w = local(centro_seio)
    seio = (np.sqrt((u / (meia * 0.62)) ** 2 + (v / (larg.max() * 0.62)) ** 2 + (w / 0.0085) ** 2) - 1) * 0.0085
    seio = np.minimum(seio, vx.capsula(X, Y, Z, centro_seio, hilo + hm * 0.004, 0.008, 0.0095))
    # pirâmides: cones com a base na medula externa e a papila no seio
    piram = None
    pontas = []
    bases = []
    direcoes = []
    angulos = np.radians([-78, -55, -30, -9, 12, 34, 57, 80])
    for i, ang in enumerate(angulos):
        dire = -hm * np.cos(ang) + a1 * np.sin(ang) + a3 * (0.18 if i % 2 else -0.18)
        dire /= np.linalg.norm(dire)
        # caminha até 6 mm da superfície
        t = np.linspace(0.005, 0.06, 120)
        pts = centro_seio + np.outer(t, dire)
        d = vx.amostrar(sdf, o, passo, pts)
        dentro = np.nonzero(d < -0.0055)[0]
        if not len(dentro):
            continue
        base = pts[dentro[-1]]
        ponta = centro_seio + dire * (0.62 * np.hypot(meia * np.sin(ang), larg.max() * np.cos(ang)) * 0.85 + 0.002)
        pontas.append(ponta)
        bases.append(base)
        direcoes.append(dire)
        cone = vx.capsula(X, Y, Z, ponta, base, 0.0022, 0.0085)
        piram = cone if piram is None else np.minimum(piram, cone)
    piram = np.maximum(piram, sdf + 0.0045)  # não chega à cápsula
    piram = np.maximum(piram, -(seio - 0.0006))  # nem invade o seio
    vazio = np.minimum(seio, piram)
    cortex = np.maximum(sdf, -vazio)
    externa = vx.superficie(sdf, o, passo, faces=9000, taubin=4)
    cav_seio = vx.superficie(seio, o, passo, faces=3000, taubin=3)
    cav_seio = cav_seio.slice_plane(cav_seio.centroid * 0, np.zeros(3)) if False else cav_seio
    cav_piram = vx.superficie(piram, o, passo, faces=8000, taubin=3)
    # o seio abre no hilo: a superfície do seio só vale dentro do rim
    corpo = vx.superficie(cortex, o, passo, faces=22000, taubin=4)
    d_ext = vx.amostrar(sdf, o, passo, corpo.vertices)
    cores = np.where((d_ext < -0.0012)[:, None], [[255, 214, 200, 255]], [[255, 255, 255, 255]]).astype(np.uint8)
    corpo.visual = trimesh.visual.ColorVisuals(corpo, vertex_colors=cores)
    # pirâmides: um pouco menores que o buraco (não brigam pela mesma superfície)
    pir = vx.superficie(piram + 0.0003, o, passo, faces=8000, taubin=3)
    # pelve renal e cálices: tubos ocos no seio
    tubos = vx.capsula(X, Y, Z, hilo + hm * 0.006 - a1 * 0.004, centro_seio + hm * 0.004, 0.0055, 0.008)
    for s_ in (1, -1):
        maior = centro_seio + a1 * s_ * meia * 0.42 - hm * 0.004
        tubos = vx.smin(tubos, vx.capsula(X, Y, Z, centro_seio + hm * 0.004, maior, 0.0055, 0.0045), 0.003)
        for p in pontas:
            if (p - centro_seio) @ a1 * s_ > -0.004:
                tubos = vx.smin(tubos, vx.capsula(X, Y, Z, maior, p - (p - centro_seio) * 0.08, 0.0026, 0.0034), 0.002)
    tubos = np.maximum(tubos, seio + 0.0004 - 0.0002)  # dentro do seio (e sai no hilo)
    tubos = np.minimum(tubos, vx.capsula(X, Y, Z, hilo - hm * 0.004, hilo + hm * 0.012 - a1 * 0.01, 0.005, 0.0035))
    parede = np.maximum(tubos, -(tubos + 0.0009))
    pelve = vx.superficie(parede, o, passo, faces=9000, taubin=3)
    lad = nome[-1]
    MARCADORES.setdefault("rim-interior", {})
    sinal = 1 if lad == "E" else -1
    def ld(p):
        p = np.round(np.asarray(p, float), 4).tolist()
        return p
    MARCADORES["rim-interior"].setdefault("cortex-renal", {})[lad] = ld(c - hm * larg.max() * 0.82)
    MARCADORES["rim-interior"].setdefault("colunas-renais", {})[lad] = ld(centro_seio - hm * 0.012 + a1 * 0.009)
    MARCADORES["rim-interior"].setdefault("seio-renal", {})[lad] = ld(centro_seio + hm * 0.006)
    MARCADORES.setdefault("piramides-renais", {}).setdefault("papila-renal", {})[lad] = ld(pontas[len(pontas) // 2])
    MARCADORES["piramides-renais"].setdefault("base-da-piramide", {})[lad] = ld(centro_seio - hm * 0.021)
    MARCADORES.setdefault("pelve-renal", {}).setdefault("calices-maiores", {})[lad] = ld(centro_seio + a1 * meia * 0.42 - hm * 0.004)
    MARCADORES["pelve-renal"].setdefault("calices-menores", {})[lad] = ld(pontas[1] - (pontas[1] - centro_seio) * 0.2)
    MARCADORES["pelve-renal"].setdefault("pelve-propriamente-dita", {})[lad] = ld(centro_seio + hm * 0.01)
    print(nome, "córtex", len(corpo.faces), "pirâmides", len(pir.faces), "pelve", len(pelve.faces))
    _ = (externa, cav_seio, cav_piram, sinal)
    arterias = arterias_do_rim(sdf, seio, o, passo, hilo, hm, a3, centro_seio, bases, direcoes)
    MARCADORES.setdefault("arterias-intrarrenais", {})
    for chave, ponto in arterias[1].items():
        MARCADORES["arterias-intrarrenais"].setdefault(chave, {})[lad] = ld(ponto)
    return corpo, pir, pelve, arterias[0]


def arterias_do_rim(sdf, seio, o, passo, hilo, hm, a3, centro, bases, direcoes):
    """Árvore arterial esquemática: renal → segmentares (no seio) → interlobares
    (nas colunas, entre as pirâmides) → arqueadas (na base das pirâmides) →
    interlobulares (no córtex)."""
    from feminino_extras import tubo

    def andar(origem, dire, cond, passo_=0.0006, maximo=0.07):
        p = np.array(origem, float)
        for _ in range(int(maximo / passo_)):
            q = p + dire * passo_
            if not cond(q):
                return p
            p = q
        return p

    no_seio = lambda q: vx.amostrar(seio, o, passo, [q])[0] < 0  # noqa: E731
    no_rim = lambda q: vx.amostrar(sdf, o, passo, [q])[0] < -0.0062  # noqa: E731
    tubos = []
    entrada = centro + hm * 0.006
    tubos.append(tubo([hilo + hm * 0.022 + a3 * 0.004, hilo + hm * 0.006 + a3 * 0.003, entrada], [0.0029, 0.0027, 0.0023], seg=12))
    pontos = {"arteria-renal-hilo": hilo + hm * 0.012 + a3 * 0.0035}
    topos = []
    for i in range(len(direcoes) - 1):
        meio = direcoes[i] + direcoes[i + 1]
        meio /= np.linalg.norm(meio)
        borda = andar(centro, meio, no_seio)
        topo = andar(borda, meio, no_rim)
        topos.append(topo)
        tubos.append(tubo([entrada, (entrada + borda) / 2 + a3 * 0.002, borda], [0.0017, 0.0015, 0.0013], seg=10, n=14))
        tubos.append(tubo([borda, (borda + topo) / 2, topo], [0.0012, 0.0011, 0.001], seg=8, n=14))
        if i == 1:
            pontos["arterias-segmentares"] = (entrada + borda) / 2
            pontos["arterias-interlobares"] = (borda + topo) / 2
    # arqueadas: arcos sobre a base de cada pirâmide, ligando as interlobares vizinhas
    for i, base in enumerate(bases):
        viz = [topos[k] for k in (i - 1, i) if 0 <= k < len(topos)]
        for t in viz:
            meio = (t + base) / 2
            tubos.append(tubo([t, meio, base], [0.0008, 0.00075, 0.0007], seg=7, n=10))
        # interlobulares: ramos curtos para o córtex
        for k in (-1, 0, 1):
            lateral = np.cross(direcoes[i], a3)
            alvo = base + direcoes[i] * 0.0045 + lateral * 0.003 * k
            tubos.append(tubo([base + lateral * 0.002 * k, alvo], [0.0005, 0.0004], seg=6, n=6))
        if i == 3:
            pontos["arterias-arqueadas"] = base
            pontos["arterias-interlobulares"] = base + direcoes[i] * 0.004
    return trimesh.util.concatenate(tubos), pontos


# ------------------------------------------------------------------ vísceras ocas
# (nó, espessura da parede em m, pregas: (amplitude, frequência) ou None)
OCAS = {
    "digestorio": [
        ("esofago", 0.0035, ("longitudinais", 0.0035, 7)),
        ("estomago", 0.0045, ("longitudinais", 0.006, 12)),
        ("duodeno", 0.0025, ("circulares", 0.0042, 0.0075)),
        ("jejuno-e-ileo", 0.0022, ("circulares", 0.004, 0.0075)),
        ("colo-ascendente", 0.0022, ("semilunares", 0.0085, 0.028)),
        ("colo-transverso", 0.0022, ("semilunares", 0.0085, 0.028)),
        ("colo-descendente", 0.0022, ("semilunares", 0.008, 0.028)),
        ("colo-sigmoide", 0.0024, ("semilunares", 0.008, 0.026)),
        ("reto", 0.003, ("transversais", 0.007, 0)),
        ("vesicula-biliar", 0.0018, ("ruido", 0.0005, 900)),
    ],
    "urinario": [("bexiga-urinaria", 0.0045, ("ruido", 0.0018, 300))],
    "respiratorio": [("traqueia", 0.0025, None), ("bronquios", 0.0014, None)],
    "genital-feminino": [("utero", 0.0105, None), ("vagina", 0.0032, ("ruido", 0.0008, 900))],
}


CAMADAS = {
    "esofago",
    "estomago",
    "duodeno",
    "jejuno-e-ileo",
    "colo-ascendente",
    "colo-transverso",
    "colo-descendente",
    "colo-sigmoide",
    "reto",
}


def perfil_pregas(tipo, s, ang, altura, parametro):
    """Altura (0..1) das pregas em cada ponto (s ao longo do tubo, ângulo)."""
    if tipo == "circulares":  # pregas circulares (de Kerckring)
        f = np.clip(np.cos(2 * np.pi * s / parametro), 0, None) ** 3
        return f * (0.55 + 0.45 * np.cos(ang + s * 40))  # crescentes, não anéis perfeitos
    if tipo == "longitudinais":  # esôfago e rugas do estômago
        onda = 0.35 * np.sin(2 * np.pi * s / 0.035)
        return np.clip(np.cos(parametro * ang + onda), 0, None) ** 3
    if tipo == "semilunares":  # cólon: entre os haustros, interrompidas nas tênias
        f = np.clip(np.cos(2 * np.pi * s / parametro), 0, None) ** 4
        tenias = sum(np.exp(-(((ang - a0 + np.pi) % (2 * np.pi) - np.pi) / 0.28) ** 2) for a0 in (-2.1, 0.0, 2.1))
        return f * np.clip(1 - tenias, 0, 1)
    if tipo == "transversais":  # reto: três pregas (de Houston), alternando os lados
        total = 0
        for frac, lado in ((0.28, 0.0), (0.5, np.pi), (0.72, 0.0)):
            s0 = frac * parametro
            meia = np.clip(np.cos(((ang - lado + np.pi) % (2 * np.pi) - np.pi) / 1.15), 0, None)
            total = total + np.exp(-(((s - s0) / 0.0045) ** 2)) * meia
        return np.clip(total, 0, 1)
    return 0


def oca(malha, espessura, pregas, passo, camadas=False):
    # segmentos de tubo (cólon) chegam abertos nas pontas: tampa antes de
    # voxelizar, senão o preenchimento vaza e não há "dentro"
    fechada = vx.fechar_bordas(malha)
    sdf, o = vx.campo(fechada, passo, margem=5, engrossar=2)
    nivel = -espessura
    campo = sdf
    faces = max(3000, len(malha.faces))
    if pregas and pregas[0] == "ruido":
        X, Y, Z = vx.grade(sdf, o, passo)
        _, amp, freq = pregas
        campo = sdf - amp * np.clip(vx.ruido(X, Y, Z, freq), -1, 1)
    elif pregas:
        tipo, altura, parametro = pregas
        luz = sdf < nivel
        eixo = vx.eixo_central(luz, o, passo)
        if eixo is not None:
            if tipo == "transversais":
                parametro = eixo[1].max()  # comprimento do reto
            faixa = (sdf > nivel - altura * 1.6) & (sdf < nivel + passo * 2)
            idx = np.argwhere(faixa)
            P = o + idx * passo
            s, ang = vx.coordenadas_do_tubo(P, eixo)
            f = perfil_pregas(tipo, s, ang, altura, parametro)
            campo = sdf.copy()
            campo[faixa] += altura * f  # a parede avança para dentro da luz
            from scipy import ndimage

            campo = ndimage.gaussian_filter(campo, 0.6)
            faces = max(6000, len(malha.faces) * (8 if tipo == "circulares" else 4))
    luz = vx.superficie(campo, o, passo, nivel=nivel, faces=faces, taubin=2, minimo=60)
    if not camadas:
        return vx.juntar(malha, [luz], MUCOSA)
    # duas camadas: túnica muscular (fora) e túnica mucosa com a tela
    # submucosa (dentro, com as pregas). A divisa fica a 55% da espessura.
    divisa = vx.superficie(sdf, o, passo, nivel=-espessura * 0.55, faces=max(3000, len(malha.faces)), taubin=3, minimo=60)
    if divisa is None or luz is None:
        return vx.juntar(malha, [luz], MUCOSA), None
    parede = trimesh.util.concatenate([malha, vx.invertida(divisa)])
    mucosa = trimesh.util.concatenate([divisa, vx.invertida(luz)])
    return parede, mucosa


# ------------------------------------------------------------------ ossos longos
LONGOS = {"femur": 0.0042, "tibia": 0.0038, "fibula": 0.0022, "umero": 0.0032, "radio": 0.0022, "ulna": 0.0022}


def canal_medular(osso, cortical):
    passo = min(0.0009, cortical / 2.6)
    sdf, o = vx.campo(osso, passo, margem=5)
    X, Y, Z = vx.grade(sdf, o, passo)
    c = osso.vertices.mean(0)
    _, vecs = np.linalg.eigh(np.cov((osso.vertices - c).T))
    eixo = vecs[:, 2]
    proj = (osso.vertices - c) @ eixo
    meio = (proj.max() + proj.min()) / 2
    meia = (proj.max() - proj.min()) / 2
    t = (X - c[0]) * eixo[0] + (Y - c[1]) * eixo[1] + (Z - c[2]) * eixo[2] - meio
    diafise = np.abs(t) - meia * 0.56
    canal = np.maximum(sdf + cortical, diafise)
    canal = vx.smin(canal, canal, 0.002)
    luz = vx.superficie(canal, o, passo, faces=int(min(2500, max(400, len(osso.faces) * 1.2))), taubin=4, minimo=60)
    if luz is None:
        return osso
    return vx.juntar(osso, [luz], MEDULA)


def trigono(bexiga):
    """Trígono vesical: placa lisa entre os óstios dos ureteres e o óstio
    interno da uretra, sobre a mucosa da parede posteroinferior."""
    passo = 0.0008
    sdf, o = vx.campo(vx.fechar_bordas(bexiga), passo, margem=5, engrossar=2)
    nivel = -0.0045 - 0.0004  # logo dentro da luz
    cantos = {
        "ostio-do-ureter-D": np.array([-0.013, 0.815, 0.064]),
        "ostio-do-ureter-E": np.array([0.013, 0.815, 0.064]),
        "ostio-interno-da-uretra": np.array([0.0, 0.797, 0.088]),
    }
    A, B, C = cantos["ostio-do-ureter-D"], cantos["ostio-do-ureter-E"], cantos["ostio-interno-da-uretra"]
    n = 14
    pts, idx = [], {}
    for i in range(n + 1):
        for j in range(n + 1 - i):
            k = n - i - j
            p = (A * i + B * j + C * k) / n
            idx[(i, j)] = len(pts)
            pts.append(p)
    pts = np.array(pts)
    # projeta cada ponto na superfície interna (gradiente do campo)
    eps = passo
    for _ in range(25):
        d = vx.amostrar(sdf, o, passo, pts) - nivel
        gx = (vx.amostrar(sdf, o, passo, pts + [eps, 0, 0]) - vx.amostrar(sdf, o, passo, pts - [eps, 0, 0])) / (2 * eps)
        gy = (vx.amostrar(sdf, o, passo, pts + [0, eps, 0]) - vx.amostrar(sdf, o, passo, pts - [0, eps, 0])) / (2 * eps)
        gz = (vx.amostrar(sdf, o, passo, pts + [0, 0, eps]) - vx.amostrar(sdf, o, passo, pts - [0, 0, eps])) / (2 * eps)
        G = np.stack([gx, gy, gz], 1)
        G /= np.linalg.norm(G, axis=1)[:, None] + 1e-9
        pts = pts - G * d[:, None] * 0.8
    F = []
    for i in range(n):
        for j in range(n - i):
            a, b, c = idx[(i, j)], idx[(i + 1, j)], idx[(i, j + 1)]
            F.append([a, b, c])
            if (i + 1, j + 1) in idx:
                F.append([b, idx[(i + 1, j + 1)], c])
    face = trimesh.Trimesh(pts, np.array(F), process=False)
    N = face.vertex_normals
    # espessura de 1 mm para dentro da luz e para fora
    dentro = trimesh.Trimesh(pts + N * 0.0005, np.array(F), process=False)
    fora = trimesh.Trimesh(pts - N * 0.0005, np.array(F)[:, ::-1], process=False)
    placa = trimesh.util.concatenate([dentro, fora])
    placa.fix_normals()
    centro = pts.mean(0)
    MARCADORES["bexiga-urinaria"] = {
        "ostio-do-ureter": {"D": np.round(pts[idx[(n, 0)]], 4).tolist(), "E": np.round(pts[idx[(0, n)]], 4).tolist()},
        "ostio-interno-da-uretra": {"": np.round(pts[idx[(0, 0)]], 4).tolist()},
        "trigono-vesical": {"": np.round(centro, 4).tolist()},
        "prega-interureterica": {"": np.round((pts[idx[(n, 0)]] + pts[idx[(0, n)]]) / 2, 4).tolist()},
        "uvula-da-bexiga": {"": np.round(pts[idx[(0, 0)]] * 0.8 + centro * 0.2, 4).tolist()},
    }
    MARCADORES["trigono-da-bexiga"] = {"trigono-vesical": {"": np.round(centro, 4).tolist()}}
    return placa


def main():
    saida = sys.argv[1]
    os.makedirs(saida, exist_ok=True)
    pedidas = set(sys.argv[2:]) or {"coracao", "rins", "visceras", "ossos"}
    if "coracao" in pedidas:
        for nome in ("cardiovascular", "cardiovascular-leve"):
            cena = ler(nome)
            novo, _ = coracao(cena)
            gravar(cena, {"coracao": novo}, {}, f"{saida}/{nome}.glb")
    trocas_uri, novas_uri = {}, {}
    if "rins" in pedidas:
        cena = ler("urinario")
        for n in ("rim__E", "rim__D"):
            corpo, pir, pelve, art = rim(cena, n)
            trocas_uri[n] = corpo
            novas_uri["arterias-intrarrenais__" + n[-1]] = art
            novas_uri["piramides-renais__" + n[-1]] = pir
            novas_uri["pelve-renal__" + n[-1]] = pelve
    if "visceras" in pedidas or "pulmoes" in pedidas:
        novas_dig = {}
        for sistema, lista in OCAS.items():
            if "visceras" not in pedidas and sistema != "respiratorio":
                continue  # "pulmoes": só o sistema respiratório
            cena = ler(sistema)
            trocas = dict(trocas_uri) if sistema == "urinario" else {}
            for n, esp, pregas in lista:
                passo = min(0.0012, esp / 2.2)
                if pregas and pregas[0] == "circulares":
                    passo = 0.0008
                if sistema == "digestorio" and n in CAMADAS:
                    parede, mucosa = oca(no(cena, n), esp, pregas, passo, camadas=True)
                    trocas[n] = parede
                    if mucosa is not None:
                        novas_dig["mucosa-" + n] = mucosa
                else:
                    trocas[n] = oca(no(cena, n), esp, pregas, passo)
                print("oca:", n)
            if sistema == "urinario":
                novas_uri["trigono-da-bexiga"] = trigono(no(cena, "bexiga-urinaria"))
            if sistema == "digestorio":
                novas_dig.update(figado_e_pancreas(cena))
            if sistema == "respiratorio":
                novas_dig = {**novas_dig}
                extras_resp = respiratorio_extras(cena)
            gravar(
                cena,
                trocas,
                novas_uri
                if sistema == "urinario"
                else novas_dig
                if sistema == "digestorio"
                else extras_resp
                if sistema == "respiratorio"
                else {},
                f"{saida}/{sistema}.glb",
            )
    elif trocas_uri:
        gravar(ler("urinario"), trocas_uri, novas_uri, f"{saida}/urinario.glb")
    if "ossos" in pedidas:
        for nome in ("esqueletico", "esqueletico-leve", "esqueletico-alta"):
            cena = ler(nome)
            trocas = {}
            for n in cena.graph.nodes_geometry:
                base = n.split("__")[0]
                if base in LONGOS:
                    trocas[n] = canal_medular(no(cena, n), LONGOS[base])
            gravar(cena, trocas, {}, f"{saida}/{nome}.glb")
    if MARCADORES:
        caminho = os.path.join(os.path.dirname(__file__), "../src/data/marcadores-interior.json")
        antigos = json.load(open(caminho)) if os.path.exists(caminho) else {}
        antigos.update(MARCADORES)
        json.dump(antigos, open(caminho, "w"), ensure_ascii=False, indent=1)



# ------------------------------------------------------------------ fígado e pâncreas
def colonizar(sdf, o, passo, raiz, direcao, atrativos, passo_c=0.0055, influencia=0.028, morte=0.008, max_nos=700, tronco=4):
    """Árvore por colonização do espaço: os ramos crescem em direção a pontos
    espalhados no órgão. Devolve (nós [n,3], pai [n])."""
    from scipy.spatial import cKDTree

    nos = [np.array(raiz, float)]
    pai = [-1]
    d = np.asarray(direcao, float)
    d /= np.linalg.norm(d)
    for _ in range(tronco):
        nos.append(nos[-1] + d * passo_c)
        pai.append(len(nos) - 2)
    vivos = np.ones(len(atrativos), bool)
    for _ in range(400):
        if len(nos) >= max_nos or not vivos.any():
            break
        arv = cKDTree(np.array(nos))
        A = atrativos[vivos]
        dist, k = arv.query(A, distance_upper_bound=influencia)
        ok = np.isfinite(dist)
        if not ok.any():
            break
        soma = {}
        for a, kk in zip(A[ok], k[ok]):
            v = a - nos[kk]
            soma.setdefault(kk, []).append(v / (np.linalg.norm(v) + 1e-9))
        cresceu = False
        for kk, vs in soma.items():
            dirc = np.mean(vs, 0)
            if np.linalg.norm(dirc) < 1e-6:
                continue
            novo = nos[kk] + dirc / np.linalg.norm(dirc) * passo_c
            if vx.amostrar(sdf, o, passo, [novo])[0] > -0.0015:
                continue
            nos.append(novo)
            pai.append(kk)
            cresceu = True
        if not cresceu:
            break
        arv = cKDTree(np.array(nos))
        perto = arv.query(atrativos, distance_upper_bound=morte)[0]
        vivos &= ~np.isfinite(perto)
    return np.array(nos), np.array(pai)


def tubos_da_arvore(nos, pai, r_folha=0.0006, r_max=0.0065, r_min=0.0008, expoente=2.6, seg=7):
    """Raios pelo modelo de tubos (Murray) e malha de tubos por cadeia de nós."""
    from feminino_extras import tubo

    n = len(nos)
    filhos = [[] for _ in range(n)]
    for i, p in enumerate(pai):
        if p >= 0:
            filhos[p].append(i)
    raio = np.zeros(n)
    for i in range(n - 1, -1, -1):  # filhos vêm depois dos pais
        if not filhos[i]:
            raio[i] = r_folha
        else:
            raio[i] = min(r_max, sum(raio[c] ** expoente for c in filhos[i]) ** (1 / expoente))
    malhas = []
    # cadeias: do nó de partida até a próxima bifurcação ou folha
    raizes = [i for i in range(n) if pai[i] < 0]
    inicios = raizes + [c for i in range(n) if len(filhos[i]) > 1 for c in filhos[i]]
    for ini in inicios:
        cadeia = [pai[ini]] if pai[ini] >= 0 else []
        k = ini
        while True:
            cadeia.append(k)
            if len(filhos[k]) != 1:
                break
            k = filhos[k][0]
        if len(cadeia) < 2 or raio[cadeia[-1]] < r_min * 0.75 and raio[cadeia[0]] < r_min:
            continue
        pts = nos[cadeia]
        rs = np.maximum(raio[cadeia], r_min * 0.6)
        malhas.append(tubo(pts, rs, seg=seg, n=max(4, len(pts) * 2)))
    return trimesh.util.concatenate(malhas), raio


def figado_e_pancreas(cena):
    rng = np.random.default_rng(7)
    novas = {}
    fig = no(cena, "figado")
    passo = 0.0015
    sdf, o = vx.campo(fig, passo, margem=5)
    dentro = np.argwhere(sdf < -0.0045)
    pts = o + dentro[rng.choice(len(dentro), 2600, replace=False)] * passo
    pts = pts + rng.normal(0, passo * 0.4, pts.shape)

    def para_dentro(p):
        p = np.array(p, float)
        c = fig.centroid
        for _ in range(60):
            if vx.amostrar(sdf, o, passo, [p])[0] < -0.004:
                return p
            p = p + (c - p) / np.linalg.norm(c - p) * 0.001
        return p

    # veia porta: entra pelo hilo (porta do fígado), ramos direito e esquerdo
    hilo = np.array([-0.032, 1.104, 0.118])
    raiz = para_dentro(hilo)
    nos, pai = colonizar(sdf, o, passo, raiz, [-0.4, 0.1, 0.1], pts[:1500], max_nos=900, influencia=0.05)
    porta, raios = tubos_da_arvore(nos, pai, r_max=0.006)
    porta = trimesh.util.concatenate([porta, __import__("feminino_extras").tubo([hilo + [0.004, -0.008, 0.004], hilo, raiz], [0.0062, 0.006, 0.0058], seg=12)])
    novas["ramos-da-veia-porta"] = porta
    # ductos biliares: acompanham os ramos maiores da porta, um pouco à frente
    grossos = raios > 0.00115
    nb = nos.copy()
    nb[:, 2] += 0.0028
    pai_b = np.where(grossos[np.maximum(pai, 0)] & grossos, pai, -2)
    mant = np.nonzero(grossos)[0]
    mapa = -np.ones(len(nos), int)
    mapa[mant] = np.arange(len(mant))
    pai_m = np.array([mapa[p] if p >= 0 and mapa[p] >= 0 else -1 for p in pai[mant]])
    if len(mant) > 3:
        bili, _ = tubos_da_arvore(nb[mant], pai_m, r_folha=0.0011, r_max=0.0032, r_min=0.0009, seg=7)
        novas["ductos-biliares-intra-hepaticos"] = bili
    # veias hepáticas: direita, média e esquerda, drenando na cava inferior
    cava = np.array([-0.015, 1.186, 0.118])
    hep = []
    for filtro, dirc in (
        (pts[1500:][:, 0] < -0.045, [-1, -0.1, 0.1]),
        ((pts[1500:][:, 0] >= -0.045) & (pts[1500:][:, 0] < 0.0), [-0.15, -0.2, 1]),
        (pts[1500:][:, 0] >= 0.0, [1, -0.05, 0.4]),
    ):
        r0 = para_dentro(cava + np.array(dirc) / np.linalg.norm(dirc) * 0.006)
        nh, ph = colonizar(sdf, o, passo, r0, dirc, pts[1500:][filtro], max_nos=330, tronco=2, influencia=0.05)
        m, _ = tubos_da_arvore(nh, ph, r_max=0.0055)
        hep.append(m)
        hep.append(__import__("feminino_extras").tubo([cava, r0], [0.0055, 0.0052], seg=10, n=4))
    novas["veias-hepaticas"] = trimesh.util.concatenate(hep)
    MARCADORES["figado"] = {
        "ramos-portais": {"": np.round(nos[min(40, len(nos) - 1)], 4).tolist()},
        "porta-do-figado": {"": np.round(hilo, 4).tolist()},
        "veias-hepaticas-ponto": {"": np.round(cava + [-0.01, -0.004, 0.006], 4).tolist()},
    }

    # pâncreas: ducto principal (Wirsung) da cauda à papila maior, e acessório
    from feminino_extras import tubo

    pan = no(cena, "pancreas")
    ps = 0.001
    sdfp, op = vx.campo(pan, ps, margem=5)
    eixo = vx.eixo_central(sdfp < -0.002, op, ps)
    esq = eixo[0] if eixo else pan.vertices
    xs = np.arange(esq[:, 0].max(), esq[:, 0].min(), -0.006)
    linha = []
    for x in xs:
        sel = np.abs(esq[:, 0] - x) < 0.004
        if sel.sum():
            linha.append(esq[sel].mean(0))
    linha = np.array(linha)
    duo = no(cena, "duodeno").vertices
    desc = duo[(duo[:, 0] < -0.04) & (duo[:, 1] > 1.035) & (duo[:, 1] < 1.07)]
    centro_d = desc.mean(0) if len(desc) else linha[-1] + [-0.012, 0, 0]
    papila = linha[-1] + (centro_d - linha[-1]) * 0.75
    caminho = np.vstack([linha, papila])
    raios_p = np.linspace(0.0009, 0.0017, len(caminho))
    partes = [tubo(caminho, raios_p, seg=10, n=len(caminho) * 3)]
    for k in range(1, len(linha) - 1, 2):  # ductos interlobulares
        t = linha[k + 1] - linha[k - 1]
        lado = np.cross(t, [0, 1, 0])
        lado /= np.linalg.norm(lado) + 1e-9
        for sgn in (1, -1):
            partes.append(tubo([linha[k], linha[k] + lado * sgn * 0.005 + [0, 0.001 * sgn, 0]], [0.0005, 0.0003], seg=6, n=4))
    papila_menor = papila + [0.004, 0.018, 0.004]
    partes.append(tubo([linha[-2], (linha[-2] + papila_menor) / 2 + [0, 0.004, 0], papila_menor], [0.0009, 0.0008, 0.0007], seg=8, n=10))
    novas["ducto-pancreatico"] = trimesh.util.concatenate(partes)
    MARCADORES["ducto-pancreatico"] = {
        "ducto-principal": {"": np.round(linha[len(linha) // 2], 4).tolist()},
        "papila-maior": {"": np.round(papila, 4).tolist()},
        "papila-menor": {"": np.round(papila_menor, 4).tolist()},
        "ducto-acessorio": {"": np.round((linha[-2] + papila_menor) / 2, 4).tolist()},
    }
    for k, m in novas.items():
        print("  ", k, len(m.faces), "faces")
    return novas



# ------------------------------------------------------------------ respiratório
# segmentos broncopulmonares: (id, lobo, direção a partir do centro do lobo)
# direita do corpo = −X; medial no pulmão direito = +X, no esquerdo = −X
SEGMENTOS = [
    ("segmento-apical-direito", "lobo-superior-direito", (0, 1, 0)),
    ("segmento-posterior-direito", "lobo-superior-direito", (0, 0.3, -1)),
    ("segmento-anterior-direito", "lobo-superior-direito", (0, 0, 1)),
    ("segmento-lateral-medio", "lobo-medio-direito", (-1, 0, 0.3)),
    ("segmento-medial-medio", "lobo-medio-direito", (1, 0, 0.5)),
    ("segmento-superior-direito", "lobo-inferior-direito", (0, 1, -0.8)),
    ("segmento-basal-medial-direito", "lobo-inferior-direito", (1, -1, 0)),
    ("segmento-basal-anterior-direito", "lobo-inferior-direito", (0, -1, 1)),
    ("segmento-basal-lateral-direito", "lobo-inferior-direito", (-1, -1, 0)),
    ("segmento-basal-posterior-direito", "lobo-inferior-direito", (0, -1, -1)),
    ("segmento-apicoposterior-esquerdo", "lobo-superior-esquerdo", (0, 1, -0.4)),
    ("segmento-anterior-esquerdo", "lobo-superior-esquerdo", (0, 0.2, 1)),
    ("segmento-lingular-superior", "lobo-superior-esquerdo", (0.5, -0.2, 1)),
    ("segmento-lingular-inferior", "lobo-superior-esquerdo", (0, -1, 1)),
    ("segmento-superior-esquerdo", "lobo-inferior-esquerdo", (0, 1, -0.8)),
    ("segmento-basal-anteromedial-esquerdo", "lobo-inferior-esquerdo", (-0.5, -1, 1)),
    ("segmento-basal-lateral-esquerdo", "lobo-inferior-esquerdo", (1, -1, 0)),
    ("segmento-basal-posterior-esquerdo", "lobo-inferior-esquerdo", (0, -1, -1)),
]


def segmentos_do_lobo(lobo, lista, passo=0.002):
    """Divide o lobo em segmentos (k-médias com sementes nas direções
    anatômicas de cada segmento) e devolve {id: malha}."""
    from scipy import ndimage

    sdf, o = vx.campo(lobo, passo, margem=4)
    # tira lâminas e espinhos finos do modelo original (abertura morfológica)
    dentro = ndimage.binary_opening(sdf < 0, iterations=3)
    rot_, n_ = ndimage.label(dentro)
    if n_ > 1:
        maior = np.argmax(ndimage.sum(dentro, rot_, range(1, n_ + 1))) + 1
        dentro = rot_ == maior
    idx = np.argwhere(dentro)
    P = o + idx * passo
    c = P.mean(0)
    sementes = []
    for _, _, d in lista:
        d = np.asarray(d, float)
        d /= np.linalg.norm(d)
        ext = P[np.argmax((P - c) @ d)]
        sementes.append(c + 0.55 * (ext - c))
    S = np.array(sementes)
    for _ in range(8):
        rot = np.argmin(((P[:, None, :] - S[None]) ** 2).sum(-1), axis=1)
        for k in range(len(S)):
            if (rot == k).any():
                S[k] = P[rot == k].mean(0)
    saida = {}
    for k, (sid, _, _) in enumerate(lista):
        m = np.zeros(sdf.shape, np.float32)
        sel = idx[rot == k]
        m[sel[:, 0], sel[:, 1], sel[:, 2]] = 1
        m = ndimage.gaussian_filter(m, 0.9)
        malha = vx.superficie(-(m - 0.5), o, passo, nivel=0.0, faces=2600, taubin=5, minimo=80)
        if malha is not None:
            saida[sid] = malha
            MARCADORES.setdefault(lista[k][1], {})["seg-" + sid] = {"": np.round(S[k], 4).tolist()}
    return saida


def aneis_traqueais(traq):
    """Cartilagens traqueais: anéis em C abertos atrás (parede membranácea)."""
    from feminino_extras import tubo

    pecas = []
    y0, y1 = traq.bounds[0][1] + 0.006, traq.bounds[1][1] - 0.006
    for y in np.arange(y0, y1, 0.0058):
        sec = traq.section([0, 1, 0], [0, y, 0])
        if sec is None:
            continue
        laco = max(sec.discrete, key=len)
        c = laco.mean(0)
        ang = np.arctan2(laco[:, 2] - c[2], laco[:, 0] - c[0])  # posterior = −Z
        ordem = np.argsort(ang)
        laco, ang = laco[ordem], ang[ordem]
        # abre atrás: tira os pontos com ângulo perto de −90° (−Z)
        manter = np.abs(((ang + np.pi / 2 + np.pi) % (2 * np.pi)) - np.pi) > 0.75
        pts = laco[manter]
        a = ang[manter]
        # reordena começando logo depois da abertura
        inicio = np.argmax(np.diff(np.r_[a, a[0] + 2 * np.pi]))
        pts = np.roll(pts, -(inicio + 1), axis=0)
        if len(pts) < 6:
            continue
        pts = c + (pts - c) * 1.06  # na parede, um pouco para fora
        pts = pts[:: max(1, len(pts) // 24)]
        pecas.append(tubo(pts, [0.0011] * len(pts), seg=8, n=len(pts) * 2, achatar=0.55))
    MARCADORES["traqueia"] = {
        "carina": {"": np.round([traq.centroid[0], traq.bounds[0][1] + 0.002, traq.centroid[2]], 4).tolist()},
        "cartilagens-traqueais": {"": np.round([traq.centroid[0], traq.centroid[1], traq.bounds[1][2]], 4).tolist()},
        "parede-membranacea": {"": np.round([traq.centroid[0], traq.centroid[1], traq.bounds[0][2]], 4).tolist()},
    }
    return trimesh.util.concatenate(pecas)


# ---------------------------------------------------------------- pulmões por dentro
def _esqueleto(malha, passo=0.001):
    """Esqueleto de uma árvore tubular: pontos, grafo (csr), raio local e pontas."""
    from scipy.sparse import coo_matrix
    from scipy.spatial import cKDTree
    from skimage.morphology import skeletonize

    sdf, o = vx.campo(malha, passo, margem=4)
    esq = skeletonize(sdf < 0)
    idx = np.argwhere(esq)
    pts = o + idx * passo
    raio = -vx.amostrar(sdf, o, passo, pts)
    arv = cKDTree(idx)
    pares = arv.query_pairs(1.75, output_type="ndarray")
    pesos = np.linalg.norm(idx[pares[:, 0]] - idx[pares[:, 1]], axis=1) * passo
    n = len(idx)
    G = coo_matrix((np.r_[pesos, pesos], (np.r_[pares[:, 0], pares[:, 1]], np.r_[pares[:, 1], pares[:, 0]])), shape=(n, n)).tocsr()
    grau = np.diff(G.indptr)
    return pts, G, raio, np.nonzero(grau == 1)[0]


def _pontas_da_arvore(malha, sdf_p, o_p, passo_p, lado):
    """Pontas da árvore dentro do pulmão do lado pedido: (posições, direções, raios)."""
    from scipy.spatial import cKDTree

    pts, G, raio, pontas = _esqueleto(malha)
    kd = cKDTree(pts)
    P, D, R = [], [], []
    for t in pontas:
        p = pts[t]
        if (p[0] < 0) != (lado == "D"):
            continue
        if vx.amostrar(sdf_p, o_p, passo_p, [p])[0] > -0.002:
            continue
        viz = kd.query_ball_point(p, 0.006)
        if len(viz) < 4:
            continue
        r_med = np.median(raio[viz])
        if r_med > 0.0026:  # espinho do esqueleto no meio de um tronco grosso
            continue
        d = p - pts[viz].mean(0)
        if np.linalg.norm(d) < 1e-4:
            continue
        P.append(p)
        D.append(d / np.linalg.norm(d))
        R.append(max(0.0007, min(0.0022, r_med)))
    return np.array(P), np.array(D), np.array(R)


def colonizar_varias(sdf, o, passo, raizes, direcoes, atrativos, passo_c=0.0042, influencia=0.03, morte=0.0065, max_nos=1400):
    """Colonização do espaço partindo de várias pontas ao mesmo tempo."""
    from scipy.spatial import cKDTree

    nos, pai = [], []
    for r, d in zip(raizes, direcoes):
        nos.append(np.array(r, float))
        pai.append(-1)
        nos.append(r + d * passo_c * 0.8)
        pai.append(len(nos) - 2)
    vivos = np.ones(len(atrativos), bool)
    for _ in range(300):
        if len(nos) >= max_nos or not vivos.any():
            break
        arv = cKDTree(np.array(nos))
        A = atrativos[vivos]
        dist, k = arv.query(A, distance_upper_bound=influencia)
        ok = np.isfinite(dist)
        if not ok.any():
            break
        soma = {}
        for a, kk in zip(A[ok], k[ok]):
            if pai[kk] < 0:  # a raiz não brota: os ramos saem da ponta
                continue
            v = a - nos[kk]
            soma.setdefault(kk, []).append(v / (np.linalg.norm(v) + 1e-9))
        cresceu = False
        novos = []
        for kk, vs in soma.items():
            dirc = np.mean(vs, 0)
            if np.linalg.norm(dirc) < 1e-6:
                continue
            novo = nos[kk] + dirc / np.linalg.norm(dirc) * passo_c
            novos.append((novo, kk))
        if novos:
            dentro = vx.amostrar(sdf, o, passo, [n for n, _ in novos]) < -0.0015
            for (novo, kk), ok_ in zip(novos, dentro):
                if ok_:
                    nos.append(novo)
                    pai.append(kk)
                    cresceu = True
        if not cresceu:
            break
        arv = cKDTree(np.array(nos))
        perto = arv.query(atrativos, distance_upper_bound=morte)[0]
        vivos &= ~np.isfinite(perto)
    return np.array(nos), np.array(pai)


def _reduzir(m, faces):
    import fast_simplification

    if len(m.faces) <= faces:
        return m
    v, f = fast_simplification.simplify(np.asarray(m.vertices, np.float32), np.asarray(m.faces), 1 - faces / len(m.faces))
    return trimesh.Trimesh(v, f, process=True)


def _recorte_no_pulmao(malha, sdf, o, passo, lado, folga=0.0015, encolher=0.0003):
    """Parte de uma árvore que fica dentro do pulmão (para o hilo), um pouco
    mais fina que a original para não brigar com ela quando as duas aparecem."""
    c = malha.triangles_center
    lado_ok = (c[:, 0] < 0) if lado == "D" else (c[:, 0] >= 0)
    dentro = (vx.amostrar(sdf, o, passo, c) < folga) & lado_ok
    if dentro.sum() < 20:
        return None, None
    m = malha.submesh([np.nonzero(dentro)[0]], append=True)
    m.vertices = m.vertices - m.vertex_normals * encolher
    borda = m.vertices[np.unique(m.edges[trimesh.grouping.group_rows(m.edges_sorted, require_count=1)])]
    hilo = borda.mean(0) if len(borda) else m.centroid
    m = vx.fechar_bordas(m)
    return m, hilo


def pulmoes_por_dentro(original, segmentos):
    """Bronquíolos e ramos intrapulmonares das artérias e veias pulmonares,
    crescidos das pontas das árvores do modelo até encher cada pulmão, e as
    artérias brônquicas."""
    from scipy.spatial import cKDTree
    from feminino_extras import tubo

    rng = np.random.default_rng(11)
    cv = trimesh.load(ENTRADAS["cardiovascular"])
    br = no(original, "bronquios")
    art = no(cv, "tronco-pulmonar")
    vei = no(cv, "veias-pulmonares")
    # rótulo de segmento para cada vértice (veias correm entre os segmentos)
    vs, rot = [], []
    for k, (sid, m) in enumerate(sorted(segmentos.items())):
        vs.append(m.vertices)
        rot.append(np.full(len(m.vertices), k))
    kd_seg = cKDTree(np.vstack(vs))
    rot = np.concatenate(rot)
    novas = {}
    marc_b, marc_a, marc_v = {}, {}, {}
    lobos = {"D": ["lobo-superior-direito", "lobo-medio-direito", "lobo-inferior-direito"], "E": ["lobo-superior-esquerdo", "lobo-inferior-esquerdo"]}
    passo = 0.002
    for lado, nomes in lobos.items():
        pulmao = trimesh.util.concatenate([no(original, n) for n in nomes])
        sdf, o = vx.campo(pulmao, passo, margem=4)
        dentro = np.argwhere(sdf < -0.004)
        A = o + dentro[rng.choice(len(dentro), min(len(dentro), 5200), replace=False)] * passo
        A = A + rng.normal(0, passo * 0.4, A.shape)
        # atrativos das veias: perto das faces entre dois segmentos (ou da pleura)
        d_, k_ = kd_seg.query(A, k=24)
        r_ = rot[k_]
        misto = (r_ != r_[:, :1]).any(1)
        Av = np.vstack([A[misto], A[~misto][: len(A[misto]) // 3]])

        def arvore(malha, atr, r_folha, max_nos, faces):
            P, D, R = _pontas_da_arvore(malha, sdf, o, passo, lado)
            if not len(P):
                return None
            nos, pai = colonizar_varias(sdf, o, passo, P, D, atr, max_nos=max_nos)
            m, raios = tubos_da_arvore(nos, pai, r_folha=r_folha, r_max=float(R.max()), r_min=0.00045, expoente=2.7, seg=6)
            print("    ", lado, "pontas", len(P), "nós", len(nos), "faces", len(m.faces))
            return _reduzir(m, faces), nos

        rb = arvore(br, A, 0.00042, 1700, 18000)
        if rb:
            novas["bronquiolos__" + lado] = rb[0]
            marc_b[lado] = np.round(rb[1][len(rb[1]) * 2 // 3], 4).tolist()
        ra = arvore(art, A, 0.0004, 1500, 17000)
        rec_a, hilo_a = _recorte_no_pulmao(art, sdf, o, passo, lado)
        pecas = [x for x in (ra[0] if ra else None, rec_a) if x is not None]
        if pecas:
            novas["ramos-das-arterias-pulmonares__" + lado] = trimesh.util.concatenate(pecas)
            marc_a.setdefault("hilo-arterial", {})[lado] = np.round(hilo_a, 4).tolist() if hilo_a is not None else None
            if ra:
                marc_a.setdefault("ramos-perifericos", {})[lado] = np.round(ra[1][len(ra[1]) // 2], 4).tolist()
        rv = arvore(vei, Av, 0.0004, 1300, 16000)
        rec_v, hilo_v = _recorte_no_pulmao(vei, sdf, o, passo, lado)
        pecas = [x for x in (rv[0] if rv else None, rec_v) if x is not None]
        if pecas:
            novas["ramos-das-veias-pulmonares__" + lado] = trimesh.util.concatenate(pecas)
            if hilo_v is not None:
                marc_v.setdefault("hilo-venoso", {})[lado] = np.round(hilo_v, 4).tolist()
            if rv:
                marc_v.setdefault("veias-intersegmentares", {})[lado] = np.round(rv[1][len(rv[1]) // 2], 4).tolist()

    # artérias brônquicas: da aorta descendente, correndo atrás dos brônquios
    pts, G, raio, pontas = _esqueleto(br)
    from scipy.sparse.csgraph import dijkstra

    carina = np.array(MARCADORES.get("traqueia", {}).get("carina", {}).get("", [0, 1.30, 0.1]))
    ao = no(cv, "aorta").vertices
    faixa = ao[(ao[:, 1] > carina[1] - 0.05) & (ao[:, 1] < carina[1] - 0.025) & (ao[:, 0] > -0.005)]
    origem = faixa[faixa[:, 2] < np.percentile(faixa[:, 2], 30)].mean(0) if len(faixa) > 10 else carina + [0.02, -0.04, -0.03]
    bronq = []
    marc_br = {}
    for lado in ("D", "E"):
        do_lado = (pts[:, 0] < carina[0]) if lado == "D" else (pts[:, 0] >= carina[0])
        cand = np.nonzero(do_lado)[0]
        ini = cand[np.argmin(np.linalg.norm(pts[cand] - carina, axis=1))]
        # grafo só do lado: o brônquio principal do outro lado não entra
        Gl = G[do_lado][:, do_lado]
        ini_l = np.searchsorted(cand, ini)
        dist_l, pred_l = dijkstra(Gl, indices=ini_l, return_predecessors=True)
        dist = np.full(len(pts), np.inf)
        dist[cand] = dist_l
        pred = -np.ones(len(pts), int)
        pred[cand] = np.where(pred_l >= 0, cand[np.maximum(pred_l, 0)], -1)
        manter = np.nonzero(np.isfinite(dist) & (dist < 0.07))[0]
        mapa = -np.ones(len(pts), int)
        sub = manter[np.argsort(dist[manter])]
        mapa[sub] = np.arange(len(sub))
        pai = np.array([mapa[pred[i]] if pred[i] >= 0 else -1 for i in sub])
        # nós deslocados para trás do brônquio
        nos = pts[sub] + np.array([0, 0, -1.0])[None] * (raio[sub][:, None] + 0.0011)
        # poda: mantém um nó a cada 3 ao longo das cadeias
        m, _ = tubos_da_arvore(nos, pai, r_folha=0.0005, r_max=0.0013, r_min=0.00045, expoente=2.2, seg=6)
        bronq.append(_reduzir(m, 5000))
        bronq.append(tubo([origem, (origem + nos[0]) / 2 + [0, 0.004, -0.004], nos[0]], [0.0011, 0.001, 0.001], seg=8, n=14))
        marc_br["principal-" + ("direito" if lado == "D" else "esquerdo")] = {"": np.round(pts[sub[np.argmin(np.abs(dist[sub] - 0.015))]], 4).tolist()}
        marc_br["lobares-" + lado] = {"": np.round(pts[sub[np.argmin(np.abs(dist[sub] - 0.04))]], 4).tolist()}
    novas["arterias-bronquicas"] = trimesh.util.concatenate(bronq)
    MARCADORES["bronquios"] = marc_br
    MARCADORES["bronquiolos"] = {"bronquiolos-terminais": marc_b}
    MARCADORES["ramos-das-arterias-pulmonares"] = {k: {l: p for l, p in v.items() if p} for k, v in marc_a.items()}
    MARCADORES["ramos-das-veias-pulmonares"] = marc_v
    MARCADORES["arterias-bronquicas"] = {"origem-na-aorta": {"": np.round(origem, 4).tolist()}}
    return novas


def respiratorio_extras(cena):
    original = trimesh.load(ENTRADAS["respiratorio"])
    novas = {"cartilagens-traqueais": aneis_traqueais(no(original, "traqueia"))}
    for lobo in sorted({x[1] for x in SEGMENTOS}):
        lista = [x for x in SEGMENTOS if x[1] == lobo]
        novas.update(segmentos_do_lobo(no(original, lobo), lista))
    novas.update(pulmoes_por_dentro(original, {k: v for k, v in novas.items() if k.startswith("segmento-")}))
    for k, m in novas.items():
        print("  ", k, len(m.faces))
    return novas


if __name__ == "__main__":
    main()
