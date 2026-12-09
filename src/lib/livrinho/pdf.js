// Monta o "livrinho" em PDF: capa, sumário e uma seção por estrutura, com a
// imagem do modelo 3D e as informações da ficha. Tudo gerado no navegador.

import { SISTEMA_POR_ID } from "../../data/sistemas";
import { ESTRUTURA_POR_ID } from "../../data/estruturas";
import { TIPOS_DE_ACIDENTE } from "../../data/estruturas/esqueletico";

const L = 210; // A4 em mm
const A = 297;
const M = 18;
const LARG = L - 2 * M;

// As fontes padrão do PDF só têm o alfabeto latino (Windows-1252): troca o resto.
const TROCAS = {
  α: "alfa", β: "beta", γ: "gama", δ: "delta", ε: "épsilon", θ: "teta", κ: "kappa",
  λ: "lambda", μ: "µ", π: "pi", σ: "sigma", ω: "ômega", Δ: "Delta",
  "→": "->", "←": "<-", "↑": "^", "↓": "v", "↔": "<->", "≈": "~", "≥": ">=", "≤": "<=",
  "≠": "!=", "×": "x", "−": "-", "‑": "-", "′": "'", "″": '"', "·": "·", "✓": "v",
};
const CP1252_EXTRA = new Set("€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ");
export function limpar(t) {
  if (!t) return "";
  let s = "";
  for (const c of String(t).normalize("NFC")) {
    const n = c.codePointAt(0);
    if ((n >= 32 && n <= 126) || (n >= 160 && n <= 255) || c === "\n" || CP1252_EXTRA.has(c)) s += c;
    else if (TROCAS[c]) s += TROCAS[c];
    else if (n === 9) s += " ";
  }
  return s;
}

