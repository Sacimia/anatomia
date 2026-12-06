"""Reconstrói os modelos dos ÓRGÃOS (respiratório, digestório, endócrino e
linfático) com mais detalhe e acrescenta o que o BodyParts3D não tem.

1. Malhas reais com mais triângulos e suavização de Taubin (sem facetas):
   - pulmões separados em lobos;
   - dentes agrupados por tipo (incisivos, caninos, pré-molares, molares);
   - colo dividido em ceco/ascendente, transverso, descendente e sigmoide,
     com as tênias à parte;
   - a "laringe" do modelo vira a cartilagem tireóidea.
2. Órgãos esquemáticos: seios paranasais, faringe, cartilagens da laringe e
   pregas vocais, pleura, língua, glândulas salivares, vias biliares, omento
   maior, tireoide, paratireoides, tonsilas, ducto torácico e linfonodos.

Uso:
  python3 orgaos.py <pasta-stl> <catalogo.json> <esqueletico.glb> <saida-dir>
"""
import json
import sys
from collections import defaultdict
from pathlib import Path

import numpy as np
import trimesh

sys.path.insert(0, str(Path(__file__).parent))
from gerar_modelos import MM_PARA_M, ROTACAO, arquivo_stl, simplificar  # noqa: E402
from malhas import _varrer, anel, curva, disco, elipsoide, espelhar_malha, normalizar, tubo  # noqa: E402

PASTA = Path(sys.argv[1])
CAT = json.load(open(sys.argv[2]))
OSSOS = {n: np.asarray(g.vertices) for n, g in trimesh.load(sys.argv[3]).geometry.items()}
SAIDA = Path(sys.argv[4])
SAIDA.mkdir(parents=True, exist_ok=True)

SISTEMAS = ("respiratorio", "digestorio", "endocrino")

# ------------------------------------------------------------ 1. malhas reais
LOBOS = {
    "upper lobe of right lung": "lobo-superior-direito",
    "middle lobe of right lung": "lobo-medio-direito",
    "lower lobe of right lung": "lobo-inferior-direito",
    "upper lobe of left lung": "lobo-superior-esquerdo",
    "lower lobe of left lung": "lobo-inferior-esquerdo",
}


def chave_do_item(it):
    nome = it["nome_en"].lower()
    for k, v in LOBOS.items():
        if nome == k:
            return v, ""
    if it["chave"] == "dentes":
        for tipo, no in (("premolar", "dentes-pre-molares"), ("molar", "dentes-molares"),
                         ("canine", "dentes-caninos"), ("incisor", "dentes-incisivos")):
            if tipo in nome:
                return no, it["lado"]
    if it["chave"] == "colo":
        return ("tenias-do-colo" if "taenia" in nome else "colo"), ""
    if it["chave"] == "laringe":
        return "cartilagem-tireoidea", ""
    return it["chave"], it["lado"]


grupos = {s: defaultdict(list) for s in SISTEMAS}
for it in CAT:
    if it["sistema"] in SISTEMAS:
        k, lado = chave_do_item(it)
        no = k + (f"__{lado}" if lado else "")
        if it["arquivo"] not in grupos[it["sistema"]][no]:
            grupos[it["sistema"]][no].append(it["arquivo"])

DUROS = ("dentes", "cartilagem", "traqueia", "bronquios", "cartilagens")


def carregar(arquivos, alvo_frac, minimo, maximo, suavizar=True):
    partes = [trimesh.load(arquivo_stl(PASTA, a), force="mesh") for a in arquivos]
    m = trimesh.util.concatenate(partes)
    m.merge_vertices()
    alvo = int(np.clip(len(m.faces) * alvo_frac, minimo, maximo))
    m = simplificar(m, alvo)
    m.vertices = (m.vertices @ ROTACAO.T) * MM_PARA_M
    if suavizar:
        trimesh.smoothing.filter_taubin(m, lamb=0.5, nu=-0.53, iterations=6)
    m.fix_normals()
    return m




# ------------------------------------------------------------ formas orgânicas
FASES = np.random.default_rng(11).uniform(0, 2 * np.pi, (6, 3))
FREQS = np.random.default_rng(12).normal(0, 1, (6, 3))


