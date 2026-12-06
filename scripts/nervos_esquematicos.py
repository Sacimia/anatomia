"""Constrói a parte ESQUEMÁTICA do sistema nervoso: medula espinal, meninges,
nervos espinais, plexos, nervos periféricos, nervos cranianos e tronco simpático.

O BodyParts3D só tem o encéfalo. Os nervos daqui são tubos que seguem trajetos
de livro-texto, ancorados nos marcadores ósseos do atlas (forames, sulcos,
epicôndilos, colo da fíbula, incisura isquiática...) e na forma dos ossos
(costelas, canal vertebral). Servem para estudar trajeto e relações, não calibre
exato nem variações.

Coordenadas: metros, Y para cima, +Z anterior, lado direito em −X. Os trajetos
são escritos para o lado ESQUERDO (x > 0) e espelhados para o direito.

Uso:
  python3 nervos_esquematicos.py <marcadores.json> <esqueletico.glb> \
      <nervoso.glb> <nervoso-leve.glb> <saida-normal.glb> <saida-leve.glb> <marcadores-nervos.json> <impulsos.json>
"""
import json
import sys

import numpy as np
import trimesh

M = json.load(open(sys.argv[1]))
OSSOS = {n: np.asarray(g.vertices) for n, g in trimesh.load(sys.argv[2]).geometry.items()}


def mk(osso, chave, lado=""):
    porLado = M[osso][chave]
    return np.array(porLado.get(lado) or porLado.get("") or porLado.get("E"), float)


def normalizar(v):
    n = np.linalg.norm(v)
    return v / n if n else v


# ---------------------------------------------------------------- geometria

