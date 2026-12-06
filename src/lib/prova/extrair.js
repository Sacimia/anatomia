// Extração do material de estudo, toda no navegador (os arquivos não saem do
// computador; só o texto e as imagens necessárias vão para a IA).
//
// - PDF: texto de cada página (pdf.js). Página quase sem texto (slide ou
//   digitalização) é desenhada num canvas e vira imagem para a IA ler.
// - Imagem: reduzida para no máximo 1400 px e convertida em JPEG.

const LADO_MAX = 1400;
const TEXTO_MINIMO = 80; // caracteres: abaixo disso a página é tratada como imagem

let pdfjs = null;
async function carregarPdfjs() {
  if (pdfjs) return pdfjs;
  pdfjs = await import("pdfjs-dist");
  const worker = (await import("pdfjs-dist/build/pdf.worker.min.mjs?url")).default;
  pdfjs.GlobalWorkerOptions.workerSrc = worker;
  return pdfjs;
}

function canvasParaJpeg(canvas, qualidade = 0.82) {
  return new Promise((ok) => canvas.toBlob((b) => ok(b), "image/jpeg", qualidade));
}

/** Reduz uma imagem (Blob/File) e devolve JPEG. */
export async function prepararImagem(arquivo) {
  const bitmap = await createImageBitmap(arquivo);
  const escala = Math.min(1, LADO_MAX / Math.max(bitmap.width, bitmap.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bitmap.width * escala);
  c.height = Math.round(bitmap.height * escala);
  c.getContext("2d").drawImage(bitmap, 0, 0, c.width, c.height);
  bitmap.close?.();
  return canvasParaJpeg(c);
}

/**
 * Lê um PDF. Chama aoProgresso(página, total) e devolve
 * { paginas: [{ n, texto }], imagens: [{ n, blob }] }.
 */
export async function lerPdf(arquivo, aoProgresso, sinal) {
  const lib = await carregarPdfjs();
  const dados = new Uint8Array(await arquivo.arrayBuffer());
  const doc = await lib.getDocument({ data: dados, isEvalSupported: false }).promise;
  const paginas = [];
  const imagens = [];
  for (let n = 1; n <= doc.numPages; n++) {
    if (sinal?.aborted) break;
    const pagina = await doc.getPage(n);
    const conteudo = await pagina.getTextContent();
    const texto = conteudo.items
      .map((i) => i.str + (i.hasEOL ? "\n" : " "))
      .join("")
      .replace(/[ \t]+/g, " ")
      .trim();
    paginas.push({ n, texto });
    if (texto.length < TEXTO_MINIMO) {
      const v = pagina.getViewport({ scale: 1 });
      const escala = Math.min(2, LADO_MAX / Math.max(v.width, v.height));
      const vista = pagina.getViewport({ scale: escala });
      const c = document.createElement("canvas");
      c.width = Math.round(vista.width);
      c.height = Math.round(vista.height);
      await pagina.render({ canvasContext: c.getContext("2d"), viewport: vista }).promise;
      imagens.push({ n, blob: await canvasParaJpeg(c) });
    }
    pagina.cleanup();
    aoProgresso?.(n, doc.numPages);
  }
  await doc.destroy();
  return { paginas, imagens };
}

/** Divide um texto longo em pedaços de até `tamanho` caracteres, em quebras de linha. */
export function emPedacos(texto, tamanho = 12000) {
  const saida = [];
  let i = 0;
  while (i < texto.length) {
    let fim = Math.min(texto.length, i + tamanho);
    if (fim < texto.length) {
      const quebra = texto.lastIndexOf("\n", fim);
      if (quebra > i + tamanho * 0.6) fim = quebra;
    }
    saida.push(texto.slice(i, fim));
    i = fim;
  }
  return saida;
}