def organico(m, amp, freq):
    """Deforma a malha ao longo das normais com um ruído suave (tira o aspecto de 'bola')."""
    m = m.copy()
    v = m.vertices
    d = np.zeros(len(v))
    for k in range(6):
        d += np.sin((v * freq) @ FREQS[k] + FASES[k].sum()) / (k + 1)
    m.vertices = v + m.vertex_normals * (d / 2.45 * amp)[:, None]
    trimesh.smoothing.filter_taubin(m, iterations=3)
    m.fix_normals()
    return m


def loft(pontos, larguras, alturas, ref=(0, 1, 0), n=40, seg=20):
    """Volume com seções elípticas variando ao longo de uma curva (órgãos alongados)."""
    c = curva(pontos, n)
    t = np.linspace(0, 1, len(c))
    k = np.linspace(0, 1, len(larguras))
    rx = np.interp(t, k, larguras)
    ry = np.interp(t, k, alturas)
    m = _varrer(c, rx, ry, seg, ref=np.asarray(ref, float))
    m = m.subdivide()
    trimesh.smoothing.filter_taubin(m, iterations=10)
    m.fix_normals()
    return m

CENAS = {s: {} for s in SISTEMAS}
for s in SISTEMAS:
    for no, arquivos in grupos[s].items():
        duro = no.startswith(DUROS)
        if no.startswith("dentes"):
            m = carregar(arquivos, 0.12, 1500, 8000, suavizar=False)
        elif no in ("colo", "jejuno-e-ileo"):
            m = carregar(arquivos, 0.25, 6000, 26000)
        else:
            m = carregar(arquivos, 0.3, 2500, 16000, suavizar=not duro)
        CENAS[s][no] = [m]
    print(s, "reais:", sorted(CENAS[s]))

# colo dividido em segmentos pela posição de cada triângulo
colo = CENAS["digestorio"].pop("colo")[0]
c = colo.triangles_center
y_transv = 1.035
seg = np.full(len(c), "colo-transverso", dtype=object)
seg[(c[:, 0] < -0.035) & (c[:, 1] < y_transv)] = "colo-ascendente"
seg[(c[:, 0] < -0.035) & (c[:, 1] < 0.925)] = "ceco"
seg[(c[:, 0] > 0.04) & (c[:, 1] < y_transv)] = "colo-descendente"
seg[(c[:, 1] < 0.93) & (c[:, 0] > -0.035)] = "colo-sigmoide"
for nome in set(seg):
    parte = colo.submesh([np.where(seg == nome)[0]], append=True)
    parte.fix_normals()
    CENAS["digestorio"][nome] = [parte]
print("colo:", {n: int((seg == n).sum()) for n in set(seg)})


def add(s, no, malha, par=False):
    if par:
        CENAS[s].setdefault(f"{no}__E", []).append(malha)
        CENAS[s].setdefault(f"{no}__D", []).append(espelhar_malha(malha))
    else:
        CENAS[s].setdefault(no, []).append(malha)


def V(s, no):
    return np.vstack([np.asarray(m.vertices) for m in CENAS[s][no]])


MK = {}


def marca(ficha, chave, p, par=False):
    p = [round(float(v), 4) for v in p]
    MK.setdefault(ficha, {})[chave] = {"D": [-p[0], p[1], p[2]], "E": p} if par else {"": p}


# ------------------------------------------------------------ 2. respiratório esquemático
# seios paranasais (espaços de ar: translúcidos no atlas)
for sx in (1, -1):
    add("respiratorio", "seios-paranasais", elipsoide([sx * 0.024, 1.508, 0.162], (0.011, 0.015, 0.017)))  # maxilar
    add("respiratorio", "seios-paranasais", elipsoide([sx * 0.011, 1.578, 0.172], (0.010, 0.009, 0.005)))  # frontal
    for dy, dz in ((0, 0), (0.007, -0.008), (-0.006, -0.012), (0.004, 0.009)):
        add("respiratorio", "seios-paranasais", elipsoide([sx * 0.011, 1.53 + dy, 0.152 + dz], (0.004, 0.005, 0.005), subdiv=2))  # etmoidais
add("respiratorio", "seios-paranasais", elipsoide([0.0, 1.533, 0.128], (0.011, 0.008, 0.009)))  # esfenoidal
marca("seios-paranasais", "seio-maxilar", [0.024, 1.508, 0.176], True)
marca("seios-paranasais", "seio-frontal", [0.011, 1.578, 0.176], True)
marca("seios-paranasais", "seio-esfenoidal", [0.0, 1.533, 0.128])

