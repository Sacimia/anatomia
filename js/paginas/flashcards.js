// Flashcards com repetição espaçada (caixas de Leitner).
// Cada carta fica numa caixa de 0 a 5. Acertou: sobe uma caixa e só volta depois
// de 1, 3, 7, 16 ou 35 dias. Errou: volta para a caixa 0 e reaparece na mesma sessão.

import { D, esc, lerLocal, gravarLocal, modoRoteiro, carregarRoteiro } from "../dados.js";

const DIA = 24 * 60 * 60 * 1000;
const INTERVALOS = [0, 1, 3, 7, 16, 35]; // dias por caixa
const NOVAS_POR_SESSAO = 15;

const MODOS = {
  estrutura: {
    nome: "Estrutura → descrição",
    ajuda: "Veja o nome e lembre o que é, onde fica e para que serve.",
  },
  acidente: {
    nome: "Descrição → acidente",
    ajuda: "Leia a descrição e lembre o nome do acidente anatômico.",
  },
  latim: {
    nome: "Latim → português",
    ajuda: "Leia o nome em latim (Terminologia Anatômica) e lembre o nome em português.",
  },
};

/** Todas as cartas possíveis de um modo e sistema. */
function baralho(modo, sistema) {
  const fichas = D.estruturas.filter((e) => (!sistema || e.sistema === sistema) && e.resumo);
  if (modo === "estrutura")
    return fichas.map((e) => ({
      id: `e:${e.id}`,
      frente: `<p class="fc-tipo">Estrutura</p><h2>${esc(e.nome)}</h2>`,
      verso: `<p class="fc-latim">${esc(e.latim || "")}</p><p>${esc(e.resumo)}</p><p class="peq mut">${esc(e.regiao || "")}</p>`,
      ficha: e.id,
    }));
  if (modo === "latim")
    return fichas
      .filter((e) => e.latim && e.latim.toLowerCase() !== e.nome.toLowerCase())
      .map((e) => ({
        id: `l:${e.id}`,
        frente: `<p class="fc-tipo">Em latim</p><h2 class="fc-latim">${esc(e.latim)}</h2>`,
        verso: `<h2>${esc(e.nome)}</h2><p class="peq">${esc(e.resumo)}</p>`,
        ficha: e.id,
      }));
  const cartas = [];
  for (const e of fichas)
    for (const a of e.acidentes || [])
      if (a.desc && a.desc.length > 25)
        cartas.push({
          id: `a:${e.id}:${a.nome}`,
          frente: `<p class="fc-tipo">Acidente de: ${esc(e.nome)}</p><p class="fc-descricao">${esc(a.desc)}</p>`,
          verso: `<h2>${esc(a.nome)}</h2><p class="peq mut">${esc(D.tiposDeAcidente[a.tipo] || "")}</p>`,
          ficha: e.id,
        });
  return cartas;
}

