// Músculos individuais do antebraço e da mão que antes eram uma peça só.

import { m } from "./util";

const MS = "Membro superior";

export default [
  /* ---------------- antebraço posterior ---------------- */
  m({
    id: "extensor-radial-longo-do-carpo",
    nome: "Músculo extensor radial longo do carpo",
    latim: "Musculus extensor carpi radialis longus",
    regiao: MS,
    grupo: "extensores-radiais-do-carpo",
    origem:
      "Terço distal da crista supraepicondilar lateral do úmero e septo intermuscular lateral.",
    insercao: "Face dorsal da base do II metacarpal.",
    acao: "Estende e abduz (desvio radial) o punho; ajuda a fletir o cotovelo.",
    nervos: "Nervo radial (antes da divisão).",
    vasos: "Artéria recorrente radial e artéria radial.",
    clinica:
      "Essencial para fechar a mão com força: estabiliza o punho em extensão enquanto os flexores dos dedos trabalham.",
  }),
  m({
    id: "extensor-radial-curto-do-carpo",
    nome: "Músculo extensor radial curto do carpo",
    latim: "Musculus extensor carpi radialis brevis",
    regiao: MS,
    grupo: "extensores-radiais-do-carpo",
    origem:
      "Epicôndilo lateral do úmero (tendão extensor comum) e ligamento colateral radial.",
    insercao: "Face dorsal da base do III metacarpal.",
    acao: "Estende e abduz o punho.",
    nervos: "Ramo profundo do nervo radial.",
    vasos: "Artéria recorrente radial.",
    clinica:
      "Principal sede da epicondilite lateral ('cotovelo de tenista'): degeneração de sua origem por esforço repetitivo.",
  }),
  m({
    id: "abdutor-longo-do-polegar",
    nome: "Músculo abdutor longo do polegar",
    latim: "Musculus abductor pollicis longus",
    regiao: MS,
    grupo: "abdutor-e-extensores-do-polegar",
    origem: "Faces posteriores da ulna, do rádio e da membrana interóssea.",
    insercao: "Face lateral da base do I metacarpal.",
    acao: "Abduz e estende o polegar na articulação carpometacarpal; ajuda a abduzir o punho.",
    nervos: "Nervo interósseo posterior (ramo profundo do radial).",
    vasos: "Artéria interóssea posterior.",
    clinica:
      "Divide com o extensor curto do polegar o 1º compartimento dorsal do punho: a tenossinovite de De Quervain dói no processo estiloide do rádio (teste de Finkelstein).",
  }),
  m({
    id: "extensor-curto-do-polegar",
    nome: "Músculo extensor curto do polegar",
    latim: "Musculus extensor pollicis brevis",
    regiao: MS,
    grupo: "abdutor-e-extensores-do-polegar",
    origem: "Face posterior do rádio e membrana interóssea, abaixo do abdutor longo.",
    insercao: "Face dorsal da base da falange proximal do polegar.",
    acao: "Estende o polegar nas articulações metacarpofalângica e carpometacarpal.",
    nervos: "Nervo interósseo posterior.",
    vasos: "Artéria interóssea posterior.",
    clinica:
      "Seu tendão, com o do abdutor longo, forma o limite lateral (anterior) da tabaqueira anatômica.",
  }),
  m({
    id: "extensor-longo-do-polegar",
    nome: "Músculo extensor longo do polegar",
    latim: "Musculus extensor pollicis longus",
    regiao: MS,
    grupo: "abdutor-e-extensores-do-polegar",
    origem: "Face posterior do terço médio da ulna e membrana interóssea.",
    insercao: "Face dorsal da base da falange distal do polegar.",
    acao: "Estende a falange distal e todas as articulações do polegar; leva o polegar para trás.",
    nervos: "Nervo interósseo posterior.",
    vasos: "Artéria interóssea posterior.",
    clinica:
      "Contorna o tubérculo dorsal (de Lister) do rádio como uma polia; pode romper semanas após uma fratura de Colles. Seu tendão é o limite medial da tabaqueira anatômica.",
  }),

  /* ---------------- eminência tenar e adutor ---------------- */
  m({
    id: "abdutor-curto-do-polegar",
    nome: "Músculo abdutor curto do polegar",
    latim: "Musculus abductor pollicis brevis",
    regiao: MS,
    grupo: "musculos-tenares",
    origem: "Retináculo dos flexores e tubérculos do escafoide e do trapézio.",
    insercao: "Lado lateral da base da falange proximal do polegar.",
    acao: "Abduz o polegar (afasta-o da palma, em ângulo reto) e ajuda na oposição.",
    nervos: "Ramo recorrente (motor) do nervo mediano.",
    vasos: "Ramo palmar superficial da artéria radial.",
    clinica:
      "O mais superficial da eminência tenar; sua atrofia é sinal tardio da síndrome do túnel do carpo. Testa-se apontando o polegar para o teto com a mão espalmada.",
  }),
  m({
    id: "flexor-curto-do-polegar",
    nome: "Músculo flexor curto do polegar",
    latim: "Musculus flexor pollicis brevis",
    regiao: MS,
    grupo: "musculos-tenares",
    origem:
      "Cabeça superficial: retináculo dos flexores e trapézio. Cabeça profunda: trapezoide e capitato.",
    insercao:
      "Lado lateral da base da falange proximal do polegar (com o sesamoide lateral).",
    acao: "Flete o polegar nas articulações metacarpofalângica e carpometacarpal.",
    nervos:
      "Cabeça superficial: ramo recorrente do mediano. Cabeça profunda: ramo profundo do ulnar.",
    vasos: "Ramo palmar superficial da artéria radial.",
    clinica:
      "Inervação dupla: por isso a flexão do polegar costuma ser poupada em lesões isoladas do mediano.",
  }),
  m({
    id: "oponente-do-polegar",
    nome: "Músculo oponente do polegar",
    latim: "Musculus opponens pollicis",
    regiao: MS,
    grupo: "musculos-tenares",
    origem: "Retináculo dos flexores e tubérculo do trapézio.",
    insercao: "Toda a margem lateral do I metacarpal.",
    acao: "Opõe o polegar: roda medialmente e flete o I metacarpal para que a polpa do polegar encontre a dos outros dedos.",
    nervos: "Ramo recorrente do nervo mediano.",
    vasos: "Ramo palmar superficial da artéria radial.",
    clinica:
      "A oposição é o movimento mais característico da mão humana; perdê-la ('mão de macaco') na lesão do mediano compromete a pinça.",
  }),
  m({
    id: "adutor-do-polegar",
    nome: "Músculo adutor do polegar",
    latim: "Musculus adductor pollicis",
    regiao: MS,
    grupo: "musculos-tenares",
    origem:
      "Cabeça oblíqua: bases do II e III metacarpais e capitato. Cabeça transversa: face palmar do corpo do III metacarpal.",
    insercao:
      "Lado medial da base da falange proximal do polegar (com o sesamoide medial).",
    acao: "Aduz o polegar contra a palma, dando força à pinça lateral.",
    nervos: "Ramo profundo do nervo ulnar.",
    vasos: "Arco palmar profundo.",
    clinica:
      "Não pertence à eminência tenar (é profundo e inervado pelo ulnar). Na lesão do ulnar, o paciente flete a falange distal do polegar para segurar um papel (sinal de Froment).",
  }),

  /* ---------------- eminência hipotenar ---------------- */
  m({
    id: "abdutor-do-dedo-minimo-da-mao",
    nome: "Músculo abdutor do dedo mínimo da mão",
    latim: "Musculus abductor digiti minimi manus",
    regiao: MS,
    grupo: "musculos-hipotenares",
    origem: "Osso pisiforme e tendão do flexor ulnar do carpo.",
    insercao: "Lado medial da base da falange proximal do V dedo.",
    acao: "Abduz o dedo mínimo e ajuda a fletir a articulação metacarpofalângica.",
    nervos: "Ramo profundo do nervo ulnar.",
    vasos: "Ramo palmar profundo da artéria ulnar.",
    clinica:
      "O mais superficial da eminência hipotenar; sua fraqueza (o mínimo fica abduzido, sinal de Wartenberg) ocorre na lesão do ulnar.",
  }),
  m({
    id: "flexor-curto-do-dedo-minimo-da-mao",
    nome: "Músculo flexor curto do dedo mínimo da mão",
    latim: "Musculus flexor digiti minimi brevis manus",
    regiao: MS,
    grupo: "musculos-hipotenares",
    origem: "Hâmulo do hamato e retináculo dos flexores.",
    insercao: "Lado medial da base da falange proximal do V dedo.",
    acao: "Flete o dedo mínimo na articulação metacarpofalângica.",
    nervos: "Ramo profundo do nervo ulnar.",
    vasos: "Ramo palmar profundo da artéria ulnar.",
    clinica: "Pode estar ausente ou fundido ao abdutor.",
  }),
  m({
    id: "oponente-do-dedo-minimo",
    nome: "Músculo oponente do dedo mínimo",
    latim: "Musculus opponens digiti minimi",
    regiao: MS,
    grupo: "musculos-hipotenares",
    origem: "Hâmulo do hamato e retináculo dos flexores.",
    insercao: "Margem medial do V metacarpal.",
    acao: "Leva o V metacarpal para a frente e o roda lateralmente, aprofundando a concha da palma.",
    nervos: "Ramo profundo do nervo ulnar.",
    vasos: "Ramo palmar profundo da artéria ulnar.",
    clinica: "Junto com o oponente do polegar, permite 'fazer concha' com a mão.",
  }),

  /* ---------------- músculos curtos da palma ---------------- */
  m({
    id: "lumbricais-da-mao",
    nome: "Músculos lumbricais da mão",
    latim: "Musculi lumbricales manus",
    regiao: MS,
    grupo: "lumbricais-e-interosseos-da-mao",
    origem: "Tendões do flexor profundo dos dedos, na palma.",
    insercao: "Lado radial das expansões extensoras dos dedos II a V.",
    acao: "Fletem as articulações metacarpofalângicas e estendem as interfalângicas (posição de 'escrever').",
    nervos: "1º e 2º: nervo mediano. 3º e 4º: ramo profundo do nervo ulnar.",
    vasos: "Arcos palmares superficial e profundo.",
    clinica:
      "São os únicos músculos que nascem de tendões. Na lesão do ulnar, o 4º e o 5º dedos ficam em garra porque perdem os lumbricais e interósseos.",
  }),
  m({
    id: "interosseos-palmares",
    nome: "Músculos interósseos palmares",
    latim: "Musculi interossei palmares",
    regiao: MS,
    grupo: "lumbricais-e-interosseos-da-mao",
    origem: "Faces palmares dos metacarpais II, IV e V (do lado voltado para o III).",
    insercao: "Expansões extensoras e bases das falanges proximais dos mesmos dedos.",
    acao: "Aduzem os dedos em direção ao III (PAD: palmares aduzem); fletem as metacarpofalângicas e estendem as interfalângicas.",
    nervos: "Ramo profundo do nervo ulnar.",
    vasos: "Artérias metacarpais palmares.",
    clinica:
      "Teste: segurar um papel entre os dedos estendidos; a força diminui na lesão do ulnar.",
  }),
  m({
    id: "interosseos-dorsais-da-mao",
    nome: "Músculos interósseos dorsais da mão",
    latim: "Musculi interossei dorsales manus",
    regiao: MS,
    grupo: "lumbricais-e-interosseos-da-mao",
    origem: "Faces adjacentes dos metacarpais (músculos bipenados, quatro).",
    insercao:
      "Bases das falanges proximais e expansões extensoras dos dedos II, III (dos dois lados) e IV.",
    acao: "Abduzem os dedos a partir do eixo do III (DAB: dorsais abduzem); fletem as metacarpofalângicas e estendem as interfalângicas.",
    nervos: "Ramo profundo do nervo ulnar.",
    vasos: "Artérias metacarpais dorsais e palmares.",
    clinica:
      "A atrofia do 1º interósseo dorsal, entre o polegar e o indicador, é visível na lesão crônica do ulnar.",
  }),
];
