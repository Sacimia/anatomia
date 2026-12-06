"""Seleciona as malhas do BodyParts3D e agrupa em estruturas do atlas.

Gera scripts/catalogo.json: [{fma, nome_en, chave, lado, sistema}]
Uso: python3 catalogo.py <stl_names.tsv>
"""
import json
import re
import sys

# (expressão regular sobre o nome em inglês sem o lado, chave da estrutura, sistema)
# A primeira regra que casar vence. Partes ("part of", "head of") viram a estrutura inteira.
REGRAS = [
    # ---------------- esquelético (um nó por osso) ----------------
    (r"^frontal bone$", "osso-frontal", "esqueletico"),
    (r"^parietal bone$", "osso-parietal", "esqueletico"),
    (r"^temporal bone$", "osso-temporal", "esqueletico"),
    (r"^occipital bone$", "osso-occipital", "esqueletico"),
    (r"^sphenoid bone$", "osso-esfenoide", "esqueletico"),
    (r"^ethmoid$", "osso-etmoide", "esqueletico"),
    (r"^maxilla$", "maxila", "esqueletico"),
    (r"^zygomatic bone$", "osso-zigomatico", "esqueletico"),
    (r"^nasal bone$", "osso-nasal", "esqueletico"),
    (r"^lacrimal bone$", "osso-lacrimal", "esqueletico"),
    (r"^palatine bone$", "osso-palatino", "esqueletico"),
    (r"^vomer$", "vomer", "esqueletico"),
    (r"^inferior nasal concha$", "concha-nasal-inferior", "esqueletico"),
    (r"^mandible$", "mandibula", "esqueletico"),
    (r"^hyoid bone$", "osso-hioide", "esqueletico"),
    (r"^atlas$", "atlas-c1", "esqueletico"),
    (r"^axis$", "axis-c2", "esqueletico"),
    (r"^(third|fourth|fifth|sixth|seventh) cervical vertebra$", "VERT_C", "esqueletico"),
    (r"^(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth) thoracic vertebra$", "VERT_T", "esqueletico"),
    (r"^(first|second|third|fourth|fifth) lumbar vertebra$", "VERT_L", "esqueletico"),
    (r"^intervertebral disk", "discos-intervertebrais", "esqueletico"),
    (r"^sacrum$", "sacro", "esqueletico"),
    (r"^(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth) rib$", "COSTELA", "esqueletico"),
    (r"costal cartilage$", "cartilagens-costais", "esqueletico"),
    (r"^manubrium$", "manubrio-do-esterno", "esqueletico"),
    (r"^body of sternum$", "corpo-do-esterno", "esqueletico"),
    (r"^xiphoid process$", "processo-xifoide", "esqueletico"),
    (r"^clavicle$", "clavicula", "esqueletico"),
    (r"^scapula$", "escapula", "esqueletico"),
    (r"^humerus$", "umero", "esqueletico"),
    (r"^radius$", "radio", "esqueletico"),
    (r"^ulna$", "ulna", "esqueletico"),
    (r"^scaphoid$", "escafoide", "esqueletico"),
    (r"^lunate$", "semilunar", "esqueletico"),
    (r"^triquetral$", "piramidal-osso", "esqueletico"),
    (r"^pisiform$", "pisiforme", "esqueletico"),
    (r"^trapezium$", "trapezio-osso", "esqueletico"),
    (r"^trapezoid$", "trapezoide", "esqueletico"),
    (r"^capitate$", "capitato", "esqueletico"),
    (r"^hamate$", "hamato", "esqueletico"),
    (r"^(first|second|third|fourth|fifth) metacarpal bone$", "METACARPAL", "esqueletico"),
    (r"^proximal phalanx of .*(thumb|finger)$", "FALANGE", "esqueletico"),
    (r"^middle phalanx of .*finger$", "FALANGE", "esqueletico"),
    (r"^distal phalanx of .*(thumb|finger)$", "FALANGE", "esqueletico"),
    (r"^hip bone$", "osso-do-quadril", "esqueletico"),
    (r"^femur$", "femur", "esqueletico"),
    (r"^patella$", "patela", "esqueletico"),
    (r"^tibia$", "tibia", "esqueletico"),
    (r"^fibula$", "fibula", "esqueletico"),
    (r"^talus$", "talus", "esqueletico"),
    (r"^calcaneus$", "calcaneo", "esqueletico"),
    (r"^navicular bone of foot$", "navicular", "esqueletico"),
    (r"^cuboid bone$", "cuboide", "esqueletico"),
    (r"^medial cuneiform bone$", "cuneiforme-medial", "esqueletico"),
    (r"^intermediate cuneiform bone$", "cuneiforme-intermedio", "esqueletico"),
    (r"^lateral cuneiform bone$", "cuneiforme-lateral", "esqueletico"),
    (r"^(first|second|third|fourth|fifth) metatarsal bone$", "METATARSAL", "esqueletico"),
    (r"^sesamoid bone of foot$", "sesamoides-do-pe", "esqueletico"),
    (r"^proximal phalanx of .*toe$", "FALANGE", "esqueletico"),
    (r"^middle phalanx of .*toe$", "FALANGE", "esqueletico"),
    (r"^distal phalanx of .*toe$", "FALANGE", "esqueletico"),
    (r"^interosseous membrane of (forearm|leg)$", "membranas-interosseas", "esqueletico"),
    (r"^long plantar ligament$", "ligamento-plantar-longo", "esqueletico"),
    # ---------------- muscular ----------------
    (r"trapezius$", "trapezio", "muscular"),
    (r"deltoid$", "deltoide", "muscular"),
    (r"pectoralis major$", "peitoral-maior", "muscular"),
    (r"^pectoralis minor$", "peitoral-menor", "muscular"),
    (r"^serratus anterior$", "serratil-anterior", "muscular"),
    (r"^latissimus dorsi$", "latissimo-do-dorso", "muscular"),
    (r"^rhomboid major$", "romboide-maior", "muscular"),
    (r"^rhomboid minor$", "romboide-menor", "muscular"),
    (r"^levator scapulae$", "levantador-da-escapula", "muscular"),
    (r"^supraspinatus$", "supraespinal", "muscular"),
    (r"^infraspinatus$", "infraespinal", "muscular"),
    (r"^teres minor$", "redondo-menor", "muscular"),
    (r"^teres major$", "redondo-maior", "muscular"),
    (r"^subscapularis$", "subescapular", "muscular"),
    (r"biceps brachii$", "biceps-braquial", "muscular"),
    (r"triceps brachii$", "triceps-braquial", "muscular"),
    (r"^brachialis$", "braquial", "muscular"),
    (r"^coracobrachialis$", "coracobraquial", "muscular"),
    (r"^brachioradialis$", "braquiorradial", "muscular"),
    (r"pronator teres$", "pronador-redondo", "muscular"),
    (r"^flexor carpi radialis$", "flexor-radial-do-carpo", "muscular"),
    (r"flexor carpi ulnaris$", "flexor-ulnar-do-carpo", "muscular"),
    (r"^palmaris longus$", "palmar-longo", "muscular"),
    (r"flexor digitorum superficialis$", "flexor-superficial-dos-dedos", "muscular"),
    (r"^flexor digitorum profundus$", "flexor-profundo-dos-dedos", "muscular"),
    (r"^extensor carpi radialis longus$", "extensor-radial-longo-do-carpo", "muscular"),
    (r"^extensor carpi radialis brevis$", "extensor-radial-curto-do-carpo", "muscular"),
    (r"extensor carpi ulnaris$", "extensor-ulnar-do-carpo", "muscular"),
    (r"^extensor digitorum$", "extensor-dos-dedos", "muscular"),
    (r"^supinator$", "supinador", "muscular"),
    (r"^anconeus$", "anconeo", "muscular"),
    (r"^pronator quadratus$", "pronador-quadrado", "muscular"),
    (r"^flexor pollicis longus$", "flexor-longo-do-polegar", "muscular"),
    (r"^abductor pollicis longus$", "abdutor-longo-do-polegar", "muscular"),
    (r"^extensor pollicis brevis$", "extensor-curto-do-polegar", "muscular"),
    (r"^extensor pollicis longus$", "extensor-longo-do-polegar", "muscular"),
    (r"^extensor indicis$", "extensor-do-indicador", "muscular"),
    (r"^extensor digiti minimi$", "extensor-do-dedo-minimo", "muscular"),
    (r"^abductor pollicis brevis$", "abdutor-curto-do-polegar", "muscular"),
    (r"^opponens pollicis$", "oponente-do-polegar", "muscular"),
    (r"flexor pollicis brevis$", "flexor-curto-do-polegar", "muscular"),
    (r"adductor pollicis$", "adutor-do-polegar", "muscular"),
    (r"^abductor digiti minimi of hand$", "abdutor-do-dedo-minimo-da-mao", "muscular"),
    (r"^flexor digiti minimi brevis of hand$", "flexor-curto-do-dedo-minimo-da-mao", "muscular"),
    (r"^opponens digiti minimi of hand$", "oponente-do-dedo-minimo", "muscular"),
    (r"lumbricals of hand$", "lumbricais-da-mao", "muscular"),
    (r"palmar interossei of hand$", "interosseos-palmares", "muscular"),
    (r"dorsal interossei of hand$", "interosseos-dorsais-da-mao", "muscular"),
    (r"^flexor retinaculum of wrist$", "retinaculo-dos-flexores", "muscular"),
    (r"^pyramidalis$", "piramidal", "muscular"),
    (r"^linea alba$", "linha-alba", "muscular"),
    (r"^inguinal ligament$", "ligamento-inguinal", "muscular"),
    (r"^iliococcygeus$", "iliococcigeo", "muscular"),
    (r"^pubococcygeus$", "pubococcigeo", "muscular"),
    (r"^puborectalis$", "puborretal", "muscular"),
    (r"^tendinous arch of levator ani$", "arco-tendineo-do-levantador-do-anus", "muscular"),
    (r"^coccygeus$", "coccigeo", "muscular"),
    (r"^external anal sphincter$", "esfincter-externo-do-anus", "muscular"),
    (r"^gemellus superior$", "gemeo-superior", "muscular"),
    (r"^gemellus inferior$", "gemeo-inferior", "muscular"),
    (r"^obturator internus$", "obturador-interno", "muscular"),
    (r"^obturator externus$", "obturador-externo", "muscular"),
    (r"^quadratus femoris$", "quadrado-femoral", "muscular"),
    (r"^iliotibial tract$", "trato-iliotibial", "muscular"),
    (r"^popliteus$", "popliteo", "muscular"),
    (r"^plantaris$", "plantar-musculo", "muscular"),
    (r"^flexor digitorum longus$", "flexor-longo-dos-dedos", "muscular"),
    (r"^flexor hallucis longus$", "flexor-longo-do-halux", "muscular"),
    (r"^fibularis tertius$", "fibular-terceiro", "muscular"),
    (r"^extensor digitorum brevis$", "extensor-curto-dos-dedos", "muscular"),
    (r"^extensor hallucis brevis$", "extensor-curto-do-halux", "muscular"),
    (r"^abductor hallucis$", "abdutor-do-halux", "muscular"),
    (r"^flexor digitorum brevis$", "flexor-curto-dos-dedos", "muscular"),
    (r"^flexor accessorius$", "quadrado-plantar", "muscular"),
    (r"lumbrical of foot$", "lumbricais-do-pe", "muscular"),
    (r"plantar interosseous of foot$", "interosseos-plantares", "muscular"),
    (r"dorsal interossei of foot$", "interosseos-dorsais-do-pe", "muscular"),
    (r"^abductor digiti minimi of foot$", "abdutor-do-dedo-minimo-do-pe", "muscular"),
    (r"^flexor digiti minimi brevis of foot$", "flexor-curto-do-dedo-minimo-do-pe", "muscular"),
    (r"^opponens digiti minimi of foot$", "flexor-curto-do-dedo-minimo-do-pe", "muscular"),
    (r"adductor hallucis$", "adutor-do-halux", "muscular"),
    (r"flexor hallucis brevis$", "flexor-curto-do-halux", "muscular"),
    (r"^rectus abdominis$", "reto-do-abdome", "muscular"),
    (r"^external oblique$", "obliquo-externo", "muscular"),
    (r"^internal oblique$", "obliquo-interno", "muscular"),
    (r"^transversus abdominis$", "transverso-do-abdome", "muscular"),
    (r"^diaphragm$", "diafragma", "muscular"),
    (r"^external intercostal muscle$", "intercostais-externos", "muscular"),
    (r"^internal intercostal muscle$", "intercostais-internos", "muscular"),
    (r"^innermost intercostal muscle$", "intercostais-intimos", "muscular"),
    (r"^sternocleidomastoid$", "esternocleidomastoideo", "muscular"),
    (r"^scalenus anterior$", "escaleno-anterior", "muscular"),
    (r"^scalenus medius$", "escaleno-medio", "muscular"),
    (r"^scalenus posterior$", "escaleno-posterior", "muscular"),
    (r"^platysma$", "platisma", "muscular"),
    (r"masseter$", "masseter", "muscular"),
    (r"^temporalis$", "temporal-musculo", "muscular"),
    (r"^frontalis$|^occipitalis$|^aponeurosis of epicranius$", "occipitofrontal", "muscular"),
    (r"^temporoparietalis$", "temporoparietal", "muscular"),
    (r"^levator labii superioris alaeque nasi$", "levantador-do-labio-superior-e-da-asa-do-nariz", "muscular"),
    (r"^levator labii superioris$", "levantador-do-labio-superior", "muscular"),
    (r"^levator anguli oris$", "levantador-do-angulo-da-boca", "muscular"),
    (r"^depressor anguli oris$", "abaixador-do-angulo-da-boca", "muscular"),
    (r"^depressor labii inferioris$", "abaixador-do-labio-inferior", "muscular"),
    (r"^mentalis$", "mentual", "muscular"),
    (r"^risorius$", "risorio", "muscular"),
    (r"^zygomaticus minor$", "zigomatico-menor", "muscular"),
    (r"^nasalis$", "nasal-musculo", "muscular"),
    (r"^depressor septi nasi$", "abaixador-do-septo-nasal", "muscular"),
    (r"^procerus$", "procero", "muscular"),
    (r"^corrugator supercilii$", "corrugador-do-supercilio", "muscular"),
    (r"head of lateral pterygoid$", "pterigoideo-lateral", "muscular"),
    (r"^medial pterygoid$", "pterigoideo-medial", "muscular"),
    (r"belly of digastric$|^intermediate tendon$", "digastrico", "muscular"),
    (r"^mylohyoid$", "milo-hioideo", "muscular"),
    (r"^stylohyoid$", "estilo-hioideo", "muscular"),
    (r"^geniohyoid$", "genio-hioideo", "muscular"),
    (r"^sternohyoid$", "esterno-hioideo", "muscular"),
    (r"^omohyoid$", "omo-hioideo", "muscular"),
    (r"^thyrohyoid$", "tireo-hioideo", "muscular"),
    (r"^sternothyroid$", "esternotireoideo", "muscular"),
    (r"^splenius capitis$", "esplenio-da-cabeca", "muscular"),
    (r"^splenius cervicis$", "esplenio-do-pescoco", "muscular"),
    (r"^semispinalis capitis$", "semiespinal-da-cabeca", "muscular"),
    (r"^semispinalis cervicis$", "semiespinal-do-pescoco", "muscular"),
    (r"^semispinalis thoracis$", "semiespinal-do-torax", "muscular"),
    (r"^multifidus$", "multifido", "muscular"),
    (r"rotator$", "rotadores", "muscular"),
    (r"^rectus capitis posterior major$", "reto-posterior-maior-da-cabeca", "muscular"),
    (r"^rectus capitis posterior minor$", "reto-posterior-menor-da-cabeca", "muscular"),
    (r"^obliquus capitis superior$", "obliquo-superior-da-cabeca", "muscular"),
    (r"^obliquus capitis inferior$", "obliquo-inferior-da-cabeca", "muscular"),
    (r"longus colli$", "longo-do-pescoco", "muscular"),
    (r"^longus capitis$", "longo-da-cabeca", "muscular"),
    (r"^rectus capitis anterior$", "reto-anterior-da-cabeca", "muscular"),
    (r"^rectus capitis lateralis$", "reto-lateral-da-cabeca", "muscular"),
    (r"^serratus posterior superior$", "serratil-posterior-superior", "muscular"),
    (r"^serratus posterior inferior$", "serratil-posterior-inferior", "muscular"),
    (r"levatores costarum", "levantadores-das-costelas", "muscular"),
    (r"interspinales", "interespinais", "muscular"),
    (r"intertransversari", "intertransversarios", "muscular"),
    (r"^transversus thoracis$", "transverso-do-torax", "muscular"),
    (r"^subclavius$", "subclavio", "muscular"),
    (r"orbicularis oculi$", "orbicular-do-olho", "muscular"),
    (r"^orbicularis oris$", "orbicular-da-boca", "muscular"),
    (r"^zygomaticus major$", "zigomatico-maior", "muscular"),
    (r"^buccinator$", "bucinador", "muscular"),
    (r"^iliocostalis (lumborum|thoracis|cervicis)$", "iliocostal", "muscular"),
    (r"^longissimus (thoracis|cervicis|capitis)$", "longuissimo", "muscular"),
    (r"^spinalis (thoracis|cervicis|capitis)$", "espinal-musculo", "muscular"),
    (r"^gluteus maximus$", "gluteo-maximo", "muscular"),
    (r"^gluteus medius$", "gluteo-medio", "muscular"),
    (r"^gluteus minimus$", "gluteo-minimo", "muscular"),
    (r"^piriformis$", "piriforme", "muscular"),
    (r"^iliacus$", "iliaco", "muscular"),
    (r"^psoas major$", "psoas-maior", "muscular"),
    (r"^quadratus lumborum$", "quadrado-do-lombo", "muscular"),
    (r"^tensor fasciae latae$", "tensor-da-fascia-lata", "muscular"),
    (r"^sartorius$", "sartorio", "muscular"),
    (r"^rectus femoris$", "reto-femoral", "muscular"),
    (r"^vastus lateralis$", "vasto-lateral", "muscular"),
    (r"^vastus medialis$", "vasto-medial", "muscular"),
    (r"^vastus intermedius$", "vasto-intermedio", "muscular"),
    (r"^adductor longus$", "adutor-longo", "muscular"),
    (r"^adductor brevis$", "adutor-curto", "muscular"),
    (r"^adductor (magnus|minimus)$", "adutor-magno", "muscular"),
    (r"^gracilis$", "gracil", "muscular"),
    (r"^pectineus$", "pectineo", "muscular"),
    (r"biceps femoris$", "biceps-femoral", "muscular"),
    (r"^semitendinosus$", "semitendineo", "muscular"),
    (r"^semimembranosus$", "semimembranaceo", "muscular"),
    (r"gastrocnemius$", "gastrocnemio", "muscular"),
    (r"^soleus$", "soleo", "muscular"),
    (r"^calcaneal tendon$", "tendao-do-calcaneo", "muscular"),
    (r"^tibialis anterior$", "tibial-anterior", "muscular"),
    (r"^tibialis posterior$", "tibial-posterior", "muscular"),
    (r"^fibularis longus$", "fibular-longo", "muscular"),
    (r"^fibularis brevis$", "fibular-curto", "muscular"),
    (r"^extensor digitorum longus$", "extensor-longo-dos-dedos", "muscular"),
    (r"^extensor hallucis longus$", "extensor-longo-do-halux", "muscular"),
    # ---------------- nervoso ----------------
    (r"^white matter structure of cerebral hemisphere$", "substancia-branca-cerebral", "nervoso"),
    (r"^(superior|middle) frontal gyrus$|^orbital gyri straight gyrus$", "lobo-frontal", "nervoso"),
    (r"^precentral gyrus$", "giro-pre-central", "nervoso"),
    (r"^postcentral gyrus$", "giro-pos-central", "nervoso"),
    (r"^(superior parietal lobule precuneus|supramarginal gyrus|angular gyrus)$", "lobo-parietal", "nervoso"),
    (r"superior temporal gyrus$|^(middle|inferior) temporal gyrus$|^fusiform gyrus$", "lobo-temporal", "nervoso"),
    (r"^occipital lobe$", "lobo-occipital", "nervoso"),
    (r"^insula$|^accessory short gyrus$", "insula", "nervoso"),
    (r"^(cingulate|parahippocampal) gyrus$", "lobo-limbico", "nervoso"),
    (r"^hippocampus proper$", "hipocampo", "nervoso"),
    (r"^amygdala$|^stria terminalis$", "corpo-amigdaloide", "nervoso"),
    (r"limb of internal capsule$", "capsula-interna", "nervoso"),
    (r"^(anterior|posterior) commissure$|^lamina terminalis$", "comissuras-cerebrais", "nervoso"),
    (r"^choroid plexus of cerebral hemisphere$", "plexo-corioide", "nervoso"),
    (r"^septum pellucidum$", "septo-pelucido", "nervoso"),
    (r"^habenula$|^stria medullaris of thalamus$", "epitalamo", "nervoso"),
    (r"^corpus callosum$", "corpo-caloso", "nervoso"),
    (r"^fornix of forebrain$|^commissure of fornix", "fornice", "nervoso"),
    (r"^thalamus$|geniculate body$", "talamo", "nervoso"),
    (r"^hypothalamus$|^mammillary body$|^tuber cinereum$", "hipotalamo", "nervoso"),
    (r"^caudate nucleus$", "nucleo-caudado", "nervoso"),
    (r"^(putamen|globus pallidus)$", "nucleo-lentiforme", "nervoso"),
    (r"^lateral ventricle$|^third ventricle$|^fourth ventricle$|^cerebral aqueduct$|^interventricular foramen$|^central canal of spinal cord$", "sistema-ventricular", "nervoso"),
    (r"^midbrain$|^cerebral peduncle$|colliculus$|^interpeduncular fossa$", "mesencefalo", "nervoso"),
    (r"^pons$", "ponte", "nervoso"),
    (r"^medulla oblongata$", "bulbo", "nervoso"),
    (r"^cerebellum$", "cerebelo", "nervoso"),
    (r"^optic (nerve|chiasm|tract)$", "via-optica", "nervoso"),
    (r"^eyeball$", "bulbo-do-olho", "nervoso"),
    # ---------------- cardiovascular ----------------
    (r"^wall of heart$", "coracao", "cardiovascular"),
    (r"^(mitral|tricuspid|pulmonary) valve$", "valvas-cardiacas", "cardiovascular"),
    (r"papillary muscle", "musculos-papilares", "cardiovascular"),
    (r"coronary artery$|branches of (left|right) coronary artery$|^posterolateral branch of right coronary artery$", "arterias-coronarias", "cardiovascular"),
    (r"cardiac vein|^coronary sinus$|veins of (left )?ventricle$", "veias-cardiacas", "cardiovascular"),
    (r"^(ascending aorta|arch of aorta|descending aorta)$", "aorta", "cardiovascular"),
    (r"^brachiocephalic artery$", "tronco-braquiocefalico", "cardiovascular"),
    (r"^common carotid artery$", "carotida-comum", "cardiovascular"),
    (r"^subclavian artery$", "arteria-subclavia", "cardiovascular"),
    (r"^(celiac artery|common hepatic artery|splenic artery|gastric artery)$", "tronco-celiaco", "cardiovascular"),
    (r"^superior mesenteric artery$", "mesenterica-superior", "cardiovascular"),
    (r"^inferior mesenteric artery$", "mesenterica-inferior", "cardiovascular"),
    (r"^renal artery$", "arteria-renal", "cardiovascular"),
    (r"^(common|external|internal) iliac artery$", "arterias-iliacas", "cardiovascular"),
    (r"^pulmonary artery$", "tronco-pulmonar", "cardiovascular"),
    (r"^pulmonary vein$", "veias-pulmonares", "cardiovascular"),
    (r"^superior vena cava$", "veia-cava-superior", "cardiovascular"),
    (r"^brachiocephalic vein$", "veias-braquiocefalicas", "cardiovascular"),
    (r"^inferior vena cava$", "veia-cava-inferior", "cardiovascular"),
    (r"^internal jugular vein$", "jugular-interna", "cardiovascular"),
    (r"^subclavian vein$", "veia-subclavia", "cardiovascular"),
    (r"^(splenic vein|superior mesenteric vein)$", "sistema-porta", "cardiovascular"),
    (r"^renal vein$", "veia-renal", "cardiovascular"),
    (r"^(common|external|internal) iliac vein$", "veias-iliacas", "cardiovascular"),
    # ---------------- respiratório ----------------
    (r"^thyroid cartilage$", "laringe", "respiratorio"),
    (r"^trachea$", "traqueia", "respiratorio"),
    (r"^bronchus$", "bronquios", "respiratorio"),
    (r"lobe of lung$", "pulmao", "respiratorio"),  # vira pulmao-direito / pulmao-esquerdo
    (r"^set of nasal cartilages$", "cartilagens-nasais", "respiratorio"),
    # ---------------- digestório ----------------
    (r"(incisor|canine|premolar|molar) tooth$", "dentes", "digestorio"),
    (r"^esophagus$", "esofago", "digestorio"),
    (r"^stomach$", "estomago", "digestorio"),
    (r"^duodenum$", "duodeno", "digestorio"),
    (r"^(jejunum|ileum)$", "jejuno-e-ileo", "digestorio"),
    (r"^colon$|taenia$", "colo", "digestorio"),
    (r"^appendix$", "apendice-vermiforme", "digestorio"),
    (r"^rectum$", "reto", "digestorio"),
    (r"^liver$", "figado", "digestorio"),
    (r"^gallbladder$", "vesicula-biliar", "digestorio"),
    (r"^pancreas$|^pancreatic duct$", "pancreas", "digestorio"),
    # ---------------- urinário ----------------
    (r"^kidney$", "rim", "urinario"),
    (r"^ureter$", "ureter", "urinario"),
    (r"^urinary bladder$", "bexiga-urinaria", "urinario"),
    (r"^urethra$", "uretra", "urinario"),
    # ---------------- genital masculino ----------------
    (r"^testis$", "testiculo", "genital"),
    (r"^epididymis$", "epididimo", "genital"),
    (r"^deferent duct$", "ducto-deferente", "genital"),
    (r"^seminal vesicle$", "glandula-seminal", "genital"),
    (r"^prostate$", "prostata", "genital"),
    (r"^corpus cavernosum of penis$", "corpos-cavernosos", "genital"),
    (r"^corpus spongiosum of penis$", "corpo-esponjoso", "genital"),
    (r"^glans penis$", "glande-do-penis", "genital"),
    # ---------------- endócrino e linfático ----------------
    (r"^pituitary gland$", "hipofise", "endocrino"),
    (r"^pineal body$", "glandula-pineal", "endocrino"),
    (r"^adrenal gland$", "glandula-suprarrenal", "endocrino"),
    (r"^lobe of thymus$", "timo", "endocrino"),
    (r"^spleen$", "baco", "endocrino"),
    # ---------------- tegumentar ----------------
    (r"^skin$", "pele", "tegumentar"),
    (r"^ear$", "orelha-externa", "tegumentar"),
]