function rgb(hex) {
  const h = (hex || "#8a3324").replace("#", "");
  let c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  // cores claras (ex.: o bege do esquelético) ficam ilegíveis no papel: escurece
  const luz = (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255;
  if (luz > 0.55) c = c.map((v) => Math.round(v * (0.42 / luz)));
  return c;
}

/**
 * Cria o documento. `itens` = [{ ficha, imagem (dataURL JPEG ou null) }] já na
 * ordem do livro. Opções: titulo, origem, clinica (bool).
 */
export async function criarLivrinho(
  itens,
  {
    titulo,
    origem,
    clinica = true,
    capitulos = true, // página de abertura de cada sistema
    questoes = true, // "Teste-se" com questões do banco + gabarito no fim
    indice = true, // índice remissivo em ordem alfabética
    autoavaliacao = true, // lista para marcar o que já sabe identificar
    simulado = false, // imagens numeradas sem nome + folha de respostas + gabarito
  } = {},
) {
  // questões do banco ligadas a cada ficha (só múltipla escolha, para caber no papel)
  let questoesDaFicha = () => [];
  if (questoes) {
    const [{ Q }, { default: POR_FICHA }] = await Promise.all([
      import("../../questoes/lib/constants"),
      import("../../data/questoes-por-ficha.json"),
    ]);
    const porId = new Map(Q.map((q) => [q.id, q]));
    const usadas = new Set(); // cada questão aparece uma vez só no livro
    const sem = (t) =>
      String(t || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
    questoesDaFicha = (id, nome) => {
      // a questão precisa falar da estrutura (no enunciado ou na resposta certa)
      const chave = sem(nome)
        .replace(/\(.*?\)/g, "")
        .replace(/^(musculo|osso|nervo|arteria|veia|ligamento|articulacao) (do |da |de )?/, "")
        .trim();
      const ids = new Set([...(POR_FICHA[id] || []), ...Q.filter((q) => q.ficha === id).map((q) => q.id)]);
      const lista = [...ids]
        .map((i) => porId.get(i))
        .filter(
          (q) =>
            q &&
            !usadas.has(q.id) &&
            q.k === "mc" &&
            Array.isArray(q.o) &&
            q.o.length >= 2 &&
            q.o.length <= 5 &&
            (q.ficha === id || sem(q.t + " " + q.o[q.c]).includes(chave)),
        )
        .slice(0, 3);
      for (const q of lista) usadas.add(q.id);
      return lista;
    };
  }
  const gabarito = []; // { n, letra, resposta, comentario, pagina }
  let numeroQuestao = 0;
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4", compress: true });
  let y = M;
  const cor = (c) => doc.setTextColor(...c);
  const tinta = [38, 30, 26];
  const tinta2 = [95, 82, 74];
  const tinta3 = [140, 128, 118];
  const novaPagina = () => {
    doc.addPage();
    y = M + 4;
  };
  const caber = (h) => {
    if (y + h > A - M - 6) novaPagina();
  };
  const paragrafo = (texto, { tam = 10.2, corT = tinta, recuo = 0, entre = 4.6 } = {}) => {
    if (!texto) return;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(tam);
    cor(corT);
    const linhas = doc.splitTextToSize(limpar(texto), LARG - recuo);
    for (const linha of linhas) {
      caber(entre);
      doc.text(linha, M + recuo, y);
      y += entre;
    }
  };
  const tituloSecao = (t, c) => {
    caber(14);
    y += 2.5;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.8);
    cor(c);
    doc.text(limpar(t).toUpperCase(), M, y);
    y += 5;
  };

  // ---------------- capa ----------------
  doc.setFillColor(243, 237, 225);
  doc.rect(0, 0, L, A, "F");
  doc.setFillColor(138, 51, 36);
  doc.rect(0, 0, 9, A, "F");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  cor([138, 51, 36]);
  doc.text("ATLAS ANATÔMICO · LIVRINHO DE ESTUDO", 26, 62);
  doc.setFont("times", "bold");
  doc.setFontSize(32);
  cor(tinta);
  const tLinhas = doc.splitTextToSize(limpar(titulo || "Anatomia humana"), L - 50);
  doc.text(tLinhas, 26, 80);
  let yc = 80 + tLinhas.length * 12;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  cor(tinta2);
  doc.text(`${itens.length} estruturas · ${itens.filter((i) => i.imagem).length} imagens do modelo 3D`, 26, yc);
  yc += 7;
  if (origem) {
    const o = doc.splitTextToSize(limpar("Conteúdo de: " + origem), L - 50);
    doc.text(o, 26, yc);
    yc += o.length * 6;
  }
  doc.text(new Date().toLocaleDateString("pt-BR", { dateStyle: "long" }), 26, yc + 1);
  // imagem da primeira estrutura com figura, como ilustração da capa
  const capa =
    itens.find((i) => i.imagem && !["articular", "esqueletico"].includes(i.ficha.sistema)) ||
    itens.find((i) => i.imagem);
  if (capa) doc.addImage(capa.imagem, "JPEG", 40, Math.max(135, yc + 14), 130, 97.5, undefined, "FAST");
  doc.setFontSize(8.5);
  cor(tinta3);
  doc.text(
    doc.splitTextToSize(
      limpar(
        "Textos: Atlas Anatômico (Sacimia). Imagens geradas a partir dos modelos BodyParts3D, © The Database Center for Life Science, licença CC BY-SA 2.1 Japão. Material de estudo; confira sempre com a bibliografia da disciplina.",
      ),
      L - 52,
    ),
    26,
    A - 26,
  );

  // ---------------- sumário (páginas reservadas, preenchidas no fim) ----------------
  const porSistema = [];
  for (const it of itens) {
    const s = it.ficha.sistema;
    const g = porSistema[porSistema.length - 1];
    if (g && g.sistema === s) g.itens.push(it);
    else porSistema.push({ sistema: s, itens: [it] });
  }
  const linhasSumario = itens.length + porSistema.length * 2 + 6;
  const POR_PAGINA = 52;
  const paginasSumario = Math.max(1, Math.ceil(linhasSumario / POR_PAGINA));
  const inicioSumario = 2;
  for (let i = 0; i < paginasSumario; i++) doc.addPage();

  // ---------------- uma seção por estrutura ----------------
  for (const grupo of porSistema) {
    const sis = SISTEMA_POR_ID[grupo.sistema];
    const c = rgb(sis?.cor);
    if (capitulos && grupo.itens.length >= 3) {
      // abertura do capítulo: nome do sistema, descrição e o que vem a seguir
      novaPagina();
      grupo.paginaCapitulo = doc.getNumberOfPages();
      doc.setFillColor(...c);
      doc.rect(0, 0, L, 58, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(255, 255, 255);
      doc.text("CAPÍTULO", M, 26);
      doc.setFont("times", "bold");
      doc.setFontSize(30);
      doc.text(limpar(`Sistema ${sis?.nome?.toLowerCase() || ""}`), M, 42);
      y = 74;
      paragrafo(sis?.descricao, { tam: 12, entre: 5.6 });
      y += 4;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      cor(c);
      const nFichas = grupo.itens.filter((x) => x.tipo !== "acidente").length;
      const nAc = grupo.itens.length - nFichas;
      doc.text(
        limpar(`NESTE CAPÍTULO: ${nFichas} estruturas${nAc ? ` e ${nAc} acidentes` : ""}`),
        M,
        y,
      );
      y += 7;
      // lista em duas colunas
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      cor(tinta);
      const nomes = grupo.itens.map((x) => (x.tipo === "acidente" ? "   - " : "") + x.nome);
      const porColuna = Math.ceil(nomes.length / 2);
      const y0 = y;
      nomes.forEach((n, k) => {
        const col = k < porColuna ? 0 : 1;
        const yy = y0 + (k % porColuna) * 4.6;
        if (yy > A - M - 8) return; // capítulo enorme: a lista para no fim da página
        doc.text(doc.splitTextToSize(limpar(n), LARG / 2 - 4)[0], M + col * (LARG / 2), yy);
      });
    }
    for (const it of grupo.itens) {
      const e = it.ficha;
      if (it.tipo === "acidente") {
        // acidente (forame, processo, parte): bloco compacto logo após a estrutura
        caber(it.imagem ? 122 : 34);
        if (y > M + 10) {
          y += 3;
          doc.setDrawColor(...c);
          doc.setLineWidth(0.3);
          doc.line(M, y, L - M, y);
          y += 7;
        }
        it.pagina = doc.getNumberOfPages();
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        cor(c);
        doc.text(limpar(`Acidente · ${e.nome}`).toUpperCase(), M, y);
        y += 6.5;
        doc.setFont("times", "bold");
        doc.setFontSize(16);
        cor(tinta);
        doc.text(doc.splitTextToSize(limpar(it.nome), LARG), M, y);
        y += 6;
        if (it.imagem) {
          const w = 112;
          const h = w * 0.75;
          doc.addImage(it.imagem, "JPEG", (L - w) / 2, y, w, h, undefined, "FAST");
          doc.setDrawColor(220, 210, 196);
          doc.rect((L - w) / 2, y, w, h);
          y += h + 4;
          doc.setFont("helvetica", "italic");
          doc.setFontSize(8);
          cor(tinta3);
          doc.text(
            limpar(
              it.ponto
                ? `Fig. — ${it.nome}, marcado em ${e.nome} (${it.vista || "vista anterior"}).`
                : `Fig. — Ossos onde fica: ${it.nome.toLowerCase()} (${it.vista || "vista anterior"}).`,
            ),
            L / 2,
            y,
            { align: "center" },
          );
          y += 6;
        }
        paragrafo(it.desc || `Faz parte de: ${e.nome}. Veja a ficha completa dessa estrutura.`);
        continue;
      }
      novaPagina();
      it.pagina = doc.getNumberOfPages();
      // faixa com a cor do sistema
      doc.setFillColor(...c);
      doc.rect(0, 0, L, 4, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      cor(c);
      doc.text(limpar(`${sis?.nome || ""}${e.regiao ? " · " + e.regiao : ""}`).toUpperCase(), M, y);
      y += 8;
      doc.setFont("times", "bold");
      doc.setFontSize(22);
      cor(tinta);
      const nome = doc.splitTextToSize(limpar(e.nome), LARG);
      doc.text(nome, M, y);
      y += nome.length * 8;
      if (e.latim) {
        doc.setFont("times", "italic");
        doc.setFontSize(13);
        cor(tinta2);
        doc.text(limpar(e.latim), M, y - 1);
        y += 6;
      }
      if (it.imagem2) {
        // esquema desenhado + localização no modelo 3D, lado a lado
        const w = 84;
        const h1 = w * 0.625;
        const h2 = w * 0.75;
        doc.setDrawColor(220, 210, 196);
        doc.addImage(it.imagem2, "JPEG", M, y, w, h1, undefined, "FAST");
        doc.rect(M, y, w, h1);
        if (it.imagem) {
          doc.addImage(it.imagem, "JPEG", L - M - w, y, w, h2, undefined, "FAST");
          doc.rect(L - M - w, y, w, h2);
        }
        y += Math.max(h1, it.imagem ? h2 : 0) + 4;
        doc.setFont("helvetica", "italic");
        doc.setFontSize(8);
        cor(tinta3);
        doc.text(
          limpar(e.id === "martelo" || e.id === "bigorna" || e.id === "estribo" ? "Esquema dos ossículos (não existem no modelo 3D)." : "Esquema da orelha em corte."),
          M + w / 2,
          y,
          { align: "center" },
        );
        if (it.imagem) doc.text(limpar("Localização: osso temporal no modelo 3D."), L - M - w / 2, y, { align: "center" });
        y += 6;
      } else if (it.imagem) {
        const w = 132;
        const h = w * 0.75;
        doc.setDrawColor(220, 210, 196);
        doc.setLineWidth(0.3);
        doc.addImage(it.imagem, "JPEG", (L - w) / 2, y, w, h, undefined, "FAST");
        doc.rect((L - w) / 2, y, w, h);
        y += h + 4;
        doc.setFont("helvetica", "italic");
        doc.setFontSize(8);
        cor(tinta3);
        doc.text(limpar(`Fig. — ${e.nome} destacado no modelo 3D (${it.vista || "vista anterior"}).`), L / 2, y, {
          align: "center",
        });
        y += 6;
      } else y += 2;

      if (it.fotos?.length) {
        // isolado e cortes: grade de duas colunas
        const w = 84;
        const h = w * 0.75;
        for (let k = 0; k < it.fotos.length; k += 2) {
          caber(h + 10);
          for (let j = 0; j < 2 && k + j < it.fotos.length; j++) {
            const f = it.fotos[k + j];
            const x = j === 0 ? M : L - M - w;
            doc.addImage(f.imagem, "JPEG", x, y, w, h, undefined, "FAST");
            doc.setDrawColor(220, 210, 196);
            doc.setLineWidth(0.3);
            doc.rect(x, y, w, h);
            doc.setFont("helvetica", "italic");
            doc.setFontSize(7.8);
            cor(tinta3);
            doc.text(limpar(f.legenda), x + w / 2, y + h + 3.6, { align: "center" });
          }
          y += h + 8;
        }
        y += 1;
      }
      paragrafo(e.resumo, { tam: 11, corT: tinta, entre: 5 });
      if (e.descricao) {
        tituloSecao("Descrição", c);
        paragrafo(e.descricao);
      }
      if (e.origem) {
        tituloSecao("Músculo", c);
        for (const [rot, val] of [
          ["Origem", e.origem],
          ["Inserção", e.insercao],
          ["Ação", e.acao],
          ["Inervação", e.nervos],
          ["Vascularização", e.vasos],
        ])
          if (val) paragrafo(`${rot}: ${val}`);
      }
      if (e.tipo === "articulacao") {
        tituloSecao("Artrologia", c);
        if (e.classificacao) paragrafo(`Classificação: ${e.classificacao}`);
        if (e.ossos?.length)
          paragrafo(`Ossos: ${e.ossos.map((o) => ESTRUTURA_POR_ID[o]?.nome || o).join(", ")}`);
        if (e.movimentos) paragrafo(`Movimentos: ${e.movimentos}`);
        if (e.musculos) paragrafo(`Músculos: ${e.musculos}`);
        if (e.ligamentos?.length) paragrafo(`Ligamentos: ${e.ligamentos.join("; ")}`);
      }
      if (e.acidentes?.length) {
        tituloSecao("Partes e acidentes", c);
        const ordem = Object.keys(TIPOS_DE_ACIDENTE);
        const lista = [...e.acidentes].sort(
          (a, b) => ordem.indexOf(a.tipo) - ordem.indexOf(b.tipo),
        );
        for (const a of lista) {
          doc.setFontSize(9.8);
          const t = doc.splitTextToSize(limpar(`${a.nome}${a.desc ? " — " + a.desc : ""}`), LARG - 5);
          caber(t.length * 4.3 + 1);
          doc.setFont("helvetica", "bold");
          cor(c);
          doc.text("•", M, y);
          doc.setFont("helvetica", "normal");
          cor(tinta);
          // nome em negrito, resto normal
          const nomeA = limpar(a.nome);
          const primeira = t[0];
          if (primeira.startsWith(nomeA)) {
            doc.setFont("helvetica", "bold");
            doc.text(nomeA, M + 4, y);
            const wNome = doc.getTextWidth(nomeA);
            doc.setFont("helvetica", "normal");
            doc.text(primeira.slice(nomeA.length), M + 4 + wNome, y);
          } else doc.text(primeira, M + 4, y);
          y += 4.3;
          for (const linha of t.slice(1)) {
            doc.text(linha, M + 4, y);
            y += 4.3;
          }
          y += 0.8;
        }
      }
      if (e.relacoes) {
        tituloSecao("Relações", c);
        paragrafo(e.relacoes);
      }
      if (!e.origem && e.vasos && e.vasos !== "—") {
        tituloSecao("Vascularização", c);
        paragrafo(e.vasos);
      }
      if (!e.origem && e.nervos && e.nervos !== "—") {
        tituloSecao("Inervação", c);
        paragrafo(e.nervos);
      }
      if (clinica && e.clinica) {
        tituloSecao("Correlação clínica", c);
        paragrafo(e.clinica, { corT: tinta2 });
      }
      // teste-se: questões do banco sobre esta estrutura (respostas no gabarito)
      const qs = questoes ? questoesDaFicha(e.id, e.nome) : [];
      if (qs.length) {
        tituloSecao("Teste-se", c);
        for (const q of qs) {
          numeroQuestao++;
          const letras = "abcde";
          caber(12 + q.o.length * 4.6);
          paragrafo(`${numeroQuestao}. ${q.t}`, { tam: 10 });
          q.o.forEach((op, k) => paragrafo(`(${letras[k]}) ${op}`, { tam: 9.6, corT: tinta2, recuo: 5, entre: 4.4 }));
          y += 1.5;
          gabarito.push({
            n: numeroQuestao,
            letra: letras[q.c],
            resposta: q.o[q.c],
            comentario: (q.ex && q.ex[q.c]) || q.j || "",
            pagina: doc.getNumberOfPages(),
          });
        }
      }
    }
  }

  // ---------------- gabarito ----------------
  let paginaGabarito = null;
  if (gabarito.length) {
    novaPagina();
    paginaGabarito = doc.getNumberOfPages();
    doc.setFont("times", "bold");
    doc.setFontSize(22);
    cor(tinta);
    doc.text("Gabarito do Teste-se", M, y + 2);
    y += 12;
    for (const g of gabarito) {
      doc.setFontSize(9.6);
      const linhas = doc.splitTextToSize(
        limpar(`${g.n}. (${g.letra}) ${g.resposta}${g.comentario ? " — " + g.comentario.replace(/^Correta\.?\s*/i, "") : ""}`),
        LARG,
      );
      caber(linhas.length * 4.3 + 1.5);
      doc.setFont("helvetica", "normal");
      cor(tinta);
      doc.text(linhas, M, y);
      y += linhas.length * 4.3 + 1.5;
    }
  }

  // ---------------- simulado em papel ----------------
  let paginaSimulado = null;
  const comFigura = itens.filter((it) => it.imagemProva || it.imagem);
  if (simulado && comFigura.length) {
    novaPagina();
    paginaSimulado = doc.getNumberOfPages();
    doc.setFont("times", "bold");
    doc.setFontSize(22);
    cor(tinta);
    doc.text("Simulado: identifique as estruturas", M, y + 2);
    y += 9;
    paragrafo(
      "Como na prova prática: escreva o nome da estrutura destacada em laranja ou do ponto marcado com “?”. Respostas na folha ao final; gabarito na página seguinte a ela.",
      { corT: tinta2 },
    );
    y += 2;
    // 6 figuras por página (2 colunas x 3 linhas)
    const w = 84;
    const h = 63;
    let k = 0;
    for (const it of comFigura) {
      const col = k % 2;
      if (col === 0) caber(h + 12);
      const x = col === 0 ? M : L - M - w;
      doc.addImage(it.imagemProva || it.imagem, "JPEG", x, y, w, h, undefined, "FAST");
      doc.setDrawColor(200, 188, 172);
      doc.setLineWidth(0.3);
      doc.rect(x, y, w, h);
      // número da estação
      const num = String(it.estacao || k + 1);
      doc.setFillColor(138, 51, 36);
      doc.circle(x + 6, y + 6, 4.2, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(255, 255, 255);
      doc.text(num, x + 6, y + 7.3, { align: "center" });
      if (it.tipo === "acidente" && !it.ponto) {
        // acidente sem ponto no modelo: diz de qual peça é a parte pedida
        doc.setFont("helvetica", "italic");
        doc.setFontSize(7.5);
        cor(tinta2);
        doc.text(limpar(`Parte de: ${it.ficha.nome}`), x + w - 2, y + h - 2, { align: "right" });
      }
      if (col === 1 || k === comFigura.length - 1) y += h + 6;
      k++;
    }
    // folha de respostas
    novaPagina();
    doc.setFont("times", "bold");
    doc.setFontSize(20);
    cor(tinta);
    doc.text("Folha de respostas", M, y + 2);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    cor(tinta2);
    doc.text(limpar("Nome: _______________________________   Acertos: _____ / " + comFigura.length), M, y + 4);
    y += 12;
    const porCol = Math.ceil(comFigura.length / 2);
    const passo = Math.min(7.2, (A - M - 14 - y) / porCol);
    const y0 = y;
    comFigura.forEach((it, i) => {
      const col = i < porCol ? 0 : 1;
      const yy = y0 + (i % porCol) * passo;
      const x = M + col * (LARG / 2 + 2);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      cor(tinta);
      doc.text(`${it.estacao || i + 1}.`, x, yy);
      doc.setDrawColor(190, 178, 162);
      doc.line(x + 8, yy + 0.8, x + LARG / 2 - 6, yy + 0.8);
    });
    // gabarito do simulado
    novaPagina();
    doc.setFont("times", "bold");
    doc.setFontSize(20);
    cor(tinta);
    doc.text("Gabarito do simulado", M, y + 2);
    y += 12;
    let provaAtual = null;
    comFigura.forEach((it, i) => {
      if (it.prova && it.prova !== provaAtual) {
        provaAtual = it.prova;
        caber(10);
        y += 2;
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);
        cor([138, 51, 36]);
        doc.text(limpar(it.prova), M, y);
        y += 5.5;
      }
      caber(5);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.8);
      cor(tinta);
      const nome = it.resposta || (it.tipo === "acidente" ? it.nome : it.ficha.nome);
      doc.text(limpar(`${it.estacao || i + 1}. ${nome}`), M + 2, y);
      doc.setFontSize(8);
      cor(tinta3);
      doc.text(`p. ${it.pagina}`, L - M, y, { align: "right" });
      doc.link(M, y - 3.5, LARG, 4.6, { pageNumber: it.pagina });
      y += 4.9;
    });
  }

  // ---------------- índice remissivo ----------------
  let paginaIndice = null;
  if (indice) {
    novaPagina();
    paginaIndice = doc.getNumberOfPages();
    doc.setFont("times", "bold");
    doc.setFontSize(22);
    cor(tinta);
    doc.text("Índice remissivo", M, y + 2);
    y += 12;
    const ordem = [...itens].sort((a, b) =>
      (a.tipo === "acidente" ? a.nome : a.ficha.nome).localeCompare(
        b.tipo === "acidente" ? b.nome : b.ficha.nome,
        "pt-BR",
      ),
    );
    const largCol = LARG / 2 - 5;
    let col = 0;
    let topo = y;
    let letraAtual = "";
    for (const it of ordem) {
      const nome = it.tipo === "acidente" ? `${it.nome} (${it.ficha.nome})` : it.ficha.nome;
      const letra = nome.normalize("NFD")[0].toUpperCase();
      const precisa = letra !== letraAtual ? 10 : 4.6;
      if (y + precisa > A - M - 8) {
        if (col === 0) {
          col = 1;
          y = topo;
        } else {
          novaPagina();
          col = 0;
          topo = y;
        }
      }
      const x = M + col * (LARG / 2);
      if (letra !== letraAtual) {
        letraAtual = letra;
        y += 2;
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        cor([138, 51, 36]);
        doc.text(letra, x, y);
        y += 5;
      }
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.2);
      cor(it.tipo === "acidente" ? tinta2 : tinta);
      doc.text(doc.splitTextToSize(limpar(nome), largCol - 10)[0], x, y);
      doc.text(String(it.pagina), x + largCol, y, { align: "right" });
      doc.link(x, y - 3.5, largCol, 4.5, { pageNumber: it.pagina });
      y += 4.6;
    }
  }

  // ---------------- autoavaliação ----------------
  let paginaAuto = null;
  if (autoavaliacao) {
    novaPagina();
    paginaAuto = doc.getNumberOfPages();
    doc.setFont("times", "bold");
    doc.setFontSize(22);
    cor(tinta);
    doc.text("Autoavaliação", M, y + 2);
    y += 9;
    paragrafo("Marque o que você já consegue identificar na peça ou no modelo, sem olhar o nome.", {
      corT: tinta2,
    });
    y += 3;
    for (const it of itens) {
      caber(5.2);
      doc.setDrawColor(150, 135, 122);
      doc.setLineWidth(0.3);
      const recuo = it.tipo === "acidente" ? 6 : 0;
      doc.rect(M + recuo, y - 3.2, 3.4, 3.4);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.6);
      cor(it.tipo === "acidente" ? tinta2 : tinta);
      doc.text(doc.splitTextToSize(limpar(it.tipo === "acidente" ? it.nome : it.ficha.nome), LARG - 30)[0], M + recuo + 6, y);
      doc.setFontSize(8);
      cor(tinta3);
      doc.text(String(it.pagina), L - M, y, { align: "right" });
      y += 5.2;
    }
  }

  // ---------------- preenche o sumário ----------------
  let pag = inicioSumario;
  doc.setPage(pag);
  let ys = M + 6;
  doc.setFont("times", "bold");
  doc.setFontSize(22);
  cor(tinta);
  doc.text("Sumário", M, ys);
  ys += 11;
  const linhaSumario = (texto, pagina, { negrito = false, corT = tinta, recuo = 0 } = {}) => {
    if (ys > A - M - 8) {
      pag++;
      doc.setPage(pag);
      ys = M + 6;
    }
    doc.setFont("helvetica", negrito ? "bold" : "normal");
    doc.setFontSize(negrito ? 10.5 : 10);
    cor(corT);
    const t = doc.splitTextToSize(limpar(texto), LARG - 20 - recuo)[0];
    doc.text(t, M + recuo, ys);
    if (pagina) {
      doc.text(String(pagina), L - M, ys, { align: "right" });
      doc.link(M, ys - 4, LARG, 5.5, { pageNumber: pagina });
    }
    ys += negrito ? 6.5 : 4.9;
  };
  for (const g of porSistema) {
    const sis = SISTEMA_POR_ID[g.sistema];
    ys += 1.5;
    linhaSumario(sis?.nome || g.sistema, g.paginaCapitulo || g.itens[0].pagina, {
      negrito: true,
      corT: rgb(sis?.cor),
    });
    for (const it of g.itens)
      linhaSumario(it.tipo === "acidente" ? "- " + it.nome : it.ficha.nome, it.pagina, {
        recuo: it.tipo === "acidente" ? 9 : 4,
        corT: it.tipo === "acidente" ? tinta2 : tinta,
      });
  }

  ys += 3;
  if (paginaGabarito) linhaSumario("Gabarito do Teste-se", paginaGabarito, { negrito: true });
  if (paginaSimulado) linhaSumario("Simulado em papel (e gabarito)", paginaSimulado, { negrito: true });
  if (paginaIndice) linhaSumario("Índice remissivo", paginaIndice, { negrito: true });
  if (paginaAuto) linhaSumario("Autoavaliação", paginaAuto, { negrito: true });

  // numeração e rodapé
  const total = doc.getNumberOfPages();
  for (let p = 2; p <= total; p++) {
    doc.setPage(p);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    cor(tinta3);
    doc.text(limpar(titulo || "Atlas Anatômico"), M, A - 9);
    doc.text(`${p} / ${total}`, L - M, A - 9, { align: "right" });
  }
  return doc;
}
