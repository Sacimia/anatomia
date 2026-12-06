"""Gera a pele feminina do atlas a partir da pele (masculina) do BodyParts3D.

O BodyParts3D é um corpo masculino e a malha da pele tem lâminas internas e
arestas defeituosas, o que impede editar a malha diretamente. Por isso o corpo
é refeito como campo de distância com sinal (SDF):

1. a pele é voxelizada (2,5 mm) e preenchida a partir de fora, o que descarta
   as lâminas internas;
2. no campo de distância: a genitália externa masculina é retirada; monte do
   púbis, lábios maiores e rima do pudendo são somados com fusão suave
   (smooth min); as mamas também (elipsoides inclinados, polo inferior mais
   cheio), com aréola e papila;
3. marching cubes + simplificação (≈ 95 mil faces) + suavização de Taubin;
4. cintura mais estreita e quadril mais largo (escala lateral só no tronco,
   sem mexer nos braços).

Os pontos usados pelas malhas internas da vulva e das mamas
(genital_feminino.py) ficam em REFERENCIAS, para as duas coisas casarem.

Uso: python3 corpo_feminino.py <tegumentar.glb> <saida-tegumentar.glb>
"""

import sys

import fast_simplification
import numpy as np
import trimesh
from scipy import ndimage
from skimage import measure

PASSO = 0.0025  # m por voxel

# (metros, Y para cima, +Z anterior, direita do corpo em −X); lado esquerdo (+X)
REFERENCIAS = {
    "mama": dict(centro=(0.097, 1.163, 0.198), raios=(0.058, 0.056, 0.046)),
    "papila": (0.104, 1.150, 0.0),  # z é medido sobre a pele nova
    "monte": dict(centro=(0.0, 0.816, 0.150), raios=(0.050, 0.030, 0.031)),
    # lábio maior: da comissura anterior à posterior (lado esquerdo)
    "labio_maior": [(0.0105, 0.797, 0.158), (0.012, 0.780, 0.146), (0.0125, 0.760, 0.128), (0.0105, 0.742, 0.105)],
}

# meia largura do tronco até o vão entre tronco e braço (medida na pele)
VAO_Y = np.array([0.66, 0.70, 0.74, 0.78, 0.82, 0.86, 0.90, 0.94, 0.98, 1.02, 1.06, 1.10, 1.14])
VAO_X = np.array([0.19, 0.19, 0.195, 0.19, 0.19, 0.188, 0.178, 0.165, 0.162, 0.158, 0.156, 0.158, 0.17])


def suave(a, b, x):
    """smoothstep de a até b (aceita a > b)."""
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def smin(a, b, k):
    """União suave de dois campos de distância."""
    h = np.clip(k - np.abs(a - b), 0, None) / k
    return np.minimum(a, b) - h * h * k / 4


def smax(a, b, k):
    return -smin(-a, -b, k)


def elipsoide(X, Y, Z, centro, raios, rot=None):
    p = [X - centro[0], Y - centro[1], Z - centro[2]]
    if rot is not None:
        p = [rot[i, 0] * p[0] + rot[i, 1] * p[1] + rot[i, 2] * p[2] for i in range(3)]
    q = np.sqrt((p[0] / raios[0]) ** 2 + (p[1] / raios[1]) ** 2 + (p[2] / raios[2]) ** 2)
    return (q - 1) * min(raios)


def capsula(X, Y, Z, a, b, r):
    a, b = np.asarray(a), np.asarray(b)
    ab = b - a
    t = ((X - a[0]) * ab[0] + (Y - a[1]) * ab[1] + (Z - a[2]) * ab[2]) / (ab @ ab)
    t = np.clip(t, 0, 1)
    return np.sqrt((X - a[0] - t * ab[0]) ** 2 + (Y - a[1] - t * ab[1]) ** 2 + (Z - a[2] - t * ab[2]) ** 2) - r


