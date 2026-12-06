// Ajudantes para escrever as fichas do esqueleto de forma compacta.

/**
 * Tipos de acidente ósseo, na ordem em que aparecem na ficha.
 * Cada acidente: { tipo, nome, desc, marcador? } — "marcador" é a chave do ponto
 * 3D em src/data/marcadores.json (calculado por scripts/marcadores.py).
 */
export const TIPOS_DE_ACIDENTE = {
  parte: "Partes e regiões",
  articular: "Superfícies articulares",
  processo: "Processos e espinhas",
  tuberosidade: "Tuberosidades, tubérculos e eminências",
  linha: "Cristas, linhas e margens",
  forame: "Forames, canais, meatos e fissuras",
  incisura: "Incisuras",
  fossa: "Fossas, fóveas e faces",
  sulco: "Sulcos",
  seio: "Seios e cavidades",
  ostio: "Óstios e aberturas",
  camada: "Camadas, túnicas e estruturas internas",
};

/** a("forame", "Forame magno", "Passagem do bulbo...", "forame-magno") */
export function a(tipo, nome, desc, marcador) {
  return marcador ? { tipo, nome, desc, marcador } : { tipo, nome, desc };
}
