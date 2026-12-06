"""Ferramentas de voxel para reconstruir malhas com interior.

O BodyParts3D tem superfícies com lâminas internas, buracos pequenos e
pedaços soltos. Para criar cavidades, camadas e estruturas internas é mais
seguro trabalhar com um campo de distância com sinal (SDF): a superfície é
voxelizada, preenchida a partir de fora e convertida em distância; formas
podem então ser somadas e subtraídas, e marching cubes devolve uma malha
fechada e limpa.
"""

import fast_simplification
import numpy as np
import trimesh
from scipy import ndimage
from skimage import measure


def campo(malhas, passo, margem=8, suavizar=0.8, engrossar=1):
    """SDF (positivo fora) de uma ou mais malhas. Devolve (sdf, origem).

    engrossar: voxels de dilatação antes do preenchimento (fecha orifícios até
    esse tamanho; depois a mesma erosão devolve a espessura)."""
    if isinstance(malhas, trimesh.Trimesh):
        malhas = [malhas]
    pts = []
    for m in malhas:
        n = int(m.area / (passo * 0.35) ** 2) + 1000
        p, _ = trimesh.sample.sample_surface(m, n, seed=1)
        pts += [p, m.vertices]
    pts = np.vstack(pts)
    origem = pts.min(0) - margem * passo
    idx = np.floor((pts - origem) / passo + 0.5).astype(int)
    forma = idx.max(0) + margem + 1
    casca = np.zeros(forma, bool)
    casca[idx[:, 0], idx[:, 1], idx[:, 2]] = True
    grossa = ndimage.binary_dilation(casca, iterations=engrossar)
    solido = ndimage.binary_fill_holes(grossa)
    solido = ndimage.binary_erosion(solido, iterations=engrossar)
    fora = ndimage.distance_transform_edt(~solido)
    dentro = ndimage.distance_transform_edt(solido)
    sdf = ((fora - dentro) * passo).astype(np.float32) - passo * 0.5
    if suavizar:
        sdf = ndimage.gaussian_filter(sdf, suavizar)
    return sdf, origem


def grade(sdf, origem, passo):
    """Coordenadas X, Y, Z (em broadcast) dos centros dos voxels."""
    nx, ny, nz = sdf.shape
    X = (origem[0] + np.arange(nx) * passo)[:, None, None].astype(np.float32)
    Y = (origem[1] + np.arange(ny) * passo)[None, :, None].astype(np.float32)
    Z = (origem[2] + np.arange(nz) * passo)[None, None, :].astype(np.float32)
    return X, Y, Z


def amostrar(sdf, origem, passo, pts):
    """Valor do campo em pontos quaisquer (interpolação trilinear)."""
    c = ((np.asarray(pts) - origem) / passo).T
    return ndimage.map_coordinates(sdf, c, order=1, mode="nearest")


def superficie(campo_, origem, passo, nivel=0.0, faces=None, taubin=6, minimo=200):
    """Isossuperfície do campo como malha simplificada e suavizada."""
    if campo_.min() > nivel or campo_.max() < nivel:
        return None
    v, f, _, _ = measure.marching_cubes(campo_, nivel)
    v = v * passo + origem
    if faces and len(f) > faces:
        v, f = fast_simplification.simplify(v.astype(np.float32), f.astype(np.int64), target_reduction=1 - faces / len(f))
    m = trimesh.Trimesh(v, f, process=True)
    partes = [p for p in m.split(only_watertight=False) if len(p.faces) >= minimo]
    if not partes:
        return None
    m = trimesh.util.concatenate(partes)
    if taubin:
        trimesh.smoothing.filter_taubin(m, lamb=0.5, nu=0.53, iterations=taubin)
    m.fix_normals()
    return m


def invertida(m):
    """Mesma superfície com as normais para dentro (vira cavidade)."""
    m = m.copy()
    m.faces = m.faces[:, ::-1]
    return m


def com_cor(m, cor):
    """Cor por vértice (multiplica a cor do material no atlas)."""
    m = m.copy()
    rgba = np.array([*[int(round(c * 255)) for c in cor], 255], np.uint8)
    m.visual = trimesh.visual.ColorVisuals(m, vertex_colors=np.tile(rgba, (len(m.vertices), 1)))
    return m


def juntar(externa, internas, cor_interna):
    """Superfície externa original (branca) + cavidades invertidas (coloridas)."""
    partes = [com_cor(externa, (1, 1, 1))]
    for i in internas:
        if i is not None:
            partes.append(com_cor(invertida(i), cor_interna))
    return trimesh.util.concatenate(partes)


def smin(a, b, k):
    h = np.clip(k - np.abs(a - b), 0, None) / k
    return np.minimum(a, b) - h * h * k / 4


