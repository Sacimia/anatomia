// Controles de personalização reutilizados no quiz 3D, na revisão e nas questões:
// quantidade (atalhos + número livre) e tempo (sem limite, total ou por questão).

import { useEffect, useRef, useState } from "react";

const ATALHOS_QUANTIDADE = [5, 10, 15, 20, 30, 50, 100];

/** Quantidade de itens: atalhos, campo numérico livre e "Todas". */
export function SeletorQuantidade({
  valor,
  onChange,
  maximo,
  atalhos = ATALHOS_QUANTIDADE,
  rotulo = "questões",
}) {
  const lista = atalhos.filter((n) => n < maximo);
  const limitar = (n) => Math.max(1, Math.min(maximo, Math.round(n) || 1));
  return (
    <div className="seletor">
      <div className="chips">
        {lista.map((n) => (
          <button
            key={n}
            type="button"
            className={"chip" + (valor === n ? " on" : "")}
            onClick={() => onChange(n)}
          >
            {n}
          </button>
        ))}
        <button
          type="button"
          className={"chip" + (valor === maximo ? " on" : "")}
          onClick={() => onChange(maximo)}
        >
          Todas ({maximo})
        </button>
      </div>
      <label className="linha-numero">
        <span className="peq mut">Ou digite:</span>
        <input
          type="number"
          inputMode="numeric"
          min={1}
          max={maximo}
          value={valor}
          onChange={(e) => onChange(limitar(Number(e.target.value)))}
        />
        <span className="peq mut">
          {rotulo} (máx. {maximo})
        </span>
      </label>
    </div>
  );
}

export const TEMPO_PADRAO = { modo: "livre", minutos: 15, segundos: 60 };

/** Tempo: sem limite, limite total (minutos) ou por questão (segundos). */
export function SeletorTempo({ valor, onChange, quantidade, porQuestao = true }) {
  const modos = [
    ["livre", "Sem limite"],
    ["total", "Tempo total"],
    ...(porQuestao ? [["questao", "Por questão"]] : []),
  ];
  const mudar = (parcial) => onChange({ ...valor, ...parcial });
  return (
    <div className="seletor">
      <div className="chips" role="radiogroup">
        {modos.map(([m, nome]) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={valor.modo === m}
            className={"chip" + (valor.modo === m ? " on" : "")}
            onClick={() => mudar({ modo: m })}
          >
            {nome}
          </button>
        ))}
      </div>

      {valor.modo === "total" && (
        <>
          <div className="chips">
            {[5, 10, 15, 20, 30, 45, 60, 90, 120].map((m) => (
              <button
                key={m}
                type="button"
                className={"chip" + (valor.minutos === m ? " on" : "")}
                onClick={() => mudar({ minutos: m })}
              >
                {m < 60
                  ? `${m} min`
                  : m % 60
                    ? `${Math.floor(m / 60)}h${m % 60}`
                    : `${m / 60} h`}
              </button>
            ))}
          </div>
          <label className="linha-numero">
            <span className="peq mut">Ou digite:</span>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={600}
              value={valor.minutos}
              onChange={(e) =>
                mudar({
                  minutos: Math.max(1, Math.min(600, Number(e.target.value) || 1)),
                })
              }
            />
            <span className="peq mut">minutos</span>
          </label>
        </>
      )}

      {valor.modo === "questao" && (
        <>
          <div className="chips">
            {[15, 30, 45, 60, 90, 120, 180].map((s) => (
              <button
                key={s}
                type="button"
                className={"chip" + (valor.segundos === s ? " on" : "")}
                onClick={() => mudar({ segundos: s })}
              >
                {s < 60
                  ? `${s} s`
                  : s % 60
                    ? `${Math.floor(s / 60)} min ${s % 60} s`
                    : `${s / 60} min`}
              </button>
            ))}
          </div>
          <label className="linha-numero">
            <span className="peq mut">Ou digite:</span>
            <input
              type="number"
              inputMode="numeric"
              min={5}
              max={1800}
              value={valor.segundos}
              onChange={(e) =>
                mudar({
                  segundos: Math.max(5, Math.min(1800, Number(e.target.value) || 5)),
                })
              }
            />
            <span className="peq mut">segundos por questão</span>
          </label>
        </>
      )}

      {valor.modo !== "livre" && quantidade > 0 && (
        <p className="peq mut" style={{ margin: "6px 0 0" }}>
          {valor.modo === "total"
            ? `Cerca de ${Math.round((valor.minutos * 60) / quantidade)} s por questão.`
            : `Total máximo: ${formatarDuracao(valor.segundos * quantidade)}.`}
        </p>
      )}
    </div>
  );
}

export function formatarDuracao(segundos) {
  const s = Math.max(0, Math.round(segundos));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h) return `${h}h${String(m).padStart(2, "0")}`;
  return `${m}:${String(r).padStart(2, "0")}`;
}

/**
 * Contagem regressiva. Reinicia quando `chave` muda; chama aoAcabar uma vez.
 * Devolve os segundos restantes (ou null sem limite).
 */
export function useContagem(segundos, chave, aoAcabar, pausado = false) {
  const [restante, setRestante] = useState(segundos);
  const fim = useRef(null);
  const acabou = useRef(aoAcabar);
  useEffect(() => {
    acabou.current = aoAcabar;
  });

  useEffect(() => {
    if (!segundos) return undefined;
    fim.current = performance.now() + segundos * 1000;
    let disparou = false;
    const id = setInterval(() => {
      if (pausado) return;
      const r = Math.max(0, (fim.current - performance.now()) / 1000);
      setRestante(r);
      if (r <= 0 && !disparou) {
        disparou = true;
        acabou.current?.();
      }
    }, 250);
    return () => clearInterval(id);
  }, [segundos, chave, pausado]);

  return segundos ? restante : null;
}

/** Relógio visual da contagem. */
export function Relogio({ restante, total }) {
  if (restante == null) return null;
  const pouco = restante <= Math.min(10, total * 0.2);
  return (
    <span className={"relogio" + (pouco ? " pouco" : "")} aria-live="off">
      ⏱ {formatarDuracao(Math.ceil(restante))}
    </span>
  );
}
