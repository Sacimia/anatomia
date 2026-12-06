"""Peças 3D esquemáticas da vulva, das mamas e dos ligamentos do útero e do ovário.

Usado por genital_feminino.py. As posições casam com a pele feminina gerada por
corpo_feminino.py (vestíbulo, lábios maiores, ápice da mama), que é lida para
colar a aréola e os ligamentos suspensores na superfície.

Todas as peças pares são construídas do lado esquerdo (+X) e espelhadas.
"""

import numpy as np
import trimesh

from malhas import anel, elipsoide, espelhar_malha, normalizar
from malhas import tubo as tubo_m

FREQS = np.array(
    [[31.0, 17.0, 23.0], [-19.0, 29.0, 13.0], [11.0, -23.0, 37.0], [41.0, 7.0, -17.0], [-13.0, -31.0, 19.0], [23.0, 37.0, 29.0]]
)
FASES = np.array([0.3, 1.1, 2.0, 2.7, 4.1, 5.3])


def organico(m, amp, freq):
    m = m.copy()
    v = m.vertices
    d = np.zeros(len(v))
    for k in range(6):
        d += np.sin((v * freq) @ FREQS[k] + FASES[k]) / (k + 1)
    m.vertices = v + m.vertex_normals * (d / 2.45 * amp)[:, None]
    trimesh.smoothing.filter_taubin(m, iterations=3)
    m.fix_normals()
    return m