# laringe: tireóidea (real) + cricoide, epiglote, aritenoides e pregas vocais
tir = V("respiratorio", "cartilagem-tireoidea")
y_tir = tir[:, 1].min()
traq = V("respiratorio", "traqueia")
topo_traq = traq[traq[:, 1] > traq[:, 1].max() - 0.006].mean(0)
cri_c = np.array([0.0, y_tir - 0.004, topo_traq[2] + 0.001])
cric = trimesh.util.concatenate([
    anel(cri_c + [0, 0.002, 0.004], [0, 1, 0.25], 0.0115, 0.0022, achatar=1.4),
    disco(cri_c + [0, 0.006, -0.009], [0, 0, 1], 0.009, 0.003, escala=(1.0, 1.2)),  # lâmina posterior
])
add("respiratorio", "cartilagem-cricoide", cric)
ang_tir = tir[np.argmax(tir[:, 2])]
epi_base = np.array([0.0, ang_tir[1] + 0.002, ang_tir[2] - 0.008])
epi = elipsoide(epi_base + [0, 0.011, -0.006], (0.0068, 0.0105, 0.0015), eixo=None)
epi.apply_transform(trimesh.transformations.rotation_matrix(np.radians(-25), [1, 0, 0], epi_base))
add("respiratorio", "epiglote", epi)
ari = []
for sx in (1, -1):
    p0 = cri_c + [sx * 0.0055, 0.009, -0.009]
    a = trimesh.creation.cone(radius=0.0032, height=0.008, sections=10)
    a.apply_translation(p0)
    add("respiratorio", "cartilagens-aritenoides", a)
    ari.append(p0)
    prega = tubo([ang_tir + [sx * 0.0015, -0.004, -0.004], (ang_tir + p0) / 2 + [sx * 0.004, -0.001, 0], p0 + [0, 0.001, 0.002]], 0.0016, 0.0012, segmentos=8, n=10)
    add("respiratorio", "pregas-vocais", prega)
marca("pregas-vocais", "rima-da-glote", (ang_tir + ari[0]) / 2 + [0, -0.002, 0])
marca("epiglote", "ponta-da-epiglote", epi_base + [0, 0.026, -0.012])

# pleura: casca um pouco maior que cada pulmão
for lado, nos in (("D", ["lobo-superior-direito", "lobo-medio-direito", "lobo-inferior-direito"]),
                  ("E", ["lobo-superior-esquerdo", "lobo-inferior-esquerdo"])):
    pul = trimesh.util.concatenate([m for n in nos for m in CENAS["respiratorio"][n]])
    # casca convexa subdividida e "encolhida" até 4 mm da superfície do pulmão
    # (assim acompanha também a face medial côncava)
    casca = simplificar(trimesh.convex.convex_hull(pul.vertices), 2500).subdivide()
    from scipy.spatial import cKDTree
    q2 = pul.vertices[cKDTree(pul.vertices).query(casca.vertices)[1]]
    d = casca.vertices - q2
    casca.vertices = q2 + np.array([normalizar(v) if np.linalg.norm(v) > 1e-6 else normalizar(v + 1e-6) for v in d]) * 0.004
    trimesh.smoothing.filter_taubin(casca, iterations=4)
    casca.fix_normals()
    CENAS["respiratorio"][f"pleura__{lado}"] = [casca]

# ------------------------------------------------------------ 3. digestório esquemático
add("digestorio", "faringe", tubo([[0.0, 1.528, 0.112], [0.0, 1.512, 0.106], [0.0, 1.49, 0.104], [0.0, 1.468, 0.102], [0.0, 1.448, 0.098], [0.0, 1.43, 0.094], [0.002, 1.415, 0.094]], 0.0125, 0.008, segmentos=18, n=30))
marca("faringe", "parte-nasal", [0.0, 1.522, 0.118])
marca("faringe", "parte-oral", [0.0, 1.47, 0.114])
marca("faringe", "parte-laringea", [0.0, 1.432, 0.104])

lingua = loft([[0.0, 1.447, 0.117], [0.0, 1.456, 0.13], [0.0, 1.463, 0.148], [0.0, 1.465, 0.164], [0.0, 1.462, 0.179]],
             [0.015, 0.0195, 0.0205, 0.0165, 0.007], [0.012, 0.0115, 0.0088, 0.0065, 0.003], ref=(0, 1, 0))