def capsula(X, Y, Z, a, b, ra, rb=None):
    """Cápsula de raio variável entre a e b."""
    rb = ra if rb is None else rb
    a, b = np.asarray(a, float), np.asarray(b, float)
    ab = b - a
    t = ((X - a[0]) * ab[0] + (Y - a[1]) * ab[1] + (Z - a[2]) * ab[2]) / (ab @ ab)
    t = np.clip(t, 0, 1)
    d = np.sqrt((X - a[0] - t * ab[0]) ** 2 + (Y - a[1] - t * ab[1]) ** 2 + (Z - a[2] - t * ab[2]) ** 2)
    return d - (ra + (rb - ra) * t)


def cadeia(X, Y, Z, pontos, raios, k=0.004):
    """União suave de cápsulas ao longo de uma lista de pontos."""
    s = None
    for i in range(len(pontos) - 1):
        c = capsula(X, Y, Z, pontos[i], pontos[i + 1], raios[i], raios[i + 1])
        s = c if s is None else smin(s, c, k)
    return s


def ruido(X, Y, Z, freq, fase=0.0):
    """Soma de senos 3D (relevo de pregas), média ~0 e amplitude ~1."""
    F = np.array([[0.71, 0.53, 0.46], [-0.42, 0.81, 0.41], [0.36, -0.29, 0.89], [0.83, 0.12, -0.55]])
    s = 0
    for k, f in enumerate(F):
        s = s + np.sin((X * f[0] + Y * f[1] + Z * f[2]) * freq * (1 + 0.37 * k) + fase + k * 1.7) / (k + 1)
    return s / 1.6


def fechar_bordas(m):
    """Tampa cada borda aberta com um leque de triângulos até o centro dela."""
    try:
        contorno = m.outline()
    except Exception:
        return m
    V = [m.vertices]
    F = [m.faces]
    n = len(m.vertices)
    for ent in contorno.entities:
        idx = ent.points
        if len(idx) < 3:
            continue
        pts = contorno.vertices[idx]
        centro = pts.mean(0)
        base = n
        V.append(np.vstack([pts, centro]))
        k = len(pts)
        F.append(np.array([[base + i, base + (i + 1) % k, base + k] for i in range(k)]))
        n += k + 1
    return trimesh.Trimesh(np.vstack(V), np.vstack(F), process=False)


def eixo_central(dentro, origem, passo):
    """Esqueleto (eixo central) de uma região booleana e, para cada ponto dele,
    a distância ao longo do eixo (s, em m) e a tangente local.

    Devolve (pontos [n,3], s [n], tangentes [n,3])."""
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components, dijkstra
    from scipy.spatial import cKDTree
    from skimage.morphology import skeletonize

    esq = skeletonize(dentro)
    idx = np.argwhere(esq)
    if len(idx) < 4:
        return None
    pts = origem + idx * passo
    arvore = cKDTree(idx)
    pares = arvore.query_pairs(1.75, output_type="ndarray")
    pesos = np.linalg.norm(idx[pares[:, 0]] - idx[pares[:, 1]], axis=1) * passo
    n = len(idx)
    G = coo_matrix((np.r_[pesos, pesos], (np.r_[pares[:, 0], pares[:, 1]], np.r_[pares[:, 1], pares[:, 0]])), shape=(n, n)).tocsr()
    ncomp, rot = connected_components(G, directed=False)
    grau = np.diff(G.indptr)
    s = np.zeros(n)
    for c in range(ncomp):
        membros = np.nonzero(rot == c)[0]
        pontas = membros[grau[membros] == 1]
        ini = pontas[0] if len(pontas) else membros[0]
        d = dijkstra(G, indices=ini, limit=np.inf)
        s[membros] = d[membros]
    s[~np.isfinite(s)] = 0
    # tangente: componente principal dos vizinhos ao longo do eixo
    viz = arvore.query_ball_point(idx, 6)
    tang = np.zeros((n, 3))
    for i, v in enumerate(viz):
        q = pts[v] - pts[v].mean(0)
        if len(v) < 3:
            tang[i] = [0, 1, 0]
            continue
        _, _, vt = np.linalg.svd(q, full_matrices=False)
        tang[i] = vt[0]
    return pts, s, tang


def coordenadas_do_tubo(P, eixo, ref=(0.0, 0.0, 1.0)):
    """Para pontos P [m,3]: (s ao longo do eixo, ângulo em volta dele)."""
    from scipy.spatial import cKDTree

    pts, s, tang = eixo
    _, k = cKDTree(pts).query(P)
    d = P - pts[k]
    t = tang[k]
    r = np.asarray(ref, float)[None, :] - t * (t @ np.asarray(ref, float))[:, None]
    r /= np.linalg.norm(r, axis=1)[:, None] + 1e-9
    b = np.cross(t, r)
    ang = np.arctan2((d * b).sum(1), (d * r).sum(1))
    return s[k], ang
