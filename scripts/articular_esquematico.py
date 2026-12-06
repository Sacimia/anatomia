"""Constrói o modelo do SISTEMA ARTICULAR (articular.glb).

Junta as peças reais de tecido articular do BodyParts3D (discos
intervertebrais, membranas interósseas, ligamento plantar longo) com peças
ESQUEMÁTICAS construídas a partir dos ossos e marcadores do atlas: cápsulas,
lábios, meniscos, discos articulares e os principais ligamentos.

Tudo é calculado para o lado ESQUERDO (x > 0) e espelhado para o direito.

Uso:
  python3 articular_esquematico.py <marcadores.json> <esqueletico.glb> <saida.glb> <marcadores-articulares.json>
"""
import json
import sys

import numpy as np
import trimesh

from malhas import (ajustar_esfera, anel, disco, elipsoide, espelhar_malha, faixa, leque,
                    normalizar, tubo)

M = json.load(open(sys.argv[1]))
ESQ = trimesh.load(sys.argv[2])
OSSOS = {n: np.asarray(g.vertices) for n, g in ESQ.geometry.items()}
REAIS = ["discos-intervertebrais", "membranas-interosseas__D", "membranas-interosseas__E",
         "ligamento-plantar-longo__D", "ligamento-plantar-longo__E"]


def mk(osso, chave, lado="E"):
    pl = M[osso][chave]
    return np.array(pl.get(lado) or pl.get("") or pl.get("E"), float)


def V(no):
    return OSSOS[no]


def perto(no, p, r):
    v = V(no)
    return v[np.linalg.norm(v - p, axis=1) < r]


PECAS = {}   # nó -> lista de malhas (lado esquerdo ou ímpar)
PARES = set()
MK = {}      # marcadores das peças novas


def add(no, malha, par=True):
    PECAS.setdefault(no, []).append(malha)
    if par:
        PARES.add(no)


def marca(ficha, chave, p, par=True):
    p = [round(float(v), 4) for v in p]
    MK.setdefault(ficha, {})[chave] = {"D": [-p[0], p[1], p[2]], "E": p} if par else {"": p}


LIG_L, LIG_E = 0.006, 0.0018  # largura e espessura padrão de um ligamento

# ================================================================== ATM
cond = mk("mandibula", "processo-condilar")
fossa = mk("osso-temporal", "fossa-mandibular")
tub_art = mk("osso-temporal", "tuberculo-articular")
topo_cond = perto("mandibula", cond, 0.012)
topo_cond = topo_cond[topo_cond[:, 1] > np.percentile(topo_cond[:, 1], 85)].mean(0) if len(topo_cond) else cond
centro_disco = (topo_cond + fossa) / 2
add("disco-articular-da-atm", elipsoide(centro_disco, (0.0095, 0.0022, 0.0075), eixo=[1, 0, 0]))
add("capsula-da-atm", elipsoide(centro_disco + [0, -0.004, 0], (0.012, 0.011, 0.012)))
add("ligamento-lateral-da-atm", faixa([tub_art + [0.004, -0.002, 0], centro_disco + [0.008, -0.006, -0.002], cond + [0.005, -0.01, -0.002]], 0.007, LIG_E, normal=[1, 0, 0]))
marca("disco-articular-da-atm", "centro-do-disco", centro_disco)

# ================================================================== coluna
VERT = ["axis-c2"] + [f"vertebra-c{i}" for i in range(3, 8)] + [f"vertebra-t{i}" for i in range(1, 13)] + [f"vertebra-l{i}" for i in range(1, 6)]
CHAVE = {"axis-c2": None}
frente, tras_corpo, lamina, espinho = [], [], [], []
for no in VERT:
    v = V(no)
    mid = v[np.abs(v[:, 0]) < 0.006]
    if no == "axis-c2":
        yc = mid[:, 1].mean() - 0.004
        zf = mid[:, 2].mean()
    else:
        yc = mk(no, "corpo-vertebral")[1]
        zf = mk(no, "forame-vertebral")[2]
    faixa_y = mid[np.abs(mid[:, 1] - yc) < 0.004]
    corpo = faixa_y[faixa_y[:, 2] > zf + 0.004]
    arco = faixa_y[faixa_y[:, 2] < zf - 0.003]
    if len(corpo):
        frente.append([0, yc, corpo[:, 2].max() + 0.0015])
        tras_corpo.append([0, yc, corpo[:, 2].min() - 0.0012])
    post = mid[mid[:, 2] < zf - 0.003]
    if len(post):
        lamina.append([0, post[post[:, 2] > np.percentile(post[:, 2], 80)][:, 1].mean(), post[:, 2].max() - 0.001])
        tip = post[np.argmin(post[:, 2])]
        espinho.append([0, tip[1], tip[2] - 0.002])
