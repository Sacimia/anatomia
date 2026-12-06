const { ESTRUTURAS } = await import("../src/data/estruturas/index.js");
const lados = (await import("../src/data/lados.json", { with: { type: "json" } }))
  .default;
const ids = new Set(ESTRUTURAS.map((e) => e.id));
const semFicha = Object.keys(lados).filter((k) => !ids.has(k));
const vazias = ESTRUTURAS.filter((e) => !e.nos.length).map((e) => e.id);
const dup = ESTRUTURAS.map((e) => e.id).filter((x, i, a) => a.indexOf(x) !== i);
const marc = {
  ...(await import("../src/data/marcadores.json", { with: { type: "json" } })).default,
  ...(await import("../src/data/marcadores-nervos.json", { with: { type: "json" } }))
    .default,
  ...(await import("../src/data/marcadores-articulares.json", { with: { type: "json" } }))
    .default,
  ...(await import("../src/data/marcadores-orgaos.json", { with: { type: "json" } }))
    .default,
  ...(await import("../src/data/marcadores-feminino.json", { with: { type: "json" } }))
    .default,
};
for (const [ficha, novos] of Object.entries(
  (await import("../src/data/marcadores-interior.json", { with: { type: "json" } }))
    .default,
))
  marc[ficha] = { ...marc[ficha], ...novos };
const semPonto = [];
for (const e of ESTRUTURAS)
  for (const a of e.acidentes || [])
    if (a.marcador && !marc[e.id]?.[a.marcador]) semPonto.push(e.id + ":" + a.marcador);
const pontosSemTexto = [];
for (const [osso, ks] of Object.entries(marc))
  for (const k of Object.keys(ks))
    if (
      !(ESTRUTURAS.find((e) => e.id === osso)?.acidentes || []).some(
        (a) => a.marcador === k,
      )
    )
      pontosSemTexto.push(osso + ":" + k);
const grupos = ESTRUTURAS.filter((e) => e.grupo && !ids.has(e.grupo)).map(
  (e) => e.id + "->" + e.grupo,
);
// fixações dos músculos: músculo e osso precisam existir
const { FIXACOES } = await import("../src/data/estruturas/musculos/index.js");
const fixacoesInvalidas = [];
for (const [musc, lista] of Object.entries(FIXACOES)) {
  if (!ids.has(musc)) fixacoesInvalidas.push("músculo? " + musc);
  for (const [, osso] of lista)
    if (!ids.has(osso)) fixacoesInvalidas.push(musc + " -> osso? " + osso);
}
// músculos com peça e sem fixação (só aviso)
const musculosSemFixacao = ESTRUTURAS.filter(
  (e) => e.sistema === "muscular" && e.temModelo && !FIXACOES[e.id],
).map((e) => e.id);
// grupos musculares sem pai (raízes)
const raizesMusculares = ESTRUTURAS.filter(
  (e) => e.sistema === "muscular" && !e.grupo,
).map((e) => e.id);
console.log({
  total: ESTRUTURAS.length,
  semFicha,
  vazias,
  dup,
  semPonto,
  pontosSemTexto,
  grupos,
  fixacoesInvalidas,
  musculosSemFixacao,
  raizesMusculares,
});
const acid = ESTRUTURAS.reduce((n, e) => n + (e.acidentes?.length || 0), 0);
console.log(
  "acidentes:",
  acid,
  "marcadores:",
  Object.values(marc).reduce((n, v) => n + Object.keys(v).length, 0),
);
