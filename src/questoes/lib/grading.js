// Correção das respostas, por tipo de questão.
//
// Formato da resposta (a) em cada tipo:
//   mc / vf : índice da alternativa escolhida
//   assoc   : array com o índice da coluna B escolhido para cada item (-1 = vazio)
//   gap     : array com o índice escolhido em cada lacuna (-1 = vazio)
//   seq     : array com os itens na ordem montada pelo estudante
//   disc    : { txt, self, shown } — self é a autoavaliação (1, 0.5 ou 0)

/** Devolve a nota da questão entre 0 e 1. */
export function corrigir(q, a) {
  if (a == null) return 0;

  switch (q.k) {
    case "mc":
    case "vf":
      return a === q.c ? 1 : 0;

    case "assoc":
      return q.ans.filter((x, i) => a[i] === x).length / q.ans.length;

    case "gap":
      return q.blanks.filter((b, i) => a[i] === b.c).length / q.blanks.length;

    case "seq":
      return a.filter((x, i) => x === q.correct[i]).length / q.correct.length;

    case "disc":
      return a.self ?? 0;

    default:
      return 0;
  }
}

/** A questão foi respondida por completo? */
export function respondida(q, a) {
  if (a == null) return false;
  if (q.k === "assoc" || q.k === "gap") {
    return a.every((x) => x != null && x !== -1);
  }
  if (q.k === "disc") return a.self != null;
  return true;
}

/** Classe visual a partir da nota: "ok", "part" ou "bad". */
export function classeDaNota(sc) {
  if (sc >= 1) return "ok";
  if (sc > 0) return "part";
  return "bad";
}
