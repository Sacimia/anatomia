// Um sistema: descrição, grupos e lista das estruturas.

import { D, esc } from "../dados.js";

export async function render(el, rota) {
  const s = D.sistemaPorId[rota.parte];
  if (!s) {
    el.innerHTML = `<section class="pagina"><h1>Sistema não encontrado</h1><p><a href="#/sistemas">Ver sistemas</a></p></section>`;
    return;
  }
  const lista = D.estruturas.filter((e) => e.sistema === s.id);
  // agrupa pela ficha-grupo (quando houver) para a lista não virar um paredão
  const raiz = lista.filter((e) => !e.grupo || !D.porId[e.grupo] || D.porId[e.grupo].sistema !== s.id);
  const item = (e) =>
    `<a class="item-estrutura" href="#/estrutura/${encodeURIComponent(e.id)}"><b>${esc(e.nome)}</b><small>${esc(e.regiao || "")}${e.filhos?.length ? ` · ${e.filhos.length} partes` : ""}${e.nos?.length ? " · 3D" : ""}</small></a>`;
  const extra = {
    cardiovascular: ["#/coracao", "Coração em ação"],
    urinario: ["#/nefron", "Néfron em ação"],
    respiratorio: ["#/respiracao", "Respiração em ação"],
  }[s.id];
  el.innerHTML = `
  <section class="pagina">
    <p class="peq"><a href="#/sistemas">Sistemas</a> › ${esc(s.nome)}</p>
    <h1><span class="ponto-cor" style="background:${s.cor};width:18px;height:18px"></span> Sistema ${esc(s.nome.toLowerCase())}</h1>
    <p style="max-width:70ch">${esc(s.descricao || "")}</p>
    <div class="linha" style="margin:12px 0 20px">
      <a class="btn pri" href="#/atlas?sistema=${s.id}${s.id === "genital-feminino" ? "&corpo=feminino" : ""}">Abrir no atlas 3D</a>
      <a class="btn" href="#/questoes?sistema=${encodeURIComponent(s.id)}">Questões</a>
      ${extra ? `<a class="btn" href="${extra[0]}">▶ ${extra[1]}</a>` : ""}
    </div>
    <p class="peq mut">${lista.length} fichas</p>
    <div class="lista-estruturas">${raiz.sort((a, b) => a.nome.localeCompare(b.nome, "pt")).map(item).join("")}</div>
  </section>`;
}
