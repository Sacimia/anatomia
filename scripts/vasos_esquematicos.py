"""Completa o sistema CARDIOVASCULAR com vasos esquemáticos.

O BodyParts3D só traz o coração e os grandes vasos do tronco. Este script
acrescenta, como tubos em trajeto de livro-texto ancorados nos ossos e nos
marcadores do atlas, as artérias e veias da cabeça, do pescoço, dos membros e
da parede do tronco, e emenda os vasos reais que terminam cedo demais
(carótida comum, jugular interna).

Também grava os TRAJETOS (linhas centrais com o sentido do fluxo) usados pela
animação do sangue no atlas 3D.

Coordenadas: metros, Y para cima, +Z anterior, lado esquerdo em +X.

Uso:
  python3 vasos_esquematicos.py <marcadores.json> <esqueletico.glb> <nervoso.glb> \
      <cardio.glb> <cardio-leve.glb> <saida.glb> <saida-leve.glb> <trajetos.json>
"""
import json
import sys

import numpy as np
import trimesh

from malhas import curva, espelhar_malha, normalizar, tubo

M = json.load(open(sys.argv[1]))
OSSOS = {n: np.asarray(g.vertices) for n, g in trimesh.load(sys.argv[2]).geometry.items()}
CEREBRO = np.vstack([np.asarray(g.vertices) for n, g in trimesh.load(sys.argv[3]).geometry.items() if n.startswith("lobo")])
REAL = trimesh.load(sys.argv[4])
RV = {n: np.asarray(g.vertices) for n, g in REAL.geometry.items()}


def mk(osso, chave, lado="E"):
    pl = M[osso][chave]
    return np.array(pl.get(lado) or pl.get("") or pl.get("E"), float)


def C(no):
    return OSSOS[no].mean(0)


def ponta(no, direcao, raio=0.004):
    """Extremidade de um vaso real na direção dada (média dos vértices mais extremos)."""
    v = RV[no]
    d = normalizar(direcao)
    s = v @ d
    sel = v[s > s.max() - raio]
    return sel.mean(0)


PECAS = {}      # nó -> malhas (lado esquerdo ou ímpar)
PARES = set()
TRAJ = []       # {"no", "tipo": "a"|"v", "pontos", "par"}