# sulco mediano no dorso
v = lingua.vertices.copy()
topo = v[:, 1] > np.interp(v[:, 2], [0.117, 0.179], [1.452, 1.462])
v[topo, 1] -= 0.0012 * np.exp(-(v[topo, 0] / 0.0025) ** 2)
lingua.vertices = v
lingua = organico(lingua, 0.0005, 900)
add("digestorio", "lingua", lingua)
marca("lingua", "apice", [0.0, 1.466, 0.178])
marca("lingua", "raiz", [0.0, 1.452, 0.118])

paro = loft([[0.046, 1.512, 0.106], [0.049, 1.497, 0.11], [0.048, 1.482, 0.114], [0.043, 1.468, 0.118]],
            [0.006, 0.0085, 0.008, 0.005], [0.011, 0.014, 0.012, 0.007], ref=(1, 0, 0))
paro = trimesh.util.concatenate([organico(paro, 0.0009, 420), elipsoide([0.045, 1.484, 0.126], (0.005, 0.007, 0.006)),
                                 tubo([[0.046, 1.484, 0.128], [0.048, 1.482, 0.145], [0.038, 1.481, 0.162]], 0.0011, segmentos=8, n=10)])
add("digestorio", "glandula-parotida", paro, par=True)
add("digestorio", "glandula-submandibular", organico(elipsoide([0.034, 1.447, 0.135], (0.0075, 0.0078, 0.012), eixo=[0.3, 0, 1]), 0.0008, 500), par=True)
add("digestorio", "glandula-sublingual", organico(elipsoide([0.012, 1.452, 0.162], (0.0035, 0.0032, 0.012), eixo=[0.15, 0, 1]), 0.0004, 700), par=True)
marca("glandula-parotida", "ducto-parotideo", [0.038, 1.481, 0.162], True)

# vias biliares
ves = V("digestorio", "vesicula-biliar")
colo_ves = ves[np.argmax(ves[:, 1])]
fig = V("digestorio", "figado")
porta = np.array([-0.028, 1.108, 0.118])
duo = V("digestorio", "duodeno")
papila = duo[(duo[:, 0] < -0.04)].mean(0) + np.array([0.004, -0.004, -0.004])
juncao = np.array([-0.036, 1.088, 0.124])
add("digestorio", "vias-biliares", tubo([porta + [-0.008, 0.004, 0], porta, juncao], 0.0022, n=10))
add("digestorio", "vias-biliares", tubo([porta + [0.01, 0.003, 0.002], porta], 0.0018, n=6))
add("digestorio", "vias-biliares", tubo([colo_ves, (colo_ves + juncao) / 2 + [0.002, 0.003, 0], juncao], 0.0016, n=10))
add("digestorio", "vias-biliares", tubo([juncao, [-0.04, 1.07, 0.12], [-0.046, 1.055, 0.122], papila], 0.0025, 0.0022, n=16))
marca("vias-biliares", "ducto-coledoco", [-0.042, 1.068, 0.122])
marca("vias-biliares", "papila-maior-do-duodeno", papila)

# omento maior: avental da curvatura maior do estômago sobre as alças
jej = V("digestorio", "jejuno-e-ileo")
xs = np.linspace(-0.09, 0.1, 16)
ys = np.linspace(1.075, 0.9, 12)
vs, fs = [], []
for j, y in enumerate(ys):
    for i, x in enumerate(xs):
        frente = jej[(np.abs(jej[:, 0] - x) < 0.015) & (np.abs(jej[:, 1] - y) < 0.015)]
        z = (frente[:, 2].max() + 0.006) if len(frente) else 0.19
        vs.append([x, y, z])
for j in range(len(ys) - 1):
    for i in range(len(xs) - 1):
        a = j * len(xs) + i
        fs += [[a, a + len(xs), a + 1], [a + 1, a + len(xs), a + len(xs) + 1]]
om = trimesh.Trimesh(np.array(vs), np.array(fs))
trimesh.smoothing.filter_taubin(om, iterations=6)
om = trimesh.util.concatenate([om, trimesh.Trimesh(om.vertices - [0, 0, 0.0012], om.faces[:, ::-1])])
add("digestorio", "omento-maior", om)

