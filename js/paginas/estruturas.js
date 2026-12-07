// Lista de fichas com busca e filtros por sistema e região.

import { D, esc, buscarEstruturas, partesDaRegiao } from "../dados.js";

export async function render(el, rota) {
  const p = rota.params;
  el.innerHTML = `
  <section class="pagina">
    <h1>Estruturas</h1>
    <p class="mut">${D.estruturas.length} fichas. Digite parte do nome (sem precisar de acento), o nome em latim ou um acidente anatômico.</p>
    <div class="filtros">
      <input type="search" id="q" placeholder="Ex.: fêmur, nervo vago, forame magno" value="${esc(p.get("q") || "")}">
      <select id="sis"><option value="">Todos os sistemas</option>${D.sistemas.map((s) => `<option value="${s.id}">${esc(s.nome)}</option>`).join("")}</select>
      <select id="reg"><option value="">Todas as regiões</option>${D.regioes.map((r) => `<option value="${r.id}">${esc(r.nome)}</option>`).join("")}</select>
    </div>
    <p class="peq mut" id="conta"></p>
    <div class="lista-estruturas" id="lista"></div>
  </section>`;
  const $ = (s) => el.querySelector(s);
  $("#sis").value = p.get("sistema") || "";
  $("#reg").value = p.get("regiao") || "";

  function filtrar() {
    let lista = D.estruturas;
    const sis = $("#sis").value;
    const reg = D.regioes.find((r) => r.id === $("#reg").value);
    if (sis) lista = lista.filter((e) => e.sistema === sis);
    if (reg) lista = lista.filter((e) => partesDaRegiao(e.regiao).some((x) => reg.inclui.includes(x)));
    const q = $("#q").value.trim();
    lista = q ? buscarEstruturas(lista, q) : [...lista].sort((a, b) => a.nome.localeCompare(b.nome, "pt"));
    $("#conta").textContent = `${lista.length} ficha(s)`;
    const mostrar = lista.slice(0, 400);
    $("#lista").innerHTML =
      mostrar
        .map((e) => {
          const s = D.sistemaPorId[e.sistema];
          return `<a class="item-estrutura" href="#/estrutura/${encodeURIComponent(e.id)}">
            <b>${esc(e.nome)}</b>
            <small><span class="ponto-cor" style="background:${s?.cor}"></span> ${esc(s?.nome || "")} · ${esc(e.regiao || "")}${e.nos?.length ? " · 3D" : ""}</small>
          </a>`;
        })
        .join("") + (lista.length > 400 ? `<p class="mut">Mostrando 400 de ${lista.length}. Refine a busca.</p>` : "");
  }
  let espera;
  $("#q").addEventListener("input", () => {
    clearTimeout(espera);
    espera = setTimeout(filtrar, 120);
  });
  $("#sis").addEventListener("change", filtrar);
  $("#reg").addEventListener("change", filtrar);
  filtrar();
  $("#q").focus();
}
