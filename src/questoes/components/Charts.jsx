// Gráficos simples em SVG: uma série, um tom, grade discreta e dica ao passar o mouse.
// Cada ponto de dados: { l: rótulo, v: valor 0–1, n: quantidade, raw?: texto }

import { useEffect, useRef, useState } from "react";
import { pct } from "../lib/utils";

/** Largura atual de um elemento (atualiza ao redimensionar). */
function useLargura(ref, padrao) {
  const [largura, setLargura] = useState(padrao);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new ResizeObserver(() => setLargura(el.clientWidth || padrao));
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, padrao]);
  return largura;
}

/** Dica flutuante que segue o mouse ou o toque. */
function useDica() {
  const [dica, setDica] = useState(null); // { x, y, texto }
  const timer = useRef(null);

  const mostrar = (e, texto) => {
    const toque = e.touches?.[0];
    if (toque) {
      setDica({
        x: Math.min(toque.clientX, window.innerWidth - 220),
        y: toque.clientY - 44,
        texto,
      });
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setDica(null), 1800);
    } else {
      setDica({ x: e.clientX + 12, y: e.clientY - 34, texto });
    }
  };

  const elemento = dica && (
    <div className="tt" style={{ display: "block", left: dica.x, top: dica.y }}>
      {dica.texto}
    </div>
  );

  return { mostrar, esconder: () => setDica(null), elemento };
}

/** Versão em tabela dos dados (botão "Tabela"). */
function TabelaDados({ dados, rotulo }) {
  return (
    <table className="t">
      <tbody>
        <tr>
          <th>{rotulo}</th>
          <th className="n">Acerto</th>
          <th className="n">Respostas</th>
        </tr>
        {dados.map((d) => (
          <tr key={d.l}>
            <td>{d.l}</td>
            <td className="n">{d.raw ? d.raw : pct(d.v)}</td>
            <td className="n">{d.n}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const SemDados = () => <div className="empty small">Sem dados ainda.</div>;

/* ================= barras horizontais ================= */

export function BarChart({ dados, oQue, comoTabela }) {
  const ref = useRef(null);
  const largura = useLargura(ref, 520);
  const dica = useDica();

  let conteudo;
  if (comoTabela) {
    conteudo = <TabelaDados dados={dados} rotulo="Categoria" />;
  } else if (!dados.length) {
    conteudo = <SemDados />;
  } else {
    const alturaLinha = 30;
    const W = Math.max(300, largura);
    const larguraRotulo = Math.min(150, W * 0.36);
    const H = dados.length * alturaLinha + 24;
    const larguraBarras = W - larguraRotulo - 46;

    conteudo = (
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Taxa de ${oQue}`}>
        {/* grade: 0%, 50%, 100% */}
        {[0, 0.5, 1].map((g) => {
          const x = larguraRotulo + g * larguraBarras;
          return (
            <g key={g}>
              <line x1={x} x2={x} y1={0} y2={H - 20} stroke="var(--grid)" />
              <text x={x} y={H - 4} fontSize="11" textAnchor="middle" fill="var(--mut)">
                {g * 100}%
              </text>
            </g>
          );
        })}

        {dados.map((d, i) => {
          const y = i * alturaLinha + 6;
          const w = Math.max(4, d.v * larguraBarras);
          return (
            <g key={d.l}>
              <text
                x={larguraRotulo - 8}
                y={y + 13}
                fontSize="12.5"
                textAnchor="end"
                fill="var(--ink2)"
              >
                {d.l}
              </text>
              <rect
                x={larguraRotulo}
                y={y + 2}
                width={w}
                height={16}
                rx={4}
                fill="var(--chart)"
              />
              <text
                x={larguraRotulo + w + 6}
                y={y + 14}
                fontSize="12"
                fill="var(--ink)"
                fontWeight="700"
              >
                {pct(d.v)}
              </text>
              {/* área invisível para a dica */}
              <rect
                x={0}
                y={y - 2}
                width={W}
                height={alturaLinha}
                fill="transparent"
                onMouseMove={(e) =>
                  dica.mostrar(e, `${d.l}: ${pct(d.v)} de acerto · ${d.n} questões`)
                }
                onMouseLeave={dica.esconder}
                onTouchStart={(e) =>
                  dica.mostrar(e, `${d.l}: ${pct(d.v)} de acerto · ${d.n} questões`)
                }
              />
            </g>
          );
        })}
      </svg>
    );
  }

  return (
    <div className="chart" ref={ref}>
      {conteudo}
      {dica.elemento}
    </div>
  );
}

/* ================= linha ================= */

export function LineChart({ dados, rotulo, ehNota, comoTabela }) {
  const ref = useRef(null);
  const largura = useLargura(ref, 640);
  const dica = useDica();

  const textoDica = (d) =>
    ehNota
      ? `${rotulo} ${d.l}: nota ${d.raw.replace(".", ",")} · ${d.n} questões`
      : `${rotulo} ${d.l}: ${pct(d.v)} de acerto · ${d.n} respostas`;

  let conteudo;
  if (comoTabela) {
    conteudo = <TabelaDados dados={dados} rotulo="Período" />;
  } else if (!dados.length) {
    conteudo = <SemDados />;
  } else {
    const W = Math.max(300, largura);
    const H = 220;
    const [pl, pr, pt, pb] = [38, 14, 12, 28]; // margens
    const pw = W - pl - pr;
    const ph = H - pt - pb;
    const n = dados.length;
    const X = (i) => pl + (n === 1 ? pw / 2 : (i * pw) / (n - 1));
    const Y = (v) => pt + (1 - v) * ph;

    conteudo = (
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Evolução">
        {/* grade horizontal */}
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={pl} x2={W - pr} y1={Y(g)} y2={Y(g)} stroke="var(--grid)" />
            <text
              x={pl - 6}
              y={Y(g) + 4}
              fontSize="11"
              textAnchor="end"
              fill="var(--mut)"
            >
              {ehNota ? g * 10 : g * 100 + "%"}
            </text>
          </g>
        ))}

        {/* rótulos do eixo X (no máximo ~8 quando há muitos pontos) */}
        {dados.map((d, i) =>
          n <= 12 || i % Math.ceil(n / 8) === 0 ? (
            <text
              key={i}
              x={X(i)}
              y={H - 8}
              fontSize="11"
              textAnchor="middle"
              fill="var(--mut)"
            >
              {d.l}
            </text>
          ) : null,
        )}

        <polyline
          fill="none"
          stroke="var(--chart)"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={dados.map((d, i) => X(i) + "," + Y(d.v)).join(" ")}
        />

        {dados.map((d, i) => (
          <g key={i}>
            <circle
              cx={X(i)}
              cy={Y(d.v)}
              r={4.5}
              fill="var(--chart)"
              stroke="var(--surface)"
              strokeWidth={2}
            />
            <rect
              x={X(i) - Math.max(12, pw / n / 2)}
              y={0}
              width={Math.max(24, pw / n)}
              height={H}
              fill="transparent"
              onMouseMove={(e) => dica.mostrar(e, textoDica(d))}
              onMouseLeave={dica.esconder}
              onTouchStart={(e) => dica.mostrar(e, textoDica(d))}
            />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <div className="chart" ref={ref}>
      {conteudo}
      {dica.elemento}
    </div>
  );
}