# ------------------------------------------------------------ 4. endócrino e linfático esquemáticos
y_t = topo_traq[1] - 0.016
zt = topo_traq[2]
for sx in (1, -1):
    # lobo em pirâmide: polo superior fino, base larga, abraçando a traqueia
    lobo = loft([[sx * 0.0115, y_t + 0.021, zt + 0.004], [sx * 0.0148, y_t + 0.008, zt + 0.003], [sx * 0.0165, y_t - 0.006, zt + 0.002], [sx * 0.0155, y_t - 0.017, zt + 0.003]],
                [0.0022, 0.0062, 0.0078, 0.0045], [0.0028, 0.0085, 0.0105, 0.006], ref=(0, 0, 1))
    v = lobo.vertices.copy()
    dist = np.hypot(v[:, 0], v[:, 2] - zt)  # afasta do eixo da traqueia: face medial côncava
    v[:, 0] += sx * np.clip(0.0135 - dist, 0, None) * 0.8
    lobo.vertices = v
    add("endocrino", "glandula-tireoide", organico(lobo, 0.0005, 600))
    for dy in (0.012, -0.012):
        add("endocrino", "glandulas-paratireoides", organico(elipsoide([sx * 0.0162, y_t + dy, zt - 0.0072], (0.0024, 0.003, 0.0016), subdiv=3), 0.0002, 1500))
istmo = loft([[-0.011, y_t - 0.006, zt + 0.0095], [0.0, y_t - 0.004, zt + 0.0135], [0.011, y_t - 0.006, zt + 0.0095]],
             [0.0045, 0.0055, 0.0045], [0.0028, 0.0025, 0.0028], ref=(0, 1, 0))
add("endocrino", "glandula-tireoide", organico(istmo, 0.0003, 800))
marca("glandula-tireoide", "istmo", [0.0, y_t - 0.004, topo_traq[2] + 0.015])
marca("glandula-tireoide", "lobo", [0.022, y_t, topo_traq[2] + 0.006], True)

for sx in (1, -1):
    add("endocrino", "tonsilas", organico(elipsoide([sx * 0.0125, 1.47, 0.116], (0.003, 0.007, 0.004), subdiv=3), 0.0004, 1500))  # palatinas
add("endocrino", "tonsilas", elipsoide([0.0, 1.526, 0.114], (0.008, 0.003, 0.006), subdiv=2))  # faríngea
add("endocrino", "tonsilas", elipsoide([0.0, 1.452, 0.12], (0.012, 0.0025, 0.004), subdiv=2))  # lingual

CIST = np.array([-0.004, 1.055, 0.072])
ducto = [CIST + [0, -0.012, 0.002], CIST, [-0.006, 1.1, 0.072], [-0.007, 1.16, 0.074], [-0.005, 1.22, 0.075], [0.004, 1.27, 0.08], [0.012, 1.31, 0.086], [0.018, 1.345, 0.092], [0.026, 1.365, 0.1], [0.028, 1.358, 0.11], [0.024, 1.35, 0.114]]
add("endocrino", "ducto-toracico", tubo(ducto, 0.0016, 0.0019, n=60, segmentos=8))
add("endocrino", "ducto-toracico", elipsoide(CIST, (0.0045, 0.012, 0.0045)))
marca("ducto-toracico", "cisterna-do-quilo", CIST)
marca("ducto-toracico", "angulo-venoso-esquerdo", [0.024, 1.35, 0.114])

rng = np.random.default_rng(7)


def cacho(s, no, centro, espalhar, n, r, par=True):
    for _ in range(n):
        p = np.asarray(centro) + rng.normal(0, 1, 3) * espalhar
        add(s, no, elipsoide(p, (r, r * 1.35, r * 0.9), eixo=rng.normal(0, 1, 3), subdiv=2), par=par)


for y in np.linspace(1.375, 1.46, 7):
    cacho("endocrino", "linfonodos-cervicais", [0.034, y, 0.108 - (y - 1.4) * 0.3], [0.006, 0.004, 0.006], 2, 0.0024)
cacho("endocrino", "linfonodos-axilares", [0.115, 1.29, 0.075], [0.012, 0.014, 0.012], 9, 0.003)
cacho("endocrino", "linfonodos-inguinais", [0.07, 0.83, 0.15], [0.014, 0.01, 0.006], 8, 0.0028)
cacho("endocrino", "linfonodos-toracicos", [0.0, 1.27, 0.085], [0.014, 0.02, 0.008], 12, 0.0026, par=False)
for y in np.linspace(0.97, 1.08, 6):
    cacho("endocrino", "linfonodos-abdominais", [0.0, y, 0.095], [0.016, 0.006, 0.005], 2, 0.0025, par=False)
