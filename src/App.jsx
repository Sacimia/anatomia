// Estrutura geral: cabeçalho, rotas e rodapé.

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { NavLink, Route, Routes, useLocation, Navigate } from "react-router-dom";
import Marca from "./components/Marca";
import { alternarModoRoteiro, escutarCodigo, modoRoteiroLigado } from "./lib/modoRoteiro";

// Cada página é carregada só quando aberta (o three.js não pesa na primeira visita)
const Inicio = lazy(() => import("./pages/Inicio"));
const Atlas3D = lazy(() => import("./pages/Atlas3D"));
const Estruturas = lazy(() => import("./pages/Estruturas"));
const Ficha = lazy(() => import("./pages/Ficha"));
const Sistemas = lazy(() => import("./pages/Sistemas"));
const SistemaDetalhe = lazy(() => import("./pages/SistemaDetalhe"));
const Quiz = lazy(() => import("./pages/Quiz"));
const Revisao = lazy(() => import("./pages/Revisao"));
const Creditos = lazy(() => import("./pages/Creditos"));
const Questoes = lazy(() => import("./questoes/QuestoesApp"));
const Coracao = lazy(() => import("./pages/Coracao"));
const Prova = lazy(() => import("./pages/Prova"));
const Nefron = lazy(() => import("./pages/Nefron"));
const Respiracao = lazy(() => import("./pages/Respiracao"));
const Roteiro = lazy(() => import("./pages/Roteiro"));
const Livrinho = lazy(() => import("./pages/Livrinho"));
const Orelha = lazy(() => import("./pages/Orelha"));

// menu enxuto: 3 links diretos e 2 grupos (Créditos fica no rodapé)
const MENU = [
  ["/atlas", "Atlas 3D"],
  ["/estruturas", "Estruturas"],
  ["/sistemas", "Sistemas"],
  [
    "Animações",
    [
      ["/coracao", "Coração", "Ciclo cardíaco"],
      ["/nefron", "Néfron", "Formação da urina"],
      ["/respiracao", "Respiração", "Ventilação e trocas"],
      ["/orelha", "Orelha", "Audição e equilíbrio"],
    ],
  ],
  [
    "Estudar",
    [
      ["/roteiro", "Roteiro prático", "Itens da prova do laboratório"],
      ["/quiz", "Quiz 3D", "Inclui o simulado da prova prática"],
      ["/questoes", "Questões", "Banco de questões e simulados"],
      ["/revisao", "Revisão", "Cartões com repetição espaçada"],
      ["/livrinho", "Livrinho em PDF", "Envie a matéria e receba um livrinho"],
      ["/prova", "Preparar a prova", "Plano de estudo"],
    ],
  ],
];

/** Grupo do menu: abre ao clicar (no celular aparece já aberto, com título). */
function GrupoDoMenu({ nome, itens, pathname, aoNavegar }) {
  const [aberto, setAberto] = useState(false);
  const ativo = itens.some(([rota]) => pathname.startsWith(rota));
  const caixa = useRef(null);
  useEffect(() => {
    if (!aberto) return;
    const fora = (e) => !caixa.current?.contains(e.target) && setAberto(false);
    const esc = (e) => e.key === "Escape" && setAberto(false);
    document.addEventListener("pointerdown", fora);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", fora);
      document.removeEventListener("keydown", esc);
    };
  }, [aberto]);
  return (
    <div className={"menu-grupo" + (aberto ? " aberto" : "")} ref={caixa}>
      <button
        type="button"
        className={"menu-grupo-botao" + (ativo ? " active" : "")}
        aria-expanded={aberto}
        onClick={() => setAberto((v) => !v)}
      >
        {nome} <span aria-hidden="true">▾</span>
      </button>
      <div className="menu-sub">
        <span className="menu-sub-titulo">{nome}</span>
        {itens
          // o roteiro prático só aparece com o código secreto ligado
          .filter(([rota]) => rota !== "/roteiro" || modoRoteiroLigado())
          .map(([rota, rotulo, desc]) => (
            <NavLink
              key={rota}
              to={rota}
              onClick={() => {
                setAberto(false);
                aoNavegar();
              }}
            >
              <b>{rotulo}</b>
              <small>{desc}</small>
            </NavLink>
          ))}
      </div>
    </div>
  );
}

