// Modo roteiro: ligado pelo código secreto (↑ ↑ ↓ ↓ ← → ← → B A), faz a página
// Questões usar só as questões do roteiro prático.

const CHAVE = "atlas-modo-roteiro";

export function modoRoteiroLigado() {
  try {
    return localStorage.getItem(CHAVE) === "1";
  } catch {
    return false;
  }
}

export function alternarModoRoteiro() {
  const ligado = !modoRoteiroLigado();
  try {
    if (ligado) localStorage.setItem(CHAVE, "1");
    else localStorage.removeItem(CHAVE);
  } catch {
    // sem armazenamento: não há como guardar o modo
  }
  return ligado;
}

const CODIGO = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
];

/**
 * Escuta o código no teclado (e, no celular, deslizes para as setas e dois
 * toques para B A). Chama aoCompletar quando a sequência inteira sai certa.
 * Devolve a função que para de escutar.
 */
export function escutarCodigo(aoCompletar) {
  let pos = 0;
  const avancar = (tecla) => {
    pos = tecla === CODIGO[pos] ? pos + 1 : tecla === CODIGO[0] ? 1 : 0;
    if (pos === CODIGO.length) {
      pos = 0;
      aoCompletar();
    }
  };
  const teclado = (e) => {
    const alvo = e.target;
    if (
      alvo?.tagName === "TEXTAREA" ||
      (alvo?.tagName === "INPUT" && ["text", "search"].includes(alvo.type))
    )
      return;
    avancar(e.key.toLowerCase());
  };
  let toque = null;
  const inicio = (e) => {
    if (e.touches.length === 1)
      toque = [e.touches[0].clientX, e.touches[0].clientY, Date.now()];
  };
  const fim = (e) => {
    if (!toque) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - toque[0];
    const dy = t.clientY - toque[1];
    const rapido = Date.now() - toque[2] < 600;
    toque = null;
    if (!rapido) return;
    const d = Math.max(Math.abs(dx), Math.abs(dy));
    if (d < 12) {
      if (pos >= 8) avancar(CODIGO[pos]);
      return;
    }
    if (d < 50) return;
    avancar(
      Math.abs(dx) > Math.abs(dy)
        ? dx > 0
          ? "arrowright"
          : "arrowleft"
        : dy > 0
          ? "arrowdown"
          : "arrowup",
    );
  };
  window.addEventListener("keydown", teclado);
  window.addEventListener("touchstart", inicio, { passive: true });
  window.addEventListener("touchend", fim, { passive: true });
  return () => {
    window.removeEventListener("keydown", teclado);
    window.removeEventListener("touchstart", inicio);
    window.removeEventListener("touchend", fim);
  };
}
