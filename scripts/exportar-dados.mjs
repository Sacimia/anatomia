// Exporta, para os scripts Python, as fixações dos músculos e os nós 3D de cada
// ficha (um grupo de ossos vira a lista de ossos que o formam).
// Uso: npx vite-node scripts/exportar-dados.mjs <saida.json>

import { writeFileSync } from "node:fs";

const { ESTRUTURAS } = await import("../src/data/estruturas/index.js");
const { FIXACOES } = await import("../src/data/estruturas/musculos/index.js");

const nos = Object.fromEntries(ESTRUTURAS.map((e) => [e.id, e.nos]));
const lados = Object.fromEntries(ESTRUTURAS.map((e) => [e.id, e.lados]));
writeFileSync(process.argv[2], JSON.stringify({ fixacoes: FIXACOES, nos, lados }));
console.log("ok:", Object.keys(FIXACOES).length, "músculos");
