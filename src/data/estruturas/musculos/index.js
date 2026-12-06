// Sistema muscular no nível do esquelético: músculos individuais, grupos por
// região e compartimento e os ossos de fixação de cada músculo.

import cabecaPescocoDorso from "./cabeca-pescoco-dorso";
import membroSuperior from "./membro-superior";
import pelveMembroInferior from "./pelve-membro-inferior";
import grupos from "./grupos";

export { organizarMusculos } from "./organizacao";
export { FIXACOES, MUSCULOS_DO_OSSO } from "./fixacoes";

export default [
  ...grupos,
  ...cabecaPescocoDorso,
  ...membroSuperior,
  ...pelveMembroInferior,
];
