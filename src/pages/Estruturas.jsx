// Índice alfabético das estruturas, com busca e filtros.

import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ESTRUTURAS } from "../data/estruturas";
import { SISTEMAS } from "../data/sistemas";
import { buscarEstruturas, normalizar } from "../lib/texto";
import { useAtlas } from "../store/useAtlas";
import Amostra from "../components/Amostra";
import Segmented from "../components/Segmented";

const REGIOES = [...new Set(ESTRUTURAS.map((e) => e.regiao))].sort((a, b) =>
  a.localeCompare(b, "pt"),
);

const ORDEM_ALFABETICA = [...ESTRUTURAS].sort((a, b) =>
  a.nome.localeCompare(b.nome, "pt"),
);

export default function Estruturas() {
  const [params, setParams] = useSearchParams();
  const favoritas = useAtlas((s) => s.favoritas);
  const [texto, setTexto] = useState("");
  const [regiao, setRegiao] = useState("");
  const [soFavoritas, setSoFavoritas] = useState(false);
  const [tipo, setTipo] = useState("todos");
  const sistema = params.get("sistema") || "";

  const lista = useMemo(() => {
    let r = ORDEM_ALFABETICA;
    if (sistema) r = r.filter((e) => e.sistema === sistema);
    if (regiao) r = r.filter((e) => e.regiao === regiao);
    if (soFavoritas) r = r.filter((e) => favoritas[e.id]);
    if (tipo !== "todos") r = r.filter((e) => e.tipo === tipo);
    return texto.trim() ? buscarEstruturas(r, texto) : r;
  }, [sistema, regiao, soFavoritas, favoritas, texto, tipo]);

  // agrupa por letra inicial quando não há busca
  const grupos = useMemo(() => {
    if (texto.trim()) return [["", lista]];
    const g = {};
    lista.forEach((e) => {
      const letra = normalizar(e.nome)[0].toUpperCase();
      (g[letra] = g[letra] || []).push(e);
    });
    return Object.entries(g);
  }, [lista, texto]);

  const mudarSistema = (id) => {
    const novo = new URLSearchParams(params);
    if (id && id !== sistema) novo.set("sistema", id);
    else novo.delete("sistema");
    setParams(novo, { replace: true });
  };

  return (
    <main className="pagina">
      <div className="prancha-topo">
        <div className="prancha-num">Prancha I · Índice</div>
        <h1>Estruturas anatômicas</h1>
        <p className="mut" style={{ margin: 0 }}>
          {ESTRUTURAS.length} estruturas, com nome em português e latim. A busca ignora
          acentos e procura também nos acidentes anatômicos.
        </p>
      </div>

      <div className="filtros">
        <input
          type="search"
          placeholder="Buscar: forame magno, tróclea, nervo radial…"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          aria-label="Buscar estruturas"
        />
        <select
          value={regiao}
          onChange={(e) => setRegiao(e.target.value)}
          aria-label="Região"
        >
          <option value="">Todas as regiões</option>
          {REGIOES.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
        <button
          className={"btn" + (soFavoritas ? " on" : "")}
          onClick={() => setSoFavoritas((v) => !v)}
        >
          ★ Favoritas
        </button>
      </div>

      <div className="chips" style={{ marginBottom: 18 }}>
        {SISTEMAS.map((s) => (
          <button
            key={s.id}
            className={"chip" + (sistema === s.id ? " on" : "")}
            onClick={() => mudarSistema(s.id)}
          >
            <Amostra sistema={s.id} />
            {s.nome}
          </button>
        ))}
      </div>

      <div className="linha" style={{ marginBottom: 6 }}>
        <Segmented
          opcoes={[
            ["todos", "Tudo"],
            ["estrutura", "Estruturas"],
            ["grupo", "Grupos"],
            ["articulacao", "Articulações"],
          ]}
          valor={tipo}
          onChange={setTipo}
        />
        <span className="esp" />
        <span className="peq mut">
          {lista.length} {lista.length === 1 ? "ficha" : "fichas"}
        </span>
      </div>

      {!lista.length && <div className="vazio">Nenhuma estrutura com esses filtros.</div>}

      {grupos.map(([letra, itens]) => (
        <section key={letra || "busca"} style={{ marginBottom: 18 }}>
          {letra && (
            <h2 style={{ color: "var(--acento)", fontSize: 30, margin: "18px 0 6px" }}>
              {letra}
            </h2>
          )}
          <div className="indice">
            {itens.map((e) => (
              <Link key={e.id} to={`/estrutura/${e.id}`} className="entrada">
                <Amostra sistema={e.sistema} />
                <div>
                  <b>{e.nome}</b>
                  {e.tipo !== "estrutura" && (
                    <span className="etiqueta">
                      {e.tipo === "grupo" ? "grupo" : "articulação"}
                    </span>
                  )}
                  <span className="latim">{e.latim}</span>
                  <p>{e.resumo}</p>
                </div>
                <span className="peq mut">
                  {favoritas[e.id] && "★ "}
                  {e.regiao}
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
