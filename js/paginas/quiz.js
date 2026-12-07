// Quiz 3D: a estrutura destacada no modelo é qual? Quatro alternativas.

import { D, esc, nomeDoLado, lerLocal, qualidadePadrao, modoRoteiro, carregarRoteiro } from "../dados.js";
import { Visualizador } from "../3d/visualizador.js";

/** Peças que não entram no quiz (envoltórios, partes internas e divisões esquemáticas). */
function podeCair(e) {
  if (!e.temModelo) return false;
  if (/^(segmento-|mucosa-|pele)/.test(e.id)) return false;
  if (["pleura", "meninges-espinais", "dura-mater-craniana", "bronquiolos", "ramos-das-arterias-pulmonares", "ramos-das-veias-pulmonares", "arterias-bronquicas", "cartilagens-traqueais"].includes(e.id)) return false;
  return true;
}

function sortear(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

export async function render(el) {
  const doRoteiro = modoRoteiro() ? (await carregarRoteiro()).fichas : null;
  const vale = (e) => podeCair(e) && (!doRoteiro || doRoteiro.has(e.id));
  const sistemas = D.sistemas.filter((s) => D.estruturas.some((e) => e.sistema === s.id && vale(e)));
  el.innerHTML = `
  <div class="atlas sem-direita" id="atlas" style="grid-template-columns:330px minmax(0,1fr) 0">
    <aside class="painel painel-esquerdo">
      <h3>Quiz 3D</h3>
      <p class="mut peq">Qual é a estrutura destacada em laranja? Gire o modelo à vontade.</p>
      ${doRoteiro ? `<p class="aviso peq">🎮 Modo roteiro: só estruturas do roteiro prático.</p>` : ""}
      <label class="peq">Sistema</label>
      <select id="sistema">${sistemas.map((s) => `<option value="${s.id}">${esc(s.nome)}</option>`).join("")}</select>
      <div class="placar" id="placar" style="margin:12px 0"></div>
      <div id="pergunta"></div>
    </aside>
    <section class="palco" id="palco">
      <div class="carregando-modelo" id="aviso" hidden></div>
      <div class="palco-vistas">
        <button data-vista="anterior">Anterior</button>
        <button data-vista="posterior">Posterior</button>
        <button data-vista="direita">Direita</button>
        <button data-vista="esquerda">Esquerda</button>
      </div>
      <div class="palco-botoes">
        <button id="zoom-mais" title="Aproximar">+</button>
        <button id="zoom-menos" title="Afastar">−</button>
      </div>
    </section>
    <aside class="painel painel-direito"></aside>
  </div>`;
  const $ = (s) => el.querySelector(s);
  const viz = new Visualizador($("#palco"), {
    qualidade: lerLocal("qualidade", qualidadePadrao()),
    semNomes: true,
    aoCarregar: (t) => {
      $("#aviso").hidden = !t;
      $("#aviso").textContent = t || "";
    },
  });
  for (const b of el.querySelectorAll("[data-vista]")) b.addEventListener("click", () => viz.vista(b.dataset.vista));
  $("#zoom-mais").addEventListener("click", () => viz.zoom(0.75));
  $("#zoom-menos").addEventListener("click", () => viz.zoom(1.33));

  const placar = { certas: 0, total: 0 };
  let alvo = null;
  let ultimo = null;

  async function proxima() {
    const sis = $("#sistema").value;
    for (const s of D.sistemas) viz.opacidade[s.id] = 0;
    // sistema genital feminino usa o corpo feminino
    viz.definirSexo(sis === "genital-feminino" ? "feminino" : "masculino");
    // o esqueleto ajuda a se localizar (bem transparente)
    if (sis !== "esqueletico") await viz.definirOpacidade("esqueletico", 0.25);
    await viz.definirOpacidade(sis, 1);
    const candidatas = D.estruturas.filter((e) => e.sistema === sis && vale(e) && e.id !== ultimo);
    const ficha = sortear(candidatas);
    ultimo = ficha.id;
    const lado = ficha.lados?.length ? sortear(ficha.lados) : "";
    alvo = { ficha, lado };
    // alternativas: de preferência da mesma região
    const mesmas = candidatas.filter((e) => e.id !== ficha.id && e.regiao === ficha.regiao);
    const outras = candidatas.filter((e) => e.id !== ficha.id && e.regiao !== ficha.regiao);
    const erradas = [];
    for (const lista of [mesmas, outras])
      while (erradas.length < 3 && lista.length) {
        const i = Math.floor(Math.random() * lista.length);
        const [x] = lista.splice(i, 1);
        if (!erradas.some((y) => y.nome === x.nome)) erradas.push(x);
      }
    const opcoes = [ficha, ...erradas].sort(() => Math.random() - 0.5);
    viz.selecionar(ficha.id, lado);
    await viz.esperar();
    const malhas = viz.malhasDaFicha(ficha.id, lado);
    viz.enquadrar(malhas);
    setTimeout(() => viz.zoom(1.8), 480); // afasta um pouco para dar contexto

    $("#pergunta").innerHTML = `
      <p><b>Que estrutura é esta?</b>${lado ? ` <span class="mut">(lado ${nomeDoLado(lado)})</span>` : ""}</p>
      <div class="opcoes">${opcoes.map((o) => `<button class="opcao" data-id="${o.id}">${esc(o.nome)}</button>`).join("")}</div>
      <div id="resp"></div>`;
    for (const b of el.querySelectorAll("[data-id]")) b.addEventListener("click", () => responder(b.dataset.id));
    desenharPlacar();
  }

  function responder(id) {
    const certo = id === alvo.ficha.id;
    placar.total++;
    if (certo) placar.certas++;
    for (const b of el.querySelectorAll("[data-id]")) {
      b.disabled = true;
      if (b.dataset.id === alvo.ficha.id) b.classList.add("certa");
      else if (b.dataset.id === id) b.classList.add("errada");
    }
    $("#resp").innerHTML = `<div class="retorno ${certo ? "ok" : "erro"}">
      <b>${certo ? "Correto!" : `Era: ${esc(alvo.ficha.nome)}`}</b>
      <p style="margin:6px 0 0">${esc(alvo.ficha.resumo || "")}</p></div>
      <div class="linha" style="margin-top:10px">
        <button class="btn pri" id="seguir">Próxima</button>
        <a class="btn" href="#/estrutura/${alvo.ficha.id}">Ver a ficha</a>
      </div>`;
    $("#seguir").addEventListener("click", proxima);
    desenharPlacar();
  }

  function desenharPlacar() {
    $("#placar").innerHTML = `<span>Acertos: <b>${placar.certas}</b> de <b>${placar.total}</b></span>`;
  }

  $("#sistema").addEventListener("change", proxima);
  await proxima();
  return () => viz.destruir();
}
