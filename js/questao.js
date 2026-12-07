// Uma questão: estado inicial da resposta, HTML, eventos e correção.
// Usado pelo banco de questões e pelo simulado.
// Tipos: mc (múltipla escolha), vf (V ou F), assoc (associação), gap (lacunas),
// seq (sequência) e disc (discursiva, com autoavaliação).

import { esc } from "./dados.js";

export const TIPOS = {
  mc: "Múltipla escolha",
  vf: "Verdadeiro ou falso",
  assoc: "Associação",
  gap: "Lacunas",
  seq: "Sequência",
  disc: "Discursiva",
};
const LETRAS = "ABCDEFGH";

/** Resposta vazia de uma questão. */
export function respostaInicial(q) {
  if (q.k === "seq") return [...q.start];
  if (q.k === "assoc") return q.left.map(() => -1);
  if (q.k === "gap") return q.blanks.map(() => -1);
  if (q.k === "disc") return { txt: "", self: null };
  return null;
}

/** A pessoa já respondeu alguma coisa? */
export function respondida(q, r) {
  if (r == null) return false;
  if (q.k === "assoc" || q.k === "gap") return r.some((x) => x >= 0);
  if (q.k === "seq") return r.some((x, i) => x !== q.start[i]);
  if (q.k === "disc") return r.txt.trim().length > 0;
  return true;
}

/** Nota entre 0 e 1. */
export function corrigir(q, r) {
  if (r == null) return 0;
  switch (q.k) {
    case "mc":
    case "vf":
      return r === q.c ? 1 : 0;
    case "assoc":
      return q.ans.filter((x, i) => r[i] === x).length / q.ans.length;
    case "gap":
      return q.blanks.filter((b, i) => r[i] === b.c).length / q.blanks.length;
    case "seq":
      return r.filter((x, i) => x === q.correct[i]).length / q.correct.length;
    case "disc":
      return r.self ?? 0;
    default:
      return 0;
  }
}

/** Etiquetas e enunciado. */
export function htmlCabecalho(q) {
  return `
    <div class="linha">
      <span class="etiqueta">${esc(TIPOS[q.k] || q.k)}</span>
      <span class="etiqueta">${esc(q.s)}</span>
      ${q.a ? `<span class="etiqueta">${esc(q.a)}</span>` : ""}
      <span class="etiqueta">Nível ${q.n || "-"}</span>
    </div>
    ${q.img ? `<figure style="margin:12px 0;text-align:center"><img src="${esc(q.img.src)}" alt="" style="max-width:100%;max-height:380px;border-radius:8px" loading="lazy"><figcaption class="peq mut">${esc(q.img.cr || "")}</figcaption></figure>` : ""}
    <p class="questao-enunciado">${esc(q.t)}</p>`;
}

/** Alternativas, selects ou lista, conforme o tipo. `fim` mostra a correção. */
export function htmlCorpo(q, r, fim) {
  if (q.k === "mc" || q.k === "vf") {
    const itens = q.k === "vf" ? `<ol class="itens-vf">${q.it.map((t, i) => `<li><b>${i + 1}.</b> ${esc(t)}</li>`).join("")}</ol>` : "";
    return (
      itens +
      `<div class="opcoes">${q.o
        .map((o, i) => {
          let cls = !fim && r === i ? "marcada" : "";
          if (fim && i === q.c) cls = "certa";
          else if (fim && i === r) cls = "errada";
          return `<button class="opcao ${cls}" data-op="${i}" ${fim ? "disabled" : ""}><span class="letra">${LETRAS[i]}</span><span>${esc(o)}</span></button>`;
        })
        .join("")}</div>`
    );
  }
  if (q.k === "assoc") {
    return `<div class="associacao">${q.left
      .map((l, i) => {
        const cls = fim ? (r[i] === q.ans[i] ? "certa" : "errada") : "";
        return `<div class="${cls}"><b>${esc(l)}</b><select data-assoc="${i}" ${fim ? "disabled" : ""}>
          <option value="-1">— escolha —</option>${q.right.map((x, j) => `<option value="${j}" ${r[i] === j ? "selected" : ""}>${esc(x)}</option>`).join("")}
        </select>${fim && r[i] !== q.ans[i] ? `<small class="mut" style="grid-column:1/-1">Certo: ${esc(q.right[q.ans[i]])}</small>` : ""}</div>`;
      })
      .join("")}</div>`;
  }
  if (q.k === "gap") {
    return `<p class="lacunas">${esc(q.texto).replace(/\{(\d+)\}/g, (_, n) => {
      const k = Number(n);
      const b = q.blanks[k];
      const cls = fim ? (r[k] === b.c ? "certa" : "errada") : "";
      return `<select class="${cls}" data-gap="${k}" ${fim ? "disabled" : ""}><option value="-1">…</option>${b.o
        .map((o, j) => `<option value="${j}" ${r[k] === j ? "selected" : ""}>${esc(o)}</option>`)
        .join("")}</select>`;
    })}</p>`;
  }
  if (q.k === "seq") {
    const nota = fim ? corrigir(q, r) : 1;
    return `<ol class="sequencia">${r
      .map((t, i) => {
        const cls = fim ? (t === q.correct[i] ? "certa" : "errada") : "";
        return `<li class="${cls}"><b>${i + 1}</b><span>${esc(t)}</span>${fim ? "" : `<button data-sobe="${i}" ${i === 0 ? "disabled" : ""} aria-label="Subir">↑</button><button data-desce="${i}" ${i === r.length - 1 ? "disabled" : ""} aria-label="Descer">↓</button>`}</li>`;
      })
      .join("")}</ol>${fim && nota < 1 ? `<p class="peq mut">Ordem certa: ${q.correct.map(esc).join(" → ")}</p>` : ""}`;
  }
  if (q.k === "disc") {
    return `<textarea data-disc rows="6" placeholder="Escreva sua resposta…" ${fim ? "disabled" : ""}>${esc(r.txt)}</textarea>`;
  }
  return "";
}

