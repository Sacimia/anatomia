// Visualizador em tela cheia: zoom (botões, roda, pinça), arrastar e legenda
// em que cada item pode ser escondido para estudar.

import { useEffect, useRef, useState } from "react";

const ZOOM_MIN = 1;
const ZOOM_MAX = 6;
const limitar = (z) => Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, z));

export default function ImageViewer({ peca, onClose }) {
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [erro, setErro] = useState(false);
  const [escondidos, setEscondidos] = useState(
    () => new Set(peca.hide ? peca.leg.map((_, i) => i) : []),
  );

  const palcoRef = useRef(null);
  const ponteiros = useRef(new Map()); // dedos/mouse ativos
  const pinca = useRef({ distancia: 0, zoomInicial: 1 });

  // Trava a rolagem da página e fecha com Esc
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const aoTeclar = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", aoTeclar);
    };
  }, [onClose]);

  // Zoom com a roda do mouse (precisa de listener não-passivo para preventDefault)
  useEffect(() => {
    const palco = palcoRef.current;
    const aoRolar = (e) => {
      e.preventDefault();
      setZoom((z) => limitar(z * (e.deltaY < 0 ? 1.12 : 0.89)));
    };
    palco.addEventListener("wheel", aoRolar, { passive: false });
    return () => palco.removeEventListener("wheel", aoRolar);
  }, []);

  /* ---------- arrastar e pinça ---------- */

  function distanciaEntreDedos() {
    const [p, q] = [...ponteiros.current.values()];
    return Math.hypot(p[0] - q[0], p[1] - q[1]);
  }

  function aoPressionar(e) {
    if (e.target.closest(".vt")) return; // barra de botões
    e.currentTarget.setPointerCapture(e.pointerId);
    ponteiros.current.set(e.pointerId, [e.clientX, e.clientY]);
    if (ponteiros.current.size === 2) {
      pinca.current = { distancia: distanciaEntreDedos(), zoomInicial: zoom };
    }
  }

  function aoMover(e) {
    const anterior = ponteiros.current.get(e.pointerId);
    if (!anterior) return;
    ponteiros.current.set(e.pointerId, [e.clientX, e.clientY]);

    if (ponteiros.current.size === 2) {
      const { distancia, zoomInicial } = pinca.current;
      setZoom(limitar((zoomInicial * distanciaEntreDedos()) / distancia));
    } else {
      setPos((p) => ({
        x: p.x + e.clientX - anterior[0],
        y: p.y + e.clientY - anterior[1],
      }));
    }
  }

  function aoSoltar(e) {
    ponteiros.current.delete(e.pointerId);
  }

  /* ---------- legenda ---------- */

  function alternarItem(i) {
    setEscondidos((s) => {
      const novo = new Set(s);
      novo.has(i) ? novo.delete(i) : novo.add(i);
      return novo;
    });
  }

  const algumVisivel = peca.leg.some((_, i) => !escondidos.has(i));

  function alternarTodos() {
    setEscondidos(algumVisivel ? new Set(peca.leg.map((_, i) => i)) : new Set());
  }

  /* ---------- tela ---------- */

  return (
    <div className="viewer">
      <div
        className="stage"
        ref={palcoRef}
        onPointerDown={aoPressionar}
        onPointerMove={aoMover}
        onPointerUp={aoSoltar}
        onPointerCancel={aoSoltar}
      >
        <div className="vt">
          <button onClick={() => setZoom((z) => limitar(z * 1.3))}>＋</button>
          <button onClick={() => setZoom((z) => limitar(z * 0.77))}>－</button>
          <button
            onClick={() => {
              setZoom(1);
              setPos({ x: 0, y: 0 });
            }}
          >
            1:1
          </button>
          <span style={{ flex: 1 }} />
          <button onClick={onClose}>✕ Fechar</button>
        </div>

        {erro ? (
          <div style={{ color: "#c7cfdc", padding: 20 }}>
            Não foi possível carregar a foto (é preciso internet).
          </div>
        ) : (
          <img
            src={peca.src}
            alt={peca.t}
            draggable={false}
            onError={() => setErro(true)}
            style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${zoom})` }}
          />
        )}
      </div>

      <div className="side">
        <h3>{peca.t}</h3>
        <div className="small" style={{ color: "#9aa6ba" }}>
          {peca.cr} ·{" "}
          <a
            href={peca.page}
            target="_blank"
            rel="noreferrer"
            style={{ color: "#9cc0ff" }}
          >
            fonte e licença
          </a>
        </div>

        {peca.leg.length ? (
          <>
            <div className="row" style={{ marginTop: 12 }}>
              <b style={{ color: "#fff" }}>Legenda</b>
              <span className="sp" />
              <button
                className="btn sm"
                style={{ background: "#1f2a40", color: "#fff", borderColor: "#2c3a55" }}
                onClick={alternarTodos}
              >
                {algumVisivel ? "Esconder todas" : "Mostrar todas"}
              </button>
            </div>
            <div className="small" style={{ color: "#9aa6ba" }}>
              Toque num item para esconder/mostrar (modo estudo).
            </div>
            <ul className="leg">
              {peca.leg.map((item, i) => {
                // "1 Lobo frontal" -> número "1" e nome "Lobo frontal"
                const [, numero, nome] = item.match(/^(\S+)\s(.*)$/);
                return (
                  <li
                    key={i}
                    className={escondidos.has(i) ? "hid" : ""}
                    onClick={() => alternarItem(i)}
                  >
                    <span className="num">{numero}</span>
                    {nome}
                  </li>
                );
              })}
            </ul>
          </>
        ) : (
          <p className="small" style={{ color: "#9aa6ba", marginTop: 12 }}>
            Peça sem legenda numerada. Use para treinar a identificação a partir do que
            você estudou.
          </p>
        )}
      </div>
    </div>
  );
}
