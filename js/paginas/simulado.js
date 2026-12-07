// Simulado: prova com tempo, sem correção até entregar; no fim, nota geral,
// resultado por sistema e a correção comentada de cada questão.

import { esc, questoesAtivas, lerLocal, gravarLocal, modoRoteiro } from "../dados.js";
import { TIPOS, respostaInicial, respondida, corrigir, htmlCabecalho, htmlCorpo, htmlRetorno, ligarQuestao } from "../questao.js";
import { embaralhar } from "./questoes.js";

const OBJETIVAS = ["mc", "vf", "assoc", "gap", "seq"];

function relogio(segundos) {
  const m = Math.floor(segundos / 60);
  const s = Math.floor(segundos % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export async function render(el) {
  el.innerHTML = `<section class="pagina"><p class="carregando">Carregando o banco de questões…</p></section>`;
  const banco = await questoesAtivas();
  if (!el.isConnected) return;
  const rotulos = [...new Set(banco.map((q) => q.s))].sort();
  let cronometro = null;
  const parar = () => clearInterval(cronometro);

  /* ---------------- 1. montar ---------------- */
  function montar() {
    parar();
    const anteriores = lerLocal("simulados", []);
    el.innerHTML = `
    <section class="pagina" style="max-width:860px">
      <h1>Simulado</h1>
      <p class="mut">Responda sem ver a correção, com o tempo correndo. No fim aparecem a nota, o resultado por
      sistema e o comentário de cada questão.</p>
      ${modoRoteiro() ? `<p class="aviso">🎮 <b>Modo roteiro:</b> o simulado usa só as ${banco.length} questões do roteiro prático.</p>` : ""}
      <div class="cartao">
        <h3>Quantas questões?</h3>
        <div class="chips" id="quantas">${[10, 20, 30, 50].map((n) => `<button class="chip ${n === 20 ? "on" : ""}" data-n="${n}">${n}</button>`).join("")}</div>
        <h3 style="margin-top:16px">Sistemas <small class="mut peq">(nenhum marcado = todos)</small></h3>
        <div class="chips" id="sistemas">${rotulos.map((r) => `<button class="chip" data-s="${esc(r)}">${esc(r.replace("Sistema ", ""))}</button>`).join("")}</div>
        <h3 style="margin-top:16px">Tipos</h3>
        <div class="chips" id="tipos">${OBJETIVAS.map((k) => `<button class="chip on" data-k="${k}">${TIPOS[k]}</button>`).join("")}</div>
        <h3 style="margin-top:16px">Tempo</h3>
        <div class="chips" id="tempo">
          <button class="chip" data-t="0">Sem limite</button>
          <button class="chip on" data-t="90">1min30 por questão</button>
          <button class="chip" data-t="60">1 min por questão</button>
        </div>
        <p class="peq mut" id="disponiveis" style="margin-top:14px"></p>
        <button class="btn pri grande" id="comecar">Começar</button>
      </div>
      ${anteriores.length ? `<h2 class="titulo-secao">Simulados anteriores</h2>
        <table class="tabela"><thead><tr><th>Data</th><th>Questões</th><th>Nota</th><th>Tempo</th></tr></thead>
        <tbody>${anteriores
          .slice(-10)
          .reverse()
          .map((s) => `<tr><td>${new Date(s.data).toLocaleDateString("pt-BR")}</td><td>${s.n}</td><td><b>${Math.round(s.nota * 100)}%</b></td><td>${relogio(s.tempo)}</td></tr>`)
          .join("")}</tbody></table>` : ""}
    </section>`;
    const $ = (s) => el.querySelector(s);
    const unico = (grupo) =>
      $(grupo).addEventListener("click", (e) => {
        const b = e.target.closest(".chip");
        if (!b) return;
        for (const x of $(grupo).querySelectorAll(".chip")) x.classList.toggle("on", x === b);
        contar();
      });
    const varios = (grupo) =>
      $(grupo).addEventListener("click", (e) => {
        const b = e.target.closest(".chip");
        if (!b) return;
        b.classList.toggle("on");
        contar();
      });
    unico("#quantas");
    unico("#tempo");
    varios("#sistemas");
    varios("#tipos");
    const escolha = () => {
      const sis = [...el.querySelectorAll("#sistemas .on")].map((b) => b.dataset.s);
      const tipos = [...el.querySelectorAll("#tipos .on")].map((b) => b.dataset.k);
      const pool = banco.filter((q) => tipos.includes(q.k) && (!sis.length || sis.includes(q.s)));
      return {
        pool,
        n: Number(el.querySelector("#quantas .on").dataset.n),
        porQuestao: Number(el.querySelector("#tempo .on").dataset.t),
      };
    };
    function contar() {
      const { pool, n } = escolha();
      $("#disponiveis").textContent = `${pool.length} questões disponíveis com esses filtros.`;
      $("#comecar").disabled = pool.length < Math.min(5, n);
    }
    $("#comecar").addEventListener("click", () => {
      const { pool, n, porQuestao } = escolha();
      const qs = embaralhar(pool).slice(0, n);
      fazer(qs, porQuestao ? porQuestao * qs.length : 0);
    });
    contar();
  }

  /* ---------------- 2. fazer ---------------- */
  function fazer(qs, limite) {
    const respostas = qs.map((q) => respostaInicial(q));
    const marcadas = new Set();
    let pos = 0;
    const inicio = Date.now();
    el.innerHTML = `
    <section class="pagina" style="max-width:900px">
      <div class="barra-simulado">
        <b>Simulado</b>
        <span id="progresso-sim"></span>
        <span class="relogio" id="relogio"></span>
        <button class="btn peq pri" id="entregar">Entregar</button>
      </div>
      <div class="grade-questoes" id="grade"></div>
      <div class="cartao questao" id="questao"></div>
    </section>`;
    const $ = (s) => el.querySelector(s);

    const tempoGasto = () => (Date.now() - inicio) / 1000;
    const tique = () => {
      const r = $("#relogio");
      if (!r) return parar();
      if (limite) {
        const resta = limite - tempoGasto();
        r.textContent = "⏱ " + relogio(Math.max(0, resta));
        r.classList.toggle("acabando", resta < 60);
        if (resta <= 0) entregar(true);
      } else r.textContent = "⏱ " + relogio(tempoGasto());
    };
    cronometro = setInterval(tique, 500);
    tique();

    function grade() {
      $("#grade").innerHTML = qs
        .map((q, i) => {
          const cls = [i === pos ? "atual" : "", respondida(q, respostas[i]) ? "feita" : "", marcadas.has(i) ? "revisar" : ""].join(" ");
          return `<button class="${cls}" data-ir="${i}" title="${marcadas.has(i) ? "Marcada para revisar" : ""}">${i + 1}</button>`;
        })
        .join("");
      const feitas = qs.filter((q, i) => respondida(q, respostas[i])).length;
      $("#progresso-sim").textContent = `${feitas} de ${qs.length} respondidas`;
    }
    $("#grade").addEventListener("click", (e) => {
      const b = e.target.closest("[data-ir]");
      if (b) {
        pos = Number(b.dataset.ir);
        desenhar();
      }
    });

    function desenhar() {
      grade();
      const q = qs[pos];
      const estado = { r: respostas[pos] };
      const caixa = $("#questao");
      caixa.innerHTML = `
        <p class="peq mut" style="margin:0 0 6px">Questão ${pos + 1} de ${qs.length}</p>
        ${htmlCabecalho(q)}
        <div>${htmlCorpo(q, estado.r, false)}</div>
        <div class="linha" style="margin-top:16px;justify-content:space-between">
          <button class="btn" id="anterior" ${pos === 0 ? "disabled" : ""}>← Anterior</button>
          <label class="marcar" style="margin:0"><input type="checkbox" id="revisar" ${marcadas.has(pos) ? "checked" : ""}> Marcar para revisar</label>
          ${pos < qs.length - 1 ? `<button class="btn pri" id="proxima">Próxima →</button>` : `<button class="btn pri" id="fim">Entregar</button>`}
        </div>`;
      ligarQuestao(caixa, q, estado, (r, o) => {
        respostas[pos] = r;
        if (o.escolheu || o.redesenhar) desenhar();
        else grade();
      });
      $("#revisar").addEventListener("change", (e) => {
        if (e.target.checked) marcadas.add(pos);
        else marcadas.delete(pos);
        grade();
      });
      $("#anterior").addEventListener("click", () => {
        pos--;
        desenhar();
      });
      $("#proxima")?.addEventListener("click", () => {
        pos++;
        desenhar();
      });
      $("#fim")?.addEventListener("click", () => entregar(false));
    }

    function entregar(acabouTempo) {
      const faltam = qs.filter((q, i) => !respondida(q, respostas[i])).length;
      if (!acabouTempo && faltam && !window.confirm(`Ainda há ${faltam} questão(ões) sem resposta. Entregar mesmo assim?`)) return;
      parar();
      resultado(qs, respostas, tempoGasto(), acabouTempo);
    }
    $("#entregar").addEventListener("click", () => entregar(false));
    desenhar();
  }

  /* ---------------- 3. resultado ---------------- */
  function resultado(qs, respostas, tempo, acabouTempo) {
    const notas = qs.map((q, i) => corrigir(q, respostas[i]));
    const total = notas.reduce((a, b) => a + b, 0) / qs.length;
    // salva no histórico geral e na lista de simulados
    const historico = lerLocal("respostas", {});
    qs.forEach((q, i) => (historico[q.id] = notas[i]));
    gravarLocal("respostas", historico);
    const anteriores = lerLocal("simulados", []);
    anteriores.push({ data: Date.now(), n: qs.length, nota: total, tempo: Math.round(tempo) });
    gravarLocal("simulados", anteriores.slice(-50));

    const porSistema = {};
    qs.forEach((q, i) => {
      const s = (porSistema[q.s] = porSistema[q.s] || { soma: 0, n: 0 });
      s.soma += notas[i];
      s.n++;
    });
    const cls = total >= 0.7 ? "ok" : total >= 0.5 ? "meio" : "erro";
    el.innerHTML = `
    <section class="pagina" style="max-width:900px">
      <h1>Resultado do simulado</h1>
      ${acabouTempo ? `<p class="aviso">O tempo acabou e a prova foi entregue automaticamente.</p>` : ""}
      <div class="cartao resultado-geral ${cls}">
        <div><b>${Math.round(total * 100)}%</b><span>nota geral</span></div>
        <div><b>${notas.filter((n) => n >= 1).length}/${qs.length}</b><span>totalmente certas</span></div>
        <div><b>${relogio(tempo)}</b><span>tempo usado</span></div>
      </div>
      <h2 class="titulo-secao">Por sistema</h2>
      ${Object.entries(porSistema)
        .sort((a, b) => a[1].soma / a[1].n - b[1].soma / b[1].n)
        .map(([s, v]) => {
          const pct = Math.round((v.soma / v.n) * 100);
          return `<div class="barra-linha"><span>${esc(s.replace("Sistema ", ""))}</span>
            <div class="barra"><i style="width:${pct}%;background:${pct >= 70 ? "var(--ok)" : pct >= 50 ? "var(--meio)" : "var(--erro)"}"></i></div>
            <b>${pct}%</b><small class="mut">${v.n} q.</small></div>`;
        })
        .join("")}
      <div class="linha" style="margin:18px 0">
        <button class="btn pri" id="novo">Novo simulado</button>
        <a class="btn" href="#/questoes?situacao=erradas">Refazer as que errei</a>
        <a class="btn" href="#/progresso">Meu progresso</a>
      </div>
      <h2 class="titulo-secao">Correção</h2>
      <div id="correcao">${qs
        .map((q, i) => `<div class="cartao questao" style="margin-bottom:12px">
          <p class="peq mut" style="margin:0 0 6px">Questão ${i + 1} · ${notas[i] >= 1 ? "✔ certa" : notas[i] > 0 ? "◐ parcial" : "✘ errada"}</p>
          ${htmlCabecalho(q)}${htmlCorpo(q, respostas[i], true)}${htmlRetorno(q, respostas[i], { autoavaliar: false })}</div>`)
        .join("")}</div>
    </section>`;
    el.querySelector("#novo").addEventListener("click", montar);
    window.scrollTo(0, 0);
  }

  montar();
  return parar;
}
