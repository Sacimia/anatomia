// Leitura de texto em imagens (fotos, prints, slides, páginas escaneadas) com o
// Tesseract, no próprio navegador. Na primeira vez baixa o leitor e o idioma
// português (cerca de 5 MB, do próprio site), depois fica no cache do navegador.

let trabalhador = null;
let aoAvancar = null;

async function obterTrabalhador() {
  if (trabalhador) return trabalhador;
  const { createWorker } = await import("tesseract.js");
  // tudo servido pelo próprio site (public/ocr): funciona sem depender de CDN
  const pasta = new URL(import.meta.env.BASE_URL + "ocr/", window.location.href).href;
  trabalhador = createWorker("por", 1, {
    workerPath: pasta + "worker.min.js",
    corePath: pasta,
    langPath: pasta,
    gzip: true,
    logger: (m) => {
      if (m.status === "recognizing text") aoAvancar?.(m.progress);
    },
  });
  return trabalhador;
}

/** Texto de uma imagem (Blob ou File). progresso(0..1) opcional. */
export async function lerTextoDaImagem(imagem, progresso) {
  const w = await obterTrabalhador();
  aoAvancar = progresso;
  const { data } = await w.recognize(imagem);
  aoAvancar = null;
  return data.text || "";
}

export async function encerrarOcr() {
  if (!trabalhador) return;
  const w = await trabalhador;
  trabalhador = null;
  await w.terminate();
}
