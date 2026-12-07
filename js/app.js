// Segurança: se outra página tentar exibir o atlas dentro de um <iframe>, sai dele.
try {
  if (window.top !== window.self && !/(^|\.)claude(usercontent)?\.(ai|com)$/.test(document.referrer ? new URL(document.referrer).hostname : "")) {
    window.top.location = window.location.href;
  }
} catch {
  /* navegador bloqueou: tudo bem */
}
// Roteador por hash (#/pagina/parametro?chave=valor) e partes comuns da página.
// Cada página é um módulo com `export async function render(el, rota)`, que pode
// devolver uma função de limpeza (chamada quando o usuário sai da página).

import { carregarDados, esc, lerLocal, gravarLocal, modoRoteiro, definirModoRoteiro, carregarRoteiro } from "./dados.js";

const PAGINAS = {
  "": () => import("./paginas/inicio.js"),
  atlas: () => import("./paginas/atlas.js"),
  estruturas: () => import("./paginas/estruturas.js"),
  estrutura: () => import("./paginas/ficha.js"),
  sistemas: () => import("./paginas/sistemas.js"),
  sistema: () => import("./paginas/sistema.js"),
  questoes: () => import("./paginas/questoes.js"),
  quiz: () => import("./paginas/quiz.js"),
  coracao: () => import("./paginas/coracao.js"),
  nefron: () => import("./paginas/nefron.js"),
  respiracao: () => import("./paginas/respiracao.js"),
  creditos: () => import("./paginas/creditos.js"),
  simulado: () => import("./paginas/simulado.js"),
  flashcards: () => import("./paginas/flashcards.js"),
  progresso: () => import("./paginas/progresso.js"),
  roteiro: () => import("./paginas/roteiro.js"),
};

const app = document.getElementById("app");
let limpar = null;
let geracao = 0;

/** "#/estrutura/femur?x=1" -> { nome: "estrutura", parte: "femur", params } */
export function lerRota() {
  const bruto = location.hash.replace(/^#\/?/, "");
  const [caminho, busca = ""] = bruto.split("?");
  const [nome = "", ...resto] = caminho.split("/");
  return {
    nome: decodeURIComponent(nome),
    parte: decodeURIComponent(resto.join("/")),
    params: new URLSearchParams(busca),
  };
}

async function navegar() {
  const minha = ++geracao;
  const rota = lerRota();
  if (limpar) {
    try {
      limpar();
    } catch (e) {
      console.error(e);
    }
    limpar = null;
  }
  document.body.classList.toggle("tela-cheia", rota.nome === "atlas" || rota.nome === "quiz");
  for (const a of document.querySelectorAll("#menu a")) {
    const alvo = a.getAttribute("href").replace("#/", "");
    a.classList.toggle(
      "ativo",
      alvo === rota.nome || (alvo === "estruturas" && rota.nome === "estrutura") || (alvo === "sistemas" && rota.nome === "sistema"),
    );
  }
  for (const sm of document.querySelectorAll(".submenu")) {
    sm.classList.remove("aberto");
    sm.classList.toggle("ativo", !!sm.querySelector("a.ativo"));
  }
  document.activeElement?.blur?.();
  fecharMenu();
  const carregar = PAGINAS[rota.nome];
  if (!carregar) {
    app.innerHTML = `<section class="pagina"><h1>Página não encontrada</h1><p><a href="#/">Voltar ao início</a></p></section>`;
    return;
  }
  app.innerHTML = `<p class="carregando">Carregando…</p>`;
  try {
    const [modulo] = await Promise.all([carregar(), carregarDados()]);
    if (minha !== geracao) return; // o usuário já foi para outra página
    app.innerHTML = "";
    const r = await modulo.render(app, rota);
    if (minha !== geracao) {
      if (typeof r === "function") r();
      return;
    }
    limpar = typeof r === "function" ? r : null;
    if (!rota.params.has("manter-rolagem")) window.scrollTo(0, 0);
  } catch (erro) {
    console.error(erro);
    app.innerHTML = `<section class="pagina"><h1>Algo deu errado</h1>
      <p class="aviso">${esc(erro.message)}</p>
      <p class="mut">Se você abriu o arquivo atlas.html direto do computador, use um servidor
      (por exemplo <code>python3 -m http.server</code>) ou o endereço do GitHub Pages: o
      navegador bloqueia a leitura dos dados em arquivos locais.</p></section>`;
  }
}

/* ---------------- menu (celular) e tema ---------------- */

const menu = document.getElementById("menu");
const botaoMenu = document.getElementById("menu-botao");
function fecharMenu() {
  menu.classList.remove("aberto");
  botaoMenu.setAttribute("aria-expanded", "false");
}
// submenus: clique abre e fecha (no toque não existe "passar o mouse")
for (const sm of document.querySelectorAll(".submenu")) {
  sm.querySelector(".submenu-botao").addEventListener("click", (e) => {
    e.stopPropagation();
    sm.classList.toggle("aberto");
  });
}
document.addEventListener("click", () => {
  for (const sm of document.querySelectorAll(".submenu")) sm.classList.remove("aberto");
});
botaoMenu.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", String(aberto));
});