/** Caixa de correção comentada (depois de responder). */
export function htmlRetorno(q, r, { autoavaliar = true } = {}) {
  if (q.k === "disc") {
    return `<div class="retorno">
      <b>Resposta modelo</b><p>${esc(q.modelo || "")}</p>
      ${q.pontos ? `<b>Pontos esperados</b><ul>${q.pontos.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${autoavaliar && r.self == null ? `<p><b>Como você se saiu?</b></p>
      <div class="linha">
        <button class="btn peq" data-auto="1">Acertei</button>
        <button class="btn peq" data-auto="0.5">Acertei em parte</button>
        <button class="btn peq" data-auto="0">Errei</button>
      </div>` : ""}</div>`;
  }
  const nota = corrigir(q, r);
  const cls = nota >= 1 ? "ok" : nota > 0 ? "meio" : "erro";
  const titulo =
    r == null || (Array.isArray(r) && !respondida(q, r))
      ? "Sem resposta."
      : nota >= 1
        ? "Correto!"
        : nota > 0
          ? `Parcialmente correto (${Math.round(nota * 100)}%)`
          : "Não foi dessa vez.";
  let extra = "";
  if (q.k === "mc" && q.ex?.length) {
    extra = `<ul style="margin:8px 0 0;padding-left:18px">${q.ex
      .map((x, i) => `<li${i === q.c ? ' style="font-weight:600"' : ""}><b>${LETRAS[i]}</b> ${esc(x)}</li>`)
      .join("")}</ul>`;
  } else if (q.k === "vf" && q.e?.length) {
    extra = `<ul style="margin:8px 0 0;padding-left:18px">${q.e
      .map(([vf, x], i) => `<li><b>${i + 1}. ${vf === "V" ? "Verdadeira" : "Falsa"}:</b> ${esc(x)}</li>`)
      .join("")}</ul>`;
  } else if (q.j) extra = `<p style="margin:6px 0 0">${esc(q.j)}</p>`;
  return `<div class="retorno ${cls}"><b>${titulo}</b>${extra}</div>`;
}

/**
 * Liga os eventos de uma questão desenhada em `caixa`.
 * `aoMudar(resposta, { escolheu })` é chamado a cada alteração; `escolheu` indica
 * clique numa alternativa (mc/vf), que no banco de questões já corrige.
 */
export function ligarQuestao(caixa, q, estado, aoMudar) {
  const muda = (extra = {}) => aoMudar(estado.r, extra);
  caixa.querySelectorAll("[data-op]").forEach((b) =>
    b.addEventListener("click", () => {
      estado.r = Number(b.dataset.op);
      muda({ escolheu: true });
    }),
  );
  caixa.querySelectorAll("[data-assoc]").forEach((s) =>
    s.addEventListener("change", () => {
      estado.r[Number(s.dataset.assoc)] = Number(s.value);
      muda();
    }),
  );
  caixa.querySelectorAll("[data-gap]").forEach((s) =>
    s.addEventListener("change", () => {
      estado.r[Number(s.dataset.gap)] = Number(s.value);
      muda();
    }),
  );
  caixa.querySelectorAll("[data-sobe]").forEach((b) =>
    b.addEventListener("click", () => {
      const i = Number(b.dataset.sobe);
      [estado.r[i - 1], estado.r[i]] = [estado.r[i], estado.r[i - 1]];
      muda({ redesenhar: true });
    }),
  );
  caixa.querySelectorAll("[data-desce]").forEach((b) =>
    b.addEventListener("click", () => {
      const i = Number(b.dataset.desce);
      [estado.r[i + 1], estado.r[i]] = [estado.r[i], estado.r[i + 1]];
      muda({ redesenhar: true });
    }),
  );
  caixa.querySelector("[data-disc]")?.addEventListener("input", (e) => {
    estado.r.txt = e.target.value;
    muda({ digitando: true });
  });
  caixa.querySelectorAll("[data-auto]").forEach((b) =>
    b.addEventListener("click", () => {
      estado.r.self = Number(b.dataset.auto);
      muda({ autoavaliou: true });
    }),
  );
}
