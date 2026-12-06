// Músculos individuais da pelve, do quadril, da coxa, da perna e do pé que antes
// eram uma peça só (levantador do ânus, gêmeos, vastos, adutores, plantares...).

import { m } from "./util";

const MI = "Membro inferior";

export default [
  /* ---------------- diafragma da pelve ---------------- */
  m({
    id: "pubococcigeo",
    nome: "Músculo pubococcígeo",
    latim: "Musculus pubococcygeus",
    regiao: "Pelve",
    grupo: "diafragma-da-pelve",
    origem:
      "Face posterior do corpo do púbis e parte anterior do arco tendíneo do levantador do ânus.",
    insercao:
      "Corpo anococcígeo e cóccix; fibras mediais para o corpo do períneo, a próstata ou a vagina.",
    acao: "Sustenta as vísceras pélvicas e ajuda a fechar a uretra, a vagina e o reto.",
    nervos: "Nervo para o levantador do ânus (S4) e ramos do nervo pudendo.",
    vasos: "Artérias glútea inferior, pudenda interna e vesical inferior.",
    clinica:
      "Parte principal do levantador do ânus. Lesado em partos vaginais; seu fortalecimento (exercícios de Kegel) trata a incontinência urinária de esforço.",
  }),
  m({
    id: "puborretal",
    nome: "Músculo puborretal",
    latim: "Musculus puborectalis",
    regiao: "Pelve",
    grupo: "diafragma-da-pelve",
    origem: "Face posterior dos corpos dos púbis.",
    insercao:
      "Une-se ao do outro lado atrás da junção anorretal, formando uma alça em U.",
    acao: "Puxa a junção anorretal para a frente e mantém o ângulo anorretal (cerca de 90°), essencial para a continência fecal; relaxa na evacuação.",
    nervos: "Nervo para o levantador do ânus (S4) e nervo pudendo.",
    vasos: "Artérias retais inferior e média.",
    clinica:
      "A contração paradoxal na hora de evacuar (dissinergia) causa constipação; a lesão causa incontinência fecal.",
  }),
  m({
    id: "iliococcigeo",
    nome: "Músculo iliococcígeo",
    latim: "Musculus iliococcygeus",
    regiao: "Pelve",
    grupo: "diafragma-da-pelve",
    origem:
      "Parte posterior do arco tendíneo do levantador do ânus e espinha isquiática.",
    insercao: "Corpo anococcígeo e cóccix.",
    acao: "Eleva o assoalho pélvico e sustenta as vísceras.",
    nervos: "Nervo para o levantador do ânus (S4).",
    vasos: "Artéria glútea inferior.",
    clinica:
      "Parte mais fina e posterior do levantador do ânus, às vezes quase só aponeurótica.",
  }),
  m({
    id: "arco-tendineo-do-levantador-do-anus",
    nome: "Arco tendíneo do músculo levantador do ânus",
    latim: "Arcus tendineus musculi levatoris ani",
    regiao: "Pelve",
    grupo: "diafragma-da-pelve",
    resumo:
      "Espessamento da fáscia do obturador interno de onde nasce o levantador do ânus.",
    descricao:
      "Faixa fibrosa que vai da face posterior do púbis até a espinha isquiática, sobre a fáscia do obturador interno.",
    origem: "Corpo do púbis.",
    insercao: "Espinha isquiática.",
    acao: "Ponto de origem do pubococcígeo e do iliococcígeo; transmite a tensão do assoalho pélvico à parede da pelve.",
    nervos: "—",
    vasos: "—",
    clinica:
      "Seu descolamento após o parto contribui para o prolapso de órgãos pélvicos; é ponto de fixação em cirurgias de reparo.",
  }),

  /* ---------------- quadril profundo ---------------- */
  m({
    id: "obturador-interno",
    nome: "Músculo obturador interno",
    latim: "Musculus obturatorius internus",
    regiao: "Pelve / Membro inferior",
    grupo: "obturador-interno-e-gemeos",
    origem:
      "Face pélvica da membrana obturadora e dos ossos que contornam o forame obturado.",
    insercao: "Face medial do trocanter maior do fêmur, acima da fossa trocantérica.",
    acao: "Roda lateralmente a coxa estendida e a abduz quando fletida; mantém a cabeça do fêmur no acetábulo.",
    nervos: "Nervo para o obturador interno (L5 a S2).",
    vasos: "Artérias pudenda interna e obturatória.",
    clinica:
      "Seu tendão sai da pelve pelo forame isquiático menor, dobrando-se em ângulo reto sobre o ísquio. A fáscia que o cobre forma o canal do pudendo (de Alcock).",
  }),
  m({
    id: "gemeo-superior",
    nome: "Músculo gêmeo superior",
    latim: "Musculus gemellus superior",
    regiao: MI,
    grupo: "obturador-interno-e-gemeos",
    origem: "Face externa da espinha isquiática.",
    insercao: "Tendão do obturador interno, até a face medial do trocanter maior.",
    acao: "Roda lateralmente a coxa, junto com o obturador interno.",
    nervos: "Nervo para o obturador interno (L5 a S2).",
    vasos: "Artéria glútea inferior.",
    clinica: "O nervo isquiático passa sobre ele, abaixo do piriforme.",
  }),
  m({
    id: "gemeo-inferior",
    nome: "Músculo gêmeo inferior",
    latim: "Musculus gemellus inferior",
    regiao: MI,
    grupo: "obturador-interno-e-gemeos",
    origem: "Parte superior do túber isquiático.",
    insercao: "Tendão do obturador interno, até a face medial do trocanter maior.",
    acao: "Roda lateralmente a coxa.",
    nervos: "Nervo para o quadrado femoral (L4 a S1).",
    vasos: "Artéria circunflexa femoral medial.",
    clinica: "Com o gêmeo superior e o obturador interno forma o 'tríceps do quadril'.",
  }),

  /* ---------------- quadríceps ---------------- */
  m({
    id: "vasto-lateral",
    nome: "Músculo vasto lateral",
    latim: "Musculus vastus lateralis",
    regiao: MI,
    grupo: "vastos",
    origem:
      "Parte superior da linha intertrocantérica, margem do trocanter maior, tuberosidade glútea e lábio lateral da linha áspera.",
    insercao:
      "Base e margem lateral da patela, pelo tendão do quadríceps; por meio do ligamento da patela, na tuberosidade da tíbia.",
    acao: "Estende a perna no joelho.",
    nervos: "Nervo femoral (L2 a L4).",
    vasos: "Ramo descendente da artéria circunflexa femoral lateral.",
    clinica:
      "O maior componente do quadríceps. Local seguro para injeções intramusculares (terço médio da face lateral da coxa), sobretudo em lactentes.",
  }),
  m({
    id: "vasto-medial",
    nome: "Músculo vasto medial",
    latim: "Musculus vastus medialis",
    regiao: MI,
    grupo: "vastos",
    origem:
      "Parte inferior da linha intertrocantérica, linha espiral e lábio medial da linha áspera.",
    insercao:
      "Margem medial da patela e tendão do quadríceps; tuberosidade da tíbia pelo ligamento da patela.",
    acao: "Estende a perna; suas fibras oblíquas inferiores puxam a patela medialmente.",
    nervos: "Nervo femoral (L2 a L4).",
    vasos: "Artérias femoral e femoral profunda.",
    clinica:
      "A parte oblíqua (vasto medial oblíquo, a 'gota' acima do joelho) impede a luxação lateral da patela; atrofia rápido após lesões do joelho e é foco da reabilitação.",
  }),
  m({
    id: "vasto-intermedio",
    nome: "Músculo vasto intermédio",
    latim: "Musculus vastus intermedius",
    regiao: MI,
    grupo: "vastos",
    origem: "Faces anterior e lateral dos dois terços superiores do corpo do fêmur.",
    insercao: "Face profunda do tendão do quadríceps, na base da patela.",
    acao: "Estende a perna.",
    nervos: "Nervo femoral (L2 a L4).",
    vasos: "Artéria circunflexa femoral lateral.",
    clinica:
      "Fica sob o reto femoral. Suas fibras mais profundas formam o articular do joelho, que levanta a bolsa suprapatelar durante a extensão.",
  }),

  /* ---------------- adutores ---------------- */
  m({
    id: "adutor-longo",
    nome: "Músculo adutor longo",
    latim: "Musculus adductor longus",
    regiao: MI,
    grupo: "adutores-da-coxa",
    origem: "Corpo do púbis, abaixo da crista púbica.",
    insercao: "Terço médio do lábio medial da linha áspera.",
    acao: "Aduz a coxa e ajuda a fleti-la e a rodá-la medialmente.",
    nervos: "Nervo obturatório, divisão anterior (L2 a L4).",
    vasos: "Artérias femoral profunda e obturatória.",
    clinica:
      "Seu tendão é palpável na virilha; o estiramento dele é a lesão de virilha mais comum no futebol. Margem medial do trígono femoral.",
  }),
  m({
    id: "adutor-curto",
    nome: "Músculo adutor curto",
    latim: "Musculus adductor brevis",
    regiao: MI,
    grupo: "adutores-da-coxa",
    origem: "Corpo e ramo inferior do púbis.",
    insercao: "Linha pectínea e parte proximal da linha áspera.",
    acao: "Aduz e flete a coxa.",
    nervos: "Nervo obturatório (L2 a L4).",
    vasos: "Artérias femoral profunda e obturatória.",
    clinica:
      "As divisões anterior e posterior do nervo obturatório passam à frente e atrás dele, o que ajuda a localizá-las em bloqueios anestésicos.",
  }),
  m({
    id: "adutor-magno",
    nome: "Músculo adutor magno",
    latim: "Musculus adductor magnus",
    regiao: MI,
    grupo: "adutores-da-coxa",
    modelo: "Partes adutora e isquiotibial (inclui o adutor mínimo).",
    origem:
      "Parte adutora: ramo inferior do púbis e ramo do ísquio. Parte isquiotibial: túber isquiático.",
    insercao:
      "Parte adutora: tuberosidade glútea, linha áspera e linha supracondilar medial. Parte isquiotibial: tubérculo adutor do fêmur.",
    acao: "Aduz a coxa; a parte adutora a flete e a parte isquiotibial a estende.",
    nervos:
      "Parte adutora: nervo obturatório. Parte isquiotibial: parte tibial do nervo isquiático.",
    vasos: "Artérias femoral profunda, obturatória e poplítea.",
    clinica:
      "O maior adutor. Entre suas duas partes fica o hiato dos adutores, por onde os vasos femorais chegam à fossa poplítea; o tubérculo adutor é referência para achar a epífise distal do fêmur.",
  }),

  /* ---------------- perna lateral ---------------- */
  m({
    id: "fibular-longo",
    nome: "Músculo fibular longo",
    latim: "Musculus fibularis longus",
    regiao: MI,
    grupo: "fibulares",
    origem: "Cabeça da fíbula e dois terços superiores da face lateral da fíbula.",
    insercao:
      "Base do I metatarsal e cuneiforme medial, depois de cruzar a planta pelo sulco do cuboide.",
    acao: "Everte o pé e ajuda na flexão plantar; sustenta o arco transverso e o longitudinal lateral.",
    nervos: "Nervo fibular superficial (L5 a S2).",
    vasos: "Artérias tibial anterior e fibular.",
    clinica:
      "Com o tibial anterior forma um 'estribo' sob o pé. Lesão do nervo fibular comum (no colo da fíbula) abole a eversão e a dorsiflexão: pé caído.",
  }),
  m({
    id: "fibular-curto",
    nome: "Músculo fibular curto",
    latim: "Musculus fibularis brevis",
    regiao: MI,
    grupo: "fibulares",
    origem: "Dois terços inferiores da face lateral da fíbula.",
    insercao: "Tuberosidade da base do V metatarsal.",
    acao: "Everte o pé e ajuda na flexão plantar.",
    nervos: "Nervo fibular superficial (L5 a S2).",
    vasos: "Artéria fibular.",
    clinica:
      "Na entorse por inversão pode arrancar um fragmento da tuberosidade do V metatarsal (fratura por avulsão). Seu tendão passa atrás do maléolo lateral, sob o retináculo dos fibulares, e pode luxar.",
  }),

  /* ---------------- dorso do pé ---------------- */
  m({
    id: "extensor-curto-dos-dedos",
    nome: "Músculo extensor curto dos dedos",
    latim: "Musculus extensor digitorum brevis",
    regiao: MI,
    grupo: "extensores-curtos-do-pe",
    origem:
      "Face superolateral do calcâneo, seio do tarso e retináculo inferior dos extensores.",
    insercao: "Tendões do extensor longo dos dedos para os dedos II a IV.",
    acao: "Estende os dedos II a IV.",
    nervos: "Nervo fibular profundo (S1 e S2).",
    vasos: "Artérias tarsal lateral e dorsal do pé.",
    clinica:
      "Forma um pequeno relevo mole no dorso lateral do pé que pode ser confundido com edema ou tumor.",
  }),
  m({
    id: "extensor-curto-do-halux",
    nome: "Músculo extensor curto do hálux",
    latim: "Musculus extensor hallucis brevis",
    regiao: MI,
    grupo: "extensores-curtos-do-pe",
    origem: "Face superolateral do calcâneo, junto do extensor curto dos dedos.",
    insercao: "Face dorsal da base da falange proximal do hálux.",
    acao: "Estende o hálux na articulação metatarsofalângica.",
    nervos: "Nervo fibular profundo (S1 e S2).",
    vasos: "Artéria dorsal do pé.",
    clinica: "Na prática é a parte medial do extensor curto dos dedos.",
  }),

  /* ---------------- planta: 1ª camada ---------------- */
  m({
    id: "abdutor-do-halux",
    nome: "Músculo abdutor do hálux",
    latim: "Musculus abductor hallucis",
    regiao: MI,
    grupo: "musculos-plantares",
    origem:
      "Processo medial da tuberosidade do calcâneo, retináculo dos flexores e aponeurose plantar.",
    insercao:
      "Lado medial da base da falange proximal do hálux (com o sesamoide medial).",
    acao: "Abduz e flete o hálux; sustenta o arco longitudinal medial.",
    nervos: "Nervo plantar medial (S2 e S3).",
    vasos: "Artéria plantar medial.",
    clinica:
      "Os nervos e vasos plantares passam sob ele ao sair do túnel do tarso, onde podem ser comprimidos (síndrome do túnel do tarso).",
  }),
  m({
    id: "flexor-curto-dos-dedos",
    nome: "Músculo flexor curto dos dedos",
    latim: "Musculus flexor digitorum brevis",
    regiao: MI,
    grupo: "musculos-plantares",
    origem: "Processo medial da tuberosidade do calcâneo e aponeurose plantar.",
    insercao: "Laterais das falanges médias dos dedos II a V (tendões perfurados).",
    acao: "Flete os dedos II a V nas interfalângicas proximais; sustenta os arcos.",
    nervos: "Nervo plantar medial (S2 e S3).",
    vasos: "Artérias plantares medial e lateral.",
    clinica: "Seus tendões se abrem para deixar passar os do flexor longo, como na mão.",
  }),
  m({
    id: "abdutor-do-dedo-minimo-do-pe",
    nome: "Músculo abdutor do dedo mínimo do pé",
    latim: "Musculus abductor digiti minimi pedis",
    regiao: MI,
    grupo: "musculos-plantares",
    origem:
      "Processos medial e lateral da tuberosidade do calcâneo e aponeurose plantar.",
    insercao: "Lado lateral da base da falange proximal do V dedo.",
    acao: "Abduz e flete o dedo mínimo; sustenta o arco lateral.",
    nervos: "Nervo plantar lateral (S2 e S3).",
    vasos: "Artéria plantar lateral.",
    clinica:
      "O ramo do nervo plantar lateral para ele (nervo de Baxter) pode ser comprimido e causar dor no calcanhar.",
  }),

  /* ---------------- planta: 2ª camada ---------------- */
  m({
    id: "quadrado-plantar",
    nome: "Músculo quadrado plantar",
    latim: "Musculus quadratus plantae",
    regiao: MI,
    grupo: "musculos-plantares",
    origem: "Face medial e margem lateral da face plantar do calcâneo (duas cabeças).",
    insercao: "Margem lateral do tendão do flexor longo dos dedos.",
    acao: "Corrige a tração oblíqua do flexor longo dos dedos e ajuda a fletir os dedos II a V.",
    nervos: "Nervo plantar lateral (S2 e S3).",
    vasos: "Artérias plantares medial e lateral.",
    clinica:
      "Também chamado flexor acessório; permite fletir os dedos com o tornozelo em qualquer posição.",
  }),
  m({
    id: "lumbricais-do-pe",
    nome: "Músculos lumbricais do pé",
    latim: "Musculi lumbricales pedis",
    regiao: MI,
    grupo: "musculos-plantares",
    origem: "Tendões do flexor longo dos dedos.",
    insercao: "Lado medial das expansões dorsais dos dedos II a V.",
    acao: "Fletem as metatarsofalângicas e estendem as interfalângicas, evitando que os dedos se curvem na marcha.",
    nervos: "1º: nervo plantar medial. 2º a 4º: nervo plantar lateral.",
    vasos: "Artéria plantar lateral e arco plantar.",
    clinica:
      "Sua fraqueza (neuropatia diabética, por exemplo) favorece os dedos em garra.",
  }),

  /* ---------------- planta: 3ª camada ---------------- */
  m({
    id: "flexor-curto-do-halux",
    nome: "Músculo flexor curto do hálux",
    latim: "Musculus flexor hallucis brevis",
    regiao: MI,
    grupo: "musculos-plantares",
    origem: "Faces plantares do cuboide e do cuneiforme lateral.",
    insercao:
      "Dois lados da base da falange proximal do hálux, cada tendão com um osso sesamoide.",
    acao: "Flete o hálux na articulação metatarsofalângica.",
    nervos: "Nervo plantar medial (S2 e S3).",
    vasos: "Artéria plantar medial.",
    clinica:
      "Os sesamoides dentro de seus tendões protegem o tendão do flexor longo do hálux e podem inflamar ou fraturar (sesamoidite) em corredores e bailarinos.",
  }),
  m({
    id: "adutor-do-halux",
    nome: "Músculo adutor do hálux",
    latim: "Musculus adductor hallucis",
    regiao: MI,
    grupo: "musculos-plantares",
    origem:
      "Cabeça oblíqua: bases dos metatarsais II a IV. Cabeça transversa: ligamentos plantares das metatarsofalângicas III a V.",
    insercao:
      "Lado lateral da base da falange proximal do hálux (com o sesamoide lateral).",
    acao: "Aduz o hálux e sustenta o arco transverso.",
    nervos: "Ramo profundo do nervo plantar lateral.",
    vasos: "Arco plantar e artérias metatarsais plantares.",
    clinica:
      "Sua tração contribui para o hálux valgo (joanete); a liberação dele faz parte de algumas cirurgias de correção.",
  }),
  m({
    id: "flexor-curto-do-dedo-minimo-do-pe",
    nome: "Músculo flexor curto do dedo mínimo do pé",
    latim: "Musculus flexor digiti minimi brevis pedis",
    regiao: MI,
    grupo: "musculos-plantares",
    origem: "Base do V metatarsal e bainha do tendão do fibular longo.",
    insercao: "Lado lateral da base da falange proximal do V dedo.",
    acao: "Flete o dedo mínimo na articulação metatarsofalângica.",
    nervos: "Ramo superficial do nervo plantar lateral.",
    vasos: "Artéria plantar lateral.",
    clinica:
      "Algumas fibras chegam ao V metatarsal e formam um 'oponente do dedo mínimo' rudimentar, incluído aqui.",
  }),

  /* ---------------- planta: 4ª camada ---------------- */
  m({
    id: "interosseos-plantares",
    nome: "Músculos interósseos plantares",
    latim: "Musculi interossei plantares",
    regiao: MI,
    grupo: "musculos-plantares",
    origem: "Bases e faces mediais dos metatarsais III a V (três músculos unipenados).",
    insercao: "Lado medial das bases das falanges proximais dos dedos III a V.",
    acao: "Aduzem os dedos III a V em direção ao II (PAD) e fletem as metatarsofalângicas.",
    nervos: "Nervo plantar lateral (S2 e S3).",
    vasos: "Arco plantar e artérias metatarsais plantares.",
    clinica: "No pé o eixo de referência é o II dedo, e não o III como na mão.",
  }),
  m({
    id: "interosseos-dorsais-do-pe",
    nome: "Músculos interósseos dorsais do pé",
    latim: "Musculi interossei dorsales pedis",
    regiao: MI,
    grupo: "musculos-plantares",
    origem: "Faces adjacentes dos metatarsais I a V (quatro músculos bipenados).",
    insercao:
      "Bases das falanges proximais: o 1º no lado medial do II dedo; o 2º ao 4º nos lados laterais dos dedos II a IV.",
    acao: "Abduzem os dedos a partir do eixo do II dedo (DAB) e fletem as metatarsofalângicas.",
    nervos: "Nervo plantar lateral (o 1º e o 2º também pelo fibular profundo).",
    vasos: "Artérias metatarsais dorsais e plantares.",
    clinica:
      "Visíveis entre os metatarsais no dorso de pés magros; atrofiam na neuropatia periférica.",
  }),
];