prom = mk("sacro", "promontorio")
frente.append([0, prom[1] - 0.01, prom[2] + 0.004])
add("ligamento-longitudinal-anterior", faixa(frente, 0.016, 0.0014, normal=[0, 0, 1], n=80), par=False)
add("ligamento-longitudinal-posterior", faixa(tras_corpo, 0.008, 0.0012, normal=[0, 0, 1], n=80), par=False)
for a, b in zip(lamina[:-1], lamina[1:]):
    for s in (-1, 1):
        add("ligamentos-amarelos", faixa([np.array(a) + [s * 0.006, -0.002, 0], np.array(b) + [s * 0.006, 0.004, 0]], 0.009, 0.0025, normal=[0, 0, 1], n=6), par=False)
crista = mk("sacro", "crista-sacral-mediana")
add("ligamento-supraespinal", tubo(espinho[5:] + [crista + [0, 0, -0.004]], 0.0018, n=80), par=False)
for a, b in zip(espinho[5:-1], espinho[6:]):
    add("ligamento-supraespinal", faixa([np.array(a) + [0, -0.004, 0.006], np.array(b) + [0, 0.004, 0.006]], 0.006, 0.0012, normal=[1, 0, 0], n=6), par=False)
poe = mk("osso-occipital", "protuberancia-occipital-externa")
nucal = [poe + [0, -0.004, -0.003]] + [np.array(p) + [0, 0, -0.012 + 0.002 * i] for i, p in enumerate(espinho[:5])] + [espinho[5]]
add("ligamento-nucal", faixa(nucal, 0.016, 0.0018, normal=[1, 0, 0], n=40), par=False)
marca("ligamento-longitudinal-anterior", "frente-dos-corpos", frente[10], False)
marca("ligamento-longitudinal-posterior", "dentro-do-canal", tras_corpo[16], False)
marca("ligamento-nucal", "protuberancia-occipital", poe, False)

# ================================================================== esternoclavicular e acromioclavicular
est = mk("clavicula", "extremidade-esternal")
acr_c = mk("clavicula", "extremidade-acromial")
acromio = mk("escapula", "acromio")
coracoide = mk("escapula", "processo-coracoide")
conoide = mk("clavicula", "tuberculo-conoide")
add("disco-esternoclavicular", disco(est + [-0.007, -0.002, 0.002], [1, 0, 0.15], 0.009, 0.0025, escala=(1.2, 0.9)))
add("ligamento-costoclavicular", faixa([est + [0.012, -0.008, -0.002], est + [0.014, -0.02, 0.002]], 0.009, LIG_E, normal=[0, 0, 1]))
meio_ac = (acr_c + acromio) / 2
add("ligamento-acromioclavicular", faixa([acr_c + [-0.008, 0.004, 0], meio_ac + [0, 0.006, 0], acromio + [0.004, 0.004, 0]], 0.012, LIG_E, normal=[0, 1, 0]))
trapezoide_pt = conoide + (acr_c - conoide) * 0.35
add("ligamento-coracoclavicular", faixa([coracoide + [-0.004, 0.006, -0.004], conoide + [0, -0.003, 0]], 0.007, 0.0025))
add("ligamento-coracoclavicular", faixa([coracoide + [0.004, 0.006, 0], trapezoide_pt + [0, -0.004, 0.003]], 0.009, 0.002))
add("ligamento-coracoacromial", faixa([coracoide + [0.004, 0.004, -0.004], (coracoide + acromio) / 2 + [0, 0.008, 0], acromio + [0, -0.002, 0.006]], 0.014, LIG_E, normal=[0, 1, 0]))
marca("ligamento-coracoclavicular", "tuberculo-conoide", conoide)