def vaso(no, pontos, raio, raio_final=None, tipo="a", par=True, fluxo=True, n=40):
    """Tubo + trajeto. Pontos sempre no sentido do fluxo (artéria: do coração para fora;
    veia: da periferia para o coração)."""
    pts = [np.asarray(p, float) for p in pontos]
    PECAS.setdefault(no, []).append(tubo(pts, raio, raio_final, segmentos=10, n=n))
    if par:
        PARES.add(no)
    if fluxo:
        TRAJ.append({"no": no, "tipo": tipo, "par": par, "pontos": curva(pts, max(8, n // 2))})


# ------------------------------------------------------------ âncoras nos vasos reais
sub_a = ponta("arteria-subclavia__E", [1, -0.2, -0.3])
sub_v = ponta("veia-subclavia__E", [1, -0.2, 0])
car = ponta("carotida-comum__E", [0, 1, 0])
jug = ponta("jugular-interna__E", [0, 1, 0])
il_a = ponta("arterias-iliacas__E", [0.3, -0.4, 1], 0.005)
il_v = ponta("veias-iliacas__E", [0.1, -0.4, 1], 0.005)
aorta = RV["aorta"]

# ------------------------------------------------------------ marcadores ósseos
ep_l, ep_m = mk("umero", "epicondilo-lateral"), mk("umero", "epicondilo-medial")
cubital = (ep_l + ep_m) / 2 + np.array([0, -0.012, 0.03])
estil_r = mk("radio", "processo-estiloide-do-radio")
estil_u = mk("ulna", "processo-estiloide-da-ulna")
pisi = C("pisiforme__E")
mc = {i: C(f"metacarpal-{i}__E") for i in range(1, 6)}
palma = np.mean([mc[i] for i in range(2, 6)], axis=0)
eias, tub_pub = mk("osso-do-quadril", "eias"), mk("osso-do-quadril", "tuberculo-pubico")
lig_ing = (eias + tub_pub) / 2
cond_med = mk("femur", "condilo-medial")
mal_m, mal_l = mk("tibia", "maleolo-medial"), mk("fibula", "maleolo-lateral")
mt1, mt5 = C("metatarsal-1__E"), C("metatarsal-5__E")
inc_isq = mk("osso-do-quadril", "incisura-isquiatica-maior")
canal_car = mk("osso-temporal", "canal-carotico")
FJ = np.array([0.028, 1.494, 0.079])

# ================================================================== pescoço e cabeça
BIF = np.array([0.022, 1.428, 0.112])  # bifurcação da carótida (C3–C4)
vaso("carotida-comum", [car, (car + BIF) / 2 + [0.002, 0, 0], BIF], 0.0042, 0.0045, n=10)
SIFAO = np.array([0.015, 1.532, 0.116])
ACI_FIM = np.array([0.014, 1.546, 0.112])
vaso("carotida-interna", [BIF + [0, 0.004, -0.004], [0.025, 1.455, 0.1], [0.024, 1.485, 0.095], canal_car, canal_car + [-0.002, 0.012, 0.012], SIFAO, [0.017, 1.54, 0.108], ACI_FIM], 0.0034, 0.0028)
ACE = [BIF + [0.002, 0.004, 0.004], [0.028, 1.45, 0.118], [0.038, 1.475, 0.11], [0.046, 1.5, 0.103], [0.054, 1.515, 0.1]]
vaso("carotida-externa", ACE, 0.003, 0.0024)
vaso("arteria-temporal-superficial", [ACE[-1], [0.064, 1.53, 0.104], [0.068, 1.56, 0.11], [0.066, 1.59, 0.125], [0.058, 1.61, 0.15]], 0.0016, 0.0011)
vaso("arteria-facial", [[0.028, 1.445, 0.118], [0.032, 1.452, 0.132], [0.044, 1.462, 0.142], [0.046, 1.474, 0.152], [0.036, 1.492, 0.168], [0.028, 1.51, 0.172], [0.018, 1.535, 0.172]], 0.0016, 0.001)
vaso("arteria-lingual", [[0.026, 1.44, 0.118], [0.018, 1.45, 0.128], [0.012, 1.462, 0.142], [0.008, 1.47, 0.158]], 0.0015, 0.001, n=20)
vaso("arteria-tireoidea-superior", [BIF + [0.002, -0.004, 0.006], [0.024, 1.418, 0.124], [0.02, 1.405, 0.13], [0.016, 1.395, 0.134]], 0.0014, 0.001, n=16)
vaso("arteria-occipital", [[0.034, 1.468, 0.11], [0.042, 1.49, 0.088], [0.044, 1.505, 0.065], [0.036, 1.525, 0.045], [0.026, 1.55, 0.03]], 0.0016, 0.0011)
vaso("arteria-maxilar", [[0.046, 1.5, 0.103], [0.036, 1.505, 0.115], [0.028, 1.51, 0.13], [0.022, 1.515, 0.142]], 0.0018, 0.0012, n=20)

# artéria vertebral: da subclávia pelos forames transversários de C6 a C1
VERT_PTS = [sub_a * 0 + ponta("arteria-subclavia__E", [-0.6, 1, -0.4]) + [0.004, 0, 0]]
for v in ["vertebra-c6", "vertebra-c5", "vertebra-c4", "vertebra-c3"]:
    corpo = mk(v, "corpo-vertebral")
    VERT_PTS.append(np.array([0.026, corpo[1], corpo[2] - 0.006]))
VERT_PTS += [[0.027, 1.462, 0.072], [0.03, 1.476, 0.07], [0.028, 1.486, 0.058], [0.012, 1.496, 0.064], [0.006, 1.505, 0.084]]
vaso("arteria-vertebral", VERT_PTS, 0.0022, 0.002, n=50)
BAS0, BAS1 = np.array([0, 1.508, 0.092]), np.array([0, 1.536, 0.099])
vaso("arteria-basilar", [BAS0, (BAS0 + BAS1) / 2 + [0, 0, 0.002], BAS1], 0.0024, par=False, n=10)
PCA = [BAS1, [0.008, 1.539, 0.098], [0.02, 1.542, 0.088], [0.032, 1.548, 0.068], [0.034, 1.556, 0.045], [0.022, 1.565, 0.025]]
vaso("arteria-cerebral-posterior", PCA, 0.0016, 0.0011)
ACA = [ACI_FIM, [0.006, 1.55, 0.124], [0.003, 1.555, 0.132], [0.004, 1.578, 0.152], [0.004, 1.61, 0.14], [0.004, 1.63, 0.1], [0.004, 1.62, 0.06]]
vaso("arteria-cerebral-anterior", ACA, 0.0015, 0.0010)
ACM = [ACI_FIM, [0.026, 1.548, 0.114], [0.04, 1.552, 0.112], [0.052, 1.565, 0.104], [0.06, 1.585, 0.095], [0.058, 1.61, 0.08]]
vaso("arteria-cerebral-media", ACM, 0.0018, 0.0011)
vaso("arterias-comunicantes", [[-0.003, 1.555, 0.132], [0, 1.556, 0.133], [0.003, 1.555, 0.132]], 0.0008, par=False, fluxo=False, n=6)
for s in (1, -1):
    vaso("arterias-comunicantes", [[s * 0.014, 1.545, 0.108], [s * 0.016, 1.542, 0.1], [s * 0.016, 1.541, 0.093]], 0.0008, par=False, fluxo=False, n=8)

# veias da cabeça: seios da dura-máter (sagital superior → confluência → transversos → sigmoides → jugular)
CENTRO = np.array([0, 1.575, 0.09])
med = CEREBRO[np.abs(CEREBRO[:, 0]) < 0.006]
sagital = []
for ang in np.radians(np.linspace(150, 10, 12)):  # da frente (alto do frontal) até atrás
    d = np.array([0, np.sin(ang), np.cos(ang)])
    rel = med - CENTRO
    proj = rel @ d
    perto = med[(proj > 0) & (np.linalg.norm(rel - np.outer(proj, d), axis=1) < 0.006)]
    if len(perto):
        p = perto[np.argmax((perto - CENTRO) @ d)]
        sagital.append(p + d * 0.003)
sagital = [np.array([0, p[1], p[2]]) for p in sagital]
conflu = np.array([0, 1.54, 0.03])
vaso("seios-da-dura-mater", sagital + [conflu], 0.0026, 0.0034, tipo="v", par=False, n=50)
for s in (1, -1):
    sig = [conflu, [s * 0.03, 1.535, 0.026], [s * 0.05, 1.528, 0.04], [s * 0.052, 1.515, 0.058], [s * 0.04, 1.502, 0.07], [s * FJ[0], FJ[1], FJ[2]]]
    vaso("seios-da-dura-mater", sig, 0.0032, 0.0034, tipo="v", par=False, n=24)
vaso("jugular-interna", [FJ, [0.03, 1.47, 0.092], [0.03, 1.44, 0.108], jug], 0.0042, 0.0055, tipo="v", n=16)
vaso("veia-jugular-externa", [[0.056, 1.5, 0.092], [0.056, 1.47, 0.1], [0.052, 1.43, 0.108], [0.055, 1.385, 0.112], sub_v + [-0.02, 0.004, 0]], 0.0018, 0.0024, tipo="v")

# ================================================================== membro superior
AX0 = np.array([0.108, 1.334, 0.092])
AX1 = np.array([0.15, 1.262, 0.082])
vaso("arteria-axilar", [sub_a, AX0, [0.13, 1.303, 0.082], AX1], 0.0036, 0.0033, n=20)
BIF_B = cubital + np.array([0.004, -0.02, 0.002])
vaso("arteria-braquial", [AX1, [0.16, 1.2, 0.084], [0.17, 1.13, 0.086], cubital, BIF_B], 0.0032, 0.0028)
vaso("arteria-braquial-profunda", [[0.158, 1.235, 0.078], [0.172, 1.205, 0.058], [0.196, 1.17, 0.052], [0.222, 1.115, 0.066]], 0.0016, 0.0011)
ARCO_P = palma + np.array([0, -0.004, 0.014])
rad_fim = estil_r + np.array([-0.004, 0.008, 0.012])
vaso("arteria-radial", [BIF_B, [0.24, 0.96, 0.112], [0.262, 0.88, 0.12], rad_fim, estil_r + [0.006, -0.012, -0.004], mc[1] + [0.004, 0.012, 0.002], mc[3] + [0, 0.012, 0.004]], 0.0023, 0.0016)
uln_fim = pisi + np.array([0.008, 0.008, 0.006])
vaso("arteria-ulnar", [BIF_B, [0.21, 0.98, 0.104], [0.215, 0.9, 0.11], uln_fim, pisi + [0.006, -0.012, 0.01]], 0.0025, 0.0018)
arco_sup = [pisi + [0.006, -0.012, 0.01], mc[5] + [0.002, -0.004, 0.016], mc[4] + [0, -0.008, 0.017], mc[3] + [0, -0.01, 0.017], mc[2] + [0, -0.008, 0.016], mc[1] + [0.004, -0.004, 0.012]]
vaso("arcos-palmares", arco_sup, 0.0013, 0.001, n=24)
vaso("arcos-palmares", [mc[3] + [0, 0.012, 0.004], mc[4] + [0, 0.014, 0.004], mc[5] + [0, 0.012, 0.004]], 0.0011, fluxo=False, n=12)
for i in (2, 3, 4, 5):
    vaso("arcos-palmares", [arco_sup[6 - i] if 6 - i < len(arco_sup) else arco_sup[-1], mc[i] + [0, -0.03, 0.012], mc[i] + [0, -0.06, 0.01]], 0.0008, 0.0006, n=10)

# veias superficiais do membro superior
VAX = np.array([0.148, 1.258, 0.074])
vaso("veia-axilar", [VAX, [0.13, 1.3, 0.078], [0.11, 1.33, 0.098], sub_v], 0.0042, 0.0046, tipo="v", n=16)
cef = [estil_r + [0.006, 0.0, -0.008], [0.262, 0.9, 0.116], [0.255, 0.98, 0.118], ep_l + [0.01, 0.0, 0.035], [0.205, 1.12, 0.104], [0.19, 1.2, 0.106], [0.17, 1.27, 0.112], [0.135, 1.32, 0.11], [0.112, 1.335, 0.1]]
vaso("veia-cefalica", cef, 0.0018, 0.0024, tipo="v", n=50)
bas = [estil_u + [-0.004, 0.0, -0.01], [0.21, 0.88, 0.098], [0.205, 0.97, 0.1], ep_m + [-0.004, 0.012, 0.028], [0.16, 1.12, 0.08], [0.152, 1.2, 0.074], VAX]
vaso("veia-basilica", bas, 0.0018, 0.0026, tipo="v", n=40)
vaso("veia-intermedia-do-cotovelo", [ep_l + [0.004, -0.018, 0.04], cubital + [0, 0.004, 0.012], ep_m + [0, 0.014, 0.032]], 0.0016, 0.0017, tipo="v", n=12)

# ================================================================== tórax
vaso("arteria-toracica-interna", [ponta("arteria-subclavia__E", [0, -1, 0.3]), [0.034, 1.32, 0.13], [0.03, 1.26, 0.148], [0.03, 1.19, 0.148], [0.034, 1.12, 0.14], [0.045, 1.06, 0.15], [0.048, 0.99, 0.16]], 0.0016, 0.0012)


def centro_aorta(y):
    sel = aorta[(np.abs(aorta[:, 1] - y) < 0.004) & (aorta[:, 2] < 0.105)]
    return sel.mean(0) if len(sel) else np.array([0.015, y, 0.075])


def trajeto_costela(no):
    v = OSSOS[no]
    zc = v[:, 2].mean() - 0.01
    teta = np.arctan2(v[:, 2] - zc, np.abs(v[:, 0]))
    bins = np.linspace(teta.min(), teta.max(), 18)
    pts = []
    for a, b in zip(bins[:-1], bins[1:]):
        sel = v[(teta >= a) & (teta < b)]
        if len(sel) >= 4:
            baixo = sel[sel[:, 1] <= np.percentile(sel[:, 1], 20)]
            pts.append(baixo.mean(0) + [0, -0.002, 0])
    pts.sort(key=lambda p: abs(p[0]) - 0.5 * p[2])
    return pts


for n in range(3, 12):
    pts = trajeto_costela(f"costela-{n}__E")
    if len(pts) < 5:
        continue
    origem = centro_aorta(pts[0][1] - 0.01)
    vaso("arterias-intercostais-posteriores", [origem + [0.006, 0, -0.004]] + pts[1:-2], 0.0011, 0.0008, n=30)

# sistema ázigo (lado direito, x < 0) e hemiázigo
corpos = {v: mk(f"vertebra-{v}", "corpo-vertebral") for v in ["l2", "l1", "t12", "t11", "t10", "t9", "t8", "t7", "t6", "t5", "t4"]}
az = [np.array([-0.014, c[1], c[2] + 0.006]) for c in corpos.values()]
az += [np.array([-0.02, 1.295, 0.095]), ponta("veia-cava-superior", [0, -0.3, -1]) + [0, 0.004, 0]]
vaso("sistema-azigo", az, 0.0028, 0.0034, tipo="v", par=False, n=40)
hemi = [np.array([0.014, corpos[v][1], corpos[v][2] + 0.004]) for v in ["l2", "l1", "t12", "t11", "t10", "t9"]]
hemi += [np.array([0, corpos["t8"][1], corpos["t8"][2] + 0.012]), az[7] + [0.004, 0, 0]]
vaso("sistema-azigo", hemi, 0.0022, tipo="v", par=False, n=24)

# ================================================================== abdome e pelve
y_ren = ponta("arteria-renal__E", [0, -1, 0])[1]
gon0 = centro_aorta(y_ren - 0.03) + np.array([0.008, 0, 0.012])
anel_ing = lig_ing + np.array([-0.012, 0.016, -0.01])
vaso("arteria-testicular", [gon0, [0.03, 0.99, 0.1], [0.045, 0.93, 0.115], anel_ing, tub_pub + [0.012, 0.004, 0.012], tub_pub + [0.008, -0.04, 0.025]], 0.001, n=40)
vveia_e = [tub_pub + [0.01, -0.04, 0.026], tub_pub + [0.014, 0.004, 0.014], anel_ing + [0.004, 0, 0], [0.048, 0.93, 0.112], [0.04, 0.99, 0.098], ponta("veia-renal__E", [0.3, -1, 0])]
vaso("veia-testicular", vveia_e, 0.0013, 0.0016, tipo="v", n=40)
gluteo_pts = [np.array([0.045, 0.9, 0.07]), inc_isq + [0.004, 0.012, 0], inc_isq + [0.03, 0.02, -0.02], [0.11, 0.88, 0.035]]
vaso("arterias-gluteas", gluteo_pts, 0.0024, 0.0015, n=20)
vaso("arterias-gluteas", [[0.042, 0.885, 0.068], inc_isq + [0.004, -0.015, 0.0], inc_isq + [0.02, -0.035, -0.02], [0.095, 0.79, 0.015]], 0.0022, 0.0014, n=20)

# ================================================================== membro inferior
FEM0 = np.array([lig_ing[0] - 0.004, lig_ing[1] - 0.006, lig_ing[2] - 0.004])
HIATO = np.array([0.072, 0.52, 0.058])
POP = np.array([0.086, 0.38, 0.04])
vaso("arteria-femoral", [il_a, FEM0, [0.075, 0.78, 0.142], [0.07, 0.68, 0.125], [0.066, 0.6, 0.105], HIATO], 0.0042, 0.0036)
vaso("arteria-femoral-profunda", [[0.075, 0.82, 0.145], [0.088, 0.78, 0.12], [0.098, 0.7, 0.09], [0.1, 0.6, 0.075]], 0.0032, 0.0018)
vaso("arteria-poplitea", [HIATO, [0.082, 0.47, 0.03], [0.088, 0.42, 0.028], POP], 0.0034, 0.0032, n=16)
TA = [POP, [0.092, 0.37, 0.052], [0.098, 0.3, 0.072], [0.094, 0.18, 0.078], [0.086, 0.08, 0.078], (mal_m + mal_l) / 2 + [0, 0.012, 0.03]]
vaso("arteria-tibial-anterior", TA, 0.0024, 0.002)
vaso("arteria-dorsal-do-pe", [TA[-1], [0.074, 0.032, 0.12], mt1 + [0.008, 0.012, -0.01], mt1 + [0.008, 0.004, 0.02]], 0.0019, 0.0013, n=16)
TP = [POP, [0.082, 0.34, 0.032], [0.072, 0.2, 0.032], [0.062, 0.1, 0.036], mal_m + [0.002, 0.0, -0.022], [0.06, 0.018, 0.075]]
vaso("arteria-tibial-posterior", TP, 0.0026, 0.002)
vaso("arteria-fibular", [[0.08, 0.33, 0.034], [0.094, 0.24, 0.036], [0.1, 0.14, 0.04], mal_l + [-0.006, 0.02, -0.012]], 0.0018, 0.0014)
vaso("arterias-plantares", [TP[-1], [0.075, 0.012, 0.1], mt5 + [-0.006, -0.012, -0.01], [0.08, 0.01, 0.15], mt1 + [0.004, -0.012, 0.01]], 0.0014, 0.0011, n=24)

VFEM0 = FEM0 + np.array([-0.012, 0, 0])
safena_fim = VFEM0 + np.array([0.002, -0.03, 0.004])
vaso("veia-femoral", [HIATO + [-0.008, 0, -0.004], [0.06, 0.6, 0.105], [0.062, 0.68, 0.122], safena_fim, VFEM0, il_v], 0.0048, 0.0058, tipo="v")
vaso("veia-poplitea", [[0.084, 0.36, 0.034], [0.088, 0.42, 0.022], [0.078, 0.47, 0.022], HIATO + [-0.008, 0, -0.004]], 0.004, 0.0044, tipo="v", n=16)
vaso("veia-safena-magna", [mt1 + [-0.01, 0.01, 0.02], mal_m + [-0.002, 0.012, 0.022], [0.052, 0.2, 0.068], [0.048, 0.32, 0.06], cond_med + [-0.012, 0.0, -0.012], [0.055, 0.55, 0.075], [0.058, 0.66, 0.11], [0.062, 0.74, 0.135], safena_fim + [0, 0, 0.006]], 0.0021, 0.0028, tipo="v", n=60)
vaso("veia-safena-parva", [mt5 + [0.01, 0.006, -0.01], mal_l + [0.002, 0.004, -0.022], [0.09, 0.16, 0.0], [0.084, 0.28, -0.004], [0.084, 0.39, 0.012], [0.086, 0.42, 0.022]], 0.0017, 0.0022, tipo="v", n=40)

# ================================================================== trajetos dos vasos reais (para a animação do fluxo)
REAIS_TRAJ = []


def eixo_real(no, tipo, pontos, par=False):
    REAIS_TRAJ.append({"no": no, "tipo": tipo, "par": par, "pontos": curva([np.asarray(p, float) for p in pontos], 30)})


vi = RV["veia-cava-inferior"]
eixo_real("veia-cava-inferior", "v", [[-0.016, 0.965, 0.115], [-0.018, 1.05, 0.11], [-0.018, 1.14, 0.118], [-0.014, 1.195, 0.125]])
eixo_real("veia-cava-superior", "v", [[-0.016, 1.318, 0.116], [-0.016, 1.3, 0.115], [-0.015, 1.285, 0.118]])
asc = [[0.012, 1.215, 0.12], [0.004, 1.26, 0.125], [0.0, 1.3, 0.12], [0.006, 1.325, 0.105], [0.018, 1.328, 0.085], [0.022, 1.3, 0.07], [0.022, 1.24, 0.066], [0.018, 1.15, 0.07], [0.012, 1.05, 0.08], [0.006, 0.97, 0.09]]
eixo_real("aorta", "a", asc)
eixo_real("tronco-braquiocefalico", "a", [[0.0, 1.318, 0.115], [-0.008, 1.335, 0.112], [-0.014, 1.35, 0.11]])
eixo_real("carotida-comum", "a", [ponta("carotida-comum__E", [0, -1, -0.3]), car], par=True)
eixo_real("arteria-subclavia", "a", [ponta("arteria-subclavia__E", [-1, -0.3, -0.3]), [0.05, 1.36, 0.1], sub_a], par=True)
eixo_real("veia-subclavia", "v", [sub_v, [0.05, 1.355, 0.114], ponta("veia-subclavia__E", [-1, 0, 0])], par=True)
eixo_real("veias-braquiocefalicas", "v", [ponta("veias-braquiocefalicas__E", [1, 1, 0]), [0.0, 1.33, 0.125], [-0.016, 1.318, 0.116]])
eixo_real("veias-braquiocefalicas", "v", [ponta("veias-braquiocefalicas__D", [-1, 1, 0]), [-0.02, 1.33, 0.12], [-0.016, 1.318, 0.116]])
eixo_real("jugular-interna", "v", [jug, ponta("jugular-interna__E", [0, -1, 0])], par=True)
eixo_real("arterias-iliacas", "a", [[0.006, 0.965, 0.09], [0.028, 0.92, 0.1], [0.045, 0.88, 0.13], il_a], par=True)
eixo_real("veias-iliacas", "v", [il_v, [0.04, 0.88, 0.125], [0.02, 0.93, 0.105], [-0.012, 0.965, 0.112]], par=True)
eixo_real("arteria-renal", "a", [[0.008, 1.06, 0.095], ponta("arteria-renal__E", [1, 0, -0.3])], par=True)
eixo_real("veia-renal", "v", [ponta("veia-renal__E", [1, 0, -0.3]), [-0.014, 1.055, 0.11]], par=False)
eixo_real("tronco-pulmonar", "a", [[0.025, 1.225, 0.15], [0.03, 1.26, 0.14], [0.032, 1.285, 0.12]])

# ================================================================== saída


def montar(entrada, saida):
    base = trimesh.load(entrada)
    cena = trimesh.Scene()
    extras = {}
    for no, malhas in PECAS.items():
        m = trimesh.util.concatenate(malhas)
        if no in PARES:
            extras[f"{no}__E"] = m
            extras[f"{no}__D"] = espelhar_malha(m)
        else:
            extras[no] = m
    for nome, g in base.geometry.items():
        if nome in extras:  # vaso real que ganhou um prolongamento
            g = trimesh.util.concatenate([g, extras.pop(nome)])
        cena.add_geometry(g, node_name=nome, geom_name=nome)
    tri = 0
    for nome, m in sorted(extras.items()):
        cena.add_geometry(m, node_name=nome, geom_name=nome)
        tri += len(m.faces)
    cena.export(saida)
    return tri


t = montar(sys.argv[4], sys.argv[6])
montar(sys.argv[5], sys.argv[7])

trajetos = []
for t_ in TRAJ + REAIS_TRAJ:
    lados = ["E", "D"] if t_["par"] else [""]
    for lado in lados:
        p = np.array(t_["pontos"])
        if lado == "D":
            p = p * np.array([-1, 1, 1])
        trajetos.append({"no": t_["no"], "lado": lado, "tipo": t_["tipo"], "p": np.round(p, 4).tolist()})
json.dump(trajetos, open(sys.argv[8], "w"), separators=(",", ":"))
print(len(PECAS), "vasos esquemáticos,", t, "triângulos novos,", len(trajetos), "trajetos")
print(sorted(PECAS))
