// Ficha completa de uma estrutura.

import { D, esc, carregarQuestoes, carregarRoteiro, lerLocal, gravarLocal } from "../dados.js";

const CAMPOS = [
  ["descricao", "Descrição"],
  ["funcao", "Função"],
  ["origem", "Origem"],
  ["insercao", "Inserção"],
  ["acao", "Ação"],
  ["inervacao", "Inervação"],
  ["irrigacao", "Irrigação"],
  ["classificacao", "Classificação"],
  ["movimentos", "Movimentos"],
  ["relacoes", "Relações"],
  ["vasos", "Vasos"],
  ["nervos", "Nervos"],
  ["clinica", "Correlação clínica"],
  ["modelo", "Sobre o modelo 3D"],
];

export async function render(el, rota) {
  const f = D.porId[rota.parte];
  if (!f) {
    el.innerHTML = `<section class="pagina"><h1>Ficha não encontrada</h1><p><a href="#/estruturas">Ver todas as estruturas</a></p></section>`;
    return;
  }
  // guarda nas fichas recentes (aparecem na página inicial)
  gravarLocal("recentes", [f.id, ...lerLocal("recentes", []).filter((x) => x !== f.id)].slice(0, 12));
  const sis = D.sistemaPorId[f.sistema];
  const grupo = f.grupo ? D.porId[f.grupo] : null;
  const filhos = (f.filhos || []).map((id) => D.porId[id]).filter(Boolean);
  const porTipo = {};
  for (const a of f.acidentes || []) (porTipo[a.tipo] = porTipo[a.tipo] || []).push(a);
  const texto = (v) => (Array.isArray(v) ? v.join(", ") : String(v));

  el.innerHTML = `
  <section class="pagina">
    <p class="peq"><a href="#/estruturas">Estruturas</a> › <a href="#/sistema/${f.sistema}">${esc(sis?.nome || "")}</a>${grupo ? ` › <a href="#/estrutura/${grupo.id}">${esc(grupo.nome)}</a>` : ""}</p>
    <div class="ficha-topo">
      <h1>${esc(f.nome)}</h1>
      ${f.latim ? `<p class="ficha-latim">${esc(f.latim)}</p>` : ""}
      <p style="font-size:1.08rem;margin:0 0 12px">${esc(f.resumo || "")}</p>
      <div class="linha">
        ${f.nos?.length ? `<a class="btn pri" href="#/atlas?sel=${encodeURIComponent(f.id)}${f.sexo === "feminino" || f.sistema === "genital-feminino" ? "&corpo=feminino" : ""}">Ver no atlas 3D</a>` : `<span class="etiqueta">Sem modelo 3D</span>`}
        ${f.animacao ? `<a class="btn" href="#${f.animacao}">Ver animação</a>` : ""}
        <span class="etiqueta"><span class="ponto-cor" style="background:${sis?.cor}"></span> ${esc(sis?.nome || "")}</span>
        <a class="etiqueta" id="selo-ficha-roteiro" hidden href="#/roteiro?sistema=${encodeURIComponent(f.sistema)}">📋 No roteiro prático</a>
        ${f.regiao ? `<span class="etiqueta">${esc(f.regiao)}</span>` : ""}
      </div>
    </div>
    <div class="ficha-corpo">
      <div>
        ${CAMPOS.filter(([k]) => f[k]).map(([k, t]) => `<div class="ficha-secao"><h3>${t}</h3><p>${esc(texto(f[k]))}</p></div>`).join("")}
        ${f.fixacoes ? `<div class="ficha-secao"><h3>Ossos de fixação</h3><p>${esc(JSON.stringify(f.fixacoes).replace(/[{}"[\]]/g, " ").replace(/\s+/g, " "))}</p></div>` : ""}
        ${(f.acidentes || []).length ? `<div class="ficha-secao acidentes"><h3>Acidentes e partes</h3>
          ${Object.entries(porTipo).map(([tipo, lista]) => `<h4>${esc(D.tiposDeAcidente[tipo] || tipo)}</h4>
            <ul>${lista.map((a) => `<li data-ac="${esc(a.nome)}"><b>${esc(a.nome)}</b>${a.desc ? ` — ${esc(a.desc)}` : ""}</li>`).join("")}</ul>`).join("")}
        </div>` : ""}
        <div class="ficha-secao" id="questoes-ficha"></div>
      </div>
      <aside>
        ${filhos.length ? `<div class="cartao"><h3>Partes (${filhos.length})</h3>
          <div class="lista-acidentes">${filhos.map((c) => `<a class="item-estrutura" style="margin-bottom:6px" href="#/estrutura/${c.id}">${esc(c.nome)}</a>`).join("")}</div></div>` : ""}
        ${f.ossos?.length ? `<div class="cartao" style="margin-top:12px"><h3>Ossos que formam</h3>
          ${f.ossos.map((o) => D.porId[o]).filter(Boolean).map((o) => `<a class="item-estrutura" style="margin-bottom:6px" href="#/estrutura/${o.id}">${esc(o.nome)}</a>`).join("")}</div>` : ""}
      </aside>
    </div>
  </section>`;

  // acidente pedido pelo roteiro: destaca e rola até ele
  const pedido = rota.params.get("ac");
  if (pedido) {
    const li = [...el.querySelectorAll("[data-ac]")].find((x) => x.dataset.ac === pedido);
    if (li) {
      li.classList.add("realce-acidente");
      setTimeout(() => li.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
    }
  }
  carregarRoteiro().then((r) => {
    const selo = el.querySelector("#selo-ficha-roteiro");
    if (selo && r.fichas.has(f.id)) selo.hidden = false;
  });

  // questões ligadas a esta ficha (banco carregado sob demanda)
  const caixa = el.querySelector("#questoes-ficha");
  const banco = await carregarQuestoes();
  const nome = f.nome.toLowerCase();
  const ligadas = banco.filter((q) => q.ficha === f.id || (q.k === "mc" && q.t.toLowerCase().includes(nome))).slice(0, 40);
  if (ligadas.length && caixa.isConnected)
    caixa.innerHTML = `<h3>Questões sobre esta estrutura</h3>
      <p><a class="btn" href="#/questoes?ficha=${encodeURIComponent(f.id)}">Treinar com ${ligadas.length} questão(ões)</a></p>`;
}
