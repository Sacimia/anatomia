// Atlas 3D: painel de sistemas à esquerda, modelo no centro e a ficha da
// estrutura selecionada à direita.

import { D, esc, buscarEstruturas, nomeDoLado, lerLocal, gravarLocal, qualidadePadrao } from "../dados.js";
import { Visualizador } from "../3d/visualizador.js";

const NIVEIS = [
  ["C6", 0.583], ["T4", 0.5], ["T8", 0.392], ["T12", 0.278], ["L1", 0.245], ["L4", 0.148], ["S2", 0.086],
];

export async function render(el, rota) {
  const p = rota.params;
  const estado = {
    sexo: p.get("corpo") === "feminino" ? "feminino" : lerLocal("sexo", "masculino"),
    qualidade: lerLocal("qualidade", qualidadePadrao()),
    esquerda: true,
    direita: true,
  };

  el.innerHTML = `
  <div class="atlas" id="atlas">
    <aside class="painel painel-esquerdo">
      <details class="secao" open>
        <summary>Camadas e corpo</summary>
        <div class="chips" id="camadas"></div>
        <div class="chips" id="sexo" style="margin-top:10px">
          <button class="chip" data-sexo="masculino">♂ Masculino</button>
          <button class="chip" data-sexo="feminino">♀ Feminino</button>
        </div>
      </details>
      <details class="secao" open>
        <summary>Sistemas</summary>
        <div id="sistemas"></div>
        <div class="linha" style="margin-top:6px">
          <button class="btn peq" id="todos-off">Esconder todos</button>
        </div>
      </details>
      <details class="secao" open>
        <summary>Vista</summary>
        <label class="peq" style="display:block">Vista explodida: separar as peças
          <input type="range" id="explodir" min="0" max="1" step="0.02" value="0" style="width:100%;accent-color:var(--acento)">
        </label>
        <label class="marcar"><input type="checkbox" id="nomes"> Nomes dos acidentes sempre visíveis</label>
        <label class="marcar"><input type="checkbox" id="raiox"> Raio-X: o resto fica transparente quando algo está selecionado</label>
        <label class="marcar"><input type="checkbox" id="segmentos"> Segmentos broncopulmonares</label>
        <label class="marcar"><input type="checkbox" id="dentro"> Pulmões por dentro (brônquios, bronquíolos e vasos)</label>
        <label class="marcar"><input type="checkbox" id="leve"> Qualidade leve (para computadores modestos)</label>
      </details>
      <details class="secao">
        <summary>Corte anatômico</summary>
        <label class="marcar"><input type="checkbox" id="corte-ativo"> Cortar o modelo</label>
        <div id="corte-opcoes" hidden>
          <div class="chips" id="corte-eixo" style="margin:6px 0">
            <button class="chip on" data-eixo="sagital">Sagital</button>
            <button class="chip" data-eixo="coronal">Coronal</button>
            <button class="chip" data-eixo="transversal">Transversal</button>
          </div>
          <input type="range" id="corte-pos" min="-1" max="1" step="0.005" value="0" style="width:100%;accent-color:var(--acento)">
          <label class="marcar"><input type="checkbox" id="corte-inverter"> Inverter o lado cortado</label>
          <label class="marcar"><input type="checkbox" id="corte-tampas" checked> Superfície de corte preenchida</label>
          <div id="niveis" hidden>
            <p class="peq mut" style="margin:4px 0">Níveis vertebrais:</p>
            <div class="chips">${NIVEIS.map(([n, y]) => `<button class="chip" data-y="${y}">${n}</button>`).join("")}</div>
          </div>
        </div>
      </details>
      <details class="secao">
        <summary>Atalhos de teclado</summary>
        <ul class="atalhos">
          <li><kbd>F</kbd> enquadrar a seleção</li>
          <li><kbd>I</kbd> isolar ou mostrar o resto</li>
          <li><kbd>H</kbd> esconder a peça selecionada</li>
          <li><kbd>U</kbd> mostrar as peças escondidas</li>
          <li><kbd>1</kbd>…<kbd>5</kbd> vistas anterior, posterior, direita, esquerda, superior</li>
          <li><kbd>/</kbd> buscar · <kbd>Esc</kbd> limpar a seleção</li>
        </ul>
      </details>
    </aside>

    <section class="palco" id="palco">
      <button class="alternar-painel esq" id="alt-esq" title="Esconder painel">«</button>
      <button class="alternar-painel dir" id="alt-dir" title="Esconder ficha">»</button>
      <div class="palco-busca">
        <input type="search" id="busca" placeholder="Buscar estrutura: fêmur, hipocampo, aorta…" autocomplete="off">
        <div class="resultados" id="resultados" hidden></div>
      </div>
      <div class="carregando-modelo" id="aviso" hidden></div>
      <div class="palco-vistas">
        <button data-vista="anterior">Anterior</button>
        <button data-vista="posterior">Posterior</button>
        <button data-vista="direita">Direita</button>
        <button data-vista="esquerda">Esquerda</button>
        <button data-vista="superior">Superior</button>
      </div>
      <div class="palco-botoes">
        <button id="zoom-mais" title="Aproximar">+</button>
        <button id="zoom-menos" title="Afastar">−</button>
        <button id="centro" title="Ver o corpo inteiro">⤢</button>
        <button id="foto" title="Salvar imagem (PNG)">📷</button>
      </div>
    </section>

    <aside class="painel painel-direito" id="ficha"></aside>
  </div>`;

  const $ = (s) => el.querySelector(s);
  const atlasEl = $("#atlas");
  const viz = new Visualizador($("#palco"), {
    qualidade: estado.qualidade,
    enquadrarAoCarregar: !p.get("sel"),
    aoSelecionar: (id, lado) => selecionar(id, lado),
    aoCarregar: (texto) => {
      $("#aviso").hidden = !texto;
      $("#aviso").textContent = texto || "";
    },
    aoClicarRotulo: (ac) => mostrarAcidente(ac),
  });
  viz.definirSexo(estado.sexo);

  /* ---------- sistemas e camadas ---------- */
  function desenharSistemas() {
    const lista = D.sistemas.filter((s) =>
      estado.sexo === "feminino" ? s.id !== "genital" : s.id !== "genital-feminino",
    );
    $("#sistemas").innerHTML = lista
      .map((s) => {
        const v = viz.opacidade[s.id] || 0;
        return `<div class="sistema-linha">
          <input type="checkbox" data-sis="${s.id}" ${v > 0 ? "checked" : ""} aria-label="${esc(s.nome)}">
          <span><span class="ponto-cor" style="background:${s.cor}"></span> ${esc(s.nome)}</span>
          <input type="range" min="0" max="1" step="0.05" value="${v}" data-opac="${s.id}" aria-label="Opacidade de ${esc(s.nome)}">
        </div>`;
      })
      .join("");
  }
  $("#sistemas").addEventListener("input", (e) => {
    const t = e.target;
    if (t.dataset.sis) viz.definirOpacidade(t.dataset.sis, t.checked ? 1 : 0).then(desenharSistemas);
    if (t.dataset.opac) {
      viz.definirOpacidade(t.dataset.opac, Number(t.value));
      const caixa = el.querySelector(`[data-sis="${t.dataset.opac}"]`);
      if (caixa) caixa.checked = Number(t.value) > 0;
    }
  });

  $("#camadas").innerHTML = D.camadas.map((c) => `<button class="chip" data-camada="${c.id}">${esc(c.nome)}</button>`).join("");
  $("#camadas").addEventListener("click", async (e) => {
    const c = D.camadas.find((x) => x.id === e.target.dataset.camada);
    if (!c) return;
    for (const s of D.sistemas) viz.opacidade[s.id] = 0;
    await Promise.all(Object.entries(c.opacidade).map(([s, v]) => viz.definirOpacidade(trocarGenital(s), v)));
    viz.aplicarAparencia();
    desenharSistemas();
  });
  function trocarGenital(s) {
    if (estado.sexo === "feminino" && s === "genital") return "genital-feminino";
    if (estado.sexo === "masculino" && s === "genital-feminino") return "genital";
    return s;
  }

  /* ---------- sexo ---------- */
  function desenharSexo() {
    for (const b of el.querySelectorAll("[data-sexo]")) b.classList.toggle("on", b.dataset.sexo === estado.sexo);
  }
  $("#sexo").addEventListener("click", async (e) => {
    const novo = e.target.closest("[data-sexo]")?.dataset.sexo;
    if (!novo || novo === estado.sexo) return;
    estado.sexo = novo;
    gravarLocal("sexo", novo);
    // o sistema genital troca junto
    const [sai, entra] = novo === "feminino" ? ["genital", "genital-feminino"] : ["genital-feminino", "genital"];
    const v = viz.opacidade[sai] || 0;
    viz.opacidade[sai] = 0;
    viz.definirSexo(novo);
    if (v) await viz.definirOpacidade(entra, v);
    desenharSexo();
    desenharSistemas();
  });

  /* ---------- opções ---------- */
  $("#raiox").addEventListener("change", (e) => {
    viz.raioX = e.target.checked;
    viz.aplicarAparencia();
  });
  async function garantirRespiratorio() {
    if (!viz.opacidade.respiratorio) await viz.definirOpacidade("respiratorio", 1);
    desenharSistemas();
  }
  $("#segmentos").addEventListener("change", async (e) => {
    viz.segmentos = e.target.checked;
    if (viz.segmentos) await garantirRespiratorio();
    viz.aplicarAparencia();
  });
  $("#dentro").addEventListener("change", async (e) => {
    viz.pulmaoPorDentro = e.target.checked;
    if (viz.pulmaoPorDentro) await garantirRespiratorio();
    viz.aplicarAparencia();
  });
  $("#leve").checked = estado.qualidade === "leve";
  $("#leve").addEventListener("change", (e) => {
    gravarLocal("qualidade", e.target.checked ? "leve" : "normal");
    location.reload(); // recarrega os modelos na outra qualidade
  });

  /* ---------- corte ---------- */
  function atualizarCorte() {
    viz.definirCorte({
      ativo: $("#corte-ativo").checked,
      posicao: Number($("#corte-pos").value),
      inverter: $("#corte-inverter").checked,
      tampas: $("#corte-tampas").checked,
    });
  }
  $("#corte-ativo").addEventListener("change", (e) => {
    $("#corte-opcoes").hidden = !e.target.checked;
    atualizarCorte();
  });
  for (const id of ["#corte-pos", "#corte-inverter", "#corte-tampas"]) $(id).addEventListener("input", atualizarCorte);
  $("#corte-eixo").addEventListener("click", (e) => {
    const eixo = e.target.dataset.eixo;
    if (!eixo) return;
    for (const b of el.querySelectorAll("[data-eixo]")) b.classList.toggle("on", b.dataset.eixo === eixo);
    $("#niveis").hidden = eixo !== "transversal";
    viz.definirCorte({ eixo });
    if (eixo === "transversal") viz.vista("superior");
  });
  $("#niveis").addEventListener("click", (e) => {
    const y = e.target.dataset.y;
    if (y === undefined) return;
    $("#corte-pos").value = Math.max(-1, Math.min(1, Number(y) / 0.84));
    atualizarCorte();
  });

  $("#explodir").addEventListener("input", (e) => viz.explodir(Number(e.target.value)));
  $("#nomes").addEventListener("change", (e) => viz.nomesSempre(e.target.checked));
  $("#todos-off").addEventListener("click", () => {
    for (const s of D.sistemas) viz.opacidade[s.id] = 0;
    viz.aplicarAparencia();
    desenharSistemas();
  });
  $("#foto").addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = viz.capturar();
    a.download = `atlas-${atual?.id || "corpo"}.png`;
    a.click();
  });
  // no celular, o painel começa com as seções fechadas (o modelo fica à vista)
  if (window.matchMedia("(max-width: 900px)").matches)
    for (const d of el.querySelectorAll(".painel-esquerdo details")) d.open = false;

  /* ---------- palco ---------- */
  for (const b of el.querySelectorAll("[data-vista]")) b.addEventListener("click", () => viz.vista(b.dataset.vista));
  $("#zoom-mais").addEventListener("click", () => viz.zoom(0.75));
  $("#zoom-menos").addEventListener("click", () => viz.zoom(1.33));
  $("#centro").addEventListener("click", () => viz.inicio());
  $("#alt-esq").addEventListener("click", () => {
    estado.esquerda = !estado.esquerda;
    atlasEl.classList.toggle("sem-esquerda", !estado.esquerda);
    $("#alt-esq").textContent = estado.esquerda ? "«" : "»";
  });
  $("#alt-dir").addEventListener("click", () => {
    estado.direita = !estado.direita;
    atlasEl.classList.toggle("sem-direita", !estado.direita);
    $("#alt-dir").textContent = estado.direita ? "»" : "«";
  });

  /* ---------- busca ---------- */
  const busca = $("#busca");
  const resultados = $("#resultados");
  busca.addEventListener("input", () => {
    const q = busca.value.trim();
    if (q.length < 2) {
      resultados.hidden = true;
      return;
    }
    const achadas = buscarEstruturas(D.estruturas.filter((e) => e.nos?.length), q).slice(0, 12);
    resultados.innerHTML = achadas.length
      ? achadas
          .map((e) => `<button data-id="${e.id}"><b>${esc(e.nome)}</b> <small class="mut">${esc(D.sistemaPorId[e.sistema]?.nome || "")}</small></button>`)
          .join("")
      : `<p class="mut peq" style="padding:8px 12px;margin:0">Nada encontrado com modelo 3D.</p>`;
    resultados.hidden = false;
  });
  resultados.addEventListener("click", async (e) => {
    const id = e.target.closest("[data-id]")?.dataset.id;
    if (!id) return;
    resultados.hidden = true;
    busca.value = "";
    await selecionar(id, "", true);
  });
  busca.addEventListener("keydown", (e) => {
    if (e.key === "Enter") resultados.querySelector("button")?.click();
    if (e.key === "Escape") resultados.hidden = true;
  });

  /* ---------- seleção e ficha ---------- */
  let atual = null;
  async function selecionar(id, lado = "", enquadrar = false) {
    const ficha = id ? D.porId[id] : null;
    atual = ficha ? { id, lado } : null;
    if (ficha) {
      // liga os sistemas das peças da ficha, se estiverem escondidos
      const sistemasDasPecas = new Set([ficha.sistema]);
      for (const n of ficha.nos || []) if (D.porId[n]) sistemasDasPecas.add(D.porId[n].sistema);
      for (const s of sistemasDasPecas) {
        const s2 = trocarGenital(s);
        if (!viz.opacidade[s2] && D.sistemaPorId[s2]) await viz.definirOpacidade(s2, 1);
      }
      desenharSistemas();
      history.replaceState(null, "", `#/atlas?sel=${encodeURIComponent(id)}${estado.sexo === "feminino" ? "&corpo=feminino" : ""}`);
    }
    viz.selecionar(ficha ? id : null, lado);
    desenharFicha();
    if (ficha && enquadrar) {
      await viz.esperar();
      viz.enquadrar(viz.malhasDaFicha(id, lado));
    }
  }

  function desenharFicha() {
    const caixa = $("#ficha");
    if (!atual) {
      caixa.innerHTML = `<h3>Clique numa estrutura</h3>
        <p class="mut">A ficha resumida aparece aqui. Passe o mouse sobre o modelo para ver os nomes,
        ou use a busca no alto. Arraste para girar, use a roda do mouse para aproximar e dê
        duplo clique numa peça para enquadrá-la.</p>
        <p class="mut peq">As camadas trocam rapidamente o que aparece. O corte mostra o interior dos
        órgãos com a superfície cortada preenchida.</p>`;
      return;
    }
    const f = D.porId[atual.id];
    const sis = D.sistemaPorId[f.sistema];
    const lados = f.lados || [];
    const acidentes = f.acidentes || [];
    const pontos = D.marcadores[f.id] || {};
    caixa.innerHTML = `
      <p class="peq mut" style="margin:0"><span class="ponto-cor" style="background:${sis?.cor}"></span> ${esc(sis?.nome || "")} · ${esc(f.regiao || "")}</p>
      <h2 class="selecao-nome">${esc(f.nome)}</h2>
      ${f.grupo && D.porId[f.grupo] ? `<p class="peq" style="margin:0 0 4px">Parte de <button class="link" data-filho="${f.grupo}">${esc(D.porId[f.grupo].nome)}</button></p>` : ""}
      ${f.latim ? `<p class="ficha-latim" style="font-size:1rem;margin:0 0 8px">${esc(f.latim)}</p>` : ""}
      ${lados.length > 1 ? `<div class="chips" id="lados" style="margin-bottom:8px">
        <button class="chip ${!atual.lado ? "on" : ""}" data-lado="">Ambos</button>
        ${lados.map((l) => `<button class="chip ${atual.lado === l ? "on" : ""}" data-lado="${l}">${nomeDoLado(l)}</button>`).join("")}
      </div>` : ""}
      <p>${esc(f.resumo || "")}</p>
      <div class="linha" style="margin:10px 0">
        <button class="btn peq" id="b-enquadrar">Enquadrar</button>
        <button class="btn peq" id="b-isolar">${viz.isolar ? "Mostrar o resto" : "Isolar"}</button>
        <button class="btn peq" id="b-esconder">Esconder</button>
        <a class="btn peq pri" href="#/estrutura/${encodeURIComponent(f.id)}">Ficha completa</a>
      </div>
      ${viz.escondidas.size ? `<p><button class="btn peq" id="b-mostrar">Mostrar ${viz.escondidas.size} peça(s) escondida(s)</button></p>` : ""}
      ${f.filhos?.length ? `<h3>Partes (${f.filhos.length})</h3><div class="lista-acidentes">${f.filhos
        .map((c) => D.porId[c])
        .filter(Boolean)
        .map((c) => `<button data-filho="${c.id}">${esc(c.nome)}</button>`)
        .join("")}</div>` : ""}
      ${acidentes.length ? `<h3>Acidentes e partes (${acidentes.length})</h3>
        <div class="lista-acidentes">${acidentes
          .map((a, i) => `<button data-ac="${i}" class="${a.marcador && pontos[a.marcador] ? "com-ponto" : ""}" title="${esc(a.desc || "")}">${esc(a.nome)}</button>`)
          .join("")}</div>
        <p class="peq mut" id="ac-desc" style="margin-top:8px"></p>` : ""}
      ${f.clinica ? `<h3>Correlação clínica</h3><p class="peq">${esc(f.clinica)}</p>` : ""}`;

    caixa.querySelector("#lados")?.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lado]");
      if (b) selecionar(atual.id, b.dataset.lado);
    });
    $("#b-enquadrar").addEventListener("click", () => viz.enquadrar(viz.malhasDaFicha(atual.id, atual.lado)));
    $("#b-isolar").addEventListener("click", () => {
      viz.isolar = !viz.isolar;
      viz.aplicarAparencia();
      desenharFicha();
    });
    $("#b-esconder").addEventListener("click", () => {
      for (const m of viz.malhasDaFicha(atual.id, atual.lado)) viz.escondidas.add(m.userData.no);
      selecionar(null);
    });
    caixa.querySelector("#b-mostrar")?.addEventListener("click", () => {
      viz.escondidas.clear();
      viz.aplicarAparencia();
      desenharFicha();
    });
    caixa.querySelectorAll("[data-filho]").forEach((b) => b.addEventListener("click", () => selecionar(b.dataset.filho, "", true)));
    caixa.querySelectorAll("[data-ac]").forEach((b) =>
      b.addEventListener("click", () => mostrarAcidente(acidentes[Number(b.dataset.ac)])),
    );
  }

  function mostrarAcidente(ac) {
    const desc = el.querySelector("#ac-desc");
    if (desc) desc.innerHTML = `<b>${esc(ac.nome)}:</b> ${esc(ac.desc || "")}`;
    if (ac.marcador) viz.realcarRotulo(ac.marcador);
  }

  /* ---------- início ---------- */
  desenharSexo();
  const sistemaPedido = p.get("sistema");
  const selPedida = p.get("sel");
  if (sistemaPedido && D.sistemaPorId[sistemaPedido]) await viz.definirOpacidade(trocarGenital(sistemaPedido), 1);
  else if (!selPedida) await viz.definirOpacidade("esqueletico", 1);
  desenharSistemas();
  desenharFicha();
  if (selPedida && D.porId[selPedida]) await selecionar(selPedida, p.get("lado") || "", true);

  const aoTecla = (e) => {
    const foco = document.activeElement;
    const digitando =
      foco?.tagName === "TEXTAREA" ||
      foco?.tagName === "SELECT" ||
      (foco?.tagName === "INPUT" && ["text", "search", "number"].includes(foco.type));
    if (e.key === "Escape") {
      if (digitando) document.activeElement.blur();
      else selecionar(null);
      return;
    }
    if (digitando || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase();
    const vistas = { 1: "anterior", 2: "posterior", 3: "direita", 4: "esquerda", 5: "superior" };
    if (vistas[k]) viz.vista(vistas[k]);
    else if (k === "/") {
      e.preventDefault();
      busca.focus();
    } else if (k === "u") {
      viz.escondidas.clear();
      viz.aplicarAparencia();
      desenharFicha();
    } else if (atual && k === "f") viz.enquadrar(viz.malhasDaFicha(atual.id, atual.lado));
    else if (atual && k === "i") $("#b-isolar")?.click();
    else if (atual && k === "h") $("#b-esconder")?.click();
  };
  window.addEventListener("keydown", aoTecla);
  return () => {
    window.removeEventListener("keydown", aoTecla);
    viz.destruir();
  };
}
