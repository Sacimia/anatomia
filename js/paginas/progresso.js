// Meu progresso: acertos por sistema e por tipo, simulados e flashcards.

import { esc, questoesAtivas, lerLocal, gravarLocal } from "../dados.js";
import { TIPOS } from "../questao.js";

function barra(rotulo, feitas, soma, total, link) {
  const pct = feitas ? Math.round((soma / feitas) * 100) : 0;
  const cor = !feitas ? "var(--linha)" : pct >= 70 ? "var(--ok)" : pct >= 50 ? "var(--meio)" : "var(--erro)";
  return `<div class="barra-linha">
    <span>${link ? `<a href="${link}">${esc(rotulo)}</a>` : esc(rotulo)}</span>
    <div class="barra" title="${feitas} de ${total} respondidas"><i style="width:${pct}%;background:${cor}"></i></div>
    <b>${feitas ? pct + "%" : "—"}</b>
    <small class="mut">${feitas}/${total}</small>
  </div>`;
}

export async function render(el) {
  el.innerHTML = `<section class="pagina"><p class="carregando">Carregando…</p></section>`;
  const banco = await questoesAtivas();
  if (!el.isConnected) return;
  const historico = lerLocal("respostas", {});
  const simulados = lerLocal("simulados", []);
  const cartas = Object.values(lerLocal("flashcards", {}));
  const porId = Object.fromEntries(banco.map((q) => [q.id, q]));

  const feitas = Object.entries(historico).filter(([id]) => porId[id]);
  const soma = feitas.reduce((a, [, n]) => a + n, 0);
  const erradas = feitas.filter(([, n]) => n < 1).length;

  const agrupar = (chave) => {
    const g = {};
    for (const q of banco) {
      const k = chave(q);
      const x = (g[k] = g[k] || { total: 0, feitas: 0, soma: 0 });
      x.total++;
      if (historico[q.id] != null) {
        x.feitas++;
        x.soma += historico[q.id];
      }
    }
    return g;
  };
  const porSistema = agrupar((q) => q.s);
  const porTipo = agrupar((q) => q.k);
  const fracos = Object.entries(porSistema)
    .filter(([, v]) => v.feitas >= 5)
    .sort((a, b) => a[1].soma / a[1].feitas - b[1].soma / b[1].feitas)
    .slice(0, 3);
  const hoje = Date.now();

  el.innerHTML = `
  <section class="pagina" style="max-width:960px">
    <h1>Meu progresso</h1>
    <p class="mut">Tudo fica salvo só neste navegador. Em outro computador, o progresso começa do zero.</p>
    <div class="grade g3" style="margin:16px 0">
      <div class="indicador"><b>${feitas.length}</b><span>questões respondidas de ${banco.length}</span></div>
      <div class="indicador"><b>${feitas.length ? Math.round((soma / feitas.length) * 100) : 0}%</b><span>de aproveitamento</span></div>
      <a class="indicador" href="#/questoes?situacao=erradas"><b>${erradas}</b><span>para refazer →</span></a>
      <div class="indicador"><b>${simulados.length}</b><span>simulados feitos</span></div>
      <a class="indicador" href="#/flashcards"><b>${cartas.filter((c) => c.proxima <= hoje).length}</b><span>flashcards para revisar hoje →</span></a>
      <div class="indicador"><b>${cartas.filter((c) => c.caixa >= 3).length}</b><span>flashcards já firmes</span></div>
    </div>

    ${fracos.length ? `<div class="cartao continuar"><h2>Onde focar</h2>
      <p>Seus sistemas com menor aproveitamento (com pelo menos 5 questões feitas):</p>
      <div class="chips">${fracos.map(([s, v]) => `<a class="chip" href="#/questoes?situacao=erradas&s=${encodeURIComponent(s)}">${esc(s.replace("Sistema ", ""))} · ${Math.round((v.soma / v.feitas) * 100)}%</a>`).join("")}</div></div>` : ""}

    <h2 class="titulo-secao">Por sistema</h2>
    ${Object.entries(porSistema)
      .sort((a, b) => a[0].localeCompare(b[0], "pt"))
      .map(([s, v]) => barra(s.replace("Sistema ", ""), v.feitas, v.soma, v.total))
      .join("")}

    <h2 class="titulo-secao">Por tipo de questão</h2>
    ${Object.entries(porTipo).map(([k, v]) => barra(TIPOS[k] || k, v.feitas, v.soma, v.total)).join("")}

    ${simulados.length ? `<h2 class="titulo-secao">Simulados</h2>
      <svg viewBox="0 0 600 160" class="grafico" role="img" aria-label="Notas dos simulados">
        <line x1="30" x2="590" y1="130" y2="130" stroke="var(--linha)"/>
        <line x1="30" x2="590" y1="46" y2="46" stroke="var(--linha)" stroke-dasharray="3 4"/>
        <text x="26" y="50" text-anchor="end" class="svg-rotulo">70%</text>
        <text x="26" y="134" text-anchor="end" class="svg-rotulo">0%</text>
        ${(() => {
          const ult = simulados.slice(-20);
          const x = (i) => 40 + (ult.length > 1 ? (i / (ult.length - 1)) * 540 : 270);
          const y = (n) => 130 - n * 120;
          const pts = ult.map((s, i) => `${x(i)},${y(s.nota)}`).join(" ");
          return `<polyline points="${pts}" fill="none" stroke="var(--acento)" stroke-width="2.5"/>` +
            ult.map((s, i) => `<circle cx="${x(i)}" cy="${y(s.nota)}" r="4" fill="var(--acento)"><title>${new Date(s.data).toLocaleDateString("pt-BR")}: ${Math.round(s.nota * 100)}%</title></circle>`).join("");
        })()}
      </svg>` : ""}

    <div class="linha" style="margin-top:24px">
      <a class="btn pri" href="#/simulado">Fazer um simulado</a>
      <button class="btn" id="zerar">Apagar todo o meu histórico</button>
    </div>
  </section>`;

  el.querySelector("#zerar").addEventListener("click", () => {
    if (!window.confirm("Apagar respostas, simulados e flashcards salvos neste navegador?")) return;
    gravarLocal("respostas", {});
    gravarLocal("simulados", []);
    gravarLocal("flashcards", {});
    render(el);
  });
}