export async function render(el) {
  // modo roteiro: só fichas e acidentes que estão no roteiro prático
  let filtroRoteiro = null;
  if (modoRoteiro()) {
    const r = await carregarRoteiro();
    filtroRoteiro = { fichas: r.fichas, acidentes: new Set() };
    for (const s of r.sistemas) for (const g of s.grupos) for (const i of g.itens) if (i.acidente) filtroRoteiro.acidentes.add(`a:${i.ficha}:${i.acidente}`);
  }
  const estado = lerLocal("flashcards", {}); // id -> { caixa, proxima }
  const pref = lerLocal("flashcards-pref", { modo: "estrutura", sistema: "esqueletico" });
  let fila = [];
  let atual = null;
  let virada = false;
  let feitasNaSessao = 0;

  el.innerHTML = `
  <section class="pagina" style="max-width:820px">
    <h1>Flashcards</h1>
    ${modoRoteiro() ? `<p class="aviso">🎮 <b>Modo roteiro:</b> só cartas do roteiro prático.</p>` : ""}
    <p class="mut">Repetição espaçada: o que você erra volta logo; o que acerta aparece cada vez mais espaçado.
    Atalhos: <kbd>espaço</kbd> virar · <kbd>1</kbd> errei · <kbd>2</kbd> difícil · <kbd>3</kbd> acertei.</p>
    <div class="filtros" style="grid-template-columns:1fr 1fr">
      <select id="modo">${Object.entries(MODOS).map(([k, m]) => `<option value="${k}">${m.nome}</option>`).join("")}</select>
      <select id="sistema"><option value="">Todos os sistemas</option>${D.sistemas.map((s) => `<option value="${s.id}">${esc(s.nome)}</option>`).join("")}</select>
    </div>
    <div class="placar" id="placar"></div>
    <div id="area" style="margin-top:12px"></div>
  </section>`;
  const $ = (s) => el.querySelector(s);
  $("#modo").value = pref.modo;
  $("#sistema").value = pref.sistema;

  function montarFila() {
    const modo = $("#modo").value;
    const sistema = $("#sistema").value;
    gravarLocal("flashcards-pref", { modo, sistema });
    let todas = baralho(modo, sistema);
    if (filtroRoteiro)
      todas = todas.filter((c) => (c.id.startsWith("a:") ? filtroRoteiro.acidentes.has(c.id) : filtroRoteiro.fichas.has(c.ficha)));
    const agora = Date.now();
    const vencidas = todas.filter((c) => estado[c.id] && estado[c.id].proxima <= agora);
    const novas = todas.filter((c) => !estado[c.id]).sort(() => Math.random() - 0.5).slice(0, NOVAS_POR_SESSAO);
    fila = [...vencidas.sort(() => Math.random() - 0.5), ...novas];
    feitasNaSessao = 0;
    const conhecidas = todas.filter((c) => estado[c.id]).length;
    $("#placar").innerHTML = `<span>${MODOS[modo].ajuda}</span>`;
    $("#placar").dataset.total = todas.length;
    $("#placar").dataset.conhecidas = conhecidas;
    proxima();
  }

  function placar() {
    const total = Number($("#placar").dataset.total);
    const conhecidas = Number($("#placar").dataset.conhecidas);
    return `<p class="peq mut" style="margin:0">Nesta sessão: <b>${feitasNaSessao}</b> feitas · <b>${fila.length + (atual ? 1 : 0)}</b> na fila ·
      baralho com <b>${total}</b> cartas, <b>${conhecidas}</b> já vistas</p>`;
  }

  function proxima() {
    atual = fila.shift() || null;
    virada = false;
    desenhar();
  }

  function desenhar() {
    const area = $("#area");
    if (!atual) {
      const total = Number($("#placar").dataset.total);
      area.innerHTML = `<div class="cartao" style="text-align:center;padding:40px 20px">
        <h2>Tudo em dia por aqui!</h2>
        <p class="mut">${total ? "Não há cartas para revisar agora neste baralho. Volte amanhã, ou troque o modo ou o sistema." : "Este baralho não tem cartas."}</p>
        <button class="btn" id="mais">Estudar mais ${NOVAS_POR_SESSAO} cartas novas</button>
      </div>`;
      $("#mais").addEventListener("click", montarFila);
      return;
    }
    const st = estado[atual.id];
    area.innerHTML = `
      ${placar()}
      <div class="flashcard ${virada ? "virada" : ""}" id="carta" tabindex="0" role="button" aria-label="Virar a carta">
        <div class="fc-face fc-frente">${atual.frente}<p class="fc-dica">clique ou aperte espaço para virar</p></div>
        <div class="fc-face fc-verso">${atual.verso}<p class="peq"><a href="#/estrutura/${encodeURIComponent(atual.ficha)}">abrir a ficha</a></p></div>
      </div>
      <p class="peq mut" style="text-align:center">${st ? `Caixa ${st.caixa} de 5` : "Carta nova"}</p>
      <div class="linha" style="justify-content:center" id="botoes"></div>`;
    $("#carta").addEventListener("click", virar);
    desenharBotoes();
  }

  function desenharBotoes() {
    const caixa = $("#botoes");
    caixa.innerHTML = virada
      ? `<button class="btn" data-nota="0">1 · Errei</button>
         <button class="btn" data-nota="1">2 · Difícil</button>
         <button class="btn pri" data-nota="2">3 · Acertei</button>`
      : `<button class="btn pri" id="virar">Mostrar resposta</button>`;
    caixa.querySelector("#virar")?.addEventListener("click", virar);
    for (const b of caixa.querySelectorAll("[data-nota]")) b.addEventListener("click", () => responder(Number(b.dataset.nota)));
  }

  function virar() {
    if (!atual) return;
    virada = !virada;
    $("#carta").classList.toggle("virada", virada); // a carta gira (transição CSS)
    desenharBotoes();
  }

  function responder(nota) {
    if (!atual || !virada) return;
    const st = estado[atual.id] || { caixa: 0, proxima: 0 };
    const agora = Date.now();
    if (nota === 0) {
      st.caixa = 0;
      st.proxima = agora;
      fila.splice(Math.min(3, fila.length), 0, atual); // volta daqui a pouco
    } else {
      st.caixa = nota === 2 ? Math.min(5, st.caixa + 1) : Math.max(1, st.caixa);
      const dias = INTERVALOS[st.caixa] * (nota === 1 ? 0.5 : 1);
      st.proxima = agora + Math.max(dias, 0.5) * DIA;
    }
    if (!estado[atual.id]) $("#placar").dataset.conhecidas = Number($("#placar").dataset.conhecidas) + 1;
    estado[atual.id] = st;
    gravarLocal("flashcards", estado);
    feitasNaSessao++;
    proxima();
  }

  const aoTecla = (e) => {
    if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;
    if (e.key === " ") {
      e.preventDefault();
      virar();
    } else if (["1", "2", "3"].includes(e.key)) responder(Number(e.key) - 1);
  };
  window.addEventListener("keydown", aoTecla);
  $("#modo").addEventListener("change", montarFila);
  $("#sistema").addEventListener("change", montarFila);
  montarFila();
  return () => window.removeEventListener("keydown", aoTecla);
}
