// Correção de respostas abertas (digitadas) no quiz 3D.
// Aceita o nome com ou sem acentos, maiúsculas, artigos e palavras genéricas
// ("músculo", "osso", "nervo"...), o nome em latim, o nome entre parênteses e
// pequenos erros de digitação (distância de edição proporcional ao tamanho).

const GENERICAS = new Set([
  "musculo",
  "musculos",
  "osso",
  "ossos",
  "nervo",
  "nervos",
  "arteria",
  "arterias",
  "veia",
  "veias",
  "glandula",
  "glandulas",
  "ligamento",
  "ligamentos",
  "cartilagem",
  "cartilagens",
  "articulacao",
  "articulacoes",
  "musculus",
  "nervus",
  "arteria",
  "vena",
  "os",
  "ligamentum",
  "trato",
  "tratus",
  "tractus",
  "glandula",
]);
const ARTIGOS = new Set([
  "o",
  "a",
  "os",
  "as",
  "de",
  "do",
  "da",
  "dos",
  "das",
  "e",
  "um",
  "uma",
]);

/** Texto sem acentos, minúsculo, só letras/números e espaços simples. */
export function normalizar(t) {
  return String(t || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Versão "essencial": sem artigos e sem a palavra genérica inicial. */
function essencial(t) {
  const palavras = normalizar(t)
    .split(" ")
    .filter((p) => p && !ARTIGOS.has(p));
  while (palavras.length > 1 && GENERICAS.has(palavras[0])) palavras.shift();
  return palavras.join(" ");
}

export function distancia(a, b) {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  let ant = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const atual = [i];
    for (let j = 1; j <= n; j++) {
      atual[j] = Math.min(
        ant[j] + 1,
        atual[j - 1] + 1,
        ant[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    ant = atual;
  }
  return ant[n];
}

/** Formas aceitas para um nome (com o latim e o que estiver entre parênteses). */
export function variantes(nome, latim, extras = []) {
  const lista = [nome, latim, ...extras].filter(Boolean);
  const saida = new Set();
  for (const v of lista) {
    saida.add(v);
    const semPar = v.replace(/\s*\([^)]*\)/g, "").trim();
    if (semPar) saida.add(semPar);
    for (const dentro of v.match(/\(([^)]+)\)/g) || []) {
      const t = dentro.slice(1, -1).trim();
      // "(medial)", "(II)": só servem junto com o resto do nome
      if (t.length >= 6 && !/^(direit|esquerd)/i.test(t)) saida.add(t);
    }
    // "Nervo espinal C6" → aceita "C6"; "Dentes molares" → "molares"
    const ultimo = v.match(/\b([CTLS]\d{1,2}|Co1)$/);
    if (ultimo) saida.add(ultimo[1]);
  }
  return [...saida];
}

/**
 * Confere a resposta.
 * Retorna { certo, exato, alvo } — exato=false quando passou com erro de grafia.
 */
export function conferir(resposta, aceitas) {
  const r = essencial(resposta);
  if (r.length < 2) return { certo: false, exato: false };
  let melhor = { certo: false, exato: false, d: Infinity };
  for (const a of aceitas) {
    const e = essencial(a);
    if (!e) continue;
    if (e === r || normalizar(a) === normalizar(resposta))
      return { certo: true, exato: true, alvo: a };
    const d = distancia(r, e);
    const tolerancia =
      e.length <= 4 ? 0 : e.length <= 8 ? 1 : Math.max(2, Math.floor(e.length * 0.15));
    if (d <= tolerancia && d < melhor.d)
      melhor = { certo: true, exato: false, alvo: a, d };
  }
  return melhor;
}

/** Dica: primeira letra de cada palavra e o número de letras. */
export function dica(nome) {
  const base = nome.replace(/\s*\([^)]*\)/g, "").trim();
  return base
    .split(/\s+/)
    .map((p) => (p.length <= 2 ? p : p[0] + "·".repeat(p.length - 1)))
    .join(" ");
}