# ================================================================== ombro
glen = mk("escapula", "cavidade-glenoidal")
cab_u, r_u = ajustar_esfera(perto("umero__E", mk("umero", "cabeca-do-umero"), 0.02))
n_gl = normalizar(cab_u - glen)
add("labio-glenoidal", anel(glen + n_gl * 0.002, n_gl, 0.0125, 0.0022, escala=(1.35, 1.0), eixo_ref=[0, 1, 0], achatar=0.8))
eixo_ombro = normalizar(cab_u - glen + [0, -0.004, 0])
add("capsula-do-ombro", elipsoide((glen + cab_u) / 2 + n_gl * 0.004, (0.026, 0.026, 0.024), eixo=eixo_ombro))
tub_maior = mk("umero", "tuberculo-maior")
add("ligamento-coracoumeral", faixa([coracoide + [0.004, 0.002, -0.006], (coracoide + tub_maior) / 2 + [0, 0.008, 0], tub_maior + [0, 0.006, 0]], 0.009, LIG_E))
marca("labio-glenoidal", "cavidade-glenoidal", glen)

# ================================================================== cotovelo
ep_m, ep_l = mk("umero", "epicondilo-medial"), mk("umero", "epicondilo-lateral")
coron, olec = mk("ulna", "processo-coronoide-da-ulna"), mk("ulna", "olecrano")
colo_r, cab_r = mk("radio", "colo-do-radio"), mk("radio", "cabeca-do-radio")
estil_r = mk("radio", "processo-estiloide-do-radio")
eixo_r = normalizar(cab_r - estil_r)
anel_y = perto("radio__E", (colo_r + cab_r) / 2, 0.014)
centro_anel = anel_y.mean(0)
centro_anel = centro_anel + eixo_r * np.dot(cab_r - centro_anel, eixo_r) * 0.4
add("ligamento-anular-do-radio", anel(centro_anel, eixo_r, 0.0125, 0.0028, achatar=1.6))
add("ligamento-colateral-ulnar", leque(ep_m + [-0.002, -0.004, 0], [coron + [-0.006, 0, 0], olec + [-0.008, -0.006, 0.004]], 0.006, LIG_E, normal=[-1, 0, 0]))
add("ligamento-colateral-radial", faixa([ep_l + [0.002, -0.004, 0], centro_anel + [0.012, 0.004, 0]], 0.007, LIG_E, normal=[1, 0, 0]))
cotov = (mk("umero", "capitulo") + mk("umero", "troclea")) / 2
add("capsula-do-cotovelo", elipsoide(cotov + [0, -0.006, 0], (0.03, 0.022, 0.02), eixo=normalizar(ep_l - ep_m)))
marca("ligamento-anular-do-radio", "colo-do-radio", colo_r)

# ================================================================== punho
estil_u = mk("ulna", "processo-estiloide-da-ulna")
cab_ul = mk("ulna", "cabeca-da-ulna")
fc = (cab_ul + estil_u) / 2 + (estil_r - estil_u) * 0.12 + [0, -0.006, 0]
add("disco-articular-do-punho", elipsoide(fc, (0.008, 0.0022, 0.007), eixo=normalizar(estil_r - estil_u)))
escaf = V("escafoide__E").mean(0)
piram = V("piramidal-osso__E").mean(0)
add("ligamentos-colaterais-do-carpo", faixa([estil_r + [0.002, 0, 0], escaf + [0.008, 0.002, 0]], 0.005, LIG_E))
add("ligamentos-colaterais-do-carpo", faixa([estil_u + [-0.001, 0, 0], piram + [-0.006, 0.002, 0]], 0.005, LIG_E))
marca("disco-articular-do-punho", "complexo-fibrocartilagineo-triangular", fc)

