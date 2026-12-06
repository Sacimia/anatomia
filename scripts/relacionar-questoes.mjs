// Liga as questões do banco (Anatomia em Questões) às fichas do atlas.
//
// Uma questão entra na ficha quando seu texto (enunciado, itens, alternativas,
// comentários) cita o nome da estrutura. Gera src/data/questoes-por-ficha.json.
// Uso: npx vite-node scripts/relacionar-questoes.mjs

import { readFileSync, writeFileSync } from "node:fs";

const { ESTRUTURAS } = await import("../src/data/estruturas/index.js");
const ler = (arq) => JSON.parse(readFileSync(`src/questoes/data/${arq}`, "utf8"));
// banco original e novas: ligação pelo texto; geradas do atlas: pela ficha de origem
const questoes = [...ler("questoes.json"), ...ler("questoes-novas.json")];
const geradas = ler("questoes-atlas.json");

const normalizar = (t) => String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

function textoDa(q) {
  return normalizar(
    [
      q.t,
      q.j,
      q.modelo,
      q.texto,
      ...(q.o || []),
      ...(q.it || []),
      ...(q.ex || []),
      ...(q.left || []),
      ...(q.right || []),
      ...(q.correct || []),
      ...(q.pontos || []),
      ...(q.e || []).map((x) => x[1]),
    ]
      .filter(Boolean)
      .join(" \n "),
  );
}

const textos = questoes.map((q) => [q.id, " " + textoDa(q) + " "]);

/** Formas do nome que valem como menção: "Músculo deltoide" -> "deltoide". */
function termos(e) {
  const nome = normalizar(e.nome)
    .replace(/\(.*?\)/g, "")
    .trim();
  const curto = nome
    .replace(
      /^(musculos?|ossos?|articulac(ao|oes)|ligamentos?|nervos?|arterias?|veias?) (do |da |dos |das )?/,
      "",
    )
    .trim();
  const lista = [nome];
  // o nome curto só vale se não for genérico demais
  if (
    curto !== nome &&
    curto.length >= 6 &&
    !/^(longo|curto|maior|menor|medio|interno|externo|frontal|temporal|parietal|occipital|nasal|lacrimal|transverso|reto)$/.test(
      curto,
    )
  )
    lista.push(curto);
  return lista;
}

const escapar = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const saida = {};
for (const e of ESTRUTURAS) {
  const regex = termos(e).map((t) => new RegExp(`[^a-z]${escapar(t)}[^a-z]`));
  const ids = textos.filter(([, t]) => regex.some((r) => r.test(t))).map(([id]) => id);
  const daFicha = geradas.filter((q) => q.ficha === e.id).map((q) => q.id);
  const todas = [...ids, ...daFicha];
  if (todas.length) saida[e.id] = todas.slice(0, 60);
}
writeFileSync("src/data/questoes-por-ficha.json", JSON.stringify(saida));
const n = Object.keys(saida).length;
console.log(
  n,
  "fichas com questões;",
  Object.values(saida).reduce((a, v) => a + v.length, 0),
  "ligações",
);
