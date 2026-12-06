// Ajudante para escrever fichas de músculo de forma compacta.

/**
 * m({ id, nome, latim, regiao, origem, insercao, acao, nervos, vasos, clinica, ... })
 * O resumo, se não for dado, vem da primeira frase da ação.
 */
export function m(f) {
  const resumo = f.resumo || primeiraFrase(f.acao);
  return { ...f, resumo };
}

function primeiraFrase(texto = "") {
  const frase = texto.split(/(?<=\.)\s/)[0] || texto;
  return frase.endsWith(".") ? frase : frase + ".";
}