/** Tema claro/escuro: segue o sistema até o usuário escolher. */
function useTema() {
  const [tema, setTema] = useState(() => {
    try {
      return localStorage.getItem("atlas-tema");
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (tema) document.documentElement.dataset.theme = tema;
    else delete document.documentElement.dataset.theme;
  }, [tema]);

  const escuro =
    tema === "dark" ||
    (!tema && window.matchMedia("(prefers-color-scheme: dark)").matches);

  const alternar = () => {
    const novo = escuro ? "light" : "dark";
    setTema(novo);
    try {
      localStorage.setItem("atlas-tema", novo);
    } catch {
      // sem armazenamento: vale só nesta visita
    }
  };

  return { escuro, alternar };
}

export default function App() {
  const { escuro, alternar } = useTema();
  const { pathname, search } = useLocation();
  const telaCheia = pathname.startsWith("/atlas");
  // celular: o menu vira um painel aberto pelo botão ☰
  // (fica aberto só na página em que foi aberto: trocar de página fecha)
  const [menuAbertoEm, setMenuAbertoEm] = useState(null);
  const menuAberto = menuAbertoEm === pathname;
  const setMenuAberto = (aberto) =>
    setMenuAbertoEm(
      typeof aberto === "function"
        ? aberto(menuAberto)
          ? pathname
          : null
        : aberto
          ? pathname
          : null,
    );

  // código secreto ↑ ↑ ↓ ↓ ← → ← → B A: liga/desliga o modo roteiro
  const [aviso, setAviso] = useState(null);
  useEffect(
    () =>
      escutarCodigo(() => {
        const ligado = alternarModoRoteiro();
        setAviso(
          ligado
            ? "🎮 Modo roteiro ligado: Questões agora usa só o roteiro prático."
            : "Modo roteiro desligado: de volta a todas as questões.",
        );
        // o banco de questões é montado ao carregar; recarrega para valer já
        setTimeout(() => window.location.reload(), 1600);
      }),
    [],
  );

  // volta ao topo ao trocar de página
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={telaCheia ? "sem-rodape" : ""}>
      <header className="topo">
        <div className="topo-in">
          <NavLink to="/" className="marca" end>
            <Marca />
            <span>
              <b>Atlas Anatômico</b>
              <small>anatomia humana em 3D</small>
            </span>
          </NavLink>

          <nav
            id="menu-principal"
            className={"menu" + (menuAberto ? " aberto" : "")}
            aria-label="Principal"
          >
            {MENU.map(([rota, nome]) =>
              Array.isArray(nome) ? (
                <GrupoDoMenu
                  key={rota}
                  nome={rota}
                  itens={nome}
                  pathname={pathname}
                  aoNavegar={() => setMenuAberto(false)}
                />
              ) : (
                <NavLink key={rota} to={rota} onClick={() => setMenuAberto(false)}>
                  {nome}
                </NavLink>
              ),
            )}
          </nav>

          <button
            className="botao-menu"
            onClick={() => setMenuAberto((v) => !v)}
            aria-expanded={menuAberto}
            aria-controls="menu-principal"
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          >
            {menuAberto ? "✕" : "☰"}
          </button>

          {modoRoteiroLigado() && (
            <NavLink to="/roteiro" className="selo-roteiro" title="Modo roteiro ligado">
              📋 Roteiro
            </NavLink>
          )}

          <button
            className="botao-tema"
            onClick={alternar}
            aria-label={escuro ? "Usar tema claro" : "Usar tema escuro"}
            title={escuro ? "Tema claro" : "Tema escuro"}
          >
            {escuro ? "☀" : "☾"}
          </button>
        </div>
      </header>

      <Suspense fallback={<div className="vazio">Carregando…</div>}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/atlas" element={<Atlas3D key={search} />} />
          <Route path="/estruturas" element={<Estruturas />} />
          <Route path="/estrutura/:id" element={<Ficha />} />
          <Route path="/sistemas" element={<Sistemas />} />
          <Route path="/sistema/:id" element={<SistemaDetalhe />} />
          <Route path="/questoes" element={<Questoes />} />
          <Route path="/coracao" element={<Coracao />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/prova" element={<Prova />} />
          <Route path="/nefron" element={<Nefron />} />
          <Route path="/respiracao" element={<Respiracao />} />
          <Route path="/revisao" element={<Revisao />} />
          <Route path="/creditos" element={<Creditos />} />
          <Route
            path="/roteiro"
            element={modoRoteiroLigado() ? <Roteiro /> : <Navigate to="/" replace />}
          />
          <Route path="/livrinho" element={<Livrinho />} />
          <Route path="/orelha" element={<Orelha />} />
          <Route path="*" element={<div className="vazio">Página não encontrada.</div>} />
        </Routes>
      </Suspense>

      {aviso && (
        <div className="aviso-flutuante" role="status">
          {aviso}
        </div>
      )}

      <footer className="rodape">
        <NavLink to="/creditos">Créditos e referências</NavLink> · Modelos 3D: BodyParts3D
        © 2008 Life Science Integrated Database Center, licença CC BY-SA 2.1 JP. Material
        de estudo; não substitui livros-texto nem a orientação docente.
      </footer>
    </div>
  );
}
