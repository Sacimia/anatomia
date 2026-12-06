"""Primitivas para malhas esquemáticas: curvas, tubos, faixas, anéis e cápsulas.

Usadas pelos scripts que constroem as partes que o BodyParts3D não tem
(nervos_esquematicos.py usa as suas próprias; articular_esquematico.py usa estas).
"""
import numpy as np
import trimesh


def normalizar(v):
    v = np.asarray(v, float)
    n = np.linalg.norm(v)
    return v / n if n else v


def curva(pontos, n=30):
    """Catmull-Rom passando pelos pontos de controle."""
    p = np.array(pontos, float)
    if len(p) == 2:
        return np.linspace(p[0], p[1], max(4, n // 3))
    p = np.vstack([p[0] * 2 - p[1], p, p[-1] * 2 - p[-2]])
    por = max(3, n // (len(p) - 3))
    saida = []
    for i in range(1, len(p) - 2):
        for t in np.linspace(0, 1, por, endpoint=False):
            t2, t3 = t * t, t * t * t
            saida.append(0.5 * (2 * p[i] + (-p[i - 1] + p[i + 1]) * t
                                + (2 * p[i - 1] - 5 * p[i] + 4 * p[i + 1] - p[i + 2]) * t2
                                + (-p[i - 1] + 3 * p[i] - 3 * p[i + 1] + p[i + 2]) * t3))
    saida.append(p[-2])
    return np.array(saida)


def _varrer(c, raios_x, raios_y, segmentos, ref=None, fechar=True):
    """Seção elíptica varrida ao longo da curva c (transporte paralelo do referencial)."""
    tang = np.array([normalizar(t) for t in np.gradient(c, axis=0)])
    if ref is None:
        ref = np.array([0, 0, 1.0]) if abs(tang[0][2]) < 0.9 else np.array([1.0, 0, 0])
    x = normalizar(np.cross(tang[0], ref))
    if not np.any(x):
        x = normalizar(np.cross(tang[0], [0, 1.0, 0]))
    ang = np.linspace(0, 2 * np.pi, segmentos, endpoint=False)
    verts, faces = [], []
    for i, t in enumerate(tang):
        x = normalizar(x - t * np.dot(x, t))
        y = np.cross(t, x)
        for a in ang:
            verts.append(c[i] + x * np.cos(a) * raios_x[i] + y * np.sin(a) * raios_y[i])
    for i in range(len(c) - 1):
        for j in range(segmentos):
            a = i * segmentos + j
            b = i * segmentos + (j + 1) % segmentos
            faces += [[a, a + segmentos, b], [b, a + segmentos, b + segmentos]]
    if fechar:
        verts += [c[0], c[-1]]
        p0, p1 = len(verts) - 2, len(verts) - 1
        u = (len(c) - 1) * segmentos
        for j in range(segmentos):
            faces.append([p0, (j + 1) % segmentos, j])
            faces.append([p1, u + j, u + (j + 1) % segmentos])
    m = trimesh.Trimesh(np.array(verts), np.array(faces), process=True)
    m.fix_normals()
    return m


def tubo(pontos, raio, raio_final=None, segmentos=10, n=30):
    c = curva(pontos, n)
    r = np.linspace(raio, raio if raio_final is None else raio_final, len(c))
    return _varrer(c, r, r, segmentos)


def faixa(pontos, largura, espessura, normal=None, segmentos=10, n=24, afinar=1.0):
    """Ligamento achatado: seção elíptica (largura × espessura).
    normal: direção para onde a face larga 'olha' (ex.: para fora do osso)."""
    c = curva(pontos, n)
    k = np.linspace(1, afinar, len(c))
    # x = tangente × normal: a largura fica no plano da superfície, a espessura na normal
    ref = None if normal is None else normalizar(normal)
    return _varrer(c, largura / 2 * k, espessura / 2 * k, segmentos, ref=ref)


def leque(origem, destinos, largura, espessura, normal=None):
    """Ligamento em leque: várias faixas de uma origem comum."""
    return trimesh.util.concatenate([faixa([origem, (origem + d) / 2, d], largura, espessura, normal) for d in destinos])


def anel(centro, normal, raio, raio_tubo, arco=360.0, inicio=0.0, eixo_ref=None, escala=(1.0, 1.0),
         achatar=1.0, cunha=False, segmentos=10, n=48):
    """Anel (lábio articular) ou crescente (menisco) num plano de normal dada.
    escala: (eixo_ref, outro) para anéis elípticos; cunha: seção triangular espessa por fora."""
    nrm = normalizar(normal)
    ref = normalizar(eixo_ref if eixo_ref is not None else np.cross(nrm, [0, 0, 1.0]) if abs(nrm[2]) < 0.9 else np.cross(nrm, [1.0, 0, 0]))
    ref = normalizar(ref - nrm * np.dot(ref, nrm))
    outro = np.cross(nrm, ref)
    ang = np.radians(np.linspace(inicio, inicio + arco, n, endpoint=arco < 360))
    c = np.array([centro + (ref * np.cos(a) * escala[0] + outro * np.sin(a) * escala[1]) * raio for a in ang])
    if arco >= 360:
        c = np.vstack([c, c[:1]])
    rx = np.full(len(c), raio_tubo)
    ry = np.full(len(c), raio_tubo * achatar)
    if arco < 360:  # pontas afinadas (cornos do menisco)
        f = np.clip(np.minimum(np.arange(len(c)), np.arange(len(c))[::-1]) / 5.0, 0.35, 1)
        rx, ry = rx * f, ry * f
    m = _varrer(c, rx, ry, segmentos, ref=nrm, fechar=arco < 360)
    if cunha:  # empurra a metade interna para dentro: seção em cunha
        v = m.vertices.copy()
        for i, p in enumerate(v):
            d = p - centro
            dn = np.dot(d, nrm)
            radial = d - nrm * dn
            if np.linalg.norm(radial) < raio:
                v[i] = p - nrm * dn * 0.6
        m.vertices = v
    return m


def elipsoide(centro, raios, eixo=None, subdiv=3):
    """Elipsoide (cápsula, disco). eixo: direção do primeiro raio."""
    m = trimesh.creation.icosphere(subdivisions=subdiv, radius=1.0)
    m.apply_scale(raios)
    if eixo is not None:
        e = normalizar(eixo)
        R = trimesh.geometry.align_vectors([1.0, 0, 0], e)
        m.apply_transform(R)
    m.apply_translation(centro)
    return m


def disco(centro, normal, raio, espessura, escala=(1.0, 1.0), segmentos=24):
    """Disco achatado (fibrocartilagem) com a face perpendicular à normal."""
    m = trimesh.creation.cylinder(radius=raio, height=espessura, sections=segmentos)
    m.apply_scale([escala[0], escala[1], 1.0])
    R = trimesh.geometry.align_vectors([0, 0, 1.0], normalizar(normal))
    m.apply_transform(R)
    m.apply_translation(centro)
    return m


def espelhar_malha(m):
    """Malha do lado esquerdo (x>0) refletida para o direito."""
    r = m.copy()
    r.vertices = r.vertices * np.array([-1.0, 1, 1])
    r.invert()
    return r


def ajustar_esfera(pontos):
    """Esfera de mínimos quadrados (centro, raio)."""
    p = np.asarray(pontos, float)
    A = np.hstack([2 * p, np.ones((len(p), 1))])
    b = (p ** 2).sum(1)
    sol = np.linalg.lstsq(A, b, rcond=None)[0]
    c = sol[:3]
    return c, float(np.sqrt(sol[3] + (c ** 2).sum()))