def curva(pontos, n=40):
    p = np.array(pontos, float)
    p = np.vstack([p[0] * 2 - p[1], p, p[-1] * 2 - p[-2]])
    saida = []
    for i in range(1, len(p) - 2):
        for t in np.linspace(0, 1, max(2, n // (len(p) - 3)), endpoint=False):
            t2, t3 = t * t, t * t * t
            saida.append(
                0.5
                * (
                    2 * p[i]
                    + (-p[i - 1] + p[i + 1]) * t
                    + (2 * p[i - 1] - 5 * p[i] + 4 * p[i + 1] - p[i + 2]) * t2
                    + (-p[i - 1] + 3 * p[i] - 3 * p[i + 1] + p[i + 2]) * t3
                )
            )
    saida.append(p[-2])
    return np.array(saida)


def tubo(pontos, raios, seg=14, n=40, achatar=1.0, ref=None):
    """Tubo de raio variável (lista de raios ao longo da curva)."""
    c = curva(pontos, n)
    r = np.interp(np.linspace(0, 1, len(c)), np.linspace(0, 1, len(raios)), raios)
    tang = np.gradient(c, axis=0)
    tang /= np.linalg.norm(tang, axis=1)[:, None]
    base = np.array(ref, float) if ref is not None else (np.array([0, 1, 0.0]) if abs(tang[0][1]) < 0.9 else np.array([1, 0, 0.0]))
    x = normalizar(np.cross(tang[0], base))
    ang = np.linspace(0, 2 * np.pi, seg, endpoint=False)
    V, F = [], []
    for i, t in enumerate(tang):
        x = normalizar(x - t * (x @ t))
        y = np.cross(t, x)
        for a in ang:
            V.append(c[i] + x * np.cos(a) * r[i] + y * np.sin(a) * r[i] * achatar)
    for i in range(len(c) - 1):
        for j in range(seg):
            a_, b_ = i * seg + j, i * seg + (j + 1) % seg
            c_, d_ = a_ + seg, b_ + seg
            F += [[a_, c_, b_], [b_, c_, d_]]
    V += [c[0], c[-1]]
    p0, p1 = len(V) - 2, len(V) - 1
    u = (len(c) - 1) * seg
    for j in range(seg):
        F.append([p0, j, (j + 1) % seg])
        F.append([p1, u + (j + 1) % seg, u + j])
    m = trimesh.Trimesh(np.array(V), np.array(F), process=True)
    m.fix_normals()
    return m


def placa(pontos, normais, largura, profundidade, perfil=None, n=40, seg=12):
    """Prega fina: seção elíptica estreita (largura em X) e funda (na direção da normal)."""
    c = curva(pontos, n)
    nn = curva(normais, n)
    nn /= np.linalg.norm(nn, axis=1)[:, None]
    t = np.linspace(0, 1, len(c))
    k = np.sin(np.pi * np.clip(t, 0, 1)) ** 0.5 if perfil is None else np.interp(t, np.linspace(0, 1, len(perfil)), perfil)
    ang = np.linspace(0, 2 * np.pi, seg, endpoint=False)
    V, F = [], []
    ex = np.array([1.0, 0, 0])
    for i in range(len(c)):
        for a in ang:
            V.append(c[i] + ex * np.cos(a) * largura / 2 * max(k[i], 0.15) + nn[i] * np.sin(a) * profundidade / 2 * max(k[i], 0.05))
    for i in range(len(c) - 1):
        for j in range(seg):
            a_, b_ = i * seg + j, i * seg + (j + 1) % seg
            F += [[a_, a_ + seg, b_], [b_, a_ + seg, b_ + seg]]
    V += [c[0], c[-1]]
    p0, p1 = len(V) - 2, len(V) - 1
    u = (len(c) - 1) * seg
    for j in range(seg):
        F.append([p0, j, (j + 1) % seg])
        F.append([p1, u + (j + 1) % seg, u + j])
    m = trimesh.Trimesh(np.array(V), np.array(F), process=True)
    m.fix_normals()
    return m


def lamina(topo, base, espessura=0.0007, nu=40, nv=12):
    """Lâmina dupla (peritônio) entre duas curvas: topo(u) e base(u)."""
    T = curva(topo, nu)
    B = curva(base, nu)
    m = min(len(T), len(B))
    T, B = T[:m], B[:m]
    vs = np.linspace(0, 1, nv)
    P = np.array([[T[i] * (1 - v) + B[i] * v for v in vs] for i in range(m)])  # (m, nv, 3)
    # pequena curvatura: a lâmina "pende" para trás no meio
    for i in range(m):
        for j, v in enumerate(vs):
            P[i, j, 2] -= 0.006 * np.sin(np.pi * v)
    du = np.gradient(P, axis=0)
    dv = np.gradient(P, axis=1)
    N = np.cross(du, dv)
    N /= np.linalg.norm(N, axis=2)[:, :, None] + 1e-12
    frente = (P + N * espessura / 2).reshape(-1, 3)
    tras = (P - N * espessura / 2).reshape(-1, 3)
    V = np.vstack([frente, tras])
    F = []
    off = m * nv
    idx = lambda i, j: i * nv + j  # noqa: E731
    for i in range(m - 1):
        for j in range(nv - 1):
            a, b, c, d = idx(i, j), idx(i + 1, j), idx(i, j + 1), idx(i + 1, j + 1)
            F += [[a, b, d], [a, d, c]]
            F += [[off + a, off + d, off + b], [off + a, off + c, off + d]]
    # bordas
    for i in range(m - 1):
        for j in (0, nv - 1):
            a, b = idx(i, j), idx(i + 1, j)
            F += [[a, off + a, b], [b, off + a, off + b]]
    for j in range(nv - 1):
        for i in (0, m - 1):
            a, b = idx(i, j), idx(i, j + 1)
            F += [[a, b, off + a], [b, off + b, off + a]]
    malha = trimesh.Trimesh(V, np.array(F), process=True)
    malha.fix_normals()
    return malha


# ------------------------------------------------------------------ vulva
VESTIBULO = [  # assoalho da rima do pudendo na linha média (y, z), da frente para trás
    (0.790, 0.150),
    (0.780, 0.141),
    (0.768, 0.135),
    (0.757, 0.127),
    (0.748, 0.117),
]


def _normal_sagital(pts):
    """Normal 'para fora' de uma curva no plano sagital (y, z)."""
    p = np.array(pts, float)
    t = np.gradient(p, axis=0)
    n = np.stack([np.zeros(len(p)), -t[:, 2], t[:, 1]], 1)  # gira a tangente 90°
    n = -n  # para fora (+z, −y)
    n /= np.linalg.norm(n, axis=1)[:, None]
    return n


def vulva():
    pecas = {}
    marc = {}
    # assoalho do vestíbulo e normais
    pts = np.array([[0, y, z] for y, z in VESTIBULO])
    nrm = _normal_sagital(pts)
    if nrm[0, 2] < 0:
        nrm = -nrm

    # monte do púbis: coxim de gordura sob a pele, à frente da sínfise
    monte = elipsoide([0, 0.818, 0.166], [0.042, 0.024, 0.011])
    pecas["monte-do-pubis"] = organico(monte, 0.0012, 60)
    marc["monte-do-pubis"] = {"coxim-adiposo-do-monte": {"": [0, 0.818, 0.177]}}

    # lábios maiores: coxins de gordura sob a pele das cristas
    lm = [(0.0105, 0.797, 0.155), (0.012, 0.780, 0.143), (0.0125, 0.760, 0.125), (0.0105, 0.742, 0.103)]
    lab = tubo(lm, [0.0055, 0.0078, 0.0082, 0.0055], achatar=0.85)
    pecas["labios-maiores__E"] = organico(lab, 0.0006, 120)
    marc["labios-maiores"] = {
        "comissura-anterior-dos-labios": {"": [0, 0.797, 0.165]},
        "comissura-posterior-dos-labios": {"": [0, 0.741, 0.108]},
    }

    # lábios menores: pregas finas que margeiam o vestíbulo
    lp = pts + np.array([0.0029, 0, 0]) + nrm * 0.0012
    menor = placa(lp, nrm, 0.0016, 0.0095, perfil=[0.3, 0.9, 1.0, 0.85, 0.35])
    pecas["labios-menores__E"] = menor
    marc["labios-menores"] = {
        "prepucio-do-clitoris": {"": [0, 0.792, 0.150]},
        "frenulo-dos-labios-menores": {"": [0, 0.747, 0.118]},
    }

    # vestíbulo: membrana no assoalho da rima, entre os lábios menores
    vest = placa(pts - nrm * 0.0008, nrm, 0.0052, 0.0014, perfil=[0.5, 1, 1, 1, 0.6])
    pecas["vestibulo-da-vagina"] = vest
    marc["vestibulo-da-vagina"] = {
        "ostio-externo-uretra-vestibulo": {"": [0, 0.767, 0.133]},
        "ostio-da-vagina-vestibulo": {"": [0, 0.750, 0.117]},
        "fossa-do-vestibulo": {"": [0, 0.745, 0.113]},
    }

    # hímen (resto): anel fino no óstio da vagina
    eixo_vag = normalizar(np.array([0, 0.762 - 0.749, 0.101 - 0.113]))
    hymen = anel(np.array([0, 0.7505, 0.1118]), eixo_vag, 0.0078, 0.0011, escala=(0.75, 1.0), n=40, segmentos=8)
    pecas["himen"] = hymen
    marc["himen"] = {"carunculas-himenais": {"": [0, 0.7505, 0.1118]}}

    # clitóris: glande, corpo (com o joelho) e ramos ao longo dos ramos isquiopúbicos
    glande = elipsoide([0, 0.787, 0.143], [0.0034, 0.0038, 0.0034])
    corpo = tubo([(0, 0.788, 0.141), (0, 0.797, 0.137), (0, 0.801, 0.130), (0, 0.798, 0.123)], [0.0028, 0.0034, 0.0036, 0.0034])
    ramo = tubo([(0.002, 0.798, 0.123), (0.010, 0.792, 0.113), (0.022, 0.781, 0.097), (0.032, 0.771, 0.080)], [0.0034, 0.0036, 0.003, 0.0016])
    pecas["clitoris"] = trimesh.util.concatenate([glande, corpo, ramo, espelhar_malha(ramo)])
    marc["clitoris"] = {
        "glande-do-clitoris": {"": [0, 0.787, 0.146]},
        "corpo-do-clitoris": {"": [0, 0.799, 0.134]},
        "ramo-do-clitoris": {"D": [-0.022, 0.781, 0.097], "E": [0.022, 0.781, 0.097]},
    }

    # bulbos do vestíbulo: tecido erétil dos lados do vestíbulo, mais grosso atrás
    bulbo = tubo([(0.0075, 0.785, 0.130), (0.009, 0.772, 0.121), (0.0105, 0.760, 0.111), (0.011, 0.751, 0.103)], [0.0025, 0.0045, 0.0062, 0.005], achatar=0.65)
    pecas["bulbos-do-vestibulo__E"] = organico(bulbo, 0.0004, 160)
    marc["bulbos-do-vestibulo"] = {"extremidade-posterior-do-bulbo": {"D": [-0.011, 0.751, 0.103], "E": [0.011, 0.751, 0.103]}}

    # glândulas vestibulares maiores: atrás dos bulbos, ducto ao lado do óstio da vagina
    gl = elipsoide([0.0105, 0.7455, 0.096], [0.0042, 0.0052, 0.0038])
    ducto = tubo([(0.0095, 0.747, 0.099), (0.0068, 0.749, 0.108), (0.0045, 0.750, 0.114)], [0.0008, 0.0007, 0.0006], seg=8)
    pecas["glandulas-vestibulares-maiores__E"] = trimesh.util.concatenate([organico(gl, 0.0005, 200), ducto])
    marc["glandulas-vestibulares-maiores"] = {"abertura-do-ducto-vestibular": {"D": [-0.0045, 0.750, 0.114], "E": [0.0045, 0.750, 0.114]}}
    return pecas, marc


# ------------------------------------------------------------------ ligamentos
def ligamentos(cornos, tuba_pts):
    pecas, marc = {}, {}
    c = np.array(cornos["E"])
    # largo: lâmina do útero e da tuba até a parede lateral da pelve
    topo = [c + [0.002, 0.004, -0.002]] + [np.array(p) + [0, 0.003, 0] for p in tuba_pts[1:-1]] + [[0.079, 0.893, 0.066]]
    base = [[0.024, 0.836, 0.068], [0.04, 0.834, 0.076], [0.055, 0.836, 0.074], [0.068, 0.838, 0.066], [0.079, 0.842, 0.058]]
    pecas["ligamento-largo-do-utero__E"] = lamina(topo, base)
    marc["ligamento-largo-do-utero"] = {
        "mesossalpinge": {"D": [-0.05, 0.884, 0.086], "E": [0.05, 0.884, 0.086]},
        "mesovario": {"D": [-0.052, 0.872, 0.072], "E": [0.052, 0.872, 0.072]},
        "mesometrio": {"D": [-0.032, 0.852, 0.078], "E": [0.032, 0.852, 0.078]},
    }
    # redondo: do corno ao lábio maior pelo canal inguinal
    red = [c + [0.003, -0.008, 0.007], [0.042, 0.874, 0.106], [0.063, 0.873, 0.143], [0.047, 0.846, 0.158], [0.028, 0.818, 0.163], [0.014, 0.797, 0.152]]
    pecas["ligamento-redondo-do-utero__E"] = tubo(red, [0.0022, 0.0019, 0.0017, 0.0016, 0.0015, 0.0012], seg=10, n=50)
    marc["ligamento-redondo-do-utero"] = {
        "anel-inguinal-profundo-f": {"D": [-0.063, 0.873, 0.143], "E": [0.063, 0.873, 0.143]},
        "anel-inguinal-superficial-f": {"D": [-0.028, 0.818, 0.163], "E": [0.028, 0.818, 0.163]},
    }
    # suspensor do ovário: da extremidade tubária à parede da pelve, com os vasos ováricos
    sus = [(0.060, 0.887, 0.068), (0.068, 0.902, 0.066), (0.074, 0.922, 0.062), (0.074, 0.945, 0.060)]
    pecas["ligamento-suspensor-do-ovario__E"] = tubo(sus, [0.0024, 0.0028, 0.003, 0.0026], seg=10)
    # útero-ovárico (próprio do ovário): da extremidade uterina ao corno
    uo = [(0.051, 0.862, 0.066), (0.040, 0.865, 0.078), (0.030, 0.868, 0.090), c + [-0.004, -0.007, -0.004]]
    pecas["ligamento-utero-ovarico__E"] = tubo(uo, [0.0022, 0.0021, 0.002, 0.0019], seg=10)
    return pecas, marc


# ------------------------------------------------------------------ mamas
def mamas(pele, centro=(0.097, 1.163), papila=(0.104, 1.150)):
    """Glândula mamária com lobos, ductos e seios lactíferos, papila, aréola,
    corpo adiposo e ligamentos suspensores (lado esquerdo)."""
    pecas, marc = {}, {}

    def na_pele(x, y):
        loc, _, _ = pele.ray.intersects_location([[x, y, 0.5]], [[0, 0, -1.0]])
        return np.array([x, y, loc[:, 2].max()])

    apice = na_pele(*papila)
    base_c = np.array([centro[0], centro[1], 0.212])
    eixo = normalizar(apice - base_c)
    # referencial da mama
    e1 = normalizar(np.cross([0, 1.0, 0], eixo))
    e2 = np.cross(eixo, e1)

    # corpo adiposo: volume da mama logo abaixo da pele
    adip = elipsoide(base_c + eixo * 0.014, [0.052, 0.05, 0.02])
    R = np.eye(4)
    R[:3, :3] = np.stack([e1, e2, eixo], 1)
    adip = elipsoide([0, 0, 0], [0.051, 0.049, 0.021])
    adip.apply_transform(R)
    adip.apply_translation(base_c + eixo * 0.0105)
    pecas["corpo-adiposo-da-mama__E"] = adip

    # lobos glandulares em roda; processo axilar para cima e para fora
    lobos, ductos, ligs = [], [], []
    n_lobos = 16
    base_papila = apice - eixo * 0.0075
    for k in range(n_lobos):
        a = 2 * np.pi * k / n_lobos + 0.15
        radial = e1 * np.cos(a) + e2 * np.sin(a)
        dist = 0.024 + 0.004 * np.sin(3 * a)
        cen = base_c + eixo * (0.011 + 0.003 * np.cos(2 * a)) + radial * dist
        lobo = elipsoide([0, 0, 0], [0.0125, 0.0068, 0.0058], subdiv=2)
        Rl = np.eye(4)
        tz = normalizar(np.cross(radial, eixo))
        Rl[:3, :3] = np.stack([radial, tz, eixo], 1)
        lobo.apply_transform(Rl)
        lobo.apply_translation(cen)
        lobos.append(organico(lobo, 0.0012, 220))
        # ducto lactífero: do lobo à papila, com o seio lactífero perto dela
        p_seio = base_papila - eixo * 0.006 + radial * 0.006
        d = tubo([cen - radial * 0.006, (cen + p_seio) / 2 + eixo * 0.002, p_seio, base_papila + radial * 0.0015], [0.0008, 0.0009, 0.0016, 0.0007], seg=8, n=24)
        ductos.append(d)
        # ligamento suspensor: do lobo à pele (a cada dois lobos)
        if k % 2 == 0:
            alvo = na_pele(*(cen + radial * 0.008 + eixo * 0.02)[:2])
            ligs.append(tubo([cen + eixo * 0.004, (cen + alvo) / 2 + radial * 0.002, alvo - eixo * 0.0015], [0.0007, 0.0005, 0.0007], seg=6, n=12))
    axilar = tubo([base_c + e1 * 0.02 + e2 * 0.025 + eixo * 0.01, [0.138, 1.200, 0.212], [0.158, 1.222, 0.195]], [0.008, 0.0075, 0.004], achatar=0.6)
    lobos.append(organico(axilar, 0.0012, 200))
    pecas["glandula-mamaria__E"] = trimesh.util.concatenate(lobos)
    pecas["ductos-lactiferos__E"] = trimesh.util.concatenate(ductos)
    pecas["ligamentos-suspensores-da-mama__E"] = trimesh.util.concatenate(ligs)

    # papila: cilindro arredondado no ápice
    pap = tubo([apice - eixo * 0.0075, apice - eixo * 0.002, apice - eixo * 0.0002], [0.0042, 0.0042, 0.0028], seg=16, n=12)
    pecas["papila-mamaria__E"] = pap
    # aréola: disco colado à pele, logo abaixo da superfície
    ang = np.linspace(0, 2 * np.pi, 48, endpoint=False)
    aneis = np.linspace(0.0045, 0.019, 6)
    topo, fundo = [], []
    for r in aneis:
        for a in ang:
            p = apice + (e1 * np.cos(a) + e2 * np.sin(a)) * r
            q = na_pele(p[0], p[1])
            topo.append(q - eixo * 0.0004)
            fundo.append(q - eixo * 0.0016)
    topo, fundo = np.array(topo), np.array(fundo)
    V = np.vstack([topo, fundo])
    F = []
    na, nr, off = len(ang), len(aneis), len(topo)
    for i in range(nr - 1):
        for j in range(na):
            a_, b_ = i * na + j, i * na + (j + 1) % na
            c_, d_ = a_ + na, b_ + na
            F += [[a_, c_, b_], [b_, c_, d_], [off + a_, off + b_, off + c_], [off + b_, off + d_, off + c_]]
    for i in (0, nr - 1):
        for j in range(na):
            a_, b_ = i * na + j, i * na + (j + 1) % na
            F += [[a_, b_, off + a_], [b_, off + b_, off + a_]]
    areola = trimesh.Trimesh(V, np.array(F), process=True)
    areola.fix_normals()
    pecas["areola-mamaria__E"] = areola

    def lados(p):
        p = np.round(np.asarray(p, float), 4).tolist()
        return {"D": [-p[0], p[1], p[2]], "E": p}

    marc["mama"] = {
        "papila-mamaria-ponto": lados(apice),
        "areola-ponto": lados(na_pele(apice[0] + 0.014, apice[1] - 0.008)),
        "processo-axilar": lados([0.150, 1.212, 0.204]),
        "sulco-inframamario": lados(na_pele(0.097, 1.104)),
    }
    marc["glandula-mamaria"] = {
        "lobos-glandulares": lados(base_c + eixo * 0.012 + e1 * 0.024),
        "processo-axilar-glandula": lados([0.148, 1.211, 0.204]),
    }
    marc["ductos-lactiferos"] = {"seios-lactiferos": lados(base_papila - eixo * 0.006 + e2 * 0.006)}
    return pecas, marc


def espelhar_pares(pecas):
    saida = {}
    for nome, m in pecas.items():
        if nome.endswith("__E"):
            saida[nome] = m
            saida[nome[:-3] + "__D"] = espelhar_malha(m)
        else:
            saida[nome] = m
    return saida


__all__ = ["vulva", "ligamentos", "mamas", "espelhar_pares", "tubo_m"]
