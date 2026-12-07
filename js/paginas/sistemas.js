// Visão geral dos sistemas.

import { D, esc } from "../dados.js";

export async function render(el) {
  el.innerHTML = `
  <section class="pagina">
    <h1>Sistemas do corpo</h1>
    <p class="mut">Escolha um sistema para ver as suas estruturas ou abri-lo no atlas 3D.</p>
    <div class="grade g3">
      ${D.sistemas
        .map((s) => {
          const n = D.estruturas.filter((e) => e.sistema === s.id).length;
          return `<a class="cartao cartao-link" href="#/sistema/${s.id}" style="border-top:4px solid ${s.cor}">
            <b>${esc(s.nome)}</b><span>${esc(s.descricao || "")}</span>
            <p class="peq mut" style="margin:8px 0 0">${n} fichas</p></a>`;
        })
        .join("")}
    </div>
  </section>`;
}