LADOS = {"right": "D", "left": "E"}

ORDINAIS = {
    "first": 1, "second": 2, "third": 3, "fourth": 4, "fifth": 5, "sixth": 6,
    "seventh": 7, "eighth": 8, "ninth": 9, "tenth": 10, "eleventh": 11, "twelfth": 12,
}

# chaves com número: o ordinal do nome inglês vira parte da chave
NUMERADAS = {
    "VERT_C": "vertebra-c{}",
    "VERT_T": "vertebra-t{}",
    "VERT_L": "vertebra-l{}",
    "COSTELA": "costela-{}",
    "METACARPAL": "metacarpal-{}",
    "METATARSAL": "metatarsal-{}",
}


FILEIRAS = {"proximal": "proximal", "middle": "media", "distal": "distal"}
DEDOS = {
    "thumb": 1, "index finger": 2, "middle finger": 3, "ring finger": 4, "little finger": 5,
    "big toe": 1, "second toe": 2, "third toe": 3, "fourth toe": 4, "little toe": 5,
}


def chave_da_falange(n):
    """'proximal phalanx of index finger' -> 'falange-proximal-da-mao-2'."""
    fileira, _, dedo = n.partition(" phalanx of ")
    regiao = "do-pe" if dedo.endswith("toe") else "da-mao"
    return f"falange-{FILEIRAS[fileira]}-{regiao}-{DEDOS[dedo]}"


