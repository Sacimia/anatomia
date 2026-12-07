// PDF do roteiro prático: os itens por sistema e grupo, com a marcação do que
// já foi estudado e, se pedido, a descrição de cada item. Gerado no navegador.

import ROTEIRO from "../data/roteiro.json";

// as fontes padrão do PDF não têm letras gregas
const limpar = (t) => (t || "").replace(/λ/g, "lambda");

export async function gerarPdfRoteiro({ feitos, comDescricao, chave }) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const L = 210;
  const M = 16;
  const largura = L - 2 * M;
  let y = M;
  const novaPagina = () => {
    doc.addPage();
    y = M;
  };
  const espaco = (h) => y + h > 297 - M && novaPagina();
  const cor = (r, g, b) => doc.setTextColor(r, g, b);

  // capa
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  cor(40, 30, 25);
  doc.text("Roteiro de estudo prático", M, y + 6);
  y += 13;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  cor(110, 95, 85);
  const total = ROTEIRO.total;
  const ok = ROTEIRO.sistemas.reduce(
    (n, s) =>
      n + s.grupos.reduce((m, g) => m + g.itens.filter((i) => feitos.has(chave(s.id, g.nome, i.n))).length, 0),
    0,
  );
  doc.text(
    `Anatomia Humana Básica · ${total} itens · estudados: ${ok} (${Math.round((ok / total) * 100)}%) · ${new Date().toLocaleDateString("pt-BR")}`,
    M,
    y,
  );
  y += 5;
  doc.text("Atlas Anatômico · sacimia.github.io/anatomia", M, y);
  y += 8;

  for (const s of ROTEIRO.sistemas) {
    espaco(18);
    doc.setDrawColor(150, 60, 45);
    doc.setLineWidth(0.6);
    doc.line(M, y, L - M, y);
    y += 6;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    cor(150, 50, 40);
    doc.text(limpar(s.titulo), M, y);
    y += 6;
    for (const g of s.grupos) {
      espaco(12);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      cor(120, 105, 95);
      doc.text(limpar(g.nome).toUpperCase(), M, y + 2);
      y += 6;
      for (const i of g.itens) {
        const feito = feitos.has(chave(s.id, g.nome, i.n));
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10.5);
        const linhas = doc.splitTextToSize(limpar(i.n), largura - 8);
        doc.setFontSize(9);
        const desc = comDescricao && i.d ? doc.splitTextToSize(limpar(i.d), largura - 8) : [];
        const h = linhas.length * 4.6 + desc.length * 3.9 + 2;
        espaco(h);
        // caixinha de marcar
        doc.setDrawColor(120, 105, 95);
        doc.setLineWidth(0.3);
        doc.rect(M, y - 3.2, 3.6, 3.6);
        if (feito) {
          doc.setDrawColor(150, 50, 40);
          doc.setLineWidth(0.6);
          doc.line(M + 0.7, y - 1.4, M + 1.6, y - 0.3);
          doc.line(M + 1.6, y - 0.3, M + 3.1, y - 2.8);
        }
        doc.setFontSize(10.5);
        cor(feito ? 130 : 35, feito ? 120 : 28, feito ? 110 : 24);
        doc.text(linhas, M + 6, y);
        y += linhas.length * 4.6;
        if (desc.length) {
          doc.setFontSize(9);
          cor(110, 100, 92);
          doc.text(desc, M + 6, y - 0.6);
          y += desc.length * 3.9;
        }
        y += 1.4;
      }
      y += 2;
    }
  }
  // numeração das páginas
  const n = doc.getNumberOfPages();
  for (let p = 1; p <= n; p++) {
    doc.setPage(p);
    doc.setFontSize(8.5);
    cor(140, 130, 120);
    doc.text(`${p} / ${n}`, L - M, 297 - 8, { align: "right" });
  }
  doc.save(comDescricao ? "roteiro-pratico-com-descricoes.pdf" : "roteiro-pratico.pdf");
}
