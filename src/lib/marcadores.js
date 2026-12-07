// Todos os marcadores 3D de acidentes (pontos no modelo), por ficha e lado.
// Coordenadas do modelo; na cena o corpo é deslocado por -CENTRO_DO_CORPO.

import M_OSSOS from "../data/marcadores.json";
import M_NERVOS from "../data/marcadores-nervos.json";
import M_ARTIC from "../data/marcadores-articulares.json";
import M_ORGAOS from "../data/marcadores-orgaos.json";
import M_FEMININO from "../data/marcadores-feminino.json";
import M_INTERIOR from "../data/marcadores-interior.json";
import M_ROTEIRO from "../data/marcadores-roteiro.json";

export const MARCADORES = { ...M_OSSOS, ...M_NERVOS, ...M_ARTIC, ...M_ORGAOS, ...M_FEMININO };
// o interior dos órgãos e o roteiro acrescentam acidentes a fichas que já têm marcadores
for (const extra of [M_INTERIOR, M_ROTEIRO])
  for (const [ficha, novos] of Object.entries(extra))
    MARCADORES[ficha] = { ...MARCADORES[ficha], ...novos };