def campo_da_pele(pele):
    """SDF (positivo fora) da pele voxelizada e preenchida."""
    # casca: pontos densos sobre a superfície marcam os voxels
    pts, _ = trimesh.sample.sample_surface(pele, int(pele.area / (PASSO * 0.35) ** 2), seed=1)
    pts = np.vstack([pts, pele.vertices])
    origem = pts.min(0) - 6 * PASSO
    idx = np.floor((pts - origem) / PASSO + 0.5).astype(int)
    forma = idx.max(0) + 7
    casca = np.zeros(forma, bool)
    casca[idx[:, 0], idx[:, 1], idx[:, 2]] = True
    # engrossa a casca para não vazar no preenchimento (vizinhança de 6) e
    # depois devolve a espessura
    grossa = ndimage.binary_dilation(casca, iterations=1)
    solido = ndimage.binary_fill_holes(grossa)
    solido = ndimage.binary_erosion(solido, iterations=1)
    print("voxels:", casca.shape, "sólido:", int(solido.sum()))
    fora = ndimage.distance_transform_edt(~solido)
    dentro = ndimage.distance_transform_edt(solido)
    sdf = ((fora - dentro) * PASSO).astype(np.float32)
    sdf -= PASSO * 0.5  # a superfície fica entre os voxels
    sdf = ndimage.gaussian_filter(sdf, 1.0)  # tira os degraus dos voxels
    return sdf, origem


def editar(sdf, origem):
    nx, ny, nz = sdf.shape
    X = (origem[0] + np.arange(nx) * PASSO)[:, None, None].astype(np.float32)
    Y = (origem[1] + np.arange(ny) * PASSO)[None, :, None].astype(np.float32)
    Z = (origem[2] + np.arange(nz) * PASSO)[None, None, :].astype(np.float32)

    def janela(x0, x1, y0, y1, z0, z1):
        ix = slice(max(0, int((x0 - origem[0]) / PASSO)), min(nx, int((x1 - origem[0]) / PASSO) + 1))
        iy = slice(max(0, int((y0 - origem[1]) / PASSO)), min(ny, int((y1 - origem[1]) / PASSO) + 1))
        iz = slice(max(0, int((z0 - origem[2]) / PASSO)), min(nz, int((z1 - origem[2]) / PASSO) + 1))
        return (ix, iy, iz), X[ix], Y[:, iy], Z[:, :, iz]

    # ---------------- genitália: retira pênis e escroto
    (j, x, y, z) = janela(-0.08, 0.08, 0.64, 0.86, 0.0, 0.25)
    s = sdf[j]
    # volume proibido: na frente do perfil do púbis ao períneo (medido na pele
    # vizinha) e, entre as coxas, abaixo do nível do períneo feminino
    z_lim = np.interp(
        y,
        [0.70, 0.725, 0.735, 0.745, 0.76, 0.78, 0.80, 0.815, 0.83],
        [0.40, 0.10, 0.09, 0.112, 0.135, 0.152, 0.164, 0.176, 0.40],
    )
    z_lim = z_lim + 0.01 * suave(0.012, 0.04, np.abs(x))
    largura = 0.034 + 0.006 * suave(0.80, 0.765, y) - 0.012 * suave(0.75, 0.728, y)
    frente = np.maximum(np.abs(x) - largura, z_lim - z)
    largura_baixo = np.interp(y, [0.66, 0.70, 0.735], [0.004, 0.012, 0.024])
    baixo = np.maximum(np.maximum(np.abs(x) - largura_baixo, y - 0.733), 0.045 - z)
    # restos laterais do escroto, na frente da face medial das coxas
    escroto = np.maximum(np.maximum(np.abs(x) - (0.012 + 0.32 * (z - 0.075)), 0.075 - z), np.maximum(0.688 - y, y - 0.738))
    proibido = np.minimum(np.minimum(frente, baixo), escroto)  # < 0 dentro do volume proibido
    proibido = np.where(y > 0.684, proibido, 1.0)
    s = smax(s, -proibido, 0.012)
    # arredonda o corte, com peso suave (sem costura na borda da janela)
    peso = suave(0.06, 0.035, np.abs(x)) * suave(0.665, 0.69, y) * suave(0.83, 0.81, y) * suave(0.03, 0.05, z)
    s = s + (ndimage.gaussian_filter(s, 2.0) - s) * peso
    # ---------------- vulva
    m = REFERENCIAS["monte"]
    s = smin(s, elipsoide(x, y, z, m["centro"], m["raios"]), 0.016)
    labios = None
    for lado in (1, -1):
        pts = [np.array([lado * p[0], p[1], p[2]]) for p in REFERENCIAS["labio_maior"]]
        raios = [0.0085, 0.0105, 0.011, 0.0085]
        for a, b, ra, rb in zip(pts[:-1], pts[1:], raios[:-1], raios[1:]):
            c = capsula(x, y, z, a, b, (ra + rb) / 2)
            labios = c if labios is None else smin(labios, c, 0.004)
    s = smin(s, labios, 0.008)
    # rima do pudendo: fenda estreita entre os lábios maiores
    fenda = np.maximum(np.abs(x) - 0.0022, np.maximum(0.738 - y, y - 0.793))
    fenda = np.maximum(fenda, 0.117 - z + (y - 0.738) * 0.6)
    s = smax(s, -fenda, 0.0035)
    sdf[j] = s

    # ---------------- mamas
    (j, x, y, z) = janela(-0.2, 0.2, 1.03, 1.30, 0.08, 0.32)
    s = sdf[j]
    mama = REFERENCIAS["mama"]
    for lado in (1, -1):
        cx, cy, cz = mama["centro"]
        # aponta um pouco para fora e para baixo
        ang_y = np.radians(-14 * lado)
        ang_x = np.radians(8)
        ry = np.array([[np.cos(ang_y), 0, -np.sin(ang_y)], [0, 1, 0], [np.sin(ang_y), 0, np.cos(ang_y)]])
        rx = np.array([[1, 0, 0], [0, np.cos(ang_x), -np.sin(ang_x)], [0, np.sin(ang_x), np.cos(ang_x)]])
        rot = rx @ ry
        e = elipsoide(x, y, z, (lado * cx, cy, cz), mama["raios"], rot)
        # polo inferior mais cheio: segunda elipsoide um pouco abaixo
        e2 = elipsoide(x, y, z, (lado * (cx + 0.004), cy - 0.014, cz - 0.004), (0.054, 0.046, 0.044), rot)
        e = smin(e, e2, 0.01)
        s = smin(s, e, 0.03)
    sdf[j] = s
    return sdf


