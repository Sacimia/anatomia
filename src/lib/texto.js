// Utilidades de texto: comparação sem acentos e busca simples.

/** Minúsculas e sem acentos ("Fêmur" -> "femur"). */
export function normalizar(texto) {
  return String(texto ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/**
 * Filtra estruturas pelo texto digitado. Todas as palavras precisam aparecer
 * no nome, no nome latino, na região ou nos acidentes anatômicos.
 * Resultados cujo nome começa com a busca vêm primeiro.
 */
export function buscarEstruturas(lista, consulta) {
  const termos = normalizar(consulta).split(/\s+/).filter(Boolean);
  if (!termos.length) return lista;

  const pontuadas = [];
  for (const e of lista) {
    const nome = normalizar(e.nome);
    const texto = normalizar(
      [
        e.nome,
        e.latim,
        e.regiao,
        e.resumo,
        ...(e.pontos || []),
        ...(e.acidentes || []).map((a) => a.nome),
      ].join(" "),
    );
    if (!termos.every((t) => texto.includes(t))) continue;
    const pontos = nome.startsWith(termos[0]) ? 0 : nome.includes(termos[0]) ? 1 : 2;
    pontuadas.push([pontos, e]);
  }
  return pontuadas.sort((a, b) => a[0] - b[0]).map((x) => x[1]);
}

/** "D" -> "direito(a)", com o gênero da palavra. */
export function nomeDoLado(lado) {
  if (lado === "D") return "direito";
  if (lado === "E") return "esquerdo";
  return "";
}
