// Página inicial: apresentação, progresso do estudante e atalhos.

import { D, esc, lerLocal, carregarQuestoes } from "../dados.js";
import { PRANCHA } from "../ilustracoes.js";

const FERRAMENTAS = [
  ["#/atlas", "Atlas 3D", "Gire, corte e explore os sistemas; clique numa peça para ver a ficha."],
  ["#/roteiro", "Roteiro prático", "Os itens do roteiro do laboratório, com marcação do que você já estudou."],
  ["#/simulado", "Simulado", "Prova com tempo e resultado por sistema."],
  ["#/flashcards", "Flashcards", "Revisão com repetição espaçada: o que você erra volta mais cedo."],
  ["#/quiz", "Quiz 3D", "Identifique a estrutura destacada no modelo."],
  ["#/coracao", "Coração em ação", "Ciclo cardíaco: valvas, câmaras e o caminho do sangue."],
  ["#/nefron", "Néfron em ação", "Filtração, reabsorção e secreção ao longo do túbulo."],
  ["#/respiracao", "Respiração em ação", "Diafragma, espirograma, pressões e troca gasosa."],

];

export async function render(el) {
  const comModelo = D.estruturas.filter((e) => e.temModelo).length;
  const historico = lerLocal("respostas", {});
  const feitas = Object.values(historico);
  const acertos = feitas.filter((n) => n >= 1).length;
  const recentes = lerLocal("recentes", []).map((id) => D.porId[id]).filter(Boolean).slice(0, 6);
  const cartas = lerLocal("flashcards", {});
  const hoje = Date.now();
  const paraRevisar = Object.values(cartas).filter((c) => c.proxima <= hoje).length;

  el.innerHTML = `
  <section class="pagina">
    <div class="capa">
      <div>
        <p class="sobretitulo">Anatomia humana · nível universitário</p>
        <h1 class="capa-titulo">Atlas Anatômico <em>Humano</em></h1>
        <p class="capa-texto">Estude anatomia em três dimensões: sistemas do corpo masculino e feminino,
        cortes com o interior dos órgãos, ${D.estruturas.length} fichas, questões comentadas e
        animações de fisiologia, tudo no navegador.</p>
        <div class="linha">
          <a class="btn pri grande" href="#/atlas">Abrir o atlas 3D</a>
          <a class="btn grande" href="#/questoes">Treinar com questões</a>
        </div>
        <div class="capa-numeros">
          <div><b>${D.sistemas.length}</b><span>sistemas</span></div>
          <div><b>${D.estruturas.length}</b><span>fichas</span></div>
          <div><b>${comModelo}</b><span>peças 3D</span></div>
          <div><b id="n-questoes">2271</b><span>questões</span></div>
        </div>
      </div>
      <div class="capa-figura">${PRANCHA}</div>
    </div>

    ${
      feitas.length || recentes.length || paraRevisar
        ? `<section class="cartao continuar">
      <h2>Continue de onde parou</h2>
      <div class="continuar-grade">
        ${feitas.length ? `<a class="indicador" href="#/progresso"><b>${Math.round((acertos / feitas.length) * 100)}%</b><span>de acertos em ${feitas.length} questões</span></a>` : ""}
        ${paraRevisar ? `<a class="indicador" href="#/flashcards"><b>${paraRevisar}</b><span>flashcards para revisar hoje</span></a>` : ""}
        ${feitas.length - acertos > 0 ? `<a class="indicador" href="#/questoes?situacao=erradas"><b>${feitas.length - acertos}</b><span>questões para refazer</span></a>` : ""}
      </div>
      ${recentes.length ? `<p class="peq mut" style="margin:14px 0 6px">Fichas vistas por último</p>
        <div class="chips">${recentes.map((f) => `<a class="chip" href="#/estrutura/${encodeURIComponent(f.id)}">${esc(f.nome)}</a>`).join("")}</div>` : ""}
    </section>`
        : ""
    }

    <h2 class="titulo-secao">Sistemas do corpo</h2>
    <div class="grade-sistemas">
      ${D.sistemas
        .map((s) => {
          const n = D.estruturas.filter((e) => e.sistema === s.id).length;
          return `<a class="sistema-cartao" href="#/sistema/${s.id}" style="--cor:${s.cor}">
            <i></i><b>${esc(s.nome)}</b><span>${n} fichas</span></a>`;
        })
        .join("")}
    </div>

    <h2 class="titulo-secao">Ferramentas de estudo</h2>
    <div class="grade g3">
      ${FERRAMENTAS.map(([href, t, d]) => `<a class="cartao cartao-link" href="${href}"><b>${esc(t)}</b><span>${esc(d)}</span></a>`).join("")}
    </div>
  </section>`;

  // número real de questões, sem atrasar a página
  carregarQuestoes().then((q) => {
    const n = el.querySelector("#n-questoes");
    if (n) n.textContent = q.length;
  });
}