cacho("endocrino", "linfonodos-abdominais", [0.02, 0.99, 0.15], [0.03, 0.03, 0.01], 14, 0.0022, par=False)  # mesentéricos


# ------------------------------------------------------------ marcadores nos órgãos reais
est = V("digestorio", "estomago")
eso = V("digestorio", "esofago")
cardia = est[np.argmin(np.linalg.norm(est - eso[np.argmin(eso[:, 1])], axis=1))]
duo_v = V("digestorio", "duodeno")
inicio_duo = duo_v[np.argmax(duo_v[:, 0] + duo_v[:, 1])]
piloro = est[np.argmin(np.linalg.norm(est - inicio_duo, axis=1))]
marca("estomago", "cardia", cardia)
marca("estomago", "fundo-gastrico", est[np.argmax(est[:, 1])])
marca("estomago", "curvatura-maior", est[np.argmax(est[:, 0] - est[:, 1] * 0.3)])
marca("estomago", "curvatura-menor", est[np.argmin(np.linalg.norm(est - (cardia + piloro) / 2 + [0.012, 0.0, 0.0], axis=1))])
marca("estomago", "piloro", piloro)
marca("duodeno", "parte-superior", inicio_duo)
marca("duodeno", "parte-descendente", duo_v[np.argmin(duo_v[:, 0])])
marca("duodeno", "parte-horizontal", duo_v[np.argmin(duo_v[:, 1])])
marca("duodeno", "papila-maior", papila)
fg = V("digestorio", "figado")
marca("figado", "lobo-direito", fg[np.argmin(fg[:, 0])] + [0.01, 0, 0])
marca("figado", "lobo-esquerdo", fg[np.argmax(fg[:, 0])] - [0.01, 0, 0])
marca("figado", "porta-do-figado", porta)
marca("figado", "fossa-da-vesicula", colo_ves)
pc = V("digestorio", "pancreas")
marca("pancreas", "cabeca", pc[np.argmin(pc[:, 0])])
marca("pancreas", "corpo", pc[np.argmin(np.abs(pc[:, 0] - 0.01))])
marca("pancreas", "cauda", pc[np.argmax(pc[:, 0])])
for no, ch in (("ceco", "ceco"), ("colo-ascendente", "flexura-direita"), ("colo-descendente", "flexura-esquerda")):
    vv = V("digestorio", no)
    p = vv[np.argmin(vv[:, 1])] if ch == "ceco" else vv[np.argmax(vv[:, 1])]
    marca(no, ch, p)
ap = V("digestorio", "apendice-vermiforme")
marca("apendice-vermiforme", "ponto-de-mcburney", ap[np.argmin(np.abs(ap[:, 0] + 0.05))])
for lado, nos in (("D", ["lobo-superior-direito", "lobo-medio-direito", "lobo-inferior-direito"]), ("E", ["lobo-superior-esquerdo", "lobo-inferior-esquerdo"])):
    pv = np.vstack([V("respiratorio", n) for n in nos])
    s_ = -1 if lado == "D" else 1
    hilo = pv[np.argmin(np.abs(pv[:, 0] - s_ * 0.03) + np.abs(pv[:, 1] - 1.25) * 2 + np.abs(pv[:, 2] - 0.09))]
    marca("pulmao-direito" if lado == "D" else "pulmao-esquerdo", "hilo", hilo)
    marca("pulmao-direito" if lado == "D" else "pulmao-esquerdo", "apice", pv[np.argmax(pv[:, 1])])
    marca("pulmao-direito" if lado == "D" else "pulmao-esquerdo", "base", pv[np.argmin(pv[:, 1] - pv[:, 2] * 0.2)])
bq = V("respiratorio", "traqueia")
marca("traqueia", "carina", bq[np.argmin(bq[:, 1])])

# ------------------------------------------------------------ saída
for s in SISTEMAS:
    cena = trimesh.Scene()
    tri = 0
    for no, malhas in sorted(CENAS[s].items()):
        m = trimesh.util.concatenate(malhas) if len(malhas) > 1 else malhas[0]
        tri += len(m.faces)
        cena.add_geometry(m, node_name=no, geom_name=no)
    cena.export(SAIDA / f"{s}.glb")
    print(s, len(CENAS[s]), "nós,", tri, "triângulos")
json.dump(MK, open(SAIDA / "marcadores-orgaos.json", "w"), ensure_ascii=False)
