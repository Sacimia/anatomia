// Escolha automática da qualidade dos modelos 3D.

/** O aparelho parece modesto? (pouca memória, poucos núcleos ou tela pequena) */
export function aparelhoModesto() {
  const memoria = navigator.deviceMemory; // GB (Chrome/Edge); undefined em outros
  const nucleos = navigator.hardwareConcurrency || 8;
  const telaPequena = window.matchMedia("(max-width: 760px)").matches;
  return (memoria !== undefined && memoria <= 4) || nucleos <= 4 || telaPequena;
}

/** "auto" vira "leve" ou "detalhada" conforme o aparelho. */
export function qualidadeEfetiva(qualidade) {
  if (qualidade === "auto") return aparelhoModesto() ? "leve" : "detalhada";
  return qualidade;
}