function aplicarTema(tema) {
  document.documentElement.dataset.tema = tema;
  document.getElementById("tema-botao").textContent = tema === "escuro" ? "☀" : "☾";
}
aplicarTema(
  lerLocal("tema", window.matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro"),
);
document.getElementById("tema-botao").addEventListener("click", () => {
  const novo = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
  aplicarTema(novo);
  gravarLocal("tema", novo);
  window.dispatchEvent(new CustomEvent("tema", { detail: novo }));
});

window.addEventListener("hashchange", navegar);
navegar();

/* ---------------- código secreto: modo roteiro ----------------
   ↑ ↑ ↓ ↓ ← → ← → B A liga e desliga o modo em que as ferramentas de estudo
   usam só o conteúdo do roteiro prático. No celular: deslize ↑ ↑ ↓ ↓ ← → ← →
   e toque duas vezes na tela. */
const CODIGO = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];
let progressoCodigo = 0;
function avancarCodigo(tecla) {
  progressoCodigo = tecla === CODIGO[progressoCodigo] ? progressoCodigo + 1 : tecla === CODIGO[0] ? 1 : 0;
  if (progressoCodigo === CODIGO.length) {
    progressoCodigo = 0;
    alternarModoRoteiro();
  }
}
window.addEventListener("keydown", (e) => {
  const alvo = e.target;
  if (alvo?.tagName === "TEXTAREA" || (alvo?.tagName === "INPUT" && ["text", "search"].includes(alvo.type))) return;
  avancarCodigo(e.key.toLowerCase());
});
// gestos no celular: deslizes viram setas e um toque vira B ou A
let toque = null;
window.addEventListener("touchstart", (e) => {
  if (e.touches.length === 1) toque = [e.touches[0].clientX, e.touches[0].clientY, Date.now()];
}, { passive: true });
window.addEventListener("touchend", (e) => {
  if (!toque) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - toque[0];
  const dy = t.clientY - toque[1];
  const rapido = Date.now() - toque[2] < 600;
  toque = null;
  if (!rapido) return;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 12) {
    // toques valem como B e depois A, só depois das oito setas
    if (progressoCodigo >= 8) avancarCodigo(CODIGO[progressoCodigo]);
    return;
  }
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 50) return;
  avancarCodigo(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "arrowright" : "arrowleft") : dy > 0 ? "arrowdown" : "arrowup");
}, { passive: true });

async function alternarModoRoteiro() {
  const ligado = !modoRoteiro();
  definirModoRoteiro(ligado);
  let n = "";
  if (ligado) {
    try {
      const r = await carregarRoteiro();
      n = ` (${r.total} itens)`;
    } catch {
      /* segue sem o número */
    }
  }
  avisar(ligado
    ? `🎮 Modo roteiro ligado${n}: Questões, Simulado, Flashcards e Quiz 3D agora usam só o roteiro prático.`
    : "Modo roteiro desligado: de volta a todo o conteúdo.");
  desenharSelo();
  navegar(); // a página atual se refaz já no modo novo
}

function desenharSelo() {
  let selo = document.getElementById("selo-roteiro");
  if (!modoRoteiro()) return selo?.remove();
  if (!selo) {
    selo = document.createElement("a");
    selo.id = "selo-roteiro";
    selo.className = "selo-roteiro";
    selo.href = "#/roteiro";
    selo.title = "Modo roteiro ligado (digite o código de novo para desligar)";
    selo.textContent = "📋 Roteiro";
    document.querySelector(".topo").insertBefore(selo, document.getElementById("tema-botao"));
  }
}

function avisar(texto) {
  const a = document.createElement("div");
  a.className = "aviso-flutuante";
  a.setAttribute("role", "status");
  a.textContent = texto;
  document.body.appendChild(a);
  setTimeout(() => a.classList.add("saindo"), 3600);
  setTimeout(() => a.remove(), 4200);
}
desenharSelo();
