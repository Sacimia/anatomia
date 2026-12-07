// Exportar e importar o progresso (tudo o que o site guarda neste navegador),
// para levar do notebook para o celular ou guardar uma cópia.

const PREFIXOS = ["atlas", "anatomia_plataforma"];
const guardada = (k) => PREFIXOS.some((p) => k.startsWith(p));

export function exportarProgresso() {
  const dados = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (guardada(k)) dados[k] = localStorage.getItem(k);
  }
  const arquivo = {
    app: "atlas-anatomico",
    versao: 1,
    exportado: new Date().toISOString(),
    dados,
  };
  const blob = new Blob([JSON.stringify(arquivo)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `atlas-progresso-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return Object.keys(dados).length;
}

/** Lê o arquivo exportado e grava no navegador. Lança erro se não for válido. */
export async function importarProgresso(arquivo) {
  let conteudo;
  try {
    conteudo = JSON.parse(await arquivo.text());
  } catch {
    throw new Error("O arquivo não é um backup do Atlas (JSON inválido).");
  }
  if (conteudo?.app !== "atlas-anatomico" || typeof conteudo.dados !== "object")
    throw new Error("O arquivo não é um backup do Atlas Anatômico.");
  let n = 0;
  for (const [k, v] of Object.entries(conteudo.dados)) {
    if (!guardada(k) || typeof v !== "string") continue; // só as chaves do site
    localStorage.setItem(k, v);
    n++;
  }
  return n;
}
