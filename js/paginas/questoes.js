// Banco de questões: filtros, uma questão por vez e correção comentada.

import { D, esc, normalizar, questoesAtivas, lerLocal, gravarLocal, modoRoteiro } from "../dados.js";
import { TIPOS, respostaInicial, corrigir, htmlCabecalho, htmlCorpo, htmlRetorno, ligarQuestao } from "../questao.js";

export function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Rótulo de sistema usado nas questões ("Sistema Respiratório") para um id de sistema do atlas. */
export function rotuloDoSistema(banco, idSistema) {
  const s = D.sistemaPorId[idSistema];
  if (!s) return "";
  const rotulos = [...new Set(banco.map((q) => q.s))];
  return rotulos.find((r) => normalizar(r).includes(normalizar(s.nome.split(" ")[0]))) || "";
}

export async function render(el, rota) {
  el.innerHTML = `<section class="pagina"><p class="carregando">Carregando o banco de questões…</p></section>`;
  const banco = await questoesAtivas();
  if (!el.isConnected) return;
  const p = rota.params;
  const historico = lerLocal("respostas", {}); // id -> nota
  const rotulos = [...new Set(banco.map((q) => q.s))].sort();
  const ficha = p.get("ficha") ? D.porId[p.get("ficha")] : null;

  el.innerHTML = `
  <section class="pagina">
    <h1>Questões</h1>
    <p class="mut">${banco.length} questões com correção comentada. Suas respostas ficam salvas neste navegador.
    Quer testar com tempo? Faça um <a href="#/simulado">simulado</a>.</p>
    ${modoRoteiro() ? `<p class="aviso">🎮 <b>Modo roteiro:</b> só as ${banco.length} questões ligadas ao <a href="#/roteiro">roteiro prático</a>. Digite o código de novo para ver todas.</p>` : ""}
    ${ficha ? `<p class="aviso">Questões sobre <b>${esc(ficha.nome)}</b> · <a href="#/questoes">ver todas</a></p>` : ""}
    <div class="filtros" style="grid-template-columns:2fr 1fr 1fr 1fr">
      <input type="search" id="q" placeholder="Buscar no enunciado">
      <select id="sis"><option value="">Todos os sistemas</option>${rotulos.map((r) => `<option>${esc(r)}</option>`).join("")}</select>
      <select id="tipo"><option value="">Todos os tipos</option>${Object.entries(TIPOS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select>
      <select id="situacao">
        <option value="">Todas</option>
        <option value="novas">Ainda não respondidas</option>
        <option value="erradas">Que errei</option>
      </select>
    </div>
    <div class="linha" style="justify-content:space-between;margin-bottom:12px">
      <div class="placar" id="placar"></div>
      <div class="linha">
        <button class="btn peq" id="embaralhar">Embaralhar</button>
        <a class="btn peq" href="#/progresso">Meu progresso</a>
      </div>
    </div>
    <div class="cartao questao" id="questao"></div>
  </section>`;
  const $ = (s) => el.querySelector(s);
  $("#sis").value = p.get("s") && rotulos.includes(p.get("s")) ? p.get("s") : rotuloDoSistema(banco, p.get("sistema"));
  $("#situacao").value = ["novas", "erradas"].includes(p.get("situacao")) ? p.get("situacao") : "";

  let lista = [];
  let pos = 0;
  const estado = { r: null };
  let corrigida = false;

  function filtrar(misturar = true) {
    const termo = normalizar($("#q").value.trim());
    const sis = $("#sis").value;
    const tipo = $("#tipo").value;
    const sit = $("#situacao").value;
    const nomeFicha = ficha ? normalizar(ficha.nome) : "";
    lista = banco.filter((q) => {
      if (ficha && q.ficha !== ficha.id && !(q.k === "mc" && normalizar(q.t).includes(nomeFicha))) return false;
      if (sis && q.s !== sis) return false;
      if (tipo && q.k !== tipo) return false;
      if (sit === "novas" && historico[q.id] != null) return false;
      if (sit === "erradas" && !(historico[q.id] != null && historico[q.id] < 1)) return false;
      if (termo && !normalizar(q.t + " " + (q.a || "")).includes(termo)) return false;
      return true;
    });
    if (misturar) lista = embaralhar(lista);
    pos = 0;
    nova();
  }

  function placar() {
    const feitas = Object.values(historico);
    const acertos = feitas.filter((n) => n >= 1).length;
    $("#placar").innerHTML = `<span>Nesta seleção: <b>${lista.length ? pos + 1 : 0}</b> de <b>${lista.length}</b></span>
      <span>Respondidas: <b>${feitas.length}</b></span>
      <span>Acertos: <b>${feitas.length ? Math.round((acertos / feitas.length) * 100) : 0}%</b></span>`;
  }

  function nova() {
    const q = lista[pos];
    estado.r = q ? respostaInicial(q) : null;
    corrigida = false;
    desenhar();
  }

  function registrar(q) {
    historico[q.id] = corrigir(q, estado.r);
    gravarLocal("respostas", historico);
  }

  function desenhar() {
    placar();
    const caixa = $("#questao");
    const q = lista[pos];
    if (!q) {
      caixa.innerHTML = `<p class="mut">Nenhuma questão com esses filtros.</p>`;
      return;
    }
    const imediata = q.k === "mc" || q.k === "vf";
    caixa.innerHTML = `
      ${htmlCabecalho(q)}
      <div>${htmlCorpo(q, estado.r, corrigida)}</div>
      ${corrigida ? htmlRetorno(q, estado.r) : ""}
      <div class="linha" style="margin-top:16px;justify-content:space-between">
        <button class="btn" id="anterior" ${pos === 0 ? "disabled" : ""}>← Anterior</button>
        ${corrigida || imediata ? "" : `<button class="btn pri" id="corrigir">Corrigir</button>`}
        <button class="btn ${corrigida ? "pri" : ""}" id="proxima" ${pos >= lista.length - 1 ? "disabled" : ""}>Próxima →</button>
      </div>`;
    ligarQuestao(caixa, q, estado, (r, o) => {
      if (o.escolheu) {
        corrigida = true;
        registrar(q);
        desenhar();
      } else if (o.autoavaliou) {
        registrar(q);
        desenhar();
      } else if (o.redesenhar) desenhar();
    });
    caixa.querySelector("#corrigir")?.addEventListener("click", () => {
      corrigida = true;
      if (q.k !== "disc") registrar(q);
      desenhar();
    });
    caixa.querySelector("#anterior")?.addEventListener("click", () => {
      pos = Math.max(0, pos - 1);
      nova();
    });
    caixa.querySelector("#proxima")?.addEventListener("click", () => {
      pos = Math.min(lista.length - 1, pos + 1);
      nova();
    });
  }

  let espera;
  $("#q").addEventListener("input", () => {
    clearTimeout(espera);
    espera = setTimeout(() => filtrar(), 200);
  });
  for (const id of ["#sis", "#tipo", "#situacao"]) $(id).addEventListener("change", () => filtrar());
  $("#embaralhar").addEventListener("click", () => filtrar(true));
  filtrar();
}