def papilas(V, F):
    """Aréola e papila mamária: pequeno relevo ao longo da normal."""
    N = trimesh.Trimesh(V, F, process=False).vertex_normals
    px, py, _ = REFERENCIAS["papila"]
    r = np.hypot(np.abs(V[:, 0]) - px, V[:, 1] - py)
    frente = V[:, 2] > 0.2
    d = 0.0012 * np.exp(-((r / 0.019) ** 4)) + 0.004 * np.exp(-((r / 0.0055) ** 2))
    return V + N * (d * frente)[:, None]


def cintura_quadril(V):
    x, y = V[:, 0], V[:, 1]
    vao = np.interp(y, VAO_Y, VAO_X)
    no_tronco = suave(vao + 0.004, vao - 0.012, np.abs(x)) * (y > 0.55) * (y < 1.16)
    quadril = 0.075 * np.exp(-(((y - 0.84) / 0.08) ** 2))
    cintura = -0.07 * np.exp(-(((y - 1.04) / 0.05) ** 2))
    fator = 1 + (quadril + cintura) * no_tronco * suave(0.02, 0.09, np.abs(x))
    V = V.copy()
    V[:, 0] = x * fator
    # nádegas um pouco mais projetadas
    nad = 0.01 * np.exp(-(((y - 0.83) / 0.06) ** 2)) * (V[:, 2] < 0.03) * no_tronco
    V[:, 2] -= nad
    return V


def main():
    cena = trimesh.load(sys.argv[1])
    pele = cena.geometry[cena.graph["pele"][1]]
    sdf, origem = campo_da_pele(pele)
    sdf = editar(sdf, origem)
    verts, faces, _, _ = measure.marching_cubes(sdf, 0.0, step_size=1)
    verts = verts * PASSO + origem
    print("marching cubes:", len(faces), "faces")
    v2, f2 = fast_simplification.simplify(
        verts.astype(np.float32), faces.astype(np.int64), target_reduction=1 - 95000 / len(faces)
    )
    malha = trimesh.Trimesh(v2, f2, process=True)
    malha = max(malha.split(only_watertight=False), key=lambda m: len(m.faces))  # descarta bolhas
    trimesh.smoothing.filter_taubin(malha, lamb=0.5, nu=0.53, iterations=8)
    V = papilas(np.array(malha.vertices), np.array(malha.faces))
    V = cintura_quadril(V)
    fem = trimesh.Trimesh(V, malha.faces, process=True)
    trimesh.repair.fix_normals(fem)
    print("pele feminina:", len(fem.faces), "faces, fechada:", fem.is_watertight)
    nova = trimesh.Scene()
    for no in cena.graph.nodes_geometry:
        g = cena.geometry[cena.graph[no][1]]
        nova.add_geometry(g, node_name=no, geom_name=no)
    nova.add_geometry(fem, node_name="pele-feminina", geom_name="pele-feminina")
    nova.export(sys.argv[2])
    px, py, _ = REFERENCIAS["papila"]
    m = np.hypot(V[:, 0] - px, V[:, 1] - py) < 0.004
    print("ápice da papila E:", [px, py, round(float(V[m, 2].max()), 4)])


if __name__ == "__main__":
    main()
