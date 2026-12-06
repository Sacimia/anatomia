// Funções utilitárias pequenas e sem estado.

/** "Sistema Nervoso" -> "Nervoso". */
export function nomeCurto(sistema) {
  return sistema.replace("Sistema ", "").replace(" e Imunológico", " e imune");
}

/** Minúsculas e sem acentos, para comparar textos. */
export function normalizar(texto) {
  return String(texto).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

/** Embaralha o array no próprio lugar (Fisher–Yates) e o devolve. */
export function embaralhar(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Segundos -> "m:ss" ou "h:mm:ss". */
export function formatarTempo(segundos) {
  const s = Math.max(0, Math.round(segundos));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const x = s % 60;
  const minutos = h ? h + ":" + String(m).padStart(2, "0") : m;
  return minutos + ":" + String(x).padStart(2, "0");
}

/** 0.734 -> "73%". */
export function pct(x) {
  return Math.round(x * 100) + "%";
}

/** Adiciona o valor se não estiver no array; remove se estiver. Devolve um array novo. */
export function alternar(arr, valor) {
  return arr.includes(valor) ? arr.filter((v) => v !== valor) : [...arr, valor];
}

/** Assunto principal: "Artrologia · Articulações sinoviais" -> "Artrologia". */
export function assuntoPrincipal(q) {
  return q.a.split("·")[0].trim();
}

/** Subassunto: "Artrologia · Articulações sinoviais" -> "Articulações sinoviais". */
export function subassunto(q) {
  return (q.a.split("·")[1] || "").trim();
}

/** Texto curto usado nas listas para representar a questão. */
export function previaQuestao(q) {
  if (q.k === "vf") return "V ou F: " + q.it.join(" · ");
  if (q.k === "gap") return q.t + " — " + q.texto.replace(/\{\d\}/g, "___");
  return q.t;
}

/** Cópia profunda simples (os dados são JSON puro). */
export function clonar(valor) {
  return valor == null ? valor : JSON.parse(JSON.stringify(valor));
}
