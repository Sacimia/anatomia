// Roteiro de estudo prático: todos os itens do roteiro da disciplina, por sistema,
// com marcação do que já foi estudado e links para a ficha e o atlas 3D.

import { D, esc, normalizar, carregarRoteiro, lerLocal, gravarLocal, modoRoteiro } from "../dados.js";

const chave = (sis, grupo, item) => `${sis}|${grupo}|${item}`;

export async function render(el, rota) {
  const r = await carregarRoteiro();
  if (!el.isConnected) return;
  const feitos = new Set(lerLocal("roteiro-feitos", []));
  const aberto = rota.params.get("sistema") || "";

  el.innerHTML = `
  <section class="pagina" style="max-width:1000px">
    <p class="sobretitulo">Anatomia Humana Básica · Engenharia Biomédica</p>
    <h1>Roteiro de estudo prático</h1>
    <p class="mut">Os ${r.total} itens do roteiro do laboratório, por sistema. Cada item leva à ficha (e ao modelo 3D,
    quando houver). Marque o que você já sabe identificar: o progresso fica salvo neste navegador.</p>
    ${modoRoteiro() ? `<p class="aviso">Modo roteiro ligado: Questões, Simulado, Flashcards e Quiz 3D usam só o conteúdo deste roteiro.</p>` : ""}
    <div class="cartao" id="resumo" style="margin:14px 0"></div>
    <div class="filtros" style="grid-template-columns:2fr 1fr">
      <input type="search" id="q" placeholder="Buscar no roteiro: forame oval, menisco, nervo vago…">
      <label class="marcar" style="align-self:center"><input type="checkbox" id="faltam"> Só o que falta estudar</label>
    </div>
    <div id="lista"></div>
  </section>`;
  const $ = (s) => el.querySelector(s);

  function resumo() {
    const linhas = r.sistemas.map((s) => {
      const todos = s.grupos.flatMap((g) => g.itens.map((i) => chave(s.sistema, g.nome, i.nome)));
      const ok = todos.filter((k) => feitos.has(k)).length;
      return { s, ok, total: todos.length };
    });
    const ok = linhas.reduce((a, x) => a + x.ok, 0);
    $("#resumo").innerHTML = `
      <div class="linha" style="justify-content:space-between;margin-bottom:8px">
        <b>Progresso no roteiro: ${ok} de ${r.total} (${Math.round((ok / r.total) * 100)}%)</b>
        <div class="linha">
          <a class="btn peq" href="#/simulado">Simulado</a>
          <a class="btn peq" href="#/flashcards">Flashcards</a>
        </div>
      </div>
      ${linhas
        .map(({ s, ok: n, total }) => {
          const pct = Math.round((n / total) * 100);
          const cor = D.sistemaPorId[s.sistema]?.cor || "var(--acento)";
          return `<div class="barra-linha"><span><a href="#roteiro-${s.sistema}" data-ir="${s.sistema}">${esc(s.titulo)}</a></span>
            <div class="barra"><i style="width:${pct}%;background:${cor}"></i></div><b>${pct}%</b><small class="mut">${n}/${total}</small></div>`;
        })
        .join("")}`;
  }

  function lista() {
    const termo = normalizar($("#q").value.trim());
    const soFaltam = $("#faltam").checked;
    let html = "";
    for (const s of r.sistemas) {
      let blocos = "";
      let qtd = 0;
      for (const g of s.grupos) {
        const itens = g.itens.filter((i) => {
          const k = chave(s.sistema, g.nome, i.nome);
          if (soFaltam && feitos.has(k)) return false;
          if (termo && !normalizar(i.nome + " " + (D.porId[i.ficha]?.nome || "")).includes(termo)) return false;
          return true;
        });
        if (!itens.length) continue;
        qtd += itens.length;
        blocos += `<h3 class="roteiro-grupo">${esc(g.nome)}</h3><ul class="roteiro-itens">${itens
          .map((i) => {
            const k = chave(s.sistema, g.nome, i.nome);
            const f = D.porId[i.ficha];
            const link = `#/estrutura/${encodeURIComponent(i.ficha)}${i.acidente ? `?ac=${encodeURIComponent(i.acidente)}` : ""}`;
            const onde = i.acidente ? `${f?.nome || ""} › ${i.acidente}` : f?.nome || "";
            return `<li class="${feitos.has(k) ? "feito" : ""}">
              <label><input type="checkbox" data-k="${esc(k)}" ${feitos.has(k) ? "checked" : ""}> <span>${esc(i.nome)}</span></label>
              <span class="roteiro-links">
                <a href="${link}" title="${esc(onde)}">ficha</a>
                ${f?.nos?.length ? `<a href="#/atlas?sel=${encodeURIComponent(i.ficha)}${f.sistema === "genital-feminino" ? "&corpo=feminino" : ""}">3D</a>` : ""}
              </span></li>`;
          })
          .join("")}</ul>`;
      }
      if (!blocos) continue;
      html += `<details class="cartao roteiro-sistema" id="roteiro-${s.sistema}" ${termo || aberto === s.sistema ? "open" : ""}>
        <summary><span class="ponto-cor" style="background:${D.sistemaPorId[s.sistema]?.cor}"></span> ${esc(s.titulo)} <small class="mut">${qtd} itens</small></summary>
        ${blocos}</details>`;
    }
    $("#lista").innerHTML = html || `<p class="mut">Nada encontrado.</p>`;
  }

  $("#lista").addEventListener("change", (e) => {
    const k = e.target.dataset.k;
    if (!k) return;
    if (e.target.checked) feitos.add(k);
    else feitos.delete(k);
    gravarLocal("roteiro-feitos", [...feitos]);
    e.target.closest("li").classList.toggle("feito", e.target.checked);
    resumo();
  });
  $("#resumo").addEventListener("click", (e) => {
    const s = e.target.dataset.ir;
    if (!s) return;
    e.preventDefault();
    const d = el.querySelector("#roteiro-" + s);
    if (d) {
      d.open = true;
      d.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  let espera;
  $("#q").addEventListener("input", () => {
    clearTimeout(espera);
    espera = setTimeout(lista, 150);
  });
  $("#faltam").addEventListener("change", lista);
  resumo();
  lista();
  if (aberto) el.querySelector("#roteiro-" + aberto)?.scrollIntoView();
}
