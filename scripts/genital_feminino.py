"""Gera o modelo ESQUEMÁTICO do sistema genital feminino e a uretra feminina.

O BodyParts3D é um corpo masculino e não tem órgãos genitais femininos. Este
script constrói formas simplificadas (útero, tubas uterinas, ovários, vagina e
uretra feminina) com dimensões médias de livros-texto, posicionadas na pelve do
modelo. Servem para estudar posição, partes e relações, não detalhes de superfície.

Coordenadas do modelo: metros, Y para cima, +Z anterior, lado direito em −X.

Uso:  python3 genital_feminino.py <urinario.glb> <saida_genital_feminino.glb> <saida_urinario.glb>
"""
import sys

import numpy as np
import trimesh

SEGMENTOS = 32


def normalizar(v):
    return v / np.linalg.norm(v)


def loft(centros, eixos_x, eixos_y, larguras, profundidades):
    """Superfície fechada a partir de seções elípticas ao longo de uma curva."""
    n = len(centros)
    ang = np.linspace(0, 2 * np.pi, SEGMENTOS, endpoint=False)
    verts = []
    for i in range(n):
        for a in ang:
            verts.append(
                centros[i]
                + eixos_x[i] * np.cos(a) * larguras[i] / 2
                + eixos_y[i] * np.sin(a) * profundidades[i] / 2
            )
    faces = []
    for i in range(n - 1):
        for j in range(SEGMENTOS):
            a = i * SEGMENTOS + j
            b = i * SEGMENTOS + (j + 1) % SEGMENTOS
            c = (i + 1) * SEGMENTOS + j
            d = (i + 1) * SEGMENTOS + (j + 1) % SEGMENTOS
            faces += [[a, c, b], [b, c, d]]
    # tampas nas pontas
    verts.append(centros[0])
    verts.append(centros[-1])
    p0, p1 = len(verts) - 2, len(verts) - 1
    for j in range(SEGMENTOS):
        faces.append([p0, j, (j + 1) % SEGMENTOS])
        u = (n - 1) * SEGMENTOS
        faces.append([p1, u + (j + 1) % SEGMENTOS, u + j])
    m = trimesh.Trimesh(np.array(verts), np.array(faces), process=True)
    m.fix_normals()
    return m