def classificar(nome):
    n = nome.strip()
    lado = ""
    # o lado pode vir no começo ("Right femur") ou no meio ("Long head of left biceps")
    m = re.search(r"\b(right|left)\b", n, re.I)
    if m:
        lado = LADOS[m.group(1).lower()]
        n = (n[: m.start()] + n[m.end():]).replace("  ", " ")
    n = n.strip().lower()
    for regra, chave, sistema in REGRAS:
        if re.search(regra, n):
            if chave == "FALANGE":
                return chave_da_falange(n), lado, sistema
            if chave in NUMERADAS:
                numero = ORDINAIS[n.split()[0]]
                return NUMERADAS[chave].format(numero), lado, sistema
            if chave == "pulmao":
                return ("pulmao-direito" if lado == "D" else "pulmao-esquerdo"), "", sistema
            return chave, lado, sistema
    return None


def main():
    saida = []
    for linha in open(sys.argv[1], encoding="utf-8"):
        fma, nome = linha.rstrip("\n").split("\t")
        r = classificar(nome)
        if r:
            chave, lado, sistema = r
            saida.append({"fma": fma, "nome_en": nome, "chave": chave, "lado": lado, "sistema": sistema, "arquivo": fma + ".stl"})
    json.dump(saida, open("catalogo.json", "w"), ensure_ascii=False, indent=1)
    chaves = sorted({s["chave"] for s in saida})
    print(len(saida), "malhas em", len(chaves), "estruturas")
    usadas = {r[1] for r in REGRAS}
    faltando = usadas - set(chaves)
    print("regras sem malha:", sorted(faltando))


if __name__ == "__main__":
    main()