# ================================================================== pelve
sinf = mk("osso-do-quadril", "sinfise-pubica")
add("disco-interpubico", elipsoide([0, sinf[1], sinf[2]], (0.0035, 0.017, 0.008)), par=False)
marca("disco-interpubico", "sinfise-pubica", [0, sinf[1], sinf[2]], False)
esp_isq = mk("osso-do-quadril", "espinha-isquiatica")
tuber = mk("osso-do-quadril", "tuber-isquiatico")
apice = mk("sacro", "apice-do-sacro")
eips = mk("osso-do-quadril", "eips")
borda_sacro = apice + np.array([0.02, 0.022, 0.004])
add("ligamento-sacroespinal", faixa([esp_isq, (esp_isq + borda_sacro) / 2 + [0, 0, -0.004], borda_sacro], 0.012, 0.0025, normal=[0, 0.3, 1]))
add("ligamento-sacrotuberal", faixa([tuber + [0, 0.004, -0.004], (tuber + borda_sacro) / 2 + [0.004, 0.008, -0.016], borda_sacro + [0, 0.02, -0.012], eips + [-0.004, -0.008, -0.006]], 0.016, 0.0025, normal=[0, 0.4, -1]))
auric = mk("sacro", "face-auricular-sacro")
add("ligamentos-sacroiliacos", faixa([auric + [0.004, 0.016, 0.014], auric + [0.02, 0.018, 0.016]], 0.024, 0.0025, normal=[0, 0, 1]))
add("ligamentos-sacroiliacos", faixa([auric + [0.002, 0.012, -0.02], eips + [-0.006, 0.012, -0.004]], 0.02, 0.003, normal=[0, 0, -1]))
l5 = V("vertebra-l5")
ponta_tr = l5[np.argmax(l5[:, 0])]
crista_post = eips + [0.006, 0.035, 0.006]
add("ligamento-iliolombar", faixa([ponta_tr, (ponta_tr + crista_post) / 2 + [0, -0.004, 0], crista_post], 0.008, 0.0025))
marca("ligamento-sacroespinal", "espinha-isquiatica", esp_isq)
marca("ligamento-sacrotuberal", "tuber-isquiatico", tuber)

# ================================================================== quadril
cab_f, r_f = ajustar_esfera(perto("femur__E", mk("femur", "cabeca-do-femur"), 0.022))
r_f = float(np.clip(r_f, 0.02, 0.028))
abertura = normalizar([0.62, -0.52, 0.55])
add("labio-do-acetabulo", anel(cab_f + abertura * 0.005, abertura, r_f * 1.08, 0.0028, arco=320, inicio=110, achatar=1.1))
linha_it = mk("femur", "linha-intertrocanterica")
t_maior, t_menor = mk("femur", "trocanter-maior"), mk("femur", "trocanter-menor")
colo_f = mk("femur", "colo-do-femur")
eixo_colo = normalizar(linha_it - cab_f)
add("capsula-do-quadril", elipsoide((cab_f + linha_it) / 2, (0.042, 0.032, 0.03), eixo=eixo_colo))
eiai = mk("osso-do-quadril", "eiai")
alto = (linha_it + t_maior) / 2 + [0, 0, 0.006]
baixo = (linha_it + t_menor) / 2 + [0, 0, 0.008]
add("ligamento-iliofemoral", faixa([eiai + [0, -0.004, 0.002], (eiai + alto) / 2 + [0, 0, 0.012], alto], 0.012, 0.003, normal=[0, 0, 1]))
add("ligamento-iliofemoral", faixa([eiai + [-0.002, -0.006, 0.002], (eiai + baixo) / 2 + [0, 0, 0.014], baixo], 0.012, 0.003, normal=[0, 0, 1]))
emin = (mk("osso-do-quadril", "acetabulo") + mk("osso-do-quadril", "tuberculo-pubico")) / 2 + [0, 0, 0.008]
add("ligamento-pubofemoral", faixa([emin, (emin + colo_f) / 2 + [0, -0.012, 0.006], colo_f + [0, -0.012, 0.004]], 0.01, 0.0025))
isq_ac = cab_f + [-0.004, -0.02, -0.022]
crista_it = mk("femur", "crista-intertrocanterica")
add("ligamento-isquiofemoral", faixa([isq_ac, (isq_ac + crista_it) / 2 + [0, 0.006, -0.01], crista_it + [0, 0.012, -0.002]], 0.012, 0.0025, normal=[0, 0, -1]))
fovea = mk("femur", "fovea-da-cabeca")
fundo = cab_f - abertura * r_f * 0.95
add("ligamento-da-cabeca-do-femur", tubo([fovea, (fovea + fundo) / 2, fundo], 0.0022, n=8))
marca("labio-do-acetabulo", "margem-do-acetabulo", cab_f + abertura * 0.006 + normalizar(np.cross(abertura, [0, 0, 1])) * r_f * 1.08)
marca("ligamento-iliofemoral", "espinha-iliaca-anteroinferior", eiai)