def curva(pontos, n=40):
    """Catmull-Rom pelos pontos de controle (n pontos no total)."""
    p = np.array(pontos, float)
    if len(p) == 2:
        return np.linspace(p[0], p[1], max(4, n // 4))
    p = np.vstack([p[0] * 2 - p[1], p, p[-1] * 2 - p[-2]])
    seg = len(p) - 3
    por = max(3, n // seg)
    saida = []
    for i in range(1, len(p) - 2):
        for t in np.linspace(0, 1, por, endpoint=False):
            t2, t3 = t * t, t * t * t
            saida.append(0.5 * (2 * p[i] + (-p[i - 1] + p[i + 1]) * t
                                + (2 * p[i - 1] - 5 * p[i] + 4 * p[i + 1] - p[i + 2]) * t2
                                + (-p[i - 1] + 3 * p[i] - 3 * p[i + 1] + p[i + 2]) * t3))
    saida.append(p[-2])
    return np.array(saida)


def tubo(pontos, raio, raio_final=None, segmentos=10, n=40):
    c = curva(pontos, n)
    if len(c) < 2:
        return None
    r = np.linspace(raio, raio_final if raio_final is not None else raio, len(c))
    tang = np.gradient(c, axis=0)
    tang = np.array([normalizar(t) for t in tang])
    ref = np.array([0, 0, 1.0]) if abs(tang[0][2]) < 0.9 else np.array([1, 0, 0.0])
    x = normalizar(np.cross(tang[0], ref))
    ang = np.linspace(0, 2 * np.pi, segmentos, endpoint=False)
    verts, faces = [], []
    for i, t in enumerate(tang):
        x = normalizar(x - t * np.dot(x, t))
        y = np.cross(t, x)
        for a in ang:
            verts.append(c[i] + (x * np.cos(a) + y * np.sin(a)) * r[i])
    for i in range(len(c) - 1):
        for j in range(segmentos):
            a = i * segmentos + j
            b = i * segmentos + (j + 1) % segmentos
            faces += [[a, a + segmentos, b], [b, a + segmentos, b + segmentos]]
    verts += [c[0], c[-1]]
    p0, p1 = len(verts) - 2, len(verts) - 1
    u = (len(c) - 1) * segmentos
    for j in range(segmentos):
        faces.append([p0, (j + 1) % segmentos, j])
        faces.append([p1, u + j, u + (j + 1) % segmentos])
    m = trimesh.Trimesh(np.array(verts), np.array(faces), process=True)
    m.fix_normals()
    return m


def esfera(centro, raio, escala=(1, 1, 1)):
    m = trimesh.creation.icosphere(subdivisions=2, radius=raio)
    m.apply_scale(escala)
    m.apply_translation(centro)
    return m


def espelhar(pontos, lado):
    s = 1 if lado == "E" else -1
    return [np.array([s * p[0], p[1], p[2]]) for p in pontos]


PECAS = {}  # nome do nó -> lista de malhas


def adicionar(no, malha):
    if malha is not None:
        PECAS.setdefault(no, []).append(malha)


def nervo_par(chave, pontos_esq, raio, raio_final=None, n=40):
    for lado in ("D", "E"):
        adicionar(f"{chave}__{lado}", tubo(espelhar(pontos_esq, lado), raio, raio_final, n=n))


# ---------------------------------------------------------------- canal vertebral

def centro_osso(no):
    return OSSOS[no].mean(0)


def forame(vert):
    return mk(vert, "forame-vertebral")


CANAL = {}  # vértebra -> centro do canal
CANAL["atlas"] = np.array([0, 1.480, 0.070])
CANAL["axis"] = np.array([0, 1.462, 0.068])
for n in range(3, 8):
    CANAL[f"c{n}"] = forame(f"vertebra-c{n}")
for n in range(1, 13):
    CANAL[f"t{n}"] = forame(f"vertebra-t{n}")
for n in range(1, 6):
    CANAL[f"l{n}"] = forame(f"vertebra-l{n}")
ORDEM = ["atlas", "axis"] + [f"c{n}" for n in range(3, 8)] + [f"t{n}" for n in range(1, 13)] + [f"l{n}" for n in range(1, 6)]

promontorio = mk("sacro", "promontorio")
apice_sacro = mk("sacro", "apice-do-sacro")
canal_sacral = [np.array([0, 0.915, 0.062]), np.array([0, 0.88, 0.045]), np.array([0, 0.84, 0.034]), np.array([0, 0.80, 0.028])]

# medula: do bulbo ao cone medular (entre L1 e L2)
pts_medula = [np.array([0, 1.479, 0.074])] + [CANAL[v] for v in ORDEM[:ORDEM.index("l1") + 1]]
pts_medula.append((CANAL["l1"] + CANAL["l2"]) / 2)
c_med = curva(pts_medula, 80)
ys = c_med[:, 1]


def raio_medula(y):
    r = 0.0048
    r += 0.0018 * np.exp(-((y - 1.40) / 0.035) ** 2)  # intumescência cervical (C4–T1)
    r += 0.0014 * np.exp(-((y - 1.07) / 0.025) ** 2)  # intumescência lombossacral (T10–L1)
    if y < 1.05:  # cone medular
        r *= max(0.12, (y - 1.028) / 0.022)
    return r


def tubo_raio_variavel(c, raios, segmentos=16):
    """Tubo sobre uma curva já amostrada, com raio por ponto."""
    tang = np.array([normalizar(t) for t in np.gradient(c, axis=0)])
    x = normalizar(np.cross(tang[0], [1, 0, 0]))
    ang = np.linspace(0, 2 * np.pi, segmentos, endpoint=False)
    verts, faces = [], []
    for i, t in enumerate(tang):
        x = normalizar(x - t * np.dot(x, t))
        y = np.cross(t, x)
        for a in ang:
            verts.append(c[i] + (x * np.cos(a) * 1.15 + y * np.sin(a) * 0.85) * raios[i])
    for i in range(len(c) - 1):
        for j in range(segmentos):
            a, b = i * segmentos + j, i * segmentos + (j + 1) % segmentos
            faces += [[a, a + segmentos, b], [b, a + segmentos, b + segmentos]]
    verts += [c[0], c[-1]]
    p0, p1, u = len(verts) - 2, len(verts) - 1, (len(c) - 1) * segmentos
    for j in range(segmentos):
        faces.append([p0, (j + 1) % segmentos, j])
        faces.append([p1, u + j, u + (j + 1) % segmentos])
    m = trimesh.Trimesh(np.array(verts), np.array(faces), process=True)
    m.fix_normals()
    return m


adicionar("medula-espinal", tubo_raio_variavel(c_med, [raio_medula(y) for y in ys]))

# cauda equina: feixe de raízes do cone ao canal sacral
topo_cauda = (CANAL["l1"] + CANAL["l2"]) / 2
for k, dx in enumerate(np.linspace(-0.004, 0.004, 9)):
    pts = [topo_cauda + [dx * 0.4, 0, 0], CANAL["l2"] + [dx * 0.7, 0, 0], CANAL["l3"] + [dx, 0, 0],
           CANAL["l4"] + [dx, 0, 0], CANAL["l5"] + [dx * 1.1, 0, 0]] + [p + [dx * 1.2, 0, 0] for p in canal_sacral[: 2 + k % 3]]
    adicionar("cauda-equina", tubo(pts, 0.0007, 0.0005, segmentos=6, n=30))
# filamento terminal até o cóccix
adicionar("cauda-equina", tubo([topo_cauda, CANAL["l3"], CANAL["l5"]] + canal_sacral + [apice_sacro + [0, -0.012, 0.0]], 0.0004, segmentos=6))

# dura-máter espinal (saco dural até S2), mais larga que a medula
pts_dura = [np.array([0, 1.492, 0.062])] + [CANAL[v] for v in ORDEM] + canal_sacral[:2]
adicionar("meninges-espinais", tubo(pts_dura, 0.0085, 0.006, segmentos=16, n=80))

# ---------------------------------------------------------------- nervos espinais

def saida_forame(acima, abaixo, lado):
    """Ponto de saída pelo forame intervertebral entre duas vértebras."""
    s = 1 if lado == "E" else -1
    meio = (CANAL[acima] + CANAL[abaixo]) / 2
    return meio + np.array([s * 0.017, 0, 0.004])


PAR_FORAME = {}
# C1 sai entre o occipital e o atlas; Cn (n ≤ 7) acima da vértebra Cn; C8 abaixo de C7
PAR_FORAME["c1"] = ("occ", "atlas")
PAR_FORAME["c2"] = ("atlas", "axis")
PAR_FORAME["c3"] = ("axis", "c3")
for n in range(4, 8):
    PAR_FORAME[f"c{n}"] = (f"c{n - 1}", f"c{n}")
PAR_FORAME["c8"] = ("c7", "t1")
for n in range(1, 12):
    PAR_FORAME[f"t{n}"] = (f"t{n}", f"t{n + 1}")
PAR_FORAME["t12"] = ("t12", "l1")
for n in range(1, 5):
    PAR_FORAME[f"l{n}"] = (f"l{n}", f"l{n + 1}")
PAR_FORAME["l5"] = ("l5", "sacro")
CANAL["occ"] = np.array([0, 1.494, 0.066])
CANAL["sacro"] = canal_sacral[0]

SAIDA = {}
for nivel, (a, b) in PAR_FORAME.items():
    for lado in ("D", "E"):
        SAIDA[(nivel, lado)] = saida_forame(a, b, lado)

# forames sacrais anteriores (S1–S4) e S5
for i, nivel in enumerate(["s1", "s2", "s3", "s4", "s5"]):
    t = (i + 0.5) / 5.2
    base = promontorio * (1 - t) + apice_sacro * t + np.array([0, -0.004, -0.006])
    for lado in ("D", "E"):
        s = 1 if lado == "E" else -1
        SAIDA[(nivel, lado)] = base + np.array([s * (0.016 - 0.002 * i), 0, 0])


def ponto_da_medula(y):
    i = int(np.argmin(np.abs(ys - y)))
    return c_med[i]


for (nivel, lado), p in SAIDA.items():
    s = 1 if lado == "E" else -1
    fora = p + np.array([s * 0.014, -0.004, 0.006])
    if nivel[0] in "cT" or nivel[0] == "c" or nivel[0] == "t":
        origem = ponto_da_medula(p[1] + 0.006) + np.array([s * 0.004, 0, 0])
        pts = [origem, p, fora]
    else:  # lombares e sacrais: as raízes descem na cauda equina; aqui só o tronco do nervo
        pts = [p + np.array([-s * 0.006, 0.006, -0.004]), p, fora]
    adicionar(f"nervo-espinal-{nivel}__{lado}", tubo(pts, 0.0016, 0.0013, segmentos=8, n=12))

# ---------------------------------------------------------------- nervos intercostais (ao longo das costelas)

def trajeto_costela(no):
    v = OSSOS[no]
    zc = v[:, 2].mean() - 0.01
    teta = np.arctan2(v[:, 2] - zc, np.abs(v[:, 0]))
    bins = np.linspace(teta.min(), teta.max(), 22)
    pontos = []
    for a, b in zip(bins[:-1], bins[1:]):
        sel = v[(teta >= a) & (teta < b)]
        if len(sel) < 4:
            continue
        baixo = sel[sel[:, 1] <= np.percentile(sel[:, 1], 20)]
        pontos.append(baixo.mean(0) + np.array([0, -0.003, 0]))
    pontos.sort(key=lambda p: abs(p[0]) - 0.5 * p[2])  # da coluna para a frente
    return pontos


for n in range(1, 13):
    for lado in ("D", "E"):
        no = f"costela-{n}__{lado}"
        if no not in OSSOS:
            continue
        pts = trajeto_costela(no)
        if len(pts) < 4:
            continue
        nivel = f"t{n}"
        pts = [SAIDA[(nivel, lado)]] + pts[1:-1]
        adicionar(f"nervos-intercostais__{lado}", tubo(pts, 0.0011, 0.0008, segmentos=6, n=40))

# ---------------------------------------------------------------- plexo cervical e frênico

for nivel in ("c1", "c2", "c3", "c4"):
    for lado in ("D", "E"):
        p = SAIDA[(nivel, lado)]
        s = 1 if lado == "E" else -1
        alvo = np.array([s * 0.05, 1.43 - 0.008 * int(nivel[1]), 0.098])
        adicionar(f"plexo-cervical__{lado}", tubo([p, (p + alvo) / 2 + [0, 0, 0.012], alvo], 0.0011, 0.0008, segmentos=6, n=14))

for lado in ("D", "E"):
    s = 1 if lado == "E" else -1
    c4 = SAIDA[("c4", lado)]
    pts = [c4, [s * 0.036, 1.405, 0.095], [s * 0.032, 1.37, 0.102], [s * 0.03, 1.34, 0.11],
           [s * (0.045 if s > 0 else 0.032), 1.27, 0.115], [s * (0.065 if s > 0 else 0.045), 1.18, 0.11],
           [s * (0.07 if s > 0 else 0.05), 1.11, 0.095]]
    adicionar(f"nervo-frenico__{lado}", tubo(espelhar([np.array([abs(q[0]), q[1], q[2]]) for q in pts], lado), 0.0011))

# ---------------------------------------------------------------- plexo braquial e nervos do membro superior

AXILA = np.array([0.125, 1.305, 0.075])
for nivel in ("c5", "c6", "c7", "c8", "t1"):
    for lado in ("D", "E"):
        s = 1 if lado == "E" else -1
        p = SAIDA[(nivel, lado)]
        meio = np.array([s * 0.055, (p[1] + 1.37) / 2, 0.082])
        clav = np.array([s * 0.09, 1.345, 0.083])
        adicionar(f"plexo-braquial__{lado}", tubo([p, meio, clav, np.array([s * AXILA[0], AXILA[1], AXILA[2]])], 0.0022, 0.0026, n=24))

ep_lat = mk("umero", "epicondilo-lateral", "E")
ep_med = mk("umero", "epicondilo-medial", "E")
sulco_rad = mk("umero", "sulco-nervo-radial", "E")
sulco_uln = mk("umero", "sulco-nervo-ulnar", "E")
estil_rad = mk("radio", "processo-estiloide-do-radio", "E")
pisi = centro_osso("pisiforme__E")
escaf = centro_osso("escafoide__E")
hamato = centro_osso("hamato__E")
tunel = (escaf + hamato) / 2 + np.array([0, 0, 0.012])

nervo_par("nervo-musculocutaneo", [AXILA, [0.148, 1.25, 0.088], [0.168, 1.16, 0.094], [0.205, 1.08, 0.098], ep_lat + [0.005, -0.02, 0.04], [0.255, 0.93, 0.112]], 0.0016, 0.0011)
nervo_par("nervo-axilar", [AXILA, [0.15, 1.288, 0.048], [0.175, 1.282, 0.042], [0.198, 1.292, 0.06], [0.205, 1.305, 0.085]], 0.0018, 0.0013, n=20)
nervo_par("nervo-radial", [AXILA, [0.15, 1.258, 0.052], [0.178, 1.215, 0.045], sulco_rad + [0.004, 0, -0.006], [0.226, 1.12, 0.07], ep_lat + [-0.008, 0.01, 0.03], [0.255, 0.98, 0.105], estil_rad + [-0.004, 0.02, 0.006]], 0.0022, 0.0013)
nervo_par("nervo-mediano", [AXILA, [0.158, 1.2, 0.082], [0.17, 1.12, 0.082], (ep_lat + ep_med) / 2 + [0, 0, 0.032], [0.235, 0.96, 0.108], tunel, tunel + [0.002, -0.05, 0.006]], 0.0022, 0.0015)
nervo_par("nervo-ulnar", [AXILA, [0.152, 1.2, 0.066], [0.165, 1.11, 0.058], sulco_uln + [0, 0, -0.004], [0.2, 0.96, 0.09], pisi + [0.006, 0.006, 0.0], pisi + [0.008, -0.045, 0.004]], 0.0021, 0.0014)

# ---------------------------------------------------------------- plexo lombar

PSOAS = lambda y, s: np.array([s * 0.045, y, 0.085])  # noqa: E731
for nivel in ("l1", "l2", "l3", "l4"):
    for lado in ("D", "E"):
        s = 1 if lado == "E" else -1
        p = SAIDA[(nivel, lado)]
        adicionar(f"plexo-lombar__{lado}", tubo([p, p + [s * 0.012, -0.02, 0.012], PSOAS(p[1] - 0.04, s)], 0.0018, 0.002, segmentos=8, n=14))

eias = mk("osso-do-quadril", "eias", "E")
tub_pub = mk("osso-do-quadril", "tuberculo-pubico", "E")
lig_ing = (eias + tub_pub) / 2
nervo_par("nervo-ilio-hipogastrico", [SAIDA[("l1", "E")], [0.07, 1.0, 0.05], [0.11, 0.965, 0.075], [0.1, 0.92, 0.15], [0.05, 0.875, 0.165]], 0.0011)
nervo_par("nervo-ilioinguinal", [SAIDA[("l1", "E")], [0.075, 0.99, 0.055], [0.112, 0.95, 0.09], lig_ing + [0, 0.008, 0.008], tub_pub + [0, 0.008, 0.01]], 0.0011)
nervo_par("nervo-genitofemoral", [SAIDA[("l2", "E")], [0.04, 0.97, 0.088], [0.048, 0.9, 0.108], tub_pub + [0.015, 0.02, 0.0], tub_pub + [0.005, -0.01, 0.005]], 0.0011)
nervo_par("nervo-cutaneo-femoral-lateral", [SAIDA[("l2", "E")], [0.07, 0.97, 0.075], [0.09, 0.925, 0.105], eias + [-0.012, -0.008, -0.004], [0.13, 0.76, 0.135], [0.14, 0.6, 0.125]], 0.0011)
cond_med = mk("femur", "condilo-medial", "E")
mal_med = mk("tibia", "maleolo-medial", "E")
FEMORAL_PTS = [SAIDA[("l3", "E")], PSOAS(0.95, 1) + [0.015, 0, 0], [0.07, 0.895, 0.112], lig_ing + [0.004, 0, 0.0], [0.08, 0.78, 0.15], [0.07, 0.62, 0.125]]
nervo_par("nervo-femoral", FEMORAL_PTS, 0.0028, 0.0016, n=40)
nervo_par("nervo-safeno", [[0.07, 0.62, 0.125], [0.066, 0.52, 0.1], cond_med + [0.0, 0.01, 0.02], [0.056, 0.22, 0.072], mal_med + [0.002, 0.012, 0.02], mal_med + [0.006, -0.012, 0.045]], 0.0012, 0.0008, n=40)
for_obt = mk("osso-do-quadril", "forame-obturado", "E")
nervo_par("nervo-obturatorio", [SAIDA[("l3", "E")], PSOAS(0.94, 1) + [-0.015, 0, 0], [0.045, 0.865, 0.08], for_obt + [0.004, 0.014, 0.004], [0.05, 0.7, 0.11], [0.058, 0.6, 0.1]], 0.002, 0.0012)

# ---------------------------------------------------------------- plexo sacral

INC = mk("osso-do-quadril", "incisura-isquiatica-maior", "E")
SP = INC + np.array([0.01, -0.012, 0.006])
for nivel in ("l4", "l5", "s1", "s2", "s3", "s4"):
    for lado in ("D", "E"):
        s = 1 if lado == "E" else -1
        p = SAIDA[(nivel, lado)]
        alvo = np.array([s * SP[0], SP[1], SP[2]])
        adicionar(f"plexo-sacral__{lado}", tubo([p, (p + alvo) / 2 + [0, 0, 0.008], alvo], 0.002, 0.0026, segmentos=8, n=14))

troc = mk("femur", "trocanter-maior", "E")
tuber = mk("osso-do-quadril", "tuber-isquiatico", "E")
APICE_POP = np.array([0.09, 0.465, 0.035])
nervo_par("nervo-isquiatico", [SP, [0.065, 0.842, 0.04], (troc + tuber) / 2 + [0, 0, -0.04], [0.095, 0.66, 0.034], [0.095, 0.55, 0.034], APICE_POP], 0.0042, 0.0038)
nervo_par("nervo-tibial", [APICE_POP, [0.085, 0.41, 0.03], [0.078, 0.3, 0.036], [0.068, 0.17, 0.04], mal_med + [0.0, 0.0, -0.022], [0.06, 0.018, 0.07], [0.055, 0.012, 0.12]], 0.0031, 0.0016)
colo_fib = mk("fibula", "colo-da-fibula", "E")
DIVISAO_FIB = colo_fib + np.array([0.005, -0.006, 0.012])
nervo_par("nervo-fibular-comum", [APICE_POP, [0.104, 0.41, 0.034], colo_fib + [0.006, 0.014, -0.012], colo_fib + [0.007, 0, 0.0], DIVISAO_FIB], 0.0024, 0.0021, n=24)
mal_lat = mk("fibula", "maleolo-lateral", "E")
nervo_par("nervo-fibular-superficial", [DIVISAO_FIB, [0.114, 0.26, 0.068], [0.106, 0.12, 0.076], mal_lat + [-0.012, 0.03, 0.04], [0.088, 0.03, 0.13], [0.08, 0.018, 0.17]], 0.0015, 0.0009)
nervo_par("nervo-fibular-profundo", [DIVISAO_FIB, [0.097, 0.27, 0.078], [0.087, 0.12, 0.084], (mal_med + mal_lat) / 2 + [0, 0.006, 0.04], [0.068, 0.025, 0.14], [0.06, 0.016, 0.18]], 0.0015, 0.0009)
nervo_par("nervo-gluteo-superior", [SP, [0.062, 0.884, 0.046], [0.1, 0.905, 0.05], [0.124, 0.885, 0.072]], 0.0016, 0.001, n=18)
nervo_par("nervo-gluteo-inferior", [SP, [0.062, 0.842, 0.036], [0.08, 0.83, 0.018], [0.092, 0.8, 0.008]], 0.0016, 0.001, n=18)
esp_isq = mk("osso-do-quadril", "espinha-isquiatica", "E")
nervo_par("nervo-pudendo", [SAIDA[("s3", "E")], [0.05, 0.842, 0.046], esp_isq + [0.004, 0, -0.004], [0.04, 0.785, 0.07], [0.022, 0.772, 0.108], [0.006, 0.79, 0.135]], 0.0016, 0.001)

# ---------------------------------------------------------------- nervos cranianos

crista = mk("osso-etmoide", "crista-galli")
for lado in ("D", "E"):
    s = 1 if lado == "E" else -1
    bulbo = np.array([s * 0.008, crista[1] - 0.003, crista[2] - 0.006])
    adicionar(f"nervo-olfatorio__{lado}", esfera(bulbo, 0.004, (0.6, 0.45, 1.6)))
    adicionar(f"nervo-olfatorio__{lado}", tubo([bulbo, bulbo + [s * 0.004, 0.0, -0.022], bulbo + [s * 0.009, -0.004, -0.034]], 0.0013, 0.001, segmentos=8, n=12))

SOF = np.array([0.021, 1.538, 0.14])  # fissura orbital superior (aproximada)
nervo_par("nervo-oculomotor", [[0.006, 1.538, 0.1], [0.012, 1.541, 0.118], SOF, [0.025, 1.535, 0.152]], 0.0014, 0.0011, n=20)
nervo_par("nervo-troclear", [[0.006, 1.548, 0.08], [0.018, 1.545, 0.093], [0.016, 1.541, 0.12], SOF + [0, 0.002, 0], [0.02, 1.546, 0.158]], 0.0008, n=24)
nervo_par("nervo-abducente", [[0.005, 1.513, 0.098], [0.008, 1.53, 0.11], [0.014, 1.537, 0.124], SOF + [0, -0.002, 0], [0.034, 1.53, 0.155]], 0.0009, n=24)

GANGLIO_V = np.array([0.024, 1.525, 0.11])
for lado in ("D", "E"):
    s = 1 if lado == "E" else -1
    g = np.array([s * GANGLIO_V[0], GANGLIO_V[1], GANGLIO_V[2]])
    adicionar(f"nervo-trigemeo__{lado}", esfera(g, 0.0045, (0.8, 0.5, 1.2)))
    adicionar(f"nervo-trigemeo__{lado}", tubo(espelhar([[0.018, 1.528, 0.095], GANGLIO_V], lado), 0.0024, 0.0028, n=8))
nervo_par("nervo-oftalmico", [GANGLIO_V, SOF + [0, 0.004, 0], [0.02, 1.552, 0.165], mk("osso-frontal", "incisura-supraorbital", "E") + [0, 0.008, 0.002]], 0.0014, 0.001, n=24)
inf_orb = mk("maxila", "forame-infraorbital", "E")
nervo_par("nervo-maxilar", [GANGLIO_V, [0.02, 1.522, 0.128], [0.022, 1.517, 0.142], inf_orb + [0, 0, -0.004], inf_orb + [0.004, -0.008, 0.008]], 0.0015, 0.001, n=24)
for_mand = mk("mandibula", "forame-da-mandibula", "E")
for_ment = mk("mandibula", "forame-mentual", "E")
nervo_par("nervo-mandibular", [GANGLIO_V, [0.022, 1.505, 0.118], [0.03, 1.49, 0.115], for_mand, [0.033, 1.468, 0.135], for_ment, for_ment + [-0.01, -0.006, 0.01]], 0.0018, 0.001)

for_est = mk("osso-temporal", "forame-estilomastoideo", "E")
MAI = np.array([0.022, 1.515, 0.096])  # meato acústico interno (aproximado)
for lado in ("D", "E"):
    tronco = [[0.015, 1.515, 0.093], MAI, [0.032, 1.512, 0.092], [0.04, 1.508, 0.082], for_est, [0.044, 1.49, 0.105]]
    adicionar(f"nervo-facial__{lado}", tubo(espelhar(tronco, lado), 0.0013, n=24))
    parotida = np.array([0.044, 1.49, 0.105])
    for alvo in ([0.055, 1.532, 0.14], [0.05, 1.512, 0.152], [0.045, 1.497, 0.158], [0.038, 1.468, 0.152], [0.044, 1.448, 0.12]):
        meio = (parotida + np.array(alvo)) / 2 + np.array([0.004, 0, 0])
        adicionar(f"nervo-facial__{lado}", tubo(espelhar([parotida, meio, alvo], lado), 0.0009, 0.0006, segmentos=6, n=12))
nervo_par("nervo-vestibulococlear", [[0.016, 1.517, 0.09], MAI + [0.002, 0.001, 0.001], [0.032, 1.514, 0.09]], 0.0014, n=10)

FJ = np.array([0.028, 1.494, 0.079])  # forame jugular (aproximado)
nervo_par("nervo-glossofaringeo", [[0.012, 1.5, 0.085], FJ + [0, 0.002, 0], [0.03, 1.47, 0.1], [0.016, 1.452, 0.12]], 0.0011, 0.0008, n=24)
nervo_par("nervo-vago", [[0.011, 1.497, 0.083], FJ, [0.026, 1.43, 0.094], [0.023, 1.36, 0.1], [0.021, 1.29, 0.098], [0.02, 1.22, 0.07], [0.012, 1.15, 0.07], [0.013, 1.08, 0.08], [0.022, 1.04, 0.1]], 0.0017, 0.0012, n=60)
nervo_par("nervo-acessorio", [[0.007, 1.45, 0.07], [0.008, 1.49, 0.062], FJ + [0, -0.002, -0.002], [0.045, 1.45, 0.09], [0.06, 1.4, 0.06], [0.08, 1.37, 0.032]], 0.0012, n=30)
cond = mk("osso-occipital", "condilo-occipital", "E")
nervo_par("nervo-hipoglosso", [[0.006, 1.495, 0.09], cond + [0.003, 0.006, 0.0], [0.03, 1.47, 0.096], [0.025, 1.445, 0.12], [0.01, 1.455, 0.14]], 0.0013, 0.0009, n=24)

# ---------------------------------------------------------------- tronco simpático

for lado in ("D", "E"):
    s = 1 if lado == "E" else -1
    pts = [np.array([s * 0.024, 1.475, 0.098])]
    gang = []
    for v in ORDEM[2:]:  # de C3 a L5
        corpo = mk(f"vertebra-{v}", "corpo-vertebral")
        if v.startswith("c"):
            p = np.array([s * 0.02, corpo[1], corpo[2] - 0.008])
        elif v.startswith("t"):
            p = np.array([s * 0.026, corpo[1], corpo[2] - 0.022])
        else:
            p = np.array([s * 0.021, corpo[1], corpo[2] - 0.01])
        pts.append(p)
        gang.append(p)
    pts += [promontorio + [s * 0.014, -0.02, -0.01], (promontorio + apice_sacro) / 2 + [s * 0.01, 0, -0.008], apice_sacro + [0, -0.012, 0.002]]
    adicionar(f"tronco-simpatico__{lado}", tubo(pts, 0.0009, n=90, segmentos=8))
    # gânglios: cervical superior (grande), médio, estrelado e um por vértebra no resto
    adicionar(f"tronco-simpatico__{lado}", esfera(pts[0] + [0, -0.008, 0], 0.003, (0.8, 2.2, 0.8)))
    for k, p in enumerate(gang):
        r = 0.0034 if k == 4 else 0.0018  # C7/T1: gânglio cervicotorácico (estrelado)
        adicionar(f"tronco-simpatico__{lado}", esfera(p, r))


MK = {}


def marca(ficha, chave, p, par=True):
    p = np.asarray(p, float)
    if par:
        MK.setdefault(ficha, {})[chave] = {
            "D": [round(-p[0], 4), round(p[1], 4), round(p[2], 4)],
            "E": [round(p[0], 4), round(p[1], 4), round(p[2], 4)],
        }
    else:
        MK.setdefault(ficha, {})[chave] = {"": [round(v, 4) for v in p]}


mt1c = OSSOS["metatarsal-1__E"].mean(0)
mt5c = OSSOS["metatarsal-5__E"].mean(0)

# ================================================================ SEGUNDA ETAPA
# nervos periféricos que faltavam, sistema autônomo, dura-máter craniana e as
# vias de condução (com os trajetos dos impulsos para a animação).

BASE = {n: np.asarray(g.vertices) for n, g in trimesh.load(sys.argv[3]).geometry.items()}
IMPULSOS = []  # {"no", "lado", "tipo", "p"}


def impulso(no, lado, tipo, pontos, n=60):
    IMPULSOS.append({"no": no, "lado": lado, "tipo": tipo, "p": np.round(curva(pontos, n), 4).tolist()})


def par_impulso(no, tipo, pontos_esq, n=60):
    for lado in ("E", "D"):
        impulso(no, lado, tipo, espelhar(pontos_esq, lado), n)


# ---------------------------------------------------------------- ombro e membro superior
inc_esc = mk("escapula", "fossa-supraespinal", "E")
fossa_inf = mk("escapula", "fossa-infraespinal", "E")
espinha = mk("escapula", "espinha-da-escapula", "E")
glen = mk("escapula", "cavidade-glenoidal", "E")
margem_med = mk("escapula", "margem-medial-escapula", "E")
ang_inf = mk("escapula", "angulo-inferior", "E")
TRONCO_SUP = np.array([0.062, 1.382, 0.084])
nervo_par("nervo-supraescapular", [TRONCO_SUP, [0.08, 1.372, 0.07], inc_esc + [0.004, 0.012, 0.002], inc_esc + [0.01, 0.004, 0.006], (espinha + glen) / 2 + [0, -0.004, 0.004], fossa_inf + [0.004, 0.0, 0.006]], 0.0016, 0.0011, n=30)
nervo_par("nervo-toracico-longo", [SAIDA[("c6", "E")] + [0.008, -0.004, -0.006], [0.07, 1.36, 0.07], [0.098, 1.29, 0.075], [0.112, 1.21, 0.085], [0.118, 1.13, 0.092], [0.115, 1.07, 0.1]], 0.0013, 0.0009, n=36)
nervo_par("nervo-toracodorsal", [AXILA + [0, -0.004, -0.01], [0.13, 1.25, 0.05], [0.128, 1.18, 0.04], [0.122, 1.11, 0.035]], 0.0014, 0.001, n=24)
nervo_par("nervo-dorsal-da-escapula", [SAIDA[("c5", "E")], [0.052, 1.405, 0.055], [0.062, 1.37, 0.035], margem_med + [-0.01, 0.06, 0.004], margem_med + [-0.01, 0.0, 0.004], ang_inf + [-0.012, 0.01, 0.006]], 0.0012, 0.0009, n=30)
for alvo in ([0.1, 1.29, 0.118], [0.075, 1.25, 0.132], [0.06, 1.3, 0.128]):
    nervo_par("nervos-peitorais", [AXILA + [-0.004, 0.006, 0.01], (AXILA + np.array(alvo)) / 2 + [0, 0.004, 0.01], alvo], 0.0011, 0.0008, n=12)
nervo_par("nervo-cutaneo-medial-do-antebraco", [AXILA + [0, -0.004, 0.004], [0.152, 1.2, 0.078], [0.16, 1.13, 0.076], ep_med + [-0.004, 0.02, 0.026], [0.205, 0.97, 0.096], [0.22, 0.88, 0.1]], 0.0009, 0.0007, n=36)

# ---------------------------------------------------------------- membro inferior
nervo_par("nervo-sural", [APICE_POP + [0, -0.02, -0.006], [0.088, 0.36, 0.006], [0.09, 0.24, 0.004], [0.096, 0.13, 0.016], mal_lat + [0.002, 0.0, -0.022], [0.1, 0.02, 0.07], mt5c + [0.006, -0.004, 0.0]], 0.0011, 0.0008, n=40)
nervo_par("nervo-cutaneo-femoral-posterior", [SP + [0, -0.004, -0.004], [0.072, 0.8, 0.022], [0.084, 0.68, 0.02], [0.09, 0.56, 0.022], [0.09, 0.47, 0.024]], 0.0013, 0.0009, n=30)
TIB_FIM = mal_med + np.array([0.0, 0.0, -0.022])
nervo_par("nervos-plantares", [TIB_FIM, [0.06, 0.016, 0.07], [0.062, 0.012, 0.11], mt1c + [0.0, -0.01, 0.02]], 0.0013, 0.0009, n=20)
nervo_par("nervos-plantares", [TIB_FIM, [0.066, 0.016, 0.07], [0.085, 0.012, 0.1], mt5c + [-0.004, -0.01, 0.02]], 0.0012, 0.0008, n=20)

# ---------------------------------------------------------------- pescoço
nervo_par("alca-cervical", [[0.024, 1.452, 0.112], [0.028, 1.43, 0.112], [0.028, 1.4, 0.112], [0.032, 1.392, 0.108], [0.036, 1.41, 0.102], SAIDA[("c2", "E")] + [0.012, -0.01, 0.02]], 0.0009, n=24)
for alvo in ([0.022, 1.385, 0.125], [0.016, 1.37, 0.122]):  # para os infra-hióideos
    nervo_par("alca-cervical", [[0.03, 1.395, 0.11], alvo], 0.0007, n=6)
# laríngeos recorrentes: o direito contorna a subclávia, o esquerdo o arco da aorta
adicionar("nervo-laringeo-recorrente__D", tubo([[-0.023, 1.36, 0.1], [-0.028, 1.345, 0.104], [-0.024, 1.338, 0.098], [-0.014, 1.36, 0.093], [-0.011, 1.4, 0.098], [-0.012, 1.43, 0.108]], 0.0009, n=30, segmentos=8))
adicionar("nervo-laringeo-recorrente__E", tubo([[0.021, 1.3, 0.09], [0.016, 1.285, 0.082], [0.008, 1.29, 0.08], [0.008, 1.32, 0.088], [0.01, 1.37, 0.093], [0.011, 1.4, 0.098], [0.012, 1.43, 0.108]], 0.0009, n=30, segmentos=8))

# ---------------------------------------------------------------- gânglios parassimpáticos da cabeça
GANG_PAR = {
    "ciliar": (np.array([0.022, 1.536, 0.146]), SOF + [0.002, -0.002, 0.004]),
    "pterigopalatino": (np.array([0.021, 1.516, 0.128]), np.array([0.02, 1.522, 0.128])),
    "otico": (np.array([0.02, 1.503, 0.115]), np.array([0.022, 1.505, 0.118])),
    "submandibular": (np.array([0.03, 1.456, 0.136]), np.array([0.026, 1.465, 0.14])),
}
for nome, (g, ligacao) in GANG_PAR.items():
    for lado in ("D", "E"):
        gg, ll = espelhar([g, ligacao], lado)
        adicionar(f"ganglios-parassimpaticos-cranianos__{lado}", esfera(gg, 0.0022, (1.2, 0.9, 1.0)))
        adicionar(f"ganglios-parassimpaticos-cranianos__{lado}", tubo([gg, ll], 0.0006, n=4, segmentos=6))

# ---------------------------------------------------------------- nervos esplâncnicos e plexos autônomos
def gang_toracico(v, s=1):
    corpo = mk(f"vertebra-{v}", "corpo-vertebral")
    return np.array([s * 0.026, corpo[1], corpo[2] - 0.022])


CELIACO = np.array([0.012, 1.09, 0.104])
AORTICORRENAL = np.array([0.02, 1.066, 0.098])
for v in ("t5", "t6", "t7", "t8", "t9"):
    g0 = gang_toracico(v)
    nervo_par("nervos-esplancnicos", [g0, g0 + [-0.006, -0.02, 0.008], [0.016, 1.13, 0.085], CELIACO], 0.0008, n=20)
for v in ("t10", "t11"):
    g0 = gang_toracico(v)
    nervo_par("nervos-esplancnicos", [g0, g0 + [-0.004, -0.015, 0.008], AORTICORRENAL], 0.0008, n=14)
nervo_par("nervos-esplancnicos", [gang_toracico("t12"), [0.024, 1.07, 0.09], [0.035, 1.058, 0.095]], 0.0007, n=10)
HIPO_INF = np.array([0.035, 0.862, 0.088])
for nivel in ("s2", "s3", "s4"):
    nervo_par("nervos-esplancnicos-pelvicos", [SAIDA[(nivel, "E")], (SAIDA[(nivel, "E")] + HIPO_INF) / 2 + [0, 0.004, 0.004], HIPO_INF], 0.0008, n=10)


def rede(no, centro, pontos, gangl=()):
    for q in pontos:
        adicionar(no, tubo([centro, (centro + np.asarray(q)) / 2 + [0, 0.002, 0.002], q], 0.0007, n=8, segmentos=6))
    for g, r in gangl:
        adicionar(no, esfera(g, r, (1.3, 0.8, 1.0)))


rede("plexo-cardiaco", np.array([0.004, 1.292, 0.1]), [[0.02, 1.3, 0.09], [-0.012, 1.3, 0.11], [0.0, 1.27, 0.125], [0.02, 1.26, 0.13], [-0.01, 1.26, 0.13], [0.03, 1.24, 0.14], [0.01, 1.315, 0.098], [-0.016, 1.32, 0.104]], [(np.array([0.004, 1.292, 0.1]), 0.0022)])
for s_ in (1, -1):
    hilo = np.array([s_ * 0.05, 1.27, 0.09])
    rede("plexo-pulmonar", hilo, [hilo + [s_ * 0.02, 0.01, 0.0], hilo + [s_ * 0.022, -0.01, 0.004], hilo + [s_ * 0.012, 0.02, -0.006], hilo + [s_ * 0.015, -0.02, -0.004], hilo + [-s_ * 0.02, 0.0, 0.0]])
rede("plexo-celiaco", np.array([0.0, 1.088, 0.106]), [[0.03, 1.1, 0.12], [-0.03, 1.1, 0.12], [0.02, 1.06, 0.1], [-0.02, 1.06, 0.1], [0.0, 1.06, 0.116], [0.0, 1.04, 0.112], [0.04, 1.066, 0.1], [-0.04, 1.06, 0.1]], [(CELIACO, 0.003), (CELIACO * [-1, 1, 1], 0.003), (AORTICORRENAL, 0.002), (AORTICORRENAL * [-1, 1, 1], 0.002), (np.array([0.0, 1.06, 0.112]), 0.0022)])
HIPO_SUP = np.array([0.0, 0.94, 0.1])
rede("plexos-hipogastricos", HIPO_SUP, [[0.0, 1.0, 0.11], [0.006, 0.975, 0.106], HIPO_INF, HIPO_INF * [-1, 1, 1]], [(np.array([0.004, 1.0, 0.11]), 0.002)])
for s_ in (1, -1):
    hi = HIPO_INF * [s_, 1, 1]
    rede("plexos-hipogastricos", hi, [hi + [s_ * 0.006, -0.02, 0.02], hi + [-s_ * 0.012, -0.015, 0.03], hi + [0, -0.03, 0.0]], [(hi, 0.0025)])

# ---------------------------------------------------------------- dura-máter craniana
lobos = np.vstack([v for n, v in BASE.items() if n.startswith("lobo") or n.startswith("giro") or n == "cerebelo" or n.startswith("insula")])
casca = trimesh.convex.convex_hull(lobos)
casca.vertices = (casca.vertices - casca.centroid) * 1.035 + casca.centroid
casca = casca.subdivide()
adicionar("dura-mater-craniana", casca)

# foice do cérebro: lâmina sagital entre os hemisférios
med = lobos[np.abs(lobos[:, 0]) < 0.004]
topo, baixo = [], []
for z in np.linspace(0.02, 0.16, 18):
    fatia = med[np.abs(med[:, 2] - z) < 0.005]
    if len(fatia) < 3:
        continue
    yt = fatia[:, 1].max() + 0.002
    yb = max(1.592 if 0.04 < z < 0.14 else yt - 0.02, yt - 0.05)
    topo.append([0, yt, z])
    baixo.append([0, min(yb, yt - 0.006), z])
vs, fs = [], []
for (a, b) in zip(topo, baixo):
    for dx in (-0.0008, 0.0008):
        vs.append([dx, a[1], a[2]])
        vs.append([dx, b[1], b[2]])
for i in range(len(topo) - 1):
    for camada in (0, 1):
        a = i * 4 + camada * 2
        b = a + 4
        fs += [[a, a + 1, b], [b, a + 1, b + 1]]
foice = trimesh.Trimesh(np.array(vs), np.array(fs), process=True)
foice.fix_normals()
adicionar("foice-do-cerebro", foice)

# tenda do cerebelo: cúpula sobre o cerebelo, com a incisura na frente (tronco encefálico)
cer = BASE["cerebelo"]
xs = np.linspace(-0.052, 0.052, 15)
zs = np.linspace(0.022, 0.082, 11)
grade = np.full((len(xs), len(zs)), np.nan)
for i, x in enumerate(xs):
    for j, z in enumerate(zs):
        sel = cer[(np.abs(cer[:, 0] - x) < 0.006) & (np.abs(cer[:, 2] - z) < 0.006)]
        if len(sel) and not (abs(x) < 0.016 and z > 0.07):
            grade[i, j] = sel[:, 1].max() + 0.0025
vs, fs, idx = [], [], {}
for i in range(len(xs)):
    for j in range(len(zs)):
        if not np.isnan(grade[i, j]):
            idx[(i, j)] = len(vs)
            vs.append([xs[i], grade[i, j], zs[j]])
for i in range(len(xs) - 1):
    for j in range(len(zs) - 1):
        q = [(i, j), (i + 1, j), (i, j + 1), (i + 1, j + 1)]
        if all(k in idx for k in q):
            a, b, c, d = (idx[k] for k in q)
            fs += [[a, b, c], [c, b, d]]
tenda = trimesh.Trimesh(np.array(vs), np.array(fs), process=True)
tenda = trimesh.util.concatenate([tenda, trimesh.Trimesh(tenda.vertices + [0, 0.0012, 0], tenda.faces[:, ::-1])])
adicionar("tenda-do-cerebelo", tenda)

# ---------------------------------------------------------------- vias de condução
def medula_em(y, dx=0.0, dz=0.0):
    return ponto_da_medula(y) + np.array([dx, 0, dz])


Y_LOMBAR = 1.062  # segmentos L4 (alargamento lombossacral)

# trato corticospinal (do córtex motor ESQUERDO para a medula do lado DIREITO)
CORT = [[0.03, 1.622, 0.088], [0.024, 1.6, 0.094], [0.018, 1.574, 0.098], [0.014, 1.556, 0.099], [0.011, 1.543, 0.1], [0.008, 1.525, 0.1], [0.004, 1.502, 0.088], [0.0, 1.486, 0.08], [-0.0028, 1.476, 0.074]]
CORT += [medula_em(y, -0.0028, -0.0008) for y in np.linspace(1.465, Y_LOMBAR, 14)]
TRATOS = {
    "trato-corticospinal": ("motor", CORT),
}
# coluna dorsal – lemnisco medial (corpo ESQUERDO → córtex sensitivo DIREITO)
CD = [medula_em(Y_LOMBAR - 0.004, 0.006, -0.002), medula_em(Y_LOMBAR, 0.0015, -0.003)] + [medula_em(y, 0.0015, -0.003) for y in np.linspace(Y_LOMBAR + 0.01, 1.47, 12)]
CD += [[0.003, 1.488, 0.068], [0.0, 1.494, 0.075], [-0.004, 1.508, 0.084], [-0.005, 1.526, 0.088], [-0.008, 1.543, 0.09], [-0.015, 1.556, 0.084], [-0.02, 1.575, 0.078], [-0.026, 1.598, 0.07], [-0.032, 1.616, 0.066]]
TRATOS["via-coluna-dorsal-lemnisco-medial"] = ("sensitivo", CD)
# espinotalâmico (corpo ESQUERDO → cruza na medula → córtex sensitivo DIREITO)
ET = [medula_em(Y_LOMBAR - 0.004, 0.006, -0.002), medula_em(Y_LOMBAR, 0.002, -0.002), medula_em(Y_LOMBAR + 0.008, 0.0, 0.001), medula_em(Y_LOMBAR + 0.016, -0.0025, 0.0015)]
ET += [medula_em(y, -0.0028, 0.0012) for y in np.linspace(Y_LOMBAR + 0.03, 1.47, 11)]
ET += [[-0.008, 1.5, 0.08], [-0.01, 1.525, 0.088], [-0.012, 1.543, 0.087], [-0.015, 1.556, 0.084], [-0.02, 1.575, 0.078], [-0.027, 1.598, 0.07], [-0.034, 1.614, 0.064]]
TRATOS["trato-espinotalamico"] = ("dor", ET)
# corticonuclear (área da face do córtex motor → núcleos motores do tronco)
TRATOS["trato-corticonuclear"] = ("motor", [[0.052, 1.588, 0.1], [0.036, 1.58, 0.102], [0.018, 1.568, 0.103], [0.012, 1.55, 0.1], [0.008, 1.535, 0.097], [0.006, 1.522, 0.088]])

for no, (tipo, pts) in TRATOS.items():
    for lado in ("E", "D"):
        q = espelhar(pts, lado)
        adicionar(f"{no}__{lado}", tubo(q, 0.0008, segmentos=8, n=80))
        impulso(no, lado, tipo, q, 90)
# fibras corticonucleares para o lado oposto também (inervação bilateral)
for lado in ("E", "D"):
    q = espelhar([[0.008, 1.535, 0.097], [0.0, 1.528, 0.092], [-0.006, 1.522, 0.088]], lado)
    adicionar(f"trato-corticonuclear__{lado}", tubo(q, 0.0006, segmentos=6, n=10))

# arco reflexo patelar (lado esquerdo e direito)
FUSO = np.array([0.085, 0.6, 0.13])        # fuso muscular do quadríceps
TENDAO = mk("patela", "apice-da-patela", "E") + np.array([0, -0.01, 0.006])
fem_sobe = [FUSO] + [np.asarray(p) for p in FEMORAL_PTS[::-1][1:-1]] + [SAIDA[("l3", "E")], SAIDA[("l3", "E")] + [-0.008, 0.004, -0.008], medula_em(Y_LOMBAR + 0.006, 0.002, -0.002)]
fem_desce = [medula_em(Y_LOMBAR + 0.006, 0.003, 0.002), SAIDA[("l3", "E")] + [-0.006, 0.0, 0.004]] + [np.asarray(p) + [0.002, 0, 0.002] for p in FEMORAL_PTS[1:]] + [FUSO + [0.004, -0.02, 0.0]]
for lado in ("E", "D"):
    a = espelhar([TENDAO, FUSO] + fem_sobe[1:], lado)
    e_ = espelhar(fem_desce, lado)
    adicionar(f"arco-reflexo-patelar__{lado}", tubo(a, 0.0007, segmentos=6, n=60))
    adicionar(f"arco-reflexo-patelar__{lado}", tubo(e_, 0.0007, segmentos=6, n=60))
    adicionar(f"arco-reflexo-patelar__{lado}", esfera(espelhar([medula_em(Y_LOMBAR + 0.006, 0.0025, 0.0)], lado)[0], 0.0018))
    impulso("arco-reflexo-patelar", lado, "aferente", a, 80)
    impulso("arco-reflexo-patelar", lado, "eferente", e_, 80)
marca("arco-reflexo-patelar", "fuso-muscular", FUSO)
marca("arco-reflexo-patelar", "sinapse-na-medula", medula_em(Y_LOMBAR + 0.006, 0.0025, 0.0))
marca("trato-corticospinal", "decussacao-das-piramides", [0.0, 1.486, 0.08])
marca("trato-corticospinal", "capsula-interna", [0.018, 1.574, 0.098])
marca("via-coluna-dorsal-lemnisco-medial", "decussacao-sensitiva", [0.0, 1.494, 0.075])
marca("via-coluna-dorsal-lemnisco-medial", "talamo", [-0.015, 1.556, 0.084])
marca("trato-espinotalamico", "comissura-branca-anterior", medula_em(Y_LOMBAR + 0.008, 0.0, 0.001))
marca("nervo-laringeo-recorrente", "sulco-traqueoesofagico", [0.011, 1.4, 0.098])
marca("plexo-celiaco", "ganglio-celiaco", CELIACO, False)
json.dump(IMPULSOS, open(sys.argv[8], "w"), separators=(",", ":"))

# ---------------------------------------------------------------- saída

def montar(entrada, saida, fator_segmentos=1.0):
    base = trimesh.load(entrada)
    cena = trimesh.Scene()
    for nome, g in base.geometry.items():
        cena.add_geometry(g, node_name=nome, geom_name=nome)
    total = 0
    for no, malhas in sorted(PECAS.items()):
        m = trimesh.util.concatenate(malhas)
        total += len(m.faces)
        cena.add_geometry(m, node_name=no, geom_name=no)
    cena.export(saida)
    return total


# ---------------------------------------------------------------- marcadores dos nervos

marca("medula-espinal", "intumescencia-cervical", ponto_da_medula(1.40), False)
marca("medula-espinal", "intumescencia-lombossacral", ponto_da_medula(1.07), False)
marca("medula-espinal", "cone-medular", c_med[-1], False)
marca("plexo-braquial", "raizes", SAIDA[("c7", "E")])
marca("plexo-braquial", "troncos", [0.055, 1.385, 0.082])
marca("plexo-braquial", "fasciculos", AXILA)
marca("nervo-mediano", "tunel-do-carpo", tunel)
marca("nervo-mediano", "fossa-cubital", (ep_lat + ep_med) / 2 + [0, 0, 0.032])
marca("nervo-ulnar", "sulco-do-nervo-ulnar", sulco_uln + [0, 0, -0.004])
marca("nervo-ulnar", "canal-de-guyon", pisi + [0.006, 0.006, 0.0])
marca("nervo-radial", "sulco-do-nervo-radial", sulco_rad + [0.004, 0, -0.006])
marca("nervo-axilar", "espaco-quadrangular", [0.175, 1.282, 0.042])
marca("nervo-fibular-comum", "colo-da-fibula", colo_fib + [0.007, 0, 0.0])
marca("nervo-isquiatico", "forame-isquiatico-maior", SP)
marca("nervo-isquiatico", "divisao-na-fossa-poplitea", APICE_POP)
marca("nervo-tibial", "tunel-do-tarso", mal_med + [0.0, 0.0, -0.022])
marca("nervo-femoral", "trigono-femoral", lig_ing + [0.004, -0.03, 0.0])
marca("nervo-facial", "forame-estilomastoideo", for_est)
marca("nervo-facial", "meato-acustico-interno", MAI)
marca("nervo-vestibulococlear", "meato-acustico-interno", MAI)
marca("nervo-trigemeo", "ganglio-trigeminal", GANGLIO_V)
marca("nervo-mandibular", "forame-da-mandibula", for_mand)
marca("nervo-mandibular", "forame-mentual", for_ment)
marca("nervo-maxilar", "forame-infraorbital", inf_orb)
marca("nervo-oftalmico", "incisura-supraorbital", mk("osso-frontal", "incisura-supraorbital", "E"))
marca("nervo-vago", "forame-jugular", FJ)
marca("nervo-glossofaringeo", "forame-jugular", FJ)
marca("nervo-acessorio", "forame-jugular", FJ)
marca("nervo-hipoglosso", "canal-do-hipoglosso", cond + [0.003, 0.006, 0.0])
marca("tronco-simpatico", "ganglio-cervical-superior", [0.024, 1.467, 0.098])
c7 = mk("vertebra-c7", "corpo-vertebral")
marca("tronco-simpatico", "ganglio-estrelado", [0.02, c7[1] - 0.01, c7[2] - 0.012])
json.dump(MK, open(sys.argv[7], "w"), ensure_ascii=False)

t = montar(sys.argv[3], sys.argv[5])
montar(sys.argv[4], sys.argv[6])
print(len(PECAS), "peças esquemáticas,", t, "triângulos")
print(sorted({k.split("__")[0] for k in PECAS}))