def curva_suave(pontos, n=60):
    """Catmull-Rom pelos pontos de controle."""
    p = np.array(pontos, float)
    p = np.vstack([p[0] * 2 - p[1], p, p[-1] * 2 - p[-2]])
    saida = []
    for i in range(1, len(p) - 2):
        for t in np.linspace(0, 1, n // (len(p) - 3), endpoint=False):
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


def tubo(pontos, raios, achatamento=1.0):
    """Tubo ao longo de uma curva (referenciais por transporte paralelo)."""
    c = curva_suave(pontos)
    r = np.interp(np.linspace(0, 1, len(c)), np.linspace(0, 1, len(raios)), raios)
    tang = np.gradient(c, axis=0)
    tang = np.array([normalizar(t) for t in tang])
    ref = np.array([0, 1, 0.0]) if abs(tang[0][1]) < 0.9 else np.array([1, 0, 0.0])
    x = normalizar(np.cross(tang[0], ref))
    xs, ys = [], []
    for t in tang:
        x = normalizar(x - t * np.dot(x, t))
        y = np.cross(t, x)
        xs.append(x)
        ys.append(y)
    return loft(c, np.array(xs), np.array(ys), 2 * r, 2 * r * achatamento), c, tang


def utero():
    # o colo fica acima e atrás da bexiga do modelo; o corpo se apoia sobre ela
    c0 = np.array([0, 0.835, 0.052])  # óstio externo do colo
    u = normalizar(np.array([0, 0.72, 0.69]))  # anteversão
    x = np.array([1.0, 0, 0])
    y = normalizar(np.cross(u, x))  # para cima e para trás
    comp = 0.078
    ts = np.linspace(0, 1, 70)
    centros, larg, prof = [], [], []
    for t in ts:
        # anteflexão: o corpo se inclina para a frente sobre a bexiga
        centros.append(c0 + u * comp * t - y * 0.012 * t * t)
        if t < 0.3:
            w, d = 0.022 + 0.006 * t, 0.02
        elif t < 0.42:
            k = (t - 0.3) / 0.12
            w, d = 0.024 + 0.008 * k, 0.02 + 0.006 * k
        else:
            k = min(1, (t - 0.42) / 0.43)
            w, d = 0.032 + 0.018 * k, 0.026 + 0.006 * k
        if t > 0.85:  # fundo arredondado
            f = np.sqrt(max(0.0, 1 - ((t - 0.85) / 0.15) ** 2))
            w, d = w * f, d * f
        if t < 0.05:  # ponta do colo arredondada
            f = np.sqrt(max(0.0, 1 - ((0.05 - t) / 0.05) ** 2)) * 0.7 + 0.3
            w, d = w * f, d * f
        larg.append(max(w, 1e-4))
        prof.append(max(d, 1e-4))
    xs = np.repeat(x[None], len(ts), 0)
    ys = np.repeat(y[None], len(ts), 0)
    malha = loft(np.array(centros), xs, ys, np.array(larg), np.array(prof))
    # cornos (início das tubas): bordas laterais na altura t = 0.84
    i = int(0.84 * (len(ts) - 1))
    cornos = {
        "E": np.array(centros[i]) + x * larg[i] / 2 * 0.92,
        "D": np.array(centros[i]) - x * larg[i] / 2 * 0.92,
    }
    return malha, cornos


def ovario(lado):
    s = 1 if lado == "E" else -1
    m = trimesh.creation.icosphere(subdivisions=3, radius=1.0)
    m.apply_scale([0.0075, 0.015, 0.005])  # 1,5 × 3 × 1 cm
    rot = trimesh.transformations.rotation_matrix(np.radians(-25 * s), [0, 0, 1])
    m.apply_transform(rot)
    m.apply_translation([s * 0.056, 0.874, 0.066])
    return m


def tuba(lado, corno):
    s = 1 if lado == "E" else -1
    pts = [
        corno,
        corno + np.array([s * 0.011, 0.004, -0.004]),
        [s * 0.05, 0.896, 0.092],
        [s * 0.066, 0.894, 0.079],
        [s * 0.073, 0.884, 0.066],
        [s * 0.066, 0.869, 0.058],
    ]
    raios = [0.0017, 0.0019, 0.0026, 0.0038, 0.0045, 0.0068]
    malha, curva, tang = tubo(pts, raios)
    partes = [malha]
    # fímbrias: pequenos cones na borda do infundíbulo
    fim, t = curva[-1], tang[-1]
    ref = normalizar(np.cross(t, [0, 0, 1.0]))
    for k in range(9):
        ang = 2 * np.pi * k / 9
        radial = normalizar(ref * np.cos(ang) + np.cross(t, ref) * np.sin(ang))
        base = fim + radial * 0.006
        direcao = normalizar(t * 0.7 + radial * 0.7)
        cone = trimesh.creation.cone(radius=0.0012, height=0.008, sections=8)
        alinhar = trimesh.geometry.align_vectors([0, 0, 1], direcao)
        cone.apply_transform(alinhar)
        cone.apply_translation(base)
        partes.append(cone)
    return trimesh.util.concatenate(partes)


def vagina():
    """Tubo achatado do vestíbulo ao fórnice, entre a bexiga/uretra e o reto.

    Na pelve masculina do modelo não há espaço entre bexiga e reto, então a
    vagina encosta nos dois: é uma aproximação de posição.
    """
    pts = [
        [0, 0.749, 0.113],  # óstio da vagina, no vestíbulo da pele feminina
        [0, 0.762, 0.101],
        [0, 0.789, 0.074],
        [0, 0.815, 0.059],
        [0, 0.846, 0.047],  # fórnice posterior
    ]
    malha, _, _ = tubo(pts, [0.0105, 0.012, 0.0135, 0.015, 0.017], achatamento=0.45)
    return malha


def uretra_feminina():
    pts = [[0, 0.791, 0.09], [0, 0.782, 0.104], [0, 0.775, 0.115], [0, 0.769, 0.124], [0, 0.767, 0.131]]
    malha, _, _ = tubo(pts, [0.0034, 0.003, 0.003, 0.0028, 0.0026])
    return malha


def main():
    """argv: urinario.glb saida-genital.glb saida-urinario.glb [tegumentar-com-pele-feminina.glb marcadores.json]"""
    import json

    import feminino_extras as fx

    cena = trimesh.Scene()
    m_utero, cornos = utero()
    cena.add_geometry(m_utero, node_name="utero", geom_name="utero")
    for lado in ("D", "E"):
        cena.add_geometry(ovario(lado), node_name=f"ovario__{lado}", geom_name=f"ovario__{lado}")
        cena.add_geometry(
            tuba(lado, cornos[lado]),
            node_name=f"tuba-uterina__{lado}",
            geom_name=f"tuba-uterina__{lado}",
        )
    cena.add_geometry(vagina(), node_name="vagina", geom_name="vagina")

    marcadores = {}
    if len(sys.argv) > 5:
        teg = trimesh.load(sys.argv[4])
        pele = teg.geometry[teg.graph["pele-feminina"][1]]
        c = np.array(cornos["E"])
        tuba_pts = [c, c + np.array([0.011, 0.004, -0.004]), [0.05, 0.896, 0.092], [0.066, 0.894, 0.079], [0.073, 0.884, 0.066], [0.066, 0.869, 0.058]]
        pecas = {}
        for fn in (lambda: fx.vulva(), lambda: fx.ligamentos(cornos, tuba_pts), lambda: fx.mamas(pele)):
            p, m = fn()
            pecas.update(p)
            marcadores.update(m)
        for nome, malha in fx.espelhar_pares(pecas).items():
            cena.add_geometry(malha, node_name=nome, geom_name=nome)
        # óstios novos (vagina e uretra chegam ao vestíbulo)
        marcadores["vagina"] = {
            "fornice-vagina": {"": [0.0, 0.8433, 0.0399]},
            "ostio-da-vagina": {"": [0.0, 0.7495, 0.1125]},
        }
        marcadores["uretra-feminina"] = {
            "ostio-interno-uretra-f": {"": [0.0, 0.7939, 0.0918]},
            "ostio-externo-uretra-f": {"": [0.0, 0.767, 0.1315]},
        }
        with open(sys.argv[5], "w") as f:
            json.dump(marcadores, f, ensure_ascii=False, indent=1)
    cena.export(sys.argv[2])

    # uretra feminina entra no modelo do sistema urinário
    uri = trimesh.load(sys.argv[1])
    novo = trimesh.Scene()
    for nome, g in uri.geometry.items():
        if nome == "uretra-feminina":
            continue
        novo.add_geometry(g, node_name=nome, geom_name=nome)
    novo.add_geometry(uretra_feminina(), node_name="uretra-feminina", geom_name="uretra-feminina")
    novo.export(sys.argv[3])
    print("ok:", len(cena.geometry), "peças;", sum(len(g.faces) for g in cena.geometry.values()), "faces")


if __name__ == "__main__":
    main()