# ================================================================== joelho
tib = V("tibia__E")
emin_t = mk("tibia", "eminencia-intercondilar")
topo = tib[tib[:, 1] > tib[:, 1].max() - 0.018]
plato_y = np.percentile(topo[:, 1], 70)
sup = topo[topo[:, 1] > plato_y - 0.008]
med, lat = sup[sup[:, 0] < emin_t[0]], sup[sup[:, 0] >= emin_t[0]]
cm = np.array([med[:, 0].mean(), plato_y + 0.002, med[:, 2].mean()])
cl = np.array([lat[:, 0].mean(), plato_y + 0.002, lat[:, 2].mean()])
rm = 0.45 * (np.ptp(med[:, 0]) + np.ptp(med[:, 2])) / 2
rl = 0.45 * (np.ptp(lat[:, 0]) + np.ptp(lat[:, 2])) / 2
up = np.array([0, 1.0, 0])
# medial: "C" aberto para fora da linha média (abre para o lado lateral); lateral: quase um "O"
add("menisco-medial", anel(cm, up, rm, 0.0042, arco=290, inicio=-145, eixo_ref=[-1, 0, 0], escala=(1.0, 1.25), achatar=0.55, cunha=True))
add("menisco-lateral", anel(cl, up, rl, 0.0040, arco=320, inicio=20, eixo_ref=[-1, 0, 0], escala=(1.0, 1.05), achatar=0.55, cunha=True))
fossa_ic = mk("femur", "fossa-intercondilar")
lca_t = np.array([emin_t[0], plato_y + 0.002, emin_t[2] + 0.012])
lca_f = fossa_ic + [0.008, 0.008, -0.01]
lcp_t = np.array([emin_t[0], plato_y - 0.006, emin_t[2] - 0.022])
lcp_f = fossa_ic + [-0.008, 0.004, 0.012]
add("ligamento-cruzado-anterior", faixa([lca_t, (lca_t + lca_f) / 2, lca_f], 0.008, 0.005, n=10))
add("ligamento-cruzado-posterior", faixa([lcp_t, (lcp_t + lcp_f) / 2, lcp_f], 0.009, 0.0055, n=10))
ep_mf, ep_lf = mk("femur", "epicondilo-medial"), mk("femur", "epicondilo-lateral")
alvo_y = plato_y - 0.06
banda = tib[np.abs(tib[:, 1] - alvo_y) < 0.004]
ins_med = banda[np.argmin(banda[:, 0])] + [-0.0015, 0, 0]
add("ligamento-colateral-tibial", faixa([ep_mf + [-0.002, 0, 0], np.array([cm[0] - rm * 1.4, plato_y, cm[2] - 0.002]), ins_med], 0.011, LIG_E, normal=[-1, 0, 0], n=16))
cab_fib = mk("fibula", "apice-da-cabeca-fibula")
add("ligamento-colateral-fibular", tubo([ep_lf + [0.002, 0, 0], (ep_lf + cab_fib) / 2 + [0.006, 0, 0], cab_fib + [0.002, 0.002, 0]], 0.0022, n=12))
apice_p = mk("patela", "apice-da-patela")
tub_t = mk("tibia", "tuberosidade-da-tibia")
add("ligamento-da-patela", faixa([apice_p + [0, 0.004, 0.002], (apice_p + tub_t) / 2 + [0, 0, 0.004], tub_t + [0, 0, 0.002]], 0.022, 0.004, normal=[0, 0, 1], afinar=0.85))
centro_j = np.array([(cm[0] + cl[0]) / 2, plato_y + 0.012, (cm[2] + cl[2]) / 2 + 0.004])
add("capsula-do-joelho", elipsoide(centro_j, (0.05, 0.036, 0.045), eixo=[1, 0, 0]))
marca("menisco-medial", "corno-posterior", cm + [0, 0.002, -rm * 1.2])
marca("menisco-lateral", "corpo-do-menisco", cl + [rl, 0.002, 0])
marca("ligamento-cruzado-anterior", "area-intercondilar-anterior", lca_t)
marca("ligamento-cruzado-posterior", "area-intercondilar-posterior", lcp_t)
marca("ligamento-colateral-tibial", "epicondilo-medial", ep_mf)
marca("ligamento-da-patela", "tuberosidade-da-tibia", tub_t)

# ================================================================== tornozelo
mal_m, mal_l = mk("tibia", "maleolo-medial"), mk("fibula", "maleolo-lateral")
fossa_mal = mk("fibula", "fossa-maleolar")
colo_t = mk("talus", "colo-do-talus")
post_t = mk("talus", "processo-posterior-talus")
sust = mk("calcaneo", "sustentaculo-do-talus")
troc_fib = mk("calcaneo", "troclea-fibular")
nav = V("navicular__E")
tuberosidade_nav = nav[np.argmin(nav[:, 0])]
add("ligamento-deltoide", leque(mal_m + [-0.002, -0.004, 0], [tuberosidade_nav + [-0.002, 0.002, 0], colo_t + [-0.012, 0, 0.004], sust + [-0.003, 0.002, 0], post_t + [-0.006, 0.002, 0]], 0.007, 0.0022, normal=[-1, 0, 0]))
add("ligamento-talofibular-anterior", faixa([mal_l + [0.001, 0, 0.008], colo_t + [0.012, 0, 0]], 0.007, LIG_E))
add("ligamento-calcaneofibular", faixa([mal_l + [0.002, -0.006, 0], (mal_l + troc_fib) / 2 + [0.006, 0, 0], troc_fib + [0.002, 0.006, -0.008]], 0.006, LIG_E, normal=[1, 0, 0]))
add("ligamento-talofibular-posterior", faixa([fossa_mal + [0, 0, -0.002], post_t + [0.004, 0, 0]], 0.006, LIG_E))
inc_fib = mk("tibia", "incisura-fibular")
add("ligamento-tibiofibular-anterior", faixa([inc_fib + [-0.004, 0.006, 0.012], mal_l + [-0.004, 0.022, 0.01]], 0.01, LIG_E, normal=[0, 0, 1]))
marca("ligamento-deltoide", "maleolo-medial", mal_m)
marca("ligamento-talofibular-anterior", "maleolo-lateral", mal_l + [0, 0, 0.008])

# ================================================================== saída
cena = trimesh.Scene()
for no in REAIS:
    g = ESQ.geometry[no].copy()
    cena.add_geometry(g, node_name=no, geom_name=no)
tri = 0
for no, malhas in sorted(PECAS.items()):
    m = trimesh.util.concatenate(malhas)
    if no in PARES:
        cena.add_geometry(m, node_name=f"{no}__E", geom_name=f"{no}__E")
        cena.add_geometry(espelhar_malha(m), node_name=f"{no}__D", geom_name=f"{no}__D")
        tri += 2 * len(m.faces)
    else:
        cena.add_geometry(m, node_name=no, geom_name=no)
        tri += len(m.faces)
cena.export(sys.argv[3])
json.dump(MK, open(sys.argv[4], "w"), ensure_ascii=False)
print(len(PECAS), "peças esquemáticas,", tri, "triângulos")
print(json.dumps({no: ("par" if no in PARES else "ímpar") for no in sorted(PECAS)}, ensure_ascii=False))
